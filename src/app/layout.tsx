import "./globals.css";
import { Toaster } from "sonner";
export const metadata = { title: "TaskFlow", description: "A simple task manager" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}<Toaster richColors position="bottom-right" /></body></html>);
}
