import { CheckCircle2, AlertCircle, Heart, Scale, FileText } from 'lucide-react';

type Page = 'home' | 'what-are-supervised-visits' | 'areas-of-service' | 'contact';

interface WhatAreSupervisedVisitsProps {
  onNavigate?: (page: Page) => void;
}

export function WhatAreSupervisedVisits({ onNavigate }: WhatAreSupervisedVisitsProps) {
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
              What Are Supervised Visits?
            </h1>
            <p className="text-xl text-gray-600">
              Understanding Supervised Visitation in California
            </p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Definition</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              <strong>Supervised visitation</strong> is when a neutral third party observes a visit between a parent and child to ensure the safety and wellbeing of the child. A professional visitation monitor facilitates these court-ordered visits in safe, secure environments while remaining impartial and documenting interactions as required by the court.
            </p>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">When Are Supervised Visits Ordered?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-4 p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <AlertCircle className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Safety Concerns</h3>
                  <p className="text-gray-600">
                    When there are documented safety risks, substance abuse issues, or concerns about child neglect or abuse, the court may order supervised visitation to protect the child while maintaining the parent-child relationship.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <Heart className="w-8 h-8 text-rose-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Relationship Rebuilding</h3>
                  <p className="text-gray-600">
                    When a parent and child need to rebuild their relationship after a prolonged separation or estrangement, supervised visitation provides a structured, safe environment for reconnection.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <Scale className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Domestic Conflict</h3>
                  <p className="text-gray-600">
                    When there has been domestic violence or significant conflict between parents, supervised visitation prevents conflict exposure and creates a neutral environment for the child to maintain their relationship with both parents.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <FileText className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Court Requirements</h3>
                  <p className="text-gray-600">
                    The court may order supervised visitation as part of custody arrangements, requiring a professional monitor to ensure compliance with court orders and document all interactions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-8 mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">What Happens During a Supervised Visit?</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900">Professional Monitor Present</h3>
                  <p className="text-gray-600">A trained and certified professional visitation monitor is present throughout the entire visit to observe interactions and ensure safety.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900">Observation & Documentation</h3>
                  <p className="text-gray-600">The monitor observes and documents the visit, including the quality of interaction, any behavioral concerns, and compliance with court orders. This documentation is often submitted to the court.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900">Safe, Neutral Environment</h3>
                  <p className="text-gray-600">Visits take place in neutral, safe locations throughout California and Los Angeles, ensuring neither parent has a home advantage and the child feels secure.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900">Professional Facilitation</h3>
                  <p className="text-gray-600">The professional monitor may facilitate conversation starters, manage time, and intervene if needed to maintain a positive and safe environment during the visitation.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900">Court-Accepted Reports</h3>
                  <p className="text-gray-600">Detailed visit reports are provided to the court, documenting all observations, interactions, and any issues that may affect custody or visitation decisions.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Benefits of Professional Supervised Visitation</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Child Safety</h3>
                <p className="text-gray-600">Professional monitoring ensures the child's safety and wellbeing throughout every visit, with trained monitors ready to intervene if necessary.</p>
              </div>

              <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Neutral Documentation</h3>
                <p className="text-gray-600">Impartial, objective reports from trained monitors provide the court with accurate information about parent-child interactions for custody decisions.</p>
              </div>

              <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Relationship Preservation</h3>
                <p className="text-gray-600">Supervised visits allow children to maintain meaningful relationships with both parents in a structured, conflict-free environment.</p>
              </div>

              <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Conflict Reduction</h3>
                <p className="text-gray-600">A neutral third party facilitates exchanges and visits, reducing direct conflict between parents and protecting children from exposure to parental tensions.</p>
              </div>

              <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Court Compliance</h3>
                <p className="text-gray-600">Professional monitors ensure all court-ordered visitation requirements are met and documented, protecting all parties legally.</p>
              </div>

              <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Professional Expertise</h3>
                <p className="text-gray-600">Experienced monitors bring training in family dynamics, child development, and conflict de-escalation to each supervised visitation.</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-lg p-8 text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Need Supervised Visitation in California?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              AA Andrea Armstrong provides professional supervised visitation monitoring throughout Los Angeles and California. Our certified monitors are experienced in facilitating safe, supportive visits.
            </p>
            <a href="/contact" onClick={(e) => { e.preventDefault(); onNavigate?.('contact'); }} className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors font-bold text-lg">
              Contact Us Today
            </a>
          </div>

          <div className="prose max-w-none text-gray-700">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>

            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">How long do supervised visits typically last?</h3>
                <p className="text-gray-600">Visit length varies based on court orders and family circumstances, typically ranging from 1-3 hours. Your professional monitor will follow specific court-ordered guidelines.</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Can supervised visits eventually transition to unsupervised?</h3>
                <p className="text-gray-600">Yes, as families demonstrate safety, stability, and positive interactions, the court may modify orders to allow unsupervised visitation. The professional monitor's documentation supports this transition.</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Where do supervised exchanges take place?</h3>
                <p className="text-gray-600">Supervised exchanges and visits occur in neutral, safe locations throughout California and Los Angeles, arranged by your professional visitation monitor.</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">What does the monitor report to the court?</h3>
                <p className="text-gray-600">Professional monitors provide detailed, objective reports documenting parent-child interactions, adherence to court orders, any behavioral concerns, and recommendations regarding the safety and appropriateness of future visitation arrangements.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">Professional Supervised Visitation Monitoring in California and Los Angeles</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
