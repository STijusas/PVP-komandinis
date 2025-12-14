using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PVP_Backend.DataTransferObjects;
using PVP_Backend.Services;
using PVP_Backend.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Text;
using BCrypt.Net;

[Route("api/[controller]")]
[ApiController]
public class ClientController : ControllerBase
{
    private readonly JwtService _jwtService;
    private readonly PVPContext _PVPContext;
    public ClientController(PVPContext PVPContext, JwtService jwtService)
    {
        _PVPContext = PVPContext;
        _jwtService = jwtService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Client>>> GetUser()
    {
        return await _PVPContext.Client.Include(r => r.Settings).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Client>> GetUser(int id)
    {
        if (_PVPContext.Client == null)
        {
            return NotFound();
        }
        var Client = await _PVPContext.Client.FindAsync(id);
        if (Client == null)
        {
            return NotFound();
        }
        return Client;
    }

    [HttpPost]
    public async Task<ActionResult<Client>> PostUser(Client Client)
    {
        try
        {
            Client.password = BCrypt.Net.BCrypt.HashPassword(Client.password);
            
            _PVPContext.Client.Add(Client);
            await _PVPContext.SaveChangesAsync();

            var jwt = _jwtService.Generate(Client.ID);

            return CreatedAtAction(nameof(GetUser), new { id = Client.ID, Token = jwt });
        }
        catch (Exception ex)
        {

            return StatusCode(500, $"An error occurred: {ex.Message}");
        }
    }

    [HttpPost("login")]
    public ActionResult Login(LoginDto Client)
    {
        Client? user = _PVPContext.Client.FirstOrDefault(n => n.email == Client.email);

        if (user == null)
            return BadRequest(new { Message = "Invalid username" });

        if (user.password != null && !user.password.Equals(user.password))
            return BadRequest(new { Message = "Invalid password" });

        bool passwordMatch = BCrypt.Net.BCrypt.Verify(Client.password, user.password);

        if (!passwordMatch)
            return BadRequest(new { Message = "Invalid password" });

        var jwt = _jwtService.Generate(user.ID);
        Console.Write(jwt);

        return Ok(new { Message = "Success", Token = jwt });
    }

    [HttpGet("User")]
    public ActionResult<Client> User()
    {
        try
        {
            var jwt = Request.Cookies["jwt"];
            Console.WriteLine("     CIA JWT");
            Console.WriteLine(jwt);
            var token = _jwtService.Verify(jwt);
            Console.WriteLine("     CIA TOKENAS");
            Console.WriteLine(token);
            int userID = int.Parse(token.Issuer);
            var user = _PVPContext.Client.FirstOrDefault(n => n.ID == userID);
            
            if (jwt == null)
            {
                // Log a warning if JWT token is missing
                Console.WriteLine("JWT token is missing from request cookie.");
                return Unauthorized();
            }

           // var token = _jwtService.Verify(jwt);
            if (token == null)
            {
                // Log a warning if token verification fails
                Console.WriteLine("JWT token verification failed.");
                return Unauthorized();
            }

           // int userID;
            if (!int.TryParse(token.Issuer, out userID))
            {
                // Log a warning if user ID is not valid
                Console.WriteLine("Invalid user ID in JWT token.");
                return Unauthorized();
            }

           // var user = _PVPContext.User.FirstOrDefault(n => n.ID == //userID);
            if (user == null)
            {
                // Log a warning if user is not found
                Console.WriteLine("User not found in the database.");
                return NotFound();
            }

            // Log user information if successfully retrieved
            Console.WriteLine($"User retrieved: ID - {user.ID}, Slapyvardis - {user.nickname}");

            return Ok(user);
        }
        catch (Exception ex)
        {
            // Log the exception details
            Console.WriteLine($"An error occurred while retrieving user information: {ex.Message}");
            return Unauthorized();
        }
    }
    [HttpPost("logout")]
    public ActionResult Logout()
    {
        Response.Cookies.Delete("jwt");

        return Ok(new { Message = "success" });
    }
    [HttpPut]
    public async Task<ActionResult> PutUser(int id, Client User)
    {
        if (id != User.ID)
        {
            return BadRequest();
        }

        _PVPContext.Entry(User).State = EntityState.Modified;
        try
        {
            User.password = BCrypt.Net.BCrypt.HashPassword(User.password);
            await _PVPContext.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            throw;
        }

        return Ok();
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteUser(int id)
    {
        if (_PVPContext.Client == null)
        {
            return NotFound();
        }
        var User = await _PVPContext.Client.FindAsync(id);
        if (User == null)
        {
            return NotFound();
        }
        _PVPContext.Client.Remove(User);
        await _PVPContext.SaveChangesAsync();

        return Ok();
    }

}
