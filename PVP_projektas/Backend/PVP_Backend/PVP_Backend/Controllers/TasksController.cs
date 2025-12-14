using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PVP_Backend.Models;
using Microsoft.Extensions.Caching.Memory;

namespace PVP_Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TasksController : ControllerBase
    {
        private readonly PVPContext _context;
        private readonly IMemoryCache _cache;

        public TasksController(PVPContext context, IMemoryCache memoryCache)
        {
            _context = context;
            _cache = memoryCache;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Tasks>>> GetTasks()
        {
            return await _context.Task.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Tasks>> GetTask(int id)
        {
            if (_context.Task == null)
            {
                return NotFound();
            }

            var Task = await _context.Task.Include(n => n.Client).FirstOrDefaultAsync(s => s.ID == id);

            if (Task == null)
            {
                return NotFound();
            }

            return Task;
        }

        [HttpPost]
        public async Task<ActionResult<Tasks>> PostTask(Tasks task)
        {
            _context.AttachRange(task.Client);
            _context.Task.Add(task);

            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetTask), new { id = task.ID }, task);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutTask(int id, Tasks task)
        {
            if (id != task.ID)
            {
                return BadRequest();
            }

            _context.Entry(task).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!TaskExists(id))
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
        public async Task<IActionResult> DeleteTask(int id)
        {
            var Task = await _context.Task.Include(n => n.Client).FirstOrDefaultAsync(s => s.ID == id);

            if (Task == null)
            {
                return NotFound();
            }

            _context.Task.Remove(Task);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool TaskExists(int id)
        {
            return _context.Task.Any(e => e.ID == id);
        }

        /*[HttpGet("SetCache")]
        public IActionResult SetCacheRelativeExpiration()
        {
            DateTime cacheEntry;

            // Look for cache key.
            if (!_cache.TryGetValue(CacheKeys.Entry, out cacheEntry))
            {
                // Key not in cache, so get data.
                cacheEntry = DateTime.Now;

                // Save data in cache and set the relative expiration time to one day
                _cache.Set(CacheKeys.Entry, cacheEntry, TimeSpan.FromDays(1));
            }

            return Ok(cacheEntry);
        }*/
    }
}
