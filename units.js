export function feetToInches(feet) {
  return feet * 12;
}

export function inchesToFeet(inches) {
  return inches / 12;
}

export function milesToKm(miles) {
  return miles * 1.609344;
}

export function kmToMiles(km) {
  return km / 1.609344;
}

export function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * (5 / 9);
}

export function celsiusToFahrenheit(celsius) {
  return celsius * (9 / 5) + 32;
}
