import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./index.css";

console.log("Mounting App (Static Mode)...");
// Frontend-only mode: No Supabase check needed
createRoot(document.getElementById("root")!).render(
    <HelmetProvider>
        <ErrorBoundary>
            <App />
        </ErrorBoundary>
    </HelmetProvider>
);
