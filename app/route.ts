import siteHtml from "../public/site.html?raw";

export const runtime = "edge";

export function GET() {
  return new Response(siteHtml, {
    headers: {
      "content-type": "text/html; charset=utf-8",
    },
  });
}
