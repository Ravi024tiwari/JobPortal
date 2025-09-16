import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Responsive grid: 1 col on mobile, 2 on md, 4 on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1 */}
          <div>
            <h2 className="text-white font-semibold text-lg mb-4">JobPortal</h2>
            <p className="text-sm leading-relaxed">
              Your trusted platform to find jobs, hire talent, and build careers.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-white font-semibold text-md mb-3">For Job Seekers</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/jobs" className="hover:text-white">Browse Jobs</Link></li>
              <li><Link to="/categories" className="hover:text-white">Categories</Link></li>
              <li><Link to="/companies" className="hover:text-white">Companies</Link></li>
              <li><Link to="/resources" className="hover:text-white">Resources</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-white font-semibold text-md mb-3">For Employers</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/post-job" className="hover:text-white">Post a Job</Link></li>
              <li><Link to="/dashboard" className="hover:text-white">Employer Dashboard</Link></li>
              <li><Link to="/plans" className="hover:text-white">Pricing Plans</Link></li>
              <li><Link to="/support" className="hover:text-white">Support</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-white font-semibold text-md mb-3">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>Email: support@jobportal.com</li>
              <li>Phone: +91 98765 43210</li>
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm">
          © {new Date().getFullYear()} JobPortal. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
