"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
   const [isOpen, setIsOpen] = React.useState(false);
   const [scrolled, setScrolled] = React.useState(false);
   const pathname = usePathname();

   React.useEffect(() => {
      const handleScroll = () => {
         setScrolled(window.scrollY > 50);
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
   }, []);

   const navLinks = [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/services", label: "Services" },
      { href: "/contact", label: "Contact" },
   ];

   const menuVariants = {
      closed: {
         opacity: 0,
         x: "100%",
         transition: {
            type: "spring",
            stiffness: 400,
            damping: 40,
         }
      },
      open: {
         opacity: 1,
         x: "0%",
         transition: {
            type: "spring",
            stiffness: 400,
            damping: 40,
            staggerChildren: 0.1,
            delayChildren: 0.2,
         },
      },
   };

   const linkVariants = {
      closed: { x: 50, opacity: 0 },
      open: { x: 0, opacity: 1 },
   };

   return (
      <>
         <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn(
               "fixed top-0 z-50 w-full transition-all duration-300",
               scrolled
                  ? "bg-background/80 backdrop-blur-md shadow-sm border-b border-border/20 py-2"
                  : "bg-transparent py-4"
            )}
         >
            <div className="container flex items-center justify-between px-6 md:px-12">
               {/* Logo */}
               <Link href="/" className="flex items-center gap-2 group z-50">
                  <div className="relative flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full overflow-hidden group-hover:scale-105 transition-transform duration-300">
                     <Sparkles className="h-5 w-5 text-primary relative z-10" />
                     <div className="absolute inset-0 bg-primary/20 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full" />
                  </div>
                  <span className={cn("text-xl font-bold tracking-tight transition-colors", scrolled ? "text-foreground" : "text-primary")}>
                     LuxeNails
                  </span>
               </Link>

               {/* Desktop Nav */}
               <nav className="hidden md:flex items-center gap-8">
                  {navLinks.map((link) => (
                     <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                           "relative text-sm font-medium transition-colors hover:text-primary",
                           pathname === link.href ? "text-primary" : "text-foreground"
                        )}
                     >
                        {link.label}
                        {pathname === link.href && (
                           <motion.div
                              layoutId="underline"
                              className="absolute -bottom-1 left-0 w-full h-[2px] bg-primary rounded-full"
                           />
                        )}
                     </Link>
                  ))}
                  <Button className="rounded-full px-6 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300">
                     Book Now
                  </Button>
               </nav>

               {/* Mobile Toggle */}
               <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="md:hidden relative z-50 p-2 text-foreground"
               >
                  {isOpen ? <X /> : <Menu />}
               </button>
            </div>
         </motion.header>

         {/* Mobile Menu Overlay */}
         <AnimatePresence>
            {isOpen && (
               <motion.div
                  initial="closed"
                  animate="open"
                  exit="closed"
                  variants={menuVariants}
                  className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden flex flex-col justify-center items-center"
               >
                  <nav className="flex flex-col gap-8 text-center">
                     {navLinks.map((link) => (
                        <motion.div key={link.href} variants={linkVariants}>
                           <Link
                              href={link.href}
                              onClick={() => setIsOpen(false)}
                              className="text-4xl font-bold hover:text-primary transition-colors block"
                           >
                              {link.label}
                           </Link>
                        </motion.div>
                     ))}
                     <motion.div variants={linkVariants} className="pt-8">
                        <Button size="lg" className="rounded-full w-full px-12 text-lg">
                           Book Appointment
                        </Button>
                     </motion.div>
                  </nav>
               </motion.div>
            )}
         </AnimatePresence>
      </>
   );
}
