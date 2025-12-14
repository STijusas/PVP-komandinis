using Microsoft.EntityFrameworkCore;

namespace PVP_Backend.Models
{
    public class ClientTaskContext : DbContext
    {
        public ClientTaskContext(DbContextOptions<ClientTaskContext> options) : base(options)
        {

        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Tasks>()
            .HasMany(e => e.Client)
            .WithMany(e => e.Tasks)
            .UsingEntity(j =>
            {
                j.ToTable("gets");
                j.Property("UserID")
                .HasColumnName("fk_Userid_User");
                j.Property("TaskID")
               .HasColumnName("fk_Taskid_Task");
            });
        }



        public DbSet<Client> Client { get; set; }
        public DbSet<Tasks> Tasks { get; set; }

    }
}