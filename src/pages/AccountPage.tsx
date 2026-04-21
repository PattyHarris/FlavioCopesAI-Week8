import { useState } from "react";
import { formatCurrency } from "../lib/format";
import { hasSupabaseConfig, supabase } from "../lib/supabase";
import { useAccountData } from "../hooks/useAccountData";
import { useAuthSession } from "../hooks/useAuthSession";

export function AccountPage() {
  const [email, setEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [otpRequested, setOtpRequested] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { user, loading: sessionLoading } = useAuthSession();
  const { profile, orders, loading: accountLoading, error } = useAccountData(user);

  const handleRequestOtp = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase) {
      setMessage("Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable Supabase auth.");
      return;
    }

    setSubmitting(true);
    setMessage(null);

    const { error } = await supabase.auth.signInWithOtp({
      email,
    });

    if (error) {
      setMessage(error.message);
      setSubmitting(false);
      return;
    }

    setOtpRequested(true);
    setMessage("Code sent. Check your email and enter the code here.");
    setSubmitting(false);
  };

  const handleVerifyOtp = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase) {
      setMessage("Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable Supabase auth.");
      return;
    }

    setSubmitting(true);
    setMessage(null);

    const { error } = await supabase.auth.verifyOtp({
      email,
      token: otpCode,
      type: "email",
    });

    if (error) {
      setMessage(error.message);
      setSubmitting(false);
      return;
    }

    setMessage("Signed in successfully.");
    setOtpCode("");
    setSubmitting(false);
  };

  const handleSignOut = async () => {
    if (!supabase) {
      return;
    }

    const { error: signOutError } = await supabase.auth.signOut();
    setMessage(signOutError ? signOutError.message : "Signed out.");
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[2rem] bg-surface p-8 shadow-[0_18px_50px_rgba(37,26,1,0.05)]">
          <p className="text-xs uppercase tracking-[0.35em] text-secondary">Account</p>
          <h1 className="mt-3 text-5xl font-headline italic text-on-surface">Email OTP login</h1>
          <p className="mt-6 text-lg leading-8 text-on-surface-variant">
            Sign in with a one-time code sent to your email. This stays in the same browser tab and
            avoids the cross-browser link-open issue from redirect-based magic links.
          </p>
          <form className="mt-8 space-y-4" onSubmit={(event) => void handleRequestOtp(event)}>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-full border border-outline-variant/30 bg-surface-container-low px-5 py-4"
            />
            <button
              type="submit"
              disabled={!hasSupabaseConfig || !email || submitting}
              className="rounded-full bg-primary px-6 py-4 text-sm font-semibold text-on-primary disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send code"}
            </button>
          </form>
          {otpRequested ? (
            <form className="mt-4 space-y-4" onSubmit={(event) => void handleVerifyOtp(event)}>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={otpCode}
                onChange={(event) => setOtpCode(event.target.value)}
                placeholder="Enter the code from your email"
                className="w-full rounded-full border border-outline-variant/30 bg-surface-container-low px-5 py-4"
              />
              <button
                type="submit"
                disabled={!otpCode || submitting}
                className="rounded-full border border-outline-variant/30 px-6 py-4 text-sm font-semibold text-on-surface disabled:opacity-60"
              >
                {submitting ? "Verifying..." : "Verify code"}
              </button>
            </form>
          ) : null}
          {user ? (
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="mt-4 rounded-full border border-outline-variant/30 px-6 py-3 text-sm font-semibold text-on-surface"
            >
              Sign out
            </button>
          ) : null}
          {message ? <p className="mt-4 text-sm text-on-surface-variant">{message}</p> : null}
        </section>

        <section className="rounded-[2rem] bg-surface-container-low p-8">
          <h2 className="text-3xl font-headline italic text-on-surface">Order history</h2>
          {sessionLoading || accountLoading ? (
            <p className="mt-4 text-sm leading-7 text-on-surface-variant">Loading account data...</p>
          ) : !user ? (
            <p className="mt-4 text-sm leading-7 text-on-surface-variant">
              Sign in with a magic link to view your account profile and any saved orders.
            </p>
          ) : error ? (
            <p className="mt-4 text-sm leading-7 text-red-700">{error}</p>
          ) : (
            <>
              <div className="mt-4 rounded-[1.5rem] bg-surface p-5 text-sm leading-7 text-on-surface-variant">
                Signed in as <span className="font-semibold text-on-surface">{profile?.email ?? user.email}</span>
                {profile?.isAdmin ? " with admin access." : "."}
              </div>
              {orders.length === 0 ? (
                <p className="mt-6 text-sm leading-7 text-on-surface-variant">
                  No orders yet. Once Stripe checkout and the order webhook are wired, completed
                  purchases will appear here automatically.
                </p>
              ) : (
                <div className="mt-6 space-y-4">
                  {orders.map((order) => (
                    <article key={order.id} className="rounded-[1.5rem] bg-surface p-5 shadow-[0_12px_36px_rgba(37,26,1,0.04)]">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.25em] text-secondary">{order.orderNumber}</p>
                          <h3 className="mt-2 text-2xl font-headline text-on-surface">{order.customerName ?? order.email}</h3>
                          <p className="mt-1 text-sm text-on-surface-variant">
                            {new Date(order.createdAt).toLocaleDateString()} • {order.status}
                          </p>
                        </div>
                        <p className="text-lg font-semibold text-primary">
                          {formatCurrency(order.totalCents, order.currency)}
                        </p>
                      </div>
                      <div className="mt-4 space-y-2 text-sm text-on-surface-variant">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-center justify-between">
                            <span>
                              {item.productName} × {item.quantity}
                            </span>
                            <span>{formatCurrency(item.lineTotalCents, order.currency)}</span>
                          </div>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
