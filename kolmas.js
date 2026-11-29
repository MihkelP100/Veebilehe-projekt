const listTemplate = {
    in: [],
    next: [],
    waiting: [],
    project: []
}

const text = document.getElementById("text_k");
let tegevused = JSON.parse(localStorage.getItem("GTD_listid")) || listTemplate;

function salvesta() {
    localStorage.setItem("GTD_listid", JSON.stringify(tegevused))
}

function add(s) {
    const tekst = text.value;

    if (tekst !== "") {
        tegevused[s].push(tekst);
        salvesta();

        text.value = "";
    }
}