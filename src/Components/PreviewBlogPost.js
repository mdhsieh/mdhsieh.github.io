import { React } from "react";
import Markdown from './Markdown';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import {Link as RouterLink } from 'react-router-dom';

// Leading lines that make up a post's header: title, date, blank lines, and the main image.
const HEADER_LINE = /^(#\s.*|_.*_\s*|<img\b.*|\s*)$/;

// Split a post into its header (kept as markdown) and body (used for the excerpt).
function splitHeader(markdown) {
    const lines = markdown.split('\n');
    let i = 0;
    while (i < lines.length && HEADER_LINE.test(lines[i])) {
        i++;
    }
    return {
        header: lines.slice(0, i).join('\n').trim(),
        body: lines.slice(i).join('\n'),
    };
}

// Convert markdown to plain text so an excerpt never shows raw syntax like [text](url).
function toPlainText(markdown) {
    return markdown
        .replace(/```[\s\S]*?```/g, ' ')                 // fenced code blocks
        .replace(/<[^>]+>/g, ' ')                        // HTML tags, e.g. <img>
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')           // markdown images
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')         // links -> their visible text
        .replace(/^#{1,6}\s+.*$/gm, ' ')                 // headings like "## Purpose"
        .replace(/(\*\*|__|\*|_|~~|`)(.+?)\1/g, '$2')    // bold, italic, strikethrough, inline code
        .replace(/\s+/g, ' ')
        .trim();
}

// Only the first few lines are ever visible, so don't put the whole post in the DOM.
const EXCERPT_MAX_WORDS = 60;

// Always end with "…". If the text overflows the line clamp, this one is cut off and
// the browser's own "…" shows instead, so there's exactly one either way.
function excerpt(markdown) {
    return toPlainText(markdown).split(' ').slice(0, EXCERPT_MAX_WORDS).join(' ') + '…';
}

function PreviewBlogPost(props) {
    const { post, lines, path } = props;
    const { header, body } = splitHeader(post['text']);

    return (
        <div key={post['id']}>
          <Box className="markdown">
            <Markdown>{header}</Markdown>
            {/* Show the excerpt on a fixed number of lines; the browser adds the "…" if it overflows. */}
            <Typography
              variant="body1"
              sx={{
                display: '-webkit-box',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: lines,
                overflow: 'hidden',
              }}
            >
              {excerpt(body)}
            </Typography>
          </Box>
          <Link
            variant="body1"
            component={RouterLink}
            to={path}
          >
            Continue reading...
          </Link>
        </div>
    );
}

export default PreviewBlogPost;
