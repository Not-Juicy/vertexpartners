'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Mail, Phone, MapPin } from 'lucide-react';
import { contact, site } from '@/lib/content';
import { Button } from '@/components/ui/Button';
import { EditorialRule } from '@/components/ui/EditorialRule';

const interests = [
  'Executive Search',
  'HR Transformation',
  'Talent Strategy',
  'Leadership Consulting',
  'Global Mobility',
  'RPO Services',
  'Other',
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    interest: 'Executive Search',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="bg-ivory pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-7">
              <span className="block w-[60px] h-px bg-gold-500" />
              <span className="eyebrow">{contact.eyebrow}</span>
            </div>
            <h1
              className="font-display font-medium text-navy-900 leading-[1.05] tracking-[-0.04em] text-balance"
              style={{ fontSize: 'clamp(40px, 5.5vw, 76px)' }}
            >
              {contact.headline.pre}{' '}
              <em className="italic font-medium text-gold-700 not-italic">
                {contact.headline.italic}
              </em>
            </h1>
            <p className="mt-7 text-[17px] leading-[1.75] text-slate-soft max-w-2xl text-pretty">
              {contact.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-ivory pt-8">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    onSubmit={handleSubmit}
                    className="bg-white border border-gold-500/10 rounded-2xl p-8 lg:p-10 space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-[12px] font-semibold uppercase tracking-[1.5px] text-slate-soft mb-2"
                        >
                          Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-ivory border border-gold-500/15 rounded-lg text-[15px] text-navy-900 focus:outline-none focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/10 transition-all duration-200"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[12px] font-semibold uppercase tracking-[1.5px] text-slate-soft mb-2"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-ivory border border-gold-500/15 rounded-lg text-[15px] text-navy-900 focus:outline-none focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/10 transition-all duration-200"
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-[12px] font-semibold uppercase tracking-[1.5px] text-slate-soft mb-2"
                      >
                        Company
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={form.company}
                        onChange={(e) =>
                          setForm({ ...form, company: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory border border-gold-500/15 rounded-lg text-[15px] text-navy-900 focus:outline-none focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/10 transition-all duration-200"
                        placeholder="Company name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="interest"
                        className="block text-[12px] font-semibold uppercase tracking-[1.5px] text-slate-soft mb-2"
                      >
                        What are you exploring?
                      </label>
                      <select
                        id="interest"
                        value={form.interest}
                        onChange={(e) =>
                          setForm({ ...form, interest: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory border border-gold-500/15 rounded-lg text-[15px] text-navy-900 focus:outline-none focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/10 transition-all duration-200"
                      >
                        {interests.map((i) => (
                          <option key={i} value={i}>
                            {i}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-[12px] font-semibold uppercase tracking-[1.5px] text-slate-soft mb-2"
                      >
                        Tell us a little
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory border border-gold-500/15 rounded-lg text-[15px] text-navy-900 focus:outline-none focus:border-gold-500 focus:bg-white focus:ring-2 focus:ring-gold-500/10 transition-all duration-200 resize-none"
                        placeholder="What's the question in front of you?"
                      />
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        showArrow
                        className="w-full md:w-auto"
                      >
                        Send message
                      </Button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-white border border-gold-500/15 rounded-2xl p-10 lg:p-14 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6"
                    >
                      <Check
                        size={28}
                        className="text-gold-700"
                        strokeWidth={2.5}
                      />
                    </motion.div>
                    <h3 className="font-display font-medium text-[28px] lg:text-[36px] text-navy-900 leading-tight tracking-tight mb-4">
                      Thank you.
                    </h3>
                    <p className="text-[16px] leading-[1.7] text-slate-soft max-w-md mx-auto">
                      Your message is in. We respond within one business day.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9 space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <EditorialRule />
                  <span className="eyebrow">Direct</span>
                </div>
                <h3 className="font-display font-medium text-[24px] text-navy-900 tracking-tight mb-6">
                  Or reach us directly.
                </h3>

                <div className="space-y-5">
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex items-start gap-4 transition-all duration-200 hover:translate-x-1"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white border border-gold-500/15 grid place-items-center text-gold-700 group-hover:bg-navy-700 group-hover:text-gold-400 group-hover:border-navy-700 transition-all duration-300">
                      <Mail size={18} strokeWidth={2} />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[1.5px] text-slate-soft mb-1">
                        Email
                      </div>
                      <div className="text-[15px] text-navy-900 font-medium">
                        {site.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`tel:${site.phone.replace(/\s/g, '')}`}
                    className="group flex items-start gap-4 transition-all duration-200 hover:translate-x-1"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white border border-gold-500/15 grid place-items-center text-gold-700 group-hover:bg-navy-700 group-hover:text-gold-400 group-hover:border-navy-700 transition-all duration-300">
                      <Phone size={18} strokeWidth={2} />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[1.5px] text-slate-soft mb-1">
                        Phone
                      </div>
                      <div className="text-[15px] text-navy-900 font-medium num-tabular">
                        {site.phone}
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white border border-gold-500/15 grid place-items-center text-gold-700">
                      <MapPin size={18} strokeWidth={2} />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[1.5px] text-slate-soft mb-1">
                        Office
                      </div>
                      <div className="text-[15px] text-navy-900 leading-snug">
                        {site.address.line1}
                        <br />
                        {site.address.line2}
                        <br />
                        {site.address.city} {site.address.postal}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
