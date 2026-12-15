var categoryList = []
var recipeList = []

var magyarNevek = {
    Beef: "Marha",
    Chicken: "Csirke",
    Dessert: "Desszert",
    Lamb: "Bárány",
    Miscellaneous: "Egyéb",
    Pasta: "Tészta",
    Pork: "Sertés",
    Seafood: "Tenger gyümölcsei",
    Side: "Köret",
    Starter: "Előétel",
    Vegan: "Vegán",
    Vegetarian: "Vegetáriánus",
    Breakfast: "Reggeli",
    Goat: "Kecske",
    Algerian: "Algériai",
    Argentina: "Argentin",
    Australian: "Ausztrál",
    British: "Brit",
    Canadian: "Kanadai",
    Chinese: "Kínai",
    Croatian: "Horvát",
    Egyptian: "Egyiptomi",
    Filipino: "Fülöp-szigeteki",
    France: "Francia",
    Greek: "Görög",
    India: "Indiai",
    Irish: "Ír",
    Italian: "Olasz",
    Jamaican: "Jamaicai",
    Japanese: "Japán",
    Kenyan: "Kenyai",
    Malaysian: "Maláj",
    Mexican: "Mexikói",
    Moroccan: "Marokkói",
    Netherlands: "Holland",
    Norway: "Norvég",
    Polish: "Lengyel",
    Portuguese: "Portugál",
    Russian: "Orosz",
    "Saudi Arabian": "Szaúd-arábiai",
    Slovakia: "Szlovák",
    Spanish: "Spanyol",
    Syrian: "Szíriai",
    Thai: "Thai",
    Tunisian: "Tunéziai",
    Turkish: "Török",
    Ukrainian: "Ukrán",
    "United States": "Amerikai",
    Uruguayan: "Uruguayi",
    Venezuela: "Venezuelai",
    Vietnamese: "Vietnámi"
}

function translate(word){
    return magyarNevek[word] || word
}

function getInfo(meal){
    if (meal.getKonyha()) {
        return translate(meal.getKategoria()) + " • " + translate(meal.getKonyha())
    }
    return translate(meal.getKategoria())
}

async function getData(path){
    var response = await fetch("https://www.themealdb.com/api/json/v1/1/" + path)
    return await response.json()
}

async function loadCategories(){
    var data = await getData("categories.php")
    for (let category of data.categories) {
        categoryList.push(category.strCategory)
    }
}

async function loadRecipeList(){
    for (let category of categoryList) {
        var data = await getData("filter.php?c=" + category)
        for (let meal of data.meals) {
            recipeList.push(new Recept(meal.strMeal.trim(), meal.idMeal, meal.strMealThumb, "", new Map(), category, meal.strArea))
        }
    }
}

async function loadIDsByIngredient(ingredient){
    var data = await getData("filter.php?i=" + ingredient)
    return data.meals.map(meal => meal.idMeal)
}

async function loadRecipe(id){
    var data = await getData("lookup.php?i=" + id)
    var meal = data.meals[0]
    return new Recept(meal.strMeal, meal.idMeal, meal.strMealThumb, meal.strInstructions, getIngredients(meal), meal.strCategory, meal.strArea)
}

function getIngredients(meal){
    var ingredients = new Map()
    for (let i = 1; i <= 20; i++) {
        var name = meal["strIngredient" + i]
        var measure = meal["strMeasure" + i]
        if (ingredients.has(name)) {
            measure = ingredients.get(name) + " + " + measure
        }
        if (name) {
            ingredients.set(name, measure)
        }
    }
    return ingredients
}

function getDailyRecipe(){
    var day = Math.floor(Date.now() / (1000 * 60 * 60 * 24))
    return recipeList[day % recipeList.length]
}

function getViewed(){
    return JSON.parse(localStorage.getItem("nemregMegtekintett")) || []
}

function saveViewed(meal){
    var viewed = getViewed().filter(item => item.id != meal.getID())
    viewed.unshift({ id: meal.getID(), name: meal.getNev(), picture: meal.getKep() })
    localStorage.setItem("nemregMegtekintett", JSON.stringify(viewed.slice(0, 5)))
}

