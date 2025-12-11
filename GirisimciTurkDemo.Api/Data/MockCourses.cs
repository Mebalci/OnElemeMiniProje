using GirisimciTurkDemo.Api.Models;

namespace GirisimciTurkDemo.Api.Data
{
    public class MockCourses
    {
        public static List<Course> Courses = new()
        {
            new Course { Id = 1, Title = "React Başlangıç", InstructorId = 2, Instructor = MockUsers.Users.First(u => u.Id == 2), Price = 299, Description = "React temelleri" },
            new Course { Id = 2, Title = ".NET Core API", InstructorId = 3, Instructor = MockUsers.Users.First(u => u.Id == 3), Price = 399, Description = ".NET Core API geliştirme" },            
        };

        public static List<Purchase> Purchases = new();

        public static List<LiveLessonRequest> LiveLessonRequests = new();
    }
}
