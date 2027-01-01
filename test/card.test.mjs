import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';

const dist = readFileSync(new URL('../dist/adlar-heatpump-card.js', import.meta.url), 'utf8');
const registered = new Map();
const window = {};

class TestElement {
  attachShadow() {
    const byId = new Map();
    let labels = [], links = [];
    return {
      set innerHTML(html) {
        this.html = html;
        byId.clear();
        labels = Array.from(html.matchAll(/data-entity-label="([^"]+)">([^<]*)</g),
          ([, key, textContent]) => ({ dataset: { entityLabel: key }, textContent }));
        links = Array.from(html.matchAll(/data-k="([^"]+)"/g), ([, k]) => {
          const classes = new Set();
          const classList = { toggle: (name, on) => { if (on) classes.add(name); else classes.delete(name); }, contains: (name) => classes.has(name) };
          return { dataset: { k }, classList, addEventListener(type, listener) { this[type] = listener; } };
        });
        for (const [, id] of html.matchAll(/\bid="([^"]+)"/g)) {
          byId.set(id, { style: { setProperty() {} }, classList: { toggle() {} }, setAttribute() {}, addEventListener(type, listener) { this[type] = listener; } });
        }
      },
      getElementById(id) { return byId.get(id) ?? null; },
      querySelectorAll(selector) { return { "[data-entity-label]": labels, "[data-k]": links }[selector] ?? []; },
    };
  }
}

runInNewContext(dist, {
  HTMLElement: TestElement,
  CustomEvent: class { constructor(type, { detail }) { Object.assign(this, { type, detail }); } },
  window,
  customElements: {
    get: (name) => registered.get(name),
    define: (name, cls) => registered.set(name, cls),
  },
});
const Card = registered.get('adlar-heatpump-card');

const cases = {
  modbus: {
    supply: 'sensor.adlar_heatpump_modbus_measure_temperature_outlet',
    returning: 'sensor.adlar_heatpump_modbus_measure_temperature_inlet',
    mode: 'select.adlar_heatpump_modbus_adlar_mode',
    cooling: '0',
  },
  tuya: {
    supply: 'sensor.adlar_heatpump_tuya_measure_temperature_temp_bottom',
    returning: 'sensor.adlar_heatpump_tuya_measure_temperature_temp_top',
    mode: 'select.adlar_heatpump_tuya_adlar_enum_mode',
    cooling: 'cold',
  },
  aurora3: {
    supply: 'sensor.adlar_heatpump_aurora3_measure_temperature_outlet',
    returning: 'sensor.adlar_heatpump_aurora3_measure_temperature_inlet',
    mode: 'select.adlar_heatpump_aurora3_adlar_mode_aurora3',
    cooling: '1',
  },
};

function snapshot(card, readings) {
  return {
    states: Object.fromEntries(Object.entries(readings)
      .map(([key, state]) => [card._e[key], { state: String(state), attributes: {} }])),
  };
}

for (const [driver, expected] of Object.entries(cases)) {
  test(`${driver}: juiste sensoren, waterkring en modus`, () => {
    const card = new Card();
    card.setConfig({ driver });
    assert.equal(card._e.supply, expected.supply);
    assert.equal(card._e.return, expected.returning);
    assert.equal(card._e.mode, expected.mode);
    assert.equal(card._e.cop, `sensor.adlar_heatpump_${driver}_adlar_cop`);
    card.hass = snapshot(card, { supply: 37, return: 30, flow: 15, online: 'on', mode: expected.cooling, power_switch: 'on', comp_hz: 32, cop: 4.12 });
    assert.equal(card._$('v-sup').textContent, '37 °C');
    assert.equal(card._$('v-ret').textContent, '30 °C');
    assert.equal(card._$('s-cop').textContent, '4,1');
    assert.equal(card._$('s-mode').textContent, 'Koelen');
    assert.equal(card._$('status').textContent, 'Koelen · 32 Hz');
  });
}

test('Tuya toont de koudemiddelkring met alleen de driverconfiguratie', () => {
  const card = new Card();
  card.setConfig({ driver: 'tuya' });
  card.hass = {
    states: {
      'sensor.adlar_heatpump_tuya_measure_temperature_coiler_temp': { state: '3', attributes: {} },
      'sensor.adlar_heatpump_tuya_measure_temperature_venting_temp': { state: '42', attributes: {} },
      'sensor.adlar_heatpump_tuya_measure_temperature_coiler_temp_f': { state: '4', attributes: {} },
      'sensor.adlar_heatpump_tuya_measure_temperature_temp_current_f': { state: '39', attributes: {} },
      'sensor.adlar_heatpump_tuya_adlar_measure_pulse_steps_temp_current': {
        state: '206', attributes: { unit_of_measurement: 'Pulse-steps' },
      },
    },
  };
  assert.equal(card._$('v-coil').textContent, '3 °C');
  assert.equal(card._$('v-exh').textContent, '42 °C');
  assert.equal(card._$('v-suc').textContent, '4 °C');
  assert.equal(card._$('v-hps').textContent, '39 °C');
  assert.equal(card._$('v-eev').textContent, '206 steps');
});

test('ventilator staat in de gemeten eenheid en het expansieventiel in steps', () => {
  const cases = [
    ['tuya', 'Hz', '20', '20 Hz', '20 Hz (300 RPM)'], ['modbus', 'Hz', '34', '34 Hz', '34 Hz (510 RPM)'],
    ['tuya', 'Hz', '0', '0 Hz'], ['tuya', 'Hz', 'unknown', '–'], ['aurora3', 'RPM', '620', '620 RPM'], ['modbus', '%', '40', '40 %'],
  ];
  for (const [driver, unit, state, expected, inSchema = expected] of cases) {
    for (const type of ['adlar-heatpump-card', 'adlar-heatpump-schema-card']) {
      const card = new (registered.get(type))();
      card.setConfig({ driver });
      const hass = snapshot(card, { fan_hz: state, eev: 250 });
      hass.states[card._e.fan_hz].attributes.unit_of_measurement = unit;
      hass.states[card._e.eev].attributes.unit_of_measurement = driver === 'tuya' ? 'Pulse-steps' : 'steps';
      card.hass = hass;
      const schema = type.includes('schema');
      if (schema || state !== 'unknown') assert.equal(card._$(schema ? 's-fan' : 'v-fan').textContent, schema ? inSchema : expected, `${type} ${driver}`);
      assert.equal(card._$(schema ? 's-eev' : 'v-eev').textContent, '250 steps');
    }
  }
});

