import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import sampleData from '@/lib/sample-data.json';

export default function DataDisplay() {
  // Since the JSON array doesn't have a unique ID, we'll use the index for the key.
  // In a real application, you'd want a stable, unique ID for each item.
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Featured Products</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            This table demonstrates importing and displaying data from a local JSON file.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Product List</CardTitle>
            <CardDescription>Product list from src/lib/sample-data.json</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Price (NGN)</TableHead>
                  <TableHead className="text-right">Availability</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleData.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{item["Product Name"]}</TableCell>
                    <TableCell>
                      {new Intl.NumberFormat('en-NG').format(Number(item["Price (NGN)"]))}
                    </TableCell>
                    <TableCell className="text-right">{item.Availability}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
