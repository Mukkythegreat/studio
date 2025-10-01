import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { reviews } from '@/lib/reviews';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star } from 'lucide-react';

export default function CustomerReviews() {
  const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);

  return (
    <section id="reviews" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">What Our Clients Say</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real feedback from satisfied customers who trust E-World Synergy.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => {
            const avatarImage = getImage(review.avatarImageId);
            return (
              <Card key={review.name} className="flex flex-col">
                <CardContent className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-4 flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < review.rating ? 'text-accent fill-accent' : 'text-muted-foreground/50'
                          }`}
                        />
                      ))}
                    </div>
                    <blockquote className="italic text-foreground">"{review.review}"</blockquote>
                  </div>
                  <div className="mt-6 flex items-center gap-4">
                    <Avatar>
                      {avatarImage && (
                        <AvatarImage
                          src={avatarImage.imageUrl}
                          alt={review.name}
                          data-ai-hint={avatarImage.imageHint}
                        />
                      )}
                      <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{review.name}</p>
                      <p className="text-sm text-muted-foreground">{review.title}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
