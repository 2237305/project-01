import React from 'react';
import styles from './AboutPage.module.css';

const team = [
  { initials: 'A', name: 'Ahmad Al-Hassan', role: 'Front-End & Routing' },
  { initials: 'S', name: 'Sara Khalil',     role: 'State Management & Filtering' },
  { initials: 'M', name: 'Mohammed Nasser', role: 'UI Design & Responsiveness' },
];

const techStack = [
  { name: 'React 18',        desc: 'UI library — functional components + hooks' },
  { name: 'React Router v6', desc: 'Client-side SPA routing' },
  { name: 'CSS Modules',     desc: 'Scoped, maintainable styling' },
  { name: 'Render.com',      desc: 'Static site deployment' },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1>About <span className={styles.accent}>GameVault</span></h1>
        <p>A front-end data display project built for the Web Applications Programming course.</p>
      </div>

      <div className={styles.container}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Project</h2>
          <p className={styles.body}>
            GameVault is a responsive Single Page Application (SPA) that demonstrates React component architecture,
            state management with hooks, and dynamic client-side data filtering and sorting.
            The dataset contains 15 top-rated video games which can be searched and sorted in real time.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Tech Stack</h2>
          <div className={styles.techGrid}>
            {techStack.map(t => (
              <div key={t.name} className={styles.techCard}>
                <p className={styles.techName}>{t.name}</p>
                <p className={styles.techDesc}>{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Team</h2>
          <div className={styles.teamGrid}>
            {team.map(m => (
              <div key={m.name} className={styles.memberCard}>
                <div className={styles.avatar}>{m.initials}</div>
                <p className={styles.memberName}>{m.name}</p>
                <p className={styles.memberRole}>{m.role}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
