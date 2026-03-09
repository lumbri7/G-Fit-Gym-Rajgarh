
"use client"

import * as React from 'react';
import { Zap, Loader2, Dumbbell, Clock, ListChecks, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { aiCoachWorkoutRecommender, AICoachWorkoutRecommenderOutput } from '@/ai/flows/ai-coach-workout-recommender';

export function AIRecommender() {
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<AICoachWorkoutRecommenderOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await aiCoachWorkoutRecommender({
        fitnessGoal: formData.get('goal') as string,
        workoutDuration: formData.get('duration') as string,
        equipmentAvailability: formData.get('equipment') as string,
        exercisesToAvoid: formData.get('avoid') as string,
        additionalPreferences: formData.get('notes') as string,
      });
      setResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {!result ? (
        <Card className="border-primary/20 shadow-lg overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary via-accent to-primary animate-pulse" />
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-5 w-5 text-primary fill-current" />
              <span className="text-xs font-bold uppercase tracking-wider text-primary">AI Coach Powered</span>
            </div>
            <CardTitle className="text-2xl font-headline">Generate Your Custom Routine</CardTitle>
            <CardDescription>Our AI analyzes your goals and preferences to create the perfect workout or class schedule.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Primary Goal</label>
                  <Select name="goal" required defaultValue="build muscle">
                    <SelectTrigger>
                      <SelectValue placeholder="Select your goal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="build muscle">Build Muscle</SelectItem>
                      <SelectItem value="lose weight">Weight Loss</SelectItem>
                      <SelectItem value="improve endurance">Improve Endurance</SelectItem>
                      <SelectItem value="flexibility">Flexibility & Flow</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Available Duration</label>
                  <Select name="duration" required defaultValue="45 minutes">
                    <SelectTrigger>
                      <SelectValue placeholder="How much time?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15-20 minutes">Express (15-20 min)</SelectItem>
                      <SelectItem value="30-45 minutes">Standard (30-45 min)</SelectItem>
                      <SelectItem value="60 minutes">Full Session (60 min)</SelectItem>
                      <SelectItem value="flexible">I'm flexible</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Equipment Availability</label>
                <Select name="equipment" required defaultValue="full gym">
                  <SelectTrigger>
                    <SelectValue placeholder="What can you use?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full gym">Full Gym (Weights & Machines)</SelectItem>
                    <SelectItem value="home gym">Basic Home Gym (Dumbbells/Bands)</SelectItem>
                    <SelectItem value="bodyweight only">No Equipment (Bodyweight Only)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Exercises to Avoid / Limitations</label>
                <Input name="avoid" placeholder="e.g. knee injuries, no deadlifts" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Additional Preferences (Optional)</label>
                <Textarea name="notes" placeholder="Any specific style you prefer? (e.g. HIIT, heavy lifting, yoga based)" className="min-h-[80px]" />
              </div>

              <Button type="submit" className="w-full h-12 text-lg" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing your Profile...
                  </>
                ) : (
                  "Generate Recommendation"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-accent/40 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="bg-accent/10 p-4 border-b flex justify-between items-center">
             <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-accent fill-current" />
                <span className="text-xs font-bold uppercase tracking-wider text-accent">Personalized Plan Ready</span>
             </div>
             <Button variant="ghost" size="sm" onClick={() => setResult(null)}>Reset</Button>
          </div>
          <CardHeader>
            <div className="text-sm font-medium text-accent mb-1 uppercase tracking-widest">{result.recommendationType}</div>
            <CardTitle className="text-3xl font-headline">{result.title}</CardTitle>
            <CardDescription className="text-lg mt-2">{result.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-secondary/50 border flex flex-col gap-1">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground uppercase">Duration</span>
                <span className="font-bold">{result.durationMinutes} Minutes</span>
              </div>
              <div className="p-4 rounded-xl bg-secondary/50 border flex flex-col gap-1">
                <Dumbbell className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground uppercase">Equipment</span>
                <span className="font-bold truncate">{result.equipmentRequired}</span>
              </div>
              <div className="hidden md:flex p-4 rounded-xl bg-secondary/50 border flex-col gap-1">
                <ListChecks className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground uppercase">Style</span>
                <span className="font-bold">{result.recommendationType}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-lg flex items-center gap-2">
                <ListChecks className="h-5 w-5 text-primary" />
                Routine Steps
              </h4>
              <div className="p-6 rounded-2xl bg-card border shadow-inner whitespace-pre-wrap leading-relaxed text-muted-foreground">
                {result.routineDetails}
              </div>
            </div>

            {result.notes && (
              <div className="flex gap-3 p-4 bg-primary/5 rounded-xl border border-primary/10">
                <Info className="h-5 w-5 text-primary shrink-0" />
                <p className="text-sm italic">{result.notes}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button className="flex-1 h-12">Save to My Profile</Button>
              <Button variant="outline" className="flex-1 h-12">Export as PDF</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
