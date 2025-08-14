using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace tarea4_listas.Models
{
    public class CategoriaRazas
    {
        public string? nombreCategoria { get; set; }
        public string? descripcion { get; set; }
        public List<Raza> Razas { get; set; } = new List<Raza>();
    }
}