using SchoolNeo4jAPI.Domain.Entities;

namespace SchoolNeo4jAPI.Apllication.Interfaces
{
    public interface ICurriculumService
    {
        Task<IEnumerable<Technology>> GetCurriculumBySchoolAsync(string schoolName);
    }
}
