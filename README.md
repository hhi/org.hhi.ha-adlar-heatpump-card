<img src="images/logo.png" alt="Logo van Adlar Castra" width="96">

# Adlar Castra Heatpump Card

Dashboard en twee kaarten voor de Home Assistant-integratie [Adlar Castra Heatpump](https://github.com/hhi/org.hhi.ha-adlar-heatpump). In Home Assistant heten ze *Adlar Castra Heatpump*:

- **Het dashboard** vindt je warmtepompen in het entiteitenregister en maakt per pomp zes onderdelen: overzicht, processchema, bediening, slimme regeling, energie en diagnose.
- **De kaart** (`custom:adlar-heatpump-card`) tekent de warmtepomp met leidingen en afgifte. Je kunt haar ook op een eigen dashboard zetten.
- **Het processchema** (`custom:adlar-heatpump-schema-card`) toont kernwaarden, de energiebalans en de koudemiddel- en waterkring. Ook dat kan op een eigen dashboard.

![Adlar Castra Heatpump-kaart met voorbeeldmetingen](images/adlar-companion.png)

![Processchema met voorbeeldmetingen](images/processchema.png)

## Installatie

Koppel eerst je warmtepomp via de [Adlar Castra Heatpump-integratie](https://github.com/hhi/org.hhi.ha-adlar-heatpump). Home Assistant 2026.5 of nieuwer is nodig.

### Marketplace

Vanaf Home Assistant 2026.11 installeer je de kaart via **Instellingen → Marketplace**. Staat hij er niet tussen, voeg dan de repository toe: `https://github.com/hhi/org.hhi.ha-adlar-heatpump-card`, type *Dashboard*. Installeer *Adlar Castra Heatpump Card*; de Marketplace downloadt de JavaScript-module en registreert die als dashboardbron. Laad daarna de pagina of de app opnieuw (zie hieronder). Op een Home Assistant ouder dan 2026.11 gaat dit op dezelfde manier via HACS.

<!-- ha-marketplace:exclude-start -->

### Handmatig

1. Open de [laatste release](https://github.com/hhi/org.hhi.ha-adlar-heatpump-card/releases/latest), klik op het versienummer om de bestanden van die versie te zien, en download `adlar-heatpump-card.js` uit de map **`dist`**. Zet het bestand in `/config/www/`. Gebruik geen bestanden uit `src`: dat zijn losse onderdelen, die niet werken als kaart.
2. Registreer onder **Instellingen → Dashboards → Bronnen** de URL `/local/adlar-heatpump-card.js` als **JavaScript-module** en laad de pagina of de app opnieuw.

<!-- ha-marketplace:exclude-end -->

### Pagina of app opnieuw laden

De kaart wordt alleen ingelezen als je Home Assistant opent. Laad daarom na het installeren en na elke update van de kaart de pagina of de app opnieuw; een herstart van Home Assistant zelf is niet nodig.

- **In de browser**: vernieuw de pagina. Blijft een oude versie hangen, vernieuw dan zonder cache (een harde vernieuwing; de toetscombinatie verschilt per browser).
- **In de Home Assistant-app** (iPhone, iPad of Android): trek de pagina omlaag om te vernieuwen. Helpt dat niet, sluit de app dan helemaal en open hem opnieuw. Verschijnt de kaart nog steeds niet, kies dan in de instellingen van de app *Companion App → Debugging → Reset frontend cache* (in een vertaalde app heten die onderdelen anders).

## Dashboard

Kies **Instellingen → Dashboards → Voeg dashboard toe → Community-dashboards → Adlar Castra Heatpump**. Het dashboard herkent per pomp de driver. Entiteiten die je in Home Assistant hebt uitgezet of verborgen, laat het weg uit de grafieken en de bediening; in de kaart staat dan `–`.

| Onderdeel | Inhoud |
| --- | --- |
| Overzicht | De geanimeerde kaart, temperaturen, debiet, vermogen en COP. Bij een storing of verbroken verbinding staat bovenaan een melding |
| Schema | Het processchema |
| Bediening | Aan/uit, modus, stooklijn, setpoints en tapwater. Bij Aurora I/II via Modbus ook de waterregeling: regelen op inlaat (retour) of uitlaat (aanvoer) |
| Slimme regeling | Adaptieve regeling, gebouwmodel, energieprijs en weer |
| Energie & COP | COP, verbruik en kosten, stroom en warmte per dag, compressorstarts en draaiuren, ontdooien en prestatierapport |
| Diagnose | Verbinding, storingen, bedrijfsstatus (waaronder aan/uit, ontdooien en olieretour), koelcircuit, waterkring, elektrische waarden en versies. Bij Aurora I/II via Modbus ook de P-waarden, alleen om te bekijken; *Vernieuwen* leest ze opnieuw uit de warmtepomp |

Een kaart of onderdeel waarvoor je pomp geen entiteiten heeft, blijft weg. De statistieken per dag vullen zich zodra Home Assistant ze heeft opgebouwd.

### Meerdere pompen

Heb je meerdere pompen, dan krijgt elke pomp één tabblad met de eigen naam. Een knoppenrij bovenaan de pagina wisselt tussen Overzicht, Schema, Bediening en de andere onderdelen van die pomp. Buiten het overzicht verbergt Home Assistant de tabbladen; de terugpijl of de knop **Overzicht** brengt je terug naar het overzicht van de pomp. Voeg je een pomp toe, dan verschijnt haar tabblad vanzelf. Met één pomp zijn de onderdelen gewone tabbladen.

Wil je toch een dashboard per driver, bijvoorbeeld met een eigen plek in de zijbalk:

1. Kies **Instellingen → Dashboards → Voeg dashboard toe → Leeg nieuw dashboard** en geef het een naam.
2. Open het dashboard en klik op het potlood. Kies daarna in het menu met de drie puntjes **Ruwe configuratie-editor**.
3. Vervang alles door deze regels, met bij `driver` de driver van de pomp (`modbus`, `tuya` of `aurora3`):

   ```yaml
   strategy:
     type: custom:adlar-heatpump
     driver: tuya
   ```

4. Klik op **Bewaar**, sluit de editor en laad de pagina opnieuw.

Begin met een leeg dashboard: in een dashboard uit de lijst kun je de driver niet instellen. Het potlood biedt daar alleen *Controle nemen* aan, en daarna werkt Home Assistant het dashboard niet meer automatisch bij.

### Entiteiten

Het automatische dashboard koppelt de actuele entiteit-ID’s uit het register. Het ondersteunt zowel `sensor.adlar_heatpump_tuya_adlar_cop` als oudere ID’s met een volgnummer en zelfgekozen ID’s. De losse kaarten zoeken de actuele entiteit-ID’s van de pomp ook op in het register. Als het register onbereikbaar is, gebruiken ze de standaard-ID’s met `adlar_heatpump_<driver>_<capability>`. Via `entities` kun je zelf entiteit-ID’s opgeven, bijvoorbeeld om bij meerdere pompen van hetzelfde type de aanvoer van één pomp te kiezen.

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

Met `thermostat` geef je een `climate`-entiteit op. De kaart toont dan de kamertemperatuur van die thermostaat, en met een buffervat of open verdeler draait de cv-pomp in de tekening als de thermostaat verwarmt. Zonder `thermostat` toont de kaart de binnentemperatuur die je aan de integratie doorgeeft.

Een waarde die ontbreekt, toont de kaart als `–`. De kaart schrijft niets naar de pomp: een klik op een waarde of onderdeel opent het detailvenster van die entiteit.

## Processchema

Voeg het schema toe via **Kaart toevoegen → Adlar Castra Heatpump processchema**, of in YAML:

```yaml
type: custom:adlar-heatpump-schema-card
driver: modbus
```

De opties `driver`, `title` en `entities` werken hetzelfde als bij de kaart. Het schema volgt het lichte of donkere thema van Home Assistant en past zich aan de breedte en hoogte van het venster aan; op een telefoon schuif je het tekenvlak opzij.

- De warmte-afgifte en ΔT komen uit de sensoren van de integratie; klik erop voor de geschiedenis. Heeft de integratie die nog niet, of stel je zelf een aanvoer-, retour- of debietsensor in, dan rekent de kaart ze uit debiet en temperaturen en opent een klik niets. *Uit de buitenlucht* is de warmte-afgifte min het elektrische vermogen, en staat er alleen tijdens verwarmen.
- *Doel retour* of *Doel aanvoer* laat zien waarvoor de doeltemperatuur geldt. Staat er *Doel water*, dan geeft de integratie dat niet door; dat is zo bij Tuya en Aurora III.
- De koudemiddelkring is getekend in verwarmingsstand. Bij koelen en ontdooien loopt hij andersom; het schema meldt dat dan.
- Aurora I/II meldt niet of er op dat moment tapwater of cv-water wordt verwarmd. In een gecombineerde modus staat bij de driewegklep daarom *Cv + tapwater*.
- Aurora III heeft geen metingen van de economizer; daar staan de hoge en lage druk.

Ook het schema schrijft niets naar de pomp: een klik op een waarde opent het detailvenster.

## Ondersteunde drivers

| Driver | Waarde voor `driver` | Alleen overzicht | Alleen schema | Alleen bediening |
| --- | --- | --- | --- | --- |
| Aurora I/II Modbus | `modbus` | [YAML](dashboards/modbus.yaml) | [YAML](dashboards/modbus-schema.yaml) | [YAML](dashboards/modbus-bediening.yaml) |
| Aurora I/II Tuya | `tuya` | [YAML](dashboards/tuya.yaml) | [YAML](dashboards/tuya-schema.yaml) | [YAML](dashboards/tuya-bediening.yaml) |
| Aurora III Modbus | `aurora3` | [YAML](dashboards/aurora3.yaml) | [YAML](dashboards/aurora3-schema.yaml) | [YAML](dashboards/aurora3-bediening.yaml) |

Voor beheer via YAML is [`dashboards/adlar-heatpump.yaml`](dashboards/adlar-heatpump.yaml) de vaste configuratie voor alle beschikbare warmtepompen. De bestanden in de tabel koppelen ook automatisch, maar tonen alleen één driver en één tabblad. Met `view` kies je zelf een tabblad: `overview`, `schema`, `controls`, `smart`, `energy` of `diagnostics`.

Aurora I/II geeft de ventilator door als frequentie in Hz, via Modbus en via Tuya. De kaarten tonen die waarde; in het processchema staat het toerental (Hz × 15) erachter. Aurora III geeft de ventilator door als toerental in RPM.

## Ontwikkeling

```sh
npm run build
npm test
python3 tools/check-integration.py /pad/naar/org.hhi.ha-adlar-heatpump
```

`npm run build` bouwt de kaart en de dashboardbestanden opnieuw op uit `profiles.json`. `tools/check-integration.py` controleert de profielen tegen de capability- en instellingstabellen van een lokale kopie van de integratie.

## Credits

Het processchema is overgezet uit de Homey-app [Adlar Castra Warmtepomp](https://github.com/hhi/org.hhi.adlar-heatpump), van dezelfde maker. De indeling in zes tabbladen is geïnspireerd op het dashboard van [next_heatpump_homey](https://github.com/B0bWa/next_heatpump_homey) van **B0bWa**.

Met dank aan **B0bWa** voor [warmtepomp-cards](https://github.com/B0bWa/warmtepomp-cards), de directe basis voor deze kaart. Die versie is een fork van het oorspronkelijke [warmtepomp-cards-project van AMensink](https://github.com/AMensink/warmtepomp-cards).

De kaart en de dashboardindeling bouwen ook voort op een eerdere kaart en dashboards van dezelfde maker voor de Adlar Aurora II.

[MIT-licentie](LICENSE)
