
import Image from 'next/image';
import { Instagram, Twitter, Linkedin, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const trainers = [
  {
    id: "1",
    name: "Marcus Thorne",
    role: "Head Strength Coach",
    bio: "Former athlete with 10+ years specializing in powerlifting and functional strength.",
    img: PlaceHolderImages.find(img => img.id === 'trainer-1')?.imageUrl || "https://picsum.photos/seed/t1/400/500",
    specialties: ["Powerlifting", "Hypertrophy", "Injury Rehab"]
  },
  {
    id: "2",
    name: "Elena Rodriguez",
    role: "Yoga & Mindfulness Lead",
    bio: "Focuses on the mind-body connection through dynamic vinyasa flows and meditation.",
    img: PlaceHolderImages.find(img => img.id === 'trainer-2')?.imageUrl || "https://picsum.photos/seed/t2/400/500",
    specialties: ["Vinyasa Yoga", "Flexibility", "Breathwork"]
  },
  {
    id: "3",
    name: "David Chen",
    role: "HIIT Specialist",
    bio: "Expert in metabolic conditioning and bodyweight mastery for maximum efficiency.",
    img: "https://picsum.photos/seed/t3/400/500",
    specialties: ["MetCon", "Calisthenics", "Fat Loss"]
  },
  {
    id: "4",
    name: "Sarah Jenkins",
    role: "Nutritional Consultant",
    bio: "Combining elite training with dietary precision to help you fuel your potential.",
    img: "https://picsum.photos/seed/t4/400/500",
    specialties: ["Performance Nutrition", "Meal Prep", "Body Recomp"]
  }
];

export default function TrainersPage() {
  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-headline">Meet Our Experts</h1>
          <p className="text-lg text-muted-foreground">The best in the industry, dedicated to your transformation. Our trainers bring years of specialized knowledge to every session.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer) => (
            <div key={trainer.id} className="group">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-6">
                <Image
                  src={trainer.img}
                  alt={trainer.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="flex gap-4">
                    <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full">
                      <Instagram className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full">
                      <Twitter className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold font-headline">{trainer.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-accent">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="font-bold">4.9</span>
                  </div>
                </div>
                <p className="text-primary font-medium text-sm">{trainer.role}</p>
                <p className="text-muted-foreground text-sm line-clamp-2">{trainer.bio}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {trainer.specialties.map((spec, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider bg-secondary px-2 py-1 rounded">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-primary rounded-3xl text-primary-foreground text-center space-y-8">
          <h2 className="text-4xl max-w-2xl mx-auto">Ready to work with a pro?</h2>
          <p className="text-lg opacity-80">Book your first free assessment session with any of our coaches.</p>
          <Button variant="secondary" size="lg" className="h-14 px-12 text-lg">Book Assessment Now</Button>
        </div>
      </div>
    </div>
  );
}
