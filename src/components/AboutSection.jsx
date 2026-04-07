import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Award } from 'lucide-react';
const AboutSection = () => {
  return <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About <span className="text-gradient">Meternica</span></h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Your Care Companion for Motherhood
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{
          opacity: 0,
          x: -30
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }}>
            <img className="w-full rounded-2xl shadow-xl" alt="A professional Meternica caregiver gently supporting a new mother and her baby" src="https://ik.imagekit.io/meternica/About%20Us.jpg" />
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 30
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              At Meternica, we believe every mother deserves exceptional care during one of life's most precious journeys. Our mission is to provide professional, personalized, and compassionate support from pregnancy through parenthood.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our team of certified caregivers brings years of experience, medical expertise, and genuine empathy to every home we serve. We understand the unique challenges new mothers face, and we're here to make your transition into motherhood as smooth and joyful as possible.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <Heart className="w-12 h-12 text-pink-400 mx-auto mb-2" />
                <p className="font-semibold text-gray-800">24x7 Care</p>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 text-pink-400 mx-auto mb-2" />
                <p className="font-semibold text-gray-800">Professional</p>
              </div>
              <div className="text-center">
                <Award className="w-12 h-12 text-pink-400 mx-auto mb-2" />
                <p className="font-semibold text-gray-800">Certified</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default AboutSection;