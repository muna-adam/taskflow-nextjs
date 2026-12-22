import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="flex items-center justify-between px-10 py-6">
        <h1 className="text-2xl font-bold text-blue-600">
          TaskFlow
        </h1>

        <div className="flex items-center gap-6">
          <Link
            href="/login"
            className="font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            Register
          </Link>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h2 className="text-5xl font-bold text-slate-900">
          Manage Your Tasks
          <span className="text-blue-600"> Smarter.</span>
        </h2>

        <p className="mt-6 max-w-xl text-slate-500">
          Organize your work, manage your daily tasks,
          and achieve your goals with TaskFlow.
        </p>

        <Link
          href="/register"
          className="mt-8 rounded-lg bg-blue-600 px-8 py-3 text-white hover:bg-blue-700"
        >
          Get Started
        </Link>
      </section>
    </main>
  );
}
