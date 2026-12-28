"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Mail, UserRound } from "lucide-react";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const signup = mode === "signup";
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return <main className="auth-page"><section className="auth-panel"><div className="auth-heading"><span className="eyebrow">{signup ? "بداية جديدة" : "أهلاً بعودتك"}</span><h1>{signup ? "أنشئ حسابك" : "تابع من حيث وصلت"}</h1><p>{signup ? "خطوتك الأولى نحو مهارة جديدة تبدأ هنا." : "مسارك ما زال ينتظرك. سجّل دخولك وتابع التعلّم."}</p></div>{submitted ? <div className="form-success" role="status"><span className="success-check">✓</span><h2>{signup ? "حسابك جاهز للتعلّم" : "تم تسجيل دخولك"}</h2><p>هذه واجهة تجريبية بدون خادم مصادقة. استكشف الدورات وتابع تقدمك على هذا الجهاز.</p><Link className="button button-primary" href="/dashboard">اذهب إلى لوحة التعلّم <ArrowLeft size={16} /></Link></div> : <form className="auth-form" onSubmit={submit}>{signup && <label>الاسم الكامل<div className="input-wrap"><UserRound size={17} /><input autoComplete="name" name="name" placeholder="مثال: نور أحمد" required /></div></label>}<label>البريد الإلكتروني<div className="input-wrap"><Mail size={17} /><input autoComplete="email" name="email" type="email" placeholder="name@example.com" required /></div></label><label>كلمة المرور<div className="input-wrap"><input autoComplete={signup ? "new-password" : "current-password"} name="password" type={showPassword ? "text" : "password"} minLength={6} placeholder="٦ أحرف على الأقل" required /><button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label><button className="button button-primary auth-submit" type="submit">{signup ? "إنشاء الحساب" : "تسجيل الدخول"}<ArrowLeft size={17} /></button></form>}<p className="auth-switch">{signup ? "لديك حساب بالفعل؟" : "ليس لديك حساب؟"} <Link href={signup ? "/login" : "/signup"}>{signup ? "سجّل الدخول" : "أنشئ حساباً"}</Link></p><p className="auth-note">بالمتابعة، أنت توافق على شروط الاستخدام وسياسة الخصوصية.</p></section><aside className="auth-aside"><span className="auth-aside-index">مساحة تعلّمك</span><div className="auth-aside-copy"><div className="aside-code-line"><span>01</span> const <b>nextStep</b> = () =&gt; {'{'}</div><div className="aside-code-line"><span>02</span> &nbsp; keepLearning();</div><div className="aside-code-line"><span>03</span> {'}'}</div></div><div className="auth-aside-foot"><span className="live-dot" /> كل درس يقربك من هدفك</div></aside></main>;
}