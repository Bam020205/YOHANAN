#include <DHT.h>
#include <CO2Sensor.h>

// ----- DHT22 -----
#define DHTPIN A2
#define DHTTYPE DHT22
DHT dht(DHTPIN, DHTTYPE);

// ----- CO₂ Sensor -----
CO2Sensor co2Sensor(A0, 0.99, 100); // Pin A0, EMA Alpha 0.99, RZero 100

// ----- Ultrasonic Sensor 1 -----
#define TRIG1 3
#define ECHO1 4

// ----- Ultrasonic Sensor 2 -----
#define TRIG2 A3
#define ECHO2 13

// ----- Motor Driver -----
#define IN1 6
#define IN2 7
#define IN3 8
#define IN4 9
#define ENA 10
#define ENB 11

// ----- Buzzer -----
#define BUZZER_PIN 5

// ----- Thresholds -----
#define CO2_THRESHOLD 600   // ppm
#define HUMIDITY_THRESHOLD 90.0 // %

void setup() {
  Serial.begin(9600);
  Serial.println("=== Robot Initialized ===");

  dht.begin();
  co2Sensor.calibrate();

  pinMode(TRIG1, OUTPUT);
  pinMode(ECHO1, INPUT);
  pinMode(TRIG2, OUTPUT);
  pinMode(ECHO2, INPUT);

  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
  pinMode(ENA, OUTPUT);
  pinMode(ENB, OUTPUT);

  pinMode(BUZZER_PIN, OUTPUT);

  analogWrite(ENA, 150); // Motor speed control
  analogWrite(ENB, 150);
}

void loop() {
  float humidity = dht.readHumidity();
  int co2 = co2Sensor.read();

  Serial.print("Humidity: ");
  Serial.print(humidity);
  Serial.print("% | CO2: ");
  Serial.print(co2);
  Serial.println(" ppm");

  float dist1 = getDistance(TRIG1, ECHO1);
  float dist2 = getDistance(TRIG2, ECHO2);

  Serial.print("Dist1: ");
  Serial.print(dist1);
  Serial.print(" cm | Dist2: ");
  Serial.println(dist2);

  // Detection condition
  if (co2 >= CO2_THRESHOLD && humidity >= HUMIDITY_THRESHOLD) {
    stopMotors();
    Serial.println("Condition met: High CO2 & High Humidity. Alarm ON...");
    for (int i = 0; i < 30; i++) { // 30 seconds alarm
      digitalWrite(BUZZER_PIN, HIGH);
      delay(500);
      digitalWrite(BUZZER_PIN, LOW);
      delay(500);
    }
    while (true); // Stop completely
  }

  // Obstacle avoidance
  if (dist1 < 20 || dist2 < 20) {
    stopMotors();
    delay(300);
    if (dist1 < dist2) {
      turnRight();
    } else {
      turnLeft();
    }
    delay(500);
  } else {
    moveForward();
  }

  delay(100);
}

// ----- Get Distance -----
float getDistance(int trigPin, int echoPin) {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  long duration = pulseIn(echoPin, HIGH, 30000);
  float distance = duration * 0.034 / 2;
  if (distance == 0) distance = 400; // No reading
  return distance;
}

// ----- Motor Control -----
void moveForward() {
  digitalWrite(IN1, HIGH);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH);
  digitalWrite(IN4, LOW);
}

void stopMotors() {
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, LOW);
}

void turnLeft() {
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, HIGH);
  digitalWrite(IN3, HIGH);
  digitalWrite(IN4, LOW);
}

void turnRight() {
  digitalWrite(IN1, HIGH);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, HIGH);
}
