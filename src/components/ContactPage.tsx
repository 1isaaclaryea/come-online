import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner@2.0.3";
import emailjs from "@emailjs/browser";
import { Helmet } from 'react-helmet-async';
import { useLocation } from "react-router-dom";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // EmailJS Configuration
      // To set up EmailJS:
      // 1. Go to https://www.emailjs.com/ and create a free account
      // 2. Add an email service (Gmail, Outlook, etc.)
      // 3. Create an email template with variables: {{from_name}}, {{from_email}}, {{phone}}, {{service}}, {{message}}
      // 4. Get your Public Key from Account > General
      // 5. Replace the values below with your actual keys

      const SERVICE_ID = "service_5dte84e"; // e.g., 'service_abc123'
      const TEMPLATE_ID = "template_uusmstn"; // e.g., 'template_xyz789'
      const PUBLIC_KEY = "JPtIb3IPx4lfXjFLe"; // e.g., 'abcdef123456'

      // Send email using EmailJS
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
          to_email: "comeonlinegh@gmail.com", // Your email to receive messages
        },
        PUBLIC_KEY,
      );

      toast.success("Thank you! We will contact you shortly.", {
        description: "Your message has been sent successfully.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("Failed to send message", {
        description:
          "Please try calling us directly or sending a WhatsApp message.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "24/7 Hotline",
      details: ["0240159563"],
      link: "tel:0240159563",
      color: "from-sky-500 via-cyan-500 to-blue-500",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [
        "comeonlinegh@gmail.com",
      ],
      link: "mailto:comeonlinegh@gmail.com",
      color: "from-violet-500 via-purple-500 to-indigo-500",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon-Fri: 7am - 8pm", "Sat-Sun: 8am - 6pm"],
      color: "from-amber-500 via-orange-500 to-red-500",
    },
    {
      icon: MessageSquare,
      title: "WhatsApp",
      details: ["Chat with us", "0240159563"],
      link: "https://wa.me/233240159563",
      color: "from-emerald-500 via-green-500 to-teal-500",
    },
  ];

  const locations = [
    {
      name: "Main Branch",
      address: "BV46 Zipline ST",
      city: "WS-632-9170",
      phone: "0240159563",
      hours: "Mon-Fri: 7am-8pm",
      isHeadquarters: true,
      mapQuery: "Zipline+Assakae",
    },
    {
      name: "2nd Branch",
      address: "BW751 TEQUILA ST",
      city: "WS-633-8335",
      phone: "0240159563",
      hours: "Mon-Sat: 8am-7pm",
      isHeadquarters: false,
      mapQuery: "4.928649,-1.797386",
    },
    {
      name: "3rd Branch",
      address: "BV414",
      city: "WS-632-5798",
      phone: "0240159563",
      hours: "Mon-Sat: 8am-7pm",
      isHeadquarters: false,
      mapQuery: "4.935876,-1.798660",
    },
  ];

  const services = [
    "Domestic Wiring",
    "Commercial Wiring",
    "Industrial Wiring",
  ];

  return (
    <div className="min-h-screen pt-20">
      <Helmet>
        <title>Contact Us | Come Online Electricals</title>
        <meta name="description" content="Get in touch with our expert team for electrical services, quotes, and consultations. We're available 24/7." />
      </Helmet>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#dc2626] via-[#ea580c] to-[#f97316] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#f97316] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#fbbf24] rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
              Get in{" "}
              <span className="text-[#fbbf24]">Touch</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto">
              We're here to help with all your electrical needs.
              Reach out to us and we'll respond promptly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="p-6 rounded-2xl bg-white/60 backdrop-blur-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 h-full">
                  <div
                    className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${info.color} mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-[#1a1a2e] mb-3">
                    {info.title}
                  </h3>
                  <div className="space-y-1">
                    {info.details.map((detail, i) =>
                      info.link ? (
                        <a
                          key={i}
                          href={info.link}
                          className="block text-sm text-gray-600 hover:text-[#0066cc] transition-colors"
                        >
                          {detail}
                        </a>
                      ) : (
                        <p
                          key={i}
                          className="text-sm text-gray-600"
                        >
                          {detail}
                        </p>
                      ),
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact Form & Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/60 backdrop-blur-lg border border-gray-200/50 rounded-2xl p-8 shadow-xl"
            >
              <h2 className="text-2xl sm:text-3xl text-[#0f172a] mb-6">
                Send us a{" "}
                <span className="bg-gradient-to-r from-[#dc2626] to-[#f97316] bg-clip-text text-transparent">
                  Message
                </span>
              </h2>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[#1a1a2e] mb-2"
                  >
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="bg-white border-gray-300"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[#1a1a2e] mb-2"
                    >
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="bg-white border-gray-300"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[#1a1a2e] mb-2"
                    >
                      Phone Number *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0240159563"
                      className="bg-white border-gray-300"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-[#1a1a2e] mb-2"
                  >
                    Service Needed *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066cc]"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[#1a1a2e] mb-2"
                  >
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project or inquiry..."
                    rows={5}
                    className="bg-white border-gray-300 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#dc2626] to-[#f97316] hover:from-[#b91c1c] hover:to-[#ea580c] text-white py-6 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-xl relative group"
            >
              <a
                href="https://www.google.com/maps/search/?api=1&query=Zipline+Assakae"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full h-full min-h-[500px] relative cursor-pointer"
              >
                {/* Text overlay */}
                <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-[#0f172a]/80 to-transparent p-8 text-center">
                  <MapPin className="w-12 h-12 mx-auto mb-3 text-white" />
                  <h3 className="text-2xl text-white mb-2">
                    Find Us Here
                  </h3>
                  <p className="text-white/90 text-sm">
                    Click to open in Google Maps
                  </p>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#dc2626]/0 group-hover:bg-[#dc2626]/10 transition-all duration-300 z-[5] flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full">
                    <p className="text-[#0f172a]">
                      Open in Google Maps
                    </p>
                  </div>
                </div>

                {/* Google Map iframe */}
                <iframe
                  src="https://www.google.com/maps?q=Zipline+Assakae&output=embed"
                  width="100%"
                  height="500"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[500px] pointer-events-none"
                  title="Come Online Electricals Location"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl text-[#0f172a] mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-[#dc2626] to-[#f97316] bg-clip-text text-transparent">
                Locations
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Multiple convenient locations to serve you better
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((location, index) => (
              <motion.div
                key={location.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {location.isHeadquarters && (
                  <div className="absolute -top-3 -right-3 z-10">
                    <div className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a] px-3 py-1 rounded-full text-xs shadow-lg">
                      Headquarters
                    </div>
                  </div>
                )}

                <div className="p-6 rounded-2xl bg-white/60 backdrop-blur-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="bg-gradient-to-br from-[#dc2626] to-[#f97316] p-3 rounded-xl inline-flex mb-4">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-[#0f172a] mb-4">
                    {location.name}
                  </h3>

                  <div className="space-y-3 text-sm text-gray-600">
                    <div>
                      <p>{location.address}</p>
                      <p>{location.city}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#dc2626]" />
                      <a
                        href={`tel:${location.phone}`}
                        className="hover:text-[#dc2626] transition-colors"
                      >
                        {location.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#dc2626]" />
                      <span>{location.hours}</span>
                    </div>
                  </div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${location.mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      className="w-full mt-6 border-[#dc2626] text-[#dc2626] hover:bg-gradient-to-r hover:from-[#dc2626] hover:to-[#f97316] hover:text-white hover:border-transparent"
                    >
                      Get Directions
                    </Button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-20 bg-gradient-to-br from-[#dc2626] via-[#ea580c] to-[#f97316] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full inline-flex mb-6">
              <Phone className="w-8 h-8 animate-pulse" />
            </div>

            <h2 className="text-3xl sm:text-4xl mb-4">
              Need Emergency Service?
            </h2>
            <p className="text-lg text-red-100 mb-8">
              We're available 24/7 for electrical emergencies.
              Don't wait - call us now!
            </p>

            <a href="tel:0240159563">
              <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-6 text-lg shadow-2xl">
                Call Emergency Line: 0240159563
              </Button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}