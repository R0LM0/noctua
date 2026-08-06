import { ParticleCanvas } from "@/components/particle-canvas";
import { ResearchBoard } from "@/components/research-board";

export default async function ResearchPage({ searchParams }: PageProps<"/research">) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";

  return (
    <main className="flex flex-1 flex-col">
      <ParticleCanvas />
      <ResearchBoard key={query} query={query} />
    </main>
  );
}
