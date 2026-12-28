import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, CircleAlert, Eye, EyeOff } from "lucide-react";
import { FaceIdIcon } from "@/components/icons";
import { BackButton, Screen } from "@/components/layout";
import { Button } from "@/components/ui";
import { NOT_DESIGNED, useApp } from "@/context/AppContext";
import { user } from "@/data/mock";
import { isEmail, isPhone, isStrongPassword } from "@/lib/format";
import { cn } from "@/lib/utils";
import { auth } from "@/services/api";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; valid?: boolean; hint?: string };

function Field({ label, valid, hint, type, ...props }: FieldProps) {
  const [visible, setVisible] = useState(false);
  const [touched, setTouched] = useState(false);
  const password = type === "password";
  const invalid = touched && valid === false && !!props.value;

  return (
    <label className="block">
      <span className="mb-1.5 block text-[12.5px] leading-[17px] text-muted">{label}</span>
      <span className={cn("flex h-[52px] items-center gap-2.5 rounded-card border border-border bg-card px-[15px] focus-within:border-gold", invalid && "border-danger")}>
        <input
          {...props}
          type={password && visible ? "text" : type}
          onBlur={() => setTouched(true)}
          aria-invalid={invalid}
          className="h-full min-w-0 flex-1 text-[16px] placeholder:text-[14px]"
        />
        {password && (
          <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"} className="text-muted">
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
        {valid && <Check size={17} className="text-gold" aria-label="Looks good" />}
      </span>
      {invalid && hint && <span className="mt-1 block text-[11px] text-danger">{hint}</span>}
    </label>
  );
}

export function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [agreed, setAgreed] = useState(false);
  const valid = {
    name: form.name.trim().length >= 2,
    email: isEmail(form.email),
    phone: isPhone(form.phone),
    password: isStrongPassword(form.password),
  };
  const ready = agreed && Object.values(valid).every(Boolean);
  const bind = (key: keyof typeof form) => ({
    name: key,
    value: form[key],
    valid: valid[key],
    onChange: (e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: e.target.value }),
  });

  return (
    <Screen>
      <form
        noValidate
        className="shrink-0 pb-6 pt-[33px]"
        onSubmit={(e) => {
          e.preventDefault();
          if (ready) navigate("/verify");
        }}
      >
        <h1 className="font-serif text-[30px] leading-[38px]">Create Account</h1>
        <p className="mt-3 text-[14px] leading-5 text-muted">One app for your wallet, cards and crypto.</p>
        <div className="mt-[30px] space-y-[14px]">
          <Field label="Full Name" placeholder="Enter your full name" autoComplete="name" hint="Enter your full name." {...bind("name")} />
          <Field label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" hint="Enter a valid email." {...bind("email")} />
          <Field label="Phone Number" type="tel" placeholder="+1 000 000 0000" autoComplete="tel" hint="Enter at least 10 digits." {...bind("phone")} />
          <Field label="Password" type="password" placeholder="Create a password" autoComplete="new-password" hint="Use at least 8 characters." {...bind("password")} />
        </div>
        <label className="mt-[14px] flex items-center gap-2.5 text-[12px] text-muted">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="peer sr-only" />
          <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-md border peer-focus-visible:ring-2 peer-focus-visible:ring-gold", agreed ? "border-gold bg-gold" : "border-border bg-card")}>
            {agreed && <Check size={13} strokeWidth={2.5} className="text-ink" />}
          </span>
          I agree to the Terms of Service and Privacy Policy
        </label>
        <Button type="submit" disabled={!ready} className="mt-[30px]">
          Create Account
        </Button>
      </form>
    </Screen>
  );
}

export function SignIn() {
  const navigate = useNavigate();
  const { toast } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [failed, setFailed] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (await auth.signIn(email.trim(), password)) navigate("/home");
    else setFailed(true);
  };

  return (
    <Screen>
      <form noValidate onSubmit={submit} className="shrink-0 pb-6">
        <div className="flex h-16 items-center">
          <BackButton fallback="/onboarding" />
        </div>
        <h1 className="mt-[10px] font-serif text-[30px] leading-[38px]">Welcome back</h1>
        <p className="mt-3 text-[14px] leading-5 text-muted">Sign in to your PAYVORA account</p>
        {failed && (
          <div role="alert" className="mt-[30px] flex h-16 gap-3 rounded-card bg-danger px-[14px] py-3 text-ink">
            <CircleAlert size={18} className="shrink-0" />
            <div>
              <p className="text-[13.5px] font-semibold leading-5">Invalid email or password</p>
              <p className="text-[12px] leading-5">Check your details and try again.</p>
            </div>
          </div>
        )}
        <div className={cn("space-y-[14px]", failed ? "mt-[29px]" : "mt-[28px]")}>
          <Field label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Field label="Password" type="password" placeholder="Create a password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="button" onClick={() => toast(NOT_DESIGNED)} className="ml-auto mt-[14px] block text-[12.5px] leading-4 text-gold">
          Forgot Password?
        </button>
        <Button type="submit" className="mt-[31px]">
          Sign in
        </Button>
        <div className="my-4 flex items-center gap-2.5 text-[12.5px] leading-4 text-muted">
          <span className="h-px flex-1 bg-line" />
          or
          <span className="h-px flex-1 bg-line" />
        </div>
        <Button variant="secondary" onClick={() => toast("Face ID needs to be connected to your auth service.")}>
          <FaceIdIcon size={20} />
          Use Face ID
        </Button>
        <p className="mt-4 text-center text-[12.5px] text-muted">
          Don’t have an account?
          <Link to="/sign-up" className="ml-2 text-gold">
            Sign Up
          </Link>
        </p>
      </form>
    </Screen>
  );
}

const RESEND_SECONDS = 58;

export function Verify() {
  const navigate = useNavigate();
  const { toast } = useApp();
  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => input.current?.focus({ preventScroll: true }), []);
  useEffect(() => {
    if (!seconds) return;
    const timer = window.setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  return (
    <Screen>
      <form
        className="shrink-0 pb-6"
        onSubmit={async (e) => {
          e.preventDefault();
          if (await auth.verifyOtp(code)) navigate("/home");
          else toast("Enter all 6 digits.");
        }}
      >
        <div className="flex h-[72px] items-center">
          <BackButton fallback="/sign-up" />
        </div>
        <h1 className="mt-3 font-serif text-[30px] leading-[38px]">Verify your number</h1>
        <p className="mt-[14px] text-[14px] leading-5 text-muted">We sent a 6-digit code to {user.otpPhone}</p>
        <label className="relative mt-[42px] flex justify-between">
          <span className="sr-only">6-digit code</span>
          <input
            ref={input}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            inputMode="numeric"
            autoComplete="one-time-code"
            className="absolute inset-0 z-10 w-full cursor-pointer opacity-0"
          />
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={cn("flex h-16 w-12 items-center justify-center rounded-card border bg-card text-[22px] font-bold", i === code.length ? "border-2 border-gold" : "border-border")}
            >
              {code[i]}
            </span>
          ))}
        </label>
        <p className="mt-[17px] text-center text-[12.5px] leading-4 text-muted">
          {seconds ? (
            <>
              Resend code in <span className="ml-1 text-gold">0:{String(seconds).padStart(2, "0")}</span>
            </>
          ) : (
            <button type="button" className="text-gold" onClick={() => setSeconds(RESEND_SECONDS)}>
              Resend code
            </button>
          )}
        </p>
        <Button type="submit" className="mt-[37px]">
          Verify
        </Button>
      </form>
    </Screen>
  );
}
