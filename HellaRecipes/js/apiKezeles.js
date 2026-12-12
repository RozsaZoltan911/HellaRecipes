var mealID;
var mealName;
var mealDesc;
var categoryList = []
var IDlist = []
var recipeList = []
  
async function init(){
    try{
        var response = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
        var data = await response.json()
        for (let index = 0; index < data.categories.length; index++) {
                    categoryList.push(data.categories[index].strCategory) 
        }

        for (let index = 0; index < categoryList.length; index++) {
            var response = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=" + categoryList[index])
            var data = await response.json()
            for (let index = 0; index < data.meals.length; index++) {
                IDlist.push(data.meals[index].idMeal)
                console.log(IDlist[index])
            }
        }

        for (let index = 0; index < IDlist.length; index++) {
            var response = await fetch("https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + IDlist[index])
            var data = await response.json()  
            for (let index = 0; index < data.meals.length; index++) {          
                var ingredients = new Map()
                for (let index = 0; index < data.length; index++) {
                    //???
                }
                var meal = new Recept(data.meals[index].strMeal ,data.meals[index].idMeal, data.meals[index].strMealThumb, data.meals[index].strInstructions, )
            }
        }




    }catch(error){
        alert("Hiba: "+ error)
    }
}

init()
