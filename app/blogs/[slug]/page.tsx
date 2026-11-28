
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import {
  LuCalendar,
  LuClock,
  LuUser,
  LuArrowLeft,
  LuArrowRight,
  LuBookOpen,
  LuTag,
} from 'react-icons/lu';
import { blogs } from '@/components/blogdata';



// Generate static pages for all blog slugs
export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

// Disable dynamic routes that are not in blogdata
export const dynamicParams = false;

// SEO Metadata
type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return {
      title: 'Blog Not Found',
    };
  }

  return {
    title: `${blog.title} | Career Coach Pradeep`,
    description: blog.excerpt,
    keywords: [
      blog.category,
      blog.title,
      'Education Guidance',
      'Admission 2026',
      'Career Guidance',
    ],
    alternates: {
      canonical: `/blogs/${blog.slug}`,
    },
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: 'article',
      publishedTime: new Date(blog.date).toISOString(),
      authors: [blog.author],
      images: [
        {
          url: blog.image.src,
          width: blog.image.width,
          height: blog.image.height,
          alt: blog.title,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    notFound();
  }

  // Related blogs
  const relatedBlogs = blogs
    .filter((item) => item.slug !== blog.slug)
    .slice(0, 2);

  // Article structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.excerpt,
    image: blog.image.src,
    author: {
      '@type': 'Person',
      name: blog.author,
    },
    datePublished: new Date(blog.date).toISOString(),
    dateModified: new Date(blog.date).toISOString(),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `/blogs/${blog.slug}`,
    },
    articleSection: blog.category,
    publisher: {
      '@type': 'Organization',
      name: 'Career Coach Pradeep',
    },
  };

  return (
    <main className="bg-white min-h-screen">

      {/* JSON-LD SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* Breadcrumb */}
      <div className="bg-zinc-50 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-zinc-500 flex-wrap">
            <Link
              href="/"
              className="hover:text-blue-600 transition-colors"
            >
              Home
            </Link>

            <span>/</span>

            <Link
              href="/blogs"
              className="hover:text-blue-600 transition-colors"
            >
              Blogs
            </Link>

            <span>/</span>

            <span className="text-blue-600 font-medium line-clamp-1">
              {blog.title}
            </span>
          </div>
        </div>
      </div>

      {/* Blog Header */}
      <section className="pt-10 pb-8 md:pt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">

          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-orange-600 transition-colors mb-8"
          >
            <LuArrowLeft className="w-4 h-4" />
            Back to Blogs
          </Link>

          {/* Category */}
          <div className="mb-5">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-xs sm:text-sm font-bold border border-blue-100">
              <LuTag className="w-4 h-4" />
              {blog.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 leading-tight tracking-tight">
            {blog.title}
          </h1>

          {/* Excerpt */}
          <p className="mt-5 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-4xl">
            {blog.excerpt}
          </p>

          {/* Blog Meta */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-7 pt-6 border-t border-zinc-200">

            <div className="flex items-center gap-2 text-sm text-zinc-600">
              <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center">
                <LuUser className="w-4 h-4 text-blue-600" />
              </div>

              <div>
                <p className="text-[11px] text-zinc-400">
                  Written by
                </p>
                <p className="font-semibold text-zinc-800">
                  {blog.author}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-zinc-500">
              <LuCalendar className="w-4 h-4 text-blue-600" />
              {blog.date}
            </div>

            <div className="flex items-center gap-2 text-sm text-zinc-500">
              <LuClock className="w-4 h-4 text-blue-600" />
              {blog.readTime}
            </div>

          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg bg-zinc-100">

          <Image
            src={blog.image}
            alt={blog.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover"
          />

        </div>
      </section>

      {/* Main Blog Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Article Content */}
          <article className="lg:col-span-8 min-w-0">

            <div className="flex items-center gap-2 mb-7 text-blue-600">
              <LuBookOpen className="w-5 h-5" />
              <span className="font-bold text-sm uppercase tracking-wider">
                Article Overview
              </span>
            </div>

            <div
              className="
                blog-content
                text-zinc-700
                text-[15px] sm:text-base
                leading-[1.85]

                [&_h1]:text-3xl
                [&_h1]:font-bold
                [&_h1]:text-zinc-900
                [&_h1]:mb-6
                [&_h1]:mt-10

                [&_h2]:text-2xl
                [&_h2]:sm:text-3xl
                [&_h2]:font-bold
                [&_h2]:text-zinc-900
                [&_h2]:mt-12
                [&_h2]:mb-5
                [&_h2]:leading-tight

                [&_h3]:text-lg
                [&_h3]:sm:text-xl
                [&_h3]:font-bold
                [&_h3]:text-zinc-900
                [&_h3]:mt-8
                [&_h3]:mb-3

                [&_p]:mb-5

                [&_ul]:list-disc
                [&_ul]:pl-6
                [&_ul]:mb-6

                [&_ol]:list-decimal
                [&_ol]:pl-6
                [&_ol]:mb-6

                [&_li]:pl-1
                [&_li]:mb-2
                [&_li]:marker:text-blue-600

                [&_strong]:font-bold
                [&_strong]:text-zinc-900

                [&_a]:text-blue-600
                [&_a]:underline
                [&_a]:underline-offset-4

                [&_blockquote]:border-l-4
                [&_blockquote]:border-blue-600
                [&_blockquote]:pl-5
                [&_blockquote]:italic
                [&_blockquote]:my-6
              "
              dangerouslySetInnerHTML={{
                __html: blog.content,
              }}
            />

            {/* Article Footer */}
            <div className="mt-12 pt-7 border-t border-zinc-200">

              <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                  <p className="text-xs text-zinc-400 font-medium mb-1">
                    Published by
                  </p>
                  <p className="font-bold text-zinc-900">
                    {blog.author}
                  </p>
                </div>

                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors"
                >
                  Explore More Blogs
                  <LuArrowRight className="w-4 h-4" />
                </Link>

              </div>

            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">

            <div className="lg:sticky lg:top-24 space-y-7">

              {/* About Author */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6">

                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <LuUser className="w-6 h-6 text-blue-600" />
                </div>

                <h3 className="text-lg font-bold text-zinc-900">
                  About the Author
                </h3>

                <p className="text-sm font-semibold text-blue-600 mt-2">
                  {blog.author}
                </p>

                <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
                  Get useful educational insights, admission updates,
                  career guidance, and expert information to make
                  informed academic decisions.
                </p>

              </div>

              {/* Blog Information */}
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">

                <h3 className="font-bold text-zinc-900 text-lg mb-5">
                  Article Information
                </h3>

                <div className="space-y-4">

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-zinc-500">
                      Category
                    </span>
                    <span className="text-sm font-semibold text-blue-600">
                      {blog.category}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-zinc-500">
                      Published
                    </span>
                    <span className="text-sm font-semibold text-zinc-800">
                      {blog.date}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-zinc-500">
                      Reading Time
                    </span>
                    <span className="text-sm font-semibold text-zinc-800">
                      {blog.readTime}
                    </span>
                  </div>

                </div>

              </div>

              {/* Back to Blogs */}
              <Link
                href="/blogs"
                className="flex items-center justify-center gap-2 w-full border border-zinc-200 hover:border-blue-600 hover:text-blue-600 rounded-xl py-3.5 font-semibold text-sm text-zinc-700 transition-all"
              >
                <LuArrowLeft className="w-4 h-4" />
                View All Articles
              </Link>

            </div>

          </aside>

        </div>
      </section>

      {/* Related Blogs */}
      {relatedBlogs.length > 0 && (
        <section className="bg-zinc-50 py-14 md:py-20 border-t border-zinc-100">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="mb-9">
              <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">
                Keep Reading
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mt-2">
                Related Articles
              </h2>

              <p className="text-zinc-500 text-sm mt-2">
                Explore more educational updates and career guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

              {relatedBlogs.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden border border-zinc-200 hover:shadow-lg transition-all group"
                >

                  <div className="grid grid-cols-1 sm:grid-cols-5">

                    <div className="relative h-48 sm:h-full sm:col-span-2 min-h-44 overflow-hidden">

                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 300px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                    </div>

                    <div className="p-5 sm:col-span-3">

                      <span className="text-xs font-bold text-blue-600">
                        {item.category}
                      </span>

                      <h3 className="font-bold text-zinc-900 mt-2 leading-snug line-clamp-3 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-xs text-zinc-500 mt-3 line-clamp-2">
                        {item.excerpt}
                      </p>

                      <Link
                        href={`/blogs/${item.slug}`}
                        className="inline-flex items-center gap-2 mt-4 text-sm text-blue-600 font-bold"
                      >
                        Read Article
                        <LuArrowRight className="w-4 h-4" />
                      </Link>

                    </div>

                  </div>

                </article>
              ))}

            </div>

          </div>

        </section>
      )}

    </main>
  );
}
