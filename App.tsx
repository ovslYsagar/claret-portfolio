import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, ChevronDown, Menu, Play, X } from "lucide-react";

const WHATSAPP="https://wa.me/917049975458?s=t";
const SHOWREEL:string="videos/showreel.mp4";
const VIDEO_1="videos/video1.mp4";
const VIDEO_2="videos/video2.mp4";
const MAIL="mailto:ynotsagar@gmail.com";
const INSTA="https://instagram.com/claret.o_o";
const projects=[
 {name:"Blinkit",tag:"APP MOTION",title:"Blinkit: Quick-Commerce App Animation",desc:"App interface motion that moves from search to checkout in one smooth story.",video:VIDEO_1},
 {name:"AI Companion",tag:"PRODUCT MOTION",title:"AI Companion: Product Interface Animation",desc:"Clean kinetic typography and UI animation for an AI workspace concept.",video:VIDEO_2}
];
const services=[
 ["Motion Design","Motion graphics and visual storytelling in After Effects.",""],
 ["Creative Development","Modern, interactive websites and interfaces.",""],
 ["AI Workflows","AI & ML exploration, with Claude for ideas and development.",""]
];
const steps=[
 ["Discovery","Understanding the idea, vision and creative objective.","DISCOVER"],
 ["Concept Development","Building a visual direction and planning the experience.","STRUCTURE"],
 ["Creative Execution","Turning concepts into polished motion and digital experiences.","EXECUTE"],
 ["Final Delivery","Refining, optimizing and delivering the final result.","DELIVER"]
];
const faqs=[
 ["What services do you offer?","Motion design, After Effects, creative development and AI-assisted workflows."],
 ["Do you take custom projects?","Yes. Share your idea and objective, and we can shape the approach around it."],
 ["How can I contact you?","WhatsApp or call +91 7049975458, or email ynotsagar@gmail.com."]
];
function Mark(){return <img src="logo.jpg" alt=""/>}
function ArrowLink({children,light=false,href}:{children:React.ReactNode;light?:boolean;href:string}){return <a className={`arrow-link ${light?"light":""}`} href={href} {...(href.startsWith("http")?{target:"_blank",rel:"noreferrer"}:{})}>{children}<ArrowUpRight/></a>}
function Reveal({children,className=""}:{children:React.ReactNode;className?:string}){const ref=useRef<HTMLDivElement>(null);useEffect(()=>{const el=ref.current;if(!el)return;const io=new IntersectionObserver(([e])=>e.isIntersecting&&el.classList.add("visible"),{threshold:.12});io.observe(el);return()=>io.disconnect()},[]);return <div ref={ref} className={`reveal ${className}`}>{children}</div>}

