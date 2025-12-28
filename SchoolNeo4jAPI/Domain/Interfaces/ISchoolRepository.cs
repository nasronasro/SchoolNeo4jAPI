using SchoolNeo4jAPI.Apllication.DTos;
using SchoolNeo4jAPI.Domain.Entities;

namespace SchoolNeo4jAPI.Domain.Interfaces
{
    public interface ISchoolRepository
    {
        // For SchoolService
        Task<IEnumerable<School>> GetAllConnectedSchoolsAsync();
        Task<SchoolDetailDTO> GetSchoolDetailsAsync(string schoolName);
        Task CreateFullSchoolAsync(CreateSchoolRequest data);

        // For CurriculumService
        Task<IEnumerable<Technology>> GetCurriculumBySchoolAsync(string schoolName);
        Task<IEnumerable<SchoolMatchResult>> SearchSchoolsByTechAsync(List<string> techNames);
        
    }
}
