using Neo4j.Driver;
using SchoolNeo4jAPI.Apllication.Interfaces;
using SchoolNeo4jAPI.Apllication.Services;
using SchoolNeo4jAPI.Domain.Interfaces;
using SchoolNeo4jAPI.Infrasrtructure.Persistence.Repositories;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var neo4jSection = builder.Configuration.GetSection("Neo4jSettings");

// Keep the driver as a Singleton
builder.Services.AddSingleton(GraphDatabase.Driver(
    neo4jSection["Uri"] ?? "neo4j://127.0.0.1:7687",
    AuthTokens.Basic(neo4jSection["Username"], neo4jSection["Password"])
));

// Register Repository and pass the Database Name string
builder.Services.AddScoped<ISchoolRepository>(sp =>
    new Neo4jSchoolRepository(
        sp.GetRequiredService<IDriver>(),
        neo4jSection["Database"] ?? "schoolsdb"
    ));
builder.Services.AddScoped<ISchoolService, SchoolService>();
builder.Services.AddScoped<ICurriculumService, CurriculumService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});
var app = builder.Build();

// 2. Routing MUST come before CORS
app.UseRouting();

// 3. CORS MUST come after Routing and before Authorization
app.UseCors("AllowAll");

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.UseHttpsRedirection();
app.MapControllers();

app.Run();