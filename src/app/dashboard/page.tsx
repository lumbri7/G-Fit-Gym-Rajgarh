"use client"

import React from 'react';
import { UserCircle, Calendar, Trophy, Zap, Activity, Dumbbell, ArrowUpRight, ShieldCheck, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AIRecommender } from '@/components/ai-recommender';
import { useUser, useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();

  const adminRef = useMemoFirebase(() => user ? doc(db, 'admin_roles', user.uid) : null, [db, user]);
  const { data: adminRole, isLoading: isAdminLoading } = useDoc(adminRef);

  const handlePromoteAdmin = () => {
    if (!user) return;
    setDoc(doc(db, 'admin_roles', user.uid), {
      userId: user.uid,
      grantedAt: new Date().toISOString(),
      role: 'admin'
    });
  };

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] py-12 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="space-y-2">
            <h1 className="text-4xl font-headline">Welcome back, <span className="text-primary italic">{user?.displayName?.split(' ')[0] || 'Warrior'}</span>!</h1>
            <p className="text-muted-foreground">You've hit your workout streak for 5 days. Keep it up!</p>
          </div>
          <div className="flex flex-wrap gap-4">
             {!adminRole && !isAdminLoading && (
               <Button variant="outline" className="gap-2 border-accent text-accent hover:bg-accent/10" onClick={handlePromoteAdmin}>
                  <ShieldCheck className="h-4 w-4" /> Setup Admin Access
               </Button>
             )}
             <Button variant="outline" size="sm" className="gap-2">
                <Calendar className="h-4 w-4" /> Schedule
             </Button>
             <Button size="sm" className="gap-2">
                <Zap className="h-4 w-4" /> Start Workout
             </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               {[
                 { label: "Active Minutes", value: "1,240", icon: <Activity className="h-5 w-5" />, trend: "+12%" },
                 { label: "Workouts", value: "18", icon: <Dumbbell className="h-5 w-5" />, trend: "+4" },
                 { label: "Goal Progress", value: "85%", icon: <Trophy className="h-5 w-5" />, trend: "Ahead" }
               ].map((stat, i) => (
                 <Card key={i} className="border-none shadow-sm">
                   <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                         <div className="p-2 rounded-lg bg-primary/10 text-primary">
                            {stat.icon}
                         </div>
                         <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full">{stat.trend}</span>
                      </div>
                      <div className="space-y-1">
                         <p className="text-sm text-muted-foreground">{stat.label}</p>
                         <h3 className="text-2xl font-bold">{stat.value}</h3>
                      </div>
                   </CardContent>
                 </Card>
               ))}
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="bg-transparent border-b rounded-none h-auto p-0 gap-8">
                <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-3 text-sm font-medium">Overview</TabsTrigger>
                <TabsTrigger value="ai-recommender" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-3 text-sm font-medium">AI Coach Tool</TabsTrigger>
                <TabsTrigger value="schedule" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-3 text-sm font-medium">My Schedule</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="pt-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Weekly Progress</CardTitle>
                    <CardDescription>Track your calories and duration for the last 7 days.</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[250px] flex items-center justify-center text-muted-foreground border-dashed border m-6 rounded-xl">
                    Performance Chart Placeholder
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Membership Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-primary">Premium Member</span>
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">Active</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Next billing date: Sept 12, 2024</p>
                      <Button variant="outline" size="sm" className="w-full">Manage Subscription</Button>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Upcoming Session</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-3">
                         <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                            <Activity className="h-5 w-5" />
                         </div>
                         <div>
                            <p className="text-sm font-bold">HIIT Circuit</p>
                            <p className="text-xs text-muted-foreground">Today, 5:30 PM with Coach Sarah</p>
                         </div>
                      </div>
                      <Button variant="secondary" size="sm" className="w-full">Join Live Room</Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="ai-recommender" className="pt-6">
                 <AIRecommender />
              </TabsContent>

              <TabsContent value="schedule" className="pt-6">
                 <Card className="p-12 text-center text-muted-foreground">
                    <Calendar className="mx-auto h-12 w-12 opacity-20 mb-4" />
                    <p>No classes scheduled for next week yet.</p>
                    <Button variant="link" className="mt-2">Browse Classes</Button>
                 </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            <Card className="overflow-hidden border-none shadow-md">
              <div className="h-32 bg-primary relative">
                <div className="absolute -bottom-8 left-6">
                  <div className="h-20 w-20 rounded-2xl border-4 border-white bg-accent flex items-center justify-center text-white shadow-lg overflow-hidden relative">
                    <UserCircle className="h-12 w-12" />
                  </div>
                </div>
              </div>
              <CardContent className="pt-12 pb-6 px-6">
                <div className="mb-6">
                  <h3 className="text-xl font-bold">{user?.displayName || 'Fitness Member'}</h3>
                  <p className="text-sm text-muted-foreground">Pro Member since 2022</p>
                </div>
                <div className="space-y-4">
                   <div className="space-y-2">
                      <div className="flex justify-between text-xs font-medium uppercase tracking-wider text-muted-foreground">
                         <span>Level 8 Warrior</span>
                         <span>850 / 1000 XP</span>
                      </div>
                      <Progress value={85} className="h-2" />
                   </div>
                   <div className="pt-4 space-y-2 border-t">
                      <p className="text-sm font-bold">Recent Achievements</p>
                      <div className="flex gap-2">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="h-8 w-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                            <Trophy className="h-4 w-4" />
                          </div>
                        ))}
                      </div>
                   </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Recommended Trainers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "Marcus Thorne", role: "Strength", rating: "4.9" },
                  { name: "Elena Rodriguez", role: "Yoga", rating: "5.0" }
                ].map((trainer, i) => (
                  <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-secondary/50 p-2 rounded-lg transition-colors">
                    <div className="flex items-center gap-3">
                       <div className="h-10 w-10 rounded-full bg-muted overflow-hidden">
                          <img src={`https://picsum.photos/seed/tr${i}/100/100`} alt={trainer.name} />
                       </div>
                       <div>
                          <p className="text-sm font-bold group-hover:text-primary">{trainer.name}</p>
                          <p className="text-xs text-muted-foreground">{trainer.role}</p>
                       </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="bg-accent rounded-2xl p-6 text-accent-foreground space-y-4">
               <h4 className="font-bold">Refer a Friend</h4>
               <p className="text-sm opacity-90">Get 1 month free for every friend who joins.</p>
               <Button variant="secondary" className="w-full text-accent font-bold">Get My Link</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}