using EmployeeApi.Data;
using EmployeeApi.Models;
using Microsoft.EntityFrameworkCore;


namespace EmployeeApi.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly AppDbContext _db;
        public EmployeeService(AppDbContext db) => _db = db;


        public async Task<IEnumerable<Employee>> GetAllAsync()
        => await _db.Employees.AsNoTracking().ToListAsync();


        public async Task<Employee?> GetByIdAsync(int id)
        => await _db.Employees.FindAsync(id);


        public async Task<Employee> AddAsync(Employee emp)
        {
            _db.Employees.Add(emp);
            await _db.SaveChangesAsync();
            return emp;
        }
    }
}