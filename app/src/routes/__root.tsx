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
      { title: "Neutral English — Inglés empresarial para mexicanos" },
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
      { rel: "icon", type: "image/svg+xml", href: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%23000%22/><text x=%2250%22 y=%22.9em%22 text-anchor=%22middle%22 font-size=%2270%22 font-weight=%22bold%22 fill=%22white%22>NE</text></svg>" },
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