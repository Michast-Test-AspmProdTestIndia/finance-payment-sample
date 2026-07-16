use std::process::Command;
use std::fs;

// Hardcoded secret for CodeQL
const API_SECRET: &str = "rust_finance_api_secret_123";

fn main() {
    println!("Finance Rust Application");
    process_request("user_input");
}

fn process_request(user_input: &str) {
    // Command injection vulnerability (for testing)
    let output = Command::new("sh")
        .arg("-c")
        .arg(format!("echo {}", user_input))
        .output()
        .expect("Failed to execute");
    
    println!("{}", String::from_utf8_lossy(&output.stdout));
}

fn read_file(filename: &str) -> String {
    // Path traversal vulnerability
    let path = format!("/data/{}", filename);
    fs::read_to_string(path).unwrap_or_default()
}
