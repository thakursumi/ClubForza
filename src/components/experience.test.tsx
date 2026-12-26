import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Header } from './SiteChrome';
import { GoalSelector } from './GoalSelector';
import { LeadForm } from './LeadForm';
import { GalleryPage, ProgramsPage } from '../pages/InnerPages';

function RouterWrapper({ children }: { children: React.ReactNode }) {
  return <HelmetProvider><MemoryRouter>{children}</MemoryRouter></HelmetProvider>;
}

async function completeValidEnquiry(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/Full name/), 'Asha Mehta');
  await user.type(screen.getByLabelText(/Mobile number/), '+91 91234 56789');
  await user.click(screen.getByLabelText(/I agree to be contacted/));
  await user.click(screen.getByRole('button', { name: /Send enquiry/ }));
}

describe('Club Forza visitor interactions', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
    vi.stubGlobal('scrollTo', vi.fn());
  });

  it('changes the selected training goal and guidance', async () => {
    const user = userEvent.setup();
    render(<GoalSelector />, { wrapper: RouterWrapper });
    const endurance = screen.getByRole('button', { name: /Improve endurance/ });
    await user.click(endurance);
    expect(endurance).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Make stamina part of your routine/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Talk to our team/ })).toHaveAttribute('href', '/membership?goal=Improve%20endurance');
  });

  it('filters the training interests without empty categories', async () => {
    const user = userEvent.setup();
    render(<ProgramsPage />, { wrapper: RouterWrapper });
    await user.click(screen.getByRole('button', { name: 'Functional' }));
    expect(screen.getByRole('heading', { name: 'Functional fitness' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Strength training' })).not.toBeInTheDocument();
  });

  it('opens and Escape-closes the mobile navigation', async () => {
    const user = userEvent.setup();
    render(<Header />, { wrapper: RouterWrapper });
    const trigger = screen.getByRole('button', { name: 'Open navigation menu' });
    await user.click(trigger);
    expect(screen.getByRole('dialog', { name: 'Navigation menu' })).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Navigation menu' })).not.toBeInTheDocument());
    expect(document.body.style.overflow).toBe('');
    expect(trigger).toHaveFocus();
  });

  it('opens the gallery lightbox and closes it with Escape', async () => {
    const user = userEvent.setup();
    render(<GalleryPage />, { wrapper: RouterWrapper });
    await user.click(screen.getByRole('button', { name: /Open image: Find your starting point/ }));
    expect(screen.getByRole('dialog', { name: 'Image viewer' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Image viewer' })).not.toBeInTheDocument());
  });

  it('validates an email contact preference before sending', async () => {
    const user = userEvent.setup();
    render(<LeadForm />);
    await user.type(screen.getByLabelText(/Full name/), 'Asha Mehta');
    await user.type(screen.getByLabelText(/Mobile number/), '+91 91234 56789');
    await user.selectOptions(screen.getByLabelText(/Preferred contact/), 'email');
    await user.click(screen.getByLabelText(/I agree to be contacted/));
    await user.click(screen.getByRole('button', { name: /Send enquiry/ }));
    expect(await screen.findByText(/Add an email address or choose WhatsApp or phone/)).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('offers WhatsApp instead of claiming an unconfigured enquiry was saved', async () => {
    const user = userEvent.setup();
    vi.mocked(fetch).mockResolvedValue(new Response(JSON.stringify({ message: 'Online enquiry storage is not configured.' }), { status: 503, headers: { 'content-type': 'application/json' } }));
    render(<LeadForm />);
    await completeValidEnquiry(user);
    expect(await screen.findByText(/Online enquiry storage is not connected here/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Continue in WhatsApp/ })).toHaveAttribute('href', expect.stringContaining('wa.me/918368648979'));
    expect(screen.queryByText('ENQUIRY SENT')).not.toBeInTheDocument();
    const payload = JSON.parse(String(vi.mocked(fetch).mock.calls[0]?.[1]?.body));
    expect(payload.phone).toBe('9123456789');
  });

  it('does not treat the static SPA fallback as a successful form submission', async () => {
    const user = userEvent.setup();
    vi.mocked(fetch).mockResolvedValue(new Response('<!doctype html>', { status: 200, headers: { 'content-type': 'text/html' } }));
    render(<LeadForm />);
    await completeValidEnquiry(user);
    expect(await screen.findByText(/Online enquiry storage is not connected here/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Continue in WhatsApp/ })).toBeInTheDocument();
    expect(screen.queryByText('ENQUIRY SENT')).not.toBeInTheDocument();
  });

  it('shows submission success only after a JSON API confirmation', async () => {
    const user = userEvent.setup();
    vi.mocked(fetch).mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 201, headers: { 'content-type': 'application/json' } }));
    render(<LeadForm />);
    await completeValidEnquiry(user);
    expect(await screen.findByText('ENQUIRY SENT')).toBeInTheDocument();
    expect(screen.getByText(/Your enquiry has been received/)).toBeInTheDocument();
  });
});
