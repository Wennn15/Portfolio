-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 22, 2025 at 10:43 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sim`
--

-- --------------------------------------------------------

--
-- Table structure for table `body_measurements`
--

CREATE TABLE `body_measurements` (
  `bdm_measurement_ID` int(11) NOT NULL,
  `bdm_member_ID` int(11) NOT NULL,
  `bdm_waist` decimal(5,2) DEFAULT NULL,
  `bdm_hip` decimal(5,2) DEFAULT NULL,
  `bdm_thigh` decimal(5,2) DEFAULT NULL,
  `bdm_entry_date` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `body_measurements`
--

INSERT INTO `body_measurements` (`bdm_measurement_ID`, `bdm_member_ID`, `bdm_waist`, `bdm_hip`, `bdm_thigh`, `bdm_entry_date`) VALUES
(1, 33, 40.00, 50.00, 60.00, '2025-06-14'),
(2, 33, 50.00, 60.00, 70.00, '2025-06-13'),
(3, 33, 1.00, 2.00, 3.00, '2025-06-14'),
(4, 33, 45.00, 62.00, 55.00, '2025-06-16');

-- --------------------------------------------------------

--
-- Table structure for table `coach_profiles`
--

CREATE TABLE `coach_profiles` (
  `cpf_user_ID` int(11) DEFAULT NULL,
  `cpf_specialization_file` varchar(255) DEFAULT NULL,
  `cpf_coach_experience` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `coach_profiles`
--

INSERT INTO `coach_profiles` (`cpf_user_ID`, `cpf_specialization_file`, `cpf_coach_experience`) VALUES
(5, '0', 3),
(8, 'cert_683981b767fe3.pdf', 4),
(16, 'cert_683a78028b958.pdf', 1),
(35, 'cert_683db518cef1c.pdf', 5),
(38, 'cert_6850168e1b39f.jpg', 6);

-- --------------------------------------------------------

--
-- Table structure for table `daily_logs`
--

CREATE TABLE `daily_logs` (
  `dll_log_ID` int(11) NOT NULL,
  `dll_member_ID` int(11) NOT NULL,
  `dll_water_cups` int(11) DEFAULT NULL,
  `dll_sleep_hours` decimal(4,2) DEFAULT NULL,
  `dll_entry_date` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `daily_logs`
--

INSERT INTO `daily_logs` (`dll_log_ID`, `dll_member_ID`, `dll_water_cups`, `dll_sleep_hours`, `dll_entry_date`) VALUES
(1, 33, 10, 4.00, '2025-06-14'),
(2, 33, 3, 10.00, '2025-06-13'),
(3, 33, 8, 8.00, '2025-06-16');

-- --------------------------------------------------------

--
-- Table structure for table `journal_meals`
--

CREATE TABLE `journal_meals` (
  `jnm_meal_id` int(11) NOT NULL,
  `jnm_journal_id` int(11) NOT NULL,
  `jnm_meal_type` enum('breakfast','lunch','dinner','snack') NOT NULL,
  `jnm_food_name` varchar(100) NOT NULL,
  `jnm_portion_size` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `journal_meals`
--

INSERT INTO `journal_meals` (`jnm_meal_id`, `jnm_journal_id`, `jnm_meal_type`, `jnm_food_name`, `jnm_portion_size`) VALUES
(119, 12, 'breakfast', 'Rotiboy', '2'),
(136, 13, 'breakfast', 'Steak', '1 cup'),
(137, 13, 'lunch', 'Caesar Salad', '1 set'),
(138, 13, 'dinner', 'Burger', '1 set'),
(139, 13, 'snack', 'Super Ring', '1 pack'),
(146, 11, 'breakfast', 'Sandwich', '1 set'),
(147, 11, 'lunch', 'Pasta', '1 plate'),
(148, 11, 'lunch', 'Orange juice', '200ml'),
(149, 11, 'dinner', 'Ramyeon', '1 bowl'),
(150, 11, 'dinner', 'Cola', '1 tin'),
(151, 11, 'snack', 'Chips', '1 pack');

-- --------------------------------------------------------

--
-- Table structure for table `meal_plans`
--

CREATE TABLE `meal_plans` (
  `mpl_id` int(11) NOT NULL,
  `mpl_user_id` int(11) NOT NULL,
  `mpl_title` varchar(255) DEFAULT NULL,
  `mpl_plan_data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`mpl_plan_data`)),
  `mpl_created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `meal_plans`
--

INSERT INTO `meal_plans` (`mpl_id`, `mpl_user_id`, `mpl_title`, `mpl_plan_data`, `mpl_created_at`) VALUES
(1, 37, 'Weekly Diet Plan', '[{\"breakfast\":{\"name\":\"Overnight Oats\",\"calories\":320,\"protein\":12,\"carbs\":50,\"fat\":8,\"price\":3.2,\"groceryList\":[{\"item\":\"Oats\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Rolled oats, gluten-free if needed\"},{\"item\":\"Plant Milk\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Almond, soy, or oat milk\"},{\"item\":\"Chia Seeds\",\"quantity\":\"1 tbsp\",\"notes\":\"For added nutrition\"},{\"item\":\"Fresh Fruits\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Berries, banana, or other fruits\"},{\"item\":\"Honey or Maple Syrup\",\"quantity\":\"1 tsp\",\"notes\":\"Optional sweetener\"}],\"cookingInstructions\":[\"Combine oats, milk, and chia seeds in a jar\",\"Stir well to mix ingredients\",\"Refrigerate overnight or at least 4 hours\",\"In the morning, top with fresh fruits and honey or maple syrup if desired\"]},\"lunch\":{\"name\":\"Keto Chicken Caesar Salad\",\"calories\":390,\"protein\":32,\"carbs\":6,\"fat\":25,\"price\":8.9,\"groceryList\":[{\"item\":\"Chicken Breast\",\"quantity\":\"120g\",\"notes\":\"Grilled\"},{\"item\":\"Romaine Lettuce\",\"quantity\":\"2 cups\",\"notes\":\"Chopped\"},{\"item\":\"Parmesan Cheese\",\"quantity\":\"2 tbsp\",\"notes\":\"Shredded\"},{\"item\":\"Caesar Dressing\",\"quantity\":\"2 tbsp\",\"notes\":\"Low-carb\"}],\"cookingInstructions\":[\"Toss lettuce with dressing\",\"Top with grilled chicken and parmesan\"]},\"dinner\":{\"name\":\"Regular Beef Stew\",\"calories\":520,\"protein\":32,\"carbs\":40,\"fat\":22,\"price\":10.5,\"groceryList\":[{\"item\":\"Beef\",\"quantity\":\"120g\",\"notes\":\"Cubed\"},{\"item\":\"Potato\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Diced\"},{\"item\":\"Carrot\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Diced\"},{\"item\":\"Onion\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Diced\"}],\"cookingInstructions\":[\"Simmer beef and vegetables until tender\",\"Serve hot\"]},\"snack\":{\"name\":\"Vegetarian Fruit Parfait\",\"calories\":180,\"protein\":6,\"carbs\":32,\"fat\":4,\"price\":3,\"groceryList\":[{\"item\":\"Yogurt\",\"quantity\":\"1\\/2 cup\",\"notes\":\"\"},{\"item\":\"Mixed Fruit\",\"quantity\":\"1\\/2 cup\",\"notes\":\"\"},{\"item\":\"Granola\",\"quantity\":\"2 tbsp\",\"notes\":\"Gluten-free if needed\"}],\"cookingInstructions\":[\"Layer yogurt, fruit, and granola in a cup\"]},\"totalCalories\":1410,\"totalPrice\":25.6},{\"breakfast\":{\"name\":\"Vegetarian Breakfast Burrito\",\"calories\":400,\"protein\":16,\"carbs\":55,\"fat\":12,\"price\":4.8,\"groceryList\":[{\"item\":\"Tortilla\",\"quantity\":\"1\",\"notes\":\"Whole wheat\"},{\"item\":\"Eggs\",\"quantity\":\"2\",\"notes\":\"Scrambled\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Diced\"},{\"item\":\"Cheese\",\"quantity\":\"2 tbsp\",\"notes\":\"Shredded\"}],\"cookingInstructions\":[\"Scramble eggs with bell pepper\",\"Fill tortilla with eggs and cheese\",\"Roll up and serve\"]},\"lunch\":{\"name\":\"Regular Chicken Rice Bowl\",\"calories\":480,\"protein\":28,\"carbs\":60,\"fat\":12,\"price\":8.2,\"groceryList\":[{\"item\":\"Rice\",\"quantity\":\"1 cup\",\"notes\":\"Cooked\"},{\"item\":\"Chicken Breast\",\"quantity\":\"100g\",\"notes\":\"Grilled\"},{\"item\":\"Broccoli\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Steamed\"},{\"item\":\"Soy Sauce\",\"quantity\":\"1 tbsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Arrange rice, chicken, and broccoli in a bowl\",\"Drizzle with soy sauce and serve\"]},\"dinner\":{\"name\":\"Vegetable Pasta\",\"calories\":450,\"protein\":14,\"carbs\":65,\"fat\":15,\"price\":7.5,\"groceryList\":[{\"item\":\"Pasta\",\"quantity\":\"80g\",\"notes\":\"Dry weight\"},{\"item\":\"Zucchini\",\"quantity\":\"1\\/2\",\"notes\":\"Sliced\"},{\"item\":\"Bell Peppers\",\"quantity\":\"1\\/2\",\"notes\":\"Diced\"},{\"item\":\"Cherry Tomatoes\",\"quantity\":\"10\",\"notes\":\"Halved\"},{\"item\":\"Garlic\",\"quantity\":\"2 cloves\",\"notes\":\"Minced\"},{\"item\":\"Olive Oil\",\"quantity\":\"2 tbsp\",\"notes\":\"For cooking and dressing\"},{\"item\":\"Basil\",\"quantity\":\"2 tbsp\",\"notes\":\"Fresh, torn\"}],\"cookingInstructions\":[\"Cook pasta according to package instructions\",\"Heat olive oil in a pan over medium heat\",\"Saut\\u00e9 garlic until fragrant\",\"Add zucchini and bell peppers, cook until softened\",\"Add cherry tomatoes and cook for 2 minutes\",\"Drain pasta and add to the pan with vegetables\",\"Toss everything together with additional olive oil if needed\",\"Garnish with fresh basil before serving\"]},\"snack\":{\"name\":\"Apple with Almond Butter\",\"calories\":200,\"protein\":5,\"carbs\":25,\"fat\":10,\"price\":2.8,\"groceryList\":[{\"item\":\"Apple\",\"quantity\":\"1 medium\",\"notes\":\"Any variety\"},{\"item\":\"Almond Butter\",\"quantity\":\"1 tbsp\",\"notes\":\"No added sugar\"}],\"cookingInstructions\":[\"Wash and slice the apple\",\"Serve with almond butter for dipping\"]},\"totalCalories\":1530,\"totalPrice\":23.3},{\"breakfast\":{\"name\":\"Vegetarian Breakfast Burrito\",\"calories\":400,\"protein\":16,\"carbs\":55,\"fat\":12,\"price\":4.8,\"groceryList\":[{\"item\":\"Tortilla\",\"quantity\":\"1\",\"notes\":\"Whole wheat\"},{\"item\":\"Eggs\",\"quantity\":\"2\",\"notes\":\"Scrambled\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Diced\"},{\"item\":\"Cheese\",\"quantity\":\"2 tbsp\",\"notes\":\"Shredded\"}],\"cookingInstructions\":[\"Scramble eggs with bell pepper\",\"Fill tortilla with eggs and cheese\",\"Roll up and serve\"]},\"lunch\":{\"name\":\"Mediterranean Lentil Bowl\",\"calories\":400,\"protein\":18,\"carbs\":60,\"fat\":10,\"price\":5.9,\"groceryList\":[{\"item\":\"Green or Brown Lentils\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Uncooked\"},{\"item\":\"Cucumber\",\"quantity\":\"1\\/4\",\"notes\":\"Diced\"},{\"item\":\"Cherry Tomatoes\",\"quantity\":\"5-6\",\"notes\":\"Halved\"},{\"item\":\"Red Onion\",\"quantity\":\"2 tbsp\",\"notes\":\"Finely chopped\"},{\"item\":\"Parsley\",\"quantity\":\"2 tbsp\",\"notes\":\"Chopped\"},{\"item\":\"Olive Oil\",\"quantity\":\"1 tbsp\",\"notes\":\"For dressing\"},{\"item\":\"Lemon\",\"quantity\":\"1\\/4\",\"notes\":\"For juice\"}],\"cookingInstructions\":[\"Cook lentils according to package instructions\",\"Combine cooked lentils, cucumber, tomatoes, red onion, and parsley\",\"Whisk together olive oil, lemon juice, salt, and pepper\",\"Drizzle dressing over lentil mixture and toss gently\",\"Serve at room temperature or chilled\"]},\"dinner\":{\"name\":\"Regular Beef Stew\",\"calories\":520,\"protein\":32,\"carbs\":40,\"fat\":22,\"price\":10.5,\"groceryList\":[{\"item\":\"Beef\",\"quantity\":\"120g\",\"notes\":\"Cubed\"},{\"item\":\"Potato\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Diced\"},{\"item\":\"Carrot\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Diced\"},{\"item\":\"Onion\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Diced\"}],\"cookingInstructions\":[\"Simmer beef and vegetables until tender\",\"Serve hot\"]},\"snack\":{\"name\":\"Vegetarian Fruit Parfait\",\"calories\":180,\"protein\":6,\"carbs\":32,\"fat\":4,\"price\":3,\"groceryList\":[{\"item\":\"Yogurt\",\"quantity\":\"1\\/2 cup\",\"notes\":\"\"},{\"item\":\"Mixed Fruit\",\"quantity\":\"1\\/2 cup\",\"notes\":\"\"},{\"item\":\"Granola\",\"quantity\":\"2 tbsp\",\"notes\":\"Gluten-free if needed\"}],\"cookingInstructions\":[\"Layer yogurt, fruit, and granola in a cup\"]},\"totalCalories\":1500,\"totalPrice\":24.2},{\"breakfast\":{\"name\":\"Regular French Toast\",\"calories\":330,\"protein\":10,\"carbs\":45,\"fat\":12,\"price\":3.9,\"groceryList\":[{\"item\":\"Bread\",\"quantity\":\"2 slices\",\"notes\":\"\"},{\"item\":\"Egg\",\"quantity\":\"1\",\"notes\":\"Beaten\"},{\"item\":\"Milk\",\"quantity\":\"1\\/4 cup\",\"notes\":\"\"},{\"item\":\"Cinnamon\",\"quantity\":\"1\\/2 tsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Dip bread in egg and milk mixture\",\"Cook on skillet until golden brown\",\"Sprinkle with cinnamon\"]},\"lunch\":{\"name\":\"Vegetarian Caprese Sandwich\",\"calories\":410,\"protein\":15,\"carbs\":48,\"fat\":16,\"price\":6.1,\"groceryList\":[{\"item\":\"Ciabatta Bread\",\"quantity\":\"1 roll\",\"notes\":\"\"},{\"item\":\"Mozzarella\",\"quantity\":\"2 slices\",\"notes\":\"Fresh\"},{\"item\":\"Tomato\",\"quantity\":\"2 slices\",\"notes\":\"\"},{\"item\":\"Basil\",\"quantity\":\"4 leaves\",\"notes\":\"Fresh\"},{\"item\":\"Olive Oil\",\"quantity\":\"1 tsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Layer mozzarella, tomato, and basil on bread\",\"Drizzle with olive oil and serve\"]},\"dinner\":{\"name\":\"Gluten-Free Chicken Stir Fry\",\"calories\":410,\"protein\":28,\"carbs\":35,\"fat\":14,\"price\":8.8,\"groceryList\":[{\"item\":\"Chicken Breast\",\"quantity\":\"100g\",\"notes\":\"Sliced\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Sliced\"},{\"item\":\"Broccoli\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Florets\"},{\"item\":\"Gluten-Free Soy Sauce\",\"quantity\":\"1 tbsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Stir fry chicken and vegetables\",\"Add soy sauce and serve\"]},\"snack\":{\"name\":\"Greek Yogurt with Honey\",\"calories\":150,\"protein\":15,\"carbs\":12,\"fat\":3,\"price\":2.5,\"groceryList\":[{\"item\":\"Greek Yogurt\",\"quantity\":\"150g\",\"notes\":\"Plain, unflavored\"},{\"item\":\"Honey\",\"quantity\":\"1 tsp\",\"notes\":\"Raw honey if possible\"}],\"cookingInstructions\":[\"Place Greek yogurt in a bowl\",\"Drizzle with honey\",\"Optional: add a sprinkle of cinnamon or a few berries\"]},\"totalCalories\":1300,\"totalPrice\":21.3},{\"breakfast\":{\"name\":\"Vegetarian Breakfast Burrito\",\"calories\":400,\"protein\":16,\"carbs\":55,\"fat\":12,\"price\":4.8,\"groceryList\":[{\"item\":\"Tortilla\",\"quantity\":\"1\",\"notes\":\"Whole wheat\"},{\"item\":\"Eggs\",\"quantity\":\"2\",\"notes\":\"Scrambled\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Diced\"},{\"item\":\"Cheese\",\"quantity\":\"2 tbsp\",\"notes\":\"Shredded\"}],\"cookingInstructions\":[\"Scramble eggs with bell pepper\",\"Fill tortilla with eggs and cheese\",\"Roll up and serve\"]},\"lunch\":{\"name\":\"Vegan Buddha Bowl\",\"calories\":420,\"protein\":14,\"carbs\":65,\"fat\":12,\"price\":7.2,\"groceryList\":[{\"item\":\"Brown Rice\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Cooked\"},{\"item\":\"Chickpeas\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Canned, drained\"},{\"item\":\"Roasted Sweet Potato\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Cubed\"},{\"item\":\"Spinach\",\"quantity\":\"1 cup\",\"notes\":\"Fresh\"},{\"item\":\"Tahini\",\"quantity\":\"1 tbsp\",\"notes\":\"For dressing\"}],\"cookingInstructions\":[\"Arrange rice, chickpeas, sweet potato, and spinach in a bowl\",\"Drizzle with tahini and serve\"]},\"dinner\":{\"name\":\"Gluten-Free Chicken Stir Fry\",\"calories\":410,\"protein\":28,\"carbs\":35,\"fat\":14,\"price\":8.8,\"groceryList\":[{\"item\":\"Chicken Breast\",\"quantity\":\"100g\",\"notes\":\"Sliced\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Sliced\"},{\"item\":\"Broccoli\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Florets\"},{\"item\":\"Gluten-Free Soy Sauce\",\"quantity\":\"1 tbsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Stir fry chicken and vegetables\",\"Add soy sauce and serve\"]},\"snack\":{\"name\":\"Regular Crackers & Cheese\",\"calories\":210,\"protein\":7,\"carbs\":24,\"fat\":10,\"price\":3.2,\"groceryList\":[{\"item\":\"Crackers\",\"quantity\":\"6\",\"notes\":\"\"},{\"item\":\"Cheese\",\"quantity\":\"2 slices\",\"notes\":\"\"}],\"cookingInstructions\":[\"Serve crackers with cheese\"]},\"totalCalories\":1440,\"totalPrice\":24},{\"breakfast\":{\"name\":\"Regular French Toast\",\"calories\":330,\"protein\":10,\"carbs\":45,\"fat\":12,\"price\":3.9,\"groceryList\":[{\"item\":\"Bread\",\"quantity\":\"2 slices\",\"notes\":\"\"},{\"item\":\"Egg\",\"quantity\":\"1\",\"notes\":\"Beaten\"},{\"item\":\"Milk\",\"quantity\":\"1\\/4 cup\",\"notes\":\"\"},{\"item\":\"Cinnamon\",\"quantity\":\"1\\/2 tsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Dip bread in egg and milk mixture\",\"Cook on skillet until golden brown\",\"Sprinkle with cinnamon\"]},\"lunch\":{\"name\":\"Regular Chicken Rice Bowl\",\"calories\":480,\"protein\":28,\"carbs\":60,\"fat\":12,\"price\":8.2,\"groceryList\":[{\"item\":\"Rice\",\"quantity\":\"1 cup\",\"notes\":\"Cooked\"},{\"item\":\"Chicken Breast\",\"quantity\":\"100g\",\"notes\":\"Grilled\"},{\"item\":\"Broccoli\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Steamed\"},{\"item\":\"Soy Sauce\",\"quantity\":\"1 tbsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Arrange rice, chicken, and broccoli in a bowl\",\"Drizzle with soy sauce and serve\"]},\"dinner\":{\"name\":\"Vegetarian Lasagna\",\"calories\":480,\"protein\":18,\"carbs\":65,\"fat\":16,\"price\":9.2,\"groceryList\":[{\"item\":\"Lasagna Noodles\",\"quantity\":\"2 sheets\",\"notes\":\"\"},{\"item\":\"Ricotta Cheese\",\"quantity\":\"1\\/4 cup\",\"notes\":\"\"},{\"item\":\"Spinach\",\"quantity\":\"1\\/2 cup\",\"notes\":\"\"},{\"item\":\"Tomato Sauce\",\"quantity\":\"1\\/4 cup\",\"notes\":\"\"}],\"cookingInstructions\":[\"Layer noodles, cheese, spinach, and sauce\",\"Bake until bubbly\"]},\"snack\":{\"name\":\"Hummus with Veggie Sticks\",\"calories\":180,\"protein\":6,\"carbs\":20,\"fat\":8,\"price\":3.2,\"groceryList\":[{\"item\":\"Hummus\",\"quantity\":\"3 tbsp\",\"notes\":\"Store-bought or homemade\"},{\"item\":\"Carrot\",\"quantity\":\"1 medium\",\"notes\":\"Cut into sticks\"},{\"item\":\"Celery\",\"quantity\":\"2 stalks\",\"notes\":\"Cut into sticks\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/4\",\"notes\":\"Cut into strips\"}],\"cookingInstructions\":[\"Wash and cut vegetables into sticks\\/strips\",\"Serve with hummus for dipping\"]},\"totalCalories\":1470,\"totalPrice\":24.499999999999996},{\"breakfast\":{\"name\":\"Vegan Pancakes\",\"calories\":310,\"protein\":9,\"carbs\":58,\"fat\":7,\"price\":4.2,\"groceryList\":[{\"item\":\"Flour\",\"quantity\":\"1 cup\",\"notes\":\"All-purpose or gluten-free\"},{\"item\":\"Plant Milk\",\"quantity\":\"1 cup\",\"notes\":\"Almond, soy, or oat\"},{\"item\":\"Baking Powder\",\"quantity\":\"1 tsp\",\"notes\":\"\"},{\"item\":\"Maple Syrup\",\"quantity\":\"1 tbsp\",\"notes\":\"For serving\"}],\"cookingInstructions\":[\"Mix flour, baking powder, and plant milk to form batter\",\"Cook pancakes on a non-stick pan until golden\",\"Serve with maple syrup\"]},\"lunch\":{\"name\":\"Keto Chicken Caesar Salad\",\"calories\":390,\"protein\":32,\"carbs\":6,\"fat\":25,\"price\":8.9,\"groceryList\":[{\"item\":\"Chicken Breast\",\"quantity\":\"120g\",\"notes\":\"Grilled\"},{\"item\":\"Romaine Lettuce\",\"quantity\":\"2 cups\",\"notes\":\"Chopped\"},{\"item\":\"Parmesan Cheese\",\"quantity\":\"2 tbsp\",\"notes\":\"Shredded\"},{\"item\":\"Caesar Dressing\",\"quantity\":\"2 tbsp\",\"notes\":\"Low-carb\"}],\"cookingInstructions\":[\"Toss lettuce with dressing\",\"Top with grilled chicken and parmesan\"]},\"dinner\":{\"name\":\"Beef Stir Fry\",\"calories\":420,\"protein\":30,\"carbs\":25,\"fat\":20,\"price\":9.8,\"groceryList\":[{\"item\":\"Beef Sirloin\",\"quantity\":\"150g\",\"notes\":\"Thinly sliced\"},{\"item\":\"Bell Peppers\",\"quantity\":\"1\",\"notes\":\"Sliced\"},{\"item\":\"Broccoli\",\"quantity\":\"1 cup\",\"notes\":\"Florets\"},{\"item\":\"Carrots\",\"quantity\":\"1\",\"notes\":\"Julienned\"},{\"item\":\"Soy Sauce\",\"quantity\":\"2 tbsp\",\"notes\":\"Low-sodium\"},{\"item\":\"Garlic\",\"quantity\":\"2 cloves\",\"notes\":\"Minced\"},{\"item\":\"Ginger\",\"quantity\":\"1 tsp\",\"notes\":\"Grated\"},{\"item\":\"Sesame Oil\",\"quantity\":\"1 tsp\",\"notes\":\"For flavor\"}],\"cookingInstructions\":[\"Marinate beef slices in half of the soy sauce for 15 minutes\",\"Heat oil in a wok or large pan over high heat\",\"Cook beef until browned, then remove from pan\",\"In the same pan, stir-fry garlic and ginger for 30 seconds\",\"Add vegetables and stir-fry until crisp-tender\",\"Return beef to the pan\",\"Add remaining soy sauce and sesame oil\",\"Stir to combine and cook for another minute\",\"Serve hot, optionally over rice\"]},\"snack\":{\"name\":\"Regular Crackers & Cheese\",\"calories\":210,\"protein\":7,\"carbs\":24,\"fat\":10,\"price\":3.2,\"groceryList\":[{\"item\":\"Crackers\",\"quantity\":\"6\",\"notes\":\"\"},{\"item\":\"Cheese\",\"quantity\":\"2 slices\",\"notes\":\"\"}],\"cookingInstructions\":[\"Serve crackers with cheese\"]},\"totalCalories\":1330,\"totalPrice\":26.1}]', '2025-06-22 15:47:18'),
(2, 37, 'Weekly Diet Plan', '[{\"breakfast\":{\"name\":\"Overnight Oats\",\"calories\":320,\"protein\":12,\"carbs\":50,\"fat\":8,\"price\":3.2,\"groceryList\":[{\"item\":\"Oats\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Rolled oats, gluten-free if needed\"},{\"item\":\"Plant Milk\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Almond, soy, or oat milk\"},{\"item\":\"Chia Seeds\",\"quantity\":\"1 tbsp\",\"notes\":\"For added nutrition\"},{\"item\":\"Fresh Fruits\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Berries, banana, or other fruits\"},{\"item\":\"Honey or Maple Syrup\",\"quantity\":\"1 tsp\",\"notes\":\"Optional sweetener\"}],\"cookingInstructions\":[\"Combine oats, milk, and chia seeds in a jar\",\"Stir well to mix ingredients\",\"Refrigerate overnight or at least 4 hours\",\"In the morning, top with fresh fruits and honey or maple syrup if desired\"]},\"lunch\":{\"name\":\"Keto Chicken Caesar Salad\",\"calories\":390,\"protein\":32,\"carbs\":6,\"fat\":25,\"price\":8.9,\"groceryList\":[{\"item\":\"Chicken Breast\",\"quantity\":\"120g\",\"notes\":\"Grilled\"},{\"item\":\"Romaine Lettuce\",\"quantity\":\"2 cups\",\"notes\":\"Chopped\"},{\"item\":\"Parmesan Cheese\",\"quantity\":\"2 tbsp\",\"notes\":\"Shredded\"},{\"item\":\"Caesar Dressing\",\"quantity\":\"2 tbsp\",\"notes\":\"Low-carb\"}],\"cookingInstructions\":[\"Toss lettuce with dressing\",\"Top with grilled chicken and parmesan\"]},\"dinner\":{\"name\":\"Regular Beef Stew\",\"calories\":520,\"protein\":32,\"carbs\":40,\"fat\":22,\"price\":10.5,\"groceryList\":[{\"item\":\"Beef\",\"quantity\":\"120g\",\"notes\":\"Cubed\"},{\"item\":\"Potato\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Diced\"},{\"item\":\"Carrot\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Diced\"},{\"item\":\"Onion\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Diced\"}],\"cookingInstructions\":[\"Simmer beef and vegetables until tender\",\"Serve hot\"]},\"snack\":{\"name\":\"Vegetarian Fruit Parfait\",\"calories\":180,\"protein\":6,\"carbs\":32,\"fat\":4,\"price\":3,\"groceryList\":[{\"item\":\"Yogurt\",\"quantity\":\"1\\/2 cup\",\"notes\":\"\"},{\"item\":\"Mixed Fruit\",\"quantity\":\"1\\/2 cup\",\"notes\":\"\"},{\"item\":\"Granola\",\"quantity\":\"2 tbsp\",\"notes\":\"Gluten-free if needed\"}],\"cookingInstructions\":[\"Layer yogurt, fruit, and granola in a cup\"]},\"totalCalories\":1410,\"totalPrice\":25.6},{\"breakfast\":{\"name\":\"Vegetarian Breakfast Burrito\",\"calories\":400,\"protein\":16,\"carbs\":55,\"fat\":12,\"price\":4.8,\"groceryList\":[{\"item\":\"Tortilla\",\"quantity\":\"1\",\"notes\":\"Whole wheat\"},{\"item\":\"Eggs\",\"quantity\":\"2\",\"notes\":\"Scrambled\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Diced\"},{\"item\":\"Cheese\",\"quantity\":\"2 tbsp\",\"notes\":\"Shredded\"}],\"cookingInstructions\":[\"Scramble eggs with bell pepper\",\"Fill tortilla with eggs and cheese\",\"Roll up and serve\"]},\"lunch\":{\"name\":\"Regular Chicken Rice Bowl\",\"calories\":480,\"protein\":28,\"carbs\":60,\"fat\":12,\"price\":8.2,\"groceryList\":[{\"item\":\"Rice\",\"quantity\":\"1 cup\",\"notes\":\"Cooked\"},{\"item\":\"Chicken Breast\",\"quantity\":\"100g\",\"notes\":\"Grilled\"},{\"item\":\"Broccoli\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Steamed\"},{\"item\":\"Soy Sauce\",\"quantity\":\"1 tbsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Arrange rice, chicken, and broccoli in a bowl\",\"Drizzle with soy sauce and serve\"]},\"dinner\":{\"name\":\"Vegetable Pasta\",\"calories\":450,\"protein\":14,\"carbs\":65,\"fat\":15,\"price\":7.5,\"groceryList\":[{\"item\":\"Pasta\",\"quantity\":\"80g\",\"notes\":\"Dry weight\"},{\"item\":\"Zucchini\",\"quantity\":\"1\\/2\",\"notes\":\"Sliced\"},{\"item\":\"Bell Peppers\",\"quantity\":\"1\\/2\",\"notes\":\"Diced\"},{\"item\":\"Cherry Tomatoes\",\"quantity\":\"10\",\"notes\":\"Halved\"},{\"item\":\"Garlic\",\"quantity\":\"2 cloves\",\"notes\":\"Minced\"},{\"item\":\"Olive Oil\",\"quantity\":\"2 tbsp\",\"notes\":\"For cooking and dressing\"},{\"item\":\"Basil\",\"quantity\":\"2 tbsp\",\"notes\":\"Fresh, torn\"}],\"cookingInstructions\":[\"Cook pasta according to package instructions\",\"Heat olive oil in a pan over medium heat\",\"Saut\\u00e9 garlic until fragrant\",\"Add zucchini and bell peppers, cook until softened\",\"Add cherry tomatoes and cook for 2 minutes\",\"Drain pasta and add to the pan with vegetables\",\"Toss everything together with additional olive oil if needed\",\"Garnish with fresh basil before serving\"]},\"snack\":{\"name\":\"Apple with Almond Butter\",\"calories\":200,\"protein\":5,\"carbs\":25,\"fat\":10,\"price\":2.8,\"groceryList\":[{\"item\":\"Apple\",\"quantity\":\"1 medium\",\"notes\":\"Any variety\"},{\"item\":\"Almond Butter\",\"quantity\":\"1 tbsp\",\"notes\":\"No added sugar\"}],\"cookingInstructions\":[\"Wash and slice the apple\",\"Serve with almond butter for dipping\"]},\"totalCalories\":1530,\"totalPrice\":23.3},{\"breakfast\":{\"name\":\"Vegetarian Breakfast Burrito\",\"calories\":400,\"protein\":16,\"carbs\":55,\"fat\":12,\"price\":4.8,\"groceryList\":[{\"item\":\"Tortilla\",\"quantity\":\"1\",\"notes\":\"Whole wheat\"},{\"item\":\"Eggs\",\"quantity\":\"2\",\"notes\":\"Scrambled\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Diced\"},{\"item\":\"Cheese\",\"quantity\":\"2 tbsp\",\"notes\":\"Shredded\"}],\"cookingInstructions\":[\"Scramble eggs with bell pepper\",\"Fill tortilla with eggs and cheese\",\"Roll up and serve\"]},\"lunch\":{\"name\":\"Mediterranean Lentil Bowl\",\"calories\":400,\"protein\":18,\"carbs\":60,\"fat\":10,\"price\":5.9,\"groceryList\":[{\"item\":\"Green or Brown Lentils\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Uncooked\"},{\"item\":\"Cucumber\",\"quantity\":\"1\\/4\",\"notes\":\"Diced\"},{\"item\":\"Cherry Tomatoes\",\"quantity\":\"5-6\",\"notes\":\"Halved\"},{\"item\":\"Red Onion\",\"quantity\":\"2 tbsp\",\"notes\":\"Finely chopped\"},{\"item\":\"Parsley\",\"quantity\":\"2 tbsp\",\"notes\":\"Chopped\"},{\"item\":\"Olive Oil\",\"quantity\":\"1 tbsp\",\"notes\":\"For dressing\"},{\"item\":\"Lemon\",\"quantity\":\"1\\/4\",\"notes\":\"For juice\"}],\"cookingInstructions\":[\"Cook lentils according to package instructions\",\"Combine cooked lentils, cucumber, tomatoes, red onion, and parsley\",\"Whisk together olive oil, lemon juice, salt, and pepper\",\"Drizzle dressing over lentil mixture and toss gently\",\"Serve at room temperature or chilled\"]},\"dinner\":{\"name\":\"Regular Beef Stew\",\"calories\":520,\"protein\":32,\"carbs\":40,\"fat\":22,\"price\":10.5,\"groceryList\":[{\"item\":\"Beef\",\"quantity\":\"120g\",\"notes\":\"Cubed\"},{\"item\":\"Potato\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Diced\"},{\"item\":\"Carrot\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Diced\"},{\"item\":\"Onion\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Diced\"}],\"cookingInstructions\":[\"Simmer beef and vegetables until tender\",\"Serve hot\"]},\"snack\":{\"name\":\"Vegetarian Fruit Parfait\",\"calories\":180,\"protein\":6,\"carbs\":32,\"fat\":4,\"price\":3,\"groceryList\":[{\"item\":\"Yogurt\",\"quantity\":\"1\\/2 cup\",\"notes\":\"\"},{\"item\":\"Mixed Fruit\",\"quantity\":\"1\\/2 cup\",\"notes\":\"\"},{\"item\":\"Granola\",\"quantity\":\"2 tbsp\",\"notes\":\"Gluten-free if needed\"}],\"cookingInstructions\":[\"Layer yogurt, fruit, and granola in a cup\"]},\"totalCalories\":1500,\"totalPrice\":24.2},{\"breakfast\":{\"name\":\"Regular French Toast\",\"calories\":330,\"protein\":10,\"carbs\":45,\"fat\":12,\"price\":3.9,\"groceryList\":[{\"item\":\"Bread\",\"quantity\":\"2 slices\",\"notes\":\"\"},{\"item\":\"Egg\",\"quantity\":\"1\",\"notes\":\"Beaten\"},{\"item\":\"Milk\",\"quantity\":\"1\\/4 cup\",\"notes\":\"\"},{\"item\":\"Cinnamon\",\"quantity\":\"1\\/2 tsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Dip bread in egg and milk mixture\",\"Cook on skillet until golden brown\",\"Sprinkle with cinnamon\"]},\"lunch\":{\"name\":\"Vegetarian Caprese Sandwich\",\"calories\":410,\"protein\":15,\"carbs\":48,\"fat\":16,\"price\":6.1,\"groceryList\":[{\"item\":\"Ciabatta Bread\",\"quantity\":\"1 roll\",\"notes\":\"\"},{\"item\":\"Mozzarella\",\"quantity\":\"2 slices\",\"notes\":\"Fresh\"},{\"item\":\"Tomato\",\"quantity\":\"2 slices\",\"notes\":\"\"},{\"item\":\"Basil\",\"quantity\":\"4 leaves\",\"notes\":\"Fresh\"},{\"item\":\"Olive Oil\",\"quantity\":\"1 tsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Layer mozzarella, tomato, and basil on bread\",\"Drizzle with olive oil and serve\"]},\"dinner\":{\"name\":\"Gluten-Free Chicken Stir Fry\",\"calories\":410,\"protein\":28,\"carbs\":35,\"fat\":14,\"price\":8.8,\"groceryList\":[{\"item\":\"Chicken Breast\",\"quantity\":\"100g\",\"notes\":\"Sliced\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Sliced\"},{\"item\":\"Broccoli\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Florets\"},{\"item\":\"Gluten-Free Soy Sauce\",\"quantity\":\"1 tbsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Stir fry chicken and vegetables\",\"Add soy sauce and serve\"]},\"snack\":{\"name\":\"Greek Yogurt with Honey\",\"calories\":150,\"protein\":15,\"carbs\":12,\"fat\":3,\"price\":2.5,\"groceryList\":[{\"item\":\"Greek Yogurt\",\"quantity\":\"150g\",\"notes\":\"Plain, unflavored\"},{\"item\":\"Honey\",\"quantity\":\"1 tsp\",\"notes\":\"Raw honey if possible\"}],\"cookingInstructions\":[\"Place Greek yogurt in a bowl\",\"Drizzle with honey\",\"Optional: add a sprinkle of cinnamon or a few berries\"]},\"totalCalories\":1300,\"totalPrice\":21.3},{\"breakfast\":{\"name\":\"Vegetarian Breakfast Burrito\",\"calories\":400,\"protein\":16,\"carbs\":55,\"fat\":12,\"price\":4.8,\"groceryList\":[{\"item\":\"Tortilla\",\"quantity\":\"1\",\"notes\":\"Whole wheat\"},{\"item\":\"Eggs\",\"quantity\":\"2\",\"notes\":\"Scrambled\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/4 cup\",\"notes\":\"Diced\"},{\"item\":\"Cheese\",\"quantity\":\"2 tbsp\",\"notes\":\"Shredded\"}],\"cookingInstructions\":[\"Scramble eggs with bell pepper\",\"Fill tortilla with eggs and cheese\",\"Roll up and serve\"]},\"lunch\":{\"name\":\"Vegan Buddha Bowl\",\"calories\":420,\"protein\":14,\"carbs\":65,\"fat\":12,\"price\":7.2,\"groceryList\":[{\"item\":\"Brown Rice\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Cooked\"},{\"item\":\"Chickpeas\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Canned, drained\"},{\"item\":\"Roasted Sweet Potato\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Cubed\"},{\"item\":\"Spinach\",\"quantity\":\"1 cup\",\"notes\":\"Fresh\"},{\"item\":\"Tahini\",\"quantity\":\"1 tbsp\",\"notes\":\"For dressing\"}],\"cookingInstructions\":[\"Arrange rice, chickpeas, sweet potato, and spinach in a bowl\",\"Drizzle with tahini and serve\"]},\"dinner\":{\"name\":\"Gluten-Free Chicken Stir Fry\",\"calories\":410,\"protein\":28,\"carbs\":35,\"fat\":14,\"price\":8.8,\"groceryList\":[{\"item\":\"Chicken Breast\",\"quantity\":\"100g\",\"notes\":\"Sliced\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Sliced\"},{\"item\":\"Broccoli\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Florets\"},{\"item\":\"Gluten-Free Soy Sauce\",\"quantity\":\"1 tbsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Stir fry chicken and vegetables\",\"Add soy sauce and serve\"]},\"snack\":{\"name\":\"Regular Crackers & Cheese\",\"calories\":210,\"protein\":7,\"carbs\":24,\"fat\":10,\"price\":3.2,\"groceryList\":[{\"item\":\"Crackers\",\"quantity\":\"6\",\"notes\":\"\"},{\"item\":\"Cheese\",\"quantity\":\"2 slices\",\"notes\":\"\"}],\"cookingInstructions\":[\"Serve crackers with cheese\"]},\"totalCalories\":1440,\"totalPrice\":24},{\"breakfast\":{\"name\":\"Regular French Toast\",\"calories\":330,\"protein\":10,\"carbs\":45,\"fat\":12,\"price\":3.9,\"groceryList\":[{\"item\":\"Bread\",\"quantity\":\"2 slices\",\"notes\":\"\"},{\"item\":\"Egg\",\"quantity\":\"1\",\"notes\":\"Beaten\"},{\"item\":\"Milk\",\"quantity\":\"1\\/4 cup\",\"notes\":\"\"},{\"item\":\"Cinnamon\",\"quantity\":\"1\\/2 tsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Dip bread in egg and milk mixture\",\"Cook on skillet until golden brown\",\"Sprinkle with cinnamon\"]},\"lunch\":{\"name\":\"Regular Chicken Rice Bowl\",\"calories\":480,\"protein\":28,\"carbs\":60,\"fat\":12,\"price\":8.2,\"groceryList\":[{\"item\":\"Rice\",\"quantity\":\"1 cup\",\"notes\":\"Cooked\"},{\"item\":\"Chicken Breast\",\"quantity\":\"100g\",\"notes\":\"Grilled\"},{\"item\":\"Broccoli\",\"quantity\":\"1\\/2 cup\",\"notes\":\"Steamed\"},{\"item\":\"Soy Sauce\",\"quantity\":\"1 tbsp\",\"notes\":\"\"}],\"cookingInstructions\":[\"Arrange rice, chicken, and broccoli in a bowl\",\"Drizzle with soy sauce and serve\"]},\"dinner\":{\"name\":\"Vegetarian Lasagna\",\"calories\":480,\"protein\":18,\"carbs\":65,\"fat\":16,\"price\":9.2,\"groceryList\":[{\"item\":\"Lasagna Noodles\",\"quantity\":\"2 sheets\",\"notes\":\"\"},{\"item\":\"Ricotta Cheese\",\"quantity\":\"1\\/4 cup\",\"notes\":\"\"},{\"item\":\"Spinach\",\"quantity\":\"1\\/2 cup\",\"notes\":\"\"},{\"item\":\"Tomato Sauce\",\"quantity\":\"1\\/4 cup\",\"notes\":\"\"}],\"cookingInstructions\":[\"Layer noodles, cheese, spinach, and sauce\",\"Bake until bubbly\"]},\"snack\":{\"name\":\"Hummus with Veggie Sticks\",\"calories\":180,\"protein\":6,\"carbs\":20,\"fat\":8,\"price\":3.2,\"groceryList\":[{\"item\":\"Hummus\",\"quantity\":\"3 tbsp\",\"notes\":\"Store-bought or homemade\"},{\"item\":\"Carrot\",\"quantity\":\"1 medium\",\"notes\":\"Cut into sticks\"},{\"item\":\"Celery\",\"quantity\":\"2 stalks\",\"notes\":\"Cut into sticks\"},{\"item\":\"Bell Pepper\",\"quantity\":\"1\\/4\",\"notes\":\"Cut into strips\"}],\"cookingInstructions\":[\"Wash and cut vegetables into sticks\\/strips\",\"Serve with hummus for dipping\"]},\"totalCalories\":1470,\"totalPrice\":24.499999999999996},{\"breakfast\":{\"name\":\"Vegan Pancakes\",\"calories\":310,\"protein\":9,\"carbs\":58,\"fat\":7,\"price\":4.2,\"groceryList\":[{\"item\":\"Flour\",\"quantity\":\"1 cup\",\"notes\":\"All-purpose or gluten-free\"},{\"item\":\"Plant Milk\",\"quantity\":\"1 cup\",\"notes\":\"Almond, soy, or oat\"},{\"item\":\"Baking Powder\",\"quantity\":\"1 tsp\",\"notes\":\"\"},{\"item\":\"Maple Syrup\",\"quantity\":\"1 tbsp\",\"notes\":\"For serving\"}],\"cookingInstructions\":[\"Mix flour, baking powder, and plant milk to form batter\",\"Cook pancakes on a non-stick pan until golden\",\"Serve with maple syrup\"]},\"lunch\":{\"name\":\"Keto Chicken Caesar Salad\",\"calories\":390,\"protein\":32,\"carbs\":6,\"fat\":25,\"price\":8.9,\"groceryList\":[{\"item\":\"Chicken Breast\",\"quantity\":\"120g\",\"notes\":\"Grilled\"},{\"item\":\"Romaine Lettuce\",\"quantity\":\"2 cups\",\"notes\":\"Chopped\"},{\"item\":\"Parmesan Cheese\",\"quantity\":\"2 tbsp\",\"notes\":\"Shredded\"},{\"item\":\"Caesar Dressing\",\"quantity\":\"2 tbsp\",\"notes\":\"Low-carb\"}],\"cookingInstructions\":[\"Toss lettuce with dressing\",\"Top with grilled chicken and parmesan\"]},\"dinner\":{\"name\":\"Beef Stir Fry\",\"calories\":420,\"protein\":30,\"carbs\":25,\"fat\":20,\"price\":9.8,\"groceryList\":[{\"item\":\"Beef Sirloin\",\"quantity\":\"150g\",\"notes\":\"Thinly sliced\"},{\"item\":\"Bell Peppers\",\"quantity\":\"1\",\"notes\":\"Sliced\"},{\"item\":\"Broccoli\",\"quantity\":\"1 cup\",\"notes\":\"Florets\"},{\"item\":\"Carrots\",\"quantity\":\"1\",\"notes\":\"Julienned\"},{\"item\":\"Soy Sauce\",\"quantity\":\"2 tbsp\",\"notes\":\"Low-sodium\"},{\"item\":\"Garlic\",\"quantity\":\"2 cloves\",\"notes\":\"Minced\"},{\"item\":\"Ginger\",\"quantity\":\"1 tsp\",\"notes\":\"Grated\"},{\"item\":\"Sesame Oil\",\"quantity\":\"1 tsp\",\"notes\":\"For flavor\"}],\"cookingInstructions\":[\"Marinate beef slices in half of the soy sauce for 15 minutes\",\"Heat oil in a wok or large pan over high heat\",\"Cook beef until browned, then remove from pan\",\"In the same pan, stir-fry garlic and ginger for 30 seconds\",\"Add vegetables and stir-fry until crisp-tender\",\"Return beef to the pan\",\"Add remaining soy sauce and sesame oil\",\"Stir to combine and cook for another minute\",\"Serve hot, optionally over rice\"]},\"snack\":{\"name\":\"Regular Crackers & Cheese\",\"calories\":210,\"protein\":7,\"carbs\":24,\"fat\":10,\"price\":3.2,\"groceryList\":[{\"item\":\"Crackers\",\"quantity\":\"6\",\"notes\":\"\"},{\"item\":\"Cheese\",\"quantity\":\"2 slices\",\"notes\":\"\"}],\"cookingInstructions\":[\"Serve crackers with cheese\"]},\"totalCalories\":1330,\"totalPrice\":26.1}]', '2025-06-22 16:00:35');

-- --------------------------------------------------------

--
-- Table structure for table `member_profiles`
--

CREATE TABLE `member_profiles` (
  `mbp_user_ID` int(11) DEFAULT NULL,
  `mbp_dob` date DEFAULT NULL,
  `mbp_gender` varchar(10) DEFAULT NULL,
  `mbp_height` float DEFAULT NULL,
  `mbp_weight` float DEFAULT NULL,
  `mbp_goal` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `member_profiles`
--

INSERT INTO `member_profiles` (`mbp_user_ID`, `mbp_dob`, `mbp_gender`, `mbp_height`, `mbp_weight`, `mbp_goal`) VALUES
(3, '0000-00-00', 'male', 180, 65, 'Muscle'),
(15, '0000-00-00', 'female', 168, 45, 'Skinny'),
(19, '0000-00-00', 'male', 183, 70, 'Muscle'),
(20, '1970-01-01', 'male', 170, 60, 'Skinny'),
(22, '1970-01-01', 'male', 180, 80, 'Muscle'),
(23, '2025-05-18', 'male', 170, 45, 'Skinny'),
(26, '2025-05-14', 'female', 180, 65, 'Skinny'),
(27, '2025-06-01', 'female', 180, 100, 'Skinny'),
(28, '2025-06-01', 'female', 160, 50, 'Skinny'),
(29, '2025-06-01', 'female', 0, 65, 'Muscle'),
(30, '2025-06-01', 'male', 180, 65, 'Muscle'),
(33, '2024-11-06', 'female', 0, 0, ''),
(36, '2025-06-02', 'female', 160, 45, 'Skinny');

-- --------------------------------------------------------

--
-- Table structure for table `nutritionist_profiles`
--

CREATE TABLE `nutritionist_profiles` (
  `npf_user_ID` int(11) DEFAULT NULL,
  `npf_certification_file` varchar(255) DEFAULT NULL,
  `npf_nutritionist_experience` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `nutritionist_profiles`
--

INSERT INTO `nutritionist_profiles` (`npf_user_ID`, `npf_certification_file`, `npf_nutritionist_experience`) VALUES
(14, 'cert_683a776ebe51c.pdf', 1),
(31, 'cert_683d7b8d2d544.pdf', 10),
(34, 'cert_683dabd6ef007.pdf', 7),
(40, 'cert_685016fd93041.jpg', 6);

-- --------------------------------------------------------

--
-- Table structure for table `nutrition_journal`
--

CREATE TABLE `nutrition_journal` (
  `ntj_journal_id` int(11) NOT NULL,
  `ntj_user_id` int(11) NOT NULL,
  `ntj_entry_date` date NOT NULL,
  `ntj_breakfast_calories` int(11) DEFAULT NULL,
  `ntj_lunch_calories` int(11) DEFAULT NULL,
  `ntj_dinner_calories` int(11) DEFAULT NULL,
  `ntj_snacks_calories` int(11) DEFAULT NULL,
  `ntj_water_intake` varchar(20) DEFAULT NULL,
  `ntj_supplements` text DEFAULT NULL,
  `ntj_notes` text DEFAULT NULL,
  `ntj_mood` varchar(20) DEFAULT NULL,
  `ntj_created_at` datetime DEFAULT current_timestamp(),
  `ntj_updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `nutrition_journal`
