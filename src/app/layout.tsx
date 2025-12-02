import type { Metadata } from "next";
import { ReactNode } from "react";
import c from "./layout.module.scss";
import "./global.scss";
import Footer from "@/widgets/footer/footer";
import { Header } from "@/widgets/header/header";
import { api } from "@/api";
import { ServerError } from "@/components";
import { CombinedProviders } from "@/providers";
export const metadata: Metadata = {
  title: "RDF Store",
  description: "Магазин электроники",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const response = await api.get("/footer");

  if (!response.success) {
    return <ServerError />;
  }
  const data = response?.data;
  return (
    <html lang="en">
      <body>
        {/* <AppShell style={{ position: "relative" }}> */}
        {/* <AppShell.Header style={{ position: "relative" }}> */}
        <CombinedProviders>
          <div className={c.appWrapper}>
            <Header data={data} />
            {/* </AppShell.Header> */}
            {/* <AppShell.Main> */}
            <div className={c.content}>{children}</div>
            {/* </AppShell.Main> */}
            {/* <AppShell.Footer pos={"relative"}> */}
            <Footer data={data} />
            {/* </AppShell.Footer> */}
            {/* </AppShell> */}
          </div>
        </CombinedProviders>
      </body>
    </html>
  );
}
