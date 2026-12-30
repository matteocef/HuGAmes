# HuGAmes: stato del progetto

Aggiornato al 30 dicembre 2026. Questo file serve per riprendere il lavoro da un'altra chat, da Claude Code o da un'altra persona.

## Cos'è

Raccolta di giochi da fare insieme nel browser: uno schermo grande fa da tabellone, i telefoni entrano con un QR code. Nessuna app, nessun account, nessun server nostro.

- Repo: `matteocef/HuGAmes`, pubblicato con GitHub Pages da `main`, cartella `/ (root)`
- Sito: https://games.matteocef.com/ (dominio su Aruba, CNAME `games` verso `matteocef.github.io`; il file `CNAME` nel repo non va tolto). I vecchi link `matteocef.github.io/HuGAmes/` rimandano qui
- Il vecchio repo `GuuuDaaaa` tiene ancora online burraco e tabellone. Il suo burraco mostra un avviso di trasloco e dalle 23 del 26 dicembre 2026 porta da solo a quello di HuGAmes. Le modifiche nuove si fanno qui.
- Non copiati qui: la variante "BL" del burraco (test riservato con codice) e Prisma Lab.

## Cartelle

| Percorso | Contenuto |
| --- | --- |
| `index.html` | Pagina iniziale con i sei giochi |
| `tombola/index.html` | Tombola pubblicata, tutto in un file. **Generata: non modificarla a mano** |
| `tombola/src/` | Sorgenti della tombola: `app.js`, `style.css`, `body.html`, `cards.txt`, librerie e `build.py` |
| `burraco/` | Burraco online: `engine.js` regole, `app.js` interfaccia e rete, `style.css` |
| `tabellone/index.html` | Frase misteriosa: computer come tabellone, telefono come telecomando |
| `ruota/index.html` | Ruota della scelta, tutta in un file più due font |
| `filo/` | Il filo: `index.html` gioco, `parole.js` parole, `controlla.js` controllo delle parole |
| `fantanatale/index.html` | FantaNatale: squadra di parenti, bonus e malus, cinque minigiochi. Tutto in un file più due font |
| `churrasco/index.html` | Secret Santa Churrasco 2027, pagina privata del gruppo. **Generata e cifrata: non modificarla a mano** |

Per modificare la tombola si cambiano i file in `tombola/src/` e si rilancia:

```
python3 tombola/src/build.py
```

Lo script ricompone `index.html` e aggiorna le impronte degli script nella regola di sicurezza (CSP). Con una modifica a mano in `index.html` il browser blocca il gioco. Librerie incluse: mqtt.js 5.10.4 e qrcode-generator 1.4.4, licenza MIT. Burraco e tabellone non hanno questo passaggio.

### Aggiungere un gioco alla pagina iniziale

In `index.html` si aggiunge un riquadro dentro `<nav>`: `<a class="COLORE" href="cartella/"><svg viewBox="0 0 200 200">…</svg><span><b>Nome</b>Descrizione</span></a>`. Colori: `sole`, `panna`, `notte`, `magenta`, diversi da quelli vicini. Con un numero dispari l'ultimo occupa tutta la riga. I disegni usano solo i colori della pagina e un contorno `#33031f` da 6. La classe `mv` indica la parte che si muove al passaggio del mouse.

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
- **Destra o sinistra:** parte in automatico, legge solo il numero e dopo 3 secondi dice la direzione: pari a destra, dispari a sinistra. Si gioca con o senza cartelle, almeno 7 secondi tra un numero e l'altro.

### Regole decise

- Un premio resta in palio finché qualcuno lo chiama. Chi chiama lo stesso premio prima del numero successivo divide.
- Si assegna un solo premio per estrazione.
- Una cartella che ha vinto la tombola non concorre al tombolino.
- La mezza fiche che non si può dividere passa alla tombola (o al tombolino). I premi rimasti senza vincitore vanno all'ultimo premio assegnato.

## Tombola: come funziona dentro

