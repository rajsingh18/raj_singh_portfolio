import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import rajPhoto from "./raj_image.jpg";

// Certificate images
import csharpCertImage from "./csharp_certificate.jpeg";
import blockchainCertImage from "./image.png";
import javaCertImage from "./java_certificate.jpg";
import aiCertImage from "./ai.png";

// Project preview images
import quickpickImage from "./quickpick.png";
import eathubImage from "./eathub-preview.png";

// Tech icons (react-icons)
import { FaJava, FaPython, FaGitAlt, FaPhp, FaInstagram, FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiJavascript,
  SiHtml5,
  //SiCss3,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiSelenium,
} from "react-icons/si";
import { TbStack2 } from "react-icons/tb";
import { VscTerminalBash } from "react-icons/vsc";
import { getSkillResourceUrl } from "./skillLinks";
import { experiences } from "./experiences";

// ========== STYLES (unchanged) ==========
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;700;800&family=DM+Mono:wght@300;400;500&family=Playfair+Display:wght@400;700;800&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  html, body {
    overflow-x: hidden;
    width: 100%;
    max-width: 100vw;
  }

  .rbs-portfolio {
    font-family: 'DM Mono', monospace;
    background: #0a0a0f;
    color: #e8e6e0;
    min-height: 100vh;
    overflow-x: hidden;
    width: 100%;
    max-width: 100vw;
  }

  .rbs-grid-bg {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    background-image:
      linear-gradient(rgba(99,240,180,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(99,240,180,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
  }

  .rbs-content { position: relative; z-index: 1; }

  .rbs-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem 3rem;
    border-bottom: 1px solid rgba(99,240,180,0.12);
    backdrop-filter: blur(10px);
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(10,10,15,0.88);
    flex-wrap: wrap;
    gap: 1rem;
  }

  .rbs-nav-logo {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 800;
    color: #63f0b4;
    letter-spacing: -0.02em;
  }

  .rbs-nav-links { 
    display: flex; 
    gap: 2rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .rbs-nav-links a,
  .rbs-nav-links button {
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(232,230,224,0.5);
    text-decoration: none;
    transition: color 0.2s;
    cursor: pointer;
    background: none;
    border: none;
    font-family: 'DM Mono', monospace;
    padding: 0;
  }

  .rbs-nav-links a:hover,
  .rbs-nav-links button:hover { color: #63f0b4; }

  .rbs-hero {
    padding: 7rem 3rem 5rem;
    max-width: 1000px;
    margin: 0 auto;
  }

  .rbs-hero-tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #63f0b4;
    margin-bottom: 1.5rem;
  }

  .rbs-hero-tag::before {
    content: '';
    display: block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #63f0b4;
    animation: rbs-blink 1.5s ease-in-out infinite;
  }

  @keyframes rbs-blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.2; }
  }

  .rbs-hero h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.5rem, 7vw, 6rem);
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.03em;
    color: #e8e6e0;
    margin-bottom: 0.5rem;
  }

  .rbs-name-font {
    font-family: 'Playfair Display', serif;
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  .rbs-hero h1 .rbs-accent { color: #63f0b4; }

  .rbs-hero-sub {
    font-size: 13px;
    color: rgba(232,230,224,0.45);
    letter-spacing: 0.04em;
    margin-top: 1.5rem;
    margin-bottom: 2.5rem;
    max-width: 520px;
    line-height: 1.9;
    text-align: justify;
  }

  .rbs-hero-links { display: flex; gap: 1rem; flex-wrap: wrap; }

  .rbs-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 0.6rem 1.4rem;
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    border: 1px solid rgba(99,240,180,0.4);
    background: transparent;
    color: #63f0b4;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.2s;
    border-radius: 2px;
  }

  .rbs-btn:hover {
    background: rgba(99,240,180,0.08);
    border-color: #63f0b4;
  }

  .rbs-btn.rbs-fill {
    background: #63f0b4;
    color: #0a0a0f;
    border-color: #63f0b4;
  }

  .rbs-btn.rbs-fill:hover { background: #4ed49e; }

  .rbs-section {
    max-width: 1000px;
    margin: 0 auto;
    padding: 4rem 3rem;
    border-top: 1px solid rgba(99,240,180,0.08);
  }

  .rbs-section-label {
    font-size: 10px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(99,240,180,0.6);
    margin-bottom: 2.5rem;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .rbs-section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, rgba(99,240,180,0.2), transparent);
  }

  .rbs-skills-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 12px;
  }

  .rbs-skill-pill:last-child:nth-child(5n + 1) {
    grid-column: 3;
  }

  @media (min-width: 769px) and (max-width: 880px) {
    .rbs-skills-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    .rbs-skill-pill:last-child:nth-child(5n + 1) {
      grid-column: auto;
    }
  }

  .rbs-skill-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    border: 1px solid rgba(99,240,180,0.15);
    padding: 0.6rem 0.8rem;
    font-size: 12px;
    letter-spacing: 0.04em;
    color: rgba(232,230,224,0.7);
    border-radius: 2px;
    transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
    font-family: 'DM Mono', monospace;
    text-decoration: none;
    min-width: 0;
  }

  .rbs-skill-pill span:not(.rbs-skill-icon) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  a.rbs-skill-pill {
    cursor: pointer;
  }

  .rbs-skill-pill:hover,
  a.rbs-skill-pill:focus-visible {
    border-color: rgba(99,240,180,0.55);
    color: #63f0b4;
    background: rgba(99,240,180,0.06);
  }

  a.rbs-skill-pill:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 0 14px rgba(99,240,180,0.16);
  }

  a.rbs-skill-pill:focus-visible {
    transform: translateY(-2px) scale(1.02);
    outline: 2px solid #63f0b4;
    outline-offset: 2px;
    box-shadow: 0 0 14px rgba(99,240,180,0.2);
  }

  a.rbs-skill-pill:active {
    transform: translateY(0) scale(0.99);
  }

  .rbs-skill-icon {
    font-size: 18px;
    color: #63f0b4;
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  }

  .rbs-exp-cards {
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
  }

  .rbs-exp-card {
    border: 1px solid rgba(99,240,180,0.12);
    padding: 2rem;
    border-radius: 4px;
    background: rgba(99,240,180,0.02);
    transition: border-color 0.25s ease, background-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
  }

  .rbs-exp-card:hover {
    border-color: rgba(99,240,180,0.35);
    background: rgba(99,240,180,0.035);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.28), 0 0 18px rgba(99,240,180,0.06);
  }

  .rbs-exp-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1rem;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .rbs-exp-header-main {
    flex: 1;
    min-width: 200px;
  }

  .rbs-exp-company {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    font-size: 14px;
    font-weight: 500;
    color: #63f0b4;
    letter-spacing: 0.04em;
    line-height: 1.3;
  }

  .rbs-exp-title {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
    color: #e8e6e0;
    margin-top: 6px;
  }

  .rbs-exp-logo {
    height: 26px;
    width: auto;
    display: block;
    object-fit: contain;
    border-radius: 4px;
    border: 1px solid rgba(99,240,180,0.25);
    background: #050507;
    flex-shrink: 0;
  }

  .rbs-exp-logo--light {
    background: #ffffff;
    padding: 3px 7px;
  }

  .rbs-exp-date {
    font-size: 11px;
    letter-spacing: 0.08em;
    color: rgba(232,230,224,0.35);
    border: 1px solid rgba(99,240,180,0.15);
    padding: 3px 10px;
    border-radius: 20px;
    white-space: nowrap;
  }

  .rbs-exp-list { list-style: none; margin-top: 1rem; }

  .rbs-exp-list li {
    font-size: 12px;
    color: rgba(232,230,224,0.6);
    line-height: 1.7;
    padding: 0.25rem 0;
    padding-left: 1.2rem;
    position: relative;
    text-align: justify;
  }

  .rbs-exp-list li::before {
    content: '→';
    position: absolute;
    left: 0;
    color: #63f0b4;
    font-size: 10px;
  }

  .rbs-projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .rbs-project-card:last-child:nth-child(2n + 1) {
    grid-column: 1 / -1;
    justify-self: center;
    width: 100%;
    max-width: 500px;
  }

  .rbs-project-card {
    border: 1px solid rgba(99,240,180,0.12);
    padding: 1.75rem;
    border-radius: 4px;
    background: rgba(99,240,180,0.02);
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .rbs-project-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 3px;
    height: 0;
    background: #63f0b4;
    transition: height 0.3s ease;
  }

  .rbs-project-card:hover { border-color: rgba(99,240,180,0.3); }
  .rbs-project-card:hover::before { height: 100%; }

  .rbs-project-thumb {
    width: 100%;
    height: 140px;
    object-fit: cover;
    border-radius: 4px;
    margin-bottom: 1rem;
    border: 1px solid rgba(99,240,180,0.2);
    background: #111;
  }

  .rbs-project-num {
    font-size: 10px;
    letter-spacing: 0.15em;
    color: rgba(99,240,180,0.4);
    margin-bottom: 0.5rem;
  }

  .rbs-project-name {
    font-family: 'Syne', sans-serif;
    font-size: 17px;
    font-weight: 700;
    color: #e8e6e0;
    margin-bottom: 0.3rem;
  }

  .rbs-project-arch {
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(99,240,180,0.5);
    margin-bottom: 0.75rem;
  }

  .rbs-project-desc {
    font-size: 12px;
    color: rgba(232,230,224,0.5);
    line-height: 1.75;
    margin-bottom: 1rem;
    flex: 1;
    text-align: justify;
  }

  .rbs-project-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 1.25rem;
  }

  .rbs-tag {
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(99,240,180,0.7);
    border: 1px solid rgba(99,240,180,0.2);
    padding: 2px 8px;
    border-radius: 2px;
  }

  .rbs-project-links { display: flex; gap: 10px; flex-wrap: wrap; }

  .rbs-project-link {
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(232,230,224,0.4);
    text-decoration: none;
    border: 1px solid rgba(232,230,224,0.12);
    padding: 4px 10px;
    border-radius: 2px;
    transition: all 0.2s;
  }

  .rbs-project-link:hover {
    color: #63f0b4;
    border-color: rgba(99,240,180,0.4);
  }

  .rbs-cert-list { display: flex; flex-direction: column; gap: 10px; }

  .rbs-cert-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    border: 1px solid rgba(99,240,180,0.1);
    padding: 0.9rem 1.2rem;
    border-radius: 3px;
    transition: border-color 0.2s;
    cursor: pointer;
  }

  .rbs-cert-item:hover {
    border-color: rgba(99,240,180,0.3);
    background: rgba(99,240,180,0.03);
  }

  .rbs-cert-icon {
    width: 32px;
    height: 32px;
    background: rgba(99,240,180,0.08);
    border: 1px solid rgba(99,240,180,0.2);
    border-radius: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    color: #63f0b4;
    flex-shrink: 0;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
  }

  .rbs-cert-name {
    font-size: 13px;
    color: rgba(232,230,224,0.75);
  }

  .rbs-cert-org {
    font-size: 11px;
    color: rgba(99,240,180,0.5);
    margin-top: 2px;
  }

  .rbs-modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(10,10,15,0.95);
    backdrop-filter: blur(8px);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  }

  .rbs-modal {
    max-width: min(92vw, 680px);
    max-height: 88vh;
    background: #0f0f15;
    border: 1px solid rgba(99,240,180,0.3);
    border-radius: 12px;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    box-shadow: 0 20px 35px rgba(0,0,0,0.5);
    overflow-y: auto;
  }

  .rbs-modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid rgba(99,240,180,0.2);
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .rbs-modal-title {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    color: #63f0b4;
  }

  .rbs-modal-close {
    background: none;
    border: none;
    color: rgba(232,230,224,0.5);
    font-size: 24px;
    cursor: pointer;
    transition: color 0.2s;
    line-height: 1;
  }

  .rbs-modal-close:hover { color: #63f0b4; }

  .rbs-modal-image {
    max-width: 100%;
    max-height: 55vh;
    object-fit: contain;
    border-radius: 8px;
    border: 1px solid rgba(99,240,180,0.2);
  }

  .rbs-modal-buttons {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    gap: 0.8rem;
    flex-wrap: wrap;
  }

  .rbs-edu-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  .rbs-edu-card:last-child:nth-child(3n + 1) {
    grid-column: 2;
  }

  .rbs-edu-card {
    border: 1px solid rgba(99,240,180,0.1);
    padding: 1.25rem 1.5rem;
    border-radius: 3px;
    background: rgba(99,240,180,0.015);
    transition: border-color 0.2s;
  }

  .rbs-edu-card:hover { border-color: rgba(99,240,180,0.3); }

  .rbs-edu-degree {
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 700;
    color: #e8e6e0;
    margin-bottom: 4px;
  }

  .rbs-edu-univ {
    font-size: 11px;
    color: rgba(99,240,180,0.6);
    margin-bottom: 6px;
  }

  .rbs-edu-meta {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .rbs-edu-year {
    font-size: 11px;
    letter-spacing: 0.06em;
    color: rgba(232,230,224,0.35);
  }

  .rbs-edu-score {
    font-size: 11px;
    color: rgba(99,240,180,0.55);
  }

  .rbs-contact-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    max-width: 600px;
    margin-top: 1rem;
  }

  .rbs-form-group {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .rbs-form-group label {
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(99,240,180,0.6);
  }

  .rbs-form-group input,
  .rbs-form-group textarea {
    background: rgba(10,10,15,0.8);
    border: 1px solid rgba(99,240,180,0.2);
    padding: 0.75rem;
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    color: #e8e6e0;
    border-radius: 2px;
    transition: border-color 0.2s;
  }

  .rbs-form-group input:focus,
  .rbs-form-group textarea:focus {
    outline: none;
    border-color: #63f0b4;
  }

  .rbs-form-group textarea {
    resize: vertical;
    min-height: 100px;
  }

  .rbs-form-success {
    font-size: 12px;
    color: #63f0b4;
    margin-top: 0.5rem;
  }

  .rbs-footer {
    text-align: center;
    padding: 3rem 1.5rem;
    border-top: 1px solid rgba(99,240,180,0.08);
    font-size: 11px;
    letter-spacing: 0.1em;
    color: rgba(232,230,224,0.2);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.25rem;
  }

  .rbs-footer-socials {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }

  .rbs-footer-social-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 1px solid rgba(99,240,180,0.2);
    background: rgba(99,240,180,0.03);
    color: rgba(232,230,224,0.6);
    font-size: 16px;
    text-decoration: none;
    transition: all 0.25s ease;
  }

  .rbs-footer-social-link:hover,
  .rbs-footer-social-link:focus-visible {
    color: #63f0b4;
    border-color: rgba(99,240,180,0.6);
    background: rgba(99,240,180,0.08);
    transform: translateY(-2px);
    box-shadow: 0 0 12px rgba(99,240,180,0.2);
    outline: none;
  }

  .rbs-footer span { color: rgba(99,240,180,0.4); }

  .rbs-hero-inner {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 3rem;
    flex-wrap: wrap;
  }

  .rbs-hero-text { flex: 1; min-width: 240px; }

  .rbs-photo-wrap {
    flex-shrink: 0;
    position: relative;
    width: 160px;
    height: 160px;
    margin-top: 8px;
  }

  .rbs-photo-wrap::before {
    content: '';
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    background: conic-gradient(#63f0b4, transparent, #63f0b4);
    animation: rbs-spin 6s linear infinite;
  }

  @keyframes rbs-spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .rbs-photo-wrap::after {
    content: '';
    position: absolute;
    inset: 2px;
    border-radius: 50%;
    background: #0a0a0f;
    z-index: 1;
  }

  .rbs-photo {
    position: absolute;
    inset: 5px;
    border-radius: 50%;
    object-fit: cover;
    object-position: 50% 15%;
    width: calc(100% - 10px);
    height: calc(100% - 10px);
    z-index: 2;
    filter: grayscale(15%);
  }

  @media (max-width: 768px) {
    .rbs-nav {
      padding: 1rem 1.25rem;
      flex-direction: column;
      text-align: center;
      gap: 0.75rem;
    }
    .rbs-nav-links {
      gap: 0.8rem 1.2rem;
      justify-content: center;
    }
    .rbs-nav-links a,
    .rbs-nav-links button {
      font-size: 10px;
    }

    .rbs-hero {
      padding: 3.5rem 1.25rem 2.5rem;
    }
    .rbs-hero-inner {
      flex-direction: column-reverse;
      text-align: center;
      align-items: center;
      gap: 1.75rem;
    }
    .rbs-hero-text {
      width: 100%;
    }
    .rbs-hero h1 {
      font-size: clamp(2rem, 8vw, 3.2rem);
      word-break: break-word;
    }
    .rbs-hero-sub {
      margin-left: auto;
      margin-right: auto;
      text-align: center;
      font-size: 12.5px;
    }
    .rbs-hero-links {
      justify-content: center;
      gap: 0.6rem;
    }
    .rbs-photo-wrap {
      width: 140px;
      height: 140px;
      margin: 0 auto;
    }

    .rbs-section {
      padding: 2.75rem 1.25rem;
    }
    .rbs-section-label {
      margin-bottom: 1.75rem;
    }

    .rbs-projects-grid {
      grid-template-columns: 1fr;
      gap: 1.25rem;
    }

    .rbs-edu-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }
    .rbs-edu-card:last-child:nth-child(3n + 1) {
      grid-column: auto;
    }

    .rbs-skills-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }
    .rbs-skill-pill:last-child:nth-child(5n + 1) {
      grid-column: auto;
    }
    .rbs-skill-pill:last-child:nth-child(3n + 1) {
      grid-column: 2;
    }

    .rbs-exp-card {
      padding: 1.5rem;
    }
    .rbs-exp-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
    }
    .rbs-exp-date {
      align-self: flex-start;
    }
  }

  @media (max-width: 540px) {
    .rbs-nav {
      padding: 0.75rem 1rem;
      gap: 0.5rem;
    }
    .rbs-nav-links {
      gap: 0.6rem 0.8rem;
    }
    .rbs-nav-links a,
    .rbs-nav-links button {
      font-size: 9px;
      letter-spacing: 0.08em;
    }

    .rbs-hero {
      padding: 2.5rem 1rem 2rem;
    }
    .rbs-hero h1 {
      font-size: clamp(1.85rem, 8.5vw, 2.5rem);
      line-height: 1.1;
    }
    .rbs-hero-tag {
      font-size: 10px;
      margin-bottom: 1rem;
    }
    .rbs-hero-sub {
      font-size: 12px;
      line-height: 1.7;
      margin-top: 1rem;
      margin-bottom: 1.75rem;
    }
    .rbs-hero-links {
      gap: 0.5rem;
    }
    .rbs-photo-wrap {
      width: 125px;
      height: 125px;
    }

    .rbs-section {
      padding: 2.25rem 1rem;
    }
    .rbs-section-label {
      font-size: 9px;
      margin-bottom: 1.25rem;
    }

    .rbs-btn {
      padding: 0.5rem 0.9rem;
      font-size: 10px;
    }

    .rbs-skills-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .rbs-skill-pill:last-child:nth-child(3n + 1) {
      grid-column: auto;
    }
    .rbs-skill-pill {
      font-size: 10.5px;
      padding: 0.45rem 0.6rem;
      gap: 6px;
    }
    .rbs-skill-icon {
      font-size: 15px;
    }

    .rbs-exp-card {
      padding: 1.25rem 1rem;
    }
    .rbs-exp-title {
      font-size: 16px;
    }
    .rbs-exp-company {
      font-size: 13px;
    }
    .rbs-exp-logo {
      height: 22px;
    }
    .rbs-exp-date {
      font-size: 10px;
      padding: 2px 8px;
    }
    .rbs-exp-list li {
      font-size: 11px;
      line-height: 1.6;
      text-align: left;
    }

    .rbs-project-card {
      padding: 1.25rem 1rem;
    }
    .rbs-project-thumb {
      height: 130px;
    }
    .rbs-project-desc {
      font-size: 11px;
      text-align: left;
    }

    .rbs-edu-grid {
      grid-template-columns: 1fr;
      gap: 0.85rem;
    }
    .rbs-edu-card {
      padding: 1rem 1.15rem;
    }
    .rbs-edu-degree {
      font-size: 14px;
    }

    .rbs-cert-item {
      padding: 0.75rem 0.9rem;
      gap: 0.75rem;
    }
    .rbs-cert-name {
      font-size: 12px;
    }
    .rbs-cert-org {
      font-size: 10px;
    }
    .rbs-cert-icon {
      width: 28px;
      height: 28px;
      font-size: 10px;
    }

    .rbs-modal {
      padding: 0.85rem;
      max-width: 95vw;
      border-radius: 8px;
    }
    .rbs-modal-title {
      font-size: 13px;
    }
    .rbs-modal-buttons button {
      padding: 0.45rem 0.75rem;
      font-size: 9.5px;
    }

    .rbs-contact-form {
      gap: 1rem;
    }
    .rbs-contact-form .rbs-btn {
      width: 100%;
      justify-content: center;
    }

    .rbs-footer {
      padding: 2.25rem 1rem;
      font-size: 10px;
      gap: 1rem;
    }
    .rbs-footer-social-link {
      width: 34px;
      height: 34px;
      font-size: 14px;
    }
  }

  @media (max-width: 380px) {
    .rbs-hero-links {
      display: grid;
      grid-template-columns: 1fr 1fr;
      width: 100%;
      gap: 0.4rem;
    }
    .rbs-hero-links .rbs-btn {
      justify-content: center;
      width: 100%;
      padding: 0.45rem 0.3rem;
      font-size: 9px;
    }
    .rbs-skills-grid {
      gap: 6px;
    }
    .rbs-skill-pill {
      font-size: 9.5px;
      padding: 0.4rem 0.45rem;
    }
    .rbs-skill-icon {
      font-size: 13px;
    }
    .rbs-exp-card {
      padding: 1rem 0.75rem;
    }
  }

  @media (max-width: 320px) {
    .rbs-skills-grid {
      grid-template-columns: 1fr;
    }
  }
