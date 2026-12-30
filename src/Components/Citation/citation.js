// Citation helpers for Markdown documents.
//
// In the ArKG-docs files a reference is written as an "APA 7:" blockquote followed
// by a "BibTeX:" code block, which is readable on GitHub. On the website only the
// reference is shown, with buttons to export it (see CitationExport.jsx).

const LABELS = ["APA 7:", "BibTeX:"];

const toText = (node) => node.value ?? (node.children ?? []).map(toText).join("");

const isLabel = (node) => node.type === "paragraph" && LABELS.includes(toText(node).trim());

const isBibtex = (node) => node.type === "code" && node.lang === "bibtex";

// Remark plugin: replaces each reference's BibTeX block with a <citation-export>
// element placed right after its blockquote. A BibTeX block without a reference
// before it is left untouched.
export function remarkCitations() {
    return (tree) => {
        const children = [];
        let quoteIndex = -1;
        let pendingLabels = [];

        for (const node of tree.children) {
            if (isLabel(node)) pendingLabels.push(node);

            if (isBibtex(node) && quoteIndex >= 0) {
                const apa = toText(children[quoteIndex]).replace(/\s+/g, " ").trim();
                children.splice(quoteIndex + 1, 0, {
                    type: "citationExport",
                    data: { hName: "citation-export", hProperties: { apa, bibtex: node.value.trim() } },
                });
                for (const label of pendingLabels) children.splice(children.indexOf(label), 1);
                pendingLabels = [];
                quoteIndex = -1;
                continue;
            }

            if (node.type === "heading") {
                quoteIndex = -1;
                pendingLabels = [];
            }
            children.push(node);
            if (node.type === "blockquote") quoteIndex = children.length - 1;
        }
        tree.children = children;
    };
}

const cleanValue = (value) => value.replace(/[{}]/g, "").replace(/\s+/g, " ").trim();

// Parses one BibTeX entry whose values are wrapped in (possibly nested) braces.
export function parseBibtex(bibtex) {
    const [, type, key] = bibtex.match(/@(\w+)\s*\{\s*([^,\s]+)/) ?? [];
    const fields = {};
    const fieldStart = /(\w+)\s*=\s*\{/g;
    let match;

    while ((match = fieldStart.exec(bibtex))) {
        let depth = 1;
        let end = fieldStart.lastIndex;
        while (end < bibtex.length && depth > 0) {
            if (bibtex[end] === "{") depth += 1;
            if (bibtex[end] === "}") depth -= 1;
            end += 1;
        }
        fields[match[1].toLowerCase()] = bibtex.slice(fieldStart.lastIndex, end - 1);
        fieldStart.lastIndex = end;
    }
    return { type: type?.toLowerCase(), key: key ?? "arkg", fields };
}

const RIS_TYPES = { software: "COMP", unpublished: "UNPB", article: "JOUR", inproceedings: "CPAPER" };

export function bibtexToRis(bibtex) {
    const { type, fields } = parseBibtex(bibtex);
    const authors = (fields.author ?? "").split(/\s+and\s+/).map(cleanValue).filter(Boolean);
    const lines = [
        ["TY", RIS_TYPES[type] ?? "GEN"],
        ...authors.map((author) => ["AU", author]),
        ["TI", fields.title],
        ["PY", fields.year],
        ["PB", fields.publisher],
        ["N1", fields.note],
        ["DO", fields.doi],
        ["UR", fields.url],
    ];
    return [
        ...lines.filter(([, value]) => value).map(([tag, value]) => `${tag}  - ${cleanValue(value)}`),
        "ER  - ",
        "",
    ].join("\r\n");
}
