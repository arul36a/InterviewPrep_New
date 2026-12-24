public class Customer
{
    public int Score { get; set; } = 10;
    public int[] Scores { get; set; } = new int[]{10};


    public void UpdateScores(){
        int score = Score;
        int[] scores = Scores;

        score = 20;
        scores[0] = 20;
    }

}



interface IPrinter
{
    void Print(string message);
}

class printer : IPrinter
{
    void IPrinter.Print(string message)
    {
        Console.WriteLine("Printing");
    }
}


public class Program
{
    public static void Main(string[] args)
    {

        /*
        Customer customer = new Customer();
        Console.WriteLine($"Before UpdateScores: Score = {customer.Score}, Scores[0] = {customer.Scores[0]}");

        customer.UpdateScores();

        Console.WriteLine($"After UpdateScores: Score = {customer.Score}, Scores[0] = {customer.Scores[0]}");
        */

        dynamic printer = new printer();
        printer.Print("Hello, World!");
    }
}

