import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <section className="relative h-[70vh] w-full min-h-[500px] max-h-[700px]">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
      <div className="container relative mx-auto flex h-full flex-col items-start justify-end px-4 pb-16 text-white md:px-6">
        <div className="max-w-3xl">
          <h1 className="font-headline text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
            Expert Solutions for Modern Living & Work
          </h1>
          <p className="mt-4 max-w-xl text-lg text-primary-foreground/80 md:text-xl">
            From solar power to smart home automation, E-World Synergy provides reliable, top-tier technical services to power your world.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <Link href="#contact">
                Request a Service
                <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link href="#services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
