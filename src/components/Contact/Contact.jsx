import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiArrowUpRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import Magnetic from '../Magnetic';
import LagosClock from '../HUD/LagosClock';
import { profile, socials } from '../../data/content';
import styles from './Contact.module.css';

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [sent, setSent] = useState(false);

  const waLink = (text) => `https://wa.me/${profile.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

  // Messages go straight to WhatsApp, pre-filled — the visitor just presses send there.
  const onSubmit = (data) => {
    const lines = [
      `Hi Tameem, I'm ${data.name}.`,
      '',
      data.message,
    ];
    if (data.email) lines.push('', `Email: ${data.email}`);
    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <p className="eyebrow">Final scene / Contact</p>
        <h2 className={styles.headline}>
          Let&rsquo;s build what <span className={styles.lit}>ships next.</span>
        </h2>

        <div className={styles.top}>
          <div className={styles.left}>
            <p className={styles.sub}>
              Open to software engineering roles, contract work and interesting problems. Message me on
              WhatsApp — tell me what you&rsquo;re building and I&rsquo;ll get back to you.
            </p>

            <a
              href={waLink('Hi Tameem, I found your portfolio and would like to talk about a project.')}
              target="_blank"
              rel="noreferrer"
              className={styles.email}
              data-cursor="hover"
              data-cursor-text="Chat"
            >
              <FaWhatsapp aria-hidden="true" className={styles.waIcon} />
              {profile.phoneDisplay}
              <FiArrowUpRight aria-hidden="true" />
            </a>

            <dl className={styles.meta}>
              <div className={styles.metaItem}>
                <dt>Local time in Lagos</dt>
                <dd><LagosClock /></dd>
              </div>
              <div className={styles.metaItem}>
                <dt>Other ways to reach me</dt>
                <dd className={styles.socials}>
                  <a href={waLink('Hi Tameem, can we schedule a call?')} target="_blank" rel="noreferrer" data-cursor="hover">
                    Book a call on WhatsApp
                  </a>
                  <a href={`mailto:${profile.email}`} data-cursor="hover">
                    {profile.email}
                  </a>
                  {socials.filter((s) => !['Email', 'WhatsApp'].includes(s.label)).map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" data-cursor="hover">
                      {s.label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Contact form">
            <div className={styles.field}>
              <label htmlFor="c-name">Your name</label>
              <input
                id="c-name"
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                {...register('name', { required: 'Add your name so I know who to reply to.' })}
                className={errors.name ? styles.inputError : ''}
              />
              {errors.name && <span className={styles.error}>{errors.name.message}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="c-email">Email (optional)</label>
              <input
                id="c-email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                {...register('email', {
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'That email looks incomplete — check for a typo.' },
                })}
                className={errors.email ? styles.inputError : ''}
              />
              {errors.email && <span className={styles.error}>{errors.email.message}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="c-message">What are you building?</label>
              <textarea
                id="c-message"
                rows={4}
                aria-invalid={Boolean(errors.message)}
                {...register('message', {
                  required: 'Tell me a little about the project.',
                  minLength: { value: 10, message: 'A sentence or two more helps me reply usefully.' },
                })}
                className={errors.message ? styles.inputError : ''}
              />
              {errors.message && <span className={styles.error}>{errors.message.message}</span>}
            </div>

            <Magnetic as="button" type="submit" className={styles.submit} disabled={isSubmitting} data-cursor="hover">
              <FaWhatsapp aria-hidden="true" /> Send on WhatsApp
            </Magnetic>
            <p className={styles.formNote}>Opens WhatsApp with your message ready to send.</p>

            <AnimatePresence>
              {sent && (
                <motion.p
                  role="status"
                  className={styles.successToast}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  <FiCheck aria-hidden="true" /> WhatsApp is open with your message ready — press send there.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
