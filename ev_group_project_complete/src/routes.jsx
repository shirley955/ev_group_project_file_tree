import Layout from './components/common/Layout.jsx'
import Overview from './pages/Overview.jsx'
import Part1 from './pages/Part1.jsx'
import Part2 from './pages/Part2.jsx'
import Part3 from './pages/Part3.jsx'
import About from './pages/About.jsx'

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Overview /> },
      { path: 'part1', element: <Part1 /> },
      { path: 'part2', element: <Part2 /> },
      { path: 'part3', element: <Part3 /> },
      { path: 'about', element: <About /> },
    ],
  },
]
