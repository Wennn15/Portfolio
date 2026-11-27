/*
Programmer Name : Siew Zhen Lynn (TP076386)
Program Name    : DP.PS.FoodSwapper.js
Description     : Food Swapping Functionality 
First Written on: Sunday, 15-June-2025
*/

// Make sure FoodDB is loaded
if (typeof window.FoodDB === 'undefined') {
    console.error('Food Database (FoodDB) not loaded. Please load DP.PS.FoodDB.js first.');
}

const FoodSwapper = {
    // Find alternative foods based on meal type and diet type
    findAlternatives: function(currentFood, mealType, dietType, budget, targetCalories, targetProtein, targetCarbs, targetFat) {
        // Get all foods that match the meal type and diet type
        const availableFoods = FoodDB.getFilteredFoods(mealType, dietType);
        
        // Filter out the current food
        const alternatives = availableFoods.filter(food => food.name !== currentFood.name);
        
        if (alternatives.length === 0) {
            console.warn(`No alternative foods found for ${currentFood.name}`);
            return [];
        }
        
        // Calculate a score for each alternative based on similarity to current food
        // and how well it matches the nutritional targets
        const scoredAlternatives = alternatives.map(food => {
            // Skip if price exceeds budget
            if (food.price > budget) {
                return { food, score: -Infinity };
            }
            
            // Calculate similarity to current food's nutritional profile
            const calorieDeviation = Math.abs(food.calories - currentFood.calories) / currentFood.calories;
            const proteinDeviation = Math.abs(food.protein - currentFood.protein) / (currentFood.protein || 1);
            const carbsDeviation = Math.abs(food.carbs - currentFood.carbs) / (currentFood.carbs || 1);
            const fatDeviation = Math.abs(food.fat - currentFood.fat) / (currentFood.fat || 1);
            
            // Calculate deviation from target nutritional values
            const targetCalorieDeviation = Math.abs(food.calories - targetCalories) / targetCalories;
            const targetProteinDeviation = Math.abs(food.protein - targetProtein) / (targetProtein || 1);
            const targetCarbsDeviation = Math.abs(food.carbs - targetCarbs) / (targetCarbs || 1);
            const targetFatDeviation = Math.abs(food.fat - targetFat) / (targetFat || 1);
            
            // Calculate price similarity (higher is better)
            const priceSimilarity = 1 - Math.abs(food.price - currentFood.price) / currentFood.price;
            
            // Calculate total score (lower is better)
            // We prioritize matching the nutritional profile of the current food
            // while also considering the target nutritional values
            const score = 
                (calorieDeviation * 0.3) + 
                (proteinDeviation * 0.15) + 
                (carbsDeviation * 0.15) + 
                (fatDeviation * 0.15) + 
                (targetCalorieDeviation * 0.1) + 
                (targetProteinDeviation * 0.05) + 
                (targetCarbsDeviation * 0.05) + 
                (targetFatDeviation * 0.05) - 
                (priceSimilarity * 0.1); // Subtract price similarity (higher similarity is better)
            
            return { food, score };
        });
        
        // Sort alternatives by score (lower is better)
        scoredAlternatives.sort((a, b) => a.score - b.score);
        
        // Return top alternatives (excluding those with -Infinity score)
        return scoredAlternatives
            .filter(item => item.score !== -Infinity)
            .slice(0, 5) // Return top 5 alternatives
            .map(item => item.food);
    },
    
    // Calculate the impact of swapping a food item on daily nutritional totals
    calculateSwapImpact: function(currentFood, newFood, dailyTotals) {
        // Calculate differences
        const caloriesDiff = newFood.calories - currentFood.calories;
        const proteinDiff = newFood.protein - currentFood.protein;
        const carbsDiff = newFood.carbs - currentFood.carbs;
        const fatDiff = newFood.fat - currentFood.fat;
        const priceDiff = newFood.price - currentFood.price;
        
        // Calculate new totals
        const newTotals = {
            calories: dailyTotals.calories + caloriesDiff,
            protein: dailyTotals.protein + proteinDiff,
            carbs: dailyTotals.carbs + carbsDiff,
            fat: dailyTotals.fat + fatDiff,
            price: dailyTotals.price + priceDiff
        };
        
        // Calculate percentage changes
        const percentChanges = {
            calories: (caloriesDiff / dailyTotals.calories) * 100,
            protein: (proteinDiff / dailyTotals.protein) * 100,
            carbs: (carbsDiff / dailyTotals.carbs) * 100,
            fat: (fatDiff / dailyTotals.fat) * 100,
            price: (priceDiff / dailyTotals.price) * 100
        };
        
        return {
            currentTotals: dailyTotals,
            newTotals: newTotals,
            differences: {
                calories: caloriesDiff,
                protein: proteinDiff,
                carbs: carbsDiff,
                fat: fatDiff,
                price: priceDiff
            },
            percentChanges: percentChanges
        };
    },
    
    // Swap a food item in the meal plan
    swapFood: function(mealPlan, day, mealType, currentFoodName, newFood) {
        // Make a deep copy of the meal plan to avoid modifying the original
        const updatedMealPlan = JSON.parse(JSON.stringify(mealPlan));
        
        // Replace the food item
        updatedMealPlan[day][mealType] = {
            name: newFood.name,
            calories: newFood.calories,
            protein: newFood.protein,
            carbs: newFood.carbs,
            fat: newFood.fat,
            price: newFood.price,
            groceryList: newFood.groceryList,
            cookingInstructions: newFood.cookingInstructions
        };
        
        // Recalculate daily totals
        updatedMealPlan[day].totalCalories = 
            updatedMealPlan[day].breakfast.calories + 
            updatedMealPlan[day].lunch.calories + 
            updatedMealPlan[day].dinner.calories + 
            updatedMealPlan[day].snack.calories;
            
        updatedMealPlan[day].totalPrice = 
            updatedMealPlan[day].breakfast.price + 
            updatedMealPlan[day].lunch.price + 
            updatedMealPlan[day].dinner.price + 
            updatedMealPlan[day].snack.price;
        
        return updatedMealPlan;
    }
};

// Export the food swapper
window.FoodSwapper = FoodSwapper; 
