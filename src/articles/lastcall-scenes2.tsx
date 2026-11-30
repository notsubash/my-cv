// More staged scenes for the Lastcall post (stageshow kit, src/stageshow/kit, MIT): the same week with and without
// Lastcall, the public Proof page filling in, and the 17 days on a calendar. Each plays once in view and rests on
// its poster. Stages are laid out in design pixels and scaled as one, so positions below are exact.
import { Stage } from '../stageshow/kit/stage'
import { Text, Window } from '../stageshow/kit/window'
import { Roll, States } from '../stageshow/kit/motion'
import { Check, Spinner } from '../stageshow/kit/parts'
import type { Act } from '../stageshow/kit/act'
import './lastcall-quickswap.css'
import './lastcall-scenes.css'
import './lastcall-scenes2.css'

/* ── Fig. 1: the same week, with and without Lastcall ─────────────────────── */

/* A week strip: a thin line marks today; what happens shows as a quiet note on its day; the post is one chip on
   Friday whose words change in place. Without Lastcall it goes out to a sold-out page; with Lastcall it waits in
   drafts while the tee is gone. */
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

type Wk = { day: number }

async function weekScript(a: Act<Wk>) {
  await a.wait(800)
  for (let day = 1; day <= 4; day++) {
    a.mark(`day-${day}`)
    a.put({ day })
    await a.wait(day === 4 ? 3200 : 1500)
  }
}

function Note({ on, tone, children, day, lane }: { on: boolean; tone: 'quiet' | 'fresh'; children: string; day: number; lane: 'a' | 'b' }) {
  return (
    <span className={`wk-note wk-note--${lane}`} data-tone={tone} data-on={on || undefined} style={{ ['--wk-at' as string]: day }}>
      {children}
    </span>
  )
}

export function WeekScene() {
  return (
    <Stage
      width={720}
      height={300}
      compact={{ below: 560, width: 358, height: 256 }}
      initial={{ day: 0 }}
      poster={{ day: 4 }}
      script={weekScript}
      play="once"
      className="lc wk"
    >
      {(s) => {
        const a = s.day >= 4 ? 'sent' : 'post'
        const b = s.day >= 4 ? 'sent' : s.day === 3 ? 'back' : s.day === 2 ? 'held' : 'post'
        return (
          <div className="wk-card" style={{ ['--wk-day' as string]: s.day }}>
            <span className="wk-today" aria-hidden="true" />
            <div className="wk-days">
              {DAYS.map((d, i) => (
                <span key={d} className="wk-day" data-today={i === s.day || undefined}>
                  {d}
                </span>
              ))}
            </div>

            <Text className="wk-label wk-label--a">Without Lastcall</Text>
            <Note lane="a" day={2} tone="quiet" on={s.day >= 2}>Sells out</Note>
            <div className="wk-post wk-post--a" data-tone={a === 'sent' ? 'stale' : undefined}>
              <States align="start" value={a} states={{ post: 'Fri 18:00 · tee post', sent: 'Sent: tee sold out' }} />
            </div>

            <span className="wk-rule" aria-hidden="true" />

            <Text className="wk-label wk-label--b">With Lastcall</Text>
            <Note lane="b" day={2} tone="quiet" on={s.day >= 2}>Sells out</Note>
            <Note lane="b" day={3} tone="fresh" on={s.day >= 3}>Restocked</Note>
            <div className="wk-post wk-post--b" data-tone={b === 'held' ? 'held' : b === 'sent' ? 'fresh' : undefined}>
              <States
                align="start"
                value={b}
                states={{ post: 'Fri 18:00 · tee post', held: 'Held in drafts', back: 'Back at Fri 18:00', sent: 'Sent: tee in stock' }}
              />
            </div>
          </div>
        )
      }}
    </Stage>
  )
}

/* ── Fig. 7: the public Proof page, platform by platform ─────────────────── */

/* harness/reports/claims-2026-11-09.json in the Lastcall repo: what each platform's pages were read from ("2nd look":
   a page that was gone, confirmed by the second look). All right. */
