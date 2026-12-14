class Recept{
    #mealName
    #mealID
    #mealPicture
    #recipeDescription
    #ingredientList = new Map()
    #category
    #area
    #comments = []

    constructor(mealName, mealID, mealPicture, recipeDescription, ingredientList, category, area){
        this.#mealName = mealName
        this.#mealID = mealID
        this.#mealPicture = mealPicture
        this.#recipeDescription = recipeDescription
        this.#ingredientList = ingredientList
        this.#category = category
        this.#area = area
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

    getKonyha(){
        return this.#area
    }

    getKommentek(){
        return this.#comments
    }

    addComment(newComment){
        this.#comments.push(newComment)
    }
}
