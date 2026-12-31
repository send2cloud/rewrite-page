import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Index from './Index';

function Destination() {
  return <p>Destination: {useLocation().pathname}</p>;
}

function openHome() {
  render(<MemoryRouter><Routes>
    <Route path="/" element={<Index />} />
    <Route path="/*" element={<Destination />} />
  </Routes></MemoryRouter>);
}

const readText = vi.fn();
beforeEach(() => {
  readText.mockReset();
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { readText } });
});

describe('replace a sample link', () => {
  it('rotates across 20 distinct sample links from multiple sources', () => {
    const random = vi.spyOn(Math, 'random');
    const samples = new Set<string>();
    try {
      for (let index = 0; index < 20; index += 1) {
        random.mockReturnValue((index + 0.5) / 20);
        openHome();
        samples.add((screen.getByLabelText('Page URL') as HTMLInputElement).value);
        expect(screen.getByRole('button', { name: /^Rewrite$/ })).toBeEnabled();
        cleanup();
      }
      expect(samples.size).toBe(20);
      expect(new Set([...samples].map(url => new URL(`https://${url}`).hostname))).toEqual(
        new Set(['lite.cnn.com', 'www.theguardian.com', 'www.bbc.com', 'www.nasa.gov'])
      );
    } finally {
      random.mockRestore();
    }
  });

  it('starts rewriting the pasted link with one modifier tap and no submit', async () => {
    readText.mockResolvedValue('  https://example.com/my-article  ');
    openHome();
    fireEvent.click(screen.getByRole('button', { name: /^Paste link$/ }));
    await waitFor(() => expect(screen.getByLabelText('Page URL')).toHaveValue('https://example.com/my-article'));
    fireEvent.click(screen.getByRole('button', { name: /^Pirate$/ }));
    expect(screen.getByText('Destination: /pirate/example.com/my-article')).toBeVisible();
  });

  it('clears the sample, focuses the input, and disables rewriting without navigation', () => {
    openHome();
    fireEvent.click(screen.getByRole('button', { name: /^Clear$/ }));
    expect(screen.getByLabelText('Page URL')).toHaveValue('');
    expect(screen.getByLabelText('Page URL')).toHaveFocus();
    expect(screen.getByRole('button', { name: /^Rewrite$/ })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: /^Pirate$/ }));
    expect(screen.getByLabelText('Style')).toHaveValue('pirate');
    expect(screen.getByRole('heading', { name: 'Rewrite any page.' })).toBeVisible();
  });

  it('replaces the sample with a trimmed clipboard link and rewrites it in the selected style', async () => {
    readText.mockResolvedValue('  https://example.com/article  ');
    openHome();
    expect(readText).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: /^Paste link$/ }));
    await waitFor(() => expect(screen.getByLabelText('Page URL')).toHaveValue('https://example.com/article'));
    expect(screen.getByLabelText('Page URL')).toHaveFocus();
    fireEvent.change(screen.getByLabelText('Style'), { target: { value: 'pirate' } });
    fireEvent.click(screen.getByRole('button', { name: /^Rewrite$/ }));
    expect(screen.getByText('Destination: /pirate/example.com/article')).toBeVisible();
  });

  it('keeps the sample and explains manual paste when clipboard access is denied', async () => {
    readText.mockRejectedValue(new Error('Permission denied'));
    openHome();
    const sample = (screen.getByLabelText('Page URL') as HTMLInputElement).value;
    fireEvent.click(screen.getByRole('button', { name: /^Paste link$/ }));
    await screen.findByText('Tap the URL field and hold to paste, or use Ctrl/Cmd + V.');
    expect(screen.getByLabelText('Page URL')).toHaveValue(sample);
  });

  it('supports manual replacement and prevents whitespace-only rewrites', () => {
    openHome();
    fireEvent.change(screen.getByLabelText('Page URL'), { target: { value: 'example.com/article' } });
    expect(screen.getByRole('button', { name: /^Rewrite$/ })).toBeEnabled();
    fireEvent.change(screen.getByLabelText('Page URL'), { target: { value: '   ' } });
    expect(screen.getByRole('button', { name: /^Rewrite$/ })).toBeDisabled();
  });

  it('keeps the sample when the clipboard is empty', async () => {
    readText.mockResolvedValue('   ');
    openHome();
    const sample = (screen.getByLabelText('Page URL') as HTMLInputElement).value;
    fireEvent.click(screen.getByRole('button', { name: /^Paste link$/ }));
    await screen.findByText('Clipboard is empty. Copy a link first.');
    expect(screen.getByLabelText('Page URL')).toHaveValue(sample);
  });

  it('does not let a delayed paste overwrite Clear', async () => {
    let resolveRead: (text: string) => void;
    readText.mockReturnValue(new Promise<string>(resolve => { resolveRead = resolve; }));
    openHome();
    fireEvent.click(screen.getByRole('button', { name: /^Paste link$/ }));
    fireEvent.click(screen.getByRole('button', { name: /^Clear$/ }));
    resolveRead('https://example.com/old');
    await waitFor(() => expect(screen.getByRole('button', { name: /^Paste link$/ })).toBeEnabled());
    expect(screen.getByLabelText('Page URL')).toHaveValue('');
    expect(screen.getByRole('button', { name: /^Rewrite$/ })).toBeDisabled();
  });
});