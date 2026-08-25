import React, { useState, useEffect } from 'react';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/common/Button';
import LoadingState from '../components/common/LoadingState';
import { api } from '../services/api';
import { Shield, ToggleLeft, ToggleRight, Save, User, RefreshCw, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

const Settings = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [thresholdInput, setThresholdInput] = useState('');
  const [userProfile, setUserProfile] = useState({ username: 'Merchant', email: 'merchant@example.com' });

  useEffect(() => {
    // Read local auth profile if available
    const auth = localStorage.getItem('revivepay_auth');
    if (auth) {
      setUserProfile(JSON.parse(auth));
    }

    const loadSettings = async () => {
      setLoading(true);
      try {
        const data = await api.fetchSettings();
        setSettings(data);
        setThresholdInput(data.manualReviewThreshold.toString());
      } catch (err) {
        console.error("Failed to load settings from server", err);
      } finally {
        setLoading(false);
      }
    };
    loadSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!settings) return;

    setSaving(true);
    setSuccess(false);

    try {
      const updated = await api.updateSettings({
        ...settings,
        manualReviewThreshold: parseFloat(thresholdInput)
      });
      setSettings(updated);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Failed to save settings", err);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleAuto = () => {
    if (!settings) return;
    setSettings({
      ...settings,
      autoRecoveryEnabled: !settings.autoRecoveryEnabled
    });
  };

  const handleToggleEmail = () => {
    if (!settings) return;
    setSettings({
      ...settings,
      emailRemindersEnabled: !settings.emailRemindersEnabled
    });
  };

  return (
    <PageContainer>
      <div className="space-y-6 text-xs text-brand-900 font-sans">
        {/* Header */}
        <div>
          <h1 className="text-xl font-extrabold tracking-tight">System Settings</h1>
          <p className="text-slate-500 mt-0.5">Configure compliance policies, retry parameters, and account details.</p>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 shadow-xs">
            <LoadingState message="Fetching system config from MySQL..." />
          </div>
        ) : settings ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left: Settings Form */}
            <form onSubmit={handleSave} className="lg:col-span-2 space-y-6">
              {success && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-xl font-medium flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Settings saved successfully in the database!</span>
                </div>
              )}

              {/* Card 1: Safety Limits */}
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4 shadow-xs">
                <div className="flex items-center space-x-2 border-b border-slate-50 pb-2.5">
                  <Shield className="w-4.5 h-4.5 text-brand-500" />
                  <h3 className="text-sm font-bold">Safety Override Thresholds</h3>
                </div>

                <div className="space-y-2 max-w-md">
                  <label className="font-semibold text-slate-500">
                    Manual Review Escalation Threshold (₹)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                    <input
                      type="number"
                      value={thresholdInput}
                      onChange={(e) => setThresholdInput(e.target.value)}
                      className="w-full pl-7 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-bold text-slate-800"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Transactions exceeding this value will be automatically overridden by the safety policies engine and escalated to manual merchant review, ignoring any AI retry recommendation.
                  </p>
                </div>
              </div>

              {/* Card 2: Recover Options */}
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4 shadow-xs">
                <div className="flex items-center space-x-2 border-b border-slate-50 pb-2.5">
                  <ToggleRight className="w-4.5 h-4.5 text-brand-500" />
                  <h3 className="text-sm font-bold">Recovery Orchestration Parameters</h3>
                </div>

                <div className="space-y-4">
                  {/* Toggle 1 */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-50 last:border-0 last:pb-0">
                    <div className="space-y-0.5">
                      <h4 className="font-bold">Automated Network Error Retry</h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed max-w-md">
                        Allow the platform to immediately run mock payments retries if transient technical network timeouts are detected.
                      </p>
                    </div>
                    <button type="button" onClick={handleToggleAuto} className="text-brand-500 focus:outline-none transition-transform hover:scale-105">
                      {settings.autoRecoveryEnabled ? (
                        <ToggleRight className="w-8 h-8 text-brand-600" />
                      ) : (
                        <ToggleLeft className="w-8 h-8 text-slate-300" />
                      )}
                    </button>
                  </div>

                  {/* Toggle 2 */}
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <h4 className="font-bold">Automated Email Reminders</h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed max-w-md">
                        Prompt client action by sending checkout swap-card emails for expired card flags and bank declines.
                      </p>
                    </div>
                    <button type="button" onClick={handleToggleEmail} className="text-brand-500 focus:outline-none transition-transform hover:scale-105">
                      {settings.emailRemindersEnabled ? (
                        <ToggleRight className="w-8 h-8 text-brand-600" />
                      ) : (
                        <ToggleLeft className="w-8 h-8 text-slate-300" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="flex items-center justify-end">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={saving}
                  icon={Save}
                  className="px-6 font-semibold shadow-md shadow-brand-500/15"
                >
                  {saving ? 'Saving changes...' : 'Save Settings'}
                </Button>
              </div>
            </form>

            {/* Right: Profile Info */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-brand-900 to-brand-950 text-white rounded-2xl p-6 space-y-4 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-lg" />
                
                <div className="flex items-center space-x-3.5 pb-3 border-b border-white/10">
                  <div className="p-2.5 bg-white/10 text-brand-200 rounded-xl">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm tracking-tight">{userProfile.businessName}</h3>
                    <p className="text-[10px] text-white/50 font-medium">Merchant Account</p>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  <div>
                    <span className="text-[9px] text-white/40 uppercase font-bold tracking-wider">Administrator</span>
                    <p className="font-semibold text-white/90 mt-0.5">{userProfile.username}</p>
                  </div>
                  <div>
                    <span className="text-[9px] text-white/40 uppercase font-bold tracking-wider">Billing Email</span>
                    <p className="font-semibold text-white/90 mt-0.5">{userProfile.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-rose-50 border border-rose-100 text-rose-700 p-6 rounded-2xl text-xs">
            Failed to parse system configuration. Verify database connections.
          </div>
        )}
      </div>
    </PageContainer>
  );
};

export default Settings;
