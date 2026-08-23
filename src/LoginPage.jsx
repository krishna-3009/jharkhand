import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isSignup = mode === 'signup';

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isSignup && !form.name.trim()) {
      setError('Please enter your name.');
      return;
    }

    if (!form.email.trim() || !form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!form.password || form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    setError('');

    // Placeholder for a real auth call (e.g. fetch to your backend).
    // Wire this up to your API when ready.
    setTimeout(() => {
      setSubmitting(false);
      navigate('/');
    }, 700);
  };

  return (
    <main className="login-page">
      <div className="login-page__panel">
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80"
          alt="Jharkhand forest"
        />
        <div className="login-page__panel-overlay" />
        <div className="login-page__panel-content">
          <Link to="/" className="login-page__brand">
            Jharkhand
          </Link>
          <h1>Discover the beauty of Jharkhand</h1>
          <p>Sign in to save destinations, plan trips and get personalised recommendations.</p>
        </div>
      </div>

      <div className="login-page__form-side">
        <Link to="/" className="login-page__back">
          ← Back to home
        </Link>

        <div className="login-page__form-wrap">
          <p className="eyebrow">{isSignup ? 'Create account' : 'Welcome back'}</p>
          <h2>{isSignup ? 'Sign up to get started' : 'Log in to your account'}</h2>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            {isSignup && (
              <label className="login-form__field">
                <span>Full name</span>
                <input
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Your name"
                />
              </label>
            )}

            <label className="login-form__field">
              <span>Email</span>
              <input
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange('email')}
                placeholder="you@example.com"
              />
            </label>

            <label className="login-form__field">
              <span>Password</span>
              <input
                type="password"
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                value={form.password}
                onChange={handleChange('password')}
                placeholder="••••••••"
              />
            </label>

            {!isSignup && (
              <div className="login-form__row">
                <label className="login-form__checkbox">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#forgot">Forgot password?</a>
              </div>
            )}

            {error && <p className="login-form__error">{error}</p>}

            <button
              type="submit"
              className="button button--orange login-form__submit"
              disabled={submitting}
            >
              {submitting
                ? 'Please wait…'
                : isSignup
                  ? 'Create account'
                  : 'Log in'}
            </button>
          </form>

          <p className="login-page__switch">
            {isSignup ? 'Already have an account?' : 'New to Jharkhand Tourism?'}{' '}
            <button
              type="button"
              onClick={() => {
                setMode(isSignup ? 'login' : 'signup');
                setError('');
              }}
            >
              {isSignup ? 'Log in' : 'Create one'}
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}