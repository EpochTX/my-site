// Local Lucide icon subset (ISC License; see assets/lucide-LICENSE).
// Zero external CDN dependencies; renders crisp accessible inline SVGs.
(() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const ICONS = {
    'brand-guantian': [["circle",{"cx":"15.5","cy":"8.5","r":"5","fill":"#E9A23B","stroke":"none"}],["path",{"d":"M3 14h18M3 18h13","stroke":"#3675AE","stroke-width":"2.5"}]],
    'brand-net-sight': [["rect",{"x":"3","y":"3","width":"18","height":"18","rx":"5","fill":"#166D76","stroke":"none"}],["path",{"d":"M7 16V8l10 8V8","stroke":"#fff","stroke-width":"2"}],["circle",{"cx":"17","cy":"8","r":"1.5","fill":"#fff","stroke":"none"}]],
    'brand-lucky-draw': [["path",{"d":"M4 5h16v5a2 2 0 0 0 0 4v5H4v-5a2 2 0 0 0 0-4Z","fill":"#B85D35","stroke":"none"}],["path",{"d":"M12 8v1m0 3v1m0 3v1","stroke":"#fff","stroke-width":"1.6"}]],
    'brand-skillbench': [["path",{"d":"M4 18V11h4v7zm6 0V7h4v11zm6 0V3h4v15z","fill":"#596D96","stroke":"none"}],["path",{"d":"M3 21h18","stroke":"#596D96","stroke-width":"1.8"}]],
    'brand-chatgpt-exporter': [["path",{"d":"M5 3h10l4 4v14H5Z","fill":"#217D66","stroke":"none"}],["path",{"d":"M14 3v5h5M8 13h8m-4-3v7m-3-3 3 3 3-3","stroke":"#fff","stroke-width":"1.6"}]],
    'brand-internet-chaos-simulator': [["path",{"d":"M3 7h6l3 10 3-10h6","stroke":"#BC6547","stroke-width":"2.8"}],["path",{"d":"M4 19h4m8 0h4","stroke":"#BC6547","stroke-width":"1.6"}]],
    'brand-step-keeper': [["path",{"d":"M4 19h5v-5h5V9h6","stroke":"#477A56","stroke-width":"3.2"}],["circle",{"cx":"20","cy":"5","r":"2","fill":"#477A56","stroke":"none"}]],
    'brand-openaism': [["path",{"d":"M4 5h6v14H4zM14 5h6v14h-6z","fill":"#526A9D","stroke":"none"}],["path",{"d":"M8 9h8m-8 6h8","stroke":"#F5F4EC","stroke-width":"1.6"}]],
    'brand-freegame-radar': [["path",{"d":"M4 7h16l-2 13H6Z","fill":"#70659D","stroke":"none"}],["path",{"d":"M3 4h18v4H3Z","fill":"#A099C6","stroke":"none"}],["path",{"d":"M9 12h6m-3-3v6","stroke":"#fff","stroke-width":"1.8"}]],
    'brand-proxy-rulesets': [["path",{"d":"M4 12h6m0 0 7-7m-7 7 7 7","stroke":"#287C83","stroke-width":"2.5"}],["circle",{"cx":"4","cy":"12","r":"2","fill":"#287C83","stroke":"none"}],["circle",{"cx":"19","cy":"5","r":"2.5","fill":"#287C83","stroke":"none"}],["circle",{"cx":"19","cy":"19","r":"2.5","fill":"#287C83","stroke":"none"}]],
    'mail': [
      ['rect', { x: '2', y: '4', width: '20', height: '16', rx: '2' }],
      ['path', { d: 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7' }],
    ],
    'github': [
      ['path', { d: 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4' }],
      ['path', { d: 'M9 18c-4.51 2-5-2-7-2' }],
    ],
    'send': [
      ['path', { d: 'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z' }],
      ['path', { d: 'm21.854 2.147-10.94 10.939' }],
    ],
    'tv': [
      ['rect', { width: '20', height: '15', x: '2', y: '7', rx: '2', ry: '2' }],
      ['polyline', { points: '17 2 12 7 7 2' }],
    ],
    'at-sign': [
      ['circle', { cx: '12', cy: '12', r: '4' }],
      ['path', { d: 'M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8' }],
    ],
    'twitter': [
      ['path', { d: 'M4 4l11.733 16h4.267l-11.733 -16z' }],
      ['path', { d: 'M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772' }],
    ],
    'cloud-sun': [
      ['path', { d: 'M12 2v2' }],
      ['path', { d: 'm4.93 4.93 1.41 1.41' }],
      ['path', { d: 'M20 12h2' }],
      ['path', { d: 'm19.07 4.93-1.41 1.41' }],
      ['path', { d: 'M15.947 12.65a4 4 0 0 0-5.925-4.128' }],
      ['path', { d: 'M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z' }],
    ],
    'globe': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['path', { d: 'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20' }],
      ['path', { d: 'M2 12h20' }],
    ],
    'dices': [
      ['rect', { width: '12', height: '12', x: '2', y: '10', rx: '2', ry: '2' }],
      ['path', { d: 'm17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6' }],
      ['path', { d: 'M6 18h.01' }],
      ['path', { d: 'M10 14h.01' }],
      ['path', { d: 'M15 6h.01' }],
      ['path', { d: 'M18 9h.01' }],
    ],
    'sparkles': [
      ['path', { d: 'M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z' }],
      ['path', { d: 'M20 3v4' }],
      ['path', { d: 'M22 5h-4' }],
    ],
    'shield-check': [
      ['path', { d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' }],
      ['path', { d: 'm9 12 2 2 4-4' }],
    ],
    'terminal': [
      ['polyline', { points: '4 17 10 11 4 5' }],
      ['line', { x1: '12', x2: '20', y1: '19', y2: '19' }],
    ],
    'gamepad-2': [
      ['line', { x1: '6', x2: '10', y1: '11', y2: '11' }],
      ['line', { x1: '8', x2: '8', y1: '9', y2: '13' }],
      ['line', { x1: '15', x2: '15.01', y1: '12', y2: '12' }],
      ['line', { x1: '18', x2: '18.01', y1: '10', y2: '10' }],
      ['path', { d: 'M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z' }],
    ],
    'activity': [
      ['path', { d: 'M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2' }],
    ],
    'download': [
      ['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }],
      ['polyline', { points: '7 10 12 15 17 10' }],
      ['line', { x1: '12', x2: '12', y1: '15', y2: '3' }],
    ],
    'route': [
      ['circle', { cx: '6', cy: '19', r: '3' }],
      ['path', { d: 'M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15' }],
      ['circle', { cx: '18', cy: '5', r: '3' }],
    ],
    'compass': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['polygon', { points: '16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76' }],
    ],
    'layers': [
      ['path', { d: 'm12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z' }],
      ['path', { d: 'm22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65' }],
      ['path', { d: 'm22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65' }],
    ],
    'wrench': [
      ['path', { d: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z' }],
    ],
    'camera': [
      ['path', { d: 'M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z' }],
      ['circle', { cx: '12', cy: '13', r: '3' }],
    ],
    'home': [
      ['path', { d: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8' }],
      ['path', { d: 'M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
    ],
    'user': [
      ['path', { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' }],
      ['circle', { cx: '12', cy: '7', r: '4' }],
    ],
    'sun': [
      ['circle', { cx: '12', cy: '12', r: '4' }],
      ['path', { d: 'M12 2v2' }],
      ['path', { d: 'M12 20v2' }],
      ['path', { d: 'm4.93 4.93 1.41 1.41' }],
      ['path', { d: 'm17.66 17.66 1.41 1.41' }],
      ['path', { d: 'M2 12h2' }],
      ['path', { d: 'M20 12h2' }],
      ['path', { d: 'm6.34 17.66-1.41 1.41' }],
      ['path', { d: 'm19.07 4.93-1.41 1.41' }],
    ],
    'moon': [
      ['path', { d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' }],
    ],
    'menu': [
      ['line', { x1: '4', x2: '20', y1: '12', y2: '12' }],
      ['line', { x1: '4', x2: '20', y1: '6', y2: '6' }],
      ['line', { x1: '4', x2: '20', y1: '18', y2: '18' }],
    ],
    'x': [
      ['path', { d: 'M18 6 6 18' }],
      ['path', { d: 'm6 6 12 12' }],
    ],
    'arrow-up': [
      ['path', { d: 'm5 12 7-7 7 7' }],
      ['path', { d: 'M12 19V5' }],
    ],
    'arrow-up-right': [
      ['path', { d: 'M7 7h10v10' }],
      ['path', { d: 'M7 17 17 7' }],
    ],
    'external-link': [
      ['path', { d: 'M15 3h6v6' }],
      ['path', { d: 'M10 14 21 3' }],
      ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }],
    ],
    'copy': [
      ['rect', { width: '14', height: '14', x: '8', y: '8', rx: '2', ry: '2' }],
      ['path', { d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' }],
    ],
    'check': [
      ['path', { d: 'M20 6 9 17l-5-5' }],
    ],
    'refresh-cw': [
      ['path', { d: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8' }],
      ['path', { d: 'M21 3v5h-5' }],
      ['path', { d: 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16' }],
      ['path', { d: 'M8 16H3v5' }],
    ],
    'search': [
      ['circle', { cx: '11', cy: '11', r: '8' }],
      ['path', { d: 'm21 21-4.3-4.3' }],
    ],
    'trash-2': [
      ['path', { d: 'M3 6h18' }],
      ['path', { d: 'M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6' }],
      ['path', { d: 'M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2' }],
      ['line', { x1: '10', x2: '10', y1: '11', y2: '17' }],
      ['line', { x1: '14', x2: '14', y1: '11', y2: '17' }],
    ],
    'sliders-horizontal': [
      ['line', { x1: '21', x2: '14', y1: '4', y2: '4' }],
      ['line', { x1: '10', x2: '3', y1: '4', y2: '4' }],
      ['line', { x1: '21', x2: '12', y1: '12', y2: '12' }],
      ['line', { x1: '8', x2: '3', y1: '12', y2: '12' }],
      ['line', { x1: '21', x2: '16', y1: '20', y2: '20' }],
      ['line', { x1: '12', x2: '3', y1: '20', y2: '20' }],
      ['line', { x1: '14', x2: '14', y1: '2', y2: '6' }],
      ['line', { x1: '8', x2: '8', y1: '10', y2: '14' }],
      ['line', { x1: '16', x2: '16', y1: '18', y2: '22' }],
    ],
    'chevron-left': [
      ['path', { d: 'm15 18-6-6 6-6' }],
    ],
    'chevron-right': [
      ['path', { d: 'm9 18 6-6-6-6' }],
    ],
    'map-pin': [
      ['path', { d: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0' }],
      ['circle', { cx: '12', cy: '10', r: '3' }],
    ],
    'wifi': [
      ['path', { d: 'M12 20h.01' }],
      ['path', { d: 'M2 8.82a15 15 0 0 1 20 0' }],
      ['path', { d: 'M5 12.859a10 10 0 0 1 14 0' }],
      ['path', { d: 'M8.5 16.429a5 5 0 0 1 7 0' }],
    ],
    'info': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['path', { d: 'M12 16v-4' }],
      ['path', { d: 'M12 8h.01' }],
    ],
    'alert-circle': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['line', { x1: '12', x2: '12', y1: '8', y2: '12' }],
      ['line', { x1: '12', x2: '12.01', y1: '16', y2: '16' }],
    ],
    'code-2': [
      ['path', { d: 'm18 16 4-4-4-4' }],
      ['path', { d: 'm6 8-4 4 4 4' }],
      ['path', { d: 'm14.5 4-5 16' }],
    ],
    'folder-git-2': [
      ['path', { d: 'M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5' }],
      ['circle', { cx: '13', cy: '12', r: '2' }],
      ['path', { d: 'M18 19c-2.8 0-5-2.2-5-5v8' }],
      ['circle', { cx: '20', cy: '19', r: '2' }],
    ],
    'workflow': [
      ['rect', { width: '8', height: '8', x: '3', y: '3', rx: '2' }],
      ['path', { d: 'M7 11v4a2 2 0 0 0 2 2h4' }],
      ['rect', { width: '8', height: '8', x: '13', y: '13', rx: '2' }],
    ],
    'zap': [
      ['path', { d: 'M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z' }],
    ],
    'scale': [
      ['path', { d: 'm16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z' }],
      ['path', { d: 'm2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z' }],
      ['path', { d: 'M7 21h10' }],
      ['path', { d: 'M12 3v18' }],
      ['path', { d: 'M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2' }],
    ],
    'hash': [
      ['line', { x1: '4', x2: '20', y1: '9', y2: '9' }],
      ['line', { x1: '4', x2: '20', y1: '15', y2: '15' }],
      ['line', { x1: '10', x2: '8', y1: '3', y2: '21' }],
      ['line', { x1: '16', x2: '14', y1: '3', y2: '21' }],
    ],
    'list': [
      ['line', { x1: '8', x2: '21', y1: '6', y2: '6' }],
      ['line', { x1: '8', x2: '21', y1: '12', y2: '12' }],
      ['line', { x1: '8', x2: '21', y1: '18', y2: '18' }],
      ['line', { x1: '3', x2: '3.01', y1: '6', y2: '6' }],
      ['line', { x1: '3', x2: '3.01', y1: '12', y2: '12' }],
      ['line', { x1: '3', x2: '3.01', y1: '18', y2: '18' }],
    ],
    'footprints': [
      ['path', { d: 'M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z' }],
      ['path', { d: 'M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z' }],
      ['path', { d: 'M16 17h4' }],
      ['path', { d: 'M4 13h4' }],
    ],
    'radar': [
      ['path', { d: 'M19.07 4.93A10 10 0 0 0 6.99 3.34' }],
      ['path', { d: 'M4 6h.01' }],
      ['path', { d: 'M2.29 9.62A10 10 0 1 0 21.31 8.35' }],
      ['path', { d: 'M16.24 7.76A6 6 0 1 0 8.23 16.67' }],
      ['path', { d: 'M12 18h.01' }],
      ['path', { d: 'M17.99 11.66A6 6 0 0 1 15.77 16.67' }],
      ['circle', { cx: '12', cy: '12', r: '2' }],
      ['path', { d: 'm13.41 10.59 5.66-5.66' }],
    ],
    'arrow-right': [
      ['path', { d: 'M5 12h14' }],
      ['path', { d: 'm12 5 7 7-7 7' }],
    ],
    'package': [
      ['path', { d: 'M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z' }],
      ['path', { d: 'M12 22V12' }],
      ['path', { d: 'm3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7' }],
      ['path', { d: 'm7.5 4.27 9 5.15' }],
    ],
  };

  function createIconElement(name, opts = {}) {
    const spec = ICONS[name];
    if (!spec) return null;
    const svg = document.createElementNS(SVG_NS, 'svg');
    const size = opts.size || 18;
    const attrs = {
      xmlns: SVG_NS,
      width: String(size),
      height: String(size),
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': String(opts.strokeWidth || 1.9),
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
      focusable: 'false',
    };
    Object.entries(attrs).forEach(([k, v]) => svg.setAttribute(k, v));
    if (opts.className) svg.setAttribute('class', opts.className);
    spec.forEach(([tag, elAttrs]) => {
      const el = document.createElementNS(SVG_NS, tag);
      Object.entries(elAttrs).forEach(([k, v]) => el.setAttribute(k, v));
      svg.appendChild(el);
    });
    return svg;
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll('[data-icon]').forEach((node) => {
      const name = node.getAttribute('data-icon');
      const size = Number(node.getAttribute('data-icon-size')) || 18;
      const cls = node.getAttribute('class') || '';
      const svg = createIconElement(name, { size, className: cls });
      if (svg) node.replaceWith(svg);
    });
  }

  window.EpochIcons = {
    create: createIconElement,
    hydrate: hydrateIcons,
    has: (name) => Boolean(ICONS[name]),
  };
})();
