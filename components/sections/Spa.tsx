"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const treatments = [
  {
    id: 1,
    name: "Royal Hammam Experience",
    description:
      "A traditional Middle Eastern spa ritual combining steam, exfoliation, and aromatic oils for complete rejuvenation.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
  },
  {
    id: 2,
    name: "Golden Desert Massage",
    description:
      "A luxurious full-body massage using warm golden oils infused with desert botanicals to soothe and restore.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
  },
  {
    id: 3,
    name: "Heritage Facial Treatment",
    description:
      "Rejuvenating facial using traditional Arabian ingredients and modern techniques for radiant, glowing skin.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
  },
  {
    id: 4,
    name: "Tranquil Wellness Retreat",
    description:
      "A comprehensive wellness package including yoga, meditation, and personalized spa treatments.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
  },
];

export default function Spa() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="spa"
      ref={ref}
      className="py-24 lg:py-32 bg-luxury-cream relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-gold rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-luxury-brown rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="text-luxury-gold font-serif text-lg font-semibold tracking-wider mb-4">
            WELLNESS & RELAXATION
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-luxury-brown-dark mb-6">
            Spa & Leisure
          </h2>
          <p className="text-lg text-luxury-brown/80 max-w-2xl mx-auto">
            Escape to a world of tranquility and rejuvenation in our luxurious
            spa sanctuary.
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Main Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 1 }}
            className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80"
              alt="The Luxe Retreat Spa"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-brown/40 to-transparent" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-serif font-bold text-luxury-brown-dark">
              A Sanctuary of Serenity
            </h3>
            <p className="text-lg text-luxury-brown/80 leading-relaxed">
              Our world-class spa offers a haven of peace and relaxation,
              blending traditional Middle Eastern wellness practices with
              contemporary luxury treatments. Each experience is designed to
              restore balance, rejuvenate the body, and calm the mind.
            </p>
            <p className="text-lg text-luxury-brown/80 leading-relaxed">
              Indulge in our signature treatments, unwind in our tranquil
              relaxation areas, or take a refreshing dip in our temperature-controlled
              pools. Every detail is crafted to provide an unparalleled wellness
              experience.
            </p>
            <motion.button
              onClick={() => {
                // Scroll to spa section details or show spa menu
                const spaSection = document.getElementById("spa");
                if (spaSection) {
                  spaSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-luxury-gold text-white font-semibold rounded-sm hover:bg-luxury-gold-dark transition-colors"
            >
              View Spa Menu
            </motion.button>
          </motion.div>
        </div>

        {/* Treatments Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {treatments.map((treatment) => (
            <motion.div
              key={treatment.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group relative bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={treatment.image}
                  alt={treatment.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-brown/60 to-transparent" />
              </div>
              <div className="p-5">
                <h4 className="text-lg font-serif font-bold text-luxury-brown-dark mb-2">
                  {treatment.name}
                </h4>
                <p className="text-sm text-luxury-brown/70 leading-relaxed">
                  {treatment.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
