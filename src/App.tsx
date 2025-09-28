import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer, cssTransition } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navigation from './components/Navigation';
const HomePage = React.lazy(() => import('./pages/HomePage'));
const MovieDetails = React.lazy(() => import('./pages/MovieDetails'));
const Favorites = React.lazy(() => import('./pages/Favorites'));
const NotFound = React.lazy(() => import('./pages/NotFound'));


const fadeTransition = cssTransition({
  enter: 'fade-enter',
  exit: 'fade-exit',
});

// Disable browser's scroll restoration
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

function App() {
  return (
    <div className="App min-h-screen bg-gray-50">
      <Navigation />
      <main className="container mx-auto">
        <React.Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </React.Suspense>
      </main>
      <ToastContainer
        position="bottom-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={fadeTransition}
      />
    </div>
  );
}

export default App;
