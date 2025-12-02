// 7 recipes
var recipes = [
  // Recipe 1: Shrimp Scampi
  {
    id: 1,
    title: "Shrimp Scampi",
    subtitle: "Garlicky shrimp in white wine butter sauce",
    bb: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    tags: ["Easy", "Seafood"],
    rating: 4.8,
    reviews: 356,
    prep: 10,
    cook: 15,
    servings: 2,
    img: "emgs/2b91c7ae2a1fa2d65a05286a5dc6dbcd.jpg",
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
    ],
    instructions: [
      "Cook pasta according to package directions; drain.",
      "Sauté garlic in olive oil and butter until fragrant.",
      "Add shrimp and cook until pink.",
      "Pour white wine and reduce for 2–3 minutes.",
      "Toss shrimp with pasta, parsley, lemon, and serve.",
    ],
    nutrition: "Approx 420 kcal per serving",
    tips: "Use fresh shrimp for best flavor. Reserve pasta water to loosen sauce.",
  },
  // Recipe 2: Mediterranean Quinoa Bowl
  {
    id: 2,
    title: "Mediterranean Quinoa Bowl",
    subtitle: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    tags: ["Easy", "Mediterranean"],
    rating: 4.5,
    reviews: 156,
    prep: 20,
    cook: 35,
    servings: 2,
    img: "emgs/9f82debc88eb0837d7e471dc46dbdbab.jpg",
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Cook quinoa until fluffy.",
      "Chop vegetables and assemble bowl.",
      "Top with feta and drizzle tahini dressing.",
    ],
    nutrition: "~530 kcal per bowl",
    tips: "Rinse quinoa well before cooking to remove bitterness.",
  },
  // Recipe 3: Chicken Teriyaki
  {
    id: 3,
    title: "Chicken Teriyaki",
    subtitle: "Sweet and savory glazed chicken with sesame",
    tags: ["Medium", "Asian"],
    rating: 4.7,
    reviews: 220,
    prep: 15,
    cook: 25,
    servings: 3,
    img: "emgs/images (1).jpg",
    ingredients: [
      "500g chicken thighs",
      "1/3 cup soy sauce",
      "2 tbsp honey",
      "2 cloves garlic",
      "1 tsp ginger",
      "Sesame seeds",
    ],
    instructions: [
      "Marinate chicken in sauce.",
      "Sear and then simmer with glaze until cooked.",
      "Serve with rice and sesame seeds.",
    ],
    nutrition: "~610 kcal per serving",
    tips: "Use boneless skin-on thighs for juicier results.",
  },
  // Recipe 4: Vegan Buddha Bowl
  {
    id: 4,
    title: "Vegan Buddha Bowl",
    subtitle: "Colorful roasted veggies with tahini and quinoa",
    tags: ["Easy", "Vegan"],
    rating: 4.6,
    reviews: 98,
    prep: 25,
    cook: 40,
    servings: 2,
    img: "emgs/images (2).jpg",
    ingredients: [
      "1 cup quinoa",
      "Roasted sweet potato",
      "Chickpeas",
      "Avocado",
      "Mixed greens",
      "Tahini sauce",
    ],
    instructions: [
      "Roast vegetables at 200°C until tender.",
      "Cook quinoa and assemble bowl with sauce.",
    ],
    nutrition: "~480 kcal per serving",
    tips: "Roast veggies with a pinch of smoked paprika.",
  },
  // Recipe 5: Beef Steak with Herb Butter
  {
    id: 5,
    title: "Beef Steak with Herb Butter",
    subtitle: "Pan-seared steak topped with garlic herb butter",
    tags: ["Hard", "Steakhouse"],
    rating: 4.9,
    reviews: 412,
    prep: 10,
    cook: 18,
    servings: 2,
    img: "emgs/images (3).jpg",
    ingredients: [
      "2 ribeye steaks",
      "Salt & pepper",
      "2 tbsp butter",
      "Fresh rosemary",
      "Garlic cloves",
    ],
    instructions: [
      "Season steaks.",
      "Sear on high heat then finish in oven.",
      "Top with herb butter and rest.",
    ],
    nutrition: "~720 kcal per serving",
    tips: "Let steak rest 5–8 minutes before slicing.",
  },
  // Recipe 6: Classic Margherita Pizza
  {
    id: 6,
    title: "Classic Margherita Pizza",
    subtitle: "Thin crust pizza with fresh basil and mozzarella",
    tags: ["Medium", "Italian"],
    rating: 4.4,
    reviews: 89,
    prep: 30,
    cook: 12,
    servings: 4,
    img: "emgs/images (4).jpg",
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Fresh mozzarella",
      "Basil leaves",
      "Olive oil",
    ],
    instructions: [
      "Stretch dough, top with sauce and cheese.",
      "Bake at high temperature until crust is golden.",
    ],
    nutrition: "~320 kcal per slice",
    tips: "Use a very hot oven or pizza stone for crisp crust.",
  },
  // Recipe 7: Chocolate Lava Cake
  {
    id: 7,
    title: "Chocolate Lava Cake",
    subtitle: "Rich molten-centered chocolate cake",
    tags: ["Dessert", "Baking"],
    rating: 4.85,
    reviews: 643,
    prep: 20,
    cook: 12,
    servings: 2,
    img: "emgs/images.jpg",
    ingredients: [
      "100g dark chocolate",
      "100g butter",
      "2 eggs",
      "2 egg yolks",
      "1/4 cup sugar",
      "2 tbsp flour",
    ],
    instructions: [
      "Melt chocolate and butter.",
      "Whisk eggs and sugar, fold in chocolate and flour.",
      "Bake in ramekins briefly until edges set.",
    ],
    nutrition: "~420 kcal per serving",
    tips: "Chill batter briefly for cleaner edges when unmolding.",
  },
];

