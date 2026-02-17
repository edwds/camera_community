import { MyPageOverviewSection } from "@/components/sections/mypage-overview";

export default function MyPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">마이페이지 탭</h1>
      <MyPageOverviewSection />
    </section>
  );
}
