import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import TaskBoard from "@/components/TaskBoard";

export default async function DashboardPage() {
  const { userId, redirectToSignIn } = await auth();
  if (!userId) return redirectToSignIn();

  return (
    <main className="min-h-screen bg-slate-50 p-6 sm:p-10">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">
          TaskFlow Dashboard
        </h1>
        <UserButton />
      </header>

      <TaskBoard />
    </main>
  );
}
