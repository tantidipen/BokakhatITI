
import React from 'react';
import { Course } from '../types';

const courses: Course[] = [
  {
    id: 'electrician',
    name: 'Electrician',
    overview: 'This trade trains students in various aspects of electrical fitting, wiring, installation, and maintenance of electrical equipment.',
    duration: '2 Years',
    jobOpportunities: ['Industrial Electrician', 'Wireman', 'Power Plant Technician', 'Electrical Supervisor'],
    facilities: ['Modern Wiring Lab', 'Advanced Electrical Machines', 'Safety Equipment'],
    imageUrl: 'https://picsum.photos/seed/electrician/600/400'
  },
  {
    id: 'fitter',
    name: 'Fitter',
    overview: 'Fitter trade focuses on the assembly, maintenance, and repair of machinery and mechanical equipment.',
    duration: '2 Years',
    jobOpportunities: ['Mechanical Fitter', 'Machine Assembler', 'Maintenance Technician', 'Lathe Operator'],
    facilities: ['Workshop with Lathes', 'Drilling Machines', 'Precision Measuring Tools'],
    imageUrl: 'https://picsum.photos/seed/fitter/600/400'
  },
  {
    id: 'hmv',
    name: 'Mechanic (Motor Vehicle)',
    overview: 'This trade covers the diagnostics, repair, and servicing of heavy and light motor vehicles.',
    duration: '2 Years',
    jobOpportunities: ['Automobile Mechanic', 'Service Technician', 'Engine Repair Specialist'],
    facilities: ['Live Vehicle Workshop', 'Engine Diagnostics Tools', 'Hydraulic Lifts'],
    imageUrl: 'https://picsum.photos/seed/hmv/600/400'
  },
  {
    id: 'diesel',
    name: 'Mechanic (Diesel)',
    overview: 'Specialized training in the maintenance and repair of diesel engines used in buses, trucks, and heavy equipment.',
    duration: '1 Year',
    jobOpportunities: ['Diesel Engine Mechanic', 'Pump Operator', 'Generator Technician'],
    facilities: ['Diesel Engine Lab', 'Fuel Injection Systems', 'Modern Diagnostic Tools'],
    imageUrl: 'https://picsum.photos/seed/diesel/600/400'
  },
  {
    id: 'welder',
    name: 'Welder',
    overview: 'Students learn various welding techniques such as Arc, Gas, MIG, and TIG welding for fabrication and repair.',
    duration: '1 Year',
    jobOpportunities: ['Structural Welder', 'Fabrication Fitter', 'Pipe Welder', 'Gas Cutter'],
    facilities: ['Multiple Welding Booths', 'Advanced Welding Machines', 'Safety Gear'],
    imageUrl: 'https://picsum.photos/seed/welder/600/400'
  },
  {
    id: 'copa',
    name: 'COPA',
    overview: 'Computer Operator & Programming Assistant trade provides skills in computer fundamentals, programming, and office automation.',
    duration: '1 Year',
    jobOpportunities: ['Data Entry Operator', 'Junior Programmer', 'Computer Lab Assistant'],
    facilities: ['Air-Conditioned Computer Lab', 'Latest Software', 'High-Speed Internet'],
    imageUrl: 'https://picsum.photos/seed/copa/600/400'
  },
];

const CourseCard: React.FC<{ course: Course }> = ({ course }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
    <img src={course.imageUrl} alt={course.name} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h3 className="text-2xl font-bold text-blue-800 mb-2">{course.name}</h3>
      <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full mb-4">
        Duration: {course.duration}
      </span>
      <p className="text-gray-600 mb-4">{course.overview}</p>
      
      <div className="mb-4">
        <h4 className="font-semibold text-gray-700 mb-2">Job Opportunities:</h4>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          {course.jobOpportunities.map(job => <li key={job}>{job}</li>)}
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-gray-700 mb-2">Facilities:</h4>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          {course.facilities.map(facility => <li key={facility}>{facility}</li>)}
        </ul>
      </div>
    </div>
  </div>
);

const CoursesPage: React.FC = () => {
  return (
    <div className="bg-gray-100 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
