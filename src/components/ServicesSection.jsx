import React from 'react';
import { motion } from 'framer-motion';
import { Baby, Heart, Milk, Sparkles, Stethoscope, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ServicesSection = ({ onKnowMore }) => {
  const services = [
    {
      icon: Heart,
      title: 'Prenatal Care',
      description: 'Comprehensive support during pregnancy with nutrition guidance, exercise routines, and emotional wellness.',
      color: 'pink'
    },
    {
      icon: Stethoscope,
      title: 'C-section Recovery Support',
      description: 'Specialized post-operative care to ensure comfortable healing and recovery after cesarean delivery.',
      color: 'rose'
    },
    {
      icon: Baby,
      title: 'Newborn & Infant Care',
      description: 'Expert care for your little one including bathing, feeding schedules, sleep training, and development monitoring.',
      color: 'amber'
    },
    {
      icon: Milk,
      title: 'Lactation & Nutrition Guidance',
      description: 'Professional support for breastfeeding, proper latching techniques, and nutritional planning for mother and baby.',
      color: 'pink'
    },
    {
      icon: Sparkles,
      title: 'Postnatal Massage & Wellness',
      description: 'Therapeutic massages and wellness treatments to help restore your body and promote relaxation.',
      color: 'rose'
    },
    {
      icon: Users,
      title: 'Customized Care Plans',
      description: 'Personalized care programs tailored to your specific needs, preferences, and family situation.',
      color: 'amber'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      pink: 'bg-pink-100 text-pink-600',
      rose: 'bg-rose-100 text-rose-600',
      amber: 'bg-amber-100 text-amber-600'
    };
    return colors[color] || colors.pink;
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-gradient-to-br from-pink-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our <span className="text-gradient">Services</span></h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive care solutions designed for every stage of your motherhood journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >
              <div className={`w-16 h-16 rounded-full ${getColorClasses(service.color)} flex items-center justify-center mb-6`}>
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed flex-grow">{service.description}</p>
              <Button 
                onClick={() => onKnowMore(service.title)}
                variant="outline" 
                className="border-pink-300 text-pink-600 hover:bg-pink-50 w-full rounded-full mt-auto"
              >
                Know More
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;