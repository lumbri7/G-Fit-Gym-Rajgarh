
"use client"

import React from 'react';
import Link from 'next/link';
import { Dumbbell, ShieldCheck, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useAuth } from '@/firebase';
import { signInAnonymously } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const auth = useAuth();
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInAnonymously(auth);
      router.push('/dashboard');
    } catch (error) {
      console.error("Signup failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-secondary/30">
      <Card className="w-full max-w-lg shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white">
            <Dumbbell className="h-6 w-6" />
          </div>
          <CardTitle className="text-3xl font-headline">Join G-Fit</CardTitle>
          <CardDescription>Start your fitness transformation today.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">First Name</label>
                <Input placeholder="John" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Last Name</label>
                <Input placeholder="Doe" required />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email Address</label>
              <Input type="email" placeholder="name@example.com" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input type="password" placeholder="••••••••" required />
            </div>
            <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-xl border border-dashed border-muted-foreground/30 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <p>By creating an account, you agree to our Terms of Service and Privacy Policy. We keep your data secure with enterprise-grade encryption.</p>
            </div>
            <Button type="submit" className="w-full h-12 text-lg mt-2" disabled={loading}>
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Create Account"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t pt-6 bg-secondary/10">
          <p className="text-sm text-muted-foreground">
            Already a member? <Link href="/login" className="text-primary font-bold hover:underline">Log In</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
