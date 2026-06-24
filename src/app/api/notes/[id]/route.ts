// src/app/api/notes/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { Prisma } from '@prisma/client'

type Params = { params: { id: string } }

// GET — fetch a single note by ID
export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const note = await prisma.note.findUnique({
      where: { id: params.id },
    })

    if (!note) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 })
    }

    return NextResponse.json(note)
  } catch (error) {
    console.error(`[GET /api/notes/${params.id}]`, error)
    return NextResponse.json(
      { error: 'Failed to fetch note' },
      { status: 500 }
    )
  }
}

// PUT — update a note by ID
export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const body = await req.json()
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

    const note = await prisma.note.update({
      where: { id: params.id },
      data: {
        title: normalizedTitle,
        content: content.trim(),
      },
    })

    return NextResponse.json(note)
  } catch (error) {
    console.error(`[PUT /api/notes/${params.id}]`, error)
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return NextResponse.json({ error: 'Note not found' }, { status: 404 })
      }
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
      { error: 'Failed to update note' },
      { status: 500 }
    )
  }
}

// DELETE — remove a note by ID
export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    await prisma.note.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Note deleted successfully' })
  } catch (error) {
    console.error(`[DELETE /api/notes/${params.id}]`, error)
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return NextResponse.json({ error: 'Note not found' }, { status: 404 })
      }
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
      { error: 'Failed to delete note' },
      { status: 500 }
    )
  }
}
