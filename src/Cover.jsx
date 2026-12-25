import React from 'react'
import { files, github, linkedin } from './content'
import portrait from '../websiteimg.png'
import Icon from './Icon'

export default function Cover() {
  return (
    <section id="home" className="wrap" aria-label="Introduction">
      <div className="intro">
        <h1>
          Jelani Beaugris<span aria-hidden="true">.</span>
        </h1>
        <p>Software engineer &amp; AI researcher</p>
        <p className="bio">
          I study how AI agents make decisions, from choosing a language model to planning a
          semester at Rutgers.
        </p>
        <div className="actions">
          <a className="btn" download href={files[0].url}>
            Résumé <Icon name="download" size={16} />
          </a>
          <a href={github}>
            GitHub <Icon name="arrow" size={15} />
          </a>
          <a href={linkedin}>
            LinkedIn <Icon name="arrow" size={15} />
          </a>
        </div>
      </div>
      <img
        className="portrait"
        src={portrait}
        alt="Jelani overlooking the National Mall in Washington, DC"
        fetchPriority="high"
      />
    </section>
  )
}
