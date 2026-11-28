
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import React from "react";

import Banner from "@/components/global/banner";
import { Servicedata } from "@/components/serviceData";
import { globalbanner } from "@/assets";
import Visadetails from "@/components/global/servicedetail";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const SITE_URL = "https://careercoachpradeep.com";
const SITE_NAME = "Career Coach Pradeep";

// Create SEO-friendly slug
const createSlug = (title: string): string => {
  if (!title) return "";

  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

// Find service by slug
const getService = (slug: string) => {
  if (!Array.isArray(Servicedata)) return null;

  return Servicedata.find(
    (item: any) => createSlug(item.title) === slug
  );
};

// Force static generation for known routes only
export const dynamic = "force-static";
export const dynamicParams = false;

// Generate all service pages at build time
export async function generateStaticParams() {
  if (!Array.isArray(Servicedata)) return [];

  return Servicedata.map((item: any) => ({
    slug: createSlug(item.title),
  }));
}

// Dynamic SEO Metadata
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const service: any = getService(slug);

  if (!service) {
    return {
      title: `Page Not Found | ${SITE_NAME}`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const url = `${SITE_URL}/services/${slug}`;

  const title =
    service.metatitle || `${service.title} | ${SITE_NAME}`;

  const description = service.metadesc || "";

  const ogImage =
    service.img?.src || globalbanner.src;

  return {
    metadataBase: new URL(SITE_URL),

    title,
    description,

    keywords: service.metakey
      ? service.metakey.split(",").map((k: string) => k.trim())
      : undefined,

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: SITE_NAME,
      images: [
        {
          url: ogImage,
          alt: service.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

// Service Detail Page
export default async function Servicepage({
  params,
}: PageProps) {
  const { slug } = await params;

  const singleservice: any = getService(slug);

  if (!singleservice) {
    notFound();
  }

  const url = `${SITE_URL}/services/${slug}`;

  // Structured Data
  const jsonLd: any[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",

      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${SITE_URL}/services`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: singleservice.title,
          item: url,
        },
      ],
    },

    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: singleservice.title,
      description: singleservice.metadesc,
      url,

      provider: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
    },
  ];

  // FAQ Structured Data
  if (
    Array.isArray(singleservice.faq) &&
    singleservice.faq.length > 0
  ) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",

      mainEntity: singleservice.faq.map((f: any) => ({
        "@type": "Question",

        name: f.que.replace(/^\d+\.\s*/, ""),

        acceptedAnswer: {
          "@type": "Answer",
          text: f.ans,
        },
      })),
    });
  }

  return (
    <main>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Page Banner */}
      <Banner
        title={singleservice.title}
        para={singleservice.metadesc}
        slug={`services/${slug}`}
      />

      {/* Service Details */}
      <Visadetails data={singleservice} />
    </main>
  );
}