const PROOF: [string, string, number][] = [
  ['Ashby', 'Feed + 2nd look', 2], ['Big Cartel', 'Page data + 2nd look', 2], ['Dice', 'Page data + 2nd look', 2],
  ['Eventbrite', '2nd look + page data', 3], ['GoFundMe', 'Page loads + 2nd look', 2], ['Greenhouse', 'Feed + 2nd look', 2],
  ['Gumroad', 'Page data + 2nd look', 2], ['Lemon Squeezy', '2nd look', 1], ['Lever', 'Feed + 2nd look', 2],
  ['Luma', 'Page data + 2nd look', 2], ['Meetup', 'Page data + 2nd look', 2], ['Patreon', 'Page loads + 2nd look', 2],
  ['Recruitee', 'Feed + 2nd look', 2], ['Shopify', 'Feed', 2], ['SmartRecruiters', "Feed + can't check", 2],
  ['Squarespace', 'Page data + 2nd look', 3], ['Tito', 'Page loads + 2nd look', 2], ['Wellfound', '2nd look + page data', 3],
  ['Wix', 'Page data + 2nd look', 2], ['WooCommerce', 'Page loads + feed', 2], ['YouTube', 'Feed', 2], ['Zoom', '2nd look', 1],
]
const TOTAL = PROOF.reduce((n, [, , c]) => n + c, 0)
const COMPACT_CELLS = 6

type Pf = { done: number }

async function proofScript(a: Act<Pf>) {
  await a.wait(700)
  a.mark('fill')
  for (let i = 1; i <= PROOF.length; i++) {
    a.put({ done: i })
    await a.wait(150)
  }
  await a.wait(3000)
}

export function ProofScene() {
  return (
    <Stage
      width={720}
      height={470}
      compact={{ below: 560, width: 358, height: 350 }}
      initial={{ done: 0 }}
      poster={{ done: PROOF.length }}
      script={proofScript}
      play="once"
      className="lc pf"
    >
      {(s, _rect, layout) => {
        const shown = layout === 'compact' ? PROOF.slice(0, COMPACT_CELLS) : PROOF
        const checked = PROOF.slice(0, s.done).reduce((n, [, , c]) => n + c, 0)
        return (
          <Window url="lastcall.subash-pandey.com/proof" className="lcs-win">
            <div className="lcs-body">
              <div className="pf-head">
                <Text className="pf-title">Checked against live pages</Text>
                <span className="pf-total">
                  <span className="pf-num">
                    <Roll>{String(checked)}</Roll>
                  </span>
                  {` of ${TOTAL} pages checked, all right`}
                </span>
              </div>
              <div className="pf-tables">
                {(layout === 'compact' ? [shown] : [shown.slice(0, 11), shown.slice(11)]).map((rows, t) => (
                  <ol key={t} className="pf-table" data-plain>
                    <li className="pf-row pf-row--head" aria-hidden="true">
                      <span>Platform</span>
                      <span>Read from</span>
                      <span>Result</span>
                    </li>
                    {rows.map(([name, from, n]) => {
                      const i = PROOF.findIndex(([p]) => p === name)
                      const done = s.done > i
                      return (
                        <li key={name} className="pf-row" data-done={done || undefined}>
                          <Text className="pf-name">{name}</Text>
                          <Text className="pf-from">{from}</Text>
                          <States
                            align="start"
                            value={done ? 'done' : 'wait'}
                            states={{
                              wait: <Spinner size={12} className="pf-spin" />,
                              done: (
                                <span className="pf-result">
                                  <Check on size={12} />
                                  {`${n} of ${n}`}
                                </span>
                              ),
                            }}
                          />
                        </li>
                      )
                    })}
                  </ol>
                ))}
              </div>
              {layout === 'compact' && (
                <Text className="pf-more">{`And ${PROOF.length - COMPACT_CELLS} more platforms, all right.`}</Text>
              )}
            </div>
          </Window>
        )
      }}
    </Stage>
  )
}

