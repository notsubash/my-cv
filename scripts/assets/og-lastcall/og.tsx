// The Lastcall post's social card (public/og-blog-lastcall.webp), staged with the stageshow kit.
// Rendered by scripts/assets/render-og-lastcall.mjs; never bundled into the site.
// Design size 800 × 420, shot at 1.5x for a 1200 × 630 card.
//
// The story in one frame: a Saturday queue where the Kenya AA post has been held because the shop's feed says it
// sold out, with the proof under it. Words and colours come from the post's own scenes (src/articles/lastcall-scenes.tsx).
import { createRoot } from 'react-dom/client'
import { Stage } from '../../../src/stageshow/kit/stage'
import { Bar, Text, Window } from '../../../src/stageshow/kit/window'
import '../../../src/articles/lastcall-quickswap.css'
import '../../../src/articles/lastcall-scenes.css'
import './og.css'

type Tone = 'fresh' | 'held'

function Chip({ tone, children }: { tone: Tone; children: string }) {
  return <span className={`lcs-chip lcs-chip--${tone}`}>{children}</span>
}

/** Lastcall's mark, as drawn in src/articles/lastcall-scenes.tsx. */
function LastcallMark({ size }: { size: number }) {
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

function Filler({ time, a, b }: { time: string; a: number; b: number }) {
  return (
    <li className="og-row">
      <span className="og-clock">{time}</span>
      <div className="og-main og-main--filler">
        <Bar w={a} h={8} tone={3} />
        <Bar w={b} h={6} tone={2} />
      </div>
      <Chip tone="fresh">Fresh</Chip>
    </li>
  )
}

function Card() {
  return (
    <Stage width={800} height={420} initial={{}} play="once" className="lc og">
      {() => (
        <>
          <div className="og-copy">
            <div className="og-brand">
              <LastcallMark size={26} />
              <span>Lastcall</span>
            </div>
            <div className="og-title">Pausing scheduled posts when their link goes out of date</div>
            <div className="og-by">Subash Pandey · subash-pandey.com/blog</div>
          </div>

          <Window url="lastcall.subash-pandey.com" className="og-win">
            <div className="og-body">
              <Text className="og-day">Today, Saturday 7 November</Text>
              <ol className="og-rows" data-plain>
                <Filler time="09:30" a={150} b={96} />
                <li className="og-row og-row--held">
                  <span className="og-clock og-clock--held">14:00</span>
                  <div className="og-main">
                    <Text wrap className="og-words">Last 20 bags of the Kenya AA.</Text>
                    <Text className="og-link">shop.example.com/kenya</Text>
                  </div>
                  <Chip tone="held">Held: sold out</Chip>
                  <div className="og-proof">
                    <span className="og-proof-k">Shop feed</span>
                    <span className="og-proof-v">available=false at 11:58</span>
                  </div>
                </li>
                <Filler time="18:00" a={128} b={84} />
                <Filler time="20:30" a={164} b={72} />
              </ol>
            </div>
          </Window>
        </>
      )}
    </Stage>
  )
}

createRoot(document.getElementById('root')!).render(<Card />)
