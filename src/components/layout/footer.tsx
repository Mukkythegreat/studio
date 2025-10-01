import { Twitter, Facebook, Instagram } from 'lucide-react';
import Link from 'next/link';
import Logo from '@/components/logo';

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="text-sm text-muted-foreground">
            Your one-stop solution for technical services.
          </p>
          <div className="flex gap-4">
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-6 w-6 text-muted-foreground transition-colors hover:text-foreground" />
            </Link>
            <Link href="#" aria-label="Facebook">
              <Facebook className="h-6 w-6 text-muted-foreground transition-colors hover:text-foreground" />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Instagram className="h-6 w-6 text-muted-foreground transition-colors hover:text-foreground" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-2">
          <div className="flex flex-col gap-3">
            <h3 className="font-headline font-semibold">Services</h3>
            <Link href="#services" className="text-sm text-muted-foreground hover:text-foreground">Solar & Inverter</Link>
            <Link href="#services" className="text-sm text-muted-foreground hover:text-foreground">CCTV</Link>
            <Link href="#services" className="text-sm text-muted-foreground hover:text-foreground">Electrical</Link>
            <Link href="#services" className="text-sm text-muted-foreground hover:text-foreground">Smart Home</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-headline font-semibold">Company</h3>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">About Us</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Careers</Link>
            <Link href="#gallery" className="text-sm text-muted-foreground hover:text-foreground">Our Work</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-headline font-semibold">Support</h3>
            <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link>
            <Link href="#troubleshooting" className="text-sm text-muted-foreground hover:text-foreground">AI Helper</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">FAQs</Link>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto flex items-center justify-between px-4 py-4 md:px-6">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} E-World Synergy Ltd. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs">
            <Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
