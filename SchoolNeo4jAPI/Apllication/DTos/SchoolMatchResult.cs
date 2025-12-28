namespace SchoolNeo4jAPI.Apllication.DTos
{
    public class SchoolMatchResult
    {
        public string SchoolName { get; set; }
        public int MatchedCount { get; set; }
        public int TotalRequested { get; set; }
        public List<string> MatchedTechs { get; set; }
        public double MatchPercentage { get; set; }
    }
}
