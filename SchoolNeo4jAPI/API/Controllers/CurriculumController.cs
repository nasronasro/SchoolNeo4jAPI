using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SchoolNeo4jAPI.Apllication.Interfaces;
using SchoolNeo4jAPI.Domain.Entities;

namespace SchoolNeo4jAPI.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CurriculumController : ControllerBase
    {
        private readonly ICurriculumService _curriculumService;

        public CurriculumController(ICurriculumService curriculumService)
        {
            _curriculumService = curriculumService;
        }

        // 1. Find schools by technology (e.g., api/curriculum/tech/Python)
        [HttpGet("tech/{techName}")]
        public async Task<ActionResult<IEnumerable<School>>> GetByTech(string techName)
        {
            var schools = await _curriculumService.FindSchoolsByTechnologyAsync(techName);
            return schools.Any() ? Ok(schools) : NotFound($"No schools teach {techName}");
        }

        // 2. Get full curriculum for a school (e.g., api/curriculum/school/ENSAO)
        [HttpGet("school/{schoolName}")]
        public async Task<ActionResult<IEnumerable<Technology>>> GetCurriculum(string schoolName)
        {
            var curriculum = await _curriculumService.GetCurriculumBySchoolAsync(schoolName);
            return Ok(curriculum);
        }

        // 3. THE VISUALIZATION ENDPOINT
        // This provides the "Nodes and Links" shape data for your frontend
        [HttpGet("visualize")]
        public async Task<ActionResult<IEnumerable<object>>> GetGraphData()
        {
            var graphData = await _curriculumService.GetGraphShapeDataAsync();
            return Ok(graphData);
        }
    }
}
