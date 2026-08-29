"use client";

import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TestimonialSection: React.FC = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Testimonial Card */}
          <div className="bg-foreground text-background rounded-3xl p-8 md:p-12 text-center">
            {/* Stars */}
            <div className="flex items-center justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-xl md:text-2xl font-semibold leading-relaxed mb-8">
              "Es como tener a un experto en citas en mi bolsillo 24/7. Mis conversaciones nunca han sido tan fluidas."
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center text-foreground font-bold">
                C
              </div>
              <div className="text-left">
                <div className="font-semibold">Carlos M.</div>
                <div className="text-sm opacity-70 flex items-center gap-1">
                  <span className="inline-block w-2 h-2 rounded-full bg-green-400" />
                  Usuario Premium
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              variant="secondary"
              size="lg"
              className="h-12 px-8 text-base font-semibold rounded-xl bg-background text-foreground hover:bg-background/90"
            >
              Descargar Gratis
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
