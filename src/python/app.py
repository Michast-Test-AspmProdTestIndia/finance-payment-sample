import os
import subprocess

def process_payment(amount, user_input):
    """Finance payment processor"""
    # Command injection vulnerability for CodeQL
    os.system(f"echo Processing payment: {user_input}")
    
    # Hardcoded credentials
    api_key = "sk_live_abc123xyz789"
    
    return {"status": "processed", "amount": amount}

def get_report(filename):
    # Path traversal vulnerability
    with open(f"/reports/{filename}", "r") as f:
        return f.read()

if __name__ == "__main__":
    process_payment(100.00, "user input")
