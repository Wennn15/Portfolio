<!--Programmer Name: SERENE LOH ZI TING (TP075920)
Program Name: homepage.php
Description: Homepage for user preview
First Written on: Wednesday, 6-June-2025
Edited on: 22-June-2025-->

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RUNTIME FITNESS</title>
        <link rel="icon" href="logo.png">
    <style>
            *{
                box-sizing: border-box;
                margin: 0;
                padding: 0;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            }
            
            body{
                background-color: #fdf8f2;
                color: #333;
                line-height: 1.6;
            }

            header{
                display:flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem 5%;
                background-color: #fff;
                box-shadow: 0 2px 8px rgba(0,0,0,0.05);
                top: 0;
                z-index: 1000;
            }

            #navbar-img img{
            height: 80px;
            }

            .nav-links {
                display: flex;
                gap: 2rem;
            }

            button, .btn {
                transition: all 0.3s ease;
                transform-origin: center;
            }

            .nav-links a{
                text-decoration: none;
                color: #8E735B;
                font-weight: 600;
                position: relative;
            }

            .navbar .get-started,
            .navbar .login {
                padding: 0.6rem 1.4rem;
                border-radius: 25px;
                font-weight: 600;
                border: none;
                cursor: pointer;
                transition: all 0.3 ease;
                transform-origin: center;
            }

            .navbar .get-started{
                background-color: #836953;
                color: white;
            }

            .navbar .get-started:hover {
                background-color: #a5836b;
                transform: scale(1.1);
                box-shadow: 0 4px 10px rgba(0,0,0,0.2);
            }

            .navbar .login {
                background-color: transparent;
                color: #836953;
                border: 2px solid #836953;
            }

            .navbar .login:hover {
                background-color: #f7e7db;
                transform: scale(1.1);
                box-shadow:0 4px 10px rgba(0,0,0,0.1);
            }

            .nav-links a:hover::after {
                content:'';
                position: absolute;
                bottom: -4px;
                left: 0;
                width: 100%;
                height: 2px;
                background-color: #8E735B;
            }

            .nav-buttons{
                display: flex;
                align-items: center;
                gap: 1rem;
            }

        .hero {
            display: flex;
            justify-content: space-between;
            padding: 4rem 5%;
            gap: 3rem;
            align-items: center;
            flex-wrap: wrap ;
        }

        .hero-content {
            flex: 1 1 400px;
        }

        .hero-title {
            font-size: 3rem;
            margin-bottom: 1rem;
        }

        .hero-description {
            font-size: 1.1rem;
            color: #555;
            margin-bottom: 2rem;
        }

        .hero-image{
            width: 100%;
            max-width: 500px;
            border-radius: 16px;
        }
        
        .section-title {
            text-align: center;
            margin-top: 4rem;
            font-size: 2rem;
            color: #4a3c2c;
        }

        .decorative-elements {
            position: relative;
            width: 100%;
            height: 100%;
            border-radius: 12px;
            overflow: hidden;
        }

        .decorative-elements img{
            width: 100%;
            height: 100%;
            object-fit: cover; 
            display: block;
        }

        .features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            padding: 2rem 5%;
        }

        .feature-card {
            background: #fff;
            padding: 2rem;
            border-radius: 12px;
            text-align: center;
            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
            transition: transform 0.3s cubic-bezier(.4,2,.6,1), box-shadow 0.3s cubic-bezier(.4,2,.6,1), background 0.3s;
            cursor: pointer;
            position: relative;
            overflow: hidden;
        }

        .feature-card:hover {
            transform: translateY(-10px) scale(1.05) rotate(-1deg);
            box-shadow: 0 12px 32px rgba(141, 113, 81, 0.18);
            background: linear-gradient(120deg,rgb(255, 252, 251) 60%, #fff 100%);
        }

        .feature-card h3 {
            margin-bottom: 1rem;
            color: #8E735B;
            font-size: 1.4rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
        }

        .feature-card .feature-icon {
            font-size: 1.7rem;
            color: #b38b4f;
            transition: transform 0.5s cubic-bezier(.4,2,.6,1), color 0.3s;
        }
        .feature-card:hover .feature-icon {
            transform: scale(1.3) rotate(-10deg);
            color: #8E735B;
        }

        .feature-card p{
            color: #666;
            min-height: 48px;
        }

        .feature-preview {
            display: none;
            padding: 1rem;
            margin-top: 1rem;
            background-color: #f9f3ec;
            border-radius: 10px;
            font-size: 0.95rem;
            animation: fadeInFeature 0.5s;
        }
        .feature-card.show-preview .feature-preview {
            display: block;
            animation: fadeInFeature 0.5s;
        }
        @keyframes fadeInFeature {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        footer {
            text-align: center;
            padding: 2rem;
            background: #f3eee8;
            font-size: 0.9rem;
            color: #777;
        }

    </style>
</head>
<body>
    <header>
        <div id="navbar-img">
            <img src="logo.png" alt="Runtime Fitness logo">
        </div>
            <div class="nav-links">
                <a href="aboutUs.php">About Us</a>
                <a href="howItWorks.html">How it works</a>
                <a href="workoutPlan.php">Workout Plans</a>
                <a href="contact.php">Contact</a>
            </div>
        <div class="navbar">
            <div class="nav-buttons">
                <a href="login.html">
                    <button class="login">Login</button>
                </a>
                <a href="register.html">
                    <button class="get-started">Get started for free</button>
                </a>
            </div>
        </div>
    </header>

    <section class="hero">
         <div class="hero-content">
        <h1 class="hero-title">Chill Your Way to Fitness with RUNTIME FITNESS!</h1>
        <p class="hero-description">Welcome to a new kind of workout experience—one that's effective, fun, and stress-free. At RUNTIME FITNESS, 
            we combine smart training with a relaxed atmosphere so you can build strength, boost energy, and stay consistent 
            without burning out. From quick workouts to recovery sessions, everything's designed 
            to fit your lifestyle. Fitness doesn't have to be intense to work—just consistent, cool, and made for you.</p>
        <div class="navbar">
            <div class="nav-buttons">
                <a href="register.html">
                    <button class="get-started">Get started for free</button>
                </a>
            </div>
        </div>
    </div>

        </div>
        <div class="hero-image">
            <div class="decorative-elements">
                <img src="anything.png" alt="Illustration of a person exercising with a fitness app">
            </div>
        </div>
    </section>

    <h2 class="section-title">Explore Our Features</h2>
    <section class="features">
        <div class="feature-card" onclick="handleFeatureClick('Smart Workout Plans')">
            <h3><span class="feature-icon"><i class="fas fa-dumbbell"></i></span>Smart Workout Plans</h3>
            <p>Tailored routines for strength, cardio, flexibility, and recovery — built to match your fitness level and time.</p>
            <div class="feature-preview">Preview a smart plan suited for busy professionals and beginners. <br><em>Click again to sign up & unlock more!</em></div>
        </div>
        <div class="feature-card" onclick="handleFeatureClick('Diet Matching')">
            <h3><span class="feature-icon"><i class="fas fa-apple-alt"></i></span>Diet Matching</h3>
            <p>Choose your preference — Anything, Vegetarian, Keto, or Vegan. Set calories and meal count for an instant plan.</p>
            <div class="feature-preview">Create your personalized diet meal today!<br><em>Click again to unlock your custom diet!</em></div>
        </div>
        <div class="feature-card" onclick="handleFeatureClick('Progress Tracker')">
            <h3><span class="feature-icon"><i class="fas fa-chart-line"></i></span>Progress Tracker</h3>
            <p>Track weight, sleep, water, and body measurements. See your journey in beautiful, simple charts.</p>
            <div class="feature-preview">Visualize your progress and set weekly goals easily. <br><em>Sign in to save your stats!</em></div>
        </div>
        <div class="feature-card" onclick="handleFeatureClick('Weekly Reports')">
            <h3><span class="feature-icon"><i class="fas fa-calendar-week"></i></span>Weekly Reports</h3>
            <p>Stay motivated with weekly summaries and gentle tips to improve your wellness habits consistently.</p>
            <div class="feature-preview">Preview a sample wellness report. <br><em>Create an account to see your own!</em></div>
        </div>
    </section>

    <footer>
        &copy; 2025 RUNTIME FITNESS. All rights reserved.
    </footer>

     <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/js/all.min.js"></script>
     <script>
        function handleFeatureClick(title) {
            const cards = document.querySelectorAll('.feature-card');
            cards.forEach(card => {
                const preview = card.querySelector('.feature-preview');
                if (card.querySelector('h3').textContent.replace(/^[^A-Za-z]+/, '') === title) {
                    if (card.classList.contains('show-preview')) {
                        window.location.href = 'register.html';
                    } else {
                        card.classList.add('show-preview');
                        preview.style.display = 'block';
                    }
                } else {
                    card.classList.remove('show-preview');
                    card.querySelector('.feature-preview').style.display = 'none';
                }
            });
        }
    </script>
</body>
</html>
