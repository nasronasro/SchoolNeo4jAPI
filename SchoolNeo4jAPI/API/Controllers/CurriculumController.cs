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

        [HttpGet("school/{schoolName}")]
        public async Task<ActionResult<IEnumerable<Technology>>> GetCurriculum(string schoolName)
        {
            var curriculum = await _curriculumService.GetCurriculumBySchoolAsync(schoolName);
            return Ok(curriculum);
        }
    }
}
