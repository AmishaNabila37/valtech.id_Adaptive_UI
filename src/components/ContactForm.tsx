'use client';

import { useState, type FormEvent } from 'react';

import { EMAIL, HOURS, WA_LINK } from '@/src/lib/content';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#16A34A] bg-[#F8FAFC] p-8 text-center">
        <h3 className="text-xl font-bold text-[#0D131A]">Pesan Anda Terkirim!</h3>
        <p className="mt-2 text-[var(--color-text-secondary)]">Tim kami akan menghubungi Anda melalui WhatsApp atau email.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-[var(--color-border)] bg-white p-8 shadow-sm">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-[var(--color-text)]">Nama</label>
          <input id="name" name="name" required className="mt-2 h-12 w-full rounded-lg border border-[var(--color-border)] bg-white px-4 text-[var(--color-text)] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]" />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-semibold text-[var(--color-text)]">Perusahaan</label>
          <input id="company" name="company" className="mt-2 h-12 w-full rounded-lg border border-[var(--color-border)] bg-white px-4 text-[var(--color-text)] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-sm font-semibold text-[var(--color-text)]">Pesan</label>
          <textarea id="message" name="message" required rows={5} className="mt-2 w-full rounded-lg border border-[var(--color-border)] bg-white p-4 text-[var(--color-text)] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]" />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-[#E04F33] px-6 font-semibold text-white transition-colors hover:bg-[#C53D23] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
      >
        Kirim Pesan
      </button>
    </form>
  );
}
