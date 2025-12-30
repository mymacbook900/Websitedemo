import { useState, useEffect } from 'react';

const Home = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className="bg-white">
            {/* Hero Section with Animations */}
            <div className="relative bg-blue-900 overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        className="w-full h-full object-cover opacity-20 transition-transform duration-[3000ms] ease-out hover:scale-110"
                        src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2850&q=80"
                        alt="Office"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-blue-800 mix-blend-multiply" />
                </div>
                <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
                    <h1 
                        className={`text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl transition-all duration-1000 ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
                        }`}
                    >
                        Innovate. Transform. Grow.
                    </h1>
                    <p 
                        className={`mt-6 text-xl text-blue-100 max-w-3xl transition-all duration-1000 delay-300 ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                    >
                        We provide cutting-edge IT solutions to help your business thrive in the digital age. From software development to cloud strategy, we are your trusted technology partner.
                    </p>
                    <div 
                        className={`mt-10 max-w-sm sm:flex sm:max-w-none transition-all duration-1000 delay-500 ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                    >
                        <div className="space-y-4 sm:space-y-0 sm:mx-auto sm:inline-grid sm:grid-cols-2 sm:gap-5">
                            <a
                                href="#contact"
                                className="flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-blue-900 bg-white hover:bg-blue-50 sm:px-8 transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                Get Started
                            </a>
                            <a
                                href="#services"
                                className="flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-500 bg-opacity-60 hover:bg-opacity-70 sm:px-8 transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                View Services
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section with Staggered Animations */}
            <div className="py-16 bg-gray-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase animate-fade-in">
                            Our Expertise
                        </h2>
                        <p className="mt-1 text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight animate-fade-in-up">
                            Better Solutions for Your Business
                        </p>
                        <p className="max-w-xl mt-5 mx-auto text-xl text-gray-500 animate-fade-in-up-delay">
                            We leverage the latest technologies to deliver scalable, secure, and efficient solutions.
                        </p>
                    </div>

                    <div className="mt-12">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    title: 'Custom Software Development',
                                    description: 'Tailor-made software to fit your unique business needs and workflows.',
                                    icon: (
                                        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                        </svg>
                                    ),
                                },
                                {
                                    title: 'Cloud Solutions',
                                    description: 'Secure and scalable cloud infrastructure to power your applications.',
                                    icon: (
                                        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                                        </svg>
                                    ),
                                },
                                {
                                    title: 'Cybersecurity',
                                    description: 'Protecting your data and systems from evolving digital threats.',
                                    icon: (
                                        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    ),
                                },
                            ].map((feature, index) => (
                                <div 
                                    key={index} 
                                    className={`pt-6 transition-all duration-700 ${
                                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                                    }`}
                                    style={{ transitionDelay: `${800 + index * 200}ms` }}
                                >
                                    <div className="flow-root bg-white rounded-lg px-6 pb-8 shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group">
                                        <div className="-mt-6">
                                            <div>
                                                <span className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-md shadow-lg group-hover:bg-blue-700 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                                                    {feature.icon}
                                                </span>
                                            </div>
                                            <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors duration-300">
                                                {feature.title}
                                            </h3>
                                            <p className="mt-5 text-base text-gray-500">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section with Animated Background Blobs */}
            <div className="bg-gradient-to-r from-blue-700 to-blue-800 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
                    <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
                    <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
                </div>
                <div className={`max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8 relative transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`} style={{ transitionDelay: '1400ms' }}>
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-2 animate-slide-in-left">
                        <span className="block mb-2 transform transition-all duration-700 hover:scale-105">
                            Ready to dive in?
                        </span>
                        <span className="block transform transition-all duration-700 hover:scale-105">
                            Start your digital transformation today.
                        </span>
                    </h2>
                    <p className="mt-4 text-lg leading-6 text-blue-200 animate-slide-in-right">
                        Let's discuss how we can help your business grow with our technology solutions.
                    </p>
                    <a
                        href="#contact"
                        className="mt-8 w-full inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-lg text-blue-600 bg-white hover:bg-blue-50 sm:w-auto transform transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:-translate-y-1 animate-bounce-in group"
                    >
                        <span className="transform transition-transform duration-300 group-hover:translate-x-1">
                            Contact Us
                        </span>
                        <svg className="ml-2 w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </a>
                </div>
            </div>

            <style>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }

                @keyframes fade-in-up {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes blob {
                    0% {
                        transform: translate(0px, 0px) scale(1);
                    }
                    33% {
                        transform: translate(30px, -50px) scale(1.1);
                    }
                    66% {
                        transform: translate(-20px, 20px) scale(0.9);
                    }
                    100% {
                        transform: translate(0px, 0px) scale(1);
                    }
                }

                @keyframes slide-in-left {
                    from {
                        opacity: 0;
                        transform: translateX(-100px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes slide-in-right {
                    from {
                        opacity: 0;
                        transform: translateX(100px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes bounce-in {
                    0% {
                        opacity: 0;
                        transform: scale(0.3) translateY(50px);
                    }
                    50% {
                        transform: scale(1.05) translateY(-10px);
                    }
                    70% {
                        transform: scale(0.98) translateY(5px);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }

                .animate-fade-in {
                    animation: fade-in 0.8s ease-out;
                }

                .animate-fade-in-up {
                    animation: fade-in-up 0.8s ease-out 0.2s both;
                }

                .animate-fade-in-up-delay {
                    animation: fade-in-up 0.8s ease-out 0.4s both;
                }

                .animate-slide-in-left {
                    animation: slide-in-left 1s ease-out 1.5s both;
                }

                .animate-slide-in-right {
                    animation: slide-in-right 1s ease-out 1.7s both;
                }

                .animate-bounce-in {
                    animation: bounce-in 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) 1.9s both;
                }

                .animate-blob {
                    animation: blob 7s infinite;
                }

                .animation-delay-2000 {
                    animation-delay: 2s;
                }

                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </div>
    );
};

export default Home;