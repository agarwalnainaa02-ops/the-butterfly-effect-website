import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "../src/components/Navbar";
import Footer from "../src/components/Footer";
import StickyWhatsApp from "../src/components/StickyWhatsApp";
import JsonLd from "../src/components/JsonLd";
import { WA_URL, trackWhatsApp } from "../src/utils/booking";

const SITE_URL = "https://www.thebutterflyeffecttherapy.com";

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Online Therapy in India", item: `${SITE_URL}/online-therapy-india` },
  ],
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "The Butterfly Effect",
  description:
    "Online counselling in India with Naina Agarwal, Mental Health Practitioner. Working with anxiety, overthinking, relationships, burnout, and identity via video call.",
  url: `${SITE_URL}/online-therapy-india`,
  telephone: "+919989640090",
  email: "agarwalnainaa02@gmail.com",
  areaServed: { "@type": "Country", name: "India" },
  serviceType: [
    "Online Therapy",
    "Online Counselling",
    "Mental Health Support",
    "Anxiety Therapy",
    "Relationship Counselling",
    "Burnout Support",
  ],
  availableChannel: {
    "@type": "ServiceChannel",
    serviceType: "Online",
    serviceUrl: SITE_URL,
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.3, ease: "easeOut" } },
};

export default function OnlineTherapyIndia() {

  return (
    <>
      <Head>
        <title>Online Therapy in India | Naina Agarwal, Counsellor</title>
        <meta
          name="description"
          content="Online counselling in India with Naina Agarwal, Mental Health Practitioner. Video sessions for anxiety, overthinking, relationships, burnout and identity."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={`${SITE_URL}/online-therapy-india`} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Online Therapy in India | Naina Agarwal, Counsellor" />
        <meta
          property="og:description"
          content="Online counselling in India with Naina Agarwal, Mental Health Practitioner. Video sessions for anxiety, overthinking, relationships, burnout and identity."
        />
        <meta property="og:url" content={`${SITE_URL}/online-therapy-india`} />
        <meta
          property="og:image"
          content={`${SITE_URL}/api/og?title=Online+therapy+in+India&sub=Naina+Agarwal+%C2%B7+Mental+Health+Practitioner`}
        />

        {/* Twitter */}
        <meta name="twitter:title" content="Online Therapy in India | Naina Agarwal, Counsellor" />
        <meta
          name="twitter:description"
          content="Online counselling in India with Naina Agarwal, Mental Health Practitioner. Video sessions for anxiety, overthinking, relationships, burnout and identity."
        />
        <meta
          name="twitter:image"
          content={`${SITE_URL}/api/og?title=Online+therapy+in+India&sub=Naina+Agarwal+%C2%B7+Mental+Health+Practitioner`}
        />

        {/* JSON-LD */}
        <JsonLd data={breadcrumb} />
        <JsonLd data={pageSchema} />
      </Head>

      <div style={{ minHeight: "100svh", backgroundColor: "var(--tbe-cream)", overflowX: "hidden" }}>
        <Navbar visible={true} />

        <main id="main-content">
        {/* ── Hero ── */}
        <section
          className="relative pt-44 pb-24 px-6 md:px-12 overflow-hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(243,231,209,0) 0%, rgba(243,231,209,0.55) 100%)",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 65% 45% at 65% 30%, rgba(221,154,137,0.22), transparent 65%)",
            }}
          />
          <motion.div
            className="relative max-w-4xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.18 } } }}
          >
            <motion.p variants={fadeUp} className="eyebrow mb-7">
              Online counselling
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-display"
              style={{
                fontSize: "clamp(2.2rem, 5.5vw, 4.2rem)",
                color: "var(--tbe-dark-brown)",
                letterSpacing: "-0.02em",
                lineHeight: 1.08,
                marginBottom: "1.5rem",
                wordBreak: "break-word",
              }}
            >
              Online therapy in India
            </motion.h1>
            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "clamp(1.1rem, 2.2vw, 1.35rem)",
                color: "var(--tbe-dark-brown)",
                opacity: 0.78,
                maxWidth: "38rem",
                lineHeight: 1.7,
              }}
            >
              Wherever you are in India, online therapy and counselling is available —
              without a waiting room, a commute, or the particular anxiety of being seen
              walking into a clinic. Just a video call, and a space to actually talk.
            </motion.p>
          </motion.div>
        </section>

        <div
          className="max-w-3xl mx-auto px-6 md:px-12"
          style={{ paddingBottom: "6rem" }}
        >
          {/* ── Divider ── */}
          <div
            className="mb-20"
            style={{ height: "1px", background: "rgba(47,35,35,0.14)" }}
          />

          {/* ── Section 1: Who this is for ── */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
            className="mb-20 md:mb-28"
          >
            <motion.p variants={fadeUp} className="eyebrow mb-6">
              Who this is for
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display mb-8"
              style={{
                fontSize: "clamp(1.7rem, 3.6vw, 2.6rem)",
                color: "var(--tbe-dark-wine)",
                letterSpacing: "-0.015em",
                lineHeight: 1.15,
              }}
            >
              You don't have to be in crisis to reach out
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="space-y-6"
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                color: "var(--tbe-dark-brown)",
                opacity: 0.88,
                lineHeight: 1.8,
              }}
            >
              <p>
                Most people who reach out aren't at rock bottom. They're people who
                have been sitting with something — for months, sometimes years — and
                decided it was time to stop doing that alone. The overthinking that
                won't quiet. The anxiety that shows up before it has any right to. A
                pattern in relationships that keeps repeating. A version of yourself
                you can't quite reach.
              </p>
              <p>
                Online therapy in India works particularly well for people who are
                functioning — going to work, maintaining relationships, keeping things
                going — but carrying more than they let on. For people who have tried to
                logic their way through it. For people who know something needs to shift
                but aren't sure where to start.
              </p>
              <p>
                It also works for people in cities where English-speaking mental health
                professionals aren't easy to find — or for people who simply prefer
                the privacy of their own space.
              </p>
            </motion.div>
          </motion.section>

          {/* ── Section 2: What we work on ── */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
            className="mb-20 md:mb-28"
          >
            <motion.p variants={fadeUp} className="eyebrow mb-6">
              Areas of work
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display mb-8"
              style={{
                fontSize: "clamp(1.7rem, 3.6vw, 2.6rem)",
                color: "var(--tbe-dark-wine)",
                letterSpacing: "-0.015em",
                lineHeight: 1.15,
              }}
            >
              The things people carry
              <em style={{ color: "var(--tbe-warm-brown)" }}> but don't always name</em>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="space-y-6"
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                color: "var(--tbe-dark-brown)",
                opacity: 0.88,
                lineHeight: 1.8,
              }}
            >
              <p>
                Anxiety — including the kind that lives underneath productivity and
                high functioning. The overthinking that colonises the hour before
                sleep. The physical tension that never fully releases.
              </p>
              <p>
                Relationship patterns — anxious attachment, the same dynamic with
                different people, the difficulty of being close without losing yourself.
                Family relationships, not just romantic ones.
              </p>
              <p>
                Burnout and the exhaustion that doesn't respond to rest. Work stress,
                but also the beliefs about worth and productivity that made it so hard
                to stop before the collapse.
              </p>
              <p>
                Identity — who you are outside of what you achieve, who you love, and
                what you're supposed to be. The pressure of being the person everyone
                else has decided you are. The quiet work of finding out.
              </p>
              <p>
                Self-worth. People pleasing. Emotional numbness. The patterns that
                don't have a name yet but have been there long enough that they feel
                like personality rather than history.
              </p>
            </motion.div>
          </motion.section>

          {/* ── Section 3: How online therapy works ── */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
            className="mb-20 md:mb-28"
          >
            <motion.p variants={fadeUp} className="eyebrow mb-6">
              How it works
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display mb-8"
              style={{
                fontSize: "clamp(1.7rem, 3.6vw, 2.6rem)",
                color: "var(--tbe-dark-wine)",
                letterSpacing: "-0.015em",
                lineHeight: 1.15,
              }}
            >
              A video call and a quiet hour
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="space-y-6"
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                color: "var(--tbe-dark-brown)",
                opacity: 0.88,
                lineHeight: 1.8,
              }}
            >
              <p>
                Sessions are 50–60 minutes, held via video call. All you need is a space
                where you won't be overheard and a reasonably stable internet connection.
                A phone works. A laptop works. The location is yours.
              </p>
              <p>
                My approach is eclectic. I draw on CBT, DBT, ACT and IFS-informed work,
                and I keep learning so I can support the people I work with better.
                The frame is always person-centred — the work follows what you bring,
                not a predetermined structure. Some sessions are more exploratory.
                Some are more focused. Most are somewhere in between.
              </p>
              <p>
                Sessions happen over video, from wherever you have a private space.
                It removes several real barriers: travel time, physical accessibility,
                the visibility of entering a mental health clinic.
              </p>
              <p>
                Booking is via WhatsApp or email. After your message, I&rsquo;ll share a
                short intake form, and we&rsquo;ll find a time.
              </p>
              <ul
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "clamp(1rem, 2vw, 1.15rem)",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.88,
                  lineHeight: 1.8,
                  listStyle: "disc",
                  paddingLeft: "1.4rem",
                  marginTop: "1rem",
                }}
              >
                <li><strong>Languages:</strong> Hindi and English</li>
                <li>
                  <strong>Fees:</strong> Starting at &#8377;1,000 per session (
                  <Link
                    href="/fees-and-booking"
                    style={{ color: "var(--tbe-warm-brown)", textUnderlineOffset: "3px" }}
                  >
                    see fees and booking
                  </Link>
                  )
                </li>
                <li><strong>First step:</strong> A free 15-minute discovery call</li>
              </ul>
            </motion.div>
          </motion.section>

          {/* ── Divider ── */}
          <div
            className="mb-20"
            style={{ height: "1px", background: "rgba(47,35,35,0.14)" }}
          />

          {/* ── CTA ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3 }}
            className="text-center"
          >
            <p className="eyebrow mb-6">Begin</p>
            <h2
              className="font-display mb-8"
              style={{
                fontSize: "clamp(1.6rem, 3.4vw, 2.4rem)",
                color: "var(--tbe-dark-wine)",
                letterSpacing: "-0.015em",
                lineHeight: 1.2,
              }}
            >
              You don't need the perfect words first.
            </h2>
            <p
              className="mb-10 text-lg"
              style={{
                fontFamily: "'EB Garamond', serif",
                color: "var(--tbe-dark-brown)",
                opacity: 0.75,
                maxWidth: "32rem",
                margin: "0 auto 2.5rem",
              }}
            >
              Read more:{" "}
              <Link
                href="/how-i-work"
                style={{ color: "var(--tbe-warm-brown)", textUnderlineOffset: "4px" }}
              >
                how I work
              </Link>
              {" "}and{" "}
              <Link
                href="/fees-and-booking"
                style={{ color: "var(--tbe-warm-brown)", textUnderlineOffset: "4px" }}
              >
                fees and booking
              </Link>
              .
            </p>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsApp("online_therapy_india")}
              className="btn-primary"
              style={{ textDecoration: "none" }}
            >
              Begin a Conversation&nbsp;→
            </a>
            <p className="text-sm mt-3" style={{ fontFamily: "'EB Garamond', serif", color: "var(--tbe-dark-brown)", opacity: 0.75, letterSpacing: "0.03em" }}>
              No pressure. Just a message to begin.
            </p>
            <p
              className="font-hand text-2xl mt-10"
              style={{ color: "var(--tbe-warm-brown)", opacity: 0.78 }}
            >
              available across India, online.
            </p>
          </motion.div>
        </div>
        </main>

        <Footer />
        <StickyWhatsApp />
      </div>
    </>
  );
}

export async function getStaticProps() {
  return { props: {} };
}
