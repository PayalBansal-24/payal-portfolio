import React,{useState,useRef,useLayoutEffect} from 'react';import {Link} from 'react-router-dom';import {ChevronDown, Linkedin, Phone, Mail} from 'lucide-react';import {profile,projects,logos,services,steps} from '../data/content';import {Intro,Button,Available,Arrow,Picture} from './UI';import {gsap,reduced,desktop,ScrollTrigger} from '../lib/motion';
export function Hero(){const ref=useRef(null);useLayoutEffect(()=>{if(reduced())return;const ctx=gsap.context(()=>{const tl=gsap.timeline({defaults:{ease:'power3.out'}});tl.from('.hero-left',{xPercent:-25,y:50,opacity:0,duration:1}).from('.hero-right',{xPercent:25,y:50,opacity:0,duration:1},'<').from('.hero-person',{y:100,scale:.96,opacity:0,duration:1.15},'<.15').from('.hero-note',{y:15,opacity:0,stagger:.12},'<.4');if(desktop()){gsap.to('.hero-left',{x:-85,scrollTrigger:{trigger:ref.current,start:'top top',end:'bottom top',scrub:true}});gsap.to('.hero-right',{x:85,scrollTrigger:{trigger:ref.current,start:'top top',end:'bottom top',scrub:true}});gsap.to('.hero-person',{y:45,scrollTrigger:{trigger:ref.current,start:'top top',end:'bottom top',scrub:true}});}},ref);return()=>ctx.revert()},[]);return <section className="hero wrap" ref={ref}><h1 className="hero-title"><span className="hero-left">WORDPRESS</span><span className="hero-right">DEVELOPER</span></h1><img className="hero-person" src="/images/payal.png" alt="AI-generated concept portrait of a designer wearing glasses" width="650" height="800"/><div className="hero-bottom">
    <div className="hero-note"><Available/><p>WordPress / Shopify Developer</p>
        <div className="hero-socials">
            <a
                href="https://www.linkedin.com/in/itspayalbansal/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
            >
                <Linkedin size={19} />
            </a>

            <a href={`tel:${profile.tel}`} aria-label="Phone">
                <Phone size={19} />
            </a>

            <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail size={19} />
            </a>
            </div>
    </div>
    <div className="hero-note"><p>Building responsive, user-friendly websites and eCommerce<br/> experiences.</p>
     <Button href="https://drive.google.com/file/d/1_5JeBE0zV0wHmwdoasMeDs9rr-8_Tae9/view?usp=drive_link" light>Download My CV </Button></div>
    </div>
</section>}
export function Marquee(){const ref=useRef(null);useLayoutEffect(()=>{if(reduced())return;const ctx=gsap.context(()=>{gsap.to('.marquee-track',{xPercent:-50,duration:24,ease:'none',repeat:-1})},ref);return()=>ctx.revert()},[]);const words=['Web Design','Brand Identity','UI/UX Design','Art Direction','React Development','Digital Experiences','Creative Direction'];return <div className="marquee" ref={ref}><div className="marquee-track">{[0,1].map(i=><div className="marquee-set" key={i} aria-hidden={i===1}>{words.map(w=><span key={w}>✦ &nbsp; {w}</span>)}</div>)}</div></div>}
export function AboutSection(){return <section className="section wrap"><Intro label="About" title="I build websites that combine functionality, performance and meaningful user experiences." 
    description="Hi, I'm Payal Bansal — a WordPress & Shopify Developer passionate about building meaningful digital experiences."/><div className="two about-grid"><div className="portrait-panel" data-image><Picture src="/images/wordpress.png" alt="Editorial concept portrait of a wordpress developer"/></div>
    <div className="philosophy" data-reveal><h3>Turning ideas into functional digital experiences.</h3>
    <div className="mini-list"><p>I am a Web Developer with 2+ years of professional experience in developing, customizing and maintaining WordPress and Shopify websites. I have worked with both Indian and international clients, contributing to projects across different industries and business sectors.

<br/><br/>Throughout my experience, I have worked on a variety of websites, including eCommerce stores, corporate websites, healthcare platforms, financial services, educational websites and professional business websites. Working with diverse clients has helped me understand different business requirements, adapt to different project expectations and deliver websites that align with their goals.

<br/><br/>My technical expertise includes WordPress, Shopify, WooCommerce, Elementor, Elementor Pro, Advanced Custom Fields (ACF), HTML, CSS and Bootstrap. I also have experience converting Figma designs into WordPress websites, customizing themes and plugins, developing responsive layouts and creating user-friendly website experiences.

<br/><br/>Apart from website development, I handle various technical aspects such as hosting and DNS management, website migration and deployment, website maintenance, troubleshooting, performance optimization and basic SEO improvements. I focus on building websites that are visually appealing, technically reliable, easy to manage and accessible across different devices.

<br/><br/>I believe every website should serve a purpose, communicate clearly and create a great user experience. My goal is to turn ideas and designs into functional digital experiences that help businesses build a strong online presence.</p></div>
    <Button to="/projects">Explore My Work</Button></div></div></section>}

