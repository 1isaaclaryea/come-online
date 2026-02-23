import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Zap,
  Shield,
  Clock,
  Award,
  CheckCircle,
  Star,
  MapPin,
  ArrowRight,
  Phone,
} from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import heroBackground1 from "figma:asset/232b71964f48f9838fbb5d1245136439d9c049d0.png";
import heroBackground2 from "figma:asset/8a638f9016ac95cbcc5285bae69c44e9497b075a.png";
import { Helmet } from 'react-helmet-async';
import { BlogSection } from './SEO/BlogSection';
import { useNavigate } from "react-router-dom";

interface NavigateOptions {
  section?: string;
}

export function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const backgroundImages = [heroBackground1, heroBackground2];

  // Auto-advance background images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) =>
          (prevIndex + 1) % backgroundImages.length,
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  const navigate = useNavigate();

  const handleNavigate = (page: string, options?: NavigateOptions) => {
    const hash = options?.section ? `#${options.section}` : "";
    navigate(`/${page}${hash}`);

    if (!options?.section) {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 0);
    }
  };

  const services = [
    {
      slug: "domestic",
      icon: Zap,
      title: "Domestic Wiring",
      description:
        "Complete electrical wiring solutions for homes, ensuring safety and reliability.",
      color: "from-sky-500 to-cyan-500",
    },
    {
      slug: "commercial",
      icon: Shield,
      title: "Commercial Wiring",
      description:
        "Professional wiring services for offices, retail spaces, and commercial properties.",
      color: "from-orange-500 to-amber-500",
    },
    {
      slug: "industrial",
      icon: Award,
      title: "Industrial Wiring",
      description:
        "Heavy-duty electrical wiring systems for industrial and manufacturing facilities.",
      color: "from-purple-500 to-indigo-500",
    },
  ];

  const handleServiceNavigate = (slug: string) => {
    handleNavigate("services", { section: slug });
  };

  const handleQuoteNavigate = () => {
    handleNavigate("contact", { section: "quote-form" });
  };

  const handleCardKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    slug: string,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleServiceNavigate(slug);
    }
  };

  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description:
        "We prioritize safety in every project, following strict electrical codes and industry best practices to protect you and your property.",
    },
    {
      icon: CheckCircle,
      title: "Quality Work",
      description:
        "Our commitment to excellence ensures that every installation and repair meets the highest standards of quality and reliability.",
    },
    {
      icon: Clock,
      title: "Reliability",
      description:
        "We show up on time, complete projects as promised, and are available 24/7 for emergency electrical services.",
    },
    {
      icon: Award,
      title: "Integrity",
      description:
        "Honest pricing, transparent communication, and ethical business practices are at the core of everything we do.",
    },
    {
      icon: Star,
      title: "Customer Focus",
      description:
        "Your satisfaction is our priority. We listen to your needs and deliver solutions tailored to your specific requirements.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description:
        "We stay current with the latest electrical technologies and methods to provide you with modern, efficient solutions.",
    },
  ];

  const locations = [
    {
      city: "Main Branch",
      address: "BV46 Zipline ST WS-632-9170",
      mapQuery: "Zipline+Assakae",
    },
    {
      city: "2nd Branch",
      address: "BW751 TEQUILA ST WS-633-8335",
      mapQuery: "4.928649,-1.797386",
    },
    {
      city: "3rd Branch",
      address: "BV414 WS-632-5798",
      mapQuery: "4.935876,-1.798660",
    },
  ];

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Come Online Electricals | Professional Electrical Services</title>
        <meta name="description" content="Professional electrical solutions for residential, commercial, and industrial needs. Licensed electricians serving Ghana since 2019." />
      </Helmet>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Carousel */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.img
              key={currentImageIndex}
              src={backgroundImages[currentImageIndex]}
              alt="Electrical equipment and installations"
              className="w-full h-full object-cover absolute inset-0"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/65"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white max-w-4xl text-center"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
                Powering Your World with{" "}
                <span className="bg-gradient-to-r from-[#fbbf24] to-[#f97316] bg-clip-text text-transparent">
                  Excellence
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-200 mb-8 mx-auto max-w-2xl">
                Professional electrical solutions for
                residential, commercial, and industrial needs.
                Your safety and satisfaction are our top
                priorities.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleQuoteNavigate}
                  className="bg-gradient-to-r from-[#f97316] to-[#fbbf24] hover:from-[#ea580c] hover:to-[#f59e0b] text-white px-8 py-6 text-lg shadow-2xl hover:shadow-[#f97316]/50 transition-all duration-300"
                >
                  Get Free Quote
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  onClick={() => handleNavigate("services")}
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-[#dc2626] px-8 py-6 text-lg backdrop-blur-sm bg-white/10"
                >
                  Our Services
                </Button>
              </div>

              {/* Quick Contact */}
              <div className="relative flex items-center justify-center gap-4 mt-8 p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 max-w-md mx-auto">
                <div className="absolute left-4 bg-gradient-to-br from-[#f97316] to-[#fbbf24] p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">
                    24/7 Emergency Hotline
                  </p>
                  <a
                    href="tel:0240159563"
                    className="text-xl hover:text-[#fbbf24] transition-colors"
                  >
                    0240159563
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-[#fffbf5] to-[#fef7ed]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#0f172a] mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-[#dc2626] to-[#f97316] bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive electrical solutions tailored to
              your needs
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl p-6 bg-white/40 backdrop-blur-lg border border-gray-200/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/60"
                role="button"
                tabIndex={0}
                onClick={() => handleServiceNavigate(service.slug)}
                onKeyDown={(event) => handleCardKeyDown(event, service.slug)}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                ></div>

                <div
                  className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-[#0f172a] mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {service.description}
                </p>

                <Button
                  variant="link"
                  onClick={() => handleServiceNavigate(service.slug)}
                  className="group-hover:gap-2 flex items-center gap-1 transition-all text-sm p-0 h-auto"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-[#dc2626] via-[#ea580c] to-[#f97316] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#f97316] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#fbbf24] rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Why Choose{" "}
              <span className="text-[#fbbf24]">
                Come Online Electricals
              </span>
            </h2>
            <p className="text-lg text-sky-100 max-w-2xl mx-auto">
              We deliver excellence through expertise,
              reliability, and customer satisfaction
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Licensed & Insured",
                desc: "Fully certified and insured for your peace of mind",
              },
              {
                icon: Clock,
                title: "24/7 Availability",
                desc: "Round-the-clock emergency services",
              },
              {
                icon: Award,
                title: "Expert Team",
                desc: "Highly trained and experienced electricians",
              },
              {
                icon: CheckCircle,
                title: "Quality Guaranteed",
                desc: "We stand behind our work with warranties",
              },
              {
                icon: Star,
                title: "Customer Satisfaction",
                desc: "Rated 4.9/5 by over 1000 customers",
              },
              {
                icon: Zap,
                title: "Latest Technology",
                desc: "Using modern tools and techniques",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="bg-gradient-to-br from-[#f97316] to-[#fbbf24] p-3 rounded-lg">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="mb-2">{item.title}</h3>
                  <p className="text-sm text-sky-100">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-12 bg-gradient-to-b from-[#fef7ed] to-[#fffbf5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#0f172a] mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-[#dc2626] to-[#f97316] bg-clip-text text-transparent">
                Values
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 5000,
              }),
            ]}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {values.map((value, index) => (
                <CarouselItem key={value.title}>
                  <div className="px-4 py-8">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.7,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="relative min-h-[350px] flex flex-col items-center justify-center text-center"
                    >
                      {/* Icon with subtle animations */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          duration: 0.5,
                          ease: "backOut",
                        }}
                        className="mb-8"
                      >
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="relative"
                        >
                          {/* Subtle glow effect */}
                          <motion.div
                            animate={{
                              opacity: [0.5, 0.8, 0.5],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            className="absolute inset-0 bg-gradient-to-br from-[#dc2626] via-[#ea580c] to-[#f97316] rounded-2xl blur-xl opacity-40"
                          />

                          <div className="relative bg-gradient-to-br from-[#dc2626] via-[#ea580c] to-[#f97316] p-5 rounded-2xl">
                            <value.icon className="w-12 h-12 text-white" />
                          </div>
                        </motion.div>
                      </motion.div>

                      {/* Title with elegant entrance */}
                      <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.2,
                          duration: 0.6,
                          ease: "easeOut",
                        }}
                        className="text-[#0f172a] mb-6 text-3xl sm:text-4xl"
                      >
                        {value.title}
                      </motion.h3>

                      {/* Description with fade */}
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                          delay: 0.4,
                          duration: 0.8,
                          ease: "easeOut",
                        }}
                        className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-2xl px-4"
                      >
                        {value.description}
                      </motion.p>

                      {/* Decorative line under title */}
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "80px" }}
                        transition={{
                          delay: 0.5,
                          duration: 0.6,
                          ease: "easeOut",
                        }}
                        className="absolute left-1/2 -translate-x-1/2 top-32 h-0.5 bg-gradient-to-r from-[#dc2626] to-[#f97316]"
                      />
                    </motion.div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Minimalist navigation buttons */}
            <CarouselPrevious className="border border-gray-300 text-gray-600 hover:border-[#dc2626] hover:text-[#dc2626] hover:scale-105 transition-all duration-300 -left-4 lg:-left-16 w-10 h-10 bg-white/80 backdrop-blur-sm" />
            <CarouselNext className="border border-gray-300 text-gray-600 hover:border-[#dc2626] hover:text-[#dc2626] hover:scale-105 transition-all duration-300 -right-4 lg:-right-16 w-10 h-10 bg-white/80 backdrop-blur-sm" />
          </Carousel>
        </div>
      </section>

      {/* Locations Preview */}
      <section className="py-20 bg-[#fffbf5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#0f172a] mb-4">
              Find Us
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Visit any of our three locations for expert
              electrical services
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {locations.map((location, index) => (
              <motion.div
                key={location.city}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="bg-gradient-to-br from-[#dc2626] to-[#f97316] p-3 rounded-lg inline-flex mb-4 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-[#0f172a] mb-2">
                  {location.city}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {location.address}
                </p>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${location.mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    className="w-full border-2 border-[#dc2626] text-[#dc2626] hover:bg-gradient-to-r hover:from-[#dc2626] hover:to-[#f97316] hover:text-white hover:border-transparent"
                  >
                    Get Directions
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button
              onClick={() => handleNavigate("contact")}
              variant="outline"
              className="border-2 border-[#dc2626] text-[#dc2626] hover:bg-gradient-to-r hover:from-[#dc2626] hover:to-[#f97316] hover:text-white hover:border-transparent"
            >
              Contact Us
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0f172a] via-[#dc2626]/80 to-[#ea580c] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#fbbf24] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#dc2626] rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6">
              Ready to Power Up Your Project?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Get in touch with our expert team today for a free
              consultation and quote
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleQuoteNavigate}
                className="bg-gradient-to-r from-[#f97316] to-[#fbbf24] hover:from-[#ea580c] hover:to-[#f59e0b] text-white px-8 py-6 text-lg shadow-2xl"
              >
                Get Free Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-[#dc2626] px-8 py-6 text-lg backdrop-blur-sm bg-white/10"
              >
                Call Now: 0240159563
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}