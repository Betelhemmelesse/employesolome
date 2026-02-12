using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace EmployeeHierarchy.Core.Models
{
    public class User
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Username { get; set; } = null!;

        [Required]
        [MaxLength(100)]
        [JsonIgnore]
        public string PasswordHash { get; set; } = null!;

        [MaxLength(200)]
        public string? Email { get; set; }
    }
}
