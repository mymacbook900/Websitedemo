const Careers = () => {
    const openings = [
        {
            title: 'Senior Frontend Developer',
            department: 'Engineering',
            location: 'Remote / San Francisco',
            type: 'Full-time',
        },
        {
            title: 'Cloud Architect',
            department: 'Infrastructure',
            location: 'New York, NY',
            type: 'Full-time',
        },
        {
            title: 'UX/UI Designer',
            department: 'Design',
            location: 'Remote',
            type: 'Contract',
        },
        {
            title: 'Project Manager',
            department: 'Management',
            location: 'Austin, TX',
            type: 'Full-time',
        },
    ];

    return (
        <div className="bg-white">
            <div className="bg-blue-900 py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                        Join Our Team
                    </h2>
                    <p className="mt-4 text-xl text-blue-100 max-w-2xl mx-auto">
                        Build the future of technology with us. We are always looking for talented individuals to join our mission.
                    </p>
                </div>
            </div>

            {/* Benefits */}
            <div className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Why TechNova?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: 'Remote First', desc: 'Work from anywhere in the world. We focus on results, not hours.' },
                            { title: 'Continuous Learning', desc: 'We sponsor courses, conferences, and books to help you grow.' },
                            { title: 'Health & Wellness', desc: 'Comprehensive health coverage and wellness programs for you and your family.' },
                        ].map((benefit, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-lg shadow-sm">
                                <h4 className="text-lg font-semibold text-blue-600 mb-2">{benefit.title}</h4>
                                <p className="text-gray-600">{benefit.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Openings */}
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Open Positions</h3>
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                    <ul className="divide-y divide-gray-200">
                        {openings.map((job, index) => (
                            <li key={index}>
                                <div className="block hover:bg-gray-50 transition duration-150 ease-in-out">
                                    <div className="px-4 py-4 sm:px-6">
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm font-medium text-blue-600 truncate">{job.title}</p>
                                            <div className="ml-2 flex-shrink-0 flex">
                                                <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                    {job.type}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="mt-2 sm:flex sm:justify-between">
                                            <div className="sm:flex">
                                                <p className="flex items-center text-sm text-gray-500">
                                                    <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                                    </svg>
                                                    {job.department}
                                                </p>
                                            </div>
                                            <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                                                <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                                {job.location}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Careers;
