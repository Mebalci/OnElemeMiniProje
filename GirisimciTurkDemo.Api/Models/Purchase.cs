namespace GirisimciTurkDemo.Api.Models
{
    public class Purchase
    {
        public int Id { get; set; }
        public string UserId { get; set; }
        public int CourseId { get; set; }
        public DateTime PurchaseDate { get; set; } = DateTime.Now;
    }
}
