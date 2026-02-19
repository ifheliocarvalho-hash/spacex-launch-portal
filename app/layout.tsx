import Head from "./launches/head";
import "./globals.css";
import { ApolloWrapper } from "@/lib/apollo-wrapper";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt">
      <Head />
      <body>
        <div className="fixed inset-0 -z-10">
          {/* <img src="/background.png" className="w-full h-full object-cover" /> */}
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <ApolloWrapper>{children}</ApolloWrapper>
      </body>
    </html>
  );
}
