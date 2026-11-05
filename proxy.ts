import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import {
  MARKDOWN_PAGES,
  renderMarkdown,
  type MarkdownPage,
} from "./lib/siteMarkdown";

const intl = createMiddleware(routing);
const locales: readonly string[] = routing.locales;

/** True when the client prefers Markdown (e.g. an AI agent) over HTML. */
function wantsMarkdown(req: NextRequest) {
  const accept = req.headers.get("accept") ?? "";
  return accept.includes("text/markdown");
}

export default function proxy(req: NextRequest) {
  if (wantsMarkdown(req)) {
    const [first, second, ...rest] = req.nextUrl.pathname
      .split("/")
      .filter(Boolean);
    const locale = first && locales.includes(first) ? first : undefined;
    const page = locale ? (second ?? "home") : first ? undefined : "home";

    if (
      rest.length === 0 &&
      page &&
      (MARKDOWN_PAGES as readonly string[]).includes(page)
    ) {
      const body = renderMarkdown(
        page as MarkdownPage,
        locale ?? routing.defaultLocale
      );
      return new NextResponse(body, {
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          Vary: "Accept",
          "X-Markdown-Tokens": String(Math.ceil(body.length / 4)),
        },
      });
    }
  }

  const res = intl(req);
  // Same URL serves HTML or Markdown depending on Accept
  res.headers.append("Vary", "Accept");
  return res;
}

export const config = {
  // Match only internationalized pathnames
  matcher: [
    "/",
    "/(en|es|fr|de|it|ja|zh|pt|ru|ko|nl|sv|da|no|fi|pl|tr|ar|hi|bn|vi|th|el|cs|hu|ro|uk|id|ms|hr|sk|sl|bg|sr|he)/:path*",
  ],
};
