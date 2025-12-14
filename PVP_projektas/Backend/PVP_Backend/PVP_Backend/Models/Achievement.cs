using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PVP_Backend.Models
{
    public class Achievement
    {
        [Key]
        [Column("id_Achievement")]
        public int ID { get; set; }

        [Required]
        [MaxLength(255)]
        public string Name { get; set; }

        [MaxLength(255)]
        public string Description { get; set; }

        [MaxLength(255)]
        public string Sticker { get; set; }

        
    }
}
