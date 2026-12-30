/* Le parole del gioco. Una riga per partita: SOLUZIONE | indizio > legame | ... (cinque indizi).
   I link di sfida usano la posizione nella lista: le righe nuove vanno aggiunte in fondo al livello,
   senza spostare o togliere quelle che ci sono. La soluzione va scritta senza accenti.
   Dopo una modifica: node filo/controlla.js */
const PAROLE = {
facile: `
SOLE | occhiali > Occhiali da sole | raggio > Raggio di sole | colpo > Colpo di sole | luna > Il sole e la luna | eclissi > Eclissi di sole
PANE | burro > Pane, burro e marmellata | buono > Buono come il pane | fornaio > Il fornaio fa il pane | grattugiato > Pane grattugiato | vino > Dire pane al pane e vino al vino
CANE | guinzaglio > Il guinzaglio del cane | gatto > Come cane e gatto | cuccia > La cuccia del cane | solo > Solo come un cane | pastore > Cane pastore
LETTO | matrimoniale > Letto matrimoniale | lenzuola > Le lenzuola del letto | castello > Letto a castello | fiume > Il letto del fiume | divano > Divano letto
PIZZA | margherita > Pizza margherita | forno > Pizza cotta nel forno a legna | Napoli > Napoli, la patria della pizza | trancio > Pizza al trancio | cartone > Il cartone della pizza
NEVE | pupazzo > Pupazzo di neve | palla > Palla di neve | fiocco > Fiocco di neve | nani > Biancaneve e i sette nani | catene > Catene da neve
SCARPA | tacco > Scarpa col tacco | lacci > I lacci della scarpa | ginnastica > Scarpa da ginnastica | Cenerentola > Cenerentola perde la scarpa | sassolino > Togliersi un sassolino dalla scarpa
ACQUA | minerale > Acqua minerale | frizzante > Acqua frizzante | bicchiere > Perdersi in un bicchiere d'acqua | buco > Un buco nell'acqua | sapone > Acqua e sapone
CUORE | battito > Il battito del cuore | amico > Amico del cuore | spezzato > Cuore spezzato | mano > Mettersi una mano sul cuore | oro > Cuore d'oro
TRENO | stazione > La stazione del treno | binario > Il treno al binario | velocità > Treno ad alta velocità | perdere > Perdere il treno | macchinista > Il macchinista guida il treno
NATALE | albero > Albero di Natale | babbo > Babbo Natale | panettone > Il panettone di Natale | vigilia > La vigilia di Natale | canzone > Canzone di Natale
CHIAVE | serratura > La chiave nella serratura | violino > Chiave di violino | inglese > Chiave inglese | parola > Parola chiave | volta > Chiave di volta
LATTE | mucca > Il latte di mucca | cioccolato > Cioccolato al latte | caffè > Caffè e latte | denti > Denti da latte | piangere > Piangere sul latte versato
LIBRO | pagina > La pagina di un libro | scuola > Libro di scuola | giallo > Libro giallo | copertina > La copertina del libro | aperto > Essere un libro aperto
PORTA | maniglia > La maniglia della porta | campanello > Il campanello alla porta | portiere > Il portiere difende la porta | blindata > Porta blindata | faccia > Sbattere la porta in faccia
TELEFONO | numero > Numero di telefono | squillo > Lo squillo del telefono | cabina > La cabina del telefono | fili > Telefono senza fili | azzurro > Telefono Azzurro
MARE | onde > Le onde del mare | lupo > Lupo di mare | frutti > Frutti di mare | riccio > Riccio di mare | vacanza > Una vacanza al mare
OROLOGIO | lancette > Le lancette dell'orologio | polso > Orologio da polso | cucù > Orologio a cucù | svizzero > Orologio svizzero | tasca > Orologio da tasca
PALLA | cannone > Palla di cannone | vetro > Palla di vetro | balzo > Prendere la palla al balzo | piede > Una palla al piede | canestro > Pallacanestro
UOVO | gallina > Meglio un uovo oggi che una gallina domani | Pasqua > Uovo di Pasqua | sodo > Uovo sodo | tuorlo > Il tuorlo dell'uovo | pelo > Cercare il pelo nell'uovo
STELLA | cadente > Stella cadente | polare > Stella polare | cinema > Stella del cinema | alpina > Stella alpina | Natale > Stella di Natale
LUNA | piena > Luna piena | miele > Luna di miele | lupo > Il lupo ulula alla luna | pozzo > La luna nel pozzo | Armstrong > Neil Armstrong camminò sulla Luna
FORMAGGIO | topo > Il topo va matto per il formaggio | buchi > Il formaggio con i buchi | grattugia > La grattugia per il formaggio | pere > Quanto è buono il formaggio con le pere | capra > Formaggio di capra
MANO | guanto > Il guanto copre la mano | stretta > Una stretta di mano | destra > La mano destra | freno > Freno a mano | palmo > Il palmo della mano
PIOGGIA | ombrello > L'ombrello ripara dalla pioggia | arcobaleno > L'arcobaleno dopo la pioggia | goccia > Una goccia di pioggia | stivali > Stivali da pioggia | danza > La danza della pioggia
RE | corona > La corona del re | regina > Il re e la regina | magi > I Re Magi | scacchi > Il re degli scacchi | leone > Il re leone
FUOCO | pompiere > Il pompiere spegne il fuoco | camino > Il fuoco nel camino | drago > Il drago sputa fuoco | fiamma > La fiamma del fuoco | mano > Mettere la mano sul fuoco
GELATO | cono > Cono gelato | coppetta > Una coppetta di gelato | fragola > Gelato alla fragola | estate > D'estate si mangia il gelato | stecco > Gelato sullo stecco
NASO | occhiali > Gli occhiali sul naso | Pinocchio > Il naso di Pinocchio | fazzoletto > Soffiarsi il naso nel fazzoletto | raffreddore > Il naso chiuso per il raffreddore | clown > Il naso rosso del clown
SCUOLA | zaino > Lo zaino di scuola | campanella > La campanella della scuola | maestra > La maestra di scuola | guida > Scuola guida | compagni > Compagni di scuola
`,
medio: `
PUNTO | vista > Punto di vista | esclamativo > Punto esclamativo | croce > Punto croce | vendita > Punto vendita | bianco > Di punto in bianco
CAMPO | grano > Campo di grano | magnetico > Campo magnetico | telefono > Il telefono non ha campo | fiori > Campo de' Fiori, a Roma | calcio > Campo da calcio
CARTA | credito > Carta di credito | igienica > Carta igienica | identità > Carta d'identità | forbice > Sasso, carta, forbice | vetrata > Carta vetrata
PONTE | Rialto > Ponte di Rialto | levatoio > Ponte levatoio | nave > Il ponte della nave | dentista > Il ponte messo dal dentista | vacanza > Fare il ponte e allungare la vacanza
BANCO | prova > Banco di prova | scuola > Il banco di scuola | nebbia > Banco di nebbia | pesci > Banco di pesci | mercato > Il banco del mercato
TESTA | croce > Testa o croce | aglio > Testa d'aglio | serie > Testa di serie | casco > Il casco protegge la testa | classifica > In testa alla classifica
CORDA | chitarra > La corda della chitarra | tagliare > Tagliare la corda | funambolo > Il funambolo cammina sulla corda | impiccato > Parlare di corda in casa dell'impiccato | arco > La corda dell'arco
LINGUA | madre > Lingua madre | fuoco > Lingua di fuoco | morta > Lingua morta | dente > La lingua batte dove il dente duole | salmistrata > Lingua salmistrata
PIANO | forte > Pianoforte | sano > Chi va piano va sano | regolatore > Piano regolatore | terra > Piano terra | cottura > Piano cottura
FILO | ago > Ago e filo | Arianna > Il filo di Arianna | spinato > Filo spinato | interdentale > Filo interdentale | torcere > Dare filo da torcere
BOCCA | lupo > In bocca al lupo | rossetto > Il rossetto colora la bocca | leone > Bocca di leone | verità > La Bocca della Verità | caval > A caval donato non si guarda in bocca
FERRO | stiro > Ferro da stiro | cavallo > Ferro di cavallo | battere > Battere il ferro finché è caldo | filo > Filo di ferro | braccio > Braccio di ferro
STRADA | maestra > Strada maestra | facendo > Strada facendo | semaforo > Il semaforo regola la strada | ferrata > Strada ferrata | artista > Artista di strada
OCCHIO | ciclope > Il ciclope ha un occhio solo | bue > Uovo all'occhio di bue | ciclone > L'occhio del ciclone | dente > Occhio per occhio, dente per dente | lince > Occhio di lince
VINO | botte > La botte del vino | aceto > L'aceto si fa dal vino | novello > Vino novello | sommelier > Il sommelier assaggia il vino | verità > «In vino veritas»: nel vino la verità
TAVOLA | rotonda > Tavola rotonda | surf > Tavola da surf | periodica > Tavola periodica | calda > Tavola calda | tovaglia > La tovaglia sulla tavola
CASA | bianca > Casa Bianca | popolare > Casa popolare | discografica > Casa discografica | bambole > Casa delle bambole | lumaca > La lumaca porta la casa con sé
TEMPO | denaro > Il tempo è denaro | previsioni > Le previsioni del tempo | primo > Il primo tempo della partita | pieno > Tempo pieno | galantuomo > Il tempo è galantuomo
ROSA | spina > Non c'è rosa senza spina | venti > Rosa dei venti | pantera > La Pantera Rosa | calciatori > La rosa dei calciatori | nome > Il nome della rosa
CAVALLO | Troia > Il cavallo di Troia | dondolo > Cavallo a dondolo | battaglia > Cavallo di battaglia | scacchi > Il cavallo degli scacchi | pantaloni > Il cavallo dei pantaloni
LUCE | bolletta > La bolletta della luce | verde > Dare luce verde | anno > Anno luce | interruttore > L'interruttore della luce | nascita > Dare alla luce: una nascita
SANGUE | gruppo > Gruppo sanguigno, cioè del sangue | freddo > Sangue freddo | vampiro > Il vampiro beve sangue | rapa > Cavare sangue da una rapa | donatore > Donatore di sangue
BORSA | valori > Borsa valori | studio > Borsa di studio | canguro > La borsa del canguro | acqua > Borsa dell'acqua calda | vita > O la borsa o la vita!
ARIA | condizionata > Aria condizionata | castelli > Castelli in aria | opera > Un'aria d'opera | mongolfiera > La mongolfiera vola con l'aria calda | compressa > Aria compressa
SALE | pepe > Sale e pepe | zucca > Avere sale in zucca | scale > Chi sale le scale | grosso > Sale grosso | sfortuna > Rovesciare il sale porta sfortuna
MONTE | pegni > Monte dei pegni | premi > Montepremi | Rosa > Monte Rosa | carte > Mandare a monte la partita a carte | ore > Monte ore
LINEA | aerea > Linea aerea | dieta > A dieta per mantenere la linea | traguardo > La linea del traguardo | gotica > La Linea Gotica | telefono > È caduta la linea del telefono
SPALLA | comico > La spalla del comico | cotta > Spalla cotta, il salume | zaino > Lo zaino in spalla | piangere > Piangere sulla spalla di un amico | lussata > Una spalla lussata
NUMERO | primo > Numero primo | civico > Numero civico | verde > Numero verde | chiuso > Numero chiuso | romano > Numero romano
COLPO | stato > Colpo di Stato | scena > Colpo di scena | frusta > Colpo di frusta | fulmine > Colpo di fulmine | grazia > Colpo di grazia
`,
difficile: `
CAPO | Horn > Capo Horn | abbigliamento > Capo d'abbigliamento | anno > Capodanno | cantiere > Capo cantiere | filo > Il capo del filo
STATO | maggiore > Stato maggiore | civile > Stato civile | interessante > In stato interessante | gassoso > Stato gassoso | essere > «Stato» è il participio di essere
FASCIA | oraria > Fascia oraria | capitano > La fascia del capitano | elastica > Fascia elastica | protetta > Fascia protetta | ozono > La fascia dell'ozono
SCALA | Richter > Scala Richter | Milano > La Scala di Milano | mobile > Scala mobile | poker > La scala nel poker | pioli > Scala a pioli
RIGA | Lettonia > Riga, capitale della Lettonia | capelli > La riga nei capelli | pantaloni > La riga dei pantaloni | squadra > Riga e squadra | soldati > Mettere in riga i soldati
CORRENTE | conto > Conto corrente | alternata > Corrente alternata | acqua > Acqua corrente | golfo > La Corrente del Golfo | spiffero > Uno spiffero è una corrente d'aria
RETE | pescatore > La rete del pescatore | televisiva > Rete televisiva | gol > Un gol è una rete | materasso > La rete sotto il materasso | trapezista > La rete sotto il trapezista
CROCE | rossa > Croce Rossa | delizia > Croce e delizia | sud > La Croce del Sud | Benedetto > Benedetto Croce | farmacia > La croce verde della farmacia
SPINA | pesce > Spina di pesce | birra > Birra alla spina | dorsale > Spina dorsale | presa > La spina nella presa | fianco > Una spina nel fianco
VITE | dado > Il dado e la vite | aereo > L'aereo che cade in vite | gatto > Le sette vite del gatto | videogioco > Le vite in un videogioco | uva > La vite dà l'uva
LETTERA | aperta > Lettera aperta | scarlatta > La lettera scarlatta | maiuscola > Lettera maiuscola | assunzione > Lettera di assunzione | morta > Restare lettera morta
PIANTA | piede > La pianta del piede | stabile > In pianta stabile | grassa > Pianta grassa | città > La pianta della città | grane > Piantagrane
CANNA | fumaria > Canna fumaria | pesca > Canna da pesca | organo > La canna dell'organo | zucchero > Zucchero di canna | bicicletta > Portare qualcuno sulla canna della bicicletta
TROMBA | aria > Tromba d'aria | scale > La tromba delle scale | Eustachio > La tromba di Eustachio, nell'orecchio | Armstrong > La tromba di Louis Armstrong | squillo > Uno squillo di tromba
TASTO | dolente > Un tasto dolente | pianoforte > Il tasto del pianoforte | funzione > Tasto funzione | telecomando > Il tasto del telecomando | invio > Il tasto Invio
SALTO | quantico > Salto quantico | mortale > Salto mortale | buio > Un salto nel buio | asta > Salto con l'asta | qualità > Un salto di qualità
MASSA | critica > Massa critica | Carrara > Massa-Carrara | volume > Densità: la massa diviso il volume | cultura > Cultura di massa | muscolare > Massa muscolare
CODA | pianoforte > Pianoforte a coda | vaccinara > Coda alla vaccinara | occhio > Con la coda dell'occhio | cassa > La coda alla cassa | diavolo > Il diavolo ci ha messo la coda
BATTERIA | polli > Polli in batteria | ricarica > La ricarica della batteria | rock > La batteria di un gruppo rock | pentole > Batteria di pentole | cannoni > Una batteria di cannoni
PASSO | carrabile > Passo carrabile | Stelvio > Passo dello Stelvio | falso > Un passo falso | vite > Il passo della vite | oca > Il passo dell'oca
CAMERA | commercio > Camera di Commercio | aria > Camera d'aria | deputati > La Camera dei deputati | oscura > Camera oscura | ardente > Camera ardente
TAGLIO | capelli > Taglio di capelli | cesareo > Taglio cesareo | Fontana > Un taglio di Lucio Fontana | banconota > Banconota di grosso taglio | nastro > Il taglio del nastro
ACUTO | angolo > Angolo acuto | accento > Accento acuto | tenore > L'acuto del tenore | dolore > Un dolore acuto | ingegno > Un ingegno acuto
GIRO | vite > Un giro di vite | parole > Un giro di parole | affari > Giro d'affari | boa > Il giro di boa | Italia > Il Giro d'Italia
QUADRO | svedese > Quadro svedese | clinico > Quadro clinico | elettrico > Quadro elettrico | cornice > La cornice del quadro | metro > Metro quadro
FOGLIO | calcolo > Foglio di calcolo | rosa > Foglio rosa | via > Foglio di via | illustrativo > Foglio illustrativo | protocollo > Foglio protocollo
MORTO | mar > Mar Morto | binario > Binario morto | peso > Peso morto | angolo > Angolo morto | punto > Punto morto
PRESSIONE | pentola > Pentola a pressione | gruppo > Gruppo di pressione | gomme > La pressione delle gomme | atmosferica > Pressione atmosferica | medico > Il medico misura la pressione
ALBERO | maestro > Albero maestro | motore > Albero motore | genealogico > Albero genealogico | cuccagna > L'albero della cuccagna | Eva > L'albero proibito di Adamo ed Eva
SERIE | parallelo > In serie o in parallelo | televisiva > Serie televisiva | testa > Testa di serie | produzione > Produzione in serie | numero > Numero di serie
`};
if (typeof module !== 'undefined') module.exports = PAROLE;