test('kaartlabels laten de naam van de pomp weg', () => {
  const card = new Card();
  card.setConfig({ driver: 'tuya' });
  const hass = snapshot(card, { power: 1000, cop: 4 });
  Object.assign(hass.states[card._e.power], { entity_id: card._e.power, attributes: { friendly_name: 'Adlar Tuya Vermogen' } });
  const asked = [];
  // Zoals Home Assistant: zonder eigen naam komt er een lege tekst terug
  hass.formatEntityName = (state, name) => { asked.push(name); return state.entity_id === card._e.power ? 'Vermogen' : ''; };
  card.hass = hass;
  const label = (key) => card._root.querySelectorAll('[data-entity-label]').find((element) => element.dataset.entityLabel === key).textContent;
  assert.equal(label('power'), 'Vermogen');
  assert.equal(label('cop'), 'COP (actueel)');
  assert.ok(asked.length && asked.every(({ type }) => type === 'entity'));
});

test('Tuya toont externe energie en binnentemperatuur met alleen de driverconfiguratie', () => {
  const card = new Card();
  card.setConfig({ driver: 'tuya' });
  assert.equal(card._e.power, 'sensor.adlar_heatpump_tuya_adlar_external_power');
  assert.equal(card._e.energy_today, 'sensor.adlar_heatpump_tuya_adlar_external_energy_daily');
  assert.equal(card._e.indoor_temperature, 'sensor.adlar_heatpump_tuya_measure_temperature_indoor');
  card.hass = snapshot(card, { power: 1518.3, energy_today: 5.244789, indoor_temperature: 21.8 });
  assert.equal(card._$('s-pw').textContent, '1,52 kW');
  assert.equal(card._$('s-today').textContent, '5,24 kWh');
  assert.equal(card._$('v-emos').textContent, '21,8 °C');
  assert.equal(card._infoEntityId('thermostat'), card._e.indoor_temperature);

  card.hass = snapshot(card, {
    power: 'unavailable', power_fallback: 900, energy_today: 'unknown', energy_today_fallback: 2.5,
  });
  assert.equal(card._$('s-pw').textContent, '900 W');
  assert.equal(card._$('s-today').textContent, '2,50 kWh');
  assert.equal(card._infoEntityId('power'), card._e.power_fallback);
  assert.equal(card._infoEntityId('energy_today'), card._e.energy_today_fallback);
});

test('Tuya volgt terugkerende entiteiten per pomp zonder nieuwe kaartconfiguratie', async () => {
  const card = new Card();
  card.setConfig({ driver: 'tuya' });
  const legacyIndoor = 'sensor.adlar_heatpump_measure_temperature_indoor';
  const otherIndoor = 'sensor.andere_pomp_binnentemperatuur';
  const legacyPressure = 'sensor.adlar_heatpump_measure_temperature_temp_current_f_2';
  const customPower = 'sensor.mijn_tuya_vermogen';
  const registry = [
    registryEntry('other', 'deviceB', 'adlar_enum_mode', 'select.andere_pomp_modus'),
    registryEntry('other', 'deviceB', 'measure_temperature.temp_bottom', 'sensor.andere_pomp_aanvoer'),
    registryEntry('other', 'deviceB', 'measure_temperature.indoor', otherIndoor),
    registryEntry('tuya', 'deviceA', 'adlar_enum_mode', card._e.mode),
    registryEntry('tuya', 'deviceA', 'measure_temperature.temp_bottom', card._e.supply),
    registryEntry('tuya', 'deviceA', 'adlar_external_power', customPower),
    registryEntry('tuya', 'deviceA', 'measure_temperature.temp_current_f', legacyPressure),
    registryEntry('tuya', 'deviceA', 'measure_temperature.indoor', legacyIndoor),
  ];
  const hass = { ...snapshot(card, { supply: 43 }), ...fakeHass(registry), entities: {} };
  hass.states[legacyIndoor] = { state: '21.8', attributes: {} };
  hass.states[otherIndoor] = { state: '14', attributes: {} };
  hass.states[legacyPressure] = { state: '39', attributes: {} };
  hass.states[customPower] = { state: '1518', attributes: {} };
  card.hass = hass;
  await card._entityLookup.promise;
  assert.equal(card._$('v-emos').textContent, '21,8 °C');
  assert.equal(card._infoEntityId('thermostat'), legacyIndoor);
  assert.equal(card._$('v-hps').textContent, '39 °C');
  assert.equal(card._infoEntityId('hp_sat'), legacyPressure);
  assert.equal(card._$('s-pw').textContent, '1,52 kW');

  delete hass.states[legacyIndoor];
  delete hass.states[legacyPressure];
  registry.splice(-2);
  card.hass = { ...hass, entities: {} };
  await card._entityLookup.promise;
  assert.equal(card._$('v-emos').textContent, '–');
  assert.equal(card._$('v-hps').textContent, '–');

  const driverIndoor = 'sensor.adlar_heatpump_tuya_measure_temperature_indoor';
  const driverPressure = 'sensor.adlar_heatpump_tuya_measure_temperature_temp_current_f';
  registry.push(
    registryEntry('tuya', 'deviceA', 'measure_temperature.indoor', driverIndoor),
    registryEntry('tuya', 'deviceA', 'measure_temperature.temp_current_f', driverPressure),
  );
  hass.states[driverIndoor] = { state: '22.2', attributes: {} };
  hass.states[driverPressure] = { state: '42', attributes: {} };
  card.hass = { ...hass, entities: {} };
  await card._entityLookup.promise;
  assert.equal(card._$('v-emos').textContent, '22,2 °C');
  assert.equal(card._infoEntityId('thermostat'), driverIndoor);
  assert.equal(card._$('v-hps').textContent, '42 °C');
  assert.equal(card._infoEntityId('hp_sat'), driverPressure);
  assert.equal(card._infoEntityId('power'), customPower);
});

