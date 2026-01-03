
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Step, ThemeMode, AccessibilitySettings, Candidate, VoterProfile } from './types';
import { DEFAULT_SETTINGS, MOCK_CANDIDATES, SUPPORTED_LANGUAGES } from './constants';
import AccessibilityPanel from './components/AccessibilityPanel';
import AIAssistant from './components/AIAssistant';
import { speakText, simplifyAndTranslate, translateUIObject, searchVotingLocations } from './services/geminiService';

const UI_STRINGS_BASE = {
  appTitle: "VOTE INDIA",
  welcomeTitle: "Your Voice, Our Nation's Future",
  welcomeSubtitle: "Join the digital revolution of democracy. A secure, inclusive, and seamless voting experience designed for every citizen of India.",
  awarenessTitle: "Election Awareness & Citizen Duty",
  awarenessText: "Voting is the most powerful tool in a democracy, granting every citizen the right to choose the leaders who will shape the nation’s path. The Election Commission of India is dedicated to conducting free, fair, and inclusive elections, ensuring that no voter is left behind regardless of their location or physical ability. Every single vote is a brick in the foundation of our country’s progress, carrying the weight of your aspirations and the collective will of over a billion people. By participating in this digital electoral process, you are fulfilling a sacred constitutional duty and exercising a hard-won freedom. Awareness of your rights and the integrity of the ballot is essential to maintaining the strength of our democratic institutions. This inclusive framework is built to empower every individual, providing specialized assistance for those with visual, cognitive, or motor challenges. We urge every eligible citizen to step forward, stay informed about the candidates, and cast their vote with confidence and pride. Your participation today ensures a transparent, accountable, and vibrant government for the generations of tomorrow. Let us come together to celebrate this festival of democracy and prove that in India, the power truly lies with the people.",
  startButton: "Begin Your Vote",
  scrollHint: "Scroll to Begin",
  profilesTitle: "Accessibility Profiles",
  profileVisual: "Visual Assist",
  profileVisualDesc: "High contrast & audio guidance",
  profileCognitive: "Cognitive Assist",
  profileCognitiveDesc: "Simple language & step-by-step",
  profileMotor: "Motor Assist",
  profileMotorDesc: "Large buttons & easy touch",
  profileStandard: "Standard",
  profileStandardDesc: "Proceed with normal settings",
  continue: "Continue",
  back: "Back",
  voterIdent: "Voter Identification",
  aadhaarLabel: "Aadhaar Card Number",
  voterIdLabel: "Voter ID Number",
  mobileLabel: "Registered Mobile Number",
  aadhaarPlaceholder: "Enter 12-digit Aadhaar Number",
  voterIdPlaceholder: "Enter your Voter ID Number",
  mobilePlaceholder: "Enter 10-digit Mobile Number",
  generateOtp: "Generate OTP",
  processing: "Processing Securely...",
  secureOtpReq: "Secure OTP Required",
  otpSentTo: "Enter the unique code sent to mobile ending in",
  otpPlaceholder: "Check notification",
  verifyAndProceed: "Verify & Proceed",
  resendSms: "Resend SMS",
  biometricTitle: "Biometric Check",
  scanFingerprint: "Scan Fingerprint",
  verifying: "Verifying...",
  officialBallot: "Official Ballot",
  reviewVote: "Review Vote",
  confirmSelection: "Confirm Selection",
  votingFor: "You are voting for",
  edit: "Edit",
  confirmAndCast: "Confirm & Cast",
  voteCast: "Vote Cast!",
  recordedMsg: "Your voice has been securely recorded.",
  downloadReceipt: "Download Receipt",
  finish: "Finish",
  adapting: "Translating to your language...",
  controls: "Controls:",
  lang: "Language:",
  theme: "Theme:",
  audio: "Audio Guide",
  simple: "Simple Mode",
  large: "Large Icons",
  increase: "Increase Text",
  decrease: "Decrease Text",
  navHome: "Home",
  navRules: "Voting Rules",
  navAbout: "Architecture",
  navLocations: "Locations",
  navParties: "Parties",
  navFeedback: "Feedback",
  navShare: "Share Pride",
  helpDesk: "Help Desk",
  refreshHint: "Refresh Translation",
  locTitle: "Find Your Polling Station",
  locSearchPlaceholder: "Enter city or area...",
  locSearchBtn: "Search Locations",
  locNearbyBtn: "Use My Location",
  partiesTitle: "Political Party Directory",
  partiesSubtitle: "Learn about the visions and ideologies shaping our nation's future.",
  footerPrivacy: "Privacy Guaranteed",
  footerPrivacyDesc: "End-to-end encrypted identification. Your data remains on your device.",
  footerCertified: "ECI Certified",
  footerCertifiedDesc: "Officially audited by the Election Commission of India for accessibility.",
  footerDisclaimer: "This is a secure government portal. Unauthorized access is prohibited.",
  otpErrorIncorrect: "Incorrect OTP. Try again.",
  otpErrorExpired: "OTP Expired. Please resend.",
  timeRemaining: "Time remaining",
  feedbackTitle: "Citizen Feedback Portal",
  feedbackSubtitle: "Help us shape the future of Indian Democracy.",
  ratingEase: "Rate your overall experience",
  ratingAccess: "How helpful was the AI Assistant?",
  commentPlaceholder: "Share your thoughts...",
  submitFeedback: "Send Feedback Securely",
  feedbackSuccess: "Feedback Received Successfully!",
  feedbackAck: "Your contribution is vital to India's digital transformation.",
  backHome: "Return to Main Hub",
  viewManifesto: "View Full History & Manifesto",
  close: "Close",
  manifestoHeader: "Party Manifesto",
  thankYouVote: "Thank you for voting! You have successfully contributed to the nation.",
  shareTitle: "Spread the Spirit of Democracy",
  shareSubtitle: "Inspire your friends and family to exercise their right.",
  shareMsg: "I just cast my vote securely via the VOTE INDIA digital portal! Proud to contribute to our nation's future. 🇮🇳 #VoteIndia #DigitalDemocracy #IndiaVotes",
  copyLink: "Copy Portal Link",
  linkCopied: "Link Copied!",
  socialTitle: "Connect With Us",
  iVoted: "I VOTED",
  shareNow: "Share My Vote",
  choosePlatform: "Select a Platform to Share",
  rule1: "<strong>Eligibility:</strong> Ensure you are 18+ and have a valid voter ID.",
  rule2: "<strong>Identity:</strong> Authentication requires Aadhaar and Biometric scan.",
  rule3: "<strong>Privacy:</strong> Your vote is anonymous and end-to-end encrypted.",
  privacyRights: "Privacy Rights",
  copyrightRights: "Copyright © 2025 Idea Sparks. All Rights Reserved.",
  termsOfUse: "Terms of Use"
};

