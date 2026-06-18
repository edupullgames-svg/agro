import { NextRequest, NextResponse } from 'next/server'
import { safeQuery } from '@/lib/db'
import type { LivestockBreed, LivestockType } from '@/lib/types'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type') as LivestockType | null

  const breeds = type
    ? await safeQuery<LivestockBreed[]>(
        'SELECT * FROM livestock_breeds WHERE type = ? ORDER BY name',
        [type],
        [],
      )
    : await safeQuery<LivestockBreed[]>(
        'SELECT * FROM livestock_breeds ORDER BY type, name',
        undefined,
        [],
      )

  return NextResponse.json({ breeds })
}
