namespace SchoolNeo4jAPI.Apllication.DTos
{
    public class SchoolDto
    {
        public string Name { get; set; }
        public string City { get; set; }
        public string Shape => "circle";
        public string Color => "#2196F3"; // Standard Blue for Schools
    }
}
