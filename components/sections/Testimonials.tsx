"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import {
  fadeInUp,
  staggerContainer,
  slideInUp,
  viewportOptions,
} from "@/lib/animations";

const TESTIMONIALS = [
  {
    name: "James Anderson",
    role: "CEO, Tech Innovations",
    content: "ASZ Stichting transformed my wardrobe completely. The attention to detail and craftsmanship is unmatched. Every suit fits like a dream.",
    rating: 5,
  },
  {
    name: "Michael Roberts",
    role: "Entrepreneur",
    content: "Best tailoring experience I've ever had. The team understands style, fit, and quality. Highly recommend for anyone seeking premium tailoring.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Senior Partner, Law Firm",
    content: "I've been a loyal client for years. Their expertise in crafting bespoke suits is exceptional. Worth every penny.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="min-h-screen flex items-center py-16 xs:py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl xs:text-4xl md:text-5xl font-display font-bold mb-4"
            >
              What Our <span className="text-accent">Clients Say</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-base xs:text-lg text-muted-foreground">
              Don&apos;t just take our word for it. Hear from our satisfied clients 
              who have experienced the ASZ difference.
            </motion.p>
          </motion.div>

          {/* Testimonials Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {TESTIMONIALS.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={slideInUp}
                custom={index}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="relative hover:shadow-xl transition-shadow duration-300 h-full">
                  {/* Quote Icon */}
                  <div className="absolute -top-3 xs:-top-4 left-4 xs:left-6">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={viewportOptions}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="w-10 h-10 xs:w-12 xs:h-12 rounded-full bg-accent flex items-center justify-center"
                    >
                      <Quote className="h-5 w-5 xs:h-6 xs:w-6 text-accent-foreground" />
                    </motion.div>
                  </div>

                  <CardContent className="pt-12 pb-6 space-y-4">
                    {/* Stars */}
                    <div className="flex gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={viewportOptions}
                          transition={{ delay: index * 0.1 + i * 0.05 }}
                        >
                          <Star className="h-4 w-4 fill-accent text-accent" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-muted-foreground leading-relaxed">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="pt-4 border-t border-border">
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={staggerContainer}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            <motion.div variants={fadeInUp}>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={viewportOptions}
                transition={{ type: "spring", damping: 10 }}
                className="text-3xl font-display font-bold text-primary mb-2"
              >
                5000+
              </motion.div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={viewportOptions}
                transition={{ type: "spring", damping: 10, delay: 0.1 }}
                className="text-3xl font-display font-bold text-primary mb-2"
              >
                4.9/5
              </motion.div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={viewportOptions}
                transition={{ type: "spring", damping: 10, delay: 0.2 }}
                className="text-3xl font-display font-bold text-primary mb-2"
              >
                98%
              </motion.div>
              <div className="text-sm text-muted-foreground">Return Rate</div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={viewportOptions}
                transition={{ type: "spring", damping: 10, delay: 0.3 }}
                className="text-3xl font-display font-bold text-primary mb-2"
              >
                15+
              </motion.div>
              <div className="text-sm text-muted-foreground">Years in Business</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
