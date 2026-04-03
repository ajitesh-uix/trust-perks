import React, { useState, useEffect } from 'react';
import { Coffee, Users, TrendingUp, Gift, Plus, Search, Edit2, Trash2, QrCode, Moon, Sun, Check, X, Smartphone } from 'lucide-react';

// Loyalty tier configuration
const LOYALTY_TIERS = {
  NONE: { name: 'New', discount: 0, minVisits: 0, color: 'bg-gray-100 text-gray-700 border-gray-300' },
  BRONZE: { name: 'Bronze', discount: 5, minVisits: 10, color: 'bg-amber-50 text-amber-700 border-amber-300' },
  SILVER: { name: 'Silver', discount: 10, minVisits: 20, color: 'bg-slate-50 text-slate-700 border-slate-400' },
  GOLD: { name: 'Gold', discount: 15, minVisits: 50, color: 'bg-yellow-50 text-yellow-700 border-yellow-400' }
};

// Calculate loyalty tier and discount based on visits
const getDiscount = (visits) => {
  if (visits >= 50) return { tier: 'GOLD', ...LOYALTY_TIERS.GOLD };
  if (visits >= 20) return { tier: 'SILVER', ...LOYALTY_TIERS.SILVER };
  if (visits >= 10) return { tier: 'BRONZE', ...LOYALTY_TIERS.BRONZE };
  return { tier: 'NONE', ...LOYALTY_TIERS.NONE };
};

// Generate dummy customers
const generateDummyCustomers = () => [
  { id: '1', name: 'Rajesh Kumar', phone: '+91 98765 43210', visits: 52, createdAt: new Date('2024-01-15') },
  { id: '2', name: 'Priya Sharma', phone: '+91 98765 43211', visits: 28, createdAt: new Date('2024-02-01') },
  { id: '3', name: 'Amit Patel', phone: '+91 98765 43212', visits: 15, createdAt: new Date('2024-02-20') },
  { id: '4', name: 'Sneha Singh', phone: '+91 98765 43213', visits: 8, createdAt: new Date('2024-03-05') },
  { id: '5', name: 'Vikram Mehta', phone: '+91 98765 43214', visits: 45, createdAt: new Date('2024-01-10') },
  { id: '6', name: 'Ananya Desai', phone: '+91 98765 43215', visits: 3, createdAt: new Date('2024-03-15') },
  { id: '7', name: 'Rohan Gupta', phone: '+91 98765 43216', visits: 22, createdAt: new Date('2024-02-10') },
  { id: '8', name: 'Kavya Reddy', phone: '+91 98765 43217', visits: 67, createdAt: new Date('2023-12-01') },
];

// Toast notification component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-sm border animate-slide-up ${
      type === 'success' ? 'bg-emerald-50/95 border-emerald-200 text-emerald-800' : 'bg-red-50/95 border-red-200 text-red-800'
    }`}>
      {type === 'success' ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
      <span className="font-medium">{message}</span>
    </div>
  );
};

// Tier badge component
const TierBadge = ({ tier, size = 'md' }) => {
  const tierData = LOYALTY_TIERS[tier];
  const sizeClasses = size === 'lg' ? 'px-4 py-2 text-base' : size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm';
  
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border-2 font-semibold ${tierData.color} ${sizeClasses}`}>
      <Coffee className={size === 'lg' ? 'w-5 h-5' : size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />
      {tierData.name}
    </span>
  );
};

