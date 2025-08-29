using LojaDeCarros.DbContexto;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var connectionString = builder.Configuration.GetConnectionString("ConexaoPadrao");

builder.Services.AddDbContext<LojaContexto>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString))
);

var app = builder.Build();

// Para buscar o html criado dentro do projeto
app.UseStaticFiles();
app.UseDefaultFiles();
app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();
app.Run();