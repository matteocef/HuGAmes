# HuGAmes

Giochi da fare insieme, nel browser, senza installare niente.

- `tombola/`: tabellone sullo schermo grande, cartelle sui telefoni con il QR code
- `burraco/`: burraco online tra amici, con stanza e link d'invito
- `tabellone/`: frase misteriosa sul computer, telefono come telecomando
- `ruota/`: ruota della scelta con voci proprie, emoji automatiche e temi di colore
- `filo/`: cinque parole legate a una parola misteriosa, tre livelli di difficoltà
- `fantanatale/`: il fanta del pranzo di Natale, con squadre di parenti, bonus, malus e minigiochi

Per i dettagli tecnici: `PROGETTO.md`.

Ogni cartella è un gioco a sé: basta aprire il suo `index.html` pubblicato con GitHub Pages.
Tabellone e telefoni si parlano attraverso server MQTT pubblici, con i dati di tombola e burraco cifrati dal codice della stanza.
