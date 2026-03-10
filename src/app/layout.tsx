import type {Metadata} from 'next';
import './globals.css';
import {Navbar} from '@/components/navbar';
import {Toaster} from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'G-Fit | Professional Fitness Solutions',
  description: 'Elevate your fitness journey with expert trainers and modern facilities.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <FirebaseClientProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <footer className="bg-card py-12 border-t">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <h3 className="font-headline text-xl text-primary">G-Fit</h3>
                <p className="text-muted-foreground text-sm">Empowering your fitness journey through professional coaching and state-of-the-art facilities.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
                  <li><a href="/pricing" className="hover:text-primary transition-colors">Pricing</a></li>
                  <li><a href="/trainers" className="hover:text-primary transition-colors">Trainers</a></li>
                  <li><a href="/gallery" className="hover:text-primary transition-colors">Gallery</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="/contact" className="hover:text-primary transition-colors">Contact Us</a></li>
                  <li><a href="/faq" className="hover:text-primary transition-colors">FAQ</a></li>
                  <li><a href="/terms" className="hover:text-primary transition-colors">Terms of Service</a></li>
                  <li><a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Connect</h4>
                <p className="text-sm text-muted-foreground mb-4">123 Fitness Ave, Gym City, GC 54321</p>
                <p className="text-sm text-muted-foreground">hello@g-fit.com</p>
              </div>
            </div>
            <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} G-Fit. All rights reserved.
            </div>
          </footer>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
