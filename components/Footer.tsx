
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-gray border-t border-brand-light-gray">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-brand-text-secondary">© {new Date().getFullYear()} ONE Supporter Share Platform. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="text-sm text-brand-text-secondary hover:text-brand-gold transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-brand-text-secondary hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-brand-text-secondary hover:text-brand-gold transition-colors">FAQ</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
