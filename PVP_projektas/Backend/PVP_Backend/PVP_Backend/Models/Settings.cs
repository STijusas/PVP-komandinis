using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PVP_Backend.Models
{
    public class Settings
    {
        [Key]
        [Column("id_Settings")]
        public int ID { get; set; }

        public bool daily_tasks { get; set; }
        public bool monthly_tasks { get; set; }
        public bool yearly_tasks { get; set; }
        public string? Goal { get; set; }

        
        
    }
}
