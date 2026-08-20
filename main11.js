let mostra_nascondi = document.querySelector(".mostra_nascondi");
let contenitore = document.querySelector(".contenitore");
let contatti_esistenti = document.querySelector(".contatti_esistenti");
let aggiungi = document.querySelector(".aggiungi");
let modifica = document.querySelector(".modifica");
let inputName = document.querySelector(".inputName");
let inputNumber = document.querySelector(".inputNumber");
let rimuovi_contatto = document.querySelector(".rimuovi_contatto");
let nameOld1 = document.querySelector("#nameOld");
let nameMod1 = document.querySelector("#nameMod");
let numberMod1 = document.querySelector("#numberMod");

let rubrica = {
    lista: [
        {nome: "Federica", telefono: 11111},
        {nome: "Antonio", telefono: 22222},
        {nome: "Enrico", telefono: 33333}
    ],
    mostra_nascondi: function(){
        contenitore.innerHTML = ``
        this.lista.forEach(el=>{
            let div = document.createElement("div");
            div.innerHTML = `
            <p>nome: ${el.nome}</p>
            <p>telefono: ${el.telefono}</p>
            `
            div.classList.add("cards", "box_shadow", "text-primary", "fs-3", "d-flex", "justify-content-around")
            contenitore.appendChild(div)
        })
    },
    contatti_esistenti: function(){
        contenitore.innerHTML = ``
        this.mostra_nascondi()
    },
    aggiungi: function(newName, newNumber){
        this.contatti_esistenti()
        this.lista.push({nome: newName, telefono: newNumber})
    },
    rimuovi: function(name){
        this.contatti_esistenti()
        let contatto = this.lista.find(el=>
            el.nome == name
        )
        let indice = this.lista.indexOf(contatto);
        this.lista.splice(indice, 1)
    },
    modifica: function(nameOld, nameMod, numbMod){
        this.contatti_esistenti();
        let contatto1 = this.lista.find(el=>el.nome == nameOld)
        contatto1.nome = nameMod
        contatto1.telefono = numbMod
    }
}

let check = true;
mostra_nascondi.addEventListener("click", ()=>{
    contenitore.innerHTML = ``
    if(check == true){
        rubrica.mostra_nascondi()
        check = false
    }else{
        check = true
        contenitore.innerHTML = ``
    }
})

contatti_esistenti.addEventListener("click", ()=>{
    rubrica.contatti_esistenti();
})

aggiungi.addEventListener("click", ()=>{
    rubrica.aggiungi(inputName.value, inputNumber.value)
    inputName.value = ``
    inputNumber.value = ``
    rubrica.aggiungi()
})

rimuovi_contatto.addEventListener("click", ()=>{
    rubrica.rimuovi(inputName.value)
    inputName.value = ``
    rubrica.rimuovi()
})

modifica.addEventListener("click", ()=>{
    rubrica.modifica(nameOld1.value, nameMod1.value, numberMod1.value);
    nameOld1.value = ``
    nameMod1.value = ``
    numberMod1.value = ``
    rubrica.modifica()
})


