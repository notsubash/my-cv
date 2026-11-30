// Staged scenes for the Lastcall post, built with the stageshow kit (src/stageshow/kit, MIT). Parts are imported
// from their own files so only their CSS ships. Every scene plays once when it scrolls into view and rests on its
// poster: the payoff, which reduced motion, thumbnails and screenshots show.
//
// Words, labels and colours come from the Lastcall app (src/web/timeline.tsx, src/web/css/base.ts in that repo).
import { Stage } from '../stageshow/kit/stage'
import { Bar, Text, Window } from '../stageshow/kit/window'
import { Collapse, Roll, States } from '../stageshow/kit/motion'
import { BrandMark, Meter } from '../stageshow/kit/parts'
import { Button, Segmented } from '../stageshow/kit/controls'
import { LockScreen, Notification, Phone, WALLPAPER } from '../stageshow/kit/phone'
import type { Act } from '../stageshow/kit/act'
import './lastcall-quickswap.css'
import './lastcall-scenes.css'

type Tone = 'fresh' | 'stale' | 'held' | 'quiet'

/** Lastcall's mark, as the app draws it (src/web/static/demo-poster.html in that repo): three squares, a dashed gap,
    and the fourth square lifted out in pink. */
function LastcallMark({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 96 96" width={size} height={size} aria-hidden="true">
      <rect x="20" y="22" width="24" height="24" rx="6" fill="currentColor" />
      <rect x="20" y="50" width="24" height="24" rx="6" fill="currentColor" />
      <rect x="48" y="50" width="24" height="24" rx="6" fill="currentColor" />
      <rect x="49.5" y="23.5" width="21" height="21" rx="5" fill="none" stroke="#8f8f8f" strokeWidth="3" strokeDasharray="5 4" />
      <g transform="rotate(12 68 22)">
        <rect x="56" y="10" width="24" height="24" rx="6" fill="#ff5fae" />
      </g>
    </svg>
  )
}

function Chip({ tone, children }: { tone: Tone; children: string }) {
  return <span className={`lcs-chip lcs-chip--${tone}`}>{children}</span>
}

/* ── Evidence: open the proof on a Stale post, then hold it ──────────────── */

type Ev = { open: boolean; held: boolean }

async function evidenceScript(a: Act<Ev>) {
  await a.wait(800)
  a.mark('open')
  await a.click({ at: 'ev-show', x: 0.5, y: 0.5 })
  a.put({ open: true })
  await a.wait(2200)
  a.mark('hold')
  await a.click({ at: 'ev-hold', x: 0.86, y: 0.62 })
  a.put({ held: true })
  await a.move({ at: 'ev-hold', x: 0.5, y: 2.8 })
  await a.wait(2600)
}

export function EvidenceDemo() {
  return (
    <Stage
      width={720}
      height={330}
      compact={{ below: 560, width: 358, height: 320 }}
      initial={{ open: false, held: false }}
      poster={{ open: true, held: true }}
      script={evidenceScript}
      play="once"
      cursor={{ at: { wide: { x: 690, y: 310 }, compact: { x: 330, y: 300 } } }}
      className="lc ev"
    >
      {(s) => (
        <Window url="lastcall.subash-pandey.com" className="lcs-win">
          <div className="lcs-body">
            <Text className="lcs-day">Today, Saturday 7 November</Text>
            <div className="ev-post" data-held={s.held || undefined}>
              <div className="ev-time">
                <span className="lcs-clock">14:00</span>
                <Text className="lcs-meta">in 2 hours</Text>
              </div>
              <div className="ev-main">
                <Text wrap className="lcs-words">Last 20 bags of the Kenya AA. Ships Monday.</Text>
                <Text className="lcs-link">shop.example.com/kenya</Text>
                <Text className="lcs-meta">harbourcoffee on Bluesky</Text>
                <Button variant="secondary" size="small" className="ev-show" data-target="ev-show" data-cursor="pointer">
                  {s.open ? 'Hide evidence' : 'Show evidence'}
                </Button>
                <Collapse open={s.open}>
                  <div className="ev-proof">
                    <Text wrap className="ev-proof-text">
                      The shop's product feed said available=false at 12:00 UTC on 7 Nov, so this link is Stale: sold out.
                    </Text>
                  </div>
                </Collapse>
              </div>
              <div className="ev-side">
                <States
                  align="start"
                  value={s.held ? 'held' : 'stale'}
                  states={{ stale: <Chip tone="stale">Stale: sold out</Chip>, held: <Chip tone="held">Held: sold out</Chip> }}
                />
                <States
                  align="start"
                  className="ev-note"
                  value={s.held ? 'held' : 'stale'}
                  states={{
                    stale: <Text wrap className="lcs-meta">It publishes in 2 hours unless you hold it.</Text>,
                    held: <Text wrap className="lcs-meta">In your Buffer drafts. It goes back at 14:00 once the link is Fresh.</Text>,
                  }}
                />
                <Button variant={s.held ? 'secondary' : 'primary'} size="large" className="ev-hold" data-target="ev-hold" data-cursor="pointer">
                  {s.held ? 'Held' : 'Hold post'}
                </Button>
              </div>
            </div>
          </div>
        </Window>
      )}
    </Stage>
  )
}

