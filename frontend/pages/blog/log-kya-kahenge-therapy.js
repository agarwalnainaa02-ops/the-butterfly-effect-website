import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "../../src/components/Navbar";
import Footer from "../../src/components/Footer";
import JsonLd from "../../src/components/JsonLd";
import { WA_URL, trackWhatsApp } from "../../src/utils/booking";

const SITE_URL = "https://www.thebutterflyeffecttherapy.com";
const POST_URL = `${SITE_URL}/blog/log-kya-kahenge-therapy`;

const blogPostingSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline:
    "Considering Therapy in an Indian Family? Here Are a Few Questions to Truly Ask Yourself",
  description:
    "When the fear of what others will think is stopping you from seeking therapy, here are nine questions worth sitting with before you decide.",
  datePublished: "2026-11-17",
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
      name: "Considering Therapy in an Indian Family? Here Are a Few Questions to Truly Ask Yourself",
      item: POST_URL,
    },
  ],
};

export default function LogKyaKahengeTherpy() {
  return (
    <>
      <Head>
        <title>Considering Therapy in an Indian Family? A Few Questions to Ask Yourself</title>
        <meta
          name="description"
          content="When the fear of what others will think is stopping you from seeking therapy, here are nine questions worth sitting with before you decide."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={POST_URL} />

        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Considering Therapy in an Indian Family? A Few Questions to Ask Yourself"
        />
        <meta
          property="og:description"
          content="When the fear of what others will think is stopping you from seeking therapy, here are nine questions worth sitting with before you decide."
        />
        <meta property="og:url" content={POST_URL} />
        <meta property="article:published_time" content="2026-11-17" />
        <meta property="article:author" content="Naina Agarwal" />
        <meta
          property="og:image"
          content={`${SITE_URL}/api/og?title=Log+Kya+Kahenge%3F`}
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Considering Therapy in an Indian Family? A Few Questions to Ask Yourself"
        />
        <meta
          name="twitter:description"
          content="When the fear of what others will think is stopping you from seeking therapy, here are nine questions worth sitting with before you decide."
        />
        <meta
          name="twitter:image"
          content={`${SITE_URL}/api/og?title=Log+Kya+Kahenge%3F`}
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
              17 November 2026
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
              Considering therapy in an Indian family? Here are a few questions to truly ask yourself.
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
              By Naina Agarwal &middot; Published 17 November 2026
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
                There is something interesting about the way we talk about mental health in Indian
                households.
              </p>
              <p>
                We have become quite comfortable using words like stress, anxiety, burnout and
                overthinking in everyday conversations. We casually tell people to take care of
                their mental health, get enough sleep, stop stressing and maybe take a break.
              </p>
              <p>
                But the moment someone actually considers speaking to a mental health professional,
                the conversation can change.
              </p>
              <p>&ldquo;Therapy? Matlab, kya ho gaya tumhe?&rdquo;</p>
              <p>&ldquo;Why do you need to tell a stranger about your problems?&rdquo;</p>
              <p>&ldquo;Can&rsquo;t you just talk to us?&rdquo;</p>
              <p>&ldquo;Log kya kahenge?&rdquo;</p>
              <p>
                And suddenly, a decision that was supposed to be about your wellbeing becomes a
                discussion about family reputation, privacy, upbringing and what other people might
                think.
              </p>
              <p>
                You might find yourself explaining why you want to go, reassuring your parents that
                they haven&rsquo;t done anything wrong, wondering whether your problems are serious
                enough, or questioning whether you should just handle things yourself.
              </p>
              <p>
                Sometimes, you haven&rsquo;t even booked the first session, and you&rsquo;ve
                already had seventeen imaginary conversations about it.
              </p>
              <p>I think that&rsquo;s worth examining.</p>
              <p>
                Because when we talk about the stigma around therapy, we often focus on educating
                people about mental health. And while that matters, there is another conversation
                worth having: what happens when we start internalising the very opinions we&rsquo;re
                afraid of hearing from others?
              </p>
              <p>
                What happens when the fear of being judged becomes our own reason for not seeking
                support?
              </p>
              <p>
                So, if you&rsquo;ve been considering therapy but find yourself wondering what your
                family, friends, relatives or a future partner might think, here are a few questions
                worth sitting with.
              </p>
              <p>
                Not because there are necessarily right answers, but because understanding why
                you&rsquo;re hesitant might tell you more than simply telling yourself to stop
                caring about what people think.
              </p>

              <h2>
                1. Am I worried about going to therapy, or am I worried about people finding out
                that I&rsquo;m going?
              </h2>

              <p>
                I think these are two very different concerns, and it&rsquo;s important not to
                confuse them.
              </p>
              <p>
                You might have reservations about therapy itself. Perhaps you&rsquo;re unsure what
                happens during a session, whether you will feel comfortable talking to someone,
                whether the therapist will understand your experiences, or whether the process will
                actually be helpful.
              </p>
              <p>Those are reasonable questions to have.</p>
              <p>
                If you&rsquo;ve found yourself thinking that therapy probably won&rsquo;t work for
                you, I&rsquo;ve written more about that here:{" "}
                <Link
                  href="/blog/i-dont-think-therapy-will-work-for-me"
                  style={{ color: "var(--tbe-warm-brown)", textUnderlineOffset: "3px" }}
                >
                  &ldquo;I Don&rsquo;t Think Therapy Will Work for Me.&rdquo; But How Do You Know?
                </Link>
              </p>
              <p>
                But what if you&rsquo;re not particularly uncomfortable with the idea of therapy?
                What if you&rsquo;re uncomfortable with the idea of being seen as someone who needs
                it?
              </p>
              <p>
                Perhaps you don&rsquo;t mind speaking to a therapist, but you don&rsquo;t want
                your parents to know. Perhaps you are comfortable attending sessions online, but
                feel anxious about someone noticing the appointment on your calendar. Perhaps you
                would happily recommend therapy to a friend but would find it difficult to admit
                that you&rsquo;re attending it yourself.
              </p>
              <p>Why is that distinction important?</p>
              <p>
                Because sometimes the obstacle isn&rsquo;t the help itself. It&rsquo;s the meaning
                we have attached to needing help.
              </p>
              <p>
                We might have learnt to associate therapy with being unstable, incapable,
                emotionally weak or unable to manage our own lives. And even when we consciously
                disagree with these assumptions, they can still influence the decisions we make.
              </p>
              <p>
                Research on mental health stigma distinguishes between the negative beliefs that
                exist in society and the ways people may internalise those beliefs about themselves.
                This internalised stigma can affect whether someone feels comfortable seeking
                support in the first place (Shidhaye &amp; Kermode, 2013).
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
                <li>If nobody could find out that I was attending therapy, would I still hesitate?</li>
                <li>What exactly makes me uncomfortable: the process of therapy or the possibility of being associated with it?</li>
                <li>Would I feel differently about my decision if I knew nobody was going to judge me for it?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.7 }}
              className="blog-body"
            >
              <p>
                It might help you identify whether your hesitation comes from genuine uncertainty
                about therapy or from the fear of being perceived differently.
              </p>

              <h2>2. What do I think going to therapy says about me?</h2>

              <p>This is perhaps one of the more uncomfortable questions.</p>
              <p>
                Because sometimes, the judgement we anticipate from other people is already
                something we believe about ourselves.
              </p>
              <p>
                Maybe you think people who go to therapy must be severely unwell. Maybe you
                associate it with people who cannot regulate their emotions, maintain relationships
                or handle everyday responsibilities.
              </p>
              <p>
                Maybe you have always considered yourself independent, and needing professional
                support feels inconsistent with that identity.
              </p>
              <p>
                Or perhaps you have spent years being the person everyone comes to for advice.
                You&rsquo;re the responsible one, the emotionally available friend, the person who
                figures things out. Admitting that you might need a space to work through your own
                experiences can feel unfamiliar.
              </p>
              <p>
                But notice what happens when you start treating the need for psychological support
                as evidence of a personal failure.
              </p>
              <p>
                You stop asking whether something could help you and start asking what it says about
                you that you need it.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.72 }}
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
                <li>What kind of person do I imagine goes to therapy?</li>
                <li>Do I associate needing psychological support with being weak, unstable or incapable?</li>
                <li>Would I describe a friend who attends therapy using the same words I use for myself?</li>
                <li>Am I embarrassed about something I would never judge another person for?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.74 }}
              className="blog-body"
            >
              <p>
                The reason to ask these questions is not to convince yourself that you have no
                reservations. It is to understand whether you are evaluating therapy itself or
                evaluating your own worth because you might need it.
              </p>

              <h2>
                3. Am I expecting my family to understand something they have never been taught to
                understand?
              </h2>

              <p>This one can be particularly difficult in Indian families.</p>
              <p>
                For many of us, family is the first place we learn how to understand emotional
                distress. We observe how our parents respond to sadness, anger, anxiety, conflict
                and vulnerability. We learn which feelings are acceptable to express and which ones
                are better kept to ourselves.
              </p>
              <p>
                In some households, sadness might be met with affection. In others, it might be
                met with instructions to stop crying and get on with the day.
              </p>
              <p>
                Anxiety might be understood as tension. Depression might be dismissed as laziness.
                Emotional distress might be attributed to a lack of discipline, excessive phone
                use, insufficient prayer or simply having too much time to think.
              </p>
              <p>
                This doesn&rsquo;t mean every parent is dismissive or that families cannot be
                supportive. In fact, family can be an important source of emotional and practical
                support.
              </p>
              <p>
                But it is possible to love your family and recognise that they may not have the
                language, awareness or understanding to respond to your experiences in the way you
                need.
              </p>
              <p>
                Research in India has also explored this complicated relationship between family
                support and stigma. A qualitative study involving mental health service users in
                Gujarat found that families could be important sources of support while also being
                sources of stigma and misunderstanding (Mahomed et al., 2019).
              </p>
              <p>So perhaps the question isn&rsquo;t simply whether your family loves you.</p>
              <p>Perhaps it is whether they understand what you&rsquo;re asking for.</p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.76 }}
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
                <li>Have I spoken to my family about mental health before? How did they respond?</li>
                <li>Am I expecting them to understand therapy based on what they currently know about it?</li>
                <li>Am I interpreting their lack of understanding as a lack of love?</li>
                <li>Do I need their agreement, or do I need them to respect my decision?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.78 }}
              className="blog-body"
            >
              <p>
                These questions can help you separate your family&rsquo;s intentions from the
                impact of their reactions.
              </p>
              <p>
                You might find that someone is genuinely worried about you but expresses that worry
                through criticism or dismissal. You might also realise that explaining yourself
                repeatedly isn&rsquo;t necessarily going to change their perspective.
              </p>
              <p>
                Understanding the difference can help you decide how much of this conversation you
                want to have with them.
              </p>

              <h2>
                4. Am I waiting for my problems to become serious enough before I allow myself to
                seek help?
              </h2>

              <p>
                I find this particularly interesting because we often have an invisible threshold
                for when we believe we deserve support.
              </p>
              <p>
                You might tell yourself that you should consider therapy only if you stop
                functioning, cannot get out of bed, experience a major crisis or reach a point
                where you genuinely cannot manage your emotions.
              </p>
              <p>Until then, perhaps you should just try harder.</p>
              <p>
                You might even compare your experiences with someone else&rsquo;s and conclude
                that your problems aren&rsquo;t significant enough.
              </p>
              <p>
                But when did seeking help become something you have to earn by suffering a certain
                amount?
              </p>
              <p>
                Psychological support isn&rsquo;t only for moments of crisis. People also seek
                therapy to understand recurring relationship patterns, navigate difficult
                transitions, manage stress, develop emotional skills, work through grief or make
                sense of experiences that continue to affect them.
              </p>
              <p>
                You don&rsquo;t necessarily need to be falling apart to want to understand why
                certain things feel difficult.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8 }}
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
                <li>Am I minimising what I&rsquo;m experiencing because I believe other people have it worse?</li>
                <li>Do I keep telling myself that things aren&rsquo;t bad enough yet?</li>
                <li>Am I waiting for a crisis to give myself permission to seek support?</li>
                <li>If someone I cared about described the same experiences, would I tell them to wait until things got worse?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.82 }}
              className="blog-body"
            >
              <p>
                Sometimes, the reason to ask these questions is simply to recognise that distress
                doesn&rsquo;t have to be measured against someone else&rsquo;s suffering.
              </p>
              <p>You are allowed to seek support before things become unbearable.</p>

              <h2>
                5. Am I afraid that going to therapy means admitting my family has done something
                wrong?
              </h2>

              <p>
                I think this is an especially important question when you grow up in a family where
                parental sacrifice, gratitude and family loyalty are deeply valued.
              </p>
              <p>
                You might worry that telling your parents you want therapy will sound like an
                accusation.
              </p>
              <p>
                That they will think you&rsquo;re blaming them for your difficulties. That they
                will wonder what you&rsquo;ve been telling the therapist. That they will feel
                embarrassed because someone outside the family might hear about your personal life.
              </p>
              <p>And perhaps you find yourself reassuring them before you&rsquo;ve even had the conversation.</p>
              <p>&ldquo;I&rsquo;m not saying you&rsquo;ve done anything wrong.&rdquo;</p>
              <p>&ldquo;I know you&rsquo;ve done everything for me.&rdquo;</p>
              <p>&ldquo;I don&rsquo;t have any complaints.&rdquo;</p>
              <p>&ldquo;I just think I need someone to talk to.&rdquo;</p>
              <p>
                But why does your decision to seek support need to come with a defence of your
                family&rsquo;s character?
              </p>
              <p>
                You can appreciate your parents and still want to understand your experiences
                independently of them.
              </p>
              <p>
                You can recognise the sacrifices your family has made and still acknowledge that
                certain relationships, expectations or experiences have been difficult for you.
              </p>
              <p>These things do not automatically cancel each other out.</p>
              <p>
                Therapy does not have to be an exercise in assigning blame. It can be a space to
                understand how your experiences have shaped you, what you need now and what you
                might want to do differently.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.84 }}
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
                <li>Do I feel guilty about seeking therapy because I think it reflects badly on my parents?</li>
                <li>Am I afraid that understanding my experiences will make me less grateful towards my family?</li>
                <li>Have I confused acknowledging difficult experiences with blaming someone for them?</li>
                <li>Do I believe I need to protect my family&rsquo;s image even when I&rsquo;m trying to understand my own feelings?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.86 }}
              className="blog-body"
            >
              <p>
                These questions matter because guilt can sometimes make it difficult to distinguish
                between being unfair to someone and simply being honest about your own experiences.
              </p>

              <h2>6. Whose opinion am I actually afraid of?</h2>

              <p>When we say &ldquo;log kya kahenge&rdquo;, who exactly are these people?</p>
              <p>
                Your parents? Your grandparents? Your extended family? Your neighbours? Your
                friends? Your colleagues?
              </p>
              <p>Or is it someone who hasn&rsquo;t even entered your life yet?</p>
              <p>
                Sometimes the fear of judgement becomes so broad that we stop identifying whose
                approval we&rsquo;re actually waiting for.
              </p>
              <p>
                You might be worried about what your relatives will say if they find out. Or you
                might be thinking about a future arranged marriage conversation.
              </p>
              <p>
                Will someone ask whether you&rsquo;ve been diagnosed with something? Will a
                prospective partner&rsquo;s family consider it a red flag? Will someone assume
                you&rsquo;re emotionally unstable? Will this information somehow become a part of
                how people evaluate you?
              </p>
              <p>
                And suddenly, you&rsquo;re making a decision about your present wellbeing based on
                the imagined reaction of people who may or may not ever be involved in your life.
              </p>
              <p>
                There is a difference between considering realistic consequences and organising your
                entire life around anticipated judgement.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.88 }}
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
                <li>Whose opinion am I most afraid of?</li>
                <li>Has this person actually expressed negative views about therapy, or am I anticipating their reaction?</li>
                <li>Am I making this decision based on something that has happened or something I imagine might happen?</li>
                <li>How much influence do I want this person&rsquo;s opinion to have over my decisions?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.9 }}
              className="blog-body"
            >
              <p>
                The point isn&rsquo;t to convince yourself that other people&rsquo;s opinions
                should never matter.
              </p>
              <p>
                Relationships matter. Social consequences can be real. In some families, information
                travels faster than a WhatsApp forward.
              </p>
              <p>
                But it is worth asking whether the opinion you&rsquo;re trying so hard to avoid
                deserves as much authority over your life as you&rsquo;ve given it.
              </p>

              <h2>7. Do I believe I owe people an explanation for seeking psychological support?</h2>

              <p>This question is about privacy, but also about boundaries.</p>
              <p>
                You might feel that if your parents are paying for your sessions, they are entitled
                to know what happens in them.
              </p>
              <p>
                If your partner knows you&rsquo;re attending therapy, perhaps you feel obligated to
                tell them what you discussed.
              </p>
              <p>
                If a relative finds out, you might feel pressured to explain why you need it.
              </p>
              <p>
                And sometimes, the pressure to explain becomes another reason to avoid going
                altogether.
              </p>
              <p>
                But there is a difference between sharing that you&rsquo;re attending therapy and
                sharing everything that happens during therapy.
              </p>
              <p>
                You can tell someone that you&rsquo;re seeking professional support without giving
                them access to every conversation, feeling, memory or concern you discuss.
              </p>
              <p>
                You can also ask your therapist about confidentiality, how your information is
                handled and the circumstances in which confidentiality may have to be limited.
                These boundaries should be explained clearly rather than assumed.
              </p>
              <p>
                In India, the Mental Healthcare Act, 2017 recognises a right to confidentiality in
                mental healthcare under Section 23, subject to specified exceptions.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.92 }}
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
                <li>Do I want to share this information, or do I feel pressured to share it?</li>
                <li>What am I comfortable telling my family or partner?</li>
                <li>Am I confusing someone&rsquo;s concern for me with an entitlement to know everything about me?</li>
                <li>Can I allow myself to have a personal space that doesn&rsquo;t need to be explained to everyone?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.94 }}
              className="blog-body"
            >
              <p>
                The reason to ask these questions is to understand what privacy means to you.
              </p>
              <p>
                Being close to someone doesn&rsquo;t mean you have to share every part of your
                inner life with them. And choosing to keep some things private doesn&rsquo;t
                automatically mean you&rsquo;re being dishonest.
              </p>

              <h2>8. Am I trying to get permission, or am I looking for support?</h2>

              <p>I think there is a meaningful difference between these two.</p>
              <p>
                Sometimes, when we tell our families that we&rsquo;re considering therapy, we are
                hoping they will reassure us. We want them to say that it&rsquo;s okay, that they
                understand, that we don&rsquo;t have to feel embarrassed about it.
              </p>
              <p>And wanting that support is completely understandable.</p>
              <p>
                But sometimes, without realising it, we start treating their approval as a
                requirement.
              </p>
              <p>If they agree, we can go.</p>
              <p>If they disagree, we reconsider.</p>
              <p>If they think it&rsquo;s unnecessary, perhaps we should wait.</p>
              <p>If they are uncomfortable, maybe we shouldn&rsquo;t bring it up again.</p>
              <p>
                This can become particularly complicated when you are financially dependent on your
                family, living with them or need their help to access care.
              </p>
              <p>
                It is important to acknowledge those practical realities rather than pretending
                every person can make independent decisions without consequences.
              </p>
              <p>
                But it is also worth recognising when a conversation about support has slowly turned
                into a request for permission to take your own wellbeing seriously.
              </p>
              <p>Ask yourself:</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.96 }}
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
                <li>What am I hoping to receive from this conversation with my family?</li>
                <li>Am I looking for emotional support, financial support, reassurance or permission?</li>
                <li>If they disagree, what options do I realistically have?</li>
                <li>Is there someone else I trust who might be able to support me in making this decision?</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.98 }}
              className="blog-body"
            >
              <p>
                You might not be able to control how your family responds. But understanding what
                you need from them can help you decide how to approach the conversation.
              </p>

              <h2>9. If I knew nobody would judge me, what would I want to do?</h2>

              <p>I think this is the question I would return to after everything else.</p>
              <p>
                Not because the answer will automatically be to go to therapy, but because it helps
                separate what you genuinely want from what you feel expected to do.
              </p>
              <p>Imagine that nobody was going to find out.</p>
              <p>
                No family discussions. No unsolicited advice. No relatives asking whether everything
                was okay at home. No future rishta conversations where someone might bring it up.
              </p>
              <p>Would you want to explore therapy?</p>
              <p>
                Would you be curious about understanding why certain relationships affect you the
                way they do? Would you want to work through something that has been bothering you
                for years? Would you like to understand your emotional responses, your boundaries or
                the patterns you keep finding yourself in?
              </p>
              <p>Or perhaps you would still have reservations. Maybe you aren&rsquo;t sure what you&rsquo;re looking for, or whether therapy is the right kind of support for what you&rsquo;re experiencing.</p>
              <p>That&rsquo;s okay too.</p>
              <p>
                The point of this question is not to arrive at a predetermined answer. It is to give
                yourself the opportunity to consider what you want without immediately filtering it
                through what other people might think.
              </p>
              <p>
                Because sometimes, we spend so much time anticipating other people&rsquo;s reactions
                that we forget to ask ourselves what we actually need.
              </p>

              <h2>Perhaps the question isn&rsquo;t always &ldquo;Log kya kahenge?&rdquo;</h2>

              <p>
                I don&rsquo;t think the answer to social judgement is to stop caring about people
                altogether.
              </p>
              <p>
                We live in relationships. We belong to families, communities and social circles.
                Their opinions can affect us, sometimes in very practical ways. And it is perfectly
                reasonable to consider those realities when making decisions.
              </p>
              <p>
                But there is a difference between considering how a decision might affect your
                relationships and allowing the fear of judgement to make the decision for you.
              </p>
              <p>
                You can love your family without expecting them to understand every part of your
                experience. You can value their opinions without treating them as the final
                authority on your wellbeing. You can be someone who is doing reasonably well in
                life and still want psychological support.
              </p>
              <p>
                And perhaps, before you spend another evening preparing an explanation for why you
                want to go to therapy, you could ask yourself something a little different:
              </p>
              <p>
                If I stopped worrying about what people might think of me for needing help, what
                might I finally allow myself to do?
              </p>
              <p>Maybe that&rsquo;s a more useful place to begin.</p>

              <h2>If you&rsquo;re considering therapy</h2>

              <p>
                At The Butterfly Effect Therapy, I believe that understanding yourself starts with
                curiosity rather than judgement. Therapy can offer a space to explore your
                experiences, understand recurring patterns and work towards changes that feel
                meaningful to you.
              </p>
              <p>
                You don&rsquo;t need to arrive with a diagnosis, a perfectly organised explanation
                of what&rsquo;s happening, or a list of everything you want to fix. You can begin
                with what feels difficult to understand right now.
              </p>
              <p>
                <Link
                  href="/"
                  style={{ color: "var(--tbe-warm-brown)", textUnderlineOffset: "3px" }}
                >
                  Explore therapy at The Butterfly Effect Therapy
                </Link>
              </p>
            </motion.div>

            {/* Research note */}
            <div className="mt-10">
              <p
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "0.85rem",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.65,
                  lineHeight: 1.75,
                  fontStyle: "italic",
                }}
              >
                The studies cited here draw on specific populations in India and may not represent
                all communities or regions. Research on help-seeking and stigma often relies on
                self-report and may be subject to social desirability bias. The Mental Healthcare
                Act, 2017 sets a legal baseline; the experience of confidentiality in practice may
                vary. Individual circumstances differ considerably.
              </p>
            </div>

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
                I work with concerns within my scope of practice. If you need a different level of
                support, I&rsquo;ll help you explore appropriate options. If you&rsquo;re in
                immediate danger in India, call 112.
              </p>
            </div>

            {/* Sources */}
            <div className="blog-body mt-10">
              <h2>Sources</h2>
              <ol>
                <li>
                  Shidhaye, R., &amp; Kermode, M. (2013). Stigma and discrimination as a barrier
                  to mental health service utilization in India.{" "}
                  <em>International Health</em>, 5(1), 6&ndash;8.{" "}
                  <a
                    href="https://doi.org/10.1093/inthealth/ihs011"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://doi.org/10.1093/inthealth/ihs011
                  </a>
                </li>
                <li>
                  Mahomed, F., Stein, M. A., Chauhan, A., &amp; Pathare, S. (2019).
                  &lsquo;They love me, but they don&rsquo;t understand me&rsquo;: Family support
                  and stigmatisation of mental health service users in Gujarat, India.{" "}
                  <em>The International Journal of Social Psychiatry</em>, 65(1), 73&ndash;79.{" "}
                  <a
                    href="https://doi.org/10.1177/0020764018816344"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://doi.org/10.1177/0020764018816344
                  </a>
                </li>
                <li>
                  Sanghvi, P. B., &amp; Mehrotra, S. (2022). Help-seeking for mental health
                  concerns: Review of Indian research and emergent insights.{" "}
                  <em>Journal of Health Research</em>, 36(3), 428&ndash;441.{" "}
                  <a
                    href="https://doi.org/10.1108/JHR-02-2020-0040"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://doi.org/10.1108/JHR-02-2020-0040
                  </a>
                </li>
                <li>
                  Solomon, P., et al. (2025). Barriers to seeking mental health services among
                  young persons with mental disorders in South India: A qualitative study.{" "}
                  <em>East Asian Archives of Psychiatry</em>, 35(2), 66&ndash;70.{" "}
                  <a
                    href="https://doi.org/10.12809/eaap2543"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://doi.org/10.12809/eaap2543
                  </a>
                </li>
                <li>
                  Government of India. (2017). <em>The Mental Healthcare Act, 2017</em>, Section
                  23: Right to confidentiality.
                </li>
              </ol>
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
                onClick={() => trackWhatsApp("blog-log-kya-kahenge-therapy")}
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
              This article is intended for general educational purposes and does not replace
              individual psychological assessment or support.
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