- **Il tabellone comanda.** Tiene lo stato `S`, decide tutto e lo pubblica intero a ogni cambio e ogni 15 secondi. I telefoni mandano solo richieste.
- **Rete:** tre server MQTT pubblici in parallelo (EMQX, HiveMQ, Eclipse), ne basta uno. Messaggi cifrati AES-GCM. Chiave e nome della stanza si ricavano dal codice di 7 caratteri con PBKDF2 (300.000 giri). Argomenti: `tombola-natale-v2/<stanza>/s` per lo stato, `/r` per le richieste.
- **Richieste:** `hello`, `take`, `drop`, `call`, `rx`; solo per chi conduce `go`, `draw`, `auto`.
- **Campi principali di `S`:** `phase` (`lobby`, `play`, `end`), `players`, `own` (cartella e proprietario), `drawn`, `grp` (ultimi numeri usciti), `tn` (estrazione), `wins`, `fake` (numero ritirato), `pot` (premi e fiche), `acc` (saldi), `cond` (chi conduce), `drunk`, `lr` e `dir` (destra o sinistra).
- **Importi:** interi, 100 = 1 fiche o 1 euro.
- **Memoria locale:** `localStorage` con prefisso `tombola-`, voci in IndexedDB `tombola-voci`. Il tabellone si riprende entro 12 ore dallo stesso browser.

### Cambiare aspetto

I colori stanno nelle variabili CSS in cima a `tombola/src/style.css`: `--bg`, `--deep`, `--night`, `--soft`, `--gold`, `--paper`, `--plum`. Restano scritti a parte: palla dei numeri (`.ball`), caselle (`.g`), segnalini (`.finestra`, `.bucce`, `.fagioli`), ghirlanda (`#fir`). Smorfia in `NAP` e `ROM`, battute in `OOPS`, dentro `app.js`.

### Provarlo

Prima di caricare la pagina si possono impostare `window.BROKERS = ['ws://localhost:PORTA']` per usare un server MQTT locale e `window.TEST = 1` per avere `window.T` con stato e funzioni.

## Verifica del 26 dicembre 2026

Fatta in Chrome, con server MQTT locale e telefoni simulati. Esito positivo per:

- presa contemporanea della stessa cartella, partite intere normali e ubriache, destra o sinistra con e senza cartelle, codice scritto a mano
- 3.000 divisioni di premi a caso: la somma torna sempre
- 100 giocatori con 99 cartelle e 37 numeri estratti: tabellone e telefono sempre allineati
- ricarica di telefono e tabellone, registrazione, esportazione e caricamento delle voci
- burraco: due giocatori si siedono e ricevono le carte
- richieste e stati falsificati, nomi con codice HTML, script iniettati: nessuno viene eseguito

**Non ancora verificato:** collegamento attraverso i server pubblici con telefoni veri, Safari su iPhone, resa della voce, TV e Fire Stick.

## Sicurezza

### Corretto nella tombola

- Codice stanza da 5 a 7 caratteri e calcolo lento per ricavarne la chiave: prima chi ascoltava i server pubblici poteva indovinarlo in poco tempo.
- Gli identificativi dei giocatori accettano solo 12 lettere o cifre: prima si poteva infilare codice nella pagina.
- Il telefono ricostruisce campo per campo lo stato ricevuto e scarta quello non valido.
- La stessa richiesta, che arriva da tre server, viene eseguita una volta sola.
- CSP: partono solo gli script del gioco e ci si collega solo ai server previsti. Una CSP c'è anche nel burraco.

### Cosa resta

- **Chi ha il codice è considerato un amico.** Un ospite esperto può fingersi un altro giocatore, disturbare la partita o mandare stati falsi. Per premi veri serve un server che faccia da arbitro.
- **Burraco:** ogni telefono riceve tutte le carte, quindi un esperto potrebbe leggere quelle degli altri. Il codice ha 6 caratteri senza calcolo lento: non è stato cambiato per restare compatibile con i link di GuuuDaaaa.
- **Frase misteriosa:** i messaggi non sono cifrati. Non contengono dati personali, ma chi ascolta i server può vedere la frase.
- Sui server pubblici può restare l'ultimo stato cifrato della partita, con i nomi scelti dai giocatori. Meglio usare nomi o soprannomi, non dati personali.
- Le voci registrate restano nel browser finché non si esporta il file.

