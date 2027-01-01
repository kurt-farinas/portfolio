// Builds src/data/phTowns.json, the Philippine places Ask the Duck can name after a visitor shares their spot.
// Source: GeoNames cities1000 (places of 1,000+ people), CC BY 4.0, as the JSON copy at
// https://raw.githubusercontent.com/lutangar/cities.json/master/cities.json
// Run: node scripts/make-ph-towns.mjs <downloaded cities.json>
import { readFileSync, writeFileSync } from 'node:fs';

const rows = JSON.parse(readFileSync(process.argv[2], 'utf8')).filter(({ country }) => country === 'PH');
const times = new Map();
for (const { name } of rows) times.set(name, (times.get(name) || 0) + 1);

// [name, latitude, longitude], plus a 1 when another place has the same name.
const places = rows
  .map(({ name, lat, lng }) => [name, +(+lat).toFixed(3), +(+lng).toFixed(3), ...(times.get(name) > 1 ? [1] : [])])
  .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1] || a[2] - b[2]));

const file = new URL('../src/data/phTowns.json', import.meta.url);
writeFileSync(file, '[\n' + places.map(place => JSON.stringify(place)).join(',\n') + '\n]\n');
console.log(places.length + ' places, ' + places.filter(place => place[3]).length + ' with a shared name');
