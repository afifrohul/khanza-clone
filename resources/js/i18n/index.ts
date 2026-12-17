import i18n, { type Resource } from "i18next";
import { initReactI18next } from "react-i18next";

const modules = import.meta.glob("./locales/**/*.json", {
    eager: true,
    import: "default",
});

const resources: Resource = {};

for (const [path, translations] of Object.entries(modules)) {
    const parts = path
        .replace("./locales/", "")
        .replace(/\.json$/, "")
        .split("/");

    const locale = parts.shift()!;
    const namespace = parts.join("/");

    resources[locale] ??= {};

    resources[locale][namespace] = translations as Record<string, unknown>;
}

void i18n.use(initReactI18next).init({
    resources,

    lng: "id",
    fallbackLng: "en",
    supportedLngs: ["id", "en"],

    defaultNS: "common",

    interpolation: {
        escapeValue: false,
    },
});

export default i18n;
