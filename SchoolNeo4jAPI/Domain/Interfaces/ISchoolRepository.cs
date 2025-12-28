using SchoolNeo4jAPI.Domain.Entities;

namespace SchoolNeo4jAPI.Domain.Interfaces
{
    public interface ISchoolRepository
    {
        // For SchoolService
        Task<IEnumerable<School>> GetAllConnectedSchoolsAsync();

        // For CurriculumService
        Task<IEnumerable<School>> GetSchoolsByTechAsync(string techName);
        Task<IEnumerable<Technology>> GetCurriculumBySchoolAsync(string schoolName);
        Task<IEnumerable<object>> GetAllSchoolsWithTechnologiesAsync();
    }
}
