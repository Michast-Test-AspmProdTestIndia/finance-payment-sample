package com.finance;

import java.sql.*;
import java.io.*;

public class Main {
    // Hardcoded credentials for CodeQL
    private static final String DB_PASSWORD = "finance_db_pass_123";
    
    public static void main(String[] args) {
        System.out.println("Finance Java Application");
        processQuery(args.length > 0 ? args[0] : "default");
    }
    
    public static void processQuery(String userInput) {
        // SQL injection vulnerability
        String query = "SELECT * FROM accounts WHERE id = '" + userInput + "'";
        System.out.println("Executing: " + query);
    }
    
    public static String readFile(String filename) throws IOException {
        // Path traversal vulnerability
        return new String(java.nio.file.Files.readAllBytes(
            java.nio.file.Paths.get("/data/" + filename)));
    }
}
