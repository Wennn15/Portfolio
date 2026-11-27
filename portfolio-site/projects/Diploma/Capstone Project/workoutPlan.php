<?php
session_start();
$isLoggedIn = isset($_SESSION['usr_user_id']);
?>
<!--Programmer Name: Mr.Dhason Padmakumar, Senior Lecture &  Project Manager,APU,Technology Park Malaysia
Program Name: homepage.php
Description: A preview on our workout plan (level, types of workout)
First Written on: Thursday, 7-June-2025
Edited on: 23-June-2025-->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Workout Plans - RUNTIME FITNESS</title>
    <link rel="icon" href="logo.png">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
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
                animation: pageFade 0.6s ease-in;
            }

            @keyframes pageFade {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            header.navbar{
                display:flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem 5%;
                background-color: #fff;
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

        section.workout-section {
            background-color: #fff9f3;
            padding: 4rem 8%;
            min-height: 80vh;
            animation: fadeInsection 1s ease;
            margin-bottom: 2rem;
        }

        @keyframes fadeInSection {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .workout-heading {
            font-size: 2.5rem;
            font-weight: bold;
            color: #3b2f2f;
            margin-bottom: 1.5rem;
            animation: slideIn 1s ease-out;
        }

        @keyframes slideIn {
            from { transform: translateX(-50px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }

        .workout-description {
            font-size: 1.15rem;
            line-height: 1.8;
            color: #4d3d36;
            max-width: 850px;
            animation: fadeInText 1.5s ease;
        }

        @keyframes fadeInText {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .workout-section:hover {
            background-color: #fff3e8;
            transition: background-color 0.5s ease;
        }

        .fresstyle-gallery{
            position: relative;
            width: 100%;
            max-width: 1000px;
            margin: 3rem auto;
            height: 500px;
        }

        .freestyle-gallery img{
            position: absolute;
            width: 250px;
            height: auto;
            transition: transform 0.4s ease;
        }

        .freestyle-gallery .img {
            top: 350px;
            left: 200;
            transform: rotate(-5deg);
        }

        .freestyle-gallery .img2 {
            top: 400px;
            left: 750px;
            transform: rotate(-2deg);
        }

        .freestyle-gallery .img3 {
            top: 150px;
            left: 1150px;
            transform: rotate(-2deg);
        }
        
        .freestyle-gallery img:hover {
            transform: scale(1.05) rotate(0deg);
            z-index: 2;
        }
        
        @media (max-width: 1000px){
            .workout-image 
            .workout-image2 
            .workout-image3{
                margin-top: 2rem;
            }
        }

        .features {
            display: flex;
            justify-content: space-around;
            flex-wrap: wrap;
            gap: 2rem;
            margin-top: 3rem;
            margin-bottom: 3rem;
            animation: fadeInCards 1.2s ease;
        }

        @keyframes fadeInCards {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .feature-card {
            background-color: #fff;
            padding: 2rem;
            width: 300px;
            border-radius: 18px;
            box-shadow: 0 6px 20px rgba(0,0,0,0.07);
            text-align: center;
            transition: transform 0.4s ease, box-shadow 0.4s ease;
            animation: popUp 1s ease;
        }

        @keyframes popUp {
            0% { transform: scale(0.95); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
        }

        .feature-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        }

        .feature-card i {
            font-size: 2.5rem;
            color: #836953;
            margin-bottom: 1rem;
        }

        .feature-card h3 {
            font-size: 1.4rem;
            color: #3b2f2f;
            margin-bottom: 0.8rem;
        }

        .feature-card p {
            font-size: 1rem;
            color: #4d3d36;
            line-height: 1.6;
        }

        .workout-chatbot {
            max-width: 900px;
            margin: 0 auto 3rem;
            padding: 2rem;
            background: #fff;
            border-radius: 18px;
            box-shadow: 0 6px 20px rgba(0,0,0,0.07);
        }

        .workout-chatbot h2 {
            color: #3b2f2f;
            margin-bottom: 0.5rem;
        }

        .workout-chatbot > p {
            color: #4d3d36;
            margin-bottom: 1.25rem;
        }

        .workout-chat-log {
            display: grid;
            gap: 0.75rem;
            max-height: 350px;
            overflow-y: auto;
            padding: 1rem;
            background: #fff9f3;
            border-radius: 12px;
        }

        .workout-chat-message {
            max-width: 90%;
            padding: 0.75rem 1rem;
            border-radius: 12px;
            white-space: pre-line;
        }

        .workout-chat-message.assistant {
            justify-self: start;
            background: #f3eee8;
            color: #3b2f2f;
        }

        .workout-chat-message.user {
            justify-self: end;
            background: #836953;
            color: #fff;
        }

        .workout-chat-choices {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-top: 1rem;
        }

        .workout-chat-choices button {
            padding: 0.65rem 1rem;
            border: 1px solid #836953;
            border-radius: 20px;
            background: #fff;
            color: #6b513d;
            font-weight: 600;
            cursor: pointer;
        }

        .workout-chat-choices button:hover,
        .workout-chat-choices button:focus-visible {
            background: #836953;
            color: #fff;
        }

        .workout-video-section {
            max-width: 1200px;
            margin: 0 auto 3rem;
            padding: 0 5%;
        }

        .workout-video-section h2 {
            margin-bottom: 0.5rem;
            color: #3b2f2f;
            text-align: center;
        }

        .workout-video-section > p {
            margin-bottom: 1.5rem;
            color: #4d3d36;
            text-align: center;
        }

        .workout-video-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 1rem;
        }

        .workout-video-link {
            display: flex;
            min-height: 150px;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            gap: 0.6rem;
            padding: 1.5rem;
            border-radius: 14px;
            background: #fff;
            box-shadow: 0 6px 20px rgba(0,0,0,0.07);
            color: #4d3d36;
            text-decoration: none;
            transition: transform 0.2s ease;
        }

        .workout-video-link:hover,
        .workout-video-link:focus-visible {
            transform: translateY(-4px);
        }

        .workout-video-link i {
            color: #836953;
            font-size: 1.6rem;
        }

        .workout-video-link strong {
            color: #3b2f2f;
            font-size: 1.1rem;
        }

        .workout-video-link span {
            color: #6b625b;
            font-size: 0.95rem;
        }

        @media (max-width: 768px) {
            .features {
                flex-direction: column;
                align-items: center;
            }

            .workout-chatbot {
                margin-right: 5%;
                margin-left: 5%;
                padding: 1.25rem;
            }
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
    <header class="navbar">
        <div class="nav-links">
            <?php if ($isLoggedIn): ?>
                <a href="memberHomepage.php">&larr; Dashboard</a>
                <a href="DP.SP.PlansList.php">My Plans</a>
                <a href="viewProfile.php">Profile</a>
            <?php else: ?>
                <a href="homePage.php">&larr; Back to Home</a>
            <?php endif; ?>
        </div>
            <div class="nav-buttons">
                <?php if ($isLoggedIn): ?>
                    <a href="logout.php">
                        <button class="login">Logout</button>
                    </a>
                <?php else: ?>
                <a href="login.html">
                    <button class="login">Login</button>
                </a>
                <a href="register.html">
                    <button class="get-started">Get started for free</button>
                </a>
                <?php endif; ?>
            </div>
    </header>

    <section class="workout-section">
        <h1 class="workout-heading">🏋️‍♀️ Workout Plans</h1>
        <p class="workout-description">
            Explore beginner, intermediate, and advanced routines for strength, cardio, 
            flexibility, and recovery. Each plan includes warm-ups, cooldowns, and
            modification options to suit your level and schedule.
        </p>
        <div class="freestyle-gallery">
            <div class="workout-image">
                <img src="workout.png" alt="Workout 1" class="img">
            </div>

            <div class="workout-image2">
                <img src="workout2.png" alt="Workout 2" class="img2">
            </div>

            <div class="workout-image3">
                <img src="workout3.png" alt="Workout 3" class="img3">
            </div>
        </div>
    </section>

    <section class="workout-chatbot" aria-labelledby="workout-chatbot-title">
        <h2 id="workout-chatbot-title">Workout Plan Chatbot</h2>
        <p>Answer two quick questions to get a suggested weekly routine.</p>
        <div class="workout-chat-log" id="workout-chat-log" aria-live="polite" aria-label="Workout plan conversation"></div>
        <div class="workout-chat-choices" id="workout-chat-choices"></div>
    </section>

    <section class="workout-video-section" aria-labelledby="workout-video-title">
        <h2 id="workout-video-title">Workout Videos</h2>
        <p>Choose a category to browse guided workout videos on YouTube.</p>
        <div class="workout-video-grid">
            <a class="workout-video-link" href="https://www.youtube.com/results?search_query=beginner+low+impact+cardio+workout" target="_blank" rel="noopener noreferrer">
                <i class="fas fa-heart-pulse" aria-hidden="true"></i>
                <strong>Cardio</strong>
                <span>Browse beginner and low-impact cardio videos</span>
            </a>
            <a class="workout-video-link" href="https://www.youtube.com/results?search_query=beginner+bodyweight+strength+workout" target="_blank" rel="noopener noreferrer">
                <i class="fas fa-dumbbell" aria-hidden="true"></i>
                <strong>Strength</strong>
                <span>Browse bodyweight and strength workouts</span>
            </a>
            <a class="workout-video-link" href="https://www.youtube.com/results?search_query=beginner+flexibility+mobility+stretching+routine" target="_blank" rel="noopener noreferrer">
                <i class="fas fa-person-yoga" aria-hidden="true"></i>
                <strong>Flexibility &amp; Mobility</strong>
                <span>Browse stretching and mobility routines</span>
            </a>
            <a class="workout-video-link" href="https://www.youtube.com/results?search_query=beginner+workout+warm+up+cool+down" target="_blank" rel="noopener noreferrer">
                <i class="fas fa-person-walking" aria-hidden="true"></i>
                <strong>Warm-up &amp; Cooldown</strong>
                <span>Browse warm-up and post-workout cooldown videos</span>
            </a>
        </div>
    </section>

    <section class="features">
        <div class="feature-card">
            <i class="fas fa-seedling"></i>
            <h3>Beginner</h3>
            <p>Gentle workouts to build foundation strength, mobility, and habit. Perfect for getting started.</p>
        </div>
        <div class="feature-card">
            <i class="fas fa-dumbbell"></i>
            <h3>Intermediate</h3>
            <p>Challenging routines combining strength, cardio, and flexibility. Designed for progression.</p>
        </div>
        <div class="feature-card">
            <i class="fas fa-bolt"></i>
            <h3>Advanced</h3>
            <p>High-intensity plans to push your limits with strength splits, circuits, and endurance training.</p>
        </div>
    </section>

    <footer>
        &copy; 2025 RUNTIME FITNESS. All rights reserved.
    </footer>
    <script>
        document.addEventListener('DOMContentLoaded', function () {
            const chatLog = document.getElementById('workout-chat-log');
            const choicesContainer = document.getElementById('workout-chat-choices');
            const goals = {
                strength: {
                    label: 'Build strength',
                    days: [
                        'Bodyweight squats, incline push-ups, and glute bridges',
                        'Reverse lunges, wall push-ups, and dead bugs',
                        'Chair squats, incline push-ups, and bird dogs'
                    ]
                },
                cardio: {
                    label: 'Improve cardio fitness',
                    days: [
                        'Brisk walking with short comfortable pace increases',
                        'Low-impact step-ups or marching in place',
                        'Brisk walking or cycling at a steady, conversational pace'
                    ]
                },
                flexibility: {
                    label: 'Improve flexibility and mobility',
                    days: [
                        'Gentle cat-cow, hip hinges, and calf stretches',
                        'Shoulder circles, supported hip stretches, and ankle mobility',
                        'Gentle spine rotations, hamstring stretches, and shoulder mobility'
                    ]
                }
            };
            const levels = {
                beginner: { label: 'Beginner', sets: '2 rounds of 8-10 controlled reps', minutes: 15 },
                intermediate: { label: 'Intermediate', sets: '3 rounds of 10-12 controlled reps', minutes: 25 },
                advanced: { label: 'Advanced', sets: '3 rounds of 12-15 controlled reps', minutes: 35 }
            };

            function addMessage(text, sender) {
                const message = document.createElement('div');
                message.className = 'workout-chat-message ' + sender;
                message.textContent = text;
                chatLog.appendChild(message);
                chatLog.scrollTop = chatLog.scrollHeight;
            }

            function showChoices(question, options, onChoose) {
                addMessage(question, 'assistant');
                choicesContainer.replaceChildren();
                options.forEach(function (option) {
                    const button = document.createElement('button');
                    button.type = 'button';
                    button.textContent = option.label;
                    button.addEventListener('click', function () {
                        addMessage(option.label, 'user');
                        choicesContainer.replaceChildren();
                        onChoose(option.value);
                    });
                    choicesContainer.appendChild(button);
                });
            }

            function showPlan(goalKey, levelKey) {
                const goal = goals[goalKey];
                const level = levels[levelKey];
                const workouts = goal.days.map(function (workout, index) {
                    return 'Day ' + (index + 1) + ': ' + workout + ' — ' +
                        (goalKey === 'cardio' || goalKey === 'flexibility'
                            ? level.minutes + ' minutes'
                            : level.sets);
                });

                addMessage(
                    'Here is a suggested 3-day ' + goal.label.toLowerCase() +
                    ' plan for ' + level.label.toLowerCase() + ' level:\n' +
                    workouts.join('\n') +
                    '\n\nStart with a comfortable 5-minute warm-up and finish with 5 minutes of easy movement and gentle stretching. Rest or take a gentle walk between workout days, and stop if you feel pain. This is a general routine, not medical advice.',
                    'assistant'
                );

                const restartButton = document.createElement('button');
                restartButton.type = 'button';
                restartButton.textContent = 'Create another plan';
                restartButton.addEventListener('click', startChat);
                choicesContainer.replaceChildren(restartButton);
            }

            function startChat() {
                chatLog.replaceChildren();
                addMessage('Hi! I can suggest a simple workout routine based on your goal and experience.', 'assistant');
                showChoices('What would you like to focus on?', [
                    { value: 'strength', label: 'Build strength' },
                    { value: 'cardio', label: 'Improve cardio' },
                    { value: 'flexibility', label: 'Flexibility and mobility' }
                ], function (goalKey) {
                    showChoices('What is your current workout experience?', [
                        { value: 'beginner', label: 'Beginner' },
                        { value: 'intermediate', label: 'Intermediate' },
                        { value: 'advanced', label: 'Advanced' }
                    ], function (levelKey) {
                        showPlan(goalKey, levelKey);
                    });
                });
            }

            startChat();
        });
    </script>
</body>
</html>
