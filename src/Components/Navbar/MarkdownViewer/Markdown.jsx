import { useState, useEffect } from 'react';
import axios from "axios";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import 'github-markdown-css/github-markdown-light.css'
import CitationExport from "../../Citation/CitationExport";
import { remarkCitations } from "../../Citation/citation";

const REMARK_PLUGINS = [remarkGfm, remarkCitations];
const BASE_COMPONENTS = { "citation-export": CitationExport };

const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];

// Renders each Markdown heading `offset` levels lower (capped at h6), so a
// document embedded below a page's own <h1> does not add a second <h1>.
// Cached per offset so the components keep a stable identity across renders.
const headingComponentsByOffset = new Map();

const getHeadingComponents = (offset) => {
    if (!offset) return BASE_COMPONENTS;

    if (!headingComponentsByOffset.has(offset)) {
        headingComponentsByOffset.set(offset, { ...BASE_COMPONENTS, ...Object.fromEntries(HEADING_TAGS.map((tag, index) => {
            const Heading = HEADING_TAGS[Math.min(index + offset, HEADING_TAGS.length - 1)];
            // eslint-disable-next-line no-unused-vars -- node is a react-markdown prop that must not reach the DOM
            const ShiftedHeading = ({ node, ...props }) => <Heading {...props} />;
            return [tag, ShiftedHeading];
        })) });
    }
    return headingComponentsByOffset.get(offset);
};

const MarkdownViewer = ({ url, headingOffset = 0 }) => {

    const [markdown, setMarkdown] = useState('')
    const components = getHeadingComponents(headingOffset);

    useEffect(() => { getMarkdown() }, [])

    const getMarkdown = async () => {

    axios.get(url).then(response => {
        if (response.status != 200) {
            throw new Error(`Error Http status: ${response.status}`);
        }
        return response.data;
        }).then(data => {
                setMarkdown(data);
        }).catch(error => {
                console.error('Error fetching markdown:', error);
        });
    }

    return (
        <div className='markdown-body'>
            {markdown != '' ? (
                    <Markdown remarkPlugins={REMARK_PLUGINS} rehypePlugins={[rehypeRaw]} components={components}>{markdown}</Markdown>
                    ): (<Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>Loading...</Markdown>)}
        </div>
    )

}

export default MarkdownViewer;
