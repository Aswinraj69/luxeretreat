"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
    alt: "Luxury Lobby",
    category: "Interior",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
    alt: "Royal Suite",
    category: "Rooms",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80",
    alt: "Heritage Architecture",
    category: "Architecture",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
    alt: "Desert View",
    category: "Views",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
    alt: "Elegant Dining",
    category: "Dining",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
    alt: "Spa Sanctuary",
    category: "Spa",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
    alt: "Pool Area",
    category: "Leisure",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    alt: "Executive Suite",
    category: "Rooms",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80",
    alt: "Event Hall",
    category: "Events",
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="gallery"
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
            VISUAL JOURNEY
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-luxury-brown-dark mb-6">
            Gallery
          </h2>
          <p className="text-lg text-luxury-brown/80 max-w-2xl mx-auto">
            Discover the beauty and elegance of The Luxe Retreat through our curated
            collection of images.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="relative group cursor-pointer break-inside-avoid mb-6 overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500"
              onClick={() => setSelectedImage(index)}
            >
              <div className="relative">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white font-semibold">{image.alt}</p>
                  <p className="text-white/80 text-sm">{image.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-luxury-gold transition-colors z-10"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </motion.button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-6xl max-h-[90vh] w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
