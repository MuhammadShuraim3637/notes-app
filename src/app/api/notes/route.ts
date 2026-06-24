// src/app/api/notes/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { Prisma } from '@prisma/client'

// GET — fetch all notes (newest first)
export async function GET() {
  try {
    const notes = await prisma.note.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(notes)
  } catch (error) {
    console.error('[GET /api/notes]', error)
    return NextResponse.json(
      { error: 'Failed to fetch notes' },
      { status: 500 }
    )
  }
}

// POST — create a new note
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, content } = body

    if (!content?.trim()) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      )
    }

    const normalizedTitle =
      typeof title === 'string' && title.trim().length > 0
        ? title.trim()
        : 'Untitled'

    const note = await prisma.note.create({
      data: {
        title: normalizedTitle,
        content: content.trim(),
      },
    })

    return NextResponse.json(note, { status: 201 })
  } catch (error) {
    console.error('[POST /api/notes]', error)
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2031') {
        return NextResponse.json(
          {
            error:
              'MongoDB must be run as a replica set for Prisma writes. Use MongoDB Atlas, or start local MongoDB with --replSet and initialize it.',
          },
          { status: 500 }
        )
      }
    }
    return NextResponse.json(
      { error: 'Failed to create note' },
      { status: 500 }
    )
  }
}
