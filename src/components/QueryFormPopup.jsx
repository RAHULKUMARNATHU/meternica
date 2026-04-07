import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';

const QueryFormPopup = ({ isOpen, onClose, selectedService }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    service: '',
    message: ''
  });

  useEffect(() => {
    if (selectedService) {
      setFormData(prev => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const queries = JSON.parse(localStorage.getItem('meternica_queries') || '[]');
    const newQuery = {
      id: Date.now(),
      ...formData,
      date: new Date().toISOString()
    };
    queries.push(newQuery);
    localStorage.setItem('meternica_queries', JSON.stringify(queries));

    toast({
      title: "Thank you! 💕",
      description: "Our care team will connect with you shortly.",
    });

    setFormData({
      name: '',
      email: '',
      mobile: '',
      service: '',
      message: ''
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gradient">Tell Us Your Concern</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="query-name">Full Name *</Label>
            <Input
              id="query-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="mt-2"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <Label htmlFor="query-email">Email *</Label>
            <Input
              id="query-email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="mt-2"
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <Label htmlFor="query-mobile">Mobile Number *</Label>
            <Input
              id="query-mobile"
              type="tel"
              required
              value={formData.mobile}
              onChange={(e) => setFormData({...formData, mobile: e.target.value})}
              className="mt-2"
              placeholder="+91 XXXXX XXXXX"
            />
          </div>

          <div>
            <Label htmlFor="query-service">Preferred Service *</Label>
            <Select value={formData.service} onValueChange={(value) => setFormData({...formData, service: value})}>
              <SelectTrigger id="query-service" className="mt-2">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Prenatal Care">Prenatal Care</SelectItem>
                <SelectItem value="C-section Recovery Support">C-section Recovery Support</SelectItem>
                <SelectItem value="Newborn & Infant Care">Newborn & Infant Care</SelectItem>
                <SelectItem value="Lactation & Nutrition Guidance">Lactation & Nutrition Guidance</SelectItem>
                <SelectItem value="Postnatal Massage & Wellness">Postnatal Massage & Wellness</SelectItem>
                <SelectItem value="Customized Care Plans">Customized Care Plans</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="query-message">Tell us your concern</Label>
            <Textarea
              id="query-message"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className="mt-2"
              placeholder="Share any specific questions or concerns..."
              rows={4}
            />
          </div>

          <Button 
            type="submit"
            className="w-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white rounded-full"
          >
            Submit Query
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default QueryFormPopup;