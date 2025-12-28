
namespace SchoolNeo4jAPI.Domain.Entities
{
    public class School
    {
        public string Name { get; set; }       
        public string FullName { get; set; }   
        public string City { get; set; }      
        public string Type { get; set; }       
        public int Students { get; set; }       
        public ICollection<string> Specialties { get; set; }
        public List<Technology> Technologies { get; internal set; }
    }
}
