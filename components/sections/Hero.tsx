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
      className="relative h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Animated Mesh Gradient Background */}
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      
      {/* Decorative Elements with Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: '4s' }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        className="absolute bottom-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: '6s' }}
      />

      <div className="container relative mx-auto px-4 z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center space-y-4 xs:space-y-6 sm:space-y-8"
        >
          {/* Badge */}
          <motion.div
            variants={fadeInDown}
            className="inline-flex items-center gap-2 px-3 py-1.5 xs:px-4 xs:py-2 rounded-full bg-accent/20 backdrop-blur-sm border border-accent/30 text-accent shadow-lg"
          >
            <Sparkles className="h-3 w-3 xs:h-4 xs:w-4" />
            <span className="text-xs xs:text-sm font-medium">Bespoke Tailoring Excellence</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight text-balance"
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
            className="text-base xs:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance"
          >
            Experience the art of bespoke tailoring where precision meets style. 
            Your journey to sartorial perfection begins here.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center items-center pt-2 sm:pt-4"
          >
            <Button size="lg" asChild className="group shadow-lg w-full xs:w-auto">
              <Link href="#contact">
                Book Consultation
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="shadow-md w-full xs:w-auto">
              <Link href="#portfolio">View Our Work</Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={staggerFast}
            className="grid grid-cols-3 gap-4 xs:gap-6 sm:gap-8 pt-4 xs:pt-6 sm:pt-8 max-w-2xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="space-y-1">
              <div className="text-2xl xs:text-3xl md:text-4xl font-display font-bold text-primary">
                15+
              </div>
              <div className="text-xs xs:text-sm text-muted-foreground">Years Experience</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="space-y-1">
              <div className="text-2xl xs:text-3xl md:text-4xl font-display font-bold text-primary">
                5000+
              </div>
              <div className="text-xs xs:text-sm text-muted-foreground">Happy Clients</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="space-y-1">
              <div className="text-2xl xs:text-3xl md:text-4xl font-display font-bold text-primary">
                100%
              </div>
              <div className="text-xs xs:text-sm text-muted-foreground">Satisfaction</div>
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-muted-foreground/30 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
