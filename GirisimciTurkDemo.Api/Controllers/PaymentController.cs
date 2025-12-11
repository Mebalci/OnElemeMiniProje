using GirisimciTurkDemo.Api.Data;
using GirisimciTurkDemo.Api.Models;
using GirisimciTurkDemo.Api.Models.Payment;
using Microsoft.AspNetCore.Mvc;

namespace GirisimciTurkDemo.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentController : ControllerBase
    {
        public class LiveLessonPaymentRequest
        {
            public int LiveLessonRequestId { get; set; }
            public int StudentId { get; set; }
            public string CardNumber { get; set; } = string.Empty;
            public string Expiry { get; set; } = string.Empty;
            public string Cvv { get; set; } = string.Empty;
        }

        private string? ValidateCard(string cardNumber, string cvv, string expiry)
        {
            if (string.IsNullOrWhiteSpace(cardNumber) || cardNumber.Length != 16)
                return "Kart numarası geçersiz!";

            if (string.IsNullOrWhiteSpace(cvv) || cvv.Length != 3)
                return "CVV geçersiz!";

            if (!DateTime.TryParse("01/" + expiry, out var expiryDate)
                || expiryDate < DateTime.Now)
                return "Son kullanma tarihi geçersiz!";

            return null; 
        }
        
        [HttpPost("pay")]
        public IActionResult Pay([FromBody] PaymentRequest req)
        {
            var cardError = ValidateCard(req.CardNumber, req.Cvv, req.Expiry);
            if (cardError != null)
                return BadRequest(new { error = cardError });

            var alreadyPurchased = MockCourses.Purchases
                .Any(p => p.CourseId == req.CourseId && p.UserId == req.UserId.ToString());

            if (alreadyPurchased)
                return BadRequest(new { error = "Bu kurs zaten satın alınmış!" });

            var course = MockCourses.Courses.FirstOrDefault(c => c.Id == req.CourseId);
            if (course == null)
                return BadRequest(new { error = "Kurs bulunamadı" });

            MockCourses.Purchases.Add(new Purchase
            {
                Id = MockCourses.Purchases.Count + 1,
                CourseId = req.CourseId,
                UserId = req.UserId.ToString(),
                PurchaseDate = DateTime.Now
            });

            return Ok(new { success = true, message = "Ödeme başarılı, kurs hesabınıza tanımlandı." });
        }      
                       
        [HttpPost("live-lesson/pay")]
        public IActionResult PayLiveLesson([FromBody] LiveLessonPaymentRequest req)
        {
            var cardError = ValidateCard(req.CardNumber, req.Cvv, req.Expiry);
            if (cardError != null)
                return BadRequest(new { error = cardError });

            var request = MockCourses.LiveLessonRequests
                .FirstOrDefault(r => r.Id == req.LiveLessonRequestId && r.StudentId == req.StudentId);

            if (request == null)
                return NotFound(new { error = "Canlı ders talebi bulunamadı." });

            if (request.Status != "Accepted")
                return BadRequest(new { error = "Ödeme için önce eğitmenin talebi kabul etmesi gerekir." });

            if (request.IsPaid)
                return BadRequest(new { error = "Bu canlı ders için zaten ödeme yapılmış." });

            request.IsPaid = true;

            return Ok(new
            {
                success = true,
                message = "Ödeme başarılı, canlı derse erişiminiz açıldı."
            });
        }
    }
}
