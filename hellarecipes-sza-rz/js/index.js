var homeCategories = ["Beef", "Chicken", "Dessert", "Pasta", "Pork", "Seafood", "Vegetarian", "Breakfast"]

function showCategories(){
    for (let category of homeCategories) {
        document.querySelector(".kategoria-racs").innerHTML += `
            <a href="recipes.html?kategoria=${category}" class="kategoria-kartya">
                <img src="https://www.themealdb.com/images/category/${category.toLowerCase()}.png" alt="">
                ${translate(category)}
            </a>`
    }
}

function showDailyRecipe(){
    var meal = getDailyRecipe()
    document.querySelector(".napi-nev").textContent = meal.getNev()
    document.querySelector(".napi-meta").innerHTML = `<span>${translate(meal.getKategoria())}</span>`
    document.querySelector(".napi-kep img").src = meal.getKep()
    document.querySelector(".napi-kep img").alt = meal.getNev()
    document.querySelector(".napi-gomb").href = "recept.html?id=" + meal.getID()
}

async function init(){
    document.querySelector(".ev").textContent = new Date().getFullYear()
    showCategories()
    try{
        await loadCategories()
        await loadRecipeList()
        showDailyRecipe()
    }catch(error){
        console.log(error)
        document.querySelector(".napi-nev").textContent = "A napi recept most nem elérhető"
        document.querySelector(".hiba").textContent = "Nem sikerült betölteni a recepteket. Próbáld újra később!"
        document.querySelector(".hiba").classList.remove("d-none")
    }
}

init()
