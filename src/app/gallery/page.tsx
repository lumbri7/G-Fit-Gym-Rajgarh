
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function GalleryPage() {
  const galleryItems = PlaceHolderImages.filter(img => img.id.startsWith('gallery-'));

  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-headline">Gallery</h1>
          <p className="text-lg text-muted-foreground">Explore our world-class facilities and the vibrant atmosphere of GymFit Connect.</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryItems.map((item, idx) => (
            <div key={idx} className="relative group overflow-hidden rounded-2xl break-inside-avoid">
              <Image
                src={item.imageUrl}
                alt={item.description}
                width={600}
                height={400}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 text-center">
                <p className="text-white text-lg font-medium">{item.description}</p>
              </div>
            </div>
          ))}
          {/* Add more static images to fill space */}
          {[1,2,3,4,5].map(i => (
            <div key={i} className="relative group overflow-hidden rounded-2xl break-inside-avoid">
               <Image
                src={`https://picsum.photos/seed/gall${i}/600/${400 + (i * 50)}`}
                alt={`Gallery ${i}`}
                width={600}
                height={400 + (i * 50)}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 text-center">
                <p className="text-white text-lg font-medium">Professional Equipment Area {i}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
