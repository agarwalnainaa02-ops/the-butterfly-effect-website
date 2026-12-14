import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "../../src/components/Navbar";
import Footer from "../../src/components/Footer";
import JsonLd from "../../src/components/JsonLd";
import { WA_URL, trackWhatsApp } from "../../src/utils/booking";

const SITE_URL = "https://www.thebutterflyeffecttherapy.com";
const POST_URL = `${SITE_URL}/blog/log-kya-kahenge-drop-year`;

const blogPostingSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline:
    "What to Ask Yourself When You Fail an Exam or Take a Drop Year",
  description:
    "Failing an examination or taking a drop year in an Indian family comes with its own weight. Eight questions to sit with before you decide what it means about you.",
  datePublished: "2026-12-08",
  url: POST_URL,
  mainEntityOfPage: { "@type": "WebPage", "@id": POST_URL },
  author: {
    "@type": "Person",
    name: "Naina Agarwal",
    url: `${SITE_URL}/about`,
  },
  publisher: {
    "@type": "Organization",
    name: "The Butterfly Effect",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.svg` },
  },
  inLanguage: "en-IN",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: `${SITE_URL}/blog`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "What to Ask Yourself When You Fail an Exam or Take a Drop Year",
      item: POST_URL,
    },
  ],
};

export default function LogKyaKahengeDropYear() {
  return (
    <>
      <Head>
        <title>
          Log Kya Kahenge? Questions to Ask After an Academic Setback
        </title>
        <meta
          name="description"
          content="Failing an examination or taking a drop year in an Indian family comes with its own weight. Eight questions to sit with before you decide what it means about you."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={POST_URL} />

        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Log Kya Kahenge? Questions to Ask After an Academic Setback"
        />
        <meta
          property="og:description"
          content="Failing an examination or taking a drop year in an Indian family comes with its own weight. Eight questions to sit with before you decide what it means about you."
        />
        <meta property="og:url" content={POST_URL} />
        <meta property="article:published_time" content="2026-12-08" />
        <meta property="article:author" content="Naina Agarwal" />
        <meta
          property="og:image"
          content={`${SITE_URL}/api/og?title=Log+Kya+Kahenge%3F+Drop+Year`}
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Log Kya Kahenge? Questions to Ask After an Academic Setback"
        />
        <meta
          name="twitter:description"
          content="Failing an examination or taking a drop year in an Indian family comes with its own weight. Eight questions to sit with before you decide what it means about you."
        />
        <meta
          name="twitter:image"
          content={`${SITE_URL}/api/og?title=Log+Kya+Kahenge%3F+Drop+Year`}
        />

        <JsonLd data={blogPostingSchema} />
        <JsonLd data={breadcrumbSchema} />
      </Head>

      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--tbe-cream)",
          overflowX: "hidden",
        }}
      >
        <Navbar visible={true} />

        <main id="main-content">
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
                &larr; All Posts
              </Link>
            </motion.div>

            {/* Series tag */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.05 }}
              className="mb-4"
            >
              <Link
                href="/blog/topics/log-kya-kahenge"
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "0.75rem",
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  color: "var(--tbe-warm-brown)",
                  opacity: 0.72,
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(112,36,34,0.3)",
                  paddingBottom: "1px",
                }}
              >
                Series: Log kya kahenge?
              </Link>
            </motion.div>

            {/* Date */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1 }}
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "0.78rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--tbe-warm-brown)",
                marginBottom: "1rem",
              }}
            >
              8 December 2026
            </motion.p>

            {/* H1 */}
            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="font-display"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.2rem)",
                color: "var(--tbe-dark-brown)",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                marginBottom: "1rem",
              }}
            >
              What to ask yourself when everyone around you is asking,
              &ldquo;Log kya kahenge?&rdquo; &mdash; when you fail or take a
              drop year.
            </motion.h1>

            {/* Byline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.35 }}
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "0.82rem",
                letterSpacing: "0.18em",
                color: "var(--tbe-warm-brown)",
                marginBottom: "2.5rem",
              }}
            >
              By Naina Agarwal &middot; Published 8 December 2026
            </motion.p>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.5 }}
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
              transition={{ duration: 1.2, delay: 0.55 }}
              className="blog-body"
            >
              <p>
                I think one of the strangest things about academic failure is
                how quickly it stops being about academics.
              </p>
              <p>
                You could have spent months preparing for an examination,
                written it, waited for the results and then found out that you
                didn&rsquo;t get the outcome you wanted. Maybe you missed the
                cut-off. Maybe you didn&rsquo;t get into the university you had
                been preparing for. Maybe you failed a year, or realised that
                you need to repeat an entrance examination.
              </p>
              <p>
                And suddenly, the conversation isn&rsquo;t just about what
                happened.
              </p>
              <p>It&rsquo;s about what you&rsquo;re going to do with your life.</p>
              <p>
                There are questions about your preparation, your future, your
                friends who have already secured admissions, and whether
                you&rsquo;re going to take another attempt. There are
                comparisons with cousins, neighbours and the child of your
                parents&rsquo; friends who apparently cleared the same
                examination without breaking a sweat.
              </p>
              <p>
                We underestimate how much of the distress surrounding academic
                setbacks comes from everything that gets attached to them.
              </p>
              <p>
                In many Indian families, education is not just viewed as an
                individual pursuit. It can represent financial security, family
                aspirations, social mobility and, sometimes, the sacrifices
                parents believe they have made for their children.
              </p>
              <p>
                So when something doesn&rsquo;t work out, it can feel as though
                you&rsquo;re disappointing more people than just yourself.
              </p>
              <p>
                A study conducted among 570 adolescents preparing for
                competitive entrance examinations in Udupi, Karnataka, found
                high academic stress and perceived parental academic pressure
                among the participants. The researchers also identified
                examination anxiety and concerns around general well-being. It
                is a study from one district, not a representation of every
                Indian student, but it does give us some insight into the
                pressures surrounding competitive examinations in our context
                (Pienyu et al., 2024).
              </p>
              <p>
                Perhaps this is why we need to have a slightly different
                conversation about failure.
              </p>
              <p>
                Not one that tells you marks don&rsquo;t matter, because they
                sometimes determine very real opportunities. But one that
                doesn&rsquo;t treat an academic outcome as a complete
                assessment of your intelligence, potential or ability to build
                a meaningful life.
              </p>
              <p>
                If you&rsquo;re currently dealing with a result you didn&rsquo;t
                want, or trying to decide whether another year of preparation is
                worth it, here are a few things worth examining.
              </p>

              <h2>
                1. When did my academic performance become a measure of my
                worth?
              </h2>

              <p>
                There&rsquo;s a difference between being disappointed with your
                performance and being disappointed with yourself as a person.
              </p>
              <p>
                The first allows you to recognise that something didn&rsquo;t
                go the way you hoped. The second can make you question your
                intelligence, your capabilities and even whether you&rsquo;re
                deserving of good things.
              </p>
              <p>
                When academic achievement becomes closely tied to self-worth, a
                disappointing result can feel like evidence of a personal
                inadequacy rather than an outcome that needs to be understood.
              </p>
              <p>
                Research by Neff, Hsieh and Dejitterat (2005) explored the
                relationship between self-compassion, achievement goals and
                coping with academic failure. Their findings highlight the
                importance of how we respond to ourselves when we don&rsquo;t
                meet our own expectations.
              </p>
              <p>
                Self-compassion doesn&rsquo;t mean pretending that the result
                doesn&rsquo;t matter or avoiding responsibility. It means being
                able to acknowledge a difficult experience without adding
                unnecessary self-criticism to it.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.65 }}
            >
              <ul
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "clamp(1rem, 2vw, 1.15rem)",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.88,
                  lineHeight: 1.85,
                  listStyle: "disc",
                  paddingLeft: "1.4rem",
                  marginTop: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                <li>
                  Have I started treating my academic performance as evidence of
                  how intelligent, capable or deserving I am?
                </li>
                <li>
                  If I am not doing particularly well academically right now,
                  what am I assuming that says about me?
                </li>
                <li>
                  Can I acknowledge that I performed below my expectations
                  without turning that into a judgement about my entire
                  identity?
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.68 }}
              className="blog-body"
            >
              <p>
                A result can tell you something about how you performed in a
                particular situation. It cannot tell you everything about what
                you are capable of.
              </p>

              <h2>
                2. Am I upset about failing, or am I struggling with the
                possibility of disappointing people?
              </h2>

              <p>
                Sometimes, the most difficult part of receiving a disappointing
                result isn&rsquo;t the result itself. It&rsquo;s having to tell
                your parents.
              </p>
              <p>
                It&rsquo;s anticipating the questions, the silence, the
                comparisons, the disappointment or the possibility that someone
                will bring it up at every family gathering for the next six
                months.
              </p>
              <p>
                There is a difference between feeling guilty about something you
                could have done differently and feeling ashamed of who you are
                because you didn&rsquo;t meet someone&rsquo;s expectations.
              </p>
              <p>
                Guilt can help us reflect on our actions. Shame tends to make
                the experience feel like a judgement of the entire self.
              </p>
              <p>
                When those two experiences become tangled, you may find yourself
                apologising for a result as though you&rsquo;ve done something
                morally wrong.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.7 }}
            >
              <ul
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "clamp(1rem, 2vw, 1.15rem)",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.88,
                  lineHeight: 1.85,
                  listStyle: "disc",
                  paddingLeft: "1.4rem",
                  marginTop: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                <li>
                  Am I disappointed with my result, or am I more afraid of how
                  my parents, relatives or friends will perceive me?
                </li>
                <li>
                  Whose disappointment am I carrying, and have I assumed
                  responsibility for feelings that belong to other people?
                </li>
                <li>
                  Am I calling myself a failure because I believe I have failed,
                  or because I am anticipating that someone else will call me
                  one?
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.72 }}
              className="blog-body"
            >
              <p>
                You can take responsibility for your decisions without making
                yourself responsible for everyone&rsquo;s expectations. And you
                can disappoint someone without becoming a disappointment as a
                person.
              </p>

              <h2>
                3. Do I actually want another attempt, or do I just want to undo
                what happened?
              </h2>

              <p>
                Taking another attempt can be a perfectly reasonable decision.
                But it&rsquo;s worth understanding what is motivating it.
              </p>
              <p>
                Sometimes, we genuinely want to pursue the same course,
                university or career. Other times, we become so attached to
                correcting a previous outcome that we don&rsquo;t give ourselves
                the opportunity to consider whether we still want the same thing.
              </p>
              <p>
                There is a difference between working towards a goal because it
                matters to you and working towards it because you cannot tolerate
                the idea of having failed.
              </p>
              <p>
                Neither motivation makes you a bad person. But they can lead to
                very different experiences of preparing for another year.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.74 }}
            >
              <ul
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "clamp(1rem, 2vw, 1.15rem)",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.88,
                  lineHeight: 1.85,
                  listStyle: "disc",
                  paddingLeft: "1.4rem",
                  marginTop: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                <li>
                  If I had no one to prove anything to, would I still want to
                  prepare for this examination again?
                </li>
                <li>
                  Am I interested in the course and career that this examination
                  leads to, or am I attached to the idea of finally getting the
                  result I wanted?
                </li>
                <li>
                  If I were not trying to undo last year&rsquo;s result, what
                  other options would I be willing to consider?
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.76 }}
              className="blog-body"
            >
              <p>
                A repeat attempt isn&rsquo;t automatically an act of resilience,
                just as choosing a different path isn&rsquo;t automatically
                giving up. What matters is whether the decision is aligned with
                what you actually want and what is realistically possible.
              </p>

              <h2>
                4. What am I making my friends&rsquo; progress mean about my
                own life?
              </h2>

              <p>
                This one can be particularly difficult when everyone around you
                seems to be moving forward.
              </p>
              <p>
                Your friends are starting university, moving into hostels,
                attending orientations, making new friends and posting pictures
                of their new lives. Meanwhile, you&rsquo;re preparing for
                another attempt, attending coaching classes or trying to figure
                out what comes next.
              </p>
              <p>
                Social comparison can make it difficult to evaluate our own
                circumstances independently. We begin using other people&rsquo;s
                milestones as a measure of our own progress.
              </p>
              <p>
                And social media makes this even easier. You&rsquo;re often
                comparing your everyday experience, including the parts that
                feel uncertain and unremarkable, with carefully selected updates
                from someone else&rsquo;s life.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.78 }}
            >
              <ul
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "clamp(1rem, 2vw, 1.15rem)",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.88,
                  lineHeight: 1.85,
                  listStyle: "disc",
                  paddingLeft: "1.4rem",
                  marginTop: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                <li>
                  Would I feel differently about my current situation if I
                  weren&rsquo;t constantly seeing updates about what everyone
                  else is doing?
                </li>
                <li>
                  Am I comparing my actual day-to-day experience with the
                  version of someone else&rsquo;s life that I get to see?
                </li>
                <li>
                  Have I started treating a difference in timelines as evidence
                  that someone is doing better at life than I am?
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8 }}
              className="blog-body"
            >
              <p>
                Someone else getting into their preferred university doesn&rsquo;t
                mean you&rsquo;ve lost your opportunity to build a meaningful
                future.
              </p>
              <p>Your lives are not competing for a single admission seat.</p>

              <h2>
                5. Am I making a decision based on what I need, or on what will
                make me look less like a failure?
              </h2>

              <p>
                Sometimes, we reject perfectly reasonable alternatives because
                we are worried about how they will be perceived.
              </p>
              <p>
                You might not want to consider a different university because
                you think people will assume you couldn&rsquo;t get into a
                better one. You might avoid changing courses because you&rsquo;ve
                already told everyone what you intend to study. You might
                continue preparing for an examination because explaining a
                change of direction feels more uncomfortable than spending
                another year doing something you&rsquo;re no longer sure about.
              </p>
              <p>
                This is where the fear of judgement can quietly start
                influencing major life decisions.
              </p>
              <p>
                It&rsquo;s worth remembering that you are the person who will
                have to live with the consequences of the decision, not the
                relatives who might have an opinion about it.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.82 }}
            >
              <ul
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "clamp(1rem, 2vw, 1.15rem)",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.88,
                  lineHeight: 1.85,
                  listStyle: "disc",
                  paddingLeft: "1.4rem",
                  marginTop: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                <li>
                  Am I rejecting an option because it genuinely doesn&rsquo;t
                  align with my interests, or because I am worried about how it
                  will look to other people?
                </li>
                <li>
                  Would I consider this path if I didn&rsquo;t have to announce
                  or justify my decision to anyone?
                </li>
                <li>
                  Am I choosing what is most suitable for me, or what is easiest
                  to defend in a family conversation?
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.84 }}
              className="blog-body"
            >
              <p>
                You don&rsquo;t have to choose a path simply because it makes
                for a more impressive answer when someone asks what you&rsquo;re
                doing with your life.
              </p>

              <h2>
                6. Have I understood what went wrong, or have I just decided
                that I didn&rsquo;t work hard enough?
              </h2>

              <p>
                When something doesn&rsquo;t work out, it&rsquo;s easy to
                reduce the explanation to one sentence: I didn&rsquo;t work
                hard enough.
              </p>
              <p>
                But academic performance is influenced by several factors.
                Preparation, access to resources, sleep, physical health,
                concentration, test anxiety, learning difficulties, family
                circumstances and the kind of support available to you can all
                affect how you perform.
              </p>
              <p>
                This doesn&rsquo;t mean that effort is irrelevant. It means
                that effort is not the only variable worth examining.
              </p>
              <p>
                A systematic review by Johnson et al. (2017), which examined
                resilience to emotional distress following failure, mistakes and
                errors, identified higher self-esteem, a more positive
                attributional style and lower socially prescribed perfectionism
                among the factors with the strongest evidence.
              </p>
              <p>
                Socially prescribed perfectionism refers to the feeling that
                other people expect you to be perfect, and that their approval
                depends on meeting those expectations.
              </p>
              <p>
                I find this particularly relevant in a context where academic
                performance can feel like a family matter, and where the fear of
                disappointing others can become almost as distressing as the
                result itself.
              </p>
              <p>
                If you are considering another attempt, understanding what
                happened is more useful than simply promising yourself that you
                will work harder.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.86 }}
            >
              <ul
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "clamp(1rem, 2vw, 1.15rem)",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.88,
                  lineHeight: 1.85,
                  listStyle: "disc",
                  paddingLeft: "1.4rem",
                  marginTop: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                <li>
                  What were the specific difficulties I experienced during
                  preparation, rather than simply labelling myself as
                  undisciplined?
                </li>
                <li>
                  Were there factors affecting my concentration, motivation,
                  mental health or access to support that I haven&rsquo;t
                  considered?
                </li>
                <li>
                  If I were to attempt this again, what would I need to do
                  differently, and what kind of support would make that
                  possible?
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.88 }}
              className="blog-body"
            >
              <p>
                You deserve an honest assessment of what went wrong, not an
                endless exercise in blaming yourself.
              </p>

              <h2>7. What does a realistic drop year look like for me?</h2>

              <p>
                A drop year can easily become an exercise in trying to make up
                for lost time.
              </p>
              <p>
                You might begin with an extremely ambitious timetable, plan to
                study for ten or twelve hours every day, cut down on social
                activities and promise yourself that you won&rsquo;t waste a
                single day.
              </p>
              <p>
                And then, when you inevitably have an unproductive day, you feel
                as though you&rsquo;re already falling behind.
              </p>
              <p>
                The problem with planning for a year as though you will be a
                perfectly motivated and productive person every single day is
                that you&rsquo;re not planning for an actual human being.
              </p>
              <p>
                A study by Parker et al. (2015), which followed young people in
                Finland and Australia, offers a useful but more nuanced
                perspective. In Finland, students who planned to take a gap year
                did not differ from those entering university directly in the
                psychological and attainment outcomes measured. In Australia,
                gap-year students showed similar outcomes on several
                psychological measures, but were more likely to drop out of
                university later.
              </p>
              <p>
                These findings don&rsquo;t tell us whether taking a drop year
                for a competitive entrance examination in India is beneficial or
                harmful. The study looked at different post-school pathways in
                two countries, and its findings shouldn&rsquo;t be directly
                applied to the Indian entrance-exam context.
              </p>
              <p>
                If you&rsquo;re planning to take another year, the question
                isn&rsquo;t just how much you can study. It&rsquo;s also how
                you can make the year sustainable.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.9 }}
            >
              <ul
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "clamp(1rem, 2vw, 1.15rem)",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.88,
                  lineHeight: 1.85,
                  listStyle: "disc",
                  paddingLeft: "1.4rem",
                  marginTop: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                <li>
                  Am I creating a plan that I can realistically follow, or one
                  that assumes I will be motivated and productive every single
                  day?
                </li>
                <li>
                  What will I do to maintain my physical health, relationships
                  and emotional well-being during this year?
                </li>
                <li>
                  What will tell me that my preparation is progressing, apart
                  from the final examination result?
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.92 }}
              className="blog-body"
            >
              <p>A drop year deserves a plan, but it also deserves room for being human.</p>

              <h2>
                8. If this particular academic path doesn&rsquo;t work out,
                what else could a meaningful future look like?
              </h2>

              <p>
                Sometimes, we become so attached to one particular route that we
                struggle to imagine a future outside it.
              </p>
              <p>
                You might have spent years preparing for a specific examination,
                imagined yourself studying at a particular university or built
                your entire idea of adulthood around a particular career.
              </p>
              <p>
                So when that path becomes uncertain, it can feel as though your
                entire future is uncertain too.
              </p>
              <p>
                But there is a difference between wanting a particular outcome
                and believing that it is the only possible way to have a
                meaningful life.
              </p>
              <p>
                Changing direction doesn&rsquo;t erase the interests, skills,
                values or experiences you&rsquo;ve developed along the way.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.94 }}
            >
              <ul
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "clamp(1rem, 2vw, 1.15rem)",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.88,
                  lineHeight: 1.85,
                  listStyle: "disc",
                  paddingLeft: "1.4rem",
                  marginTop: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                <li>
                  What is it about this particular career or institution that I
                  am so attached to?
                </li>
                <li>
                  If I couldn&rsquo;t pursue this exact path, what other options
                  might allow me to work towards some of the same interests or
                  values?
                </li>
                <li>
                  Have I mistaken changing direction for losing everything I have
                  worked towards?
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.96 }}
              className="blog-body"
            >
              <p>
                You are allowed to grieve a future you had imagined for
                yourself. You&rsquo;re also allowed to build a different one.
              </p>

              <h2>A final thought</h2>

              <p>
                We are often taught how to prepare for success, but very rarely
                how to respond when things don&rsquo;t work out.
              </p>
              <p>
                We learn how to set academic goals, make timetables, choose
                coaching institutes and prepare for examinations. But what
                happens when the result doesn&rsquo;t match the effort? What
                happens when the plan needs to change? What happens when you
                have to tell people that you need another year?
              </p>
              <p>
                I don&rsquo;t think the answer is to romanticise failure or
                pretend that everything happens for a reason.
              </p>
              <p>
                Sometimes, failing an examination is genuinely disappointing.
                Sometimes, taking another year is financially difficult.
                Sometimes, you have to reconsider a career you were very
                attached to. And sometimes, you need to grieve the future you
                thought you were going to have.
              </p>
              <p>
                But none of these experiences requires you to reduce yourself to
                the worst academic outcome you&rsquo;ve had.
              </p>
              <p>
                You can be someone who failed an examination and someone who is
                capable of doing meaningful work. You can be someone who took a
                drop year and someone who is making thoughtful decisions about
                their future. You can change your course, repeat a year or take
                a different route without having to treat your life as a failed
                attempt.
              </p>
              <p>Maybe the question isn&rsquo;t whether you are falling behind.</p>
              <p>
                Maybe it&rsquo;s whether the life you&rsquo;re trying so hard
                to catch up with is even one you still want.
              </p>
              <p>
                And if you&rsquo;re finding it difficult to work through the
                pressure, shame or uncertainty surrounding your academic journey,
                you don&rsquo;t have to figure it all out by yourself. You can{" "}
                <Link
                  href="/"
                  style={{ color: "var(--tbe-warm-brown)", textUnderlineOffset: "3px" }}
                >
                  reach out to me to explore your options
                </Link>
                .
              </p>
            </motion.div>

            {/* Crisis note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.98 }}
            >
              <div
                style={{
                  borderLeft: "3px solid rgba(112,36,34,0.35)",
                  paddingLeft: "1rem",
                  marginTop: "2rem",
                  marginBottom: "2rem",
                }}
              >
                <p
                  style={{
                    fontFamily: "'EB Garamond', serif",
                    fontSize: "clamp(0.95rem, 2vw, 1.08rem)",
                    color: "var(--tbe-dark-brown)",
                    lineHeight: 1.8,
                    margin: 0,
                  }}
                >
                  If a result has left you feeling like you don&rsquo;t want to
                  be alive, please don&rsquo;t sit with that feeling alone. You
                  can call{" "}
                  <strong>Tele-MANAS on 14416</strong> for free, round-the-clock
                  mental health support. If you are in immediate danger or need
                  emergency assistance, call <strong>112</strong>. You deserve
                  support beyond the outcome of an examination.
                </p>
              </div>
            </motion.div>

            {/* Scope / safety note */}
            <div className="mt-6">
              <p
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "0.88rem",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.72,
                  lineHeight: 1.7,
                  fontStyle: "italic",
                }}
              >
                I work with concerns within my scope of practice. If you need a
                different level of support, I&rsquo;ll help you explore
                appropriate options.
              </p>
            </div>

            {/* Book a Session */}
            <div className="mt-10 mb-12">
              <ul
                className="blog-body mb-6 pl-0"
                style={{
                  listStyle: "disc",
                  paddingLeft: "1.4rem",
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "clamp(1rem, 2vw, 1.1rem)",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.88,
                  lineHeight: 1.8,
                }}
              >
                <li>
                  <strong>Format:</strong> Online video sessions
                </li>
                <li>
                  <strong>Availability:</strong> Across India
                </li>
                <li>
                  <strong>Languages:</strong> Hindi and English
                </li>
                <li>
                  <strong>Fees:</strong> Starting at &#8377;1,000 per session
                </li>
                <li>
                  <strong>First step:</strong> A free 15-minute introductory
                  call
                </li>
              </ul>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp("blog-log-kya-kahenge-drop-year")}
                className="btn-primary"
                style={{ textDecoration: "none" }}
              >
                Book a Session &rarr;
              </a>
              <p
                className="text-sm mt-3"
                style={{
                  fontFamily: "'EB Garamond', serif",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.55,
                  letterSpacing: "0.03em",
                }}
              >
                No pressure. Just a message to begin.
              </p>
            </div>

            {/* References */}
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
                  fontSize: "0.8rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--tbe-warm-brown)",
                  marginBottom: "0.75rem",
                }}
              >
                References
              </p>
              <ol
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "0.88rem",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.72,
                  lineHeight: 1.75,
                  paddingLeft: "1.2rem",
                  margin: 0,
                }}
              >
                <li style={{ marginBottom: "0.5rem" }}>
                  Pienyu, K., Margaret, B., &amp; D&rsquo;Souza, A. (2024).
                  Academic stress, perceived parental pressure, and anxiety
                  related to competitive entrance examinations and the general
                  well-being among adolescents &ndash; A cross-sectional survey
                  from Karnataka, India.{" "}
                  <em>Journal of Education and Health Promotion</em>, 13, 474.{" "}
                  <a
                    href="https://doi.org/10.4103/jehp.jehp_2094_23"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--tbe-warm-brown)" }}
                  >
                    https://doi.org/10.4103/jehp.jehp_2094_23
                  </a>
                </li>
                <li style={{ marginBottom: "0.5rem" }}>
                  Neff, K. D., Hsieh, Y. P., &amp; Dejitterat, K. (2005).
                  Self-compassion, achievement goals, and coping with academic
                  failure.{" "}
                  <em>Self and Identity</em>, 4(3), 263&ndash;287.{" "}
                  <a
                    href="https://doi.org/10.1080/13576500444000317"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--tbe-warm-brown)" }}
                  >
                    https://doi.org/10.1080/13576500444000317
                  </a>
                </li>
                <li style={{ marginBottom: "0.5rem" }}>
                  Johnson, J., Panagioti, M., Bass, J., Ramsey, L., &amp;
                  Harrison, R. (2017). Resilience to emotional distress in
                  response to failure, error or mistakes: A systematic review.{" "}
                  <em>Clinical Psychology Review</em>, 52, 19&ndash;42.{" "}
                  <a
                    href="https://doi.org/10.1016/j.cpr.2016.11.007"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--tbe-warm-brown)" }}
                  >
                    https://doi.org/10.1016/j.cpr.2016.11.007
                  </a>
                </li>
                <li style={{ marginBottom: "0.5rem" }}>
                  Parker, P. D., Thoemmes, F., Duineveld, J. J., &amp;
                  Salmela-Aro, K. (2015). I wish I had (not) taken a gap-year?
                  The psychological and attainment outcomes of different
                  post-school pathways.{" "}
                  <em>Developmental Psychology</em>, 51(3), 323&ndash;333.{" "}
                  <a
                    href="https://doi.org/10.1037/a0038667"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--tbe-warm-brown)" }}
                  >
                    https://doi.org/10.1037/a0038667
                  </a>
                </li>
              </ol>
            </div>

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
                is a mental health practitioner based in Hyderabad, offering
                online therapy and counselling across India. BA Psychology,
                St. Francis College for Women; MSc Psychology, Jain University.
              </p>
            </div>
          </article>

          {/* Disclaimer */}
          <div className="max-w-2xl mx-auto px-6 md:px-8 pb-12">
            <p
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "0.82rem",
                color: "var(--tbe-dark-brown)",
                opacity: 0.45,
                fontStyle: "italic",
                letterSpacing: "0.01em",
              }}
            >
              This article is intended for reflection and psychoeducation. It is
              not a substitute for individual psychological assessment, diagnosis
              or therapy.
            </p>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export async function getStaticProps() {
  return { props: {} };
}
