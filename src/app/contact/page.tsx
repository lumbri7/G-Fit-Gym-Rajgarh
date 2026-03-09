
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactPage() {
  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-headline">Get in Touch</h1>
          <p className="text-lg text-muted-foreground">Have questions about memberships or classes? We're here to help you start your journey.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <h2 className="text-3xl mb-8">Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Phone className="h-6 w-6" />, title: "Call Us", content: "+1 (555) 000-0000" },
                { icon: <Mail className="h-6 w-6" />, title: "Email Us", content: "hello@gymfit.com" },
                { icon: <MapPin className="h-6 w-6" />, title: "Visit Us", content: "123 Fitness Ave, Gym City" },
                { icon: <Clock className="h-6 w-6" />, title: "Open Hours", content: "Mon-Sun: 5am - 11pm" }
              ].map((item, idx) => (
                <Card key={idx} className="border-none shadow-sm bg-secondary/50">
                  <CardContent className="p-6 space-y-3">
                    <div className="text-primary">{item.icon}</div>
                    <h4 className="font-bold">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="relative h-[300px] rounded-2xl overflow-hidden bg-muted">
              {/* Mock map placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                 Interactive Map Placeholder
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border p-8 md:p-12">
            <h2 className="text-3xl mb-8">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">First Name</label>
                  <Input placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Last Name</label>
                  <Input placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input type="email" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message Type</label>
                <select className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm">
                  <option>Membership Inquiry</option>
                  <option>Personal Training</option>
                  <option>Class Booking</option>
                  <option>Feedback</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Your Message</label>
                <Textarea placeholder="How can we help you?" className="min-h-[150px]" />
              </div>
              <Button className="w-full h-12 text-lg">Send Message</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
