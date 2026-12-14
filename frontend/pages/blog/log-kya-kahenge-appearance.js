import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "../../src/components/Navbar";
import Footer from "../../src/components/Footer";
import JsonLd from "../../src/components/JsonLd";
import { WA_URL, trackWhatsApp } from "../../src/utils/booking";

const SITE_URL = "https://www.thebutterflyeffecttherapy.com";
const POST_URL = `${SITE_URL}/blog/log-kya-kahenge-appearance`;

const blogPostingSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline:
    "What to Ask Yourself When People Have Opinions About Your Appearance",
  description:
    "When your family has opinions about your tattoo, piercing or haircut, here are eight questions worth sitting with before you decide what their opinion is worth.",
  datePublished: "2026-12-01",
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
    { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
    {
      "@type": "ListItem",
      position: 3,
      name: "What to Ask Yourself When People Have Opinions About Your Appearance",
      item: POST_URL,
    },
  ],
};

export default function LogKyaKahengeAppearance() {
  return (
    <>
      <Head>
        <title>What to Ask Yourself When People Judge Your Appearance</title>
        <meta
          name="description"
          content="When your family has opinions about your tattoo, piercing or haircut, here are eight questions worth sitting with before you decide what their opinion is worth."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={POST_URL} />

        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="What to Ask Yourself When People Judge Your Appearance"
        />
        <meta
          property="og:description"
          content="When your family has opinions about your tattoo, piercing or haircut, here are eight questions worth sitting with before you decide what their opinion is worth."
        />
        <meta property="og:url" content={POST_URL} />
        <meta property="article:published_time" content="2026-12-01" />
        <meta property="article:author" content="Naina Agarwal" />
        <meta
          property="og:image"
          content={`${SITE_URL}/api/og?title=Log+Kya+Kahenge%3F+Appearance`}
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="What to Ask Yourself When People Judge Your Appearance"
        />
        <meta
          name="twitter:description"
          content="When your family has opinions about your tattoo, piercing or haircut, here are eight questions worth sitting with before you decide what their opinion is worth."
        />
        <meta
          name="twitter:image"
          content={`${SITE_URL}/api/og?title=Log+Kya+Kahenge%3F+Appearance`}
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
              1 December 2026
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
              &ldquo;Log kya kahenge?&rdquo; &mdash; when you get piercings,
              tattoos or change your hair.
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
              By Naina Agarwal &middot; Published 1 December 2026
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
                There is something interesting about how quickly a small change in your appearance
                can become a family discussion.
              </p>
              <p>
                You get a piercing, and suddenly everyone has an opinion about your values. You get
                a tattoo, and someone wants to know what possessed you. You decide to cut your hair
                short, colour it, grow it out or simply stop styling it the way people are used to
                seeing you, and somehow this becomes a conversation about your future.
              </p>
              <p>And the questions rarely remain about the actual decision.</p>
              <p>
                They become about whether it looks respectable, whether it is appropriate, what
                relatives will think, whether it will affect marriage prospects, and whether you
                have considered how it reflects on your family.
              </p>
              <p>
                Men aren&rsquo;t entirely exempt from this either. A man growing his hair out,
                getting an earring or choosing a style that doesn&rsquo;t fit conventional ideas of
                masculinity can invite plenty of comments of his own.
              </p>
              <p>
                But I do think women often experience an additional layer of scrutiny, where
                appearance gets tied to ideas about femininity, respectability, family reputation
                and marriageability.
              </p>
              <p>
                What makes these comments particularly difficult is that they don&rsquo;t always
                come from people who dislike us. Sometimes they come from people who love us, worry
                about us or genuinely believe they are looking out for our best interests.
              </p>
              <p>
                And that can make it harder to distinguish between someone&rsquo;s concern and
                their discomfort with us making a choice they wouldn&rsquo;t have made themselves.
              </p>
              <p>
                I&rsquo;m not going to tell you that you should stop caring about what anyone
                thinks. That&rsquo;s easier said than done, particularly when you live with your
                family, depend on them financially, or have to navigate social expectations that
                have real consequences.
              </p>
              <p>
                But perhaps it is worth asking yourself a few questions before you decide that
                someone else&rsquo;s discomfort means you&rsquo;ve done something wrong.
              </p>

              <h2>
                1. Do I actually dislike the way I look, or have I just become uncomfortable with
                how other people see me?
              </h2>

              <p>
                Sometimes, you make a decision about your appearance and initially feel quite happy
                with it. Then someone makes a comment.
              </p>
              <p>
                Your mother says the piercing looks inappropriate. A relative asks why you&rsquo;ve
                ruined your hair. Someone jokes about your tattoo.
              </p>
              <p>And slowly, something you liked starts feeling like something you need to reconsider.</p>
              <p>
                It is worth noticing whether your feelings about your appearance have genuinely
                changed or whether you&rsquo;ve started looking at yourself through the imagined
                judgement of other people.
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
                <li>Did I feel differently about my appearance before someone commented on it?</li>
                <li>If nobody had expressed disapproval, would I still want to change it?</li>
                <li>Am I genuinely unhappy with my choice, or am I embarrassed because someone else doesn&rsquo;t approve of it?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.68 }}
              className="blog-body"
            >
              <p>
                There is a difference between not liking a decision anymore and feeling embarrassed
                because someone else doesn&rsquo;t approve of it.
              </p>

              <h2>2. Whose idea of looking presentable am I trying to meet?</h2>

              <p>We grow up learning that certain appearances communicate certain things.</p>
              <p>
                Long hair is feminine. Short hair is bold. Tattoos are rebellious. Piercings are
                inappropriate. Certain clothes are respectable, while others are apparently an
                invitation for a family meeting.
              </p>
              <p>
                Most of these rules are not universal truths. They are social expectations that we
                learn through our families, communities and the environments we grow up in.
              </p>
              <p>And when we have heard them often enough, we can start treating them as our own preferences.</p>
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
                <li>When I say something doesn&rsquo;t look presentable, whose definition of presentable am I using?</li>
                <li>Would I judge another person the same way I am judging myself?</li>
                <li>Do I genuinely prefer a particular appearance, or have I learnt that it is the only acceptable way to look?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.72 }}
              className="blog-body"
            >
              <p>
                There is nothing wrong with preferring a conventional appearance. There is also
                nothing wrong with wanting something different. The important thing is knowing whose
                preference you&rsquo;re following.
              </p>

              <h2>3. Am I making this decision for myself, or am I trying to prove something to someone?</h2>

              <p>
                Sometimes, our decisions about appearance can become reactions to other
                people&rsquo;s expectations.
              </p>
              <p>
                You might get a tattoo because you want one. You might also get one because you are
                tired of being told what to do with your body.
              </p>
              <p>Both experiences can exist together.</p>
              <p>
                But it is worth asking whether you genuinely want the thing you&rsquo;re choosing,
                or whether the decision has become a way of communicating something to someone else.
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
                <li>If nobody had an opinion about this decision, would I still want it?</li>
                <li>Am I choosing this because it feels right to me, or because I want to prove that nobody can control me?</li>
                <li>Would I make the same choice if the people I disagree with never found out about it?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.76 }}
              className="blog-body"
            >
              <p>
                You don&rsquo;t need to prove that you&rsquo;re independent by making choices
                other people dislike. And you don&rsquo;t need to prove that you&rsquo;re a good
                daughter by making choices they approve of.
              </p>
              <p>Your decisions can simply be yours.</p>

              <h2>
                4. Am I worried about the decision itself, or about what this decision might cost
                me socially?
              </h2>

              <p>
                This is probably one of the more important questions, because sometimes the
                consequences of going against expectations are not imaginary.
              </p>
              <p>
                A comment from a relative might be annoying. But in some families, it can turn into
                restrictions, arguments, financial pressure or conversations about your character
                and future.
              </p>
              <p>
                For someone who is financially dependent on their family, living in a restrictive
                household or navigating marriage expectations, a decision about appearance might
                have consequences beyond a few disapproving looks.
              </p>
              <p>It is okay to consider those consequences.</p>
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
                <li>What am I actually afraid will happen if I go ahead with this decision?</li>
                <li>Am I anticipating a few uncomfortable comments, or are there practical consequences I need to take seriously?</li>
                <li>Am I postponing this because I genuinely don&rsquo;t want it right now, or because I don&rsquo;t currently have the freedom to deal with the consequences?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8 }}
              className="blog-body"
            >
              <p>
                You can want a tattoo and still decide that this isn&rsquo;t the right time to get
                one. You can want to dress differently and still have to think about your safety or
                living situation.
              </p>
              <p>
                That doesn&rsquo;t automatically mean you&rsquo;ve allowed society to win.
                Sometimes, you&rsquo;re making a decision based on the circumstances you&rsquo;re
                currently navigating.
              </p>
              <p>
                Try not to turn every practical compromise into evidence that you&rsquo;ve failed
                yourself.
              </p>

              <h2>
                5. Why does my appearance feel like something other people are entitled to have an
                opinion about?
              </h2>

              <p>People will have opinions. That&rsquo;s inevitable.</p>
              <p>
                But having an opinion about something doesn&rsquo;t automatically give someone
                authority over it.
              </p>
              <p>
                There is a difference between someone saying they don&rsquo;t personally like your
                haircut and someone behaving as though you need their approval before getting it.
              </p>
              <p>The second one is where things become complicated.</p>
              <p>
                Sometimes, we get so used to explaining our decisions that we forget we are not
                necessarily required to defend them in the first place.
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
                <li>Why do I feel the need to explain a personal choice until the other person agrees with me?</li>
                <li>Am I confusing someone&rsquo;s disappointment with evidence that I&rsquo;ve done something wrong?</li>
                <li>Can I allow someone to dislike my decision without turning the conversation into an attempt to convince them otherwise?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.84 }}
              className="blog-body"
            >
              <p>If you recognise this tendency, you might also find this useful:</p>
              <p>
                <Link
                  href="/blog/why-do-i-keep-explaining-myself-to-my-parents"
                  style={{ color: "var(--tbe-warm-brown)", textUnderlineOffset: "3px" }}
                >
                  Why Do I Keep Explaining Myself to My Parents?
                </Link>
              </p>
              {/* TODO: link to a future "people-pleasing isn't a personality trait" post */}
              <p>
                You can listen to someone&rsquo;s opinion without treating it as an instruction.
              </p>
              <p>They can dislike it. You can keep it.</p>

              <h2>
                6. Am I treating my appearance as evidence of whether I am a good daughter, a
                respectable woman or a suitable partner?
              </h2>

              <p>This is where appearance becomes about much more than appearance.</p>
              <p>
                In many Indian families, the way a woman looks can become tied to how people assess
                her character. A tattoo might be interpreted as rebelliousness. A piercing might
                become a sign that she is too modern. A particular hairstyle might invite comments
                about whether she looks feminine enough.
              </p>
              <p>And sometimes, these comments are connected to marriageability.</p>
              <p>
                The question is no longer whether you like your appearance. It becomes whether a
                future partner&rsquo;s family will approve of it, whether relatives will talk, or
                whether your choices reflect badly on your parents.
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
                <li>Have I started associating the way I look with whether I am a good daughter or a respectable woman?</li>
                <li>Am I changing something about myself because I want to, or because I am worried about being considered a suitable partner?</li>
                <li>Would I make the same judgement about someone&rsquo;s character if they had the same tattoo, piercing or hairstyle?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.88 }}
              className="blog-body"
            >
              <p>
                A tattoo does not tell someone whether you are kind. A piercing does not tell
                someone whether you are responsible. Your hairstyle does not determine whether you
                will be a good partner.
              </p>
              <p>Your appearance is not a character certificate.</p>
              <p>
                You can be a thoughtful daughter, a responsible adult, a caring partner and a
                person with several tattoos. These things are not mutually exclusive.
              </p>

              <h2>7. Am I allowing myself to change my mind?</h2>

              <p>
                There is also a lot of pressure to be consistent with the person other people have
                become accustomed to.
              </p>
              <p>
                Maybe you have always had long hair and now want to cut it short. Maybe you used to
                dress conservatively and now want to experiment. Maybe you got a tattoo years ago
                and no longer feel connected to it.
              </p>
              <p>
                Sometimes, people around us are more attached to the version of us they recognise
                than they are interested in understanding who we are becoming.
              </p>
              <p>But you are allowed to change.</p>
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
                <li>Am I holding on to a particular appearance because I still like it, or because people expect me to?</li>
                <li>Do I feel guilty about wanting to look different from how I used to?</li>
                <li>Am I allowing myself to outgrow choices that once felt right for me?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.92 }}
              className="blog-body"
            >
              <p>
                You can get a piercing and later remove it. You can love a haircut and grow it out.
                You can get a tattoo and eventually feel differently about it.
              </p>
              <p>A decision does not have to become a lifelong commitment to an identity.</p>
              <p>
                You are not obligated to remain the person someone else first became comfortable
                with.
              </p>

              <h2>8. Why do I feel like I need a good enough reason to want something?</h2>

              <p>Sometimes, wanting something for no particular reason feels insufficient.</p>
              <p>
                You need a meaningful story behind the tattoo. A sentimental explanation for the
                piercing. A practical justification for cutting your hair. Something that makes the
                decision sound sensible enough for other people to accept.
              </p>
              <p>But what if you simply like it?</p>
              <p>
                Not every personal choice needs to be productive, symbolic, meaningful or useful.
                Sometimes, you just want to look a certain way. Sometimes, you want to try something
                new. Sometimes, you see a haircut and think, &ldquo;I want that.&rdquo;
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
                <li>Do I feel like I need to justify my preferences before I am allowed to act on them?</li>
                <li>Would I consider this a good enough reason if someone else wanted the same thing?</li>
                <li>What would I choose if I didn&rsquo;t have to turn every personal preference into a convincing argument?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.96 }}
              className="blog-body"
            >
              <p>
                Of course, some decisions deserve thought. Tattoos are permanent, piercings need
                aftercare, and changes to your appearance can come with practical considerations.
                Thinking those things through is different from requiring your choices to satisfy
                everyone else&rsquo;s expectations.
              </p>
              <p>You don&rsquo;t have to make a case for every little thing you want.</p>

              <h2>A closing thought</h2>

              <p>
                I think one of the more difficult parts of growing up is realising that people can
                love you and still have expectations of you that feel restrictive.
              </p>
              <p>
                You might not be able to change how your family thinks about tattoos, piercings or
                hair. You might not always have the freedom to make every choice without
                consequences. And you might still feel hurt when someone makes a comment about
                something you were excited about.
              </p>
              <p>The goal isn&rsquo;t to become someone who never cares what anyone thinks.</p>
              <p>
                It is to slowly learn the difference between considering someone&rsquo;s opinion
                and allowing it to become the final authority on your life.
              </p>
              <p>
                You can be considerate without being constantly compliant. You can respect your
                family without having to look exactly the way they want you to. And you can love
                people without giving them ownership over every version of yourself.
              </p>
              <p>
                If navigating these expectations has started affecting how you see yourself, your
                relationships or the decisions you feel comfortable making, you can{" "}
                <Link
                  href="/"
                  style={{ color: "var(--tbe-warm-brown)", textUnderlineOffset: "3px" }}
                >
                  explore online therapy with The Butterfly Effect Therapy
                </Link>
                .
              </p>
              <p>
                And perhaps the next time someone asks, &ldquo;What will people say?&rdquo;, you
                can take a moment to ask yourself a different question:
              </p>
              <p>What do I actually think?</p>
            </motion.div>

            {/* Scope / safety note */}
            <div className="mt-10">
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
                I work with concerns within my scope of practice. If you need a different level of
                support, I&rsquo;ll help you explore appropriate options. If you&rsquo;re in
                immediate danger in India, call 112.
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
                <li><strong>Format:</strong> Online video sessions</li>
                <li><strong>Availability:</strong> Across India</li>
                <li><strong>Languages:</strong> Hindi and English</li>
                <li><strong>Fees:</strong> Starting at &#8377;1,000 per session</li>
                <li><strong>First step:</strong> A free 15-minute introductory call</li>
              </ul>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp("blog-log-kya-kahenge-appearance")}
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
              This article is intended for reflection and psychoeducation. It is not a substitute
              for individual psychological assessment, diagnosis or therapy.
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
