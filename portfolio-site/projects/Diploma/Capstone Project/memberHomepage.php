<!--Programmer Name: SERENE LOH ZI TING (TP075920)
Program Name: memberHomepage.php
Description: Homepage for member after login
First Written on: Wednesday, 19-June-2025
Edited on: 24-June-2025-->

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
    <title>RUNTIME FITNESS - Member Dashboard</title>
    <link rel="icon" href="logo.png">
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        body {
            background: var(--bg);
            color: #333;
            line-height: 1.6;
        }

        header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background-color: #fff;
            padding: 1.5rem 5%;
            box-shadow: 0 2px 8px rgba(0,0,0,0.05);
            position: sticky;
            top: 0;
            z-index: 1000;
        }

        #navbar-img img{
            height: 80px;
        }

        .nav-links {
            display: flex;
            gap: 2rem;
            align-items: center;
            flex-wrap: wrap;
            justify-content: center;
        }

        .nav-links a{
            text-decoration: none;
            color: #8E735B;
            font-weight: 600;
            position: relative;
        }

        .nav-links a:hover::after{
            content:'';
            position: absolute;
            bottom: -4px;
            left: 0;
            width: 100%;
            height: 2px;
            background-color: #8E735B;
        }

        .feature-card-link {
            display: block;
            color: inherit;
            text-decoration: none;
        }

        .hero {
            display: flex;
            justify-content: space-between;
            padding: 4rem 5%;
            gap: 3rem;
            align-items: center;
            flex-wrap: wrap;
        }

        .hero-content {
            flex: 1 1 400px;
        }

        .hero-title {
            font-size: 3rem;
            margin-bottom: 1rem;
        }

        .hero-image {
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
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            cursor: pointer;
        }

        .feature-card:hover {
            transform: translateY(-5px) scale(1.02);
            box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        }

        .feature-card h3{
            margin-bottom: 1rem;
            color: #8E735B;
        }

        .feature-card p{
            color: #666;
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
            <img src="logo.png" alt="RUNTIME FITNESS logo">
        </div>
        <div class="nav-links">
            <a href="DP.DF.Main.php">Diet Plans</a>
            <a href="DP.SP.PlansList.php">My Plans</a>
            <a href="DP.PS.step1.php">Nutrition Chatbot</a>
            <a href="workoutPlan.php">Workout Plans</a>
            <a href="tracking.php">Progress Tracking</a>
            <a href="community.php">Community</a>
            <a href="viewProfile.php">Profile</a>
            <a href="logout.php">Logout</a>
        </div>
    </header>

    <section class="hero">
        <div class="hero-content">
            <h1 class="hero-title">Welcome Back, Champion!</h1>
            <p class="hero-description">Your personalized dashboard is ready. Keep track of your progress, explore new plans, and stay on top of your goals. You're doing amazing - let's keep it going!</p>
        </div>
        <div class="hero-image">
            <div class="decorative-elements">
                <img src="anything.png" alt="Fitness illustration">
            </div>
        </div>
    </section>

    <h2 class="section-title">Your Quick Access Tools</h2>
    <section class="features">
        <a class="feature-card feature-card-link" href="DP.DF.Main.php">
            <h3>My Diet Plan</h3>
            <p>Review and adjust your current meal plan based on your dietary goals and preferences.</p>
        </a>
        <a class="feature-card feature-card-link" href="DP.SP.PlansList.php">
            <h3>My Saved Plans</h3>
            <p>Open your saved personalized diet plans and review their details.</p>
        </a>
        <a class="feature-card feature-card-link" href="workoutPlan.php">
            <h3>Workout Tracker</h3>
            <p>Log today's workout or choose a new challenge from the workout library.</p>
        </a>
        <a class="feature-card feature-card-link" href="community.php">
            <h3>Community Forum</h3>
            <p>Join discussions, share achievements, and get tips from fellow fitness lovers.</p>
        </a>
    </section>

    <footer>
        &copy; 2025 RUNTIME FITNESS. All rights reserved.
    </footer>
<script>
    document.addEventListener('DOMContentLoaded', function() {
        const fadeElements = document.querySelectorAll('.fade-in');
        
        const fadeInObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    fadeInObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        
        fadeElements.forEach(element => {
            fadeInObserver.observe(element);
        });
    });
    
    function selectDiet(el) {
        document.querySelectorAll('.diet-box').forEach(box => box.classList.remove('active'));
        el.classList.add('active');
    }
</script>
</body>
</html>
