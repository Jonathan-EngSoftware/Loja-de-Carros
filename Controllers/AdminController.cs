using LojaDeCarros.DbContexto;
using LojaDeCarros.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace LojaDeCarros.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AdminController : ControllerBase
    {
        private readonly LojaContexto _contexto;

        public AdminController(LojaContexto contexto)
        {
            _contexto = contexto;
        }

        // Método de autenticação de administrador
        private async Task<bool> IsAdmin(string nomeUsuario, string senha)
        {
            var usuario = await _contexto.Usuarios
                .FirstOrDefaultAsync(u => u.NomeUsuario == nomeUsuario && u.Senha == senha);

            return usuario != null && usuario.TipoUsuario == "Administrador";
        }

        

        // Gerenciamento dos carros com acesso permitido do usuário admin
        [HttpPost("carros/cadastrar")]
        public async Task<ActionResult<Carro>> CadastrarCarro([FromBody] Carro carro, [FromQuery] string adminUser, [FromQuery] string adminSenha)
        {
            if (!await IsAdmin(adminUser, adminSenha))
            {
                return Unauthorized("Acesso negado. Apenas administradores.");
            }

            _contexto.Carros.Add(carro);
            await _contexto.SaveChangesAsync();

            return CreatedAtAction(nameof(CadastrarCarro), new { id = carro.Id }, carro);
        }

        // Função para deletar um carro
        [HttpDelete("carros/remover/{id}")]
        public async Task<IActionResult> RemoverCarro(int id, [FromQuery] string adminUser, [FromQuery] string adminSenha)
        {
            if (!await IsAdmin(adminUser, adminSenha))
            {
                return Unauthorized("Acesso negado. Apenas administradores.");
            }

            var carro = await _contexto.Carros.FindAsync(id);
            if (carro == null)
            {
                return NotFound("Carro não encontrado.");
            }

            _contexto.Carros.Remove(carro);
            await _contexto.SaveChangesAsync();

            return Ok("Carro removido com sucesso!");
        }

        
        [HttpPost("usuarios/adicionar")]
        public async Task<ActionResult<Usuario>> AdicionarUsuarioConsulta([FromBody] Usuario novoUsuario, [FromQuery] string adminUser, [FromQuery] string adminSenha)
        {
            if (!await IsAdmin(adminUser, adminSenha))
            {
                return Unauthorized("Acesso negado. Apenas administradores.");
            }

            // Garantir que só se pode criar cadastro de vendedores do tipo "Consulta" por aqui
            novoUsuario.TipoUsuario = "Consulta";

            _contexto.Usuarios.Add(novoUsuario);
            await _contexto.SaveChangesAsync();

            return Ok("Usuário de consulta criado com sucesso!");
        }

        [HttpDelete("usuarios/remover/{id}")]
        public async Task<IActionResult> RemoverUsuario(int id, [FromQuery] string adminUser, [FromQuery] string adminSenha)
        {
            if (!await IsAdmin(adminUser, adminSenha))
            {
                return Unauthorized("Acesso negado. Apenas administradores.");
            }

            var usuario = await _contexto.Usuarios.FindAsync(id);
            if (usuario == null)
            {
                return NotFound("Usuário não encontrado.");
            }

            if (usuario.TipoUsuario == "Administrador")
            {
                return BadRequest("Não é permitido remover um usuário administrador por esta rota.");
            }

            _contexto.Usuarios.Remove(usuario);
            await _contexto.SaveChangesAsync();

            return Ok("Usuário de consulta removido com sucesso!");
        }
    }
}