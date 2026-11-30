// Fig. 6 as a staged scene (stageshow kit, src/stageshow/kit, MIT): the accuracy test running in a terminal, its 150
// links filling in one square each, then the report. Counts and wording follow harness/reports/report-2026-11-09.md
// in the Lastcall repo. Plays once in view and rests on its poster.
import { Stage } from '../stageshow/kit/stage'
import { Prompt, Window } from '../stageshow/kit/window'
import type { Act } from '../stageshow/kit/act'
import './lastcall-scenes.css'
import './lastcall-harness.css'

type Kind = 'caught' | 'missed' | 'cant' | 'fresh'
const GROUPS: { kind: Kind; n: number; label: string; short: string }[] = [
  { kind: 'caught', n: 59, label: 'stale, caught', short: 'caught' },
  { kind: 'missed', n: 3, label: 'stale, waiting for a 2nd look', short: 'waiting' },
  { kind: 'cant', n: 3, label: "can't check", short: "can't check" },
  { kind: 'fresh', n: 85, label: 'fresh, left alone', short: 'fresh' },
]
const CELLS = GROUPS.flatMap((g) => Array.from({ length: g.n }, () => g.kind))
const STEP = 10

type Hx = { filled: number; report: boolean }

async function harnessScript(a: Act<Hx>) {
  await a.wait(900)
  a.mark('fill')
  for (let n = STEP; n <= CELLS.length; n += STEP) {
    a.put({ filled: n })
    await a.wait(130)
  }
  await a.wait(400)
  a.mark('report')
  a.put({ report: true })
  await a.wait(3200)
}

export function HarnessScene() {
  return (
    <Stage
      width={720}
      height={350}
      compact={{ below: 560, width: 358, height: 330 }}
      initial={{ filled: 0, report: false }}
      poster={{ filled: CELLS.length, report: true }}
      script={harnessScript}
      play="once"
      className="lc hx"
    >
      {(s, _rect, layout) => <HarnessBody s={s} compact={layout === 'compact'} />}
    </Stage>
  )
}

/* The scene body, split out so the stage's children stay readable */
function HarnessBody({ s, compact }: { s: Hx; compact: boolean }) {
  return (
    <Window chrome="terminal" title="lastcall — zsh" className="hx-win">
      <Prompt path="~/lastcall">npx tsx harness/run.ts</Prompt>
      <div className="dim">Checking 150 live links against their known answers. 0 Buffer requests.</div>
      <div className="hx-grid" role="img" aria-label="59 stale links caught, 3 stale links waiting for a second look, 3 can't check, 85 fresh links left alone">
        {CELLS.map((kind, i) => (
          <span key={i} className="hx-sq" data-kind={kind} data-on={i < s.filled || undefined} />
        ))}
      </div>
      <div className="hx-legend" data-on={s.report || undefined}>
        {[GROUPS.slice(0, 2), GROUPS.slice(2)].map((line, i) => (
          <div key={i} className="hx-line">
            {line.map((g) => (
              <span key={g.kind} className="hx-key">
                <span className="hx-sq" data-kind={g.kind} data-on />
                {`${g.n} ${compact ? g.short : g.label}`}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="hx-report" data-on={s.report || undefined}>
        <div className="ok">No false Stale. Stale precision 100.0% (gate: 100%), recall 95.2%.</div>
      </div>
    </Window>
  )
}
