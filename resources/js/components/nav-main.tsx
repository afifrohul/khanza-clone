import { Link, usePage } from "@inertiajs/react";
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { NavItem } from "@/types";
import { useTranslation } from "react-i18next";
import { resolveUrl } from "../lib/utils";
export function NavMain({
    items,
    header,
}: {
    items: NavItem[];
    header: string;
}) {
    const page = usePage();
    const { t } = useTranslation("navigation");

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>{header}</SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item) => (
                    <SidebarMenuItem key={t(item.titleKey)}>
                        <SidebarMenuButton
                            asChild
                            isActive={page.url.startsWith(
                                resolveUrl(item.href),
                            )}
                            tooltip={{ children: t(item.titleKey) }}
                            size="sm"
                        >
                            <Link href={item.href} prefetch>
                                {item.icon && <item.icon />}
                                <span>{t(item.titleKey)}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
    );
}
