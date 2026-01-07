"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const offers = [
  {
    id: 1,
    title: "Heritage Escape Package",
    description:
      "Experience the essence of Arabian luxury with our exclusive heritage package. Includes suite upgrade, spa access, and traditional dining experience.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    discount: "30% OFF",
    validUntil: "Valid until December 2024",
  },
  {
    id: 2,
    title: "Royal Weekend Retreat",
    description:
      "Indulge in a weekend of pure luxury. Enjoy complimentary breakfast, late checkout, and access to our premium facilities.",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    discount: "25% OFF",
    validUntil: "Valid until December 2024",
  },
  {
    id: 3,
    title: "Golden Sands Experience",
    description:
      "A complete luxury experience including suite accommodation, fine dining, spa treatments, and personalized concierge service.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    discount: "35% OFF",
    validUntil: "Valid until December 2024",
  },
];

export default function SpecialOffers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="offers"
      ref={ref}
      className="py-24 lg:py-32 bg-gradient-to-b from-luxury-beige to-luxury-cream relative"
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
            EXCLUSIVE DEALS
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-luxury-brown-dark mb-6">
            Special Offers
          </h2>
          <p className="text-lg text-luxury-brown/80 max-w-2xl mx-auto">
            Discover unbeatable value with our Exclusive Offer at The Luxe Retreat Hotel, Dubai. Enjoy discounted rates, complimentary breakfast, and late check-out when you book directly with us. Whether traveling for business or leisure, this limited-time deal combines comfort, convenience, and savings, ensuring your stay in the heart of Dubai is truly unforgettable.
          </p>
        </motion.div>

        {/* Offers Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          {offers.map((offer) => (
            <motion.div
              key={offer.id}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="bg-white rounded-lg overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 grid lg:grid-cols-2 gap-0"
            >
              <div className="relative h-64 lg:h-auto min-h-[400px]">
                <Image
                  src={offer.image}
                  alt={offer.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute top-6 right-6 bg-luxury-gold text-white px-6 py-3 rounded-sm font-bold text-xl shadow-lg">
                  {offer.discount}
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-luxury-brown/20 to-transparent" />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h3 className="text-3xl lg:text-4xl font-serif font-bold text-luxury-brown-dark mb-4">
                  {offer.title}
                </h3>
                <p className="text-lg text-luxury-brown/80 mb-6 leading-relaxed">
                  {offer.description}
                </p>
                <div className="text-sm text-luxury-brown/60 mb-8">
                  {offer.validUntil}
                </div>
                <motion.button
                  onClick={() => {
                    // Scroll to rooms section for booking
                    const roomsSection = document.getElementById("rooms");
                    if (roomsSection) {
                      roomsSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full lg:w-auto px-8 py-4 bg-luxury-gold text-white font-semibold rounded-sm hover:bg-luxury-gold-dark transition-colors text-lg"
                >
                  Book This Offer
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
