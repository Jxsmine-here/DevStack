const packages = [
  {
    id: 1,
    name: "React (Vite)",
    category: "Frontend",
    command: "npm create vite@latest my-project",
    description: "Create a React project using Vite.",
    setup: `
1. Create Project

npm create vite@latest my-project

2. Select

React
JavaScript

3. Move Into Project

cd my-project

4. Install Dependencies

npm install

5. Start Development Server

npm run dev
`,
  },

  {
    id: 2,
    name: "React Bootstrap",
    category: "UI Libraries",
    command: "npm install react-bootstrap bootstrap",
    description: "Bootstrap components built specifically for React.",
    setup: `
1. Install Package

npm install react-bootstrap bootstrap

2. Import Bootstrap

main.jsx

import 'bootstrap/dist/css/bootstrap.min.css'

3. Example

import Button from 'react-bootstrap/Button'

<Button>Click Me</Button>
`,
  },

  {
    id: 3,
    name: "Tailwind CSS",
    category: "UI Libraries",
    command: "npm install tailwindcss @tailwindcss/vite",
    description: "Utility-first CSS framework.",
    setup: `
1. Install Package

npm install tailwindcss @tailwindcss/vite

2. Update vite.config.js

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})

3. Update index.css

@import "tailwindcss";

4. Start Using Tailwind Classes

<div className="bg-blue-500">
`,
  },

  {
    id: 4,
    name: "React Router DOM",
    category: "Frontend",
    command: "npm install react-router-dom",
    description: "Routing library for React applications.",
    setup: `
1. Install Package

npm install react-router-dom

2. Wrap App

main.jsx

import { BrowserRouter } from 'react-router-dom'

<BrowserRouter>
  <App />
</BrowserRouter>

3. Create Routes

import { Routes, Route } from 'react-router-dom'
`,
  },

  {
    id: 5,
    name: "Axios",
    category: "Utilities",
    command: "npm install axios",
    description: "Make API requests easily.",
    setup: `
1. Install Package

npm install axios

2. Import Axios

import axios from 'axios'

3. Example

axios.get('https://api.example.com')
`,
  },

  {
    id: 6,
    name: "React Icons",
    category: "UI Libraries",
    command: "npm install react-icons",
    description: "Popular icon library for React.",
    setup: `
1. Install Package

npm install react-icons

2. Import Icon

import { FaGithub } from "react-icons/fa"

3. Example

<FaGithub />
`,
  },

  {
    id: 7,
    name: "Framer Motion",
    category: "Animations",
    command: "npm install framer-motion",
    description: "Modern animation library for React.",
    setup: `
1. Install Package

npm install framer-motion

2. Import Motion

import { motion } from "framer-motion"

3. Example

<motion.div
  whileHover={{ scale: 1.1 }}
>
  Hover Me
</motion.div>
`,
  },

  {
    id: 8,
    name: "Chart.js",
    category: "Charts",
    command: "npm install chart.js react-chartjs-2",
    description: "Create charts and graphs in React.",
    setup: `
1. Install Package

npm install chart.js react-chartjs-2

2. Import ChartJS

import {
  Chart as ChartJS
} from "chart.js/auto"

3. Example

<Doughnut data={data} />
`,
  },

  {
    id: 9,
    name: "React Toastify",
    category: "UI Libraries",
    command: "npm install react-toastify",
    description: "Beautiful toast notifications.",
    setup: `
1. Install Package

npm install react-toastify

2. Import

import { ToastContainer, toast } from 'react-toastify'

3. Add

<ToastContainer />

4. Trigger

toast.success("Success!")
`,
  },

  {
    id: 10,
    name: "SweetAlert2",
    category: "UI Libraries",
    command: "npm install sweetalert2",
    description: "Stylish alert popups.",
    setup: `
1. Install Package

npm install sweetalert2

2. Import

import Swal from 'sweetalert2'

3. Example

Swal.fire({
  title: "Success",
  icon: "success"
})
`,
  },
  {
  id: 11,
  name: "Redux Toolkit",
  category: "State Management",
  command: "npm install @reduxjs/toolkit react-redux",
  description: "Modern Redux state management.",
  setup: "Create store and wrap app with Provider."
},

{
  id: 12,
  name: "Zustand",
  category: "State Management",
  command: "npm install zustand",
  description: "Lightweight state management.",
  setup: "Create store using create()."
},

{
  id: 13,
  name: "TanStack Query",
  category: "Data Fetching",
  command: "npm install @tanstack/react-query",
  description: "Server state management.",
  setup: "Wrap app with QueryClientProvider."
},

{
  id: 14,
  name: "Formik",
  category: "Forms",
  command: "npm install formik",
  description: "Form management library.",
  setup: "Import Formik components."
},

{
  id: 15,
  name: "Yup",
  category: "Forms",
  command: "npm install yup",
  description: "Schema validation.",
  setup: "Create validation schemas."
},

{
  id: 16,
  name: "React Hook Form",
  category: "Forms",
  command: "npm install react-hook-form",
  description: "Modern React forms.",
  setup: "Use useForm hook."
},

{
  id: 17,
  name: "Styled Components",
  category: "Styling",
  command: "npm install styled-components",
  description: "CSS-in-JS solution.",
  setup: "Create styled components."
},

{
  id: 18,
  name: "Sass",
  category: "Styling",
  command: "npm install sass",
  description: "SCSS support.",
  setup: "Rename css files to scss."
},

{
  id: 19,
  name: "Material UI",
  category: "UI Libraries",
  command: "npm install @mui/material @emotion/react @emotion/styled",
  description: "Google Material Design components.",
  setup: "Import MUI components."
},

{
  id: 20,
  name: "Ant Design",
  category: "UI Libraries",
  command: "npm install antd",
  description: "Enterprise React UI framework.",
  setup: "Import Ant Design components."
},

{
  id: 21,
  name: "Lodash",
  category: "Utilities",
  command: "npm install lodash",
  description: "Utility helper library.",
  setup: "Import required functions."
},

{
  id: 22,
  name: "UUID",
  category: "Utilities",
  command: "npm install uuid",
  description: "Generate unique IDs.",
  setup: "Import uuidv4."
},

{
  id: 23,
  name: "Date-fns",
  category: "Utilities",
  command: "npm install date-fns",
  description: "Date utility library.",
  setup: "Import required functions."
},

{
  id: 24,
  name: "React Helmet Async",
  category: "SEO",
  command: "npm install react-helmet-async",
  description: "Manage page titles and meta tags.",
  setup: "Wrap app with HelmetProvider."
},

{
  id: 25,
  name: "React Loading Skeleton",
  category: "UI Libraries",
  command: "npm install react-loading-skeleton",
  description: "Skeleton loading effects.",
  setup: "Import skeleton component."
},

{
  id: 26,
  name: "Swiper",
  category: "UI Libraries",
  command: "npm install swiper",
  description: "Touch slider library.",
  setup: "Import Swiper styles."
},

{
  id: 27,
  name: "AOS",
  category: "Animations",
  command: "npm install aos",
  description: "Animate on scroll.",
  setup: "Initialize AOS in useEffect."
},

{
  id: 28,
  name: "GSAP",
  category: "Animations",
  command: "npm install gsap",
  description: "Professional animation toolkit.",
  setup: "Import gsap."
},

{
  id: 29,
  name: "Recharts",
  category: "Charts",
  command: "npm install recharts",
  description: "React charting library.",
  setup: "Import chart components."
},

{
  id: 30,
  name: "React Player",
  category: "Media",
  command: "npm install react-player",
  description: "Play videos and audio.",
  setup: "Import ReactPlayer."
},

{
  id: 31,
  name: "Firebase",
  category: "Backend",
  command: "npm install firebase",
  description: "Google backend services.",
  setup: "Initialize Firebase app."
},

{
  id: 32,
  name: "Supabase",
  category: "Backend",
  command: "npm install @supabase/supabase-js",
  description: "Open source backend platform.",
  setup: "Create Supabase client."
},

{
  id: 33,
  name: "Socket.IO Client",
  category: "Realtime",
  command: "npm install socket.io-client",
  description: "Realtime communication.",
  setup: "Connect to socket server."
},

{
  id: 34,
  name: "JWT Decode",
  category: "Authentication",
  command: "npm install jwt-decode",
  description: "Decode JWT tokens.",
  setup: "Import jwtDecode."
},

{
  id: 35,
  name: "React Dropzone",
  category: "File Upload",
  command: "npm install react-dropzone",
  description: "Drag and drop uploads.",
  setup: "Use useDropzone hook."
},

{
  id: 36,
  name: "React PDF",
  category: "Documents",
  command: "npm install react-pdf",
  description: "Render PDF files.",
  setup: "Import Document and Page."
},

{
  id: 37,
  name: "React Leaflet",
  category: "Maps",
  command: "npm install react-leaflet leaflet",
  description: "Interactive maps.",
  setup: "Import Leaflet CSS."
},

{
  id: 38,
  name: "Three.js",
  category: "3D",
  command: "npm install three",
  description: "3D graphics library.",
  setup: "Import Three.js."
},

{
  id: 39,
  name: "React Three Fiber",
  category: "3D",
  command: "npm install @react-three/fiber",
  description: "React renderer for Three.js.",
  setup: "Use Canvas component."
},

{
  id: 40,
  name: "EmailJS",
  category: "Utilities",
  command: "npm install @emailjs/browser",
  description: "Send emails from React.",
  setup: "Configure EmailJS account."
}
];

export default packages;