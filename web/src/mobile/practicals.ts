/* The five VERTEX'26 practicals shown in the Academy. Text and code come from the VERTEX-26 workshop repository. */

export type Practical = {
  n: number;
  slug: string;
  href: string;
  title: string;
  label: string;
  inShort: string;
  need: string[];
  wire: string;
  file: string;
  code: string;
  image: { src: string; alt: string };
  next: string;
};

const p1code = `const int LED_PIN = 23;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}
void loop() {
  digitalWrite(LED_PIN, HIGH); delay(1000);
  digitalWrite(LED_PIN, LOW);  delay(1000);
}`;

const p2code = `const int BUZZER_PIN = 19;

void setup() {
  // Configure the GPIO pin to control the buzzer.
  pinMode(BUZZER_PIN, OUTPUT);
}

void loop() {
  // Start the sound (2000 Hz).
  tone(BUZZER_PIN, 2000);

  // Keep it sounding for half a second.
  delay(500);

  // Stop the sound.
  noTone(BUZZER_PIN);

  // Wait one second before repeating.
  delay(1000);
}`;

const p3code = `const int BUTTON_PIN = 18;
const int LED_PIN = 23;
const int BUZZER_PIN = 19;

// Ready to use: start and stop the buzzer sound.
// tone() must be started only once, so we remember if it is already sounding.
bool buzzing = false;

void buzzerOn() {
  if (!buzzing) {
    tone(BUZZER_PIN, 2000);
    buzzing = true;
  }
}

void buzzerOff() {
  if (buzzing) {
    noTone(BUZZER_PIN);
    buzzing = false;
  }
}

void setup() {
  // Not pressed = HIGH, pressed = LOW.
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  int state = digitalRead(BUTTON_PIN);

  // LOW means the button is pressed.
  if (state == LOW) {
    Serial.println("Switch PRESSED");
    digitalWrite(LED_PIN, HIGH);
    buzzerOn();
  } else {
    Serial.println("Switch NOT PRESSED");
    digitalWrite(LED_PIN, LOW);
    buzzerOff();
  }

  delay(100);
}`;

const p4code = `const int RED_PIN = 23;
const int BLUE_PIN = 22;
const int GREEN_PIN = 21;
const int YELLOW_PIN = 4;
const int BUZZER_PIN = 19;   // passive buzzer: needs tone()
const int SWITCH_PIN = 18;   // the other side of the switch goes to GND

void handleControl() {
  String device = server.arg("device");   // e.g. "red"
  String state  = server.arg("state");    // "on" or "off"

  // Which pin belongs to this device?  (-1 = unknown device)
  int pin = -1;
  if (device == "red") pin = RED_PIN;
  else if (device == "yellow") pin = YELLOW_PIN;
  else if (device == "blue") pin = BLUE_PIN;
  else if (device == "green") pin = GREEN_PIN;
  else if (device == "buzzer") pin = BUZZER_PIN;

  if (pin == -1) {
    server.send(404, "text/plain", "Unknown device: " + device);
    return;
  }

  // Switch it. For the buzzer we only remember the wish.
  if (pin == BUZZER_PIN) {
    webBuzzer = (state == "on");
  } else {
    if (state == "on") digitalWrite(pin, HIGH);
    else digitalWrite(pin, LOW);
  }

  // Reply to the page. The page shows this text under the buttons.
  server.send(200, "text/plain", device + " turned " + state);
}`;

const p5code = `// Settings: fill these in for your team. The organisers give you the values.
const char* WIFI_SSID = "YOUR_WIFI_NAME";
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";
const char* PICO_IP = "";               // "" = find the game controller automatically
const char* NODE_ID = "N01";            // your team's node ID
const char* TEAM_NAME = "My Team";      // shown on your phone page only

// Pins (kit pin map, same as the practicals)
const int RED_PIN = 23;      // main LED: link status and every event
const int BLUE_PIN = 22;
const int GREEN_PIN = 21;
const int YELLOW_PIN = 4;
const int BUZZER_PIN = 19;   // passive buzzer: sound with tone()`;

