import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TermsConditionsPage = () => {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions - Meternica</title>
        <meta name="description" content="Read Meternica's terms and conditions to understand the rules and guidelines for using our mother and baby care services." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50">
        <nav className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <Link to="/" className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-pink-400 fill-pink-400" />
              <span className="text-2xl font-bold text-gradient">Meternica</span>
            </Link>
          </div>
        </nav>

        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <Link to="/">
            <Button variant="outline" className="mb-8 border-pink-300 text-pink-600 hover:bg-pink-50">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-lg"
          >
            <h1 className="text-4xl font-bold mb-6 text-gradient">Terms & Conditions</h1>
            <p className="text-gray-600 mb-8">Last updated: October 27, 2025</p>

            <div className="space-y-8 text-gray-700">
              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">1. Acceptance of Terms</h2>
                <p className="leading-relaxed">
                  By accessing and using Meternica's services, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">2. Service Description</h2>
                <p className="leading-relaxed">
                  Meternica provides professional at-home mother and baby care services, including but not limited to prenatal care, postnatal support, newborn care, lactation guidance, and wellness services. All services are provided by certified and trained caregivers.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">3. Booking and Scheduling</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All bookings must be made through our official website or authorized channels</li>
                  <li>Service availability is subject to caregiver availability in your area</li>
                  <li>We will confirm your booking within 24 hours of submission</li>
                  <li>You may request to reschedule with at least 24 hours notice</li>
                  <li>Emergency bookings may be subject to additional charges</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">4. Payment Terms</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Payment is required at the time of booking or as per agreed payment schedule</li>
                  <li>We accept various payment methods including credit/debit cards and digital wallets</li>
                  <li>All prices are in Indian Rupees (INR) unless otherwise stated</li>
                  <li>Prices are subject to change with prior notice</li>
                  <li>Invoices will be provided for all transactions</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">5. Cancellation Policy</h2>
                <p className="leading-relaxed mb-3">Our cancellation policy is as follows:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Cancellations made 48+ hours before scheduled service: Full refund</li>
                  <li>Cancellations made 24-48 hours before: 50% refund</li>
                  <li>Cancellations made less than 24 hours before: No refund</li>
                  <li>Emergency cancellations will be reviewed on a case-by-case basis</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">6. Service Disclaimer</h2>
                <p className="leading-relaxed mb-3">Please note:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Our caregivers are trained professionals but are not medical doctors</li>
                  <li>Services are complementary to, not a replacement for, medical care</li>
                  <li>Always consult with your healthcare provider for medical advice</li>
                  <li>We are not liable for medical complications arising from pre-existing conditions</li>
                  <li>Emergency medical situations should be directed to appropriate medical facilities</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">7. Client Responsibilities</h2>
                <p className="leading-relaxed mb-3">As a client, you agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate and complete information about your health and needs</li>
                  <li>Maintain a safe and respectful environment for caregivers</li>
                  <li>Inform us of any changes in your condition or requirements</li>
                  <li>Follow the care plan and recommendations provided</li>
                  <li>Treat our caregivers with respect and professionalism</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">8. Confidentiality</h2>
                <p className="leading-relaxed">
                  All personal and medical information shared with Meternica and our caregivers will be kept strictly confidential in accordance with our Privacy Policy and applicable laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">9. Limitation of Liability</h2>
                <p className="leading-relaxed">
                  Meternica shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services. Our total liability shall not exceed the amount paid for the specific service in question.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">10. Intellectual Property</h2>
                <p className="leading-relaxed">
                  All content on our website, including text, graphics, logos, and images, is the property of Meternica and protected by copyright laws. Unauthorized use is prohibited.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">11. Governing Law</h2>
                <p className="leading-relaxed">
                  These Terms and Conditions are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in [Your City].
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">12. Changes to Terms</h2>
                <p className="leading-relaxed">
                  We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting on our website. Continued use of our services constitutes acceptance of modified terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">13. Contact Information</h2>
                <p className="leading-relaxed">
                  For questions about these Terms and Conditions, please contact us:
                </p>
                <div className="mt-4 p-4 bg-pink-50 rounded-lg">
                  <p className="font-semibold">Meternica Care Services</p>
                  <p>Email: support@meternica.com</p>
                  <p>Phone: +91 XXXXX XXXXX</p>
                  <p>Address: [Your Business Address]</p>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default TermsConditionsPage;