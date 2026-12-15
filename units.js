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

export function poundsToKg(pounds) {
  return pounds * 0.45359236;
}

export function kgToPounds(kg) {
  return kg / 0.45359236;
}

const US_GALLON_LITERS = 3.785411784;

export function litersToGallons(liters) {
  return liters / US_GALLON_LITERS;
}

export function gallonsToLiters(gallons) {
  return gallons * US_GALLON_LITERS;
}
