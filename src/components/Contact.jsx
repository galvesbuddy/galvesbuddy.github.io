import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolio.js';
import Icon from './Icon.jsx';
import Section from './Section.jsx';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Couldn’t copy. You can use the email link instead.');
    }
    timer.current = setTimeout(() => setCopyStatus(''), 5000);
  }

  return (
    <Section id="contact" title="Contact" className="contact-section">
      <div className="contact-panel">
        <div>
          <p>If you’d like to chat, feel free to email me.</p>
          <a className="email-link" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <div className="contact-actions">
          <button className="button button-secondary" type="button" onClick={copyEmail}><Icon name={copyStatus === 'Email address copied.' ? 'check' : 'copy'} size={17} />{copyStatus === 'Email address copied.' ? 'Copied' : 'Copy email'}</button>
        </div>
        <p className="copy-status" role="status">{copyStatus}</p>
        <div className="contact-profiles">
          <a href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={18} />GitHub<span className="sr-only"> (opens in a new tab)</span></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={18} />LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
    </Section>
  );
}
