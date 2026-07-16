#include <iostream>
#include <cstdlib>
#include <fstream>
#include <string>

// Hardcoded credentials for CodeQL
const char* API_KEY = "cpp_finance_api_key_secret";
const char* DB_PASSWORD = "cpp_db_password_123";

void processCommand(const std::string& userInput) {
    // Command injection vulnerability
    std::string command = "process_payment " + userInput;
    system(command.c_str());
}

std::string readFile(const std::string& filename) {
    // Path traversal vulnerability
    std::string path = "/data/" + filename;
    std::ifstream file(path);
    std::string content((std::istreambuf_iterator<char>(file)),
                         std::istreambuf_iterator<char>());
    return content;
}

int main(int argc, char* argv[]) {
    std::cout << "Finance C++ Application" << std::endl;
    
    if (argc > 1) {
        processCommand(argv[1]);
    }
    
    return 0;
}