/* ── Hush: hold every post in the next 72 hours ───────────────────────────── */

const HUSH_ROWS = [
  { time: 'Mon 09:30', w: 220 },
  { time: 'Mon 18:00', w: 170 },
  { time: 'Tue 14:00', w: 250 },
  { time: 'Wed 08:00', w: 190 },
]

type Hu = { range: number; hushed: number; done: boolean }

async function hushScript(a: Act<Hu>) {
  await a.wait(800)
  a.mark('range')
  await a.click({ at: 'hu-72', x: 0.5, y: 0.5 })
  a.put({ range: 1 })
  await a.wait(500)
  a.mark('hush')
  await a.click({ at: 'hu-go', x: 0.5, y: 0.5 })
  for (let i = 1; i <= HUSH_ROWS.length; i++) {
    a.put({ hushed: i })
    await a.wait(420)
  }
  a.put({ done: true })
  await a.move({ at: 'hu-go', x: 0.5, y: 3 })
  await a.wait(2600)
}

export function HushDemo() {
  return (
    <Stage
      width={720}
      height={420}
      compact={{ below: 560, width: 358, height: 330 }}
      initial={{ range: 0, hushed: 0, done: false }}
      poster={{ range: 1, hushed: HUSH_ROWS.length, done: true }}
      script={hushScript}
      play="once"
      cursor={{ at: { wide: { x: 690, y: 400 }, compact: { x: 330, y: 310 } } }}
      className="lc hu"
    >
      {(s, _rect, layout) => (
        <Window url="lastcall.subash-pandey.com/settings" className="lcs-win">
          <div className="lcs-body">
            <div className="hu-head">
              <Text className="hu-title">Hush</Text>
              <Text wrap className="lcs-meta">Bad news, an outage, the wrong mood? Stop the queue in one press.</Text>
            </div>
            <div className="hu-controls">
              <Segmented
                items={layout === 'compact' ? ['24 hours', '72 hours', '30 days'] : ['Next 24 hours', '72 hours', '30 days']}
                value={s.range}
                targets={[undefined, 'hu-72', undefined]}
              />
              <Button variant="primary" size="large" data-target="hu-go" data-cursor="pointer">
                {s.done ? 'Unhush' : layout === 'compact' ? 'Hush' : 'Hush Harbour Coffee'}
              </Button>
            </div>
            <div className="hu-progress">
              <span className="lcs-meta hu-count">
                <Roll>{`Held ${s.hushed} of ${HUSH_ROWS.length} posts. Nothing comes back until you unhush.`}</Roll>
              </span>
              <Meter value={s.hushed / HUSH_ROWS.length} className="hu-meter" />
            </div>
            <ol className="hu-rows" data-plain>
              {HUSH_ROWS.map((r, i) => (
                <li key={r.time} className="hu-row">
                  <span className="hu-time">{r.time}</span>
                  <Bar w={layout === 'compact' ? Math.round(r.w * 0.55) : r.w} h={7} tone={3} />
                  <States
                    align="end"
                    className="hu-chip"
                    value={s.hushed > i ? 'held' : 'fresh'}
                    states={{ fresh: <Chip tone="fresh">Fresh</Chip>, held: <Chip tone="held">Held: hushed</Chip> }}
                  />
                </li>
              ))}
            </ol>
          </div>
        </Window>
      )}
    </Stage>
  )
}

