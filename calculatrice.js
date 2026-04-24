let newcal = false;

const display = document.getElementById("display");

function appendValue(value){
    const operateur = ['+','-','*','/'].includes(value);
    if ( newcal && ! operateur){
        display.value= value;
    }
    else {
        display.value += value;
    }
    newcal = false;
}

function Displayclear(){
    display.value="";
    newcal=false;
}

function deleteLast(){
    if (newcal==true){
        Displayclear();
        newcal = false;
        return;
    }
        display.value=display.value.slice(0,-1);
}

function calculate(){
    try {
        display.value = eval(display.value);
        newcal = true;
    }
    catch {
        display.value= "Erreur";
        newcal = true;
        
    }
}

window.addEventListener('keydown', (e) => {

    const touche = e.key;

    console.log("touche detecte :", touche);

    if (touche >= '0' && touche<= '9'){
        appendValue(touche);
    }

    if (touche === '.' || touche === ","){
        appendValue(touche);
    }

    if (touche==="+" || touche ==="-"|| touche === "*" || touche == "/"){
        appendValue(touche);
    }

    if (touche === 'Enter' || touche === '='){
        e.preventDefault();
        calculate();
    }

    if (touche === 'Escape'){
        Displayclear();
    }

    if (touche === 'Backspace'){
        deleteLast();
    }
});