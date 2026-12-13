import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Sidebar } from '../components/Sidebar';
import { LanguageProvider } from '../context/LanguageContext';

describe('BMC Simulator menu link', () => {
  it('links to businessmodel.dharmaai.online in a new tab, safely', () => {
    render(<LanguageProvider><Sidebar activeTab="dashboard" setActiveTab={() => {}} onOpenCertificate={() => {}} menuOpen /></LanguageProvider>);
    const link = screen.getByRole('link', { name: /BMC Simulator|Simulator BMC/ });
    expect(link).toHaveAttribute('href', 'https://businessmodel.dharmaai.online');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
  });
});
