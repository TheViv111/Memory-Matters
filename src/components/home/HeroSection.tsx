import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Users, Award, ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-white via-medical-beige/30 to-medical-teal/5 overflow-hidden">
      {/* Professional Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-12 gap-8 h-full">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="relative">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4">
                  <div className="w-full h-0.5 bg-medical-teal"></div>
                  <div className="w-0.5 h-full bg-medical-teal absolute top-0 left-1/2 transform -translate-x-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Elegant gradients */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-medical-teal/5 to-medical-deep-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-medical-orange/5 to-medical-teal/5 rounded-full blur-2xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-24 pb-16 min-h-screen flex items-center">
        {/* Responsive Grid: Photo on LEFT & Text on RIGHT on laptop; Photo on TOP & Text BELOW on phone */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          
          {/* Photograph Column - Left on laptop (order-1 lg:order-1), Top on phone */}
          <div className="lg:col-span-5 order-1 lg:order-1 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Subtle decorative glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-medical-teal to-medical-deep-blue rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>

              <div className="relative bg-gradient-to-br from-white via-slate-50 to-blue-50 p-6 sm:p-8 rounded-3xl shadow-2xl border border-medical-teal/20 backdrop-blur-sm">
                <div className="text-center">
                  <div className="w-52 h-52 sm:w-60 sm:h-60 mx-auto mb-6 rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-100">
                    <img
                      src="/images/76dc60d7-260b-44ed-8802-e008f6b9a2dd.png"
                      alt="Dr. Soumya Hegde"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-medical-charcoal mb-1">
                    Dr. Soumya Hegde
                  </h3>
                  <p className="font-inter text-medical-teal font-medium text-sm sm:text-base">
                    Geriatric Psychiatrist
                  </p>
                  <div className="w-16 h-0.5 bg-gradient-to-r from-medical-teal to-medical-orange mx-auto my-5"></div>
                </div>

                {/* 2 Mini-Cards / Badges */}
                <div className="grid grid-cols-2 gap-3.5 text-center">
                  <div className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl border border-medical-teal/15 shadow-sm hover:shadow-md transition-all duration-300">
                    <Users className="w-6 h-6 text-medical-teal mx-auto mb-2" />
                    <p className="text-2xl font-bold text-medical-orange font-playfair">20+</p>
                    <p className="text-xs text-gray-600 font-inter font-medium">Years Experience</p>
                  </div>
                  <div className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl border border-medical-teal/15 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-center items-center">
                    <Award className="w-6 h-6 text-medical-teal mx-auto mb-2" />
                    <p className="text-base font-bold text-medical-teal font-playfair leading-snug">Board Certified</p>
                    <p className="text-xs text-gray-600 font-inter font-medium mt-0.5">Geriatric Psychiatrist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content Column - Right on laptop (order-2 lg:order-2), Below on phone */}
          <div className="lg:col-span-7 order-2 lg:order-2 animate-fade-in">
            {/* Professional Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full mb-6 shadow-md border border-medical-teal/20">
              <Users className="w-4 h-4 text-medical-teal mr-2" />
              <span className="text-medical-teal font-inter text-xs sm:text-sm font-medium">
                Geriatric Psychiatry & Memory Care
              </span>
            </div>

            {/* Title */}
            <h1 className="font-playfair text-3xl sm:text-5xl lg:text-5xl xl:text-6xl text-medical-charcoal mb-5 leading-tight font-bold">
              Specialized Mental Health & Memory Care for Older Adults
            </h1>

            {/* Subtitle / Tagline - Aesthetic serif font sized to fit comfortably in one line */}
            <div className="w-24 h-1 bg-gradient-to-r from-medical-teal to-medical-orange mb-5 rounded-full shadow-sm"></div>

            <p className="font-playfair text-sm sm:text-base lg:text-[1.05rem] text-medical-deep-blue font-medium mb-6 tracking-wide">
              Nurturing cognitive strength, emotional resilience, and quality of life in later years.
            </p>

            {/* Body Narrative */}
            <p className="font-inter text-base sm:text-lg text-gray-700 mb-8 leading-relaxed">
              Dr. Soumya Hegde combines extensive clinical experience with a compassionate,
              evidence-based approach to help patients and families navigate the complexities
              of aging and mental health challenges with dignity and hope. Bringing advanced
              training from both India and the UK, she focuses exclusively on senior mental health,
              ensuring that families never have to walk this journey alone.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/about" className="w-full sm:w-auto">
                <Button className="w-full bg-gradient-to-r from-medical-deep-blue to-medical-teal hover:from-medical-teal hover:to-medical-deep-blue text-white px-8 py-3.5 text-base font-inter shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-xl">
                  About Dr. Hegde
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/contact" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full border-medical-teal text-medical-teal hover:bg-medical-teal hover:text-white px-8 py-3.5 text-base font-inter transition-all duration-300 rounded-xl">
                  Schedule Consultation
                </Button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
