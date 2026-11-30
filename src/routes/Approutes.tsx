
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from '../components/home/MainLayout';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Project from '../pages/Project';
import Home from '../pages/Home';

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                path: '',
                element: <Home />
            },
            {
                path: 'about',
                element: <About />
            },
            {
                path: 'contact',
                element: <Contact />
            },
            {
                path: 'project',
                element: <Project />
            },
        ]
    }

]);

function Approutes() {
    return <RouterProvider router={router} />
}

export default Approutes
