function getViewed(){
    return JSON.parse(localStorage.getItem("nemregMegtekintett")) || []
}

function saveViewed(meal){
    var viewed = getViewed().filter(item => item.id != meal.getID())
    viewed.unshift({ id: meal.getID(), name: meal.getNev(), picture: meal.getKep() })
    localStorage.setItem("nemregMegtekintett", JSON.stringify(viewed.slice(0, 5)))
}

function showViewed(){
    var list = document.querySelector(".nemreg-lista")
    list.innerHTML = ""
    if (getViewed().length == 0) {
        list.innerHTML = "<p>Még nem néztél meg egy receptet sem.</p>"
    }
    for (let item of getViewed()) {
        list.innerHTML += `
            <a href="recept.html?id=${item.id}">
                <img src="${item.picture}/small" alt="">
                ${item.name}
            </a>`
    }
}

showViewed()
