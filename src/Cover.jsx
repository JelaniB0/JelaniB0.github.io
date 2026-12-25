import React from 'react'
import { files, github, linkedin } from './content'
import Icon from './Icon'

export default function Cover() {
  return (
    <section className="cover" aria-label="Introduction">
      <div className="intro">
        <h1>
          Jelani <br />
          Beaugris
        </h1>
        <p>Software engineer &amp; AI researcher</p>
        <p className="bio">Rutgers CS ’26. Previously at ADP and Georgetown.</p>
        <div className="actions">
          <a className="btn" download href={files[0].url}>
            Résumé <Icon name="download" size={17} />
          </a>
          <a href={github}>
            GitHub <Icon name="arrow" size={16} />
          </a>
          <a href={linkedin}>
            LinkedIn <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
      <a href="#research" className="explore">
        <Icon name="down" size={18} /> Explore work
      </a>
    </section>
  )
}
