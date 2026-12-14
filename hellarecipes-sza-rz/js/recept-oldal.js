var meal
var textInput = document.querySelector(".hozzaszolas-szoveg")
var nameInput = document.querySelector(".hozzaszolas-nev")

function addElement(parent, tag, text){
    var element = document.createElement(tag)
    element.textContent = text
    parent.append(element)
    return element
}

function showMeal(){
    document.title = meal.getNev() + " - FOOD receptkönyv"
    document.querySelector(".recept-cim h1").textContent = meal.getNev()
    document.querySelector(".recept-info").textContent = getInfo(meal)
    document.querySelector(".recept-kep").src = meal.getKep()
    document.querySelector(".recept-kep").alt = meal.getNev()
}

function showIngredients(){
    var list = document.querySelector(".hozzavalok")
    for (let [name, measure] of meal.getHozzavalok()) {
        if (measure && measure.trim() != "") {
            addElement(list, "li", name + " - " + measure)
        } else {
            addElement(list, "li", name)
        }
    }
}

function showSteps(){
    for (let step of meal.getLeiras().split("\n")) {
        if (step.trim() != "") {
            addElement(document.querySelector(".elkeszites"), "p", step)
        }
    }
}

function showComments(){
    var list = document.querySelector(".kommentek")
    list.innerHTML = ""
    if (meal.getKommentek().length == 0) {
        addElement(list, "li", "Még nincs hozzászólás. Legyél te az első!")
    }
    for (let comment of meal.getKommentek()) {
        var item = addElement(list, "li", "")
        addElement(item, "i", "").className = "bi bi-person-circle"
        addElement(item, "strong", comment.name)
        addElement(item, "span", comment.text)
    }
}

function loadComments(){
    var saved = localStorage.getItem("kommentek" + meal.getID())
    if (saved) {
        for (let comment of JSON.parse(saved)) {
            meal.addComment(comment)
        }
    }
}

function sendComment(event){
    event.preventDefault()
    var name = nameInput.value.trim()
    var text = textInput.value.trim()
    if (name != "" && text != "") {
        meal.addComment({ name: name, text: text })
        localStorage.setItem("kommentek" + meal.getID(), JSON.stringify(meal.getKommentek()))
        textInput.value = ""
        showComments()
    }
}

async function init(){
    document.querySelector(".ev").textContent = new Date().getFullYear()
    try{
        meal = await loadRecipe(new URLSearchParams(location.search).get("id"))
        showMeal()
        showIngredients()
        showSteps()
        loadComments()
        showComments()
        saveViewed(meal)
        showViewed()
        document.querySelector(".recept-allapot").classList.add("d-none")
        document.querySelector(".recept-tartalom").classList.remove("d-none")
    }catch(error){
        console.log(error)
        document.title = "A recept nem található - FOOD receptkönyv"
        document.querySelector(".recept-allapot").textContent = "Ez a recept nem található. Válassz egy másikat!"
    }
}

document.querySelector(".hozzaszolas-urlap").addEventListener("submit", sendComment)

init()
