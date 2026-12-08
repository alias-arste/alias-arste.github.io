ARSTE — sito statico aggiornato

Apri index.html per vedere la pagina iniziale. Per aggiornare GitHub Pages,
carica nella radice del tuo repository il contenuto di questo archivio,
sostituendo index.html, fav.html, style.css e script.js e aggiungendo
le cartelle antenne e inspo.
Le pagine lavori.html e fav.html sono incluse nel pacchetto completo.
Nella home, 01 mostra il messaggio temporaneo e 02 apre la pagina FAV.

FOTO PERSONALE
La foto quadrata fornita (1773 × 1773 px) è già inclusa nell'archivio
come mia-foto.webp, nella stessa cartella di index.html. Per cambiarla,
sostituisci quel file con un'altra immagine WebP mantenendo lo stesso nome.
Su desktop (larghezza da 900 px) compare, in trasparenza, quando si arriva
al riquadro di presentazione. Testo e foto occupano due colonne distinte:
la foto sta a destra, senza coprire la scritta, e sporge dal bordo. Su
telefono e schermi più stretti resta nascosta. Puoi cambiare il nome
nell'attributo src dell'elemento #about-portrait in index.html.

ICONA DEL SITO
Le due icone trasparenti inviate sono incluse nella radice: favicon.webp
è bianca per il browser in modalità scura; favicon-light.webp è scura
per il browser in modalità chiara. Sono collegate a tutte e tre le pagine.

FAV — AGGIUNGERE UNA COSA CHE TI PIACE
La scheda «I Love My Computer» è già inclusa nel file
inspo/001 - I Love My Computer.txt e appare con il video YouTube.
Apri la cartella inspo/ e crea un file con un nome come
001 - radio e cemento.txt. Scrivi dentro, per esempio:

TITLE: Radio e cemento
AUTHOR: nome dell'autore
DESCRIPTION: Una frase su quello che mi piace di questa immagine.
CONTENT: radio-e-cemento.webp

Metti radio-e-cemento.webp dentro inspo/content/, poi carica entrambi
i file su GitHub. CONTENT contiene il solo nome del file, senza percorso.
In alternativa puoi inserire un link diretto a un'immagine, come
CONTENT: https://example.com/immagine.webp
oppure un link YouTube, come
CONTENT: https://www.youtube.com/watch?v=RKybAhTw8iE
In questi due casi non devi caricare alcun file in inspo/content/.
Puoi aggiungere più righe alla DESCRIPTION. TITLE, DESCRIPTION e CONTENT
sono obbligatori; AUTHOR è facoltativo e viene mostrato sotto il titolo,
allineato a destra, senza spazio tra i due. Se vuoi «by» davanti al nome,
scrivilo nel valore di AUTHOR.
I numeri più alti appaiono per primi (002 prima di 001); anche un nome
senza numero funziona, ma si ordina dopo i file numerati. Il file
inspo/ESEMPIO.txt è solo una guida e non appare nel sito.
Puoi usare come contenuto immagini (WebP, PNG, JPG, GIF, AVIF, SVG),
video (MP4, WebM), audio (MP3, OGG, WAV, M4A), PDF, HTML e TXT.
Ogni scheda occupa tutta la larghezza; titolo, autore e descrizione
formano un gruppo centrato verticalmente sul contenuto. Solo la prima
scheda ha una linea puntinata sopra e solo l'ultima ne ha una sotto;
le linee partono dal bordo del contenuto verso il lato del testo.
Su mobile non compaiono linee puntinate né sopra né sotto le schede.
Video e testo si alternano sinistra/destra tra una scheda e la successiva.
Non ci sono linee né spazi tra le schede. Sul telefono titolo,
autore e descrizione stanno sotto il contenuto. Su mobile, in FAV,
tre pulsanti stanno in colonna a destra e l'orario sotto di essi;
le frasi ruotano affianco ai pulsanti, occupando lo spazio a sinistra,
ogni 10 secondi. Il pulsante lavori apre nello stesso angolo il riquadro
con "sono (ancora) troppo timido", anche sopra le frasi. Non serve cambiare
script.js né aggiornare elenchi JSON quando aggiungi file.
L'elenco dei .txt viene creato automaticamente: se GitHub Pages pubblica
da un branch con Jekyll, inspo/files.html viene compilato a ogni push.
Se GitHub Pages pubblica tramite Actions, il workflow incluso in
.github/workflows/publish-fav.yml genera inspo/files.json al momento della
pubblicazione, senza aggiungerlo al repository. Una volta caricati questi
file, per ogni nuova scheda basta caricare il .txt in inspo/ e, solo se
il campo CONTENT indica un file locale, anche quel file in inspo/content/.
Se il repository è pubblico, il sito può leggere i nomi dall'API GitHub
come ulteriore alternativa. Il vecchio inspo/list.json non serve più:
puoi eliminarlo dal repository, anche se lasciarlo non cambia nulla.
Se pubblichi da un branch ma nel repository c'è un file .nojekyll,
eliminalo UNA VOLTA per far elaborare a Jekyll inspo/files.html.
Se invece pubblichi tramite Actions, controlla UNA VOLTA in
Settings → Pages → Build and deployment che Source sia GitHub Actions:
il workflow fornito farà il resto a ogni caricamento successivo.
Per provare l'indice Jekyll usa il sito pubblicato: se apri
inspo/files.html direttamente dal computer vedrai il modello Liquid.

