import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ImageGallery() {
  const galleryImages = PlaceHolderImages.filter((img) => img.id.startsWith('gallery-'));

  return (
    <section id="gallery" className="bg-card py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Our Work in Action</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A glimpse into the quality and range of our completed projects.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {galleryImages.map((image) => (
            <div key={image.id} className="group relative aspect-[3/2] overflow-hidden rounded-lg">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={image.imageHint}
              />
              <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:bg-black/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
