const Services = () => {
    const services = [
        {
            title: 'Web Application Development',
            description: 'Scalable and robust web applications built with modern frameworks like React, Vue, and Angular.',
            icon: 'fas fa-laptop-code',
        },
        {
            title: 'Mobile App Development',
            description: 'Native and cross-platform mobile apps for iOS and Android using React Native and Flutter.',
            icon: 'fas fa-mobile-alt',
        },
        {
            title: 'Cloud Infrastructure',
            description: 'AWS, Azure, and Google Cloud management, migration, and optimization services.',
            icon: 'fas fa-cloud',
        },
        {
            title: 'DevOps & CI/CD',
            description: 'Streamlining your development pipeline with automated testing, integration, and deployment.',
            icon: 'fas fa-infinity',
        },
        {
            title: 'Data Analytics',
            description: 'Transforming raw data into actionable insights with advanced analytics and visualization.',
            icon: 'fas fa-chart-line',
        },
        {
            title: 'UI/UX Design',
            description: 'Creating intuitive and engaging user experiences that delight your customers.',
            icon: 'fas fa-paint-brush',
        },
    ];

    return (
        <div className="bg-white">
            <div className="bg-blue-900 py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                        Our Services
                    </h2>
                    <p className="mt-4 text-xl text-blue-100 max-w-2xl mx-auto">
                        Comprehensive IT solutions designed to meet the evolving needs of your business.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-8 hover:shadow-xl transition duration-300">
                            <div className="w-12 h-12 bg-blue-600 rounded-md flex items-center justify-center text-white text-xl mb-4">
                                {/* Placeholder for icon library usage, using text or simple svg would be better if font-awesome is not available. 
                                    Assuming we might add a CDN link later or replace with SVGs. 
                                    I will replace with SVGs to be safe as "fas" requires font-awesome.
                                */}
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                            <p className="text-gray-600">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Process Section */}
            <div className="bg-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-12">Our Process</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        {[
                            { step: '01', title: 'Discover', desc: 'Understanding your goals.' },
                            { step: '02', title: 'Design', desc: 'Prototyping the solution.' },
                            { step: '03', title: 'Develop', desc: 'Building with clean code.' },
                            { step: '04', title: 'Deploy', desc: 'Launching and support.' },
                        ].map((item) => (
                            <div key={item.step} className="relative">
                                <div className="text-5xl font-bold text-blue-100 absolute w-full top-0 left-0 z-0">{item.step}</div>
                                <div className="relative z-10 pt-8">
                                    <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                                    <p className="mt-2 text-gray-600">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Services;
