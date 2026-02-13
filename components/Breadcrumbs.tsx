
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (pathnames.length === 0) return null;

  return (
    <nav className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-8">
      <Link to="/" className="hover:text-black dark:hover:text-white transition-colors">Home</Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        return (
          <React.Fragment key={name}>
            <ChevronRight size={10} />
            {isLast ? (
              <span className="text-black dark:text-white truncate max-w-[150px]">{decodeURIComponent(name)}</span>
            ) : (
              <Link to={routeTo} className="hover:text-black dark:hover:text-white transition-colors">
                {decodeURIComponent(name)}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
