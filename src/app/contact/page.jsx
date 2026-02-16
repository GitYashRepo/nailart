"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from "lucide-react";

// Image
const CONTACT_BG = "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=1000"; // Hands reaching

export default function Contact() {
   const [formData, setFormData] = useState({ name: "", email: "", message: "" });
   const [focused, setFocused] = useState({});

   const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
   };

   const handleFocus = (field) => setFocused(prev => ({ ...prev, [field]: true }));
   const handleBlur = (field) => setFocused(prev => ({ ...prev, [field]: false }));

   const handleSubmit = (e) => {
      e.preventDefault();
      console.log("Form submitted:", formData);
      alert("Thank you for your message! We will get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
   };

   return (
      <div className="flex flex-col min-h-screen">
         <div className="flex flex-col lg:flex-row min-h-screen">

            {/* Visual Side */}
            <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 1 }}
               className="hidden lg:block w-1/2 relative bg-zinc-900"
            >
               <div
                  className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-overlay"
                  style={{ backgroundImage: `url(${CONTACT_BG})` }}
               />
               <div className="absolute inset-0 flex flex-col justify-between p-12 text-white/50">
                  <h1 className="text-6xl font-black text-white/20 tracking-tighter">CONTACT</h1>
                  <div className="space-y-6 text-white">
                     <div className="flex items-center gap-4">
                        <MapPin className="h-6 w-6 text-primary" />
                        <p className="text-lg">123 Beauty Avenue, NYC</p>
                     </div>
                     <div className="flex items-center gap-4">
                        <Phone className="h-6 w-6 text-primary" />
                        <p className="text-lg">+1 (555) 000-0000</p>
                     </div>
                     <div className="flex items-center gap-4">
                        <Mail className="h-6 w-6 text-primary" />
                        <p className="text-lg">hello@luxenails.com</p>
                     </div>
                  </div>
               </div>
            </motion.div>

            {/* Form Side */}
            <div className="flex-1 flex items-center justify-center p-8 lg:p-24 bg-background">
               <div className="w-full max-w-lg space-y-12">
                  <div className="space-y-2">
                     <h2 className="text-3xl font-bold">Get in Touch</h2>
                     <p className="text-muted-foreground">For bookings, inquiries, or just to say hello.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-8">
                     {/* Name Input */}
                     <div className="relative pt-4">
                        <Input
                           name="name"
                           value={formData.name}
                           onChange={handleChange}
                           onFocus={() => handleFocus("name")}
                           onBlur={() => handleBlur("name")}
                           className="border-0 border-b border-muted-foreground/30 rounded-none px-0 py-2 focus-visible:ring-0 focus-visible:border-primary transition-colors bg-transparent"
                           required
                        />
                        <label
                           className={`absolute left-0 transition-all duration-300 pointer-events-none ${focused.name || formData.name ? '-top-2 text-xs text-primary' : 'top-4 text-muted-foreground'
                              }`}
                        >
                           Your Name
                        </label>
                     </div>

                     {/* Email Input */}
                     <div className="relative pt-4">
                        <Input
                           name="email"
                           type="email"
                           value={formData.email}
                           onChange={handleChange}
                           onFocus={() => handleFocus("email")}
                           onBlur={() => handleBlur("email")}
                           className="border-0 border-b border-muted-foreground/30 rounded-none px-0 py-2 focus-visible:ring-0 focus-visible:border-primary transition-colors bg-transparent"
                           required
                        />
                        <label
                           className={`absolute left-0 transition-all duration-300 pointer-events-none ${focused.email || formData.email ? '-top-2 text-xs text-primary' : 'top-4 text-muted-foreground'
                              }`}
                        >
                           Email Address
                        </label>
                     </div>

                     {/* Message Input */}
                     <div className="relative pt-4">
                        <Textarea
                           name="message"
                           value={formData.message}
                           onChange={handleChange}
                           onFocus={() => handleFocus("message")}
                           onBlur={() => handleBlur("message")}
                           className="border-0 border-b border-muted-foreground/30 rounded-none px-0 py-2 min-h-[100px] resize-none focus-visible:ring-0 focus-visible:border-primary transition-colors bg-transparent"
                           required
                        />
                        <label
                           className={`absolute left-0 transition-all duration-300 pointer-events-none ${focused.message || formData.message ? '-top-2 text-xs text-primary' : 'top-4 text-muted-foreground'
                              }`}
                        >
                           How can we help?
                        </label>
                     </div>

                     <Button type="submit" size="lg" className="w-full rounded-full transition-all duration-300 hover:scale-[1.02]">
                        Send Message <ArrowRight className="ml-2 h-4 w-4" />
                     </Button>
                  </form>

                  {/* Mobile Contact Info (Visible only on small screens) */}
                  <div className="lg:hidden mt-12 space-y-6 pt-12 border-t border-muted">
                     <div className="flex items-center gap-4">
                        <MapPin className="h-5 w-5 text-primary" />
                        <p className="text-sm">123 Beauty Avenue, NYC</p>
                     </div>
                     <div className="flex items-center gap-4">
                        <Mail className="h-5 w-5 text-primary" />
                        <p className="text-sm">hello@luxenails.com</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}
