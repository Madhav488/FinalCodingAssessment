using System.ComponentModel.DataAnnotations;


namespace EmployeeApi.Models
{
    public class Employee
    {
        public int Id { get; set; }


        [Required]
        public string Name { get; set; } = null!;


        public string? Address { get; set; }


        [Range(0, double.MaxValue)]
        public decimal Salary { get; set; }
    }
}