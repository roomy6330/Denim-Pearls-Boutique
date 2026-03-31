import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const images = [
  "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t39.30808-6/656759041_122178303836830232_8426062082045835799_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=2a1932&_nc_eui2=AeGj_asWnhShyFtl8wmZDPiixv9WGcFFTTTG_1YZwUVNNHcU8AePbiG4VfT23UZ39ZRlspQcpY4eTPzT-__ee5iM&_nc_ohc=-u8s1czSx4AQ7kNvwGPOPEY&_nc_oc=AdrbZJt4Y4s_N1aKTvzCmZQrmg89ZJ_5kUPB4eX2K_qcZV9stLVwpnFY4defpv3XCMs&_nc_zt=23&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=M9o1ciV2l5fTyka6SOCcKg&_nc_ss=7a3a8&oh=00_AfyeZGI46RWNEXSFpauLbuie-2bLojr9U0j7PO89Irxphg&oe=69D1D4C0",
  "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/601232260_18101121280752469_7826102488948784998_n.jpg?stp=dst-jpegr_tt6&_nc_cat=100&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGhz76o6k0TcCmQA7paLfj3faopxGzqe-F9qinEbOp74avFe64EirQvHPBZwCxIwx_Ki-fezz14BcPzLOuzQqPy&_nc_ohc=aA2BPMdgwLgQ7kNvwGvJJbm&_nc_oc=Adoco00z9vZjw2gff54h3lA_fCVNJWPh62OmidTmqHhzSyJwCBUd-hFrmtyOcwoJcUk&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=qc6udQkMKepGD9KIzo5qBg&_nc_ss=7a3a8&oh=00_AfwWHP-AvM5rAxj7dvhBdy2IRhpdMYVCC1z5XifAgJIQgg&oe=69D1AF09",
  "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/581543387_18098475841752469_5225409117924876093_n.jpg?stp=dst-jpegr_tt6&_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeHJiEz3kFeaqaJyjkIZBnzIaPJ0dUcxIWNo8nR1RzEhYzzcdKy3HhltmHfLAzaVwa5y7RQI8Nq0vDwP2dvAId--&_nc_ohc=STfl5_g79F8Q7kNvwGDBWs_&_nc_oc=AdptFUDBNuwIwAL_C-Z21X-rCCBOCqwSFxKP2D_8tk9L1pqk71s8lN12ut0cUE8dOsM&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=AQhVxQ40nSdvoHkBLTQ3YQ&_nc_ss=7a3a8&oh=00_AfyXqOuq6tN7wjHcl7dBPUVPx-x6-NtPIxcnh9iox2zIqA&oe=69D1DE8A",
  "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t51.82787-15/560576020_18093271552752469_7134468414523185149_n.jpg?stp=dst-jpegr_tt6&_nc_cat=103&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeFE9hTmf3noh6JstFxLdK1ExQoojf2c6KjFCiiN_ZzoqGbr7FpUOO5U9B8d0xFQ_sZsownk9wTh8TtMO0nR_BU5&_nc_ohc=3ARpvd0fxrwQ7kNvwHbKHzS&_nc_oc=AdqB1uhXHqFNhaBwr8BSvrg4dYcvKLg5m5VL0eJipXPLUSAFqAo2bvQtYs6GyPvl4KY&_nc_zt=23&se=-1&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=eI4g92FSS3W02UThJiBERQ&_nc_ss=7a3a8&oh=00_Afz7hWNAbILGdGmAvrmNr3DaCkfMUop_xPEcRIuQQhy_Ow&oe=69D1C19B",
  "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t39.30808-6/513592205_122127680072830232_1869302253984829883_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeE0U35iUoIUGD8fbshUpyQcUGfGyhL0k-xQZ8bKEvST7M9dpqVlEoiHRvCg8kDGNszhOsvgyX5L9xrvN6HyXvs_&_nc_ohc=gZcjXZMyjnMQ7kNvwEJslK5&_nc_oc=AdrgZGw3aWTMi466yonfhAlZLcRin1_Eqg8Yf8ZxnkD87SUT2p0Da6iSDODHJW6Vf6k&_nc_zt=23&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=vfExEl7dUIgj3HpLy45Z5Q&_nc_ss=7a3a8&oh=00_AfzOgCdpHezSH1-sshzAN6JyA7GqfeYFtdUUDL2usJnSLQ&oe=69D1C6FD",
  "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t39.30808-6/509419983_122126625212830232_1607870394895304077_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHRc4JGhv6M1XSzuPGtyZrPlJ6rSQZHP46UnqtJBkc_jtY6oBjVtDaVUNwg86vKSpLcBy4mkT3bmbnRHxL0SCa3&_nc_ohc=6ihbDhd2eRwQ7kNvwEs0eOY&_nc_oc=AdpUzU0C2sGkSz8fKwBdcxYOK4kZVO5XUL9ogOI5v7Qj2kUqQbIvQHwPQFg6IA_EMyQ&_nc_zt=23&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=N6aau6dnsjdXd6W74EpEew&_nc_ss=7a3a8&oh=00_AfxTFp37Gad5xhZyrGpVDqXESyu9ac0G-DZea7yNREMQ1g&oe=69D1D095"
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt="Boutique fashion"
          className="absolute inset-0 h-full w-full object-cover"
          referrerPolicy="no-referrer"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </AnimatePresence>
      
      <div className="absolute inset-0 bg-black/30" />
      
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
        <motion.h1 
          className="font-serif text-5xl md:text-7xl lg:text-8xl mb-4 [text-shadow:0_0_20px_rgba(0,0,0,1),0_0_40px_rgba(0,0,0,0.8)]"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Denim & Pearls Boutique
        </motion.h1>
        <motion.p 
          className="text-lg md:text-xl lg:text-2xl max-w-2xl font-light tracking-wide mb-8 [text-shadow:0_0_15px_rgba(0,0,0,1),0_0_30px_rgba(0,0,0,0.8)]"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Size-inclusive women's clothing boutique offering small through 4X
        </motion.p>
        <motion.button
          onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-white text-ink px-8 py-3 rounded-full uppercase tracking-widest text-sm font-medium hover:bg-pastel-pink transition-colors duration-300"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Shop Now
        </motion.button>
      </div>
    </section>
  );
}
