
import React, { useState, useCallback } from 'react';
import { GeneratedStrategy, SocialMediaPost, EmailOutreach } from '../types';
import { generateStrategy } from '../services/geminiService';
import { LinkedInIcon, InstagramIcon, XIcon, MailIcon, LightbulbIcon, CopyIcon, CheckIcon } from './icons';

const PlatformIcon: React.FC<{ platform: SocialMediaPost['platform'] }> = ({ platform }) => {
  switch (platform) {
    case 'LinkedIn':
      return <LinkedInIcon className="w-5 h-5 text-blue-500" />;
    case 'Instagram':
      return <InstagramIcon className="w-5 h-5 text-pink-500" />;
    case 'X':
      return <XIcon className="w-5 h-5 text-brand-text-primary" />;
    default:
      return null;
  }
};

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button onClick={handleCopy} className="p-2 rounded-full hover:bg-brand-primary transition-colors">
            {copied ? <CheckIcon className="w-4 h-4 text-green-500" /> : <CopyIcon className="w-4 h-4 text-brand-text-secondary" />}
        </button>
    );
};

const SocialCard: React.FC<{ post: SocialMediaPost }> = ({ post }) => (
    <div className="bg-brand-secondary p-4 rounded-lg">
        <div className="flex items-center mb-2">
            <PlatformIcon platform={post.platform} />
            <span className="ml-2 font-semibold text-brand-text-primary">{post.platform} Post Idea</span>
        </div>
        <p className="text-brand-text-secondary text-sm">{post.postIdea}</p>
    </div>
);

const EmailCard: React.FC<{ email: EmailOutreach }> = ({ email }) => (
    <div className="bg-brand-secondary p-4 rounded-lg">
        <div className="flex justify-between items-start mb-2">
            <div className="flex items-center">
                <MailIcon className="w-5 h-5 text-brand-accent" />
                <span className="ml-2 font-semibold text-brand-text-primary">Email Template</span>
            </div>
            <CopyButton textToCopy={`Subject: ${email.subject}\n\n${email.body}`} />
        </div>
        <h4 className="font-medium text-brand-text-primary mb-1">Subject: {email.subject}</h4>
        <p className="text-brand-text-secondary text-sm whitespace-pre-wrap">{email.body}</p>
    </div>
);

const TipCard: React.FC<{ tip: string }> = ({ tip }) => (
    <div className="bg-brand-secondary p-4 rounded-lg flex items-start">
        <LightbulbIcon className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
        <p className="ml-3 text-brand-text-secondary text-sm">{tip}</p>
    </div>
);


export const StrategyGenerator: React.FC = () => {
  const [targetAudience, setTargetAudience] = useState('');
  const [niche, setNiche] = useState('');
  const [strategy, setStrategy] = useState<GeneratedStrategy | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetAudience || !niche) {
      setError('Please fill in both fields.');
      return;
    }
    setLoading(true);
    setError(null);
    setStrategy(null);

    try {
      const result = await generateStrategy(targetAudience, niche);
      setStrategy(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  }, [targetAudience, niche]);

  return (
    <div className="lg:pl-36 max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-brand-text-primary">AI Strategy Generator</h1>
        <p className="text-brand-text-secondary mt-2">Describe your ideal client and let AI build your outreach plan.</p>
      </header>
      
      <form onSubmit={handleSubmit} className="bg-brand-secondary p-6 rounded-xl mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="niche" className="block text-sm font-medium text-brand-text-primary mb-2">Your Design Niche</label>
            <input
              type="text"
              id="niche"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="e.g., Brand Identity for Tech Startups"
              className="w-full bg-brand-primary border border-gray-700 text-brand-text-primary rounded-lg p-3 focus:ring-2 focus:ring-brand-accent focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="audience" className="block text-sm font-medium text-brand-text-primary mb-2">Target Audience</label>
            <input
              type="text"
              id="audience"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g., Local Coffee Shops in Brooklyn"
              className="w-full bg-brand-primary border border-gray-700 text-brand-text-primary rounded-lg p-3 focus:ring-2 focus:ring-brand-accent focus:outline-none"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full bg-brand-accent hover:bg-brand-accent-hover text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : 'Generate Strategy'}
        </button>
        {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
      </form>

      {strategy && (
        <div className="space-y-8 animate-fade-in">
          <div>
            <h2 className="text-2xl font-bold mb-4">Social Media Strategy</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {strategy.socialMediaStrategy.map((post, i) => <SocialCard key={i} post={post} />)}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Email Outreach</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {strategy.emailOutreach.map((email, i) => <EmailCard key={i} email={email} />)}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Portfolio Tips</h2>
            <div className="space-y-4">
              {strategy.portfolioTips.map((tip, i) => <TipCard key={i} tip={tip} />)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
