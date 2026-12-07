import React, { useState, useEffect } from 'react';
import { 
  X, 
  Download, 
  Trash2, 
  Phone, 
  Mail, 
  MessageSquare, 
  Search, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  Users,
  RefreshCw,
  Lock,
  LogOut,
  Key,
  ShieldCheck
} from 'lucide-react';
import { leadService } from '../services/leadService';

export default function AdminLeadsModal({ isOpen, onClose }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Change Password state
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassInput, setCurrentPassInput] = useState('');
  const [newPassInput, setNewPassInput] = useState('');
  const [confirmPassInput, setConfirmPassInput] = useState('');
  const [changePassFeedback, setChangePassFeedback] = useState({ success: false, msg: '' });

  const fetchLeads = async () => {
    const data = await leadService.getLeads();
    setLeads(data);
  };

  useEffect(() => {
    if (isOpen) {
      setIsAuthenticated(leadService.isAuthenticated());
      if (leadService.isAuthenticated()) {
        fetchLeads();
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    if (leadService.verifyPassword(password)) {
      setIsAuthenticated(true);
      setErrorMsg('');
      setPassword('');
      await fetchLeads();
    } else {
      setErrorMsg('Incorrect admin password. Please try again.');
    }
  };

  const handleLogout = () => {
    leadService.logoutAdmin();
    setIsAuthenticated(false);
    setShowChangePassword(false);
    onClose();
  };

  const handleChangePasswordSubmit = (e) => {
    e.preventDefault();
    if (newPassInput !== confirmPassInput) {
      setChangePassFeedback({ success: false, msg: 'New password and confirm password do not match.' });
      return;
    }

    const res = leadService.changePassword(currentPassInput, newPassInput);
    if (res.success) {
      setChangePassFeedback({ success: true, msg: 'Admin password changed successfully!' });
      setCurrentPassInput('');
      setNewPassInput('');
      setConfirmPassInput('');
      setTimeout(() => {
        setShowChangePassword(false);
        setChangePassFeedback({ success: false, msg: '' });
      }, 1500);
    } else {
      setChangePassFeedback({ success: false, msg: res.error });
    }
  };

  const refreshLeads = () => {
    fetchLeads();
  };

  const handleStatusChange = async (id, status) => {
    const updated = await leadService.updateLeadStatus(id, status);
    setLeads(updated);
  };

  const handleDeleteLead = async (id) => {
    if (confirmDeleteId === id) {
      setDeletingId(id);
      try {
        const updated = await leadService.deleteLead(id);
        setLeads(updated);
      } finally {
        setDeletingId(null);
        setConfirmDeleteId(null);
      }
    } else {
      setConfirmDeleteId(id);
      setTimeout(() => {
        setConfirmDeleteId((prev) => (prev === id ? null : prev));
      }, 5000);
    }
  };

  const handleClearAll = async () => {
    if (window.confirm('Are you sure you want to clear all stored leads? This action cannot be undone.')) {
      const updated = await leadService.clearLeads();
      setLeads(updated);
    }
  };

  const filteredLeads = leads.filter(l => {
    const query = search.toLowerCase();
    const matchesSearch = 
      (l.fullName || '').toLowerCase().includes(query) ||
      (l.companyName || '').toLowerCase().includes(query) ||
      (l.mobileNumber || '').includes(search) ||
      (l.email || '').toLowerCase().includes(query) ||
      (l.serviceInterested || '').toLowerCase().includes(query);

    const matchesStatus = filterStatus === 'all' || l.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div data-clarity-mask="true" className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0B0F17] border border-red-500/40 rounded-3xl max-w-5xl w-full p-6 sm:p-8 relative shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Top Glow Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-rose-500 to-amber-400"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {!isAuthenticated ? (
          /* Password Login Screen */
          <div className="py-12 px-4 max-w-md mx-auto w-full text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/30 text-amber-400 flex items-center justify-center mx-auto shadow-xl">
              <Lock className="w-8 h-8 text-red-500" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-amber-400 text-[11px] font-bold mb-2">
                <Key className="w-3.5 h-3.5 text-red-500" /> RESTRICTED ADMIN ACCESS
              </div>
              <h3 className="text-2xl font-extrabold text-white">Admin Dashboard Login</h3>
              <p className="text-xs text-slate-400 mt-1">Please enter your admin password to view generated leads.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="password"
                  required
                  autoFocus
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 text-center focus:outline-none focus:border-red-500"
                />
                {errorMsg && (
                  <p className="text-xs text-red-400 mt-2 font-medium">{errorMsg}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 shadow-lg shadow-red-600/20 transition-all btn-pop-up"
              >
                Unlock Leads Dashboard
              </button>

              <p className="text-[11px] text-slate-500">
                🔒 Restricted access. Authorized admin authentication required.
              </p>
            </form>
          </div>
        ) : showChangePassword ? (
          /* Change Password Modal Screen */
          <div className="py-8 px-4 max-w-md mx-auto w-full text-center space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
              <Key className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-white">Change Admin Password</h3>
              <p className="text-xs text-slate-400 mt-1">Update your password for accessing the dashboard via /admin.</p>
            </div>

            <form onSubmit={handleChangePasswordSubmit} className="space-y-3.5 text-left">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Current Password *</label>
                <input
                  type="password"
                  required
                  placeholder="Enter current password"
                  value={currentPassInput}
                  onChange={(e) => setCurrentPassInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">New Password *</label>
                <input
                  type="password"
                  required
                  placeholder="Enter new password"
                  value={newPassInput}
                  onChange={(e) => setNewPassInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Confirm New Password *</label>
                <input
                  type="password"
                  required
                  placeholder="Confirm new password"
                  value={confirmPassInput}
                  onChange={(e) => setConfirmPassInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {changePassFeedback.msg && (
                <div className={`p-3 rounded-xl text-xs text-center font-semibold ${
                  changePassFeedback.success ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}>
                  {changePassFeedback.msg}
                </div>
              )}

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-xs text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-md"
                >
                  Save New Password
                </button>
                <button
                  type="button"
                  onClick={() => setShowChangePassword(false)}
                  className="py-3 px-4 rounded-xl font-semibold text-xs text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Authenticated Admin Dashboard */
          <>
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-5 border-b border-slate-800 gap-4 flex-shrink-0">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-amber-400 text-xs font-bold mb-1">
                  <Users className="w-3.5 h-3.5 text-red-500" /> SANNA LEAD MANAGEMENT SYSTEM (/admin)
                </div>
                <h2 className="text-2xl font-extrabold text-white">Generated Leads Dashboard</h2>
                <p className="text-xs text-slate-400">Total Saved Leads: <strong className="text-amber-400">{leads.length} leads</strong></p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setShowChangePassword(true)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-amber-500/40 hover:border-amber-400 flex items-center gap-1.5 transition-all"
                  title="Change Admin Password"
                >
                  <Key className="w-3.5 h-3.5 text-amber-400" /> Change Password
                </button>
                <button
                  onClick={() => leadService.exportToCSV()}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-md flex items-center gap-1.5 transition-all"
                >
                  <Download className="w-4 h-4" /> Export CSV
                </button>
                <button
                  onClick={refreshLeads}
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
                  title="Refresh Leads"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-xl bg-red-950/60 text-red-400 hover:bg-red-900 border border-red-500/40"
                  title="Logout Admin"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Search & Filter Bar */}
            <div className="py-4 grid sm:grid-cols-12 gap-3 flex-shrink-0">
              <div className="sm:col-span-8 relative">
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by name, company, phone, email or service..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="sm:col-span-4 flex items-center gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-red-500"
                >
                  <option value="all">All Lead Statuses</option>
                  <option value="New Lead">New Lead</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Converted">Converted</option>
                </select>
              </div>
            </div>

            {/* Leads Table Container */}
            <div className="flex-1 overflow-y-auto pr-1">
              {filteredLeads.length === 0 ? (
                <div className="py-16 text-center text-slate-500 space-y-3">
                  <Users className="w-12 h-12 text-slate-700 mx-auto" />
                  <p className="text-sm font-semibold">No generated leads found in backend storage.</p>
                  <p className="text-xs">Form submissions from the landing page will automatically populate here.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-red-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                            {lead.id}
                          </span>
                          <h4 className="text-sm font-bold text-white">{lead.fullName}</h4>
                          <span className="text-xs text-slate-400">({lead.companyName})</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
                          <span className="flex items-center gap-1.5 text-amber-400">
                            <Phone className="w-3.5 h-3.5" />
                            <a href={`tel:${lead.mobileNumber}`} className="hover:underline">{lead.mobileNumber}</a>
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-slate-500" />
                            <a href={`mailto:${lead.email}`} className="hover:underline">{lead.email}</a>
                          </span>
                          <span className="text-slate-500">|</span>
                          <span className="text-emerald-400 font-medium">🎯 {lead.serviceInterested}</span>
                        </div>

                        <p className="text-[11px] text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Submitted: {lead.submittedAt}
                        </p>
                      </div>

                      {/* Actions & Status Dropdown */}
                      <div className="flex items-center gap-2 border-t md:border-t-0 border-slate-800 pt-3 md:pt-0">
                        <select
                          value={lead.status}
                          onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border focus:outline-none ${
                            lead.status === 'New Lead'
                              ? 'bg-red-500/20 text-red-400 border-red-500/40'
                              : lead.status === 'Contacted'
                              ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                              : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                          }`}
                        >
                          <option value="New Lead">New Lead</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Converted">Converted</option>
                        </select>

                        <a
                          href={`https://wa.me/${(lead.mobileNumber || '').replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(lead.fullName || '')},%20this%20is%20Sanna%20Innovations%20following%20up%20on%20your%20${encodeURIComponent(lead.serviceInterested || '')}%20inquiry.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-emerald-950/60 text-emerald-400 hover:bg-emerald-900 border border-emerald-500/40"
                          title="WhatsApp Lead Directly"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </a>

                        <button
                          onClick={() => handleDeleteLead(lead.id)}
                          disabled={deletingId === lead.id}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 disabled:opacity-50 ${
                            confirmDeleteId === lead.id
                              ? 'bg-red-600 text-white animate-pulse shadow-md shadow-red-600/30'
                              : 'bg-red-950/60 text-red-400 hover:bg-red-900 border border-red-500/40'
                          }`}
                          title={confirmDeleteId === lead.id ? "Click again to permanently delete lead" : "Delete Lead"}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {deletingId === lead.id ? 'Deleting...' : confirmDeleteId === lead.id ? 'Confirm Delete?' : ''}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer info */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500 flex-shrink-0">
              <span>🔒 Password Protected Backend Storage</span>
              <button
                onClick={handleClearAll}
                className="text-red-400 hover:text-red-300 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear All Leads
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
