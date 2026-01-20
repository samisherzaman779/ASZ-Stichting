"use client";

import { motion } from "framer-motion";
import { Shirt, Scissors, Heart, Briefcase, Users, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  fadeInUp,
  staggerContainer,
  scaleIn,
  viewportOptions,
} from "@/lib/animations";

const SERVICES = [
  {
    icon: Shirt,
    title: "Bespoke Suits",
    description: "Handcrafted custom suits tailored to your exact measurements and style preferences. Choose from premium fabrics and personalized details.",
  },
  {
    icon: Scissors,
    title: "Alterations",
    description: "Expert alterations to ensure perfect fit and comfort for all your garments. From simple hemming to complex restructuring.",
  },
  {
    icon: Heart,
    title: "Wedding Attire",
    description: "Specialized wedding suits and formal wear for your special day. Make your most important moments unforgettable.",
  },
  {
    icon: Briefcase,
    title: "Corporate Wear",
    description: "Professional business attire that commands respect and confidence. Perfect for the modern professional.",
  },
  {
    icon: Users,
    title: "Custom Shirts",
    description: "Precision-fitted shirts with premium fabrics and attention to detail. Elevate your everyday wardrobe.",
  },
  {
    icon: Calendar,
    title: "Seasonal Collections",
    description: "Fresh styles and fabrics to match every season and occasion. Stay ahead with our curated collections.",
  },
];

export default function Services() {
  return (
    <section id="services" className="min-h-screen flex items-center py-16 xs:py-20 md:py-24">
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
              Our <span className="text-accent">Services</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-base xs:text-lg text-muted-foreground">
              From bespoke suits to expert alterations, we offer a comprehensive 
              range of tailoring services to meet your every need.
            </motion.p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          >
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  variants={scaleIn}
                  custom={index}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="group hover:shadow-xl hover:border-accent/50 transition-all duration-300 h-full">
                    <CardHeader>
                      <div className="w-12 h-12 xs:w-14 xs:h-14 rounded-xl bg-primary/10 group-hover:bg-accent/20 flex items-center justify-center mb-4 transition-colors">
                        <Icon className="h-6 w-6 xs:h-7 xs:w-7 text-primary group-hover:text-accent transition-colors" />
                      </div>
                      <CardTitle className="text-lg xs:text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed">
                        {service.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={fadeInUp}
            className="text-center p-8 md:p-12 rounded-2xl bg-gradient-to-br from-primary/10 via-background to-accent/10 border border-border"
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
              Ready to Experience Bespoke Excellence?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Schedule a consultation with our master tailors and begin your 
              journey to perfectly fitted, expertly crafted garments.
            </p>
            <Button size="lg" asChild>
              <Link href="#contact">Schedule Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
