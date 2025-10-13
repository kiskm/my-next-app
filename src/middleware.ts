// ページ表示する前に実行したい処理を記述 ex)認証しているかどうか
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const middleware = (request: NextRequest) => {
// ページリクエストのみに実行 ( image.jpgなどのドットは含まない )
    if (!request.nextUrl.pathname.includes('.')) {
        console.log('ミドルウェアのテスト')
    // } else if (request.nextUrl.pathname.includes('node')) {
        // console.log(request.nextUrl.pathname)
    }
    return NextResponse.next() // リクエストを次の処理へ進める   
}

export const config = {
    matcher: ['/blog/:path*']
}