var categoryList = []
var IDlist = []
var recipeList = []

var magyarKategoriak = {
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
    Goat: "Kecske"
}

async function loadCategories(){
    var response = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
    var data = await response.json()
    for (let index = 0; index < data.categories.length; index++) {
        categoryList.push(data.categories[index].strCategory)
    }
}

async function loadIDs(){
    for (let i = 0; i < categoryList.length; i++) {
        var response = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=" + categoryList[i])
        var data = await response.json()
        for (let j = 0; j < data.meals.length; j++) {
            IDlist.push(data.meals[j].idMeal)
        }
    }
}

async function loadRecipeList(){
    for (let i = 0; i < categoryList.length; i++) {
        var response = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=" + categoryList[i])
        var data = await response.json()
        for (let j = 0; j < data.meals.length; j++) {
            var mealData = data.meals[j]
            recipeList.push(new Recept(mealData.strMeal.trim(), mealData.idMeal, mealData.strMealThumb, "", new Map(), categoryList[i], mealData.strArea))
        }
    }
}

async function loadIDsByIngredient(ingredient){
    var response = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?i=" + ingredient)
    var data = await response.json()
    var ids = []
    for (let index = 0; index < data.meals.length; index++) {
        ids.push(data.meals[index].idMeal)
    }
    return ids
}

async function loadRecipe(id){
    var response = await fetch("https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + id)
    var data = await response.json()
    var mealData = data.meals[0]

    var ingredients = new Map()
    for (let index = 1; index <= 20; index++) {
        var ingredient = mealData["strIngredient" + index]
        var measure = mealData["strMeasure" + index]
        if (ingredient) {
            if (ingredients.has(ingredient)) {
                measure = ingredients.get(ingredient) + " + " + measure
            }
            ingredients.set(ingredient, measure)
        }
    }

    var meal = new Recept(mealData.strMeal, mealData.idMeal, mealData.strMealThumb, mealData.strInstructions, ingredients, mealData.strCategory, mealData.strArea)
    recipeList.push(meal)
    return meal
}

async function loadDailyRecipe(){
    var day = Math.floor(Date.now() / (1000 * 60 * 60 * 24))
    return await loadRecipe(IDlist[day % IDlist.length])
}
