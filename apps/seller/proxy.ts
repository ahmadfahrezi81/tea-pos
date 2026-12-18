import { NextResponse, type NextRequest } from "next/server";

// This app is retired (task 072): every page shows the block screen in public/launch.html.
export function proxy(request: NextRequest) {
    return NextResponse.rewrite(new URL("/launch.html", request.url));
}

export const config = {
    // Every page; not the API, Next's own files or anything with a file extension.
    matcher: ["/((?!api|_next|.*\\.).*)"],
};
