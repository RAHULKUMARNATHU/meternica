import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Gurugram',
      text: 'Meternica was a blessing during my C-section recovery. The caregiver made me feel comfortable and confident. I couldn\'t have asked for better support!',
      rating: 5
    },
    {
      name: 'Anjali Mehta',
      location: 'Sector 55, Gurugram',
      text: 'The lactation consultant was incredibly helpful. She patiently guided me through breastfeeding challenges and gave me the confidence I needed as a first-time mom.',
      rating: 5
    },
    {
      name: 'Sneha Patel',
      location: 'Sector 65, Gurugram',
      text: 'Professional, caring, and always available when I needed them. The postnatal massage sessions were so relaxing and helped me recover faster. Highly recommend!',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gradient-to-br from-pink-50 to-amber-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">What Our <span className="text-gradient">Mothers Say</span></h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real experiences from mothers who trusted us with their care
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="text-gray-700 mb-6 leading-relaxed italic flex-grow">"{testimonial.text}"</blockquote>
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-800">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;