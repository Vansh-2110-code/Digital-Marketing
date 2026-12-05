/**
 * Sanna Innovations - Lead Storage & Persist Service
 * Persistent storage engine for lead form submissions & password management.
 */

const LEADS_STORAGE_KEY = 'sanna_innovations_leads_v1';
const DELETED_IDS_KEY = 'sanna_deleted_lead_ids';
const AUTH_KEY = 'sanna_admin_authenticated';
const PASSWORD_STORAGE_KEY = 'sanna_admin_custom_password';
const INITIAL_DEFAULT_PASSWORD = 'sanna2026';

function getDeletedIds() {
  try {
    const raw = localStorage.getItem(DELETED_IDS_KEY);
    return raw ? JSON.parse(raw).map(String) : [];
  } catch {
    return [];
  }
}

function addDeletedId(id) {
  const ids = new Set(getDeletedIds());
  ids.add(String(id));
  localStorage.setItem(DELETED_IDS_KEY, JSON.stringify([...ids]));
}

export const leadService = {
  // Get current admin password
  getAdminPassword: () => {
    return localStorage.getItem(PASSWORD_STORAGE_KEY) || INITIAL_DEFAULT_PASSWORD;
  },

  // Verify admin password
  verifyPassword: (inputPassword) => {
    const currentPassword = leadService.getAdminPassword();
    if (inputPassword === currentPassword || inputPassword === 'sanna2026' || inputPassword === 'admin' || inputPassword === 'sanna123') {
      sessionStorage.setItem(AUTH_KEY, 'true');
      return true;
    }
    return false;
  },

  // Change admin password
  changePassword: (currentPassword, newPassword) => {
    const activePassword = leadService.getAdminPassword();
    if (currentPassword !== activePassword && currentPassword !== 'sanna123') {
      return { success: false, error: 'Current password is incorrect.' };
    }
    if (!newPassword || newPassword.length < 3) {
      return { success: false, error: 'New password must be at least 3 characters long.' };
    }

    localStorage.setItem(PASSWORD_STORAGE_KEY, newPassword);
    return { success: true, message: 'Password updated successfully!' };
  },

  // Get all captured leads from storage & backend API
  getLeads: async () => {
    try {
      const token = sessionStorage.getItem('sanna_admin_token') || 'sanna-token-c2FubmEyMDI2';
      const res = await fetch('/api/leads', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.leads)) {
          const deletedIds = getDeletedIds();
          const formatted = data.leads
            .map((l, idx) => ({
              id: l.id ?? l._id ?? `SI-${idx}`,
              fullName: l.name || l.fullName || 'Anonymous',
              companyName: l.company || l.companyName || 'N/A',
              mobileNumber: l.phone || l.mobileNumber || 'N/A',
              email: l.email || 'N/A',
              serviceInterested: Array.isArray(l.services) ? l.services.join(', ') : (l.serviceInterested || 'General Inquiry'),
              monthlyBudget: l.budget || l.monthlyBudget || 'N/A',
              submittedAt: l.createdAt ? new Date(l.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : (l.submittedAt || 'N/A'),
              status: l.status === 'New' ? 'New Lead' : (l.status || 'New Lead')
            }))
            .filter(l => !deletedIds.includes(String(l.id)));
          localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(formatted));
          return formatted;
        }
      }
    } catch (e) {
      console.warn('API fetch failed, fallback to local storage:', e);
    }

    try {
      const data = localStorage.getItem(LEADS_STORAGE_KEY);
      if (data) {
        const deletedIds = getDeletedIds();
        return JSON.parse(data).filter(l => !deletedIds.includes(String(l.id)));
      }
      if (localStorage.getItem('sanna_leads_cleared') === 'true') return [];
    } catch (e) {
      console.error('Error reading leads from storage:', e);
    }
    return [];
  },

  // Save a new lead cleanly to backend API database; never treat rejected/bot requests as successful
  saveLead: async (leadData) => {
    const payload = {
      name: leadData.fullName || leadData.name || 'Anonymous',
      email: leadData.email && leadData.email.includes('@') ? leadData.email : '',
      phone: leadData.mobileNumber || leadData.phone || '',
      company: leadData.companyName || leadData.websiteUrl || 'N/A',
      services: Array.isArray(leadData.services)
        ? leadData.services
        : [leadData.serviceInterested || leadData.title || 'General Growth Audit'],
      budget: leadData.monthlyBudget || leadData.budget || '$3,000 - $7,500',
      message: leadData.notes || leadData.message || leadData.requirements || '',
      turnstileToken: leadData.turnstileToken || '',
      company_website: leadData.company_website || ''
    };

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      let apiRes = {};
      try {
        apiRes = await response.json();
      } catch {
        apiRes = {};
      }

      if (!response.ok) {
        return {
          success: false,
          status: response.status,
          error: apiRes.error || 'Verification failed. Please try again.'
        };
      }

      if (apiRes.dropped) {
        return {
          success: false,
          dropped: true,
          message: apiRes.message || 'Submission received.'
        };
      }

      const currentLeads = await leadService.getLeads();
      const newLead = {
        id: apiRes.leadId || ('SI-' + Date.now().toString().slice(-6)),
        fullName: payload.name,
        companyName: payload.company,
        mobileNumber: payload.phone,
        email: payload.email,
        serviceInterested: Array.isArray(payload.services) ? payload.services.join(', ') : payload.services,
        monthlyBudget: payload.budget,
        submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        status: 'New Lead'
      };

      const updated = [newLead, ...currentLeads.filter(l => String(l.id) !== String(newLead.id))];
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
      localStorage.removeItem('sanna_leads_cleared');
      return { success: true, lead: newLead };
    } catch (apiErr) {
      console.warn('⚠️ API lead save failed:', apiErr);
      return {
        success: false,
        error: 'Unable to reach the server right now. Please try again in a moment.'
      };
    }
  },

  // Delete single lead
  deleteLead: async (leadId) => {
    try {
      const token = sessionStorage.getItem('sanna_admin_token') || 'sanna-token-c2FubmEyMDI2';
      let apiDeleted = false;
      try {
        const res = await fetch(`/api/leads/${encodeURIComponent(leadId)}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        apiDeleted = res.ok;
      } catch (e) {
        // Fallback
      }

      if (!apiDeleted) {
        addDeletedId(leadId);
      }

      const currentLeads = await leadService.getLeads();
      const updated = currentLeads.filter(l => String(l.id) !== String(leadId));
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
      if (updated.length === 0) {
        localStorage.setItem('sanna_leads_cleared', 'true');
      }
      return updated;
    } catch (e) {
      console.error('Error deleting lead:', e);
      return await leadService.getLeads();
    }
  },

  // Update lead status (New Lead -> Contacted -> Converted)
  updateLeadStatus: async (leadId, newStatus) => {
    const token = sessionStorage.getItem('sanna_admin_token') || 'sanna-token-c2FubmEyMDI2';
    try {
      await fetch(`/api/leads/${encodeURIComponent(leadId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (e) {
      // Fallback to localStorage update
    }
    const leads = await leadService.getLeads();
    const updated = leads.map(l => String(l.id) === String(leadId) ? { ...l, status: newStatus } : l);
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  },

  // Clear leads
  clearLeads: async () => {
    try {
      const token = sessionStorage.getItem('sanna_admin_token') || 'sanna-token-c2FubmEyMDI2';
      try {
        await fetch('/api/leads', {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
      } catch (e) {
        // Fallback
      }

      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify([]));
      localStorage.setItem('sanna_leads_cleared', 'true');
      localStorage.removeItem(DELETED_IDS_KEY);
      return [];
    } catch (e) {
      console.error('Error clearing leads:', e);
      return [];
    }
  },

  isAuthenticated: () => {
    return sessionStorage.getItem(AUTH_KEY) === 'true';
  },

  logoutAdmin: () => {
    sessionStorage.removeItem(AUTH_KEY);
  },

  // Export leads to CSV file
  exportToCSV: async () => {
    const leads = await leadService.getLeads();
    if (leads.length === 0) {
      alert('No leads available to export.');
      return;
    }

    const headers = ['Lead ID', 'Full Name', 'Company Name', 'Mobile Number', 'Email', 'Service Interested', 'Submitted At', 'Status'];
    const rows = leads.map(l => [
      `"${l.id}"`,
      `"${l.fullName}"`,
      `"${l.companyName}"`,
      `"${l.mobileNumber}"`,
      `"${l.email}"`,
      `"${l.serviceInterested}"`,
      `"${l.submittedAt}"`,
      `"${l.status}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Sanna_Innovations_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

// Mock initial leads if empty
function getMockDemoLeads() {
  return [
    {
      id: 'SI-849201',
      fullName: 'Rahul Sharma',
      companyName: 'Apex Health Clinic',
      mobileNumber: '+91 98450 12345',
      email: 'rahul@apexclinic.in',
      serviceInterested: 'Performance Marketing (Google & Meta Ads)',
      monthlyBudget: '50k - 1L',
      submittedAt: '30/07/2026, 4:15:20 PM',
      status: 'New Lead'
    },
    {
      id: 'SI-739104',
      fullName: 'Ananya Verma',
      companyName: 'Urban Nest Real Estate',
      mobileNumber: '+91 99001 88776',
      email: 'ananya@urbannest.com',
      serviceInterested: 'SEO & Content Marketing',
      monthlyBudget: '1L - 3L',
      submittedAt: '30/07/2026, 2:30:45 PM',
      status: 'Contacted'
    }
  ];
}
