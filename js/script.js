
/* =========================================
   COUNTESIS - UNIVERSAL DIGITAL COUNTER
   Version 1.0 - Compact Premium
   Designed by Leonardo Mallozzi
   ========================================= */


/* 1. Variabili iniziali */

// Valore iniziale del contatore
let count = 0;

// Unità di conteggio predefinita
let step = 1;

// Nome predefinito del contatore
let counterName = "My Counter";

// Tema grafico predefinito
let isDarkMode = true;

// Unità di conteggio disponibili
const stepValues = [1, 5, 10];


/* 2. Creazione dinamica dell'interfaccia */

// Selezione del contenitore principale
const app = document.getElementById("app");

// Creazione della sezione del contatore
const counter = document.createElement("section");
counter.className = "counter";

// Creazione del titolo
const counterTitle = document.createElement("h2");
counterTitle.textContent = counterName;

// Creazione del display numerico accessibile
const counterDisplay = document.createElement("p");
counterDisplay.className = "counter-display";
counterDisplay.setAttribute("aria-live", "polite");
counterDisplay.setAttribute("aria-atomic", "true");
counterDisplay.textContent = count;

// Creazione del contenitore dei pulsanti principali
const controls = document.createElement("div");
controls.className = "counter-controls";


/* 3. Pulsanti di incremento e decremento */

// Funzione riutilizzabile per creare i pulsanti
function createCounterButton(symbol, label) {

    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", label);

    // Simbolo grafico
    const buttonSymbol = document.createElement("span");
    buttonSymbol.className = "button-symbol";
    buttonSymbol.textContent = symbol;
    buttonSymbol.setAttribute("aria-hidden", "true");

    // Descrizione testuale
    const buttonLabel = document.createElement("span");
    buttonLabel.className = "button-label";
    buttonLabel.textContent = label;

    button.appendChild(buttonSymbol);
    button.appendChild(buttonLabel);

    return button;
}

// Creazione dinamica dei due pulsanti
const decreaseButton = createCounterButton("−", "Decrease");
const increaseButton = createCounterButton("+", "Increase");

// Inserimento dei pulsanti nel contenitore
controls.appendChild(decreaseButton);
controls.appendChild(increaseButton);


/* 4. Logica di funzionamento del contatore */

// Funzione per aggiornare il display numerico
function renderCounter() {

    counterDisplay.textContent = count;

    // Rimozione delle classi cromatiche precedenti
    counterDisplay.classList.remove("positive", "negative");

    // Assegnazione del colore in base al valore
    if (count > 0) {
        counterDisplay.classList.add("positive");
    } else if (count < 0) {
        counterDisplay.classList.add("negative");
    }
}

// Funzione per modificare il conteggio
function updateCounter(amount) {
    count = count + amount;
    renderCounter();
}

// Evento di decremento
decreaseButton.addEventListener("click", function () {
    updateCounter(-step);
});

// Evento di incremento
increaseButton.addEventListener("click", function () {
    updateCounter(step);
});


/* 5. Selezione delle unità di conteggio */

// Creazione del titolo
const stepTitle = document.createElement("h3");
stepTitle.textContent = "Count Step";

// Creazione del contenitore
const stepControls = document.createElement("div");
stepControls.className = "step-controls";

// Creazione dinamica dei pulsanti 1, 5 e 10
stepValues.forEach(function (value) {

    const stepButton = document.createElement("button");
    stepButton.type = "button";
    stepButton.textContent = value;

    stepButton.setAttribute("aria-label", "Count step " + value);
    stepButton.setAttribute("aria-pressed", value === step);

    // Evento di selezione dell'unità
    stepButton.addEventListener("click", function () {
        step = value;
        renderStep();
    });

    stepControls.appendChild(stepButton);
});

// Funzione per aggiornare l'unità selezionata
function renderStep() {

    const buttons = stepControls.querySelectorAll("button");

    buttons.forEach(function (button) {

        if (Number(button.textContent) === step) {
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");
        } else {
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        }

    });
}


/* 6. Personalizzazione del nome */

// Contenitore per la personalizzazione
const nameControls = document.createElement("div");
nameControls.className = "name-controls";

// Etichetta del campo di testo
const nameLabel = document.createElement("label");
nameLabel.textContent = "Customize Counter Name";
nameLabel.htmlFor = "counter-name";

// Campo di inserimento del nome
const nameInput = document.createElement("input");
nameInput.type = "text";
nameInput.id = "counter-name";
nameInput.placeholder = "Enter counter name";
nameInput.maxLength = 40;

// Pulsante di conferma
const nameButton = document.createElement("button");
nameButton.type = "button";
nameButton.textContent = "Apply";
nameButton.setAttribute("aria-label", "Apply counter name");

// Funzione per aggiornare il nome
function updateCounterName() {

    const newName = nameInput.value.trim();

    if (newName === "") {
        counterName = "My Counter";
    } else {
        counterName = newName;
    }

    // Inserimento sicuro del testo
    counterTitle.textContent = counterName;
}

// Evento associato al pulsante Apply
nameButton.addEventListener("click", updateCounterName);

// Inserimento degli elementi nel contenitore
nameControls.appendChild(nameLabel);
nameControls.appendChild(nameInput);
nameControls.appendChild(nameButton);


/* 7. Funzione Reset */

// Creazione dinamica del pulsante Reset
const resetButton = document.createElement("button");
resetButton.type = "button";
resetButton.className = "reset-button";
resetButton.textContent = "Reset";

// Funzione per azzerare il contatore
function resetCounter() {
    count = 0;
    renderCounter();
}

// Evento associato al pulsante Reset
resetButton.addEventListener("click", resetCounter);


