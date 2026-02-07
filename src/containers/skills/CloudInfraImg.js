import React, { Component } from "react";

export default class CloudInfraImg extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="860"
        height="660"
        viewBox="0 0 860 660"
      >
        <defs>
          <linearGradient id="cloud-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme.imageHighlight} stopOpacity="0.15" />
            <stop offset="100%" stopColor={theme.imageHighlight} stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="screen-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a1a2e" />
            <stop offset="100%" stopColor="#16213e" />
          </linearGradient>
          <linearGradient id="desk-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e8e8e8" />
            <stop offset="100%" stopColor="#d4d4d4" />
          </linearGradient>
          <filter id="shadow" x="-5%" y="-5%" width="115%" height="115%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodOpacity="0.1" />
          </filter>
          <filter id="shadow-sm" x="-5%" y="-5%" width="115%" height="115%">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* Background circle decoration */}
        <circle cx="430" cy="330" r="280" fill="url(#cloud-grad)" />
        <circle cx="430" cy="330" r="220" fill={theme.imageHighlight} opacity="0.04" />

        {/* ====== MAIN CLOUD ====== */}
        <g filter="url(#shadow)">
          <path
            d="M630,220 a90,90 0 0,0-170-30 a70,70 0 0,0-130,60 a50,50 0 0,0,20,98 h280 a60,60 0 0,0,0-120Z"
            fill="white"
            opacity="0.95"
          />
        </g>
        <path
          d="M630,220 a90,90 0 0,0-170-30 a70,70 0 0,0-130,60 a50,50 0 0,0,20,98 h280 a60,60 0 0,0,0-120Z"
          fill="none"
          stroke={theme.imageHighlight}
          strokeWidth="2"
          opacity="0.4"
        />

        {/* Gear icon inside cloud */}
        <g transform="translate(490, 230)" opacity="0.6">
          <circle cx="0" cy="0" r="14" fill="none" stroke={theme.imageHighlight} strokeWidth="2.5" />
          <circle cx="0" cy="0" r="5" fill={theme.imageHighlight} />
          <line x1="0" y1="-17" x2="0" y2="-22" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="12" y1="-12" x2="15.5" y2="-15.5" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="17" y1="0" x2="22" y2="0" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="12" y1="12" x2="15.5" y2="15.5" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="0" y1="17" x2="0" y2="22" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-12" y1="12" x2="-15.5" y2="15.5" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-17" y1="0" x2="-22" y2="0" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-12" y1="-12" x2="-15.5" y2="-15.5" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Upload/Download arrows inside cloud */}
        <g transform="translate(410, 240)" opacity="0.5">
          <line x1="0" y1="15" x2="0" y2="-15" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" />
          <polyline points="-6,-9 0,-15 6,-9" fill="none" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(430, 240)" opacity="0.5">
          <line x1="0" y1="-15" x2="0" y2="15" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" />
          <polyline points="-6,9 0,15 6,9" fill="none" stroke={theme.imageHighlight} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* ====== SMALLER CLOUDS ====== */}
        <g filter="url(#shadow-sm)" opacity="0.6">
          <path
            d="M180,180 a40,40 0 0,0-75-15 a35,35 0 0,0-55,30 a25,25 0 0,0,10,48 h120 a30,30 0 0,0,0-58Z"
            fill="white"
          />
        </g>
        <g filter="url(#shadow-sm)" opacity="0.5">
          <path
            d="M760,150 a35,35 0 0,0-65-12 a30,30 0 0,0-50,25 a22,22 0 0,0,8,42 h110 a26,26 0 0,0,0-50Z"
            fill="white"
          />
        </g>

        {/* ====== DESK ====== */}
        <rect x="80" y="555" width="700" height="12" rx="6" fill="url(#desk-grad)" />
        <rect x="120" y="567" width="620" height="6" rx="3" fill="#d4d4d4" />

        {/* ====== LAPTOP ====== */}
        <g filter="url(#shadow)">
          <path
            d="M200,555 L230,430 Q234,415 250,415 h360 Q626,415 630,430 L660,555 Z"
            fill="#c0c0c0"
          />
          <rect x="250" y="310" width="360" height="240" rx="12" fill="#2d2d2d" />
          <rect x="262" y="322" width="336" height="210" rx="4" fill="url(#screen-grad)" />
          <circle cx="430" cy="316" r="2.5" fill="#555" />
          <rect x="240" y="548" width="380" height="8" rx="4" fill="#b0b0b0" />
        </g>

        {/* ====== TERMINAL ON SCREEN ====== */}
        <rect x="282" y="340" width="296" height="18" rx="4" fill="#2a2a3e" />
        <circle cx="294" cy="349" r="3.5" fill="#ff5f57" />
        <circle cx="306" cy="349" r="3.5" fill="#febc2e" />
        <circle cx="318" cy="349" r="3.5" fill="#28c840" />

        <g opacity="0.9">
          <text x="290" y="375" fill="#28c840" fontSize="10" fontFamily="monospace">$ docker compose up -d</text>
          <text x="290" y="390" fill="#8892b0" fontSize="10" fontFamily="monospace">Creating network...</text>
          <text x="290" y="405" fill="#8892b0" fontSize="10" fontFamily="monospace">Pulling services...</text>
          <text x="290" y="420" fill="#28c840" fontSize="10" fontFamily="monospace">✓ Container api       Running</text>
          <text x="290" y="435" fill="#28c840" fontSize="10" fontFamily="monospace">✓ Container nginx     Running</text>
          <text x="290" y="450" fill="#28c840" fontSize="10" fontFamily="monospace">✓ Container postgres  Running</text>
          <text x="290" y="465" fill="#64ffda" fontSize="10" fontFamily="monospace">$ deploying to cloud_</text>
          <rect x="426" y="457" width="7" height="12" fill="#64ffda" opacity="0.7">
            <animate attributeName="opacity" values="0.7;0;0.7" dur="1.2s" repeatCount="indefinite" />
          </rect>
        </g>

        {/* ====== CONNECTION LINES ====== */}
        <g stroke={theme.imageHighlight} strokeWidth="1.5" strokeDasharray="6,4" opacity="0.35">
          <line x1="380" y1="348" x2="140" y2="380" />
          <line x1="520" y1="348" x2="720" y2="400" />
          <line x1="450" y1="348" x2="430" y2="310" />
        </g>

        {/* Animated data dots */}
        <circle r="3" fill={theme.imageHighlight} opacity="0.6">
          <animateMotion dur="3s" repeatCount="indefinite" path="M380,348 L140,380" />
        </circle>
        <circle r="3" fill={theme.imageHighlight} opacity="0.6">
          <animateMotion dur="2.5s" repeatCount="indefinite" path="M520,348 L720,400" />
        </circle>
        <circle r="3" fill={theme.imageHighlight} opacity="0.6">
          <animateMotion dur="2s" repeatCount="indefinite" path="M450,348 L430,310" />
        </circle>

        {/* ====== AWS CARD ====== */}
        <g filter="url(#shadow-sm)">
          <rect x="60" y="360" width="160" height="100" rx="14" fill="white" />
          <rect x="60" y="360" width="160" height="100" rx="14" fill="none" stroke={theme.imageHighlight} strokeWidth="1" opacity="0.2" />
          <g transform="translate(140, 400)">
            <text x="0" y="0" textAnchor="middle" fill="#252f3e" fontSize="28" fontWeight="bold" fontFamily="Arial, sans-serif">aws</text>
            <path d="M-22,6 Q-12,16 0,10 Q12,5 22,12" fill="none" stroke="#FF9900" strokeWidth="3" strokeLinecap="round" />
            <path d="M13,9 L22,12 L18,4" fill="none" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x="140" y="445" textAnchor="middle" fill="#888" fontSize="9" fontFamily="Arial, sans-serif">EC2 · S3 · Lambda</text>
        </g>

        {/* ====== DIGITAL OCEAN CARD ====== */}
        <g filter="url(#shadow-sm)">
          <rect x="640" y="370" width="160" height="100" rx="14" fill="white" />
          <rect x="640" y="370" width="160" height="100" rx="14" fill="none" stroke={theme.imageHighlight} strokeWidth="1" opacity="0.2" />
          <g transform="translate(720, 412)">
            <path d="M0,-24 A24,24 0 0,1 24,0 L13,0 A13,13 0 0,0 0,-13 Z" fill="#0080FF" />
            <path d="M24,0 A24,24 0 0,1 0,24 L0,13 A13,13 0 0,0 13,0 Z" fill="#0080FF" />
            <path d="M0,24 A24,24 0 0,1 -24,0 L-13,0 A13,13 0 0,0 0,13 Z" fill="#0080FF" />
            <rect x="-24" y="-11" width="11" height="11" fill="#0080FF" />
            <rect x="-24" y="-24" width="9" height="9" fill="#0080FF" />
          </g>
          <text x="720" y="452" textAnchor="middle" fill="#888" fontSize="9" fontFamily="Arial, sans-serif">Droplets · Spaces</text>
        </g>

        {/* ====== DOCKER ICON (bottom left) ====== */}
        <g transform="translate(130, 500)" opacity="0.7" filter="url(#shadow-sm)">
          <rect x="-30" y="-22" width="60" height="48" rx="10" fill="white" />
          <g transform="translate(-12,-10) scale(0.55)">
            <rect x="0" y="12" width="10" height="9" fill="#2496ED" rx="1" />
            <rect x="12" y="12" width="10" height="9" fill="#2496ED" rx="1" />
            <rect x="24" y="12" width="10" height="9" fill="#2496ED" rx="1" />
            <rect x="0" y="0" width="10" height="9" fill="#2496ED" rx="1" />
            <rect x="12" y="0" width="10" height="9" fill="#2496ED" rx="1" />
            <rect x="24" y="0" width="10" height="9" fill="#2496ED" rx="1" />
            <rect x="12" y="-12" width="10" height="9" fill="#2496ED" rx="1" />
            <path d="M-5,18 Q-5,30 5,32 Q20,35 40,30 Q48,26 48,18" fill="none" stroke="#2496ED" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>

        {/* ====== SERVER RACK ICON (bottom right) ====== */}
        <g transform="translate(730, 510)" opacity="0.7" filter="url(#shadow-sm)">
          <rect x="-25" y="-30" width="50" height="60" rx="8" fill="white" />
          <rect x="-18" y="-24" width="36" height="14" rx="3" fill="#f0f0f0" stroke="#ddd" strokeWidth="0.5" />
          <rect x="-18" y="-6" width="36" height="14" rx="3" fill="#f0f0f0" stroke="#ddd" strokeWidth="0.5" />
          <rect x="-18" y="12" width="36" height="14" rx="3" fill="#f0f0f0" stroke="#ddd" strokeWidth="0.5" />
          <circle cx="-12" cy="-17" r="2.5" fill="#28c840" />
          <circle cx="-12" cy="1" r="2.5" fill="#28c840" />
          <circle cx="-12" cy="19" r="2.5" fill="#FF9900" />
          <rect x="2" y="-19" width="12" height="2" rx="1" fill="#ccc" />
          <rect x="2" y="-1" width="12" height="2" rx="1" fill="#ccc" />
          <rect x="2" y="17" width="12" height="2" rx="1" fill="#ccc" />
        </g>

        {/* ====== FLOATING PARTICLES ====== */}
        <circle cx="150" cy="130" r="4" fill={theme.imageHighlight} opacity="0.25">
          <animate attributeName="opacity" values="0.25;0.5;0.25" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="720" cy="100" r="3" fill={theme.imageHighlight} opacity="0.25">
          <animate attributeName="opacity" values="0.25;0.5;0.25" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="80" cy="280" r="3" fill={theme.imageHighlight} opacity="0.25">
          <animate attributeName="opacity" values="0.25;0.5;0.25" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="790" cy="260" r="4" fill={theme.imageHighlight} opacity="0.25">
          <animate attributeName="opacity" values="0.25;0.5;0.25" dur="3.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="330" cy="100" r="2.5" fill={theme.imageHighlight} opacity="0.25">
          <animate attributeName="opacity" values="0.25;0.5;0.25" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="600" cy="90" r="2" fill={theme.imageHighlight} opacity="0.25">
          <animate attributeName="opacity" values="0.25;0.5;0.25" dur="4.5s" repeatCount="indefinite" />
        </circle>

        {/* ====== CI/CD PIPELINE BADGE ====== */}
        <g transform="translate(430, 495)" filter="url(#shadow-sm)">
          <rect x="-58" y="-15" width="116" height="30" rx="15" fill="white" />
          <circle cx="-37" cy="0" r="7" fill="#28c840" />
          <text x="-37" y="1" textAnchor="middle" dominantBaseline="central" fill="white" fontSize="9" fontWeight="bold">✓</text>
          <text x="5" y="1" textAnchor="middle" dominantBaseline="central" fill="#555" fontSize="11" fontFamily="Arial, sans-serif" fontWeight="600">CI/CD Ready</text>
        </g>
      </svg>
    );
  }
}
