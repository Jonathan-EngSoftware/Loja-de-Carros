using System.ComponentModel.DataAnnotations;

namespace LojaDeCarros.Models
{
    public class Usuario
    {
        [Key]
        public int Id { get; set; }
        public required string NomeUsuario { get; set; }
        public required string Senha { get; set; }
        public required string TipoUsuario { get; set; } 
    }
}