FOTOGRAFIE
Le 14 immagini inviate sono già nella cartella antenne, rinominate casualmente
01.webp ... 14.webp. Non sono state ritagliate o ricodificate. Il file
antenne/ordine_originali.txt riporta il nome originale di ciascuna foto.
Il sito usa tutte e 14 le fotografie. Riempiono la finestra con cover: su
schermi con proporzioni diverse i bordi dell'immagine possono essere tagliati.

SEQUENZA
All'apertura somma le cifre dell'ora locale HH:MM:SS e prende il resto
della divisione per 14 come indice iniziale (resto 0 → 01.webp,
resto 13 → 14.webp). La foto iniziale è il primo di 24 fotogrammi,
ciascuno mostrato per 0,05 secondi. Poi resta la foto successiva.
Le raffiche iniziano ogni 23 secondi: 1,2 secondi di foto rapide e
21,8 secondi di pausa. Si riparte dalla foto rimasta in pausa.
Foto, frasi e glitch funzionano anche se il browser segnala la preferenza
di sistema per la riduzione del movimento.

MODIFICHE VISIVE
Il titolo ARSTE è dritto, in tondo, più in basso e a sinistra. «(alias)»
è dritto, ingrandito e allineato al suo bordo sinistro.
ARSTE ha un glitch RGB rapido: tre ritagli cambiano colore, posizione e
terzo visibile 16 volte in 0,8 secondi. I colori sono sempre rosso,
verde e blu, permutati tra i tre ritagli. La prima raffica scatta dopo
2,5 secondi, poi una nuova raffica inizia ogni 20 secondi.
La figura ASCII del file Markdown è spostata verso il centro e parte
oltre il bordo superiore della schermata. Con lo scroll ASCII scende
lentamente, ARSTE più velocemente e alias ancora più velocemente.
La figura è più grande nella prima schermata; un suo frammento, leggermente
più piccolo e non centrato, è visibile nel riquadro laterale, senza scritte.
La spada dentro il riquadro si muove lentamente durante lo scroll.
Il contatore delle antenne e l'invito allo scroll sono stati rimossi.
Alias è stato ingrandito ancora del 20% e ancorato al bordo superiore
sinistro di ARSTE come nella posizione indicata nello screenshot.
Alias è stato abbassato del 10% della sua altezza.
Alias scende più velocemente di ARSTE con lo scroll.
Nel riquadro di presentazione restano ABOUT.TXT e il testo; il cursore
lampeggia alla fine del paragrafo, senza le scritte ARSTE ed END OF FILE.
Il gradiente parte sotto la prima schermata e diventa pienamente opaco
prima che il titolo smetta di rimanere fermo durante lo scroll.
La cornice della home è stata eliminata.
In alto a destra appare l'orario locale; le frasi a sinistra usano
Michroma, lo stesso carattere dei numeri in alto a sinistra nella
versione precedente.
La pagina FAV usa le stesse frasi e un glitch YMC a tre ritagli, con
giallo, magenta e ciano saturi. Il primo scatta dopo 1,5 secondi e si
ripete ogni 20 secondi. ARSTE nella home conserva il suo
glitch RGB a tre ritagli. FAV si trova il 10%
della larghezza dello schermo più a destra e il 50% della propria altezza
più in basso; i valori sono nella regola .fav-heading in style.css.
Il testo in corsivo scorre su tutta la larghezza, senza sfumature e senza
interruzione; tocca visivamente il bordo inferiore di FAV grazie a
--fav-script-overlap, mentre la sua altezza segue --fav-down.
Il footer riporta TORNA SU ↑.
Il bordo si chiude
solo alla fine della pagina. Il pulsante lavori in alto mostra un
messaggio bianco e nero. La home ora mostra i link a Instagram
(alias.arste) e Spotify (m.arste) nel footer.
Su tutte le pagine la barra di scorrimento nativa è nascosta. Su desktop
un rettangolo bianco sottile segue lo scroll e può essere trascinato
o usato con le frecce della tastiera quando è selezionato. Su mobile
non è mostrato alcun indicatore. Il titolo FAV è privo di ombra:
il glitch YMC è dietro la scritta in movimento, che a sua volta è
dietro alle lettere bianche di FAV.

