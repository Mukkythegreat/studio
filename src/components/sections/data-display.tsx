import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import sampleData from '@/lib/sample-data.json';
import Image from 'next/image';
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "../ui/button";
import { ExternalLink } from "lucide-react";

export default function DataDisplay() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Featured Products</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore our curated selection of top-quality electronics and home appliances.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sampleData.map((item, index) => (
            <Card key={index} className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
              <div className="relative aspect-square w-full bg-muted">
                <Image
                  src={item["Product Image"]}
                  alt={item["Product Name"]}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                 <Badge 
                  className="absolute top-2 right-2"
                  variant={item.Availability === "In Stock" ? "default" : "destructive"}
                >
                  {item.Availability}
                </Badge>
              </div>
              <CardContent className="flex flex-1 flex-col p-4">
                <h3 className="font-semibold text-base flex-1">{item["Product Name"]}</h3>
                <p className="text-xl font-bold text-primary mt-2">
                  ₦{new Intl.NumberFormat('en-NG').format(Number(item["Price (NGN)"]))}
                </p>
                <Button asChild className="mt-4 w-full" variant="secondary">
                  <Link href={item["Product URL"]} target="_blank">
                    View Product <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
