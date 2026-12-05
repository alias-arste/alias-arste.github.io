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
ARSTE glitcha dopo 4 secondi e poi ogni 30 secondi usando soltanto
inversione dei colori e copie RGB dietro il testo (senza blocchi canvas).
Sulla destra è inserita la figura ASCII del file Markdown ricevuto.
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

Il sito non richiede build, framework o installazione.

PUBBLICAZIONE
Carica i file contenuti nello ZIP, non lo ZIP come singolo file. Nella radice
del repository devono esserci index.html, style.css, script.js e la cartella
antenne con 01.webp ... 14.webp. index.html richiama style.css?v=5 e
script.js?v=5 per evitare la vecchia versione in cache. Dopo la pubblicazione
aggiorna la pagina con Ctrl+F5 (su Mac Cmd+Shift+R).
