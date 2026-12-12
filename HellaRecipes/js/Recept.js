class Recept{
        #mealName
        #mealID
        #mealPicture
        #recipeDescription
        #ingredientList = new Map()
        #category
        #comments = []

        constructor(mealName,mealID,mealPicture,recipeDescription,ingredientList,category){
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
            getNev(){
        return this.#mealID
    }
            getNev(){
        return this.#mealPicture
    }
            getNev(){
        return this.#recipeDescription
    }
            getNev(){
        return this.#ingredientList
    }
            getNev(){
        return this.#category
    }
            getNev(){
        return this.#comments
    }
    
    addComment(newComment){
        this.#comments.push(newComment);
    }
}