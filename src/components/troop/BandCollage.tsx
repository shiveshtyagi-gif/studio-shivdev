import { Mrs_Saint_Delafield } from "next/font/google";
import { TroopLogo } from "@/components/TroopLogo";
import type { BandMember } from "@/lib/band";

const script = Mrs_Saint_Delafield({ weight: "400", subsets: ["latin"] });

// Where each portrait sits on a 1000-wide poster: left, top, width, height,
// which side its red patch is on, and whether the patch rises above the photo.
const SPOTS = [
  { x: 50, y: 150, w: 335, h: 355, side: "l", up: false },
  { x: 605, y: 270, w: 335, h: 430, side: "r", up: true },
  { x: 300, y: 475, w: 320, h: 455, side: "l", up: false },
  { x: 620, y: 700, w: 320, h: 400, side: "r", up: false },
  { x: 60, y: 940, w: 320, h: 460, side: "l", up: false },
  { x: 365, y: 955, w: 305, h: 440, side: "r", up: false },
  { x: 655, y: 1125, w: 290, h: 390, side: "r", up: false },
];


/** The band as a poster-style collage. `children` sit under the logo. */
export function BandCollage({ members, children }: { members: BandMember[]; children?: React.ReactNode }) {
  return (
    <div className="dd">
      <div className="dd-canvas">
        <div className="dd-intro">
          <p>Our in-house band</p>
          <h1>
            Meet the
            <br />
            band
          </h1>
        </div>
        <ul className="dd-in">
          {members.map((m, i) => {
            const s = SPOTS[i % SPOTS.length];
            return (
              <li
                key={m.photo}
                className={`dd-card dd-${s.side} ${s.up ? "dd-up" : ""}`}
                style={{ "--x": s.x, "--y": s.y, "--w": s.w, "--h": s.h } as React.CSSProperties}
              >
                <div className="dd-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/band/members/portrait-${m.photo}.jpg`} alt={`${m.name}, ${m.role}`} />
                </div>
                <span aria-hidden className="dd-patch" />
                <div className="dd-label">
                  <b className={`dd-sign ${script.className}`}>{m.name}</b>
                  <span className="dd-role">{m.role}</span>
                  <span className="dd-who">— {m.name}</span>
                </div>
              </li>
            );
          })}
        </ul>
        <TroopLogo className="dd-logo" />
      </div>
      {children}
    </div>
  );
}