test('een losse kaart houdt twee Tuya-pompen gescheiden en behoudt expliciete sensoren', async () => {
  const entries = [
    registryEntry('a', 'deviceA', 'adlar_enum_mode', 'select.eerste_modus'),
    registryEntry('a', 'deviceA', 'measure_temperature.temp_bottom', 'sensor.eerste_aanvoer'),
    registryEntry('a', 'deviceA', 'adlar_cop', 'sensor.eerste_cop'),
    registryEntry('b', 'deviceB', 'adlar_enum_mode', 'select.tweede_modus'),
    registryEntry('b', 'deviceB', 'measure_temperature.temp_bottom', 'sensor.tweede_aanvoer'),
    registryEntry('b', 'deviceB', 'adlar_cop', 'sensor.tweede_cop'),
    registryEntry('b', 'deviceB', 'adlar_external_power', 'sensor.tweede_vermogen'),
  ];
  const card = new Card();
  const hass = fakeHass(entries);
  hass.states = {};
  card.setConfig({ driver: 'tuya' });
  card.hass = hass;
  await card._entityLookup.promise;
  assert.equal(card._infoEntityId('cop'), null);

  card.setConfig({ driver: 'tuya', entities: { supply: 'sensor.tweede_aanvoer', power: 'sensor.mijn_meter' } });
  card.hass = hass;
  await card._entityLookup.promise;
  assert.equal(card._infoEntityId('cop'), 'sensor.tweede_cop');
  assert.equal(card._infoEntityId('power'), 'sensor.mijn_meter');
});

test('een gekoppelde thermostaat en expliciete energiemetingen gaan voor', () => {
  const card = new Card();
  card.setConfig({
    driver: 'tuya',
    entities: { thermostat: 'climate.woonkamer', power: 'sensor.eigen_meter', energy_today: null },
  });
  const hass = snapshot(card, { thermostat: 'heat', indoor_temperature: 21.8, power_fallback: 900 });
  hass.states['climate.woonkamer'].attributes = { current_temperature: 20.5, temperature: 22 };
  card.hass = hass;
  assert.equal(card._$('v-emos').textContent, '20,5° → 22,0°');
  assert.equal(card._infoEntityId('thermostat'), 'climate.woonkamer');
  assert.equal(card._$('s-pw').textContent, '–');
  assert.equal(card._$('s-today'), null);
});

test('overschrijvingen voor een ander apparaat gaan voor op de standaardentiteiten', () => {
  const card = new Card();
  card.setConfig({ driver: 'tuya', entities: { supply: 'sensor.pomp_b_aanvoer', cop: null } });
  card.hass = snapshot(card, { supply: 36, return: 31, flow: 12, power: 1000, online: 'on', comp_hz: 25 });
  assert.equal(card._e.supply, 'sensor.pomp_b_aanvoer');
  assert.equal(card._$('s-heat').textContent, '4,19 kW');
  assert.equal(card._$('s-cop').textContent, '4,2');
});

test('een onmogelijke warmteafgifte blijft leeg', () => {
  const card = new Card();
  card.setConfig({ driver: 'modbus' });
  // Retour fout gelezen: 12 L/min × 90 K = 75 kW; de sensor van de integratie is dan onbekend
  card.hass = snapshot(card, { supply: 95, return: 5, flow: 12, power: 1000, online: 'on', comp_hz: 25, heat: 'unknown' });
  assert.equal(card._$('s-heat').textContent, '–');
  card.hass = snapshot(card, { supply: 95, return: 5, flow: 12, power: 1000, online: 'on', comp_hz: 0, heat: 'unknown' });
  assert.equal(card._$('s-heat').textContent, '0,00 kW');
});

test('ontbrekende waarden blijven leeg en een offline pomp krijgt eigen status', () => {
  const card = new Card();
  card.setConfig({ driver: 'modbus' });
  card.hass = snapshot(card, { online: 'off', comp_hz: 29, power_switch: 'on' });
  assert.equal(card._$('v-sup').textContent, '–');
  assert.equal(card._$('status').textContent, 'Geen verbinding');
  assert.equal(window.customCards[0].type, 'adlar-heatpump-card');
  assert.throws(() => card.setConfig({ driver: 'other' }), /Kies driver/);
});

test('kaartlabels volgen de Home Assistant-naam en gebruiken een leesbare fallback', () => {
  const card = new Card();
  card.setConfig({ driver: 'tuya' });
  const hass = snapshot(card, { supply: 37, power: 1000 });
  hass.states[card._e.supply].attributes.friendly_name = 'Wateruittredetemperatuur';
  hass.states[card._e.power].attributes.friendly_name = 'Warmtepomp elektrisch vermogen';
  card.hass = hass;

  const labels = card._root.querySelectorAll('[data-entity-label]');
  const label = (key) => labels.find((element) => element.dataset.entityLabel === key).textContent;
  assert.equal(label('supply'), 'Wateruittredetemperatuur');
  assert.equal(label('power'), 'Warmtepomp elektrisch vermogen');
  assert.equal(label('cop'), 'COP (actueel)');

  hass.states[card._e.power].attributes.friendly_name = 'Mijn vermogenssensor';
  card.hass = hass;
  assert.equal(label('power'), 'Mijn vermogenssensor');

  delete hass.states[card._e.power].attributes.friendly_name;
  card.hass = hass;
  assert.equal(label('power'), 'Elektrisch');
});

