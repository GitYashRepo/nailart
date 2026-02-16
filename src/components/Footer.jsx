import Link from "next/link";
import { Sparkles, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
   return (
      <footer className="w-full bg-foreground text-background py-16 md:py-24">
         <div className="container px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

            <div className="space-y-6 col-span-1 md:col-span-2">
               <Link href="/" className="flex items-center gap-2">
                  <Sparkles className="h-8 w-8 text-primary" />
                  <h2 className="text-2xl font-bold tracking-tighter">LuxeNails</h2>
               </Link>
               <p className="text-zinc-400 max-w-sm">
                  Elevating nail care to an art form. Join us in our sanctuary of beauty and wellness.
               </p>
               <div className="flex gap-4 pt-4">
                  <Link href="#" className="hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></Link>
                  <Link href="#" className="hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></Link>
                  <Link href="#" className="hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></Link>
               </div>
            </div>

            <div className="space-y-6">
               <h3 className="text-lg font-bold">Explore</h3>
               <ul className="space-y-3 text-zinc-400">
                  <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                  <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
                  <li><Link href="/services" className="hover:text-primary transition-colors">Services & Menu</Link></li>
                  <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
               </ul>
            </div>

            <div className="space-y-6">
               <h3 className="text-lg font-bold">Visit Us</h3>
               <address className="not-italic text-zinc-400 space-y-2">
                  <p>123 Tilak Nagar</p>
                  <p>New Delhi, India</p>
                  <p className="pt-4">luxenails@gmail.com</p>
                  <p>+91 9876543210</p>
               </address>
            </div>
         </div>

         <div className="container px-6 mt-16 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-500">
            <p>&copy; {new Date().getFullYear()} LuxeNails Studio. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
               <Link href="#" className="hover:text-zinc-300">Privacy Policy</Link>
               <Link href="#" className="hover:text-zinc-300">Terms of Service</Link>
            </div>
         </div>
      </footer>
   );
}