PERSONALIZZAZIONE
Il testo di presentazione in index.html inizia con
"vorrei solo disegnare e tatuare.". Le frasi sono nell'elenco
«phrases» di script.js: sono inserite tutte le 36 frasi numerate.
Al caricamento, la somma delle cifre dell'ora locale HH:MM:SS modulo 36
sceglie la prima frase (resto 0 → numero 1). Le successive sono
mescolate da un generatore casuale con quella stessa somma come seme:
riaprendo il sito con la stessa somma si ottiene lo stesso ordine. Ogni
10 secondi compare una nuova frase; tutte le 36 vengono mostrate prima
di ricominciare e due frasi uguali non si susseguono.
Per scrivere la tua presentazione, apri index.html e cerca
<p id="about-text">. Sostituisci la frase fra questo tag e lo
<span class="cursor"> finale: lascia lo span al suo posto perché
mostra il cursore alla fine del testo.
Se premi 01 compare in alto a sinistra un riquadro bianco che digita
"sono (ancora) troppo timido". Il riquadro
scompare dopo tre secondi. I messaggi si cambiano con l'attributo
data-message del pulsante in index.html. Il cursore del riquadro è uno solo.
La voce 02, "cose che mi piacciono", apre fav.html (titolo FAV).
Le frasi francesi 7 e 29 hanno sintassi e accenti corretti.
La frase va a capo appena raggiunge metà della larghezza dello schermo.
Il titolo usa Bodoni Moda in tondo come approssimazione
del riferimento: per avere il carattere esatto occorre il relativo font.
Per modificare dimensioni e posizione, apri style.css e cerca
"REGOLAZIONI MANUALI" nella regola .antenna-sticky:
--arste-size cambia la grandezza; --arste-top sposta in verticale;
--arste-left sposta in orizzontale. --alias-size cambia la grandezza;
--alias-overlap regola quanto alias entra nel bordo superiore di ARSTE.
--alias-lower regola quanto alias scende rispetto a quel punto.
Alias è ancorato ad ARSTE: spostare il titolo sposta anche alias.
Su schermi stretti controlla anche i due valori ridefiniti nel blocco
@media (max-width: 680px). Per le velocità di scroll cerca
"Parallasse della home" in script.js: .06 per ASCII, .19 per alias,
.14 per ARSTE. Aumenta un numero per accelerare quell'elemento.

Il sito non richiede build, framework o installazione.

PUBBLICAZIONE
Carica i file contenuti nello ZIP, non lo ZIP come singolo file. Nella radice
del repository devono esserci index.html, style.css, script.js e la cartella
antenne con 01.webp ... 14.webp, la cartella inspo, mia-foto.webp,
favicon.webp e favicon-light.webp.
Se nel repository esiste ancora la vecchia pagina ispirazioni.html,
eliminala: ora la pagina si chiama fav.html e tutti i link puntano lì.
La home usa style.css?v=34 e script.js?v=34; lavori.html usa v=25; fav.html
richiama style.css?v=33 e script.js?v=30 per evitare la vecchia
versione in cache. Dopo la pubblicazione
aggiorna la pagina con Ctrl+F5 (su Mac Cmd+Shift+R).

SCROLL HOME SU MOBILE
Sotto 821 px la sezione iniziale è alta 175svh invece di 220svh: il passaggio
al contenuto è più corto. La parallasse usa posizioni misurate solo quando
cambia il layout e aggiorna direttamente i tre elementi. La barra desktop
non calcola più le dimensioni della pagina durante lo scroll mobile.

IMMAGINI FAV DESKTOP
Le immagini riempiono il 55% della larghezza partendo dal bordo esterno,
senza altezza massima. Le schede alternate condividono quindi il 10%
della larghezza dello schermo, mantenendo le proporzioni originali.
CONTENT con i.pinimg.com indica direttamente un’immagine. Un indirizzo
pinterest.com/pin/ o pin.it indica invece la pagina del pin.
