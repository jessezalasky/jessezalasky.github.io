import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, TrendingUp, Users } from 'lucide-react';

const rotatingWords = ['sells', 'converts', 'resonates', 'connects', 'performs'];

// Add an `image` path to any project or post to replace its placeholder.
const projects = [
  {
    title: "Raley's Campaigns",
    category: "Email, Radio & iOS + Andriod Apps",
    impact: "Ran email and radio from start to finish and managed in-store graphics and audio. Emails reached 1M+ subscribers.",
    wide: true,
    // Add `image`, `link` and `cta` to each sample when ready.
    samples: [
      { title: "Email", description: "Wrote subject lines and email body copy. Developed, tested, & sent emails in Salesforce.", image: "/email.webp", previewImage: "/raleysemailbday.jpg", cta: "View Emails" },
      { title: "Radio", description: "Wrote scripts, directed voice talent, and trafficked final audio files to paid ad partners.", previewAudio: "/raleys-radio-2.mp3", previewImage: "/sound.jpg", cta: "Hear a Sample" },
      { title: "iOS & Andriod App", description: "Copywriter, app page developer, and UX designer.", previewImage: "/raleysapp.jpg", cta: "Check it Out" }
    ]
  },
    {
    title: "Bay Alarm",
    category: "Security Tech ($1B Company)",
    impact: "Led full-funnel content strategy. Wrote landing pages, SEO blogs, and Help Center copy.",    
    sample: "Landing page",
    image: "/bayalarmsnip1.jpg",
    link: "https://www.bayalarm.com/support-center/",
    cta: "Check Out the Help Center"
  },
  {
    title: "Penhall Construction",
    category: "Internal Communications",
    impact: "Wrote a monthly internal newsletter with Penhall's stakeholders.",
    sample: "Newsletter sample",
    image: "/penhallposter1.jpg",
    link: "/EmployeeApp_Poster.pdf",
    cta: "Read an Issue"
  },
  {
    title: "Food City Mi Club",
    category: "Loyalty Launch",
    impact: "Concepted 'Siempre Savings' tagline and wrote launch copy for bilingual loyalty program.",
    sample: "Launch creative",
    image: "/miclub1.jpg",
    link: "https://www.mifoodcity.com/mi-club/offers-and-savings",
    cta: "View Loyalty Program"
  },
  {
    title: "South Fork Instruments",
    category: "Industrial Engineering",
    impact: "Wrote technical content, white papers, product pages, landing pages, blogs, and paid ads.",
    sample: "White paper",
    image: "/southfork1.jpg",
    link: "/SFI-Tech-Brief-What-Makes-Foam-So-Difficult.pdf",
    cta: "Read the White Paper"
  }
];
// Write your raleys.com story here. Each block is one section of the popup.
// Add as many paragraphs or sections as you like. `image` is optional.

const rebuildPost = {
  title: "Rebuilding raleys.com",
  category: "Web Content",
  sections: [
    {
      heading: "The Project",
      paragraphs: [
        "As part of a complete redesign of raleys.com, Raley's was moving its ecommerce experience from a third-party platform to an internally managed solution. That meant more than a new website. It was an opportunity to rethink how the company's content was organized, presented, and maintained.",
        "The existing site had more than 500 pages, many of which were outdated, underperforming in search, or organized without a consistent content hierarchy. The goal was to audit the entire site, identify what was worth keeping, improve what needed work, and build a more intentional content experience from the ground up."
      ]
    },
    {
      heading: "My Role",
      paragraphs: [
        "I owned the content migration from beginning to end, serving as the primary point person for auditing, organizing, optimizing, and rebuilding the site's content in Bloomreach CMS.",
        "Beyond transferring pages, I developed the new sitemap and content structure, worked with marketing leadership and department heads to identify business-critical content, and collaborated with internal teams to make sure the new experience supported both customer needs and business priorities."
      ]
    },
    {
      heading: "The Approach",
      paragraphs: [
        "I started with a comprehensive audit of the existing website, using spreadsheets to catalog more than 500 pages and evaluate their performance, relevance, and business value. For SEO-driven content, I established performance thresholds based on search rankings and organic traffic. I also worked directly with marketing leadership and department heads to identify important business pages that might not have performed well in search but still needed a place in the new experience.",
        "From there, I determined which pages to retain, rewrite, consolidate, or remove, while identifying opportunities for entirely new content. I developed a new sitemap, restructured landing pages, refreshed copy, and addressed longstanding content issues like missing metadata, missing image alt text, outdated information, and broken links.",
        "Once the content strategy and structure were established, I rebuilt the pages in Bloomreach, working through each one systematically and managing the project through Adobe Workfront. I also handled content QA to ensure pages were accurate, consistent, accessible, and ready for launch."
      ]
    },
    {
      heading: "The Result",
      paragraphs: [
        "The redesigned raleys.com launched successfully, with a significantly more organized and intentional content experience. The new site improved navigation and usability for customers while making content management more consistent and efficient behind the scenes.",
        "Just as importantly, bringing ecommerce operations in-house gave Raley's greater control over promotions, product launches, creative, and the overall customer experience. My work helped establish the content structure and processes needed to support that transition, making future updates easier to manage and ensuring new content had a clear purpose rather than simply being added to the site."
      ]
    }
  ]
};

