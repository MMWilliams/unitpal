# unitpal

Tiny, zero-dependency unit conversions that run in the browser and Node.js.
No build step, no dependencies, no surprises.

## What's included

- `feetToInches(feet)`
- `inchesToFeet(inches)`
- `milesToKm(miles)`
- `kmToMiles(km)`
- `fahrenheitToCelsius(fahrenheit)`
- `celsiusToFahrenheit(celsius)`
- `poundsToKg(pounds)`
- `kgToPounds(kg)`

Each function is small and pure: give in, get out, nothing else happens.

## Usage

`unitpal` ships as an ES module.

```js
import { feetToInches, celsiusToFahrenheit } from 'unitpal';

feetToInches(2);               // => 24
celsiusToFahrenheit(100);      // => 212
```

Drop the file into a project and import a local path if you aren't using a
package:

```js
import { milesToKm } from './units.js';
milesToKm(5);                  // => 8.04672
```

## Running the tests

This project has no runtime or dev dependencies. You only need Node.js 20 or
newer.

```bash
npm test
```

That runs `node --test`, which discovers and runs every `*.test.js` file.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). In short: fork, branch, add a test
for every change, and send a pull request.

## License

MIT. See [LICENSE](./LICENSE).
