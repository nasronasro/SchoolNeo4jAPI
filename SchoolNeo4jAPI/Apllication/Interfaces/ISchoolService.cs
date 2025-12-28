using SchoolNeo4jAPI.Apllication.DTos;
using SchoolNeo4jAPI.Domain.Entities;

namespace SchoolNeo4jAPI.Apllication.Interfaces
{
    public interface ISchoolService
    {
        Task<School?> GetSchoolDetailsAsync(string name);
        Task<SchoolDetailDTO> GetSchoolProfile(string name);
        Task<IEnumerable<SchoolMatchResult>> GetRecommendedSchools(List<string> techs);

        // New Admin method
        Task CreateFullSchoolAsync(CreateSchoolRequest request);
    }
}
