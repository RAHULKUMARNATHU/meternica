import React from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, Heart, Users } from 'lucide-react';

const WhyChooseSection = () => {
  const features = [
    {
      icon: Award,
      title: 'Certified Caregivers',
      description: 'All our caregivers are professionally trained and certified in maternal and infant care.'
    },
    {
      icon: Users,
      title: 'Doctor-Guided Support',
      description: 'Our care plans are developed in consultation with experienced pediatricians and gynecologists.'
    },
    {
      icon: Clock,
      title: '24×7 Assistance',
      description: 'Round-the-clock support whenever you need us, because motherhood never sleeps.'
    },
    {
      icon: Heart,
      title: 'Customized Care Plans',
      description: 'Personalized care programs tailored to your unique needs and preferences.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose <span className="text-gradient">Meternica</span></h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the difference of truly personalized, professional care
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center mx-auto mb-6">
                <feature.icon className="w-10 h-10 text-pink-500" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;