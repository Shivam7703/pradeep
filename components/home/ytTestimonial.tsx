"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface ShortItem {
  id: string;
  title: string;
  subtitle: string;
}

const BASE_SHORTS: ShortItem[] = [
  {
    id: "_SA43tAVV4M",
    title: "Student Testimonial 1",
    subtitle: "Career & Admission Guidance",
  },
  {
    id: "OaW7cZTNq-U",
    title: "Student Testimonial 2",
    subtitle: "Mentorship Experience",
  },
  {
    id: "IlUdQPKfWVs",
    title: "Student Testimonial 3",
    subtitle: "Admission Success Story",
  },
  {
    id: "Z3w1sInOXBk",
    title: "Student Testimonial 4",
    subtitle: "Student Feedback & Journey",
  },
];

// Repeated array so Swiper's infinite loop has enough slides for 4-column desktop view
const REPEATED_SHORTS: ShortItem[] = [
  ...BASE_SHORTS,
  ...BASE_SHORTS,
  ...BASE_SHORTS,
];

export default function ShortsTestimonialSlider() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
              TESTIMONIALS
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-slate-900">
              Hear From Our <span className="text-orange-600">Successful Students</span>
            </h2>
          </div>

          {/* Custom Navigation Arrows using react-icons */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Previous slide"
              className="shorts-prev-btn p-3 rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors cursor-pointer"
            >
              <FaChevronLeft className="w-4 h-4" />
            </button>
            <button
              aria-label="Next slide"
              className="shorts-next-btn p-3 rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors cursor-pointer"
            >
              <FaChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Responsive Slider: Mobile = 2, MD = 3, PC (LG) = 4 */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          loop={true}
          autoplay={{
            delay: 4500,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          navigation={{
            prevEl: ".shorts-prev-btn",
            nextEl: ".shorts-next-btn",
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 2,
              spaceBetween: 12,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
          className="pb-12"
        >
          {REPEATED_SHORTS.map((short, index) => (
            <SwiperSlide key={`${short.id}-${index}`}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                {/* 9:16 Vertical Container */}
                <div className="relative w-full aspect-[9/16] bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${short.id}?rel=0&modestbranding=1`}
                    title={short.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                </div>

                {/* Card Footer */}
                <div className="p-3 sm:p-4">
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate">
                    {short.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 truncate mt-0.5">
                    {short.subtitle}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}