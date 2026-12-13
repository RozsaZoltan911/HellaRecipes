class Recept{
    #mealName
    #mealID
    #mealPicture
    #recipeDescription
    #ingredientList = new Map()
    #category
    #comments = []

    constructor(mealName, mealID, mealPicture, recipeDescription, ingredientList, category){
        this.#mealName = mealName
        this.#mealID = mealID
        this.#mealPicture = mealPicture
        this.#recipeDescription = recipeDescription
        this.#ingredientList = ingredientList
        this.#category = category
        this.#comments = []
    }

    getNev(){
        return this.#mealName
    }

    getID(){
        return this.#mealID
    }

    getKep(){
        return this.#mealPicture
    }

    getLeiras(){
        return this.#recipeDescription
    }

    getHozzavalok(){
        return this.#ingredientList
    }

    getKategoria(){
        return this.#category
    }

    getKommentek(){
        return this.#comments
    }

    addComment(newComment){
        this.#comments.push(newComment)
    }
}