/* ── The held email, then the restore, on a phone ────────────────────────── */

type Em = { held: boolean; restored: boolean }

async function emailScript(a: Act<Em>) {
  await a.wait(900)
  a.mark('held')
  a.put({ held: true })
  await a.wait(2600)
  a.mark('restored')
  a.put({ restored: true })
  await a.wait(3000)
}

const gmail = <BrandMark brand="gmail" size={20} />

export function HeldEmailDemo() {
  return (
    <Stage
      width={480}
      height={460}
      compact={{ below: 480, width: 358, height: 440 }}
      initial={{ held: false, restored: false }}
      poster={{ held: true, restored: true }}
      script={emailScript}
      play="once"
      className="lc em"
    >
      {(s, _rect, layout) => (
        <Phone width={layout === 'compact' ? 322 : 360} frame="pro" dark wallpaper={WALLPAPER} time="12:01" className="em-phone">
          <LockScreen size="satellite" stack="top" date="Saturday, November 7" time="12:01" controls={false}>
            <Collapse open={s.restored} reveal="drop">
              <Notification icon={gmail} title="Lastcall" body="Restored: Last 20 bags of the Kenya AA. Back in your queue at 14:00." />
            </Collapse>
            <Collapse open={s.held} reveal="drop">
              <Notification
                icon={gmail}
                time={s.restored ? '3m ago' : 'now'}
                title="Lastcall"
                body="Held: Last 20 bags of the Kenya AA, sold out. It's in your Buffer drafts until the link is Fresh."
              />
            </Collapse>
          </LockScreen>
        </Phone>
      )}
    </Stage>
  )
}

/* ── Team alerts: the same message in Slack and Discord ───────────────────── */

// Discord's mark, from the Lastcall repo (src/web/chatLogos.ts)
const DISCORD_PATH =
  'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z'

type Ta = { slack: boolean; discord: boolean }

async function alertScript(a: Act<Ta>) {
  await a.wait(900)
  a.mark('slack')
  a.put({ slack: true })
  await a.wait(900)
  a.mark('discord')
  a.put({ discord: true })
  await a.wait(3000)
}

function AlertBody() {
  return (
    <>
      <Text wrap className="ta-title">Held: Last 20 bags of the Kenya AA. Ships Monday.</Text>
      <Text wrap className="ta-line">harbourcoffee on Bluesky · 14:00 · sold out</Text>
      <Text wrap className="ta-line ta-proof">Shopify feed: available=false, checked 11:58</Text>
    </>
  )
}

