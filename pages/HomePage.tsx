import React from 'react';
import { Page } from '../types';

interface HomePageProps {
  setCurrentPage: (page: Page) => void;
}

const notices = [
  { id: 1, title: 'Admission Open for 2024-25 Session', date: 'JUL 15', content: 'Admissions for all trades are now open. Last date to apply is August 15, 2024.' },
  { id: 2, title: 'Final Exam Schedule Published', date: 'JUL 10', content: 'The schedule for the final semester examinations has been published on the notice board.' },
  { id: 3, title: 'Campus Placement Drive by ABC Corp', date: 'JUL 05', content: 'A campus placement drive will be held on July 25, 2024 for final year students.' },
];


const ElectricianIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const FitterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const CopaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const FacultyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" />
    </svg>
);

const LabsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 003.86.517l2.387.477a2 2 0 001.022.547a2 2 0 001.806-.547l.477-2.387a6 6 0 00.517-3.86l.158-.318a6 6 0 00.517-3.86l-.477-2.387a2 2 0 00-.547-1.806z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.572 14.572a4 4 0 01-5.144 0M12 12v.01" />
    </svg>
);

const TradesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const PlacementIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);


const featuredCourses = [
  {
    id: 'electrician',
    name: 'Electrician',
    overview: 'Learn to install, maintain, and repair electrical systems in various settings.',
    icon: <ElectricianIcon />,
  },
  {
    id: 'fitter',
    name: 'Fitter',
    overview: 'Master the skills of assembling, fitting, and fabricating structural frames and machine parts.',
    icon: <FitterIcon />,
  },
  {
    id: 'copa',
    name: 'COPA',
    overview: 'Gain expertise in computer operations, programming, and essential office automation tools.',
    icon: <CopaIcon />,
  },
];

const galleryPreviewImages = [
    { id: 1, src: 'https://picsum.photos/seed/campus1/800/600', alt: 'College Campus View', className: 'sm:row-span-2' },
    { id: 2, src: 'https://picsum.photos/seed/workshop1/800/600', alt: 'Fitter Workshop', className: '' },
    { id: 3, src: 'https://picsum.photos/seed/lab1/800/600', alt: 'Electrician Lab', className: '' },
    { id: 4, src: 'https://picsum.photos/seed/event1/800/600', alt: 'Annual Sports Event', className: 'sm:col-span-2' },
];

const ContactForm = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-2xl">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-2">Get In Touch</h3>
          <p className="text-center text-gray-500 mb-8">Have a question? We'd love to hear from you.</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 sr-only">Full Name</label>
              <input type="text" name="name" id="name" placeholder="Full Name" required className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 sr-only">Email Address</label>
              <input type="email" name="email" id="email" placeholder="Email Address" required className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 sr-only">Message</label>
              <textarea name="message" id="message" rows={4} placeholder="Your Message" required className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm"></textarea>
            </div>
            <div>
              <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-md font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-105">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

