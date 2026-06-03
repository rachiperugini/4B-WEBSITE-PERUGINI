const listaDomande = [
    {
        domanda: "Qual è stata l'industria dell'intrattenimento più grande nel 2023?",
        opzioni: [
            "L'industria cinematografica",
            "L'industria dei videogiochi",
            "L'industria musicale",
            "L'editoria"
        ],
        corretta: 1
    },
    {
        domanda: "In Italia, qual è l'età media dei videogiocatori?",
        opzioni: [
            "14 anni",
            "18 anni",
            "31 anni",
            "45 anni"
        ],
        corretta: 2
    },
    {
        domanda: "Quale percentuale di videogiocatori in Italia è donna?",
        opzioni: [
            "Il 15%",
            "Il 42%",
            "Il 60%",
            "L'8%"
        ],
        corretta: 1
    },
    {
        domanda: "Quale videogioco del 1985 ha introdotto la narrativa nel settore?",
        opzioni: [
            "Pong",
            "Doom",
            "Super Mario Bros",
            "Metal Gear Solid"
        ],
        corretta: 2
    },
    {
        domanda: "Quale genere di videogiochi ha scatenato il primo 'panico morale' nel 1993?",
        opzioni: [
            "I giochi di strategia",
            "I First-Person Shooter (giochi in prima persona violenti)",
            "I giochi sportivi",
            "I simulatori di volo"
        ],
        corretta: 1
    },
    {
        domanda: "Quale modello di business si è diffuso maggiormente dagli anni 2010 a oggi?",
        opzioni: [
            "L'acquisto del gioco su disco fisso",
            "I giochi free-to-play con microtransazioni",
            "Gli abbonamenti solo cartacei",
            "I gettoni delle sale giochi"
        ],
        corretta: 1
    },
    {
        domanda: "Quando si attiva principalmente la dopamina nel cervello di un giocatore?",
        opzioni: [
            "Quando si spegne la console",
            "Quando c'è incertezza sul risultato della sfida",
            "Durante l'installazione del gioco",
            "Solo se il gioco è troppo facile"
        ],
        corretta: 1
    },
    {
        domanda: "Che cos'è lo stato di 'flow' (flusso) cercato dai game designer?",
        opzioni: [
            "La velocità della connessione internet",
            "Un perfetto equilibrio tra sfida stimolante e assenza di frustrazione",
            "Il tempo totale di caricamento di un livello",
            "La classifica dei giocatori online"
        ],
        corretta: 1
    },
    {
        domanda: "Dove sono stati inseriti gli eSport come evento dimostrativo nel 2024?",
        opzioni: [
            "Ai Giochi Olimpici di Parigi",
            "Alla Mostra del Cinema di Venezia",
            "In tutti i programmi scolastici europei",
            "Al festival di Sanremo"
        ],
        corretta: 0
    },
    {
        domanda: "Qual è la durata minima dei sintomi per diagnosticare il 'Gaming Disorder' secondo l'OMS?",
        opzioni: [
            "Almeno 2 settimane",
            "Almeno 3 mesi",
            "Almeno 12 mesi",
            "Almeno 5 anni"
        ],
        corretta: 2
    }
];

let indiceDomandaCorrente = 0;
let risposteCorretteTotali = 0;


function iniziaQuiz() {
    document.getElementById("schermata-inizio").style.display = "none";
    document.getElementById("area-domande").style.display = "block";
    mostraDomanda();
}


function mostraDomanda() {
    let datiDomanda = listaDomande[indiceDomandaCorrente];
    
    
    document.getElementById("numero-domanda").innerHTML = "Domanda " + (indiceDomandaCorrente + 1) + " di 10";
    document.getElementById("testo-domanda").innerHTML = datiDomanda.domanda;
    
    
    let codiceOpzioni = "";
    for (let i = 0; i < 4; i++) {
        codiceOpzioni += "<div>";
        codiceOpzioni += "<input type='radio' name='scelta' id='opzione-" + i + "' value='" + i + "'>";
        codiceOpzioni += "<label for='opzione-" + i + "'> " + datiDomanda.opzioni[i] + "</label>";
        codiceOpzioni += "</div><br>";
    }
    
    document.getElementById("contenitore-opzioni").innerHTML = codiceOpzioni;
    document.getElementById("messaggio-feedback").innerHTML = "";
    document.getElementById("bottone-invia").style.display = "inline-block";
    document.getElementById("bottone-prossima").style.display = "none";
}


function controllaRisposta() {
    
    let opzioniSelezionate = document.getElementsByName("scelta");
    let rispostaUtente = -1;
    
    for (let i = 0; i < opzioniSelezionate.length; i++) {
        if (opzioniSelezionate[i].checked) {
            rispostaUtente = parseInt(opzioniSelezionate[i].value);
        }
    }
    
    
    if (rispostaUtente === -1) {
        alert("Per favore, seleziona una risposta prima di continuare!");
        return;
    }
    
    let datiDomanda = listaDomande[indiceDomandaCorrente];
    
    
    if (rispostaUtente === datiDomanda.corretta) {
        risposteCorretteTotali = risposteCorretteTotali + 1;
        document.getElementById("messaggio-feedback").innerHTML = "Esatto! Risposta corretta.";
        document.getElementById("messaggio-feedback").style.color = "green";
    } else {
        let indiceGiusto = datiDomanda.corretta;
        document.getElementById("messaggio-feedback").innerHTML = "Sbagliato. La risposta corretta era: " + datiDomanda.opzioni[indiceGiusto];
        document.getElementById("messaggio-feedback").style.color = "red";
    }
    
    
    document.getElementById("bottone-invia").style.display = "none";
    document.getElementById("bottone-prossima").style.display = "inline-block";
}


function prossimaDomanda() {
    indiceDomandaCorrente = indiceDomandaCorrente + 1;
    
    if (indiceDomandaCorrente < listaDomande.length) {
        mostraDomanda();
    } else {
        
        document.getElementById("area-domande").style.display = "none";
        document.getElementById("schermata-risultato").style.display = "block";
        document.getElementById("punteggio-finale").innerHTML = "Hai risposto correttamente a " + risposteCorretteTotali + " domande su 10!";
    }
}


function ricominciaQuiz() {
    indiceDomandaCorrente = 0;
    risposteCorretteTotali = 0;
    document.getElementById("schermata-risultato").style.display = "none";
    document.getElementById("schermata-inizio").style.display = "block";
}
