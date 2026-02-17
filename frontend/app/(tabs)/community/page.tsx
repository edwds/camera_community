import { CommunityOverviewSection } from "@/components/sections/community-overview";

export default function CommunityPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">커뮤니티 탭</h1>
      <CommunityOverviewSection />
    </section>
  );
}
