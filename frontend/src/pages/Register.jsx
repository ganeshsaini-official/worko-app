import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { MdHandyman } from 'react-icons/md';
import { FiUser, FiTool, FiEye, FiEyeOff } from 'react-icons/fi';

const SERVICES = ['Electrician', 'Plumber', 'Mechanic', 'Cleaning', 'Salon', 'Carpenter', 'Painter', 'AC Repair'];
const AREAS = ['Malviya Nagar', 'Vaishali Nagar', 'C-Scheme', 'Mansarovar', 'Sanganer', 'Tonk Road', 'Ajmer Road', 'Sikar Road', 'Jhotwara', 'Murlipura'];

export default function Register() {
  const [params] = useSearchParams();
  const [role, setRole] = useState(params.get('role') || 'customer');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', mobile: '', password: '', confirmPassword: '',
    serviceCategory: '', area: '', city: 'Jaipur', experience: '', bio: ''
  });
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.mobile || !form.password) return toast.error('Please fill all required fields');
    if (form.password !== form.confirmPassword) return toast.error('Passwords do not match');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    if (role === 'provider' && (!form.serviceCategory || !form.area)) return toast.error('Service category and area are required');

    setLoading(true);
    try {
      const user = await register({ ...form, role });
      toast.success(`Account created! Welcome, ${user.name}! 🎉`);
      navigate(role === 'provider' ? '/provider/dashboard' : '/customer/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="rounded-xl p-2.5" style={{ backgroundColor: '#0f2544' }}>
              <MdHandyman className="text-orange-400 text-2xl" />
            </div>
            <span className="text-2xl font-bold text-gray-900">Worko</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
          <p className="text-gray-500 mt-1 text-sm">Join Worko for free</p>
        </div>

        {/* Role Toggle */}
        <div className="flex bg-gray-100 rounded-2xl p-1.5 mb-6">
          <button
            onClick={() => setRole('customer')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all ${role === 'customer' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <FiUser /> I need a service
          </button>
          <button
            onClick={() => setRole('provider')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all ${role === 'provider' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <FiTool /> I provide services
          </button>
        </div>

        <div className="card shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input type="text" placeholder="Ramesh Kumar" className="input-field"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number *</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium text-sm">+91</span>
                  <input type="tel" placeholder="9876543210" className="input-field pl-14"
                    value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} maxLength={10} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password *</label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} placeholder="Min 6 characters" className="input-field pr-12"
                    value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPass ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password *</label>
                <input type="password" placeholder="Repeat password" className="input-field"
                  value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} />
              </div>
            </div>

            {role === 'provider' && (
              <>
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-bold text-gray-800 mb-4">Professional Details</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Service Category *</label>
                      <select className="input-field" value={form.serviceCategory}
                        onChange={(e) => setForm({ ...form, serviceCategory: e.target.value })}>
                        <option value="">Select service</option>
                        {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Service Area *</label>
                      <select className="input-field" value={form.area}
                        onChange={(e) => setForm({ ...form, area: e.target.value })}>
                        <option value="">Select area</option>
                        {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Experience (years)</label>
                      <input type="number" placeholder="5" className="input-field" min="0" max="50"
                        value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                      <input type="text" placeholder="Jaipur" className="input-field"
                        value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Bio (optional)</label>
                    <textarea placeholder="Tell customers about your experience and skills..."
                      className="input-field resize-none" rows={3}
                      value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
                  </div>
                </div>
              </>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full text-center disabled:opacity-60">
              {loading ? 'Creating account...' : `Create ${role === 'provider' ? 'Provider' : 'Customer'} Account →`}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-orange-500 font-semibold hover:underline">Login here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
