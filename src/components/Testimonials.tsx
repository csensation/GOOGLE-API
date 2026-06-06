import React from 'react';
import { Quote } from 'lucide-react';
import { clientTestimonials } from '../data';

export default function Testimonials() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
      {clientTestimonials.map((testimonial, idx) => (
        <div
          key={idx}
          className="liquid-glass border border-white/10 p-6 md:p-8 rounded-2xl flex flex-col justify-between hover:border-white/20 transition-all duration-300 pointer-events-auto"
        >
          <div>
            {/* Header/Quote Icon and Metric Badge */}
            <div className="flex items-center justify-between mb-6">
              <Quote size={20} className="text-gray-400 rotate-180" />
              {testimonial.metric && (
                <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold text-white tracking-wide">
                  {testimonial.metric}
                </span>
              )}
            </div>

            {/* Testimonial Core Quote */}
            <p className="text-sm md:text-base leading-relaxed text-gray-300 mb-6 font-light italic select-text">
              &ldquo;{testimonial.quote}&rdquo;
            </p>
          </div>

          {/* User Signoff */}
          <div className="border-t border-white/5 pt-4">
            <h4 className="text-sm font-semibold text-white">{testimonial.author}</h4>
            <p className="text-xs text-gray-400 mt-0.5">
              {testimonial.role} at <span className="text-gray-300">{testimonial.company}</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
