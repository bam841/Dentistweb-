const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
let databaseUrl = "";
try {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/DATABASE_URL=["']?([^"\n'\r]+)["']?/);
  if (match) databaseUrl = match[1];
} catch (e) {}

const client = new Client({
  connectionString: databaseUrl,
  ssl: { rejectUnauthorized: false }
});

async function main() {
  try {
    await client.connect();
    const res = await client.query('SELECT * FROM public.admins');
    console.log("Admins:", res.rows);
    await client.end();
  } catch (err) {
    console.error("DB Error:", err.message);
    process.exit(1);
  }
}

main();
