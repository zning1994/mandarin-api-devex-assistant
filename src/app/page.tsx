import { ArchitectureSection } from "@/components/ArchitectureSection";
import { DemoWorkspace } from "@/components/DemoWorkspace";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <DemoWorkspace />
      <ArchitectureSection />
    </main>
  );
}
