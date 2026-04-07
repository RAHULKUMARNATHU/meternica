import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PrivacyPolicyPage = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - Meternica</title>
        <meta name="description" content="Read Meternica's privacy policy to understand how we collect, use, and protect your personal information." />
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
            <h1 className="text-4xl font-bold mb-6 text-gradient">Privacy Policy</h1>
            <p className="text-gray-600 mb-8">Last updated: October 27, 2025</p>

            <div className="space-y-8 text-gray-700">
              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">1. Introduction</h2>
                <p className="leading-relaxed">
                  At Meternica, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mother and baby care services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">2. Information We Collect</h2>
                <p className="leading-relaxed mb-3">We collect information that you provide directly to us, including:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Personal identification information (name, email address, phone number, address)</li>
                  <li>Medical and health information relevant to care services</li>
                  <li>Payment and billing information</li>
                  <li>Service preferences and booking details</li>
                  <li>Communication records and feedback</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">3. How We Use Your Information</h2>
                <p className="leading-relaxed mb-3">We use the collected information for:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Providing and managing care services</li>
                  <li>Scheduling appointments and coordinating caregivers</li>
                  <li>Processing payments and maintaining billing records</li>
                  <li>Communicating with you about services and updates</li>
                  <li>Improving our services and customer experience</li>
                  <li>Complying with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">4. Data Security</h2>
                <p className="leading-relaxed">
                  We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">5. Information Sharing</h2>
                <p className="leading-relaxed mb-3">We may share your information with:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Certified caregivers assigned to your care</li>
                  <li>Healthcare professionals involved in your care plan</li>
                  <li>Service providers who assist in our operations</li>
                  <li>Legal authorities when required by law</li>
                </ul>
                <p className="leading-relaxed mt-3">
                  We do not sell your personal information to third parties.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">6. Cookies and Tracking</h2>
                <p className="leading-relaxed">
                  Our website uses cookies and similar tracking technologies to enhance user experience, analyze site usage, and assist in our marketing efforts. You can control cookie preferences through your browser settings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">7. Your Rights</h2>
                <p className="leading-relaxed mb-3">You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access your personal information</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your information</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Withdraw consent for data processing</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">8. Children's Privacy</h2>
                <p className="leading-relaxed">
                  While we provide care services for infants and children, our services are directed to adults. We do not knowingly collect personal information from children under 18 without parental consent.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">9. Changes to This Policy</h2>
                <p className="leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">10. Contact Us</h2>
                <p className="leading-relaxed">
                  If you have any questions about this Privacy Policy or our data practices, please contact us at:
                </p>
                <div className="mt-4 p-4 bg-pink-50 rounded-lg">
                  <p className="font-semibold">Meternica Care Services</p>
                  <p>Email: privacy@meternica.com</p>
                  <p>Phone: +91 XXXXX XXXXX</p>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;