export default function App(){
 const [menu,setMenu]=useState(false),[openFaq,setOpenFaq]=useState(0),[reel,setReel]=useState(false),[modal,setModal]=useState<number|null>(null),[scrolled,setScrolled]=useState(false);
 useEffect(()=>{const scroll=()=>setScrolled(window.scrollY>30);const key=(e:KeyboardEvent)=>e.key==="Escape"&&setModal(null);addEventListener("scroll",scroll,{passive:true});addEventListener("keydown",key);return()=>{removeEventListener("scroll",scroll);removeEventListener("keydown",key)}},[]);
 useEffect(()=>{document.body.style.overflow=menu||modal!==null?"hidden":""},[menu,modal]);
 const closeMenu=()=>setMenu(false);
 const rows=(list:string[][])=><div className="steps">{list.map((s,i)=><Reveal key={s[0]}><article className="step"><span className="step-number">0{i+1}</span><div><h3>{s[0]}</h3><p>{s[1]}</p></div><span className="step-icon">{s[2]}</span></article></Reveal>)}</div>;
 const heading=(label:string,a:string,b:string,text?:string)=><Reveal><div className="section-heading"><div><span className="eyebrow">{label}</span><h2>{a}<br/><em>{b}</em></h2></div>{text&&<p>{text}</p>}</div></Reveal>;
 return <main>
  <header className={`nav ${scrolled?"scrolled":""}`}><a className="logo" href="#top" aria-label="claret-portfolio home" onClick={closeMenu}><Mark/><span className="wordmark">claret<i>-</i><em>portfolio</em></span></a><nav className={menu?"open":""}><a href="#work" onClick={closeMenu}>Selected Work</a><a href="#services" onClick={closeMenu}>What I Do</a><a href="#process" onClick={closeMenu}>Process</a><a className="nav-cta" href="#contact" onClick={closeMenu}>Get In Touch <ArrowUpRight/></a></nav><button className="menu-btn" aria-label={menu?"Close menu":"Open menu"} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
  <section className="hero" id="top"><div className="starfield"/><div className="hero-glow"/><div className="hero-content"><div className="trust-pill"><span className="pulse"/><b>2+</b> Years of Creative Experience</div><span className="eyebrow hero-label">INDEPENDENT CREATIVE / MOTION &amp; DEVELOPMENT</span><h1>Turning Ideas Into<br/><span className="silver">Visual Experiences.</span></h1><p>I'm CLARET, a motion designer and creative developer with 2 years of experience creating engaging animations, visual stories, digital experiences, and AI-powered creative solutions.</p><div className="hero-actions"><ArrowLink href="#work">Explore My Work</ArrowLink><ArrowLink light href="#contact">Get In Touch</ArrowLink></div></div>
   <div className="logo-cloud"><span>MOTION DESIGN</span><span>AFTER EFFECTS</span><span>CREATIVE DEV</span><span>AI &amp; ML</span></div>
   <div className="showcase"><div className="showcase-top"><span>CLARET / SHOWREEL 2026</span><div><i/><i/><i/></div></div>{reel&&SHOWREEL?<video className="live" src={SHOWREEL} controls autoPlay playsInline/>:<>{SHOWREEL?<video src={SHOWREEL+"#t=1"} muted playsInline preload="metadata"/>:<div className="placeholder"/>}<div className="showcase-shade"/><button className="showcase-play" onClick={()=>setReel(true)} disabled={!SHOWREEL}><Play fill="currentColor"/><span>{SHOWREEL?"WATCH SHOWREEL":"SHOWREEL COMING SOON"}<small>CLARET</small></span></button></>}</div><a className="scroll-cue" href="#work"><ArrowDown/> Scroll to explore</a>
  </section>
  <section className="work section" id="work">{heading("01 / SELECTED WORK","Creative Work That","Moves Beyond Pixels.","Exploring motion, storytelling, technology and design to create meaningful digital experiences.")}<div className="project-grid">{projects.map((p,i)=><Reveal key={p.name} className="project-reveal"><article className="project-card"><div className="project-media" onClick={()=>setModal(i)}>{p.video?<video src={p.video+"#t=1"} muted playsInline preload="metadata"/>:<div className="placeholder"/>}<button className="glass-play" aria-label={`Play ${p.title}`}><Play fill="currentColor"/></button><button className="project-open" aria-label={`Play ${p.title}`}><ArrowUpRight/></button></div><div className="project-info"><div><h3>{p.title}</h3></div><p>{p.desc}</p></div></article></Reveal>)}</div></section>
  <section className="process section" id="services">{heading("02 / WHAT I DO","Creative Thinking.","Technical Execution.")}{rows(services)}</section>
  <section className="section" id="process">{heading("03 / MY PROCESS","From idea","to delivery.")}{rows(steps)}</section>
  <section className="faq section" id="faq"><Reveal><div className="section-heading"><div><span className="eyebrow">04 / FAQ</span><h2>Questions,<br/><em>answered.</em></h2></div><p>Everything you need to know before we start.</p></div></Reveal><div className="faq-list">{faqs.map((f,i)=><Reveal key={f[0]}><article className={`faq-item ${openFaq===i?"open":""}`}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)} aria-expanded={openFaq===i}><span>0{i+1}</span><b>{f[0]}</b><ChevronDown/></button><div className="faq-answer"><p>{f[1]}</p></div></article></Reveal>)}</div></section>
  <section className="closing" id="contact"><div className="closing-grid"/><Reveal><h2>Have an Idea Worth<br/><em>Bringing to Life?</em></h2><p>Let's turn your next idea into something unforgettable.</p><ArrowLink href={WHATSAPP}>LET'S CONNECT</ArrowLink></Reveal><div className="closing-orbit orbit-one"/><div className="closing-orbit orbit-two"/></section>
  <footer><div className="footer-top"><div className="footer-brand"><a className="logo" href="#top"><Mark/><span className="wordmark">claret<i>-</i><em>portfolio</em></span></a><p>Crafting motion, building digital experiences, and exploring what's possible with technology.</p><div className="socials"><a href={INSTA} target="_blank" rel="noreferrer">Instagram @claret.o_o <ArrowUpRight/></a></div></div><div className="footer-links"><span>QUICK LINKS</span><a href="#top">Home</a><a href="#work">Selected Work</a><a href="#process">My Process</a></div><div className="footer-contact"><span>GET IN TOUCH</span><a href="tel:+917049975458">+91 7049975458</a><a href={MAIL}>ynotsagar@gmail.com</a><p>India</p></div></div><div className="footer-word">claret</div><div className="footer-bottom"><span>© 2026 Claret. All rights reserved.</span><a href="#top">Back to top <ArrowUpRight/></a></div></footer>
  {modal!==null&&<div className="modal" role="dialog" aria-label={projects[modal].title} onClick={()=>setModal(null)}><button aria-label="Close video"><X/></button><div onClick={e=>e.stopPropagation()}>{projects[modal].video?<video src={projects[modal].video} controls autoPlay playsInline/>:<p>{projects[modal].title}: video coming soon.</p>}</div></div>}
 </main>
}
