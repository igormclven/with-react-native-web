import { connection } from 'next/server'

import { StreamedCard } from './streamed-card'

async function loadProduct() {
  await connection()
  await new Promise((resolve) => setTimeout(resolve, 350))
  return {
    name: 'Streamed Card',
    description:
      'Rendered on the server after the shell was sent. The atomic rules for this card arrive in a second style tag.',
    price: '$42.00',
  }
}

export async function SlowProductCard() {
  const product = await loadProduct()
  return <StreamedCard product={product} />
}
