using EmployeeHierarchy.Core.Interfaces;
using EmployeeHierarchy.Core.Models;
using EmployeeHierarchy.Infrastructure.Repositories;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace EmployeeHierarchy.API.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly IEmployeeRepository _employeeRepository;

        public EmployeeService(IEmployeeRepository employeeRepository)
        {
            _employeeRepository = employeeRepository;
        }

        public async Task<Employee> AddEmployeeAsync(Employee employee)
        {
            return await _employeeRepository.AddAsync(employee);
        }


        public async Task<Employee> UpdateEmployeeAsync(int id, Employee employee)
        {
            var existing = await _employeeRepository.GetByIdAsync(id);
            if (existing == null) throw new Exception("Employee not found");
            // Update properties as needed
            existing.Name = employee.Name;
            existing.Description = employee.Description;
            existing.ParentId = employee.ParentId;
            return await _employeeRepository.UpdateAsync(existing);
        }

        public async Task<Employee> GetEmployeeByIdAsync(int id)
        {
            return await _employeeRepository.GetByIdAsync(id);
        }

        public async Task<IEnumerable<Employee>> GetAllEmployeesAsync()
        {
            return await _employeeRepository.GetAllAsync();
        }

        public async Task DeleteEmployeeAsync(int id)
        {
            await _employeeRepository.DeleteAsync(id);
        }

    }
}