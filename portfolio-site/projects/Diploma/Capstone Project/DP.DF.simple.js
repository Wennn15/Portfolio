/*
Programmer Name : Siew Zhen Lynn (TP076386), Sim Tian (TP077056)
Program Name    : DP.DF.simple.js
Description     : Diet Plans
First Written on: Sunday, 22-June-2025
*/

document.addEventListener('DOMContentLoaded', function() {
    const planCards = document.querySelectorAll('.plan-card');
    const mealPlanSection = document.getElementById('meal-plan-section');
    const planInstructions = document.getElementById('plan-instructions');
    
    console.log(`Found ${planCards.length} plan cards`);
    
    // Make sure no plan card is active by default
    const allPlanCards = document.querySelectorAll('.plan-card');
    allPlanCards.forEach(card => {
        card.classList.remove('active');
    });

    // Hide meal plan section and show instructions by default
    if (mealPlanSection) {
        mealPlanSection.style.display = 'none';
        mealPlanSection.style.opacity = '0';
        console.log('Set meal plan section to hidden by default');
    } else {
        console.error('Could not find meal plan section!');
    }
    
    if (planInstructions) {
        planInstructions.style.display = 'block';
        console.log('Set instructions to visible by default');
    } else {
        console.error('Could not find plan instructions!');
    }
    
    // Add click handlers to day tabs
    const dayTabs = document.querySelectorAll('.day-tab');
    dayTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Skip if already active
            if (this.classList.contains('active')) return;
            
            // Update active state
            dayTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Get current plan type
            const currentPlanType = document.querySelector('.plan-card.active')?.dataset.plan;
            
            // Only proceed if a plan is selected
            if (currentPlanType) {
                const day = this.dataset.day;
                console.log(`Day tab clicked: ${day} for plan ${currentPlanType}`);
                
                // Update meals for the selected day and plan
                if (typeof window.updateMeals === 'function') {
                    window.updateMeals(currentPlanType, day);
                    
                    // Fix detail buttons
                    if (typeof window.fixDetailButtons === 'function') {
                        window.fixDetailButtons(currentPlanType, day);
                    }
                }
            }
        });
    });
    
    // Add click handlers to each plan card
    planCards.forEach(card => {
        console.log('Adding click handler to plan card:', card.dataset.plan);
        
        card.addEventListener('click', function() {
            const planType = this.dataset.plan;
            console.log('Plan card clicked:', planType);
            
            // Update active state
            planCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            // Set Monday as the active day when switching plans
            const dayTabElements = document.querySelectorAll('.day-tab');
            dayTabElements.forEach(tab => tab.classList.remove('active'));
            const mondayTab = document.querySelector('.day-tab[data-day="monday"]');
            if (mondayTab) mondayTab.classList.add('active');
            
            // Show meal plan section, hide instructions
            if (planInstructions) {
                planInstructions.style.opacity = '0';
                setTimeout(() => {
                    planInstructions.style.display = 'none';
                }, 300);
            }
            
            if (mealPlanSection) {
                mealPlanSection.style.display = 'block';
                setTimeout(() => {
                    mealPlanSection.style.opacity = '1';
                }, 10);
                
                // Update meals for Monday of the selected plan
                if (typeof window.updateMeals === 'function') {
                    // Make sure window.mealPlans is defined before calling updateMeals
                    if (window.mealPlans && window.mealPlans[planType]) {
                        console.log(`Updating meals for ${planType} plan on monday`);
                        window.updateMeals(planType, 'monday');
                        
                        // Fix detail buttons for the new plan/day
                        if (typeof window.fixDetailButtons === 'function') {
                            window.fixDetailButtons(planType, 'monday');
                        }
                    } else {
                        console.error(`Meal plan data not found for ${planType}`);
                    }
                } else {
                    console.error('updateMeals function not found');
                }
            }
            
            console.log('Plan card click handler executed');
        });
    });
    
});
