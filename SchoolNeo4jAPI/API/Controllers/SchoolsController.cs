using Microsoft.AspNetCore.Mvc;
using SchoolNeo4jAPI.Apllication.Interfaces;
using SchoolNeo4jAPI.Domain.Entities;
[Route("api/[controller]")]
[ApiController]
public class SchoolsController : ControllerBase
{
    private readonly ISchoolService _schoolService;

    public SchoolsController(ISchoolService schoolService)
    {
        _schoolService = schoolService;
    }

    // 2. GET: api/schools/{name}
    // Used for the SchoolDetails page (the roadmap)
    [HttpGet("{name}")]
    public async Task<IActionResult> GetSchool(string name)
    {
        var school = await _schoolService.GetSchoolDetailsAsync(name);

        if (school == null)
        {
            return NotFound(new { message = $"School '{name}' not found." });
        }

        return Ok(school);
    }

    // 3. POST: api/schools/search
    // The Recommendation Engine logic
    // Accepts a list of strings: ["React", "Node.js", "Docker"]
    [HttpPost("search")]
    public async Task<IActionResult> SearchSchools([FromBody] List<string> techNames)
    {
        if (techNames == null || !techNames.Any())
        {
            return BadRequest("Please select at least one technology to search.");
        }

        // This calls the service logic we discussed for MatchPercentage scoring
        var recommendations = await _schoolService.GetRecommendedSchools(techNames);

        return Ok(recommendations);
    }
}