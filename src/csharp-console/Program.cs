using System;

namespace FinanceApp
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Finance Sample Application");
            var processor = new TransactionProcessor();
            processor.ProcessTransaction(100.50m);
        }
    }

    public class TransactionProcessor
    {
        private string connectionString = "Server=prod;Password=admin123"; // Security issue for CodeQL
        
        public void ProcessTransaction(decimal amount)
        {
            // SQL Injection vulnerability for CodeQL testing
            string query = "SELECT * FROM transactions WHERE amount = " + amount;
            Console.WriteLine($"Processing: {query}");
        }
    }
}
