using GirisimciTurkDemo.Api.Data;
using GirisimciTurkDemo.Api.Models;
using Microsoft.AspNetCore.Mvc;

namespace GirisimciTurkDemo.Api.Controllers
{
    [ApiController]
    [Route("api/purchase")]
    public class PurchaseController : ControllerBase
    {      
        [HttpGet("my")]
        public IActionResult GetMyCourses([FromQuery] string userId)
        {
            var purchasedCourses = MockCourses.Purchases
            .Where(p => p.UserId == userId)
            .Select(p =>
            {
                var course = MockCourses.Courses.First(c => c.Id == p.CourseId);

                return new
                {
                    course.Id,
                    course.Title,
                    course.Description,
                    course.Price,
                    Instructor = new
                    {
                        Id = course.Instructor.Id,
                        FullName = course.Instructor.FullName,
                        Role = course.Instructor.Role
                    }
                };
            })
            .ToList();

            return Ok(purchasedCourses);
        }
    }
}
