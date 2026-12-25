export interface PostEntry {
  slug: string;
  title: string;
  description: string;
}

export interface PostGroup {
  heading: string;
  note?: string;
  posts: PostEntry[];
}

export interface Topic {
  slug: string;
  navLabel: string;
  pageTitle: string;
  seoTitle: string;
  metaDescription: string;
  cardDescription?: string;
  canonical: string;
  introParagraphs: string[];
  groups: PostGroup[];
}

const SITE_URL = "https://www.thebutterflyeffecttherapy.com";

export const topics: Topic[] = [
  {
    slug: "getting-married",
    navLabel: "Getting married?",
    pageTitle: "Getting married?",
    seoTitle:
      "Getting Married? Arranged Marriage | The Butterfly Effect",
    metaDescription:
      "Thinking about marriage, in an arranged or love marriage? Reflections on what you want, what to talk about, and how family expectations fit in.",
    cardDescription: "Arranged marriage, family expectations, and what you actually want.",
    canonical: `${SITE_URL}/blog/topics/getting-married`,
    introParagraphs: [
      "Whether it’s an arranged match, a love marriage or something your family is still figuring out, marriage rarely involves just two people. These are the pieces I’ve written for the questions people often carry quietly: What do I actually want? What should we talk about? What do I do when my family’s expectations and mine don’t match? Start wherever feels closest to where you are.",
    ],
    groups: [
      {
        heading: "Start with yourself",
        posts: [
          {
            slug: "questions-to-ask-yourself-before-marriage",
            title: "Questions to Ask Yourself Before Marriage",
            description:
              "Questions to sit with before you say yes, especially in an arranged marriage.",
          },
          {
            slug: "things-its-okay-to-want-in-marriage",
            title: "Things It’s Okay to Want in Marriage",
            description:
              "Wanting respect, privacy, ambition or space is not selfish.",
          },
          {
            slug: "arranged-marriage-family-approval",
            title: "Arranged Marriage and Family Approval",
            description: "Your family approves. How do you know if you do?",
          },
        ],
      },
      {
        heading: "Talk to your partner",
        posts: [
          {
            slug: "questions-to-ask-partner-before-marriage",
            title: "Questions to Ask Your Partner Before Marriage",
            description: "Conversations worth having before you commit.",
          },
          {
            slug: "mental-health-and-marriage",
            title: "Mental Health and Marriage",
            description:
              "How to talk about therapy, medication and emotional needs without shame.",
          },
          {
            slug: "good-wife-good-husband-expectations",
            title: "Good Wife, Good Husband: Expectations",
            description:
              "Where our ideas of a good spouse come from, and whether they’re yours.",
          },
        ],
      },
      {
        heading: "Your two families",
        posts: [
          {
            slug: "marriage-in-laws-family-boundaries",
            title: "Marriage, In-Laws and Family Boundaries",
            description:
              "Living arrangements, money, caregiving and boundaries to discuss early.",
          },
          {
            slug: "partner-or-family-fit-arranged-marriage",
            title: "Partner or Family Fit in Arranged Marriage",
            description:
              "Are you choosing a partner, or someone who fits into the family?",
          },
        ],
      },
      {
        heading: "If family pressure is part of this",
        posts: [
          {
            slug: "family-pressure-and-identity",
            title: "Family Pressure and Identity",
            description:
              "How to tell what you want apart from what you were taught to want.",
          },
          {
            slug: "parents-sacrifice-and-family-guilt",
            title: "Parents’ Sacrifice and Family Guilt",
            description:
              "When your parents’ sacrifice starts to feel like your responsibility.",
          },
          {
            slug: "why-do-i-keep-explaining-myself-to-my-parents",
            title: "Why Do I Keep Explaining Myself to My Parents?",
            description: "Why you over-explain, and what is underneath it.",
          },
          {
            slug: "does-your-course-teach-you-family-values",
            title: "Does Your Course Teach You Family Values?",
            description:
              "A question many of us get asked, and what sits beneath it.",
          },
        ],
      },
    ],
  },
  {
    slug: "log-kya-kahenge",
    navLabel: "Log kya kahenge?",
    pageTitle: "Log kya kahenge?",
    seoTitle: "Log Kya Kahenge? Questions to Ask Yourself | The Butterfly Effect",
    metaDescription:
      "When everyone around you is asking 'log kya kahenge?', it can be hard to hear your own answer. Questions to sit with when social judgement is making decisions for you.",
    cardDescription: "When social judgement is making decisions for you.",
    canonical: `${SITE_URL}/blog/topics/log-kya-kahenge`,
    introParagraphs: [
      "When everyone around you is asking 'log kya kahenge?', it can be hard to hear your own answer. These are the questions I'd encourage you to sit with — not to dismiss what others think, but to understand how much of your decision is actually yours.",
    ],
    groups: [
      {
        heading: "About therapy",
        posts: [
          {
            slug: "log-kya-kahenge-therapy",
            title: "Considering Therapy in an Indian Family? Here Are a Few Questions to Truly Ask Yourself",
            description:
              "Nine questions to sit with when the fear of judgement is getting in the way of seeking support.",
          },
        ],
      },
      {
        heading: "About independence",
        posts: [
          {
            slug: "how-to-tell-your-indian-parents-you-want-to-move-out",
            title: "How to Tell Your Indian Parents You Want to Move Out",
            description:
              "What's happening psychologically, and how to approach the conversation without it becoming a constitutional crisis.",
          },
        ],
      },
      {
        heading: "About your appearance",
        posts: [
          {
            slug: "log-kya-kahenge-appearance",
            title: "What to Ask Yourself When People Have Opinions About Your Appearance",
            description:
              "Eight questions for when tattoos, piercings or a haircut become a family discussion.",
          },
        ],
      },
      {
        heading: "About academic pressure",
        posts: [
          {
            slug: "log-kya-kahenge-drop-year",
            title: "What to Ask Yourself When You Fail an Exam or Take a Drop Year",
            description:
              "Eight questions for when a disappointing result stops being about academics and starts being about everything else.",
          },
        ],
      },
    ],
  },
  {
    slug: "self-worth-and-relationships",
    navLabel: "Self-worth and relationships",
    pageTitle: "Self-worth and relationships",
    seoTitle: "Self-Worth and Relationships | The Butterfly Effect",
    metaDescription:
      "Reflections on self-worth and relationships: being chosen, people pleasing, anxious attachment, and staying yourself while you love someone.",
    cardDescription: "Being chosen, people pleasing, and staying yourself in love.",
    canonical: `${SITE_URL}/blog/topics/self-worth-and-relationships`,
    introParagraphs: [
      "A lot of us learn early to measure our worth by who chooses us, who needs us and how easy we are to be around. These are pieces I’ve written about that: being chosen, wanting to be loved properly, and staying yourself once someone is close.",
      "Start with whichever title catches you. They don’t need to be read in order.",
    ],
    groups: [
      {
        heading: "Who you are on your own",
        posts: [
          {
            slug: "why-its-important-to-have-an-inner-dialogue",
            title:
              "Why it's important to have an inner dialogue that's louder than the voices around you",
            description:
              "When everyone around you is certain who you should be, and you’re still working it out.",
          },
          {
            slug: "people-pleasing-isnt-a-personality-trait",
            title: "People Pleasing Isn't a Personality Trait — It's Something You Learned",
            description:
              "If you’ve always been “the easy one”, that might not just be who you are.",
          },
          {
            slug: "room-just-for-me",
            title: "Room, just for me",
            description: "A small room, just enough for one, and the life around it.",
          },
        ],
      },
      {
        heading: "Love and being chosen",
        posts: [
          {
            slug: "who-am-i-if-im-not-chosen",
            title: "Who am I if I'm not chosen?",
            description:
              "The uncomfortable question that shows up when someone doesn’t choose you.",
          },
          {
            slug: "why-has-love-always-felt-like-the-answer",
            title: "Why has love always felt like the answer for everything?",
            description:
              "Why so many problems seem to circle back to being loved properly.",
          },
          {
            slug: "decentering-men-in-a-world-that-revolves-around-husbands",
            title: "Decentering Men in a World That Revolves Around Husbands",
            description:
              "Why decentering men is more than a mindset shift in a culture like ours.",
          },
        ],
      },
      {
        heading: "Staying yourself in close relationships",
        posts: [
          {
            slug: "how-do-you-extend-yourself-without-overextending",
            title: "How do you extend yourself without overextending?",
            description:
              "Giving a little more than you should, in small ways, and where you end up in the process.",
          },
          {
            slug: "anxious-attachment-what-it-is-why-it-happens",
            title: "Anxious Attachment: What It Is, Why It Happens, and What Changes in Therapy",
            description:
              "Relief at a text reply, the drop when someone goes quiet, and what changes in therapy.",
          },
        ],
      },
    ],
  },
  {
    slug: "emotional-regulation",
    navLabel: "What even is emotional regulation?",
    pageTitle: "What even is emotional regulation?",
    seoTitle: "Emotional Regulation | The Butterfly Effect",
    metaDescription: "",
    cardDescription: "",
    canonical: `${SITE_URL}/blog/topics/emotional-regulation`,
    introParagraphs: [],
    groups: [],
  },
];

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}
