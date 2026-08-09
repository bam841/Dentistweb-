const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

// Manually parse .env file
const envPath = path.join(__dirname, '../.env');
console.log("Reading env file from:", envPath);
let databaseUrl = "";

try {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/DATABASE_URL=["']?([^"\n'\r]+)["']?/);
  if (match) {
    databaseUrl = match[1];
  }
} catch (e) {
  console.error("Could not read .env file:", e.message);
}

if (!databaseUrl) {
  console.error("DATABASE_URL not found in env file.");
  process.exit(1);
}

const client = new Client({
  connectionString: databaseUrl,
  ssl: databaseUrl.includes("localhost") || databaseUrl.includes("127.0.0.1")
    ? false
    : { rejectUnauthorized: false }
});

async function main() {
  console.log("Testing connection string: " + databaseUrl);
  try {
    await client.connect();
    console.log("SUCCESS: Connected to database.");
    const res = await client.query('SELECT NOW()');
    console.log("Current Time from DB:", res.rows[0]);
    await client.end();
  } catch (err) {
    console.error("CONNECTION FAILURE:", err.message);
    console.error(err);
    process.exit(1);
  }
}

main();
