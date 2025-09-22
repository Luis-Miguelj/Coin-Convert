import { sql } from '.'

async function seed() {
  await sql`
    INSERT INTO historico (conversor_id, user_id,moeda_origem, moeda_destino, valor_origem, valor_destino)
    VALUES ('ajn1iu2312iu3njhe','123n1jk23nk','USD', 'BRL', 1, 5.00)
  `
}

seed().then(() => {
  console.log('Seed created')
})
