import { useMediaQuery } from '../hooks/useMediaQuery.js'
import StickFamily from './StickFamily.jsx'
import Gifts from './scene/Gifts.jsx'
import Room from './scene/Room.jsx'
import SnowyWindow from './scene/SnowyWindow.jsx'
import StringLights from './scene/StringLights.jsx'
import Tree from './scene/Tree.jsx'
import './Finale.css'

// Everything that matters fits inside the viewBox, which is never cropped.
const LANDSCAPE = {
  viewBox: '0 0 1200 750',
  floor: 560,
  glow: [350, 400],
  tree: 'translate(350 652)',
  window: 'translate(815 125)',
  family: 'translate(615 300)',
}

// The family stands below the tree, so nobody is cropped.
const PORTRAIT = {
  viewBox: '0 0 600 1200',
  floor: 580,
  glow: [300, 420],
  tree: 'translate(300 670)',
  window: 'translate(28 170) scale(0.62)',
  family: 'translate(18 755)',
}

export default function Finale() {
  const portrait = useMediaQuery('(max-aspect-ratio: 1/1)')
  const layout = portrait ? PORTRAIT : LANDSCAPE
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
