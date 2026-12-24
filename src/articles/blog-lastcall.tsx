import { useState, type ComponentType, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Calendar, RotateCcw, Tag } from 'lucide-react'
import BlogNav from './BlogNav'
import BlogToc from './BlogToc'
import { Screenshot } from './lastcall-visuals'
import { HarnessScene } from './lastcall-harness'
import { BuildScene, ProofScene, WeekScene } from './lastcall-scenes2'
import { BufferScene, ClueScene, LookTwiceScene } from './lastcall-mechanisms'
import { QuickSwapDemo } from './lastcall-quickswap'
import { SellOutDemo } from './lastcall-sellout'
import { BannerDemo, EvidenceDemo, HeldEmailDemo, HushDemo, TeamAlertDemo } from './lastcall-scenes'
import { useBlogSeo, useReadingTime } from './useBlogSeo'

const TITLE = 'Lastcall: Pausing Scheduled Posts When Their Link Goes Out of Date'
const DESCRIPTION =
  "Joe Birch's Pokémon cards kept selling before their Buffer posts went out. How I built Lastcall in 17 days on the Buffer API to catch stale links in scheduled posts, and why it only acts when it can show proof."
const YOUTUBE_VIDEO_ID = '4-PQBvqACec'

const JOE_POST = 'https://buffer.com/resources/pokemon-cards/'
const QAJOBS_POST = 'https://buffer.com/resources/we-built-a-custom-workflow-with-the-buffer-api-and-tripled-our-x-impressions/'
const CONTEST = 'https://buffer.com/api/commit'
const API_REFERENCE = 'https://developers.buffer.com/reference.html'
const API_AUTH = 'https://developers.buffer.com/guides/authentication.html'
const APP = 'https://lastcall.subash-pandey.com'
const REPO = 'https://github.com/notsubash/LastCall'
const API_LIMITS = 'https://developers.buffer.com/guides/api-limits.html'

function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="font-display text-lg font-semibold text-foreground mb-3">
      {children}
    </h2>
  )
}

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-primary hover:underline">
      {children}
    </a>
  )
}

type Verdict = 'fresh' | 'stale' | 'checking' | 'cant' | 'held'

/** A Lastcall label, drawn the way the app draws it (colours from Lastcall's base.ts). */
function V({ k, children }: { k: Verdict; children: ReactNode }) {
  return <span className={`vchip vchip--${k}`}>{children}</span>
}

function PullQuote({ children, who, href }: { children: ReactNode; who: string; href: string }) {
  return (
    <figure className="pullquote">
      <blockquote>
        <p>{children}</p>
      </blockquote>
      <figcaption>
        <a href={href}>{who}</a>
      </figcaption>
    </figure>
  )
}

/** A staged scene with its caption. A small replay control sits in the scene's top-right gutter; it remounts the
    scene, so it plays from the start. */
function SceneFigure({ scene: Scene, children }: { scene: ComponentType; children: ReactNode }) {
  const [run, setRun] = useState(0)
  return (
    <figure className="lq-figure scene-figure">
      <div className="scene-frame">
        <Scene key={run} />
        <button type="button" className="scene-replay" title="Replay" aria-label="Replay this animation" onClick={() => setRun((r) => r + 1)}>
          <RotateCcw aria-hidden="true" />
        </button>
      </div>
      <figcaption>{children}</figcaption>
    </figure>
  )
}

