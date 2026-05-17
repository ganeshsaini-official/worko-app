import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiUser, FiLogOut, FiGrid } from 'react-icons/fi';
import { MdHandyman } from 'react-icons/md';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-navy-900 rounded-xl p-2" style={{ backgroundColor: '#0f2544' }}>
              <MdHandyman className="text-orange-400 text-xl" />
            </div>
            <div>
              <span className="text-xl font-bold text-gray-900">Worko</span>
              <p className="text-xs text-gray-400 -mt-1 hidden sm:block">Local Service Marketplace</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/search" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">Find Services</Link>
            <Link to="/search?info=how" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">How it Works</Link>
            {!user && <Link to="/register?role=provider" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">Become a Provider</Link>}
          </div>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl px-4 py-2 transition-colors"
                >
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 font-bold text-sm">{user.name?.charAt(0).toUpperCase()}</span>
                  </div>
                  <span className="text-gray-700 font-medium text-sm">{user.name?.split(' ')[0]}</span>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-xs text-gray-400">Logged in as</p>
                      <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                      <span className={`text-xs font-medium ${user.role === 'provider' ? 'text-blue-600' : 'text-green-600'}`}>
                        {user.role === 'provider' ? '🔧 Provider' : '👤 Customer'}
                      </span>
                    </div>
                    <Link
                      to={user.role === 'provider' ? '/provider/dashboard' : '/customer/dashboard'}
                      className="flex items-center gap-2 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <FiGrid /> Dashboard
                    </Link>
                    <button
                      onClick={() => { handleLogout(); setDropdownOpen(false); }}
                      className="flex items-center gap-2 w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <FiLogOut /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-gray-900 font-medium px-4 py-2 transition-colors">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-5">Signup</Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button className="md:hidden text-gray-600" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <Link to="/search" className="block text-gray-700 font-medium py-2" onClick={() => setMenuOpen(false)}>Find Services</Link>
          {!user && <Link to="/register?role=provider" className="block text-gray-700 font-medium py-2" onClick={() => setMenuOpen(false)}>Become a Provider</Link>}
          {user ? (
            <>
              <Link to={user.role === 'provider' ? '/provider/dashboard' : '/customer/dashboard'} className="block text-gray-700 font-medium py-2" onClick={() => setMenuOpen(false)}>Dashboard</Link>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="block w-full text-left text-red-600 font-medium py-2">Logout</button>
            </>
          ) : (
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="btn-secondary flex-1 text-center text-sm" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="btn-primary flex-1 text-center text-sm" onClick={() => setMenuOpen(false)}>Signup</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
