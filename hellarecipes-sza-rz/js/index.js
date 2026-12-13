var homeCategories = ["Beef", "Chicken", "Dessert", "Pasta", "Pork", "Seafood", "Vegetarian", "Breakfast"]

function showCategories(){
    var racs = document.querySelector(".kategoria-racs")
    for (let index = 0; index < categoryList.length; index++) {
        var category = categoryList[index]
        if (homeCategories.includes(category)) {
            racs.innerHTML += `
                <a href="recipes.html?kategoria=${category}" class="kategoria-kartya">
                    <img src="https://www.themealdb.com/images/category/${category.toLowerCase()}.png" alt="">
                    ${magyarKategoriak[category]}
                </a>`
        }
    }
}

function showDailyRecipe(meal){
    var category = magyarKategoriak[meal.getKategoria()] || meal.getKategoria()

    document.querySelector(".napi-nev").textContent = meal.getNev()
    document.querySelector(".napi-meta").innerHTML = `<span>${category}</span>`
    document.querySelector(".napi-kep img").src = meal.getKep()
    document.querySelector(".napi-kep img").alt = meal.getNev()
    document.querySelector(".napi-gomb").href = "recipes.html?id=" + meal.getID()
}

async function init(){
    document.querySelector(".ev").textContent = new Date().getFullYear()
    try{
        await loadCategories()
        showCategories()
        await loadIDs()
        showDailyRecipe(await loadDailyRecipe())
    }catch(error){
        console.log(error)
        document.querySelector(".napi-nev").textContent = "A napi recept most nem elérhető"
        document.querySelector(".hiba").textContent = "Nem sikerült betölteni a recepteket. Próbáld újra később!"
        document.querySelector(".hiba").classList.remove("d-none")
    }
}

init()