export function ProjectCard({ p }) {
  return (
    <a
      className="project-card"
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      data-reveal
    >
      <div className="image-frame">
        <Picture src={p.image} alt={p.title + ' website preview'} />
      </div>

      <div className="project-caption">
        <div>
          <h3>{p.title}</h3>
          <small>{p.platform} · {p.brand}</small>
        </div>
        <span className="arrow-circle">
          <Arrow />
        </span>
      </div>
    </a>
  );
}
export function ProjectsSection() {
  const [visibleCount, setVisibleCount] = useState(6);

  const loadMoreProjects = () => {
    setVisibleCount(prev => Math.min(prev + 6, projects.length));
  };

  return (
    <section className="section wrap">
      <Intro
        label="Projects"
        title="Every Website Has a Story. Here's How I Helped Build Them."
        description="I've had the opportunity to work on websites for businesses across different industries, from growing brands and online stores to corporate websites and professional services. Each project has been a chance to turn ideas into something useful, engaging and visually appealing."
      />

      <div className="project-grid">
        {projects.slice(0, visibleCount).map(p => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>

      {visibleCount < projects.length && (
        <div className="center mt-10">
          <Button onClick={loadMoreProjects}>
            Load More Projects
          </Button>
        </div>
      )}
    </section>
  );
}
const skills = [
  ['WordPress', '/images/wordpress-logo.webp'],
  ['Shopify', '/images/shopify.png'],
  ['WooCommerce', '/images/woo.png'],
  ['Elementor', '/images/elementor.png'],
  ['ACF', '/images/acf.png'],
  ['HTML5', '/images/html.png'],
  ['CSS3', '/images/css.png'],
  ['Bootstrap', '/images/bootstrap.png'],
  ['JavaScript', '/images/javascript.png'],
  ['Basic PHP', '/images/php.png'],
  ['MySQL', '/images/mysql.png'],
  ['HTML to WordPress', '/images/htmltowordpress.png'],
  ['Figma to WordPress', '/images/figma.png'],
  ['Hosting & DNS', '/images/server.png'],
  ['Migration & Deployment', '/images/dns.png'],
  ['Maintenance & Troubleshooting', '/images/maintainance.png'],
  ['Responsive Design', '/images/responsive.png'],
  ['ChatGPT', '/images/chatgpt.png'],
  ['Claude', '/images/claude.png'],
];

export function Showcase() {
  return (
    <section className="dark section">
      <div className="wrap">
        <Intro
          label="My Toolkit"
          title="The Tools & Technologies I Work With."
          description="The technologies and tools I use to build, customize and optimize responsive websites and eCommerce experiences."
        />

        <div className="logo-grid">
          {skills.map(([name, image]) => (
            <div className="logo-tile" key={name} data-reveal>
              <div className="skill-logo">
                <img src={image} alt={name} loading="lazy" />
              </div>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Services(){const [open,setOpen]=useState(0);const ref=useRef(null);useLayoutEffect(()=>{const ctx=gsap.context(()=>{ref.current.querySelectorAll('.service-body').forEach((el,i)=>gsap.to(el,{height:i===open?'auto':0,opacity:i===open?1:0,duration:reduced()?0:.35,ease:'power2.inOut'}))},ref);return()=>ctx.revert()},[open]);return <section className="section wrap" id="services"><Intro label="Services" title="From a clear idea to a considered experience." description="Four connected disciplines, one creative approach: thoughtful design that works in the real world."/><div ref={ref}>{services.map(([name,desc,tags],i)=><div className="service-row" data-reveal key={name}><button onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i} aria-controls={'service-'+i}><span className="service-index">0{i+1}</span><span>{name}</span><ChevronDown className={open===i?'rotate':''}/></button><div id={'service-'+i} className="service-body" style={{height:i===0?'auto':0,opacity:i===0?1:0}}><p>{desc}</p><div className="tags">{tags.map(t=><span key={t}>{t}</span>)}</div></div></div>)}</div></section>}
export function Process(){return <section className="section wrap"><Intro label="Process" title="My Working Process" 
    description="From the initial idea to a fully functional website, here's how I approach every project."/>
    <div className="two process-grid"><div className="process-portrait" data-image><Picture src="/images/women.avif" alt="Designer working on a laptop in a studio"/></div><div className="steps">{steps.map(([title,desc],i)=><div className={'step step-'+i} style={{'--step':i}} key={title}><div className="step-tab"><b>●</b> Step {i+1}</div><div className="step-main"><div><h3>{title}</h3><p>{desc}</p></div><span>{i+1}</span></div></div>)}</div></div></section>}
export function CTA(){
  return (
    <section className="cta dark" data-reveal>
      <Available/>
      <h2>Let’s Work Together</h2>
      <p>Have something in mind? Let’s build a responsive, functional website that brings your ideas to life.</p>
      <div className="button-row">
        <Button href="https://drive.google.com/file/d/1_5JeBE0zV0wHmwdoasMeDs9rr-8_Tae9/view?usp=drive_link" light>Download My CV</Button>
        <Button href={'mailto:'+profile.email}>Get in Touch</Button>
      </div>
    </section>
  );
}