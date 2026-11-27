<!--Programmer Name: SERENE LOH ZI TING (TP075920)
Program Name: aboutUs.php
Description: Introduce our website to user
First Written on: Wednesday, 6-June-2025
Edited on: 22-June-2025-->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About Us - RUNTIME FITNESS</title>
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

        .about-section {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 6rem 8%;
            background-color: #fef9f4;
            animation: fadeInUp 1.2s ease-in-out;
            flex-wrap: wrap;
        }

        .about-content {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: 3rem;
        }

        .about-text {
            flex: 1;
            padding-right: 3rem;
            min-width: 280px;
            animation: fadeInUp 1.4s ease;
        }

        .about-text h2 {
            font-size: 2.4rem;
            margin-bottom: 1.2rem;
            color: #4a3c2c;
            animation: fadeInUp 1.6s ease;
        }

        .about-text p {
            font-size: 1.1rem;
            max-width: 600px;
            color: #333;
            line-height: 1.8;
            animation: fadeInUp 1.8s ease;
        }

        .about-image {
            flex: 1;
            text-align: center;
            min-width: 260px;
            animation: fadeInRight 1.6s ease;
        }

        @keyframes fadeInUp {
            from{
                opacity: 0;
                transform: translateY(30px);
            }
            to{
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(40px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        .about-image img {
            max-width: 100%;
            width: 250px;
            transition: transform 0.6s ease;
        }

        .about-image img:hover {
            transform: scale(1.05) rotate(2deg);
        }

        footer {
            text-align: center;
            padding: 2rem;
            background: #f3eee8;
            font-size: 0.9rem;
            color: #777;
        }
        
        @media (max-width: 768px){
            .about-section{
                flex-direction: column;
                text-align: center;
                padding: 3rem 2rem;
            }

            .about-text {
                padding-right: 0;
            }

            .about-image {
                margin-top: 2rem;
            }
        }
    </style>
</head>
<body>
    <header>
        <div class="nav-links">
        <a href="homePage.php">&larr; Back to Home</a>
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

    <section class="about-section" id="about">
        <div class="about-content">
            <div class="about-text">
            <h2>About Us</h2>
            <p>At RUNTIME FITNESS, we're more than just a workout website. 
            We're your partner in building sustainable fitness habits that feel right for your life. 
            Our team is made up of passionate trainers, developers, and wellness advocates who believe 
            in a balanced, science-backed approach to health.</p>
            </div>

            <div class="about-image">
            <img src="logo.png" alt="RUNTIME FITNESS Logo">
        </div>
        </div>
    </section>

    <footer>
        &copy; 2025 RUNTIME FITNESS. All rights reserved.
    </footer>
    
</body>
</html>
