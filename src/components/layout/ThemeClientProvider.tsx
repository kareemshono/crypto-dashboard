"use client";
import { ThemeProvider } from "next-themes";
export default function ThemeClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"    
      enableSystem={true}     
      disableTransitionOnChange 
    >
      {children}
    </ThemeProvider>
  );
}