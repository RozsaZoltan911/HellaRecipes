var magyarKonyhak = {
    "Algerian": "Algériai",
    "Argentina": "Argentin",
    "Australian": "Ausztrál",
    "British": "Brit",
    "Canadian": "Kanadai",
    "Chinese": "Kínai",
    "Croatian": "Horvát",
    "Egyptian": "Egyiptomi",
    "Filipino": "Fülöp-szigeteki",
    "France": "Francia",
    "Greek": "Görög",
    "India": "Indiai",
    "Irish": "Ír",
    "Italian": "Olasz",
    "Jamaican": "Jamaicai",
    "Japanese": "Japán",
    "Kenyan": "Kenyai",
    "Malaysian": "Maláj",
    "Mexican": "Mexikói",
    "Moroccan": "Marokkói",
    "Netherlands": "Holland",
    "Norway": "Norvég",
    "Polish": "Lengyel",
    "Portuguese": "Portugál",
    "Russian": "Orosz",
    "Saudi Arabian": "Szaúd-arábiai",
    "Slovakia": "Szlovák",
    "Spanish": "Spanyol",
    "Syrian": "Szíriai",
    "Thai": "Thai",
    "Tunisian": "Tunéziai",
    "Turkish": "Török",
    "Ukrainian": "Ukrán",
    "United States": "Amerikai",
    "Uruguayan": "Uruguayi",
    "Venezuela": "Venezuelai",
    "Vietnamese": "Vietnámi"
}

var searchInput = document.querySelector(".kereso-mezo")
var categorySelect = document.querySelector(".szuro-kategoria")
var areaSelect = document.querySelector(".szuro-konyha")
var ingredientSelect = document.querySelector(".szuro-hozzavalo")
var sortSelect = document.querySelector(".szuro-rendezes")
var moreButton = document.querySelector(".tobb-gomb")

var ingredientIDs = []
var visibleCount = 12

function fillCategorySelect(){
    for (let index = 0; index < categoryList.length; index++) {
        var category = categoryList[index]
        categorySelect.innerHTML += `<option value="${category}">${magyarKategoriak[category] || category}</option>`
    }
}

function fillAreaSelect(){
    var areas = []
    for (let index = 0; index < recipeList.length; index++) {
        var area = recipeList[index].getKonyha()
        if (area && !areas.includes(area)) {
            areas.push(area)
        }
    }
    areas.sort((a, b) => (magyarKonyhak[a] || a).localeCompare(magyarKonyhak[b] || b, "hu"))
    for (let index = 0; index < areas.length; index++) {
        areaSelect.innerHTML += `<option value="${areas[index]}">${magyarKonyhak[areas[index]] || areas[index]}</option>`
    }
}

function filterRecipes(){
    var search = searchInput.value.trim().toLowerCase()
    var result = recipeList.filter(meal =>
        meal.getNev().toLowerCase().includes(search) &&
        (categorySelect.value == "" || meal.getKategoria() == categorySelect.value) &&
        (areaSelect.value == "" || meal.getKonyha() == areaSelect.value) &&
        (ingredientSelect.value == "" || ingredientIDs.includes(meal.getID()))
    )
    if (sortSelect.value == "az") {
        result.sort((a, b) => a.getNev().localeCompare(b.getNev()))
    }
    if (sortSelect.value == "za") {
        result.sort((a, b) => b.getNev().localeCompare(a.getNev()))
    }
    return result
}

function showRecipes(){
    if (recipeList.length == 0) {
        return
    }
    var result = filterRecipes()
    var cards = ""
    for (let index = 0; index < result.length && index < visibleCount; index++) {
        var meal = result[index]
        var info = magyarKategoriak[meal.getKategoria()] || meal.getKategoria()
        if (meal.getKonyha()) {
            info += " &bull; " + (magyarKonyhak[meal.getKonyha()] || meal.getKonyha())
        }
        cards += `
            <a href="recept.html?id=${meal.getID()}" class="lista-kartya">
                <img src="${meal.getKep()}/medium" alt="" loading="lazy">
                <div class="lista-kartya-szoveg">
                    <h2>${meal.getNev()}</h2>
                    <p>${info}</p>
                </div>
            </a>`
    }
    document.querySelector(".lista-racs").innerHTML = cards
    document.querySelector(".talalatok").textContent = result.length == 0 ? "Nincs találat. Próbálj más szűrőt!" : result.length + " recept"
    moreButton.classList.toggle("d-none", result.length <= visibleCount)
}

function restartList(){
    visibleCount = 12
    showRecipes()
}

async function changeIngredient(){
    if (ingredientSelect.value != "") {
        ingredientSelect.disabled = true
        try{
            ingredientIDs = await loadIDsByIngredient(ingredientSelect.value)
        }catch(error){
            console.log(error)
            ingredientSelect.value = ""
        }
        ingredientSelect.disabled = false
    }
    restartList()
}

function clearFilters(){
    searchInput.value = ""
    categorySelect.value = ""
    areaSelect.value = ""
    ingredientSelect.value = ""
    sortSelect.value = ""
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

document.querySelector(".kereso").addEventListener("submit", event => {
    event.preventDefault()
    restartList()
})
searchInput.addEventListener("input", restartList)
categorySelect.addEventListener("change", restartList)
areaSelect.addEventListener("change", restartList)
ingredientSelect.addEventListener("change", changeIngredient)
sortSelect.addEventListener("change", restartList)
document.querySelector(".szuro-torles").addEventListener("click", clearFilters)
moreButton.addEventListener("click", () => {
    visibleCount += 12
    showRecipes()
})

init()
