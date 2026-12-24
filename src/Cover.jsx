import React, { useRef } from 'react'
import dusk from './evening.webp'
import mobile from './vertical.webp'
import { artists, files } from './content'
import Icon from './Icon'

export function Vinyl() {
  return (
    <span className="vinyl" aria-hidden="true">
      <span className="label" />
    </span>
  )
}

export default function Cover() {
  const last = useRef(0)
  function glint(e) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const sky = e.currentTarget
    const box = sky.getBoundingClientRect()
    if (e.clientY - box.top > box.height * 0.58 || e.timeStamp - last.current < 95) return
    last.current = e.timeStamp
    const spark = document.createElement('i')
    spark.className = 'glint'
    spark.style.left = e.clientX - box.left + 'px'
    spark.style.top = e.clientY - box.top + 'px'
    sky.querySelector('.stars').append(spark)
    spark.onanimationend = () => spark.remove()
  }
  return (
    <section id="home" onPointerMove={glint} aria-label="Introduction">
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet={mobile} />
        <img src={dusk} fetchPriority="high" alt="" />
      </picture>
      <div className="stars" aria-hidden="true">
        {[
          [11, 19],
          [56, 24],
          [22, 13],
          [63, 33],
          [46, 15],
          [32, 44],
          [7, 50],
          [79, 12],
          [27, 29],
        ].map(([x, y], i) => (
          <i key={x} style={{ left: x + '%', top: y + '%', animationDelay: -i * 1.6 + 's' }} />
        ))}
      </div>
      <div className="intro">
        <h1>
          Jelani <em>Beaugris</em>
        </h1>
        <p>Software engineer &amp; AI researcher</p>
        <div className="actions">
          <a href="#research">
            Explore work <Icon name="down" size={16} />
          </a>
          <a download href={files[0].url}>
            Résumé <Icon name="download" size={16} />
          </a>
        </div>
      </div>
      <div className="footnote">
        <div className="byline">
          Rutgers University
          <br />
          Computer Science, Class of 2026
        </div>
        <a className="rotation" href="#music">
          <span className="stack" aria-hidden="true">
            {[5, 6, 1].map((i) => (
              <img key={i} src={artists[i].cover} alt="" />
            ))}
          </span>
          <span>My record shelf</span>
          <Icon name="arrow" size={16} />
        </a>
      </div>
    </section>
  )
}
