"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const photos = [
  { id: 1, src: "/images/work-station.jpg", alt: "Work station setup", span: 2 },
  { id: 2, src: "/images/photo-1.png", alt: "Work environment", span: 1 },
  { id: 3, src: "/images/with-white-board.jpg", alt: "Whiteboard session", span: 1 },
  { id: 4, src: "/images/in-seminar.png", alt: "Seminar participation", span: 1 },
  { id: 5, src: "/images/seminar-attend.jpg", alt: "Seminar attendance", span: 2 },
  { id: 6, src: "/images/gym-photo.png", alt: "Lifestyle photo", span: 1 },
  { id: 7, src: "/images/IMG_5737.jpg", alt: "Personal photo", span: 1 },
];

export default function GalleryGrid() {
  const [index, setIndex] = useState(-1);

  const lightboxSlides = photos.map((photo) => ({
    src: photo.src,
    alt: photo.alt,
  }));

  return (
    <>
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-max">
            {photos.map((photo, photoIndex) => (
              <div
                key={photo.id}
                className={`group relative cursor-pointer overflow-hidden rounded-none border border-card-border bg-card hover:border-accent-subtle transition-all duration-300 ${
                  photo.span === 2 ? "lg:col-span-2 lg:row-span-2" : ""
                }`}
                onClick={() => setIndex(photoIndex)}
              >
                <div className="relative w-full h-full min-h-48">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 13H9" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        slides={lightboxSlides}
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        on={{
          view: ({ index: currentIndex }) => setIndex(currentIndex),
        }}
      />
    </>
  );
}
