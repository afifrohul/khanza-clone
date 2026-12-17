import { useSyncLocale } from "@/hooks/use-sync-locale";
import { type ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
    useSyncLocale();

    return <>{children}</>;
}
