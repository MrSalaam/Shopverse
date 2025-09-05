import { useState, useEffect } from "react";
import LoadingScreen from "./LoadingScreen";

const WithLoading = ({ children, brand = "Shopverse", delay = 4000 }) => {
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const timer = setTimeout(() => setLoading(false), delay);
      return () => clearTimeout(timer);
    }, [delay]);
  
    if (loading) {
      return <LoadingScreen brand={brand} />;
    }
  
    return (
      <div 
        className="animate-in fade-in duration-700"
        style={{
          animation: 'fadeIn 0.7s ease-out'
        }}
      >
        {children}
        <style jsx>{`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}</style>
      </div>
    );
  };
  
  export default WithLoading;