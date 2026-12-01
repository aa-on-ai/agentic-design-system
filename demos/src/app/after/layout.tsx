import type { Metadata } from "next";
import { CaseHeader } from "../CaseHeader";

// The before/after examples stay reachable by direct link but are kept out of search results.
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function HiddenSectionLayout({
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
