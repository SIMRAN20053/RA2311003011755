const { getNotifications } = require("./api");
const { sortNotifications, getTop10 } = require("./sort");
const Log = require("./logger");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzaW1yYW5sYWtob3RpYTU1QGdtYWlsLmNvbSIsImV4cCI6MTc3NzcwMDA3MSwiaWF0IjoxNzc3Njk5MTcxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMDNiMjY3MTgtZDQ3Mi00OGNiLTg5YWEtMDQwNGEwMzlkMjRkIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic2ltcmFuIGxha2hvdGlhIiwic3ViIjoiN2UzZTAwMTgtYjFjMy00MzdlLTlhYTktMWY4M2NiYjU1M2RlIn0sImVtYWlsIjoic2ltcmFubGFraG90aWE1NUBnbWFpbC5jb20iLCJuYW1lIjoic2ltcmFuIGxha2hvdGlhIiwicm9sbE5vIjoicmEyMzExMDAzMDExNzU1IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiN2UzZTAwMTgtYjFjMy00MzdlLTlhYTktMWY4M2NiYjU1M2RlIiwiY2xpZW50U2VjcmV0IjoiV0FNV1RZV2pBS3ZudEhiZSJ9.l61nv77ElJfvC4oFtbMkoLlkAst5hLFaKwx3CuSTrNs";

async function main() {
  try {
await Log("backend", "info", "controller", "Starting Stage 1", TOKEN);
    const notifications = await getNotifications(TOKEN);

    const sorted = sortNotifications(notifications);

    const top10 = getTop10(sorted);

    console.log("TOP 10 NOTIFICATIONS:");
    console.log(top10);

    await Log("backend", "info", "service", "Successfully computed top 10", TOKEN);

  } catch (err) {
    await Log("backend", "fatal", "service", "Application crashed", TOKEN);
    console.error(err);
  }
}

main();