/* 8. Salvataggio e caricamento */

// Contenitore dei pulsanti Reset, Save e Load
const storageControls = document.createElement("div");
storageControls.className = "storage-controls";

// Creazione del pulsante Save
const saveButton = document.createElement("button");
saveButton.type = "button";
saveButton.textContent = "Save";

// Creazione del pulsante Load
const loadButton = document.createElement("button");
loadButton.type = "button";
loadButton.textContent = "Load";
loadButton.disabled = true;

// Messaggio informativo accessibile
const statusMessage = document.createElement("p");
statusMessage.className = "status-message";
statusMessage.setAttribute("role", "status");

// Funzione per mostrare i messaggi
function showMessage(message) {
    statusMessage.textContent = message;
}

// Funzione per salvare il contatore
function saveCounter() {

    const savedCounter = {
        counterName: counterName,
        count: count,
        step: step
    };

    try {

        localStorage.setItem(
            "countesis-counter",
            JSON.stringify(savedCounter)
        );

        loadButton.disabled = false;
        showMessage("Counter saved successfully.");

    } catch (error) {

        // Registrazione dell'errore per il debugging
        console.error("Counter save error:", error);

        // Messaggio comprensibile per l'utente
        showMessage("Unable to save the counter.");
    }
}

// Funzione per caricare il contatore
function loadCounter() {

    try {

        const savedData = localStorage.getItem("countesis-counter");

        if (savedData === null) {
            loadButton.disabled = true;
            showMessage("No saved counter available.");
            return;
        }

        const savedCounter = JSON.parse(savedData);

        // Validazione dei dati recuperati
        if (
            savedCounter === null ||
            typeof savedCounter.counterName !== "string" ||
            savedCounter.counterName.trim() === "" ||
            savedCounter.counterName.length > 40 ||
            !Number.isSafeInteger(savedCounter.count) ||
            !stepValues.includes(savedCounter.step)
        ) {
            showMessage("Invalid saved data.");
            return;
        }

        // Recupero dei valori salvati
        counterName = savedCounter.counterName;
        count = savedCounter.count;
        step = savedCounter.step;

        // Aggiornamento dell'interfaccia
        counterTitle.textContent = counterName;
        nameInput.value = counterName;

        renderCounter();
        renderStep();

        showMessage("Counter loaded successfully.");

    } catch (error) {

        // Registrazione dell'errore per il debugging
        console.error("Counter load error:", error);

        // Messaggio comprensibile per l'utente
        showMessage("Unable to load the counter.");
    }
}

// Associazione degli eventi
saveButton.addEventListener("click", saveCounter);
loadButton.addEventListener("click", loadCounter);

// Inserimento dei tre pulsanti sulla stessa riga
storageControls.appendChild(resetButton);
storageControls.appendChild(saveButton);
storageControls.appendChild(loadButton);


/* 9. Dark e Light Mode */

// Selezione degli elementi del marchio
const themeControl = document.getElementById("theme-control");
const brandLogo = document.getElementById("brand-logo");

// Creazione dinamica del pulsante del tema
const themeButton = document.createElement("button");
themeButton.type = "button";
themeButton.className = "theme-button";

// Funzione per aggiornare il tema grafico
function renderTheme() {

    if (isDarkMode) {

        document.body.classList.remove("light-mode");

        brandLogo.src = "img/logo-dark.svg";

        themeButton.textContent = "☀";
        themeButton.setAttribute("aria-label", "Switch to Light Mode");
        themeButton.title = "Switch to Light Mode";

    } else {

        document.body.classList.add("light-mode");

        brandLogo.src = "img/logo-light.svg";

        themeButton.textContent = "☾";
        themeButton.setAttribute("aria-label", "Switch to Dark Mode");
        themeButton.title = "Switch to Dark Mode";
    }
}

// Funzione per cambiare il tema
function toggleTheme() {

    isDarkMode = !isDarkMode;

    renderTheme();

    // Salvataggio della preferenza grafica
    try {

        localStorage.setItem(
            "countesis-theme",
            isDarkMode ? "dark" : "light"
        );

    } catch (error) {

        console.error("Theme save error:", error);

        showMessage("Unable to save theme preference.");
    }
}

// Evento associato al pulsante del tema
themeButton.addEventListener("click", toggleTheme);


/* 10. Assemblaggio dell'interfaccia */

// Inserimento degli elementi nel contatore
counter.appendChild(counterTitle);
counter.appendChild(counterDisplay);
counter.appendChild(controls);
counter.appendChild(stepTitle);
counter.appendChild(stepControls);
counter.appendChild(nameControls);
counter.appendChild(storageControls);
counter.appendChild(statusMessage);

// Inserimento del contatore nella pagina
app.appendChild(counter);

// Inserimento del pulsante del tema nell'header
themeControl.appendChild(themeButton);


/* 11. Inizializzazione dell'applicazione */

// Funzione di inizializzazione
function initializeCounter() {

    // Verifica della presenza di un conteggio salvato
    try {

        loadButton.disabled =
            localStorage.getItem("countesis-counter") === null;

    } catch (error) {

        console.error("Local storage error:", error);

        showMessage("Local storage is unavailable.");
    }

    // Recupero della preferenza grafica
    try {

        const savedTheme = localStorage.getItem("countesis-theme");

        if (savedTheme === "light") {
            isDarkMode = false;
        }

    } catch (error) {

        console.error("Theme load error:", error);

        showMessage("Unable to load theme preference.");
    }

    // Aggiornamento iniziale dell'interfaccia
    renderCounter();
    renderStep();
    renderTheme();
}

// Avvio dell'applicazione
initializeCounter();
