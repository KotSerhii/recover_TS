"use strict";
{
    fetch('https://dummyjson.com/carts')
        .then((response) => response.json())
        .then(({ carts }) => {
        const divElement = document.createElement('div');
        for (const cart of carts) {
            const divCart = document.createElement('div');
            for (const key in cart) {
                if (key === 'products') {
                    const listOfProducts = document.createElement('ul');
                    listOfProducts.innerText = ' List of products:';
                    for (const product of cart[key]) {
                        const productInList = document.createElement('li');
                        for (const item in product) {
                            if (item === 'thumbnail') {
                                const image = document.createElement('img');
                                image.src = product[item];
                                image.alt = product.title;
                                productInList.appendChild(image);
                            }
                            else {
                                const element = document.createElement('p');
                                element.innerText = `${item} - ${product[item]}`;
                                productInList.appendChild(element);
                            }
                        }
                        listOfProducts.appendChild(productInList);
                    }
                    divCart.appendChild(listOfProducts);
                }
                else {
                    const itemOfCart = document.createElement('p');
                    itemOfCart.innerText = `${key} - ${cart[key]}`;
                    divCart.appendChild(itemOfCart);
                }
            }
            divElement.appendChild(divCart);
        }
        document.body.appendChild(divElement);
    });
    fetch('https://dummyjson.com/recipes')
        .then((response) => response.json())
        .then(({ recipes }) => {
        const recipesList = document.createElement('ol');
        for (const recipe of recipes) {
            const recipeLiElement = document.createElement('li');
            const img = document.createElement('img');
            img.src = recipe.image;
            img.alt = recipe.name;
            const paragraphInfo = document.createElement('p');
            paragraphInfo.innerText = `
      "name":${recipe.name} 
      "prepTimeMinutes":${recipe.prepTimeMinutes}
      "cookTimeMinutes":${recipe.cookTimeMinutes}
      "servings":${recipe.servings}
      "difficulty":${recipe.difficulty}
      "cuisine": ${recipe.cuisine}
      "caloriesPerServing": ${recipe.caloriesPerServing}
      "rating":${recipe.rating} 
      "reviewCount":${recipe.reviewCount}
      `;
            const ingredientsList = document.createElement('ul');
            ingredientsList.innerText = 'Ingredients:';
            for (const ingredient of recipe.ingredients) {
                const ingredientLi = document.createElement('li');
                ingredientLi.innerText = ingredient;
                ingredientsList.appendChild(ingredientLi);
            }
            const instructionsList = document.createElement('ul');
            instructionsList.innerText = 'Instructions:';
            for (const instruction of recipe.instructions) {
                const instructionLi = document.createElement('li');
                instructionLi.innerText = instruction;
                instructionsList.appendChild(instructionLi);
            }
            recipeLiElement.append(img, paragraphInfo, ingredientsList, instructionsList);
            recipesList.appendChild(recipeLiElement);
        }
        document.body.appendChild(recipesList);
    });
}
