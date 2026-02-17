import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>장비 중심 카메라 커뮤니티</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>장비 DB, 갤러리, 커뮤니티, AI 자동 댓글, 마이페이지 활동 관리를 한곳에서 제공합니다.</p>
          <div className="flex gap-3">
            <Button asChild>
              <Link href="/gear">장비 탭</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/gallery">갤러리 탭</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
