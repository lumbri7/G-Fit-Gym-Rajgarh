
"use client"

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Users, 
  UsersRound, 
  Dumbbell, 
  MessageSquare, 
  CalendarDays,
  ShieldAlert,
  Loader2
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUser, useDoc, useMemoFirebase, useFirestore } from '@/firebase'
import { doc } from 'firebase/firestore'
import { Button } from '@/components/ui/button'

const adminNavItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Members", href: "/admin/users", icon: Users },
  { label: "Trainers", href: "/admin/trainers", icon: UsersRound },
  { label: "Workout Classes", href: "/admin/classes", icon: Dumbbell },
  { label: "Schedules", href: "/admin/schedules", icon: CalendarDays },
  { label: "Contact Messages", href: "/admin/messages", icon: MessageSquare },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { user, isUserLoading } = useUser()
  const db = useFirestore()

  const adminRef = useMemoFirebase(() => user ? doc(db, 'admin_roles', user.uid) : null, [db, user])
  const { data: adminRole, isLoading: isAdminLoading } = useDoc(adminRef)

  if (isUserLoading || isAdminLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!user || !adminRole) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4 text-center space-y-4">
        <ShieldAlert className="h-16 w-16 text-destructive" />
        <h1 className="text-3xl font-headline font-bold">Access Denied</h1>
        <p className="text-muted-foreground max-w-md">
          You do not have administrative privileges to access this area. If you believe this is an error, please contact your system administrator.
        </p>
        <Link href="/">
          <Button variant="outline">Return Home</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-secondary/20">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-card hidden md:flex flex-col">
        <div className="p-6 border-b">
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Admin Panel</h2>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {adminNavItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t">
          <Link href="/dashboard">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <LayoutDashboard className="h-4 w-4" /> User Dashboard
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
