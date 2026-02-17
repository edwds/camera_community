import { GalleryOverviewSection } from "@/components/sections/gallery-overview";

export default function GalleryPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">갤러리 탭</h1>
      <GalleryOverviewSection />
    </section>
  );
}
