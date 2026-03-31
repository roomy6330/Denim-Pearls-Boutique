import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Facebook, Instagram } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl mb-8">Visit Our Boutique</h2>
            <p className="text-ink/70 mb-12 text-lg font-light">
              Experience our personalized styling and inclusive sizing in person. We'd love to help you find your perfect outfit.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pastel-green/30 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-ink" />
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-1">Location</h3>
                  <p className="text-ink/70">252 N Donnelly St<br/>Mt Dora, FL 32757</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pastel-blue/30 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-ink" />
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-1">Phone</h3>
                  <a href="tel:+13527351213" className="text-ink/70 hover:text-ink transition-colors">
                    +1 352-735-1213
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pastel-pink/50 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-ink" />
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-1">Hours</h3>
                  <ul className="text-ink/70 space-y-1">
                    <li>Mon - Sat: 10:00 AM - 6:00 PM</li>
                    <li>Sunday: 11:00 AM - 4:00 PM</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <motion.a 
                href="#" 
                className="w-12 h-12 bg-ink text-white rounded-full flex items-center justify-center hover:shadow-[0_0_15px_rgba(44,44,44,0.5)] transition-shadow"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href="#" 
                className="w-12 h-12 bg-ink text-white rounded-full flex items-center justify-center hover:shadow-[0_0_15px_rgba(44,44,44,0.5)] transition-shadow"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            className="h-[500px] rounded-3xl overflow-hidden shadow-lg relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3493.593845922379!2d-81.64687702379766!3d28.80016087556094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e7aeb291410229%3A0x6a1651817506c116!2s252%20N%20Donnelly%20St%2C%20Mt%20Dora%2C%20FL%2032757!5e0!3m2!1sen!2sus!4v1709668000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 transition-transform duration-1000 hover:scale-105"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
