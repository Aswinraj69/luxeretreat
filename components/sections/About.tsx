"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 lg:py-32 bg-gradient-to-b from-luxury-cream to-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Image */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80"
                alt="The Luxe Retreat Heritage"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-brown/20 to-transparent" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div
              variants={itemVariants}
              className="text-luxury-gold font-serif text-lg font-semibold tracking-wider"
            >
              ABOUT US
            </motion.div>
            <motion.h2
              variants={itemVariants}
              className="text-4xl lg:text-5xl font-serif font-bold text-luxury-brown-dark leading-tight"
            >
              Welcome to The Luxe Retreat
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-luxury-brown/80 leading-relaxed"
            >
              Welcome to The Luxe Retreat, Dubai&apos;s newest destination for contemporary comfort and timeless sophistication. Formerly known as Chelsea Avenue, The Luxe Retreat has been reimagined to deliver an elevated 4-star hospitality experience that blends modern luxury with warm, personalized service.
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="text-lg text-luxury-brown/80 leading-relaxed"
            >
              Perfectly situated in the vibrant heart of Satwa, The Luxe Retreat places you at the center of Dubai&apos;s cultural richness and urban energy. Whether you&apos;re here for business or leisure, our thoughtfully designed rooms, refined amenities, and attentive team ensure every stay is seamless and memorable. At The Luxe Retreat, we are more than just a hotel—we are your gateway to iconic experiences in Dubai. Stay iconic. Stay central. Stay Luxe.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="pt-4 flex flex-wrap gap-6"
            >
              <div>
                <div className="text-3xl font-serif font-bold text-luxury-gold">
                  5-Star
                </div>
                <div className="text-sm text-luxury-brown/70">Luxury Rating</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-luxury-gold">
                  150+
                </div>
                <div className="text-sm text-luxury-brown/70">
                  Premium Suites
                </div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-luxury-gold">
                  25+
                </div>
                <div className="text-sm text-luxury-brown/70">Years Excellence</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
