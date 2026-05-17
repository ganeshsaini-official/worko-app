import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API } from '../context/AuthContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiStar, FiMapPin, FiPhone, FiMessageCircle, FiArrowLeft, FiClock } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';

const serviceEmoji = {
  Electrician: '⚡', Plumber: '🔧', Mechanic: '🔩', Cleaning: '🧹',
  Salon: '✂️', Carpenter: '🪚', Painter: '🎨', 'AC Repair': '❄️'
};

export default function ProviderProfile() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [provider, setProvider] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestForm, setRequestForm] = useState({ description: '', address: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProvider = async () => {
      try {
        const [provRes, ratRes] = await Promise.all([
          API.get(`/providers/${id}`),
          API.get(`/ratings/provider/${id}`)
        ]);
        setProvider(provRes.data);
        setRatings(ratRes.data);
      } catch {
        toast.error('Provider not found');
        navigate('/search');
      } finally {
        setLoading(false);
      }
    };
    fetchProvider();
  }, [id]);

  const handleRequestService = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    if (user.role !== 'customer') return toast.error('Only customers can request services');
    if (!requestForm.description || !requestForm.address) return toast.error('Please fill all fields');

    setSubmitting(true);
    try {
      await API.post('/requests', { providerId: id, ...requestForm });
      toast.success('Request sent! Provider will respond soon. 🎉');
      setShowRequestModal(false);
      setRequestForm({ description: '', address: '' });
      navigate('/customer/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send request');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
    </div>
  );

  if (!provider) return null;

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0f2544, #1e3a5f)' }} className="pb-24 pt-6 px-4">
        <div className="max-w-3xl mx-auto">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-blue-200 hover:text-white mb-6 transition-colors">
            <FiArrowLeft /> Back
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 -mt-16">
        {/* Profile Card */}
        <div className={`card shadow-lg mb-6 ${provider.isPremium ? 'border-amber-200 ring-1 ring-amber-200' : ''}`}>
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0"
              style={{ background: provider.isPremium ? 'linear-gradient(135deg, #f97316, #ea580c)' : '#f1f5f9' }}>
              {serviceEmoji[provider.serviceCategory] || '🔧'}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold text-gray-900">{provider.name}</h1>
                {provider.isPremium && <span className="badge-premium">⭐ Premium</span>}
                <MdVerified className="text-blue-500" size={20} />
              </div>

              <p className="text-orange-500 font-semibold mb-2">{provider.serviceCategory}</p>

              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <FiStar key={s} size={16} className={s <= Math.round(provider.rating) ? 'text-amber-400 fill-current' : 'text-gray-300'} />
                ))}
                <span className="text-sm text-gray-600 ml-1">
                  {provider.rating > 0 ? provider.rating.toFixed(1) : 'No ratings yet'}
                  {provider.totalRatings > 0 && ` (${provider.totalRatings} reviews)`}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1"><FiMapPin className="text-orange-400" /> {provider.area}, {provider.city}</span>
                {provider.experience > 0 && <span className="flex items-center gap-1"><FiClock className="text-orange-400" /> {provider.experience} years exp.</span>}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className={provider.availability ? 'badge-available' : 'badge-busy'}>
                <span className={`w-2 h-2 rounded-full inline-block ${provider.availability ? 'bg-green-500' : 'bg-red-500'}`}></span>
                {provider.availability ? 'Available Now' : 'Currently Busy'}
              </span>
            </div>
          </div>

          {provider.bio && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-gray-600 text-sm">{provider.bio}</p>
            </div>
          )}

          {provider.availability && (
            <div className="mt-5">
              {user?.role === 'customer' ? (
                <button onClick={() => setShowRequestModal(true)} className="btn-primary w-full sm:w-auto">
                  📋 Request Service
                </button>
              ) : !user ? (
                <button onClick={() => navigate('/login')} className="btn-primary w-full sm:w-auto">
                  Login to Request Service
                </button>
              ) : null}
            </div>
          )}
        </div>

        {/* Reviews */}
        <div className="card">
          <h2 className="font-bold text-gray-900 mb-4">Customer Reviews ({ratings.length})</h2>
          {ratings.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <div className="text-3xl mb-2">⭐</div>
              <p className="text-sm">No reviews yet. Be the first!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {ratings.map((r) => (
                <div key={r._id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-sm">
                        {r.fromUser?.name?.charAt(0) || 'U'}
                      </div>
                      <span className="font-semibold text-gray-800 text-sm">{r.fromUser?.name || 'Customer'}</span>
                    </div>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <FiStar key={s} size={12} className={s <= r.rating ? 'text-amber-400 fill-current' : 'text-gray-300'} />
                      ))}
                    </div>
                  </div>
                  {r.comment && <p className="text-gray-600 text-sm ml-10">{r.comment}</p>}
                  <p className="text-xs text-gray-400 ml-10 mt-1">{new Date(r.createdAt).toLocaleDateString('en-IN')}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Request Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg">Request Service</h3>
              <p className="text-sm text-gray-500 mt-1">from {provider.name}</p>
            </div>
            <form onSubmit={handleRequestService} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Problem Description *</label>
                <textarea placeholder="Describe the issue you're facing..."
                  className="input-field resize-none" rows={3}
                  value={requestForm.description}
                  onChange={(e) => setRequestForm({ ...requestForm, description: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Address *</label>
                <textarea placeholder="Full address where service is needed..."
                  className="input-field resize-none" rows={2}
                  value={requestForm.address}
                  onChange={(e) => setRequestForm({ ...requestForm, address: e.target.value })} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowRequestModal(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" disabled={submitting} className="btn-primary flex-1 disabled:opacity-60">
                  {submitting ? 'Sending...' : 'Send Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
