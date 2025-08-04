import { NextResponse } from "next/server";

export function middleware(req: Request) {
  const host = req.headers.get("host") ?? "";
  const slug = host.split(".")[0]; // tacos in tacos.localhost:3000
  const res = NextResponse.next();
  res.headers.set("x-tenant-slug", slug);
  return res;
}

export const config = { matcher: ["/((?!_next|favicon.ico).*)"] };
