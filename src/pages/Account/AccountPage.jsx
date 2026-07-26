import React, { useState, useEffect } from 'react';
import { User, Package, MapPin, ShieldCheck, Edit3, Save, CheckCircle2, LogOut, LogIn, Phone, Mail, Home } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency } from '../../utils/formatters';

export default function AccountPage() {
  const { user, updateUser, signOut, openAuthModal } = useAuth();
  const [activeTab, setActiveTab] = useState('profile'); // Default to profile so edit option is front & center

  // Form State for Profile Edit
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form State for Address Edit
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('');
  const [addressSaveSuccess, setAddressSaveSuccess] = useState(false);

  // Sync state whenever user changes
  useEffect(() => {
    if (user) {
      setFullName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      
      const addr = user.address || {};
      setStreet(addr.street || '1060 Cudahy Pl');
      setCity(addr.city || 'San Diego');
      setState(addr.state || 'CA');
      setZip(addr.zip || '92110');
      setCountry(addr.country || 'United States');
    } else {
      setFullName('John Doe');
      setEmail('john.doe@example.com');
      setPhone('+1 (555) 019-2834');
      setStreet('1060 Cudahy Pl');
      setCity('San Diego');
      setState('CA');
      setZip('92110');
      setCountry('United States');
    }
  }, [user]);

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    updateUser({
      name: fullName,
      email: email,
      phone: phone
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    updateUser({
      address: {
        street,
        city,
        state,
        zip,
        country
      }
    });
    setAddressSaveSuccess(true);
    setTimeout(() => setAddressSaveSuccess(false), 3000);
  };

  const orders = [
    { id: 'WM-948201', date: 'Jul 20, 2026', status: 'Delivered', total: 2499.00, itemsCount: 2 },
    { id: 'WM-831920', date: 'Jun 12, 2026', status: 'Completed', total: 349.99, itemsCount: 1 }
  ];

  const displayName = user?.name || fullName || 'John Doe';
  const displayEmail = user?.email || email || 'john.doe@example.com';
  const displayAvatar = user?.avatar || (displayName ? displayName.slice(0, 2).toUpperCase() : 'JD');

  return (
    <div className="py-8 min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* User Status / Top Banner */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-xs mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-purple-600 text-white font-black text-2xl rounded-2xl flex items-center justify-center shadow-lg shadow-purple-600/30 shrink-0">
              {displayAvatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">{displayName}</h1>
                <span className="text-[10px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full uppercase">
                  Gold Member
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                {displayEmail} {user?.phone ? `• ${user.phone}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full border border-emerald-200 flex items-center gap-1.5">
              <ShieldCheck size={16} /> Account Verified
            </span>

            {user ? (
              <button
                onClick={signOut}
                className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold px-4 py-2 rounded-full border border-red-200 transition cursor-pointer"
              >
                <LogOut size={14} /> Sign Out
              </button>
            ) : (
              <button
                onClick={() => openAuthModal('signin')}
                className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-4 py-2 rounded-full shadow-md transition cursor-pointer"
              >
                <LogIn size={14} /> Sign In / Register
              </button>
            )}
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Tabs */}
          <div className="lg:col-span-3 bg-white rounded-3xl border border-gray-100 p-4 shadow-xs space-y-1">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 p-3.5 rounded-2xl text-xs font-bold text-left transition cursor-pointer ${
                activeTab === 'profile' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-gray-700 hover:bg-purple-50'
              }`}
            >
              <User size={16} /> Edit Profile Details
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 p-3.5 rounded-2xl text-xs font-bold text-left transition cursor-pointer ${
                activeTab === 'orders' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-gray-700 hover:bg-purple-50'
              }`}
            >
              <Package size={16} /> My Orders
            </button>

            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full flex items-center gap-3 p-3.5 rounded-2xl text-xs font-bold text-left transition cursor-pointer ${
                activeTab === 'addresses' ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30' : 'text-gray-700 hover:bg-purple-50'
              }`}
            >
              <MapPin size={16} /> Shipping Addresses
            </button>
          </div>

          {/* Right Main Content */}
          <div className="lg:col-span-9 bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-xs">
            
            {/* PROFILE EDIT TAB */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <h3 className="font-extrabold text-lg text-gray-900 flex items-center gap-2">
                      <Edit3 size={18} className="text-purple-600" /> Edit Personal Details
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Update your account name, email address, and phone number below.
                    </p>
                  </div>
                  {saveSuccess && (
                    <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 animate-in fade-in">
                      <CheckCircle2 size={16} /> Changes Saved!
                    </div>
                  )}
                </div>

                <form onSubmit={handleProfileSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">
                        Full Name
                      </label>
                      <div className="relative">
                        <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:outline-none focus:border-purple-600 focus:bg-white transition"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:outline-none focus:border-purple-600 focus:bg-white transition"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 019-2834"
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:outline-none focus:border-purple-600 focus:bg-white transition"
                        />
                      </div>
                    </div>

                  </div>

                  <div className="pt-3 flex items-center gap-3">
                    <button
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase px-6 py-3 rounded-xl shadow-md shadow-purple-600/30 transition flex items-center gap-2 cursor-pointer"
                    >
                      <Save size={16} /> Save Profile Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* MY ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h3 className="font-extrabold text-lg text-gray-900 border-b pb-3">Recent Purchase History</h3>
                <div className="space-y-3">
                  {orders.map((ord) => (
                    <div key={ord.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-gray-900 block">Order Ref: {ord.id}</span>
                        <span className="text-gray-400">{ord.date} • {ord.itemsCount} Items</span>
                      </div>
                      <div className="text-right">
                        <span className="font-black text-purple-700 block">{formatCurrency(ord.total)}</span>
                        <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[10px]">
                          {ord.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SHIPPING ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <h3 className="font-extrabold text-lg text-gray-900 flex items-center gap-2">
                      <Home size={18} className="text-purple-600" /> Saved Delivery Address
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">Manage your primary shipping address for fast checkout.</p>
                  </div>
                  {addressSaveSuccess && (
                    <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 animate-in fade-in">
                      <CheckCircle2 size={16} /> Address Saved!
                    </div>
                  )}
                </div>

                <form onSubmit={handleAddressSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Street Address</label>
                    <input
                      type="text"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:outline-none focus:border-purple-600 focus:bg-white transition"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">City</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:outline-none focus:border-purple-600 focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">State / Province</label>
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:outline-none focus:border-purple-600 focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">ZIP Code</label>
                      <input
                        type="text"
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:outline-none focus:border-purple-600 focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Country</label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:outline-none focus:border-purple-600 focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-3 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase px-6 py-3 rounded-xl shadow-md shadow-purple-600/30 transition flex items-center gap-2 cursor-pointer"
                  >
                    <Save size={16} /> Save Address Details
                  </button>
                </form>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
