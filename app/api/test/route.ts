import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ status: 'ok', message: 'API route is working' })
}

export async function POST(req: Request) {
  const body = await req.json()
  return NextResponse.json({ received: body })
}
