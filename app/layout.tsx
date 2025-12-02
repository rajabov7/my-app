"use client";

import type { ReactNode } from "react";
import { Provider } from "react-redux";
import  store  from "../app/redux/store";
import Header from "./components/Header";
import Footer from "./components/Footer";
import 'antd/dist/reset.css';
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <Header />
          {children}
          <Footer />
        </Provider>
      </body>
    </html>
  );
}