const Dashboard = registered.get('ll-strategy-dashboard-adlar-heatpump');

function registryEntry(pump, device, capability, entityId, overrides = {}) {
  return {
    platform: 'adlar_heatpump',
    config_entry_id: pump,
    device_id: device,
    unique_id: `${pump}_${capability}`,
    entity_id: entityId,
    ...overrides,
  };
}

// Entiteiten in een gewone kaart; de eigen kaarten hebben een object met rollen
function rowIds(card) {
  return Array.isArray(card.entities) ? card.entities.map(({ entity }) => entity) : [];
}

function fakeHass(entries, devices = {}) {
  return {
    devices,
    async callWS(request) {
      assert.equal(request.type, 'config/entity_registry/list');
      return entries;
    },
  };
}

test('de strategie staat in de dashboardkiezer', () => {
  assert.equal(window.customStrategies[0].type, 'adlar-heatpump');
  assert.equal(window.customStrategies[0].strategyType, 'dashboard');
  assert.equal(Dashboard.getCreateSuggestions().title, 'Adlar Castra Heatpump');
});

test('alle drivers en meerdere pompen van hetzelfde type krijgen correct gekoppelde tabbladen', async () => {
  const fixtures = [
    { pump: 'a', device: 'deviceA', driver: 'modbus', mode: 'adlar_mode', supply: 'measure_temperature.outlet' },
    { pump: 'b', device: 'deviceB', driver: 'tuya', mode: 'adlar_enum_mode', supply: 'measure_temperature.temp_bottom' },
    { pump: 'c', device: 'deviceC', driver: 'aurora3', mode: 'adlar_mode_aurora3', supply: 'measure_temperature.outlet' },
    { pump: 'd', device: 'deviceD', driver: 'modbus', mode: 'adlar_mode', supply: 'measure_temperature.outlet' },
  ];
  const entries = fixtures.flatMap(({ pump, device, mode, supply }) => [
    registryEntry(pump, device, mode, `select.modus_${pump}`),
    registryEntry(pump, device, supply, `sensor.hernoemde_aanvoer_${pump}`),
    registryEntry(pump, device, 'onoff', `switch.bediening_${pump}`),
  ]);

  const hass = fakeHass(entries, { deviceA: { name_by_user: 'Pomp A' } });
  const result = await Dashboard.generate({}, hass);
  assert.equal(result.views.length, 16); // per pomp: overzicht, schema, bediening en diagnose
  assert.equal(new Set(result.views.map(({ path }) => path)).size, 16);
  for (const { pump, device, driver } of fixtures) {
    const path = `pomp-${pump}-${device.toLowerCase()}`;
    const overview = result.views.find((view) => view.path === path);
    const controls = result.views.find((view) => view.path === `${path}-bediening`);
    assert.equal(overview.cards[0].driver, driver);
    assert.equal(overview.cards[0].entities.supply, `sensor.hernoemde_aanvoer_${pump}`);
    assert.equal(overview.cards[0].entities.return, null);
    assert.equal(overview.cards[0].entities.online, null);
    assert.ok(controls.cards.some((card) => rowIds(card).includes(`switch.bediening_${pump}`)));
    for (const otherPump of fixtures.filter((other) => other.pump !== pump)) {
      assert.ok(!JSON.stringify(controls).includes(`switch.bediening_${otherPump.pump}`));
    }
  }
  assert.equal(result.views.find(({ path }) => path === 'pomp-a-devicea').title, 'Pomp A');

  // Eén tabblad per pomp; de rest is een subweergave met een weg terug en een knoppenrij binnen dezelfde pomp
  const paths = new Set(result.views.map(({ path }) => path));
  assert.equal(result.views.filter((view) => !view.subview).map(({ path }) => path).sort().join(), fixtures.map(({ pump, device }) => `pomp-${pump}-${device.toLowerCase()}`).join());
  for (const view of result.views) {
    const nav = view.type === 'panel' ? view.cards[0].cards[0] : view.badges[0];
    const base = nav.links[0].path;
    assert.equal(nav.type, 'custom:adlar-heatpump-nav');
    assert.equal(nav.links.map(({ title }) => title).join(), 'Overzicht,Schema,Bediening,Diagnose');
    assert.ok(nav.links.every(({ path }) => paths.has(path) && path.startsWith(base)));
    assert.equal(nav.links.filter(({ active }) => active).map(({ path }) => path).join(), view.path);
    assert.equal(view.back_path, view.subview ? base : undefined);
  }
  for (const { subview, badges } of (await Dashboard.generate({ view: 'overview' }, hass)).views) assert.equal(subview ?? badges, undefined);

  const filtered = await Dashboard.generate({ driver: 'tuya', view: 'controls' }, hass);
  assert.equal(filtered.views.length, 1);
  assert.equal(filtered.views[0].path, 'pomp-b-deviceb-bediening');
});

test('uitgeschakelde, verborgen en vreemde entiteiten belanden niet in de bediening', async () => {
  const entries = [
    registryEntry('a', 'deviceA', 'adlar_mode', 'select.pomp_mode', { disabled_by: 'user' }),
    registryEntry('a', 'deviceA', 'onoff', 'switch.pomp_hidden', { hidden_by: 'user' }),
    registryEntry('a', 'deviceB', 'target_temperature', 'number.andere_pomp'),
    registryEntry('a', 'deviceA', 'target_temperature', 'number.andere_integratie', { platform: 'hue' }),
    registryEntry('a', 'deviceA', 'target_temperature', 'number.andere_koppeling', { unique_id: 'b_target_temperature' }),
    registryEntry('a', 'deviceA', 'target_temperature', 'number.eerste_setpoint'),
    registryEntry('a', 'deviceA', 'target_temperature', 'number.tweede_setpoint'),
  ];

  const result = await Dashboard.generate({}, fakeHass(entries));
  assert.equal(result.views.length, 1);
  const card = result.views[0].cards[0];
  assert.equal(card.driver, 'modbus');
  assert.equal(card.entities.mode, null);
  assert.equal(card.entities.power_switch, null);
  assert.equal(card.entities.setpoint, null);
});

