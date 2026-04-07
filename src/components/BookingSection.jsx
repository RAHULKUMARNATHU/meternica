import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const BookingSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    email: '',
    phone: '',
    careType: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Construct WhatsApp message
    const message = `Hello, I would like to book a care plan.\n\nName: ${formData.name}\nCity: ${formData.city}\nService: ${formData.careType}\nPhone: ${formData.phone}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919990908410?text=${encodedMessage}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="booking" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }} 
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Book Your <span className="text-gradient">Care Plan</span></h2>
            <p className="text-lg text-gray-600">Because we care like no one else</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-gradient-to-br from-pink-50 to-white rounded-2xl p-8 shadow-xl space-y-6">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input id="name" type="text" required value={formData.name} onChange={e => setFormData({
                ...formData,
                name: e.target.value
              })} className="mt-2" placeholder="Enter your full name" aria-required="true" />
            </div>

            <div>
              <Label htmlFor="city">City *</Label>
              <Input id="city" type="text" required value={formData.city} onChange={e => setFormData({
                ...formData,
                city: e.target.value
              })} className="mt-2" placeholder="Enter your city" aria-required="true" />
            </div>

            <div>
              <Label htmlFor="email">Email *</Label>
              <Input id="email" type="email" required value={formData.email} onChange={e => setFormData({
                ...formData,
                email: e.target.value
              })} className="mt-2" placeholder="your.email@example.com" aria-required="true" />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input id="phone" type="tel" required value={formData.phone} onChange={e => setFormData({
                ...formData,
                phone: e.target.value
              })} className="mt-2" placeholder="+91 XXXXX XXXXX" aria-required="true" />
            </div>

            <div>
              <Label htmlFor="careType">Preferred Service *</Label>
              <Select required value={formData.careType} onValueChange={value => setFormData({
                ...formData,
                careType: value
              })}>
                <SelectTrigger id="careType" className="mt-2" aria-label="Select a preferred service">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="prenatal">Prenatal Care</SelectItem>
                  <SelectItem value="csection">C-section Recovery Support</SelectItem>
                  <SelectItem value="newborn">Newborn & Infant Care</SelectItem>
                  <SelectItem value="lactation">Lactation & Nutrition Guidance</SelectItem>
                  <SelectItem value="postnatal">Postnatal Massage & Wellness</SelectItem>
                  <SelectItem value="custom">Customized Care Plan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" className="w-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
              Schedule via WhatsApp
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;