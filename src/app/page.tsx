import { Downloads } from "@/components/downloads";
import { Features } from "@/components/features";
import { Navigation } from "@/components/navigation";
import { TitleCard } from "@/components/title-card";
import { About } from "@/components/about";

export default function Home() {
  return (
    <div className="min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Navigation />
      <main className="mx-auto max-w-2xl px-4 pb-16 sm:px-6 sm:pb-24 lg:max-w-7xl lg:px-8">
        <TitleCard />
        <Features />
        <About />
        <Downloads />
      </main>
    </div>
  );
}
