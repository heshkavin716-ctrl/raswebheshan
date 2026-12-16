import { createHash, randomBytes } from 'node:crypto';

/* Cloudinary, through its upload API. Logos are stored exactly as uploaded (no transformation).
   CVs go in as private files that need a signed link, and are deleted on the set date. */

function creds() {
  const m = /^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/.exec(process.env.CLOUDINARY_URL ?? '');
  return m ? { key: m[1], secret: m[2], cloud: m[3] } : null;
}
export const cloudConfigured = () => !!creds();

function signed(params: Record<string, string>) {
  const c = creds();
  if (!c) throw new Error('Cloudinary is not configured');
  const timestamp = String(Math.floor(Date.now() / 1000));
  const all: Record<string, string> = { ...params, timestamp };
  const toSign = Object.keys(all)
    .sort()
    .map((k) => `${k}=${all[k]}`)
    .join('&');
  const signature = createHash('sha1').update(toSign + c.secret).digest('hex');
  return { ...all, api_key: c.key, signature, cloud: c.cloud };
}

async function post(path: string, fields: Record<string, string>, file?: File) {
  const { cloud, ...rest } = signed(fields);
  const body = new FormData();
  for (const [k, v] of Object.entries(rest)) body.set(k, v);
  if (file) body.set('file', file);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/${path}`, { method: 'POST', body });
  const json = (await res.json()) as { secure_url?: string; public_id?: string; result?: string; error?: { message: string } };
  if (!res.ok) throw new Error(json.error?.message ?? 'Upload failed');
  return json;
}

const logoTypes = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'];

/** A partner logo, kept exactly as supplied. */
export async function uploadLogo(file: File) {
  if (!logoTypes.includes(file.type)) throw new Error('Use a PNG, SVG, JPG or WebP file.');
  if (file.size > 2 * 1024 * 1024) throw new Error('The file is over 2 MB.');
  const json = await post('image/upload', { folder: 'ras/logos' }, file);
  return json.secure_url as string;
}

/** A CV (PDF, up to 5 MB), private. Returns the id used to read or delete it later. */
export async function uploadCv(file: File) {
  if (file.type !== 'application/pdf') throw new Error('Use a PDF file.');
  if (file.size > 5 * 1024 * 1024) throw new Error('The file is over 5 MB.');
  const id = `ras/cv/${randomBytes(12).toString('hex')}`;
  await post('raw/upload', { public_id: id, type: 'authenticated' }, file);
  return id;
}

export async function deleteCv(publicId: string) {
  await post('raw/destroy', { public_id: publicId, type: 'authenticated', invalidate: 'true' });
}
