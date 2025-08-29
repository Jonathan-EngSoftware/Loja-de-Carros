// Conexão com o banco de dados
using LojaDeCarros.Models;
using Microsoft.EntityFrameworkCore;

namespace LojaDeCarros.DbContexto
{
    public class LojaContexto : DbContext
    {
        public LojaContexto(DbContextOptions<LojaContexto> options) : base(options)
        {
        }

        public DbSet<Carro> Carros { get; set; }
        public DbSet<Usuario> Usuarios { get; set; }
    }
}
