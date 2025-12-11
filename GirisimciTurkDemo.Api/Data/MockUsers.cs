using GirisimciTurkDemo.Api.Models;

namespace GirisimciTurkDemo.Api.Data
{
    public static class MockUsers
    {
        public static List<User> Users = new()
        {
            new User { Id = 1, Username = "Meb1",       Password = "12345", Role = "user",       FullName = "Muhammed Emin BALCI" },
            new User { Id = 2, Username = "instructor1", Password = "12345", Role = "instructor", FullName = "Ali Eğitmen" },
            new User { Id = 3, Username = "instructor2", Password = "12345", Role = "instructor", FullName = "Zeynep Hocam" },
            new User { Id = 4, Username = "admin1",      Password = "12345", Role = "admin",      FullName = "Girisimci Turk" }
        };
    }
}
