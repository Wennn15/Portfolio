<!--Programmer Name: SERENE LOH ZI TING (TP075920)
Program Name: contact.php
Description: show contact page to user
First Written on: Wednesday, 6-June-2025
Edited on: 22-June-2025-->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact - RUNTIME FITNESS</title>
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
                animation: pageFade 0.6s ease-in;
            }

            @keyframes pageFade {
                from { opacity: 0; }
                to { opacity: 1; }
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

            .contact-image {
                max-width: 500px;
                margin: 0 auto 2rem;
                animation: zoomFade 1s ease;
            }

            .contact-image img {
                width: 100%;
                height: auto;
                border-radius: 12px;
                box-shadow: 0 8px 20px rgba(0,0,0,0.1);
            }

            @keyframes zoomFade {
                from{
                    opacity: 0;
                    transform: scale(0.95);
                }
                to{
                    opacity: 1;
                    transform: scale(1);
                }
            }

            @media (max-width: 768px){
                .contact-image {
                    max-width: 90%;
                }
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

            .contact-text{
                padding: 10em 2em;
                text-align: center;
                background-color: #fffaf3;
                animation: fadeInsection 1s ease;
            }

            @keyframes fadeInSection {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }

            .contact-text h1{
                font-size: 2em;
                margin-bottom: 3rem;
                animation: slideIn 1s ease-out;
            }

            @keyframes slideIn {
            from { transform: translateX(-50px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }

            .contact-text p{
                font-size: 1.1em;
                margin: 0.5rem 0; 
                animation: fadeInText 1.5s ease;
            }

            @keyframes fadeInText {
            from { opacity: 0; }
            to { opacity: 1; }
        }

            .contact-text a{
                color: #0000ee;
                text-decoration: underline;
            }

            .site-footer {
                background-color: #f8f5f0;
                text-align: center;
                padding: 2em 0;
                border-top: 1px solid #ddd;
            }

            .site-footer .social-media{
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 20px;
                flex-wrap: wrap;
                padding-top: 1rem;
            }

            .site-footer .social-media a{
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 40px;
                height: 40px;
                overflow: hidden;
            }

            .site-footer .social-media img{
                width: 30px;
                height: 30px;
                transition: transform 0.2s ease;
                object-fit: contain;
            }

            .site-footer .social-media img:hover {
                transform: scale(1.1);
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
    <section class="contact-text">
        <div class="contact-image">
            <img src="contact.png" alt="Contact image">
        </div>
        <h1>Contact Us</h1>
        <div class="contact-content">
        <p>Have any questions or need support? We're here to help!</p>
        <p>Email us at: <a href="mailto:support@runtimefitness.com">support@runtimefitness.com</a></p>
        </div>
        <p>Follow us on social media for updates and tips.</p>
    </section>
    <footer class="site-footer">
        <div class="social-media">
            <a href="#" target="_blank" aria-label="Instagram">
                <img src="instagram.png" alt="Instagram">
            </a>
            <a href="https://www.facebook.com/profile.php?id=61565012272517" target="_blank" aria-label="Facebook">
                <img src="facebook.png" alt="Facebook">
            </a>
            <a href="#" target="_blank" aria-label="Twitter">
                <img src="twitter.png" alt="Twitter">
            </a>
        </div>
    </footer>
</body>
</html>
