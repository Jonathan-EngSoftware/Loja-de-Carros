using LojaDeCarros.DbContexto;
using LojaDeCarros.Models;
using LojaDeCarros.ModelsDTO;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;

namespace LojaDeCarros.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly LojaContexto _contexto;

        public AuthController(LojaContexto contexto)
        {
            _contexto = contexto;
        }

        [HttpPost("login")]
        public async Task<ActionResult<Usuario>> Login([FromBody] LoginDTO loginInfo)
        {
            // Busca no banco de dados um usuário com o nome e a senha informados
            var usuario = await _contexto.Usuarios
                .FirstOrDefaultAsync(u => u.NomeUsuario == loginInfo.NomeUsuario && u.Senha == loginInfo.Senha);

            if (usuario == null)
            {
                return Unauthorized("Nome de usuário ou senha inválidos.");
            }

            // Projeto simples, sem a utilização do JWT
            return Ok(new
            {
                Id = usuario.Id,
                NomeUsuario = usuario.NomeUsuario,
                TipoUsuario = usuario.TipoUsuario
            });
        }
    }
}