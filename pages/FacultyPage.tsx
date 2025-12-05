import React from 'react';

interface FacultyMember {
  id: number;
  name: string;
  designation: string;
  qualification: string;
  imageUrl: string;
}

const facultyData: FacultyMember[] = [
  { id: 1, name: 'Mr. Rajesh Kumar', designation: 'Principal', qualification: 'M.Tech (Mechanical)', imageUrl: 'https://picsum.photos/seed/faculty1/400/400' },
  { id: 2, name: 'Mrs. Sunita Sharma', designation: 'Instructor, COPA', qualification: 'MCA', imageUrl: 'https://picsum.photos/seed/faculty2/400/400' },
  { id: 3, name: 'Mr. Amit Das', designation: 'Instructor, Electrician', qualification: 'B.E. (Electrical)', imageUrl: 'https://picsum.photos/seed/faculty3/400/400' },
  { id: 4, name: 'Mr. Bikash Gogoi', designation: 'Instructor, Fitter', qualification: 'Diploma in Mechanical Engg.', imageUrl: 'https://picsum.photos/seed/faculty4/400/400' },
  { id: 5, name: 'Mr. Prakash Saikia', designation: 'Instructor, Welder', qualification: 'ITI (Welder), CITS', imageUrl: 'https://picsum.photos/seed/faculty5/400/400' },
  { id: 6, name: 'Ms. Anjali Devi', designation: 'Instructor, M.M.V.', qualification: 'B.E. (Automobile)', imageUrl: 'https://picsum.photos/seed/faculty6/400/400' },
  { id: 7, name: 'Mr. Rohan Bora', designation: 'Instructor, Diesel Mech.', qualification: 'Diploma in Automobile Engg.', imageUrl: 'https://picsum.photos/seed/faculty7/400/400' },
  { id: 8, name: 'Mr. Debojit Nath', designation: 'Workshop Attendant', qualification: 'ITI (Fitter)', imageUrl: 'https://picsum.photos/seed/faculty8/400/400' },
];

const FacultyCard: React.FC<{ member: FacultyMember }> = ({ member }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden text-center transform hover:-translate-y-2 transition-transform duration-300">
    <img src={member.imageUrl} alt={member.name} className="w-full h-64 object-cover object-center" />
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
      <p className="text-blue-600 font-semibold mt-1">{member.designation}</p>
      <p className="text-gray-500 text-sm mt-2">{member.qualification}</p>
    </div>
  </div>
);

const FacultyPage: React.FC = () => {
  return (
    <div className="py-12 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Esteemed Faculty</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {facultyData.map((member) => (
            <FacultyCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FacultyPage;
