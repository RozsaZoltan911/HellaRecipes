var searchInput = document.querySelector(".kereso-mezo")
var categorySelect = document.querySelector(".szuro-kategoria")
var areaSelect = document.querySelector(".szuro-konyha")
var ingredientSelect = document.querySelector(".szuro-hozzavalo")
var sortSelect = document.querySelector(".szuro-rendezes")
var recentCheckbox = document.querySelector(".szuro-nemreg input")
var moreButton = document.querySelector(".tobb-gomb")

var selectedIngredients = []
var visibleCount = 12

function addOption(select, word){
    select.innerHTML += `<option value="${word}">${translate(word)}</option>`
}

function fillCategorySelect(){
    for (let category of categoryList) {
        addOption(categorySelect, category)
    }
}

function fillAreaSelect(){
    var areas = []
    for (let meal of recipeList) {
        var area = meal.getKonyha()
        if (area && !areas.includes(area)) {
            areas.push(area)
        }
    }
    areas.sort((a, b) => translate(a).localeCompare(translate(b), "hu"))
    for (let area of areas) {
        addOption(areaSelect, area)
    }
}

function filterRecipes(){
    var search = searchInput.value.trim().toLowerCase()
    var result = recipeList.filter(meal => meal.getNev().toLowerCase().includes(search))

    if (categorySelect.value != "") {
        result = result.filter(meal => meal.getKategoria() == categorySelect.value)
    }
    if (areaSelect.value != "") {
        result = result.filter(meal => meal.getKonyha() == areaSelect.value)
    }
    for (let ingredient of selectedIngredients) {
        result = result.filter(meal => ingredient.ids.includes(meal.getID()))
    }
    if (recentCheckbox.checked) {
        var viewedIDs = getViewed().map(item => item.id)
        result = result.filter(meal => viewedIDs.includes(meal.getID()))
    }
    if (sortSelect.value != "") {
        result.sort((a, b) => a.getNev().localeCompare(b.getNev()))
    }
    if (sortSelect.value == "za") {
        result.reverse()
    }
    return result
}

function createCard(meal){
    return `
        <a href="recept.html?id=${meal.getID()}" class="lista-kartya">
            <img src="${meal.getKep()}/medium" alt="" loading="lazy">
            <div class="lista-kartya-szoveg">
                <h2>${meal.getNev()}</h2>
                <p>${getInfo(meal)}</p>
            </div>
        </a>`
}

function showRecipes(){
    if (recipeList.length == 0) {
        return
    }
    var result = filterRecipes()
    var cards = ""
    for (let meal of result.slice(0, visibleCount)) {
        cards += createCard(meal)
    }
    document.querySelector(".lista-racs").innerHTML = cards

    if (result.length == 0) {
        document.querySelector(".talalatok").textContent = "Nincs találat. Próbálj más szűrőt!"
    } else {
        document.querySelector(".talalatok").textContent = result.length + " recept"
    }

    if (result.length > visibleCount) {
        moreButton.classList.remove("d-none")
    } else {
        moreButton.classList.add("d-none")
    }
}

function restartList(){
    visibleCount = 12
    showRecipes()
}

function showMore(){
    visibleCount += 12
    showRecipes()
}

function search(event){
    event.preventDefault()
    restartList()
}

function showIngredients(){
    var box = document.querySelector(".valasztott-hozzavalok")
    box.innerHTML = ""
    for (let ingredient of selectedIngredients) {
        var button = document.createElement("button")
        button.textContent = ingredient.option.textContent + " ×"
        button.addEventListener("click", () => removeIngredient(ingredient))
        box.append(button)
    }
}

async function addIngredient(){
    var option = ingredientSelect.selectedOptions[0]
    ingredientSelect.disabled = true
    try{
        var ids = await loadIDsByIngredient(option.value)
        selectedIngredients.push({ option: option, ids: ids })
        option.disabled = true
    }catch(error){
        console.log(error)
    }
    ingredientSelect.disabled = false
    ingredientSelect.value = ""
    showIngredients()
    restartList()
}

function removeIngredient(ingredient){
    selectedIngredients = selectedIngredients.filter(item => item != ingredient)
    ingredient.option.disabled = false
    showIngredients()
    restartList()
}

function clearFilters(){
    for (let field of [searchInput, categorySelect, areaSelect, sortSelect]) {
        field.value = ""
    }
    for (let ingredient of selectedIngredients) {
        ingredient.option.disabled = false
    }
    selectedIngredients = []
    recentCheckbox.checked = false
    showIngredients()
    restartList()
}

async function init(){
    document.querySelector(".ev").textContent = new Date().getFullYear()
    try{
        await loadCategories()
        fillCategorySelect()
        categorySelect.value = new URLSearchParams(location.search).get("kategoria") || ""
        await loadRecipeList()
        fillAreaSelect()
        showRecipes()
    }catch(error){
        console.log(error)
        document.querySelector(".talalatok").textContent = "Nem sikerült betölteni a recepteket. Próbáld újra később!"
    }
}

document.querySelector(".kereso").addEventListener("submit", search)
document.querySelector(".szuro-torles").addEventListener("click", clearFilters)
searchInput.addEventListener("input", restartList)
categorySelect.addEventListener("change", restartList)
areaSelect.addEventListener("change", restartList)
sortSelect.addEventListener("change", restartList)
recentCheckbox.addEventListener("change", restartList)
ingredientSelect.addEventListener("change", addIngredient)
moreButton.addEventListener("click", showMore)

init()
