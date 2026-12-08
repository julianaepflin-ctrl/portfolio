# Medien-Versionierung

Aktuelle gemeinsame Ressourcenversion: `v=1`

- Jede Bild-, Video-, CSS- und JavaScript-Ressource wird in HTML, CSS oder JavaScript mit einem Query-Parameter versionsiert, zum Beispiel `./bild.jpeg?v=1` oder `./css/style.css?v=1`.
- Bei jeder Änderung an beliebigen Dateien dieser Website wird die gemeinsame Versionsnummer für **alle** Bild-, Video-, CSS- und JavaScript-Ressourcen um 1 erhöht.
- Alle Ressourcen verwenden in derselben Änderung dieselbe neue Versionsnummer, damit keine gemischten Cache-Versionen entstehen.
- Bestehende Query-Parameter werden mit `&v=NUMMER` ergänzt; ohne Parameter wird `?v=NUMMER` verwendet.
- Vor Abschluss einer Änderung sind alle Referenzen in HTML, CSS und JavaScript zu prüfen. Die Versionsnummer in diesem Dokument ist auf dieselbe neue Nummer zu aktualisieren.
