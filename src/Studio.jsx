import { useState } from 'react'

const photo = (id, width=1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
const projects = [
  {name:'Reading chair', work:'Frame repair and upholstery', image:'photo-1567538096630-e0c55bd6374c', description:'A worn chair becomes a comfortable everyday seat again with renewed support and a woven fabric.'},
  {name:'Oak sideboard', work:'Surface restoration', image:'photo-1558997519-83ea9252edf8', description:'A careful clean and new finish reveal the character of the original timber.'},
  {name:'Living room armchair', work:'Upholstery and finish', image:'photo-1555041469-a586c61ea9bc', description:'A comfortable piece gets an updated fabric selection and a refreshed finish.'},
]
const services = [
  ['01','Wood & joinery','Loose joints, damaged frames, missing parts and structural repairs.'],
  ['02','Surface & finish','Careful cleaning, color correction and protective finishes.'],
  ['03','Upholstery','Renewed cushions, support and fabric for pieces worth keeping.'],
]

export default function Studio(){
  const [selected,setSelected] = useState(null)
  const [brief,setBrief] = useState(null)
  function makeBrief(event){
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBrief({piece:data.get('piece'),condition:data.get('condition'),goal:data.get('goal')})
  }
  function copyBrief(){
    navigator.clipboard?.writeText(`Piece: ${brief.piece}\nCondition: ${brief.condition}\nGoal: ${brief.goal}`)
  }
  return <>
    <header className="header"><a className="brand" href="#home">UMBRAL<span>Furniture restoration</span></a><nav aria-label="Main navigation"><a href="#work">Selected work</a><a href="#services">Services</a><a href="#process">Process</a></nav><a className="header-cta" href="#estimate">Start a brief ↗</a></header>
    <main id="home">
      <section className="hero"><div className="hero-text"><p className="kicker">An independent restoration studio</p><h1>Keep the piece.<br/>Renew the story.</h1><p>Furniture restoration, repairs and upholstery for objects with a life beyond their first owner.</p><a className="button" href="#work">Explore our work</a></div><figure><img src={photo('photo-1538688423619-a81d3f23454b',1800)} alt="Thoughtfully furnished interior with warm wooden furniture"/><figcaption>Furniture made to be lived with.</figcaption></figure></section>
      <section id="work" className="work"><div className="section-head"><h2>Selected work</h2><p>Three restoration concepts, each with a different material and purpose.</p></div><div className="project-list">{projects.map((project,index)=><article className="project" key={project.name}><button className="project-photo" onClick={()=>setSelected(index)} aria-label={`View ${project.name}`}><img src={photo(project.image,850)} alt={project.name}/><span>View project ↗</span></button><h3>{project.name}</h3><p>{project.work}</p></article>)}</div></section>
      <section id="services" className="services"><div><p className="kicker">Workshop services</p><h2>Care for what matters.</h2></div><div>{services.map(([number,name,detail])=><article key={number}><span>{number}</span><div><h3>{name}</h3><p>{detail}</p></div></article>)}</div></section>
      <section id="process" className="process"><img src={photo('photo-1452860606245-08befc0ff44b',1400)} alt="Hands and tools at a woodwork bench"/><div><h2>From first look to final finish.</h2><ol><li><strong>Assess the piece.</strong> Review its condition, construction and intended use.</li><li><strong>Choose the approach.</strong> Identify options, materials and the expected scope.</li><li><strong>Restore with care.</strong> Carry out the agreed work and review the finish.</li></ol></div></section>
      <section id="estimate" className="estimate"><div><p className="kicker">Project planner</p><h2>Tell us about your piece.</h2><p>Try the restoration brief builder. It creates a summary of the work you would like to discuss with a workshop.</p></div><div className="form-wrap">{brief?<div className="result" role="status"><h3>Your restoration brief</h3><dl><dt>Piece</dt><dd>{brief.piece}</dd><dt>Current condition</dt><dd>{brief.condition}</dd><dt>Desired result</dt><dd>{brief.goal}</dd></dl><button className="button" onClick={copyBrief}>Copy brief</button><button className="text-button" onClick={()=>setBrief(null)}>Create another</button><p>This is a sample brief. It has not been sent to a business.</p></div>:<form onSubmit={makeBrief}><label>What are you restoring?<select name="piece" required defaultValue=""><option value="" disabled>Choose a piece</option><option>Chair or armchair</option><option>Table or desk</option><option>Cabinet or sideboard</option><option>Other furniture</option></select></label><label>What condition is it in?<textarea name="condition" rows="3" required placeholder="Loose joints, worn fabric, scratches..."/></label><label>What would you like to achieve?<textarea name="goal" rows="3" required placeholder="Describe how you would like to use the piece."/></label><button className="button" type="submit">Create restoration brief</button><p className="form-note">Demo tool. No personal information is needed.</p></form>}</div></section>
    </main>
    <footer><a className="brand" href="#home">UMBRAL<span>Furniture restoration</span></a><p>Independent design concept for portfolio presentation. Project examples and services are fictional.</p><a href="#home">Back to top ↑</a></footer>
    {selected!==null&&<div className="dialog-backdrop" onClick={()=>setSelected(null)}><section className="project-detail" role="dialog" aria-modal="true" aria-label={projects[selected].name} onClick={e=>e.stopPropagation()}><button className="close" aria-label="Close project" onClick={()=>setSelected(null)}>×</button><img src={photo(projects[selected].image)} alt={projects[selected].name}/><div><h2>{projects[selected].name}</h2><p>{projects[selected].description}</p><p className="form-note">Illustrative project concept.</p></div></section></div>}
  </>
}
