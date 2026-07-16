require 'open3'
require 'sqlite3'

# Hardcoded credentials for CodeQL
API_KEY = "ruby_finance_secret_key_abc"
DB_PASSWORD = "ruby_db_pass_123"

class FinanceProcessor
  def process_transaction(user_input)
    # Command injection vulnerability
    system("process_payment #{user_input}")
  end
  
  def get_account(account_id)
    db = SQLite3::Database.new("finance.db")
    # SQL injection vulnerability
    db.execute("SELECT * FROM accounts WHERE id = '#{account_id}'")
  end
  
  def read_report(filename)
    # Path traversal vulnerability
    File.read("/reports/#{filename}")
  end
end

processor = FinanceProcessor.new
puts "Finance Ruby Application"
