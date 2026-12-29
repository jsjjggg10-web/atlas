import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  // الجلسة تُدار في المتصفح، ولا حاجة لتعديل الكعكات هنا
  return NextResponse.next({ request });
}
