'use client'
import Link from "next/link";
import Navigation from "../components/Navigation/Navigation";
import Footer from "../components/Footer/Footer";
import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found";
  }, []);

  return (
    <>
      <div className=" min-h-screen flex flex-col">
        <Navigation />
        <section className="flex-1 flex items-center bg-white dark:bg-gray-900 ">
          <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
            <div className="mx-auto max-w-screen-sm text-center">
              <h1 className="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-primary-600 dark:text-primary-500">
                404
              </h1>
              <p className="mb-4 text-3xl tracking-tight font-bold text-gray-900 md:text-4xl dark:text-white">
                Something&#39;s missing.
              </p>
              <p className="mb-4 text-lg font-light text-gray-500 dark:text-gray-400">
                Sorry, we can&#39;t find that page. You&#39;ll find lots to
                explore on the home page.{" "}
              </p>
              <Link
                href="/"
                className="inline-flex text-white bg-blue-600 hover:bg-blue-800 focus:ring-2 focus:ring-offset-2 focus:outline-none focus:ring-blue-600 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:focus:ring-blue-900 my-4">
                Back to Homepage
              </Link>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
