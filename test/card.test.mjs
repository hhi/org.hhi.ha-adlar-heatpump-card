import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';

const dist = readFileSync(new URL('../dist/adlar-heatpump-card.js', import.meta.url), 'utf8');
const registered = new Map();
const window = {};

class TestElement {
  attachShadow() {
    const byId = new Map();
    let labels = [];
    return {
      set innerHTML(html) {
        this.html = html;
        byId.clear();
        labels = Array.from(html.matchAll(/data-entity-label="([^"]+)">([^<]*)</g),
          ([, key, textContent]) => ({ dataset: { entityLabel: key }, textContent }));
        for (const [, id] of html.matchAll(/\bid="([^"]+)"/g)) {
          byId.set(id, { style: { setProperty() {} }, classList: { toggle() {} }, setAttribute() {} });
        }
      },
      getElementById(id) { return byId.get(id) ?? null; },
      querySelectorAll(selector) { return selector === "[data-entity-label]" ? labels : []; },
    };
  }
}

runInNewContext(dist, {
  HTMLElement: TestElement,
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
  assert.equal(card._$('v-eev').textContent, '206 Pulse-steps');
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

test('Tuya vindt een oude binnensensor via de aanvoer van dezelfde pomp', async () => {
  const card = new Card();
  card.setConfig({ driver: 'tuya' });
  const legacyIndoor = 'sensor.adlar_heatpump_measure_temperature_indoor';
  const otherIndoor = 'sensor.andere_pomp_binnentemperatuur';
  const registry = [
    registryEntry('other', 'deviceB', 'adlar_enum_mode', 'select.andere_pomp_modus'),
    registryEntry('other', 'deviceB', 'measure_temperature.temp_bottom', 'sensor.andere_pomp_aanvoer'),
    registryEntry('other', 'deviceB', 'measure_temperature.indoor', otherIndoor),
    registryEntry('tuya', 'deviceA', 'adlar_enum_mode', card._e.mode),
    registryEntry('tuya', 'deviceA', 'measure_temperature.temp_bottom', card._e.supply),
    registryEntry('tuya', 'deviceA', 'measure_temperature.indoor', legacyIndoor),
  ];
  const hass = { ...snapshot(card, { supply: 43 }), ...fakeHass(registry) };
  hass.states[legacyIndoor] = { state: '21.8', attributes: {} };
  hass.states[otherIndoor] = { state: '14', attributes: {} };
  card.hass = hass;
  await card._indoorLookup;
  assert.equal(card._$('v-emos').textContent, '21,8 °C');
  assert.equal(card._infoEntityId('thermostat'), legacyIndoor);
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
  assert.equal(result.views.length, 8);
  assert.equal(new Set(result.views.map(({ path }) => path)).size, 8);
  for (const { pump, device, driver } of fixtures) {
    const path = `pomp-${pump}-${device.toLowerCase()}`;
    const overview = result.views.find((view) => view.path === path);
    const controls = result.views.find((view) => view.path === `${path}-bediening`);
    assert.equal(overview.cards[0].driver, driver);
    assert.equal(overview.cards[0].entities.supply, `sensor.hernoemde_aanvoer_${pump}`);
    assert.equal(overview.cards[0].entities.return, null);
    assert.equal(overview.cards[0].entities.online, null);
    assert.ok(controls.cards.some((card) => card.entities?.includes(`switch.bediening_${pump}`)));
    for (const otherPump of fixtures.filter((other) => other.pump !== pump)) {
      assert.ok(!JSON.stringify(controls).includes(`switch.bediening_${otherPump.pump}`));
    }
  }
  assert.equal(result.views.find(({ path }) => path === 'pomp-a-devicea').title, 'Pomp A');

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
    assert.ok(controls.cards.some((card) => card.entities?.includes(`switch.adlar_heatpump_${suffix}onoff${instanceSuffix}`)));
  }
});

test('een lege of onbereikbare registratie geeft een herkenbare melding', async () => {
  const empty = await Dashboard.generate({}, fakeHass([]));
  assert.match(empty.views[0].cards[0].content, /geen passende Adlar-warmtepompen/);
  const unavailable = await Dashboard.generate({}, { async callWS() { throw new Error('disconnected'); } });
  assert.match(unavailable.views[0].cards[0].content, /entiteitenregister is niet bereikbaar/);
});