--

INSERT INTO `nutrition_journal` (`ntj_journal_id`, `ntj_user_id`, `ntj_entry_date`, `ntj_breakfast_calories`, `ntj_lunch_calories`, `ntj_dinner_calories`, `ntj_snacks_calories`, `ntj_water_intake`, `ntj_supplements`, `ntj_notes`, `ntj_mood`, `ntj_created_at`, `ntj_updated_at`) VALUES
(11, 37, '2025-06-11', 160, 280, 380, 280, '3.5 Litre', 'Fish Oil', 'Happy day!', 'happy', '2025-06-20 09:58:04', '2025-06-21 15:27:26'),
(12, 37, '2025-06-15', 120, 0, 0, 0, '', '', '', '', '2025-06-20 10:20:08', '2025-06-20 10:26:22'),
(13, 37, '2025-06-09', 600, 100, 400, 100, '3 Litre', 'Fish Oil', '', 'happy', '2025-06-20 10:55:54', '2025-06-21 15:05:26');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `usr_user_id` int(11) NOT NULL,
  `usr_username` varchar(50) DEFAULT NULL,
  `usr_full_name` varchar(100) DEFAULT NULL,
  `usr_email` varchar(100) DEFAULT NULL,
  `usr_phone` varchar(15) DEFAULT NULL,
  `usr_password` varchar(255) DEFAULT NULL,
  `usr_security_keyword` varchar(100) DEFAULT NULL,
  `usr_role` enum('member','coach','nutritionist') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`usr_user_id`, `usr_username`, `usr_full_name`, `usr_email`, `usr_phone`, `usr_password`, `usr_security_keyword`, `usr_role`) VALUES
