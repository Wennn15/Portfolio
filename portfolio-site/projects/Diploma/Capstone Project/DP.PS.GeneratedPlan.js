/*
Programmer Name : Siew Zhen Lynn (TP076386), Sim Tian (TP077056)
Program Name    : DP.PS.GeneratedPlan.js
Description     : Javascript that Generate Meals for Members
First Written on: Sunday, 15-June-2025
Edited on: Sunday, 22-June-2025
*/

document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const loadingIndicator = document.getElementById('loading-indicator');
    const mealPlanContainer = document.getElementById('meal-plan-container');
    const daysTabsContainer = document.getElementById('days-tabs');
    const daysContentContainer = document.getElementById('days-content');
    const prevDayBtn = document.getElementById('prev-day');
    const nextDayBtn = document.getElementById('next-day');
    
    // Summary elements
    const dietTypeEl = document.getElementById('diet-type');
    const dailyCaloriesEl = document.getElementById('daily-calories');
    const dailyBudgetEl = document.getElementById('daily-budget');
    const planDurationEl = document.getElementById('plan-duration');
    const dailyProteinEl = document.getElementById('daily-protein');
    const dailyCarbsEl = document.getElementById('daily-carbs');
    const dailyFatEl = document.getElementById('daily-fat');
    
    // Store current user preferences and meal plan
    let currentUserPreferences = {};
    let currentMealPlan = {};
    let currentActiveDay = 1;
    
    // Initialize the page
    init();
    
    // Main initialization function
    function init() {
        // Load user preferences from localStorage
        loadUserPreferences();
        
        // Update summary information
        updateSummaryInfo();
        
        // Generate the meal plan
        generatePlan();
        
        // Set up button event handlers
        setupButtonHandlers();
    }
    
    // Load user preferences from localStorage
    function loadUserPreferences() {
        try {
            // Load all required preferences
            const planType = localStorage.getItem('ps_planType');
            const height = localStorage.getItem('ps_height');
            const weight = localStorage.getItem('ps_weight');
            const age = localStorage.getItem('ps_age');
            const gender = localStorage.getItem('ps_gender');
            const activity = localStorage.getItem('ps_activity');
            const goal = localStorage.getItem('ps_goal');
            const duration = localStorage.getItem('ps_duration');
            const budget = localStorage.getItem('ps_budget');
            
            // Calculate recommended daily calories based on user information
            const bmr = calculateBMR(height, weight, age, gender);
            const tdee = calculateTDEE(bmr, activity);
            const goalCalories = calculateGoalCalories(tdee, goal);
            
            // Calculate macros based on the diet type and calories
            const dietConstraints = FoodDB.getDietConstraints(planType);
            const protein = Math.round(goalCalories * dietConstraints.protein / 4); // 4 calories per gram of protein
            const carbs = Math.round(goalCalories * dietConstraints.carbs / 4);     // 4 calories per gram of carbs
            const fat = Math.round(goalCalories * dietConstraints.fat / 9);         // 9 calories per gram of fat
            
            // Store all preferences in the current state
            currentUserPreferences = {
                planType: planType || 'regular',
                height: parseFloat(height) || 170,
                weight: parseFloat(weight) || 70,
                age: parseInt(age) || 30,
                gender: gender || 'male',
                activity: activity || 'moderate',
                goal: goal || 'maintain',
                duration: duration || '7',
                budget: parseFloat(budget) || 50,
                calories: Math.round(goalCalories),
                protein: protein,
                carbs: carbs,
                fat: fat
            };
            
            // Check if there's a saved meal plan
            const savedMealPlan = localStorage.getItem('generatedMealPlan');
            if (savedMealPlan) {
                currentMealPlan = JSON.parse(savedMealPlan);
            }
            
        } catch (error) {
            console.error('Error loading user preferences:', error);
            
            // Default values if loading fails
            currentUserPreferences = {
                planType: 'regular',
                height: 170,
                weight: 70,
                age: 30,
                gender: 'male',
                activity: 'moderate',
                goal: 'maintain',
                duration: '7',
                budget: 50,
                calories: 2000,
                protein: 125,
                carbs: 250,
                fat: 67
            };
        }
    }
    
    // Update plan summary information
    function updateSummaryInfo() {
        const dietTypeNames = {
            'regular': 'Regular Diet',
            'keto': 'Keto Diet',
            'vegan': 'Vegan Diet',
            'vegetarian': 'Vegetarian Diet',
            'pescatarian': 'Pescatarian Diet',
            'dairy-free': 'Dairy-Free Diet',
            'gluten-free': 'Gluten-Free Diet',
            'low-carb': 'Low Carb Diet',
            'home-cook': 'Simple Home Cooking'
        };
        
        const durationText = {
            '1': '1 Day',
            '3': '3 Days',
            '7': '7 Days'
        };
        
        // Update DOM elements with user preferences
        dietTypeEl.textContent = dietTypeNames[currentUserPreferences.planType] || currentUserPreferences.planType;
        dailyCaloriesEl.textContent = `${currentUserPreferences.calories} cal`;
        dailyBudgetEl.textContent = `$${currentUserPreferences.budget.toFixed(2)}`;
        planDurationEl.textContent = durationText[currentUserPreferences.duration] || `${currentUserPreferences.duration} Days`;
        dailyProteinEl.textContent = `${currentUserPreferences.protein}g`;
        dailyCarbsEl.textContent = `${currentUserPreferences.carbs}g`;
        dailyFatEl.textContent = `${currentUserPreferences.fat}g`;
    }
    
    // Set up button event handlers
    function setupButtonHandlers() {
        // Save plan button
        document.getElementById('save-plan-btn').addEventListener('click', function() {
            saveMealPlan();
        });
        
        // Regenerate button
        document.getElementById('regenerate-plan-btn').addEventListener('click', function() {
            generatePlan();
        });
        
        const printPlanButton = document.getElementById('print-plan-btn');
        if (printPlanButton) {
            printPlanButton.addEventListener('click', function() {
                exportToPDF();
            });
        }
        
        // Modal close buttons
        const closeButtons = document.querySelectorAll('.close-modal');
        closeButtons.forEach(button => {
            button.addEventListener('click', function() {
                const modalId = this.closest('.modal').id;
                document.getElementById(modalId).style.display = 'none';
            });
        });
        
        // Confirmation buttons in modals
        const confirmSaveButton = document.getElementById('confirm-save-btn');
        if (confirmSaveButton) {
            confirmSaveButton.addEventListener('click', function() {
                document.getElementById('save-modal').style.display = 'none';
            });
        }
        
        document.getElementById('confirm-grocery-notice-btn').addEventListener('click', function() {
            document.getElementById('grocery-notice-modal').style.display = 'none';
        });
        
        // Navigation buttons
        prevDayBtn.addEventListener('click', function() {
            if (currentActiveDay > 1) {
                selectDay(currentActiveDay - 1, parseInt(currentUserPreferences.duration));
            }
        });
        
        nextDayBtn.addEventListener('click', function() {
            if (currentActiveDay < parseInt(currentUserPreferences.duration)) {
                selectDay(currentActiveDay + 1, parseInt(currentUserPreferences.duration));
            }
        });
    }
    
    // Generate the meal plan
    function generatePlan() {
        loadingIndicator.style.display = 'block';

        daysTabsContainer.innerHTML = '';
        daysContentContainer.innerHTML = '';

        setTimeout(() => {
            try {
                const duration = parseInt(currentUserPreferences.duration) || 7;
                currentMealPlan = [];

                // ❗ Create one global set to avoid repeating meals across all days
                const globalUsedMeals = {
                    breakfast: new Set(),
                    lunch: new Set(),
                    dinner: new Set(),
                    snack: new Set()
                };

                for (let i = 0; i < duration; i++) {
                    const dailyPlan = PlanGenerator.generateDailyPlan(
                        currentUserPreferences.planType,
                        currentUserPreferences.calories,
                        currentUserPreferences.protein,
                        currentUserPreferences.carbs,
                        currentUserPreferences.fat,
                        currentUserPreferences.budget,
                        globalUsedMeals  // ✅ use same usedMeals across days
                    );

                    currentMealPlan.push(dailyPlan);
                }

                localStorage.setItem('generatedMealPlan', JSON.stringify(currentMealPlan));
                localStorage.setItem('generatedPlan', JSON.stringify(currentMealPlan));
                window.generatedPlan = currentMealPlan;
                renderTabbedMealPlan();
                loadingIndicator.style.display = 'none';

            } catch (error) {
                console.error('Error generating meal plan:', error);
                loadingIndicator.style.display = 'none';
                alert('Error generating meal plan. Please try again.');
            }
        }, 500);
    }
    
    // Render the meal plan with tabbed interface
    function renderTabbedMealPlan() {
        // Get the days from the meal plan
        const days = Object.keys(currentMealPlan);
        const numberOfDays = days.length;
        
        // Create tabs for each day
        days.forEach((day, index) => {
            const dayNumber = index + 1;
            const dayName = day.charAt(0).toUpperCase() + day.slice(1);
            
            // Create tab
            const tab = document.createElement('div');
            tab.className = `day-tab ${dayNumber === 1 ? 'active' : ''}`;
            tab.setAttribute('data-day', dayNumber);
            tab.textContent = `Day ${dayNumber}: ${dayName}`;
            tab.addEventListener('click', () => selectDay(dayNumber, numberOfDays));
            
            daysTabsContainer.appendChild(tab);
            
            // Create content for this day
            const dayCard = document.createElement('div');
            dayCard.className = `day-card ${dayNumber === 1 ? 'active' : ''}`;
            dayCard.id = `day-${dayNumber}`;
            
            const mealContainer = document.createElement('div');
            mealContainer.className = 'meal-container';
            
            // Create sections for each meal type
            const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];
            mealTypes.forEach(mealType => {
                const mealFoods = currentMealPlan[day][mealType];
                renderMealSection(mealType, Array.isArray(mealFoods) ? mealFoods : [mealFoods], mealContainer, day);
            });
            
            dayCard.appendChild(mealContainer);
            daysContentContainer.appendChild(dayCard);
        });
        
        // Update navigation buttons
        updateNavigationButtons(1, numberOfDays);
    }
    
    // Select and display a specific day
    function selectDay(dayNumber, totalDays) {
        // Update current active day
        currentActiveDay = dayNumber;
        
        // Update tabs
        document.querySelectorAll('.day-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        const activeTab = document.querySelector(`.day-tab[data-day="${dayNumber}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
            // Scroll tab into view if needed
            activeTab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
        
        // Update content
        document.querySelectorAll('.day-card').forEach(content => {
            content.classList.remove('active');
        });
        
        const activeContent = document.getElementById(`day-${dayNumber}`);
        if (activeContent) {
            activeContent.classList.add('active');
        }
        
        // Update navigation buttons
        updateNavigationButtons(dayNumber, totalDays);
    }
    
    // Update navigation button states
    function updateNavigationButtons(currentDay, totalDays) {
        prevDayBtn.disabled = currentDay === 1;
        nextDayBtn.disabled = currentDay === totalDays;
    }
    
    // Show meal details in modal
    function showMealDetails(meal, title) {
        // Set modal title
        document.getElementById('modal-meal-title').textContent = title;
        
        // Update nutrition information
        document.getElementById('modal-calories').textContent = meal.calories + ' cal';
        document.getElementById('modal-fat').textContent = meal.fat + 'g';
        document.getElementById('modal-cholesterol').textContent = meal.cholesterol ? meal.cholesterol + 'mg' : '0mg';
        document.getElementById('modal-sodium').textContent = meal.sodium ? meal.sodium + 'mg' : '0mg';
        document.getElementById('modal-carbs').textContent = meal.carbs + 'g';
        document.getElementById('modal-protein').textContent = meal.protein + 'g';
        
        // Populate grocery list
        const groceryContainer = document.getElementById('modal-grocery');
        groceryContainer.innerHTML = '';
        
        if (meal.groceryList && meal.groceryList.length > 0) {
            meal.groceryList.forEach(item => {
                const groceryItem = document.createElement('li');
                groceryItem.className = 'grocery-item';
                groceryItem.innerHTML = `
                    <input type="checkbox" class="grocery-checkbox">
                    <span class="grocery-name">${item.item || item.name}</span>
                    <span class="grocery-quantity">${item.quantity}</span>
                `;
                groceryContainer.appendChild(groceryItem);
            });
        } else {
            groceryContainer.innerHTML = '<p>No grocery information available.</p>';
        }
        
        // Populate cooking instructions
        const instructionsContainer = document.getElementById('modal-instructions');
        instructionsContainer.innerHTML = '';
        
        if (meal.cookingInstructions && meal.cookingInstructions.length > 0) {
            meal.cookingInstructions.forEach(instruction => {
                const instructionItem = document.createElement('li');
                instructionItem.className = 'cooking-step';
                instructionItem.textContent = instruction;
                instructionsContainer.appendChild(instructionItem);
            });
        } else {
            instructionsContainer.innerHTML = '<p>No cooking instructions available.</p>';
        }
        
        // Show the modal
        document.getElementById('details-modal').style.display = 'block';
    }
    
    // Show swap modal with alternatives
    function showSwapModal(day, mealType, currentFood) {
        // Set modal title
        document.getElementById('swap-modal-title').textContent = `Swap ${currentFood.name}`;
        
        // Clear previous alternatives
        const alternativesContainer = document.getElementById('food-alternatives');
        alternativesContainer.innerHTML = '';
        
        // Calculate target nutritional values for this meal
        const mealDistribution = {
            breakfast: 0.25,
            lunch: 0.30,
            dinner: 0.30,
            snack: 0.15
        };
        
        const targetCalories = currentUserPreferences.calories * mealDistribution[mealType];
        const targetProtein = currentUserPreferences.protein * mealDistribution[mealType];
        const targetCarbs = currentUserPreferences.carbs * mealDistribution[mealType];
        const targetFat = currentUserPreferences.fat * mealDistribution[mealType];
        const mealBudget = currentUserPreferences.budget * mealDistribution[mealType];
        
        // Get alternatives
        const alternatives = FoodSwapper.findAlternatives(
            currentFood,
            mealType,
            currentUserPreferences.planType,
            mealBudget,
            targetCalories,
            targetProtein,
            targetCarbs,
            targetFat
        );
        
        if (alternatives.length === 0) {
            const noAlternativesMsg = document.createElement('p');
            noAlternativesMsg.textContent = 'No suitable alternatives found for this meal.';
            noAlternativesMsg.style.textAlign = 'center';
            noAlternativesMsg.style.padding = '20px';
            noAlternativesMsg.style.color = '#8c7851';
            alternativesContainer.appendChild(noAlternativesMsg);
        } else {
            // Calculate daily totals for impact calculation
            const dailyTotals = {
                calories: currentMealPlan[day].totalCalories,
                protein: currentMealPlan[day].breakfast.protein + 
                        currentMealPlan[day].lunch.protein + 
                        currentMealPlan[day].dinner.protein + 
                        currentMealPlan[day].snack.protein,
                carbs: currentMealPlan[day].breakfast.carbs + 
                       currentMealPlan[day].lunch.carbs + 
                       currentMealPlan[day].dinner.carbs + 
                       currentMealPlan[day].snack.carbs,
                fat: currentMealPlan[day].breakfast.fat + 
                     currentMealPlan[day].lunch.fat + 
                     currentMealPlan[day].dinner.fat + 
                     currentMealPlan[day].snack.fat,
                price: currentMealPlan[day].totalPrice
            };
            
            // Create alternative cards
            alternatives.forEach(food => {
                // Calculate swap impact
                const impact = FoodSwapper.calculateSwapImpact(currentFood, food, dailyTotals);
                
                // Create alternative card
                const alternativeCard = document.createElement('div');
                alternativeCard.className = 'alternative-card';
                
                // Helper function to get color based on percentage change
                const getChangeClass = (percentChange) => {
                    if (percentChange > 5) return 'negative-change';
                    if (percentChange < -5) return 'positive-change';
                    return 'neutral-change';
                };
                
                // Helper function to get sign for percentage change
                const getChangeSign = (value) => {
                    return value > 0 ? '+' : '';
                };
                
                alternativeCard.innerHTML = `
                    <div class="alternative-header">
                        <h4>${food.name}</h4>
                    </div>
                    <div class="alternative-details">
                        <div class="alternative-nutrition">
                            <div class="nutrition-item">
                                <span>Calories:</span>
                                <span>${food.calories} cal</span>
                                <span class="${getChangeClass(impact.percentChanges.calories)}">
                                    (${getChangeSign(impact.differences.calories)}${impact.differences.calories} cal)
                                </span>
                            </div>
                            <div class="nutrition-item">
                                <span>Protein:</span>
                                <span>${food.protein}g</span>
                                <span class="${getChangeClass(impact.percentChanges.protein)}">
                                    (${getChangeSign(impact.differences.protein)}${impact.differences.protein}g)
                                </span>
                            </div>
                            <div class="nutrition-item">
                                <span>Carbs:</span>
                                <span>${food.carbs}g</span>
                                <span class="${getChangeClass(impact.percentChanges.carbs)}">
                                    (${getChangeSign(impact.differences.carbs)}${impact.differences.carbs}g)
                                </span>
                            </div>
                            <div class="nutrition-item">
                                <span>Fat:</span>
                                <span>${food.fat}g</span>
                                <span class="${getChangeClass(impact.percentChanges.fat)}">
                                    (${getChangeSign(impact.differences.fat)}${impact.differences.fat}g)
                                </span>
                            </div>
                        </div>
                        <div class="alternative-price">
                            <span>Price:</span>
                            <span>$${food.price.toFixed(2)}</span>
                            <span class="${getChangeClass(impact.percentChanges.price)}">
                                (${getChangeSign(impact.differences.price)}$${impact.differences.price.toFixed(2)})
                            </span>
                        </div>
                    </div>
                    <div class="alternative-actions">
                        <button class="btn-select-alternative" data-day="${day}" data-meal-type="${mealType}" data-food-index="${alternatives.indexOf(food)}">
                            Select
                        </button>
                        <button class="btn-view-details">
                            View Details
                        </button>
                    </div>
                `;
                
                alternativesContainer.appendChild(alternativeCard);
                
                // Add event listener to view details button
                const viewDetailsBtn = alternativeCard.querySelector('.btn-view-details');
                viewDetailsBtn.addEventListener('click', () => {
                    // Hide swap modal
                    document.getElementById('swap-modal').style.display = 'none';
                    
                    // Show meal details
                    showMealDetails(food, food.name);
                });
                
                // Add event listener to select button
                const selectBtn = alternativeCard.querySelector('.btn-select-alternative');
                selectBtn.addEventListener('click', function() {
                    const foodIndex = parseInt(this.dataset.foodIndex);
                    const selectedFood = alternatives[foodIndex];
                    
                    // Swap the food in the meal plan
                    currentMealPlan = FoodSwapper.swapFood(
                        currentMealPlan, 
                        day, 
                        mealType, 
                        currentFood.name, 
                        selectedFood
                    );
                    
                    // Save updated meal plan to localStorage
                    localStorage.setItem('generatedMealPlan', JSON.stringify(currentMealPlan));
                    
                    // Close the swap modal
                    document.getElementById('swap-modal').style.display = 'none';
                    
                    // Re-render the meal plan
                    daysTabsContainer.innerHTML = '';
                    daysContentContainer.innerHTML = '';
                    renderTabbedMealPlan();
                });
            });
        }
        
        // Show the modal
        document.getElementById('swap-modal').style.display = 'block';
    }
    
    // Render meal section
    function renderMealSection(mealType, foods, container, day) {
        const mealTitle = mealType.charAt(0).toUpperCase() + mealType.slice(1);
        
        // Set appropriate icon for meal type
        let mealIcon;
        switch(mealType.toLowerCase()) {
            case 'breakfast':
                mealIcon = 'fa-coffee';
                break;
            case 'lunch':
                mealIcon = 'fa-utensils';
                break;
            case 'dinner':
                mealIcon = 'fa-moon';
                break;
            case 'snack':
                mealIcon = 'fa-apple-alt';
                break;
            default:
                mealIcon = 'fa-utensils';
        }
        
        const meal = document.createElement('div');
        meal.className = 'meal';
        meal.dataset.day = day;
        meal.dataset.mealType = mealType;

        const mealLeft = document.createElement('div');
        mealLeft.className = 'meal-left';

        const mealIconDiv = document.createElement('div');
        mealIconDiv.className = 'meal-icon';
        mealIconDiv.innerHTML = `<i class="fas ${mealIcon}"></i>`;

        const mealContent = document.createElement('div');
        mealContent.className = 'meal-content';

        const mealTitleDiv = document.createElement('div');
        mealTitleDiv.className = 'meal-title';
        mealTitleDiv.textContent = mealTitle;

        const mealItems = document.createElement('div');
        mealItems.className = 'meal-items';

        // Create meal items
        foods.forEach(food => {
            const mealItem = document.createElement('div');
            mealItem.className = 'meal-item';
            mealItem.textContent = food.name;
            mealItems.appendChild(mealItem);
        });

        // Calculate total calories and price
        const totalCalories = foods.reduce((sum, food) => sum + food.calories, 0);
        const totalPrice = foods.reduce((sum, food) => sum + food.price, 0);

        const mealInfo = document.createElement('div');
        mealInfo.className = 'meal-info';
        mealInfo.innerHTML = `
            <span><i class="fas fa-fire"></i> ${totalCalories} calories</span>
            <span><i class="fas fa-dollar-sign"></i> $${totalPrice.toFixed(2)}</span>
        `;

        const mealActions = document.createElement('div');
        mealActions.className = 'meal-actions';
        
        // Create Details button
        const detailsButton = document.createElement('button');
        detailsButton.className = 'btn-details';
        detailsButton.innerHTML = '<i class="fas fa-info-circle"></i> Details';
        detailsButton.addEventListener('click', () => {
            // Call showMealDetails with the first food item for now
            showMealDetails(foods[0], mealTitle);
        });
        
        // Create Swap button
        const swapButton = document.createElement('button');
        swapButton.className = 'btn-swap';
        swapButton.innerHTML = '<i class="fas fa-sync-alt"></i> Swap';
        
        // Add event listener to swap button
        swapButton.addEventListener('click', () => {
            // Show swap modal with alternatives
            showSwapModal(day, mealType, foods[0]);
        });
        
        mealActions.appendChild(detailsButton);
        mealActions.appendChild(swapButton);

        mealContent.appendChild(mealTitleDiv);
        mealContent.appendChild(mealItems);
        mealContent.appendChild(mealInfo);

        mealLeft.appendChild(mealIconDiv);
        mealLeft.appendChild(mealContent);

        meal.appendChild(mealLeft);
        meal.appendChild(mealActions);

        container.appendChild(meal);
    }
    
    // Save the meal plan
    function saveMealPlan() {
        // Save the meal plan to localStorage
        localStorage.setItem('generatedMealPlan', JSON.stringify(currentMealPlan));
    }
    
    // Export meal plan as PDF
    function exportToPDF() {
        // In a real application, this would generate a PDF using jsPDF
        alert('PDF export functionality would generate a downloadable meal plan. This feature is not fully implemented in the demo.');
    }
    
    // Helper functions for calorie and macro calculations
    function calculateBMR(height, weight, age, gender) {
        height = parseFloat(height);
        weight = parseFloat(weight);
        age = parseInt(age);
        
        // Mifflin-St Jeor Equation:
        if (gender === 'male') {
            return (10 * weight) + (6.25 * height) - (5 * age) + 5;
        } else {
            return (10 * weight) + (6.25 * height) - (5 * age) - 161;
        }
    }
    
    function calculateTDEE(bmr, activityLevel) {
        const activityMultipliers = {
            'sedentary': 1.2,
            'light': 1.375,
            'moderate': 1.55,
            'very': 1.725,
            'extra': 1.9
        };
        
        const multiplier = activityMultipliers[activityLevel] || 1.55;
        return bmr * multiplier;
    }
    
    function calculateGoalCalories(tdee, goal) {
        const goalMultipliers = {
            'lose': 0.8,    // 20% deficit for weight loss
            'maintain': 1,  // Maintenance
            'gain': 1.15    // 15% surplus for weight gain
        };
        
        const multiplier = goalMultipliers[goal] || 1;
        return tdee * multiplier;
    }
}); 
