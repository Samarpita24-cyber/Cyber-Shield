import React, { useState } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { isValidEmail } from '../utils/validation';

interface LoginProps {
  onLoginSuccess: (email: string) => void;
  onSwitchToSignup: () => void;
}

export const Login: React.FC<LoginProps> = ({
  onLoginSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!password.trim()) {
      setError('Please enter a non-empty password.');
      return;
    }

    onLoginSuccess(email.trim());
  };

  return (
    <div className="min-h-screen bg-[#101010] text-white flex flex-col lg:flex-row">
      {/* Left Brand Column */}
      <div className="lg:w-1/2 flex flex-col p-8 sm:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-[#222222] bg-[#141414]">
        <BrandLogo size="lg" />

        <div className="my-12 lg:my-auto max-w-lg">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            A Smart Platform for Reporting, Tracking &amp; Preventing Cybercrime.
          </h1>
        </div>
      </div>

      {/* Right Auth Form Column */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md bg-[#191919] border border-[#262626] rounded-xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-white">Sign in</h2>
            <p className="mt-1.5 text-sm text-[#A1A1AA]">
              Enter any valid email and password to start a local demonstration
              session.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[#241517] border border-[#4D2227] flex items-start gap-2.5 text-xs text-[#F2B8BC]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full h-10 rounded-lg bg-[#101010] border border-[#2A2A2A] px-3.5 text-sm text-white placeholder:text-[#66666E] focus:outline-none focus:border-[#8D2028] transition-colors"
                required
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-medium text-[#D4D4D8] mb-1.5"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter any password"
                className="w-full h-10 rounded-lg bg-[#101010] border border-[#2A2A2A] px-3.5 text-sm text-white placeholder:text-[#66666E] focus:outline-none focus:border-[#8D2028] transition-colors"
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Sign In to Dashboard
            </Button>
          </form>

          <div className="pt-4 border-t border-[#262626]">
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              Demonstration-only authentication: credentials are not sent to a
              server and only a local demo session is saved in this browser.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
