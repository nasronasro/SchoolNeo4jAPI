namespace SchoolNeo4jAPI.Apllication.DTos
{
    public class CreateSchoolRequest
    {
        public string Name { get; set; }        // e.g., "ENSAO"
        public string FullName { get; set; }    // e.g., "Ecole Nationale des Sciences Appliquées"
        public string City { get; set; }        // e.g., "Oujda"
        public string Type { get; set; }        // e.g., "Public" or "Engineering"
        public int Students { get; set; }       // e.g., 1200
        public List<string> Technologies { get; set; } = new List<string>();
    }
}
