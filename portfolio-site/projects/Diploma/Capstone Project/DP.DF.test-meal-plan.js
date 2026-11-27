<!--
Programmer Name : Siew Zhen Lynn (TP076386), Sim Tian (TP077056)
Program Name    : DP.DF.test-meal-plan.js
Description     : Diet Plans
First Written on: Sunday, 22-June-2025
-->
    
// Test script for meal plan display
document.addEventListener('DOMContentLoaded', function() {
    console.log("TEST SCRIPT: DOM loaded, running meal plan test...");
    
    // Check if mealPlans is defined
    if (window.mealPlans) {
        console.log("TEST SCRIPT: mealPlans is defined with plans:", Object.keys(window.mealPlans));
        
        // Check if regular plan exists
        if (window.mealPlans.regular) {
            console.log("TEST SCRIPT: regular plan exists with days:", Object.keys(window.mealPlans.regular));
            
            // Check if monday exists in regular plan
            if (window.mealPlans.regular.monday) {
                console.log("TEST SCRIPT: monday exists in regular plan with meals:", Object.keys(window.mealPlans.regular.monday));
                
                // Check breakfast data
                const breakfast = window.mealPlans.regular.monday.breakfast;
                if (breakfast) {
                    console.log("TEST SCRIPT: breakfast data:", breakfast);
                } else {
                    console.error("TEST SCRIPT: breakfast data not found!");
                }
            } else {
                console.error("TEST SCRIPT: monday not found in regular plan!");
            }
        } else {
            console.error("TEST SCRIPT: regular plan not found!");
        }
    } else {
        console.error("TEST SCRIPT: mealPlans is not defined!");
    }
    
    // Wait a moment for everything to initialize
    setTimeout(function() {
        console.log("TEST SCRIPT: Testing meal plan display for regular Monday...");
        
        // Check if updateMeals function exists
        if (typeof window.updateMeals === 'function') {
            console.log("TEST SCRIPT: updateMeals function exists, calling it...");
            window.updateMeals('regular', 'monday');
        } else {
            console.error("TEST SCRIPT: updateMeals function not found!");
        }
        
        // Check if meal elements exist
        const mealElements = document.querySelectorAll('.meal');
        console.log("TEST SCRIPT: Found", mealElements.length, "meal elements");
        
        // Check if meal items are being displayed
        const mealItems = document.querySelectorAll('.meal-item');
        console.log("TEST SCRIPT: Found", mealItems.length, "meal items");
        if (mealItems.length === 0) {
            console.error("TEST SCRIPT: No meal items found, check the updateMeals function!");
        } else {
            console.log("TEST SCRIPT: Meal items:", Array.from(mealItems).map(item => item.textContent));
        }
    }, 2000);
}); 
