const About = () => {
    return (
        <div className="bg-white">
            {/* Mission Section */}
            <div className="bg-blue-900 py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-base font-semibold text-blue-300 tracking-wide uppercase">Who We Are</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                        Driving Innovation Since 2020
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-blue-100 mx-auto">
                        TechNova was founded with a single mission: to empower businesses with transformative technology solutions. We believe in the power of digital tools to change the world.
                    </p>
                </div>
            </div>

            {/* Our Story / Values */}
            <div className="py-16 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
                        <div className="relative">
                            <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight sm:text-3xl">
                                Our Mission
                            </h3>
                            <p className="mt-3 text-lg text-gray-500">
                                To provide world-class software development and IT consulting services that enable our clients to achieve their business goals efficiently and securely.
                            </p>

                            <dl className="mt-10 space-y-10">
                                {[
                                    {
                                        name: 'Innovation',
                                        description: 'We stay ahead of the curve, constantly exploring new technologies to bring the best solutions to our clients.',
                                    },
                                    {
                                        name: 'Integrity',
                                        description: 'We believe in transparent, honest, and ethical business practices. Your trust is our most valuable asset.',
                                    },
                                    {
                                        name: 'Excellence',
                                        description: 'We strive for perfection in every line of code, every design, and every interaction.',
                                    },
                                ].map((item) => (
                                    <div key={item.name} className="relative">
                                        <dt>
                                            <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <p className="ml-16 text-lg leading-6 font-medium text-gray-900">{item.name}</p>
                                        </dt>
                                        <dd className="mt-2 ml-16 text-base text-gray-500">{item.description}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                        <div className="mt-10 -mx-4 relative lg:mt-0" aria-hidden="true">
                            <img
                                className="relative mx-auto"
                                width={490}
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=2850&q=80"
                                alt="Team working"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900">Our Team</h2>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        Meet the experts behind our success.
                    </p>
                </div>
                <div className="mt-12 max-w-7xl mx-auto grid gap-8 grid-cols-1 md:grid-cols-3">
                    {[
                        { name: 'Alice Johnson', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
                        { name: 'Bob Smith', role: 'CTO', image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
                        { name: 'Carol Williams', role: 'Lead Developer', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
                    ].map((person) => (
                        <div key={person.name} className="bg-white rounded-lg shadow-lg overflow-hidden text-center p-6">
                            <img className="h-32 w-32 rounded-full mx-auto mb-4" src={person.image} alt={person.name} />
                            <h3 className="text-xl font-bold text-gray-900">{person.name}</h3>
                            <p className="text-blue-600">{person.role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
