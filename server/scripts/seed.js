import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { pool } from '../src/db/pool.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const seedDir = path.join(__dirname, '..', 'seed')

async function run() {
  const files = (await fs.readdir(seedDir))
    .filter((file) => file.endsWith('.sql'))
    .sort()

  for (const file of files) {
    const sql = await fs.readFile(path.join(seedDir, file), 'utf8')
    await pool.query(sql)
    console.log(`Applied seed: ${file}`)
  }
  await pool.end()
}

run().catch(async (error) => {
  console.error(error)
  await pool.end()
  process.exit(1)
})
