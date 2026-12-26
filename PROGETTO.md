# HuGAmes: stato del progetto

Aggiornato al 26 dicembre 2026. Questo file serve per riprendere il lavoro da un'altra chat, da Claude Code o da un'altra persona.

## Cos'è

Raccolta di giochi da fare insieme nel browser: uno schermo grande fa da tabellone, i telefoni entrano con un QR code. Nessuna app, nessun account, nessun server nostro.

- Repo: `matteocef/HuGAmes`, pubblicato con GitHub Pages da `main`, cartella `/ (root)`
- Sito: https://matteocef.github.io/HuGAmes/ (attenzione alle maiuscole)
- Il vecchio repo `GuuuDaaaa` tiene online burraco e tabellone per chi ha i link già condivisi. Le modifiche nuove si fanno qui.
- Non copiati qui: la variante "BL" del burraco (test riservato con codice) e Prisma Lab.

## Cartelle

| Percorso | Contenuto |
| --- | --- |
| `index.html` | Pagina iniziale con i tre giochi |
| `tombola/index.html` | Tombola, tutto in un file: font, stile, librerie e codice |
| `burraco/` | Burraco online: `engine.js` regole, `app.js` interfaccia e rete, `style.css` |
| `tabellone/index.html` | Frase misteriosa: computer come tabellone, telefono come telecomando |

Non c'è nessuna compilazione. Nella tombola il codice del gioco è l'ultimo `<script>`; i due precedenti sono librerie incluse (mqtt.js 5.10.1 e qrcode-generator 1.4.4, licenza MIT).

## Tombola: cosa fa

- **Cartelle:** 100 fisse (la 37 è sempre la stessa), massimo 4 a testa, anteprima prima di prenderle. Se due toccano la stessa va al primo.
- **Estrazione:** pulsante, barra spaziatrice, automatica da 4 a 20 secondi, o dal telefono di chi ha "Fai condurre".
- **Premi:** ambo, terno, quaterna, cinquina, tombola, tombolino. Divisione crescente o in parti uguali, importi ritoccabili.
- **Soldi:** fiche virtuali (10 a testa, cartella 0,5, pezzo minimo 0,5, valore in euro facoltativo) oppure euro. Il saldo fiche continua tra una partita e l'altra.
- **Segno io:** il giocatore copre i numeri e deve chiamare il premio col pulsante. **Automatico:** numeri e premi si segnano da soli.
- **Stili:** finestrella, bucce di mandarino, fagioli.
- **Voce:** smorfia in napoletano o romano letta dalla voce italiana del dispositivo, solo numeri, oppure voci registrate dentro il gioco (90 numeri e 6 premi, esportabili in `voci-tombola.json`).
- **Suspense:** da quando si gioca la tombola, avviso a chi mancano uno o due numeri.
- **Reazioni dal telefono:** fischia, applaudi, "Mescola!", "Nooo!".
- **Tombolata ubriaca:** numeri annunciati e ritirati, letti al contrario o già usciti (non valgono mai), gruppi di 3 o 4 numeri.

### Regole decise

- Un premio resta in palio finché qualcuno lo chiama. Chi chiama lo stesso premio prima del numero successivo divide.
- Si assegna un solo premio per estrazione.
- Una cartella che ha vinto la tombola non concorre al tombolino.
- La mezza fiche che non si può dividere passa alla tombola (o al tombolino). I premi rimasti senza vincitore vanno all'ultimo premio assegnato.

## Tombola: come funziona dentro

- **Il tabellone comanda.** Tiene lo stato `S`, decide tutto e lo pubblica intero a ogni cambio e ogni 15 secondi. I telefoni mandano solo richieste.
- **Rete:** tre server MQTT pubblici in parallelo (EMQX, HiveMQ, Eclipse), ne basta uno. Messaggi cifrati AES-GCM con una chiave ricavata dal codice della stanza. Argomenti: `tombola-natale-v1/<hash>/s` per lo stato, `/r` per le richieste.
- **Richieste:** `hello`, `take`, `drop`, `call`, `rx`; solo per chi conduce `go`, `draw`, `auto`.
- **Campi principali di `S`:** `phase` (`lobby`, `play`, `end`), `players`, `own` (cartella e proprietario), `drawn`, `grp` (ultimi numeri usciti), `tn` (estrazione), `wins`, `fake` (numero ritirato), `pot` (premi e fiche), `acc` (saldi), `cond` (chi conduce), `drunk`.
- **Importi:** interi, 100 = 1 fiche o 1 euro.
- **Memoria locale:** `localStorage` con prefisso `tombola-`, voci in IndexedDB `tombola-voci`. Il tabellone si riprende entro 12 ore dallo stesso browser.

### Cambiare aspetto

I colori stanno nelle variabili CSS in cima a `tombola/index.html`: `--bg`, `--deep`, `--night`, `--soft`, `--gold`, `--paper`, `--plum`. Restano scritti a parte: palla dei numeri (`.ball`), caselle (`.g`), segnalini (`.finestra`, `.bucce`, `.fagioli`), ghirlanda (`#fir`). Smorfia in `NAP` e `ROM`, battute in `OOPS`.

### Provarlo

Prima di caricare la pagina si possono impostare `window.BROKERS = ['ws://localhost:PORTA']` per usare un server MQTT locale e `window.TEST = 1` per avere `window.T` con stato e funzioni.

Verificato con telefoni simulati: presa della stessa cartella, partite intere normali e ubriache, somma dei saldi a zero, ricarica di telefono e tabellone, registrazione ed esportazione delle voci.

**Ancora da verificare:** collegamento su telefoni veri, resa della voce, uso su TV e Fire Stick, partite con molte persone.

## Metterlo su un altro sito

Si copiano le cartelle così come sono: QR e link si adattano all'indirizzo. Serve **HTTPS**, senza il quale cifratura e microfono non funzionano. La tombola pesa circa 520 KB, circa 190 KB se il server comprime. Dopo il caricamento la partita non passa dal sito ma dai server MQTT.

## Limiti

- I server MQTT pubblici sono gratuiti e senza garanzie: vanno bene tra amici, non per un evento pubblico.
- Chi conosce il codice della stanza può entrare. Non è un gioco a prova di imbroglio.
- Il tabellone deve restare aperto e in primo piano.

## Prossimi passi possibili

1. Prova con telefoni veri e TV
2. Confronto con la versione fatta da Claude Code (caricarla in un ramo `code`, senza toccare `main`)
3. File di tema per i marchi: nome, logo, colori, segnalino, smorfia, premi
4. Server MQTT dedicato per gli eventi
5. Cartelle da stampare, classifica della serata
