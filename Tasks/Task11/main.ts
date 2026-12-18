{
//     #HmvAfRQM
//
// – взяти https://dummyjson.com/docs/carts та вивести інформацію про всі корзини. Відобразити всі поля кожної корзини.
    type ProductType = {
        id: number;
        title: string;
        price: number;
        quantity: number;
        total: number;
        discountPercentage: number;
        discountedTotal: number;
        thumbnail: string;
    }

    type CartType = {
        id: number;
        products: ProductType[];
        total: number;
        discountedTotal: number;
        userId: number;
        totalProducts: number;
        totalQuantity: number;
    }

    type ResponseDummyCartsType = {
        carts: CartType[];
        total: number;
        skip: number;
        limit: number;
    }

    fetch('https://dummyjson.com/carts')
        .then((response:Response):Promise<ResponseDummyCartsType> => response.json())
        .then(({carts}) => {
            const divElement:HTMLDivElement = document.createElement('div');

            for (const cart of carts) {
                const divCart:HTMLDivElement = document.createElement('div');
                for (const key in cart) {
                    if (key === 'products') {
                        const listOfProducts:HTMLUListElement = document.createElement('ul');
                        listOfProducts.innerText=' List of products:';
                        for (const product of cart[key]) {
                            const productInList:HTMLLIElement = document.createElement('li');
                            for (const item in product) {
                                if (item === 'thumbnail') {
                                    const image:HTMLImageElement = document.createElement('img');
                                    image.src = product[item];
                                    image.alt = product.title;
                                    productInList.appendChild(image);
                                } else {
                                    const element:HTMLParagraphElement = document.createElement('p');
                                    element.innerText = `${item} - ${product[item as keyof ProductType]}`;
                                    productInList.appendChild(element);
                                }
                            }
                            listOfProducts.appendChild(productInList);
                        }
                        divCart.appendChild(listOfProducts);
                    } else {

                        const itemOfCart:HTMLParagraphElement = document.createElement('p');
                        itemOfCart.innerText=`${key} - ${cart[key as keyof CartType]}`;
                        divCart.appendChild(itemOfCart);
                    }
                }

                divElement.appendChild(divCart);
            }

            document.body.appendChild(divElement);
        })


//
//     #whXxOBlYS0H
//
//     - взяти https://dummyjson.com/docs/recipes та вивести інформацію про всі рецепти. Інгредієнти повинні бути списком під час відображення.
    type RecipeType = {
        id: number;
        name: string;
        ingredients: string[];
        instructions: string[];
        prepTimeMinutes: number;
        cookTimeMinutes: number;
        servings: number;
        difficulty: string;
        cuisine: string;
        caloriesPerServing: number;
        tags: string[];
        userId: number;
        image: string;
        rating: number;
        reviewCount: number;
        mealType: string[];
    };
    type ResponseDummyType = {
        recipes: RecipeType[];
        total: number;
        skip: number;
        limit: number;
    }

    fetch('https://dummyjson.com/recipes')
        .then((response:Response):Promise<ResponseDummyType> => response.json())
        .then(({recipes}) => {
                const recipesList:HTMLOListElement = document.createElement('ol');
                for (const recipe of recipes) {
                    const recipeLiElement:HTMLLIElement = document.createElement('li');
                    const img:HTMLImageElement = document.createElement('img');
                    img.src = recipe.image;
                    img.alt = recipe.name;
                    const paragraphInfo:HTMLParagraphElement = document.createElement('p');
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
      `
                    const ingredientsList:HTMLUListElement = document.createElement('ul');
                    ingredientsList.innerText='Ingredients:';
                    for (const ingredient of recipe.ingredients) {
                        const ingredientLi:HTMLLIElement = document.createElement('li');
                        ingredientLi.innerText=ingredient;
                        ingredientsList.appendChild(ingredientLi);
                    }

                    const instructionsList:HTMLUListElement = document.createElement('ul');
                    instructionsList.innerText='Instructions:';
                    for (const instruction of recipe.instructions) {
                        const instructionLi:HTMLLIElement = document.createElement('li');
                        instructionLi.innerText=instruction;
                        instructionsList.appendChild(instructionLi);
                    }




                    recipeLiElement.append(img, paragraphInfo,ingredientsList,instructionsList);

                    recipesList.appendChild(recipeLiElement);


                }

                document.body.appendChild(recipesList);
            }
        )


}

