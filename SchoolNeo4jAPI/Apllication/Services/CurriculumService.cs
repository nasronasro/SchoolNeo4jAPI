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

        public async Task<IEnumerable<Technology>> GetSchoolCurriculumAsync(string schoolName)
        {
            return await _repository.GetCurriculumBySchoolAsync(schoolName);
        }

        public async Task<IEnumerable<School>> FindSchoolsByTechnologyAsync(string techName)
        {
            return await _repository.GetSchoolsByTechAsync(techName);
        }

        public async Task<IEnumerable<object>> GetGraphShapeDataAsync()
        {
            // Logic: Prepare the raw repository data for your frontend graph shapes
            return await _repository.GetAllSchoolsWithTechnologiesAsync();
        }

        // Implementation of the interface method
        public async Task<IEnumerable<Technology>> GetCurriculumBySchoolAsync(string schoolName)
        {
            return await _repository.GetCurriculumBySchoolAsync(schoolName);
        }
    }
}
