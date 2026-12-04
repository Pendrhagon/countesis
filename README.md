
<p align="center">
  <img src="img/favicon.svg" width="90" alt="Countesis logo">
</p>

<h1 align="center">Countesis™</h1>

<p align="center">
  <strong>Universal Digital Counter</strong>
</p>

<p align="center">
  Simplicity · Precision · Control
</p>

<p align="center">
  Version 1.0 – Compact Premium
</p>

---

## Live Demo

**[Apri Countesis™](https://pendrhagon.github.io/countesis/)**

**[Repository GitHub](https://github.com/Pendrhagon/countesis)**

L'applicazione è utilizzabile direttamente dal browser,
senza installazione.

## Descrizione

Countesis™ è un contatore digitale universale progettato
per offrire un'esperienza di utilizzo semplice, precisa
e intuitiva, attraverso un'interfaccia essenziale,
elegante e responsive.

L'applicazione si presta a molteplici contesti di utilizzo,
sia personali sia professionali: conteggio di persone,
inventari, attività sportive, monitoraggio di operazioni
e registrazione di quantità.

## Anteprima dell'applicazione

### Dark Mode e Light Mode

<p align="center">
  <img src="screenshots/countesis-dark.png"
       width="45%" alt="Countesis Dark Mode">
  <img src="screenshots/countesis-light.png"
       width="45%" alt="Countesis Light Mode">
</p>

### Mobile Version

<p align="center">
  <img src="screenshots/countesis-mobile.png"
       width="280" alt="Countesis versione mobile">
</p>

## Funzionalità

- Contatore digitale con valore iniziale pari a zero.
- Incremento e decremento.
- Gestione dei valori positivi e negativi.
- Unità di conteggio selezionabili: 1, 5 e 10.
- Personalizzazione del nome fino a 40 caratteri.
- Reset del valore numerico.
- Salvataggio e recupero dei dati tramite localStorage.
- Dark Mode e Light Mode.
- Memorizzazione della preferenza grafica.
- Identificazione cromatica del valore numerico.
- Navigazione tramite tastiera.
- Interfaccia responsive.

## Modalità di utilizzo

| Comando | Funzione |
| --- | --- |
| Increase | Incrementa il valore |
| Decrease | Decrementa il valore |
| Count Step | Seleziona l'unità di conteggio |
| Apply | Applica il nome personalizzato |
| Reset | Azzera il valore numerico |
| Save | Salva i dati del contatore |
| Load | Recupera i dati salvati |
| Theme | Alterna Dark Mode e Light Mode |

### Gestione dei dati

I dati vengono memorizzati localmente nel browser
attraverso la Web Storage API (localStorage).

Il contatore riparte intenzionalmente da zero dopo
il ricaricamento della pagina.

I dati precedentemente salvati possono essere
recuperati attraverso il pulsante Load.

La funzione Reset azzera il valore numerico corrente
senza cancellare i dati precedentemente salvati.

La preferenza grafica viene memorizzata separatamente.

I dati non vengono sincronizzati tra browser
o dispositivi differenti.

## Brand Identity

Il nome Countesis nasce dall'associazione concettuale
e fonetica tra Count (conteggio) e Courtesy (cortesia),
richiamando la precisione del conteggio e l'attenzione
alle esigenze dell'utilizzatore.

### Palette cromatica

| Colore | Codice HEX |
| --- | --- |
| Antracite | #151515 |
| Oro satinato | #D8B675 |
| Avorio | #F5F2E9 |
| Oro scuro | #80602E |

Il logo e la favicon sono realizzati in formato
vettoriale SVG.

## Design Principles

Il prodotto è stato progettato secondo i principi:

- Mobile First.
- User-Centered Design.
- Inclusive Design.
- Security by Design.
- KISS (Keep It Simple).
- DRY (Don't Repeat Yourself).
- Separation of Concerns.

Particolare attenzione è stata dedicata alla leggibilità,
alla riconoscibilità dei comandi e alla semplicità
di utilizzo, anche da parte delle persone meno giovani.

## Tecnologie utilizzate

- HTML5
- CSS3
- Vanilla JavaScript
- DOM API
- Web Storage API
- SVG

L'interfaccia del contatore e i relativi comandi
sono generati dinamicamente mediante JavaScript
e manipolazione del DOM.

L'applicazione non richiede framework, librerie esterne,
database o servizi backend.

## Struttura del progetto

```text
countesis/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/
│   ├── favicon.svg
│   ├── logo-dark.svg
│   └── logo-light.svg
└── screenshots/
    ├── countesis-dark.png
    ├── countesis-light.png
    └── countesis-mobile.png
```

## Esecuzione locale

1. Scaricare o clonare il repository.
2. Aprire la cartella countesis in Visual Studio Code.
3. Avviare index.html con Live Server.
4. Utilizzare l'applicazione nel browser.

Non è richiesta l'installazione di dipendenze
per l'esecuzione dell'applicazione.

## Informazioni sul progetto

| Informazione | Dettaglio |
| --- | --- |
| Product Name | Countesis™ |
| Product Category | Universal Digital Counter |
| Version | 1.0 – Compact Premium |
| Application Type | Responsive Web Application |
| Development | Vanilla JavaScript, HTML, CSS |
| Hosting | GitHub Pages |
| Author | Leonardo Mallozzi |
| Year | 2026 |

## Contesto accademico

Project Work del corso JavaScript.

Master universitario in AI e Agenti AI per il Business.

Università degli Studi Guglielmo Marconi – start2impact.

Countesis™ è un progetto sviluppato a fini didattici,
con un posizionamento commerciale simulato,
non destinato a un'effettiva commercializzazione.

Il simbolo ™ non indica la registrazione del marchio.

---

<p align="center">
  <strong>Countesis™ – Universal Digital Counter</strong>
</p>

<p align="center">
  Simplicity · Precision · Control
</p>

<p align="center">
  © 2026 Leonardo Mallozzi
</p>