(3, 'Jun', 'Moon Jun Hui', 'junhui@gmail.com', '0123456789', 'ABCD', '17', 'member'),
(5, 'Hyunjin', 'Straykids', 'hyun@gmail.com', '0123456789', 'hyun123', 'STAY', 'coach'),
(8, 'Felix', 'FelixStraykids', 'felix@gmail.com', '0123456789', 'felix123', 'felixSTAY', 'coach'),
(10, 'HAN', 'LU HAN', 'luhan@gmail.com', '0123456789', 'luhan123', 'guanxiaotong', 'nutritionist'),
(11, 'Kai', 'Kai Exo', 'kai@gmail.com', '0123456789', 'kai123', 'exo_kai', 'nutritionist'),
(12, 'WONWOO', 'JEON WONWOO', 'wonwoo@gmail.com', '0123456789', 'wonwoo123', 'seventeen17', 'nutritionist'),
(13, 'the8', 'XU MINGHAO', 'minghao@gmail.com', '0123456789', 'minghao123', 'the8_seventeen', 'nutritionist'),
(14, 'Vernon', 'Vernon chan', 'vernon@gmail.com', '0123456789', 'vernon123', 'seventeen_shuaige', 'nutritionist'),
(15, 'tzuyu', 'TZUYU ZHOU', 'tzu@gmail.com', '0123456789', 'tzu123', 'twice', 'member'),
(16, 'Jeonghan', 'Jeong Han chan', 'jeong@gmail.com', '0123456789', 'jeong@1234', 'seventeen_meinv', 'coach'),
(17, 'JOSHUA', 'Kim Joshua', 'joshua@gmail.com', '0123456789', 'jos123', 'meiguomengnan', 'member'),
(18, 'HOSHI', 'HOORANGHAE', 'hoshi@gmail.com', '0123456789', 'hoshi123', 'TIGER', 'member'),
(19, 'mingyu', 'Kim Min Gyu', 'mingyu@gmail.com', '0123456789', 'ming123', 'Korea Mengnan', 'member'),
(20, 'leeknow', 'Lee Know', 'lee@gmail.com', '0123456789', 'lee@123', 'STAY', 'member'),
(21, 'Youngk', 'YOUNG K', 'k@gmail.com', '0123456789', 'y@123', 'day6', 'member'),
(22, 'Sungjin', 'SUNG JIN', 'sung@gmail.com', '0123456789', 'sungsung', 'DAY6-power of love', 'member'),
(23, 'Jihyo', 'Ji Hyo', 'jihyo@gmail.com', '0123456789', 'jh123', 'TWICE LEADER', 'member'),
(26, 'aeri', 'Giselle', 'gis@gmail.com', '0123456789', 'GIS@1234', 'AESPA', 'member'),
(27, 'simsim', 'Sim Tian', 'simtian0907@gmail.com', '0123456789', 'sim123', 'SIMM', 'member'),
(28, 'Meimei', 'Tan Mei Mei', 'mei@gmail.com', '0123456789', 'meimei1234', 'prettymeimei', 'member'),
(29, 'HAHAHAHAH', 'hahah', 'junhui@gmail.com', '0123456789', '123', 'asd', 'member'),
(30, 'DINO', 'LEE CHAN', 'dino@gmail.com', '012-3456789', 'dino@123', 'SEVENTEEN', 'member'),
(31, 'GD', 'G-dragon', 'gd@gmail.com', '012-3456789', 'GD@123456', 'BIGBANG', 'nutritionist'),
(32, 'KAKA', 'kakakaka', 'kaka@gmail.com', '012-3456789', 'kaka123@', 'KAKAKA', 'coach'),
(33, 'CL', 'Chae Ling', 'cl@gmail.com', '012-3456789', 'cl@12345', '2NE1', 'member'),
(34, 'minzy', 'Minzy Yoo', 'minzy@gmail.com', '012-3456789', 'minz@1234', '2NE1', 'nutritionist'),
(35, 'wabikong', 'Wabikong', 'wabi@gmail.com', '012-3456789', 'wabiwabi@12', 'youtube', 'coach'),
(36, 'lingling', 'LING LING', 'ling2@gmail.com', '012-3456789', 'LING2@123', 'KIIRAS', 'member'),
(37, 'sam', 'Kim Samuel', 'kim@gmail.com', '012-3456789', 'kimkim@123', 'EX-SVT', 'coach'),
(38, 'kimsamuel', 'Kim Samuel', 'kimchi@gmail.com', '012-3456789', 'kimkim@520', 'ex-svt', 'coach'),
(39, 'Wang An Yu', 'WANG AN YU', 'anyu@gmail.com', '012-3456789', 'anyu@123', 'shuaige', 'nutritionist'),
(40, 'an yu', 'WANG AN YU', 'anyu@gmail.com', '012-3456789', 'anyu@12345', 'shuaigelailo', 'nutritionist');

