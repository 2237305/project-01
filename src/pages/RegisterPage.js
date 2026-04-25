import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './AuthPage.module.css';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      alert('Passwords do not match!');
      return;
    }
    alert('Registration functionality coming in a future project phase!');
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.icon}>🎮</div>
        <h2 className={styles.title}>Create account</h2>
        <p className={styles.sub}>Join GameVault today</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Full name</label>
            <input className={styles.input} type="text" placeholder="Ahmad Al-Hassan" value={form.name} onChange={set('name')} />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Email</label>
            <input className={styles.input} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Password</label>
            <input className={styles.input} type="password" placeholder="••••••••" value={form.password} onChange={set('password')} />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Confirm password</label>
            <input className={styles.input} type="password" placeholder="••••••••" value={form.confirm} onChange={set('confirm')} />
          </div>

          <button type="submit" className={styles.btn}>Create account</button>
        </form>

        <p className={styles.footer}>
          Already have an account? <Link to="/login" className={styles.link}>Sign in</Link>
        </p>
        <p className={styles.placeholder}>⚠️ Placeholder — no backend yet</p>
      </div>
    </div>
  );
}
