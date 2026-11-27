<!--
Programmer Name : Siew Zhen Lynn (TP076386), Sim Tian (TP077056)
Program Name    : DP.PS.step3.php
Description     : Personalized Diet Plan - Step 3 Your Personalized Plan
First Written on: Sunday, 15-June-2025
Edited on: Friday, 20-June-2025
-->
<?php
    session_start();

    if (!isset($_SESSION['usr_user_id'])) {
        echo "<script>
            alert(\"You must be logged in to access the homepage.\\nYou will be redirected to the login page.\");
            window.location.replace('login.html');
        </script>";
        exit;
    }
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Personalized Plan - RunTime Fitness</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <link rel="stylesheet" href="DP.css">
    <style>
        /* Back Button */
        .back-button {
            display: inline-flex;
            align-items: center;
            margin-bottom: 20px;
            color: #8D7151;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s;
        }

        .back-button:hover {
            color: #6a4819;
        }

        .back-button i {
            margin-right: 5px;
        }

        /* Plan Header */
        .plan-header {
            text-align: center;
            margin: 20px 0 30px;
        }

        .plan-header h1 {
            color: #6a4819;
            margin-bottom: 10px;
            font-size: 2rem;
        }

        /* Recommended Daily Values */
        .recommended-values {
            background-color: #f5efe3;
            border-radius: 10px;
            padding: 25px;
            margin: 40px 0;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .recommended-values h2 {
            font-size: 1.4rem;
            color: #6a4819;
            margin-bottom: 20px;
            text-align: center;
        }

        .nutrition-grid {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 15px;
            margin-top: 25px;
            margin-bottom: 25px;
        }

        .nutrition-item {
            flex: 1;
            min-width: 200px;
            background-color: #fff;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
        }

        .nutrition-label {
            font-size: 1rem;
            color: #8c7851;
            margin-bottom: 10px;
        }

        .nutrition-value {
            font-size: 1.8rem;
            font-weight: bold;
            color: #6a4819;
        }

        /* Plan Duration Options */
        .plan-duration-options {
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 20px;
            margin: 60px 0;
        }

        .duration-option {
            flex: 1;
            min-width: 150px;
            padding: 20px;
            background-color: #fff;
            border: 2px solid transparent;
            border-radius: 8px;
            text-align: center;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 2px 4px rgba(106, 72, 25, 0.1);
        }

        .duration-option:hover {
            background-color: #f9f6f0;
        }

        .duration-option.active {
            background-color: rgba(179, 139, 79, 0.1);
            border-color: #b38b4f;
        }

        .duration-option div:first-child {
            font-size: 1.2rem;
            font-weight: 600;
            color: #6a4819;
            margin-bottom: 5px;
        }

        .option-desc {
            font-size: 0.9rem;
            color: #8c7851;
        }

        /* Buttons */
        .button-container {
            margin-top: 40px;
            display: flex;
            justify-content: center;
        }

        .action-buttons {
            display: flex;
            gap: 15px;
        }

        .back-btn, .generate-btn, .save-btn, .export-btn {
            padding: 12px 25px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: 500;
            font-size: 1rem;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .back-btn {
            background-color: #f0e6d6;
            color: #6a4819;
        }

        .back-btn:hover {
            background-color: #e5d9c3;
        }

        .generate-btn, .save-btn {
            background-color: #8D7151;
            color: white;
        }

        .generate-btn:hover, .save-btn:hover {
            background-color: #6a4819;
            transform: translateY(-2px);
        }

        .export-btn {
            background-color: #fff;
            color: #6a4819;
            border: 1px solid #e0e0e0;
        }

        .export-btn:hover {
            background-color: #f5f0e2;
            transform: translateY(-2px);
        }

        .generate-btn i, .save-btn i, .export-btn i {
            font-size: 1rem;
        }

        /* Responsive */
        @media (max-width: 768px) {
            .plan-duration-options {
                flex-direction: column;
            }
            
            .duration-option {
                width: 100%;
            }
            
            .nutrition-grid {
                flex-direction: column;
            }
            
            .nutrition-item {
                width: 100%;
            }
            
            .button-container {
                flex-direction: column;
                gap: 15px;
            }
            
            .action-buttons {
                flex-direction: column;
                width: 100%;
            }
            
            .back-btn, .generate-btn, .save-btn, .export-btn {
                width: 100%;
                justify-content: center;
            }
        }

        .nutritionist-section {
            display: flex;
            align-items: center;
            gap: 18px;
            margin: 30px 0 20px 0;
        }
        .nutritionist-avatar {
            width: 90px;
            height: 90px;
            border-radius: 18px;
            overflow: hidden;
            background: #fff;
            box-shadow: 0 2px 8px rgba(106,72,25,0.10);
            animation: float 3s ease-in-out infinite;
            flex-shrink: 0;
            cursor: pointer;
            transition: box-shadow 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .nutritionist-avatar img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .nutritionist-avatar:hover {
            box-shadow: 0 6px 18px rgba(106,72,25,0.18);
        }
        @keyframes float {
            0% { transform: translateY(0);}
            50% { transform: translateY(-10px);}
            100% { transform: translateY(0);}
        }
        .nutritionist-bubble {
            background: #fff;
            border-radius: 18px 18px 18px 4px;
            box-shadow: 0 2px 8px rgba(106,72,25,0.08);
            padding: 18px 22px;
            font-size: 1.08rem;
            max-width: 600px;
            min-width: 320px;
            position: relative;
            margin-left: 0;
            margin-right: auto;
            transition: box-shadow 0.2s;
            cursor: pointer;
        }
        .nutritionist-bubble:before {
            content: '';
            position: absolute;
            left: -12px;
            bottom: 18px;
            border-width: 10px 12px 10px 0;
            border-style: solid;
            border-color: transparent #fff transparent transparent;
        }
        .nutritionist-bubble:hover {
            box-shadow: 0 6px 18px rgba(106,72,25,0.18);
        }
        @media (max-width: 700px) {
            .nutritionist-section { flex-direction: column; align-items: flex-start; }
            .nutritionist-avatar { width: 70px; height: 70px; }
            .nutritionist-bubble { font-size: 1rem; max-width: 95vw; }
        }
    </style>
</head>
<body>
    <header class="main-header">
        <nav class="main-nav">
            <ul>
                <li><a href="DP.MAIN.php">Home</a></li>
                <li><a href="DP.DF.Main.php">Diet Plans</a></li>
                <li><a href="DP.PS.step1.php">Nutrition Chatbot</a></li>
                <li><a href="DP.SP.PlansList.php">My Plans</a></li>
                <li><a href="workoutPlan.php">Workout Plans</a></li>
                <li><a href="viewProfile.php">Profile</a></li>
                <li><a href="logout.php">Logout</a></li>
            </ul>
        </nav>
    </header>
    <main class="container">
        <!-- Progress Bar -->
        <div class="progress-container">
            <div class="progress-bar">
                <div class="progress-bar-active" id="progress-active"></div>
                <div class="step completed">1</div>
                <div class="step completed">2</div>
                <div class="step active">3</div>
            </div>
        </div>

        <a href="DP.PS.step2.php" class="back-button">
            <i class="fas fa-arrow-left"></i> Back
        </a>

        <div class="plan-header">
            <h1>Step 3: Your Personalized Plan</h1>
        </div>

        <!-- Nutritionist Section -->
        <div class="nutritionist-section">
            <div class="nutritionist-avatar" id="nutritionist3">
                <img src="nutri.png" alt="Nutritionist">
            </div>
            <div class="nutritionist-bubble" id="nutritionist3-bubble">
                These are the nutrients your body needs every day.
            </div>
        </div>

        <section>
            <!-- Recommended Daily Values -->
            <div class="recommended-values">
                <h2>Your Recommended Daily Nutrients</h2>
                <div class="nutrition-grid">
                    <div class="nutrition-item">
                        <div class="nutrition-label">Calories</div>
                        <div class="nutrition-value" id="calories-display">1941 kcal</div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-label">Protein</div>
                        <div class="nutrition-value" id="protein-display">146g</div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-label">Carbs</div>
                        <div class="nutrition-value" id="carbs-display">243g</div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-label">Fat</div>
                        <div class="nutrition-value" id="fat-display">43g</div>
                    </div>
                </div>
            </div>

            <div class="plan-duration-options" aria-label="Meal plan duration">
                <button type="button" class="duration-option" data-duration="1">
                    <div>1 Day</div>
                    <div class="option-desc">A daily plan</div>
                </button>
                <button type="button" class="duration-option" data-duration="3">
                    <div>3 Days</div>
                    <div class="option-desc">A short plan</div>
                </button>
                <button type="button" class="duration-option active" data-duration="7">
                    <div>7 Days</div>
                    <div class="option-desc">A weekly plan</div>
                </button>
            </div>

            <div class="button-container">
                <button class="generate-btn" id="generate-plan-btn">
                    <i class="fas fa-utensils"></i> Generate Meal Plan
                </button>
            </div>
        </section>
    </main>

    <script src="DP.PS.FoodDB.js"></script>
    <script src="DP.PS.Generator.js"></script>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            document.getElementById('progress-active').style.width = '100%';

            const caloriesDisplay = document.getElementById('calories-display');
            const proteinDisplay = document.getElementById('protein-display');
            const carbsDisplay = document.getElementById('carbs-display');
            const fatDisplay = document.getElementById('fat-display');
            const nutritionistBubble = document.getElementById('nutritionist3-bubble');
            const generateBtn = document.getElementById('generate-plan-btn');
            const preferences = {
                height: Number(localStorage.getItem('ps_height')),
                weight: Number(localStorage.getItem('ps_weight')),
                age: Number(localStorage.getItem('ps_age')),
                gender: localStorage.getItem('ps_gender'),
                activity: localStorage.getItem('ps_activity'),
                goal: localStorage.getItem('ps_goal'),
                budget: Number(localStorage.getItem('ps_budget')),
                planType: localStorage.getItem('ps_planType') || 'regular'
            };

            const numericValues = [preferences.height, preferences.weight, preferences.age, preferences.budget];
            if (!numericValues.every(value => Number.isFinite(value) && value > 0) ||
                !preferences.gender || !preferences.activity || !preferences.goal) {
                nutritionistBubble.textContent = 'Please finish the chatbot questions before generating your plan.';
                generateBtn.disabled = true;
                return;
            }

            const activityMultipliers = {
                sedentary: 1.2,
                light: 1.375,
                moderate: 1.55,
                very: 1.725,
                extra: 1.9
            };
            const goalMultipliers = { lose: 0.8, maintain: 1, gain: 1.15 };
            const bmrOffset = preferences.gender.toLowerCase() === 'male' ? 5 : -161;
            const bmr = (10 * preferences.weight) + (6.25 * preferences.height) - (5 * preferences.age) + bmrOffset;
            const calories = Math.round(
                bmr * (activityMultipliers[preferences.activity] || activityMultipliers.moderate) *
                (goalMultipliers[preferences.goal] || goalMultipliers.maintain)
            );
            const dietConstraints = FoodDB.getDietConstraints(preferences.planType);
            const nutritionData = {
                calories,
                protein: Math.round(calories * dietConstraints.protein / 4),
                carbs: Math.round(calories * dietConstraints.carbs / 4),
                fat: Math.round(calories * dietConstraints.fat / 9)
            };
            localStorage.setItem('ps_nutrition', JSON.stringify(nutritionData));
            localStorage.setItem('ps_duration', '7');

            caloriesDisplay.textContent = nutritionData.calories + ' kcal';
            proteinDisplay.textContent = nutritionData.protein + 'g';
            carbsDisplay.textContent = nutritionData.carbs + 'g';
            fatDisplay.textContent = nutritionData.fat + 'g';

            document.querySelectorAll('.duration-option').forEach(option => {
                option.addEventListener('click', function() {
                    document.querySelectorAll('.duration-option').forEach(item => item.classList.remove('active'));
                    this.classList.add('active');
                    localStorage.setItem('ps_duration', this.dataset.duration);
                });
            });

            const nutri3Messages = [
                "I've calculated your recommended daily values! You can now choose to generate a daily, 3-day, or weekly plan.",
                "Tip: A weekly plan helps you stay consistent and save time shopping!",
                "Remember, you can always adjust your plan later if your needs change.",
                "Let's make healthy eating easy and enjoyable together!"
            ];
            let nutri3Index = 0;

            function showNextNutri3Message() {
                nutri3Index = (nutri3Index + 1) % nutri3Messages.length;
                nutritionistBubble.textContent = nutri3Messages[nutri3Index];
            }

            document.getElementById('nutritionist3').addEventListener('click', showNextNutri3Message);
            nutritionistBubble.addEventListener('click', showNextNutri3Message);

            generateBtn.addEventListener('click', function() {
                localStorage.setItem('ps_duration', localStorage.getItem('ps_duration') || '7');
                localStorage.removeItem('generatedPlan');
                localStorage.removeItem('generatedMealPlan');
                window.location.href = 'DP.PS.Loading.php';
            });
        });
    </script>

</body>
</html> 
