import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Helmet>
        <title>404 Not Found | Fruitful Tools</title>
        <meta name="description" content="The page you are looking for does not exist. Return to Fruitful Tools home." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={`https://home.fruitful-tools.com${location.pathname}`} />
        <meta property="og:title" content="404 Not Found | Fruitful Tools" />
        <meta property="og:description" content="The page you are looking for does not exist." />
        <meta property="og:url" content={`https://home.fruitful-tools.com${location.pathname}`} />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-4">Oops! Page not found</p>
        <a href="/" className="text-blue-500 hover:text-blue-700 underline">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