var idx = 0;

//  var call
var heroImg = document.getElementById("heroImg");
var ratingValue = document.getElementById("ratingValue");
var prepTime = document.getElementById("prepTime");
var cookTime = document.getElementById("cookTime");
var servings = document.getElementById("servings");
var tagsWrap = document.getElementById("tagsWrap");
var recipeTitle = document.getElementById("recipeTitle");
var recipeSub = document.getElementById("recipeSub");
var extendedNotice = document.getElementById("extendedNotice");
var ingredientsPanel = document.getElementById("ingredients");
var instList = document.getElementById("instList");
var nutritionText = document.getElementById("nutritionText");
var tipsText = document.getElementById("tipsText");
var tryBtn = document.getElementById("tryBtn");

function renderRecipe(i) {
  var r = recipes[i];

  // Update main
  heroImg.src = r.img;
  ratingValue.innerHTML =
    r.rating +
    ' <small style="color:#7a7a7a">(' +
    r.reviews +
    " reviews)</small>";
  prepTime.innerText = r.prep + " min";
  cookTime.innerText = r.cook + " min";

  if (r.servings === 1) {
    servings.innerText = r.servings + " person";
  } else {
    servings.innerText = r.servings + " people";
  }

  recipeTitle.innerText = r.title;
  recipeSub.innerText = r.subtitle;

  // Tag using  for loop array
  tagsWrap.innerHTML = "";
  var t;
  for (var j = 0; j < r.tags.length; j++) {
    t = r.tags[j];
    var el = document.createElement("div");
    el.className = "tag";
    el.innerText = t;
    tagsWrap.appendChild(el);
  }

  // (using if)
  if (r.prep > 45 || r.cook > 45) {
    extendedNotice.style.display = "flex";
  } else {
    extendedNotice.style.display = "none";
  }

  // Ingredients
  ingredientsPanel.innerHTML = "";
  var ing;
  for (var k = 0; k < r.ingredients.length; k++) {
    ing = r.ingredients[k];
    var div = document.createElement("div");
    div.className = "ingredient";
    div.innerHTML =
      '<div class="ing-num">' +
      (k + 1) +
      '</div><div class="ing-text">' +
      ing +
      "</div>";
    ingredientsPanel.appendChild(div);
  }

  // Instructions
  instList.innerHTML = "";
  var inst;
  for (var l = 0; l < r.instructions.length; l++) {
    inst = r.instructions[l];
    var li = document.createElement("li");
    li.innerText = inst;
    instList.appendChild(li);
  }

  // Optional texts
  nutritionText.innerText = r.nutrition || "";
  tipsText.innerText = r.tips || "";
}

// Initial random
idx = Math.floor(Math.random() * recipes.length);
renderRecipe(idx);

// Another Recipe
tryBtn.addEventListener("click", function () {
  var newIndex;
  do {
    newIndex = Math.floor(Math.random() * recipes.length);
  } while (newIndex === idx);

  idx = newIndex;
  renderRecipe(idx);
});

// Tab behavior
var tabs = document.querySelectorAll(".tabs button");
for (var i = 0; i < tabs.length; i++) {
  var btn = tabs[i];
  btn.addEventListener("click", function () {
    for (var j = 0; j < tabs.length; j++) {
      tabs[j].classList.remove("active");
    }

    this.classList.add("active");

    var tab = this.getAttribute("data-tab");
    var tabContents = document.querySelectorAll("#tabContent > div");

    // Hide all tab content panels
    for (var k = 0; k < tabContents.length; k++) {
      tabContents[k].style.display = "none";
    }

    // Show the selected tab content
    document.getElementById(tab).style.display = "block";
  });
}

// Top icons hover logic
var iconIds = ["bookmarkBtn", "shareBtn"];
var el;
for (var i = 0; i < iconIds.length; i++) {
  el = document.getElementById(iconIds[i]);
  (function (element) {
    element.addEventListener("mouseenter", function () {
      element.classList.add("hovered");
    });
    element.addEventListener("mouseleave", function () {
      element.classList.remove("hovered");
    });
    element.addEventListener("focus", function () {
      element.classList.add("hovered");
    });
    element.addEventListener("blur", function () {
      element.classList.remove("hovered");
    });
  })(el);
}

tryBtn.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    tryBtn.click();
  }
});