`;

// ========== DATA ==========
const skillsWithIcons = [
  { name: "Core Java", icon: <FaJava /> },
  { name: "React.js", icon: <SiReact /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "Express.js", icon: <SiExpress /> },
  { name: "Python", icon: <FaPython /> },
  { name: "HTML / CSS", icon: <SiHtml5 /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "Git / GitHub", icon: <FaGitAlt /> },
  { name: "Java Selenium", icon: <SiSelenium /> },
  { name: "REST APIs", icon: <VscTerminalBash /> },
  { name: "MERN Stack", icon: <TbStack2 /> },
  { name: "PHP", icon: <FaPhp /> },
  { name: "Agile / SDLC", icon: <VscTerminalBash /> },
];

const projects = [
  {
    num: "// 01",
    name: "QuickPick",
    arch: "MERN Stack · Full-Stack",
    desc: "A full-featured e-commerce platform built on the MERN stack. The React.js frontend handles dynamic product listings, cart state, and a responsive UI. The Node.js + Express.js backend exposes RESTful APIs for authentication (JWT), product CRUD, order management, and payment processing. MongoDB stores product, user, and order data. A separate admin panel enables inventory and order management.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "REST API"],
    github: "https://github.com/rajsingh18/QUICKPICK1",
    live: "https://quick-pick-h7ap.vercel.app/",
    image: quickpickImage,
  },
  {
    num: "// 02",
    name: "EatHub",
    arch: "Web App · Restaurant System",
    desc: "An online restaurant and table-booking system deployed on Netlify. The frontend uses HTML, CSS, and JavaScript to render menus, hero sliders, event sections, and a real-time reservation form with date/time/guest selectors. PHP handles backend booking logic and form processing. Supports both customer-facing reservations and operational management for restaurant owners.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "Netlify"],
    github: "https://github.com/rajsingh18/eathub",
    live: "https://grand-unicorn-6563c9.netlify.app/",
    image: eathubImage,
  },
];

const certifications = [
  { icon: "C#", name: "Foundational C# with Microsoft", org: "freeCodeCamp", image: csharpCertImage },
  { icon: "BC", name: "Blockchain & its Application", org: "NPTEL (SWAYAM) — 2025", image: blockchainCertImage },
  { icon: "JV", name: "Certificate of Excellence — Java Development", org: "QUASTECH — May–Oct 2024", image: javaCertImage },
  { icon: "AI", name: "AI for Future Workforce Program", org: "Intel & DELL Technologies", image: aiCertImage },
  // Automation Edge certificate removed from here - now in Experience section
];

const education = [
  { degree: "MCA", univ: "University of Mumbai", year: "2024–2026", score: "CGPI 8.74" },
  { degree: "B.Sc. IT", univ: "University of Mumbai", year: "2021–2024", score: "CGPI 8.03" },
  { degree: "HSC (12th)", univ: "Maharashtra State Board", year: "2019–2021", score: "73.5%" },
  { degree: "ICSE (10th Board)", univ: "ICSE Board", year: "2019", score: "72%" },
];

const navItems = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Exp", id: "exp" },
  { label: "Projects", id: "projects" },
  { label: "Certs", id: "certs" },
  { label: "Contact", id: "contact" },
  { label: "Education", id: "edu" },
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function ExperienceCard({ exp }) {
  return (
    <article className="rbs-exp-card">
      <div className="rbs-exp-header">
        <div className="rbs-exp-header-main">
          <div className="rbs-exp-company">
            {exp.logo && (
              <img
                src={exp.logo}
                alt={`${exp.company} logo`}
                className={`rbs-exp-logo${exp.logoVariant === "light" ? " rbs-exp-logo--light" : ""}`}
              />
            )}
            <span>{exp.company}</span>
          </div>
          <div className="rbs-exp-title">{exp.title}</div>
        </div>
        <div className="rbs-exp-date">{exp.date}</div>
      </div>
      <ul className="rbs-exp-list">
        {exp.points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
      {exp.certificate && (
        <div style={{ marginTop: "1.5rem" }}>
          <button
            type="button"
            className="rbs-btn"
            onClick={() => window.open(exp.certificate.url, "_blank", "noopener,noreferrer")}
            style={{ fontSize: "10px", padding: "0.4rem 1rem" }}
          >
            {exp.certificate.label}
          </button>
        </div>
      )}
    </article>
  );
}

// ========== MAIN COMPONENT ==========
export default function RajSinghPortfolio() {
  const styleRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    document.title = "Raj Singh Portfolio";
    let tag = document.getElementById("rbs-portfolio-styles");
    if (!tag) {
      tag = document.createElement("style");
      tag.id = "rbs-portfolio-styles";
      document.head.appendChild(tag);
    }
    if (tag.textContent !== styles) {
      tag.textContent = styles;
    }
    styleRef.current = tag;
  });

  useEffect(() => {
    return () => {
      if (styleRef.current) {
        styleRef.current.remove();
        styleRef.current = null;
      }
    };
  }, []);

  const openModal = (cert) => {
    if (cert.image) {
      setSelectedCert(cert);
      setModalOpen(true);
    } else {
      alert(`Certificate image for "${cert.name}" is not yet available. Please add the image file.`);
    }
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedCert(null);
  };

  const downloadAsPDF = () => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>${selectedCert.name}</title>
          <style>
            body { margin: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: white; }
            img { max-width: 100%; height: auto; box-shadow: 0 0 10px rgba(0,0,0,0.2); }
          </style>
        </head>
        <body>
          <img src="${selectedCert.image}" alt="${selectedCert.name}" />
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const downloadAsWord = () => {
    const htmlContent = `
      <html>
        <head>
          <title>${selectedCert.name}</title>
        </head>
        <body style="text-align: center; font-family: Arial, sans-serif;">
          <h1>${selectedCert.name}</h1>
          <p>${selectedCert.org}</p>
          <img src="${selectedCert.image}" style="max-width: 100%; height: auto;" />
        </body>
      </html>
    `;
    const blob = new Blob([htmlContent], { type: "application/msword" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = `${selectedCert.name.replace(/\s+/g, "_")}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // ========== UPDATED: Resume PDF now opens in a new tab ==========
 const handleDownloadResume = () => {
  window.open(process.env.PUBLIC_URL + "/RAJ_BRIJESH_SINGH_updated_2026.pdf", "_blank");
};

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    const SERVICE_ID = "service_ajgncyb";
    const TEMPLATE_ID = "template_rnvhsyg";
    const PUBLIC_KEY = "HCs-JOblTrA_coczH";

    const now = new Date();
    const formattedTime = now.toLocaleString();

    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
      time: formattedTime,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      setFormSent(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setFormSent(false), 5000);
    } catch (error) {
      console.error("Email sending failed:", error);
      alert("Oops! Something went wrong. Please try again later.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="rbs-portfolio">
      <div className="rbs-grid-bg" />
      <div className="rbs-content">

        {/* NAVIGATION */}
        <nav className="rbs-nav">
          <div className="rbs-nav-logo">RBS/</div>
          <div className="rbs-nav-links">
            {navItems.map((item) => (
             <button 
             key={item.id} 
              onClick={() => scrollToSection(item.id)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', color: 'inherit' }}
              >
                {item.label}
                </button>
            ))}
          </div>
        </nav>

        {/* HERO */}
        <div className="rbs-hero">
          <div className="rbs-hero-inner">
            <div className="rbs-hero-text">
              <h1>
                <span className="rbs-name-font">
                  Raj Brijesh<br />
                  <span className="rbs-accent">Singh</span>
                </span>
              </h1>
              <p className="rbs-hero-sub">
                Full-Stack Developer &amp; Software Trainee — building scalable web
                applications with the MERN stack, workflow automation, and
                AI-powered systems.<br />
                Based in Kandivali, Mumbai · Vibe Copilot
              </p>
              <div className="rbs-hero-links">
                <a
                  className="rbs-btn rbs-fill"
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=rajbrijeshsingh1804@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  Email me
                </a>
                <a
                  className="rbs-btn"
                  href="https://www.linkedin.com/in/raj-singh-603449223/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  className="rbs-btn"
                  href="https://github.com/rajsingh18"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <button className="rbs-btn" onClick={handleDownloadResume}>
                  Resume
                </button>
              </div>
            </div>
            <div className="rbs-photo-wrap">
              <img className="rbs-photo" src={rajPhoto} alt="Raj Brijesh Singh" />
            </div>
          </div>
        </div>

        {/* ABOUT ME */}
        <section id="about" className="rbs-section">
          <div className="rbs-section-label">About me</div>
          <div style={{ maxWidth: "800px", fontSize: "14px", lineHeight: "1.8", color: "rgba(232,230,224,0.7)", textAlign: "justify" }}>
            <p>
              I'm a passionate <strong>Full Stack Developer</strong> and MCA graduate from the University of Mumbai,
              focused on building scalable, efficient, and user-centric applications. Currently working at{" "}
              <strong>Vibe Copilot</strong>, developing enterprise solutions like Konstruct and Real Estate Tracker.
              My technical expertise includes React.js, Next.js, Node.js, Python, Django, Java, MongoDB, and SQL.
              I'm passionate about enterprise software, AI automation, problem-solving, and exploring emerging technologies.
            </p>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="rbs-section">
          <div className="rbs-section-label">Technical skills</div>
          <div className="rbs-skills-grid">
            {skillsWithIcons.map((skill) => {
              const resourceUrl = getSkillResourceUrl(skill.name);
              const content = (
                <>
                  <span className="rbs-skill-icon" aria-hidden="true">{skill.icon}</span>
                  <span>{skill.name}</span>
                </>
              );

              return resourceUrl ? (
                <a
                  key={skill.name}
                  href={resourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rbs-skill-pill"
                  aria-label={`${skill.name} — open GeeksforGeeks guide in a new tab`}
                  title={`Learn ${skill.name} on GeeksforGeeks`}
                >
                  {content}
                </a>
              ) : (
                <div key={skill.name} className="rbs-skill-pill">
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="exp" className="rbs-section">
          <div className="rbs-section-label">Work experience</div>
          <div className="rbs-exp-cards">
            {experiences.map((exp) => (
              <ExperienceCard key={exp.id} exp={exp} />
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="rbs-section">
          <div className="rbs-section-label">Projects</div>
          <div className="rbs-projects-grid">
            {projects.map((proj) => (
              <div key={proj.name} className="rbs-project-card">
                {proj.image && (
                  <img src={proj.image} alt={`${proj.name} preview`} className="rbs-project-thumb" />
                )}
                <div className="rbs-project-num">{proj.num}</div>
                <div className="rbs-project-name">{proj.name}</div>
                <div className="rbs-project-arch">{proj.arch}</div>
                <p className="rbs-project-desc">{proj.desc}</p>
                <div className="rbs-project-tags">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="rbs-tag">{tag}</span>
                  ))}
                </div>
                <div className="rbs-project-links">
                  <a className="rbs-project-link" href={proj.github} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                  {proj.live && (
                    <a className="rbs-project-link" href={proj.live} target="_blank" rel="noreferrer">
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certs" className="rbs-section">
          <div className="rbs-section-label">Certifications</div>
          <div className="rbs-cert-list">
            {certifications.map((cert) => (
              <div key={cert.name} className="rbs-cert-item" onClick={() => openModal(cert)}>
                <div className="rbs-cert-icon">{cert.icon}</div>
                <div>
                  <div className="rbs-cert-name">{cert.name}</div>
                  <div className="rbs-cert-org">{cert.org}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT FORM */}
        <section id="contact" className="rbs-section">
          <div className="rbs-section-label">Contact me</div>
          <form className="rbs-contact-form" onSubmit={handleContactSubmit}>
            <div className="rbs-form-group">
              <label>Your name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="rbs-form-group">
              <label>Email address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="rbs-form-group">
              <label>Message</label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>
            <button type="submit" className="rbs-btn rbs-fill" style={{ width: "fit-content" }} disabled={isSending}>
              {isSending ? "Sending..." : "Send message"}
            </button>
            {formSent && <div className="rbs-form-success">✓ Message sent successfully!</div>}
          </form>
        </section>

        {/* EDUCATION */}
        <section id="edu" className="rbs-section">
          <div className="rbs-section-label">Education</div>
          <div className="rbs-edu-grid">
            {education.map((edu) => (
              <div key={edu.degree} className="rbs-edu-card">
                <div className="rbs-edu-degree">{edu.degree}</div>
                <div className="rbs-edu-univ">{edu.univ}</div>
                <div className="rbs-edu-meta">
                  <span className="rbs-edu-year">{edu.year}</span>
                  <span className="rbs-edu-score">{edu.score}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="rbs-footer">
          <div className="rbs-footer-socials">
            <a
              href="https://www.instagram.com/_rajsingh18_/"
              target="_blank"
              rel="noopener noreferrer"
              className="rbs-footer-social-link"
              aria-label="Instagram profile"
              title="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://github.com/rajsingh18"
              target="_blank"
              rel="noopener noreferrer"
              className="rbs-footer-social-link"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/raj-singh-603449223/"
              target="_blank"
              rel="noopener noreferrer"
              className="rbs-footer-social-link"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
          <div>
            © 2026 &nbsp;·&nbsp; <span>Raj Brijesh Singh</span> &nbsp;·&nbsp; Mumbai, India
          </div>
        </footer>
      </div>

      {/* MODAL */}
      {modalOpen && selectedCert && (
        <div className="rbs-modal-overlay" onClick={closeModal}>
          <div className="rbs-modal" onClick={(e) => e.stopPropagation()}>
            <div className="rbs-modal-header">
              <span className="rbs-modal-title">{selectedCert.name}</span>
              <button className="rbs-modal-close" onClick={closeModal}>×</button>
            </div>
            <img src={selectedCert.image} alt={selectedCert.name} className="rbs-modal-image" />
            <div className="rbs-modal-buttons">
              <button className="rbs-btn" onClick={downloadAsPDF}>
                <FaDownload /> PDF
              </button>
              <button className="rbs-btn" onClick={downloadAsWord}>
                <FaDownload /> Word
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}