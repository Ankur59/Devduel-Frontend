import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from "./context/AuthProvider.tsx";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { store } from "./store.ts";
import { ThemeProvider } from "./context/ThemeContext.tsx";
import ReactGA from "react-ga4";

const GA_TAG = import.meta.env.VITE_GA_TAG;

ReactGA.initialize(GA_TAG);

const queryClient = new QueryClient();
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Provider store={store}>
          <ThemeProvider>
            <AuthProvider>
              <Routes>
                <Route path="/*" element={<App />} />
              </Routes>
            </AuthProvider>
          </ThemeProvider>
        </Provider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);
