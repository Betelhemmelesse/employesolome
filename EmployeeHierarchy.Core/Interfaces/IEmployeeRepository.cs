using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using EmployeeHierarchy.Core.Models;

namespace EmployeeHierarchy.Core.Interfaces
{
    public interface IEmployeeRepository
    {
        Task<Employee> AddAsync(Employee employee);
        Task<Employee> GetByIdAsync(int id);
        Task<IEnumerable<Employee>> GetAllAsync();
        Task<Employee> UpdateAsync(Employee employee);
        Task DeleteAsync(int id);
    }
}
