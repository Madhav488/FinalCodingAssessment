using EmployeeApi.Data;
using EmployeeApi.Models;
using EmployeeApi.Services;
using Microsoft.EntityFrameworkCore;
using NUnit.Framework;
using System.Linq;
using System.Threading.Tasks;

namespace EmployeeApi.Tests
{
    public class EmployeeServiceTests
    {
        private static AppDbContext GetContext(string dbName)
        {
            var options = new DbContextOptionsBuilder<AppDbContext>()
                .UseInMemoryDatabase(dbName)
                .Options;

            return new AppDbContext(options);
        }

        [Test]
        public async Task AddAndGetAll_Works()
        {
            using var ctx = GetContext(nameof(AddAndGetAll_Works));
            var service = new EmployeeService(ctx);

            var emp = new Employee { Name = "Test", Address = "A", Salary = 1000M };
            await service.AddAsync(emp);

            var all = await service.GetAllAsync();

            Assert.That(all, Has.Exactly(1).Items);
            Assert.That(all.First().Name, Is.EqualTo("Test"));
        }
    }
}
