using Neo4j.Driver;
using SchoolNeo4jAPI.Apllication.DTos;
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
        public async Task<IEnumerable<SchoolMatchResult>> SearchSchoolsByTechAsync(List<string> techNames)
        {
            await using var session = _driver.AsyncSession(o => o.WithDatabase(_database));
            return await session.ExecuteReadAsync(async tx =>
            {
                var query = @"
                MATCH (s:School)-[:TEACHES]->(t:Technology)
                WHERE t.name IN $techNames
                WITH s, count(t) AS matchedCount, collect(t.name) AS matchedTechs
                WITH s, matchedCount, matchedTechs, size($techNames) AS totalRequested
                RETURN s.name AS schoolName, 
                       matchedCount, 
                       matchedTechs, 
                       round(toFloat(matchedCount) / totalRequested * 100) AS matchPercentage
                ORDER BY matchPercentage DESC";

                var result = await tx.RunAsync(query, new { techNames });
                var list = new List<SchoolMatchResult>();

                while (await result.FetchAsync())
                {
                    list.Add(new SchoolMatchResult
                    {
                        SchoolName = result.Current["schoolName"].As<string>(),
                        MatchedCount = result.Current["matchedCount"].As<int>(),
                        MatchedTechs = result.Current["matchedTechs"].As<List<string>>(),
                        MatchPercentage = result.Current["matchPercentage"].As<double>()
                    });
                }
                return list;
            });
        }

        public async Task<SchoolDetailDTO> GetSchoolDetailsAsync(string schoolName)
        {
            // Using the database name we configured in Program.cs
            await using var session = _driver.AsyncSession(o => o.WithDatabase(_database));

            return await session.ExecuteReadAsync(async tx =>
            {   
                var query = @"
            MATCH (s:School {name: $schoolName})-[:TEACHES]->(t:Technology)
            RETURN s.name AS name, collect(t.name) AS technologies";

                var result = await tx.RunAsync(query, new { schoolName });

                if (await result.FetchAsync())
                {
                    return new SchoolDetailDTO
                    {
                        Name = result.Current["name"].As<string>(),
                        Technologies = result.Current["technologies"].As<List<string>>()
                    };
                }
                return null; // Handle school not found in Service
            });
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

        public async Task CreateFullSchoolAsync(CreateSchoolRequest data)
        {
            await using var session = _driver.AsyncSession(o => o.WithDatabase(_database));

            await session.ExecuteWriteAsync(async tx =>
            {
                var query = @"
            MERGE (s:School {name: $name})
            SET s.fullName = $fullName,
                s.city = $city,
                s.type = $type,
                s.students = $students
            WITH s
            UNWIND $techs AS techName
            MATCH (t:Technology {name: techName}) // Changed MERGE to MATCH
            MERGE (s)-[:TEACHES]->(t)";

                await tx.RunAsync(query, new
                {
                    name = data.Name,
                    fullName = data.FullName,
                    city = data.City,
                    type = data.Type,
                    students = data.Students,
                    techs = data.Technologies
                });
            });
        }

    }
}