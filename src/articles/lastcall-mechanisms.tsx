// How Lastcall works, staged with the stageshow kit (src/stageshow/kit, MIT): which clue decides, the second look,
// and what Lastcall sends to the shop and to Buffer. Each plays once in view and rests on its poster. The rule order
// follows `decide` in the Lastcall repo (src/core/verdict/decide.ts); request costs follow its Buffer client.
import { Stage } from '../stageshow/kit/stage'
import { Text, Window } from '../stageshow/kit/window'
import { Collapse, Connector, Count, States } from '../stageshow/kit/motion'
import { Spinner } from '../stageshow/kit/parts'
import type { Act } from '../stageshow/kit/act'
import './lastcall-quickswap.css'
import './lastcall-scenes.css'
import './lastcall-mechanisms.css'

type Tone = 'fresh' | 'stale' | 'held' | 'quiet'
function Chip({ tone, children }: { tone: Tone; children: string }) {
  return <span className={`lcs-chip lcs-chip--${tone}`}>{children}</span>
}

/* ── Which clue decides: one real store page, read strongest first ───────── */

/* The store from the hand probe: an "out of stock" tag on the page while its own feed said in stock. */
const CLUES = [
  { name: "The shop's own feed", said: 'In stock' },
  { name: 'Product data in the page', said: 'Nothing' },
  { name: 'Whether the page loads', said: 'Loads' },
  { name: '"Sold out" text or tags', said: 'An "out of stock" tag' },
]

type Cs = { read: number; decided: boolean }

async function clueScript(a: Act<Cs>) {
  await a.wait(700)
  a.mark('read')
  for (let i = 1; i <= CLUES.length; i++) {
    a.put({ read: i })
    await a.wait(520)
  }
  await a.wait(300)
  a.mark('decided')
  a.put({ decided: true })
  await a.wait(3200)
}

