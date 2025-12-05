export enum Page {
  Home = 'HOME',
  Courses = 'COURSES',
  Academics = 'ACADEMICS',
  Faculty = 'FACULTY',
  Contact = 'CONTACT',
  PhotoGallery = 'PHOTO_GALLERY',
}

export interface Course {
  id: string;
  name: string;
  overview: string;
  duration: string;
  jobOpportunities: string[];
  facilities: string[];
  imageUrl: string;
}