function DemoVideo() {
  return (
    <figure>
      <div className="aspect-video rounded-xl overflow-hidden border border-border bg-card">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`}
          title="Lastcall demo: a product sells out, the post is held, the product returns, the post is restored"
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <figcaption>
        Under two minutes with Lastcall: a tee sells out, its post is held, the tee comes back, and the post returns to the queue.
      </figcaption>
    </figure>
  )
}

export default function BlogLastcall() {
  useBlogSeo({
    title: TITLE,
    description: DESCRIPTION,
    keywords: 'stale links in scheduled posts, Buffer API app, sold out product posts, Buffer Commit, Lastcall',
    ogImage: '/og-blog-lastcall.webp',
    datePublished: '2026-11-24',
    slug: 'building-lastcall',
  })
  const { articleRef, readingTimeRef } = useReadingTime()

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <BlogToc articleRef={articleRef} />
      <article ref={articleRef} className="post post--lastcall">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to blog
        </Link>

        <header className="mb-8">
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
            <span>By Subash Pandey</span>
            <span className="text-border">·</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <time dateTime="2026-11-24">November 2026</time>
            </span>
            <span className="text-border">·</span>
            <span ref={readingTimeRef}>9 min read</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4 leading-tight">
            {TITLE}
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed mb-5">
            An app that checks the links in your scheduled Buffer posts, and only pulls a post when it can prove the
            link is dead. Built in 17 days, for a problem a Buffer engineer wrote about.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {['TypeScript', 'Hono', 'SQLite', 'Buffer API'].map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-muted text-muted-foreground">
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>
        </header>

        <figure
          className="mb-8 bn-figure"
          role="img"
          aria-label="Lastcall's queue: four scheduled posts with their times and links. Two are Fresh, a job post is Stale because the job closed, and the hoodie post turns Stale when the hoodie sells out, then lifts out of the queue as Held."
        >
          <BannerDemo />
        </figure>

        <div className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-xs text-muted-foreground mb-6">
          Lastcall is retired, and its code is public: <A href={REPO}>github.com/notsubash/LastCall</A>. Its pages
          are still up at <A href={APP}>lastcall.subash-pandey.com</A>. I built Lastcall on the Buffer API for{' '}
          <A href={CONTEST}>Buffer Commit</A>, Buffer's build contest, between October 28 and November 13, 2026. The
          app screenshots below use made-up posts from Lastcall's preview build.
        </div>

        <hr className="border-border mb-10" />

        <div className="prose-custom">
          <section>
            <p>
              In June, Joe Birch, a senior engineer at Buffer, <A href={JOE_POST}>wrote about a side project</A>. He
              had more than 1,000 spare Pokémon cards to sell, so he built a Mac app that lists each card in his online
              store and queues a post about it through Buffer. Near the end, he admits one problem he hadn't solved:
            </p>
            <PullQuote who="Joe Birch, Buffer" href={JOE_POST}>
              Some cards have started selling before their scheduled posts go out, which means a post can point to a
              card that's no longer available.
            </PullQuote>
            <p>
              He was thinking about a script that watches his stock and finds the matching Buffer post, "but there are
              some complexities there I haven't worked out yet."
            </p>
            <p>
              He wasn't the only one. A week earlier, the founder of QualityAssuranceJobs.com{' '}
              <A href={QAJOBS_POST}>wrote on the same blog</A> that about 42% of people clicking through from their
              social posts had been landing on expired or closed job listings.
            </p>
            <p>
              Both stories describe the same gap. You write a post on Monday about something that's true on Monday.
              By Friday, when it publishes, the shirt has sold out or the job has closed. The post goes out anyway.
              Watch the Wednesday column below: that's where the two weeks split.
            </p>
            <SceneFigure scene={WeekScene}>
              The same post, the same week. The two weeks split on Wednesday, when the tee sells out.
            </SceneFigure>
            <p>
              Lastcall closes that gap. It connects to your Buffer account and checks the links in your scheduled
              posts. When a link goes bad, it emails you, or holds the post by moving it to your Buffer drafts. When
              the link comes back, it puts the post back in the queue, at its original time when it can.
            </p>
            <p>
              Every link gets one of four labels: <V k="fresh">Fresh</V> (still true), <V k="stale">Stale</V> (no
              longer true), <V k="checking">Checking</V> (one bad sign, waiting for a second look) or{' '}
              <V k="cant">Can't check</V> (Lastcall couldn't read it). Only Stale can lead to a hold, and a post
              Lastcall has moved to drafts shows as <V k="held">Held</V>.
            </p>
            <DemoVideo />
          </section>

          <section>
            <H2 id="worst-mistake">Why it only acts on proof</H2>
            <p>
              The quick version of this app is easy: fetch each link, look for the words "sold out", and pull the
              post. I didn't build that version, because of what happens when it's wrong.
            </p>
            <p>
              If Lastcall misses a sold-out page, you're no worse off than before you installed it. If it holds a post
              for a product that's still in stock, it has quietly cancelled your launch. So Lastcall has one rule above
              the rest: hold a post only when you can show the proof. When it can't read a page, it says <V k="cant">Can't check</V>
              and leaves the post alone.
            </p>
          </section>

          <section>
            <H2 id="trust-the-shop">Which clue decides</H2>
            <p>
              Before writing any checks, I opened 16 Shopify product pages from 9 stores by hand, plus job boards,
              event pages and videos. A Shopify store also publishes a product feed: a small file of stock data meant
              for apps, not people. The feed was right every time it answered. The pages weren't. One store's page
              carried an "out of stock" tag while its own feed said the product was in stock.
            </p>
            <p>
              So Lastcall reads its clues in a fixed order, strongest first, and the first one that answers decides.
              Text like "sold out" never decides. Here is that store's page:
            </p>
            <SceneFigure scene={ClueScene}>
                One real store page, read strongest first. The feed answered first and said in stock, so the post stays
                Fresh. A checker that read the "out of stock" tag would have held it.
              </SceneFigure>
            <p>
              The full rule list is in <A href={`${APP}/docs/verdicts`}>How Lastcall decides</A>, and the source it
              reads for each platform is in <A href={`${APP}/docs/coverage`}>Platforms and coverage</A>.
            </p>
            <p>
              The code that reads pages never makes the call. It only reports what it found, where and when, and a
              separate set of rules, under 100 lines, decides. So every verdict comes with its proof: open a <V k="stale">Stale</V> post
              and Lastcall shows which source it read, what that source said, and when.
            </p>
            <SceneFigure scene={EvidenceDemo}>
                A Stale post with its evidence open: the source, what it said, and when. Hold post moves it to your
                Buffer drafts.
              </SceneFigure>
            <p>
              It's also why I kept AI out of the decision. With fixed rules, the explanation is the rule that fired.
              With a model, I'd be guessing at why it decided. Lastcall's{' '}
              <A href={`${APP}/ai-transparency`}>AI transparency page</A> covers the rest: no model decides anything,
              your posts and links never go to an AI service, and the code was written with AI coding tools, then
              reviewed and tested.
            </p>
          </section>

          <section>
            <H2 id="look-twice">Weak clues get a second look</H2>
            <p>
              A page that answers "not found" might be gone for good, or the site might be having a bad minute. So one
              "not found" only makes a link <V k="checking">Checking</V>. Lastcall looks again ten minutes later and holds the post only if
              the second look agrees.
            </p>
            <p>
              Restoring is just as careful. A post held because the shop said "sold out" comes back only when the shop
              says "in stock" on two checks, five minutes apart. A page that loads isn't enough, because a sold-out
              page loads just fine.
            </p>
            <SceneFigure scene={LookTwiceScene}>
                One "not found" waits. The post is held only when a second look, ten minutes later, agrees.
              </SceneFigure>
            <p>
              One of these rules came from a review. I built Lastcall with Claude Code, and a review agent read every
              change that touched Buffer, sign-ins or the decision rules. I had treated a job that vanished from a
              company's job list as closed. The agent pointed out that a company can hide a job from its list and keep
              it open to anyone with the link. Now a job only counts as closed when its own page is gone, seen twice.
            </p>
          </section>

          <section>
            <H2 id="real-links">Testing it on 150 real links</H2>
            <p>
              Careful rules can still be wrong, so I built a test that runs Lastcall against the real web: 150 live
              product and job links whose true status the test can look up, each run through Lastcall and compared.
              Each square below is one link. The filled squares are the ones Lastcall would act on.
            </p>
            <SceneFigure scene={HarnessScene}>
              The accuracy test on November 9: 150 real links, one square each, compared with their known answers.
            </SceneFigure>
            <p>
              Every link Lastcall called <V k="stale">Stale</V> was stale. It caught 59 of the 62 stale links, and the three it missed
              were job pages still waiting for their second look. That's the price of looking twice. The three <V k="cant">Can't check</V>
              links were on Amazon, Etsy and Kickstarter, which don't allow automated checks.
            </p>
            <p>
              The same test decides whether Lastcall may act on its own. It runs every night, and if a run finds even
              one wrong Stale, Lastcall stops holding posts by itself and only emails you until the next clean run.
            </p>
            <p>
              A second check is public. The <A href={`${APP}/proof`}>Proof page</A> lists 45 live pages on 22
              platforms, with at least one still-true and one no-longer-true page for each, and the right answer
              written down before Lastcall read them. On November 9 it got all 45 right. It reaches different sites
              too: in the 150-link test every catch came from a shop's feed, and here most came from looking twice.
            </p>
            <SceneFigure scene={ProofScene}>
              The public live check on November 9: 45 pages on 22 platforms, all answered right. Most were caught by
              looking twice, the opposite of the 150-link test, where every catch came from a shop's feed.
            </SceneFigure>
            <p>
              Both tests have limits. Most of the 150 links come from Shopify and WooCommerce stores, the easiest case.
              Its three closed jobs are made-up links, not real jobs that closed. And it only sees products a store
              still lists, so it missed the one real bug I've found so far: two deleted products redirected to a page
              too big for Lastcall to read, and sat at <V k="cant">Can't check</V> until I fixed it. That's the safe way to fail, since
              Can't check never moves a post.
            </p>
          </section>

          <section>
            <H2 id="good-guest">Checking sites it doesn't own</H2>
            <p>
              Lastcall reads pages it doesn't own, so it tries to behave like a polite visitor. It names itself in
              every request, waits 5 seconds between requests to the same site, and backs off for as long as a site
              asks. Amazon's terms forbid automated checks, and Etsy and Kickstarter block them, so their links show
              <V k="cant">Can't check</V>, and Lastcall doesn't try to get around that. Site owners can see exactly what it sends on{' '}
              <A href={`${APP}/about-checker`}>About the checker</A>.
            </p>
            <p>
              Fetching links that users supply is also a security risk, because a link can point at the server's own
              private network. Lastcall checked each site's address before fetching it, but the fetch then looked the
              address up a second time, so a site could give the check a safe answer and the fetch a private one. On
              the last day of the contest I made the check and the connection share one lookup.
            </p>
          </section>

          <section>
            <H2 id="buffer-api">Three surprises in the Buffer API</H2>
            <p>
              Buffer can't tell an app when something changes, so Lastcall has to ask. I gave it a budget of 12 Buffer
              requests per user per day, and hourly syncs alone would have spent 24. So it reads your queue every three
              hours, and again when you open the app. Checking a link doesn't touch Buffer at all, so links are checked
              far more often: every 15 minutes, and every 5 in the last 20 minutes before a post goes out.
            </p>
            <SceneFigure scene={BufferScene}>
                Everything Lastcall sends for one post, in order. Checking the shop costs Buffer nothing. A hold costs
                two requests, because Lastcall reads the post right before it edits it.
              </SceneFigure>
            <p>
              <strong>Every edit has to resend the text.</strong> On day one, before any app code, I scheduled test
              posts on a throwaway Bluesky account and tried to move one to drafts.{' '}
              <A href={API_REFERENCE}>Buffer's API reference</A> says a field you leave out of an edit stays as it was,
              so I sent only the change. Buffer rejected it with "Post must have either text or media". Once I sent the
              text back with each edit, the post went to drafts and back to its original time with its image intact.
              That's why a hold reads the post first.
            </p>
            <p>
              <strong>Refresh tokens work once.</strong> <A href={API_AUTH}>Sending a used one again</A> cancels every
              token for that sign-in, and the user has to sign in again. Two background jobs refreshing at the same
              moment would do exactly that, so only one part of Lastcall refreshes tokens and everything else waits
              for it.
            </p>
            <p>
              <strong>The request allowance is shared.</strong>{' '}
              <A href={API_LIMITS}>Buffer gives each app one allowance</A> for all of its users, judges included, so
              every request goes through one gate that counts it, and Lastcall can't send a publish request at all.
              The whole demo, from signing in to deleting the sample post, takes 8 requests.
            </p>
            <p>
              Lastcall also writes down every edit before sending it. If Buffer's answer gets lost, it re-reads the
              post a minute later and records what Buffer actually shows, so it never believes a post is held when it
              isn't.
            </p>
          </section>

          <section>
            <H2 id="your-queue">What it changes in your queue</H2>
            <p>
              Lastcall never publishes anything and never rewrites a post on its own. It moves posts between your
              queue and your drafts, and it steps back as soon as you step in: if you change a held post in Buffer
              yourself, Lastcall lets it go.
            </p>
            <p>
              Two tools build on the hold. <strong>Quick Swap</strong> fixes a held post: give it a new link, like a
              restock sign-up or another job, and Lastcall checks it first. Only if it's <V k="fresh">Fresh</V> does Lastcall swap that
              one link and put the post back.
            </p>
            <SceneFigure scene={QuickSwapDemo}>
                Quick Swap on a held post: the new link is checked first, and only that link changes before the post
                goes back in the queue.
              </SceneFigure>
            <p>
              <strong>Hush</strong> is a pause button for bad news or an outage. It holds every post due in the next 24
              hours, 72 hours or 30 days, and nothing comes back until you unhush, not even a post whose product
              restocks. <A href={`${APP}/docs/holds`}>Holds and restores</A> covers both tools.
            </p>
            <SceneFigure scene={HushDemo}>Hush over the next 72 hours: each post due in that window is held, one by one.</SceneFigure>
            <p>
              Not every problem is a reason to hold. A page can be in stock and still make a bad post, because the
              preview card under the link has no title or a broken image. Lastcall shows that on the post in the app,
              but never emails or holds for it. Emails are kept for things that make a post untrue.
            </p>
          </section>

          <section>
            <H2 id="what-you-see">What you see in the app</H2>
            <p>
              The top of the queue is one sentence: "2 posts need you", or "All 6 checked posts are still true". That
              sentence meets the same bar as a hold. "Still true" only counts posts whose stock or status Lastcall
              actually read, and a queue with any post Lastcall can't read is never told it's all fine.
            </p>
            <Screenshot
              src="/blog/lastcall/queue-head.webp"
              alt="The top of Lastcall's timeline. The headline reads 2 posts need you. Under it: 14 upcoming, 13 with links, 8 read at the source, 1 blocked, 1 checking. Two cards: a sold-out coffee post due in 2 hours and a closed job post due in 2 days. Below, counts of 2 Stale, 1 Held, 2 Can't check, 8 Fresh and 1 No link, with the last sync and next check times."
              caption="The headline counts what needs you. The line under it says how much of the queue Lastcall read at the source."
              width={1400}
              height={649}
            />
            <p>
              Insights uses only what Lastcall already has, since Buffer gives apps no engagement numbers and every
              extra request comes out of the shared allowance. It shows which links several posts depend on, the posts
              Lastcall can't vouch for and why, how much of your queue it can read, and what it caught and restored in
              the last 7 or 30 days.
            </p>
            <Screenshot
              src="/blog/lastcall/insights-reach.webp"
              alt="One link, many posts on Lastcall's Insights page. A winter-roast product link marked Fresh runs as a line across the next 30 days with six post markers on four channels. A job link marked Stale has two posts on one channel, its line shaded."
              caption="One link, many posts: each line is a link, each dot a post that depends on it. If the Stale job link stays dead, both of its posts go with it."
              width={1400}
              height={477}
            />
            <p>
              Emails follow the same rule: one per change, the verdict first in the subject ("Stale:", "Held:",
              "Restored:"), and one button. You can switch to a daily digest at 08:00 instead. One email comes before
              anything happens: if a link can't be checked and its post is due within two hours, Lastcall tells you,
              because that's a post it can't protect.
            </p>
            <SceneFigure scene={HeldEmailDemo}>One email per change: Held when the bags sell out, Restored when they're back.</SceneFigure>
            <p>
              A team can get the same messages in a Discord or Slack channel, so whoever is on shift sees them, not
              only the account owner's inbox. They go out at once, even when emails come as a digest. Setting one up
              takes a webhook URL; <A href={`${APP}/docs/team-alerts`}>Team alerts</A> has the steps.
            </p>
            <SceneFigure scene={TeamAlertDemo}>The same Held alert in a Slack channel and a Discord channel, with its evidence line.</SceneFigure>
          </section>

          <section>
            <H2 id="taking-it-on">How the 17 days went</H2>
            <p>
              Buffer opened its <A href={CONTEST}>Buffer Commit</A> contest at the end of October: 17 days to build
              something useful on the Buffer API, signed in through Buffer, working with real posts. Joe was one of its
              three judges, so picking his problem meant I couldn't get away with half an answer.
            </p>
            <p>
              Day one was the Buffer test above, with no app code. If a post couldn't leave the queue and come back
              exactly as it was, there was no product. Then I pushed one real post through the whole chain before
              finishing any single piece: sign in, read the queue, check one link, decide, hold, restore. It was rough,
              but on day three it worked end to end on a live server. About two-thirds of the code came after November
              5. A second review agent checked each stage against real test results before I moved on, and it didn't
              accept a commit message as proof of anything.
            </p>
            <SceneFigure scene={BuildScene}>
              The 17 days. The loop worked on day three, and about two-thirds of the code came after November 5.
            </SceneFigure>
            <p>
              Judges needed something they could break, so the demo shop is a made-up brand with a T-shirt, a gig, a
              job opening and a cap. Press "Mark sold out" on an item, and Lastcall checks every post that links there
              straight away. Set a page to "Not found" instead, and the post stays at <V k="checking">Checking</V> until the second look.
            </p>
            <SceneFigure scene={SellOutDemo}>
                The <A href="https://lastcall-shop.subash-pandey.com/products/lastcall-tee">live demo shop</A> selling out. The shop's own feed
                changes first, then the post that links there goes from Fresh to Stale. Anyone can do this, and the shop
                resets every hour.
              </SceneFigure>
          </section>

          <section>
            <H2 id="still-open">What it can't do yet</H2>
            <p>
              Joe's own setup would be split. His store runs on WooCommerce, which Lastcall can read when the store
              leaves its public product data switched on. His eBay listings would show <V k="cant">Can't check</V>.
            </p>
            <p>
              The second look has a cost too. A page that disappears less than ten minutes before its post goes out
              will still publish.
            </p>
          </section>

          <section>
            <H2 id="whats-next">What's next</H2>
            <p>Four things are next on the list.</p>
            <ul>
              <li>
                More platforms, each with tests on real pages. A new platform only counts as covered once it has live
                pages with known answers, the way the Proof page checks the current 22.
              </li>
              <li>Maybe signing in with other schedulers, not only Buffer. The link checks don't depend on Buffer.</li>
              <li>Tenant management, so one team can look after several brands or clients from one account.</li>
            </ul>
            <p>
              Joe wrote that there were complexities he hadn't worked out. Most of them came down to one question: how
              sure do you need to be before you touch someone's post? Lastcall's answer is a short list of rules, each
              of which can show its proof, and a plain <V k="cant">Can't check</V> whenever it can't.
            </p>
          </section>
        </div>


        <BlogNav />
      </article>
    </main>
  )
}
