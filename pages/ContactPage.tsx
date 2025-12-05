
import React from 'react';

const ContactInfoCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4 hover:shadow-xl transition-shadow duration-300">
        <div className="flex-shrink-0 bg-blue-100 text-blue-600 rounded-full p-3">
            {icon}
        </div>
        <div>
            <h4 className="text-lg font-semibold text-gray-800">{title}</h4>
            <div className="text-gray-600">{children}</div>
        </div>
    </div>
);

const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);

const ContactPage: React.FC = () => {
    return (
        <div className="py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Contact Us</h2>
                <p className="text-center text-gray-600 mb-12">We'd love to hear from you. Reach out to us with any queries.</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <ContactInfoCard icon={<LocationIcon />} title="Our Location">
                        <p>ITI College, Near NH-37</p>
                        <p>Bokakhat, Golaghat District</p>
                        <p>Assam - 785612</p>
                    </ContactInfoCard>
                    <ContactInfoCard icon={<MailIcon />} title="Email Address">
                        <a href="mailto:info@itibokakhat.com" className="text-blue-600 hover:underline">info@itibokakhat.com</a>
                        <p>admissions@itibokakhat.com</p>
                    </ContactInfoCard>
                    <ContactInfoCard icon={<PhoneIcon />} title="Phone Number">
                        <p>Office: +91 12345 67890</p>
                        <p>Admissions: +91 09876 54321</p>
                    </ContactInfoCard>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-lg">
                    <iframe
                        src="https://maps.google.com/maps?q=Bokakhat,Assam&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="rounded-md"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
