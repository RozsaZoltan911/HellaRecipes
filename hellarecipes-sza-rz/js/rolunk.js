async function init(){
    document.querySelector(".ev").textContent = new Date().getFullYear()
    try{
        await loadCategories()
        await loadRecipeList()
        var meal = getDailyRecipe()
        document.querySelector(".napi-felirat").textContent = "Mai ajánlatunk: " + meal.getNev()
        document.querySelector(".napi-recept-gomb").href = "recept.html?id=" + meal.getID()
    }catch(error){
        console.log(error)
    }
}

init()