function showViewed(){
    var list = document.querySelector(".nemregLista")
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

var homeCategories = ["Beef", "Chicken", "Dessert", "Pasta", "Pork", "Seafood", "Vegetarian", "Breakfast"]

function showCategories(){
    for (let category of homeCategories) {
        document.querySelector(".kategoriaRacs").innerHTML += `
            <a href="recipes.html?kategoria=${category}" class="kategoriaKartya">
                <img src="https://www.themealdb.com/images/category/${category.toLowerCase()}.png" alt="">
                ${translate(category)}
            </a>`
    }
}

function showDailyRecipe(){
    var meal = getDailyRecipe()
    document.querySelector(".napiNev").textContent = meal.getNev()
    document.querySelector(".napiMeta").innerHTML = `<span>${translate(meal.getKategoria())}</span>`
    document.querySelector(".napiKep img").src = meal.getKep()
    document.querySelector(".napiKep img").alt = meal.getNev()
    document.querySelector(".napiGomb").href = "recept.html?id=" + meal.getID()
}

async function initHome(){
    showCategories()
    try{
        await loadCategories()
        await loadRecipeList()
        showDailyRecipe()
    }catch(error){
        console.log(error)
        document.querySelector(".napiNev").textContent = "A napi recept most nem elérhető"
        document.querySelector(".hiba").textContent = "Nem sikerült betölteni a recepteket. Próbáld újra később!"
        document.querySelector(".hiba").classList.remove("d-none")
    }
}

async function initAbout(){
    try{
        await loadCategories()
        await loadRecipeList()
        var meal = getDailyRecipe()
        document.querySelector(".napiFelirat").textContent = "Mai ajánlatunk: " + meal.getNev()
        document.querySelector(".napiReceptGomb").href = "recept.html?id=" + meal.getID()
    }catch(error){
        console.log(error)
    }
}

var searchInput = document.querySelector(".keresoMezo")
var categorySelect = document.querySelector(".szuroKategoria")
var areaSelect = document.querySelector(".szuroKonyha")
var ingredientSelect = document.querySelector(".szuroHozzavalo")
var sortSelect = document.querySelector(".szuroRendezes")
var recentCheckbox = document.querySelector(".szuroNemreg input")
var moreButton = document.querySelector(".tobbGomb")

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
        <a href="recept.html?id=${meal.getID()}" class="listaKartya">
            <img src="${meal.getKep()}/medium" alt="" loading="lazy">
            <div class="listaKartyaSzoveg">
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
    document.querySelector(".listaRacs").innerHTML = cards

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

function showSelectedIngredients(){
    var box = document.querySelector(".valasztottHozzavalok")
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
    showSelectedIngredients()
    restartList()
}

function removeIngredient(ingredient){
    selectedIngredients = selectedIngredients.filter(item => item != ingredient)
    ingredient.option.disabled = false
    showSelectedIngredients()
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
    showSelectedIngredients()
    restartList()
}

async function initRecipes(){
    document.querySelector(".kereso").addEventListener("submit", search)
    document.querySelector(".szuroTorles").addEventListener("click", clearFilters)
    searchInput.addEventListener("input", restartList)
    categorySelect.addEventListener("change", restartList)
    areaSelect.addEventListener("change", restartList)
    sortSelect.addEventListener("change", restartList)
    recentCheckbox.addEventListener("change", restartList)
    ingredientSelect.addEventListener("change", addIngredient)
    moreButton.addEventListener("click", showMore)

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

var meal
var textInput = document.querySelector(".hozzaszolasSzoveg")
var nameInput = document.querySelector(".hozzaszolasNev")

function addElement(parent, tag, text){
    var element = document.createElement(tag)
    element.textContent = text
    parent.append(element)
    return element
}

function showMeal(){
    document.title = meal.getNev() + " - FOOD receptkönyv"
    document.querySelector(".receptCim h1").textContent = meal.getNev()
    document.querySelector(".receptInfo").textContent = getInfo(meal)
    document.querySelector(".receptKep").src = meal.getKep()
    document.querySelector(".receptKep").alt = meal.getNev()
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

async function initRecipe(){
    document.querySelector(".hozzaszolasUrlap").addEventListener("submit", sendComment)
    try{
        meal = await loadRecipe(new URLSearchParams(location.search).get("id"))
        showMeal()
        showIngredients()
        showSteps()
        loadComments()
        showComments()
        saveViewed(meal)
        showViewed()
        document.querySelector(".receptAllapot").classList.add("d-none")
        document.querySelector(".receptTartalom").classList.remove("d-none")
    }catch(error){
        console.log(error)
        document.title = "A recept nem található - FOOD receptkönyv"
        document.querySelector(".receptAllapot").textContent = "Ez a recept nem található. Válassz egy másikat!"
    }
}

document.querySelector(".ev").textContent = new Date().getFullYear()
showViewed()

if (document.body.id == "homePage") {
    initHome()
}
if (document.body.id == "aboutPage") {
    initAbout()
}
if (document.body.id == "recipesPage") {
    initRecipes()
}
if (document.body.id == "recipePage") {
    initRecipe()
}
