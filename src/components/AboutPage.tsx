import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Target, Eye, Heart, Award, Users, TrendingUp, Shield, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import galleryImage1 from 'figma:asset/70359574b0f322060e55bdfec27f4753077a5dc1.png';
import galleryImage2 from 'figma:asset/c5843a4e831acff3d0b3164b263f9591c836a163.png';
import galleryImage3 from 'figma:asset/a372e7d9f621b2c55a96236e1ac65dbc82c0ed41.png';
import galleryImage4 from 'figma:asset/825e623baa0377e1ce51c8dc572fbb384e4565e1.png';
import galleryImage5 from 'figma:asset/bce8aa552f18375b6729413f59b38e163f23bc4b.png';

export function AboutPage() {
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const galleryImages = [galleryImage1, galleryImage2, galleryImage3, galleryImage4, galleryImage5];

  // Auto-advance gallery images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGalleryIndex((prevIndex) => (prevIndex + 1) % galleryImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [galleryImages.length]);

  const values = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'We prioritize safety in every project, following strict standards and protocols.',
      color: 'from-sky-500 via-cyan-500 to-blue-500',
    },
    {
      icon: Heart,
      title: 'Customer Focused',
      description: 'Your satisfaction drives everything we do. We listen, understand, and deliver.',
      color: 'from-rose-500 via-pink-500 to-fuchsia-500',
    },
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'We never compromise on quality, using premium materials and expert craftsmanship.',
      color: 'from-amber-500 via-orange-500 to-red-500',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Staying ahead with the latest technology and industry best practices.',
      color: 'from-violet-500 via-purple-500 to-indigo-500',
    },
  ];

  const stats = [
    { icon: Users, number: '5+', label: 'Team Members' },
    { icon: Award, number: '5+', label: 'Years of Excellence' },
    { icon: TrendingUp, number: '15+', label: 'Completed Projects' },
    { icon: Shield, number: '100%', label: 'Safety Record' },
  ];

  return (
    <div className="min-h-screen pt-20">
      <Helmet>
        <title>About Us | Come Online Electricals</title>
        <meta name="description" content="Learn about our mission, vision, and values. Serving Ghana with professional electrical services since 2019." />
      </Helmet>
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
              About <span className="text-[#fbbf24]">Come Online Electricals</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto">
              Empowering communities with safe, reliable, and innovative electrical solutions since 2019
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjA3MzczNDd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Company building"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl text-[#1a1a2e] mb-6">
                Our <span className="text-[#0066cc]">Story</span>
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 2019, Come Online Electricals began with a simple mission: to provide 
                  exceptional electrical services that prioritize safety, quality, and customer satisfaction. 
                  What started as a small team of dedicated electricians has grown into a trusted local 
                  electrical service provider.
                </p>
                <p>
                  As a startup, we're committed to delivering innovative and efficient solutions to our clients. 
                  Our team of experts is dedicated to staying ahead of industry trends and best practices.
                </p>
                <p>
                  We're proud to serve the community with a dedicated team of 5+ professionals, 
                  offering comprehensive electrical solutions including traditional services and cutting-edge 
                  renewable energy installations.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200"
                  >
                    <stat.icon className="w-8 h-8 text-[#0066cc] mb-2" />
                    <div className="text-2xl text-[#1a1a2e] mb-1">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white/60 backdrop-blur-lg border border-gray-200/50 shadow-xl"
            >
              <div className="bg-gradient-to-br from-[#0066cc] to-[#3b82f6] p-4 rounded-xl inline-flex mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl text-[#1a1a2e] mb-4">Our Mission</h2>
              <p className="text-gray-600">
                To deliver safe, reliable, and innovative electrical solutions that exceed customer 
                expectations while contributing to sustainable energy practices. We are committed to 
                maintaining the highest standards of professionalism, craftsmanship, and customer service 
                in everything we do.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-white/60 backdrop-blur-lg border border-gray-200/50 shadow-xl"
            >
              <div className="bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] p-4 rounded-xl inline-flex mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl text-[#1a1a2e] mb-4">Our Vision</h2>
              <p className="text-gray-600">
                To be the leading electrical service provider recognized for excellence, innovation, and 
                sustainability. We envision a future where every home and business has access to safe, 
                efficient, and environmentally responsible electrical solutions, powered by cutting-edge 
                technology and delivered by passionate professionals.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1a1a2e] mb-4">
              Our Core <span className="text-[#0066cc]">Values</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl p-6 bg-white/40 backdrop-blur-lg border border-gray-200/50 hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${value.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-[#1a1a2e] mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1a1a2e] mb-4">
              <span className="text-[#0066cc]">Gallery</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dedicated professionals committed to delivering excellence in every project
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px] lg:h-[600px]"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={currentGalleryIndex}
                src={galleryImages[currentGalleryIndex]}
                alt="Electrical installation and wiring work"
                className="w-full h-full object-cover absolute inset-0"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
