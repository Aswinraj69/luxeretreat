"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const rooms = [
  {
    id: 1,
    name: "Royal Heritage Suite",
    description:
      "An expansive suite featuring traditional Arabian design elements, a private balcony with city views, and a luxurious marble bathroom.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    price: "AED 2,500",
  },
  {
    id: 2,
    name: "Desert Oasis Suite",
    description:
      "Inspired by the serene beauty of the desert, this suite offers a tranquil retreat with warm earth tones and premium amenities.",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    price: "AED 3,200",
  },
  {
    id: 3,
    name: "Palace Grand Suite",
    description:
      "The epitome of luxury, featuring a separate living area, dining space, and panoramic views of Dubai's skyline.",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    price: "AED 4,500",
  },
  {
    id: 4,
    name: "Heritage Deluxe Room",
    description:
      "Elegantly appointed rooms that blend traditional charm with modern comfort, perfect for the discerning traveler.",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80",
    price: "AED 1,800",
  },
  {
    id: 5,
    name: "Golden Sands Suite",
    description:
      "A sophisticated suite with golden accents, premium furnishings, and breathtaking views of the Arabian Gulf.",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    price: "AED 2,800",
  },
  {
    id: 6,
    name: "Executive Heritage Suite",
    description:
      "Spacious and refined, featuring a private study area, premium amenities, and personalized butler service.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    price: "AED 3,500",
  },
];

export default function Rooms() {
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="rooms"
      ref={ref}
      className="py-24 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="text-luxury-gold font-serif text-lg font-semibold tracking-wider mb-4">
            ACCOMMODATIONS
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-luxury-brown-dark mb-6">
            Rooms & Suites
          </h2>
          <p className="text-lg text-luxury-brown/80 max-w-2xl mx-auto">
            We offer 98 stylish rooms and suites, designed for comfort and convenience in the heart of Dubai. Choose from Deluxe, Premium, or Executive Suites with king or twin options. Each room features modern amenities, including a flat-screen TV, minibar, tea/coffee maker, in-room safe, plush bathrobes, and luxury toiletries. With elegant décor and soundproof comfort, every stay is a relaxing retreat.
          </p>
        </motion.div>

        {/* Rooms Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {rooms.map((room) => (
            <motion.div
              key={room.id}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-4 right-4 bg-luxury-gold text-white px-4 py-2 rounded-sm font-semibold">
                  {room.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-luxury-brown-dark mb-3">
                  {room.name}
                </h3>
                <p className="text-luxury-brown/80 mb-4 leading-relaxed">
                  {room.description}
                </p>
                <button
                  onClick={() => {
                    // Scroll to top or show booking modal
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex items-center text-luxury-gold font-semibold hover:text-luxury-gold-dark transition-colors group/link cursor-pointer"
                >
                  Explore Suite
                  <motion.span
                    className="ml-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
