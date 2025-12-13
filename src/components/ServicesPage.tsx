import { motion } from 'motion/react';
import { 
  Home, Building2, Factory, CheckCircle, ArrowRight 
} from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import domesticWiringImage from 'figma:asset/825e623baa0377e1ce51c8dc572fbb384e4565e1.png';
import industrialWiringImage from 'figma:asset/0ee121b463cfa025d8c2c1c1950cf5fbfc164592.png';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const mainServices = [
    {
      icon: Home,
      title: 'Domestic Wiring',
      description: 'Complete electrical wiring solutions for homes, ensuring safety and comfort.',
      image: domesticWiringImage,
      features: [
        'New home wiring',
        'Rewiring projects',
        'Circuit installations',
        'Lighting systems',
        'Outlet & switch installation',
        'Electrical panel upgrades',
      ],
      color: 'from-sky-500 via-cyan-500 to-blue-600',
    },
    {
      icon: Building2,
      title: 'Commercial Wiring',
      description: 'Professional wiring services for offices, retail spaces, and commercial properties.',
      image: 'https://images.unsplash.com/photo-1759138884006-0903cf0af1b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZWxlY3RyaWNhbCUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NjA3Mzc3MTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Office building wiring',
        'Retail store electrical',
        'Data center infrastructure',
        'Security system wiring',
        'Emergency lighting',
        'Power distribution systems',
      ],
      color: 'from-violet-500 via-purple-500 to-indigo-600',
    },
    {
      icon: Factory,
      title: 'Industrial Wiring',
      description: 'Heavy-duty electrical wiring systems for industrial and manufacturing facilities.',
      image: industrialWiringImage,
      features: [
        'Industrial facility wiring',
        'Heavy machinery electrical',
        'Motor control wiring',
        'High-voltage systems',
        'Maintenance & upgrades',
        'Safety compliance',
      ],
      color: 'from-amber-500 via-orange-500 to-red-600',
    },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#0f172a] via-[#dc2626]/70 to-[#ea580c]/80 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#fbbf24] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#dc2626] rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
              Our <span className="text-[#fbbf24]">Services</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto">
              Professional wiring solutions for domestic, commercial, and industrial applications
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                }`}
              >
                {/* Image */}
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="relative group rounded-2xl overflow-hidden shadow-2xl">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} mb-4`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h2 className="text-3xl sm:text-4xl text-[#1a1a2e] mb-4">{service.title}</h2>
                  <p className="text-lg text-gray-600 mb-6">{service.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-[#0066cc] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => handleNavigate('contact')}
                    className="bg-gradient-to-r from-[#0066cc] to-[#3b82f6] hover:from-[#0052a3] hover:to-[#2563eb] text-white shadow-lg"
                  >
                    Get a Quote
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-gradient-to-br from-[#0f172a] via-[#dc2626]/70 to-[#ea580c]/80 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl mb-4">
              Why Choose Our <span className="text-[#fbbf24]">Services</span>
            </h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              We go above and beyond to ensure your complete satisfaction
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Professionals',
                desc: 'All our electricians are fully competent, and continuously trained',
              },
              {
                title: 'Quality Materials',
                desc: 'We use only premium-grade materials and equipment for lasting results',
              },
              {
                title: 'Transparent Pricing',
                desc: 'Upfront quotes with no hidden fees or surprise charges',
              },
              {
                title: 'Safety Focused',
                desc: 'Strict adherence to safety protocols and electrical codes',
              },
              {
                title: 'Warranty Backed',
                desc: 'Comprehensive warranties on all our work and installations',
              },
              {
                title: 'Customer Support',
                desc: 'Dedicated support team available to assist you anytime',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all"
              >
                <div className="bg-[#fbbf24] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-[#1a1a2e]" />
                </div>
                <h3 className="mb-2">{item.title}</h3>
                <p className="text-sm text-blue-100">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl text-[#1a1a2e] mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Contact us today for a free consultation and quote. Our team is ready to help with your electrical needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => handleNavigate('contact')}
                className="bg-gradient-to-r from-[#0066cc] to-[#3b82f6] hover:from-[#0052a3] hover:to-[#2563eb] text-white px-8 py-6 text-lg shadow-lg"
              >
                Request a Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                className="border-2 border-[#0066cc] text-[#0066cc] hover:bg-[#0066cc] hover:text-white px-8 py-6 text-lg"
              >
                Call: 0240159563
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
