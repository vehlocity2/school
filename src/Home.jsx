import React, { useState } from 'react';
import { Phone, Mail, MapPin, Calendar, Users, BookOpen, Award, Star, ChevronRight, LogIn, Facebook, Twitter, Instagram } from 'lucide-react';

const SchoolHomepage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: '🏫',
      title: 'Welcome to Lincoln Elementary',
      subtitle: 'Where Every Child Shines Bright',
      description: 'Nurturing young minds with excellence in education since 1985'
    },
    {
      image: '📚',
      title: 'Academic Excellence',
      subtitle: 'Preparing Students for Success',
      description: 'Our comprehensive curriculum builds strong foundations for lifelong learning'
    },
    {
      image: '🌟',
      title: 'Community & Growth',
      subtitle: 'Building Tomorrow\'s Leaders',
      description: 'Creating a supportive environment where every student can reach their potential'
    }
  ];

  const announcements = [
    {
      id: 1,
      title: 'Fall Enrollment Now Open',
      date: '2025-09-08',
      excerpt: 'Registration for the 2026-2027 school year begins October 1st. Visit our office for enrollment packets.',
      category: 'Enrollment'
    },
    {
      id: 2,
      title: 'Science Fair Winners Announced',
      date: '2025-09-07',
      excerpt: 'Congratulations to our young scientists! View the complete list of winners and photos from the event.',
      category: 'Achievement'
    },
    {
      id: 3,
      title: 'New After-School Programs',
      date: '2025-09-06',
      excerpt: 'Chess Club, Art Classes, and STEM Workshop now available. Limited spots remaining.',
      category: 'Programs'
    },
    {
      id: 4,
      title: 'Parent Volunteer Opportunities',
      date: '2025-09-05',
      excerpt: 'Join our community! Multiple volunteer opportunities available for the upcoming school year.',
      category: 'Community'
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Open House & School Tour',
      date: '2025-09-15',
      time: '10:00 AM - 2:00 PM',
      description: 'Visit our classrooms and meet our teachers. Perfect for prospective families!'
    },
    {
      id: 2,
      title: 'Fall Science Fair',
      date: '2025-09-22',
      time: '10:00 AM - 3:00 PM',
      description: 'Students showcase their scientific discoveries and experiments.'
    },
    {
      id: 3,
      title: 'Harvest Festival',
      date: '2025-10-12',
      time: '4:00 PM - 7:00 PM',
      description: 'Community celebration with food, games, and entertainment for all ages.'
    },
    {
      id: 4,
      title: 'Parent-Teacher Conferences',
      date: '2025-10-20',
      time: '2:00 PM - 8:00 PM',
      description: 'Individual meetings to discuss student progress and goals.'
    }
  ];

  const stats = [
    { number: '847', label: 'Students', icon: Users },
    { number: '42', label: 'Teachers', icon: BookOpen },
    { number: '38', label: 'Years of Excellence', icon: Award },
    { number: '96%', label: 'Parent Satisfaction', icon: Star }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  React.useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <div className="text-4xl">🏫</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Lincoln Elementary</h1>
                <p className="text-sm text-gray-600">Excellence in Education Since 1985</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <nav className="hidden md:flex items-center gap-6">
                <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
                <a href="#news" className="text-gray-700 hover:text-blue-600 transition-colors">News</a>
                <a href="#events" className="text-gray-700 hover:text-blue-600 transition-colors">Events</a>
                <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
              </nav>
              
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors shadow-lg">
                <LogIn className="h-5 w-5" />
                Login Portal
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="text-8xl mb-6 animate-bounce">{heroSlides[currentSlide].image}</div>
            <h2 className="text-5xl font-bold mb-4">{heroSlides[currentSlide].title}</h2>
            <p className="text-2xl mb-6 text-blue-100">{heroSlides[currentSlide].subtitle}</p>
            <p className="text-lg mb-8 max-w-2xl mx-auto text-blue-50">
              {heroSlides[currentSlide].description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg">
                Schedule a Tour
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">About Lincoln Elementary</h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  <strong className="text-gray-800">Our Mission:</strong> To provide a nurturing, inclusive environment where every child can discover their unique talents and develop a lifelong love of learning.
                </p>
                <p>
                  <strong className="text-gray-800">Our Values:</strong> We believe in academic excellence, character development, creativity, and building strong community connections that prepare our students for future success.
                </p>
                <p>
                  <strong className="text-gray-800">Our History:</strong> Founded in 1985, Lincoln Elementary has been a cornerstone of educational excellence in our community for nearly four decades, serving thousands of families with dedication and care.
                </p>
              </div>
              
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="font-semibold text-blue-800 mb-2">Academic Programs</h3>
                  <p className="text-sm text-blue-700">STEM, Arts, Reading Recovery, Gifted & Talented</p>
                </div>
                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="font-semibold text-green-800 mb-2">Special Services</h3>
                  <p className="text-sm text-green-700">Counseling, Speech Therapy, ESL Support</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-12 text-center">
              <div className="text-6xl mb-6">🎓</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Join Our Community</h3>
              <p className="text-gray-600 mb-6">
                Discover why families choose Lincoln Elementary for their children's educational journey.
              </p>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Schedule a Visit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* News & Events Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Announcements & News */}
            <div id="news">
              <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
                <BookOpen className="mr-3 h-8 w-8 text-blue-600" />
                Latest News & Announcements
              </h2>
              
              <div className="space-y-6">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                        {announcement.category}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(announcement.date).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{announcement.title}</h3>
                    <p className="text-gray-600 mb-4">{announcement.excerpt}</p>
                    <button className="text-blue-600 hover:text-blue-800 flex items-center text-sm font-medium">
                      Read More <ChevronRight className="ml-1 h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-8">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  View All News
                </button>
              </div>
            </div>

            {/* Events Calendar */}
            <div id="events">
              <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
                <Calendar className="mr-3 h-8 w-8 text-purple-600" />
                Upcoming Events
              </h2>
              
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-800">{event.title}</h3>
                      <div className="text-right">
                        <div className="text-sm font-medium text-purple-600">
                          {new Date(event.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </div>
                        <div className="text-xs text-gray-500">{event.time}</div>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm">{event.description}</p>
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-8">
                <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
                  View Full Calendar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">Contact Us</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Main Office</h4>
                    <p className="text-gray-600">(555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Email</h4>
                    <p className="text-gray-600">info@lincolnelementary.edu</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Address</h4>
                    <p className="text-gray-600">123 Education Lane<br />Learning City, LC 12345</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h4 className="font-medium text-gray-800 mb-4">School Hours</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700"><strong>Monday - Friday:</strong> 8:00 AM - 3:30 PM</p>
                  <p className="text-gray-700"><strong>Office Hours:</strong> 7:30 AM - 4:30 PM</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-100 rounded-2xl p-8 text-center">
              <div className="text-6xl mb-6">🗺</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Find Us</h3>
              <p className="text-gray-600 mb-6">
                Conveniently located in the heart of Learning City, with easy access to public transportation and ample parking.
              </p>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Get Directions
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">🏫</div>
                <h3 className="text-xl font-bold">Lincoln Elementary</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Nurturing young minds and building tomorrow's leaders through excellence in education.
              </p>
              <div className="flex gap-4">
                <Facebook className="h-6 w-6 text-gray-300 hover:text-white cursor-pointer" />
                <Twitter className="h-6 w-6 text-gray-300 hover:text-white cursor-pointer" />
                <Instagram className="h-6 w-6 text-gray-300 hover:text-white cursor-pointer" />
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Academic Programs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Enrollment</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Parent Resources</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Staff Directory</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Community Portal</h4>
              <p className="text-gray-300 mb-4">
                Access your personalized dashboard for grades, attendance, and school updates.
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors">
                <LogIn className="h-5 w-5" />
                Login Portal
              </button>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2025 Lincoln Elementary School. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SchoolHomepage;