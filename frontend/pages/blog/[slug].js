import Head from "next/head";
import Link from "next/link";
import BookingBox from "../../src/components/BookingBox";
import { motion } from "framer-motion";
import Navbar from "../../src/components/Navbar";
import Footer from "../../src/components/Footer";
import JsonLd from "../../src/components/JsonLd";
import { getAllPostSlugs, getPostData } from "../../lib/posts";

const SITE_URL = "https://www.thebutterflyeffecttherapy.com";

/** Format "2026-04-18" → "18 April 2026" */
function formatDate(dateStr) {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPost({ postData }) {
  const postUrl = `${SITE_URL}/blog/${postData.slug}`;

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: postData.title,
    description: postData.excerpt,
    datePublished: postData.date,
    dateModified: postData.date,
    url: postUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    author: {
      "@type": "Person",
      name: "Naina Agarwal",
      jobTitle: "Mental Health Practitioner",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "The Butterfly Effect",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.svg`,
      },
    },
    inLanguage: "en-IN",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: postData.title, item: postUrl },
    ],
  };

  return (
    <>
      <Head>
        <title>{postData.title} — The Butterfly Effect</title>
        <meta name="description" content={postData.excerpt} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={postUrl} />

        {/* Open Graph — article */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${postData.title} — The Butterfly Effect`} />
        <meta property="og:description" content={postData.excerpt} />
        <meta property="og:url" content={postUrl} />
        <meta property="article:published_time" content={postData.date} />
        <meta property="article:author" content="Naina Agarwal" />
        <meta
          property="og:image"
          content={`${SITE_URL}/api/og?title=${encodeURIComponent(postData.title)}`}
        />
        <meta
          name="twitter:image"
          content={`${SITE_URL}/api/og?title=${encodeURIComponent(postData.title)}`}
        />

        {/* Twitter */}
        <meta name="twitter:title" content={`${postData.title} — The Butterfly Effect`} />
        <meta name="twitter:description" content={postData.excerpt} />

        {/* JSON-LD */}
        <JsonLd data={blogPostingSchema} />
        <JsonLd data={breadcrumbSchema} />
      </Head>

      <div style={{ minHeight: "100svh", backgroundColor: "var(--tbe-cream)", overflowX: "hidden" }}>
        <Navbar visible={true} />

        <article className="max-w-2xl mx-auto px-6 md:px-8 pt-40 pb-32">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <Link
              href="/blog"
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "0.82rem",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "var(--tbe-warm-brown)",
                textDecoration: "none",
              }}
            >
              ← All Posts
            </Link>
          </motion.div>

          {/* Date */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.05 }}
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: "0.78rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--tbe-warm-brown)",
              marginBottom: "1rem",
            }}
          >
            {formatDate(postData.date)}
          </motion.p>

          {/* Title — h1 for SEO */}
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="font-display"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              color: "var(--tbe-dark-brown)",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              marginBottom: "1.75rem",
            }}
          >
            {postData.title}
          </motion.h1>

          {/* Excerpt / standfirst */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.2 }}
            className="font-display italic"
            style={{
              fontSize: "1.25rem",
              color: "var(--tbe-warm-brown)",
              opacity: 0.82,
              lineHeight: 1.55,
              marginBottom: "2.5rem",
            }}
          >
            {postData.excerpt}
          </motion.p>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            style={{
              height: "1px",
              background: "rgba(47,35,35,0.18)",
              marginBottom: "2.5rem",
              transformOrigin: "left",
            }}
          />

          {/* Body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.25 }}
            className="blog-body"
            dangerouslySetInnerHTML={{ __html: postData.contentHtml }}
          />

          <BookingBox section={postData.slug} />

          {/* Author box */}
          <div
            style={{
              borderTop: "1px solid rgba(47,35,35,0.14)",
              paddingTop: "1.5rem",
              marginBottom: "1.5rem",
            }}
          >
            <p
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "0.85rem",
                color: "var(--tbe-dark-brown)",
                opacity: 0.7,
                lineHeight: 1.7,
              }}
            >
              <strong>About the author:</strong>{" "}
              <Link
                href="/about"
                style={{ color: "var(--tbe-warm-brown)", textUnderlineOffset: "3px" }}
              >
                Naina Agarwal
              </Link>{" "}
              is a mental health practitioner based in Hyderabad, offering online therapy and
              counselling across India. BA Psychology, St. Francis College for Women; MSc
              Psychology, Jain University.
            </p>
          </div>
        </article>

        <Footer />
      </div>
    </>
  );
}

// Slugs with dedicated page files take routing priority over this dynamic route.
// Exclude them here to avoid build conflicts.
const DEDICATED_SLUGS = [
  "why-you-cant-stop-overthinking-at-night",
  "am-i-burnt-out-or-just-tired",
  "does-your-course-teach-you-family-values",
  "family-pressure-and-identity",
  "why-do-i-get-attached-so-quickly",
  "parents-sacrifice-and-family-guilt",
  "why-do-i-keep-explaining-myself-to-my-parents",
  "questions-to-ask-yourself-before-marriage",
  "questions-to-ask-partner-before-marriage",
  "things-its-okay-to-want-in-marriage",
  "mental-health-and-marriage",
  "marriage-in-laws-family-boundaries",
  "arranged-marriage-family-approval",
  "good-wife-good-husband-expectations",
  "partner-or-family-fit-arranged-marriage",
  "i-dont-think-therapy-will-work-for-me",
  "how-to-tell-your-indian-parents-you-want-to-move-out",
  "log-kya-kahenge-therapy",
  "log-kya-kahenge-appearance",
  "log-kya-kahenge-drop-year",
];

export async function getStaticPaths() {
  const paths = getAllPostSlugs().filter(
    ({ params }) => !DEDICATED_SLUGS.includes(params.slug)
  );
  return {
    paths,
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  const postData = await getPostData(params.slug);
  return {
    props: { postData },
  };
}
