const roles = [
  ['Student', 'Build a portfolio of projects, achievements and academic records.'],
  ['Faculty', 'Review submitted achievements and verify records before they are shared.'],
  ['Administrator', 'Oversee accounts and the verification workflow.'],
]

export default function ProjectPreview() {
  return (
    <main className="min-h-screen bg-background px-6 py-14 text-foreground sm:py-20">
      <div className="mx-auto max-w-4xl">
        <header className="border-b border-border pb-9">
          <img src="/brand.png" width={56} height={56} alt="" className="mb-5 rounded-xl" />
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Project preview</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">UniVault Fusion</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            A student portfolio and academic records platform designed for students, faculty, and administrators.
          </p>
        </header>
        <section aria-labelledby="roles-heading" className="py-9">
          <h2 id="roles-heading" className="text-2xl font-semibold">What the app supports</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {roles.map(([role, description]) => (
              <li key={role} className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-semibold">{role}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <footer className="border-t border-border pt-6">
          <p className="text-sm text-muted-foreground">
            This deployment is a read-only overview while the hosted Supabase backend is pending.
          </p>
          <a
            href="https://github.com/amanrahangdale0/univault-fusion"
            className="mt-4 inline-block font-semibold text-foreground underline underline-offset-4"
          >
            View the GitHub repository
          </a>
        </footer>
      </div>
    </main>
  )
}
