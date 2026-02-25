import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import './i18n'

import { ThemeProvider } from "@material-tailwind/react";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </QueryClientProvider>
);