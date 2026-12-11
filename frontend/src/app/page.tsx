import type { Metadata } from "next";
import HomePage from "@/site/HomePage";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return <HomePage />;
}
