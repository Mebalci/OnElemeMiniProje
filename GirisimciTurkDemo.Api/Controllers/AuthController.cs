using GirisimciTurkDemo.Api.Data;
using GirisimciTurkDemo.Api.Models.Auth;
using Microsoft.AspNetCore.Mvc;

namespace GirisimciTurkDemo.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Username) || string.IsNullOrWhiteSpace(request.Password))
            {
                return BadRequest(new { message = "Kullanıcı adı ve şifre zorunludur." });
            }

            var user = MockUsers.Users
                .FirstOrDefault(u =>
                    u.Username.Equals(request.Username, StringComparison.OrdinalIgnoreCase) &&
                    u.Password == request.Password);

            if (user == null)
            {
                return Unauthorized(new { message = "Geçersiz kullanıcı adı veya şifre." });
            }

            var response = new LoginResponse
            {
                Token = $"fake-token-{user.Id}-{user.Role}",
                UserId = user.Id,
                Role = user.Role,
                FullName = user.FullName
            };

            return Ok(response);
        }
    }
}