/* ── Fig. 15: the 17 days on a calendar ──────────────────────────────────── */

// Week rows start Mon Oct 26; the contest ran Oct 28 to Nov 13. [week, first day, last day, slot, label, key]
type Ev = [number, number, number, number, string, boolean?]
const EVENTS: Ev[] = [
  [0, 2, 2, 0, 'Hand test'],
  [0, 3, 3, 0, 'Sign-in'],
  [0, 4, 4, 0, 'Loop works', true],
  [0, 4, 5, 1, 'Checks, holds, emails'],
  [1, 0, 0, 0, 'Demo ready'],
  [1, 3, 5, 0, 'Jobs, WooCommerce, Hush'],
  [1, 6, 6, 0, 'Quick Swap'],
  [2, 0, 0, 0, 'Team alerts'],
  [2, 0, 1, 1, 'Tests, 150 links'],
  [2, 3, 4, 0, 'Polish, security'],
  [2, 4, 4, 1, 'Submitted'],
]
const DATES = [
  [26, 27, 28, 29, 30, 31, 1],
  [2, 3, 4, 5, 6, 7, 8],
  [9, 10, 11, 12, 13, 14, 15],
]
const COL = 88 // one day in the calendar grid
const inContest = (w: number, d: number) => !(w === 0 && d < 2) && !(w === 2 && d > 4)
// The agenda the phone column shows instead of the grid
const AGENDA: [string, string, boolean?][] = [
  ['Oct 28', 'Hand test in Buffer, no app code'],
  ['Oct 30', 'Loop works end to end', true],
  ['Oct 31', 'Checks, holds, emails'],
  ['Nov 2', 'Demo ready for judges'],
  ['Nov 5–7', 'Jobs, WooCommerce, Hush'],
  ['Nov 8–9', 'Quick Swap, team alerts'],
  ['Nov 10', 'Browser tests, 150-link test'],
  ['Nov 13', 'Polish, security, submitted'],
]

type Bd = { shown: number }

async function buildScript(a: Act<Bd>) {
  await a.wait(700)
  a.mark('fill')
  for (let i = 1; i <= EVENTS.length; i++) {
    a.put({ shown: i })
    await a.wait(320)
  }
  await a.wait(3000)
}

export function BuildScene() {
  return (
    <Stage
      width={720}
      height={410}
      compact={{ below: 560, width: 358, height: 340 }}
      initial={{ shown: 0 }}
      poster={{ shown: EVENTS.length }}
      script={buildScript}
      play="once"
      className="lc bd"
    >
      {(s, _rect, layout) => (
        <Window title="October – November 2026" className="lcs-win">
          {layout === 'wide' ? (
            <div className="bd-cal">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => (
                <span key={d} className="bd-wd" style={{ left: 12 + i * COL }}>
                  {d}
                </span>
              ))}
              {DATES.map((week, w) =>
                week.map((date, d) => (
                  <span key={`${w}-${d}`} className="bd-cell" data-out={!inContest(w, d) || undefined} style={{ left: 12 + d * COL, top: 40 + w * 96 }}>
                    <span className="bd-date">{date}</span>
                  </span>
                )),
              )}
              {EVENTS.map(([w, from, to, slot, label, key], i) => (
                <span
                  key={label}
                  className="bd-ev"
                  data-key={key || undefined}
                  data-on={s.shown > i || undefined}
                  style={{ left: 12 + from * COL + 4, top: 40 + w * 96 + 30 + slot * 28, width: (to - from + 1) * COL - 8 }}
                >
                  {label}
                </span>
              ))}
            </div>
          ) : (
            <ol className="bd-agenda" data-plain>
              {AGENDA.map(([date, what, key], i) => (
                <li key={date} className="bd-row" data-key={key || undefined} data-on={s.shown > Math.round((i * EVENTS.length) / AGENDA.length) || undefined}>
                  <span className="bd-when">{date}</span>
                  <Text className="bd-what">{what}</Text>
                </li>
              ))}
            </ol>
          )}
        </Window>
      )}
    </Stage>
  )
}
