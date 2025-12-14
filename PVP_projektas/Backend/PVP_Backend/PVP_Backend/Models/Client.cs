using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
namespace PVP_Backend.Models
{
    public class Client
    {
        [Key]
        [Column("id_Client")]

        public int ID { get; set; }
        public string? name { get; set; }
        public string? email{ get; set; }
        public string? phone { get; set; }
        public string? nickname { get; set; }
        public string? password { get; set; }

        // Foreign Key
        [Column("fk_Settingsid_Settings")]
        public int? SettingsID { get; set; }
        public virtual Settings? Settings { get; set; }

        public int Role { get; set; }

        public virtual ICollection<UserProgress>? UserProgress { get; set; }
        public virtual ICollection<Tasks>? Tasks { get; set; }
    }
}
