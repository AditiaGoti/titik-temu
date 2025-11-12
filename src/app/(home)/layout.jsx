"use client";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';


import MainLayout from "../../layout/MainLayout";


export default function HomeLayout({ children }) {
  return (
    <section>
          <MainLayout>{children}</MainLayout>
    </section>
  );
}
