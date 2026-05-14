import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { getBarberoNavData } from "@/lib/queries/barberos"
import DashboardNav from "@/components/dashboard/DashboardNav"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const barbero = await getBarberoNavData(user.id)

  return (
    <div className="dashboard-wrapper">
      <DashboardNav barbero={barbero} />
      <main className="dashboard-main">
        {children}
      </main>

      <style>{`
        .dashboard-wrapper {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .dashboard-main {
          flex: 1;
          max-width: 640px;
          width: 100%;
          margin: 0 auto;
          padding: 32px 16px 80px;
        }
      `}</style>
    </div>
  )
}