using PVP_Backend.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PVP_Backend.Models
{
    public class UserProgress
    {
        [Key]
        [Column("id_User_Progress")]
        public int ID { get; set; }

        public int Tasks_Done { get; set; }

        public int achievement_count { get; set; }

        public float Sports { get; set; }

        public float Personal { get; set; }

        public float Home { get; set; }

        public float Entertainment { get; set; }

        [Required]
        [ForeignKey("fk_Clientid_Client")]
        public int ClientID { get; set; }
        public virtual Client? Client { get; set; }

        
    }
}