const HomePage: React.FC<HomePageProps> = ({ setCurrentPage }) => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-screen flex items-center justify-center text-white text-center px-4">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/college-hero/1800/1200')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-black to-blue-800 opacity-80"></div>
        <div className="relative z-10 opacity-0 animate-fadeInUp">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">Welcome to ITI Bokakhat</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-blue-100">Empowering Assam's Youth with Technical Skills for a Brighter Future.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => setCurrentPage(Page.Courses)} 
              className="bg-white text-blue-700 font-bold py-3 px-8 rounded-full hover:bg-blue-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Explore Our Trades
            </button>
             <button
              onClick={() => setCurrentPage(Page.Academics)} 
              className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Admission Info
            </button>
          </div>
        </div>
      </section>

      {/* From Principal's Desk */}
      <section className="py-20 bg-white opacity-0 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
                <img src="https://picsum.photos/seed/principal/400/400" alt="Principal" className="rounded-2xl shadow-2xl w-full h-auto object-cover" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-100 rounded-full -z-10"></div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">A Message from The Principal</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                It is my pleasure to welcome you to ITI Bokakhat. Our mission is to empower students with the skills and knowledge required to succeed in the ever-evolving industrial landscape.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We believe in a holistic approach, focusing not just on technical skills but also on personal development and a strong work ethic. Join us on a journey of learning and growth.
              </p>
              <p className="mt-6 font-bold text-gray-800">- Principal's Name</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-gray-50 opacity-0 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">About ITI Bokakhat</h2>
            <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed mb-12">
              Established with a vision to bridge the skill gap in the region, ITI Bokakhat is a premier institution dedicated to providing top-tier vocational training. We are committed to fostering a learning environment that nurtures technical expertise and professional growth.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex justify-center items-center h-16 w-16 mx-auto bg-blue-100 rounded-full mb-4">
                <FacultyIcon />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Experienced Faculty</h3>
              <p className="text-gray-600 text-sm">Learn from certified instructors with years of industry experience.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex justify-center items-center h-16 w-16 mx-auto bg-blue-100 rounded-full mb-4">
                <LabsIcon />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Modern Labs</h3>
              <p className="text-gray-600 text-sm">Hands-on training with the latest tools and equipment.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex justify-center items-center h-16 w-16 mx-auto bg-blue-100 rounded-full mb-4">
                <TradesIcon />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">10+ Trades Offered</h3>
              <p className="text-gray-600 text-sm">A diverse range of courses to match your career aspirations.</p>
            </div>
             <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex justify-center items-center h-16 w-16 mx-auto bg-blue-100 rounded-full mb-4">
                <PlacementIcon />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Placement Support</h3>
              <p className="text-gray-600 text-sm">Dedicated assistance to help you launch a successful career.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Notices / Announcements */}
      <section className="py-20 bg-white opacity-0 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Notices & Announcements</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {notices.map((notice) => (
              <div key={notice.id} className="bg-white p-6 rounded-xl shadow-md flex items-center space-x-6 hover:shadow-xl hover:scale-105 transition-all duration-300">
                <div className="flex-shrink-0 text-center bg-blue-600 text-white font-bold p-4 rounded-lg">
                  <div className="text-sm">{notice.date.split(' ')[0]}</div>
                  <div className="text-2xl">{notice.date.split(' ')[1]}</div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-blue-800">{notice.title}</h3>
                  <p className="text-gray-600 mt-1">{notice.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-gray-50 opacity-0 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Core Trades</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCourses.map(course => (
              <div key={course.id} className="group bg-white p-8 rounded-2xl shadow-lg text-center transition-all duration-500 hover:bg-blue-600 hover:shadow-2xl hover:-translate-y-2">
                <div className="flex justify-center mb-6">
                    <div className="bg-blue-600 rounded-full p-4 group-hover:bg-white transition-colors duration-500">
                       {React.cloneElement(course.icon, { className: 'h-10 w-10 text-white group-hover:text-blue-600' })}
                    </div>
                </div>
                <h3 className="text-xl font-bold text-blue-800 mb-2 group-hover:text-white">{course.name}</h3>
                <p className="text-gray-600 group-hover:text-blue-100">{course.overview}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button 
              onClick={() => setCurrentPage(Page.Courses)}
              className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-all duration-300 text-lg transform hover:scale-105"
            >
              View All Courses
            </button>
          </div>
        </div>
      </section>
      
      {/* Gallery Preview */}
      <section className="py-20 bg-white opacity-0 animate-fadeInUp" style={{ animationDelay: '1.0s' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Glimpses of Our Campus</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 auto-rows-[250px]">
                {galleryPreviewImages.map((image) => (
                    <div key={image.id} className={`group relative overflow-hidden rounded-xl shadow-lg ${image.className}`}>
                        <img
                            src={image.src}
                            alt={image.alt}
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-end p-4">
                           <p className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">{image.alt}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="text-center mt-12">
                <button
                    onClick={() => setCurrentPage(Page.PhotoGallery)}
                    className="border-2 border-blue-600 text-blue-600 font-bold py-3 px-8 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 text-lg transform hover:scale-105"
                >
                    Visit Full Gallery
                </button>
            </div>
        </div>
      </section>

      {/* Contact Form */}
      <div className="bg-gray-50 opacity-0 animate-fadeInUp" style={{ animationDelay: '1.2s' }}>
        <ContactForm />
      </div>

    </div>
  );
};

export default HomePage;