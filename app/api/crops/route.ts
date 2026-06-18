import { NextResponse } from 'next/server'
import { safeQuery } from '@/lib/db'
import type { Crop } from '@/lib/types'

export async function GET() {
  const crops = await safeQuery<Crop[]>(
    `SELECT * FROM crops ORDER BY category, name`,
    undefined,
    [],
  )

  return NextResponse.json({ crops })
}
