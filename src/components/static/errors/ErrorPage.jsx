'use client';

import { useEffect, useState } from 'react';
import { errorContent, errorLocale } from './content';
import styles from './ErrorPage.module.css';

export default function ErrorPage({ status = 404, retry, reset, standalone = false }) {
  const [locale, setLocale] = useState('en');

  useEffect(() => {
    setLocale(errorLocale(window.location.pathname));
  }, []);

  const content = errorContent[locale];
  const message = content[status];
  const home = locale === 'en' ? '/' : `/${locale}/`;
  const direction = locale === 'fa' ? 'rtl' : 'ltr';
  const recover = retry || reset || (() => window.location.reload());
  const screen = (
    <section
      className={`${styles.screen} ${standalone ? styles.standalone : ''}`}
      lang={locale}
      dir={direction}
      aria-labelledby="error-page-title"
    >
      <div className={styles.content}>
        <a className={styles.brand} href={home} aria-label={content.home}>
          <img src="/images/logo-mini.png" alt="Mantle of Praise" width="80" height="80" />
        </a>
        <p className={styles.status} aria-hidden="true">
          {status}
        </p>
        <h1 id="error-page-title">{message.title}</h1>
        <p className={styles.description}>{message.description}</p>
        <div className={styles.actions}>
          {status === 500 && <button onClick={recover}>{content.retry}</button>}
          <a href={home}>{content.home}</a>
        </div>
      </div>
    </section>
  );

  if (!standalone) return screen;

  return (
    <html lang={locale} dir={direction}>
      <head>
        <title>{message.title} | Mantle of Praise</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body className={styles.document}>
        <main>{screen}</main>
      </body>
    </html>
  );
}
