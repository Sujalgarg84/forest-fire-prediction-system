import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Flame, Map as MapIcon, ShieldAlert } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />
            
            <main className="flex-1">
                {/* Hero Section */}
                <section className="bg-slate-900 text-white py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <Flame className="mx-auto text-orange-500 mb-6" size={64} />
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
                            Forest Fire Monitoring <br/>
                            <span className="text-orange-500">& Control System</span>
                        </h1>
                        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-300">
                            A real-time tracking, reporting, and prediction platform designed to protect our forests and coordinate rapid emergency responses.
                        </p>
                        <div className="mt-10 flex justify-center gap-4">
                            <Link to="/report" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-md text-lg font-medium transition shadow-lg shadow-red-500/30">
                                Report a Fire
                            </Link>
                            <Link to="/login" className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-md text-lg font-medium transition">
                                Officer Login
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-slate-900">System Capabilities</h2>
                            <p className="mt-4 text-lg text-slate-500">Comprehensive tools for monitoring and managing forest fire incidents.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 text-center hover:shadow-md transition">
                                <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Flame size={28} />
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-2">Real-Time Reporting</h3>
                                <p className="text-slate-500">Public users and officers can instantly report fire incidents with precise GPS coordinates and severity metrics.</p>
                            </div>
                            
                            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 text-center hover:shadow-md transition">
                                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <MapIcon size={28} />
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-2">Live Map Tracking</h3>
                                <p className="text-slate-500">Visualize active fires on an interactive map. Track incident status and coordinate response efforts effectively.</p>
                            </div>

                            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 text-center hover:shadow-md transition">
                                <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <ShieldAlert size={28} />
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-2">Risk Prediction</h3>
                                <p className="text-slate-500">Analyze environmental factors like temperature, humidity, and wind speed to predict and prevent future outbreaks.</p>
                            </div>
                        </div>
                    </div>
                </section>
                
                {/* About Project Section */}
                <section className="py-16 bg-slate-50 border-t border-slate-200">
                    <div className="max-w-4xl mx-auto px-4 text-center">
                        <h2 className="text-2xl font-bold text-slate-800 mb-4">About this Project</h2>
                        <p className="text-slate-600 leading-relaxed">
                            This application was developed as a final year BTech Major Project to address the critical need for a centralized, efficient, and easy-to-use system for forest fire management. 
                            Built with a modern tech stack (React, Spring Boot, MySQL), it demonstrates the practical application of software engineering principles to solve real-world environmental challenges.
                        </p>
                    </div>
                </section>
            </main>

            <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-slate-400">
                <p>&copy; {new Date().getFullYear()} Forest Fire Monitoring & Control System.</p>
            </footer>
        </div>
    );
};

export default Home;
