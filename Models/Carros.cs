using System.ComponentModel.DataAnnotations;

namespace LojaDeCarros.Models
{
    public class Carro
    {
        [Key] 
        public int Id { get; set; }
        public  string  Modelo { get; set; }
        public int Ano { get; set; }
        public decimal Preco { get; set; }
    }
}