import { Link } from "react-router-dom";
import "./Resources.css"

const SPARQL_ENDPOINT = "https://arkg.cl/api/sparql";

const SPARQL_EXAMPLE = `curl -G ${SPARQL_ENDPOINT} \\
  --data-urlencode "query=SELECT (COUNT(*) AS ?n) WHERE { ?s ?p ?o }" \\
  -H "Accept: application/sparql-results+json"`;

const ExternalLink = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

const REFERENCES = [
    { name: "SPARQL 1.1 Query Language (W3C)", url: "https://www.w3.org/TR/sparql11-query/", description: "The query language accepted by the endpoint and the Queries page." },
    { name: "RDF 1.1 Turtle (W3C)", url: "https://www.w3.org/TR/turtle/", description: "The file format of the downloadable dataset versions." },
    { name: "Wikidata SPARQL tutorial", url: "https://www.wikidata.org/wiki/Wikidata:SPARQL_tutorial", description: "Background on the wd: and wdt: entities and properties that ArKG links to." },
    { name: "MillenniumDB", url: "https://github.com/MillenniumDB/MillenniumDB", description: "The open-source graph database that stores and serves ArKG." },
];

// ArKG-DataPipeline (https://github.com/ArKG-Data/ArKG-DataPipeline) is intentionally
// not listed: its information extraction pipeline is not complete yet.
// Add it here once the pipeline is ready for public use.
const REPOSITORIES = [
    {
        name: "ArKG",
        url: "https://github.com/ArKG-Data/ArKG",
        stack: "Git submodules",
        description: <>Umbrella repository that pins the browser, documentation and data modules as Git submodules, so the whole project can be cloned at a consistent state with <code>git clone --recurse-submodules</code>. The project is registered on Zenodo under the DOI <ExternalLink href="https://doi.org/10.5281/zenodo.19672717">10.5281/zenodo.19672717</ExternalLink>, which always resolves to the latest release. Code and data are available in the repositories listed here.</>,
    },
    {
        name: "ArKG-Browser",
        url: "https://github.com/ArKG-Data/ArKG-Browser",
        stack: "React · Vite",
        description: "Source code of arkg.cl: the SPARQL query editor, the chatbot that drafts SPARQL queries from natural language, the map of sites filtered by date range, the graph explorer and the dataset download page.",
    },
    {
        name: "ArKG-Docs",
        url: "https://github.com/ArKG-Data/ArKG-docs",
        stack: "Markdown · RDF/Turtle",
        description: "Content source for this website: the overview, data model, team, news and bibliography pages are rendered from its Markdown files. It also stores every dataset version in Turtle (v1.00 to v1.10, pure and extended variants) and the PDFs of conference presentations.",
    },
    {
        name: "ArKG-Data",
        url: "https://github.com/ArKG-Data/ArKG-Data",
        stack: "Python",
        description: <>Conversion scripts that read the source dating spreadsheets (<code>.xlsx</code>) and write the RDF triples as Turtle files. Use it to regenerate the dataset or to see how spreadsheet records become triples.</>,
    },
    {
        name: "pyarkg",
        url: "https://github.com/ArKG-Data/pyarkg",
        stack: "Python · PyPI",
        description: <>Python client for Python 3.10 or later, published on PyPI. It returns dates and sites as Python dictionaries, runs any SPARQL query and, with the pandas extra, returns results as DataFrames. The endpoint can be changed with the <code>ARKG_SPARQL_ENDPOINT</code> environment variable.</>,
        install: `pip install pyarkg
pip install "pyarkg[pandas]"  # optional`,
    },
    {
        name: "arkg-r",
        url: "https://github.com/ArKG-Data/arkg-r",
        stack: "R",
        description: <>R package (<code>arkg</code>). <code>arkg_dates()</code> and <code>arkg_sites()</code> return dates and sites with coordinates, and <code>arkg_sparql()</code> runs any SPARQL query. The endpoint can be changed with the <code>ARKG_SPARQL_ENDPOINT</code> environment variable.</>,
        install: `install.packages("remotes")
remotes::install_github("ArKG-Data/arkg-r")`,
    },
];

const ResourcesPage = () => {

    return (
        <div className='resources-container'>
            <div className="resources-content">
                <h1>Resources</h1>
                <p>Here you will find useful material about how to use ArKG.</p>

                <div className="resources-section">
                    <h2>Demo Video</h2>
                    <div className='video-wrapper'>
                        <iframe
                            src="https://www.youtube.com/embed/jlUXf-OVesE"
                            title="ArKG Demo"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>

                <div className="resources-section">
                    <h2>Documentation</h2>
                    <p>Technical references for working with ArKG outside this website.</p>

                    <h3>SPARQL endpoint</h3>
                    <p>
                        The knowledge graph is served through a public SPARQL endpoint at <code>{SPARQL_ENDPOINT}</code>.
                        It accepts queries over HTTP and returns results as JSON.
                    </p>
                    <pre className="code-block"><code>{SPARQL_EXAMPLE}</code></pre>

                    <h3>Standards and external references</h3>
                    <ul>
                        {REFERENCES.map((ref) => (
                            <li key={ref.url}>
                                <ExternalLink href={ref.url}>{ref.name}</ExternalLink> — {ref.description}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="resources-section">
                    <h2>Source code</h2>
                    <p>ArKG is fully open source. To cite the project, see <Link to="/">How to Cite</Link> on the home page.</p>
                    <p>ArKG code and data are licensed under <ExternalLink href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</ExternalLink>.</p>
                    <ul className="repo-grid">
                        {REPOSITORIES.map((repo) => (
                            <li key={repo.name} className="repo-card">
                                <div className="repo-card-header">
                                    <ExternalLink href={repo.url}>{repo.name}</ExternalLink>
                                    <span className="repo-stack">{repo.stack}</span>
                                </div>
                                <p>{repo.description}</p>
                                {repo.install && (
                                    <pre className="code-block repo-install"><code>{repo.install}</code></pre>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default ResourcesPage;
