import React,{useState,useRef} from 'react';import {Link,useParams} from 'react-router-dom';import {profile,projects,experience} from '../data/content';import {Intro,Button,Picture,Chip} from '../components/UI';import {Hero,Marquee,AboutSection,ProjectsSection,Showcase,Services,Process,ProjectCard} from '../components/Sections';import {useSEO} from '../hooks/useMotion';import {gsap,reduced,ScrollTrigger} from '../lib/motion';
export function Home(){useSEO('Wordpress Developer','Independent designer and React developer creating thoughtful brands and digital experiences.');return <><Hero/><Marquee/><AboutSection/><ProjectsSection/><Showcase/><Services/><Process/></>}
export function Work() {
  useSEO(
    'Selected Work',
    'Explore WordPress and Shopify websites developed for businesses across different industries.'
  );

  return (
    <section className="page section wrap">
      <Intro
        hero
        label="Work"
        title="Selected work. Designed with intention."
        description="A collection of WordPress and Shopify websites developed for businesses across different industries."
      />

      <div className="project-grid">
        {projects.map(p => (
          <ProjectCard p={p} key={p.slug} />
        ))}
      </div>
    </section>
  );
}
export function ProjectDetail(){const {slug}=useParams();const p=projects.find(p=>p.slug===slug);useSEO(p?.title||'Project not found',p?.overview||'Project not found');if(!p)return <NotFoundContent/>;const next=projects[(projects.indexOf(p)+1)%projects.length];return <article className="page section wrap"><Intro hero label={p.category} title={p.headline} description={p.overview}/><div className="detail-meta">{[['Project',p.brand],['Year',p.year],['Role',p.role],['Timeline',p.timeline]].map(([k,v])=><div key={k}><small>{k}</small><p>{v}</p></div>)}</div><div className="detail-cover" data-image><Picture src={p.image} alt={p.brand+' project cover'} eager/></div><div className="article-text"><Chip>Overview</Chip><h2>{p.title}</h2><p>{p.overview} This is an independent portfolio concept, created to explore a specific creative problem rather than represent a commissioned client engagement.</p></div>{p.gallery.slice(1).map((src,i)=><div className="detail-cover" data-image key={src}><Picture src={src} alt={p.brand+' design exploration '+(i+1)}/></div>)}<div className="three detail-blocks">{[['Challenge',p.challenge],['Solution',p.solution],['Result',p.result]].map(([k,v])=><div key={k}><h3>{k}</h3><p>{v}</p></div>)}</div><Link className="next-project" to={'/projects/'+next.slug}><small>Next project ↗</small><h2>{next.title}</h2></Link></article>}
export function Contact(){useSEO('Contact','Start a project with Payal by email, phone or WhatsApp.');const [status,setStatus]=useState('');const [errors,setErrors]=useState({});function submit(e){e.preventDefault();const data=new FormData(e.currentTarget);const name=String(data.get('name')).trim(),email=String(data.get('email')).trim(),details=String(data.get('details')).trim();const err={};if(!name)err.name='Please enter your name.';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))err.email='Please enter a valid email.';if(details.length<10)err.details='Please share at least 10 characters.';setErrors(err);if(Object.keys(err).length)return;setStatus('Your email draft is ready. Send it from your email app to complete the enquiry.');window.location.href='mailto:'+profile.email+'?subject='+encodeURIComponent('Project enquiry from '+name)+'&body='+encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\n'+details);/* Replace mailto with a verified Formspree or custom endpoint for direct delivery. */}return <section className="page section wrap"><Intro hero label="Contact" title="Good work starts with a conversation." description="Tell me what you have in mind, where you want to go and what a successful project looks like."/><div className="two contact-grid"><div className="contact-card"><small>START A PROJECT</small><h3>Let’s make something meaningful.</h3><a href={'mailto:'+profile.email}>{profile.email}</a><a href={'tel:'+profile.tel}>{profile.phone}</a><p>Available for independent design and development collaborations worldwide.</p><Button href={profile.whatsapp}>Chat on WhatsApp</Button></div><form className="contact-card" onSubmit={submit} noValidate>{[['name','Name','text'],['email','Email','email'],['details','Project details','textarea']].map(([key,label,type])=><label key={key}>{label}{type==='textarea'?<textarea name={key} rows="5" aria-invalid={!!errors[key]} aria-describedby={errors[key]?key+'-error':undefined}/>:<input name={key} type={type} aria-invalid={!!errors[key]} aria-describedby={errors[key]?key+'-error':undefined}/ >}{errors[key]&&<span className="error" id={key+'-error'}>{errors[key]}</span>}</label>)}<button className="button submit" type="submit">Submit enquiry ↗</button><p role="status">{status}</p></form></div><div className="three detail-blocks">{['Brand identity','Digital experiences','React development'].map(t=><div key={t}><h3>{t}</h3><p>Thoughtful creative work, built around your goals.</p></div>)}</div></section>}
function NotFoundContent(){return <section className="not-found wrap"><Chip>404</Chip><h1>Lost in the details.</h1><p>The page you’re looking for may have moved.</p><Button to="/">Back to Home</Button></section>};export function NotFound(){useSEO('Page not found','Return to the portfolio homepage.');return <NotFoundContent/>}
