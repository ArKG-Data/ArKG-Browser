import { useState } from "react";
import { IconCopy, IconDownload } from "@tabler/icons-react";
import { bibtexToRis, parseBibtex } from "./citation";
import "./Citation.css";

const download = (content, fileName, type) => {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
};

const CitationExport = ({ apa, bibtex }) => {
    const [status, setStatus] = useState("");
    const { key } = parseBibtex(bibtex);

    const copy = async (text, label) => {
        try {
            await navigator.clipboard.writeText(text);
            setStatus(`${label} copied`);
        } catch {
            setStatus("Could not copy. Please try a download instead.");
        }
    };

    return (
        <div className="citation-export" role="group" aria-label="Export citation">
            <button type="button" onClick={() => copy(apa, "APA")}>
                <IconCopy size={15} aria-hidden="true" /> Copy APA
            </button>
            <button type="button" onClick={() => copy(bibtex, "BibTeX")}>
                <IconCopy size={15} aria-hidden="true" /> Copy BibTeX
            </button>
            <button type="button" onClick={() => download(`${bibtex}\n`, `${key}.bib`, "application/x-bibtex")}>
                <IconDownload size={15} aria-hidden="true" /> Download .bib
            </button>
            <button type="button" onClick={() => download(bibtexToRis(bibtex), `${key}.ris`, "application/x-research-info-systems")}>
                <IconDownload size={15} aria-hidden="true" /> Download .ris
            </button>
            <span className="citation-export-status" role="status">{status}</span>
        </div>
    );
};

export default CitationExport;