export const practicals: Practical[] = [
  {
    n: 1,
    slug: 'esp32',
    href: '/learn/esp32',
    title: 'LED blinking with the ESP32',
    label: 'LED blinking',
    inShort: 'You will wire an LED to an ESP32 pin and make it blink, using a named constant so the code is easy to change.',
    need: ['ESP32 development board', 'Breadboard and jumper wires', '1 red LED and a 220 Ω resistor', 'USB data cable', 'Arduino IDE 2.0 or later'],
    wire: "Connect GPIO 23 to the resistor, the resistor to the LED's long leg, and the short leg to GND. Then set the pin as an output and switch it on and off.",
    file: 'solution.ino',
    code: p1code,
    image: { src: '/img/m/vx-p01-wiring.png', alt: 'Practical 1 wiring: GPIO 23, resistor, LED, GND' },
    next: 'Practical 2, make a buzzer sound with tone().',
  },
  {
    n: 2,
    slug: 'esp32-buzzer',
    href: '/learn/esp32-buzzer',
    title: 'Buzzer with tone()',
    label: 'Buzzer',
    inShort: 'You will make a buzzer sound with tone() and stop it with noTone(), and learn why a passive buzzer needs a fast switching signal.',
    need: ['ESP32 development board', 'Breadboard and jumper wires', '1 passive buzzer module, 3 pins', 'USB data cable', 'Arduino IDE 2.0 or later'],
    wire: "Connect the buzzer module's VCC to 5V (the pin marked VIN or 5V), its I/O to GPIO 19 and its GND to GND. Follow the labels printed on your module, because the pin order can differ. Then start the sound with tone() and stop it with noTone().",
    file: 'solution.ino',
    code: p2code,
    image: { src: '/img/v/p02-wiring.png', alt: 'Practical 2 wiring: buzzer module VCC to 5V, I/O to GPIO 19, GND to GND' },
    next: 'Practical 3, read a push button.',
  },
  {
    n: 3,
    slug: 'esp32-push-button',
    href: '/learn/esp32-push-button',
    title: 'Push button input',
    label: 'Push button',
    inShort: 'You will read a push button with INPUT_PULLUP. While it is pressed the LED and the buzzer are on, and the Serial Monitor shows its state.',
    need: ['ESP32 development board', 'Breadboard and jumper wires', '1 push button, 4 legs', '1 red LED and a 220 Ω resistor', '1 passive buzzer module, 3 pins', 'USB data cable', 'Arduino IDE 2.0 or later'],
    wire: 'Connect one leg of the button to GPIO 18 and the diagonally opposite leg to GND. No resistor is needed, because INPUT_PULLUP uses the ESP32\'s own pull-up, so a pressed button reads LOW. Keep the LED on GPIO 23 with its 220 Ω resistor and the buzzer module on GPIO 19.',
    file: 'solution.ino',
    code: p3code,
    image: { src: '/img/v/p03-wiring.png', alt: 'Practical 3 wiring: button on GPIO 18, LED on GPIO 23, buzzer on GPIO 19' },
    next: 'Practical 4, put a website inside the ESP32.',
  },
  {
    n: 4,
    slug: 'esp32-web-control',
    href: '/learn/esp32-web-control',
    title: 'A website inside your ESP32',
    label: 'Web control',
    inShort: 'You will put a small website inside the ESP32. Your phone opens it, you press a button, and a real LED switches on. You add the Green and Yellow LEDs.',
    need: [
      'ESP32 development board',
      'Breadboard and jumper wires',
      '4 LEDs (red, blue, green, yellow) and 4 × 220 Ω resistors',
      '1 passive buzzer module and 1 push button',
      'USB data cable',
      'Arduino IDE 2.0 or later, and VS Code',
      'A phone and a 2.4 GHz Wi-Fi network',
    ],
    wire: 'Wire the red, blue, green and yellow LEDs to GPIO 23, 22, 21 and 4, each through its own 220 Ω resistor, with all the short legs to GND. Keep the buzzer module on GPIO 19 and the switch on GPIO 18. Then type your Wi-Fi name and password in PART 1, upload, and open the address from the Serial Monitor on your phone.',
    file: 'solution.ino (excerpt)',
    code: p4code,
    image: { src: '/img/m/vx-p04-wiring.png', alt: 'Practical 4 wiring: four LEDs, buzzer module and switch' },
    next: 'Practical 5, the grand finale: Doomsday Hangman.',
  },
  {
    n: 5,
    slug: 'esp32-grand-finale',
    href: '/learn/esp32-grand-finale',
    title: 'Grand finale: Doomsday Hangman',
    label: 'Grand finale',
    inShort: "Your ESP32 is your team's game terminal. All teams play the same hidden word at the same time, and your phone joins your own board's Wi-Fi.",
    need: [
      'ESP32 wired as in the practicals (see the kit wiring)',
      'USB data cable',
      'Arduino IDE 2.0 or later, board: ESP32 Dev Module',
      "Your team's node ID, from the organisers",
      'A phone (turn mobile data off)',
    ],
    wire: "The wiring is the same as in the practicals: LEDs on GPIO 23, 22, 21 and 4 and the buzzer on GPIO 19. Fill in the settings at the top of solution.ino, upload, then join your own board's Wi-Fi from your phone and open http://192.168.4.1. Each correct letter scores +10, the letter that completes the word +30, and a wrong letter -5.",
    file: 'solution.ino (excerpt)',
    code: p5code,
    image: { src: '/img/m/vx-kit-wiring.png', alt: 'VERTEX kit wiring: every part and its ESP32 pin' },
    next: 'That is the last practical in the VERTEX\'26 path.',
  },
];

export const getPractical = (slug: string) => practicals.find((p) => p.slug === slug);
