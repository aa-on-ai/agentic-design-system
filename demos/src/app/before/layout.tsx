import type { Metadata } from "next";
import { CaseHeader } from "../CaseHeader";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function BeforeFixtureLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <CaseHeader />
      {children}
    </>
  );
}
