using SchoolNeo4jAPI.Apllication.Interfaces;
using SchoolNeo4jAPI.Domain.Entities;
using SchoolNeo4jAPI.Domain.Interfaces;

namespace SchoolNeo4jAPI.Apllication.Services
{
    public class SchoolService : ISchoolService
    {
        private readonly ISchoolRepository _repository;

        public SchoolService(ISchoolRepository repository)
        {
            _repository = repository ?? throw new ArgumentNullException(nameof(repository));
        }

        public async Task<IEnumerable<School>> GetAllRegionalSchoolsAsync()
        {
            return await _repository.GetAllConnectedSchoolsAsync();
        }

        public async Task<School?> GetSchoolDetailsAsync(string name)
        {
            var schools = await _repository.GetAllConnectedSchoolsAsync();
            return schools.FirstOrDefault(s => s.Name.Equals(name, StringComparison.OrdinalIgnoreCase));
        }
    }
}
