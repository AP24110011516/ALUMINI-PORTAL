import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Map, Marker, Popup } from '@/components/ui/map';
import { MapPin, Phone, Mail, ExternalLink, Navigation } from 'lucide-react';

const CampusMapSection = () => {
  const mapRef = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const srmCoordinates = [16.4936, 80.5027];

  return (
    <section ref={containerRef} className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-poppins">Visit Our Campus</h2>
          <div className="w-20 h-1 bg-srm-blue mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Experience the vibrant academic environment and world-class infrastructure at SRM University-AP.
          </p>
        </motion.div>

        {/* Map and Card Container */}
        <div className="flex flex-col lg:flex-row gap-8 items-stretch h-[600px] lg:h-[500px]">
          
          {/* Map Area */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full h-[300px] lg:h-full rounded-3xl overflow-hidden shadow-xl border border-white/50 relative z-0"
          >
            <Map center={srmCoordinates} zoom={16} ref={mapRef}>
              <Marker position={srmCoordinates}>
                <Popup>
                  <div className="text-center font-poppins">
                    <strong className="block text-srm-blue text-sm">SRM University-AP</strong>
                    <span className="text-xs text-gray-600">Andhra Pradesh</span>
                  </div>
                </Popup>
              </Marker>
            </Map>
          </motion.div>

          {/* Contact Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full lg:w-[400px] shrink-0"
          >
            <div className="h-full bg-white/80 backdrop-blur-xl border border-white rounded-3xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex flex-col relative overflow-hidden group">
              {/* Decorative element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-srm-blue/5 rounded-bl-full -z-10 transition-transform group-hover:scale-110 duration-500"></div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-6 font-poppins">Contact Info</h3>
              
              <div className="space-y-6 flex-1">
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-2xl bg-blue-50 text-srm-blue">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      SRM University-AP<br/>
                      Neerukonda, Mangalagiri Mandal,<br/>
                      Guntur District,<br/>
                      Andhra Pradesh – 522240, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-2xl bg-blue-50 text-srm-blue">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                    <p className="text-gray-600 text-sm">
                      +91-863-2343000
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-2xl bg-blue-50 text-srm-blue">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                    <a href="mailto:alumni.relations@srmap.edu.in" className="text-gray-600 text-sm hover:text-srm-blue transition-colors">
                      alumni.relations@srmap.edu.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3">
                <a 
                  href="https://www.google.com/maps?q=16.4936,80.5027" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-srm-blue text-white font-semibold rounded-xl hover:bg-blue-800 transition-all hover:shadow-lg hover:-translate-y-0.5"
                >
                  <Navigation size={18} />
                  Get Directions
                </a>
                <button 
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-gray-50 text-gray-800 font-semibold rounded-xl border border-gray-200 hover:bg-gray-100 transition-all hover:-translate-y-0.5"
                >
                  <ExternalLink size={18} />
                  Contact Alumni Office
                </button>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CampusMapSection;
