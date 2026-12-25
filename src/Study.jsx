import React, { useEffect, useRef, useState } from 'react'
import { paper, results, research, projects, workTitles } from './content'
import Icon from './Icon'
import { ChapterAudio, Cue } from './Rotation'

function PolicyChart() {
  const [metric, set] = useState(1)
  return (
    <figure>
      <figcaption>Model selection on GSM8K</figcaption>
      <div className="filters">
        {['Accuracy', 'Cost per run', 'Reward'].map((name, i) => (
          <button key={name} aria-pressed={metric === i + 1} onClick={() => set(i + 1)}>
            {name}
          </button>
        ))}
      </div>
      {results.map((row) => {
        const value = row[metric]
        const max = [0, 100, 3, 0.6][metric]
        return (
          <div className="result" key={row[0]}>
            {row[0]}
            <div className={metric === 3 ? 'signed' : ''}>
              <div
                style={{
                  width: (Math.abs(value) / max) * (metric === 3 ? 50 : 100) + '%',
                  left: metric === 3 ? (value < 0 ? 50 + (value / max) * 50 : 50) + '%' : 0,
                }}
              />
            </div>
            <b>
              {metric === 1 ? value.toFixed(2) + '%' : (metric === 2 ? '$' : '') + value.toFixed(3)}
            </b>
          </div>
        )
      })}
      <small>
        Table 2 · Means across five orderings of 2,216 questions excluded from predictor fitting.
        Adaptive routers used a 30-question warm-up. Fixed models reuse recorded answers. Tracked
        cost is in USD and includes LLM scoring where used.
      </small>
    </figure>
  )
}
const routes = [
  [
    'What does this course cover?',
    ['Parser', 'Orchestrator', 'Catalog', 'Answer'],
    'The catalog specialist retrieves a course description. No academic history is needed.',
  ],
  [
    'Can I take this course?',
    ['Parser', 'Orchestrator', 'Academic history', 'Catalog', 'Constraints', 'Answer'],
    'The constraint specialist compares completed courses with the prerequisite graph.',
  ],
  [
    'What should I take next?',
    ['Parser', 'Orchestrator', 'Academic history', 'Catalog', 'Constraints', 'Planner', 'Answer'],
    'The planner combines eligible courses with the student’s interests.',
  ],
]
function Advisor() {
  const [sel, set] = useState(1)
  return (
    <figure>
      <figcaption>Route a student question</figcaption>
      <select aria-label="Student question" value={sel} onChange={(e) => set(+e.target.value)}>
        {routes.map(([q], i) => (
          <option key={q} value={i}>
            {q}
          </option>
        ))}
      </select>
      <div className="flow">
        {routes[sel][1].map((step) => (
          <span key={step}>{step}</span>
        ))}
      </div>
      <p aria-live="polite">{routes[sel][2]}</p>
      <small>
        Illustrative sequence. Each specialist returns to the orchestrator, which can call a
        fallback writer.
      </small>
    </figure>
  )
}
function Chess() {
  const [step, set] = useState(0)
  const stages = ['Language model', 'Formal grammar', 'Reward machine', 'Chess agent']
  return (
    <figure>
      <figcaption>“Move a knight by turn two.”</figcaption>
      <div className="example">
        <div className="board" aria-hidden="true">
          {Array.from({ length: 64 }, (_, i) => (
            <span key={i} className={(Math.floor(i / 8) + i) % 2 ? 'dark' : ''}>
              {i === (step === 3 ? 45 : 62) ? '♘' : i === 60 ? '♔' : i === 4 ? '♚' : ''}
            </span>
          ))}
        </div>
        <div>
          <b>{stages[step]}</b>
          <p aria-live="polite">
            {
              [
                'Identify the piece, action and deadline in the challenge.',
                'Encode the rule as a piece, a move and a turn limit.',
                'Track whether a knight has moved and how many turns remain.',
                'In this example, moving the knight from g1 to f3 satisfies the rule.',
              ][step]
            }
          </p>
        </div>
      </div>
      <div className="stepper">
        <button disabled={!step} aria-label="Previous step" onClick={() => set(step - 1)}>
          <Icon name="left" />
        </button>{' '}
        {step + 1} / 4{' '}
        <button disabled={step === 3} aria-label="Next step" onClick={() => set(step + 1)}>
          <Icon name="right" />
        </button>
      </div>
    </figure>
  )
}
function Publication() {
  const [bib, set] = useState(false)
  const [status, say] = useState('')
  const citation = bib
    ? `@inproceedings{baucom2025stance,
  author = {${paper.authors.join(' and ')}},
  title = {${paper.title}},
  booktitle = {${paper.venue}},
  year = {2025},
  doi = {${paper.doi}}
}`
    : `${paper.authors.join(', ')}. “${paper.title}.” ${paper.venue}. https://doi.org/${paper.doi}`
  return (
    <>
      <p>
        {paper.authors.map((name, i) => (
          <React.Fragment key={name}>
            {i ? ', ' : ''}
            {name === 'Jelani Beaugris' ? <strong>{name}</strong> : name}
          </React.Fragment>
        ))}
      </p>
      <div className="actions">
        <a href={'https://doi.org/' + paper.doi}>
          DOI {paper.doi} <Icon name="arrow" />
        </a>
        <a href={paper.link}>
          IEEE Xplore <Icon name="arrow" />
        </a>
      </div>
      <figure>
        <div className="filters">
          {['Citation', 'BibTeX'].map((name, i) => (
            <button
              key={name}
              aria-pressed={bib === !!i}
              onClick={() => {
                set(!!i)
                say('')
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <pre>{citation}</pre>
        <button
          className="btn"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(citation)
              say('Copied')
            } catch {
              say('Select the text above to copy it manually.')
            }
          }}
        >
          <Icon name="copy" />
          <span role="status">{status || 'Copy ' + (bib ? 'BibTeX' : 'citation')}</span>
        </button>
      </figure>
    </>
  )
}
export default function Study({ item, close, change, player }) {
  const ref = useRef()
  const collection = research.includes(item) ? research : projects
  const index = collection.indexOf(item)
  const previous = collection[(index + collection.length - 1) % collection.length]
  const next = collection[(index + 1) % collection.length]
  useEffect(() => {
    const el = ref.current
    const title = document.title
    document.title = item.title + ' | Jelani Beaugris'
    el.showModal()
    el.querySelector('h2').focus({ preventScroll: true })
    return () => {
      el.close()
      document.title = title
    }
  }, [item])
  return (
    <dialog
      ref={ref}
      aria-labelledby="study-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="sheet">
        <div className="dialogbar">
          <div className="eyebrow">
            {collection === research ? 'Research' : 'Projects'} · {index + 1}/{collection.length}
          </div>
          <div className="turn-page">
            {player.playing && (
              <button aria-label="Pause music" onClick={() => player.toggle()}>
                <Icon name="pause" size={16} />
              </button>
            )}
            <button
              aria-label={'Previous — ' + workTitles[previous.id]}
              onClick={() => change(previous)}
            >
              <Icon name="left" />
            </button>
            <button aria-label={'Next — ' + workTitles[next.id]} onClick={() => change(next)}>
              <Icon name="right" />
            </button>
          </div>
          <button aria-label="Close" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <ChapterAudio index={collection === research ? 1 : 2} detail />
        <div className="study-cue">
          <div className="eyebrow">{item.type}</div>
          <Cue
            section={collection === research ? 'research' : 'projects'}
            position={index}
            label={workTitles[item.id]}
          />
        </div>
        <h2 tabIndex="-1" id="study-title">
          {item.title}
        </h2>
        <small>{item.by}</small>
        <p className="lead">{item.summary}</p>
        {item.id === 'stance' && <Publication />}
        {item.id === 'advising' && <Advisor />}
        {item.id === 'chess' && <Chess />}
        {item.details?.map(([heading, text], i) => (
          <React.Fragment key={heading}>
            <h3>{heading}</h3>
            <p>{text}</p>
            {item.id === 'routing' && i === 1 && <PolicyChart />}
          </React.Fragment>
        ))}
        <div className="actions">
          {item.repo && (
            <a href={item.repo}>
              <Icon name="github" /> GitHub <Icon name="arrow" />
            </a>
          )}
          {item.demo && (
            <a href={item.demo}>
              Video demo <Icon name="arrow" />
            </a>
          )}
          {item.doc && (
            <a href={item.doc.url} download>
              Download report <Icon name="download" />
            </a>
          )}
        </div>
        <button className="next-paper" onClick={() => change(next)}>
          Next · {workTitles[next.id]} <Icon name="right" />
        </button>
      </div>
    </dialog>
  )
}
