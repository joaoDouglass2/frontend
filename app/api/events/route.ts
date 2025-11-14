import { NextResponse } from 'next/server'

let events = [
  { id: 1, title: 'Evento A' },
  { id: 2, title: 'Evento B' }
]

export async function GET() {
  return NextResponse.json(events)
}

export async function POST(req: Request) {
  const data = await req.json()
  const id = events.length ? events[events.length-1].id + 1 : 1
  const event = { id, ...data }
  events.push(event)
  return NextResponse.json(event)
}
