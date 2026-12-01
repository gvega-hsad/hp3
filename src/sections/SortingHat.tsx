import { useEffect, useRef } from 'react'
import './SortingHat.css'

const A = '/assets'

/** Phones: the 732px phone panel is shown as a smaller square; its composited phone
 *  (absolutely placed in Figma px) is scaled to match via --pz. */
function usePanelScale(panel: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = panel.current
    if (!el) return
    const ro = new ResizeObserver(() => el.style.setProperty('--pz', String(el.clientWidth / 732)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [panel])
}

export default function SortingHat() {
  const panel = useRef<HTMLDivElement>(null)
  usePanelScale(panel)
  return (
    <section className="sorting" data-section="sorting-hat">
      <div className="container sorting__inner">
        <div className="sorting__copy">
          <div className="sorting__text">
            <h2 className="t3 font-jazmin reveal" style={{ '--d': 0 } as React.CSSProperties}>Let the Sorting Hat decide</h2>
            <div className="body-2 font-goudy reveal sorting__body" style={{ '--d': 1 } as React.CSSProperties}>
              <p>
                Scan to try on the Sorting Hat from your smartphone. Share your Hogwarts portrait and tag @LGUSA for a
                chance to win a 77" LG W6 OLED evo and a Harry Potter bundle.*
              </p>
              {/* sweepstakes URL TBD */}
              <p>
                *Sweepstakes terms and conditions apply. <a href="#">See details</a>.
              </p>
            </div>
            {/* stacked layouts: a CTA under the copy (as on HP_1) */}
            <a className="btn btn--secondary sorting__cta reveal" style={{ '--d': 2 } as React.CSSProperties} href="#">
              Get Sorted
            </a>
          </div>
          {/* the frame and code follow the phone panel's reveal (SortingHat.css) */}
          <div className="sorting__qr">
            <img className="sorting__qr-frame" src={`${A}/qr-frame.png`} alt="" />
            <img className="sorting__qr-code" src={`${A}/qr-code.png`} alt="QR code to try on the Sorting Hat" />
            {/* placeholder: the real QR code isn't final yet */}
            <span className="sorting__fpo" aria-hidden="true">FPO</span>
          </div>
        </div>

        {/* Phone mockup composited inside a 732px aubergine panel */}
        <div ref={panel} className="sorting__panel reveal">
          <div className="sorting__phone">
            <img className="sorting__screen" src={`${A}/phone-screen.png`} alt="Sorting Hat experience on a phone: Get Sorted" />
            <div
              className="sorting__frame"
              style={{
                maskImage: `url(${A}/phone-shape-mask.svg)`,
                WebkitMaskImage: `url(${A}/phone-shape-mask.svg)`,
              }}
            >
              <img src={`${A}/phone-frame.png`} alt="" />
            </div>
            {/* placeholder: the phone screen isn't final yet */}
            <span className="sorting__screen-fpo" aria-hidden="true">FPO</span>
          </div>
          <img className="sorting__glow" src={`${A}/phone-shadow.svg`} alt="" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
