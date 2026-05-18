import { Shield, Calendar, FileText, Users, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { WhatAreSupervisedVisits } from './pages/WhatAreSupervisedVisits';
import { AreasOfService } from './pages/AreasOfService';
import { ContactForm } from './components/ContactForm';

type Page = 'home' | 'what-are-supervised-visits' | 'areas-of-service' | 'contact';

const PAGE_META: Record<Page, { title: string; description: string }> = {
  home: {
    title: 'Supervised Visitation California | Professional Monitors | AA Andrea Armstrong',
    description: 'Professional supervised visitation and court ordered visitation monitoring in Los Angeles and throughout California. Certified monitors, neutral meeting locations, and detailed court reports.',
  },
  'what-are-supervised-visits': {
    title: 'What Are Supervised Visits? | AA Andrea Armstrong',
    description: 'Learn about supervised visitation in California — when courts order it, what happens during visits, and how professional monitors help families navigate the process.',
  },
  'areas-of-service': {
    title: 'Areas of Service | Supervised Visitation Los Angeles & Ventura County | AA Andrea Armstrong',
    description: 'AA Andrea Armstrong provides professional supervised visitation services throughout Los Angeles County, Ventura County, and the San Fernando Valley, including Camarillo, Oxnard, Burbank, Pasadena, and more.',
  },
  contact: {
    title: 'Contact Us | Schedule a Supervised Visit | AA Andrea Armstrong',
    description: 'Contact AA Andrea Armstrong to schedule supervised visitation or monitored exchanges in California. Call 818-825-0134 or send a message to get started.',
  },
};

const PAGE_PATHS: Record<Page, string> = {
  home: '/',
  'what-are-supervised-visits': '/what-are-supervised-visits',
  'areas-of-service': '/areas-of-service',
  contact: '/contact',
};

function getPageFromPath(path: string): Page {
  if (path.startsWith('/what-are-supervised-visits')) return 'what-are-supervised-visits';
  if (path.startsWith('/areas-of-service')) return 'areas-of-service';
  if (path.startsWith('/contact')) return 'contact';
  return 'home';
}

function updateDocumentMeta(page: Page) {
  const meta = PAGE_META[page];
  document.title = meta.title;
  const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (descEl) descEl.content = meta.description;
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>(() =>
    getPageFromPath(window.location.pathname)
  );

  const navigate = (page: Page) => {
    window.history.pushState({}, '', PAGE_PATHS[page]);
    updateDocumentMeta(page);
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    updateDocumentMeta(currentPage);

    const handlePopState = () => {
      const page = getPageFromPath(window.location.pathname);
      updateDocumentMeta(page);
      setCurrentPage(page);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (currentPage === 'what-are-supervised-visits') {
    return <WhatAreSupervisedVisits onNavigate={navigate} />;
  }

  if (currentPage === 'areas-of-service') {
    return <AreasOfService onNavigate={navigate} />;
  }

  if (currentPage === 'contact') {
    return <ContactForm onNavigate={navigate} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <button onClick={() => navigate('home')} className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <img src="/IMG_0292.jpg" alt="AA Supervised Visits Logo" className="w-12 h-12 object-contain" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AA Andrea Armstrong</h1>
                <p className="text-sm text-gray-600">Professional Supervised Visitation Monitors</p>
              </div>
            </button>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="/what-are-supervised-visits" onClick={(e) => { e.preventDefault(); navigate('what-are-supervised-visits'); }} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                What Are Supervised Visits?
              </a>
              <a href="/areas-of-service" onClick={(e) => { e.preventDefault(); navigate('areas-of-service'); }} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Areas of Service
              </a>
              <a href="/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Contact Us
              </a>
            </nav>
          </div>
        </div>
      </header>

      <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Professional Supervised Visitation & Monitored Exchanges in California
            </h2>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              AA Andrea Armstrong provides professional supervised visitation and exchange monitoring services throughout California and Los Angeles. Our court-ordered visitation monitors ensure safe, neutral, and supportive environments for children and parents navigating custody arrangements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }} className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg shadow-lg hover:shadow-xl">
                Schedule Visit
              </a>
              <a href="/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }} className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-50 transition-colors font-medium text-lg border-2 border-blue-600">
                Request Information
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
              <div className="flex justify-center mb-4">
                <div className="bg-blue-600 p-4 rounded-full">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">15+ Years Experience</h3>
              <p className="text-gray-600">Trusted expertise in family visitation services</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-green-50 hover:bg-green-100 transition-colors">
              <div className="flex justify-center mb-4">
                <div className="bg-green-600 p-4 rounded-full">
                  <FileText className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Court-Recognized Reports</h3>
              <p className="text-gray-600">Detailed documentation accepted by courts</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-amber-50 hover:bg-amber-100 transition-colors">
              <div className="flex justify-center mb-4">
                <div className="bg-amber-600 p-4 rounded-full">
                  <Users className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Professional Monitors</h3>
              <p className="text-gray-600">Trained and certified supervision specialists</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-teal-50 hover:bg-teal-100 transition-colors">
              <div className="flex justify-center mb-4">
                <div className="bg-teal-600 p-4 rounded-full">
                  <Shield className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Neutral & Safe Environments</h3>
              <p className="text-gray-600">Comfortable spaces for meaningful connections</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Supervised Visitation Services in California</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive supervised visitation and exchange monitoring solutions tailored to meet court requirements and family needs throughout Los Angeles and California
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <Calendar className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Supervised Visitation in California</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Professional court-ordered visitation monitoring with trained and certified monitors. We provide supervised visitation throughout Los Angeles and California in safe, neutral environments, ensuring compliance with court orders while fostering positive family interactions and maintaining detailed documentation.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Community and in-home visit options</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Court-accepted detailed visit reports</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Flexible scheduling accommodating all parties</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Respectful, professional supervision</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <Users className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Supervised Exchanges in California</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Professional visitation monitor facilitation of supervised exchanges and child custody transitions. We provide neutral third-party monitoring throughout Los Angeles and California to ensure safe, conflict-free transitions and maintain thorough documentation for court compliance.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Safe, neutral exchange locations throughout California</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Complete documentation of all exchanges</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Experienced professionals managing transitions</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Reduced conflict and stress for families</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Professional Supervised Visitation in Los Angeles and California</h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Ready to schedule a supervised visitation or exchange? Contact our professional monitors today to discuss your court-ordered visitation needs. Our experienced team is here to help you navigate the process with professionalism and care.
              </p>
              <a href="/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }} className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors font-medium text-lg shadow-lg">
                Get Started Today
              </a>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Phone className="w-6 h-6 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-blue-100">818-825-0134</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="w-6 h-6 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-blue-100">amonitor4u@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-blue-100">Serving all of California</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src="/IMG_0292.jpg" alt="AA Andrea Armstrong Logo" className="w-10 h-10 object-contain" />
                <h3 className="text-xl font-bold text-white">AA Andrea Armstrong</h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Professional supervised visitation services providing safe, neutral environments for families throughout California.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="/" onClick={(e) => { e.preventDefault(); navigate('home'); }} className="hover:text-blue-400 transition-colors">Home</a></li>
                <li><a href="/what-are-supervised-visits" onClick={(e) => { e.preventDefault(); navigate('what-are-supervised-visits'); }} className="hover:text-blue-400 transition-colors">What Are Supervised Visits?</a></li>
                <li><a href="/areas-of-service" onClick={(e) => { e.preventDefault(); navigate('areas-of-service'); }} className="hover:text-blue-400 transition-colors">Areas of Service</a></li>
                <li><a href="/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }} className="hover:text-blue-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-4">Business Hours</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Monday - Friday: 8:00 AM - 6:00 PM</li>
                <li>Saturday: 9:00 AM - 5:00 PM</li>
                <li>Sunday: By Appointment</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 AA Andrea Armstrong. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
