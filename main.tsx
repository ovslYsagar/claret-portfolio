import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);

// Contour glow: lights the edge of a box where it is touched
const BOXES=".project-card,.step,.faq-item,.showcase,.nav,.arrow-link,.trust-pill";
let glow:HTMLSpanElement|null=null;
const move=(e:PointerEvent)=>{const box=glow?.parentElement;if(!glow||!box)return;const r=box.getBoundingClientRect();glow.style.setProperty("--x",`${e.clientX-r.left}px`);glow.style.setProperty("--y",`${e.clientY-r.top}px`)};
const release=()=>{const g=glow;glow=null;if(g){setTimeout(()=>g.classList.add("off"),250);setTimeout(()=>g.remove(),1000)}};
addEventListener("pointerdown",e=>{const box=(e.target as Element).closest(BOXES);if(!box)return;release();glow=document.createElement("span");glow.className="contour";box.appendChild(glow);move(e)},{passive:true});
addEventListener("pointermove",move,{passive:true});
addEventListener("pointerup",release);addEventListener("pointercancel",release);

// Same glow on mouse hover for the contact buttons
const CTA=".nav-cta,.arrow-link.light,.closing .arrow-link";
addEventListener("pointerover",e=>{const b=(e.target as Element).closest(CTA);if(e.pointerType!=="mouse"||!b||b.contains(e.relatedTarget as Node))return;release();glow=document.createElement("span");glow.className="contour";b.appendChild(glow);move(e)});
addEventListener("pointerout",e=>{const b=(e.target as Element).closest(CTA);if(e.pointerType==="mouse"&&b&&!b.contains(e.relatedTarget as Node))release()});
