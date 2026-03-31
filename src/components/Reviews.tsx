import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "Sarah M.",
    text: "Finally, a boutique that truly understands size inclusivity! The clothes are gorgeous, high quality, and the staff made me feel so welcome.",
    rating: 5
  },
  {
    id: 2,
    name: "Jessica T.",
    text: "I found the perfect dress for my daughter's wedding here. The personalized styling experience was incredible. Highly recommend Denim & Pearls!",
    rating: 5
  },
  {
    id: 3,
    name: "Amanda R.",
    text: "Beautiful store in Mt Dora. They have such a great selection of trendy pieces in plus sizes that actually fit well and look stylish.",
    rating: 5
  },
  {
    id: 4,
    name: "Linda K.",
    text: "My new favorite place to shop! The atmosphere is lovely, and I always leave with something I feel confident wearing.",
    rating: 5
  }
];

export function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = reviews.length - 1;
      if (nextIndex >= reviews.length) nextIndex = 0;
      return nextIndex;
    });
  };

  return (
    <section id="reviews" className="py-24 bg-pastel-pink/30 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center relative">
        <motion.h2 
          className="font-serif text-4xl md:text-5xl mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What Our Customers Say
        </motion.h2>

        <div className="relative h-64 flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);
                if (swipe < -swipeConfidenceThreshold) {
                  paginate(1);
                } else if (swipe > swipeConfidenceThreshold) {
                  paginate(-1);
                }
              }}
              className="absolute w-full max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm"
            >
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-lg md:text-xl font-serif italic text-ink/80 mb-6">
                "{reviews[currentIndex].text}"
              </p>
              <p className="font-medium tracking-wide">
                — {reviews[currentIndex].name}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button 
            className="p-3 rounded-full bg-white shadow-sm hover:bg-pastel-pink transition-colors"
            onClick={() => paginate(-1)}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            className="p-3 rounded-full bg-white shadow-sm hover:bg-pastel-pink transition-colors"
            onClick={() => paginate(1)}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
