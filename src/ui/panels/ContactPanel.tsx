import React, { useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileText, Github, Globe, Mail } from 'lucide-react';
import { contactData } from '../../data/portfolioData';

export const ContactPanel: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-teal-500/25 bg-teal-500/10 p-4">
        <p className="font-mono text-xs uppercase tracking-wider text-teal-300">
          Direct Communication
        </p>
        <p className="mt-1 text-sm text-slate-200">
          Preferred channel: <strong className="text-teal-200">{contactData.preferredContact}</strong>
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <a
            href={`mailto:${contactData.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-500/25 px-3.5 py-2 text-xs font-semibold text-teal-100 ring-1 ring-teal-400/40 hover:bg-teal-500/35"
          >
            <Mail className="h-4 w-4" />
            {contactData.email}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-teal-400/50"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy Email'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        <a
          href={contactData.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/75 p-3.5 text-sm text-slate-200 transition hover:border-cyan-400/50"
        >
          <span className="flex items-center gap-2.5">
            <Github className="h-4 w-4 text-cyan-400" />
            <span>
              <span className="block font-semibold">GitHub</span>
              <span className="font-mono text-xs text-slate-400">@{contactData.github.username}</span>
            </span>
          </span>
          <ExternalLink className="h-4 w-4 text-slate-400" />
        </a>

        <a
          href={contactData.website}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/75 p-3.5 text-sm text-slate-200 transition hover:border-cyan-400/50"
        >
          <span className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 text-sky-400" />
            <span>
              <span className="block font-semibold">Portfolio Website</span>
              <span className="font-mono text-xs text-slate-400">{contactData.website}</span>
            </span>
          </span>
          <ExternalLink className="h-4 w-4 text-slate-400" />
        </a>
      </div>

      {contactData.resume.enabled && (
        <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-4">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-teal-400" />
            <div>
              <h4 className="text-sm font-semibold text-slate-100">Curriculum Vitae</h4>
              <p className="font-mono text-xs text-slate-400">{contactData.resume.filename}</p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={`/${contactData.resume.filename}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-100 ring-1 ring-slate-700 hover:bg-slate-700"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View PDF
            </a>
            <a
              href={`/${contactData.resume.filename}`}
              download={contactData.resume.filename}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-500/20 px-3 py-2 text-xs font-semibold text-teal-200 ring-1 ring-teal-400/40 hover:bg-teal-500/30"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
