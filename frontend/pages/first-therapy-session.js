import Head from "next/head";
import { motion } from "framer-motion";
import Navbar from "../src/components/Navbar";
import Footer from "../src/components/Footer";
import StickyWhatsApp from "../src/components/StickyWhatsApp";
import JsonLd from "../src/components/JsonLd";
import { WA_URL, trackWhatsApp } from "../src/utils/booking";

const SITE_URL = "https://www.thebutterflyeffecttherapy.com";
const PAGE_URL = `${SITE_URL}/first-therapy-session`;
const PAGE_TITLE = "Your First Therapy Session: What to Expect | Naina Agarwal";
const PAGE_DESCRIPTION =
  "What to expect in your first online therapy session with Naina Agarwal: the discovery call, how we begin, and what to know before you book.";
const OG_IMAGE = `${SITE_URL}/api/og?title=Your+First+Therapy+Session&sub=What+to+expect+when+you+work+with+me`;

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Your First Therapy Session", item: PAGE_URL },
  ],
};

const heading = "Your First Therapy Session: What to Expect When You Work With Me";
const lede = "You don’t need to have everything figured out before you come to therapy, or even know where to begin. We can work that out together.";

const blocks = [
  {
    "type": "p",
    "text": "Deciding to start therapy can come with a lot of questions. What will I be expected to talk about? What if I don’t know what to say? What if I cry? What if my problems aren’t serious enough? Will my therapist judge me? What if I don’t know what I want out of therapy?"
  },
  {
    "type": "p",
    "text": "If you’ve been wondering about any of this, a lot of people do."
  },
  {
    "type": "p",
    "text": "It can be weird to talk about very personal parts of your life with someone you’ve never met. It might even be a bit scary. I want to make that a little less overwhelming."
  },
  {
    "type": "p",
    "text": "So this is what happens when you start therapy with me."
  },
  {
    "type": "h2",
    "text": "1. Before we begin: Getting to know a little about you"
  },
  {
    "type": "p",
    "text": "When you reach out to me through WhatsApp or Instagram, I’ll share an intake form with you. This helps me understand a little about who you are, what has been bringing you to therapy, and what you might be hoping to work on."
  },
  {
    "type": "p",
    "text": "Once you’ve filled it out, we’ll schedule a short discovery call."
  },
  {
    "type": "p",
    "text": "During this conversation, we’ll discuss your concerns, what you’re hoping to get out of therapy, and whether my approach and experience are suitable for what you’re looking for."
  },
  {
    "type": "p",
    "text": "We’ll also go over practical details such as session fees, confidentiality, cancellations and rescheduling."
  },
  {
    "type": "p",
    "text": "You also get to see how I work and ask me anything you want to. You’re checking if I’m right for you too. If I feel your concerns would be better supported by someone with a different specialisation or more relevant experience, I’ll tell you and help you look at other options."
  },
  {
    "type": "h2",
    "text": "2. The first few minutes: Getting comfortable"
  },
  {
    "type": "p",
    "text": "When we start our first session, we’ll spend a little time getting to know each other."
  },
  {
    "type": "p",
    "text": "If this is your first experience with therapy, I understand that talking to someone you’ve never met before can feel strange. You might not know what to expect, and that’s completely okay."
  },
  {
    "type": "p",
    "text": "I usually explain that our first session will involve a little more questioning from my end because I want to understand your experiences better. As we keep working together, it becomes more of a back and forth. I’ll still ask questions, share what I’m noticing and bring in things that might help."
  },
  {
    "type": "p",
    "text": "I also want you to know that you don’t have to share anything you’re uncomfortable discussing. We can take things at your pace."
  },
  {
    "type": "p",
    "text": "I don’t see therapy as a space where I’m supposed to tell you what’s right or wrong for you, or teach you how to live your life. I might suggest something or offer another way of looking at it. My job is to help you make better sense of what’s happening and get through the hard parts."
  },
  {
    "type": "p",
    "text": "You know your life and your experiences in ways I never can. My training means I can bring a different view to the conversation. It doesn’t make me the authority on what your life should look like."
  },
  {
    "type": "p",
    "text": "And if there’s ever something I say that doesn’t sit right with you, or something you feel I’m not understanding, I want you to feel comfortable telling me."
  },
  {
    "type": "h2",
    "text": "3. Understanding what brings you to therapy"
  },
  {
    "type": "p",
    "text": "At some point, I’ll probably ask you a fairly simple question:"
  },
  {
    "type": "quote",
    "text": "“What made you want to come to therapy?”"
  },
  {
    "type": "p",
    "text": "Some people arrive knowing exactly what they want to talk about. They might be going through a breakup, struggling with anxiety, experiencing burnout, having difficulties with relationships or trying to understand certain patterns in their lives."
  },
  {
    "type": "p",
    "text": "Others aren’t so sure."
  },
  {
    "type": "p",
    "text": "You might know that something doesn’t feel right without being able to explain exactly what it is. You might feel overwhelmed by several things happening simultaneously, or simply want to understand yourself better."
  },
  {
    "type": "p",
    "text": "You don’t need to have the problem neatly put into words."
  },
  {
    "type": "p",
    "text": "If you’re unsure where to begin, we’ll start with simpler conversations. We might talk about what’s been on your mind lately, your current circumstances, your relationships, your family or anything else that helps us understand your experiences."
  },
  {
    "type": "p",
    "text": "I tend to ask quite a few questions during sessions. Sometimes it’s because I need more context, sometimes because I want to help you reflect on something you’ve mentioned, and sometimes because I want to slow a conversation down and understand something a little more deeply."
  },
  {
    "type": "p",
    "text": "Everyone talks differently, too. Some people find it easier to talk at length, while others need a little more encouragement and prompting. I’ll try to figure out what helps you open up. I don’t expect you to do it the way someone else would."
  },
  {
    "type": "h2",
    "text": "4. Looking beyond the immediate concern"
  },
  {
    "type": "p",
    "text": "We’ll spend time on what’s bothering you right now. When it’s relevant, I also like to look at the bigger picture."
  },
  {
    "type": "p",
    "text": "For example, if you’re coming to therapy because of a difficult friendship, we’ll begin by understanding what’s happening in that relationship."
  },
  {
    "type": "p",
    "text": "But we might also explore how you generally navigate relationships, how you communicate your needs, whether setting boundaries feels difficult, or whether there are certain expectations you have of yourself and others that influence these interactions."
  },
  {
    "type": "p",
    "text": "Sometimes, the way we speak about ourselves, the rules we hold ourselves to, and the expectations we carry can tell us something important about our experiences."
  },
  {
    "type": "p",
    "text": "If I notice a pattern emerging across different situations, I might bring it up and ask whether you’ve noticed it too."
  },
  {
    "type": "p",
    "text": "This doesn’t mean every conversation needs to turn into an exploration of your childhood or family dynamics. We’ll explore those experiences when they are relevant to understanding what you’re currently navigating."
  },
  {
    "type": "p",
    "text": "I want us to understand what’s happening, and also what might be feeding it and keeping it going."
  },
  {
    "type": "h2",
    "text": "5. You don’t have to figure everything out at once"
  },
  {
    "type": "p",
    "text": "Sometimes people come to therapy with several concerns they’d like to work on."
  },
  {
    "type": "p",
    "text": "You might be struggling with anxiety, having difficulties in your relationships, feeling unhappy at work and simultaneously trying to understand yourself better."
  },
  {
    "type": "p",
    "text": "Taking all of it on at once can be a lot."
  },
  {
    "type": "p",
    "text": "When that happens, we’ll work out what matters most to you right now. We might rate different concerns based on how much they’re affecting you, discuss what needs immediate attention and identify other areas we can gradually explore."
  },
  {
    "type": "p",
    "text": "I want you to have an active role in deciding what we work on. You don’t need to follow a predetermined sequence of topics simply because we’re in therapy."
  },
  {
    "type": "p",
    "text": "We’ll figure out where to begin together."
  },
  {
    "type": "h2",
    "text": "6. What happens when things get emotional?"
  },
  {
    "type": "p",
    "text": "You might cry during your first session. You might feel frustrated, anxious, confused or find yourself discussing something you haven’t spoken about in a long time."
  },
  {
    "type": "p",
    "text": "There’s no particular way you’re supposed to behave in therapy."
  },
  {
    "type": "p",
    "text": "If you find yourself crying, I won’t immediately try to stop you or rush you into explaining what’s happening. Sometimes you need a little space to experience an emotion before we try to make sense of it."
  },
  {
    "type": "p",
    "text": "If I notice that a conversation is becoming overwhelming, or that you’re getting more and more distressed, I might gently bring your attention to what’s happening."
  },
  {
    "type": "p",
    "text": "We could pause, take a few breaths, notice where you’re experiencing the emotion in your body or try a grounding exercise."
  },
  {
    "type": "p",
    "text": "Sometimes that might mean something as simple as taking a few sips of water, noticing the sensations around you or taking a moment away from the conversation."
  },
  {
    "type": "p",
    "text": "We don’t have to push through every difficult conversation just because we’ve started it. We can slow down, take a step back or shift our focus when necessary."
  },
  {
    "type": "p",
    "text": "I want you to be able to look at difficult things without having to manage all of it on your own."
  },
  {
    "type": "h2",
    "text": "7. Therapy isn’t about agreeing with everything you say"
  },
  {
    "type": "p",
    "text": "I think feeling understood and validated matters a lot in therapy."
  },
  {
    "type": "p",
    "text": "There might be times when I tell you that your reactions make sense given what you’ve experienced, or that I can understand why a particular situation feels overwhelming."
  },
  {
    "type": "p",
    "text": "Validating you doesn’t mean I’ll agree with every thought, behaviour or conclusion."
  },
  {
    "type": "p",
    "text": "Sometimes we’ll explore whether certain ways of responding are actually helping you move towards the things you want in life."
  },
  {
    "type": "p",
    "text": "We might look at whether a behaviour is aligned with your values, whether certain fears are influencing your decisions, or whether something that once helped you feel safe is now making things more difficult."
  },
  {
    "type": "p",
    "text": "I’m not judging you or saying you’re doing something wrong when we do this. I want you to understand yourself better and see what choices you have."
  },
  {
    "type": "p",
    "text": "And if I misunderstand something, I want you to correct me. You’re allowed to disagree with me, question something I’ve said and tell me when an approach isn’t working."
  },
  {
    "type": "p",
    "text": "What you think counts here."
  },
  {
    "type": "h2",
    "text": "8. Will I give you advice or tell you what to do?"
  },
  {
    "type": "p",
    "text": "You might come to therapy hoping someone will finally tell you what decision to make."
  },
  {
    "type": "p",
    "text": "Should I break up with my partner? Should I change careers? Should I confront my parents? Should I give this relationship another chance?"
  },
  {
    "type": "p",
    "text": "I understand why having someone give you a definite answer might feel reassuring."
  },
  {
    "type": "p",
    "text": "I don’t think it’s my job to make these decisions for you, though."
  },
  {
    "type": "p",
    "text": "Instead, we’ll explore the different factors influencing your decisions, the things that matter to you, the fears you might be navigating and the possible consequences of different choices."
  },
  {
    "type": "p",
    "text": "I might offer suggestions, introduce a different perspective or help you consider something you haven’t thought about before."
  },
  {
    "type": "p",
    "text": "In the end, I want you to feel confident enough to make decisions that make sense for your own life."
  },
  {
    "type": "h2",
    "text": "9. Sometimes therapy involves more than talking"
  },
  {
    "type": "p",
    "text": "Talking is a big part of therapy, and we’ll do other things too."
  },
  {
    "type": "p",
    "text": "Depending on what we’re exploring, I might bring in practical exercises, worksheets, reflective questions or activities that help you understand certain patterns and develop specific skills."
  },
  {
    "type": "p",
    "text": "We might work on emotional regulation, communication, boundaries, understanding thought patterns, managing uncertainty or developing healthier ways of responding to difficult situations."
  },
  {
    "type": "p",
    "text": "Sometimes I’ll suggest something to reflect on or practise between sessions."
  },
  {
    "type": "p",
    "text": "These aren’t tests, and nobody’s grading your therapy homework. It’s a way to keep thinking about what we discussed once the session is over."
  },
  {
    "type": "p",
    "text": "We’ll use approaches and activities that are relevant to your concerns and goals."
  },
  {
    "type": "h2",
    "text": "10. How do we end the first session?"
  },
  {
    "type": "p",
    "text": "Towards the end of our session, we’ll spend some time revisiting what we’ve discussed."
  },
  {
    "type": "p",
    "text": "I’ll usually summarise a few things that stood out to me, share some reflections and discuss possible areas we’d like to explore further."
  },
  {
    "type": "p",
    "text": "If there’s something I think might be helpful to practise or reflect on before our next session, we’ll discuss that too."
  },
  {
    "type": "p",
    "text": "If you’re experiencing difficulties with self-esteem, for example, we might begin with a small exercise involving identifying two things you appreciated about yourself during the week."
  },
  {
    "type": "p",
    "text": "I won’t hand you a long list of things to fix before we meet again. It’ll be something manageable that connects with what we’re working on."
  },
  {
    "type": "p",
    "text": "I’ll also leave some time for any questions you might have."
  },
  {
    "type": "h2",
    "text": "A few things you should know before booking"
  },
  {
    "type": "h3",
    "text": "Confidentiality"
  },
  {
    "type": "p",
    "text": "What you share is confidential. The exceptions are a serious risk of harm to you or someone else, a child being harmed or at risk, or a legal requirement. Where it’s safe, I’ll talk to you first. In an immediate emergency, I may contact your emergency contact without your consent."
  },
  {
    "type": "p",
    "text": "We’ll go over this on the discovery call, and it’s in the consent form you sign before your first session."
  },
  {
    "type": "h2",
    "text": "Who I work with"
  },
  {
    "type": "p",
    "text": "I currently work with adults aged 18 and above through online therapy sessions."
  },
  {
    "type": "p",
    "text": "I generally work with mild to moderate concerns and assess suitability based on individual needs. If your concerns require a different level of support or specialised intervention, I’ll discuss appropriate referral options with you."
  },
  {
    "type": "h2",
    "text": "You can ask me questions too"
  },
  {
    "type": "p",
    "text": "Therapy is about your experiences. I also get that knowing a bit about the person you’re talking to can help you feel comfortable."
  },
  {
    "type": "p",
    "text": "If you want to ask me something about how I work, or even something relatively simple that helps you feel more at ease, you’re welcome to."
  },
  {
    "type": "hr"
  },
  {
    "type": "h2",
    "text": "A final thought"
  },
  {
    "type": "p",
    "text": "You don’t need to come to therapy with a list of perfectly organised problems, a clear understanding of your emotions or a set of goals you’re already working towards."
  },
  {
    "type": "p",
    "text": "You don’t need to know what to say, how much to share or whether what you’re experiencing is serious enough to deserve attention."
  },
  {
    "type": "p",
    "text": "You can come in confused, unsure, overwhelmed or just curious about yourself."
  },
  {
    "type": "p",
    "text": "We’ll start wherever you are."
  },
  {
    "type": "p",
    "text": "You won’t have everything figured out by the end of the first session, and you don’t have to. We’ll start making sense of it, one conversation at a time."
  }
];

