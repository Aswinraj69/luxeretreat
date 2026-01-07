"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const events = [
  {
    id: 1,
    title: "Business Meetings",
    description:
      "State-of-the-art conference facilities with cutting-edge technology, perfect for corporate gatherings and executive meetings.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    features: ["Up to 500 guests", "Advanced AV systems", "Catering services"],
  },
  {
    id: 2,
    title: "Wedding Celebrations",
    description:
      "Create unforgettable memories in our elegant ballrooms, designed to host the most luxurious wedding celebrations.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
    features: ["Grand ballrooms", "Customized menus", "Event planning"],
  },
  {
    id: 3,
    title: "Private Events",
    description:
      "Exclusive venues for intimate gatherings, celebrations, and special occasions with personalized service.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
    features: ["Intimate settings", "Personalized service", "Premium catering"],
  },
];

export default function Events() {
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

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="events"
      ref={ref}
      className="py-24 lg:py-32 bg-gradient-to-b from-white to-luxury-beige"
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
            VENUES & EVENTS
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-luxury-brown-dark mb-6">
            Events & Meetings
          </h2>
          <p className="text-lg text-luxury-brown/80 max-w-2xl mx-auto">
            Host your most important occasions in our elegant, versatile event
            spaces.
          </p>
        </motion.div>

        {/* Events Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {events.map((event) => (
            <motion.div
              key={event.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-brown/80 via-luxury-brown/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">
                    {event.title}
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-luxury-brown/80 mb-4 leading-relaxed">
                  {event.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {event.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center text-luxury-brown/70"
                    >
                      <span className="text-luxury-gold mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button
                  onClick={() => {
                    // Trigger event booking or show contact form
                    window.location.href = "mailto:events@theluxeretreat.ae?subject=Event Inquiry";
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-6 py-3 bg-luxury-gold text-white font-semibold rounded-sm hover:bg-luxury-gold-dark transition-colors"
                >
                  Plan Your Event
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
