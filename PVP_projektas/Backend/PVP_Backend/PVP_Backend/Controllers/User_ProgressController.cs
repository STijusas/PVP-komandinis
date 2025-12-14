using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PVP_Backend.Models;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace PVP_Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserProgressController : ControllerBase
    {
        private readonly PVPContext _context;

        public UserProgressController(PVPContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<UserProgress>>> GetUserProgress()
        {
            return await _context.User_Progress.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<UserProgress>> GetUserProgress(int id)
        {
            var userProgress = await _context.User_Progress.FindAsync(id);

            if (userProgress == null)
            {
                return NotFound();
            }

            return userProgress;
        }

        [HttpPost]
        public async Task<ActionResult<UserProgress>> PostUserProgress(UserProgress userProgress)
        {
            _context.User_Progress.Add(userProgress);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetUserProgress), new { id = userProgress.ID }, userProgress);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutUserProgress(int id, UserProgress userProgress)
        {
            if (id != userProgress.ID)
            {
                return BadRequest();
            }

            _context.Entry(userProgress).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!UserProgressExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUserProgress(int id)
        {
            var userProgress = await _context.User_Progress.FindAsync(id);
            if (userProgress == null)
            {
                return NotFound();
            }

            _context.User_Progress.Remove(userProgress);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool UserProgressExists(int id)
        {
            return _context.User_Progress.Any(e => e.ID == id);
        }
    }
}
