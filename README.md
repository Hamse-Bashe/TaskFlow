# TaskFlow
1. `npm install`
2. Create a Supabase project; copy `.env.example` to `.env.local` and fill it in.
3. `npx prisma migrate dev --name init` (or `npx prisma db push`)
4. `npm run dev` → http://localhost:3000

Auth: Supabase Auth (passwords hashed by Supabase). Every query/mutation is scoped by `userId` server-side.
Dark mode follows the system setting. Due-date ranges use the server's timezone.
