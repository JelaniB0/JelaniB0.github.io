import React from 'react'
import portrait from '../websiteimg.png'
import ridge from './ridge.webp'
import { files } from './content'
import Icon from './Icon'

export function Vinyl() {
  return (
    <span className="vinyl" aria-hidden="true">
      <span className="label">
        <span>JB</span>
        <small>33 ⅓</small>
      </span>
    </span>
  )
}

function Cutout() {
  // The clipping path follows the original photograph in its native 442 × 865 coordinates.
  return (
    <svg className="cutout" viewBox="119 470 153 206" aria-hidden="true">
      <defs>
        <path
          id="portrait-edge"
          d="M143 676 151 655 136 647 131 639 129 629 129 617 132 602 136 594 136 579 140 567 148 557 160 555 164 535 165 519 164 510 166 498 173 487 182 481 193 478 203 479 211 482 218 488 223 497 225 509 224 524 225 547 239 551 250 556 258 564 262 578 263 599 261 612 257 628 248 628 241 641 248 676Z"
        />
        <clipPath id="portrait-mask">
          <use href="#portrait-edge" />
        </clipPath>
        <pattern
          id="dots"
          width="1.1"
          height="1.1"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(25)"
        >
          <circle cx=".5" cy=".5" r=".32" fill="#0d0b08" opacity=".32" />
        </pattern>
      </defs>
      <use href="#portrait-edge" stroke="#f7f3e8" strokeWidth="4" strokeLinejoin="round" />
      <image
        href={portrait}
        width="442"
        height="865"
        clipPath="url(#portrait-mask)"
        style={{ filter: 'grayscale(1) brightness(1.38) contrast(.98)' }}
      />
      <use href="#portrait-edge" fill="url(#dots)" />
    </svg>
  )
}

export default function Cover() {
  return (
    <section id="home" aria-label="Introduction">
      <div className="poster">
        <h1 aria-label="Jelani Beaugris">
          <svg viewBox="0 0 1200 225" aria-hidden="true">
            <text x="-4" y="207" textLength="1208" lengthAdjust="spacingAndGlyphs">
              JELANI BEAUGRIS
            </text>
          </svg>
        </h1>
        <div className="sun" />
        <img className="ridge" alt="" fetchPriority="high" src={ridge} />
        <Cutout />
        <svg className="marks" viewBox="0 0 80 77" aria-hidden="true">
          <path
            d="M8 5L22 44M39 7L35 37M3 49L17 58"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            transform="rotate(-21 30 44)"
          />
        </svg>
        <div className="intro">
          <h2>
            Software engineer
            <br />
            <em>&amp; AI researcher</em>
          </h2>
          <p>
            I’m a Rutgers CS grad based in New Jersey. I build software and study how AI agents make
            decisions.
          </p>
          <div className="actions">
            <a href="#research">
              Explore work <Icon name="down" size={17} />
            </a>
            <a download href={files[0].url}>
              Résumé <Icon name="download" size={16} />
            </a>
          </div>
        </div>
        <a className="rotation" href="#music" aria-label="In my rotation — favorite music">
          <Vinyl />
          <span className="scrawl">In my rotation</span>
          <svg viewBox="0 0 90 64" aria-hidden="true">
            <path
              d="M5 10c38 -21 67 1 50 17-19 16-42-24-7-21 19 1 34 20 32 47m-12-11 12 14 6-18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  )
}
