"use client";

import { Provider } from "react-redux";
import { store } from "../store";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      {children}
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: 'var(--color-background-dark)',
            color: 'var(--color-neon-cyan)',
            border: '1px solid var(--color-neon-cyan)',
            boxShadow: '0 0 10px rgba(0, 255, 255, 0.2)',
          },
        }}
      />
    </Provider>
  );
}
