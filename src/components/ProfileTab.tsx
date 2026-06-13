import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Mail, 
  ShieldCheck, 
  PlaneTakeoff, 
  Compass, 
  FileCheck,
  Smartphone,
  CheckCircle2,
  Lock,
  Globe2
} from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileTabProps {
  user: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

export default function ProfileTab({ user, onUpdateProfile }: ProfileTabProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [frequentFlyerNo, setFrequentFlyerNo] = useState(user.frequentFlyerNo);
  const [passportCountry, setPassportCountry] = useState(user.passportCountry);
  const [insuranceName, setInsuranceName] = useState(user.insuranceName);
  const [insurancePolicyNo, setInsurancePolicyNo] = useState(user.insurancePolicyNo);
  const [emergencyContactName, setEmergencyContactName] = useState(user.emergencyContactName);
  const [emergencyContactPhone, setEmergencyContactPhone] = useState(user.emergencyContactPhone);
  const [homeAirport, setHomeAirport] = useState(user.homeAirport);

  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserProfile = {
      name,
      email,
      frequentFlyerNo,
      passportCountry,
      insuranceName,
      insurancePolicyNo,
      emergencyContactName,
      emergencyContactPhone,
      homeAirport
    };
    onUpdateProfile(updated);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  return (
    <div className="space-y-8 text-left" id="profile_panel">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Security Credentials & Profile</h1>
          <p className="text-gray-400 text-sm mt-1">
            Store critical codes that WanderWise uses to populate insurance letter drafts and automated check-ins.
          </p>
        </div>

        {/* Success Alert */}
        <AnimatePresence>
          {saveSuccess && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-[#14B8A6]/10 text-[#14B8A6] border border-[#14B8A6]/30 px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center space-x-2 shrink-0"
            >
              <CheckCircle2 className="w-4 h-4 text-[#14B8A6]" />
              <span>PASS_CODES SYNCED TO LOCALSTORAGE</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Core Profile */}
        <div className="lg:col-span-8 bg-[#1A1A2E]/60 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#14B8A6]/5 rounded-full blur-2xl pointer-events-none"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            
            {/* Name */}
            <div>
              <label className="block text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>Passenger Full Name</span>
              </label>
              <input 
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#10101e] border border-white/10 text-sm text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#14B8A6] transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>Primary Contact Email</span>
              </label>
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#10101e] border border-white/10 text-sm text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#14B8A6] transition"
              />
            </div>

            {/* Loyalty Code */}
            <div>
              <label className="block text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5 text-sky-400" />
                <span>Frequent Flyer / Alliance Code</span>
              </label>
              <input 
                type="text"
                placeholder="e.g. NH-4810294"
                value={frequentFlyerNo}
                onChange={(e) => setFrequentFlyerNo(e.target.value)}
                className="w-full bg-[#10101e] border border-white/10 text-sm text-white rounded-xl px-4 py-3 focus:outline-none"
              />
            </div>

            {/* Passport Issuing */}
            <div>
              <label className="block text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-sky-400" />
                <span>Passport Origin / Citizenship</span>
              </label>
              <input 
                type="text"
                placeholder="e.g. United States"
                value={passportCountry}
                onChange={(e) => setPassportCountry(e.target.value)}
                className="w-full bg-[#10101e] border border-white/10 text-sm text-white rounded-xl px-4 py-3 focus:outline-none"
              />
            </div>

          </div>

          {/* Insurance Information Block */}
          <div className="pt-6 border-t border-white/5 space-y-4">
            <h3 className="text-xs font-bold text-amber-500 uppercase tracking-widest flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>Standard Insurer Coverage Keys</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="sm:col-span-1">
                <label className="block text-[11px] text-gray-400 mb-1">Insurer Title</label>
                <input 
                  type="text"
                  placeholder="e.g. Allianz Global Elite"
                  value={insuranceName}
                  onChange={(e) => setInsuranceName(e.target.value)}
                  className="w-full bg-[#10101e] border border-white/10 text-xs text-white rounded-xl px-4 py-3 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-1">
                <label className="block text-[11px] text-gray-400 mb-1">Policy / Agreement Reference No</label>
                <input 
                  type="text"
                  placeholder="e.g. AZ-94012-WW"
                  value={insurancePolicyNo}
                  onChange={(e) => setInsurancePolicyNo(e.target.value)}
                  className="w-full bg-[#10101e] border border-white/10 text-xs text-white rounded-xl px-4 py-3 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-1">
                <label className="block text-[11px] text-gray-400 mb-1">Home Airport IATA Code</label>
                <input 
                  type="text"
                  placeholder="e.g. SFO"
                  value={homeAirport}
                  onChange={(e) => setHomeAirport(e.target.value)}
                  className="w-full bg-[#10101e] border border-white/10 text-xs text-white rounded-xl px-4 py-3 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="pt-6 border-t border-white/5 space-y-4">
            <h3 className="text-xs font-bold text-violet-400 uppercase tracking-widest flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-violet-400" />
              <span>Tactical Safety Contacts</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] text-gray-400 mb-1">Emergency Contact Full Name</label>
                <input 
                  type="text"
                  placeholder="e.g. Brooke Mercer"
                  value={emergencyContactName}
                  onChange={(e) => setEmergencyContactName(e.target.value)}
                  className="w-full bg-[#10101e] border border-white/10 text-xs text-white rounded-xl px-4 py-3 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] text-gray-400 mb-1">Emergency phone contact number</label>
                <input 
                  type="text"
                  placeholder="e.g. +1 (555) 302-8812"
                  value={emergencyContactPhone}
                  onChange={(e) => setEmergencyContactPhone(e.target.value)}
                  className="w-full bg-[#10101e] border border-white/10 text-xs text-white rounded-xl px-4 py-3 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end pt-6 border-t border-white/5">
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#14B8A6] text-[#1A1A2E] text-xs font-bold uppercase tracking-wider hover:bg-[#14B8A6]/90 transition shadow-lg shadow-[#14B8A6]/20"
            >
              Verify & Lock Pass_Codes
            </button>
          </div>

        </div>

        {/* Info card sidepanel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#1A1A2E]/60 border border-white/10 rounded-3xl p-5 text-left space-y-3.5 backdrop-blur-md">
            <div className="p-2.5 rounded-2xl bg-[#14B8A6]/10 text-[#14B8A6] w-fit">
              <Lock className="w-6 h-6" />
            </div>

            <h3 className="text-sm font-bold text-white uppercase tracking-wider">No cloud data hazard</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              WanderWise processes passport numbers, frequent flyer accounts, and emergency structures strictly local to the sandbox's localStorage. No remote databases sync your identity patterns.
            </p>

            <div className="text-[10px] leading-relaxed text-gray-500 font-mono border-t border-white/5 pt-3.5">
              🔒 <strong>Encryption state:</strong> Local client cache sandbox storage on device.
            </div>
          </div>

          {/* Core policy benefits summary */}
          <div className="bg-gradient-to-br from-teal-950/20 to-sky-950/30 border border-[#14B8A6]/20 rounded-3xl p-5 text-left space-y-3">
            <h3 className="text-xs font-bold text-[#14B8A6] uppercase tracking-widest flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#14B8A6]" />
              <span>Tactical Allianz Coverage Standard</span>
            </h3>

            <div className="space-y-2 text-[11px] text-gray-400">
              <div className="flex items-start gap-1.5">
                <span className="text-[#14B8A6] font-bold">✔</span>
                <span>Alternative airline seat coverage validation up to $1,500</span>
              </div>
              <div className="flex items-start gap-1.5">
                <span className="text-[#14B8A6] font-bold">✔</span>
                <span>Immediate digital receipt collection logic enabled</span>
              </div>
              <div className="flex items-start gap-1.5">
                <span className="text-[#14B8A6] font-bold">✔</span>
                <span>Multi-lingual medical advisory support protocols loaded</span>
              </div>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
}