const bodyStyle = {
  fontFamily: "'EB Garamond', serif",
  fontSize: "clamp(1rem, 2vw, 1.2rem)",
  color: "var(--tbe-dark-brown)",
  opacity: 0.88,
  lineHeight: 1.8,
  marginBottom: "1.5rem",
};

const h2Style = {
  fontSize: "clamp(1.7rem, 3.6vw, 2.6rem)",
  color: "var(--tbe-dark-wine)",
  letterSpacing: "-0.015em",
  lineHeight: 1.15,
  marginTop: "4.5rem",
  marginBottom: "1.5rem",
};

const h3Style = {
  fontStyle: "italic",
  fontSize: "clamp(1.3rem, 2.4vw, 1.7rem)",
  color: "var(--tbe-warm-brown)",
  letterSpacing: "-0.01em",
  lineHeight: 1.2,
  marginTop: "2.5rem",
  marginBottom: "1rem",
};

const quoteStyle = {
  ...bodyStyle,
  fontStyle: "italic",
  color: "var(--tbe-warm-brown)",
  borderLeft: "2px solid var(--tbe-dusty-coral)",
  paddingLeft: "1.5rem",
  margin: "2rem 0",
};

function Block({ b }) {
  switch (b.type) {
    case "h2":
      return (
        <h2 className="font-display" style={h2Style}>
          {b.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="font-display" style={h3Style}>
          {b.text}
        </h3>
      );
    case "quote":
      return <blockquote style={quoteStyle}>{b.text}</blockquote>;
    case "hr":
      return (
        <div
          aria-hidden="true"
          style={{ height: "1px", background: "rgba(47,35,35,0.14)", margin: "4.5rem 0 0" }}
        />
      );
    default:
      return <p style={bodyStyle}>{b.text}</p>;
  }
}

export default function FirstTherapySession() {
  return (
    <>
      <Head>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={PAGE_URL} />

        <meta property="og:type" content="website" />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={OG_IMAGE} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />

        <JsonLd data={breadcrumb} />
      </Head>

      <div style={{ minHeight: "100svh", backgroundColor: "var(--tbe-cream)", overflowX: "hidden" }}>
        <Navbar visible={true} />

        <main id="main-content">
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
            <div className="relative max-w-4xl mx-auto">
              <motion.h1
                initial={{ y: 24 }}
                animate={{ y: 0 }}
                transition={{ duration: 1.3, ease: "easeOut" }}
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
                {heading}
              </motion.h1>
              <motion.p
                initial={{ y: 24 }}
                animate={{ y: 0 }}
                transition={{ duration: 1.3, delay: 0.18, ease: "easeOut" }}
                style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "clamp(1.1rem, 2.2vw, 1.35rem)",
                  color: "var(--tbe-dark-brown)",
                  opacity: 0.78,
                  maxWidth: "38rem",
                  lineHeight: 1.7,
                }}
              >
                {lede}
              </motion.p>
            </div>
          </section>

          <div className="max-w-3xl mx-auto px-6 md:px-12" style={{ paddingBottom: "6rem" }}>
            <div className="mb-16" style={{ height: "1px", background: "rgba(47,35,35,0.14)" }} />

            {blocks.map((b, i) => (
              <Block key={i} b={b} />
            ))}

            <div className="text-center" style={{ marginTop: "5rem" }}>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp("first_therapy_session")}
                className="btn-primary"
                style={{ textDecoration: "none" }}
              >
                Book a free discovery call&nbsp;→
              </a>
            </div>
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
