using SchoolNeo4jAPI.Apllication.DTos;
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

        public async Task<School?> GetSchoolDetailsAsync(string name)
        {
            var schools = await _repository.GetAllConnectedSchoolsAsync();
            return schools.FirstOrDefault(s => s.Name.Equals(name, StringComparison.OrdinalIgnoreCase));
        }
        public async Task<IEnumerable<SchoolMatchResult>> GetRecommendedSchools(List<string> techs)
        {

            var matches = await _repository.SearchSchoolsByTechAsync(techs);

            // Example logic: Only return schools with more than 20% match
            return matches.Where(m => m.MatchPercentage > 20);
        }

        public async Task<SchoolDetailDTO> GetSchoolProfile(string name)
        {
            var school = await _repository.GetSchoolDetailsAsync(name);
            if (school == null) throw new KeyNotFoundException($"School {name} not found.");

            return school;
        }

        public async Task CreateFullSchoolAsync(CreateSchoolRequest request)
        {
            // Validation
            if (request.Students < 0) throw new ArgumentException("Students count cannot be negative.");
            if (string.IsNullOrWhiteSpace(request.City)) request.City = "Unknown";

            await _schoolRepository.CreateFullSchoolAsync(request);
        }
    }
}
