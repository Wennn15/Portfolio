<!--Programmer Name: SERENE LOH ZI TING (TP075920)
Program Name: community.php
Description: Forum to let user post their archievement
First Written on: Tuesday, 24-June-2025
Edited on: 24-June-2025-->

<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RUNTIME FITNESS - Community</title>
  <link rel="icon" href="logo.png">
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    }

    body {
      background-color: #fdf8f2;
      color: #333;
      line-height: 1.6;
    }

    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem 5%;
      background-color: #fff;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .nav-links {
      display: flex;
      gap: 2rem;
    }

    .nav-links a {
      text-decoration: none;
      color: #8E735B;
      font-weight: 600;
      position: relative;
    }

    .nav-links a:hover::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: #8E735B;
    }

    .user-icon {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: #ccc;
      background-image: url('loginHuman.png');
      background-size: cover;
      background-position: center;
      cursor: pointer;
    }

    .community-section {
      padding: 4rem 8%;
    }

    .community-title {
      text-align: center;
      font-size: 2.5rem;
      margin-bottom: 2rem;
      color: #4a3c2c;
    }

    .post-form {
      background-color: #fff;
      padding: 1.5rem;
      border-radius: 10px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
      margin-bottom: 2rem;
    }

    .post-form textarea {
      width: 100%;
      padding: 1rem;
      border: 1px solid #ddd;
      border-radius: 8px;
      resize: vertical;
      min-height: 100px;
    }

    .post-form button {
      margin-top: 1rem;
      padding: 0.6rem 1.2rem;
      border: none;
      background-color: #836953;
      color: white;
      border-radius: 6px;
      cursor: pointer;
    }

    .post-list .post {
      background-color: #fff;
      padding: 1.2rem;
      border-radius: 10px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
      margin-bottom: 1rem;
    }

    .post strong {
      color: #8E735B;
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
    <div class="nav-links">
      <a href="DP.DF.Main.php">Diet Plan</a>
      <a href="workoutPlan.php">Workout</a>
      <a href="tracking.php">Progress</a>
      <a href="community.php">Community</a>
    </div>
    <div class="user-icon"></div>
  </header>

  <section class="community-section">
    <h1 class="community-title">🏡 Community Lounge</h1>

    <div class="post-form">
      <textarea id="postContent" placeholder="Share your workout tips, meal ideas, or questions..."></textarea>
      <button onclick="addPost()">Post</button>
    </div>

    <div class="post-list" id="postList">
      <div class="post">
        <strong>@fitnessfan</strong>
        <p>Just finished my 20-minute stretch and it feels amazing 🔥 Any tips for lower back strength?</p>
      </div>
      <div class="post">
        <strong>@mealprepqueen</strong>
        <p>Here’s my go-to protein bowl: Quinoa, chickpeas, grilled veggies & tahini dressing 💪</p>
      </div>
      <div class="post">
        <strong>@weekendwarrior</strong>
        <p>Who’s down for a Sunday group challenge? 30 squats + 15 pushups + 1min plank 💥</p>
      </div>
    </div>
  </section>

  <footer>
    &copy; 2025 RUNTIME FITNESS. All rights reserved.
  </footer>

  <script>
    function addPost() {
      const content = document.getElementById("postContent").value.trim();
      if (content === '') return alert("Post cannot be empty!");

      const postDiv = document.createElement("div");
      postDiv.className = "post";
      postDiv.innerHTML = `<strong>@you</strong><p>${content}</p>`;

      const postList = document.getElementById("postList");
      postList.insertBefore(postDiv, postList.firstChild);

      document.getElementById("postContent").value = '';
    }
  </script>
</body>

</html>