test('nieuwe en oude entiteit-ID’s blijven per pomp gekoppeld', async () => {
  const entries = [
    registryEntry('tuya', 'deviceT', 'adlar_enum_mode', cases.tuya.mode),
    registryEntry('tuya', 'deviceT', 'adlar_cop', 'sensor.adlar_heatpump_tuya_adlar_cop'),
    registryEntry('tuya', 'deviceT', 'onoff', 'switch.adlar_heatpump_tuya_onoff'),
    registryEntry('aurora3', 'deviceA', 'adlar_mode_aurora3', 'select.adlar_heatpump_adlar_mode_aurora3'),
    registryEntry('aurora3', 'deviceA', 'adlar_cop', 'sensor.adlar_heatpump_adlar_cop_2'),
    registryEntry('aurora3', 'deviceA', 'onoff', 'switch.adlar_heatpump_onoff_2'),
  ];
  const result = await Dashboard.generate({}, fakeHass(entries));
  for (const [driver, device, suffix] of [['tuya', 'devicet', 'tuya_'], ['aurora3', 'devicea', '']]) {
    const path = `pomp-${driver}-${device}`;
    const instanceSuffix = suffix ? '' : '_2';
    const overview = result.views.find((view) => view.path === path);
    const controls = result.views.find((view) => view.path === `${path}-bediening`);
    assert.equal(overview.cards[0].entities.cop, `sensor.adlar_heatpump_${suffix}adlar_cop${instanceSuffix}`);
    assert.ok(controls.cards.some((card) => rowIds(card).includes(`switch.adlar_heatpump_${suffix}onoff${instanceSuffix}`)));
  }

  // Het register behoudt de capability en het apparaat als de oude entiteit terugkomt onder de nieuwe naam.
  entries[4].entity_id = 'sensor.adlar_heatpump_aurora3_adlar_cop';
  entries[5].entity_id = 'switch.adlar_heatpump_aurora3_onoff';
  const regenerated = await Dashboard.generate({}, fakeHass(entries));
  const overview = regenerated.views.find((view) => view.path === 'pomp-aurora3-devicea');
  const controls = regenerated.views.find((view) => view.path === 'pomp-aurora3-devicea-bediening');
  assert.equal(overview.cards[0].entities.cop, 'sensor.adlar_heatpump_aurora3_adlar_cop');
  assert.ok(controls.cards.some((card) => rowIds(card).includes('switch.adlar_heatpump_aurora3_onoff')));
});

test('een lege of onbereikbare registratie geeft een herkenbare melding', async () => {
  const empty = await Dashboard.generate({}, fakeHass([]));
  assert.match(empty.views[0].cards[0].content, /geen passende Adlar-warmtepompen/);
  const unavailable = await Dashboard.generate({}, { async callWS() { throw new Error('disconnected'); } });
  assert.match(unavailable.views[0].cards[0].content, /entiteitenregister is niet bereikbaar/);
});

const Schema = registered.get('adlar-heatpump-schema-card');
const { shared, ...profiles } = JSON.parse(readFileSync(new URL('../profiles.json', import.meta.url), 'utf8'));
const capabilityOf = { modbus: ['adlar_mode', 'measure_temperature.outlet'], tuya: ['adlar_enum_mode', 'measure_temperature.temp_bottom'], aurora3: ['adlar_mode_aurora3', 'measure_temperature.outlet'] };

// Alle entiteiten van een driver, zoals de integratie ze in het register zet
function fullRegistry(driver, pump = driver) {
  const ids = new Set(Object.values({ ...shared, ...profiles[driver].entities }).filter(Boolean));
  return [...ids].map((id) => {
    const capability = id.split('.')[1].replace(/^adlar_heatpump_/, '');
    const dotted = capabilityOf[driver].find((name) => name.replaceAll('.', '_') === capability);
    return registryEntry(pump, `device-${pump}`, dotted ?? capability, id.replace('adlar_heatpump_', `adlar_heatpump_${driver}_`));
  });
}

test('de schemakaart staat na de gewone kaart in de kaartkiezer', () => {
  assert.equal(window.customCards.map(({ type }) => type).join(), 'adlar-heatpump-card,adlar-heatpump-schema-card');
});

