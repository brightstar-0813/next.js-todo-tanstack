import "./globals.css";
import { QueryClientProviderWrapper } from "@/components/QueryClientProviderWrapper";

export default function RootLayout({children} : { children: React.ReactNode}){

  return(
    <html lang="en">
      <body>
        <QueryClientProviderWrapper>
          {children}
        </QueryClientProviderWrapper>
      </body>
    </html>
  );
}