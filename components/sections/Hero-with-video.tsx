"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import {
  fadeInUp,
  fadeInDown,
  staggerContainer,
  staggerFast,
} from "@/lib/animations";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
        >
          <source src="/videos/hero-background.mp4" type="video/mp4" />
          <source src="/videos/hero-background.webm" type="video/webm" />
          {/* Fallback gradient */}
        </video>
        
        {/* Dark Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background/70" />
        
        {/* Additional gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
      </div>
      
      {/* Decorative Elements (Optional - can remove with video) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
      />

      <div className="container relative mx-auto px-4 py-20 md:py-32 z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          {/* Badge */}
          <motion.div
            variants={fadeInDown}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 backdrop-blur-md border border-accent/20 text-accent"
          >
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Bespoke Tailoring Excellence</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight text-balance"
          >
            Crafting{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Timeless Elegance
            </span>
            {" "}in Every Stitch
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance backdrop-blur-sm"
          >
            Experience the art of bespoke tailoring where precision meets style. 
            Your journey to sartorial perfection begins here.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Button size="lg" asChild className="group backdrop-blur-md">
              <Link href="#contact">
                Book Consultation
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="backdrop-blur-md">
              <Link href="#portfolio">View Our Work</Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={staggerFast}
            className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="space-y-1">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary">
                15+
              </div>
              <div className="text-sm text-muted-foreground backdrop-blur-sm">Years Experience</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="space-y-1">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary">
                5000+
              </div>
              <div className="text-sm text-muted-foreground backdrop-blur-sm">Happy Clients</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="space-y-1">
              <div className="text-3xl md:text-4xl font-display font-bold text-primary">
                100%
              </div>
              <div className="text-sm text-muted-foreground backdrop-blur-sm">Satisfaction</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 1,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 0.5,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex items-start justify-center p-2 backdrop-blur-sm">
          <div className="w-1 h-3 bg-muted-foreground/30 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