for (const [driver, { cooling }] of Object.entries(cases)) {
  test(`${driver}: processchema toont metingen, balans en ontbrekende waarden`, () => {
    const card = new Schema();
    card.setConfig({ driver });
    const heating = { modbus: '1', tuya: 'heating', aurora3: '2' }[driver];
    const readings = { supply: 35, return: 30, flow: 12, power: 1000, online: 'on', power_switch: 'on', comp_hz: 40, cop: 4.19, mode: heating, building_tau: 50 };
    card.hass = snapshot(card, readings);
    assert.equal(card._$('p-status').textContent, 'Verwarmen · 40 Hz');
    assert.equal(card._$('s-sup').textContent, '35,0 °C');
    assert.equal(card._$('s-flow').textContent, '12,0 L/min');
    assert.equal(card._$('b-outv').textContent, '4,19 kW');
    assert.equal(card._$('b-elv').textContent, '1,00 kW');
    assert.equal(card._$('b-envv').textContent, '3,19 kW');
    assert.equal(card._$('s-tau').textContent, '50,0 uur');
    assert.equal(card._$('s-amb').textContent, '–');

    card.hass = snapshot(card, { ...readings, mode: cooling, supply: 12, return: 17 });
    assert.equal(card._$('b-outl').textContent, 'Koelvermogen');
    assert.equal(card._$('b-envv').textContent, '–');
    assert.equal(card._$('s-valve').textContent, driver === 'aurora3' ? '–' : 'Koelen');

    card.hass = snapshot(card, Object.fromEntries(Object.keys(card._e).map((role) => [role, 'unavailable'])));
    for (const id of ['p-mode', 's-def', 's-pump', 's-fault', 'k-room']) assert.equal(card._$(id).textContent, '–', id);
    assert.equal(card._$('p-status').textContent, 'Geen verbinding');
    assert.ok(!card._$('b-note').textContent);

    card.hass = { states: {} };
    assert.equal(card._$('p-status').textContent, 'Geen gegevens');
    assert.equal(card._$('b-outv').textContent, '–');
    assert.equal(card._$('s-valve').textContent, '–');
    assert.equal(card._$('s-fault').textContent, '–');
  });

  test(`${driver}: één pomp krijgt zes tabbladen met alleen bestaande entiteiten`, async () => {
    const entries = fullRegistry(driver);
    const { views } = await Dashboard.generate({}, { ...fakeHass(entries), states: {} });
    assert.equal(views.map(({ title }) => title).join(), 'Overzicht,Schema,Bediening,Slimme regeling,Energie & COP,Diagnose');
    assert.equal(new Set(views.map(({ path }) => path)).size, 6);
    assert.equal(views[1].type, 'panel');
    assert.ok(!JSON.stringify(views).includes('adlar-heatpump-nav') && views.every(({ subview }) => !subview));
    // Het overzicht is om te kijken: niets op dat tabblad stuurt de pomp aan
    for (const id of views[0].cards.filter(({ type }) => type !== 'history-graph').flatMap(rowIds)) assert.match(id, /^(sensor|binary_sensor)\./);
    assert.equal(views[1].cards.length, 1);
    const known = new Set(entries.map((entry) => entry.entity_id));
    for (const card of views.flatMap((view) => view.cards)) {
      for (const id of rowIds(card)) assert.ok(known.has(id), id);
    }
  });
}

test('het schema onderscheidt tapwater, cv en een gecombineerde modus', () => {
  const card = new Schema();
  card.setConfig({ driver: 'modbus' });
  for (const [mode, expected] of [['1', 'Cv'], ['2', 'Tapwater'], ['5', 'Cv + tapwater']]) {
    card.hass = snapshot(card, { mode, flow: 10 });
    assert.equal(card._$('s-valve').textContent, expected);
  }
  card.setConfig({ driver: 'aurora3' });
  for (const [active, expected] of [['on', 'Tapwater'], ['off', 'Cv']]) {
    card.hass = snapshot(card, { dhw_active: active, mode: '2' });
    assert.equal(card._$('s-valve').textContent, expected);
  }
});

test('het schema leest de zekerheid van het gebouwmodel ook uit lange tekst', () => {
  const card = new Schema();
  card.setConfig({ driver: 'modbus' });
  card.hass = { states: { [card._e.building_model]: { state: '{"afgekapt', attributes: { value: '{"learning":{"confidence":62}}' } } } };
  assert.equal(card._$('s-conf').textContent, '62 %');
});

test('ΔT en warmteafgifte openen hun eigen sensor, en niets bij een oudere integratie', () => {
  const water = { supply: 35, return: 30, flow: 20, comp_hz: 45 };
  for (const [Kind, heat] of [[Card, 's-heat'], [Schema, 'b-outv']]) {
    const card = new Kind();
    const opened = [];
    card.dispatchEvent = ({ detail }) => opened.push(detail.entityId);
    card.setConfig({ driver: 'modbus' });
    const click = (key) => {
      const elements = card._root.querySelectorAll('[data-k]').filter(({ dataset }) => dataset.k === key);
      assert.ok(elements.length, key);
      elements[0].click({ stopPropagation() {} });
      return elements.every(({ classList }) => !classList.contains('nolink'));
    };
    card.hass = snapshot(card, { ...water, heat: 6.5, dt: 5 });
    assert.equal(card._$(heat).textContent, '6,50 kW');
    assert.ok(click('heat') && click('dt'));
    assert.deepEqual(opened, ['sensor.adlar_heatpump_modbus_adlar_thermal_power', 'sensor.adlar_heatpump_modbus_adlar_water_delta_t']);
    card.hass = snapshot(card, water);
    assert.equal(card._$(heat).textContent, '6,98 kW');
    assert.ok(!click('heat') && !click('dt'));
    assert.equal(opened.length, 2);
  }
});

test('zonder draaiende compressor is er geen warmteafgifte, ook als er water stroomt', () => {
  const card = new Card();
  card.setConfig({ driver: 'modbus' });
  const water = { supply: 28, return: 22, flow: 3 };
  for (const extra of [{ comp_hz: 0 }, { compressor: 'off' }, { comp_hz: 45, defrost: 'on' }]) {
    card.hass = snapshot(card, { ...water, ...extra });
    assert.equal(card._$('s-heat').textContent, '0,00 kW');
  }
});

test('een eigen sensor in de waterkring gaat niet samen met de warmteafgifte van de integratie', () => {
  const card = new Card();
  card.setConfig({ driver: 'modbus', entities: { flow: 'sensor.eigen_debiet' } });
  card.hass = snapshot(card, { supply: 35, return: 30, flow: 10, comp_hz: 45, heat: 6.98, dt: 5 });
  assert.equal(card._$('s-heat').textContent, '3,49 kW');
  assert.equal(card._infoEntityId('heat'), undefined);
});

