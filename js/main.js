
const meals = [
    {
        rate: 4.6,
        reviews: 278,
        mealName: "Beef Tacos",
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        img: "./images/image1.avif",
        difficulty: "Easy",
        nationality: "Mexican",
        description: "Classic beef tacos with seasoned ground beef and crispy shells",
        ingredients: [
            "500g ground beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning"
        ],
        instructions: [
            "Heat a large skillet over medium-high heat and cook ground beef until browned",
            "Add diced onion and cook until softened about 5 minutes",
            "Add taco seasoning and mix well",
            "Serve beef inside taco shells"
        ],
        nutrition: {
            Calories: 520,
            Protein: 28,
            Carbohydrates: 62,
            Fat: 18,
            Fiber: 3,
            Sodium: 680
        },
        chefsTips: [
            "Drain excess fat from beef for healthier tacos",
            "Warm shells in oven for better texture",
            "Prepare all toppings before cooking beef"
        ]
    },

    {
        rate: 4.8,
        reviews: 412,
        mealName: "Grilled Chicken Rice",
        prepTime: 20,
        cookTime: 25,
        servings: 3,
        img: "./images/image2.avif",
        difficulty: "Medium",
        nationality: "Asian",
        description: "Juicy grilled chicken served with seasoned rice",
        ingredients: [
            "2 chicken breasts",
            "1 cup white rice",
            "2 cups water",
            "1 tablespoon olive oil",
            "Salt and pepper"
        ],
        instructions: [
            "Season chicken with salt and pepper",
            "Grill chicken until fully cooked",
            "Cook rice with water and salt",
            "Serve grilled chicken over rice"
        ],
        nutrition: {
            Calories: 610,
            Protein: 42,
            Carbohydrates: 55,
            Fat: 20,
            Fiber: 2,
            Sodium: 540
        },
        chefsTips: [
            "Let chicken rest before slicing to keep it juicy",
            "Wash rice before cooking for better texture",
            "Use grill pan if outdoor grill is unavailable"
        ]
    },

    {
        rate: 4.5,
        reviews: 198,
        mealName: "Spaghetti Carbonara",
        prepTime: 10,
        cookTime: 20,
        servings: 4,
        img: "./images/image3.avif",
        difficulty: "Medium",
        nationality: "Italian",
        description: "Creamy Italian pasta with eggs, cheese, and beef bacon",
        ingredients: [
            "400g spaghetti",
            "2 eggs",
            "100g beef bacon",
            "50g parmesan cheese",
            "Black pepper"
        ],
        instructions: [
            "Boil spaghetti until al dente",
            "Cook beef bacon until crispy",
            "Mix eggs with parmesan cheese",
            "Combine pasta with bacon and egg mixture off heat"
        ],
        nutrition: {
            Calories: 560,
            Protein: 26,
            Carbohydrates: 68,
            Fat: 22,
            Fiber: 4,
            Sodium: 720
        },
        chefsTips: [
            "Do not scramble eggs by removing pan from heat",
            "Use freshly grated parmesan",
            "Add pasta water if sauce is too thick"
        ]
    },

    {
        rate: 4.7,
        reviews: 305,
        mealName: "Baked Salmon with Veggies",
        prepTime: 15,
        cookTime: 25,
        servings: 2,
        img: "./images/image4.avif",
        difficulty: "Easy",
        nationality: "Mediterranean",
        description: "Healthy baked salmon with roasted vegetables",
        ingredients: [
            "2 salmon fillets",
            "1 zucchini, sliced",
            "1 bell pepper, sliced",
            "1 tablespoon olive oil",
            "Salt and lemon"
        ],
        instructions: [
            "Preheat oven to 200°C",
            "Season salmon and vegetables",
            "Bake everything for 25 minutes",
            "Serve hot with lemon"
        ],
        nutrition: {
            Calories: 480,
            Protein: 34,
            Carbohydrates: 18,
            Fat: 28,
            Fiber: 5,
            Sodium: 410
        },
        chefsTips: [
            "Do not overcook salmon to keep it moist",
            "Use parchment paper for easy cleanup",
            "Add herbs like thyme or rosemary for extra flavor"
        ]
    }
];


