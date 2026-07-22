import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

const queryClient = new QueryClient();

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Neutral English — Inglés para profesionales" },
      { name: "description", content: "El método de inglés empresarial diseñado para profesionales mexicanos. Pierdes el miedo. Ganas claridad. Suenas a ti." },
      { name: "author", content: "Neutral English" },
      { property: "og:title", content: "Neutral English — Inglés empresarial para mexicanos" },
      { property: "og:description", content: "El método de inglés empresarial diseñado para profesionales mexicanos. Habla inglés con confianza, sin perder tu acento." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/assets/hero-student.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 28 32%22><defs><linearGradient id=%22g%22 x1=%220%25%22 y1=%220%25%22 x2=%22100%25%22 y2=%22100%25%22><stop offset=%220%25%22 stop-color=%22%2334d399%22/><stop offset=%22100%25%22 stop-color=%22%23059669%22/></linearGradient></defs><path d=%22M14 1.5C16 2 18 3.5 19.5 6C20.5 7.5 21 9 21 11C22 11.5 23.5 12.5 24.5 14C25.5 15.5 26 17.5 26 20C25.5 22 24 23.5 22.5 24.5C21 25.5 19.5 26 17.5 26C17 27.5 15.5 29.5 14 30.5C12.5 29.5 11 27.5 10.5 26C8.5 26 7 25.5 5.5 24.5C4 23.5 2.5 22 2 20C2 17.5 2.5 15.5 3.5 14C4.5 12.5 6 11.5 7 11C7 9 7.5 7.5 8.5 6C10 3.5 12 2 14 1.5Z%22 fill=%22url(%23g)%22/></svg>" },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <html lang="es" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="bg-black text-white antialiased">
        <QueryClientProvider client={queryClient}>
          <Outlet />
        </QueryClientProvider>
        <Scripts />
      </body>
    </html>
  );
}