## Burraco: cosa è cambiato il 26 dicembre

Tempo per turno fisso a 60 secondi, menu speciale con 7 tocchi sul logo o sul codice stanza, colore del tavolo a scelta (resta su quel dispositivo). Chat anche nella stanza d'attesa: chi arriva dopo riceve i messaggi già scritti. Robottino accanto a chi è sostituito dal computer, burrachi in una colonna sola, giochi corti impilati quando sono tanti.

**29 dicembre, torneo.** Coppie fisse (4, 8, 12 o 16), gironi da 4 con tre partite a testa, poi eliminazione secca. Mano singola, 3 mani, 505, 1005 o 2005 punti, scelti a parte per girone e finali. Regole e tabellone in `torneo.js`, calcolati allo stesso modo su ogni telefono. Nessun server in più.

## Ruota della scelta

Aggiunta il 29 dicembre 2026. Funziona da sola su un dispositivo, senza rete né stanze.

- Fino a 100 voci per ruota, anche incollate come elenco. "Pizza x3" vale tre volte. Più ruote salvate.
- Emoji scelte dal testo se non le mette l'utente: parole nella costante `D`, riserva in `POOL`.
- Da 1 a 10 vincitori per giro senza doppioni, con opzione per togliere chi è già uscito. Sorteggio con `crypto.getRandomValues`.
- Dieci temi nell'elenco `T`, ruote pronte in `PRE`.
- Dati in `localStorage`, chiave `ruota-scelta-v1`: restano su quel browser.

## Il filo

Aggiunto il 30 dicembre 2026. Cinque parole sono tutte legate a una parola misteriosa da indovinare. Funziona da solo su un dispositivo, senza rete né stanze.

- **Livelli:** facile (90 secondi, 100 punti, si vede il numero di lettere), medio (60 secondi, 200 punti), difficile (60 secondi, 300 punti). 30 partite per livello. Il tempo si può togliere.
- **Punti:** ogni errore e ogni lettera chiesta dimezzano i punti della partita. Se è sbagliata solo la fine (singolare e plurale) il gioco avvisa e non toglie niente.
- **Il filo è il tempo:** si accorcia lungo le cinque etichette. Alla fine compare il legame di ogni parola.
- **Sfida un amico:** il link `filo/#medio-7` apre le stesse cinque parole. Il numero è la posizione nella lista, quindi le partite nuove vanno aggiunte in fondo al livello.
- **Parole:** in `parole.js`, una riga per partita. Dopo una modifica: `node filo/controlla.js`. Le soluzioni sono leggibili nel repo.
- Dati in `localStorage`, chiave `filo-v1`: punti, serie e partite già viste restano su quel browser.

## FantaNatale

Aggiunto il 30 dicembre 2026. Ogni allenatore compra 7 personaggi su 20 con 100 Babbi: 5 titolari, 2 riserve, un capitano che vale doppio. Si gioca dalla Vigilia all'Epifania.

- **Senza rete:** le squadre passano da un telefono all'altro con codici da incollare. `FN1.` è una squadra, `FNL1.` tutta la lega. Uno solo, il Notaio, segna bonus e malus e rimanda il codice lega. La classifica non si aggiorna da sola.
- **Personaggi e punti:** elenco `P` (prezzo, aspetto, bonus e malus personali), costante `G` (bonus comuni; gli Extra valgono anche per le riserve). Gli id non vanno cambiati, altrimenti i codici già mandati non valgono più.
- **Minigiochi:** tombola, sette e mezzo, quiz, memory, caccia ai regali, in `GM`. Conta la prima partita del giorno, fino a 10 punti. Domande del quiz in `Q`, la prima risposta è quella giusta.
- Dati in `localStorage`, chiave `fantanatale1`: restano su quel browser. Il codice lega fa da copia di sicurezza.
- I codici non sono firmati: chi sa come sono fatti può modificarsi i punti.

