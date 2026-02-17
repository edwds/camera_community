import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MyPageOverviewSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>마이페이지</CardTitle>
      </CardHeader>
      <CardContent>
        내 프로필, 현재 장비 구성/히스토리, 내가 올린 갤러리 글/커뮤니티 글 활동 내역
      </CardContent>
    </Card>
  );
}
