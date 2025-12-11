namespace GirisimciTurkDemo.Api.Models.Payment
{
    public class PaymentRequest
    {
        public int CourseId { get; set; }
        public int UserId { get; set; }        
        public string CardNumber { get; set; }
        public string Expiry { get; set; }
        public string Cvv { get; set; }
    }
}
