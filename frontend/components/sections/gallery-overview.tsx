import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function GalleryOverviewSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>갤러리</CardTitle>
      </CardHeader>
      <CardContent>
        업로드 시 기종/장비/주제 기준 노출, AI 1빠 댓글(사진 비평가 페르소나 선택) 지원
      </CardContent>
    </Card>
  );
}
