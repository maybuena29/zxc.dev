import React from 'react';
import { Briefcase, MapPin, Sparkles, Terminal } from 'lucide-react';
import { profileData } from '../../data/portfolioData';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

export const AboutPanel: React.FC = () => {
  const openProject = useWorkspaceStore((s) => s.openProject);

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold text-slate-100">
              {profileData.personal.displayName}
            </h3>
            <p className="text-sm font-medium text-cyan-300">
              {profileData.personal.title}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {profileData.personal.availability}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {profileData.personal.headline}
        </p>

        <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5 text-cyan-400" />
            {profileData.professionalProfile.currentRole} @ {profileData.professionalProfile.currentCompany}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
            {profileData.personal.location.country}
          </span>
          <span className="inline-flex items-center gap-1">
            <Terminal className="h-3.5 w-3.5 text-cyan-400" />
            {profileData.yearsOfExperience.professional}+ yrs exp (since{' '}
            {profileData.yearsOfExperience.industryStart})
          </span>
        </div>
      </div>

      <section className="space-y-2">
        <p className="text-sm leading-relaxed text-slate-300">{profileData.about.summary}</p>
        <p className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-xs leading-relaxed text-slate-300">
          <strong className="text-cyan-300">Objective:</strong>{' '}
          {profileData.about.careerObjective}
        </p>
      </section>

      <section className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Specializations & Strengths
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {profileData.professionalProfile.specialization.map((item) => (
            <span
              key={item}
              className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2 py-1 text-xs text-cyan-200"
            >
              {item}
            </span>
          ))}
          {profileData.strengths.map((item) => (
            <span
              key={item}
              className="rounded-md border border-slate-700 bg-slate-800/80 px-2 py-1 text-xs text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Core Values
          </h4>
          <ul className="mt-2 space-y-1 text-xs text-slate-300">
            {profileData.coreValues.map((val) => (
              <li key={val} className="flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-emerald-400" />
                {val}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Quick Highlights
          </h4>
          <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
            <li>• {profileData.quickFacts.graduationAward}</li>
            <li>• {profileData.quickFacts.academicRecognition}</li>
            <li>• {profileData.quickFacts.codeCompetition}</li>
            <li>• Stack: {profileData.quickFacts.preferredStack.join(', ')}</li>
          </ul>
        </div>
      </section>

      <section className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Engineering Interests
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {profileData.interests.map((interest) => (
            <span
              key={interest}
              className="rounded-full border border-slate-700 bg-slate-800/60 px-2.5 py-1 text-xs text-slate-300"
            >
              {interest}
            </span>
          ))}
        </div>
      </section>

      <div className="pt-1">
        <button
          type="button"
          onClick={() => openProject(profileData.featuredProjectIds[0])}
          className="w-full rounded-lg bg-cyan-500/20 px-3 py-2.5 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-500/30"
        >
          Explore Featured Projects ({profileData.featuredProjectIds.length}) →
        </button>
      </div>
    </div>
  );
};
