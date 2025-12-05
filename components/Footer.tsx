import React from 'react';
import { Page } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

const FooterLink: React.FC<{ page: Page; setCurrentPage: (page: Page) => void; children: React.ReactNode }> = ({ page, setCurrentPage, children }) => (
  <button onClick={() => setCurrentPage(page)} className="text-gray-400 hover:text-white transition-colors">
    {children}
  </button>
);

const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-lg font-semibold mb-2">ITI Bokakhat</h3>
            <p className="text-gray-400">
              Your future starts here. Providing quality vocational training to empower the youth of Assam.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
            <ul className="space-y-2">
              <li><FooterLink page={Page.Home} setCurrentPage={setCurrentPage}>Home</FooterLink></li>
              <li><FooterLink page={Page.Courses} setCurrentPage={setCurrentPage}>Courses</FooterLink></li>
              <li><FooterLink page={Page.Faculty} setCurrentPage={setCurrentPage}>Faculty</FooterLink></li>
              <li><FooterLink page={Page.Contact} setCurrentPage={setCurrentPage}>Contact</FooterLink></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
            <p className="text-gray-400">Bokakhat, Assam, India</p>
            <p className="text-gray-400">Email: info@itibokakhat.com</p>
            <p className="text-gray-400">Phone: +91 12345 67890</p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} ITI College Bokakhat. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;