test('een externe debietmeter gaat voor, behalve bij een eigen debietsensor', () => {
  for (const [entities, expected] of [[{}, '20,0 L/min'], [{ flow: 'sensor.eigen_debiet' }, '10,0 L/min']]) {
    const card = new Schema();
    card.setConfig({ driver: 'modbus', entities });
    card.hass = snapshot(card, { flow: 10, external_flow: 20 });
    assert.equal(card._$('s-flow').textContent, expected);
  }
});

test('elke sensor uit het profiel van een driver staat op het dashboard', async () => {
  // Deze rollen gebruikt alleen een eigen kaart, of ze vervangen een andere bron.
  const elsewhere = /_fallback$|^(external_flow|building_model)$/;
  for (const [driver, profile] of Object.entries(profiles)) {
    const { views } = await Dashboard.generate({}, fakeHass(fullRegistry(driver)));
    const cards = views.flatMap((view) => view.cards);
    const shown = new Set(cards.flatMap(rowIds));
    const texts = cards.map((card) => card.content ?? '').join(' ');
    const missing = Object.entries({ ...shared, ...profile.entities }).filter(([role, entity]) => {
      const id = entity.replace('adlar_heatpump_', `adlar_heatpump_${driver}_`);
      return !elsewhere.test(role) && !shown.has(id) && !texts.includes(`'${id}'`);
    }).map(([role]) => role);
    assert.deepEqual(missing, [], driver);
  }
});

test('aan/uit staat bovenaan de bedrijfsstatus, zonder schakelaar', async () => {
  for (const driver of Object.keys(profiles)) {
    const status = async (entries) => (await Dashboard.generate({ view: 'diagnostics' }, fakeHass(entries)))
      .views[0].cards.find(({ title }) => title === 'Bedrijfsstatus')?.entities ?? [];
    const id = `switch.adlar_heatpump_${driver}_onoff`;
    const [first, ...rest] = await status(fullRegistry(driver));
    assert.equal(first.entity, id, driver);
    assert.equal(first.type, 'simple-entity');
    assert.ok(rest.length && rest.every(({ type }) => type === undefined), driver);
    const without = await status(fullRegistry(driver).filter(({ entity_id: entity }) => entity !== id));
    assert.equal(without.map(({ entity }) => entity).join(), rest.map(({ entity }) => entity).join());
  }
});

test('compressor en warmte staan bij energie, en blijven weg bij een oudere integratie', async () => {
  const titles = async (entries) => (await Dashboard.generate({ view: 'energy' }, fakeHass(entries))).views[0].cards.map(({ title }) => title);
  const entries = fullRegistry('modbus');
  const added = ['Warmte per dag', 'Compressor', 'Starts per dag'];
  const current = await titles(entries);
  for (const title of added) assert.ok(current.includes(title), title);
  const older = await titles(entries.filter(({ entity_id: id }) => !/adlar_compressor_|adlar_heat_total|adlar_thermal_power/.test(id)));
  assert.deepEqual(older, current.filter((title) => !added.includes(title)));
});

test('energiegrafieken gebruiken de bron die een waarde geeft', async () => {
  const entries = fullRegistry('tuya');
  const internal = 'sensor.adlar_heatpump_tuya_measure_power';
  const { views } = await Dashboard.generate({ view: 'energy' }, { ...fakeHass(entries), states: { [internal]: { state: '900' } } });
  assert.equal(views.length, 1);
  assert.ok(views[0].cards.find(({ title }) => title === 'Verbruik en kosten').entities.some(({ entity }) => entity === internal));
});

test('de olieretour staat overal waar ontdooien staat, behalve bij Tuya en een oudere integratie', async () => {
  const oilReturn = (driver) => `binary_sensor.adlar_heatpump_${driver}_adlar_state_oil_return`;
  const older = (driver) => fullRegistry(driver).filter(({ entity_id: id }) => id !== oilReturn(driver));
  for (const [driver, registry, expected] of [
    ['modbus', fullRegistry('modbus'), true], ['aurora3', fullRegistry('aurora3'), true],
    ['modbus', older('modbus'), false], ['aurora3', older('aurora3'), false], ['tuya', fullRegistry('tuya'), false],
  ]) {
    for (const Kind of [Card, Schema]) {
      const card = new Kind();
      card.setConfig({ driver });
      card.hass = { ...snapshot(card, { oil_return: 'on' }), ...fakeHass(registry) };
      await card._entityLookup.promise;
      assert.equal(card._root.html.includes('data-k="oil_return"'), expected, `${driver} ${Kind.name}`);
      if (!expected) continue;
      if (Kind === Schema) assert.equal(card._$('s-row3').textContent, 'on');
      const chip = [];
      if (Kind === Card) card._$('c-oil').classList.toggle = (name, on) => chip.push(on);
      for (const state of ['on', 'off', 'unknown']) card.hass = { ...card._hass, ...snapshot(card, { oil_return: state }) };
      if (Kind === Card) assert.deepEqual(chip, [true, false, false]);
      else assert.equal(card._$('s-row3').textContent, '–');
    }
    const { views } = await Dashboard.generate({}, fakeHass(registry));
    assert.equal(JSON.stringify(views).includes(`"entity":"${oilReturn(driver)}"`), expected, driver);
  }
});

test('de kaarten tonen of de pomp op inlaat of uitlaat regelt, en waarvoor het doel geldt', async () => {
  for (const [driver, state, label] of [
    ['modbus', 'inlet', 'Doel retour'], ['modbus', 'outlet', 'Doel aanvoer'], ['modbus', 'unknown', 'Doel water'],
    ['tuya', undefined, 'Doel water'], ['aurora3', undefined, 'Doel water'],
  ]) {
    for (const [Kind, id] of [[Card, 'v-set-l'], [Schema, 's-set-l']]) {
      const card = new Kind();
      card.setConfig({ driver });
      card.hass = snapshot(card, state ? { setpoint: 45, water_control: state } : { setpoint: 45 });
      assert.equal(card._$(id).textContent, label, `${driver} ${state} ${Kind.name}`);
      assert.equal(card._root.html.includes('data-k="water_control"'), driver === 'modbus');
      if (driver === 'modbus') assert.equal(card._$('s-water').textContent, state === 'unknown' ? '–' : state);
      if (Kind === Schema) assert.equal(card._$('k-set').textContent, `${label.toLowerCase()} 45,0 °C`);
    }
  }
});

