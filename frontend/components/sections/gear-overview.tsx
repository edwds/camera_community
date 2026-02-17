import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function GearOverviewSection() {
  return (
    <section className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>카메라</CardTitle>
        </CardHeader>
        <CardContent>
          카메라 정보, 시세(다나와/번개장터/중고나라/당근), 해당 카메라 사진/리뷰
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>렌즈/필름/악세서리</CardTitle>
        </CardHeader>
        <CardContent>렌즈별 사진 모아보기, 필름 정보, 악세서리 정보를 제공합니다.</CardContent>
      </Card>
    </section>
  );
}
