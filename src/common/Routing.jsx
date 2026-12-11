import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../Pages/HomePage/Home";
import QueriesPage from "../Pages/QueriesPage/Queries";
import AboutPage from "../Pages/AboutPage/About";
import Navbar from "../Components/Navbar/Navbar";
import GraphPage from "../Pages/GraphPage/Graph";
import DataPage from "../Pages/DataPage/Data";
import MapPage from "../Pages/Map/Page";
import NewsPage from "../Pages/NewsPage/News";
import ChatbotPage from "../Pages/ChatbotPage/Chatbot";
import ResourcesPage from "../Pages/ResourcesPage/Resources";

// Each route sets its own document title (React hoists <title> into <head>),
// so browser tabs, history and screen readers can tell the pages apart.
const ROUTES = [
    { path: "/", title: "ArKG — Archaeology Knowledge Graph of Chile", element: <HomePage /> },
    { path: "/news", title: "News — ArKG", element: <NewsPage /> },
    { path: "/queries", title: "SPARQL Queries — ArKG", element: <QueriesPage /> },
    { path: "/chatbot", title: "SPARQL Chatbot — ArKG", element: <ChatbotPage /> },
    { path: "/map", title: "Map — ArKG", element: <MapPage /> },
    { path: "/graph", title: "Graph Explorer — ArKG", element: <GraphPage /> },
    { path: "/data", title: "Data — ArKG", element: <DataPage /> },
    { path: "/resources", title: "Resources — ArKG", element: <ResourcesPage /> },
    { path: "/about", title: "About — ArKG", element: <AboutPage /> },
];

function Routing (){
    return (
        <BrowserRouter>
            <a className="skip-link" href="#main-content">Skip to content</a>
            <Navbar />
            <main id="main-content" tabIndex={-1}>
                <Routes>
                    {ROUTES.map(({ path, title, element }) => (
                        <Route
                            key={path}
                            path={path}
                            element={<><title>{title}</title>{element}</>}
                        />
                    ))}
                </Routes>
            </main>
        </BrowserRouter>
    )
}

export default Routing;
