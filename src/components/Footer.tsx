import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-3 flex items-center space-x-2">
              <span>🌱</span>
              <span>Green IT</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Promoting sustainable technology practices across development, operations, and infrastructure.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-3">Key Benefits</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>♻️ Reduce carbon footprint</li>
              <li>💰 Lower operational costs</li>
              <li>⚡ Improve performance</li>
              <li>🌍 Protect the environment</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-3">Get Started</h3>
            <p className="text-gray-400 text-sm mb-3">
              Choose a category above to explore specific green IT principles and best practices.
            </p>
            <p className="text-gray-400 text-sm">
              Every small optimization contributes to a more sustainable digital future.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
          <p>
            © {new Date().getFullYear()} Green IT Principles | Built with React, TypeScript & Tailwind CSS
          </p>
          <p className="mt-2 text-xs">
            🌍 Optimized for minimal resource consumption | ⚡ Powered by efficient code
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
