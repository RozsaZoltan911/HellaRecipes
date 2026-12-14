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
