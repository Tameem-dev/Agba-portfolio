import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiArrowUpRight } from 'react-icons/fi';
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

  const onSubmit = (data) => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 5000);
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
              Open to software engineering roles, contract work and interesting problems. Tell me what
              you&rsquo;re building and I&rsquo;ll reply within two working days.
            </p>

            <a href={`mailto:${profile.email}`} className={styles.email} data-cursor="hover" data-cursor-text="Write">
              {profile.email}
              <FiArrowUpRight aria-hidden="true" />
            </a>

            <dl className={styles.meta}>
              <div className={styles.metaItem}>
                <dt>Local time in Lagos</dt>
                <dd><LagosClock /></dd>
              </div>
              <div className={styles.metaItem}>
                <dt>Elsewhere</dt>
                <dd className={styles.socials}>
                  {socials.filter((s) => s.label !== 'Email').map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" data-cursor="hover">
                      {s.label}
                    </a>
                  ))}
                  <a href={`mailto:${profile.email}?subject=${encodeURIComponent('Booking a call with Agba Dev')}`} data-cursor="hover">
                    Request a call
                  </a>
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
              <label htmlFor="c-email">Email</label>
              <input
                id="c-email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                {...register('email', {
                  required: 'Add an email address for the reply.',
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
              Send message
            </Magnetic>

            <AnimatePresence>
              {sent && (
                <motion.p
                  role="status"
                  className={styles.successToast}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  <FiCheck aria-hidden="true" /> Your email app is open with the message ready — press send there.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
