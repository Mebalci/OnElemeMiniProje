namespace GirisimciTurkDemo.Api.Models
{
    public class LiveLessonRequest
    {
        public int Id { get; set; }
        public int StudentId { get; set; }
        public int CourseId { get; set; }
        public int InstructorId { get; set; }
        public DateTime CreatedAt { get; set; }
        public string Status { get; set; } = "Pending"; 
        public bool IsPaid { get; set; } = false;
    }
}