var rate = document.getElementById("rate")
var reviews = document.getElementById("reviews")
var prepTime = document.getElementById("prepTime")
var cookTime = document.getElementById("cookTime")
var servings = document.getElementById("servings")
var img = document.getElementById("img")
var difficulty = document.getElementById("difficulty")
var nationality = document.getElementById("nationality")
var mealName = document.getElementById("mealName")
var description = document.getElementById("description")
var alert = document.getElementById("alert")
var ingredients = document.getElementById("ingredients")
var instructions = document.getElementById("instructions")
var nutrition = document.getElementById("nutrition")
var chefsTips = document.getElementById("Tips-tab-pane")
var btn = document.getElementById("change-with-btn")
console.log(prepTime);

var index = 0
function display() {
    var index = getRandomMeal();
    rate.innerHTML = meals[index].rate;
    reviews.innerHTML = `(${meals[index].reviews} reviews)`;
    prepTime.innerHTML = meals[index].prepTime + " min ";
    cookTime.innerHTML = meals[index].cookTime + " min ";
    servings.innerHTML = meals[index].servings + " people ";
    img.src = meals[index].img;
    difficulty.innerHTML = meals[index].difficulty;
    nationality.innerHTML = meals[index].nationality;
    mealName.innerHTML = meals[index].mealName;
    description.innerHTML = meals[index].description;
    meals[index].prepTime >= 45 ? alert.classList.remove("none")
        : alert.classList.add("none");
    displayingredients(index);
    displayinstructions(index);
    displaynutrition(index);
    displaychefsTips(index);

}

function displayingredients(index) {
    ingredients.innerHTML = "";
    for (var i = index; i < meals[index].ingredients.length; i++) {
        ingredients.innerHTML += `
            <li class="d-flex "><span
                style="width: 20px; height: 20px; border-radius: 50%; background-color: #ff6900 ; color: white; "
                class="p-2  d-flex justify-content-center align-items-center  me-2  ">
                 ${i + 1}
                </span>
               
               ${meals[0].ingredients[i]}
            </li>
            `}
}

function displayinstructions(index) {
    instructions.innerHTML = "";
    for (var i = 0; i < meals[0].instructions.length; i++) {
        instructions.innerHTML += `
           <li class="d-flex "><span
         style="width: 40px; height: 40px; border-radius: 40%; background-color: #ff6900 ; color: white;  "
         class="p-3  d-flex justify-content-center align-items-center  me-2   ">
         ${i + 1}
         </span>
         ${meals[0].instructions[i]}
            </li>
            `}
}
function displaynutrition(index) {
    nutrition.innerHTML = ""
    for (var key in meals[index].nutrition) {
        nutrition.innerHTML += `
         <div class="col-md-6">
                                        <div style="background-color: #f9fafb; border-radius: 10px;"
                                            class="inner d-flex justify-content-between align-items-center mt-4 p-3">
                                            <div class="d-flex align-items-center gap-2">

                                                <div style="background-color: #ffedd4; border-radius: 20%;  "
                                                    class="logo p-2 "> <i class="fa-solid fa-fire"
                                                        style="color: #f47825;"></i>
                                                </div>
                                                <span>${key}</span>
                                            </div>
                                            <span>${meals[index].nutrition[key]}</span>
                                        </div>

                                    </div>
        
        
        `
    }
}
function displaychefsTips(index) {
    chefsTips.innerHTML = "";
    for (var i = 0; i < meals[index].chefsTips.length; i++) {
        chefsTips.innerHTML += `
              <div style="border-radius: 10px; background-color: rgb(250, 208, 177);"
                                    class=" d-flex align-items-center border-start border-4 mt-4 border-warning bg-warning-subtle ">
                                    <div style="background-color: #e17100; border-radius: 50%;" class="check ms-3">
                                        <i class="fa-solid fa-check" style="color: #ffffff;"></i>
                                    </div>
                                    <div class="warning-details p-3 ">
                                        <h5 style=" font-size: 15px;" class=" m-0 ">Drain excess fat from
                                           ${meals[index].chefsTips[i]}
                                        </h5>

                                    </div>
                                </div>
            `}
}
function getRandomMeal() {
    var anotherindex = Math.floor(Math.random() * meals.length)
    if (index == anotherindex) {
        getRandomMeal();
    }
    return anotherindex

}

btn.addEventListener("click", display);

display();



