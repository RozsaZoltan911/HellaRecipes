async function init(){
    document.querySelector(".ev").textContent = new Date().getFullYear()
    try{
        await loadCategories()
        await loadIDs()
        var meal = await loadDailyRecipe()
        document.querySelector(".napi-felirat").textContent = "Mai ajánlatunk: " + meal.getNev()
        document.querySelector(".napi-recept-gomb").href = "recipes.html?id=" + meal.getID()
    }catch(error){
        console.log(error)
    }
}

init()
