using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SchoolNeo4jAPI.Apllication.Interfaces;
using SchoolNeo4jAPI.Apllication.Services;
using SchoolNeo4jAPI.Domain.Entities;

namespace SchoolNeo4jAPI.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SchoolsController : ControllerBase
    {
        private readonly ISchoolService _schoolService;

        public SchoolsController(ISchoolService schoolService)
        {
            _schoolService = schoolService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<School>>> GetAll()
        {
            var schools = await _schoolService.GetAllRegionalSchoolsAsync();
            return Ok(schools);
        }
    }
}