-- --------------------------------------------------------

--
-- Table structure for table `weight_logs`
--

CREATE TABLE `weight_logs` (
  `wgl_weight_id` int(11) NOT NULL,
  `wgl_member_ID` int(11) DEFAULT NULL,
  `wgl_entry_date` date DEFAULT NULL,
  `wgl_weight` decimal(5,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `weight_logs`
--

INSERT INTO `weight_logs` (`wgl_weight_id`, `wgl_member_ID`, `wgl_entry_date`, `wgl_weight`) VALUES
(1, 33, '2025-06-14', 65.00),
(2, 33, '2025-06-13', 50.00),
(3, 33, '2025-06-12', 45.00),
(4, 33, '2025-06-16', 48.00);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `body_measurements`
--
ALTER TABLE `body_measurements`
  ADD PRIMARY KEY (`bdm_measurement_ID`),
  ADD KEY `memberID` (`bdm_member_ID`);

--
-- Indexes for table `coach_profiles`
--
ALTER TABLE `coach_profiles`
  ADD KEY `userID` (`cpf_user_ID`);

--
-- Indexes for table `daily_logs`
--
ALTER TABLE `daily_logs`
  ADD PRIMARY KEY (`dll_log_ID`),
  ADD KEY `memberID` (`dll_member_ID`);

--
-- Indexes for table `journal_meals`
--
ALTER TABLE `journal_meals`
  ADD PRIMARY KEY (`jnm_meal_id`),
  ADD KEY `fk_jnm_journal` (`jnm_journal_id`);

--
-- Indexes for table `meal_plans`
--
ALTER TABLE `meal_plans`
  ADD PRIMARY KEY (`mpl_id`);

--
-- Indexes for table `member_profiles`
--
ALTER TABLE `member_profiles`
  ADD KEY `userID` (`mbp_user_ID`);

--
-- Indexes for table `nutritionist_profiles`
--
ALTER TABLE `nutritionist_profiles`
  ADD KEY `userID` (`npf_user_ID`);

--
-- Indexes for table `nutrition_journal`
--
ALTER TABLE `nutrition_journal`
  ADD PRIMARY KEY (`ntj_journal_id`),
  ADD UNIQUE KEY `unique_user_date` (`ntj_user_id`,`ntj_entry_date`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`usr_user_id`),
  ADD UNIQUE KEY `username` (`usr_username`);

--
-- Indexes for table `weight_logs`
--
ALTER TABLE `weight_logs`
  ADD PRIMARY KEY (`wgl_weight_id`),
  ADD KEY `memberID` (`wgl_member_ID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `body_measurements`
--
ALTER TABLE `body_measurements`
  MODIFY `bdm_measurement_ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `daily_logs`
--
ALTER TABLE `daily_logs`
  MODIFY `dll_log_ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `journal_meals`
--
ALTER TABLE `journal_meals`
  MODIFY `jnm_meal_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=152;

--
-- AUTO_INCREMENT for table `meal_plans`
--
ALTER TABLE `meal_plans`
  MODIFY `mpl_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `nutrition_journal`
--
ALTER TABLE `nutrition_journal`
  MODIFY `ntj_journal_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `usr_user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- AUTO_INCREMENT for table `weight_logs`
--
ALTER TABLE `weight_logs`
  MODIFY `wgl_weight_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `body_measurements`
--
ALTER TABLE `body_measurements`
  ADD CONSTRAINT `body_measurements_ibfk_1` FOREIGN KEY (`bdm_member_ID`) REFERENCES `member_profiles` (`mbp_user_ID`);

--
-- Constraints for table `coach_profiles`
--
ALTER TABLE `coach_profiles`
  ADD CONSTRAINT `coach_profiles_ibfk_1` FOREIGN KEY (`cpf_user_ID`) REFERENCES `users` (`USR_user_id`);

--
-- Constraints for table `daily_logs`
--
ALTER TABLE `daily_logs`
  ADD CONSTRAINT `daily_logs_ibfk_1` FOREIGN KEY (`dll_member_ID`) REFERENCES `member_profiles` (`mbp_user_ID`);

--
-- Constraints for table `journal_meals`
--
ALTER TABLE `journal_meals`
  ADD CONSTRAINT `fk_jnm_journal` FOREIGN KEY (`jnm_journal_id`) REFERENCES `nutrition_journal` (`ntj_journal_id`) ON DELETE CASCADE;

--
-- Constraints for table `member_profiles`
--
ALTER TABLE `member_profiles`
  ADD CONSTRAINT `member_profiles_ibfk_1` FOREIGN KEY (`mbp_user_ID`) REFERENCES `users` (`USR_user_id`);

--
-- Constraints for table `nutritionist_profiles`
--
ALTER TABLE `nutritionist_profiles`
  ADD CONSTRAINT `nutritionist_profiles_ibfk_1` FOREIGN KEY (`npf_user_ID`) REFERENCES `users` (`USR_user_id`);

--
-- Constraints for table `nutrition_journal`
--
ALTER TABLE `nutrition_journal`
  ADD CONSTRAINT `fk_ntj_user` FOREIGN KEY (`ntj_user_id`) REFERENCES `users` (`USR_user_id`) ON DELETE CASCADE;

--
-- Constraints for table `weight_logs`
--
ALTER TABLE `weight_logs`
  ADD CONSTRAINT `weight_logs_ibfk_1` FOREIGN KEY (`wgl_member_ID`) REFERENCES `member_profiles` (`mbp_user_ID`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
