/* >>>KASUTATUD ALLIKAID<<<
https://www.w3schools.com/js/js_comparisons.asp
https://www.w3schools.com/js/js_arrays.asp
https://www.w3schools.com/js/js_object_intro.asp
https://stackoverflow.com/questions/9329446/loop-for-each-over-an-array-in-javascript
https://www.w3schools.com/jsref/prop_win_localstorage.asp

kindlasti võis mõne pisema asja jaoks veel midagi olla, suurem osa tuli siiski w3schools veebilehelt

*/
const maintext = document.getElementById("text_main");

//localStorage.clear();

//šabloon
const listTemplate = {
    in: [],
    next: [],
    waiting: [],
    project: []
}
//Lae salvestatud info või kasuta šablooni kui midagi ei ole salvestatud
let tegevused = JSON.parse(localStorage.getItem("GTD_listid")) || listTemplate;
let valitudTekst = null;

//salvesta funktsioon
function salvesta() {
    localStorage.setItem("GTD_listid", JSON.stringify(tegevused))
}

function loadList(listname) {
    const list = document.getElementById("list_" + listname);
    list.innerHTML = "";

    //vaata üle listi salvestatud elemendid ning pane need htmlis uuesti sinna tagasi
    tegevused[listname].forEach((tekst, indeks) => {
        const listitem = document.createElement("li")
        listitem.textContent = tekst;

        //kui element on valitud/märgistatud, anna talle vastav CSS stiil
        if (valitudTekst !== null && valitudTekst.nimi === listname && valitudTekst.indeks === indeks) {
            listitem.classList.add("selected");
        }
        //console.log(valitudTekst);


        listitem.addEventListener("click", () => select(listname, indeks));
        list.appendChild(listitem);
    });

    
}

function reloadall() {
    Object.keys(tegevused).forEach(loadList);
}
// sea nupud nähtavaks või mittenähtavaks vastavalt vajadusele
function buttons() {
    //väär kui textbox on tühi
    const aaa = maintext.value !== "";
    const nähtav = valitudTekst !== null;
    //document.getElementById("edit").hidden = !nähtav;
    document.getElementById("remove").hidden = !nähtav;

    // iga listi add nupp on nähtav, kui textareasse on midagi kirjutatud või kui mõni listi element on valitud, siis iga ülejäänud listide add nupp on nähtav
    Object.keys(tegevused).forEach(nimi => {
        const nupp = document.getElementById(nimi + "_add");
        //peidetud, kui textarea on tühi või kui ühtki elementi ei ole valitud/märgistatud
        nupp.hidden = !(aaa || (valitudTekst !== null && valitudTekst.nimi !== nimi))
    });
}
//elemendi märgistamine, kutsutakse, kui listi elemendil vajutada, võtab muutujateks vastava listi nime, ningi listis oleva elemendi indeksi
function select(nimi, indeks) {
    const mem = valitudTekst;

    //kui element on juba märgistatud siis võta märgistus ära
    if (mem !== null && mem.nimi === nimi && mem.indeks === indeks) {
        valitudTekst = null;
    }
    else {
        valitudTekst = { nimi, indeks};
    }

    //lae list uuesti, vajalik selleks, et listi elemendile saaks vastav stiil peale sellele vajutamist
    loadList(nimi);
    if (mem !== null && mem.nimi !== nimi) {
        loadList(mem.nimi);
    }
    buttons();
    //console.log(nimi, indeks, valitudTekst, mem)
}
//lisa element
function add(s) {
    const tekst = maintext.value;

    //kontrolli kas textareasse on midagi kirjutatud, kui mitte siis liiguta märgistatud element vastavasse listi
    if (tekst !== "") {
        tegevused[s].push(tekst);
        salvesta();
        loadList(s);

        maintext.value = "";
        buttons()
    }
    else if (valitudTekst !== null && valitudTekst !== s) {
        const tekst2 = tegevused[valitudTekst.nimi].splice(valitudTekst.indeks, 1)[0];

        tegevused[s].push(tekst2);
        v = valitudTekst.nimi
        valitudTekst = null;

        salvesta();
        loadList(v);
        loadList(s);
        buttons();
    }
}
//muuda elementi (kasutamata funktsioon)
function edit() {
    if (!valitudTekst) {
        return;
    }

    salvesta();
}
//kustuta element
function del() {
    if (!valitudTekst) {
        return;
    }

    tegevused[valitudTekst.nimi].splice(valitudTekst.indeks,1);
    valitudTekst = null;
    salvesta();
    reloadall();
    buttons();
}
//kasutamata funktsioon
function clearall() {
    localStorage.clear();
    location.reload();
}

maintext.addEventListener("input", buttons);
reloadall();
buttons();