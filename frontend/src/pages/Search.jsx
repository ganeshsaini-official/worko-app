import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { API } from '../context/AuthContext';
import { FiSearch, FiMapPin, FiFilter, FiStar, FiPhone } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import toast from 'react-hot-toast';

const SERVICES = ['', 'Electrician', 'Plumber', 'Mechanic', 'Cleaning', 'Salon', 'Carpenter', 'Painter', 'AC Repair'];
const AREAS = ['', 'Malviya Nagar', 'Vaishali Nagar', 'C-Scheme', 'Mansarovar', 'Sanganer', 'Tonk Road', 'Ajmer Road'];

const serviceEmoji = {
  Electrician: '⚡', Plumber: '🔧', Mechanic: '🔩', Cleaning: '🧹',
  Salon: '✂️', Carpenter: '🪚', Painter: '🎨', 'AC Repair': '❄️'
};

export default function Search() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    service: params.get('service') || '',
    area: params.get('area') || '',
    name: '',
    available: false,
  });

  const fetchProviders = async () => {
    setLoading(true);
    try {
      const q = new URLSearchParams();
      if (filters.service) q.set('service', filters.service);
      if (filters.area) q.set('area', filters.area);
      if (filters.name) q.set('name', filters.name);
      if (filters.available) q.set('available', 'true');

      const { data } = await API.get(`/providers?${q.toString()}`);
      setProviders(data);
    } catch {
      toast.error('Failed to load providers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProviders(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProviders();
  };

  const StarRating = ({ rating }) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <FiStar key={s} size={12} className={s <= Math.round(rating) ? 'text-amber-400 fill-current' : 'text-gray-300'} />
      ))}
      <span className="text-xs text-gray-500 ml-0.5">{rating > 0 ? rating.toFixed(1) : 'New'}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div style={{ background: 'linear-gradient(135deg, #0f2544, #1e3a5f)' }} className="py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-white text-2xl font-bold mb-2">Find Service Providers</h1>
          <p className="text-blue-200 text-sm mb-6">Browse verified professionals in your area</p>

          <form onSubmit={handleSearch} className="bg-white rounded-2xl p-3 flex flex-wrap gap-3 shadow-lg">
            <div className="flex items-center gap-2 flex-1 min-w-40 px-3 border-r border-gray-100">
              <FiSearch className="text-gray-400 flex-shrink-0" />
              <input placeholder="Search by name..." className="flex-1 focus:outline-none text-sm text-gray-700"
                value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
            </div>

            <select className="flex-1 min-w-40 focus:outline-none text-sm text-gray-700 px-3"
              value={filters.service} onChange={(e) => setFilters({ ...filters, service: e.target.value })}>
              {SERVICES.map((s) => <option key={s} value={s}>{s || 'All Services'}</option>)}
            </select>

            <select className="flex-1 min-w-40 focus:outline-none text-sm text-gray-700 px-3 border-l border-gray-100"
              value={filters.area} onChange={(e) => setFilters({ ...filters, area: e.target.value })}>
              {AREAS.map((a) => <option key={a} value={a}>{a || 'All Areas'}</option>)}
            </select>

            <div className="flex items-center gap-2 px-3 border-l border-gray-100">
              <input type="checkbox" id="avail" className="accent-orange-500"
                checked={filters.available} onChange={(e) => setFilters({ ...filters, available: e.target.checked })} />
              <label htmlFor="avail" className="text-sm text-gray-600 whitespace-nowrap cursor-pointer">Available Now</label>
            </div>

            <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600 text-sm">
            {loading ? 'Searching...' : `${providers.length} provider${providers.length !== 1 ? 's' : ''} found`}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full">
            ⭐ Premium providers shown first
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="flex gap-3">
                  <div className="w-14 h-14 bg-gray-200 rounded-xl flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : providers.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">No providers found</h3>
            <p className="text-gray-500">Try changing your filters or area</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {providers.map((p) => (
              <div key={p._id}
                onClick={() => navigate(`/provider/${p._id}`)}
                className={`card cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-200 ${p.isPremium ? 'border-amber-200 ring-1 ring-amber-200' : ''}`}>
                {p.isPremium && (
                  <div className="flex items-center justify-between mb-3">
                    <span className="badge-premium">⭐ Premium</span>
                    <MdVerified className="text-blue-500" size={18} />
                  </div>
                )}

                <div className="flex gap-3 mb-4">
                  <div className="w-14 h-14 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl"
                    style={{ background: p.isPremium ? 'linear-gradient(135deg, #f97316, #ea580c)' : '#f1f5f9' }}>
                    {serviceEmoji[p.serviceCategory] || '🔧'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 truncate">{p.name}</h3>
                    <p className="text-sm text-gray-500">{p.serviceCategory}</p>
                    <StarRating rating={p.rating} />
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
                  <FiMapPin size={13} className="text-orange-400 flex-shrink-0" />
                  <span className="truncate">{p.area}, {p.city}</span>
                </div>

                {p.experience > 0 && (
                  <p className="text-xs text-gray-400 mb-3">{p.experience} years experience</p>
                )}

                <div className="flex items-center justify-between">
                  <span className={p.availability ? 'badge-available' : 'badge-busy'}>
                    <span className={`w-1.5 h-1.5 rounded-full inline-block ${p.availability ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    {p.availability ? 'Available Now' : 'Busy'}
                  </span>
                  <button className="text-xs font-semibold text-orange-500 hover:text-orange-600 flex items-center gap-1">
                    View Profile →
                  </button>
                </div>

                {p.totalRatings > 0 && (
                  <p className="text-xs text-gray-400 mt-2">{p.totalRatings} rating{p.totalRatings !== 1 ? 's' : ''}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