export function ClueScene() {
  return (
    <Stage
      width={720}
      height={360}
      compact={{ below: 560, width: 358, height: 340 }}
      initial={{ read: 0, decided: false }}
      poster={{ read: CLUES.length, decided: true }}
      script={clueScript}
      play="once"
      className="lc cs"
    >
      {(s, _rect, layout) => (
        <Window url="lastcall.subash-pandey.com" className="lcs-win">
          <div className="lcs-body">
            <div className="cs-post">
              <span className="lcs-clock">09:30</span>
              <div className="cs-main">
                <Text wrap className="lcs-words">Winter Roast is back for the season.</Text>
                <Text className="lcs-link">store.example/winter-roast</Text>
              </div>
              <States
                align={layout === 'compact' ? 'start' : 'end'}
                className="cs-verdict"
                value={s.decided ? 'fresh' : 'checking'}
                states={{
                  checking: (
                    <span className="lcs-chip lcs-chip--quiet cs-checking">
                      <Spinner size={12} />
                      Checking
                    </span>
                  ),
                  fresh: <Chip tone="fresh">Fresh</Chip>,
                }}
              />
            </div>
            <div className="cs-panel">
              <Text className="cs-eyebrow">How Lastcall read it, strongest first</Text>
              <ol className="cs-rows" data-plain>
                {CLUES.map((c, i) => {
                  const read = s.read > i
                  const decides = s.decided && i === 0
                  const note = !s.decided ? '' : i === 0 ? 'Decides' : i === 3 ? 'Noted, never decides' : 'Not needed'
                  return (
                    <li key={c.name} className="cs-row" data-decides={decides || undefined} data-quiet={(s.decided && i > 0 && i < 3) || undefined}>
                      <span className="cs-n">{i + 1}</span>
                      <span className="cs-name">
                        <Text className="cs-source">{c.name}</Text>
                        <span className="cs-said" data-on={read || undefined}>
                          <Text className="lcs-meta">{c.said}</Text>
                        </span>
                      </span>
                      <States
                        align="end"
                        className="cs-note"
                        value={note || 'none'}
                        states={{
                          none: <span />,
                          Decides: <span className="cs-tag cs-tag--on">Decides</span>,
                          'Not needed': <span className="cs-tag">Not needed</span>,
                          'Noted, never decides': <span className="cs-tag">{layout === 'compact' ? 'Never decides' : 'Noted, never decides'}</span>,
                        }}
                      />
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </Window>
      )}
    </Stage>
  )
}

/* ── The second look: one "not found" waits ten minutes ──────────────────── */

type Lt = { step: 'fresh' | 'first' | 'later' | 'second' }

async function lookScript(a: Act<Lt>) {
  await a.wait(800)
  a.mark('first')
  a.put({ step: 'first' })
  await a.wait(2200)
  a.mark('later')
  a.put({ step: 'later' })
  await a.wait(1100)
  a.mark('second')
  a.put({ step: 'second' })
  await a.wait(3000)
}

export function LookTwiceScene() {
  return (
    <Stage
      width={720}
      height={310}
      compact={{ below: 560, width: 358, height: 340 }}
      initial={{ step: 'fresh' }}
      poster={{ step: 'second' }}
      script={lookScript}
      play="once"
      className="lc lt"
    >
      {(s, _rect, layout) => {
        const later = s.step === 'later' || s.step === 'second'
        return (
          <Window url="lastcall.subash-pandey.com" className="lcs-win">
            <div className="lcs-body">
              <div className="lt-clockline">
                <Text className="lcs-meta">Last check</Text>
                <span className="lt-now">
                  {/* Three times of one width, crossfaded in one box, so nothing beside them moves */}
                  <States align="start" value={s.step === 'fresh' ? 'a' : later ? 'c' : 'b'} states={{ a: '11:50', b: '12:00', c: '12:10' }} />
                </span>
              </div>
              <div className="lt-post" data-held={s.step === 'second' || undefined}>
                <span className="lcs-clock">16:00</span>
                <div className="lt-main">
                  <Text wrap className="lcs-words">The Harbour mug, back in two colours.</Text>
                  <Text className="lcs-link">shop.example.com/products/harbour-mug</Text>
                </div>
                <States
                  align={layout === 'compact' ? 'start' : 'end'}
                  className="lt-verdict"
                  value={s.step === 'second' ? 'held' : s.step === 'fresh' ? 'fresh' : 'checking'}
                  states={{
                    fresh: <Chip tone="fresh">Fresh</Chip>,
                    checking: <span className="lcs-chip lt-checking">Checking</span>,
                    held: <Chip tone="held">Held: page gone</Chip>,
                  }}
                />
              </div>
              <ol className="lt-log" data-plain>
                <li>
                  <div className="lt-entry">
                    <span className="lt-time">11:50</span>
                    <Text wrap className="lt-text">The page loads and the shop's data says in stock. Fresh.</Text>
                  </div>
                </li>
                <li>
                  <Collapse open={s.step !== 'fresh'}>
                    <div className="lt-entry">
                      <span className="lt-time">12:00</span>
                      <Text wrap className="lt-text">Not found. One sighting: the post waits, nothing changes in Buffer.</Text>
                    </div>
                  </Collapse>
                </li>
                <li>
                  <Collapse open={s.step === 'second'}>
                    <div className="lt-entry lt-entry--on">
                      <span className="lt-time">12:10</span>
                      <Text wrap className="lt-text">Not found again, ten minutes later. Stale: page gone, and the post is held.</Text>
                    </div>
                  </Collapse>
                </li>
              </ol>
            </div>
          </Window>
        )
      }}
    </Stage>
  )
}

/* ── What Lastcall sends: the shop, Lastcall and Buffer ──────────────────── */

/* Three cards, and one numbered line per request, drawn in order and slowly enough to read. The words live in a log
   under the cards, one row per number, so the lines carry only their step marker and never crowd the gaps. */

type Bs = { step: 0 | 1 | 2 | 3 | 4 | 5 }
// 0 start · 1 sync (read queue) · 2 the bags sell out · 3 check the link · 4 read the post · 5 to drafts

async function bufferScript(a: Act<Bs>) {
  await a.wait(900)
  for (const step of [1, 2, 3, 4, 5] as const) {
    a.mark(`step-${step}`)
    a.put({ step })
    await a.wait(step === 5 ? 3600 : step === 2 ? 1600 : 2600)
  }
}

const LOG: { at: Bs['step']; n: number; what: string; cost: string }[] = [
  { at: 1, n: 1, what: 'Read the queue from Buffer', cost: '1 request' },
  { at: 3, n: 2, what: 'Ask the shop: still for sale?', cost: '0 requests' },
  { at: 4, n: 3, what: 'Read the post again, right before the edit', cost: '1 request' },
  { at: 5, n: 4, what: 'Send the same text back, to Drafts, tagged held', cost: '1 request' },
]
const REQUESTS: Record<Bs['step'], number> = { 0: 0, 1: 1, 2: 1, 3: 1, 4: 2, 5: 3 }

export function BufferScene() {
  return (
    <Stage
      width={720}
      height={372}
      compact={{ below: 560, width: 358, height: 736 }}
      initial={{ step: 0 }}
      poster={{ step: 5 }}
      script={bufferScript}
      play="once"
      className="lc bs"
    >
      {(s, rect, layout) => {
        const shop = rect('bs-shop')
        const lc = rect('bs-lc')
        const buf = rect('bs-buf')
        const ready = shop.width > 0 && lc.width > 0 && buf.width > 0
        const wide = layout === 'wide'
        // Compact cards run off the right edge, so their lines run down the visible middle
        const mid = (r: typeof lc) => r.x + (wide ? r.width * 0.5 : 150)
        const toBuffer = wide ? { from: { x: lc.x + lc.width, y: lc.y + 46 }, to: { x: buf.x, y: buf.y + 46 } } : { from: { x: mid(lc), y: lc.y + lc.height }, to: { x: mid(buf), y: buf.y } }
        const toShop = wide ? { from: { x: lc.x, y: lc.y + 46 }, to: { x: shop.x + shop.width, y: shop.y + 46 } } : { from: { x: mid(lc), y: lc.y }, to: { x: mid(shop), y: shop.y + shop.height } }
        const held = s.step >= 5
        const route = wide ? 'straight' : 'v'
        return (
          <>
            <div className="bs-card bs-shop" data-target="bs-shop">
              <Text className="bs-eyebrow">The shop</Text>
              <Text className="bs-title">Kenya AA, 250 g</Text>
              <States
                align="start"
                value={s.step >= 2 ? 'out' : 'in'}
                states={{ in: <Chip tone="fresh">In stock</Chip>, out: <Chip tone="quiet">Sold out</Chip> }}
              />
            </div>

            <div className="bs-card bs-lc" data-target="bs-lc">
              <Text className="bs-eyebrow">Lastcall</Text>
              <Collapse open={s.step >= 1}>
                <div className="bs-post">
                  <span className="bs-clock">14:00</span>
                  <Text wrap className="bs-words">Last 20 bags of the Kenya AA.</Text>
                </div>
              </Collapse>
              <States
                align="start"
                value={s.step >= 5 ? 'held' : s.step >= 3 ? 'stale' : s.step >= 1 ? 'fresh' : 'none'}
                states={{
                  none: <span className="bs-wait">Waiting for the first sync</span>,
                  fresh: <Chip tone="fresh">Fresh</Chip>,
                  stale: <Chip tone="stale">Stale: sold out</Chip>,
                  held: <Chip tone="held">Held: sold out</Chip>,
                }}
              />
            </div>

            <div className="bs-card bs-buf" data-target="bs-buf">
              <Text className="bs-eyebrow">Buffer</Text>
              <div className="bs-lists">
                <div className="bs-list">
                  <Text className="bs-list-name">Queue</Text>
                  <Collapse open={!held}>
                    <div className="bs-item">14:00 · Last 20 bags…</div>
                  </Collapse>
                </div>
                <div className="bs-list">
                  <Text className="bs-list-name">Drafts</Text>
                  <Collapse open={held}>
                    <div className="bs-item bs-item--held">
                      Last 20 bags… <span className="bs-tag">held: sold out</span>
                    </div>
                  </Collapse>
                </div>
              </div>
            </div>

            <ol className="bs-log" data-plain>
              {LOG.map((row) => (
                <li key={row.n} className="bs-row" data-on={s.step >= row.at || undefined} data-now={s.step === row.at || undefined}>
                  <span className="bs-n">{row.n}</span>
                  <Text wrap className="bs-what">{row.what}</Text>
                  <Text className="bs-cost">{row.cost}</Text>
                </li>
              ))}
              <li className="bs-total">
                <Text className="lcs-meta">Buffer requests for this post</Text>
                <span className="bs-num">
                  <Count value={REQUESTS[s.step]} />
                </span>
              </li>
            </ol>

            {ready && (
              <>
                <Connector show={s.step === 1} arrow dots="none" route={route} from={toBuffer.from} to={toBuffer.to} label={1} />
                <Connector show={s.step === 3} arrow dots="none" route={route} from={toShop.from} to={toShop.to} label={2} />
                <Connector show={s.step === 4} arrow dots="none" route={route} from={toBuffer.from} to={toBuffer.to} label={3} />
                <Connector show={s.step === 5} arrow dots="none" route={route} from={toBuffer.from} to={toBuffer.to} label={4} />
              </>
            )}
          </>
        )
      }}
    </Stage>
  )
}
