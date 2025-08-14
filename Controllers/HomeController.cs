using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using tarea4_listas.Models;

namespace tarea4_listas.Controllers;

public class HomeController : Controller
{
    private readonly ILogger<HomeController> _logger;

    public HomeController(ILogger<HomeController> logger)
    {
        _logger = logger;
    }

    public IActionResult Index()
    {
        var categoria = new CategoriaRazas
        {
            nombreCategoria = "Perros Compañia",
            descripcion = "Una coleccion completa de razas ideales para la vida familiar"
        };

        for (int i = 1; i <= 100; i++)
        {
            categoria.Razas.Add(new Raza
            {
                Id = i,
                nombre = $"Raza Ficticia N° {i}",
                origen = "Desconocido",
                temperamento = "Amigable y Juguetón",
                imagenUrl = $"https://via.placeholder.com/150?text=Raza+{i}"
            });
        }
        return View(categoria);    
    }

    public IActionResult Privacy()
    {
        return View();
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}