const appPost = {
  title: "iOS & Android App",
  category: "Raley's Campaigns",
  sections: [
    {
      heading: "The Project",
      paragraphs: [
        "Raley's iOS and Android app needed to show shoppers what it could do for them, from tracking Something Extra points to catching weekly promotions. My work covered app landing pages, a new Something Extra dashboard and how-to videos.",
        "Additional placeholder text describing the goals of the app landing page."
      ]
    },
    {
      heading: "My Role",
      paragraphs: [
        "I built the app landing pages, wireframed the new Something Extra loyalty program dashboard and laid out its UX logic, and wrote the scripts for promotional videos."
      ]
    },
    {
      heading: "The Approach",
      paragraphs: [
        "In Bloomreach, I built new landing pages for the app based on the updated website sitemap I created. App content featured many of the same content landing page as the web, so optimized existing content and new landing page conent I wrote worked for both platforms.",
        "For the loyalty dashboard, my idea was to make Something Extra feel as much like a game as possible. I wanted shoppers to have a reason to open the app, so I put their point progress up front and made it clear when weekly promotions were running. An explanation of how the program worked came further below the fold.",
        "I also wrote how-to video scripts showing the best ways to use the new app. The videos were posted on Raley's website and social channels."
      ]
    },
    {
      heading: "The Result",
      paragraphs: [
        "The pages, dashboard wireframe, and videos gave shoppers a way to discover the app, learn how to use it and engage with their rewards."
      ]
    }
  ]
};

const posts = [
  { label: "Username distribution chart", image: "/usernamelength11.jpg", stats: "2K upvotes | 400+ comments", url: "https://www.reddit.com/r/dataisbeautiful/comments/1u4bjua/oc_i_analyzed_11_million_reddit_usernames/" },
  { label: "r/nfl team sub chart", image: "/nflnumbersdrift1.jpg", stats: "600 upvotes | 250+ comments", url: "https://www.reddit.com/r/nfl/comments/1youvpg/how_much_do_nfl_team_subs_bleed_into_rnfl_i/" },
  { label: "r/baseball preseason report", image: "/mlbprzn1.jpg", stats: "1.2K upvotes | 470 comments", url: "https://www.reddit.com/r/baseball/comments/1s2mp00/i_tracked_data_for_every_mlb_team_subreddit_for/" }
];

const stats = [
  { number: "50K+", label: "Organic Search Clicks", icon: Zap },
  { number: "$5M+", label: "Revenue Growth Contributed To", icon: TrendingUp },
  { number: "1M+", label: "Email Subscribers Managed", icon: Users }
];

