import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import GitHubIcon from '@mui/icons-material/GitHub';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Header from './Header';
import Main from './Main';
import Sidebar from './Sidebar';
import Footer from './Footer';
import post1 from '../Writing/blog-post.1.md';
import post2 from '../Writing/blog-post.2.md';
import post3 from '../Writing/blog-post.3.md';
import post4 from '../Writing/blog-post.4.md';
import post5 from '../Writing/blog-post.5.md';
import post6 from '../Writing/blog-post.6.md';
import post7 from '../Writing/blog-post.7.md';
import post8 from '../Writing/blog-post.8.md';
import post9 from '../Writing/blog-post.9.md';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { useState, useEffect } from 'react'

import Markdown from './Markdown';

import MarkdownWrapper from './MarkdownWrapper'

import ScrollToTop from "./ScrollToTop";

const sections = [
  { title: 'Apps', url: '/apps' },
  { title: 'Writing', url: '/' },
  { title: 'About', url: '/about' },
];

const sidebar = {
  title: 'About Me',
  description:
    `I\'m Michael Hsieh, a software engineer. My focus as of early 2024 is mobile app development.

I\'ve been coding since I was 16, but I believe number of years doing stuff is not as good a benchmark as what you\'ve done during that time. 

To that end, I make software, write articles, and share what I\'ve learned with other people who may need a little help in their journey like me. Thanks for stopping by my blog.`,
  archives: [
    { title: 'February 2024', url: '#' },
  ],
  social: [
    { name: 'GitHub', icon: GitHubIcon, url: 'https://github.com/mdhsieh/' },
  ],
  image: 'images/profilepic.png',
};

const COLOR_MODE_KEY = 'colorMode';

function getStoredMode() {
  try {
    const stored = localStorage.getItem(COLOR_MODE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch (e) {
    return null;
  }
}

export default function Blog() {
  // Follow the OS preference until the user explicitly picks a mode.
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)', { noSsr: true });
  const [storedMode, setStoredMode] = useState(getStoredMode);
  const mode = storedMode || (prefersDark ? 'dark' : 'light');

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: { mode },
        components: {
          MuiCssBaseline: {
            styleOverrides: {
              body: { transition: 'background-color 0.2s ease, color 0.2s ease' },
            },
          },
        },
      }),
    [mode]
  );

  const toggleMode = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setStoredMode(next);
    try {
      localStorage.setItem(COLOR_MODE_KEY, next);
    } catch (e) {
      // Storage unavailable (e.g. private browsing); toggle still works for this session.
    }
  };

  const [posts, setPosts] = useState(
    [
      { 
        'id': 'streaks-calendar-fscalendar',
        'fileUrl': post1,
        'text': ''
      },
      { 
        'id': 'under-construction',
        'fileUrl': post2,
        'text': ''
      },
      { 
        'id': 'hacker-news-reader',
        'fileUrl': post3,
        'text': ''
      },
      { 
        'id': 'setup-firebase',
        'fileUrl': post4,
        'text': ''
      },
      { 
        'id': 'password-account',
        'fileUrl': post5,
        'text': ''
      },
      { 
        'id': 'apple-sign-in',
        'fileUrl': post6,
        'text': ''
      },
      { 
        'id': 'google-sign-in',
        'fileUrl': post7,
        'text': ''
      },
      { 
        'id': 'writing-statistics',
        'fileUrl': post8,
        'text': ''
      },
      { 
        'id': 'bp-averager',
        'fileUrl': post9,
        'text': ''
      },
    ]
  )
  const postUrls = [post7, post6, post5, post4, post1, post2]

  const [appPosts, setAppPosts] = useState([
    { 
      'id': 'hn-reader',
      'fileUrl': post3,
      'text': ''
    },
  ])
  const appPostUrls = [post9, post8, post3]

  useEffect(() => {
    Promise.all(
      postUrls.map(url =>
        fetch(url)
          .then(res => res.text())
          .then(data => { 
            let postWithText = posts.find((element) => {
              return element.fileUrl === url;
            })
            postWithText['text'] = data
            
            return postWithText
          })
      )
    )
    .then(posts => {
      setPosts(posts)
    });
  }, [])

  useEffect(() => {
    Promise.all(
      appPostUrls.map(url =>
        fetch(url)
          .then(res => res.text())
          .then(data => { 
            let postWithText = posts.find((element) => {
              return element.fileUrl === url;
            })
            postWithText['text'] = data
            
            return postWithText
          })
      )
    )
    .then(posts => {
      setAppPosts(posts)
    });
  }, [])

  return (
    <Router>
      <ScrollToTop />
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Container maxWidth="lg">
          <Header title="Michael's Blog" sections={sections} mode={mode} onToggleMode={toggleMode} />
            <Routes>

              <Route path="/" element={
                  <Main title="Writing" posts={posts} />
              }></Route>

              <Route path="/about" element={
                  <Sidebar
                    title={sidebar.title}
                    description={sidebar.description}
                    archives={sidebar.archives}
                    social={sidebar.social}
                    image={sidebar.image}
                  />
              }></Route>

              <Route path={"/:id"} element={
                <MarkdownWrapper posts={posts} />
              }></Route>

              <Route path="/apps" element={
                  appPosts && appPosts.map(appPost =>
                  <Markdown className="markdown" key={appPost['id']}>
                    {appPost['text']}
                  </Markdown>)
              }></Route>

            </Routes>
        </Container>
        <Footer
          title=""
          description=""
        />
      </ThemeProvider>
    </Router>
  );
}
