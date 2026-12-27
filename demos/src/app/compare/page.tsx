import { Trial } from "./Trial";

export const metadata = { title: "Homepage comparison", robots: {index:false, follow:false} };

export default async function Compare({ searchParams }: { searchParams: Promise<{v?: string; task?: string}> }) {
  const { v, task } = await searchParams;
  return <Trial initial={v ?? "A"} section={task ?? "ember"} />;
}