## Secret Santa Churrasco 2027

Regole, sorteggio dell'ordine e conteggio degli scambi. Il contenuto è cifrato (AES-GCM, chiave PBKDF2 dalla password): qui nel repo si legge solo la schermata d'ingresso. Non è collegato dalla pagina iniziale.

- La password e il file in chiaro non vanno mai messi nel repo, che è pubblico.
- Maiuscole e spazi nella password non contano. Dopo il primo ingresso il telefono la ricorda.
- Le scelte e la griglia restano sul telefono di chi le tocca, non si sincronizzano.

## Metterlo su un altro sito

Si copiano le cartelle così come sono: QR e link si adattano all'indirizzo. Serve **HTTPS**, senza il quale cifratura e microfono non funzionano. La tombola pesa circa 520 KB, circa 190 KB se il server comprime: 100 aperture sono una cinquantina di MB. Un hosting condiviso basta per le pagine, ma non per il server MQTT. Dopo il caricamento la partita non passa dal sito ma dai server MQTT.

## Giocare su una TV

- **Consigliato:** computer collegato con HDMI, poi "Schermo intero". La voce esce dalla TV.
- **Senza cavo:** AirPlay da Mac, Miracast da Windows, "Trasmetti" da Chrome.
- **Fire Stick:** Silk Browser sulla pagina della tombola, poi "Fai condurre" per estrarre dal telefono. La voce italiana può mancare: provarla prima, oppure usare le voci registrate.

## Versione per un marchio

Idea: la stessa tombola con logo, colori, segnalini, smorfia, voce e premi del marchio. Esiste una presentazione PDF di 10 pagine (`HuGAmes-presentazione.pdf`, non in questo repo) con esempi di marchi inventati. Mancano i contatti in ultima pagina.

Prima di un evento pubblico servono server dedicato, prova sul posto e informativa privacy se si raccolgono dati. Se ci sono premi per il pubblico va verificata con un consulente la disciplina dei concorsi a premio (DPR 430/2001).

## Prove del gioco

Gli script di prova usati finora non sono nel repo. Le modifiche alla tombola vanno riprovate almeno così: due telefoni che prendono la stessa cartella, una partita intera, una ricarica del tabellone a metà partita.

## Server proprio (non ancora fatto)

Serve solo un broker MQTT (Mosquitto) raggiungibile in WebSocket sicuro (`wss://`). Le pagine restano dove sono.

- **A casa, per amici:** Raspberry Pi o mini PC con Mosquitto e Cloudflare Tunnel, senza aprire porte sul router. Serve un dominio gestito da Cloudflare, meglio uno a parte per non toccare sito ed email.
- **Per eventi e marchi:** un piccolo VPS, indicativamente 4-5 euro al mese, con accesso protetto e limiti per utente.
- **Nel gioco:** aggiungere l'indirizzo in testa a `BROKERS` in `tombola/src/app.js` e rilanciare `build.py`, che aggiorna anche la CSP. Per il burraco vanno aggiornati `BROKERS` in `app.js` e la CSP in `index.html`. I server pubblici possono restare di riserva.

## Limiti

- I server MQTT pubblici sono gratuiti e senza garanzie: vanno bene tra amici, non per un evento pubblico.
- Se il piatto è piccolo e un premio da mezza fiche finisce in pareggio, i vincitori prendono zero e la mezza fiche passa alla tombola. Con cartelle più care non succede.
- Il tabellone deve restare aperto e in primo piano.

## Prossimi passi possibili

1. Prova con telefoni veri e TV
2. Confronto con la versione fatta da Claude Code (caricarla in un ramo `code`, senza toccare `main`)
3. File di tema per i marchi: nome, logo, colori, segnalino, smorfia, premi
4. Server MQTT proprio: a casa per gli amici, VPS per gli eventi
5. Cartelle da stampare, classifica della serata
