# Aufgabe 5 – Datenschutz

## 1. Datenschutzerklärung

Für Project WorldGen wurde eine englischsprachige
Datenschutzerklärung erstellt, welche die Verarbeitung
personenbezogener Daten im Rahmen des Webshops erläutert.

Dabei wurden insbesondere die DSGVO, das österreichische
Datenschutzgesetz (DSG) und das Telekommunikationsgesetz
2021 (TKG 2021) berücksichtigt.

Die Datenschutzerklärung ist über den Footer der Website
erreichbar:

[Privacy Policy](https://kmarvingit.github.io/project-worldgen/#/privacy)

## 2. Berücksichtigte Webshop-Prozesse

- Hosting der Website über GitHub Pages
- Analyse von Websitezugriffen mittels GoatCounter
- Speicherung von Einstellungen mittels Local Storage
- Verwaltung der Einwilligung für optionale Analysedienste
- Kontaktformular
- Warenkorb
- Simulierter Bestellprozess
- Einbindung externer Dienste zur Länderauswahl

Da es sich um ein akademisches Demonstrationsprojekt
handelt, finden keine tatsächlichen Bestellungen oder
Zahlungstransaktionen statt.

## 3. Einwilligungsmanagement

Für die Verwaltung der Datenschutzeinstellungen wurde
ein Cookie-Banner implementiert.

Nutzer können zwischen folgenden Optionen wählen:

- Reject optional
- Save preferences
- Accept all

Optionale Websiteanalysen sind standardmäßig deaktiviert.
GoatCounter wird erst nach ausdrücklicher Einwilligung
geladen.

Die gewählten Einstellungen werden mittels Local Storage
gespeichert.

Über eine dauerhaft erreichbare Schaltfläche am unteren
linken Bildschirmrand können die Einstellungen jederzeit
geändert und eine erteilte Einwilligung widerrufen werden.

## 4. Technische Umsetzung

- `PrivacyPolicyView.vue` – Datenschutzerklärung
- `CookieBanner.vue` – Einwilligungsdialog
- `cookieConsentStore.ts` – Verwaltung der Einwilligung
- `analytics.ts` – Einbindung von GoatCounter
- `App.vue` – Einwilligungsabhängige Steuerung der Websiteanalyse