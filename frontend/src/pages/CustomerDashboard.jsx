import React, { useState, useEffect } from 'react';
import { useAuth, API } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiPhone, FiMessageCircle, FiStar, FiSearch, FiClock, FiMapPin } from 'react-icons/fi';

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700',
  accepted: 'bg-blue-100 text-blue-700',
  ongoing: 'bg-purple-100 text-purple-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const STATUS_LABELS = {
  pending: '⏳ Pending',
  accepted: '✅ Accepted',
  ongoing: '🔄 Ongoing',
  completed: '🎉 Completed',
  cancelled: '❌ Cancelled',
};

export default function CustomerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ratingModal, setRatingModal] = useState(null);
  const [ratingForm, setRatingForm] = useState({ rating: 5, comment: '' });

  const fetchRequests = async () => {
    try {
      const { data } = await API.get('/requests');
      setRequests(data);
    } catch {
      toast.error('Failed to load requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRequests(); }, []);

  const cancelRequest = async (requestId) => {
    if (!window.confirm('Cancel this request?')) return;
    try {
      await API.put(`/requests/${requestId}/status`, { status: 'cancelled', cancelReason: 'Cancelled by customer' });
      toast.success('Request cancelled');
      fetchRequests();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    }
  };

  const submitRating = async (e) => {
    e.preventDefault();
    try {
      await API.post('/ratings', { requestId: ratingModal._id, ...ratingForm });
      toast.success('Rating submitted! Thank you 🌟');
      setRatingModal(null);
      fetchRequests();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit rating');
    }
  };

  const activeRequests = requests.filter((r) => ['pending', 'accepted', 'ongoing'].includes(r.status));
  const pastRequests = requests.filter((r) => ['completed', 'cancelled'].includes(r.status));

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0f2544, #1e3a5f)' }} className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Hello, {user?.name?.split(' ')[0]}! 👋</h1>
              <p className="text-blue-200 text-sm mt-1">Manage your service requests</p>
            </div>
            <button onClick={() => navigate('/search')} className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2.5 rounded-xl transition-colors">
              <FiSearch size={16} /> Find Service
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            {[
              { label: 'Total Requests', value: requests.length, icon: '📋' },
              { label: 'Active', value: activeRequests.length, icon: '🔄' },
              { label: 'Completed', value: requests.filter(r => r.status === 'completed').length, icon: '✅' },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 rounded-xl p-3 text-center">
                <div className="text-xl mb-1">{s.icon}</div>
                <div className="text-xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-blue-200">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">No requests yet</h3>
            <p className="text-gray-500 mb-6">Find and book your first service</p>
            <button onClick={() => navigate('/search')} className="btn-primary">Browse Services</button>
          </div>
        ) : (
          <>
            {/* Active Requests */}
            {activeRequests.length > 0 && (
              <div className="mb-8">
                <h2 className="font-bold text-gray-900 text-lg mb-4">Active Requests ({activeRequests.length})</h2>
                <div className="space-y-4">
                  {activeRequests.map((req) => (
                    <RequestCard key={req._id} req={req} isCustomer
                      onCancel={() => cancelRequest(req._id)}
                      onRate={() => setRatingModal(req)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Past Requests */}
            {pastRequests.length > 0 && (
              <div>
                <h2 className="font-bold text-gray-900 text-lg mb-4">Past Requests</h2>
                <div className="space-y-4">
                  {pastRequests.map((req) => (
                    <RequestCard key={req._id} req={req} isCustomer
                      onRate={() => setRatingModal(req)}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Rating Modal */}
      {ratingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg">Rate {ratingModal.providerId?.name}</h3>
              <p className="text-sm text-gray-500">How was your experience?</p>
            </div>
            <form onSubmit={submitRating} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} type="button" onClick={() => setRatingForm({ ...ratingForm, rating: s })}
                      className={`text-3xl transition-transform hover:scale-110 ${s <= ratingForm.rating ? '' : 'opacity-30'}`}>
                      ⭐
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Comment (optional)</label>
                <textarea placeholder="Share your experience..."
                  className="input-field resize-none" rows={3}
                  value={ratingForm.comment} onChange={(e) => setRatingForm({ ...ratingForm, comment: e.target.value })} />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setRatingModal(null)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" className="btn-primary flex-1">Submit Rating</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function RequestCard({ req, isCustomer, onCancel, onRate }) {
  const contactVisible = ['accepted', 'ongoing', 'completed'].includes(req.status);
  const provider = req.providerId;
  const customer = req.customerId;

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLORS[req.status]}`}>
              {STATUS_LABELS[req.status]}
            </span>
            <span className="text-xs text-gray-400">{new Date(req.createdAt).toLocaleDateString('en-IN')}</span>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 font-bold">
              {provider?.name?.charAt(0) || '?'}
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">{provider?.name}</p>
              <p className="text-xs text-gray-500">{req.serviceCategory}</p>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-1">📋 {req.description}</p>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <FiMapPin size={12} className="text-orange-400" /> {req.address}
          </p>
        </div>

        <div className="flex flex-col gap-2 min-w-fit">
          {contactVisible && provider?.mobile && (
            <div className="flex gap-2">
              <a href={`tel:${provider.mobile}`} className="flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 px-3 py-1.5 rounded-xl text-xs font-semibold hover:bg-green-100 transition-colors">
                <FiPhone size={13} /> Call
              </a>
              <a href={`https://wa.me/91${provider.mobile}`} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-semibold hover:bg-emerald-100 transition-colors">
                <FiMessageCircle size={13} /> WhatsApp
              </a>
            </div>
          )}

          {req.status === 'pending' && onCancel && (
            <button onClick={onCancel} className="text-xs text-red-500 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-50 transition-colors font-semibold">
              Cancel Request
            </button>
          )}

          {req.status === 'completed' && onRate && (
            <button onClick={onRate} className="flex items-center gap-1.5 text-xs text-amber-600 border border-amber-200 bg-amber-50 px-3 py-1.5 rounded-xl hover:bg-amber-100 transition-colors font-semibold">
              <FiStar size={13} /> Rate Provider
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