// Not linked yet. Turn into an <a href="..."> when the sample is ready.
const ReadSample = ({ href, label = "Read the Sample", className = "text-orange-600" }) => {
  const Tag = href ? "a" : "span";
  return (
    <Tag
      {...(href && { href, target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center gap-2 font-medium ${className}`}
    >
      {label} <ArrowRight size={18} />
    </Tag>
  );
};

const raleys = projects.find((p) => p.wide);
const gridProjects = projects.filter((p) => !p.wide);

export default function PortfolioConcept() {
  const emailSamples = [
    { title: "Yearly Birthday Email", image: "/email33.webp" },
    { title: "New Loyalty Launch Email", image: "/email22.webp" },
    { title: "$5 Monday Email", image: "/email.webp" }
  ];
  const [typedText, setTypedText] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(null);
  const [showRebuild, setShowRebuild] = useState(false);
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState(0);
  const [showRadioPreview, setShowRadioPreview] = useState(false);
  const [showAppPreview, setShowAppPreview] = useState(false);

  useEffect(() => {
    if (!showRebuild && !showEmailPreview && !showRadioPreview && !showAppPreview) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShowRebuild(false);
        setShowEmailPreview(false);
        setShowRadioPreview(false);
        setShowAppPreview(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [showRebuild, showEmailPreview, showRadioPreview, showAppPreview]);

  useEffect(() => {
    const word = rotatingWords[currentWordIndex];
    let currentIndex = 0;
    let pause;

    const typingInterval = setInterval(() => {
      if (currentIndex <= word.length) {
        setTypedText(word.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        pause = setTimeout(() => {
          setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
        }, 2000);
      }
    }, 100);

    return () => {
      clearInterval(typingInterval);
      clearTimeout(pause);
    };
  }, [currentWordIndex]);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-20 md:pt-0 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-8">
            <p className="text-2xl font-bold mb-1">Jesse Zalasky</p>
            <span className="text-orange-600 font-medium tracking-wider uppercase text-sm">
              Copywriter & Content Strategist
            </span>
            <p className="text-stone-600">Seattle, WA</p>
          </div>
        

          <h1 className="text-6xl md:text-8xl font-bold mb-12 leading-tight">
            I write copy that<br />{' '}
            <span className="text-orange-600 inline-block min-w-[280px] border-b-4 border-orange-600">
              {typedText}
              <span className="animate-pulse">|</span>
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-6 mb-20">
            <a
              href="mailto:jessezalasky@gmail.com"
              className="bg-stone-900 text-white px-8 py-4 font-medium hover:bg-orange-600 transition-all duration-300 flex items-center gap-2 group"
            >
              Let's Talk!
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 pb-16 md:pb-0 border-t-2 border-stone-200">
            {stats.map(({ number, label, icon: Icon }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-full">
                  <Icon className="text-orange-600" size={24} />
                </div>
                <div>
                  <div className="text-4xl font-bold text-stone-900">{number}</div>
                  <div className="text-stone-600 mt-1">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="py-32 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-16">Selected Work</h2>

          {/* Raley's feature band */}
          <div className="bg-[#B43B3C] text-white p-6 md:p-10 mb-8">
            <div className="text-sm text-white/80 mb-2">{raleys.category}</div>
            <h3 className="text-4xl font-bold mb-4">{raleys.title}</h3>
            <p className="text-lg mb-6 max-w-3xl">{raleys.impact}</p>


            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {raleys.samples.map((sample, i) => (
                <div key={sample.title} className="flex flex-col bg-white text-stone-900">
                  {sample.previewImage || sample.image ? (
                    <div className="h-48 w-full overflow-hidden bg-stone-100">
                      <img
                        src={sample.previewImage || sample.image}
                        alt={`${sample.title} sample`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-stone-100 text-stone-500 flex items-center justify-center">{sample.title}</div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <h4 className="text-2xl font-bold mb-4">{sample.title}</h4>
                    {sample.description && (
                      <p className="text-sm text-stone-600 leading-relaxed mb-4">
                        {sample.description}
                      </p>
                    )}
                    <div className="mt-auto">
                      {i === 0 && raleys.metrics?.boost && (
                        <div className="flex items-baseline gap-3 mb-4">
                          <div className="text-5xl font-bold text-[#B43B3C]">
                            {raleys.metrics.boost}
                          </div>
                          <div className="text-stone-600">{raleys.metrics.metric}</div>
                        </div>
                      )}
                      {i === 0 ? (
                        <button
                          type="button"
                          onClick={() => setShowEmailPreview(true)}
                          className="inline-flex items-center gap-2 font-medium text-orange-600"
                        >
                          {sample.cta || "Read the Sample"} <ArrowRight size={18} />
                        </button>
                      ) : i === 1 ? (
                        <button
                          type="button"
                          onClick={() => setShowRadioPreview(true)}
                          className="inline-flex items-center gap-2 font-medium text-orange-600"
                        >
                          {sample.cta || "Hear a Sample"} <ArrowRight size={18} />
                        </button>
                      ) : i === 2 ? (
                        <button
                          type="button"
                          onClick={() => setShowAppPreview(true)}
                          className="inline-flex items-center gap-2 font-medium text-orange-600"
                        >
                          {sample.cta || "Check it Out"} <ArrowRight size={18} />
                        </button>
                      ) : (
                        <ReadSample href={sample.link} label={sample.cta} />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* raleys.com rebuild strip */}
          <aside className="flex flex-wrap items-center justify-between gap-6 bg-stone-900 text-white border-l-8 border-[#B43B3C] p-8 mb-12">
            <div>
              <h3 className="text-3xl font-bold mb-1">Rebuilding raleys.com</h3>
              <p className="text-lg text-stone-300">Audited, organized, optimized, and rebuilt 500+ content pages.</p>
            </div>
            <button
              type="button"
              onClick={() => setShowRebuild(true)}
              className="bg-white text-stone-900 px-6 py-3 font-medium hover:bg-orange-600 hover:text-white transition-all duration-300 flex items-center gap-2"
            >
              See My Role <ArrowRight size={18} />
            </button>
          </aside>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {gridProjects.map((project, index) => (
              <article
                key={project.title}
                className={`flex flex-col bg-white border-2 border-stone-200 hover:border-orange-600 transition-all duration-300 overflow-hidden`}
                onMouseEnter={() => setIsHovered(index)}
                onMouseLeave={() => setIsHovered(null)}
              >
                {project.image ? (
                  <img src={project.image} alt={`${project.title} sample`} className="w-full h-auto" />
                ) : (
                  <div className="h-64 bg-stone-100 text-stone-500 flex items-center justify-center">{project.sample}</div>
                )}

                <div className="p-8 flex-1 flex flex-col">
                  <div className="text-sm text-stone-500 mb-2">{project.category}</div>
                  <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                  <p className="text-lg text-stone-700 mb-6">{project.impact}</p>


                  <div className="mt-auto">
                    {project.metrics && (
                      <div className="flex items-baseline gap-3 mb-4">
                        <div className={`text-5xl font-bold bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                          {project.metrics.boost}
                        </div>
                        <div className="text-stone-600">{project.metrics.metric}</div>
                      </div>
                    )}
                    <ReadSample href={project.link} label={project.cta} />
                  </div>
                </div>

                <div
                  className={`h-2 bg-gradient-to-r ${project.color} transform origin-left transition-transform duration-300 ${
                    isHovered === index ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DownvoteDB */}
      <section className="py-20 px-6 md:px-12 lg:px-24 bg-stone-900 text-white">
        <div className="max-w-6xl mx-auto">
          <a
            href="https://downvotedb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-gradient-to-r from-orange-600 to-pink-600 p-12 md:p-16 border-4 border-white/20 hover:border-white/40 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between gap-8 flex-wrap">
              <div className="flex-1 min-w-[240px]">
                <div className="text-white/80 text-sm font-medium mb-3 tracking-wider uppercase">
                  Side Project → Built with React + PostgreSQL
                </div>
                <h3 className="text-4xl md:text-5xl font-bold mb-4">DownvoteDB</h3>
                <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-6">
                I built a Reddit analytics platform that automatically collects and analyzes activity across 125+ subreddits every 24 hours. Using Claude as my AI development partner, I translated an idea into a fully functional data-driven product, directing the development process from database architecture to frontend design.
                </p>
                <div className="flex items-center gap-3 font-medium">
                  <span>See the Stats</span>
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
                </div>
              </div>

              <div className="bg-white/10 px-6 py-4 border-2 border-white/30 self-start">
                <div className="text-white/70 text-xs mb-1">Tech Stack</div>
                <div className="font-mono text-sm">React • Tailwind • PostgreSQL</div>
              </div>
            </div>
          </a>

          <h3 className="text-3xl font-bold mt-16 mb-8">Original Content that Went Viral on Reddit</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post) => (
              <a
                key={post.url}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block border-2 border-white/20 hover:border-orange-500 transition-all duration-300"
              >
                {post.image ? (
                  <img src={post.image} alt={post.label} className="w-full h-48 object-cover object-top" />
                ) : (
                  <div className="h-48 bg-white/10 text-stone-400 flex items-center justify-center text-center px-4">{post.label}</div>
                )}
                <div className="p-6">
                  <p className="font-bold mb-3">{post.stats}</p>
                  <span className="inline-flex items-center gap-2 text-orange-400 font-medium">
                    View the Thread <ArrowRight size={18} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-12 lg:px-24 bg-gradient-to-br from-orange-500 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 max-w-2xl mx-auto leading-tight">
            Let's talk about what my words can do for you.
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="https://www.linkedin.com/in/jesse-zalasky/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-stone-900 px-6 py-3 font-medium hover:bg-orange-600 hover:text-white transition-all duration-300 flex items-center gap-2"
            >
              Connect on LinkedIn
              <ArrowRight size={20} />
            </a>
            <a
              href="mailto:jessezalasky@gmail.com"
              className="bg-white text-stone-900 px-6 py-3 font-medium hover:bg-orange-600 hover:text-white transition-all duration-300 flex items-center gap-2"
            >
              Email Me
            </a>
          </div>
        </div>
      </section>

      {/* Email sample preview */}
      {showEmailPreview && (
        <div className="fixed inset-0 z-50 bg-stone-100 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-6 py-8 md:px-10">
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <div className="text-sm text-orange-600 font-medium uppercase tracking-wider mb-2">
                  Raley's Campaigns
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-stone-900">
                  {emailSamples[selectedEmail].title}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setShowEmailPreview(false)}
                className="shrink-0 font-medium text-stone-600 hover:text-orange-600"
              >
                ← Back to Portfolio
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {emailSamples.map((email, index) => (
                <button
                  key={email.title}
                  type="button"
                  onClick={() => setSelectedEmail(index)}
                  className={`px-5 py-3 font-medium transition-colors ${
                    selectedEmail === index
                      ? "bg-stone-900 text-white"
                      : "bg-white text-stone-600 hover:bg-stone-200"
                  }`}
                  aria-pressed={selectedEmail === index}
                >
                  {email.title}
                </button>
              ))}
            </div>
            <div className="flex justify-center bg-white p-4 md:p-8 shadow-sm">
              <img
                src={emailSamples[selectedEmail].image}
                alt={`Raley's ${emailSamples[selectedEmail].title}`}
                className="block w-full max-w-[600px] h-auto"
              />
            </div>
          </div>
        </div>
      )}

      {/* iOS & Android app preview */}
      {showAppPreview && (
        <div className="fixed inset-0 z-50 bg-stone-100 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-6 py-8 md:px-10">
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <div className="text-sm text-orange-600 font-medium uppercase tracking-wider mb-2">
                  Raley's Campaigns
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-stone-900">
                  iOS & Android App
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setShowAppPreview(false)}
                className="shrink-0 font-medium text-stone-600 hover:text-orange-600"
              >
                ← Back to Portfolio
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start bg-white p-6 md:p-10 shadow-sm">
              <article>
                {appPost.sections.map((section) => (
                  <section key={section.heading} className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">{section.heading}</h2>
                    {section.paragraphs.map((text, i) => (
                      <p key={i} className="text-lg text-stone-700 leading-relaxed mb-4">{text}</p>
                    ))}
                  </section>
                ))}
              </article>
              <div>
                <img
                  src={raleys.samples[2].previewImage}
                  alt="Raley's iOS and Android app landing page"
                  className="block w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Radio sample preview */}
      {showRadioPreview && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setShowRadioPreview(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Raley's Radio Sample"
            className="bg-white text-stone-900 max-w-2xl w-full p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <div className="text-sm text-orange-600 font-medium uppercase tracking-wider mb-1">
                  Raley's Campaigns
                </div>
                <h3 className="text-3xl font-bold">Radio Sample</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowRadioPreview(false)}
                className="font-medium text-stone-600 hover:text-orange-600"
              >
                Close ✕
              </button>
            </div>
            {/* Replace the src below with your actual audio file path */}
            <audio controls src={raleys.samples[1].previewAudio} className="w-full" />
          </div>
        </div>
      )}

      {/* Rebuild popup */}
      {showRebuild && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setShowRebuild(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={rebuildPost.title}
            className="bg-white text-stone-900 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-stone-200 flex justify-end px-6 py-3">
              <button type="button" onClick={() => setShowRebuild(false)} className="font-medium text-stone-600 hover:text-orange-600">
                Close ✕
              </button>
            </div>

            <article className="px-6 md:px-12 py-10">
              <div className="text-sm text-orange-600 font-medium uppercase tracking-wider mb-3">{rebuildPost.category}</div>
              <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">{rebuildPost.title}</h3>
              {rebuildPost.image && (
                <img src={rebuildPost.image} alt="raleys.com screenshot" className="w-full h-auto mb-10" />
              )}

              {rebuildPost.sections.map((section) => (
                <section key={section.heading} className="mb-10">
                  <h4 className="text-2xl font-bold mb-4">{section.heading}</h4>
                  {section.paragraphs.map((text, i) => (
                    <p key={i} className="text-lg text-stone-700 leading-relaxed mb-4">{text}</p>
                  ))}
                  {section.image && <img src={section.image} alt={section.heading} className="w-full h-auto mt-4" />}
                </section>
              ))}
            </article>
          </div>
        </div>
      )}

      <footer className="py-12 px-6 md:px-12 lg:px-24 bg-stone-950 text-stone-400 text-center">
        <p>© 2026 Jesse Zalasky</p>
      </footer>
    </div>
  );
}