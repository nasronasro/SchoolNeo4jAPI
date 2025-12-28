using SchoolNeo4jAPI.Domain.Entities;

namespace SchoolNeo4jAPI.Apllication.Interfaces
{
    public interface ISchoolService
    {
        Task<IEnumerable<School>> GetAllRegionalSchoolsAsync();
        Task<School?> GetSchoolDetailsAsync(string name);
    }
}
