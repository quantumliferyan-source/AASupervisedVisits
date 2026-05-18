import { MapPin, Phone, Mail } from 'lucide-react';

type Page = 'home' | 'what-are-supervised-visits' | 'areas-of-service' | 'contact';

interface AreasOfServiceProps {
  onNavigate?: (page: Page) => void;
}

export function AreasOfService({ onNavigate }: AreasOfServiceProps) {
  const primaryAreas = [
    { name: 'Los Angeles County', description: 'Full-service supervised visitation and exchange monitoring' },
    { name: 'Ventura County', description: 'Professional monitoring services throughout the county' },
    { name: 'San Fernando Valley', description: 'Experienced monitors serving the entire San Fernando Valley region' },
  ];

  const cities = [
    'Camarillo',
    'Oxnard',
    'Santa Clarita',
    'Thousand Oaks',
    'Los Angeles',
    'Ventura',
    'Calabasas',
    'Agoura Hills',
    'Malibu',
    'Santa Monica',
    'Burbank',
    'Glendale',
    'Pasadena',
    'Torrance',
    'Long Beach',
    'Santa Clarita',
    'Canyon Country',
    'Westlake Village',
    'Oak Park',
    'Simi Valley',
    'Port Hueneme',
  ];

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate?.('home'); }} className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <img src="/IMG_0292.jpg" alt="AA Supervised Visits Logo" className="w-12 h-12 object-contain" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AA Andrea Armstrong</h1>
                <p className="text-sm text-gray-600">Professional Supervised Visitation Monitors</p>
              </div>
            </a>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="/what-are-supervised-visits" onClick={(e) => { e.preventDefault(); onNavigate?.('what-are-supervised-visits'); }} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                What Are Supervised Visits?
              </a>
              <a href="/areas-of-service" onClick={(e) => { e.preventDefault(); onNavigate?.('areas-of-service'); }} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Areas of Service
              </a>
              <a href="/contact" onClick={(e) => { e.preventDefault(); onNavigate?.('contact'); }} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Contact Us
              </a>
            </nav>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Areas of Service
            </h1>
            <p className="text-xl text-gray-600">
              Professional Supervised Visitation Throughout Southern California
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {primaryAreas.map((area) => (
              <div key={area.name} className="bg-white border-2 border-blue-600 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <MapPin className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{area.name}</h3>
                <p className="text-gray-600">{area.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-8 mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Cities and Communities We Serve</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {cities.map((city) => (
                <div key={city} className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                  <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-gray-800 font-medium">{city}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-8 mb-16">
            <h2 className="text-3xl font-bold mb-4">Coverage Beyond Listed Areas</h2>
            <p className="text-xl text-blue-100 mb-6">
              AA Andrea Armstrong serves all surrounding areas throughout Southern California. If your location isn't listed above, we still may be able to help. Contact us to discuss your specific service area needs.
            </p>
            <a href="/contact" onClick={(e) => { e.preventDefault(); onNavigate?.('contact'); }} className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors font-bold">
              Request Service in Your Area
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Los Angeles County</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive supervised visitation services throughout Los Angeles County, from the San Fernando Valley to Long Beach, and everywhere in between.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Downtown Los Angeles</li>
                <li>• Westside communities</li>
                <li>• San Gabriel Valley</li>
                <li>• South Bay</li>
                <li>• Long Beach area</li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Ventura County</h3>
              <p className="text-gray-600 mb-4">
                Professional monitored visitation services throughout Ventura County, serving families in all major cities and surrounding communities.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Ventura</li>
                <li>• Oxnard</li>
                <li>• Camarillo</li>
                <li>• Thousand Oaks</li>
                <li>• Port Hueneme</li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">San Fernando Valley</h3>
              <p className="text-gray-600 mb-4">
                Complete visitation monitoring throughout the San Fernando Valley, including all major municipalities and surrounding areas.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Burbank</li>
                <li>• Glendale</li>
                <li>• Pasadena</li>
                <li>• Santa Clarita</li>
                <li>• Calabasas</li>
              </ul>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-8 mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose AA Andrea Armstrong?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="bg-green-600 rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center text-white font-bold">✓</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Extensive Regional Coverage</h3>
                  <p className="text-gray-600">Serving Los Angeles County, Ventura County, and all surrounding areas with professional expertise.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-green-600 rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center text-white font-bold">✓</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Flexible Scheduling</h3>
                  <p className="text-gray-600">We accommodate your schedule across all service areas with convenient visit locations.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-green-600 rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center text-white font-bold">✓</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Certified Professionals</h3>
                  <p className="text-gray-600">All our monitors are trained, certified, and experienced in family law visitation supervision.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-green-600 rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center text-white font-bold">✓</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Court-Approved Locations</h3>
                  <p className="text-gray-600">Neutral, secure meeting locations throughout our service areas approved by courts.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-green-600 rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center text-white font-bold">✓</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Detailed Documentation</h3>
                  <p className="text-gray-600">Professional reports from all visits provided to the court as required.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-green-600 rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center text-white font-bold">✓</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Compassionate Approach</h3>
                  <p className="text-gray-600">We understand the sensitivity of these situations and approach each family with care.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-lg p-8 text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Ready to Discuss Your Service Needs?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Whether you're located in Los Angeles, Ventura, or any surrounding area, AA Andrea Armstrong is here to provide professional supervised visitation services.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="/contact" onClick={(e) => { e.preventDefault(); onNavigate?.('contact'); }} className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors font-bold text-lg">
                Contact Us Today
              </a>
              <a href="tel:8188250134" className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-blue-800 transition-colors font-bold text-lg">
                Call for Service Area Details
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions About Our Service Areas</h2>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Do you serve my city?</h3>
              <p className="text-gray-600">
                We serve all of Los Angeles County, Ventura County, and surrounding areas. If your city isn't listed, please contact us directly—we may still be able to accommodate your needs.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">What if I live outside your listed service areas?</h3>
              <p className="text-gray-600">
                Contact AA Andrea Armstrong to discuss your specific location. We occasionally extend our services based on individual circumstances and may be able to accommodate requests from surrounding regions.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Where do supervised visits take place?</h3>
              <p className="text-gray-600">
                Supervised visits occur in neutral, court-approved locations throughout our service areas. We work with families to find convenient meeting locations that are safe and professional.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Can you travel to my preferred location?</h3>
              <p className="text-gray-600">
                We have flexibility in selecting meeting locations throughout our service areas. Discuss your preferences with our team when booking your supervised visits.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Are there additional fees for locations outside city centers?</h3>
              <p className="text-gray-600">
                Our pricing is consistent throughout our service areas. Contact us for a detailed rate quote based on your specific needs and location.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">Professional Supervised Visitation Services Throughout Los Angeles and Ventura Counties</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
