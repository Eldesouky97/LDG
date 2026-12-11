import type { Metadata } from "next";
import "@fontsource/cairo/400.css";
import "@fontsource/cairo/600.css";
import "@fontsource/cairo/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@/site/styles/site.css";

const title = "Lilian Data Group | البيانات والأنظمة والتحول الرقمي";
const description =
  "نصمم ونبني أنظمة رقمية وحلول بيانات تساعد المؤسسات على اتخاذ قرارات أوضح والنمو بثقة.";

export const metadata: Metadata = {
  metadataBase: new URL("https://liliandata.com"),
  title,
  description,
  openGraph: {
    type: "website",
    siteName: "Lilian Data Group",
    locale: "ar_EG",
    title,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Lilian Data Group" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
