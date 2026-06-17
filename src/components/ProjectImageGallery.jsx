"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function ProjectImageGallery({ images, title }) {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const slides = images.map((image) => ({
    src: image.endsWith(".jpg") || image.endsWith(".png") ? image : `${image}.jpg`,
  }));

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {images.map((image, index) => {
          const src = image.endsWith(".jpg") || image.endsWith(".png") ? image : `${image}.jpg`;
          return (
            <div
              key={index}
              className={`group relative cursor-pointer overflow-hidden rounded-none border border-card-border bg-section-alt hover:border-accent-subtle transition-all duration-300 ${
                index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
              onClick={() => setLightboxIndex(index)}
            >
              <div className="relative w-full aspect-video">
                <Image
                  src={src}
                  alt={`${title} - Screenshot ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Lightbox
        slides={slides}
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        on={{ view: ({ index: i }) => setLightboxIndex(i) }}
      />
    </>
  );
}