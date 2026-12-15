import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  feetToInches,
  inchesToFeet,
  milesToKm,
  kmToMiles,
  fahrenheitToCelsius,
  celsiusToFahrenheit,
  poundsToKg,
  kgToPounds,
  litersToGallons,
  gallonsToLiters,
} from './units.js';

test('feetToInches multiplies by 12', () => {
  assert.equal(feetToInches(1), 12);
  assert.equal(feetToInches(2.5), 30);
  assert.equal(feetToInches(0), 0);
});

test('inchesToFeet divides by 12', () => {
  assert.equal(inchesToFeet(12), 1);
  assert.equal(inchesToFeet(30), 2.5);
  assert.equal(inchesToFeet(0), 0);
});

test('feetToInches and inchesToFeet are inverses', () => {
  assert.ok(Math.abs(inchesToFeet(feetToInches(3.25)) - 3.25) < 1e-9);
});

test('milesToKm converts miles to kilometers', () => {
  assert.ok(Math.abs(milesToKm(1) - 1.609344) < 1e-9);
  assert.ok(Math.abs(milesToKm(0)) < 1e-9);
});

test('kmToMiles converts kilometers to miles', () => {
  assert.ok(Math.abs(kmToMiles(1.609344) - 1) < 1e-9);
  assert.ok(Math.abs(kmToMiles(0)) < 1e-9);
});

test('milesToKm and kmToMiles are inverses', () => {
  assert.ok(Math.abs(kmToMiles(milesToKm(5)) - 5) < 1e-9);
});

test('fahrenheitToCelsius maps freezing and boiling points', () => {
  assert.ok(Math.abs(fahrenheitToCelsius(32)) < 1e-9);
  assert.ok(Math.abs(fahrenheitToCelsius(212) - 100) < 1e-9);
  assert.ok(Math.abs(fahrenheitToCelsius(-40) - (-40)) < 1e-9);
});

test('celsiusToFahrenheit maps freezing and boiling points', () => {
  assert.ok(Math.abs(celsiusToFahrenheit(0) - 32) < 1e-9);
  assert.ok(Math.abs(celsiusToFahrenheit(100) - 212) < 1e-9);
  assert.ok(Math.abs(celsiusToFahrenheit(-40) - (-40)) < 1e-9);
});

test('fahrenheitToCelsius and celsiusToFahrenheit are inverses', () => {
  assert.ok(Math.abs(celsiusToFahrenheit(fahrenheitToCelsius(98.6)) - 98.6) < 1e-9);
});

test('poundsToKg converts pounds to kilograms', () => {
  assert.ok(Math.abs(poundsToKg(1) - 0.45359236) < 1e-9);
  assert.ok(Math.abs(poundsToKg(0)) < 1e-9);
});

test('kgToPounds converts kilograms to pounds', () => {
  assert.ok(Math.abs(kgToPounds(0.45359236) - 1) < 1e-9);
  assert.ok(Math.abs(kgToPounds(0)) < 1e-9);
});

test('poundsToKg and kgToPounds are inverses', () => {
  assert.ok(Math.abs(kgToPounds(poundsToKg(5)) - 5) < 1e-9);
  assert.ok(Math.abs(kgToPounds(poundsToKg(10)) - 10) < 1e-9);
});

test('gallonsToLiters converts US gallons to liters', () => {
  assert.ok(Math.abs(gallonsToLiters(1) - 3.785411784) < 1e-9);
  assert.ok(Math.abs(gallonsToLiters(0)) < 1e-9);
});

test('litersToGallons converts liters to US gallons', () => {
  assert.ok(Math.abs(litersToGallons(3.785411784) - 1) < 1e-9);
  assert.ok(Math.abs(litersToGallons(0)) < 1e-9);
});

test('litersToGallons and gallonsToLiters are inverses', () => {
  assert.ok(Math.abs(gallonsToLiters(litersToGallons(7)) - 7) < 1e-9);
  assert.ok(Math.abs(litersToGallons(gallonsToLiters(3)) - 3) < 1e-9);
});
