import type { CollectionEntry } from "astro:content";

export type DocEntry = CollectionEntry<"docs">;

const entryLocale = (entry: DocEntry) => entry.id.split("/")[0];

// The glob loader gives an index file the id of its locale (e.g. `en`),
// while other files keep the path after the locale (e.g. `en/getting-started`).
export const isDocIndex = (entry: DocEntry) =>
    entry.id === entryLocale(entry) || entry.id.endsWith("/index");

export const docSlug = (entry: DocEntry) => {
    const parts = entry.id.split("/");
    return parts.length === 1 ? "index" : parts.slice(1).join("/");
};

export const sortDocs = (entries: DocEntry[]) =>
    [...entries].sort((a, b) => a.data.order - b.data.order);

export const docsForLocale = (all: DocEntry[], locale: string) => {
    const langDocs = sortDocs(all.filter((entry) => entryLocale(entry) === locale));
    return langDocs.length > 0
        ? langDocs
        : sortDocs(all.filter((entry) => entryLocale(entry) === "en"));
};
