# Cockpit in Home Assistant

Tagesform, Erholung und die nächste heute noch offene Einheit als native Home-Assistant-Ansicht.
Home Assistant fragt Cockpit im lokalen Netz ab. Der Zugriff ist rein lesend.

| Datei | Zweck |
| --- | --- |
| `preview.html` | Visuelle Vorschau mit erfundenen Werten, im Browser zu öffnen |
| `package.yaml` | Gemeinsamer REST-Abruf und daraus abgeleitete Entitäten |
| `dashboard.yaml` | Ansicht aus eingebauten Karten |
| `fixture.json` | Synthetische Beispielantwort, Grundlage der automatischen Prüfung |

## Voraussetzungen

- Die Anmeldung in Cockpit ist eingeschaltet. Ohne Anmeldung antwortet die Schnittstelle immer
  mit 403, auch mit einem Token.
- Cockpit ist im LAN über HTTPS erreichbar und Home Assistant vertraut dem Zertifikat. Das Token
  nicht über unverschlüsseltes HTTP senden und `verify_ssl` nicht abschalten.
- Keine Portfreigabe ins Internet einrichten.

## Einrichten

1. Auf dem Cockpit-Rechner ein Token erzeugen. Es gilt nur für diese eine Ansicht und wird
   einmalig angezeigt:

   ```
   python -m server.auth home-assistant-token --username home-assistant --days 90
   ```

2. In der `secrets.yaml` von Home Assistant eintragen, einschließlich des Worts `Bearer`:

   ```yaml
   cockpit_ha_authorization: "Bearer HIER-DAS-TOKEN-EINSETZEN"
   ```

3. `package.yaml` nach `packages/cockpit.yaml` und `dashboard.yaml` nach `dashboards/cockpit.yaml`
   im Konfigurationsordner kopieren. In `packages/cockpit.yaml` den Platzhalter
   `COCKPIT-LAN-ADRESSE` durch den lokalen Namen ersetzen, auf den das Zertifikat ausgestellt ist.
4. In `configuration.yaml` ergänzen. Vorhandene Abschnitte erweitern, nicht doppelt anlegen:

   ```yaml
   homeassistant:
     packages:
       cockpit: !include packages/cockpit.yaml

   lovelace:
     dashboards:
       cockpit-training:
         mode: yaml
         title: Training
         icon: mdi:bike
         show_in_sidebar: true
         filename: dashboards/cockpit.yaml
   ```

5. Konfiguration in Home Assistant prüfen und neu starten.

## Was angezeigt wird

Die Auswahl entspricht der Startseite von Cockpit. Übertragen werden Tag, Datenstand, Tagesform,
Erholungswerte sowie Sportart, Beginn und Dauer der nächsten offenen Einheit. Titel, Kennungen,
Trainingslast und Begründungen werden nicht übertragen. Ein unbekannter Beginn bleibt leer.

| Situation | Anzeige |
| --- | --- |
| Ruhetag | „Ruhetag“ |
| Alles erledigt | „Heute erledigt“ |
| Messwerte von gestern | Einstufung „Messwerte veraltet“, keine Zahl |
| Messwerte fehlen | Einstufung „Messwerte fehlen“ |
| Plan nicht lesbar | „Plan nicht verfügbar“ |
| Cockpit aus, Token ungültig oder Stand zu alt | Hinweis „Keine aktuellen Daten“, Werte nicht verfügbar |

Ein Abruf erfolgt alle fünf Minuten. Jede Antwort gilt höchstens 15 Minuten und nie über
Mitternacht hinaus. Kurz nach Mitternacht kann der Hinweis bis zum nächsten Abruf erscheinen.

## Token erneuern, sperren, abschalten

- **Erneuern**: Schritt 1 mit demselben Namen wiederholen, `secrets.yaml` anpassen, Home Assistant
  neu starten und danach das alte Token in Cockpit unter „Zugang & Sicherheit“ widerrufen.
- **Sperren**: Token dort widerrufen oder das Konto deaktivieren. Der nächste Abruf wird abgelehnt.
  Die Berechtigung für die Tagesübersicht bleibt beim Deaktivieren erhalten. Ein neues Token
  lässt sich ausschließlich über den lokalen Befehl erzeugen.
- **Abschalten**: Einträge aus `configuration.yaml` und `secrets.yaml` sowie beide kopierten Dateien
  entfernen, Home Assistant neu starten und das Token widerrufen.

## Prüfstand

Die Beispieldaten in `fixture.json` sind erfunden. Die [Custom Card](../README.md) kann denselben
Datenstand wie dieses Dashboard verwenden. Bei einer bestehenden Installation das Sensorpaket
nur einmal einbinden.
