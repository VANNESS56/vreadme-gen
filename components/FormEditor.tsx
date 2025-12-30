import { User, Briefcase, FileText, Wrench } from 'lucide-react';

export default function FormEditor({ formData, setFormData }: any) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputStyle = "w-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-[#0f0f0f] dark:to-[#111] border border-gray-300 dark:border-[#1a1a1a] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition duration-300 text-gray-900 dark:text-gray-200 placeholder-gray-500";

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-xs font-semibold text-gray-300 mb-2 flex items-center gap-2">
          <User className="w-4 h-4" /> Nama Lengkap
        </label>
        <input name="name" value={formData.name} onChange={handleChange} className={inputStyle} placeholder="Enter your full name" />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-300 mb-2 flex items-center gap-2">
          <Briefcase className="w-4 h-4" /> Peran / Role
        </label>
        <input name="role" value={formData.role} onChange={handleChange} className={inputStyle} placeholder="e.g. Fullstack Developer" />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-300 mb-2 flex items-center gap-2">
          <FileText className="w-4 h-4" /> Bio Singkat
        </label>
        <textarea name="bio" value={formData.bio} onChange={handleChange} rows={3} className={inputStyle} placeholder="Tell us about yourself..." />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-300 mb-2 flex items-center gap-2">
          <Wrench className="w-4 h-4" /> Skills (Pisahkan dengan koma)
        </label>
        <input name="skills" value={formData.skills} onChange={handleChange} className={inputStyle} placeholder="e.g. React, Tailwind, SQL" />
      </div>
    </div>
  );
}
