import StickFamily from './StickFamily.jsx'
import Gifts from './scene/Gifts.jsx'
import Room from './scene/Room.jsx'
import SnowyWindow from './scene/SnowyWindow.jsx'
import StringLights from './scene/StringLights.jsx'
import Tree from './scene/Tree.jsx'
import './Finale.css'

// Everything that matters fits inside the viewBox, which is never cropped.
const LAYOUT = {
  viewBox: '0 0 1200 750',
  floor: 560,
  glow: [350, 400],
  tree: 'translate(350 652)',
  window: 'translate(815 125)',
  family: 'translate(615 300)',
}

export default function Finale() {
  const layout = LAYOUT
  return (
    <div className="finale">
      <svg
        viewBox={layout.viewBox}
        role="img"
        aria-label="Daddy, Mommy, Jeje and Kaykay holding hands by the Christmas tree"
      >
        <Room floor={layout.floor} glow={layout.glow} />
        <StringLights y={14} />
        <SnowyWindow transform={layout.window} />
        <Tree transform={layout.tree} />
        <Gifts transform={layout.tree} />
        <StickFamily transform={layout.family} />
      </svg>
    </div>
  )
}
