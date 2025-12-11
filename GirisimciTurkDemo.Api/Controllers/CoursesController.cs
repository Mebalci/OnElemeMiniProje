using GirisimciTurkDemo.Api.Data;
using Microsoft.AspNetCore.Mvc;

namespace GirisimciTurkDemo.Api.Controllers
{
    [ApiController]
    [Route("api/courses")]
    public class CoursesController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetCourses()
        {
            return Ok(MockCourses.Courses);
        }
    }
}
