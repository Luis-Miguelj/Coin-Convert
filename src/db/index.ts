import pg from 'postgres'

const sql = pg({
  host: 'localhost',
  port: 5435,
  database: 'cc',
  username: 'docker',
  password: 'docker',
})

export { sql }

async function getPgVersion() {
  const version = await sql`select version()`
  console.log(version)
}

getPgVersion()
