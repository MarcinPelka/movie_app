import { Link, useLocation } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { selectFavoritesCount } from '../store/favoritesSlice';
import { Home, Heart } from 'lucide-react';

const Navigation = () => {
  const location = useLocation();
  const favoritesCount = useAppSelector(selectFavoritesCount);

  const navItems = [
    { path: '/', label: 'Home', Icon: Home },
    { path: '/favorites', label: 'Favorites', Icon: Heart },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white shadow-lg border-b relative z-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors duration-200">
              🎬 MovieApp
            </Link>
          </div>

          <div className="flex space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative ${
                  isActive(item.path)
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <item.Icon className="w-4 h-4" />
                <span>{item.label}</span>
                
                {item.path === '/favorites' && favoritesCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-semibold leading-none">
                    {favoritesCount > 99 ? '99+' : favoritesCount}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
