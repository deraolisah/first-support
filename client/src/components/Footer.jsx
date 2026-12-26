import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5555";

const Footer = () => {
    const [apiStatus, setApiStatus] = useState("Checking API…");

    
  useEffect(() => {
    fetch(`${API_URL}/api/v1/health`)
      .then((res) => {
        if (!res.ok) throw new Error("API unavailable");
        return res.json();
      })
      .then((data) =>
        setApiStatus(data.status === "ok" ? "API connected" : "API response received")
      )
      .catch(() => setApiStatus("API not connected"));
  }, []);


  return (
    <footer className="container flex items-center justify-between gap-4 border-t border-line bg-navy py-12 max-md:flex-wrap">
        <div>
            <Link to="/" aria-label="First Ring Support home" className="flex items-center gap-2 font-semibold text-white no-underline">
                <img src="/first-ring-logo.webp" alt="" className="h-10 w-10 rounded-lg" />
                <span className="font-display text-base font-bold tracking-tight">
                    First Ring Support
                </span>
            </Link>
            <p className="mt-4 text-xs text-muted">AI-powered support, starting with the first ring.</p>
        </div>

        <div>
            {/* <span className="text-xs text-soft">{apiStatus}</span> */}
        </div>
    </footer>
  )
}

export default Footer;