
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Star, Users, Award, Zap, Dumbbell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-gym');

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full py-24 lg:py-32 overflow-hidden bg-background">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Zap className="h-4 w-4" />
                <span>New: AI Personal Coach Tool</span>
              </div>
              <h1 className="font-headline text-5xl lg:text-7xl leading-tight">
                Unlock Your <span className="text-primary italic">Peak Performance</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Join GymFit Connect and experience a revolutionary approach to fitness. Professional trainers, elite equipment, and AI-driven workout plans.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup">
                  <Button size="lg" className="h-14 px-8 text-lg gap-2">
                    Join Today <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button variant="outline" size="lg" className="h-14 px-8 text-lg">
                    View Membership
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex flex-col">
                  <span className="text-3xl font-bold">15k+</span>
                  <span className="text-sm text-muted-foreground">Happy Members</span>
                </div>
                <div className="w-px h-12 bg-border"></div>
                <div className="flex flex-col">
                  <span className="text-3xl font-bold">45+</span>
                  <span className="text-sm text-muted-foreground">Pro Trainers</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border aspect-[4/3] bg-muted flex items-center justify-center">
                {heroImg?.imageUrl ? (
                  <Image
                    src={heroImg.imageUrl}
                    alt={heroImg.description || 'GymFit Connect Hero'}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImg.imageHint || 'modern gym'}
                    priority
                  />
                ) : (
                  <Dumbbell className="h-24 w-24 text-primary/20" />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Classes */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl">Elevate Your Training</h2>
              <p className="text-muted-foreground max-w-xl">From high-intensity interval training to mindful yoga sessions, we offer a diverse range of classes designed for every level.</p>
            </div>
            <Link href="/gallery">
              <Button variant="link" className="group text-lg">
                Explore All Classes <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Power Lifting", duration: "60 mins", intensity: "Advanced", icon: <Award className="h-6 w-6" /> },
              { title: "Cardio Blitz", duration: "45 mins", intensity: "Moderate", icon: <Zap className="h-6 w-6" /> },
              { title: "Yoga Flow", duration: "75 mins", intensity: "Beginner", icon: <Users className="h-6 w-6" /> }
            ].map((cls, idx) => (
              <Card key={idx} className="group hover:border-primary transition-all duration-300">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    {cls.icon}
                  </div>
                  <h3 className="text-2xl">{cls.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{cls.duration}</span>
                    <span>•</span>
                    <span>{cls.intensity}</span>
                  </div>
                  <p className="text-muted-foreground">A specialized program focused on {cls.title.toLowerCase()} to help you achieve your fitness milestones.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="rounded-2xl overflow-hidden aspect-[4/5] relative bg-muted">
                  <Image src="https://picsum.photos/seed/fit1/400/500" alt="Training" fill className="object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square relative bg-muted">
                  <Image src="https://picsum.photos/seed/fit2/400/400" alt="Equipment" fill className="object-cover" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-square relative bg-muted">
                  <Image src="https://picsum.photos/seed/fit3/400/400" alt="Yoga" fill className="object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-[4/5] relative bg-muted">
                  <Image src="https://picsum.photos/seed/fit4/400/500" alt="Cardio" fill className="object-cover" />
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl">Why Choose GymFit Connect?</h2>
              <div className="space-y-6">
                {[
                  { title: "Expert Guidance", desc: "Our trainers are certified professionals with years of experience." },
                  { title: "State-of-the-art Facilities", desc: "Clean, spacious, and equipped with the latest fitness technology." },
                  { title: "Community Driven", desc: "Join a supportive environment of people striving for better health." },
                  { title: "Personalized Plans", desc: "Custom workout and nutrition plans tailored just for your body." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button size="lg" className="h-12 px-8">Learn More</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-primary text-primary-foreground overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl mb-16">Results That Speak for Themselves</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "John Doe", role: "Member for 2 years", text: "GymFit Connect changed my life. The trainers are world-class and the atmosphere is so motivating!" },
              { name: "Sarah Smith", role: "Athlete", text: "The elite equipment here is unmatched. It's the perfect place for anyone serious about their training." },
              { name: "Alex Johnson", role: "Member for 6 months", text: "The AI workout recommender helped me stay consistent even on days when I felt unmotivated." }
            ].map((test, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md p-8 rounded-2xl text-left border border-white/20">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}
                </div>
                <p className="text-lg mb-6 italic">"{test.text}"</p>
                <div>
                  <p className="font-bold">{test.name}</p>
                  <p className="text-sm opacity-70">{test.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
