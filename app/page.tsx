export default function Home() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Next.js + Prisma + SQLite</h1>
      <p>
        Using <strong>@prisma/adapter-better-sqlite3</strong> as the driver
        adapter.
      </p>
      <ul>
        <li>
          <a href="/api/hello">GET /api/hello</a> — fetch users from SQLite
        </li>
      </ul>
    </main>
  );
}
