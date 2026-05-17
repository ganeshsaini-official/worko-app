import React, { useState, useEffect } from 'react';
import { useAuth, API } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiPhone, FiMessageCircle, FiToggleLeft, FiToggleRight, FiStar, FiMapPin, FiClock } from 'react-icons/fi';
import { MdVerified, MdWorkspacePremium } from 'react-icons/md';

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700',
  accepted: 'bg-blue-100 text-blue-700',
  ongoing: 'bg-purple-100 text-purple-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const STATUS_LABELS = {
  pending: '⏳ Pending', accepted: '✅ Accepted', ongoing: '🔄 Ongoing',
  completed: '🎉 Completed', cancelled: '❌ Cancelled',
};

export default function ProviderDashboard() {
  const { user, setUser } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(false);
  const [upgrading, setUpgrading] = useState(false);
  const [activeTab, setActiveTab] = useState('active');
  const [subStatus, setSubStatus] = useState(null);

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

  const fetchSubStatus = async () => {
    try {
      const { data } = await API.get('/subscription/status');
      setSubStatus(data);
    } catch {}
  };

  useEffect(() => {
    fetchRequests();
    fetchSubStatus();
  }, []);

  const toggleAvailability = async () => {
    setToggling(true);
    try {
      const { data } = await API.put('/providers/availability');
      setUser({ ...user, availability: data.availability });
      localStorage.setItem('worko_user', JSON.stringify({ ...user, availability: data.availability }));
      toast.success(data.message);
    } catch {
      toast.error('Failed to toggle availability');
    } finally {
      setToggling(false);
    }
  };

  const upgradeToPremium = async () => {
    if (!window.confirm('Upgrade to Premium for ₹299/month? (Mock payment)')) return;
    setUpgrading(true);
    try {
      const { data } = await API.post('/subscription/upgrade');
      toast.success(data.message);
      setUser({ ...user, isPremium: true });
      localStorage.setItem('worko_user', JSON.stringify({ ...user, isPremium: true }));
      fetchSubStatus();
    } catch {
      toast.error('Upgrade failed');
    } finally {
      setUpgrading(false);
    }
  };

  const updateStatus = async (requestId, status) => {
    try {
      await API.put(`/requests/${requestId}/status`, { status });
      toast.success(`Request ${status}!`);
      fetchRequests();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    }
  };

  const activeReqs = requests.filter((r) => ['pending', 'accepted', 'ongoing'].includes(r.status));
  const pastReqs = requests.filter((r) => ['completed', 'cancelled'].includes(r.status));
  const displayedRequests = activeTab === 'active' ? activeReqs : pastReqs;
  const pendingCount = requests.filter((r) => r.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0f2544, #1e3a5f)' }} className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
                {user?.isPremium && <MdWorkspacePremium className="text-amber-400" size={24} />}
                <MdVerified className="text-blue-300" size={20} />
              </div>
              <p className="text-blue-200 text-sm">{user?.serviceCategory} · {user?.area}</p>
            </div>

            {/* Availability toggle */}
            <button onClick={toggleAvailability} disabled={toggling}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all border-2 ${
                user?.availability
                  ? 'bg-green-500/20 border-green-400 text-green-300 hover:bg-green-500/30'
                  : 'bg-red-500/20 border-red-400 text-red-300 hover:bg-red-500/30'
              }`}>
              {user?.availability ? <FiToggleRight size={20} /> : <FiToggleLeft size={20} />}
              {toggling ? 'Updating...' : user?.availability ? 'Available' : 'Busy'}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            {[
              { label: 'Total Jobs', value: requests.length, icon: '📋' },
              { label: 'Pending', value: pendingCount, icon: '⏳', highlight: pendingCount > 0 },
              { label: 'Completed', value: requests.filter(r => r.status === 'completed').length, icon: '✅' },
              { label: 'My Rating', value: user?.rating > 0 ? `${user.rating}⭐` : 'New', icon: '🌟' },
            ].map((s) => (
              <div key={s.label} className={`rounded-xl p-3 text-center ${s.highlight ? 'bg-orange-500/20 border border-orange-400/30' : 'bg-white/10'}`}>
                <div className="text-xl mb-1">{s.icon}</div>
                <div className={`text-xl font-bold ${s.highlight ? 'text-orange-300' : 'text-white'}`}>{s.value}</div>
                <div className="text-xs text-blue-200">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Premium & Profile cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {/* Premium Card */}
          <div className={`card ${user?.isPremium ? 'border-amber-200 bg-amber-50/30' : ''}`}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <MdWorkspacePremium className={user?.isPremium ? 'text-amber-500' : 'text-gray-400'} size={24} />
                  <h3 className="font-bold text-gray-900">{user?.isPremium ? 'Premium Active' : 'Go Premium'}</h3>
                </div>
                {user?.isPremium ? (
                  <>
                    <p className="text-sm text-green-700 font-medium">✅ You appear at the top of search!</p>
                    {subStatus?.daysRemaining > 0 && (
                      <p className="text-xs text-gray-500 mt-1">{subStatus.daysRemaining} days remaining</p>
                    )}
                  </>
                ) : (
                  <>
                    <p className="text-sm text-gray-600 mb-1">Appear at the top of search results</p>
                    <p className="text-xs text-gray-400">Get verified badge & priority listing</p>
                  </>
                )}
              </div>
              {!user?.isPremium && (
                <button onClick={upgradeToPremium} disabled={upgrading}
                  className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-4 py-2 rounded-xl text-sm transition-colors flex-shrink-0 disabled:opacity-60">
                  {upgrading ? '...' : '₹299/mo'}
                </button>
              )}
            </div>
          </div>

          {/* Profile Summary */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-3">Profile Summary</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2"><FiMapPin className="text-orange-400" size={14} />{user?.area}, {user?.city || 'Jaipur'}</div>
              {user?.experience > 0 && <div className="flex items-center gap-2"><FiClock className="text-orange-400" size={14} />{user.experience} years experience</div>}
              <div className="flex items-center gap-2">
                <FiStar className="text-amber-400" size={14} />
                {user?.rating > 0 ? `${user.rating} rating from ${user?.totalRatings} reviews` : 'No ratings yet'}
              </div>
            </div>
          </div>
        </div>

        {/* Requests */}
        <div className="flex gap-3 mb-6">
          <button onClick={() => setActiveTab('active')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${activeTab === 'active' ? 'bg-navy-900 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
            style={activeTab === 'active' ? { backgroundColor: '#0f2544' } : {}}>
            Active Requests
            {pendingCount > 0 && (
              <span className="bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{pendingCount}</span>
            )}
          </button>
          <button onClick={() => setActiveTab('past')}
            className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${activeTab === 'past' ? 'bg-navy-900 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
            style={activeTab === 'past' ? { backgroundColor: '#0f2544' } : {}}>
            Past Requests ({pastReqs.length})
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
          </div>
        ) : displayedRequests.length === 0 ? (
          <div className="text-center py-16 card">
            <div className="text-5xl mb-3">{activeTab === 'active' ? '📭' : '📋'}</div>
            <h3 className="font-bold text-gray-700">No {activeTab} requests</h3>
            <p className="text-gray-400 text-sm mt-1">
              {activeTab === 'active' ? 'New requests will appear here' : 'Completed jobs will show here'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {displayedRequests.map((req) => (
              <ProviderRequestCard key={req._id} req={req} onUpdateStatus={updateStatus} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProviderRequestCard({ req, onUpdateStatus }) {
  const contactVisible = ['accepted', 'ongoing', 'completed'].includes(req.status);
  const customer = req.customerId;

  return (
    <div className={`card hover:shadow-md transition-shadow ${req.status === 'pending' ? 'border-orange-200 ring-1 ring-orange-100' : ''}`}>
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLORS[req.status]}`}>
              {STATUS_LABELS[req.status]}
            </span>
            <span className="text-xs text-gray-400">{new Date(req.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-700 font-bold text-sm flex-shrink-0">
              {customer?.name?.charAt(0) || '?'}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{customer?.name || 'Customer'}</p>
              {contactVisible && customer?.mobile && (
                <p className="text-xs text-gray-500">📞 {customer.mobile}</p>
              )}
            </div>
          </div>

          <p className="text-sm text-gray-700 mb-2">📋 <span className="font-medium">Problem:</span> {req.description}</p>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <FiMapPin size={12} className="text-orange-400" /> {req.address}
          </p>
        </div>

        <div className="flex flex-col gap-2 min-w-fit">
          {/* Contact buttons */}
          {contactVisible && customer?.mobile && (
            <div className="flex gap-2">
              <a href={`tel:${customer.mobile}`} className="flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 px-3 py-1.5 rounded-xl text-xs font-semibold hover:bg-green-100 transition-colors">
                <FiPhone size={13} /> Call
              </a>
              <a href={`https://wa.me/91${customer.mobile}`} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-semibold hover:bg-emerald-100 transition-colors">
                <FiMessageCircle size={13} /> WhatsApp
              </a>
            </div>
          )}

          {/* Action buttons */}
          {req.status === 'pending' && (
            <div className="flex gap-2">
              <button onClick={() => onUpdateStatus(req._id, 'accepted')}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-xl text-xs transition-colors">
                ✅ Accept
              </button>
              <button onClick={() => onUpdateStatus(req._id, 'cancelled')}
                className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-semibold px-4 py-2 rounded-xl text-xs transition-colors">
                ❌ Decline
              </button>
            </div>
          )}

          {req.status === 'accepted' && (
            <button onClick={() => onUpdateStatus(req._id, 'ongoing')}
              className="bg-purple-500 hover:bg-purple-600 text-white font-semibold px-4 py-2 rounded-xl text-xs transition-colors">
              🔄 Mark Ongoing
            </button>
          )}

          {req.status === 'ongoing' && (
            <button onClick={() => onUpdateStatus(req._id, 'completed')}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-xl text-xs transition-colors">
              🎉 Mark Completed
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
