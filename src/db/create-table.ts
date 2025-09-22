import { sql } from "./index.js"

async function createTable() {
  try {
    await sql`
    CREATE TABLE IF NOT EXISTS historico (
        conversor_id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        moeda_origem VARCHAR(10) NOT NULL,
        moeda_destino VARCHAR(10) NOT NULL,
        valor_origem VARCHAR(50) NOT NULL,
        valor_destino VARCHAR(50) NOT NULL,
        data TIMESTAMP NOT NULL DEFAULT NOW()
      );
  `
  } catch (error) {
    console.error(error)
  }
}

createTable().then(() => {
  console.log("Table created")
})
