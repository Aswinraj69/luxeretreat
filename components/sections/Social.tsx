"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
// Heart icon component
const HeartIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

// Instagram-style images (using placeholder images for now)
const instagramPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80",
    likes: 1247,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80",
    likes: 892,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=80",
    likes: 2156,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80",
    likes: 634,
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&q=80",
    likes: 1843,
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&q=80",
    likes: 956,
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80",
    likes: 1205,
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80",
    likes: 1789,
  },
];

// Duplicate the array for seamless loop
const duplicatedPosts = [...instagramPosts, ...instagramPosts];

export default function Social() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollRef.current || !isInView) return;

    const scrollContainer = scrollRef.current;
    let animationId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.8; // Adjust speed here (pixels per frame)

    const animate = () => {
      scrollPosition += scrollSpeed;
      
      // Get the width of one set of posts
      const singleSetWidth = scrollContainer.scrollWidth / 2;
      
      // Reset position when we've scrolled through one complete set
      if (scrollPosition >= singleSetWidth) {
        scrollPosition = scrollPosition - singleSetWidth;
      }
      
      scrollContainer.style.transform = `translateX(-${scrollPosition}px)`;
      animationId = requestAnimationFrame(animate);
    };

    // Start animation when component is in view
    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isInView]);

  const formatLikes = (likes: number) => {
    if (likes >= 1000) {
      return `${(likes / 1000).toFixed(1)}k`;
    }
    return likes.toString();
  };

  return (
    <section
      id="social"
      ref={ref}
      className="py-24 lg:py-32 bg-gradient-to-b from-white to-luxury-beige relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="text-luxury-gold font-serif text-lg font-semibold tracking-wider mb-4">
            LET&apos;S GET SOCIAL
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-luxury-brown-dark mb-4">
            Follow Us on Instagram
          </h2>
          <a
            href="https://instagram.com/luxehotelsdxb"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl font-semibold text-luxury-gold hover:text-luxury-gold-dark transition-colors inline-block"
          >
            @luxehotelsdxb
          </a>
        </motion.div>

        {/* Scrolling Carousel */}
        <div className="relative overflow-hidden py-8">
          <div
            ref={scrollRef}
            className="flex gap-4 will-change-transform"
            style={{
              width: "fit-content",
            }}
          >
            {duplicatedPosts.map((post, index) => (
              <motion.div
                key={`${post.id}-${index}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex-shrink-0 w-64 h-64 lg:w-80 lg:h-80 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group cursor-pointer"
              >
                <Image
                  src={post.image}
                  alt={`Instagram post ${post.id}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 256px, 320px"
                />
                {/* Like Overlay */}
                <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <HeartIcon className="w-4 h-4 text-white" />
                  <span className="text-white text-sm font-semibold">
                    {formatLikes(post.likes)}
                  </span>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
