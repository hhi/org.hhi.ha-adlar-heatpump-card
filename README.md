# Adlar Castra Heatpump Card

Dashboard en geanimeerde kaart voor de Home Assistant-integratie [Adlar Castra Heatpump](https://github.com/hhi/org.hhi.ha-adlar-heatpump). In Home Assistant heten beide *Adlar Castra Heatpump*:

- **Het dashboard** vindt je warmtepompen in het entiteitenregister en maakt per pomp een overzicht en een bedieningstabblad, met de geanimeerde kaart, grafieken en bediening.
- **De kaart** (`custom:adlar-heatpump-card`) zet je zelf op een eigen dashboard.

![Adlar Castra Heatpump-processchema met voorbeeldmetingen](images/adlar-companion.png)

## Installatie

Koppel eerst je warmtepomp via de [Adlar Castra Heatpump-integratie](https://github.com/hhi/org.hhi.ha-adlar-heatpump). Home Assistant 2026.5 of nieuwer is nodig.

### Marketplace

Vanaf Home Assistant 2026.11 installeer je de kaart via **Instellingen → Marketplace**. Staat hij er niet tussen, voeg dan de repository toe: `https://github.com/hhi/org.hhi.ha-adlar-heatpump-card`, type *Dashboard*. Installeer *Adlar Castra Heatpump Card*; de Marketplace downloadt de JavaScript-module en registreert die als dashboardbron. Laad daarna de pagina of de app opnieuw (zie hieronder). Op een Home Assistant ouder dan 2026.11 gaat dit op dezelfde manier via HACS.

<!-- ha-marketplace:exclude-start -->

### Handmatig

1. Download `adlar-heatpump-card.js` bij de [laatste release](https://github.com/hhi/org.hhi.ha-adlar-heatpump-card/releases/latest) en zet het bestand in `/config/www/`.
2. Registreer onder **Instellingen → Dashboards → Bronnen** de URL `/local/adlar-heatpump-card.js` als **JavaScript-module** en laad de pagina of de app opnieuw.

<!-- ha-marketplace:exclude-end -->

### Pagina of app opnieuw laden

De kaart wordt alleen ingelezen als je Home Assistant opent. Laad daarom na het installeren en na elke update van de kaart de pagina of de app opnieuw; een herstart van Home Assistant zelf is niet nodig.

- **In de browser**: vernieuw de pagina. Blijft een oude versie hangen, vernieuw dan zonder cache (een harde vernieuwing; de toetscombinatie verschilt per browser).
- **In de Home Assistant-app** (iPhone, iPad of Android): trek de pagina omlaag om te vernieuwen. Helpt dat niet, sluit de app dan helemaal en open hem opnieuw. Verschijnt de kaart nog steeds niet, kies dan in de instellingen van de app *Companion App → Debugging → Reset frontend cache* (in een vertaalde app heten die onderdelen anders).

## Dashboard

Kies **Instellingen → Dashboards → Dashboard toevoegen → Community-dashboards → Adlar Castra Heatpump**. Het dashboard herkent per pomp de driver. Entiteiten die je in Home Assistant hebt uitgezet of verborgen, laat het weg uit de grafieken en de bediening; in de kaart staat dan `–`.

Het automatische dashboard koppelt de actuele entiteit-ID’s uit het register. Het ondersteunt zowel `sensor.adlar_heatpump_tuya_adlar_cop` als oudere ID’s met een volgnummer en zelfgekozen ID’s. De losse kaart gebruikt standaard `adlar_heatpump_<driver>_<capability>` en accepteert expliciete entiteit-ID’s via `entities` als je afwijkende namen gebruikt.

## Kaart

Voeg de kaart toe via **Kaart toevoegen → Adlar Castra Heatpump**, of in YAML:

```yaml
type: custom:adlar-heatpump-card
driver: tuya
```

| Optie | Betekenis | Standaard |
| --- | --- | --- |
| `driver` | `modbus` (Aurora I/II via Modbus), `tuya` (Aurora I/II via Tuya) of `aurora3` (Aurora III via Modbus) | `modbus` |
| `title` | Titel boven de kaart | naam van de driver |
| `buffer_liters` | Inhoud van het buffervat in liter. `0` is geen buffervat; meer dan `0` tekent een staand vat met cv-pomp | `0` |
| `buffer_type` | `open` tekent een open verdeler met cv-pomp in plaats van een buffervat; met `auto` volgt de tekening `buffer_liters` | `auto` |
| `emitters` | Afgifte: `radiator` of `floor` (vloerverwarming) | `radiator` |
| `emitter_label` | Eigen tekst bij de afgifte | *Radiatoren* of *Vloerverwarming* |
| `thermostat_label` | Label bij de binnentemperatuur | `Thermostaat` |
| `pump_label` | Label bij de cv-pomp, alleen met buffervat of open verdeler | `CV-pomp` |
| `entities` | Eigen entiteit-ID's per rol, zoals `supply` (aanvoer), `return` (retour), `power` (vermogen) of `thermostat`. De rollen die de kaart standaard uit de integratie haalt, staan per driver in [`profiles.json`](profiles.json) | uit de integratie |

Met `thermostat` geef je een `climate`-entiteit op. De kaart toont dan de kamertemperatuur van die thermostaat, en met een buffervat of open verdeler draait de cv-pomp in de tekening als de thermostaat verwarmt. Zonder `thermostat` toont de kaart bij `tuya` de binnentemperatuur uit de integratie; bij `modbus` en `aurora3` staat er dan `–`.

Een waarde die ontbreekt, toont de kaart als `–`. De kaart schrijft niets naar de pomp: een klik op een waarde of onderdeel opent het detailvenster van die entiteit.

## Ondersteunde drivers

| Driver | Waarde voor `driver` | Optioneel: alleen overzicht | Optioneel: alleen bediening |
| --- | --- | --- | --- |
| Aurora I/II Modbus | `modbus` | [YAML](dashboards/modbus.yaml) | [YAML](dashboards/modbus-bediening.yaml) |
| Aurora I/II Tuya | `tuya` | [YAML](dashboards/tuya.yaml) | [YAML](dashboards/tuya-bediening.yaml) |
| Aurora III Modbus | `aurora3` | [YAML](dashboards/aurora3.yaml) | [YAML](dashboards/aurora3-bediening.yaml) |

Voor beheer via YAML is [`dashboards/adlar-heatpump.yaml`](dashboards/adlar-heatpump.yaml) de vaste configuratie voor alle beschikbare warmtepompen. De optionele bestanden in de tabel koppelen ook automatisch, maar tonen alleen één driver en één tabblad.

## Ontwikkeling

```sh
npm run build
npm test
python3 tools/check-integration.py /pad/naar/org.hhi.ha-adlar-heatpump
```

`npm run build` bouwt de kaart en de dashboardbestanden opnieuw op uit `profiles.json`. `tools/check-integration.py` controleert de profielen tegen de capability- en instellingstabellen van een lokale kopie van de integratie.

## Credits

Met dank aan **B0bWa** voor [warmtepomp-cards](https://github.com/B0bWa/warmtepomp-cards), de directe basis voor deze kaart. Die versie is een fork van het oorspronkelijke [warmtepomp-cards-project van AMensink](https://github.com/AMensink/warmtepomp-cards).

De kaart en de dashboardindeling bouwen ook voort op een eerdere kaart en dashboards van dezelfde maker voor de Adlar Aurora II.

[MIT-licentie](LICENSE)
