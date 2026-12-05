ARSTE — sito statico aggiornato

Apri index.html per vedere la pagina iniziale. Per aggiornare GitHub Pages,
carica nella radice del tuo repository il contenuto di questo archivio,
sostituendo index.html, style.css e script.js e aggiungendo la cartella antenne.
Le pagine lavori.html e ispirazioni.html sono incluse nel pacchetto completo.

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
tocca il titolo da sopra, è dritto ed è parzialmente fuori dallo schermo.
ARSTE ha soltanto un breve glitch RGB: scatta dopo 4 secondi e poi ogni
30 secondi, senza blocchi canvas né inversione dei colori.
La figura ASCII del file Markdown è spostata verso il centro e parte
oltre il bordo superiore della schermata. Con lo scroll ASCII scende lentamente, alias
scende più velocemente, ARSTE scende ancora più velocemente.
La figura è più grande nella prima schermata; un suo frammento, leggermente
più piccolo e non centrato, è visibile nel riquadro laterale, senza scritte.
La spada dentro il riquadro si muove lentamente durante lo scroll.
Il contatore delle antenne e l'invito allo scroll sono stati rimossi.
Alias è il 10% più grande e spostato a destra per toccare ARSTE;
la distanza di ARSTE dal bordo sinistro è stata ridotta del 30%.
Il gradiente parte sotto la prima schermata e diventa pienamente opaco
prima che il titolo smetta di rimanere fermo durante lo scroll.
La cornice della home è stata eliminata.
In alto a destra appare l'orario locale; le frasi a sinistra usano
Michroma, lo stesso carattere dei numeri in alto a sinistra nella
versione precedente.

PERSONALIZZAZIONE
Il testo di presentazione è in index.html. Le due frasi sono nell'elenco
«phrases» di script.js. Il titolo usa Bodoni Moda in tondo come approssimazione
del riferimento: per avere il carattere esatto occorre il relativo font.
Per modificare dimensioni e posizione, apri style.css e cerca
"REGOLAZIONI MANUALI" nella regola .antenna-sticky:
--arste-size cambia la grandezza; --arste-top sposta in verticale;
--arste-left sposta in orizzontale. --alias-size cambia la grandezza;
--alias-top-gap regola quanto alias sale sopra ARSTE;
--alias-left-offset regola quanto alias si sposta verso sinistra.
Su schermi stretti controlla anche i due valori ridefiniti nel blocco
@media (max-width: 680px). Per le velocità di scroll cerca
"Parallasse della home" in script.js: .06 per ASCII, .10 per alias,
.14 per ARSTE. Aumenta un numero per accelerare quell'elemento.

Il sito non richiede build, framework o installazione.

PUBBLICAZIONE
Carica i file contenuti nello ZIP, non lo ZIP come singolo file. Nella radice
del repository devono esserci index.html, style.css, script.js e la cartella
antenne con 01.webp ... 14.webp. index.html richiama style.css?v=8 e
script.js?v=8 per evitare la vecchia versione in cache. Dopo la pubblicazione
aggiorna la pagina con Ctrl+F5 (su Mac Cmd+Shift+R).
