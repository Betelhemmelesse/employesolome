using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using EmployeeHierarchy.Core.Models;

namespace EmployeeHierarchy.Core.Interfaces
{
    public interface IEmployeeService
    {
        Task<Employee> AddEmployeeAsync(Employee employee);
        Task<Employee> UpdateEmployeeAsync(int id, Employee employee);
        Task<Employee> GetEmployeeByIdAsync(int id);
        Task<IEnumerable<Employee>> GetAllEmployeesAsync();
        Task DeleteEmployeeAsync(int id);
    }
}