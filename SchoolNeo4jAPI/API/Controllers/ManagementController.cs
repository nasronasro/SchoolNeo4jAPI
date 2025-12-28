using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SchoolNeo4jAPI.Apllication.DTos;
using SchoolNeo4jAPI.Apllication.Interfaces;

namespace SchoolNeo4jAPI.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ManagementController : ControllerBase
    {
        private readonly ISchoolService _schoolService;

        public ManagementController(ISchoolService schoolService)
        {
            _schoolService = schoolService;
        }

        [HttpPost("schools")]
        public async Task<IActionResult> CreateSchool([FromBody] CreateSchoolRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            await _schoolService.CreateFullSchoolAsync(request);
            return Ok(new { message = "School and its relationships created successfully." });
        }
    }
}