// Stat card component
const StatCard = ({ icon: Icon, label, value, trend, color }) => (
  <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 dark:border-slate-700">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-2">{label}</p>
        <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{value}</p>
        {trend && <p className={`text-sm font-medium ${trend > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last month
        </p>}
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
    </div>
  </div>
);

// Dashboard component
const Dashboard = ({ customers }) => {
  const stats = {
    totalCustomers: customers.length,
    totalOrders: customers.reduce((sum, c) => sum + c.visits, 0),
    activeCustomers: customers.filter(c => c.visits >= 10).length,
    totalDiscounts: customers.reduce((sum, c) => {
      const discount = getDiscount(c.visits).discount;
      return sum + (c.visits * 100 * discount / 100); // Assuming ₹100 avg order
    }, 0)
  };

  const tierDistribution = {
    GOLD: customers.filter(c => c.visits >= 50).length,
    SILVER: customers.filter(c => c.visits >= 20 && c.visits < 50).length,
    BRONZE: customers.filter(c => c.visits >= 10 && c.visits < 20).length,
    NONE: customers.filter(c => c.visits < 10).length,
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-3">
            <Coffee className="w-10 h-10 text-amber-600" />
            Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">Welcome back! Here's your cafe overview</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Users} label="Total Customers" value={stats.totalCustomers} trend={12} color="bg-gradient-to-br from-blue-500 to-blue-600" />
        <StatCard icon={TrendingUp} label="Total Orders" value={stats.totalOrders} trend={8} color="bg-gradient-to-br from-emerald-500 to-emerald-600" />
        <StatCard icon={Gift} label="Active Loyalists" value={stats.activeCustomers} trend={15} color="bg-gradient-to-br from-purple-500 to-purple-600" />
        <StatCard icon={Coffee} label="Discounts Given" value={`₹${stats.totalDiscounts.toLocaleString()}`} color="bg-gradient-to-br from-amber-500 to-amber-600" />
      </div>

      {/* Loyalty Tiers Overview */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-700">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Loyalty Tiers Distribution</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {Object.entries(tierDistribution).map(([tier, count]) => (
            <div key={tier} className="text-center p-6 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 hover:scale-105 transition-transform duration-300">
              <TierBadge tier={tier} size="lg" />
              <p className="text-4xl font-bold text-slate-900 dark:text-white mt-4">{count}</p>
              <p className="text-slate-500 dark:text-slate-400 mt-1">customers</p>
              <div className="mt-3 text-sm font-semibold text-amber-600 dark:text-amber-400">
                {LOYALTY_TIERS[tier].discount}% discount
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-700">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Top Loyalists</h2>
        <div className="space-y-4">
          {customers
            .sort((a, b) => b.visits - a.visits)
            .slice(0, 5)
            .map((customer) => {
              const tierInfo = getDiscount(customer.visits);
              return (
                <div key={customer.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-lg">
                      {customer.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{customer.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{customer.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{customer.visits}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">visits</p>
                    </div>
                    <TierBadge tier={tierInfo.tier} />
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

// Customer list component
const CustomerList = ({ customers, onEdit, onDelete, onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTier, setFilterTier] = useState('ALL');

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm);
    const tierInfo = getDiscount(customer.visits);
    const matchesTier = filterTier === 'ALL' || tierInfo.tier === filterTier;
    return matchesSearch && matchesTier;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <Users className="w-10 h-10 text-blue-600" />
          Customers
        </h1>
        <button
          onClick={() => onSelect(null)}
          className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Customer
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:border-amber-500 dark:focus:border-amber-400 outline-none transition-colors"
            />
          </div>
          <select
            value={filterTier}
            onChange={(e) => setFilterTier(e.target.value)}
            className="px-6 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:border-amber-500 dark:focus:border-amber-400 outline-none transition-colors font-medium"
          >
            <option value="ALL">All Tiers</option>
            <option value="GOLD">Gold</option>
            <option value="SILVER">Silver</option>
            <option value="BRONZE">Bronze</option>
            <option value="NONE">New</option>
          </select>
        </div>
      </div>

      {/* Customer Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-600">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">Customer</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">Phone</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700 dark:text-slate-300">Visits</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700 dark:text-slate-300">Tier</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700 dark:text-slate-300">Discount</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700 dark:text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredCustomers.map((customer) => {
                const tierInfo = getDiscount(customer.visits);
                return (
                  <tr key={customer.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold">
                          {customer.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">{customer.name}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">ID: {customer.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{customer.phone}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-bold text-lg">
                        {customer.visits}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <TierBadge tier={tierInfo.tier} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{tierInfo.discount}%</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => onEdit(customer)}
                          className="p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => onDelete(customer.id)}
                          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400 text-lg">No customers found</p>
        </div>
      )}
    </div>
  );
};

// Customer form component
const CustomerForm = ({ customer, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: customer?.name || '',
    phone: customer?.phone || '',
    visits: customer?.visits || 0
  });

  const tierInfo = getDiscount(formData.visits);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
          {customer ? 'Edit Customer' : 'Add New Customer'}
        </h1>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-700">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Customer Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:border-amber-500 dark:focus:border-amber-400 outline-none transition-colors"
              placeholder="Enter customer name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:border-amber-500 dark:focus:border-amber-400 outline-none transition-colors"
              placeholder="+91 XXXXX XXXXX"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Number of Visits
            </label>
            <input
              type="number"
              min="0"
              value={formData.visits}
              onChange={(e) => setFormData({ ...formData, visits: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:border-amber-500 dark:focus:border-amber-400 outline-none transition-colors"
            />
          </div>

          {/* Loyalty Preview */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-2 border-amber-200 dark:border-amber-700">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Loyalty Preview</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Current Tier</p>
                <TierBadge tier={tierInfo.tier} size="lg" />
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Eligible Discount</p>
                <p className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">{tierInfo.discount}%</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 px-6 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {customer ? 'Update Customer' : 'Add Customer'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-4 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-xl font-semibold transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// QR Code Modal
const QRCodeModal = ({ customer, onClose }) => {
  const qrData = `LOYALTY:${customer.id}:${customer.name}`;
  
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full shadow-2xl animate-scale-in">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Customer QR Code</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>
        
        <div className="text-center space-y-6">
          <div className="bg-white p-6 rounded-2xl inline-block border-4 border-amber-500">
            <div className="w-48 h-48 bg-slate-100 flex items-center justify-center rounded-xl">
              <QrCode className="w-32 h-32 text-slate-400" />
              <div className="absolute text-xs text-slate-500 mt-32">QR: {customer.id}</div>
            </div>
          </div>
          
          <div>
            <p className="font-semibold text-slate-900 dark:text-white text-lg">{customer.name}</p>
            <p className="text-slate-500 dark:text-slate-400">{customer.phone}</p>
            <TierBadge tier={getDiscount(customer.visits).tier} size="lg" />
          </div>
          
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Scan this code at checkout for instant loyalty benefits
          </p>
        </div>
      </div>
    </div>
  );
};

// WhatsApp Message Modal
const WhatsAppModal = ({ customer, onClose, onSend }) => {
  const tierInfo = getDiscount(customer.visits);
  const message = `Hi ${customer.name}! 🎉\n\nYou've visited us ${customer.visits} times! You've unlocked our ${tierInfo.name} tier with a ${tierInfo.discount}% discount.\n\nThank you for your loyalty! ☕️`;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-lg w-full shadow-2xl animate-scale-in">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Smartphone className="w-6 h-6 text-green-600" />
            Send Loyalty Update
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>
        
        <div className="space-y-6">
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-700">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white text-xs font-bold">
                W
              </div>
              <span className="font-semibold text-slate-900 dark:text-white">WhatsApp Message Preview</span>
            </div>
            <div className="bg-white dark:bg-slate-700 rounded-lg p-4 mt-3">
              <p className="text-slate-700 dark:text-slate-300 whitespace-pre-line">{message}</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={() => {
                onSend();
                onClose();
              }}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Smartphone className="w-5 h-5" />
              Send via WhatsApp
            </button>
            <button
              onClick={onClose}
              className="px-6 py-4 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-xl font-semibold transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Checkout component
const Checkout = ({ customers, onCheckout }) => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [billAmount, setBillAmount] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [qrScanInput, setQrScanInput] = useState('');
  const [showQRModal, setShowQRModal] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);

  const handleQRScan = () => {
    const customer = customers.find(c => c.id === qrScanInput);
    if (customer) {
      setSelectedCustomer(customer);
      setQrScanInput('');
    }
  };

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  const tierInfo = selectedCustomer ? getDiscount(selectedCustomer.visits) : null;
  const discountAmount = selectedCustomer && billAmount ? (parseFloat(billAmount) * tierInfo.discount / 100) : 0;
  const finalAmount = billAmount ? parseFloat(billAmount) - discountAmount : 0;

  const handleCompleteOrder = () => {
    if (selectedCustomer && billAmount) {
      onCheckout(selectedCustomer.id, parseFloat(billAmount));
      setSelectedCustomer(null);
      setBillAmount('');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
        <Coffee className="w-10 h-10 text-amber-600" />
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Selection */}
        <div className="space-y-6">
          {/* QR Scanner */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <QrCode className="w-6 h-6 text-amber-600" />
              Scan QR Code
            </h2>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Enter customer ID or scan QR..."
                value={qrScanInput}
                onChange={(e) => setQrScanInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleQRScan()}
                className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:border-amber-500 dark:focus:border-amber-400 outline-none transition-colors"
              />
              <button
                onClick={handleQRScan}
                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl font-semibold transition-all duration-300"
              >
                Scan
              </button>
            </div>
          </div>

          {/* Search Customer */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Search className="w-6 h-6 text-blue-600" />
              Search Customer
            </h2>
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:border-amber-500 dark:focus:border-amber-400 outline-none transition-colors"
              />
            </div>
            
            <div className="max-h-96 overflow-y-auto space-y-2">
              {filteredCustomers.slice(0, 5).map((customer) => {
                const info = getDiscount(customer.visits);
                return (
                  <button
                    key={customer.id}
                    onClick={() => setSelectedCustomer(customer)}
                    className={`w-full p-4 rounded-xl text-left transition-all ${
                      selectedCustomer?.id === customer.id
                        ? 'bg-amber-50 dark:bg-amber-900/30 border-2 border-amber-500'
                        : 'bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{customer.name}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{customer.phone}</p>
                      </div>
                      <TierBadge tier={info.tier} size="sm" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Billing Section */}
        <div className="space-y-6">
          {selectedCustomer ? (
            <>
              {/* Customer Info */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl p-6 border-2 border-amber-200 dark:border-amber-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-xl">
                      {selectedCustomer.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white text-xl">{selectedCustomer.name}</p>
                      <p className="text-slate-600 dark:text-slate-400">{selectedCustomer.phone}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowQRModal(true)}
                      className="p-3 bg-white dark:bg-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
                      title="Show QR Code"
                    >
                      <QrCode className="w-5 h-5 text-amber-600" />
                    </button>
                    <button
                      onClick={() => setShowWhatsAppModal(true)}
                      className="p-3 bg-white dark:bg-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
                      title="Send WhatsApp Update"
                    >
                      <Smartphone className="w-5 h-5 text-green-600" />
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total Visits</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">{selectedCustomer.visits}</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Loyalty Tier</p>
                    <TierBadge tier={tierInfo.tier} />
                  </div>
                </div>
              </div>

              {/* Bill Amount */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                <label className="block text-lg font-semibold text-slate-900 dark:text-white mb-3">
                  Bill Amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">₹</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={billAmount}
                    onChange={(e) => setBillAmount(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 text-3xl font-bold rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:border-amber-500 dark:focus:border-amber-400 outline-none transition-colors"
                    placeholder="0.00"
                  />
                </div>
              </div>

              {/* Discount Calculation */}
              {billAmount && (
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">Original Amount</span>
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">₹{parseFloat(billAmount).toFixed(2)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-600 dark:text-slate-400 font-medium flex items-center gap-2">
                      <TierBadge tier={tierInfo.tier} size="sm" />
                      Discount ({tierInfo.discount}%)
                    </span>
                    <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">-₹{discountAmount.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xl font-bold text-slate-900 dark:text-white">Final Amount</span>
                    <span className="text-4xl font-bold text-amber-600 dark:text-amber-400">₹{finalAmount.toFixed(2)}</span>
                  </div>
                  
                  {discountAmount > 0 && (
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded-xl p-4">
                      <p className="text-emerald-800 dark:text-emerald-300 font-semibold text-center">
                        🎉 Customer saves ₹{discountAmount.toFixed(2)} today!
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Complete Order Button */}
              <button
                onClick={handleCompleteOrder}
                disabled={!billAmount || parseFloat(billAmount) <= 0}
                className="w-full px-8 py-6 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-slate-300 disabled:to-slate-400 text-white rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transition-all duration-300 disabled:cursor-not-allowed disabled:shadow-none"
              >
                Complete Order
              </button>
            </>
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-12 shadow-sm border border-slate-100 dark:border-slate-700 text-center">
              <Coffee className="w-24 h-24 text-slate-200 dark:text-slate-700 mx-auto mb-6" />
              <p className="text-slate-500 dark:text-slate-400 text-xl">Select a customer to start checkout</p>
            </div>
          )}
        </div>
      </div>

      {showQRModal && selectedCustomer && (
        <QRCodeModal customer={selectedCustomer} onClose={() => setShowQRModal(false)} />
      )}

      {showWhatsAppModal && selectedCustomer && (
        <WhatsAppModal
          customer={selectedCustomer}
          onClose={() => setShowWhatsAppModal(false)}
          onSend={() => {}}
        />
      )}
    </div>
  );
};

// Main App Component
export default function LoyaltyApp() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [customers, setCustomers] = useState(generateDummyCustomers());
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleAddCustomer = (formData) => {
    const newCustomer = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date()
    };
    setCustomers([...customers, newCustomer]);
    setCurrentPage('customers');
    showToast('Customer added successfully!');
  };

  const handleUpdateCustomer = (formData) => {
    setCustomers(customers.map(c => 
      c.id === editingCustomer.id ? { ...c, ...formData } : c
    ));
    setEditingCustomer(null);
    setCurrentPage('customers');
    showToast('Customer updated successfully!');
  };

  const handleDeleteCustomer = (id) => {
    if (confirm('Are you sure you want to delete this customer?')) {
      setCustomers(customers.filter(c => c.id !== id));
      showToast('Customer deleted successfully!');
    }
  };

  const handleCheckout = (customerId, billAmount) => {
    setCustomers(customers.map(c => 
      c.id === customerId ? { ...c, visits: c.visits + 1 } : c
    ));
    showToast('Order completed! Visit count updated.', 'success');
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-amber-50/30 to-orange-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@400;500;600;700;800&display=swap');
        
        * {
          font-family: 'Epilogue', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
        
        /* Scrollbar styling */
        ::-webkit-scrollbar {
          width: 10px;
          height: 10px;
        }
        
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #d97706;
          border-radius: 5px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #b45309;
        }
      `}</style>

      {/* Navigation */}
      <nav className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <Coffee className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">CaféLoyalty</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">Smart Rewards System</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setCurrentPage('dashboard');
                  setEditingCustomer(null);
                }}
                className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                  currentPage === 'dashboard'
                    ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  setCurrentPage('customers');
                  setEditingCustomer(null);
                }}
                className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                  currentPage === 'customers'
                    ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Customers
              </button>
              <button
                onClick={() => {
                  setCurrentPage('checkout');
                  setEditingCustomer(null);
                }}
                className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                  currentPage === 'checkout'
                    ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Checkout
              </button>
              
              <div className="w-px h-8 bg-slate-200 dark:bg-slate-700 mx-2" />
              
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 transition-colors"
                title={darkMode ? 'Light Mode' : 'Dark Mode'}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {currentPage === 'dashboard' && <Dashboard customers={customers} />}
        
        {currentPage === 'customers' && !editingCustomer && (
          <CustomerList
            customers={customers}
            onEdit={(customer) => {
              setEditingCustomer(customer);
            }}
            onDelete={handleDeleteCustomer}
            onSelect={() => {
              setEditingCustomer({});
            }}
          />
        )}
        
        {(currentPage === 'customers' && editingCustomer) && (
          <CustomerForm
            customer={editingCustomer.id ? editingCustomer : null}
            onSave={editingCustomer.id ? handleUpdateCustomer : handleAddCustomer}
            onCancel={() => setEditingCustomer(null)}
          />
        )}
        
        {currentPage === 'checkout' && (
          <Checkout customers={customers} onCheckout={handleCheckout} />
        )}
      </main>

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
