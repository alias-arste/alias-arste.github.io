ARSTE — sito statico

Apri index.html per vedere la nuova pagina iniziale. Per pubblicarlo su GitHub Pages,
carica nella radice del tuo repository i file e la cartella contenuti qui,
sovrascrivendo le versioni precedenti con lo stesso nome.

FOTOGRAFIE
Inserisci le 13 foto delle antenne nella cartella antenne, in questo ordine:
01.jpg, 02.jpg, 03.jpg, 04.jpg, 05.jpg, 06.jpg, 07.jpg,
08.jpg, 09.jpg, 10.jpg, 11.jpg, 12.jpg, 13.jpg.
Se i file sono .png o .webp, cambia le estensioni nell'elenco «sources»
alla fine di script.js. Per ora la home usa anteprima.webp come sfondo provvisorio.
Ogni foto riempie la finestra con background-size: cover: su schermi di
proporzioni diverse possono essere tagliati i bordi.

SEQUENZA
Foto corrente per 0,1 s; altre 15 foto per 0,1 s ciascuna; la foto
successiva (la 17ª visualizzata) resta per 60 secondi. Poi riparte dalla
foto rimasta in pausa. Il ciclo continua nell'ordine 01–13, ricominciando
dalla 01 dopo la 13. La sequenza rapida è disattivata se l'utente ha
attivato la preferenza di sistema per la riduzione del movimento.

TESTO
Sostituisci il paragrafo di presentazione in index.html. Le due frasi si
modificano nell'elenco «phrases» di script.js. L'aspetto del titolo ARSTE
usa Bodoni Moda corsivo, avvicinato al riferimento; se possiedi il file
del font esatto, si può sostituire senza cambiare la struttura della pagina.

Il sito non richiede build, framework o installazione.
