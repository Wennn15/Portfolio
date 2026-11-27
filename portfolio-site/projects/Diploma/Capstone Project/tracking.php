<?php
  session_start();
  require('config.php'); 

  $memberID = $_SESSION['usr_user_id'] ?? null;

  if (!$memberID) {
      echo "<script>
          alert(\"You must be logged in to track progress!\\nYou will be redirected to the Log In Page!\");
          window.location.replace('login.html');
      </script>";
      exit;
  }

  if ($_SERVER['REQUEST_METHOD'] === 'POST') {
      $date = date('Y-m-d');

      if (isset($_POST['save_weight'])) {
          $weight = $_POST['weight'];
          $stmt = $con->prepare("SELECT * FROM weight_logs WHERE wgl_member_ID = ? AND wgl_entry_date = ?");
          $stmt->bind_param("is", $memberID, $date);
          $stmt->execute();
          $result = $stmt->get_result();

          if ($result->num_rows > 0) {
              $stmt = $con->prepare("UPDATE weight_logs SET wgl_weight = ? WHERE wgl_member_ID = ? AND wgl_entry_date = ?");
              $stmt->bind_param("dis", $weight, $memberID, $date);
          } else {
              $stmt = $con->prepare("INSERT INTO weight_logs (wgl_member_ID, wgl_entry_date, wgl_weight) VALUES (?, ?, ?)");
              $stmt->bind_param("isd", $memberID, $date, $weight);
          }
          $stmt->execute();
          $stmt->close();

          echo "<script>alert('Weight saved successfully!'); window.location.replace('tracking.php');</script>";
      }

      if (isset($_POST['save_measurements'])) {
          $waist = $_POST['waist'];
          $hip = $_POST['hip'];
          $thigh = $_POST['thigh'];

          if (is_numeric($waist) && is_numeric($hip) && is_numeric($thigh)) {
              $stmt = $con->prepare("INSERT INTO body_measurements (bdm_member_ID, bdm_waist, bdm_hip, bdm_thigh, bdm_entry_date) VALUES (?, ?, ?, ?, ?)");
              $stmt->bind_param("iddds", $memberID, $waist, $hip, $thigh, $date);
              $stmt->execute();
              $stmt->close();
              echo "<script>alert('Body measurements saved successfully!'); window.location.replace('tracking.php');</script>";
          } else {
              echo "<script>alert('Please enter valid numeric values for measurements.');</script>";
          }
      }

      if (isset($_POST['save_logs'])) {
          $water = $_POST['water'];
          $sleep = $_POST['sleep'];

          $stmt = $con->prepare("SELECT * FROM daily_logs WHERE dll_member_ID = ? AND dll_entry_date = ?");
          $stmt->bind_param("is", $memberID, $date);
          $stmt->execute();
          $check = $stmt->get_result();

          if ($check->num_rows > 0) {
              $stmt = $con->prepare("UPDATE daily_logs SET dll_water_cups = ?, dll_sleep_hours = ? WHERE dll_member_ID = ? AND dll_entry_date = ?");
              $stmt->bind_param("diis", $water, $sleep, $memberID, $date);
          } else {
              $stmt = $con->prepare("INSERT INTO daily_logs (dll_member_ID, dll_water_cups, dll_sleep_hours, dll_entry_date) VALUES (?, ?, ?, ?)");
              $stmt->bind_param("iids", $memberID, $water, $sleep, $date);
          }

          $stmt->execute();
          $stmt->close();

          echo "<script>alert('Daily logs saved successfully!'); window.location.replace('tracking.php');</script>";
      }
  }

  // Fetch data for chart display
  $weightDates = $weightValues = [];
  $measurementDates = $measurementValues = [];
  $waterDates = $waterValues = [];
  $sleepDates = $sleepValues = [];

  // Fetch weight logs
  $result = $con->query("SELECT wgl_entry_date, wgl_weight FROM weight_logs WHERE wgl_member_ID = '$memberID' ORDER BY wgl_entry_date");
  while ($row = $result->fetch_assoc()) {
      $weightDates[] = $row['wgl_entry_date'];
      $weightValues[] = $row['wgl_weight'];
  }

  // Fetch individual body measurements
  $measurementDates = $waistValues = $hipValues = $thighValues = [];

  $result = $con->query("SELECT bdm_entry_date, bdm_waist, bdm_hip, bdm_thigh FROM body_measurements WHERE bdm_member_ID = '$memberID' ORDER BY bdm_entry_date");
  while ($row = $result->fetch_assoc()) {
      $measurementDates[] = $row['bdm_entry_date'];
      $waistValues[] = $row['bdm_waist'];
      $hipValues[] = $row['bdm_hip'];
      $thighValues[] = $row['bdm_thigh'];
  }

  // Fetch water/sleep logs
  $result = $con->query("SELECT dll_entry_date, dll_water_cups, dll_sleep_hours FROM daily_logs WHERE dll_member_ID = '$memberID' ORDER BY dll_entry_date");
  while ($row = $result->fetch_assoc()) {
      $waterDates[] = $row['dll_entry_date'];
      $waterValues[] = $row['dll_water_cups'];
      $sleepDates[] = $row['dll_entry_date'];
      $sleepValues[] = $row['dll_sleep_hours'];
  }
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RUNTIME FITNESS - Progress Tracking</title>
    <link rel="icon" href="logo.png">
        <style>
            * {
                box-sizing: border-box;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
                margin: 0;
                padding: 0;
            }
            
            body {
                background-color: #fdf8f2;
                color: #333;
                line-height: 1.6;
                padding: 3rem 5%;
            }
            
            header {
                text-align: center;
                margin-bottom: 3rem;
            }
            
            header h1{
              font-size: 2.5rem;
              color: #4a3c2c;
              margin-bottom: 0.5rem;
            }

            header p{
              color: #777;
              font-size: 1.1rem;
            }

            .nav-links {
                display: flex;
                gap: 2rem;
            }

             .nav-links a{
                text-decoration: none;
                color: #8E735B;
                font-weight: 600;
                position: relative;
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

            .nav-buttons button{
                padding: 0.5rem 1.2rem;
                border-radius: 20px;
                font-weight: 600;
                cursor: pointer;
                border: none;
                margin-left: 1rem;
            }

            .tracker {
                max-width: 1200px;
                margin: 0 auto;
                display: grid;
                gap: 2rem;
                grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            }
            
            .card {
                background: #fff;
                padding: 2rem;
                border-radius: 16px;
                box-shadow: 0 4px 10px rgba(0,0,0,0.05);
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            
            .card:hover {
              transform: translateY(-4px);
              box-shadow: 0 8px 20px rgba(0,0,0,0.08);
            }

            .card h2 {
              font-size: 1.5rem;
              color: #8e735B;
              margin-bottom: 1rem;
            }
            
            .card input, .card button {
                display: block;
                margin: 0.5rem 0;
                padding: 0.75rem;
                width: 100%;
                border: 1px solid #ccc;
                border-radius: 10px;
                font-size: 1rem;
            }

            .card button {
                background-color: #8E735B;
                color: white;
                border: none;
                cursor: pointer;
                font-weight: bold;
                transition: background-color 0.2s ease;
            }
            
            .card button:hover {
                background-color: #6e5947;
            }

            label {
              font-weight: 500;
              margin-top: 0.5rem;
              display: block;
              color: #444;
            }

            .report {
                background: #fff;
                padding: 2rem;
                border-radius: 16px;
                box-shadow: 0 4px 10px rgba(0,0,0,0.05);
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            
            .report:hover {
              transform: translateY(-4px);
              box-shadow: 0 8px 20px rgba(0,0,0,0.08);
            }

            .report h2 {
              font-size: 1.5rem;
              color: #8e735B;
              margin-bottom: 1rem;
            }

            .report h3 {
              font-size: 1rem;
              color: #8e735B;
              margin-bottom: 1rem;
            }
        </style>
</head>
<body>
    <header>
      <div class="nav-links">
        <a href="memberHomepage.php">&larr; Back to Dashboard</a>
        </div>

    <h1>🏋️ Progress Tracker</h1>
    <p>Track your fitness journey creatively!</p>
  </header>

  <section class="tracker">
    <div class="card">
      <h2>⚖️ Daily Weight</h2>
      <form method="POST">
        <div style="text-align: center;" >
          <img src="weight.gif" alt="Fitness Animation" width="100">
        </div>
        <input type="number" name="weight" min="0" max="200" placeholder="Today's Weight (kg)">
        <button type="submit" name="save_weight">Save Weight</button>
      </form>
    </div>

    <div class="card">
      <h2>📏 Body Measurements</h2>
      <form method="POST">
        <input type="text" name="waist" placeholder="Waist (cm)">
        <input type="text" name="hip" placeholder="Hip (cm)">
        <input type="text" name="thigh" placeholder="Thigh (cm)">
        <button type="submit" name="save_measurements">Save</button>
      </form>
    </div>

    <div class="card">
      <h2>💧 Water & Sleep Log</h2>
      <form method="POST">
        <label>Water Intake (cups):</label>
        <input type="number" name="water" id="water" min="0" max="20" placeholder="Water Intake (cups)">
        <label>Sleep (hours):</label>
        <input type="number" name="sleep" id="sleep" min="0" max="24" placeholder="Sleep (hours)">
        <button type="submit" name="save_logs">Log Today</button>
      </form>
    </div>
  </section>
  
  <br><br>

  <section class="report" style="display: flex; flex-direction: column; align-items: auto; gap: 20px;">
    <h2>📊 Weekly Report</h2>
      <p id="report">Your weekly summary will appear here.</p>

    <!-- Row 1: Weight and Body Measurement -->
    <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; width: 100%;">
      <div style="flex: 1 1 45%;">
        <h3>💪🏻 Weight Chart</h3>
        <canvas id="chartWeight"></canvas>
      </div>
      <div style="flex: 1 1 45%;">
        <h3>🧍 Body Measurement Chart Report</h3>
        <canvas id="measurementChart"></canvas>
      </div>
    </div>

    <!-- Row 2: Water and Sleep -->
    <div style="width: 90%;">
      <h3>💧 Water and Sleep Chart 😴</h3>
      <canvas id="waterandsleepChart"></canvas>
    </div>
  </section>


  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <script>
    // Convert PHP arrays to JavaScript
    const weightLabels = <?= json_encode($weightDates); ?>;
    const weightData = <?= json_encode($weightValues); ?>;

    const measurementLabels = <?= json_encode($measurementDates); ?>;
    const measurementData = <?= json_encode($measurementValues); ?>;

    const labels = <?php echo json_encode($waterDates); ?>; 
    const waterData = <?php echo json_encode($waterValues); ?>;
    const sleepData = <?php echo json_encode($sleepValues); ?>; 

    // Weight Chart
    new Chart(document.getElementById('chartWeight'), {
      type: 'line',
      data: {
        labels: weightLabels,
        datasets: [{
          label: 'Weight (kg)',
          data: weightData,
          backgroundColor: 'rgba(142, 115, 91, 0.2)',
          borderColor: '#8E735B',
          fill: true,
          tension: 0.3
        }]
      }
    });
  
    const ctx = document.getElementById('measurementChart').getContext('2d');
    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: <?= json_encode($measurementDates) ?>,
        datasets: [
          {
            label: 'Waist (cm)',
            data: <?= json_encode($waistValues) ?>,
            borderColor: '#FF6384',
            fill: false
          },
          {
            label: 'Hip (cm)',
            data: <?= json_encode($hipValues) ?>,
            borderColor: '#36A2EB',
            fill: false
            },
          {
            label: 'Thigh (cm)',
            data: <?= json_encode($thighValues) ?>,
            borderColor: '#FFCE56',
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Body Measurements (cm)'
          }
        }
      }
    });


    // Water & Sleep Chart
    const ctx2 = document.getElementById('waterandsleepChart').getContext('2d');
    new Chart(ctx2, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Water Intake (cups)',
          data: waterData,
          backgroundColor: '#6EC6FF'
        },
        {
          label: 'Sleep Duration (hours)',
          data: sleepData,
          backgroundColor: '#A3D9A5'
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: 'Daily Water vs Sleep Tracking'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Amount'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Date'
          }
        }
      }
    }
    });
  </script>
</body>
</html>
