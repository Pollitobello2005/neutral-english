import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import type { ReactNode } from "react";

const queryClient = new QueryClient();

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Neutral English &mdash; Habla ingl&eacute;s sin perder tu acento" },
      { name: "description", content: "Clases de ingl&eacute;s en M&eacute;xico con m&eacute;todo Neutro. Aprende a hablar ingl&eacute;s con confianza, sin perder tu identidad. Clases online, profesores certificados." },
      { name: "author", content: "Neutral English" },
      { property: "og:title", content: "Neutral English &mdash; Habla ingl&eacute;s sin perder tu acento" },
      { property: "og:description", content: "Clases de ingl&eacute;s en M&eacute;xico con m&eacute;todo Neutro. Aprende a hablar ingl&eacute;s con confianza, sin perder tu identidad." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/assets/hero-student.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>NE</text></svg>" },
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
      <body className="bg-brand-dark text-brand-light font-body antialiased">
        <QueryClientProvider client={queryClient}>
          <Outlet />
        </QueryClientProvider>
        <Scripts />
      </body>
    </html>
  );
}