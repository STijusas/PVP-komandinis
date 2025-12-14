using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PVP_Backend.Models
{
    public class Tasks
    {
        [Key]
        [Column("id_Task")]
        public int ID { get; set; }

        [Required]
        [MaxLength(255)]
        public string Name { get; set; }

        public int Progress { get; set; }

        [Column(TypeName = "date")]
        public DateTime Date { get; set; }

        [Required]
        public string Category { get; set; }

        [Required]
        public string Timing { get; set; }
        
        public virtual ICollection<Client>? Client {  get; set; }
    }
}
