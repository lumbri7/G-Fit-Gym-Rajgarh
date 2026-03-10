
"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Users, IndianRupee, Dumbbell, MessageSquare, TrendingUp, TrendingDown } from 'lucide-react'
import { useCollection, useMemoFirebase, useFirestore } from '@/firebase'
import { collection, query, limit } from 'firebase/firestore'
import { Skeleton } from '@/components/ui/skeleton'

export default function AdminDashboard() {
  const db = useFirestore()

  // Fetch some sample data for stats
  const usersRef = useMemoFirebase(() => collection(db, 'users'), [db])
  const { data: users, isLoading: usersLoading } = useCollection(usersRef)

  const messagesRef = useMemoFirebase(() => collection(db, 'contact_messages'), [db])
  const { data: messages, isLoading: messagesLoading } = useCollection(messagesRef)

  const trainersRef = useMemoFirebase(() => collection(db, 'trainers'), [db])
  const { data: trainers, isLoading: trainersLoading } = useCollection(trainersRef)

  const classesRef = useMemoFirebase(() => collection(db, 'workoutClasses'), [db])
  const { data: classes, isLoading: classesLoading } = useCollection(classesRef)

  const stats = [
    { 
      label: "Total Members", 
      value: users?.length || 0, 
      icon: Users, 
      color: "text-blue-600",
      bg: "bg-blue-100",
      trend: "+4.5%",
      isPositive: true
    },
    { 
      label: "Monthly Revenue", 
      value: "₹2.4L", 
      icon: IndianRupee, 
      color: "text-green-600",
      bg: "bg-green-100",
      trend: "+12.1%",
      isPositive: true
    },
    { 
      label: "Active Trainers", 
      value: trainers?.length || 0, 
      icon: Dumbbell, 
      color: "text-purple-600",
      bg: "bg-purple-100",
      trend: "Stable",
      isPositive: true
    },
    { 
      label: "New Inquiries", 
      value: messages?.filter(m => !m.isRead).length || 0, 
      icon: MessageSquare, 
      color: "text-orange-600",
      bg: "bg-orange-100",
      trend: "-2.3%",
      isPositive: false
    }
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-headline font-bold">Dashboard Overview</h1>
        <p className="text-muted-foreground">Manage your gym's operations and track performance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className={cn("p-3 rounded-xl", stat.bg, stat.color)}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className={cn(
                  "flex items-center text-xs font-bold px-2 py-1 rounded-full",
                  stat.isPositive ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"
                )}>
                  {stat.isPositive ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                  {stat.trend}
                </div>
              </div>
              <div className="mt-4 space-y-1">
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold">
                    {(usersLoading || trainersLoading || messagesLoading) ? <Skeleton className="h-8 w-12" /> : stat.value}
                  </h3>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Recent Members</CardTitle>
            <CardDescription>Recently joined fitness enthusiasts.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {usersLoading ? (
                [1,2,3].map(i => <Skeleton key={i} className="h-12 w-full" />)
              ) : (
                users?.slice(0, 5).map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-secondary/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {user.firstName[0]}{user.lastName[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{user.firstName} {user.lastName}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium bg-secondary px-2 py-1 rounded capitalize">{user.role}</span>
                  </div>
                ))
              )}
              {users?.length === 0 && <p className="text-center text-sm text-muted-foreground py-8">No members found.</p>}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Unread Messages</CardTitle>
            <CardDescription>Inquiries from the public contact form.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {messagesLoading ? (
                [1,2,3].map(i => <Skeleton key={i} className="h-12 w-full" />)
              ) : (
                messages?.filter(m => !m.isRead).slice(0, 5).map((msg) => (
                  <div key={msg.id} className="p-3 border rounded-lg space-y-1">
                    <div className="flex justify-between items-start">
                      <p className="text-sm font-bold">{msg.subject}</p>
                      <span className="text-[10px] text-muted-foreground">{new Date(msg.submissionDate).toLocaleDateString()}</span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-1">{msg.message}</p>
                  </div>
                ))
              )}
              {messages?.filter(m => !m.isRead).length === 0 && (
                <div className="text-center py-8">
                  <p className="text-sm text-muted-foreground">All caught up! No unread messages.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
