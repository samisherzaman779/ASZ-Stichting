"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PORTFOLIO_IMAGES } from "@/lib/images";
import { Camera } from "lucide-react";
import {
  fadeInUp,
  staggerContainer,
  viewportOptions,
} from "@/lib/animations";

const CATEGORIES = ["All", "Business", "Formal", "Casual"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeCategory === "All"
      ? PORTFOLIO_IMAGES
      : PORTFOLIO_IMAGES.filter((item) => item.category === activeCategory);

  const handleImageError = (title: string) => {
    setImageErrors((prev) => ({ ...prev, [title]: true }));
  };

  return (
    <section id="portfolio" className="min-h-screen flex items-center py-16 xs:py-20 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-display font-bold mb-4"
            >
              Our <span className="text-accent">Portfolio</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              Explore our collection of bespoke creations. Each piece tells a 
              unique story of craftsmanship and style.
            </motion.p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={staggerContainer}
            className="flex flex-nowrap overflow-x-auto gap-2 xs:gap-3 justify-start xs:justify-center pb-2 px-1 -mx-1 scrollbar-hide"
          >
            {CATEGORIES.map((category) => (
              <motion.div key={category} variants={fadeInUp}>
                <Button
                  variant={activeCategory === category ? "default" : "outline"}
                  onClick={() => setActiveCategory(category)}
                  className="rounded-full text-xs xs:text-sm whitespace-nowrap px-3 xs:px-4 py-1.5 xs:py-2 flex-shrink-0"
                >
                  {category}
                </Button>
              </motion.div>
            ))}
          </motion.div>

          {/* Portfolio Grid with AnimatePresence for smooth transitions */}
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  {/* Image with Error Fallback */}
                  {!imageErrors[item.title] ? (
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                      loading={index < 3 ? "eager" : "lazy"}
                      quality={85}
                      onError={() => handleImageError(item.title)}
                    />
                  ) : (
                    // Fallback gradient when image fails
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <Camera className="h-16 w-16 text-primary opacity-50" />
                    </div>
                  )}

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.h3
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="font-display text-xl font-semibold mb-2 text-foreground"
                    >
                      {item.title}
                    </motion.h3>
                    <motion.span
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-sm text-muted-foreground px-3 py-1 rounded-full bg-background/80 backdrop-blur-sm"
                    >
                      {item.category}
                    </motion.span>
                  </div>

                  {/* Category Badge (Always Visible) */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm border border-border">
                      {item.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={fadeInUp}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground mb-4">
              Want to see more of our work? Visit our showroom or schedule a consultation.
            </p>
            <Button size="lg" variant="outline" asChild>
              <a href="#contact">Get In Touch</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
