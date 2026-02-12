namespace EmployeeHierarchy.Core.Models
{
    public class Employee
    {
        public int Id { get; set; }

        public string Name { get; set; } = null!;

        public string? Description { get; set; }

        public int? ParentId { get; set; }
    }
}
