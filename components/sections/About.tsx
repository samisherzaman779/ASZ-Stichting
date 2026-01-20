"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Target, Gem, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ABOUT_IMAGE } from "@/lib/images";
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  viewportOptions,
} from "@/lib/animations";

const VALUES = [
  {
    icon: Award,
    title: "Excellence",
    description: "Uncompromising quality in every garment we create",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Meticulous attention to fit and detail",
  },
  {
    icon: Gem,
    title: "Craftsmanship",
    description: "Traditional techniques meet modern style",
  },
  {
    icon: Clock,
    title: "Timeless",
    description: "Creating pieces that transcend trends",
  },
];

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center py-16 xs:py-20 md:py-24 bg-secondary/20">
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
              className="text-3xl md:text-5xl font-display font-bold mb-4"
            >
              The Art of{" "}
              <span className="text-accent">Bespoke Tailoring</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              For over 15 years, we&apos;ve been dedicated to the craft of creating 
              exceptional garments that reflect your unique style and personality.
            </motion.p>
          </motion.div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Column - Image */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
              variants={fadeInLeft}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
                <Image
                  src={ABOUT_IMAGE.src}
                  alt={ABOUT_IMAGE.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  quality={90}
                  priority
                />
              </div>
              {/* Decorative Border */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-accent/30 rounded-2xl -z-10" />
            </motion.div>

            {/* Right Column - Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
              variants={staggerContainer}
              className="space-y-6"
            >
              <motion.h3
                variants={fadeInRight}
                className="text-xl xs:text-2xl md:text-3xl font-display font-semibold"
              >
                Where Tradition Meets Innovation
              </motion.h3>
              <motion.p
                variants={fadeInRight}
                className="text-sm xs:text-base text-muted-foreground leading-relaxed"
              >
                At ASZ Stichting, we believe that every individual deserves clothing 
                that not only fits perfectly but also expresses their unique character. 
                Our master tailors combine decades of experience with contemporary design 
                sensibilities to create garments that are both timeless and modern.
              </motion.p>
              <motion.p
                variants={fadeInRight}
                className="text-sm xs:text-base text-muted-foreground leading-relaxed"
              >
                From the initial consultation to the final fitting, we ensure every 
                detail is meticulously crafted. We source only the finest fabrics from 
                around the world and employ traditional tailoring techniques passed down 
                through generations.
              </motion.p>
              <motion.div variants={fadeInRight} className="pt-4">
                <h4 className="font-semibold mb-2 text-sm xs:text-base">Our Process:</h4>
                <ul className="space-y-2 text-sm xs:text-base text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Personal consultation to understand your style and needs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Precise measurements and fabric selection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Expert craftsmanship and multiple fittings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Final adjustments for the perfect fit</span>
                  </li>
                </ul>
              </motion.div>
            </motion.div>
          </div>

          {/* Values Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 xs:gap-6"
          >
            {VALUES.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  variants={fadeInUp}
                  custom={index}
                >
                  <Card className="border-none shadow-lg hover:shadow-xl transition-shadow h-full">
                    <CardContent className="p-4 xs:p-6 text-center space-y-3">
                      <div className="w-10 h-10 xs:w-12 xs:h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 xs:h-6 xs:w-6 text-primary" />
                      </div>
                      <h4 className="font-display font-semibold text-base xs:text-lg">{value.title}</h4>
                      <p className="text-xs xs:text-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
