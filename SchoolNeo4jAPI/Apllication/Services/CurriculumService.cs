using SchoolNeo4jAPI.Apllication.Interfaces;
using SchoolNeo4jAPI.Domain.Entities;
using SchoolNeo4jAPI.Domain.Interfaces;

namespace SchoolNeo4jAPI.Apllication.Services
{
    public class CurriculumService : ICurriculumService
    {
        private readonly ISchoolRepository _repository;

        public CurriculumService(ISchoolRepository repository)
        {
            _repository = repository;
        }


        // Implementation of the interface method
        public async Task<IEnumerable<Technology>> GetCurriculumBySchoolAsync(string schoolName)
        {
            return await _repository.GetCurriculumBySchoolAsync(schoolName);
        }
    }
}
