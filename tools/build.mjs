import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const { filename } = JSON.parse(read('hacs.json'));
const { shared, ...profiles } = JSON.parse(read('profiles.json'));
const drivers = Object.fromEntries(Object.entries(profiles).map(([name, profile]) => [
  name, { ...profile, entities: { ...shared, ...profile.entities } },
]));
const check = process.argv.includes('--check');

function output(file, content) {
  const url = new URL(file, root);
  if (check) {
    if (read(file) !== content) throw new Error(`${file} verschilt van de bron. Draai npm run build.`);
    return;
  }
  mkdirSync(new URL('./', url), { recursive: true });
  writeFileSync(url, content);
}

const header = "# Gegenereerd met npm run build.\n";

function dashboardPreset(driver, view) {
  return `${header}strategy:
  type: custom:adlar-heatpump
${driver ? `  driver: ${driver}\n` : ""}${view ? `  view: ${view}\n` : ""}`;
}

output(`dist/${filename}`, [
  "// Gegenereerd met npm run build. Zie src/ en profiles.json.",
  `const ADLAR_PROFILES = ${JSON.stringify(drivers, null, 2)};`,
  read("src/base-card.js").trimEnd(),
  read("src/overview-card.js").trimEnd(),
  read("src/schema-card.js").trimEnd(),
  read("src/pump-nav.js").trimEnd(),
  read("src/p-values-card.js").trimEnd(),
  read("src/dashboard-companion.js").trimEnd(),
  "",
].join("\n\n").trimEnd() + "\n");

output("dashboards/adlar-heatpump.yaml", dashboardPreset());
for (const driver of Object.keys(drivers)) {
  output(`dashboards/${driver}.yaml`, dashboardPreset(driver, "overview"));
  output(`dashboards/${driver}-bediening.yaml`, dashboardPreset(driver, "controls"));
  output(`dashboards/${driver}-schema.yaml`, dashboardPreset(driver, "schema"));
}
