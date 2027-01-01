import React from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import Navbar from "./Navbar";
import Footer from "./Footer";

const SITE_URL = "https://ricardoarquimedes.github.io";

export default function ContainerBlock({ children, ...customMeta }) {
  const router = useRouter();

  const url = `${SITE_URL}${router.asPath.split(/[?#]/)[0]}`;

  const meta = {
    title: "Ricardo Arquímedes - Senior Frontend Developer",
    description: "Ricardo Arquímedes, senior frontend developer in Medellín. Micro-frontends with Angular, TypeScript and AWS.",
    image: `${SITE_URL}/og.jpg`,
    type: "website",
    ...customMeta,
  };
  return (
    <div>
      <Head>
        <title>{meta.title}</title>
        <meta name="robots" content="follow, index" />
        <meta content={meta.description} name="description" />
        <meta
          property="og:url"
          content={url}
        />
        <link
          rel="canonical"
          href={url}
        />
        <meta property="og:type" content={meta.type} />
        <meta property="og:site_name" content="Ricardo Arquímedes" />
        <meta property="og:description" content={meta.description} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:image" content={meta.image} />
        {/* <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@mannupaaji" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} /> */}
        {meta.date && (
          <meta property="article:published_time" content={meta.date} />
        )}
      </Head>
      <main className="dark:bg-gray-800 w-full">
        <Navbar />
        <div>{children}</div>
        <Footer />
      </main>
    </div>
  );
}