const PROUD_INDIA_IMAGES = [
  "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1564507592333-c60657451ddc?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1587474260584-13657452c729?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1524492459585-1250f5285cdd?auto=format&fit=crop&q=80&w=2000"
];

const playSuccessChime = () => {
  const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContext) return;
  const ctx = new AudioContext();
  const playTone = (freq: number, startTime: number, duration: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.3, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration);
  };
  playTone(880, ctx.currentTime, 0.4); 
  playTone(1174.66, ctx.currentTime + 0.1, 0.5); 
};

const playVoteSuccessChime = () => {
  const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContext) return;
  const ctx = new AudioContext();
  const playTone = (freq: number, startTime: number, duration: number, volume = 0.2) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration);
  };
  playTone(523.25, ctx.currentTime, 0.6); 
  playTone(659.25, ctx.currentTime + 0.15, 0.6); 
  playTone(783.99, ctx.currentTime + 0.3, 0.8, 0.25); 
};

const VoteLogo = ({ size = 48, settings, animate = false }: { size?: number, settings: AccessibilitySettings, animate?: boolean }) => {
  const isHighContrast = settings.theme === ThemeMode.HIGH_CONTRAST;
  const saffron = isHighContrast ? '#FFFF00' : '#FF9933';
  const green = isHighContrast ? '#FFFF00' : '#138808';
  const navy = isHighContrast ? '#000000' : '#000080';

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={animate ? 'animate-floatLogo drop-shadow-md' : 'drop-shadow-sm'}>
      <circle cx="50" cy="50" r="45" stroke={saffron} strokeWidth="5" />
      <path d="M30 50L45 65L75 35" stroke={green} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="10" stroke={navy} strokeWidth="2" strokeDasharray="2 2" />
    </svg>
  );
};

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.WELCOME);
  const [lastMainStep, setLastMainStep] = useState<Step>(Step.WELCOME);
  const [authSubStep, setAuthSubStep] = useState<'details' | 'otp' | 'biometric'>('details');
  const [settings, setSettings] = useState<AccessibilitySettings>(DEFAULT_SETTINGS);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>(MOCK_CANDIDATES);
  const [uiStrings, setUiStrings] = useState(UI_STRINGS_BASE);
  const [isTranslating, setIsTranslating] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [viewingManifesto, setViewingManifesto] = useState<Candidate | null>(null);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [easeRating, setEaseRating] = useState(0);
  const [accessRating, setAccessRating] = useState(0);
  const [comment, setComment] = useState('');
  const [locQuery, setLocQuery] = useState('');
  const [locResults, setLocResults] = useState<{ text: string, links: any[] } | null>(null);
  const [isSearchingLoc, setIsSearchingLoc] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [userOtpInput, setUserOtpInput] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);
  const [showSms, setShowSms] = useState(false);
  const [otpTimer, setOtpTimer] = useState(120);
  const [isCopied, setIsCopied] = useState(false);
  const [showSocials, setShowSocials] = useState(false);

  const startVoteRef = useRef<HTMLButtonElement>(null);

  const currentLangName = useMemo(() => {
    return SUPPORTED_LANGUAGES.find(l => l.code === settings.language)?.name || 'English';
  }, [settings.language]);

  useEffect(() => {
    let interval: number | undefined;
    if (authSubStep === 'otp' && otpTimer > 0) {
      interval = window.setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    } else if (otpTimer === 0) {
      setOtpError(uiStrings.otpErrorExpired);
    }
    return () => clearInterval(interval);
  }, [authSubStep, otpTimer, uiStrings.otpErrorExpired]);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % PROUD_INDIA_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let isMounted = true;
    const syncAllLanguageContent = async () => {
      if (settings.language === 'en' && !settings.simplifiedLanguage) {
        setUiStrings(UI_STRINGS_BASE);
        setCandidates(MOCK_CANDIDATES);
        return;
      }
      setIsTranslating(true);
      try {
        const translatedUI = await translateUIObject(UI_STRINGS_BASE, currentLangName, settings.simplifiedLanguage);
        if (isMounted) setUiStrings(translatedUI);
        const translatedCandidates = await Promise.all(MOCK_CANDIDATES.map(async (c) => {
          const name = settings.language !== 'en' ? await simplifyAndTranslate(c.name, currentLangName, false) : c.name;
          const party = settings.language !== 'en' ? await simplifyAndTranslate(c.party, currentLangName, false) : c.party;
          const description = await simplifyAndTranslate(c.description, currentLangName, settings.simplifiedLanguage);
          const fullInfo = await simplifyAndTranslate(c.fullInfo || '', currentLangName, settings.simplifiedLanguage);
          return { ...c, name, party, description, fullInfo };
        }));
        if (isMounted) setCandidates(translatedCandidates);
      } catch (err) {
        console.error("Global translation sync failed", err);
      } finally {
        if (isMounted) setIsTranslating(false);
      }
    };
    syncAllLanguageContent();
    return () => { isMounted = false; };
  }, [settings.language, settings.simplifiedLanguage, currentLangName, refreshTrigger]);

  useEffect(() => {
    if (settings.audioGuide && !isTranslating) {
      const msg = {
        [Step.WELCOME]: `${uiStrings.welcomeTitle}. ${uiStrings.awarenessText}. ${uiStrings.welcomeSubtitle}`,
        [Step.PROFILE]: uiStrings.profilesTitle,
        [Step.AUTH]: uiStrings.voterIdent,
        [Step.BALLOT]: uiStrings.officialBallot,
        [Step.REVIEW]: `${uiStrings.confirmSelection} for ${selectedCandidate?.name}`,
        [Step.SUCCESS]: uiStrings.thankYouVote,
        [Step.RULES]: uiStrings.navRules,
        [Step.ABOUT]: uiStrings.navAbout,
        [Step.LOCATIONS]: uiStrings.locTitle,
        [Step.PARTIES]: uiStrings.partiesTitle,
        [Step.FEEDBACK]: uiStrings.feedbackTitle,
        [Step.SHARE]: uiStrings.shareTitle
      }[currentStep];
      if (msg) speakText(msg, settings.language);
    }
  }, [currentStep, settings.audioGuide, isTranslating, uiStrings, selectedCandidate, settings.language]);

  const speakOnFocus = (text: string) => {
    if (settings.audioGuide && !isTranslating) {
      speakText(text, settings.language);
    }
  };

  const handleStepChange = (step: Step) => {
    if (![Step.RULES, Step.ABOUT, Step.LOCATIONS, Step.PARTIES, Step.FEEDBACK, Step.SHARE].includes(step)) {
      setLastMainStep(step);
    }
    if (step === Step.SUCCESS) {
      playVoteSuccessChime();
      if (!settings.audioGuide) speakText(uiStrings.thankYouVote, settings.language);
    }
    if (step === Step.WELCOME) setSelectedCandidate(null);
    setCurrentStep(step);
    setAuthSubStep('details');
    setShowSms(false);
    setOtpError(null);
    setUserOtpInput('');
    setFeedbackSubmitted(false);
    setViewingManifesto(null);
    setIsCopied(false);
    setShowSocials(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleManualRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleGenerateOtp = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setOtpTimer(120);
    setOtpError(null);
    setUserOtpInput('');
    setAuthSubStep('otp');
    setShowSms(true);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpTimer === 0) {
      setOtpError(uiStrings.otpErrorExpired);
      return;
    }
    if (userOtpInput === generatedOtp) {
      setAuthSubStep('biometric');
      setShowSms(false);
      setOtpError(null);
    } else {
      setOtpError(uiStrings.otpErrorIncorrect);
    }
  };

  const handleLocSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!locQuery.trim()) return;
    setIsSearchingLoc(true);
    const results = await searchVotingLocations(locQuery);
    setLocResults(results);
    setIsSearchingLoc(false);
  };

  const handleLocNearMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        setIsSearchingLoc(true);
        const results = await searchVotingLocations("Polling stations near me", pos.coords.latitude, pos.coords.longitude);
        setLocResults(results);
        setIsSearchingLoc(false);
      });
    }
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSuccessChime();
    setFeedbackSubmitted(true);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const scrollToStart = () => {
    startVoteRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const containerClasses = useMemo(() => {
    const base = 'min-h-screen pb-60 transition-all duration-500 flex flex-col relative ';
    if (settings.theme === ThemeMode.DARK) return base + 'bg-gray-900 text-white';
    if (settings.theme === ThemeMode.HIGH_CONTRAST) return base + 'bg-black text-yellow-400 font-bold';
    return base + 'bg-tricolor text-gray-900';
  }, [settings.theme]);

  const fontSizeStyle = { fontSize: `${settings.fontSize}rem`, lineHeight: 1.6 };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const translationKey = `${settings.language}-${settings.simplifiedLanguage}-${refreshTrigger}`;
  const ratingEmojis = ["😞", "😐", "🙂", "😊", "🤩"];

  const getShareUrl = (platform: string) => {
    const msg = uiStrings.shareMsg;
    const url = window.location.origin;
    switch(platform) {
      case 'WhatsApp': return `https://wa.me/?text=${encodeURIComponent(msg + " " + url)}`;
      case 'Twitter': return `https://twitter.com/intent/tweet?text=${encodeURIComponent(msg)}&url=${encodeURIComponent(url)}`;
      case 'Facebook': return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(msg)}`;
      case 'Google': return `mailto:?subject=I Voted!&body=${encodeURIComponent(msg + " " + url)}`;
      case 'Instagram': return `https://www.instagram.com/`;
      default: return url;
    }
  };

  const socialLinks = [
    { name: 'Instagram', url: getShareUrl('Instagram'), icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z', color: 'pink' },
    { name: 'WhatsApp', url: getShareUrl('WhatsApp'), icon: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 0 5.414 0 12.05c0 2.123.553 4.197 1.613 6.012L0 24l6.101-1.599a12.022 12.022 0 005.946 1.57h.005c6.634 0 12.048-5.414 12.048-12.05 0-3.22-1.258-6.248-3.541-8.532z', color: 'green' },
    { name: 'Twitter', url: getShareUrl('Twitter'), icon: 'M23.954 4.569c-.885.389-1.83.654-2.825.775 1.014-.611 1.794-1.574 2.163-2.723-.951.555-2.005.959-3.127 1.184-.896-.959-2.173-1.559-3.591-1.559-2.717 0-4.92 2.203-4.92 4.917 0 .39.045.765.127 1.124C7.691 8.094 4.066 6.13 1.64 3.161c-.427.722-.666 1.561-.666 2.475 0 1.71.87 3.213 2.188 4.096-.807-.026-1.566-.248-2.228-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.314 0-.615-.03-.916-.086.631 1.953 2.445 3.377 4.604 3.417-1.68 1.319-3.809 2.105-6.102 2.105-.39 0-.779-.023-1.17-.067 2.189 1.394 4.768 2.209 7.557 2.209 9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63.961-.689 1.8-1.56 2.46-2.548l-.047-.02z', color: 'blue' },
    { name: 'Facebook', url: getShareUrl('Facebook'), icon: 'M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z', color: 'indigo' },
    { name: 'Google', url: getShareUrl('Google'), icon: 'M12.48 10.92v3.28h7.84c-.24 1.84-2.04 4.56-7.84 4.56-5.04 0-9.12-4.16-9.12-9.24s4.08-9.24 9.12-9.24c2.88 0 4.8 1.2 5.88 2.28l2.6-2.6C19.32 1.48 16.24 0 12.48 0 5.58 0 0 5.58 0 12.48s5.58 12.48 12.48 12.48c7.2 0 12-5.04 12-12.24 0-.84-.08-1.48-.2-2.12h-11.8z', color: 'orange' }
  ];

  const handleSocialClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleNumericInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
    if (!allowedKeys.includes(e.key) && !/[0-9]/.test(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div className={containerClasses} style={fontSizeStyle} key={translationKey}>
      {settings.theme === ThemeMode.LIGHT && (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          {PROUD_INDIA_IMAGES.map((img, idx) => (
            <div 
              key={img}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[2500ms] ease-in-out ${bgIndex === idx ? 'opacity-[0.20]' : 'opacity-0'}`}
              style={{ backgroundImage: `url(${img})`, filter: 'saturate(2.8) brightness(1) contrast(1.1)' }}
            />
          ))}
          <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-orange-500/10 to-transparent pointer-events-none"></div>
          <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-green-500/10 to-transparent pointer-events-none"></div>
        </div>
      )}

      {isTranslating && (
        <div className="fixed inset-0 bg-white/70 backdrop-blur-md z-[100] flex flex-col items-center justify-center text-center p-10">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-6" />
          <h2 className="text-3xl font-bold text-orange-600 animate-pulse">{uiStrings.adapting}</h2>
          <p className="text-sm font-semibold opacity-60 mt-2 text-blue-900 tracking-widest uppercase">Connecting Securely...</p>
        </div>
      )}

      {showSms && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[110] w-[90%] max-w-sm animate-smsSlide">
          <div className="bg-white/95 backdrop-blur shadow-2xl rounded-2xl p-4 border border-gray-200 flex items-start gap-3 relative">
            <button onClick={() => setShowSms(false)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
            <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 2H4v16l4-4h14V4z"/></svg></div>
            <div className="flex-1"><span className="font-bold text-gray-900 text-[10px] tracking-widest">GOVT E-VOTE</span><p className="text-sm text-gray-800 font-bold">Your Official OTP is <span className="bg-orange-100 text-orange-800 px-1.5 rounded font-bold border border-orange-200">{generatedOtp}</span></p></div>
          </div>
        </div>
      )}

      <header className={`p-4 border-b-2 sticky top-0 z-30 shadow-xl flex justify-between items-center transition-all duration-300 backdrop-blur-3xl
        ${settings.theme === ThemeMode.HIGH_CONTRAST ? 'border-yellow-400 bg-black' : settings.theme === ThemeMode.DARK ? 'border-gray-700 bg-gray-900/90' : 'bg-gradient-to-r from-orange-500/10 via-white/90 to-green-500/10 border-white shadow-orange-500/5'}`}
      >
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => handleStepChange(Step.WELCOME)}>
          <div className="group-hover:rotate-12 transition-transform duration-500"><VoteLogo size={40 * settings.fontSize} settings={settings} /></div>
          <h1 className="font-bold text-blue-950 tracking-tighter drop-shadow-sm" style={{ fontSize: `${1.5 * settings.fontSize}rem` }}>{uiStrings.appTitle}</h1>
        </div>
        <nav className="flex gap-4 md:gap-6 items-center mr-4">
          {['HOME', 'RULES', 'PARTIES', 'LOCATIONS', 'FEEDBACK', 'SHARE', 'ABOUT'].map((nav) => {
            const step = Step[nav as keyof typeof Step] || Step.WELCOME;
            const labelKey = `nav${nav.charAt(0) + nav.slice(1).toLowerCase()}` as keyof typeof uiStrings;
            return <button key={nav} onClick={() => handleStepChange(step)} className={`font-bold text-[10px] uppercase tracking-wider transition-all relative py-1 whitespace-nowrap ${currentStep === step ? 'text-blue-800 after:scale-x-100' : 'text-gray-500 hover:text-blue-600 after:scale-x-0'} after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-blue-600 hover:after:scale-x-100 after:transition-transform`}>{uiStrings[labelKey]}</button>;
          })}
        </nav>
      </header>

      {/* Scrolling Ticker Section */}
      <div className={`w-full overflow-hidden py-4 border-b transition-colors relative z-20 ${settings.theme === ThemeMode.DARK ? 'bg-black/50 border-gray-800' : settings.theme === ThemeMode.HIGH_CONTRAST ? 'bg-black border-yellow-400' : 'bg-white border-gray-100'}`}>
        <div className="flex whitespace-nowrap animate-marquee">
          <p className="text-xs font-bold uppercase tracking-wider flex items-center gap-12">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-blue-700 to-green-600 font-bold text-sm">IDEA SPARKS</span>
            <span className={`${settings.theme === ThemeMode.HIGH_CONTRAST ? 'text-yellow-400' : settings.theme === ThemeMode.DARK ? 'text-gray-400' : 'text-gray-500'}`}>Presenting the Digital Inclusive Voting System</span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-blue-700 to-green-600 font-bold text-sm">IDEA SPARKS</span>
            <span className={`${settings.theme === ThemeMode.HIGH_CONTRAST ? 'text-yellow-400' : settings.theme === ThemeMode.DARK ? 'text-gray-400' : 'text-gray-500'}`}>Presenting the Digital Inclusive Voting System</span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
          </p>
          <p className="text-xs font-bold uppercase tracking-wider flex items-center gap-12 pl-12">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-blue-700 to-green-600 font-bold text-sm">IDEA SPARKS</span>
            <span className={`${settings.theme === ThemeMode.HIGH_CONTRAST ? 'text-yellow-400' : settings.theme === ThemeMode.DARK ? 'text-gray-400' : 'text-gray-500'}`}>Presenting the Digital Inclusive Voting System</span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-blue-700 to-green-600 font-bold text-sm">IDEA SPARKS</span>
            <span className={`${settings.theme === ThemeMode.HIGH_CONTRAST ? 'text-yellow-400' : settings.theme === ThemeMode.DARK ? 'text-gray-400' : 'text-gray-500'}`}>Presenting the Digital Inclusive Voting System</span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
          </p>
        </div>
      </div>

      <main className="max-w-4xl w-full mx-auto px-6 py-10 relative z-10 flex-1">
        {viewingManifesto && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-blue-950/20 backdrop-blur-xl animate-fadeIn">
             <div className="bg-white/98 backdrop-blur-2xl rounded-[3rem] shadow-2xl max-w-2xl w-full border border-white overflow-hidden flex flex-col max-h-[90vh]">
                <div className="bg-gradient-to-r from-orange-500 via-blue-600 to-green-600 p-6 flex justify-between items-center shrink-0">
                   <div className="flex items-center gap-4 text-white"><img src={viewingManifesto.imageUrl} className="w-14 h-14 rounded-xl border-2 border-white/50" alt="" /><div><h4 className="font-bold text-xl leading-none">{viewingManifesto.party}</h4><span className="text-[10px] font-bold uppercase tracking-wider opacity-80">{uiStrings.manifestoHeader}</span></div></div>
                   <button onClick={() => setViewingManifesto(null)} className="p-2 bg-white/20 hover:bg-white/40 rounded-xl text-white transition-colors"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
                </div>
                <div className="p-10 overflow-y-auto space-y-6 flex-1 text-gray-800">
                   <div className="space-y-4"><h5 className="font-bold text-blue-900 text-xs uppercase tracking-wider border-b pb-2">Vision & Manifesto</h5><p className="text-lg leading-relaxed">{viewingManifesto.fullInfo}</p></div>
                </div>
                <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex justify-end"><button onClick={() => setViewingManifesto(null)} className="px-10 py-4 bg-blue-600 text-white rounded-xl font-bold uppercase tracking-wider shadow-lg hover:bg-blue-700 transition-all active:scale-95">{uiStrings.close}</button></div>
             </div>
          </div>
        )}

        {currentStep === Step.WELCOME && (
          <div className="text-center space-y-12 animate-fadeIn py-16 flex flex-col items-center">
            <div className="mb-4 relative">
              <div className="absolute inset-0 bg-blue-400 rounded-full blur-[80px] opacity-20 animate-pulse"></div>
              <VoteLogo size={160 * settings.fontSize} settings={settings} animate={true} />
            </div>
            
            <div className="max-w-3xl px-10 py-16 bg-white/70 backdrop-blur-3xl rounded-[3rem] border border-white/70 shadow-2xl relative overflow-hidden group">
              <div className="absolute -top-40 -left-40 w-80 h-80 bg-orange-500/40 rounded-full blur-[100px] animate-auraRotate opacity-70"></div>
              <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-green-500/40 rounded-full blur-[100px] animate-auraRotate opacity-70" style={{ animationDirection: 'reverse' }}></div>
              
              <div className="relative z-10 space-y-10">
                <h2 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
                  <span className={`bg-clip-text text-transparent bg-gradient-to-br ${settings.theme === ThemeMode.HIGH_CONTRAST ? 'from-yellow-400 to-yellow-400' : 'from-orange-600 via-blue-800 to-green-700'}`}>
                    {uiStrings.welcomeTitle}
                  </span>
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-center gap-4 py-2">
                    <div className="h-0.5 w-12 bg-orange-500/40"></div>
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-800">{uiStrings.awarenessTitle}</span>
                    <div className="h-0.5 w-12 bg-green-500/40"></div>
                  </div>
                  <div className="bg-white/40 p-8 rounded-[2rem] border border-white/60 shadow-inner">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium italic text-justify opacity-90">
                      {uiStrings.awarenessText}
                    </p>
                  </div>
                </div>

                <p className="text-lg md:text-xl font-semibold opacity-70 leading-relaxed max-w-lg mx-auto text-blue-950">
                  {uiStrings.welcomeSubtitle}
                </p>
              </div>
            </div>

            <button 
              ref={startVoteRef}
              onClick={() => handleStepChange(Step.PROFILE)}
              onMouseEnter={() => speakOnFocus(uiStrings.startButton)}
              onFocus={() => speakOnFocus(uiStrings.startButton)}
              className="relative group px-16 py-6 bg-blue-600 text-white rounded-full overflow-hidden transition-all shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
              <span className="relative z-10 font-bold text-lg tracking-wider flex items-center gap-5 uppercase">
                {uiStrings.startButton}
                <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </span>
            </button>
          </div>
        )}

        {currentStep === Step.PROFILE && (
          <div className="space-y-10 animate-fadeIn">
            <h2 className="text-3xl font-bold text-blue-900">{uiStrings.profilesTitle}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[{ key: 'visual', fn: () => setSettings({...settings, theme: ThemeMode.HIGH_CONTRAST, audioGuide: true}), label: uiStrings.profileVisual, desc: uiStrings.profileVisualDesc, color: 'orange' }, 
                { key: 'cognitive', fn: () => setSettings({...settings, simplifiedLanguage: true, audioGuide: true}), label: uiStrings.profileCognitive, desc: uiStrings.profileCognitiveDesc, color: 'blue' }, 
                { key: 'motor', fn: () => setSettings({...settings, largeTargets: true}), label: uiStrings.profileMotor, desc: uiStrings.profileMotorDesc, color: 'green' }, 
                { key: 'standard', fn: () => handleStepChange(Step.AUTH), label: uiStrings.profileStandard, desc: uiStrings.profileStandardDesc, color: 'indigo', primary: true }].map((p) => (
                <button key={p.key} onClick={p.fn} onFocus={() => speakOnFocus(p.label)} onMouseEnter={() => speakOnFocus(p.label)} className={`p-8 border-4 rounded-[2rem] bg-white/90 backdrop-blur-xl text-left transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 ${p.primary ? 'border-blue-500' : 'border-gray-100 hover:border-blue-400'}`}>
                  <div className={`font-bold text-2xl mb-2 ${p.primary ? 'text-blue-800' : 'text-gray-900'}`}>{p.label}</div>
                  <div className="text-sm font-medium opacity-70 leading-relaxed text-gray-600">{p.desc}</div>
                </button>
              ))}
            </div>
            <div className="flex justify-between pt-10 items-center">
              <button onClick={() => handleStepChange(Step.WELCOME)} className="font-bold text-gray-400 hover:text-orange-600 underline uppercase tracking-wider text-xs">{uiStrings.back}</button>
              <button onClick={() => handleStepChange(Step.AUTH)} className="px-10 py-4 bg-blue-600 text-white rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all uppercase tracking-wider">{uiStrings.continue}</button>
            </div>
          </div>
        )}

        {currentStep === Step.AUTH && (
          <div className="max-w-xl mx-auto overflow-hidden bg-white/98 backdrop-blur-3xl rounded-[3rem] border border-white shadow-2xl animate-fadeIn p-10">
            {authSubStep === 'details' && (
              <form onSubmit={(e) => { e.preventDefault(); handleGenerateOtp(); }} className="space-y-8">
                <h2 className="text-3xl font-bold text-gray-900 text-center">{uiStrings.voterIdent}</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">{uiStrings.aadhaarLabel}</label>
                    <input required type="password" inputMode="numeric" pattern="[0-9]{12}" minLength={12} maxLength={12} placeholder={uiStrings.aadhaarPlaceholder} className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-xl outline-none focus:border-blue-600 focus:bg-white transition-all font-bold" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">{uiStrings.voterIdLabel}</label>
                    <input required type="text" placeholder={uiStrings.voterIdPlaceholder} className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-xl outline-none focus:border-blue-600 focus:bg-white transition-all font-bold" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">{uiStrings.mobileLabel}</label>
                    <input required type="tel" inputMode="tel" pattern="[0-9]{10}" minLength={10} maxLength={10} placeholder={uiStrings.mobilePlaceholder} className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-xl outline-none focus:border-blue-600 focus:bg-white transition-all font-bold" />
                  </div>
                </div>
                <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 transition-all uppercase tracking-wider">{uiStrings.generateOtp}</button>
              </form>
            )}
            {authSubStep === 'otp' && (
              <form onSubmit={handleOtpSubmit} className="space-y-8">
                <h2 className="text-3xl font-bold text-orange-600 text-center">{uiStrings.secureOtpReq}</h2>
                <input required autoFocus type="text" placeholder="------" maxLength={6} value={userOtpInput} onChange={(e) => setUserOtpInput(e.target.value)} className="w-full p-6 border-4 rounded-xl text-center text-4xl font-bold tracking-widest outline-none focus:border-blue-600 transition-all" />
                <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 transition-all uppercase tracking-wider">{uiStrings.verifyAndProceed}</button>
              </form>
            )}
            {authSubStep === 'biometric' && (
              <div className="space-y-8 text-center">
                <h2 className="text-3xl font-bold text-gray-900">{uiStrings.biometricTitle}</h2>
                <button onClick={() => { setIsScanning(true); setTimeout(() => { setIsScanning(false); handleStepChange(Step.BALLOT); }, 2000); }} disabled={isScanning} className="w-48 h-48 mx-auto rounded-full border-4 border-dashed border-blue-200 flex items-center justify-center bg-white shadow-xl hover:border-blue-600 transition-all">
                  <img src="https://cdn-icons-png.flaticon.com/512/2815/2815428.png" className={`w-24 h-24 ${isScanning ? 'animate-pulse' : 'opacity-40 grayscale'}`} alt="Scan" />
                </button>
                <p className="font-bold text-blue-600 uppercase tracking-wider">{isScanning ? uiStrings.verifying : uiStrings.scanFingerprint}</p>
              </div>
            )}
          </div>
        )}

        {currentStep === Step.BALLOT && (
          <div className="space-y-10 animate-fadeIn">
            <h2 className="text-3xl font-bold text-blue-900 flex items-center gap-4"><div className="w-1.5 h-8 bg-blue-600 rounded-full"></div>{uiStrings.officialBallot}</h2>
            <div className="grid gap-4">
              {candidates.map(c => (
                <div key={c.id} onClick={() => setSelectedCandidate(c)} className={`p-4 border-4 rounded-[2rem] cursor-pointer flex gap-6 items-center bg-white shadow-md transition-all hover:shadow-lg ${selectedCandidate?.id === c.id ? 'border-blue-600 bg-blue-50' : 'border-transparent'}`}>
                  <img src={c.imageUrl} alt="" className="w-16 h-16 rounded-full border-2 border-white object-cover shadow-sm" />
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-gray-900">{c.name}</h3>
                    <div className="text-[10px] font-bold text-blue-700 uppercase tracking-wider">{c.party}</div>
                  </div>
                  <div className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all ${selectedCandidate?.id === c.id ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-100 bg-gray-50'}`}>{selectedCandidate?.id === c.id && <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>}</div>
                </div>
              ))}
            </div>
            <div className="flex justify-end"><button disabled={!selectedCandidate} onClick={() => handleStepChange(Step.REVIEW)} className={`px-12 py-4 rounded-xl font-bold shadow-lg transition-all uppercase tracking-wider ${selectedCandidate ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>{uiStrings.reviewVote}</button></div>
          </div>
        )}

        {currentStep === Step.REVIEW && selectedCandidate && (
          <div className="space-y-10 animate-fadeIn text-center max-w-xl mx-auto py-10">
            <h2 className="text-4xl font-bold text-blue-900">{uiStrings.confirmSelection}</h2>
            <div className="p-10 bg-white rounded-[2rem] shadow-xl border-2 border-gray-100 space-y-4">
              <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{uiStrings.votingFor}</div>
              <div className="text-5xl font-bold text-gray-900">{selectedCandidate.name}</div>
              <div className="text-xl text-blue-700 font-bold uppercase tracking-wider">{selectedCandidate.party}</div>
            </div>
            <div className="flex gap-6">
              <button onClick={() => handleStepChange(Step.BALLOT)} className="flex-1 py-4 border-2 border-gray-200 rounded-xl font-bold text-gray-500 uppercase tracking-wider">{uiStrings.edit}</button>
              <button onClick={() => handleStepChange(Step.SUCCESS)} className="flex-1 py-4 bg-green-600 text-white rounded-xl font-bold shadow-lg hover:bg-green-700 uppercase tracking-wider">{uiStrings.confirmAndCast}</button>
            </div>
          </div>
        )}

        {currentStep === Step.SUCCESS && (
          <div className="text-center space-y-12 animate-fadeIn py-16 flex flex-col items-center">
            <div className="w-48 h-48 bg-green-100 text-green-600 rounded-full flex items-center justify-center shadow-lg border-8 border-white animate-bounce">
              <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <div className="space-y-4">
              <h2 className="text-6xl font-bold text-green-800">{uiStrings.voteCast}</h2>
              <p className="text-2xl font-semibold text-blue-900 opacity-70">{uiStrings.recordedMsg}</p>
            </div>
            <div className="flex flex-col gap-6 w-full max-w-sm">
              <button className="w-full py-4 border-2 border-blue-600 rounded-xl text-lg font-bold text-blue-600 hover:bg-blue-50 transition-all">{uiStrings.downloadReceipt}</button>
              <button onClick={() => handleStepChange(Step.WELCOME)} className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-black transition-all">{uiStrings.finish}</button>
            </div>
          </div>
        )}

        {currentStep === Step.LOCATIONS && (
          <div className="space-y-8 animate-fadeIn bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100">
            <h2 className="text-3xl font-bold text-blue-900">{uiStrings.locTitle}</h2>
            <form onSubmit={handleLocSearch} className="flex gap-2">
              <input type="text" value={locQuery} onChange={(e) => setLocQuery(e.target.value)} placeholder={uiStrings.locSearchPlaceholder} className="flex-1 p-4 rounded-xl border-2 border-gray-100 outline-none focus:border-blue-600 font-bold" />
              <button type="submit" className="px-6 py-4 bg-blue-600 text-white rounded-xl font-bold shadow-md hover:bg-blue-700">Search</button>
            </form>
            {isSearchingLoc && <div className="text-center py-10 animate-pulse font-bold text-gray-400">Searching...</div>}
            {locResults && !isSearchingLoc && (
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-xl text-gray-700 font-medium">{locResults.text}</div>
                <div className="grid gap-2">
                  {locResults.links.map((chunk, i) => chunk.maps && (
                    <a key={i} href={chunk.maps.uri} target="_blank" rel="noopener noreferrer" className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:border-blue-600 flex justify-between items-center group">
                      <span className="font-bold text-gray-900 group-hover:text-blue-600">{chunk.maps.title}</span>
                      <span className="text-xs text-blue-500 font-bold">Maps →</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {currentStep === Step.RULES && (
          <div className="space-y-8 animate-fadeIn bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100">
            <h2 className="text-3xl font-bold text-blue-900">{uiStrings.navRules}</h2>
            <ul className="space-y-4 text-lg">
              {[1, 2, 3].map(num => (
                <li key={num} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold shrink-0">{num}</div>
                  <p className="text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: uiStrings[`rule${num}` as keyof typeof uiStrings] || "" }} />
                </li>
              ))}
            </ul>
            <button onClick={() => handleStepChange(lastMainStep)} className="px-8 py-3 bg-gray-100 text-gray-600 rounded-lg font-bold hover:bg-gray-200 transition-all">{uiStrings.back}</button>
          </div>
        )}

        {currentStep === Step.PARTIES && (
          <div className="space-y-10 animate-fadeIn">
            <h2 className="text-3xl font-bold text-blue-900 text-center">{uiStrings.partiesTitle}</h2>
            <div className="grid gap-6">
              {candidates.map(party => (
                <div key={party.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-lg flex flex-col md:flex-row gap-6 items-start">
                  <img src={party.imageUrl} alt="" className="w-24 h-24 rounded-2xl object-cover shadow-md border-2 border-white" />
                  <div className="space-y-2 flex-1">
                    <h3 className="text-2xl font-bold text-gray-900">{party.party}</h3>
                    <p className="text-gray-600 leading-relaxed font-medium">{party.description}</p>
                    <button onClick={() => setViewingManifesto(party)} className="text-blue-600 font-bold hover:underline text-sm">{uiStrings.viewManifesto}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === Step.FEEDBACK && (
          <div className="max-w-2xl mx-auto space-y-10 animate-fadeIn">
            <h2 className="text-3xl font-bold text-blue-900 text-center">{uiStrings.feedbackTitle}</h2>
            {!feedbackSubmitted ? (
              <form onSubmit={handleFeedbackSubmit} className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100 space-y-6">
                <div className="space-y-4">
                  <label className="font-bold text-gray-700 block">{uiStrings.ratingEase}</label>
                  <div className="flex justify-between">
                    {ratingEmojis.map((emoji, idx) => (
                      <button key={idx} type="button" onClick={() => setEaseRating(idx + 1)} className={`text-4xl transition-all ${easeRating === idx + 1 ? 'scale-125 saturate-100' : 'grayscale opacity-30 hover:opacity-100'}`}>{emoji}</button>
                    ))}
                  </div>
                </div>
                <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder={uiStrings.commentPlaceholder} className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-xl outline-none focus:border-blue-600 font-medium h-32" />
                <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700">Submit</button>
              </form>
            ) : (
              <div className="text-center p-10 bg-white rounded-[2rem] border-2 border-green-100 shadow-xl space-y-4">
                <div className="text-5xl text-green-600">✓</div>
                <h3 className="text-2xl font-bold text-gray-900">{uiStrings.feedbackSuccess}</h3>
                <p className="text-gray-500 font-medium">{uiStrings.feedbackAck}</p>
                <button onClick={() => handleStepChange(Step.WELCOME)} className="px-8 py-3 bg-gray-900 text-white rounded-lg font-bold">Home</button>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className={`mt-auto border-t py-12 px-6 backdrop-blur-3xl z-10
        ${settings.theme === ThemeMode.DARK ? 'bg-gray-950/80 border-gray-800' : settings.theme === ThemeMode.HIGH_CONTRAST ? 'bg-black border-yellow-400' : 'bg-white/40 border-gray-200'}`}
      >
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
           <div className="space-y-4 max-w-sm"><h4 className="font-bold text-lg">{uiStrings.footerPrivacy}</h4><p className="text-sm font-medium opacity-60 leading-relaxed">{uiStrings.footerPrivacyDesc}</p></div>
           <div className="space-y-4 max-w-sm"><h4 className="font-bold text-lg">{uiStrings.footerCertified}</h4><p className="text-sm font-medium opacity-60 leading-relaxed">{uiStrings.footerCertifiedDesc}</p></div>
        </div>
        <div className="max-w-4xl mx-auto mt-12 pt-8 border-t border-gray-200/20 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-30 px-10 leading-loose mb-6">{uiStrings.footerDisclaimer}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 pt-6 border-t border-gray-200/10">
            <button className="text-[10px] font-bold uppercase tracking-wider opacity-40 hover:opacity-100 transition-opacity">{uiStrings.privacyRights}</button>
            <button className="text-[10px] font-bold uppercase tracking-wider opacity-40 hover:opacity-100 transition-opacity">{uiStrings.termsOfUse}</button>
            <span className="text-[10px] font-bold uppercase tracking-wider opacity-40">{uiStrings.copyrightRights}</span>
          </div>
        </div>
      </footer>

      <AccessibilityPanel settings={settings} onChange={setSettings} uiStrings={uiStrings} onRefresh={handleManualRefresh} />
      <AIAssistant settings={settings} currentStep={currentStep} langName={currentLangName} uiStrings={uiStrings} onScrollToStart={scrollToStart} />
      
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes floatLogo { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-15px) scale(1.02); } }
        @keyframes auraRotate { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes bouncingArrow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(15px); } }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out forwards; }
        .animate-floatLogo { animation: floatLogo 4s ease-in-out infinite; }
        .animate-auraRotate { animation: auraRotate 20s infinite linear; }
        .animate-marquee { animation: marquee 25s linear infinite; }
        .animate-bouncingArrow { animation: bouncingArrow 2s ease-in-out infinite; }
        .bg-tricolor { background: linear-gradient(-45deg, rgba(255, 153, 51, 0.15) 0%, rgba(255, 255, 255, 1) 25%, rgba(255, 255, 255, 1) 75%, rgba(19, 136, 8, 0.15) 100%); background-size: 400% 400%; animation: flagFlow 22s ease infinite; background-attachment: fixed; }
        @keyframes flagFlow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
      `}</style>
    </div>
  );
};

export default App;
