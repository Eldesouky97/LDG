import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "الصفحة غير موجودة | Lilian Data Group" };

export default function NotFound() {
  return (
    <main className="legal-page" dir="rtl">
      <article className="legal-article">
        <p className="legal-eyebrow">404</p>
        <h1>الصفحة غير موجودة</h1>
        <p className="legal-intro">ربما تغيّر الرابط أو حُذفت الصفحة.</p>
        <p lang="en" dir="ltr">This page could not be found.</p>
        <Link href="/" className="button button-primary">العودة إلى الرئيسية · Back to home</Link>
      </article>
    </main>
  );
}
