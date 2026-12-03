import { lazy, Suspense } from 'react'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'

import './global.css'
import 'github-markdown-css/github-markdown.css'

const ReadmeModule = lazy(() => import('../README.md'))

const Readme = () => (
  <Suspense>
    <ReadmeModule />
  </Suspense>
)

const ChangelogModule = lazy(() => import('../CHANGELOG.md'))

const Changelog = () => (
  <Suspense>
    <ChangelogModule />
  </Suspense>
)

const changelogElement = <Changelog />
const readmeElement = <Readme />

export const App = () => (
  <Router>
    <Routes>
      <Route
        path="/CHANGELOG.md"
        element={changelogElement}
      />
      <Route
        path="/"
        element={readmeElement}
      />
    </Routes>
  </Router>
)
