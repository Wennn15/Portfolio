/*
Programmer Name : Siew Zhen Lynn (TP076386)
Program Name    : DP.PS.FoodDB.js
Description     : Food Database for Personalized Diet Plan
First Written on: Sunday, 15-June-2025
*/

const FoodDB = {
    // Food categories with nutritional info and constraints
    foods: [
        // BREAKFAST ITEMS
        {
            name: "Scrambled Eggs",
            mealType: "breakfast",
            calories: 180,
            protein: 14,
            carbs: 2,
            fat: 12,
            price: 2.50,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: true
            },
            groceryList: [
                { item: "Eggs", quantity: "2-3 eggs", notes: "Free-range if possible" },
                { item: "Salt and Pepper", quantity: "To taste", notes: "For seasoning" },
                { item: "Olive Oil or Butter", quantity: "1 tsp", notes: "For cooking" }
            ],
            cookingInstructions: [
                "Crack eggs into a bowl and beat until well mixed",
                "Heat a non-stick pan over medium heat",
                "Add oil or butter to the pan",
                "Pour eggs into the pan and gently stir until cooked to desired consistency",
                "Season with salt and pepper"
            ]
        },
        {
            name: "Overnight Oats",
            mealType: "breakfast",
            calories: 320,
            protein: 12,
            carbs: 50,
            fat: 8,
            price: 3.20,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true, // Using plant milk
                glutenFree: true, // Using gluten-free oats
                keto: false
            },
            groceryList: [
                { item: "Oats", quantity: "1/2 cup", notes: "Rolled oats, gluten-free if needed" },
                { item: "Plant Milk", quantity: "1/2 cup", notes: "Almond, soy, or oat milk" },
                { item: "Chia Seeds", quantity: "1 tbsp", notes: "For added nutrition" },
                { item: "Fresh Fruits", quantity: "1/4 cup", notes: "Berries, banana, or other fruits" },
                { item: "Honey or Maple Syrup", quantity: "1 tsp", notes: "Optional sweetener" }
            ],
            cookingInstructions: [
                "Combine oats, milk, and chia seeds in a jar",
                "Stir well to mix ingredients",
                "Refrigerate overnight or at least 4 hours",
                "In the morning, top with fresh fruits and honey or maple syrup if desired"
            ]
        },
        {
            name: "Avocado Toast",
            mealType: "breakfast",
            calories: 260,
            protein: 8,
            carbs: 30,
            fat: 15,
            price: 4.50,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: false, // Using regular bread
                keto: false
            },
            groceryList: [
                { item: "Bread", quantity: "2 slices", notes: "Whole grain or gluten-free if needed" },
                { item: "Avocado", quantity: "1/2", notes: "Ripe avocado" },
                { item: "Lemon", quantity: "1/4", notes: "For juice" },
                { item: "Salt and Pepper", quantity: "To taste", notes: "For seasoning" },
                { item: "Red Pepper Flakes", quantity: "Pinch", notes: "Optional for spice" }
            ],
            cookingInstructions: [
                "Toast bread until golden and crisp",
                "Cut avocado in half, remove pit, and scoop out flesh",
                "Mash avocado in a bowl with a fork",
                "Add lemon juice, salt, and pepper",
                "Spread mashed avocado on toast",
                "Top with red pepper flakes if desired"
            ]
        },
        {
            name: "Greek Yogurt with Berries",
            mealType: "breakfast",
            calories: 200,
            protein: 18,
            carbs: 15,
            fat: 8,
            price: 4.00,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: false,
                glutenFree: true,
                keto: true
            },
            groceryList: [
                { item: "Greek Yogurt", quantity: "1 cup", notes: "Plain, unflavored" },
                { item: "Mixed Berries", quantity: "1/2 cup", notes: "Fresh or frozen" },
                { item: "Honey", quantity: "1 tsp", notes: "Optional, for sweetness" },
                { item: "Nuts", quantity: "1 tbsp", notes: "Optional, for added crunch" }
            ],
            cookingInstructions: [
                "Place Greek yogurt in a bowl",
                "Top with mixed berries",
                "Drizzle with honey if desired",
                "Sprinkle with nuts for added texture"
            ]
        },
        {
            name: "Tofu Scramble",
            mealType: "breakfast",
            calories: 200,
            protein: 16,
            carbs: 10,
            fat: 12,
            price: 3.80,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Firm Tofu", quantity: "200g", notes: "Drained and pressed" },
                { item: "Turmeric", quantity: "1/4 tsp", notes: "For color" },
                { item: "Nutritional Yeast", quantity: "1 tbsp", notes: "For flavor" },
                { item: "Bell Pepper", quantity: "1/2", notes: "Diced" },
                { item: "Spinach", quantity: "Handful", notes: "Fresh" },
                { item: "Olive Oil", quantity: "1 tsp", notes: "For cooking" }
            ],
            cookingInstructions: [
                "Crumble tofu into a bowl",
                "Heat oil in a pan over medium heat",
                "Add diced bell pepper and cook until softened",
                "Add crumbled tofu, turmeric, and nutritional yeast",
                "Cook for 5 minutes, stirring occasionally",
                "Add spinach and cook until wilted",
                "Season with salt and pepper"
            ]
        },
        {
            name: "Keto Breakfast Bowl",
            mealType: "breakfast",
            calories: 450,
            protein: 25,
            carbs: 5,
            fat: 35,
            price: 6.50,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: false,
                dairyFree: false,
                glutenFree: true,
                keto: true
            },
            groceryList: [
                { item: "Bacon", quantity: "2 strips", notes: "Cooked crispy" },
                { item: "Avocado", quantity: "1/2", notes: "Sliced" },
                { item: "Eggs", quantity: "2", notes: "Fried or poached" },
                { item: "Spinach", quantity: "1 cup", notes: "Sautéed" },
                { item: "Cheddar Cheese", quantity: "2 tbsp", notes: "Shredded" }
            ],
            cookingInstructions: [
                "Cook bacon until crispy, then set aside",
                "Sauté spinach in bacon fat until wilted",
                "Fry or poach eggs as desired",
                "Assemble bowl with spinach on bottom",
                "Top with eggs, sliced avocado, crumbled bacon, and shredded cheese"
            ]
        },
        {
            name: "Vegan Pancakes",
            mealType: "breakfast",
            calories: 310,
            protein: 9,
            carbs: 58,
            fat: 7,
            price: 4.20,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: false,
                keto: false
            },
            groceryList: [
                { item: "Flour", quantity: "1 cup", notes: "All-purpose or gluten-free" },
                { item: "Plant Milk", quantity: "1 cup", notes: "Almond, soy, or oat" },
                { item: "Baking Powder", quantity: "1 tsp", notes: "" },
                { item: "Maple Syrup", quantity: "1 tbsp", notes: "For serving" }
            ],
            cookingInstructions: [
                "Mix flour, baking powder, and plant milk to form batter",
                "Cook pancakes on a non-stick pan until golden",
                "Serve with maple syrup"
            ]
        },
        {
            name: "Keto Omelette",
            mealType: "breakfast",
            calories: 350,
            protein: 20,
            carbs: 3,
            fat: 28,
            price: 5.00,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: false,
                glutenFree: true,
                keto: true
            },
            groceryList: [
                { item: "Eggs", quantity: "3", notes: "" },
                { item: "Cheese", quantity: "1/4 cup", notes: "Shredded" },
                { item: "Spinach", quantity: "1/2 cup", notes: "Fresh" }
            ],
            cookingInstructions: [
                "Beat eggs and pour into a hot pan",
                "Add cheese and spinach",
                "Fold and cook until set"
            ]
        },
        {
            name: "Vegetarian Breakfast Burrito",
            mealType: "breakfast",
            calories: 400,
            protein: 16,
            carbs: 55,
            fat: 12,
            price: 4.80,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: false,
                glutenFree: false,
                keto: false
            },
            groceryList: [
                { item: "Tortilla", quantity: "1", notes: "Whole wheat" },
                { item: "Eggs", quantity: "2", notes: "Scrambled" },
                { item: "Bell Pepper", quantity: "1/4 cup", notes: "Diced" },
                { item: "Cheese", quantity: "2 tbsp", notes: "Shredded" }
            ],
            cookingInstructions: [
                "Scramble eggs with bell pepper",
                "Fill tortilla with eggs and cheese",
                "Roll up and serve"
            ]
        },
        {
            name: "Dairy-Free Chia Pudding",
            mealType: "breakfast",
            calories: 250,
            protein: 6,
            carbs: 35,
            fat: 10,
            price: 3.60,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Chia Seeds", quantity: "3 tbsp", notes: "" },
                { item: "Coconut Milk", quantity: "1 cup", notes: "" },
                { item: "Berries", quantity: "1/4 cup", notes: "Fresh or frozen" }
            ],
            cookingInstructions: [
                "Mix chia seeds and coconut milk",
                "Refrigerate overnight",
                "Top with berries before serving"
            ]
        },
        {
            name: "Gluten-Free Banana Muffins",
            mealType: "breakfast",
            calories: 220,
            protein: 5,
            carbs: 38,
            fat: 7,
            price: 3.10,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Gluten-Free Flour", quantity: "1 cup", notes: "" },
                { item: "Banana", quantity: "1", notes: "Mashed" },
                { item: "Egg", quantity: "1", notes: "" },
                { item: "Coconut Oil", quantity: "2 tbsp", notes: "" }
            ],
            cookingInstructions: [
                "Mix all ingredients to form batter",
                "Pour into muffin tins",
                "Bake at 180°C for 20 minutes"
            ]
        },
        {
            name: "Regular French Toast",
            mealType: "breakfast",
            calories: 330,
            protein: 10,
            carbs: 45,
            fat: 12,
            price: 3.90,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: false,
                glutenFree: false,
                keto: false
            },
            groceryList: [
                { item: "Bread", quantity: "2 slices", notes: "" },
                { item: "Egg", quantity: "1", notes: "Beaten" },
                { item: "Milk", quantity: "1/4 cup", notes: "" },
                { item: "Cinnamon", quantity: "1/2 tsp", notes: "" }
            ],
            cookingInstructions: [
                "Dip bread in egg and milk mixture",
                "Cook on skillet until golden brown",
                "Sprinkle with cinnamon"
            ]
        },
        {
            name: "Dairy-Free Berry Smoothie Bowl",
            mealType: "breakfast",
            calories: 280,
            protein: 7,
            carbs: 50,
            fat: 6,
            price: 4.10,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Mixed Berries", quantity: "1 cup", notes: "Frozen" },
                { item: "Banana", quantity: "1/2", notes: "" },
                { item: "Almond Milk", quantity: "1/2 cup", notes: "" },
                { item: "Granola", quantity: "1/4 cup", notes: "Gluten-free if needed" }
            ],
            cookingInstructions: [
                "Blend berries, banana, and almond milk",
                "Pour into bowl and top with granola"
            ]
        },
        
        // LUNCH ITEMS
        {
            name: "Grilled Chicken Salad",
            mealType: "lunch",
            calories: 320,
            protein: 28,
            carbs: 12,
            fat: 16,
            price: 8.50,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: false,
                dairyFree: true,
                glutenFree: true,
                keto: true
            },
            groceryList: [
                { item: "Chicken Breast", quantity: "150g", notes: "Boneless, skinless" },
                { item: "Mixed Greens", quantity: "2 cups", notes: "Fresh, washed" },
                { item: "Cherry Tomatoes", quantity: "5-6", notes: "Halved" },
                { item: "Cucumber", quantity: "1/4", notes: "Sliced" },
                { item: "Olive Oil", quantity: "1 tbsp", notes: "For dressing" },
                { item: "Lemon", quantity: "1/4", notes: "For juice" }
            ],
            cookingInstructions: [
                "Season chicken breast with salt, pepper, and herbs",
                "Grill or pan-fry until fully cooked (internal temperature of 165°F)",
                "Let chicken rest, then slice",
                "Combine mixed greens, tomatoes, and cucumber in a bowl",
                "Top with sliced chicken",
                "Whisk olive oil and lemon juice for dressing",
                "Drizzle dressing over salad before serving"
            ]
        },
        {
            name: "Quinoa Bowl",
            mealType: "lunch",
            calories: 380,
            protein: 15,
            carbs: 50,
            fat: 12,
            price: 7.80,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Quinoa", quantity: "1/2 cup", notes: "Uncooked" },
                { item: "Chickpeas", quantity: "1/2 cup", notes: "Canned, drained" },
                { item: "Roasted Vegetables", quantity: "1 cup", notes: "Bell peppers, zucchini, etc." },
                { item: "Avocado", quantity: "1/4", notes: "Sliced" },
                { item: "Lemon", quantity: "1/4", notes: "For juice" },
                { item: "Olive Oil", quantity: "1 tbsp", notes: "For dressing" }
            ],
            cookingInstructions: [
                "Cook quinoa according to package instructions",
                "Roast vegetables tossed in olive oil at 400°F for 20 minutes",
                "Combine cooked quinoa, chickpeas, and roasted vegetables in a bowl",
                "Top with sliced avocado",
                "Drizzle with olive oil and lemon juice",
                "Season with salt and pepper to taste"
            ]
        },
        {
            name: "Tuna Salad Wrap",
            mealType: "lunch",
            calories: 350,
            protein: 24,
            carbs: 30,
            fat: 14,
            price: 6.70,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: false,
                dairyFree: true,
                glutenFree: false, // Tortilla wrap
                keto: false
            },
            groceryList: [
                { item: "Tuna", quantity: "1 can (120g)", notes: "Canned in water, drained" },
                { item: "Mayonnaise", quantity: "1 tbsp", notes: "Regular or light" },
                { item: "Celery", quantity: "1 stalk", notes: "Finely chopped" },
                { item: "Red Onion", quantity: "1 tbsp", notes: "Finely chopped" },
                { item: "Whole Wheat Tortilla", quantity: "1", notes: "Large size" },
                { item: "Mixed Greens", quantity: "Handful", notes: "For filling" }
            ],
            cookingInstructions: [
                "Mix tuna, mayonnaise, celery, and red onion in a bowl",
                "Season with salt, pepper, and a squeeze of lemon",
                "Lay out tortilla and add mixed greens",
                "Spread tuna mixture on top of greens",
                "Roll up the tortilla tightly, tucking in the sides",
                "Cut in half diagonally to serve"
            ]
        },
        {
            name: "Mediterranean Lentil Bowl",
            mealType: "lunch",
            calories: 400,
            protein: 18,
            carbs: 60,
            fat: 10,
            price: 5.90,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Green or Brown Lentils", quantity: "1/2 cup", notes: "Uncooked" },
                { item: "Cucumber", quantity: "1/4", notes: "Diced" },
                { item: "Cherry Tomatoes", quantity: "5-6", notes: "Halved" },
                { item: "Red Onion", quantity: "2 tbsp", notes: "Finely chopped" },
                { item: "Parsley", quantity: "2 tbsp", notes: "Chopped" },
                { item: "Olive Oil", quantity: "1 tbsp", notes: "For dressing" },
                { item: "Lemon", quantity: "1/4", notes: "For juice" }
            ],
            cookingInstructions: [
                "Cook lentils according to package instructions",
                "Combine cooked lentils, cucumber, tomatoes, red onion, and parsley",
                "Whisk together olive oil, lemon juice, salt, and pepper",
                "Drizzle dressing over lentil mixture and toss gently",
                "Serve at room temperature or chilled"
            ]
        },
        
        // DINNER ITEMS
        {
            name: "Grilled Salmon",
            mealType: "dinner",
            calories: 350,
            protein: 34,
            carbs: 0,
            fat: 22,
            price: 12.50,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: false,
                dairyFree: true,
                glutenFree: true,
                keto: true
            },
            groceryList: [
                { item: "Salmon Fillet", quantity: "150g", notes: "Fresh or defrosted" },
                { item: "Lemon", quantity: "1/2", notes: "Sliced" },
                { item: "Garlic", quantity: "2 cloves", notes: "Minced" },
                { item: "Dill", quantity: "1 tbsp", notes: "Fresh, chopped" },
                { item: "Olive Oil", quantity: "1 tbsp", notes: "For cooking" }
            ],
            cookingInstructions: [
                "Preheat grill or oven to 400°F",
                "Mix olive oil, garlic, and dill in a small bowl",
                "Brush salmon with the oil mixture",
                "Place lemon slices on top of salmon",
                "Grill or bake for 12-15 minutes until salmon flakes easily",
                "Serve with additional lemon wedges if desired"
            ]
        },
        {
            name: "Chickpea Curry",
            mealType: "dinner",
            calories: 380,
            protein: 15,
            carbs: 45,
            fat: 16,
            price: 6.20,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Chickpeas", quantity: "1 can (400g)", notes: "Drained and rinsed" },
                { item: "Coconut Milk", quantity: "200ml", notes: "Full-fat or light" },
                { item: "Tomatoes", quantity: "2 medium", notes: "Chopped" },
                { item: "Onion", quantity: "1/2", notes: "Chopped" },
                { item: "Garlic", quantity: "2 cloves", notes: "Minced" },
                { item: "Curry Powder", quantity: "2 tsp", notes: "Or curry paste" },
                { item: "Spinach", quantity: "2 cups", notes: "Fresh" }
            ],
            cookingInstructions: [
                "Sauté onion in oil until translucent",
                "Add garlic and cook for 30 seconds",
                "Add curry powder and stir for 1 minute",
                "Add tomatoes and cook until softened",
                "Add chickpeas and coconut milk, simmer for 10 minutes",
                "Stir in spinach until wilted",
                "Season with salt to taste",
                "Serve with rice or naan bread (optional)"
            ]
        },
        {
            name: "Beef Stir Fry",
            mealType: "dinner",
            calories: 420,
            protein: 30,
            carbs: 25,
            fat: 20,
            price: 9.80,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: false,
                dairyFree: true,
                glutenFree: true,
                keto: true
            },
            groceryList: [
                { item: "Beef Sirloin", quantity: "150g", notes: "Thinly sliced" },
                { item: "Bell Peppers", quantity: "1", notes: "Sliced" },
                { item: "Broccoli", quantity: "1 cup", notes: "Florets" },
                { item: "Carrots", quantity: "1", notes: "Julienned" },
                { item: "Soy Sauce", quantity: "2 tbsp", notes: "Low-sodium" },
                { item: "Garlic", quantity: "2 cloves", notes: "Minced" },
                { item: "Ginger", quantity: "1 tsp", notes: "Grated" },
                { item: "Sesame Oil", quantity: "1 tsp", notes: "For flavor" }
            ],
            cookingInstructions: [
                "Marinate beef slices in half of the soy sauce for 15 minutes",
                "Heat oil in a wok or large pan over high heat",
                "Cook beef until browned, then remove from pan",
                "In the same pan, stir-fry garlic and ginger for 30 seconds",
                "Add vegetables and stir-fry until crisp-tender",
                "Return beef to the pan",
                "Add remaining soy sauce and sesame oil",
                "Stir to combine and cook for another minute",
                "Serve hot, optionally over rice"
            ]
        },
        {
            name: "Vegetable Pasta",
            mealType: "dinner",
            calories: 450,
            protein: 14,
            carbs: 65,
            fat: 15,
            price: 7.50,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: false, // Regular pasta
                keto: false
            },
            groceryList: [
                { item: "Pasta", quantity: "80g", notes: "Dry weight" },
                { item: "Zucchini", quantity: "1/2", notes: "Sliced" },
                { item: "Bell Peppers", quantity: "1/2", notes: "Diced" },
                { item: "Cherry Tomatoes", quantity: "10", notes: "Halved" },
                { item: "Garlic", quantity: "2 cloves", notes: "Minced" },
                { item: "Olive Oil", quantity: "2 tbsp", notes: "For cooking and dressing" },
                { item: "Basil", quantity: "2 tbsp", notes: "Fresh, torn" }
            ],
            cookingInstructions: [
                "Cook pasta according to package instructions",
                "Heat olive oil in a pan over medium heat",
                "Sauté garlic until fragrant",
                "Add zucchini and bell peppers, cook until softened",
                "Add cherry tomatoes and cook for 2 minutes",
                "Drain pasta and add to the pan with vegetables",
                "Toss everything together with additional olive oil if needed",
                "Garnish with fresh basil before serving"
            ]
        },
        
        // SNACK ITEMS
        {
            name: "Mixed Nuts",
            mealType: "snack",
            calories: 170,
            protein: 5,
            carbs: 7,
            fat: 15,
            price: 3.50,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: true
            },
            groceryList: [
                { item: "Almonds", quantity: "10g", notes: "Raw or roasted, unsalted" },
                { item: "Walnuts", quantity: "10g", notes: "Raw or roasted, unsalted" },
                { item: "Cashews", quantity: "10g", notes: "Raw or roasted, unsalted" }
            ],
            cookingInstructions: [
                "Combine equal parts of almonds, walnuts, and cashews",
                "Store in an airtight container",
                "Portion out 30g serving when ready to eat"
            ]
        },
        {
            name: "Apple with Almond Butter",
            mealType: "snack",
            calories: 200,
            protein: 5,
            carbs: 25,
            fat: 10,
            price: 2.80,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false  // Higher carb content
            },
            groceryList: [
                { item: "Apple", quantity: "1 medium", notes: "Any variety" },
                { item: "Almond Butter", quantity: "1 tbsp", notes: "No added sugar" }
            ],
            cookingInstructions: [
                "Wash and slice the apple",
                "Serve with almond butter for dipping"
            ]
        },
        {
            name: "Greek Yogurt with Honey",
            mealType: "snack",
            calories: 150,
            protein: 15,
            carbs: 12,
            fat: 3,
            price: 2.50,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: false,
                glutenFree: true,
                keto: false  // Higher carb content due to honey
            },
            groceryList: [
                { item: "Greek Yogurt", quantity: "150g", notes: "Plain, unflavored" },
                { item: "Honey", quantity: "1 tsp", notes: "Raw honey if possible" }
            ],
            cookingInstructions: [
                "Place Greek yogurt in a bowl",
                "Drizzle with honey",
                "Optional: add a sprinkle of cinnamon or a few berries"
            ]
        },
        {
            name: "Hummus with Veggie Sticks",
            mealType: "snack",
            calories: 180,
            protein: 6,
            carbs: 20,
            fat: 8,
            price: 3.20,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Hummus", quantity: "3 tbsp", notes: "Store-bought or homemade" },
                { item: "Carrot", quantity: "1 medium", notes: "Cut into sticks" },
                { item: "Celery", quantity: "2 stalks", notes: "Cut into sticks" },
                { item: "Bell Pepper", quantity: "1/4", notes: "Cut into strips" }
            ],
            cookingInstructions: [
                "Wash and cut vegetables into sticks/strips",
                "Serve with hummus for dipping"
            ]
        },
        // --- LUNCH ITEMS (Expanded) ---
        {
            name: "Vegan Buddha Bowl",
            mealType: "lunch",
            calories: 420,
            protein: 14,
            carbs: 65,
            fat: 12,
            price: 7.20,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Brown Rice", quantity: "1/2 cup", notes: "Cooked" },
                { item: "Chickpeas", quantity: "1/2 cup", notes: "Canned, drained" },
                { item: "Roasted Sweet Potato", quantity: "1/2 cup", notes: "Cubed" },
                { item: "Spinach", quantity: "1 cup", notes: "Fresh" },
                { item: "Tahini", quantity: "1 tbsp", notes: "For dressing" }
            ],
            cookingInstructions: [
                "Arrange rice, chickpeas, sweet potato, and spinach in a bowl",
                "Drizzle with tahini and serve"
            ]
        },
        {
            name: "Keto Chicken Caesar Salad",
            mealType: "lunch",
            calories: 390,
            protein: 32,
            carbs: 6,
            fat: 25,
            price: 8.90,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: false,
                dairyFree: false,
                glutenFree: true,
                keto: true
            },
            groceryList: [
                { item: "Chicken Breast", quantity: "120g", notes: "Grilled" },
                { item: "Romaine Lettuce", quantity: "2 cups", notes: "Chopped" },
                { item: "Parmesan Cheese", quantity: "2 tbsp", notes: "Shredded" },
                { item: "Caesar Dressing", quantity: "2 tbsp", notes: "Low-carb" }
            ],
            cookingInstructions: [
                "Toss lettuce with dressing",
                "Top with grilled chicken and parmesan"
            ]
        },
        {
            name: "Vegetarian Caprese Sandwich",
            mealType: "lunch",
            calories: 410,
            protein: 15,
            carbs: 48,
            fat: 16,
            price: 6.10,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: false,
                glutenFree: false,
                keto: false
            },
            groceryList: [
                { item: "Ciabatta Bread", quantity: "1 roll", notes: "" },
                { item: "Mozzarella", quantity: "2 slices", notes: "Fresh" },
                { item: "Tomato", quantity: "2 slices", notes: "" },
                { item: "Basil", quantity: "4 leaves", notes: "Fresh" },
                { item: "Olive Oil", quantity: "1 tsp", notes: "" }
            ],
            cookingInstructions: [
                "Layer mozzarella, tomato, and basil on bread",
                "Drizzle with olive oil and serve"
            ]
        },
        {
            name: "Dairy-Free Lentil Soup",
            mealType: "lunch",
            calories: 340,
            protein: 13,
            carbs: 55,
            fat: 6,
            price: 5.40,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Lentils", quantity: "1/2 cup", notes: "Dried" },
                { item: "Carrot", quantity: "1/2 cup", notes: "Diced" },
                { item: "Celery", quantity: "1/4 cup", notes: "Diced" },
                { item: "Onion", quantity: "1/4 cup", notes: "Diced" },
                { item: "Vegetable Broth", quantity: "2 cups", notes: "" }
            ],
            cookingInstructions: [
                "Simmer all ingredients until lentils are soft",
                "Season to taste and serve"
            ]
        },
        {
            name: "Gluten-Free Turkey Wrap",
            mealType: "lunch",
            calories: 360,
            protein: 22,
            carbs: 28,
            fat: 14,
            price: 7.00,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: false,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Gluten-Free Wrap", quantity: "1", notes: "" },
                { item: "Turkey Breast", quantity: "3 slices", notes: "" },
                { item: "Lettuce", quantity: "2 leaves", notes: "" },
                { item: "Tomato", quantity: "2 slices", notes: "" },
                { item: "Mustard", quantity: "1 tsp", notes: "" }
            ],
            cookingInstructions: [
                "Layer turkey, lettuce, and tomato in wrap",
                "Add mustard, roll up, and serve"
            ]
        },
        {
            name: "Regular Chicken Rice Bowl",
            mealType: "lunch",
            calories: 480,
            protein: 28,
            carbs: 60,
            fat: 12,
            price: 8.20,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: false,
                dairyFree: false,
                glutenFree: false,
                keto: false
            },
            groceryList: [
                { item: "Rice", quantity: "1 cup", notes: "Cooked" },
                { item: "Chicken Breast", quantity: "100g", notes: "Grilled" },
                { item: "Broccoli", quantity: "1/2 cup", notes: "Steamed" },
                { item: "Soy Sauce", quantity: "1 tbsp", notes: "" }
            ],
            cookingInstructions: [
                "Arrange rice, chicken, and broccoli in a bowl",
                "Drizzle with soy sauce and serve"
            ]
        },
        {
            name: "Dairy-Free Quinoa Salad",
            mealType: "lunch",
            calories: 370,
            protein: 11,
            carbs: 60,
            fat: 9,
            price: 6.80,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Quinoa", quantity: "1/2 cup", notes: "Cooked" },
                { item: "Cucumber", quantity: "1/4 cup", notes: "Diced" },
                { item: "Tomato", quantity: "1/4 cup", notes: "Diced" },
                { item: "Lemon Juice", quantity: "1 tbsp", notes: "" },
                { item: "Olive Oil", quantity: "1 tbsp", notes: "" }
            ],
            cookingInstructions: [
                "Mix all ingredients in a bowl",
                "Chill and serve"
            ]
        },
        // --- DINNER ITEMS (Expanded) ---
        {
            name: "Vegan Stir Fry",
            mealType: "dinner",
            calories: 390,
            protein: 13,
            carbs: 60,
            fat: 10,
            price: 7.10,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Tofu", quantity: "100g", notes: "Cubed" },
                { item: "Broccoli", quantity: "1 cup", notes: "Florets" },
                { item: "Carrot", quantity: "1/2 cup", notes: "Sliced" },
                { item: "Soy Sauce", quantity: "1 tbsp", notes: "" },
                { item: "Rice", quantity: "1/2 cup", notes: "Cooked" }
            ],
            cookingInstructions: [
                "Stir fry tofu and vegetables",
                "Add soy sauce and serve over rice"
            ]
        },
        {
            name: "Keto Salmon with Asparagus",
            mealType: "dinner",
            calories: 420,
            protein: 32,
            carbs: 4,
            fat: 30,
            price: 13.00,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: false,
                dairyFree: true,
                glutenFree: true,
                keto: true
            },
            groceryList: [
                { item: "Salmon Fillet", quantity: "120g", notes: "" },
                { item: "Asparagus", quantity: "1 cup", notes: "Trimmed" },
                { item: "Olive Oil", quantity: "1 tbsp", notes: "" }
            ],
            cookingInstructions: [
                "Roast salmon and asparagus with olive oil",
                "Serve together"
            ]
        },
        {
            name: "Vegetarian Lasagna",
            mealType: "dinner",
            calories: 480,
            protein: 18,
            carbs: 65,
            fat: 16,
            price: 9.20,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: false,
                glutenFree: false,
                keto: false
            },
            groceryList: [
                { item: "Lasagna Noodles", quantity: "2 sheets", notes: "" },
                { item: "Ricotta Cheese", quantity: "1/4 cup", notes: "" },
                { item: "Spinach", quantity: "1/2 cup", notes: "" },
                { item: "Tomato Sauce", quantity: "1/4 cup", notes: "" }
            ],
            cookingInstructions: [
                "Layer noodles, cheese, spinach, and sauce",
                "Bake until bubbly"
            ]
        },
        {
            name: "Dairy-Free Chickpea Stew",
            mealType: "dinner",
            calories: 370,
            protein: 12,
            carbs: 55,
            fat: 9,
            price: 6.40,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Chickpeas", quantity: "1 cup", notes: "Canned, drained" },
                { item: "Tomato", quantity: "1/2 cup", notes: "Diced" },
                { item: "Carrot", quantity: "1/2 cup", notes: "Diced" },
                { item: "Spinach", quantity: "1 cup", notes: "Fresh" }
            ],
            cookingInstructions: [
                "Simmer all ingredients until thickened",
                "Serve hot"
            ]
        },
        {
            name: "Gluten-Free Chicken Stir Fry",
            mealType: "dinner",
            calories: 410,
            protein: 28,
            carbs: 35,
            fat: 14,
            price: 8.80,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: false,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Chicken Breast", quantity: "100g", notes: "Sliced" },
                { item: "Bell Pepper", quantity: "1/2 cup", notes: "Sliced" },
                { item: "Broccoli", quantity: "1/2 cup", notes: "Florets" },
                { item: "Gluten-Free Soy Sauce", quantity: "1 tbsp", notes: "" }
            ],
            cookingInstructions: [
                "Stir fry chicken and vegetables",
                "Add soy sauce and serve"
            ]
        },
        {
            name: "Regular Beef Stew",
            mealType: "dinner",
            calories: 520,
            protein: 32,
            carbs: 40,
            fat: 22,
            price: 10.50,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: false,
                dairyFree: false,
                glutenFree: false,
                keto: false
            },
            groceryList: [
                { item: "Beef", quantity: "120g", notes: "Cubed" },
                { item: "Potato", quantity: "1/2 cup", notes: "Diced" },
                { item: "Carrot", quantity: "1/2 cup", notes: "Diced" },
                { item: "Onion", quantity: "1/4 cup", notes: "Diced" }
            ],
            cookingInstructions: [
                "Simmer beef and vegetables until tender",
                "Serve hot"
            ]
        },
        {
            name: "Dairy-Free Vegetable Curry",
            mealType: "dinner",
            calories: 390,
            protein: 10,
            carbs: 60,
            fat: 12,
            price: 7.30,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Mixed Vegetables", quantity: "1 cup", notes: "Chopped" },
                { item: "Coconut Milk", quantity: "1/2 cup", notes: "" },
                { item: "Curry Powder", quantity: "1 tbsp", notes: "" },
                { item: "Rice", quantity: "1/2 cup", notes: "Cooked" }
            ],
            cookingInstructions: [
                "Cook vegetables with curry powder and coconut milk",
                "Serve over rice"
            ]
        },
        // --- SNACK ITEMS (Expanded) ---
        {
            name: "Vegan Energy Balls",
            mealType: "snack",
            calories: 120,
            protein: 3,
            carbs: 18,
            fat: 5,
            price: 2.20,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Oats", quantity: "1/2 cup", notes: "Gluten-free if needed" },
                { item: "Peanut Butter", quantity: "2 tbsp", notes: "" },
                { item: "Maple Syrup", quantity: "1 tbsp", notes: "" },
                { item: "Cocoa Powder", quantity: "1 tbsp", notes: "" }
            ],
            cookingInstructions: [
                "Mix all ingredients, roll into balls, chill before serving"
            ]
        },
        {
            name: "Keto Cheese Crisps",
            mealType: "snack",
            calories: 150,
            protein: 9,
            carbs: 1,
            fat: 12,
            price: 2.80,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: false,
                glutenFree: true,
                keto: true
            },
            groceryList: [
                { item: "Cheese", quantity: "1/2 cup", notes: "Shredded" }
            ],
            cookingInstructions: [
                "Bake cheese in small piles until crispy"
            ]
        },
        {
            name: "Vegetarian Fruit Parfait",
            mealType: "snack",
            calories: 180,
            protein: 6,
            carbs: 32,
            fat: 4,
            price: 3.00,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: false,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Yogurt", quantity: "1/2 cup", notes: "" },
                { item: "Mixed Fruit", quantity: "1/2 cup", notes: "" },
                { item: "Granola", quantity: "2 tbsp", notes: "Gluten-free if needed" }
            ],
            cookingInstructions: [
                "Layer yogurt, fruit, and granola in a cup"
            ]
        },
        {
            name: "Dairy-Free Apple Chips",
            mealType: "snack",
            calories: 90,
            protein: 0,
            carbs: 24,
            fat: 0,
            price: 2.10,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Apple", quantity: "1", notes: "Sliced thin" },
                { item: "Cinnamon", quantity: "1/2 tsp", notes: "" }
            ],
            cookingInstructions: [
                "Bake apple slices with cinnamon until crisp"
            ]
        },
        {
            name: "Gluten-Free Nut Bars",
            mealType: "snack",
            calories: 160,
            protein: 4,
            carbs: 18,
            fat: 8,
            price: 2.90,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Mixed Nuts", quantity: "1/4 cup", notes: "" },
                { item: "Honey", quantity: "1 tbsp", notes: "" },
                { item: "Oats", quantity: "1/4 cup", notes: "Gluten-free if needed" }
            ],
            cookingInstructions: [
                "Mix and bake until set, cut into bars"
            ]
        },
        {
            name: "Regular Crackers & Cheese",
            mealType: "snack",
            calories: 210,
            protein: 7,
            carbs: 24,
            fat: 10,
            price: 3.20,
            dietaryRestrictions: {
                vegan: false,
                vegetarian: true,
                dairyFree: false,
                glutenFree: false,
                keto: false
            },
            groceryList: [
                { item: "Crackers", quantity: "6", notes: "" },
                { item: "Cheese", quantity: "2 slices", notes: "" }
            ],
            cookingInstructions: [
                "Serve crackers with cheese"
            ]
        },
        {
            name: "Dairy-Free Trail Mix",
            mealType: "snack",
            calories: 140,
            protein: 3,
            carbs: 16,
            fat: 7,
            price: 2.60,
            dietaryRestrictions: {
                vegan: true,
                vegetarian: true,
                dairyFree: true,
                glutenFree: true,
                keto: false
            },
            groceryList: [
                { item: "Raisins", quantity: "2 tbsp", notes: "" },
                { item: "Pumpkin Seeds", quantity: "2 tbsp", notes: "" },
                { item: "Sunflower Seeds", quantity: "2 tbsp", notes: "" }
            ],
            cookingInstructions: [
                "Mix all ingredients and serve"
            ]
        }
    ],
    
    // Diet type constraints - what percentage of macros should be for each diet
    dietTypeConstraints: {
        regular: {
            protein: 0.25, // 25% of calories from protein
            carbs: 0.50,   // 50% of calories from carbs
            fat: 0.25      // 25% of calories from fat
        },
        keto: {
            protein: 0.20, // 20% of calories from protein
            carbs: 0.05,   // 5% of calories from carbs
            fat: 0.75      // 75% of calories from fat
        },
        vegan: {
            protein: 0.20, // 20% of calories from protein
            carbs: 0.55,   // 55% of calories from carbs
            fat: 0.25      // 25% of calories from fat
        },
        vegetarian: {
            protein: 0.20, // 20% of calories from protein
            carbs: 0.55,   // 55% of calories from carbs
            fat: 0.25      // 25% of calories from fat
        },
        "dairy-free": {
            protein: 0.25, // 25% of calories from protein
            carbs: 0.50,   // 50% of calories from carbs
            fat: 0.25      // 25% of calories from fat
        },
        "gluten-free": {
            protein: 0.25, // 25% of calories from protein
            carbs: 0.45,   // 45% of calories from carbs
            fat: 0.30      // 30% of calories from fat
        }
    },
    
    // Get foods filtered by meal type and dietary restriction
    getFilteredFoods: function(mealType, dietType) {
        return this.foods.filter(food => {
            // Filter by meal type
            if (food.mealType !== mealType) return false;
            
            // Filter by dietary restrictions
            switch(dietType) {
                case 'vegan':
                    return food.dietaryRestrictions.vegan;
                case 'vegetarian':
                    return food.dietaryRestrictions.vegetarian;
                case 'dairy-free':
                    return food.dietaryRestrictions.dairyFree;
                case 'gluten-free':
                    return food.dietaryRestrictions.glutenFree;
                case 'keto':
                    return food.dietaryRestrictions.keto;
                case 'regular':
                default:
                    return true; // No restrictions for regular diet
            }
        });
    },
    
    // Get diet type constraints
    getDietConstraints: function(dietType) {
        return this.dietTypeConstraints[dietType] || this.dietTypeConstraints.regular;
    },
    
    // Helper method to calculate days array based on selected duration
    getDaysForDuration: function(duration) {
        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        return days.slice(0, duration);
    }
};

// Export the food database
window.FoodDB = FoodDB;
