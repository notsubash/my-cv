// Parts imported from their own files, so only their CSS ships
import { Stage } from '../stageshow/kit/stage'
import { Bar, Text, Window } from '../stageshow/kit/window'
import { Collapse, States } from '../stageshow/kit/motion'
import { Spinner } from '../stageshow/kit/parts'
import { Badge } from '../stageshow/kit/controls'
import type { Act } from '../stageshow/kit/act'
import './lastcall-sellout.css'

/* The demo shop selling out, staged with the stageshow kit (src/stageshow/kit, MIT). Layout after the kit's
   `overlap` gold example: a card in front of a window, straddling its edge.

   Beats: Mark sold out is pressed on the demo shop; the shop's own badge turns Sold out; the Lastcall post that
   links there goes Fresh, then Checking (Lastcall checks it straight away), then Stale, and its evidence line opens:
   the shop's own feed said so. Plays once; the poster is the payoff.

   Real strings: the product, its price and stock, the demo button, the post's words and link, the verdict and the
   evidence. The product image is cropped from the real demo shop. */

type S = { soldOut: boolean; verdict: 'fresh' | 'checking' | 'stale' }

const initial: S = { soldOut: false, verdict: 'fresh' }
const poster: S = { soldOut: true, verdict: 'stale' }

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('press')
  await a.click({ at: 'sell-out', x: 0.5, y: 0.5 })
  a.put({ soldOut: true })
  await a.wait(500)
  a.mark('checking')
  a.put({ verdict: 'checking' })
  await a.wait(1300)
  a.mark('stale')
  a.put({ verdict: 'stale' })
  await a.move({ at: 'sell-out', x: 0.4, y: -2.4 })
  await a.wait(2800)
}

export function SellOutDemo() {
  return (
    <Stage
      width={720}
      height={400}
      compact={{ below: 560, width: 358, height: 470 }}
      initial={initial}
      poster={poster}
      script={script}
      play="once"
      cursor={{ at: { wide: { x: 300, y: 380 }, compact: { x: 300, y: 440 } } }}
      className="so"
    >
      {(s, _rect, layout) => (
        <>
          <Window url="lastcall-shop.subash-pandey.com/products/lastcall-tee" className="so-win">
            <div className="so-page">
              <div className="so-product">
                {layout === 'wide' && <img className="so-photo" src="/blog/lastcall/tee.webp" alt="" width={320} height={320} />}
                <div className="so-info">
                  <Bar w={110} h={6} tone={3} />
                  <Text className="so-name">Lastcall Tee</Text>
                  <Text className="so-price">$25.00</Text>
                  <States
                    align="start"
                    value={s.soldOut ? 'out' : 'in'}
                    states={{
                      in: <Badge tone="success" dot className="so-stock">In stock</Badge>,
                      out: <Badge tone="neutral" dot className="so-stock">Sold out</Badge>,
                    }}
                  />
                </div>
              </div>
              <div className="so-control">
                <Text className="so-control-title">Lastcall demo control</Text>
                <span className="so-sell" data-target="sell-out" data-cursor="pointer" data-done={s.soldOut || undefined}>
                  Mark sold out
                </span>
              </div>
            </div>
          </Window>

          <div className="so-card">
            <div className="so-post">
              <span className="so-clock">18:00</span>
              <div className="so-main">
                <Text wrap className="so-words">New drop: the Lastcall Tee is live.</Text>
                <Text className="so-link">…/products/lastcall-tee</Text>
              </div>
              <States
                className="so-verdict"
                align={layout === 'compact' ? 'start' : 'end'}
                value={s.verdict}
                states={{
                  fresh: <span className="so-chip so-chip--fresh">Fresh</span>,
                  checking: (
                    <span className="so-chip so-chip--checking">
                      <Spinner size={12} />
                      Checking
                    </span>
                  ),
                  stale: <span className="so-chip so-chip--stale">Stale: sold out</span>,
                }}
              />
            </div>
            <Collapse open={s.verdict === 'stale'}>
              <div className="so-evidence">
                <Text wrap className="so-evidence-text">
                  The shop's product feed said available=false at 12:04, so this link is Stale: sold out.
                </Text>
              </div>
            </Collapse>
          </div>
        </>
      )}
    </Stage>
  )
}
