# Notes App — Next.js + MongoDB + Prisma

A full-stack CRUD notes application.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Database | MongoDB Atlas |
| ORM | Prisma |
| Styling | Tailwind CSS |
| Language | TypeScript |

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up MongoDB Atlas

1. Go to [mongodb.com/atlas](https://cloud.mongodb.com) and create a free cluster
2. Create a database user (Database Access)
3. Allow your IP (Network Access → Add IP → Allow from anywhere for dev)
4. Click **Connect** → **Drivers** → copy the connection string

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and paste your MongoDB connection string:

```
DATABASE_URL="mongodb+srv://youruser:yourpass@cluster0.xxxxx.mongodb.net/notesdb?retryWrites=true&w=majority"
```

### 4. Generate Prisma client & push schema

```bash
npx prisma generate      # generates the Prisma Client
npx prisma db push       # pushes schema to MongoDB (creates collection)
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Fetch all notes |
| POST | `/api/notes` | Create a note |
| GET | `/api/notes/:id` | Fetch one note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## Project Structure

```
notes-app/
├── prisma/
│   └── schema.prisma          ← MongoDB schema
├── src/
│   ├── app/
│   │   ├── api/notes/
│   │   │   ├── route.ts       ← GET all + POST
│   │   │   └── [id]/route.ts  ← GET + PUT + DELETE
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── NoteCard.tsx
│   │   ├── NoteForm.tsx
│   │   └── NoteList.tsx
│   ├── lib/
│   │   └── prisma.ts          ← Prisma singleton
│   └── types/
│       └── note.ts
├── .env.example
├── next.config.js
├── package.json
└── tsconfig.json
```
