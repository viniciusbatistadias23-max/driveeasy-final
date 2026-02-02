'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Car, 
  CheckCircle, 
  Star, 
  MapPin, 
  Clock, 
  Shield,
  Users,
  DollarSign,
  Award,
  ArrowRight,
  Play
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const LandingPage: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  const features = [
    {
      icon: CheckCircle,
      title: 'Verified Instructors',
      description: 'All instructors are background-checked, certified, and insured',
      color: 'text-green-600'
    },
    {
      icon: MapPin,
      title: 'Local & Convenient',
      description: 'Find instructors in your neighborhood with flexible scheduling',
      color: 'text-blue-600'
    },
    {
      icon: DollarSign,
      title: 'Transparent Pricing',
      description: 'Clear hourly rates with no hidden fees or surprises',
      color: 'text-yellow-600'
    },
    {
      icon: Shield,
      title: 'Safe Learning',
      description: 'Dual-controlled vehicles and comprehensive insurance coverage',
      color: 'text-red-600'
    }
  ];
  
  const stats = [
    { value: '10,000+', label: 'Students Taught' },
    { value: '500+', label: 'Expert Instructors' },
    { value: '4.9/5', label: 'Average Rating' },
    { value: '98%', label: 'Pass Rate' }
  ];
  
  const howItWorks = [
    {
      step: 1,
      title: 'Search & Compare',
      description: 'Browse verified instructors in your area, compare rates, and read reviews'
    },
    {
      step: 2,
      title: 'Book & Pay',
      description: 'Select your lesson type, schedule a time that works for you, and pay securely'
    },
    {
      step: 3,
      title: 'Learn & Drive',
      description: 'Meet your instructor, get behind the wheel, and start your driving journey'
    },
    {
      step: 4,
      title: 'Succeed & Grow',
      description: 'Gain confidence, pass your test, and become a safe, skilled driver'
    }
  ];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };
  
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-driveeasy-navy to-blue-900 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge className="mb-6 bg-driveeasy-yellow text-driveeasy-navy hover:bg-driveeasy-yellow">
              🎓 Premium Driving Education
            </Badge>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Learn to Drive with
              <span className="text-driveeasy-yellow"> Confidence</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Connect with expert driving instructors in your area. 
              Personalized lessons, flexible scheduling, and proven results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/auth">
                  <Button size="lg" className="bg-driveeasy-yellow text-driveeasy-navy hover:bg-yellow-400 text-lg px-8 py-6 h-auto font-semibold">
                    Get Started as Student
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/auth">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-driveeasy-navy text-lg px-8 py-6 h-auto font-semibold">
                    Become an Instructor
                    <Users className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
            </div>
            
            <div className="flex items-center justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>No commitment</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Free cancellation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Best price guarantee</span>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-driveeasy-yellow rounded-full opacity-20 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-400 rounded-full opacity-20 animate-pulse" />
      </section>
      
      {/* Stats Section */}
      <section className="py-16 bg-driveeasy-navy text-white">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-driveeasy-yellow mb-2">
                  {stat.value}
                </div>
                <div className="text-blue-200">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-driveeasy-navy mb-4">
              Why Choose DriveEasy?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're revolutionizing driving education with technology, trust, and exceptional instruction.
            </p>
          </motion.div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group"
                >
                  <Card className="h-full p-6 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-0">
                      <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4 group-hover:bg-driveeasy-yellow transition-colors`}>
                        <Icon className={`h-6 w-6 ${feature.color} group-hover:text-driveeasy-navy`} />
                      </div>
                      <h3 className="text-xl font-semibold text-driveeasy-navy mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
      
      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-driveeasy-navy mb-4">
              How DriveEasy Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get behind the wheel in four simple steps
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-driveeasy-navy text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-driveeasy-navy mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
                
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full">
                    <div className="flex items-center justify-center">
                      <ArrowRight className="h-6 w-6 text-driveeasy-yellow" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-driveeasy-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Driving Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of students who've gained confidence and freedom through DriveEasy.
            </p>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/auth">
                <Button size="lg" className="bg-driveeasy-yellow text-driveeasy-navy hover:bg-yellow-400 text-lg px-8 py-6 h-auto font-semibold">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};