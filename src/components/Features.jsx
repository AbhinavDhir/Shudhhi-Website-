import React from 'react';
export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Powerful Features, Simplified</h2>
          <p className="text-lg text-gray-500 mt-4 max-w-2xl mx-auto">Everything you need to permanently erase data and protect your digital life.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Feature 1 */}
          <div className="feature-card bg-gray-50 rounded-xl p-8 text-center border border-gray-200/80">
            <div className="bg-blue-100 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-6">
              <svg className="h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Multi-OS Support</h3>
            <p className="text-gray-500">Works seamlessly on Windows, macOS, and Linux systems.</p>
          </div>
          {/* Feature 2 */}
          <div className="feature-card bg-gray-50 rounded-xl p-8 text-center border border-gray-200/80">
            <div className="bg-blue-100 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-6">
              <svg className="h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Advanced Algorithms</h3>
            <p className="text-gray-500">Utilizes DoD 5220.22-M, Gutmann, and other secure wipe methods.</p>
          </div>
          {/* Feature 3 */}
          <div className="feature-card bg-gray-50 rounded-xl p-8 text-center border border-gray-200/80">
            <div className="bg-blue-100 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-6">
              <svg className="h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Detailed Reports</h3>
            <p className="text-gray-500">Generate certified, tamper-proof reports for audit and compliance.</p>
          </div>
          {/* Feature 4 */}
          <div className="feature-card bg-gray-50 rounded-xl p-8 text-center border border-gray-200/80">
            <div className="bg-blue-100 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-6">
              <svg className="h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Simultaneous Wiping</h3>
            <p className="text-gray-500">Performs data wiping on multiple drives at once, saving time and resources.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
