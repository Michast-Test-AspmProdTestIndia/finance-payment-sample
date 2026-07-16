using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "Finance Web API");
app.MapGet("/transaction/{id}", (string id) => 
{
    // Path traversal vulnerability for CodeQL
    var path = $"./data/{id}.json";
    return Results.File(path);
});

app.Run();
