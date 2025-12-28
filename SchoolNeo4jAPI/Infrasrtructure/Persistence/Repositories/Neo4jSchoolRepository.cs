using Neo4j.Driver;
using SchoolNeo4jAPI.Domain.Entities;
using SchoolNeo4jAPI.Domain.Interfaces;

namespace SchoolNeo4jAPI.Infrasrtructure.Persistence.Repositories
{
    public class Neo4jSchoolRepository : ISchoolRepository
    {
        private readonly IDriver _driver;
        private readonly string _database;

        public Neo4jSchoolRepository(IDriver driver, string database)
        {
            _driver = driver;
            _database = database;
        }

        // 1. Get schools by specific technology
        public async Task<IEnumerable<School>> GetSchoolsByTechAsync(string techName)
        {
            const string query = @"
                MATCH (s:School)-[:TEACHES]->(t:Technology {name: $techName}) 
                RETURN s.name AS Name, s.city AS City";

            await using var session = _driver.AsyncSession(o => o.WithDatabase(_database));
            return await session.ExecuteReadAsync(async tx =>
            {
                var result = await tx.RunAsync(query, new { techName });
                return await result.ToListAsync(record => new School
                {
                    Name = record["Name"].As<string>(),
                    City = record["City"].As<string>()
                });
            });
        }

        // 2. Get all technologies for a specific school
        public async Task<IEnumerable<Technology>> GetCurriculumBySchoolAsync(string schoolName)
        {
            const string query = @"
                MATCH (s:School {name: $schoolName})-[:TEACHES]->(t:Technology)
                RETURN t.name AS Name, t.type AS Type";

            await using var session = _driver.AsyncSession(o => o.WithDatabase(_database));
            return await session.ExecuteReadAsync(async tx =>
            {
                var result = await tx.RunAsync(query, new { schoolName });
                return await result.ToListAsync(record => new Technology
                {
                    Name = record["Name"].As<string>(),
                    Type = record.Values.ContainsKey("Type") ? record["Type"].As<string>() : "Language"
                });
            });
        }

        // 3. Get only schools that have links (no "lonely" nodes)
        public async Task<IEnumerable<School>> GetAllConnectedSchoolsAsync()
        {
            const string query = "MATCH (s:School)-[:TEACHES]->() RETURN DISTINCT s";

            await using var session = _driver.AsyncSession(o => o.WithDatabase(_database));
            return await session.ExecuteReadAsync(async tx =>
            {
                var result = await tx.RunAsync(query);
                return await result.ToListAsync(record => {
                    var node = record["s"].As<INode>();
                    return new School
                    {
                        Name = node.Properties["name"].As<string>(),
                        City = node.Properties["city"].As<string>()
                    };
                });
            });
        }

        // 4. Matches the IEnumerable<object> requirement for complex displays
        public async Task<IEnumerable<object>> GetAllSchoolsWithTechnologiesAsync()
        {
            const string cypher = @"
                MATCH (s:School)-[:TEACHES]->(t:Technology)
                RETURN s.name AS SchoolName, collect(t.name) AS Technologies";

            await using var session = _driver.AsyncSession(o => o.WithDatabase(_database));
            return await session.ExecuteReadAsync(async tx =>
            {
                var result = await tx.RunAsync(cypher);
                return await result.ToListAsync(record => (object)new
                {
                    School = record["SchoolName"].As<string>(),
                    TechStack = record["Technologies"].As<List<string>>()
                });
            });
        }
    }
}