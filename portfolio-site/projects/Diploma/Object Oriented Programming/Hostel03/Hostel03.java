/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package Hostel03;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.util.InputMismatchException;
import java.util.Scanner;

public class Hostel03 {

    private static final String MANAGER_FILE = "manager_acc.txt";
    private static final String STAFF_FILE = "staff_acc.txt";
    private static final String RESIDENT_FILE = "resident_acc.txt";

    public static void main(String[] args) {
        initializeManagerAccount();
        Scanner scanner = new Scanner(System.in);
        while (true) {
            System.out.println("===== APU Hostel Management System =====");
            System.out.println("1. LOGIN");
            System.out.println("2. REGISTER");
            // UPDATE ACCOUNT
            System.out.println("3. UPDATE ACCOUNT");
            System.out.println("4. EXIT");
            System.out.print("Enter your choice: ");

            try {
                int choice = scanner.nextInt();
                scanner.nextLine(); // consume newline

                switch (choice) {
                    case 1 -> login(scanner);
                    case 2 -> register(scanner);
                    // UPDATE ACCOUNT
                    case 3 -> updateAccount(scanner);
                    case 4 -> {
                        System.out.println("Exiting system. Goodbye!");
                        return;
                    }
                    default -> System.out.println("Invalid choice. Please try again.");
                }
            } catch (InputMismatchException e) {
                System.out.println("Invalid input. Please enter a number.");
                scanner.nextLine(); // consume the invalid input
            }
        }
    }

    private static void initializeManagerAccount() {
        File file = new File(MANAGER_FILE);
        if (!file.exists() || file.length() == 0) {
            try (BufferedWriter writer = new BufferedWriter(new FileWriter(file))) {
                writer.write("AD123456,Admin123,Default Manager,manager@example.com");
                writer.newLine();
                System.out.println("Default manager account created.");
            } catch (IOException e) {
                System.out.println("An error occurred while initializing the manager account.");
            }
        }
    }

    // LOGIN METHOD
    private static void login(Scanner scanner) {
        System.out.print("Enter UserID: ");
        String userId = scanner.nextLine();
        System.out.print("Enter Password: ");
        String password = scanner.nextLine();

        String fileName = getFileName(userId);
        if (fileName == null) {
            System.out.println("Invalid username or password. Please try again.");
            return;
        }

        if (authenticateUser(fileName, userId, password)) {
            System.out.println("Login successful!");
            if (userId.startsWith("TP")) {
                System.out.println("Welcome, Resident!");
            } else if (userId.startsWith("ST")) {
                System.out.println("Welcome, Staff!");
            } else if (userId.startsWith("AD")) {
                System.out.println("Welcome, Manager!");
            }
        } else {
            System.out.println("Invalid username or password. Please try again.");
        }
    }

    // REGISTER METHOD
    private static void register(Scanner scanner) {
        // (Implementation remains unchanged)
    }

    // UPDATE ACCOUNT
    private static void updateAccount(Scanner scanner) {
        System.out.println("Enter your UserId: ");
        String userId = scanner.nextLine();

        String fileName = getFileName(userId);
        if (fileName == null) {
            System.out.println("UserID not found. Please try again.");
            return;
        }

        System.out.println("What would you like to update?");
        System.out.println("1. Password");
        System.out.println("2. Email");
        System.out.println("Enter your choice: ");
        int choice;
        try {
            choice = scanner.nextInt();
            scanner.nextLine();
        } catch (InputMismatchException e) {
            System.out.println("Invalid input. Please enter a number.");
            scanner.nextLine();
            return;
        }

        switch (choice) {
            case 1 -> updatePassword(scanner, fileName, userId);
            case 2 -> updateEmail(scanner, fileName, userId);
            default -> System.out.println("Invalid choice. Please try again.");
        }
    }

    // UPDATE PASSWORD
    private static void updatePassword(Scanner scanner, String fileName, String userId) {
        String newPassword;
        do {
            System.out.println("Note: Password must be at least 8 characters, with 1 uppercase and 3 digits.");
            System.out.print("Enter new Password: ");
            newPassword = scanner.nextLine();
            if (!isValidPassword(newPassword)) {
                System.out.println("Invalid password. Please try again.");
            }
        } while (!isValidPassword(newPassword));

        updateUserDetails(fileName, userId, 1, newPassword);
        System.out.println("Password updated successfully!");
    }

    //UPDATE EMAIL
    private static void updateEmail(Scanner scanner, String fileName, String userId) {
        String newEmail;
        do{
            System.out.println("Enter new Email: ");
            newEmail = scanner.nextLine();
            if (!isValidEmail(newEmail)) {
                System.out.println("Invalid email format. Please try again.");
            }
        } while (!isValidEmail(newEmail));

        updateUserDetails(fileName, userId, 3, newEmail);
        System.out.println("Email updated successfully!");
    }

    // UPDATE USER DETAILS
    private static void updateUserDetails(String fileName, String userId, int fieldIndex, String newValue) {
        File tempFile = new File(fileName + "_temp");
        File originalFile = new File(fileName);

        try (BufferedReader reader = new BufferedReader(new FileReader(originalFile));
             BufferedWriter writer = new BufferedWriter(new FileWriter(tempFile))) {

            String line;
            while ((line = reader.readLine()) != null) {
                String[] parts = line.split(",");
                if (parts[0].equals(userId)) {
                    parts[fieldIndex] = newValue;
                    line = String.join(",", parts);
                }
                writer.write(line);
                writer.newLine();
            }
        } catch (IOException e) {
            System.out.println("An error occurred while updating user details.");
        }
    
        // Replace the original file with the updated one
        if (originalFile.delete()) {
            tempFile.renameTo(originalFile);
        }
    }

    private static String getFileName(String userId) {
        if (userId.startsWith("AD")) {
            return MANAGER_FILE;
        } else if (userId.startsWith("ST")) {
            return STAFF_FILE;
        } else if (userId.startsWith("TP")) {
            return RESIDENT_FILE;
        }
        return null;
    }

    private static boolean isValidPassword(String password) {
        return password.length() >= 8 && password.matches(".*[A-Z].*") && password.matches(".*\\d.*\\d.*\\d.*");
    }

    private static boolean isValidEmail(String email) {
        String regex = "^[\\w-]+@([\\w-]+\\.)+[\\w-]{2,}$";
        return email.matches(regex);
    }

    private static boolean authenticateUser(String fileName, String userId, String password) {
        try (BufferedReader reader = new BufferedReader(new FileReader(fileName))) {
            String line;
            while ((line = reader.readLine()) != null) {
                String[] parts = line.split(",");
                if (parts[0].equals(userId) && parts[1].equals(password)) {
                    return true;
                }
            }
        } catch (IOException e) {
            System.out.println("An error occurred during authentication.");
        }
        return false;
    }