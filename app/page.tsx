'use client';

import { useState } from 'react';
import { Copy, Mail, CheckCircle2, Building2, User, FileText, AtSign, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Input Field Component to keep things clean
const InputField = ({ 
  icon: Icon, 
  label, 
  name, 
  placeholder, 
  type = 'text', 
  value, 
  onChange 
}: any) => (
  <div className="flex flex-col gap-1">
    <label htmlFor={name} className="pointer-events-none text-[11px] text-[#71717a] uppercase font-bold tracking-wider">
      {label}
    </label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Icon className="h-4 w-4 text-[#71717a]" />
      </div>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-[#18181b] border border-[#27272a] focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md pl-9 pr-3 py-3 text-sm text-[#fafafa] placeholder-[#71717a] transition-colors outline-none"
      />
    </div>
  </div>
);

export default function Home() {
  const [formData, setFormData] = useState({
    fullName: '',
    emailAddress: '',
    companyName: '',
    positionApplied: '',
    applicationDate: '',
  });

  const [copiedSection, setCopiedSection] = useState<'subject' | 'body' | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isReady = formData.fullName.trim() !== '' && 
                  formData.emailAddress.trim() !== '' && 
                  formData.companyName.trim() !== '' && 
                  formData.positionApplied.trim() !== '';

  const currentSubject = `Subject Access Request - ${formData.fullName || '[Your Name]'} - ${formData.positionApplied || '[Position]'}`;
  
  const currentBody = `To the Data Protection Officer / Hiring Manager at ${formData.companyName || '[Company Name]'},

I am writing to make a Subject Access Request under the applicable data protection legislation (e.g. GDPR / Data Protection Act 2018) for personal data held about me regarding my application for the position of "${formData.positionApplied || '[Position]'}".

My name is ${formData.fullName || '[Your Name]'}${formData.applicationDate ? `, and I applied for this role on ${formData.applicationDate}` : ''}. The email address associated with my application is ${formData.emailAddress || '[Your Email]'}.

Please provide me with a copy of all personal data you hold relating to my application and interview process. This includes, but is not limited to:
• Interviewer notes, scoring matrices, and feedback forms.
• Any internal emails, messages, or communications discussing my candidacy.
• Results of any assessments or tests completed.

I understand that under data protection law, you generally have one calendar month to respond to this request.

Please send the requested information to me at ${formData.emailAddress || '[Your Email]'}. If you need any further information to verify my identity or locate my data, please let me know as soon as possible.

Thank you for your assistance.

Sincerely,
${formData.fullName || '[Your Name]'}
${formData.emailAddress || '[Your Email]'}`;

  const copyToClipboard = async (text: string, section: 'subject' | 'body') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSection(section);
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleSendEmail = () => {
    // Construct mailto link
    const mailtoLink = `mailto:?subject=${encodeURIComponent(currentSubject)}&body=${encodeURIComponent(currentBody)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="h-[100dvh] bg-[#09090b] text-[#fafafa] font-sans flex flex-col overflow-hidden">
      
      <header className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-[#27272a] gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            Get your real interview feedback<span className="text-blue-500">.</span>
          </h1>
          <p className="text-[#a1a1aa] text-sm mt-1">
            Rejected without feedback? A Subject Access Request (SAR) obligates employers to provide internal notes and scores.
          </p>
        </div>
        <div className="flex gap-4 text-[10px] uppercase tracking-widest text-[#71717a] font-semibold">
          <span>GDPR Compliant</span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline">UK DPA 2018</span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline">Secure & Private</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Column: Input Panel */}
        <section className="w-full lg:w-1/3 p-6 md:p-8 border-r border-[#27272a] flex flex-col gap-6 overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6 flex-1"
          >
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase text-blue-400 tracking-wider">Request Details</h2>
              <div className="space-y-3">
                <InputField value={formData.fullName} onChange={handleInputChange} icon={User} label="Full Name" name="fullName" placeholder="Jane Doe" />
                <InputField value={formData.emailAddress} onChange={handleInputChange} icon={AtSign} label="Email Address" name="emailAddress" placeholder="jane@example.com" type="email" />
                <InputField value={formData.companyName} onChange={handleInputChange} icon={Building2} label="Company Name" name="companyName" placeholder="Acme Corp" />
                <InputField value={formData.positionApplied} onChange={handleInputChange} icon={FileText} label="Position Applied For" name="positionApplied" placeholder="Senior Product Manager" />
                <InputField value={formData.applicationDate} onChange={handleInputChange} icon={Calendar} label="Date Applied (Optional)" name="applicationDate" placeholder="e.g. October 12, 2023" />
              </div>
            </div>

            <div className="mt-auto pt-6">
              <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg">
                <p className="text-[11px] leading-relaxed text-blue-200/80">
                  <strong className="text-blue-300">Legal Tip:</strong> Employers have 30 days to respond to this request under the GDPR. They cannot charge a fee for this information.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Right Column: Preview Panel */}
        <section className="flex-1 p-6 md:p-8 bg-[#0c0c0e] flex flex-col overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col h-full max-w-4xl mx-auto w-full"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xs font-bold uppercase text-blue-400 tracking-wider">Request Preview</h2>
              <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-1 border rounded transition-colors ${
                isReady 
                  ? 'text-green-400 bg-green-500/10 border-green-500/20 shadow-[0_0_8px_rgba(34,197,94,0.2)]' 
                  : 'text-amber-400 bg-amber-500/10 border-amber-500/20 shadow-[0_0_8px_rgba(251,191,36,0.2)]'
              }`}>
                {isReady ? 'Ready to send' : 'Missing Information'}
              </span>
            </div>

            {/* Generated Email View */}
            <div className="flex-1 bg-[#18181b] border border-[#27272a] rounded-xl flex flex-col overflow-hidden min-h-[400px]">
              
              {/* Subject Line */}
              <div className="p-4 border-b border-[#27272a] flex items-center justify-between gap-4">
                <div className="flex gap-3 items-center overflow-hidden">
                  <span className="text-[#71717a] text-sm shrink-0">Subject:</span>
                  <span className="text-sm font-medium truncate">{currentSubject}</span>
                </div>
                
                <button 
                  onClick={() => copyToClipboard(currentSubject, 'subject')}
                  className="shrink-0 text-[10px] bg-[#27272a] hover:bg-[#3f3f46] px-3 py-1.5 rounded transition-all flex items-center gap-2 font-bold text-[#fafafa] uppercase tracking-wider"
                >
                  <AnimatePresence mode="wait">
                    {copiedSection === 'subject' ? (
                      <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <CheckCircle2 className="w-3 h-3 text-blue-400" />
                      </motion.div>
                    ) : (
                      <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Copy className="w-3 h-3 text-blue-400" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {copiedSection === 'subject' ? 'COPIED' : 'COPY'}
                </button>
              </div>

              {/* Email Body */}
              <div className="p-6 flex-1 text-sm text-[#d4d4d8] leading-relaxed font-mono overflow-y-auto whitespace-pre-wrap">
                {currentBody}
              </div>

              {/* Body Action Bar */}
              <div className="p-4 border-t border-[#27272a] bg-[#1c1c20] flex justify-between items-center gap-4">
                <p className="text-[11px] text-[#71717a]">Template: Standard Professional SAR</p>
                <button 
                  onClick={() => copyToClipboard(currentBody, 'body')}
                  className="text-[10px] bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-2 text-[#fafafa] uppercase tracking-wider"
                >
                  <AnimatePresence mode="wait">
                    {copiedSection === 'body' ? (
                      <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <CheckCircle2 className="w-3 h-3 text-[#fafafa]" />
                      </motion.div>
                    ) : (
                      <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Copy className="w-3 h-3 text-[#fafafa]" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {copiedSection === 'body' ? 'COPIED' : 'COPY EMAIL BODY'}
                </button>
              </div>
            </div>

            {/* Main CTA Section */}
            <div className="mt-6 flex justify-end gap-4">
              <button 
                onClick={handleSendEmail}
                className="flex-1 lg:flex-[2] py-4 bg-white text-black hover:bg-zinc-200 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-3"
              >
                <Mail className="w-4 h-4" />
                OPEN DEFAULT EMAIL CLIENT
              </button>
            </div>
            
          </motion.div>
        </section>
        
      </main>

      <footer className="p-4 border-t border-[#27272a] flex justify-center items-center gap-8 bg-[#09090b]">
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
           <span className="text-[10px] text-[#71717a] uppercase font-bold tracking-widest">Privacy-First: Local Data Only</span>
        </div>
        <div className="text-[10px] text-[#52525b] uppercase font-bold tracking-widest">
          © {new Date().getFullYear()} SAR Email Generator. Not formal legal advice.
        </div>
      </footer>
    </div>
  );
}
