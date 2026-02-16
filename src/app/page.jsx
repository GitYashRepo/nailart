"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef } from "react";

// Image Links (Unsplash IDs)
const HERO_IMAGE = "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=2070"; // Abstract nail art / hands
const SERVICE_1_IMG = "https://images.unsplash.com/photo-1704228965997-590ab6fae8d3?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG5haWwlMjBhcnQlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D"; // Manicure
const SERVICE_2_IMG = "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=800"; // Nail Art
const SERVICE_3_IMG = "https://plus.unsplash.com/premium_photo-1674739375681-605fb3afb6ba?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bmFpbGFydCUyMHN0dWRpbyUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"; // Pedicure
const TESTIMONIAL_BG = "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=2000"; // Soft texture

const FadeIn = ({ children, delay = 0 }) => (
   <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      viewport={{ once: true }}
   >
      {children}
   </motion.div>
);

export default function Home() {
   const targetRef = useRef(null);
   const { scrollYProgress } = useScroll({
      target: targetRef,
      offset: ["start start", "end start"],
   });

   const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
   const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
   const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

   return (
      <div className="flex flex-col min-h-screen overflow-hidden bg-background" ref={targetRef}>

         {/* Hero Section with Parallax */}
         <section className="relative h-screen flex items-center justify-center overflow-hidden">
            <motion.div
               style={{ opacity, scale, y }}
               className="absolute inset-0 z-0"
            >
               <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                     backgroundImage: `url(${HERO_IMAGE})`,
                  }}
               />
               <div className="absolute inset-0 bg-black/30 md:bg-black/20" />
            </motion.div>

            <div className="container relative z-10 px-6 md:px-12 text-center md:text-left text-white">
               <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "circOut" }}
               >
                  <h2 className="text-sm font-light tracking-[0.3em] uppercase mb-4 text-white/80">
                     Est. 2022 • New Delhi
                  </h2>
                  <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[0.9]">
                     ARTISTRY <br />
                     <span className="italic font-serif font-light opacity-90">MEETS</span> <br />
                     PRECISION
                  </h1>
                  <p className="max-w-md text-lg text-white/90 mb-8 font-light">
                     Transcending traditional nail care. We craft bespoke designs that reflect your unique identity.
                  </p>
                  <div className="flex gap-4 flex-col md:flex-row">
                     <Link href="/contact">
                        <Button size="lg" className="rounded-full bg-white text-black hover:bg-white/90 hover:scale-105 transition-all duration-300">
                           Book Appointment
                        </Button>
                     </Link>
                     <Link href="/services">
                        <Button size="lg" variant="outline" className="rounded-full border-white text-black hover:bg-white/10 hover:text-white backdrop-blur-sm">
                           Explore Services
                        </Button>
                     </Link>
                  </div>
               </motion.div>
            </div>
         </section>

         {/* Marquee - infinite scroll */}
         <div className="bg-foreground text-background py-4 overflow-hidden whitespace-nowrap">
            <motion.div
               className="inline-block text-lg font-medium tracking-widest uppercase"
               animate={{ x: [0, -1000] }}
               transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
               • Organic Products • Custom Artistry • Private Suites • Champagne Service • Cruelty Free • Organic Products • Custom Artistry • Private Suites • Champagne Service • Cruelty Free
            </motion.div>
         </div>

         {/* Editorial Services Preview */}
         <section className="py-24 md:py-32">
            <div className="container px-6 md:px-12">
               <FadeIn>
                  <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tight">Our <span className="text-primary italic font-serif">Signature</span> <br /> Treatments.</h2>
               </FadeIn>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-y-24 gap-x-12">
                  {[
                     { title: "The Minimalist", desc: "Clean lines & negative space.", img: SERVICE_1_IMG, price: "$50" },
                     { title: "The Avant-Garde", desc: "For those who dare to stand out.", img: SERVICE_2_IMG, price: "$85", className: "md:mt-32" },
                     { title: "The Restoration", desc: "Deep hydration & cuticle care.", img: SERVICE_3_IMG, price: "$65" },
                  ].map((item, i) => (
                     <FadeIn key={i} delay={i * 0.2}>
                        <div className={`group relative cursor-pointer ${item.className || ""}`}>
                           <div className="relative overflow-hidden aspect-[3/4] mb-6 rounded-sm">
                              <motion.img
                                 whileHover={{ scale: 1.05 }}
                                 transition={{ duration: 0.5 }}
                                 src={item.img}
                                 alt={item.title}
                                 className="object-cover w-full h-full"
                              />
                              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-black border border-black/5">
                                 {item.price}
                              </div>
                           </div>
                           <div className="flex justify-between items-end border-b border-muted pb-4 group-hover:border-primary transition-colors duration-300">
                              <div>
                                 <h3 className="text-2xl font-semibold mb-1">{item.title}</h3>
                                 <p className="text-muted-foreground">{item.desc}</p>
                              </div>
                              <Button variant="ghost" size="icon" className="rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                                 <ArrowRight className="h-5 w-5" />
                              </Button>
                           </div>
                        </div>
                     </FadeIn>
                  ))}

                  {/* CTA Card */}
                  <div className="flex flex-col justify-center items-center md:mt-32 p-12 bg-secondary/20 rounded-sm text-center">
                     <Sparkles className="h-12 w-12 text-primary mb-6" />
                     <h3 className="text-3xl font-bold mb-4">Custom Vision?</h3>
                     <p className="text-muted-foreground mb-8">Bring your inspiration, we bring the skill.</p>
                     <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white">
                        View Gallery
                     </Button>
                  </div>
               </div>
            </div>
         </section>

         {/* Testimonials */}
         <section className="py-32 relative bg-zinc-900 text-white overflow-hidden">
            <div
               className="absolute inset-0 opacity-60 bg-cover bg-center mix-blend-overlay"
               style={{ backgroundImage: `url(${TESTIMONIAL_BG})` }}
            />
            <div className="container relative z-10 px-6 max-w-4xl text-center mx-auto">
               <Quote className="h-16 w-16 text-primary/50 mx-auto mb-10" />
               <motion.h3
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="text-3xl md:text-5xl font-serif italic leading-relaxed mb-12"
               >
                  "The most meticulous nail art I've ever experienced. LuxeNails isn't just a salon, it's a sanctuary for creativity."
               </motion.h3>
               <div className="flex items-center justify-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-purple-500" />
                  <div className="text-left">
                     <p className="font-bold text-lg">Asha Gupta</p>
                     <p className="text-zinc-400 text-sm">LuxeNails Owner</p>
                  </div>
               </div>
            </div>
         </section>

         {/* Final CTA */}
         <section className="py-24 text-center">
            <div className="container px-6">
               <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neutral-800 to-neutral-400 opacity-20 select-none">
                  LUXENAILS
               </h2>
               <div className="-mt-12 relative z-10">
                  <p className="text-xl md:text-2xl mb-8 max-w-xl mx-auto">Ready to elevate your everyday?</p>
                  <Link href="/contact">
                     <Button size="lg" className="rounded-full px-12 py-8 text-xl bg-foreground text-background hover:scale-105 transition-transform">
                        Book Your Spot <Star className="ml-3 h-5 w-5 fill-current" />
                     </Button>
                  </Link>
               </div>
            </div>
         </section>
      </div>
   );
}