test('de waterregeling is te bedienen en verdwijnt bij een oudere integratie; de retour staat in de grafiek', async () => {
  const id = 'select.adlar_heatpump_modbus_adlar_water_control';
  const current = fullRegistry('modbus');
  for (const [entries, expected] of [[current, true], [current.filter((entry) => entry.entity_id !== id), false], [fullRegistry('tuya'), false]]) {
    const { views } = await Dashboard.generate({}, fakeHass(entries));
    const cards = views.flatMap((view) => view.cards);
    assert.equal(cards.some((card) => card.title === 'Warmtepomp' && rowIds(card).includes(id)), expected);
    assert.equal(cards.some((card) => card.title === 'Waterregeling' && card.content.includes(id)), expected);
  }
  const { views } = await Dashboard.generate({ view: 'smart' }, fakeHass(current));
  const graph = views[0].cards.find(({ title }) => title === 'Binnen en water (48 uur)');
  assert.ok(rowIds(graph).includes('sensor.adlar_heatpump_modbus_measure_temperature_inlet'));
  assert.ok(rowIds(graph).includes('sensor.adlar_heatpump_modbus_measure_temperature_outlet'));
});

test('de regels in Bedrijf en beveiliging blijven binnen het vak', () => {
  for (const driver of Object.keys(profiles)) {
    const card = new Schema();
    card.setConfig({ driver });
    card.hass = snapshot(card, {});
    const y = Number(card._root.html.match(/id="s-fault" x="\d+" y="(\d+)"/)[1]);
    assert.ok(y <= 984, `${driver}: ${y}`);
  }
});

test('alleen dist bevat een bestand met de naam van de kaart, zodat niemand een los onderdeel installeert', () => {
  const root = new URL('../', import.meta.url);
  const { filename } = JSON.parse(readFileSync(new URL('hacs.json', root), 'utf8'));
  assert.ok(readdirSync(new URL('dist/', root)).includes(filename));
  assert.ok(!readdirSync(new URL('src/', root)).includes(filename));
});

const P_ACTION = { adlar_heatpump: { get_p_parameters: {} } };
const pGroups = (value) => [
  { id: 'p_temperature', title: 'Watertemperatuur', parameters: [
    { label: 'P110', name: 'Heating set temp upper', value, unit: '°C', meaning: null },
    { label: 'P116', name: 'Temp <control> mode', value: 1, unit: null, meaning: '0 = op T6, 1 = op T7' }] },
  { id: 'p_pump', title: 'Circulatiepomp', parameters: [{ label: 'P260', name: 'Max DC pump speed', value: null, unit: '%', meaning: null }] },
];

test('P-waarden staan op Diagnose bij Aurora I/II, en alleen als de integratie ze kan leveren', async () => {
  const blocks = async (driver, services) => (await Dashboard.generate({ view: 'diagnostics' }, { ...fakeHass(fullRegistry(driver, 'pomp1')), states: {}, services }))
    .views[0].cards.filter(({ type }) => type === 'custom:adlar-heatpump-p-values');
  const [block, ...rest] = await blocks('modbus', P_ACTION);
  assert.equal(block.config_entry_id, 'pomp1');
  assert.equal(rest.length, 0);
  for (const driver of ['tuya', 'aurora3']) assert.equal((await blocks(driver, P_ACTION)).length, 0);
  for (const services of [undefined, {}, { adlar_heatpump: {} }]) assert.equal((await blocks('modbus', services)).length, 0);
});

test('het blok P-waarden toont de stand en leest alleen opnieuw met de knop', async () => {
  const card = new (registered.get('adlar-heatpump-p-values'))();
  card.setConfig({ config_entry_id: 'pomp1' });
  const calls = [];
  let answer = () => ({ response: { groups: pGroups(50), unread: [] } });
  const hass = { async callWS(message) { calls.push(message); return answer(); } };
  const settle = () => new Promise((resolve) => { setImmediate(resolve); });
  const el = (id) => card._root.getElementById(id);

  card.hass = hass;
  card.hass = hass;
  await settle();
  assert.equal(calls.length, 1); // niet bij elke wijziging in Home Assistant
  assert.equal(calls[0].service, 'get_p_parameters');
  assert.equal(calls[0].service_data.config_entry_id, 'pomp1');
  assert.equal(calls[0].service_data.refresh, false);
  assert.match(el('body').innerHTML, /P110<\/td><td>Heating set temp upper<\/td><td>50 °C/);
  assert.match(el('body').innerHTML, /P260<\/td><td>Max DC pump speed<\/td><td>–/);
  assert.match(el('body').innerHTML, /Temp &lt;control&gt; mode<small>0 = op T6, 1 = op T7<\/small><\/td><td>1</);
  assert.match(el('note').textContent, /Configureren/);

  answer = () => ({ response: { groups: pGroups(55), unread: ['P260'] } });
  el('refresh').click();
  el('refresh').click();
  assert.equal(el('refresh').disabled, true);
  await settle();
  assert.equal(calls.length, 2);
  assert.equal(calls[1].service_data.refresh, true);
  assert.match(el('body').innerHTML, />55 °C/);
  assert.match(el('note').textContent, /behalve P260/);
  assert.equal(el('refresh').disabled, false);

  answer = () => { throw new Error('Niet verbonden'); };
  el('refresh').click();
  await settle();
  assert.match(el('note').textContent, /niet gelukt/);
  assert.match(el('body').innerHTML, />55 °C/); // de laatst gelezen waarden blijven staan
  assert.equal(el('refresh').disabled, false);
});
