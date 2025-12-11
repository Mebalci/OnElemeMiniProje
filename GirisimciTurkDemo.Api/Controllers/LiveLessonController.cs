using GirisimciTurkDemo.Api.Data;
using GirisimciTurkDemo.Api.Models;
using Microsoft.AspNetCore.Mvc;

namespace GirisimciTurkDemo.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LiveLessonController : ControllerBase
    {
        public class LessonRequestDto
        {
            public int StudentId { get; set; }
            public int CourseId { get; set; }
        }
        public class LessonStatusChangeDto
        {
            public int InstructorId { get; set; }
        }
        public class LessonPaymentDto
        {
            public string CardNumber { get; set; } = string.Empty;
            public string Expiry { get; set; } = string.Empty; 
            public string Cvv { get; set; } = string.Empty;
        }

        [HttpPost("request")]
        public IActionResult RequestLesson([FromBody] LessonRequestDto req)
        {
            var course = MockCourses.Courses.FirstOrDefault(c => c.Id == req.CourseId);

            if (course == null)
                return BadRequest(new { error = "Kurs bulunamadı" });
                       
            var instructor = MockUsers.Users
                .FirstOrDefault(u => u.Id == course.InstructorId && u.Role == "instructor");
                        
            if (instructor == null)
            {
                instructor = MockUsers.Users
                    .Where(u => u.Role == "instructor")
                    .OrderBy(x => Guid.NewGuid())
                    .FirstOrDefault();

                if (instructor == null)
                    return BadRequest(new { error = "Sistemde hiç eğitmen yok." });
            }
                        
            var lessonReq = new LiveLessonRequest
            {
                Id = MockCourses.LiveLessonRequests.Count + 1,
                StudentId = req.StudentId,
                CourseId = req.CourseId,
                InstructorId = instructor.Id,
                CreatedAt = DateTime.Now,
                Status = "Pending",
                IsPaid = false
            };

            MockCourses.LiveLessonRequests.Add(lessonReq);

            return Ok(new
            {
                success = true,
                instructor = new { instructor.Id, instructor.FullName },
                courseTitle = course.Title,
                message = "Canlı ders talebiniz oluşturuldu."
            });
        }

        [HttpGet("my")]
        public IActionResult GetMyRequests([FromQuery] int studentId)
        {
            var result = MockCourses.LiveLessonRequests
                .Where(r => r.StudentId == studentId)
                .OrderByDescending(r => r.CreatedAt)
                .Select(r =>
                {
                    var course = MockCourses.Courses.FirstOrDefault(c => c.Id == r.CourseId);
                    var instructor = MockUsers.Users.FirstOrDefault(u => u.Id == r.InstructorId);

                    return new
                    {
                        r.Id,
                        r.Status,
                        r.IsPaid,
                        r.CreatedAt,
                        CourseTitle = course?.Title,
                        InstructorName = instructor?.FullName
                    };
                })
                .ToList();

            return Ok(result);
        }

        [HttpGet("instructor")]
        public IActionResult GetInstructorRequests([FromQuery] int instructorId)
        {
            var result = MockCourses.LiveLessonRequests
                .Where(r => r.InstructorId == instructorId)
                .OrderByDescending(r => r.CreatedAt)
                .Select(r =>
                {
                    var course = MockCourses.Courses.FirstOrDefault(c => c.Id == r.CourseId);
                    var student = MockUsers.Users.FirstOrDefault(u => u.Id == r.StudentId);

                    return new
                    {
                        r.Id,
                        r.Status,
                        r.IsPaid,
                        r.CreatedAt,
                        CourseTitle = course?.Title,
                        StudentName = student?.FullName
                    };
                })
                .ToList();

            return Ok(result);
        }

        [HttpPost("{id}/accept")]
        public IActionResult Accept(int id, [FromBody] LessonStatusChangeDto dto)
        {
            var request = MockCourses.LiveLessonRequests.FirstOrDefault(r => r.Id == id);
            if (request == null)
                return NotFound(new { error = "Talep bulunamadı." });

            if (request.InstructorId != dto.InstructorId)
                return BadRequest(new { error = "Bu talep size ait değil." });

            request.Status = "Accepted";
            return Ok(new { success = true });
        }

        [HttpPost("{id}/reject")]
        public IActionResult Reject(int id, [FromBody] LessonStatusChangeDto dto)
        {
            var request = MockCourses.LiveLessonRequests.FirstOrDefault(r => r.Id == id);
            if (request == null)
                return NotFound(new { error = "Talep bulunamadı." });

            if (request.InstructorId != dto.InstructorId)
                return BadRequest(new { error = "Bu talep size ait değil." });

            request.Status = "Rejected";
            return Ok(new { success = true });
        }


    }
}
