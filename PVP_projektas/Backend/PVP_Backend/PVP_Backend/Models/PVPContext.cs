using Microsoft.EntityFrameworkCore;
using PVP_Backend.Models;

public class PVPContext : DbContext
    {
        public PVPContext(DbContextOptions<PVPContext> options) : base(options)
        {

        }

    public DbSet<Client> Client { get; set; }

    public DbSet<Achievement> Achievement { get; set; }

    public DbSet<Settings> Settings { get; set; }

    public DbSet<Tasks> Task { get; set; }

    public DbSet<UserProgress> User_Progress { get; set; }
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Client>()
            .HasOne(c => c.Settings)
            .WithOne()  // No navigation property on Settings needed
            .HasForeignKey<Client>(c => c.SettingsID)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
