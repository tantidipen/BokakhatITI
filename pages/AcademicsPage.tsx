
import React from 'react';

const FeeStructureItem: React.FC<{ trade: string; year1: string; year2?: string }> = ({ trade, year1, year2 }) => (
  <tr className="border-b border-gray-200 hover:bg-gray-100">
    <td className="py-3 px-6 text-left font-medium text-gray-700">{trade}</td>
    <td className="py-3 px-6 text-left">{year1}</td>
    <td className="py-3 px-6 text-left">{year2 || 'N/A'}</td>
  </tr>
);

const AcademicsPage: React.FC = () => {
  return (
    <div className="py-12 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Academics</h2>

        {/* Eligibility Criteria Section */}
        <section className="mb-16 bg-white p-8 rounded-lg shadow-lg">
          <h3 className="text-3xl font-bold text-blue-800 mb-6 border-b-2 border-blue-200 pb-2">Eligibility Criteria</h3>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              <strong className="font-semibold">Educational Qualification:</strong> Candidates must have passed the 10th standard (SSLC/Matriculation) or its equivalent from a recognized board.
            </p>
            <p>
              <strong className="font-semibold">Age Limit:</strong> The minimum age for admission is 14 years as of the start of the academic session. There is no upper age limit.
            </p>
            <p>
              <strong className="font-semibold">Fitness:</strong> Candidates must be physically and mentally fit to undergo the training for their chosen trade. A medical certificate from a registered medical practitioner is required at the time of admission.
            </p>
            <p>
              <strong className="font-semibold">Note:</strong> Specific criteria may vary slightly for certain trades or based on government directives. Please check the latest admission notice for detailed information.
            </p>
          </div>
        </section>

        {/* Fee Structure Section */}
        <section className="bg-white p-8 rounded-lg shadow-lg">
          <h3 className="text-3xl font-bold text-blue-800 mb-6 border-b-2 border-blue-200 pb-2">Fee Structure</h3>
          <p className="text-gray-700 mb-6">
            The following is the tentative fee structure per annum. Fees are subject to revision as per the guidelines of the governing body.
          </p>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="py-3 px-6 text-left text-sm font-semibold uppercase">Trade</th>
                  <th className="py-3 px-6 text-left text-sm font-semibold uppercase">1st Year Fees</th>
                  <th className="py-3 px-6 text-left text-sm font-semibold uppercase">2nd Year Fees</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm font-light">
                <FeeStructureItem trade="Electrician" year1="₹ 15,000" year2="₹ 12,000" />
                <FeeStructureItem trade="Fitter" year1="₹ 15,000" year2="₹ 12,000" />
                <FeeStructureItem trade="Mechanic (Motor Vehicle)" year1="₹ 16,000" year2="₹ 13,000" />
                <FeeStructureItem trade="Mechanic (Diesel)" year1="₹ 14,000" />
                <FeeStructureItem trade="Welder" year1="₹ 14,000" />
                <FeeStructureItem trade="COPA" year1="₹ 18,000" />
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-4">* All fees are in Indian Rupees (INR). Examination fees and other charges may be extra.</p>
        </section>
      </div>
    </div>
  );
};

export default AcademicsPage;
