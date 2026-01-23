import { useState } from 'react';
import emailjs from '@emailjs/browser';
import styles from './MobileLanding.module.css';

function MobileLanding() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setError('Please enter your email');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Send email using EmailJS
      const templateParams = {
        user_email: email,
        to_email: 'sharpteethentertainment@gmail.com'
      };

      await emailjs.send(
        'service_6rxhslr',
        'template_w6zdp93',
        templateParams,
        'fSPyFBfURc2U6df9E'
      );

      setIsSubmitted(true);
      setEmail('');
    } catch (err) {
      console.error('EmailJS error:', err);
      setError('Oops, something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>SHARPTEETH</h1>
          <p className={styles.subtitle}>
            TO ENSURE A FULL EXPERIENCE<br />
            OPEN THE SITE ON PC/MAC
          </p>
        </div>

        <div className={styles.formContainer}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ENTER YOUR EMAIL"
            className={styles.input}
            disabled={isSubmitted || isSubmitting}
            style={{
              color: '#000',
              fontFamily: 'Arial Narrow, Arial, sans-serif',
              WebkitTextFillColor: '#000'
            }}
          />
          <button
            type="submit"
            className={styles.button}
            disabled={isSubmitted || isSubmitting}
          >
            {isSubmitting ? 'SENDING...' : 'INSERT'}
          </button>
        </form>

        {error && <p className={styles.error}>{error}</p>}

        {isSubmitted && (
          <p className={styles.success}>
            You're in. Stay tuned for updates.
          </p>
        )}
        </div>

        <div className={styles.footer}>
          <p>© 2026 SHARPTEETH ENTERTAINMENT</p>
        </div>
      </div>
    </div>
  );
}

export default MobileLanding;
