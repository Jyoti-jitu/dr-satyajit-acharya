'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { 
  Users, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  AlertCircle, 
  Search, 
  Filter, 
  MessageSquare, 
  Phone, 
  Mail, 
  ShieldCheck, 
  LogOut, 
  Settings, 
  RefreshCw, 
  Activity,
  Award,
  Edit,
  Save,
  Check
} from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('appointments'); // 'appointments' | 'profile' | 'settings'
  const [updatingId, setUpdatingId] = useState(null);

  // Settings form state
  const [cmsSettings, setCmsSettings] = useState({
    allowOnlineBookings: true,
    teleconsultationNotice: '',
    emergencyNotice: ''
  });
  const [settingsSaved, setSettingsSaved] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin');
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      const json = await res.json();
      if (json.success) {
        setData(json);
        setCmsSettings(json.cmsSettings || {});
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const json = await res.json();
      if (json.success) {
        // Refresh local state
        setData(prev => ({
          ...prev,
          appointments: prev.appointments.map(a => a.id === id ? json.data : a),
          stats: {
            ...prev.stats,
            pending: newStatus === 'Pending' ? prev.stats.pending + 1 : (prev.appointments.find(a => a.id === id)?.status === 'Pending' ? prev.stats.pending - 1 : prev.stats.pending),
            confirmed: newStatus === 'Confirmed' ? prev.stats.confirmed + 1 : (prev.appointments.find(a => a.id === id)?.status === 'Confirmed' ? prev.stats.confirmed - 1 : prev.stats.confirmed),
          }
        }));
      }
    } catch (err) {
      alert('Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cmsSettings)
      });
      const json = await res.json();
      if (json.success) {
        setSettingsSaved(true);
        setTimeout(() => setSettingsSaved(false), 3000);
      }
    } catch (err) {
      alert('Failed to save settings');
    }
  };

  const handleLogout = () => {
    document.cookie = 'admin_session=; Max-Age=0; path=/;';
    router.push('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="flex items-center gap-3 text-secondary font-semibold text-sm">
          <RefreshCw className="w-5 h-5 animate-spin" />
          <span>Loading Doctor CMS Dashboard...</span>
        </div>
      </div>
    );
  }

  const appointments = data?.appointments || [];
  const stats = data?.stats || { totalEnquiries: 0, pending: 0, confirmed: 0, completed: 0 };

  const filteredAppointments = appointments.filter(a => {
    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    const matchesSearch = 
      (a.patientName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (a.mobile || '').includes(searchTerm) ||
      (a.enquiry || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-surface-light pb-16">
      
      {/* Admin Top Bar */}
      <div className="bg-navy text-white py-4 px-4 sm:px-6 lg:px-8 border-b border-slate-700">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo variant="light" size="sm" showText={false} />
            <div>
              <div className="font-bold text-sm sm:text-base font-heading">Dr. Satyajit Acharya — Practice CMS</div>
              <div className="text-[11px] text-accent">Pulmonary & Sleep Medicine Desk</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700"
            >
              View Live Website
            </Link>
            <button
              onClick={handleLogout}
              className="text-xs bg-rose-950/80 hover:bg-rose-900 text-rose-200 px-3 py-1.5 rounded-lg border border-rose-800 flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition ${
              activeTab === 'appointments'
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 hover:text-navy hover:bg-white'
            }`}
          >
            Appointment Enquiries ({stats.totalEnquiries})
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition ${
              activeTab === 'profile'
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 hover:text-navy hover:bg-white'
            }`}
          >
            Verified Doctor Profile & Awards
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition ${
              activeTab === 'settings'
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 hover:text-navy hover:bg-white'
            }`}
          >
            Clinic Settings & Notice Bar
          </button>
        </div>

        {/* Tab 1: Appointments Management */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            
            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
                <div className="text-xs font-semibold text-slate-500">Total Enquiries</div>
                <div className="text-2xl font-extrabold text-navy mt-1 font-heading">{stats.totalEnquiries}</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
                <div className="text-xs font-semibold text-amber-600">Pending Coordination</div>
                <div className="text-2xl font-extrabold text-amber-600 mt-1 font-heading">{stats.pending}</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
                <div className="text-xs font-semibold text-emerald-600">Confirmed Slots</div>
                <div className="text-2xl font-extrabold text-emerald-600 mt-1 font-heading">{stats.confirmed}</div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
                <div className="text-xs font-semibold text-primary">Completed Visits</div>
                <div className="text-2xl font-extrabold text-primary mt-1 font-heading">{stats.completed}</div>
              </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search by patient name or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:border-secondary focus:outline-none text-navy"
                />
              </div>

              <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map(st => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg shrink-0 transition ${
                      statusFilter === st
                        ? 'bg-secondary text-white'
                        : 'bg-surface-light text-slate-600 hover:text-navy'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Appointments Table */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                      <th className="p-4">Patient & Contact</th>
                      <th className="p-4">Requested Facility</th>
                      <th className="p-4">Date & Time</th>
                      <th className="p-4">Symptoms / Reason</th>
                      <th className="p-4">Current Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAppointments.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-400">
                          No appointment records found matching your filter criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredAppointments.map((apt) => {
                        const whatsappMsg = encodeURIComponent(
                          `Hello ${apt.patientName}, this is regarding your pulmonary consultation enquiry with Dr. Satyajit Acharya for ${apt.preferredDate} at ${apt.locationName}.`
                        );
                        const cleanPhone = (apt.mobile || '').replace(/\D/g, '');

                        return (
                          <tr key={apt.id} className="hover:bg-surface-light/60 transition-colors">
                            <td className="p-4">
                              <div className="font-bold text-navy text-sm font-heading">{apt.patientName}</div>
                              <div className="text-slate-500 flex items-center gap-1.5 mt-0.5">
                                <Phone className="w-3 h-3 text-secondary" />
                                <a href={`tel:${apt.mobile}`} className="hover:underline">{apt.mobile}</a>
                              </div>
                              {apt.email && (
                                <div className="text-slate-400 text-[11px] mt-0.5">{apt.email}</div>
                              )}
                            </td>
                            
                            <td className="p-4">
                              <span className="font-semibold text-primary">{apt.locationName}</span>
                            </td>

                            <td className="p-4">
                              <div className="font-semibold text-navy">{apt.preferredDate}</div>
                              <div className="text-slate-500 text-[11px]">{apt.preferredTime}</div>
                            </td>

                            <td className="p-4 max-w-xs">
                              <p className="text-slate-600 line-clamp-2">
                                {apt.enquiry || <span className="text-slate-400 italic">General Consultation</span>}
                              </p>
                            </td>

                            <td className="p-4">
                              <span className={`inline-block px-2.5 py-1 rounded-full font-bold text-[10px] uppercase ${
                                apt.status === 'Confirmed'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : apt.status === 'Pending'
                                  ? 'bg-amber-100 text-amber-800'
                                  : apt.status === 'Completed'
                                  ? 'bg-primary/10 text-primary'
                                  : 'bg-rose-100 text-rose-800'
                              }`}>
                                {apt.status}
                              </span>
                            </td>

                            <td className="p-4 text-right space-y-1.5">
                              <div className="flex items-center justify-end gap-1.5">
                                {apt.status !== 'Confirmed' && (
                                  <button
                                    onClick={() => handleStatusChange(apt.id, 'Confirmed')}
                                    disabled={updatingId === apt.id}
                                    className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-semibold text-[11px]"
                                    title="Mark Confirmed"
                                  >
                                    Confirm
                                  </button>
                                )}

                                {apt.status !== 'Completed' && (
                                  <button
                                    onClick={() => handleStatusChange(apt.id, 'Completed')}
                                    disabled={updatingId === apt.id}
                                    className="px-2 py-1 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold text-[11px]"
                                    title="Mark Completed"
                                  >
                                    Done
                                  </button>
                                )}

                                {apt.status !== 'Cancelled' && (
                                  <button
                                    onClick={() => handleStatusChange(apt.id, 'Cancelled')}
                                    disabled={updatingId === apt.id}
                                    className="px-2 py-1 rounded bg-rose-50 text-rose-700 hover:bg-rose-100 font-semibold text-[11px]"
                                    title="Cancel"
                                  >
                                    Cancel
                                  </button>
                                )}

                                <a
                                  href={`https://wa.me/91${cleanPhone}?text=${whatsappMsg}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1.5 rounded bg-emerald-600 text-white hover:bg-emerald-700"
                                  title="Message Patient on WhatsApp"
                                >
                                  <MessageSquare className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Doctor Profile & Credentials Review */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-navy font-heading">Verified Medical Profile</h3>
                <p className="text-xs text-slate-500">Official doctor credentials, degrees, and hospital associations.</p>
              </div>
              <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Clean Dataset</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-3">
                <div className="text-xs font-bold text-primary uppercase">Qualifications Record</div>
                <div className="p-4 rounded-xl bg-surface-light border border-slate-200/70 text-xs space-y-2">
                  <div><strong>MBBS:</strong> Bachelor of Medicine & Surgery</div>
                  <div><strong>DNB:</strong> National Board of Examinations (Respiratory Diseases)</div>
                  <div><strong>PDF Pulmonology:</strong> Christian Medical College (CMC), Vellore</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-bold text-primary uppercase">Official Associations</div>
                <div className="p-4 rounded-xl bg-surface-light border border-slate-200/70 text-xs space-y-2">
                  <div><strong>SUM Ultimate Medicare:</strong> K-8, Kalinga Nagar, Bhubaneswar – 751003</div>
                  <div><strong>Hospital Phone:</strong> +91 0674 3 500 500</div>
                  <div><strong>Respitronics Clinic:</strong> HIG 95, Dharma Vihar, Khandagiri (Flagged: Subject to confirmation)</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="text-xs font-bold text-primary uppercase mb-3">Academic Awards & Medals (5 Verified)</div>
              <div className="space-y-2">
                {awardsData.map((a, i) => (
                  <div key={i} className="p-3 rounded-xl border border-slate-200/70 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-navy">{a.year} — {a.title}</span>
                      <span className="text-slate-500 ml-2">({a.category})</span>
                    </div>
                    <span className="text-secondary font-semibold">{a.institution}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Clinic Settings & Notices */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <h3 className="text-xl font-bold text-navy font-heading">Clinic Notices & Portal Controls</h3>
              <p className="text-xs text-slate-500">Configure online enquiry options and emergency notification banners.</p>
            </div>

            {settingsSaved && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Settings successfully saved and active.</span>
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="space-y-4 max-w-2xl">
              <div>
                <label className="block text-xs font-bold text-navy mb-1">
                  Teleconsultation Notice
                </label>
                <input
                  type="text"
                  value={cmsSettings.teleconsultationNotice || ''}
                  onChange={(e) => setCmsSettings({ ...cmsSettings, teleconsultationNotice: e.target.value })}
                  className="w-full p-2.5 text-xs rounded-xl border border-slate-200 focus:border-secondary focus:outline-none text-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-navy mb-1">
                  Emergency Hospital Helpline Notice
                </label>
                <input
                  type="text"
                  value={cmsSettings.emergencyNotice || ''}
                  onChange={(e) => setCmsSettings({ ...cmsSettings, emergencyNotice: e.target.value })}
                  className="w-full p-2.5 text-xs rounded-xl border border-slate-200 focus:border-secondary focus:outline-none text-navy"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow transition flex items-center gap-2"
                >
                  <Save className="w-4 h-4 text-accent" />
                  <span>Save CMS Settings</span>
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}

