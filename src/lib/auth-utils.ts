import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'

export async function requireAuth(req: NextRequest) {
  const session = await getServerSession()
  
  if (!session) {
    return NextResponse.json(
      { error: 'Unauthorized - Please login first' },
      { status: 401 }
    )
  }
  
  return null
}
