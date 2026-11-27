import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.util.InputMismatchException;
import java.util.Scanner;

public class UpdateAccount {

    // UPDATE ACCOUNT
    System.out.println("3. UPDATE ACCOUNT");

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
