// Parts imported from their own files, so only their CSS ships (the kit index pulls in phones and the rest)
import { Stage } from '../stageshow/kit/stage'
import { Bar, Text, Window } from '../stageshow/kit/window'
import { States } from '../stageshow/kit/motion'
import { Check } from '../stageshow/kit/parts'
import { Button, Field } from '../stageshow/kit/controls'
import type { Act } from '../stageshow/kit/act'
import './lastcall-quickswap.css'

/* Quick Swap, staged with the stageshow kit (src/stageshow/kit, MIT). Copied from the kit's form-error gold
   example and rebuilt in Lastcall's light look (Sofia Sans, one pink, the app's status colours).

   Beats: a barista post is Held because the job closed; a new job link is typed into the swap box; Check and
   swap checks it (Lastcall never sends an unchecked link to Buffer); the link reads Fresh, the post's link
   changes in place and the post goes back in the queue at 14:00. Plays once; the poster is the payoff.

   Real strings: the post's words, its link (old, then new), the status, the typed link, the result line and
   the button. The second post is filler. */

const OLD_LINK = 'boards.greenhouse.io/harbour/jobs/42'
const NEW_LINK = 'boards.greenhouse.io/harbour/jobs/57'

type S = { typed: string; focus: boolean; checking: boolean; fresh: boolean; restored: boolean }

const initial: S = { typed: '', focus: false, checking: false, fresh: false, restored: false }
const poster: S = { typed: NEW_LINK, focus: false, checking: true, fresh: true, restored: true }

async function script(a: Act<S>) {
  await a.wait(800)
  a.mark('type')
  await a.click({ at: 'swap-field', x: 0.3, y: 0.5 })
  a.put({ focus: true })
  await a.type('typed', NEW_LINK, { interval: 40 })
  await a.wait(450)
  a.mark('check')
  await a.click({ at: 'swap-go', x: 0.5, y: 0.5 })
  a.put({ focus: false, checking: true })
  await a.wait(1400)
  a.mark('fresh')
  a.put({ fresh: true })
  await a.wait(700)
  a.mark('restored')
  a.put({ restored: true })
  await a.move({ at: 'swap-go', x: 0.5, y: 2.6 })
  await a.wait(2600)
}

export function QuickSwapDemo() {
  return (
    <Stage
      width={720}
      height={392}
      compact={{ below: 560, width: 358, height: 340 }}
      initial={initial}
      poster={poster}
      script={script}
      play="once"
      cursor={{ at: { wide: { x: 680, y: 360 }, compact: { x: 300, y: 320 } } }}
      className="lq"
    >
      {(s, _rect, layout) => (
        <Window url="lastcall.subash-pandey.com" className="lq-win">
          <div className="lq-body">
            <div className="lq-post" data-restored={s.restored || undefined}>
              <div className="lq-time">
                <span className="lq-clock">14:00</span>
                <Text className="lq-day">Sat 7 Nov</Text>
              </div>
              <div className="lq-main">
                <Text wrap className="lq-words">We're hiring a barista at Harbour Coffee. Apply by Friday.</Text>
                <span className="lq-link">
                  {/* Same length, so the two links crossfade in one box and nothing beside them moves */}
                  <States align="start" value={s.restored ? 'new' : 'old'} states={{ old: OLD_LINK, new: NEW_LINK }} />
                </span>
                <Text className="lq-channel">harbourcoffee on Mastodon</Text>
              </div>
              <States
                className="lq-status"
                align={layout === 'compact' ? 'start' : 'end'}
                value={s.restored ? 'back' : 'held'}
                states={{
                  held: <span className="lq-chip lq-chip--held">Held: job closed</span>,
                  back: <span className="lq-chip lq-chip--fresh">Fresh, back at 14:00</span>,
                }}
              />
            </div>

            <div className="lq-swap">
              <Field
                label="Swap in another link"
                value={s.typed}
                focused={s.focus}
                className="lq-field"
                box={{ 'data-target': 'swap-field', 'data-cursor': 'ibeam' }}
              />
              <Button variant="primary" size="large" className="lq-go" data-target="swap-go" data-cursor="pointer">
                {/* Two layers in one cell (after form-error): the label alone, then the check with its label.
                    The check stays put while "Checking link" becomes "Swapped" beside it. */}
                <span className="lq-go-cell">
                  <span className="lq-go-layer" data-on={!s.checking || undefined}>Check and swap</span>
                  <span className="lq-go-layer" data-on={s.checking || undefined}>
                    <Check on={s.fresh} pending={s.checking && !s.fresh} size={14} />
                    <States align="start" value={s.restored ? 'done' : 'busy'} states={{ busy: 'Checking link', done: 'Link swapped' }} />
                  </span>
                </span>
              </Button>
              <div className="lq-lane" data-tone={s.fresh ? 'fresh' : undefined}>
                <States
                  align="start"
                  value={s.fresh ? 'fresh' : 'hint'}
                  states={{
                    hint: <Text wrap className="lq-msg">Lastcall checks it before anything changes in Buffer.</Text>,
                    fresh: <Text wrap className="lq-msg lq-msg--fresh">Fresh: the job is open. Only the link changes.</Text>,
                  }}
                />
              </div>
            </div>

            <div className="lq-next" aria-hidden="true">
              <span className="lq-clock lq-clock--quiet">18:00</span>
              <div className="lq-main">
                <Bar w={layout === 'compact' ? 190 : 260} h={7} tone={3} />
                <Bar w={layout === 'compact' ? 120 : 170} h={6} tone={4} />
              </div>
            </div>
          </div>
        </Window>
      )}
    </Stage>
  )
}