export function TeamAlertDemo() {
  return (
    <Stage
      width={720}
      height={360}
      compact={{ below: 560, width: 358, height: 340 }}
      initial={{ slack: false, discord: false }}
      poster={{ slack: true, discord: true }}
      script={alertScript}
      play="once"
      className="lc ta"
    >
      {(s, _rect, layout) => (
        <>
          <Window title="Harbour Coffee" className="ta-win">
            <div className="ta-main">
              <div className="ta-head">
                <BrandMark brand="slack" size={18} />
                <Text className="ta-name">#social</Text>
              </div>
              <div className="ta-feed">
                {[[80, 240]].map(([name, line], i) => (
                  <div key={i} className="ta-msg ta-msg--filler">
                    <span className="ta-avatar" />
                    <div className="ta-col">
                      <Bar w={name} h={7} tone={3} />
                      <Bar w={layout === 'compact' ? Math.round(line * 0.7) : line} h={6} tone={2} />
                    </div>
                  </div>
                ))}
              <Collapse open={s.slack} reveal="drop" from="below">
                <div className="ta-msg">
                  <span className="ta-avatar ta-avatar--app" aria-hidden="true">
                    <LastcallMark size={20} />
                  </span>
                  <div className="ta-col">
                    <span className="ta-who">
                      Lastcall <span className="ta-app">APP</span> <span className="ta-when">12:01</span>
                    </span>
                    <AlertBody />
                  </div>
                </div>
              </Collapse>
              </div>
            </div>
          </Window>

          <div className="ta-discord" data-on={s.discord || undefined}>
            <div className="ta-dhead">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d={DISCORD_PATH} fill="#5865F2" />
              </svg>
              <Text className="ta-name">#social-team</Text>
            </div>
            {layout === 'compact' ? (
              <Text className="ta-same">The same alert, sent at once.</Text>
            ) : (
              <div className="ta-embed">
                <AlertBody />
              </div>
            )}
          </div>
        </>
      )}
    </Stage>
  )
}

/* ── The banner: a queue where one post lifts out as Held ─────────────────── */

const BOARD = [
  { time: '09:30', words: 'New drop: the Night Shift tee is live.', link: 'shop.example/tee-night-shift', ch: 'Bluesky' },
  { time: '12:00', words: 'Last few left in the Sunset hoodie!', link: 'shop.example/sunset-hoodie', ch: 'Mastodon', story: true },
  { time: '15:45', words: "We're hiring a product designer.", link: 'jobs.example/product-designer', ch: 'LinkedIn', stale: true },
  { time: '18:00', words: "Friday's show: tickets going fast.", link: 'events.example/friday-live', ch: 'Bluesky' },
]

type Bn = { step: 'fresh' | 'stale' | 'held' }

async function bannerScript(a: Act<Bn>) {
  await a.wait(1100)
  a.mark('stale')
  a.put({ step: 'stale' })
  await a.wait(1500)
  a.mark('held')
  a.put({ step: 'held' })
  await a.wait(3000)
}

export function BannerDemo() {
  return (
    <Stage
      width={720}
      height={380}
      compact={{ below: 560, width: 358, height: 320 }}
      initial={{ step: 'fresh' }}
      poster={{ step: 'held' }}
      script={bannerScript}
      play="once"
      theme="dark"
      className="lc bn"
    >
      {(s, _rect, layout) => (
        <Window title="Lastcall" toolbar={<Text className="bn-today">Today</Text>} className="bn-win">
          <div className="bn-body">
            <div className="bn-head">
              <Text className="bn-next">Next up</Text>
            </div>
            <ol className="bn-rows" data-plain>
              {(layout === 'compact' ? BOARD.slice(0, 3) : BOARD).map((r) => {
                const lifted = r.story && s.step === 'held'
                const tone: Tone = r.story ? (s.step === 'fresh' ? 'fresh' : s.step === 'stale' ? 'stale' : 'held') : r.stale ? 'stale' : 'fresh'
                const label = r.story
                  ? s.step === 'fresh' ? 'Fresh' : s.step === 'stale' ? 'Stale: sold out' : 'Held'
                  : r.stale ? 'Stale: job closed' : 'Fresh'
                return (
                  <li key={r.time} className="bn-slot" data-gap={r.story || undefined} data-lifted={lifted || undefined}>
                    <div className="bn-row">
                      <span className="bn-clock">{r.time}</span>
                      <div className="bn-main">
                        <Text className="bn-words">{r.words}</Text>
                        {layout === 'wide' && <Text className="bn-link">{`${r.link} · ${r.ch}`}</Text>}
                      </div>
                      {r.story ? (
                        <States align={layout === 'compact' ? 'start' : 'end'} value={s.step} states={{ fresh: <Chip tone="fresh">Fresh</Chip>, stale: <Chip tone="stale">Stale: sold out</Chip>, held: <Chip tone="held">Held</Chip> }} />
                      ) : (
                        <Chip tone={tone}>{label}</Chip>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </Window>
      )}
    </Stage>
  )
}
