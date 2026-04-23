using AjaxDemo.Data;
using AjaxDemo.Web.Models;
using Faker;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;

namespace AjaxDemo.Web.Controllers
{
    public class HomeController : Controller
    {
        private string _connectionString =
            "Data Source=.\\sqlexpress;Initial Catalog=AjaxDemo;Integrated Security=True;Trust Server Certificate=true;";
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult GetPeople()
        {
            //Thread.Sleep(2000);
            var repo = new PersonRepository(_connectionString);
            return Json(repo.GetAll());
        }

        [HttpPost]
        public void AddPerson(Person person)
        {
            var repo = new PersonRepository(_connectionString);
            repo.Add(person);
        }

    }

}
