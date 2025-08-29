using LojaDeCarros.DbContexto;
using LojaDeCarros.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace LojaDeCarros.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BuscaController : ControllerBase
    {
        private readonly LojaContexto _contexto;

        public BuscaController(LojaContexto contexto)
        {
            _contexto = contexto;
        }

        [HttpGet("carros")]
        public async Task<ActionResult<IEnumerable<Carro>>> GetCarros([FromQuery] string? modelo)
        {
            // Cria uma busca inicial por todos os carros
            var query = _contexto.Carros.AsQueryable();

            
            if (!string.IsNullOrEmpty(modelo))
            {
                query = query.Where(c => c.Modelo.Contains(modelo));
            }

            return await query.ToListAsync();
        }
    }
}