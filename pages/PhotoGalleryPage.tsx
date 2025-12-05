
import React from 'react';

const images = [
  { id: 1, src: 'https://picsum.photos/seed/campus1/800/600', alt: 'College Campus View' },
  { id: 2, src: 'https://picsum.photos/seed/workshop1/800/600', alt: 'Fitter Workshop' },
  { id: 3, src: 'https://picsum.photos/seed/lab1/800/600', alt: 'Electrician Lab' },
  { id: 4, src: 'https://picsum.photos/seed/event1/800/600', alt: 'Annual Sports Event' },
  { id: 5, src: 'https://picsum.photos/seed/students1/800/600', alt: 'Group of Students' },
  { id: 6, src: 'https://picsum.photos/seed/copalab/800/600', alt: 'COPA Computer Lab' },
  { id: 7, src: 'https://picsum.photos/seed/welding/800/600', alt: 'Welding Practice' },
  { id: 8, src: 'https://picsum.photos/seed/library/800/600', alt: 'College Library' },
  { id: 9, src: 'https://picsum.photos/seed/campus2/800/600', alt: 'Campus Greenery' },
  { id: 10, src: 'https://picsum.photos/seed/hmvlab/800/600', alt: 'Motor Vehicle Workshop' },
  { id: 11, src: 'https://picsum.photos/seed/event2/800/600', alt: 'Cultural Program' },
  { id: 12, src: 'https://picsum.photos/seed/classroom/800/600', alt: 'Modern Classroom' },
];

const PhotoGalleryPage: React.FC = () => {
  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Photo Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((image) => (
            <div key={image.id} className="group relative overflow-hidden rounded-lg shadow-lg">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-end">
                <p className="text-white p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg font-semibold">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotoGalleryPage;
