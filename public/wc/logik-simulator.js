/* Logiksimulator als Web Component – ERZEUGT, nicht von Hand bearbeiten.
   Quelle: quellen/logiksimulator/Logiksimulator.html
   Generator: python3 tools/logiksimulator/erzeuge_webcomponent.py

   <logik-simulator id="…" hoehe="600" dock="Logiksimulator: …">…Vorlage…</logik-simulator>
*/
(() => {
'use strict';
const CSS = "\n:host{\n  --bg:#eef1f5; --panel:#ffffff; --ink:#1e293b; --muted:#64748b; --line:#d7dde5;\n  --accent:#2563eb; --accent-weak:#e3ecff; --accent-line:#a9c2ff;\n  --one:#16a34a; --one-weak:#dcfce7; --zero:#9aa5b4; --osc:#dc2626;\n  --danger:#dc2626;\n}\n*{box-sizing:border-box}\n:host{display:block;position:relative;margin:1rem 0;height:var(--ls-hoehe,600px);overflow:hidden;border:1px solid var(--line);border-radius:12px;color-scheme:light;line-height:normal;text-align:left;font-size:16px;font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif;color:var(--ink);background:var(--bg);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}\ninput,select,textarea{font:inherit;font-size:16px;-webkit-user-select:text;user-select:text}\n#app{container-type:inline-size;display:grid;grid-template-rows:auto 1fr;height:100%}\nheader{display:flex;align-items:center;gap:6px;padding:8px 10px;background:var(--panel);border-bottom:1px solid var(--line);overflow-x:auto;white-space:nowrap;scrollbar-width:thin}\n.brand{display:flex;align-items:center;gap:8px;font-weight:750;font-size:17px;margin-right:6px;letter-spacing:-.01em}\n.brand .logo{width:30px;height:30px;border-radius:8px;background:var(--ink);display:grid;place-items:center}\n.btn{display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 12px;border:1px solid var(--line);background:#fff;border-radius:9px;font:inherit;font-size:14px;color:var(--ink);cursor:pointer;touch-action:manipulation;flex:none}\n.btn:hover{background:#f4f7fb}\n.btn:disabled{opacity:.4;cursor:default}\n.btn.primary{background:var(--accent);color:#fff;border-color:var(--accent)}\n.btn.primary:hover{background:#1d4ed8}\n.btn.danger{color:var(--danger)}\n.btn.on{background:var(--accent-weak);border-color:var(--accent-line);color:#1d4ed8}\n.btn svg{width:18px;height:18px;flex:none}\n.btn.icon{padding:0;width:38px;justify-content:center}\n.sep{width:1px;height:26px;background:var(--line);margin:0 4px;flex:none}\n.spacer{flex:1}\n.hlbl{font-size:12.5px;color:var(--muted);flex:none}\n.seg{display:inline-flex;border:1px solid var(--line);border-radius:9px;overflow:hidden;flex:none}\n.seg button{height:36px;border:0;background:#fff;padding:0 10px;font:inherit;font-size:14px;color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;gap:6px;touch-action:manipulation}\n.seg button+button{border-left:1px solid var(--line)}\n.seg button.on{background:var(--accent-weak);color:#1d4ed8;font-weight:600}\n.seg.dir button{width:36px;justify-content:center;font-size:17px;padding:0}\n\nmain{display:flex;min-height:0;position:relative}\n#palette{width:226px;flex:none;background:#fff;border-right:1px solid var(--line);overflow-y:auto;padding:8px 8px 20px;-webkit-overflow-scrolling:touch}\n.pal-h{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);margin:12px 6px 6px}\n.pal-item{display:flex;align-items:center;gap:8px;padding:6px;border-radius:10px;cursor:grab;touch-action:none;border:1px solid transparent;position:relative}\n.pal-item:hover{background:#f4f7fb;border-color:var(--line)}\n.pal-item.disabled{opacity:.35;pointer-events:none}\n.pal-item svg.ico{width:56px;height:42px;flex:none;pointer-events:none}\n.pal-item .tx{min-width:0;pointer-events:none}\n.pal-item .t{font-size:14px;font-weight:650}\n.pal-item .d{font-size:11.5px;color:var(--muted);line-height:1.25;white-space:normal}\n.pal-item .more{pointer-events:auto;position:absolute;right:4px;top:50%;transform:translateY(-50%);width:32px;height:32px;border-radius:8px;border:0;background:transparent;cursor:pointer;color:var(--muted);font-size:20px;line-height:1}\n.pal-item .more:hover{background:#e8edf3}\n.pal-empty{font-size:12.5px;color:var(--muted);padding:6px 8px;line-height:1.4;white-space:normal}\n\n#stage{flex:1;position:relative;overflow:hidden;background-color:#f8fafc;background-image:radial-gradient(circle,#cbd3de 1.1px,transparent 1.3px)}\n#stage.editing{background-color:#eef2f7}\n#svg{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block}\n#emptyHint{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;color:#94a3b8;font-size:17px;text-align:center;line-height:1.5}\n#emptyHint b{color:#64748b}\n\n/* SVG */\n.body{fill:#fff;stroke:#1e293b;stroke-width:2}\n.sym{font-weight:750;font-size:19px;fill:#1e293b;text-anchor:middle;dominant-baseline:central;pointer-events:none}\n.lead{stroke-width:2.5;stroke-linecap:round}\n.s0{stroke:var(--zero)} .s1{stroke:var(--one)} .sx{stroke:var(--osc)}\n.wire{fill:none;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}\n.wire.s1,.wire.sx{stroke-width:3.6}\n.wire.prev{stroke:var(--accent);stroke-dasharray:6 5;stroke-width:2.5;pointer-events:none}\n.halo{fill:none;stroke:#93c5fd;stroke-width:10;stroke-linejoin:round;stroke-linecap:round;opacity:.8}\n.whit{fill:none;stroke:transparent;stroke-width:16;cursor:pointer}\n.jn{stroke:none;pointer-events:none}\n.jn.s0{fill:var(--zero)} .jn.s1{fill:var(--one)} .jn.sx{fill:var(--osc)}\n.pin{fill:#fff;stroke:#334155;stroke-width:1.6}\n.pin.p1{fill:var(--one);stroke:var(--one)}\n.pin.px{fill:var(--osc);stroke:var(--osc)}\n.pinhit{fill:transparent;cursor:crosshair}\n.pinwrap:hover .pin{stroke:var(--accent);stroke-width:3}\n.pin.pending{stroke:var(--accent);stroke-width:4}\n.pin.cand{stroke:var(--accent);stroke-width:4;fill:var(--accent-weak)}\n.lbl{font-size:13.5px;font-weight:750;fill:#334155;pointer-events:none}\n.plbl{font-size:10.5px;font-weight:600;fill:#334155;pointer-events:none}\n.cname{font-size:14px;font-weight:750;fill:#1e293b;text-anchor:middle;dominant-baseline:central;pointer-events:none}\n.selbox{fill:none;stroke:var(--accent);stroke-width:2;stroke-dasharray:5 4;pointer-events:none}\n.selrect{fill:rgba(37,99,235,.07);stroke:var(--accent);stroke-width:1.2;stroke-dasharray:4 3;pointer-events:none}\n.seghandle{fill:#fff;stroke:var(--accent);stroke-width:2}\n.seghandle:hover{fill:var(--accent-weak)}\n[data-comp]{cursor:move}\n\n/* Floating UI in stage */\n.floating{position:absolute;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 6px 24px rgba(15,23,42,.12)}\n#zoomCtl{right:12px;bottom:12px;display:flex;flex-direction:column;padding:4px;gap:4px}\n#zoomCtl .btn{border:0}\n#zoomCtl .btn.on{background:var(--accent-weak);color:#1d4ed8}\n#status{left:12px;top:12px;padding:8px 12px;font-size:13.5px;max-width:min(520px,60%);display:none;line-height:1.35}\n#status.warn{background:#fff7ed;border-color:#fdba74;color:#9a3412}\n#status.info{background:#eff6ff;border-color:#bfdbfe;color:#1e3a8a}\n#props{left:12px;bottom:12px;padding:8px 10px;display:none;align-items:center;gap:8px;flex-wrap:nowrap;overflow-x:auto;max-width:calc(100% - 88px);white-space:nowrap;scrollbar-width:thin}\n#props .ptitle{font-weight:700;font-size:14px}\n#props label{font-size:13px;color:var(--muted);display:inline-flex;align-items:center;gap:6px}\n#props input[type=text]{width:90px;height:34px;border:1px solid var(--line);border-radius:8px;padding:0 8px;font-size:16px}\n#props select{height:34px;border:1px solid var(--line);border-radius:8px;padding:0 6px;background:#fff;font-size:15px}\n#props .btn{height:34px;padding:0 10px}\n#props .vsep{width:1px;height:24px;background:var(--line);flex:none}\n.stepper{display:inline-flex;align-items:center;gap:4px;color:var(--ink);font-weight:650}\n.stepper .btn{width:34px;padding:0;justify-content:center}\n.swatches{display:inline-flex;gap:6px}\n.swatch{width:26px;height:26px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px var(--line);cursor:pointer;padding:0}\n.swatch.on{box-shadow:0 0 0 2px var(--ink)}\n#editBanner{left:50%;top:12px;transform:translateX(-50%);padding:8px 10px 8px 14px;display:none;align-items:center;gap:10px;background:#fefce8;border-color:#fde047;font-size:14px}\n\n/* Truth table */\n#tt{width:380px;flex:none;background:#fff;border-left:1px solid var(--line);display:none;flex-direction:column;min-height:0}\n#tt.open{display:flex}\n#tt .tth{display:flex;align-items:center;gap:6px;padding:10px 10px 6px 14px}\n#tt .tth h2{font-size:16px;margin:0;flex:1}\n#ttInfo{font-size:12.5px;color:var(--muted);padding:0 14px 8px;line-height:1.4}\n#ttInfo.warn{color:#9a3412}\n#ttActions{display:flex;gap:6px;padding:0 14px 10px;flex-wrap:wrap}\n#ttActions .btn{height:32px;font-size:13px;padding:0 10px}\n#ttWrap{flex:1;overflow:auto;position:relative;border-top:1px solid var(--line);-webkit-overflow-scrolling:touch}\n.ttrow{display:grid;height:28px;align-items:center;font-variant-numeric:tabular-nums;font-size:14px}\n.ttrow>div{text-align:center;height:100%;display:flex;align-items:center;justify-content:center;border-right:1px solid #eef1f5}\n.tthead{position:sticky;top:0;z-index:2;background:#f8fafc;border-bottom:1px solid var(--line);font-weight:700;height:34px}\n.tthead .ci{color:#1e40af}.tthead .co{color:#9a3412}\n.ttrow .ci{background:#f8faff}.ttrow .co{background:#fffaf6}\n.ttrow .v1{color:var(--one);font-weight:750}\n.ttrow .v0{color:#94a3b8}\n.ttrow.cur>div{background:#fff1b8 !important}\n.ttrow .sepc{border-right:2px solid #cbd5e1}\n#ttBody{position:relative}\n#ttBody .ttrow{position:absolute;left:0;right:0}\n\n/* Menus, dialogs, toasts */\n.menu{position:fixed;z-index:50;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 40px rgba(15,23,42,.18);padding:6px;min-width:230px;max-height:80vh;overflow:auto}\n.menu button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;background:none;font:inherit;font-size:14.5px;padding:9px 10px;border-radius:8px;cursor:pointer;color:var(--ink)}\n.menu button:hover{background:#f1f5f9}\n.menu button svg{width:17px;height:17px;color:var(--muted)}\n.menu .mh{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);padding:8px 10px 4px}\n.menu hr{border:0;border-top:1px solid var(--line);margin:5px 4px}\n#modalBack{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:60;display:none;align-items:center;justify-content:center;padding:16px}\n#modalBack.open{display:flex}\n.modal{background:#fff;border-radius:16px;box-shadow:0 20px 60px rgba(15,23,42,.3);width:min(560px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column}\n.modal.wide{width:min(820px,100%)}\n.modal .mhd{display:flex;align-items:center;padding:16px 18px 8px}\n.modal .mhd h2{margin:0;font-size:19px;flex:1}\n.modal .mbd{padding:6px 18px 10px;overflow:auto;font-size:15px;line-height:1.5;-webkit-user-select:text;user-select:text}\n.modal .mft{display:flex;gap:8px;justify-content:flex-end;padding:12px 18px 16px;flex-wrap:wrap}\n.modal .field{margin:10px 0}\n.modal .field label{display:block;font-size:13px;font-weight:600;color:var(--muted);margin-bottom:5px}\n.modal .opts label{display:flex;align-items:center;gap:8px;font-size:14.5px;margin:4px 0;color:var(--ink);font-weight:400}\n.modal input[type=text]{width:100%;height:42px;border:1px solid var(--line);border-radius:10px;padding:0 12px}\n.modal textarea{width:100%;min-height:110px;border:1px solid var(--line);border-radius:10px;padding:10px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;resize:vertical;word-break:break-all}\n.modal .note{font-size:13.5px;color:var(--muted)}\n.modal .err{color:var(--danger);font-size:14px;margin-top:6px}\n.pinlist{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px}\n.pinlist .box{border:1px solid var(--line);border-radius:10px;padding:8px 10px;font-size:14px}\n.pinlist .box b{display:block;font-size:12.5px;color:var(--muted);margin-bottom:4px}\n.help h3{font-size:16px;margin:18px 0 6px}\n.help p{margin:6px 0}\n.help ul,.help ol{margin:6px 0;padding-left:20px}\n.help li{margin:3px 0}\n.help .lex{display:grid;grid-template-columns:90px 1fr;gap:10px 14px;align-items:center;margin:8px 0}\n.help .lex svg{width:90px;height:56px}\n.help table.mini{border-collapse:collapse;font-size:13px;margin-top:4px}\n.help table.mini td,.help table.mini th{border:1px solid var(--line);padding:1px 7px;text-align:center}\n.help kbd{background:#f1f5f9;border:1px solid var(--line);border-bottom-width:2px;border-radius:5px;padding:0 5px;font-size:12.5px}\n#toasts{position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:80;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none}\n.toast{background:var(--ink);color:#fff;padding:10px 16px;border-radius:10px;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.2);animation:tin .2s ease;max-width:90vw;white-space:normal;text-align:center}\n@keyframes tin{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}\n#ghost{position:fixed;z-index:70;pointer-events:none;display:none;opacity:.85}\n#ghost svg{width:70px;height:52px}\n\n/* Tutorial */\n#spot{position:fixed;z-index:90;border-radius:12px;pointer-events:none;box-shadow:0 0 0 9999px rgba(15,23,42,.42);transition:all .25s ease;display:none}\n#spot.nodim{box-shadow:0 0 0 3px var(--accent)}\n#tcard{position:fixed;z-index:91;width:min(360px,calc(100vw - 24px));background:#fff;border-radius:14px;box-shadow:0 16px 50px rgba(15,23,42,.35);padding:16px 16px 12px;display:none;font-size:15px;line-height:1.5}\n#tcard h3{margin:0 0 6px;font-size:17px}\n#tcard .tstep{font-size:12px;color:var(--muted);font-weight:600;margin-bottom:2px}\n#tcard .tdo{margin-top:8px;padding:8px 10px;background:#eff6ff;border-radius:9px;font-size:14px;color:#1e3a8a}\n#tcard .tdo.done{background:#ecfdf5;color:#065f46}\n#tcard .tft{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}\n#tcard .tft .btn{height:34px}\n\n@container (max-width:1240px){\n  #bRun .lbltxt,#bFile .lbltxt,.hlbl{display:none}\n  .brand{font-size:0;gap:0}\n}\n@container (max-width:900px){\n  #palette{width:190px}\n  .pal-item .d{display:none}\n  #tt{width:300px}\n  .btn:not(#bChip) .lbltxt{display:none}\n  .btn:not(.icon){padding:0 10px}\n}\n\n:host{\n  --bg:var(--color-background,#fff); --panel:var(--color-background,#fff); --panel-2:var(--color-nav,#f4f7fb);\n  --ink:var(--color-text,#1e293b); --muted:color-mix(in srgb,var(--color-text-deactivated,#64748b) 70%,var(--ink)); --line:var(--color-nav-border,#d7dde5);\n  --accent:var(--color-brand,#2563eb); --accent-weak:color-mix(in srgb,var(--accent) 18%,transparent);\n  --accent-line:color-mix(in srgb,var(--accent) 50%,transparent);\n  --zero:color-mix(in srgb,#9aa5b4 70%,var(--ink)); --one-text:color-mix(in srgb,#16a34a 65%,var(--ink));\n  --danger:color-mix(in srgb,#dc2626 75%,var(--ink));\n  font-family:inherit;height:min(var(--ls-hoehe,600px),85svh);border-radius:8px;background:var(--bg)\n}\n:host(:fullscreen){height:100vh;margin:0;border:0;border-radius:0}\n:host([hidden]){display:none}\n.brand,.hlbl{display:none}\nheader{gap:4px;padding:4px 6px;background:var(--panel-2)}\n.btn{height:32px;padding:0 9px;border-radius:6px;font-size:13.5px;background:var(--panel);color:var(--ink)}\n.btn.icon{width:32px}\n.btn svg{width:16px;height:16px}\n.btn:hover,.seg button:hover,.pal-item:hover,.menu button:hover,.pal-item .more:hover{background:var(--panel-2)}\n.btn.primary{background:color-mix(in srgb,var(--accent) 75%,var(--ink));color:var(--bg);border-color:transparent}\n.btn.primary:hover{background:color-mix(in srgb,var(--accent) 75%,var(--ink));filter:brightness(1.08)}\n.btn.on,.seg button.on,#zoomCtl .btn.on{background:var(--accent-weak);border-color:var(--accent-line);color:var(--ink)}\n.sep{height:20px;margin:0 2px}\n.seg{border-radius:6px}\n.seg button{height:30px;background:var(--panel);color:var(--ink)}\n.seg.dir button{width:30px;font-size:15px}\n#palette{width:180px;padding:4px 6px 16px;background:var(--panel)}\n.pal-h{margin:10px 4px 4px;font-size:11px}\n.pal-item{padding:4px;gap:6px;border-radius:6px}\n.pal-item svg.ico{width:44px;height:33px}\n.pal-item .t{font-size:13px}\n.pal-item .d{display:none}\n#stage{background-color:var(--bg);background-image:radial-gradient(circle,color-mix(in srgb,var(--line) 45%,var(--bg)) 1.1px,transparent 1.3px)}\n#stage.editing{background-color:color-mix(in srgb,#eab308 8%,var(--bg))}\n#emptyHint,#emptyHint b{color:var(--muted)}\n.body{fill:var(--panel);stroke:var(--ink)}\n.sym,.cname,.lbl{fill:var(--ink)}\n.pin{fill:var(--panel);stroke:var(--ink)}\n.seghandle{fill:var(--panel)}\n.floating,.menu,.modal,#tcard,#tt,#props select{background:var(--panel);color:var(--ink)}\n.floating,.menu,.modal,#tcard{border-radius:8px}\n#editBanner{color:#713f12}\n#props input[type=text],.modal input[type=text],.modal textarea{background:var(--panel);color:var(--ink)}\n.tthead{background:var(--panel-2)}\n.tthead .ci{color:color-mix(in srgb,var(--accent) 45%,var(--ink))} .tthead .co{color:color-mix(in srgb,#ea580c 55%,var(--ink))}\n.ttrow .v1{color:var(--one-text)}\n.ttrow>div{border-right-color:var(--line)}\n.ttrow .ci{background:color-mix(in srgb,#3b82f6 6%,transparent)} .ttrow .co{background:color-mix(in srgb,#f97316 6%,transparent)}\n.ttrow.cur>div{background:color-mix(in srgb,#facc15 35%,transparent) !important}\n.ttrow .v0{color:var(--muted)}\n.help kbd{background:var(--panel-2)}\n.toast{color:var(--bg)}\n@container (max-width:1100px){#bRun .lbltxt,#bFile .lbltxt,#bTable .lbltxt,#bReset .lbltxt,#bHelp .lbltxt{display:none}}\n#props select{font-size:16px}\n/* Wertetabelle als Überlagerung, damit die Arbeitsfläche ihre Breite behält */\n#tt{position:absolute;top:0;right:0;bottom:0;z-index:5;width:min(340px,85%);box-shadow:-8px 0 24px rgba(0,0,0,.18)}\n/* Schmale Geräte: Bauteilleiste nur mit Symbol und Kurzname */\n@container (max-width:640px){\n  #palette{width:76px;padding:4px 4px 12px}\n  .pal-h,.pal-empty{display:none}\n  .pal-item{flex-direction:column;gap:2px;padding:4px 2px;text-align:center}\n  .pal-item svg.ico{width:40px;height:30px}\n  .pal-item .t{font-size:10px;font-weight:600;line-height:1.15;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:anywhere}\n  .pal-item .more{top:2px;right:0;transform:none;width:24px;height:24px;font-size:16px}\n  .sep{display:none}\n  #props{max-width:calc(100% - 64px)}\n}\n/* Finger statt Maus: größere Trefferflächen */\n@media (pointer:coarse){\n  .btn{height:40px}.btn.icon{width:40px}\n  .seg button{height:38px}.seg.dir button{width:38px}\n  #zoomCtl .btn{height:40px;width:40px}\n}\n";
const HTML = "<div id=\"app\">\n  <header>\n    <button class=\"btn\" id=\"bFile\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"/></svg><span class=\"lbltxt\">Datei</span> ▾</button>\n    <div class=\"sep\"></div>\n    <button class=\"btn icon\" id=\"bUndo\" title=\"Rückgängig (Strg+Z)\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h11a5 5 0 0 1 0 10h-3\"/></svg></button>\n    <button class=\"btn icon\" id=\"bRedo\" title=\"Wiederholen (Strg+Y)\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m15 14 5-5-5-5\"/><path d=\"M20 9H9a5 5 0 0 0 0 10h3\"/></svg></button>\n    <button class=\"btn icon\" id=\"bPaste\" title=\"Einfügen (Strg+V)\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"3\" width=\"8\" height=\"4\" rx=\"1\"/><path d=\"M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2\"/></svg></button>\n    <div class=\"sep\"></div>\n    <span class=\"hlbl\">Neue Bauteile:</span>\n    <div class=\"seg dir\" id=\"segOrient\" title=\"Richtung für neue Bauteile\">\n      <button data-r=\"1\" title=\"Signal fließt von oben nach unten\">↓</button><button data-r=\"0\" title=\"Signal fließt von links nach rechts\">→</button><button data-r=\"2\" title=\"Signal fließt von rechts nach links\">←</button><button data-r=\"3\" title=\"Signal fließt von unten nach oben\">↑</button>\n    </div>\n    <div class=\"sep\"></div>\n    <div id=\"clockCtl\" style=\"display:inline-flex;gap:6px\">\n      <button class=\"btn\" id=\"bRun\" title=\"Takt starten/anhalten\"></button>\n      <button class=\"btn icon\" id=\"bStep\" title=\"Einzelschritt: alle Takte einmal umschalten\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 5l9 7-9 7z\"/><path d=\"M18 5v14\"/></svg></button>\n    </div>\n    <div class=\"sep\"></div>\n    <button class=\"btn\" id=\"bTable\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M9 4v16\"/></svg><span class=\"lbltxt\">Wertetabelle</span></button>\n    <button class=\"btn\" id=\"bChip\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4\"/></svg><span class=\"lbltxt\">Baustein speichern</span></button>\n    <div class=\"spacer\"></div>\n    <button class=\"btn\" id=\"bReset\" title=\"Auf den Ausgangszustand zurücksetzen\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/></svg><span class=\"lbltxt\">Zurücksetzen</span></button>\n    <button class=\"btn icon\" id=\"bFull\" title=\"Vollbild\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5\"/></svg></button>\n    <button class=\"btn\" id=\"bHelp\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14\"/><circle cx=\"12\" cy=\"17.3\" r=\".6\" fill=\"currentColor\"/></svg><span class=\"lbltxt\">Hilfe</span></button>\n  </header>\n  <main>\n    <aside id=\"palette\"></aside>\n    <div id=\"stage\">\n      <svg id=\"svg\" xmlns=\"http://www.w3.org/2000/svg\"><g id=\"world\"></g></svg>\n      <div id=\"emptyHint\"><div>Ziehe Bauteile aus der Leiste links hierher<br><span style=\"font-size:14px\">oder tippe ein Bauteil an. Über <b>Hilfe</b> startest du das Tutorial.</span></div></div>\n      <div id=\"editBanner\" class=\"floating\"></div>\n      <div id=\"status\" class=\"floating\"></div>\n      <div id=\"props\" class=\"floating\"></div>\n      <div id=\"zoomCtl\" class=\"floating\">\n        <button class=\"btn icon\" id=\"bBox\" title=\"Auswahlrahmen: Ziehen auf freier Fläche markiert mehrere Bauteile (für iPad/Touch)\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"14\" rx=\"1.5\"/></svg></button>\n        <button class=\"btn icon\" id=\"bZin\" title=\"Vergrößern\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg></button>\n        <button class=\"btn icon\" id=\"bZout\" title=\"Verkleinern\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M5 12h14\"/></svg></button>\n        <button class=\"btn icon\" id=\"bFit\" title=\"Alles anzeigen\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5\"/></svg></button>\n      </div>\n    </div>\n    <aside id=\"tt\">\n      <div class=\"tth\"><h2>Wertetabelle</h2><button class=\"btn icon\" id=\"bTtClose\" title=\"Schließen\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M6 6l12 12M18 6 6 18\"/></svg></button></div>\n      <div id=\"ttInfo\"></div>\n      <div id=\"ttActions\">\n        <button class=\"btn\" id=\"bTtRecalc\">Neu berechnen</button>\n        <button class=\"btn\" id=\"bTtCsv\">Als CSV speichern</button>\n      </div>\n      <div id=\"ttWrap\"><div id=\"ttHead\"></div><div id=\"ttBody\"></div></div>\n    </aside>\n  </main>\n</div>\n<div id=\"modalBack\"></div>\n<div id=\"toasts\"></div>\n<div id=\"ghost\"></div>\n<div id=\"spot\"></div>\n<div id=\"tcard\"></div>\n<input type=\"file\" id=\"fileIn\" accept=\".json,application/json\" style=\"display:none\">";

function logiksim(host) {
  const root = host.shadowRoot || host.attachShadow({mode: 'open'});
  root.innerHTML = '<style>' + CSS + '</style>' + HTML;

  const h = host.getAttribute('hoehe');
  if (h) host.style.setProperty('--ls-hoehe', /^\d+$/.test(h) ? h + 'px' : h);



/* =========================================================================
   Logiksimulator – eine Datei, läuft offline im Browser (PC & iPad)
   ========================================================================= */
const $ = s => root.querySelector(s);
const STORE_KEY = 'logiksim.v1';
const uid = () => Math.random().toString(36).slice(2, 10);
const clone = o => JSON.parse(JSON.stringify(o));
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const range = n => Array.from({length:n}, (_, i) => i);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const snap10 = v => Math.round(v / 10) * 10;
const snap5 = v => Math.round(v / 5) * 5;

/* Farben (auch für den Bildexport, deshalb nicht nur als CSS-Variablen) */
const COL = {one: '#16a34a', oneWeak: '#dcfce7', zero: '#9aa5b4', osc: '#dc2626', ink: '#1e293b'};
/* Signalrichtung je Drehung: 0 →, 1 ↓, 2 ←, 3 ↑ */
const DIRS = [{x: 1, y: 0}, {x: 0, y: 1}, {x: -1, y: 0}, {x: 0, y: -1}];
const DIR_SYM = ['→', '↓', '←', '↑'];

/* ---------- Zustand ---------- */
let settings = {defRot: 1};
let circuit = {comps: [], wires: []};
let library = {};               // id -> Baustein-Definition
let view = {x: 80, y: 60, s: 1};
let selection = null;           // {kind:'comp',id} | {kind:'multi',ids} | {kind:'wire',id,at}
let editing = null;             // {defId, order:{ins,outs}, stash:{circuit, view, undo, redo}}
let running = true;
let pendingPin = null;          // für Antippen-Verbinden (auch Abzweig: .tap)
let tutorialDone = false;
let undoStack = [], redoStack = [];
let boxMode = false;
let fileHandle = null;
let exportMono = false;

const TYPES = {
  SWITCH: {name: 'Schalter', desc: 'Eingang: 0 oder 1 – antippen zum Umschalten'},
  LED:    {name: 'LED', desc: 'Ausgang: leuchtet bei 1'},
  AND:    {name: 'UND (AND)', desc: '1, wenn alle Eingänge 1 sind'},
  OR:     {name: 'ODER (OR)', desc: '1, wenn mindestens ein Eingang 1 ist'},
  NOT:    {name: 'NICHT (NOT)', desc: 'kehrt das Signal um'},
  CLOCK:  {name: 'Takt', desc: 'wechselt regelmäßig zwischen 0 und 1'},
  NUMBER: {name: 'Zahlenanzeige', desc: 'zeigt eine Binärzahl als Dezimalzahl'},
};
const MAX_DISPLAY_BITS = 16;
const ALL_TYPES = ['SWITCH', 'LED', 'AND', 'OR', 'NOT', 'CLOCK', 'NUMBER', 'CUSTOM'];
const IO_TYPES = ['SWITCH', 'LED', 'CLOCK', 'NUMBER'];
const LED_COLORS = {green: '#22c55e', red: '#ef4444', yellow: '#eab308', blue: '#3b82f6'};
const CHIP_COLORS = ['#dbeafe', '#dcfce7', '#fef3c7', '#fce7f3', '#ede9fe', '#ffedd5', '#e0f2fe', '#f1f5f9'];
const FREQS = [0.5, 1, 2, 4, 8];

/* =========================================================================
   Geometrie
   Grundform: Signal fließt in Richtung f (Eingänge bei f=0, Ausgänge bei f=w),
   quer dazu liegt c. Jedes Bauteil hat eine eigene Drehung rot (0–3):
   0 →, 1 ↓ (an der Diagonalen gespiegelt), 2 ← (gespiegelt), 3 ↑.
   Texte bleiben dabei immer aufrecht.
   ========================================================================= */
const isVert = c => ((c.rot || 0) & 1) === 1;
function centered(n, h, s = 20) { return range(n).map(i => (h - (n - 1) * s) / 2 + s * i); }
function baseGeom(c, lib = library) {
  switch (c.type) {
    case 'SWITCH': return {w: 60, h: 40, ins: [], outs: [{y: 20}]};
    case 'LED':    return {w: 40, h: 40, ins: [{y: 20}], outs: []};
    case 'CLOCK':  return {w: 60, h: 40, ins: [], outs: [{y: 20}]};
    case 'NOT':    return {w: 60, h: 40, ins: [{y: 20}], outs: [{y: 20}]};
    case 'AND': case 'OR': {
      const n = clamp(c.props.n || 2, 2, 8), h = (n + 1) * 20;
      return {w: 60, h, ins: centered(n, h).map(y => ({y})), outs: [{y: h / 2}]};
    }
    case 'NUMBER': {
      const n = c.props.bits || 4, h = Math.max(60, (n + 1) * 20);
      return {w: n > 8 ? 160 : 90, h, ins: centered(n, h).map((y, i) => ({y, label: String(2 ** (n - 1 - i))})), outs: []};
    }
    case 'CUSTOM': {
      const d = lib[c.def];
      if (!d) return {w: 80, h: 60, ins: [], outs: [], missing: true};
      const n = d.inputs.length, m = d.outputs.length;
      const li = Math.max(0, ...d.inputs.map(p => p.name.length));
      const lo = Math.max(0, ...d.outputs.map(p => p.name.length));
      if (isVert(c)) {
        // senkrechter Signalfluss: breit und flach, Anschlussnamen stehen waagerecht nebeneinander
        const s = Math.max(20, Math.ceil((Math.max(li, lo) * 7 + 10) / 10) * 10);
        const h = Math.max(80, Math.ceil((d.name.length * 9 + 28) / 20) * 20, Math.ceil((Math.max(n, m) * s + 20) / 20) * 20);
        return {w: 80, h, ins: centered(n, h, s).map((y, i) => ({y, label: d.inputs[i].name})),
                          outs: centered(m, h, s).map((y, i) => ({y, label: d.outputs[i].name}))};
      }
      const h = Math.max(60, (Math.max(n, m) + 1) * 20);
      const w = Math.max(80, Math.ceil((d.name.length * 9 + (li + lo) * 7 + 44) / 20) * 20);
      return {w, h, ins: centered(n, h).map((y, i) => ({y, label: d.inputs[i].name})),
                    outs: centered(m, h).map((y, i) => ({y, label: d.outputs[i].name}))};
    }
  }
  return {w: 40, h: 40, ins: [], outs: []};
}
/* Abbildung Grundform (f, c) -> lokale Koordinaten (x, y) */
function xf(rot, W, H) {
  switch (rot & 3) {
    case 1: return {w: H, h: W, P: (f, c) => [c, f]};
    case 2: return {w: W, h: H, P: (f, c) => [W - f, c]};
    case 3: return {w: H, h: W, P: (f, c) => [c, W - f]};
    default: return {w: W, h: H, P: (f, c) => [f, c]};
  }
}
function geom(c, lib = library) {
  const g = baseGeom(c, lib), T = xf(c.rot || 0, g.w, g.h);
  const mp = (f, p) => { const [x, y] = T.P(f, p.y); return {x, y, label: p.label}; };
  return {w: T.w, h: T.h, missing: g.missing, ins: g.ins.map(p => mp(0, p)), outs: g.outs.map(p => mp(g.w, p))};
}
function pinPos(c, kind, i) {
  const g = geom(c), p = (kind === 'i' ? g.ins : g.outs)[i];
  return p ? {x: c.x + p.x, y: c.y + p.y} : null;
}
/* Richtung, in der eine Leitung den Anschluss verlässt */
function pinDir(c, kind) { const d = DIRS[(c.rot || 0) & 3]; return kind === 'o' ? d : {x: -d.x, y: -d.y}; }
function getComp(id, circ = circuit) { return circ.comps.find(c => c.id === id); }
function findWire(id) { return circuit.wires.find(w => w.id === id); }
function boxOf(c) { const g = geom(c); return {x1: c.x, y1: c.y, x2: c.x + g.w, y2: c.y + g.h}; }
function boxMap() { return new Map(circuit.comps.map(c => [c.id, boxOf(c)])); }

/* =========================================================================
   Simulation: Schaltung wird (inkl. eigener Bausteine) in ein flaches Netz
   aus Grundgattern übersetzt. Ereignisgesteuert, damit Rückkopplungen und
   Flipflops funktionieren.
   ========================================================================= */
const T_SRC = 0, T_BUF = 1, T_AND = 2, T_OR = 3, T_NOT = 4, T_CLK = 5;
let net = null, val = new Uint8Array(0), inQ = new Uint8Array(0), queue = [], qHead = 0;
let oscMark = new Uint8Array(0), oscTmp = new Uint8Array(0);
let sigChanged = false, unstable = false;

function compile() {
  const old = net ? new Map(net.key.map((k, i) => [k, val[i]])) : new Map();
  const oldAcc = net ? new Map(net.clocks.map(ck => [ck.key, ck.acc])) : new Map();
  const N = {type: [], ins: [], key: []};
  const clocks = [];
  const add = (type, key, nIn) => { N.type.push(type); N.ins.push(new Array(nIn).fill(-1)); N.key.push(key); return N.type.length - 1; };
  const top = {outMap: {}, inSrc: {}};

  function flat(circ, prefix, extIns, def, stack) {
    const isTop = !def;
    const outMap = {}, inTarget = {}, ledNode = {};
    for (const c of circ.comps) {
      const k = prefix + c.id;
      switch (c.type) {
        case 'SWITCH':
          if (isTop) outMap[c.id] = [add(T_SRC, k, 0)];
          else {
            const n = add(T_BUF, k, 1), idx = def.inputs.findIndex(p => p.id === c.id);
            N.ins[n][0] = idx >= 0 ? extIns[idx] : -1;
            outMap[c.id] = [n];
          }
          break;
        case 'LED':
          if (!isTop) { const n = add(T_BUF, k, 1); inTarget[c.id] = [{node: n, slot: 0}]; ledNode[c.id] = n; }
          break;
        case 'AND': case 'OR': case 'NOT': {
          const nIn = c.type === 'NOT' ? 1 : clamp(c.props.n || 2, 2, 8);
          const n = add(c.type === 'AND' ? T_AND : c.type === 'OR' ? T_OR : T_NOT, k, nIn);
          outMap[c.id] = [n];
          inTarget[c.id] = range(nIn).map(s => ({node: n, slot: s}));
          break;
        }
        case 'CLOCK': {
          const n = add(T_CLK, k, 0);
          clocks.push({node: n, key: k, freq: c.props.freq || 1, acc: 0});
          outMap[c.id] = [n];
          break;
        }
        case 'CUSTOM': {
          const d = library[c.def];
          if (!d || stack.includes(c.def)) { outMap[c.id] = []; break; }
          const ports = d.inputs.map((p, i) => add(T_BUF, k + '>' + i, 1));
          inTarget[c.id] = ports.map(n => ({node: n, slot: 0}));
          outMap[c.id] = flat(d.circuit, k + '/', ports, d, [...stack, c.def]);
          break;
        }
      }
    }
    for (const w of circ.wires) {
      const src = outMap[w.from.c]?.[w.from.p];
      if (src === undefined) continue;
      const t = inTarget[w.to.c]?.[w.to.p];
      if (t) N.ins[t.node][t.slot] = src;
      if (isTop) (top.inSrc[w.to.c] ||= [])[w.to.p] = src;
    }
    if (isTop) { top.outMap = outMap; return null; }
    return def.outputs.map(p => ledNode[p.id] ?? -1);
  }
  flat(circuit, '', [], null, editing ? [editing.defId] : []);

  const n = N.type.length;
  const fan = range(n).map(() => []);
  N.ins.forEach((ins, i) => ins.forEach(s => { if (s >= 0 && !fan[s].includes(i)) fan[s].push(i); }));
  net = {type: Uint8Array.from(N.type), ins: N.ins, key: N.key, fan, clocks, outMap: top.outMap, inSrc: top.inSrc};
  val = new Uint8Array(n); inQ = new Uint8Array(n); queue = []; qHead = 0;
  oscMark = new Uint8Array(n); oscTmp = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (old.has(N.key[i])) val[i] = old.get(N.key[i]);
  for (const ck of clocks) if (oldAcc.has(ck.key)) ck.acc = oldAcc.get(ck.key);
  for (const c of circuit.comps) if (c.type === 'SWITCH') { const nd = top.outMap[c.id][0]; val[nd] = c.props.on ? 1 : 0; }
  for (let i = 0; i < n; i++) if (net.type[i] !== T_SRC && net.type[i] !== T_CLK) enqueue(i);
  settle(200000);
  sigChanged = true;
}
function enqueue(i) { if (!inQ[i]) { inQ[i] = 1; queue.push(i); } }
function enqueueFan(i) { for (const f of net.fan[i]) enqueue(f); }
function evalNode(i) {
  const ins = net.ins[i];
  switch (net.type[i]) {
    case T_BUF: return ins[0] >= 0 ? val[ins[0]] : 0;
    case T_NOT: return (ins[0] >= 0 && val[ins[0]]) ? 0 : 1;
    case T_AND: for (const s of ins) if (s < 0 || !val[s]) return 0; return 1;
    case T_OR:  for (const s of ins) if (s >= 0 && val[s]) return 1; return 0;
  }
  return val[i];
}
/* liefert true, wenn nach dem Budget noch Ereignisse offen sind (instabil). mark: geänderte Knoten merken */
function settle(budget, mark) {
  let steps = 0;
  while (qHead < queue.length && steps < budget) {
    const i = queue[qHead++]; inQ[i] = 0; steps++;
    const nv = evalNode(i);
    if (nv !== val[i]) { val[i] = nv; sigChanged = true; if (mark) mark[i] = 1; enqueueFan(i); }
  }
  if (qHead >= queue.length) { queue = []; qHead = 0; return false; }
  if (qHead > 50000) { queue = queue.slice(qHead); qHead = 0; }
  return true;
}
function setSource(node, v) { if (node == null || node < 0) return; if (val[node] !== v) { val[node] = v; sigChanged = true; enqueueFan(node); } }
function toggleClock(ck) { setSource(ck.node, val[ck.node] ? 0 : 1); }

/* Signalwerte für die Darstellung: 0, 1 oder 2 (= schwingt) */
function nodeVal(n) { if (n == null || n < 0 || exportMono) return 0; if (unstable && oscMark[n]) return 2; return val[n]; }
function outVal(compId, p) { return nodeVal(net?.outMap[compId]?.[p]); }
function inVal(compId, p) { return nodeVal(net?.inSrc[compId]?.[p]); }
function numberVal(c) { const n = c.props.bits || 4; let s = 0; for (let i = 0; i < n; i++) if (inVal(c.id, i) === 1) s += 2 ** (n - 1 - i); return s; }

/* =========================================================================
   Leitungsführung
   Verlauf: Anschluss a → kurzes Anschlussstück → Knicke → Anschlussstück → b.
   Ohne w.via wird automatisch verlegt (eigene Bauteile werden nie gekreuzt,
   fremde möglichst nicht). w.via enthält von Hand gesetzte Knickpunkte.
   w.tap = {wire, x, y}: Leitung zweigt an dieser Stelle von einer anderen ab.
   ========================================================================= */
const STUB = 10;
const sgn = v => v > 0 ? 1 : v < 0 ? -1 : 0;
const dirOf = (p, q) => ({x: sgn(q.x - p.x), y: sgn(q.y - p.y)});
const samePt = (p, q) => p.x === q.x && p.y === q.y;
function strHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function laneOff(key) { return ((strHash(key) % 5) - 2) * 10; }
function segHitsBox(p, q, b) {
  return Math.max(p.x, q.x) > b.x1 && Math.min(p.x, q.x) < b.x2 && Math.max(p.y, q.y) > b.y1 && Math.min(p.y, q.y) < b.y2;
}
function nearBoxes(B, p, q, exclude) {
  const x1 = Math.min(p.x, q.x) - 40, x2 = Math.max(p.x, q.x) + 40, y1 = Math.min(p.y, q.y) - 40, y2 = Math.max(p.y, q.y) + 40;
  const out = [];
  for (const [id, b] of B) {
    if (exclude.includes(id)) continue;
    if (b.x2 > x1 && b.x1 < x2 && b.y2 > y1 && b.y1 < y2) { out.push(b); if (out.length >= 8) break; }
  }
  return out;
}
/* Länge, auf der ein Teilstück eine schon verlegte Leitung eines ANDEREN Signals deckungsgleich überlagert */
function overlapLen(p, q, o) {
  if (p.y === q.y && o.h && p.y === o.y1) return Math.min(Math.max(p.x, q.x), o.x2) - Math.max(Math.min(p.x, q.x), o.x1);
  if (p.x === q.x && !o.h && p.x === o.x1) return Math.min(Math.max(p.y, q.y), o.y2) - Math.max(Math.min(p.y, q.y), o.y1);
  return 0;
}
const onSeg = (x, y, p, q) => x >= Math.min(p.x, q.x) && x <= Math.max(p.x, q.x) && y >= Math.min(p.y, q.y) && y <= Math.max(p.y, q.y);
const onOcc = (pt, o) => pt.x >= o.x1 && pt.x <= o.x2 && pt.y >= o.y1 && pt.y <= o.y2;
function routeCost(pts, dA, dB, own, near, occ) {
  let len = 0, bends = 0, bad = 0, soft = 0, lap = 0, touch = 0, share = 0, prev = dA;
  for (let i = 1; i < pts.length; i++) {
    const d = dirOf(pts[i - 1], pts[i]);
    if (!d.x && !d.y) continue;
    len += Math.abs(pts[i].x - pts[i - 1].x) + Math.abs(pts[i].y - pts[i - 1].y);
    if (d.x === -prev.x && d.y === -prev.y) bad++;
    else if (d.x !== prev.x || d.y !== prev.y) bends++;
    for (const b of own) if (segHitsBox(pts[i - 1], pts[i], b)) bad++;
    for (const b of near) if (segHitsBox(pts[i - 1], pts[i], b)) soft++;
    for (const o of occ) {
      const ol = overlapLen(pts[i - 1], pts[i], o);
      if (o.same) { if (ol > 0) share += ol; continue; }   // gleiches Signal: gemeinsame Strecke ist erwünscht
      if (ol > 0) { lap++; continue; }
      // Berührung (sähe wie eine Verbindung aus): Endpunkt der einen Leitung liegt auf der anderen
      if (onSeg(o.x1, o.y1, pts[i - 1], pts[i]) || onSeg(o.x2, o.y2, pts[i - 1], pts[i]) || onOcc(pts[i], o) || (i > 1 && onOcc(pts[i - 1], o))) touch++;
    }
    prev = d;
  }
  if (prev.x === dB.x && prev.y === dB.y) bad++;
  else if (prev.x !== -dB.x || prev.y !== -dB.y) bends++;
  return bad * 100000 + soft * 4000 + lap * 3000 + touch * 2500 + bends * 40 + len - share * 0.9;
}
function autoCorners(p, dA, q, dB, own, near, off, occ = []) {
  const G = 20, mx = snap5((p.x + q.x) / 2 + off), my = snap5((p.y + q.y) / 2 + off);
  const xs = [mx, Math.max(p.x, q.x) + G, Math.min(p.x, q.x) - G];
  const ys = [my, Math.max(p.y, q.y) + G, Math.min(p.y, q.y) - G];
  if (occ.length) for (const k of [-20, -10, 10, 20]) { xs.push(mx + k); ys.push(my + k); xs.push(p.x + k * 1.5, q.x + k * 1.5); ys.push(p.y + k * 1.5, q.y + k * 1.5); }
  for (const b of own.concat(near)) { xs.push(b.x2 + G, b.x1 - G); ys.push(b.y2 + G, b.y1 - G); }
  // Linien des gleichen Signals als mögliche gemeinsame Strecken anbieten
  let ns = 0;
  for (const o of occ) if (o.same && ns++ < 12) { if (o.h) ys.push(o.y1); else xs.push(o.x1); }
  const cands = [[], [{x: q.x, y: p.y}], [{x: p.x, y: q.y}]];
  for (const x of xs) cands.push([{x, y: p.y}, {x, y: q.y}]);
  for (const y of ys) cands.push([{x: p.x, y}, {x: q.x, y}]);
  for (const x of xs) for (const y of ys) {
    cands.push([{x: p.x, y}, {x, y}, {x, y: q.y}]);
    cands.push([{x, y: p.y}, {x, y}, {x: q.x, y}]);
  }
  let best = null, bestCost = Infinity;
  for (const c of cands) {
    const pts = [p].concat(c, [q]);
    let ortho = true;
    for (let i = 1; i < pts.length; i++) if (pts[i].x !== pts[i - 1].x && pts[i].y !== pts[i - 1].y) { ortho = false; break; }
    if (!ortho) continue;
    const cost = routeCost(pts, dA, dB, own, near, occ);
    if (cost < bestCost) { bestCost = cost; best = c; }
  }
  return best || [{x: q.x, y: p.y}];
}
/* Von Hand gesetzte Knickpunkte verbinden; passt etwas nicht mehr (Bauteil verschoben), wird ein Winkel eingefügt */
function manualCorners(p, dA, via, q, dB) {
  const out = [], targets = via.concat([q]);
  let last = p, prevDir = dA;
  for (let i = 0; i < targets.length; i++) {
    const t = targets[i];
    if (t.x !== last.x && t.y !== last.y) {
      const next = i < targets.length - 1 ? dirOf(t, targets[i + 1]) : {x: -dB.x, y: -dB.y};
      const score = c => {
        const d1 = dirOf(last, c), d2 = dirOf(c, t);
        let s = 0;
        if (d1.x === -prevDir.x && d1.y === -prevDir.y) s += 10; else if (d1.x !== prevDir.x || d1.y !== prevDir.y) s += 1;
        if ((next.x || next.y) && d2.x === -next.x && d2.y === -next.y) s += 10; else if (d2.x !== next.x || d2.y !== next.y) s += 1;
        return s;
      };
      const c1 = {x: t.x, y: last.y}, c2 = {x: last.x, y: t.y};
      const c = score(c1) <= score(c2) ? c1 : c2;
      out.push(c); prevDir = dirOf(c, t);
    } else {
      const d = dirOf(last, t);
      if (d.x || d.y) prevDir = d;
    }
    if (i < targets.length - 1) out.push({x: t.x, y: t.y});
    last = t;
  }
  return out;
}
const routeCache = new WeakMap();
const bkey = b => b.x1 + ',' + b.y1 + ',' + b.x2 + ',' + b.y2;
/* Alle Leitungen nacheinander verlegen. Jede Leitung kennt die schon verlegten anderer Signale
   und vermeidet es, deckungsgleich auf ihnen zu laufen. Ergebnis wird bis zur nächsten Änderung gemerkt. */
let routeState = {sig: null, map: new Map()};
function computeRoutes() {
  const B = boxMap();
  const sig = [...B].map(([id, b]) => id + ':' + bkey(b)).join('|') + '#' + JSON.stringify(circuit.wires);
  if (routeState.sig === sig) return routeState.map;
  const map = new Map(), occ = [];
  const one = w => {
    const E = routeOne(w, B, map, occ);
    if (!E) return;
    map.set(w.id, E);
    const C = cleanRoute(E), net = w.from.c + ':' + w.from.p;
    for (let i = 1; i < C.length; i++) {
      const a = C[i - 1], b = C[i];
      if (samePt(a, b)) continue;
      occ.push({net, h: a.y === b.y, x1: Math.min(a.x, b.x), x2: Math.max(a.x, b.x), y1: Math.min(a.y, b.y), y2: Math.max(a.y, b.y)});
    }
  };
  circuit.wires.filter(w => !w.tap).forEach(one);
  let rest = circuit.wires.filter(w => w.tap);
  for (let guard = 0; rest.length && guard < 40; guard++) {
    const ready = rest.filter(w => map.has(w.tap.wire) || !findWire(w.tap.wire));
    if (!ready.length) break;
    ready.forEach(one);
    rest = rest.filter(w => !ready.includes(w));
  }
  rest.forEach(one);
  routeState = {sig, map};
  return map;
}
function wireRoute(w) { return computeRoutes().get(w.id) || null; }
function occNear(occ, net, p, q) {
  const x1 = Math.min(p.x, q.x) - 60, x2 = Math.max(p.x, q.x) + 60, y1 = Math.min(p.y, q.y) - 60, y2 = Math.max(p.y, q.y) + 60;
  return occ.filter(o => o.x2 >= x1 && o.x1 <= x2 && o.y2 >= y1 && o.y1 <= y2).map(o => Object.assign({}, o, {same: o.net === net}));
}
const okey = o => (o.same ? 's' : '') + o.x1 + ',' + o.y1 + ',' + o.x2 + ',' + o.y2;
function routeOne(w, B, map, occ) {
  const tc = getComp(w.to.c), fc = getComp(w.from.c);
  if (!fc || !tc) return null;
  const b = pinPos(tc, 'i', w.to.p);
  if (!b) return null;
  const dB = pinDir(tc, 'i'), bt = B.get(tc.id);
  const b1 = {x: b.x + dB.x * STUB, y: b.y + dB.y * STUB};
  const net = w.from.c + ':' + w.from.p, via = w.via ? w.via.map(p => p.x + ',' + p.y).join(';') : '';
  let a, a1, dA, own, near, off, tag;
  const T = w.tap && map.has(w.tap.wire) ? projectOnRoute(map.get(w.tap.wire), w.tap) : null;
  if (T) {
    a = {x: T.x, y: T.y}; a1 = {x: T.x, y: T.y};
    dA = T.horiz ? {x: 0, y: b1.y >= T.y ? 1 : -1} : {x: b1.x >= T.x ? 1 : -1, y: 0};
    own = [bt]; near = w.via ? [] : nearBoxes(B, a, b1, [tc.id, fc.id]); off = 0; tag = 'T';
  } else {
    a = pinPos(fc, 'o', w.from.p);
    if (!a) return null;
    dA = pinDir(fc, 'o');
    a1 = {x: a.x + dA.x * STUB, y: a.y + dA.y * STUB};
    const bf = B.get(fc.id);
    own = fc === tc ? [bf] : [bf, bt];
    near = w.via ? [] : nearBoxes(B, a1, b1, [fc.id, tc.id]);
    off = laneOff(net); tag = 'W' + bkey(bf);
  }
  const occ2 = w.via ? [] : occNear(occ, net, a1, b1);
  const key = [tag, a.x, a.y, a1.x, a1.y, b.x, b.y, dA.x, dA.y, dB.x, dB.y, bkey(bt), off].join(',') + '|' + near.map(bkey).join(';') + '|' + occ2.map(okey).join(';') + '|' + via;
  const hit = routeCache.get(w);
  if (hit && hit.key === key) return hit.E;
  const corners = (w.via && w.via.length) ? manualCorners(a1, dA, w.via, b1, dB) : autoCorners(a1, dA, b1, dB, own, near, off, occ2);
  const E = [a, a1].concat(corners, [b1, b]);
  routeCache.set(w, {key, E});
  return E;
}
function projectOnRoute(E, p) {
  let best = null, bd = Infinity;
  for (let i = 1; i < E.length; i++) {
    const a = E[i - 1], b = E[i];
    if (samePt(a, b)) continue;
    const x = Math.max(Math.min(a.x, b.x), Math.min(Math.max(a.x, b.x), p.x));
    const y = Math.max(Math.min(a.y, b.y), Math.min(Math.max(a.y, b.y), p.y));
    const d = Math.hypot(p.x - x, p.y - y);
    if (d < bd) { bd = d; best = {x, y, horiz: a.y === b.y}; }
  }
  return best;
}
/* Abzweigpunkt: die gemerkte Stelle wird auf den aktuellen Verlauf der Stammleitung gelegt */
function tapPoint(tap) {
  const E = computeRoutes().get(tap.wire);
  return E ? projectOnRoute(E, tap) : null;
}
/* Doppelte und gerade durchlaufene Zwischenpunkte entfernen; a, a1, b1, b bleiben als Anker */
function cleanRoute(E) {
  const n = E.length, a1 = E[1], b1 = E[n - 2];
  const chain = [a1];
  for (const p of E.slice(2, n - 2)) if (!samePt(chain[chain.length - 1], p)) chain.push(p);
  while (chain.length > 1 && samePt(chain[chain.length - 1], b1)) chain.pop();
  chain.push(b1);
  for (let i = 1; i < chain.length - 1; i++) {
    const p = chain[i - 1], q = chain[i], r = chain[i + 1];
    if ((p.x === q.x && q.x === r.x) || (p.y === q.y && q.y === r.y)) { chain.splice(i, 1); i = Math.max(0, i - 2); }
  }
  return [E[0]].concat(chain, [E[n - 1]]);
}
function drawPts(C) {
  const Q = [];
  for (const q of C) if (!Q.length || !samePt(Q[Q.length - 1], q)) Q.push(q);
  return Q.map(q => q.x + ',' + q.y).join(' ');
}
function draggableSegs(E) {
  const out = [];
  for (let s = 1; s <= E.length - 3; s++) if (!samePt(E[s], E[s + 1])) out.push(s);
  return out;
}
function nearestSeg(E, p) {
  let best = -1, bd = Infinity;
  for (const s of draggableSegs(E)) {
    const a = E[s], b = E[s + 1];
    const cx = Math.max(Math.min(a.x, b.x), Math.min(Math.max(a.x, b.x), p.x));
    const cy = Math.max(Math.min(a.y, b.y), Math.min(Math.max(a.y, b.y), p.y));
    const d = Math.hypot(p.x - cx, p.y - cy);
    if (d < bd) { bd = d; best = s; }
  }
  return {seg: best, dist: bd};
}
/* Ein Teilstück quer zu seiner Richtung verschieben */
function applySegDrag(g, dx, dy) {
  const W = g.E.map(p => ({x: p.x, y: p.y}));
  let s = g.seg;
  const horiz = W[s].y === W[s + 1].y;
  if (s === 1) { W.splice(2, 0, {x: W[1].x, y: W[1].y}); s = 2; }
  if (s + 1 === W.length - 2) W.splice(W.length - 2, 0, {x: W[W.length - 2].x, y: W[W.length - 2].y});
  if (horiz) { const ny = snap10(W[s].y + dy); W[s].y = ny; W[s + 1].y = ny; }
  else { const nx = snap10(W[s].x + dx); W[s].x = nx; W[s + 1].x = nx; }
  const C = cleanRoute(W);
  const via = C.slice(2, C.length - 2).map(p => ({x: p.x, y: p.y}));
  if (via.length) g.wire.via = via; else delete g.wire.via;
}
/* Verbindungspunkte: Stellen, an denen sich eine Leitung (gleiches Netz) in drei oder mehr Richtungen verzweigt */
function junctionDots(routes) {
  const nets = new Map();
  for (const [w, C] of routes) { const k = w.from.c + ':' + w.from.p; if (!nets.has(k)) nets.set(k, {w, list: []}); nets.get(k).list.push(C); }
  let s = '';
  for (const {w, list} of nets.values()) {
    if (list.length < 2) continue;
    const m = new Map();
    const mark = (x, y, bit) => { const key = Math.round(x) + ',' + Math.round(y); m.set(key, (m.get(key) || 0) | bit); };
    for (const C of list) for (let i = 1; i < C.length; i++) {
      const a = C[i - 1], b = C[i], dx = sgn(b.x - a.x), dy = sgn(b.y - a.y);
      if (!dx && !dy) continue;
      const len = Math.abs(b.x - a.x) + Math.abs(b.y - a.y);
      const fwd = dx > 0 ? 1 : dx < 0 ? 4 : dy > 0 ? 2 : 8, back = dx > 0 ? 4 : dx < 0 ? 1 : dy > 0 ? 8 : 2;
      for (let t = 0; t < len; t += 5) { const t2 = Math.min(len, t + 5); mark(a.x + dx * t, a.y + dy * t, fwd); mark(a.x + dx * t2, a.y + dy * t2, back); }
    }
    const v = outVal(w.from.c, w.from.p);
    for (const [key, bits] of m) {
      if ((bits & 1) + (bits >> 1 & 1) + (bits >> 2 & 1) + (bits >> 3 & 1) < 3) continue;
      const [x, y] = key.split(',');
      s += `<circle class="jn ${cls01(v)}" cx="${x}" cy="${y}" r="4.5"/>`;
    }
  }
  return s;
}

/* =========================================================================
   Zeichnen
   ========================================================================= */
function painter(rot, W, H) {
  const T = xf(rot, W, H), P = T.P, d = DIRS[rot & 3];
  return {
    P,
    rect(f1, c1, f2, c2, a = '') { const [x1, y1] = P(f1, c1), [x2, y2] = P(f2, c2); return `<rect x="${Math.min(x1, x2)}" y="${Math.min(y1, y2)}" width="${Math.abs(x2 - x1)}" height="${Math.abs(y2 - y1)}" ${a}/>`; },
    line(f1, c1, f2, c2, a = '') { const [x1, y1] = P(f1, c1), [x2, y2] = P(f2, c2); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${a}/>`; },
    circle(f, c, r, a = '') { const [x, y] = P(f, c); return `<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`; },
    text(f, c, s, a = '') { const [x, y] = P(f, c); return `<text x="${x}" y="${y}" ${a}>${esc(s)}</text>`; },
    /* Anschlussbeschriftung im Bauteil; side 'in' oder 'out' (Text steht immer aufrecht) */
    pinLabel(f, c, s, side, extra = '') {
      const [x, y] = P(f, c), inw = side === 'in' ? d : {x: -d.x, y: -d.y};
      if (inw.x) return `<text x="${x}" y="${y}" class="plbl"${extra} text-anchor="${inw.x > 0 ? 'start' : 'end'}" dominant-baseline="central">${esc(s)}</text>`;
      return `<text x="${x}" y="${y + inw.y * 3}" class="plbl"${extra} text-anchor="middle" dominant-baseline="${inw.y > 0 ? 'hanging' : 'auto'}">${esc(s)}</text>`;
    },
  };
}
const cls01 = v => v === 2 ? 'sx' : v ? 's1' : 's0';

function drawComp(c, opt = {}) {
  const rot = (c.rot || 0) & 3, bg = baseGeom(c), W = bg.w, H = bg.h, D = painter(rot, W, H);
  const icon = !!opt.icon, live = !icon && !exportMono;
  const iv = i => icon ? 0 : inVal(c.id, i), ov = i => icon ? 0 : outVal(c.id, i);
  const leadIn = (i, y, f2 = 10) => D.line(0, y, f2, y, `class="lead ${cls01(iv(i))}"`);
  const leadOut = (i, y, f1) => D.line(f1, y, W, y, `class="lead ${cls01(ov(i))}"`);
  let s = '';
  switch (c.type) {
    case 'AND': case 'OR':
      bg.ins.forEach((p, i) => s += leadIn(i, p.y));
      s += leadOut(0, bg.outs[0].y, W - 10);
      s += D.rect(10, 0, W - 10, H, 'class="body" rx="2"');
      s += D.text(W / 2, H / 2, c.type === 'AND' ? '&' : '≥1', 'class="sym"');
      break;
    case 'NOT':
      s += leadIn(0, 20);
      s += leadOut(0, 20, 48);
      s += D.rect(10, 0, 40, H, 'class="body" rx="2"');
      s += D.circle(44, 20, 4, 'class="body"');
      s += D.text(25, 20, '1', 'class="sym"');
      break;
    case 'SWITCH': {
      const on = live && c.props.on ? 1 : 0;
      s += leadOut(0, 20, W - 12);
      s += D.rect(0, 0, W - 12, H, `rx="9" fill="${on ? COL.oneWeak : '#f1f5f9'}" stroke="${on ? COL.one : '#475569'}" stroke-width="2"`);
      s += D.rect(6, 7, W - 18, H - 7, `rx="6" fill="${on ? '#15803d' : '#cbd5e1'}"`);
      s += D.text((W - 12) / 2, 20, on ? '1' : '0', `class="sym" style="fill:${on ? '#fff' : '#334155'};font-size:18px"`);
      break;
    }
    case 'LED': {
      const v = iv(0), on = v === 1, col = LED_COLORS[c.props.color] || LED_COLORS.green;
      s += leadIn(0, 20, 9);
      if (on) s += D.circle(23, 20, 19, `fill="${col}" opacity=".25"`);
      s += D.circle(23, 20, 13, `fill="${on ? col : '#e2e8f0'}" stroke="${on ? col : v === 2 ? COL.osc : '#475569'}" stroke-width="2"`);
      if (on) s += D.circle(19, 16, 4, 'fill="#fff" opacity=".6"');
      break;
    }
    case 'CLOCK': {
      const on = ov(0) === 1;
      s += leadOut(0, 20, W - 12);
      s += D.rect(0, 0, W - 12, H, 'class="body" rx="7"');
      const [cx, cy] = D.P((W - 12) / 2, 20);
      const wave = [[-16, 7], [-10, 7], [-10, -7], [0, -7], [0, 7], [10, 7], [10, -7], [16, -7]].map(([dx, dy]) => `${cx + dx},${cy + dy}`).join(' ');
      s += `<polyline points="${wave}" fill="none" stroke="${on ? COL.one : '#475569'}" stroke-width="2.5" stroke-linejoin="round"/>`;
      break;
    }
    case 'NUMBER': {
      bg.ins.forEach((p, i) => s += leadIn(i, p.y));
      s += D.rect(10, 0, W, H, 'rx="7" fill="#0f172a" stroke="#64748b" stroke-width="2"');
      const wide = bg.ins.length > 8;
      bg.ins.forEach(p => {
        if (wide && (rot & 1)) {
          // Lange Stellenwerte entlang der Eingänge schreiben.
          const [x, y] = D.P(32, p.y);
          s += D.text(32, p.y, p.label, `class="plbl" style="fill:#94a3b8" text-anchor="middle" dominant-baseline="central" transform="rotate(-90 ${x} ${y})"`);
        } else s += D.pinLabel(14, p.y, p.label, 'in', ' style="fill:#94a3b8"');
      });
      const num = live ? numberVal(c) : 0;
      const [x, y] = D.P(wide ? (52 + W) / 2 : (14 + W) / 2 + 4, H / 2);
      s += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:700;font-size:30px;fill:#4ade80">${num}</text>`;
      break;
    }
    case 'CUSTOM': {
      const d = library[c.def];
      if (!d) {
        s += D.rect(0, 0, W, H, 'fill="#fee2e2" stroke="#dc2626" stroke-dasharray="5 4" stroke-width="2" rx="4"');
        s += D.text(W / 2, H / 2, 'fehlt', 'class="cname" style="fill:#dc2626"');
        break;
      }
      bg.ins.forEach((p, i) => s += leadIn(i, p.y));
      bg.outs.forEach((p, i) => s += leadOut(i, p.y, W - 10));
      s += D.rect(10, 0, W - 10, H, `rx="4" fill="${esc(d.color || '#dbeafe')}" stroke="#1e293b" stroke-width="2"`);
      bg.ins.forEach(p => s += D.pinLabel(15, p.y, p.label, 'in'));
      bg.outs.forEach(p => s += D.pinLabel(W - 15, p.y, p.label, 'out'));
      const [x, y] = D.P(W / 2, H / 2);
      s += `<text x="${x}" y="${y}" class="cname" style="fill:#1e293b">${esc(d.name)}</text>`;
      break;
    }
  }
  if (icon) return s;
  const g = geom(c);
  const pinMark = (kind, p, i) => {
    const key = c.id + ':' + kind + ':' + i, v = kind === 'i' ? iv(i) : ov(i);
    const vc = v === 1 ? ' p1' : v === 2 ? ' px' : '';
    if (opt.exp) return `<circle class="pin${vc}" cx="${p.x}" cy="${p.y}" r="4.5"/>`;
    const cl = (pendingPin && pendingPin.key === key ? ' pending' : '') + (candPin === key ? ' cand' : '');
    return `<g class="pinwrap" data-pin="${key}"><circle class="pinhit" cx="${p.x}" cy="${p.y}" r="12"/><circle class="pin${vc}${cl}" cx="${p.x}" cy="${p.y}" r="4.5"/></g>`;
  };
  g.ins.forEach((p, i) => s += pinMark('i', p, i));
  g.outs.forEach((p, i) => s += pinMark('o', p, i));
  if (c.label && IO_TYPES.includes(c.type)) {
    // Eingänge: Name vor dem Bauteil, Ausgänge: Name dahinter (in Signalrichtung)
    const d = DIRS[rot], up = c.type === 'SWITCH' || c.type === 'CLOCK';
    const o = up ? {x: -d.x, y: -d.y} : d;
    if (o.x < 0) s += `<text x="-8" y="${g.h / 2}" class="lbl" text-anchor="end" dominant-baseline="central">${esc(c.label)}</text>`;
    else if (o.x > 0) s += `<text x="${g.w + 8}" y="${g.h / 2}" class="lbl" text-anchor="start" dominant-baseline="central">${esc(c.label)}</text>`;
    else if (o.y < 0) s += `<text x="${g.w / 2}" y="-8" class="lbl" text-anchor="middle">${esc(c.label)}</text>`;
    else s += `<text x="${g.w / 2}" y="${g.h + 8}" class="lbl" text-anchor="middle" dominant-baseline="hanging">${esc(c.label)}</text>`;
  }
  if (opt.sel) s += `<rect class="selbox" x="-7" y="-7" width="${g.w + 14}" height="${g.h + 14}" rx="6"/>`;
  return opt.exp ? `<g transform="translate(${c.x},${c.y})">${s}</g>` : `<g data-comp="${c.id}" transform="translate(${c.x},${c.y})">${s}</g>`;
}
function iconSvg(c) {
  const g = geom(c), pad = 6;
  return `<svg class="ico" viewBox="${-pad} ${-pad} ${g.w + 2 * pad} ${g.h + 2 * pad}" xmlns="http://www.w3.org/2000/svg">${drawComp(c, {icon: true})}</svg>`;
}

let renderQueued = false, candPin = null, preview = null, selBox = null;
function scheduleRender() { if (!renderQueued) { renderQueued = true; requestAnimationFrame(render); } }
function sceneMarkup(exp) {
  const map = computeRoutes(), routes = [];
  for (const w of circuit.wires) { const E = map.get(w.id); if (E) routes.push([w, cleanRoute(E)]); }
  let s = '';
  const selW = !exp && selection && selection.kind === 'wire' ? selection.id : null;
  for (const [w, C] of routes) {
    const P = drawPts(C), v = outVal(w.from.c, w.from.p);
    if (exp) { s += `<polyline class="wire ${cls01(v)}" points="${P}"/>`; continue; }
    s += `<g data-wire="${w.id}">${w.id === selW ? `<polyline class="halo" points="${P}"/>` : ''}<polyline class="wire ${cls01(v)}" points="${P}"/><polyline class="whit" points="${P}"/></g>`;
  }
  s += junctionDots(routes);
  const sel = new Set(exp ? [] : selIds());
  for (const c of circuit.comps) s += drawComp(c, {sel: sel.has(c.id), exp});
  if (!exp) {
    if (selW) {
      const r = routes.find(([w]) => w.id === selW);
      if (r) {
        const C = r[1];
        for (const k of draggableSegs(C)) {
          const p = C[k], q = C[k + 1];
          if (Math.abs(p.x - q.x) + Math.abs(p.y - q.y) < 14) continue;
          s += `<circle class="seghandle" cx="${(p.x + q.x) / 2}" cy="${(p.y + q.y) / 2}" r="6" data-wire="${selW}" data-seg="${k}" style="cursor:${p.y === q.y ? 'ns-resize' : 'ew-resize'}"/>`;
        }
      }
    }
    if (pendingPin && pendingPin.tap) { const T = tapPoint(pendingPin.tap); if (T) s += `<circle class="jn s1" cx="${T.x}" cy="${T.y}" r="5.5"/>`; }
    if (preview) s += `<polyline class="wire prev" points="${preview.map(p => p.join(',')).join(' ')}"/>`;
    if (selBox) s += `<rect class="selrect" x="${Math.min(selBox.x1, selBox.x2)}" y="${Math.min(selBox.y1, selBox.y2)}" width="${Math.abs(selBox.x2 - selBox.x1)}" height="${Math.abs(selBox.y2 - selBox.y1)}"/>`;
  }
  return {s, routes};
}
function render() {
  renderQueued = false;
  const world = $('#world');
  world.setAttribute('transform', `translate(${view.x},${view.y}) scale(${view.s})`);
  const stage = $('#stage');
  stage.style.backgroundSize = `${20 * view.s}px ${20 * view.s}px`;
  stage.style.backgroundPosition = `${view.x}px ${view.y}px`;
  world.innerHTML = sceneMarkup(false).s;
  $('#emptyHint').style.display = circuit.comps.length ? 'none' : 'grid';
}

/* =========================================================================
   Auswahl
   ========================================================================= */
function selIds() {
  if (!selection) return [];
  if (selection.kind === 'comp') return [selection.id];
  if (selection.kind === 'multi') return selection.ids.slice();
  return [];
}
function setSel(ids) {
  ids = [...new Set(ids)].filter(id => getComp(id));
  selection = !ids.length ? null : ids.length === 1 ? {kind: 'comp', id: ids[0]} : {kind: 'multi', ids};
}

/* =========================================================================
   Bearbeiten der Schaltung
   ========================================================================= */
function snapshot() { return JSON.stringify(circuit); }
function pushUndo() { undoStack.push(snapshot()); if (undoStack.length > 120) undoStack.shift(); redoStack = []; updateUndoBtns(); }
function undo() { if (!undoStack.length) return; redoStack.push(snapshot()); circuit = JSON.parse(undoStack.pop()); selection = null; rebuild(); updateUndoBtns(); }
function redo() { if (!redoStack.length) return; undoStack.push(snapshot()); circuit = JSON.parse(redoStack.pop()); selection = null; rebuild(); updateUndoBtns(); }
function updateUndoBtns() { $('#bUndo').disabled = !undoStack.length; $('#bRedo').disabled = !redoStack.length; }

function pinCounts(c) { const g = baseGeom(c); return [g.ins.length, g.outs.length]; }
function sanitizeCircuit(circ) {
  const ids = new Map(circ.comps.map(c => [c.id, c]));
  const used = new Set(), wids = new Set();
  circ.wires = circ.wires.filter(w => {
    const a = ids.get(w.from.c), b = ids.get(w.to.c);
    if (!a || !b) return false;
    if (w.from.p >= pinCounts(a)[1] || w.to.p >= pinCounts(b)[0]) return false;
    return true;
  }).reverse().filter(w => { const k = w.to.c + ':' + w.to.p; if (used.has(k)) return false; used.add(k); return true; }).reverse();
  for (const w of circ.wires) { if (!w.id || wids.has(w.id)) w.id = uid(); wids.add(w.id); }
  // Abzweige: Stammleitung muss existieren und am selben Ausgang hängen
  const byW = new Map(circ.wires.map(w => [w.id, w]));
  for (const w of circ.wires) if (w.tap) {
    const p = byW.get(w.tap.wire);
    if (!p || p === w || p.from.c !== w.from.c || p.from.p !== w.from.p) delete w.tap;
  }
  for (const w of circ.wires) {
    let p = w, s = 0;
    while (p && p.tap && s <= circ.wires.length) { p = byW.get(p.tap.wire); s++; }
    if (s > circ.wires.length) delete w.tap;
  }
}
function rebuild() {
  sanitizeCircuit(circuit);
  if (editing) syncOrder();
  if (selection) {
    if (selection.kind === 'wire') { if (!findWire(selection.id)) selection = null; }
    else setSel(selIds());
  }
  compile();
  scheduleRender();
  renderProps();
  persist();
  ttMarkDirty();
  updateStatus();
  tutorialCheck();
}

function nextLabel(type) {
  const used = new Set(circuit.comps.map(c => c.label));
  const pick = (list, prefix) => { for (const l of list) if (!used.has(l)) return l; for (let i = 2; ; i++) if (!used.has(prefix + i)) return prefix + i; };
  if (type === 'SWITCH') return pick('ABCDEFGHIJKLMNOP'.split(''), 'E');
  if (type === 'LED') return pick(['Y', 'Z', 'X', 'W', 'V', 'U'], 'Y');
  if (type === 'CLOCK') return pick(['T'], 'T');
  if (type === 'NUMBER') return pick(['Zahl'], 'Zahl');
  return '';
}
function defaultProps(type) {
  return {AND: {n: 2}, OR: {n: 2}, NUMBER: {bits: 4}, CLOCK: {freq: 1}, LED: {color: 'green'}, SWITCH: {on: 0}}[type] || {};
}
function addComp(type, x, y, def) {
  if (type === 'CUSTOM' && editing && (def === editing.defId || containsDef(def, editing.defId))) { toast('Ein Baustein kann sich nicht selbst enthalten.'); return; }
  pushUndo();
  const c = {id: uid(), type, x: snap10(x), y: snap10(y), rot: settings.defRot, label: nextLabel(type), props: defaultProps(type)};
  if (type === 'CUSTOM') c.def = def;
  circuit.comps.push(c);
  selection = {kind: 'comp', id: c.id};
  rebuild();
  return c;
}
function deleteSelection() {
  if (!selection) return;
  pushUndo();
  if (selection.kind === 'wire') circuit.wires = circuit.wires.filter(w => w.id !== selection.id);
  else {
    const ids = new Set(selIds());
    circuit.comps = circuit.comps.filter(c => !ids.has(c.id));
    circuit.wires = circuit.wires.filter(w => !ids.has(w.from.c) && !ids.has(w.to.c));
  }
  selection = null;
  rebuild();
}
function rotateSelection() {
  const ids = selIds(); if (!ids.length) return;
  pushUndo();
  const set = new Set(ids);
  for (const id of ids) {
    const c = getComp(id), g = geom(c), cx = c.x + g.w / 2, cy = c.y + g.h / 2;
    c.rot = ((c.rot || 0) + 1) & 3;
    const g2 = geom(c);
    c.x = snap10(cx - g2.w / 2); c.y = snap10(cy - g2.h / 2);
  }
  for (const w of circuit.wires) if (set.has(w.from.c) || set.has(w.to.c)) delete w.via;
  rebuild();
}
function connect(a, b) {
  if (a.kind === b.kind) return false;
  const from = a.kind === 'o' ? a : b, to = a.kind === 'o' ? b : a;
  pushUndo();
  circuit.wires = circuit.wires.filter(w => !(w.to.c === to.c && w.to.p === to.p));
  const nw = {id: uid(), from: {c: from.c, p: from.p}, to: {c: to.c, p: to.p}};
  if (from.tap) nw.tap = {wire: from.tap.wire, x: from.tap.x, y: from.tap.y};
  circuit.wires.push(nw);
  rebuild();
  return true;
}
/* Abzweig beginnen (Doppeltippen auf Leitung oder Knopf) – danach einen Eingang antippen */
function startBranch(w, at) {
  pendingPin = {c: w.from.c, kind: 'o', p: w.from.p, key: 'tap:' + w.id, tap: {wire: w.id, x: snap10(at.x), y: snap10(at.y)}};
  selection = null; renderProps(); updateStatus(); scheduleRender();
}
/* Eingang wurde zuerst gewählt, dann eine Leitung: Abzweig von dieser Leitung */
function connectBranch(parent, inPin, at) {
  pushUndo();
  circuit.wires = circuit.wires.filter(w => !(w.to.c === inPin.c && w.to.p === inPin.p));
  const nw = {id: uid(), from: {c: parent.from.c, p: parent.from.p}, to: {c: inPin.c, p: inPin.p}};
  if (circuit.wires.includes(parent)) nw.tap = {wire: parent.id, x: snap10(at.x), y: snap10(at.y)};
  circuit.wires.push(nw);
  pendingPin = null;
  rebuild();
}
function parsePin(key) { const [c, kind, p] = key.split(':'); return {c, kind, p: +p, key}; }

/* ---------- Kopieren / Einfügen (als Text, damit es auch zwischen Tabs und Geräten klappt) ---------- */
let clipText = null, clipSynced = false, pasteCount = 0;
function makeFragment(ids) {
  const set = new Set(ids);
  const comps = circuit.comps.filter(c => set.has(c.id));
  if (!comps.length) return null;
  const wires = clone(circuit.wires.filter(w => set.has(w.from.c) && set.has(w.to.c)));
  const wset = new Set(wires.map(w => w.id));
  wires.forEach(w => { if (w.tap && !wset.has(w.tap.wire)) delete w.tap; });
  const lib = {}; collectDeps({comps}, new Set()).forEach(id => lib[id] = library[id]);
  return {app: 'logiksim', v: 2, kind: 'fragment', comps: clone(comps), wires, library: clone(lib)};
}
function copySelection(cut) {
  const f = makeFragment(selIds());
  if (!f) { toast('Zuerst Bauteile markieren.'); return null; }
  const t = JSON.stringify(f);
  clipText = t; clipSynced = false; pasteCount = 0;
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => { if (clipText === t) clipSynced = true; }).catch(() => {});
  if (cut) deleteSelection();
  toast(`${cut ? 'Ausgeschnitten' : 'Kopiert'}: ${f.comps.length} Bauteil${f.comps.length === 1 ? '' : 'e'} – einfügen mit Strg+V oder dem Einfügen-Knopf oben.`);
  return t;
}
async function pasteFragment(p, pos) {
  const frag = normalizeCircuit({comps: p.comps, wires: p.wires});
  if (!frag.comps.length) return;
  const remap = await mergeLibraryInteractive(p.library || {});
  if (remap === null) return;
  remapCirc(frag, remap);
  if (editing && frag.comps.some(c => c.type === 'CUSTOM' && (c.def === editing.defId || containsDef(c.def, editing.defId)))) { toast('Ein Baustein kann sich nicht selbst enthalten.'); return; }
  let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
  frag.comps.forEach(c => { const b = boxOf(c); x1 = Math.min(x1, b.x1); y1 = Math.min(y1, b.y1); x2 = Math.max(x2, b.x2); y2 = Math.max(y2, b.y2); });
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  let dx, dy;
  if (pos) { dx = pos.dx; dy = pos.dy; }
  else if (lastPointerMouse && mouseInCanvas && mouseWorld) { dx = snap10(mouseWorld.x - cx); dy = snap10(mouseWorld.y - cy); }
  else {
    const r = svgEl.getBoundingClientRect(), a = toWorld(r.left, r.top), b = toWorld(r.right, r.bottom);
    if (cx > a.x && cx < b.x && cy > a.y && cy < b.y && circuit.comps.length) { pasteCount++; dx = dy = 30 * pasteCount; }
    else { dx = snap10((a.x + b.x) / 2 - cx); dy = snap10((a.y + b.y) / 2 - cy); }
  }
  pushUndo();
  const idMap = new Map(), wMap = new Map(), ids = [];
  for (const c of frag.comps) {
    const m = clone(c); m.id = uid(); m.x = c.x + dx; m.y = c.y + dy;
    if (IO_TYPES.includes(m.type) && circuit.comps.some(k => k.label === m.label)) m.label = nextLabel(m.type);
    idMap.set(c.id, m.id); ids.push(m.id); circuit.comps.push(m);
  }
  frag.wires.forEach(w => { if (idMap.has(w.from.c) && idMap.has(w.to.c)) wMap.set(w.id, uid()); });
  for (const w of frag.wires) {
    if (!wMap.has(w.id)) continue;
    const nw = {id: wMap.get(w.id), from: {c: idMap.get(w.from.c), p: w.from.p}, to: {c: idMap.get(w.to.c), p: w.to.p}};
    if (w.via) nw.via = w.via.map(q => ({x: q.x + dx, y: q.y + dy}));
    if (w.tap && wMap.has(w.tap.wire)) nw.tap = {wire: wMap.get(w.tap.wire), x: w.tap.x + dx, y: w.tap.y + dy};
    circuit.wires.push(nw);
  }
  setSel(ids);
  pendingPin = null;
  buildPalette(); rebuild();
}
function duplicateSelection() {
  const f = makeFragment(selIds()); if (!f) return;
  pasteFragment(f, {dx: 30, dy: 30});
}
const looksLikePayload = t => typeof t === 'string' && t.length < 5e6 && (t.includes('"app":"logiksim"') || t.includes('"format":"logikwerk"'));
async function importText(text) {
  if (looksLikePayload(text)) return importSafely(JSON.parse(text));
  const m = (text || '').match(/LS[01]\.[A-Za-z0-9_-]+/);
  if (m) return importSafely(await decodeCode(m[0]));
  throw new Error('Unbekannter Inhalt.');
}
async function pasteButton() {
  if (clipText && !clipSynced) { importText(clipText); return; }
  try {
    const t = await navigator.clipboard.readText();
    if (looksLikePayload(t) || /LS[01]\./.test(t)) { await importText(t); return; }
  } catch (e) {}
  if (clipText) { importText(clipText); return; }
  pasteCode();
}

/* =========================================================================
   Eigene Bausteine (Bibliothek)
   ========================================================================= */
function ioSort(list) {
  const v = (settings.defRot & 1) === 1;
  return list.slice().sort((a, b) => v ? (a.x - b.x) || (a.y - b.y) : (a.y - b.y) || (a.x - b.x));
}
function containsDef(defId, target, seen = new Set()) {
  const d = library[defId]; if (!d || seen.has(defId)) return false; seen.add(defId);
  return d.circuit.comps.some(c => c.type === 'CUSTOM' && (c.def === target || containsDef(c.def, target, seen)));
}
function collectDeps(circ, set) {
  for (const c of circ.comps) if (c.type === 'CUSTOM' && library[c.def] && !set.has(c.def)) { set.add(c.def); collectDeps(library[c.def].circuit, set); }
  return set;
}
function usedIn(defId) {
  const where = [];
  const topCirc = editing ? editing.stash.circuit : circuit;
  if (topCirc.comps.some(c => c.def === defId)) where.push('Arbeitsfläche');
  if (editing && circuit.comps.some(c => c.def === defId)) where.push('gerade bearbeiteter Baustein');
  for (const id in library) if (id !== defId && library[id].circuit.comps.some(c => c.def === defId)) where.push('Baustein „' + library[id].name + '“');
  return where;
}
/* Reihenfolge der Anschlüsse beim Bearbeiten: bisherige bleibt, neue werden nach Lage angehängt */
function syncOrder() {
  const o = editing.order;
  for (const [k, t] of [['ins', 'SWITCH'], ['outs', 'LED']]) {
    const present = circuit.comps.filter(c => c.type === t), ids = new Set(present.map(c => c.id));
    const list = (o[k] || []).filter((id, i, a) => ids.has(id) && a.indexOf(id) === i), have = new Set(list);
    ioSort(present.filter(c => !have.has(c.id))).forEach(c => list.push(c.id));
    o[k] = list;
  }
}
function chipIO(circ, order) {
  const get = id => getComp(id, circ);
  const ins = order ? order.ins.map(get).filter(Boolean) : ioSort(circ.comps.filter(c => c.type === 'SWITCH'));
  const outs = order ? order.outs.map(get).filter(Boolean) : ioSort(circ.comps.filter(c => c.type === 'LED'));
  return {
    inputs: ins.map((c, i) => ({id: c.id, name: (c.label || 'E' + (i + 1)).slice(0, 8)})),
    outputs: outs.map((c, i) => ({id: c.id, name: (c.label || 'A' + (i + 1)).slice(0, 8)})),
  };
}
function sanitizeAll() {
  for (const id in library) sanitizeCircuit(library[id].circuit);
  if (editing) sanitizeCircuit(editing.stash.circuit);
}
function remapCirc(circ, remap) { for (const c of circ.comps) if (c.type === 'CUSTOM' && remap[c.def]) c.def = remap[c.def]; return circ; }
function uniqueChipName(name, lib) {
  let n = name, i = 2;
  while (Object.values(lib).some(d => d.name === n)) n = name + ' (' + (i++) + ')';
  return n;
}
function hasDefCycle(lib) {
  const state = {};
  const dfs = k => {
    state[k] = 1;
    for (const c of lib[k].circuit.comps) {
      if (c.type !== 'CUSTOM' || !lib[c.def]) continue;
      if (state[c.def] === 1) return true;
      if (!state[c.def] && dfs(c.def)) return true;
    }
    state[k] = 2; return false;
  };
  return Object.keys(lib).some(k => !state[k] && dfs(k));
}

/* ---------- Markierung (oder ganze Fläche) -> eigener Baustein ----------
   Anschlüsse: markierte Schalter -> Eingänge, markierte LEDs -> Ausgänge,
   Leitungen über den Rand der Markierung -> ebenfalls Anschlüsse. */
function analyzeSelection(ids) {
  const sel = new Set(ids), byId = new Map(circuit.comps.map(c => [c.id, c]));
  const T = id => byId.get(id)?.type;
  const core = new Set(ids.filter(id => byId.has(id) && T(id) !== 'SWITCH' && T(id) !== 'LED'));
  const selIn = id => sel.has(id) && T(id) === 'SWITCH', selOut = id => sel.has(id) && T(id) === 'LED';
  const ins = [], outs = [];
  for (const c of circuit.comps)
    if (selIn(c.id) && circuit.wires.some(w => w.from.c === c.id && (core.has(w.to.c) || selOut(w.to.c))))
      ins.push({kind: 'node', comp: c, label: c.label || '', x: c.x, y: c.y});
  const ext = new Map();
  for (const w of circuit.wires) {
    if (!core.has(w.to.c) || core.has(w.from.c) || selIn(w.from.c)) continue;
    const key = w.from.c + ':' + w.from.p, src = byId.get(w.from.c), tp = pinPos(byId.get(w.to.c), 'i', w.to.p) || {x: 0, y: 0};
    if (!ext.has(key)) ext.set(key, {kind: 'ext', src: w.from, targets: [], label: src && src.type === 'SWITCH' ? src.label || '' : '', x: tp.x, y: tp.y});
    const e = ext.get(key); e.targets.push(w.to); e.x = Math.min(e.x, tp.x); e.y = Math.min(e.y, tp.y);
  }
  ins.push(...ext.values());
  const outBySrc = new Map();
  for (const c of circuit.comps) {
    if (!selOut(c.id)) continue;
    const w = circuit.wires.find(x => x.to.c === c.id);
    if (!w || !(core.has(w.from.c) || selIn(w.from.c))) continue;
    const p = {kind: 'node', comp: c, label: c.label || '', x: c.x, y: c.y, src: w.from, ext: []};
    outs.push(p);
    const key = w.from.c + ':' + w.from.p;
    if (core.has(w.from.c) && !outBySrc.has(key)) outBySrc.set(key, p);
  }
  for (const w of circuit.wires) {
    if (!core.has(w.from.c) || core.has(w.to.c) || selOut(w.to.c)) continue;
    const key = w.from.c + ':' + w.from.p;
    if (!outBySrc.has(key)) {
      const sp = pinPos(byId.get(w.from.c), 'o', w.from.p) || {x: 0, y: 0};
      const p = {kind: 'ext', src: w.from, ext: [], label: '', x: sp.x, y: sp.y};
      outs.push(p); outBySrc.set(key, p);
    }
    outBySrc.get(key).ext.push(w.to);
  }
  const v = (settings.defRot & 1) === 1;
  const order = (a, b) => v ? (a.x - b.x) || (a.y - b.y) : (a.y - b.y) || (a.x - b.x);
  ins.sort(order); outs.sort(order);
  const fill = (list, cands, prefix) => {
    const used = new Set();
    list.forEach(p => { p.label = String(p.label).slice(0, 8); if (p.label && used.has(p.label)) p.label = ''; if (p.label) used.add(p.label); });
    list.forEach(p => { if (p.label) return; let l = cands.find(x => !used.has(x)); for (let i = 2; !l; i++) if (!used.has(prefix + i)) l = prefix + i; p.label = l; used.add(l); });
  };
  fill(ins, 'ABCDEFGHIJKLMNOP'.split(''), 'E');
  fill(outs, ['Y', 'Z', 'X', 'W', 'V', 'U'], 'Q');
  return {core, ins, outs};
}
function buildComponent(an, name, color, replace) {
  const byId = new Map(circuit.comps.map(c => [c.id, c]));
  const defId = uid(), dr = settings.defRot, d = DIRS[dr];
  let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
  an.core.forEach(id => { const b = boxOf(byId.get(id)); x1 = Math.min(x1, b.x1); y1 = Math.min(y1, b.y1); x2 = Math.max(x2, b.x2); y2 = Math.max(y2, b.y2); });
  const comps = [], idMap = new Map();
  an.core.forEach(id => { const m = clone(byId.get(id)); m.id = uid(); idMap.set(id, m.id); comps.push(m); });
  const placeRow = (list, type, upstream) => {
    let lastEnd = -Infinity;
    for (const p of list) {
      let pn;
      if (p.kind === 'node') { pn = clone(p.comp); pn.id = uid(); idMap.set(p.comp.id, pn.id); }
      else {
        pn = {id: uid(), type, label: '', rot: dr, props: defaultProps(type), x: 0, y: 0};
        const g = geom(pn), side = upstream ? -1 : 1;   // -1: entgegen der Signalrichtung
        if (d.y) {
          const x = Math.max(snap10(p.x - g.w / 2), lastEnd + 20); lastEnd = x + g.w; pn.x = x;
          pn.y = (d.y * side < 0) ? snap10(y1 - 60 - g.h) : snap10(y2 + 60);
        } else {
          const y = Math.max(snap10(p.y - g.h / 2), lastEnd + 20); lastEnd = y + g.h; pn.y = y;
          pn.x = (d.x * side < 0) ? snap10(x1 - 80 - g.w) : snap10(x2 + 80);
        }
      }
      pn.label = p.label; p.inner = pn.id; comps.push(pn);
    }
  };
  placeRow(an.ins, 'SWITCH', true);
  placeRow(an.outs, 'LED', false);
  const wires = [], wMap = new Map();
  for (const w of circuit.wires) if (idMap.has(w.from.c) && idMap.has(w.to.c)) wMap.set(w.id, uid());
  for (const w of circuit.wires) {
    if (!wMap.has(w.id)) continue;
    const nw = {id: wMap.get(w.id), from: {c: idMap.get(w.from.c), p: w.from.p}, to: {c: idMap.get(w.to.c), p: w.to.p}};
    if (w.via) nw.via = clone(w.via);
    if (w.tap && wMap.has(w.tap.wire)) nw.tap = {wire: wMap.get(w.tap.wire), x: w.tap.x, y: w.tap.y};
    wires.push(nw);
  }
  for (const p of an.ins) if (p.kind === 'ext') for (const t of p.targets) wires.push({id: uid(), from: {c: p.inner, p: 0}, to: {c: idMap.get(t.c), p: t.p}});
  for (const p of an.outs) if (p.kind === 'ext') wires.push({id: uid(), from: {c: idMap.get(p.src.c), p: p.src.p}, to: {c: p.inner, p: 0}});
  const def = {id: defId, name, color, inputs: an.ins.map(p => ({id: p.inner, name: p.label})), outputs: an.outs.map(p => ({id: p.inner, name: p.label})),
               circuit: {comps, wires}, modified: Date.now()};
  library[defId] = def;
  if (replace) {
    pushUndo();
    const portIn = new Set(an.ins.filter(p => p.kind === 'node').map(p => p.comp.id));
    const portOut = new Set(an.outs.filter(p => p.kind === 'node').map(p => p.comp.id));
    circuit.comps = circuit.comps.filter(c => !an.core.has(c.id));
    circuit.wires = circuit.wires.filter(w => !an.core.has(w.from.c) && !an.core.has(w.to.c) && !(portIn.has(w.from.c) && portOut.has(w.to.c)));
    const inst = {id: uid(), type: 'CUSTOM', def: defId, rot: dr, label: '', props: {}, x: 0, y: 0};
    const g = geom(inst); inst.x = snap10((x1 + x2) / 2 - g.w / 2); inst.y = snap10((y1 + y2) / 2 - g.h / 2);
    circuit.comps.push(inst);
    an.ins.forEach((p, i) => circuit.wires.push({id: uid(), from: p.kind === 'node' ? {c: p.comp.id, p: 0} : {c: p.src.c, p: p.src.p}, to: {c: inst.id, p: i}}));
    an.outs.forEach((p, j) => {
      if (p.kind === 'node') circuit.wires.push({id: uid(), from: {c: inst.id, p: j}, to: {c: p.comp.id, p: 0}});
      for (const t of p.ext) circuit.wires.push({id: uid(), from: {c: inst.id, p: j}, to: {c: t.c, p: t.p}});
    });
    setSel([inst.id]);
  }
  buildPalette(); rebuild();
  toast(`Baustein „${name}“ gespeichert – du findest ihn links unter „Eigene Bausteine“.`, 3500);
  tutorialCheck();
}

/* =========================================================================
   Speichern, Laden, Teilen
   ========================================================================= */
let persistT = null;
function persist() {
  if (!ready) return;
  clearTimeout(persistT);
  persistT = setTimeout(() => {
    try {
      saveState(JSON.stringify({v: 2, circuit, library, settings, tutorialDone,
        editing: editing ? {defId: editing.defId, order: editing.order, stash: {circuit: editing.stash.circuit, view: editing.stash.view}} : null}));
    } catch (e) { /* Speicher nicht verfügbar – egal */ }
  }, 300);
}
function restore(d) {
  try {
    if (!d) return false;
    const s = d.settings || {};
    settings.defRot = Number.isInteger(s.defRot) ? s.defRot & 3 : 1;
    const lib = {};
    for (const id in (d.library || {})) { try { lib[id] = normalizeDef(d.library[id], id); } catch (e) {} }
    library = lib;
    try { circuit = normalizeCircuit(d.circuit); } catch (e) {}
    tutorialDone = !!d.tutorialDone;
    if (d.editing && library[d.editing.defId] && d.editing.stash) {
      const def = library[d.editing.defId];
      editing = {defId: d.editing.defId, order: d.editing.order || {ins: def.inputs.map(p => p.id), outs: def.outputs.map(p => p.id)},
                 stash: {circuit: normalizeCircuit(d.editing.stash.circuit), view: d.editing.stash.view || {x: 80, y: 60, s: 1}, undo: [], redo: []}};
    }
    return true;
  } catch (e) { return false; }
}
/* Einlesen fremder/alter Daten: alles prüfen, alte Dateien (globale Ausrichtung) umrechnen */
function normalizeCircuit(c) {
  if (!c || !Array.isArray(c.comps) || !Array.isArray(c.wires)) throw new Error('Die Schaltung ist beschädigt oder hat ein falsches Format.');
  const legacy = c.orient === 'v' ? 1 : 0;
  const ids = new Set(), comps = [];
  for (const k of c.comps) {
    if (!k || typeof k.id !== 'string' || ids.has(k.id) || !ALL_TYPES.includes(k.type)) continue;
    if (k.type === 'CUSTOM' && typeof k.def !== 'string') continue;
    ids.add(k.id);
    const r = Number(k.rot);
    const m = {id: k.id, type: k.type, x: Number(k.x) || 0, y: Number(k.y) || 0,
               rot: k.rot !== undefined && k.rot !== null && Number.isFinite(r) ? ((Math.round(r) % 4) + 4) % 4 : legacy,
               label: String(k.label ?? '').slice(0, 8),
               props: Object.assign(defaultProps(k.type), k.props && typeof k.props === 'object' ? k.props : {})};
    const p = m.props;
    if (k.type === 'AND' || k.type === 'OR') p.n = clamp(Math.round(+p.n) || 2, 2, 8);
    if (k.type === 'NUMBER') p.bits = clamp(Math.round(+p.bits) || 4, 1, MAX_DISPLAY_BITS);
    if (k.type === 'CLOCK') p.freq = FREQS.includes(+p.freq) ? +p.freq : 1;
    if (k.type === 'LED') p.color = LED_COLORS[p.color] ? p.color : 'green';
    if (k.type === 'SWITCH') p.on = p.on ? 1 : 0;
    if (k.type === 'CUSTOM') m.def = k.def;
    comps.push(m);
  }
  const wires = [];
  const pt = q => q && Number.isFinite(+q.x) && Number.isFinite(+q.y);
  for (const w of c.wires) {
    if (!w || !w.from || !w.to || !ids.has(w.from.c) || !ids.has(w.to.c)) continue;
    const nw = {id: typeof w.id === 'string' && w.id ? w.id : uid(), from: {c: w.from.c, p: Math.max(0, Math.round(+w.from.p) || 0)}, to: {c: w.to.c, p: Math.max(0, Math.round(+w.to.p) || 0)}};
    if (Array.isArray(w.via)) { const via = w.via.slice(0, 200).filter(pt).map(q => ({x: +q.x, y: +q.y})); if (via.length) nw.via = via; }
    if (w.tap && typeof w.tap.wire === 'string' && pt(w.tap)) nw.tap = {wire: w.tap.wire, x: +w.tap.x, y: +w.tap.y};
    wires.push(nw);
  }
  return {comps, wires};
}
function normalizeDef(d, id) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.inputs) || !Array.isArray(d.outputs)) throw new Error('Ein Baustein ist beschädigt.');
  const port = (p, i, pre) => ({id: String(p && p.id), name: String((p && p.name) || pre + (i + 1)).slice(0, 8)});
  return {id, name: String(d.name || 'Baustein').slice(0, 24), color: /^#[0-9a-f]{6}$/i.test(d.color) ? d.color : CHIP_COLORS[0],
          inputs: d.inputs.map((p, i) => port(p, i, 'E')), outputs: d.outputs.map((p, i) => port(p, i, 'A')),
          circuit: normalizeCircuit(d.circuit), modified: Number(d.modified) || 0};
}
function canonDef(d) {
  try {
    const n = normalizeDef(clone(d), d.id);
    return JSON.stringify([n.name, n.inputs, n.outputs, n.circuit.comps.map(c => c.type === 'SWITCH' ? Object.assign({}, c, {props: {}}) : c), n.circuit.wires]);
  } catch (e) { return Math.random() + ''; }
}
function askConflict(names) {
  return new Promise(res => {
    let done = false; const fin = v => { if (!done) { done = true; res(v); } };
    modal({title: 'Bausteine schon vorhanden',
      body: `<p>Diese Bausteine gibt es bei dir schon, aber in einer anderen Fassung:</p><ul>${names}</ul><p class="note"><b>Ersetzen:</b> Deine Fassung wird überall durch die neue ersetzt. <b>Als Kopie behalten:</b> Die neue Fassung kommt zusätzlich in deine Bausteinleiste.</p>`,
      buttons: [{label: 'Abbrechen', action: () => fin(null)}, {label: 'Als Kopie behalten', action: () => fin('copy')}, {label: 'Ersetzen', primary: true, action: () => fin('replace')}],
      onDismiss: () => fin(null)});
  });
}
/* Bausteine übernehmen. Liefert eine Umbenennungstabelle alte -> neue ID (bei Kopien) oder null bei Abbruch. */
async function mergeLibraryInteractive(lib) {
  const incoming = {};
  for (const id in (lib || {})) incoming[id] = normalizeDef(lib[id], id);
  for (const id in incoming) for (const c of incoming[id].circuit.comps)
    if (c.type === 'CUSTOM' && !incoming[c.def] && !library[c.def]) throw new Error(`Im Baustein „${incoming[id].name}“ fehlt ein verwendeter Unter-Baustein.`);
  const conflicts = Object.keys(incoming).filter(id => library[id] && canonDef(library[id]) !== canonDef(incoming[id]));
  let mode = 'replace';
  if (conflicts.length) {
    mode = await askConflict(conflicts.map(id => `<li>${esc(incoming[id].name)}</li>`).join(''));
    if (!mode) return null;
  }
  const remap = {};
  if (mode === 'copy') conflicts.forEach(id => remap[id] = uid());
  const next = Object.assign({}, library);
  for (const id in incoming) {
    const d = incoming[id]; remapCirc(d.circuit, remap);
    if (remap[id]) { d.id = remap[id]; d.name = uniqueChipName(d.name, next); d.modified = Date.now(); next[d.id] = d; }
    else if (!next[id] || conflicts.includes(id)) next[id] = d;
  }
  if (hasDefCycle(next)) throw new Error('Die Bausteine würden sich gegenseitig enthalten.');
  library = next;
  sanitizeAll(); buildPalette();
  return remap;
}
function payloadCircuit() {
  const ids = collectDeps(circuit, new Set());
  const lib = {}; ids.forEach(id => lib[id] = library[id]);
  return {app: 'logiksim', v: 2, kind: 'circuit', circuit: clone(circuit), library: lib};
}
function payloadChip(defId) {
  const ids = collectDeps(library[defId].circuit, new Set([defId]));
  const lib = {}; ids.forEach(id => lib[id] = library[id]);
  return {app: 'logiksim', v: 2, kind: 'chip', root: defId, library: lib};
}
/* Dateien aus „Logikwerk“ (Version 2) übernehmen */
function fromLogikwerk(d) {
  if (d.version !== 2) throw new Error('Diese Logikwerk-Datei ist zu alt. Bitte in Logikwerk öffnen, neu speichern und dann hier laden.');
  const src = d.components && typeof d.components === 'object' ? d.components : {};
  const defs = {};
  Object.keys(src).forEach((k, i) => {
    const c = src[k]; if (!c || !Array.isArray(c.nodes)) return;
    const lbl = id => (c.nodes.find(n => n && n.id === id) || {}).label || '';
    const ports = c.ports || {};
    defs[k] = {id: k, name: String(c.name || 'Baustein').slice(0, 24), color: CHIP_COLORS[i % CHIP_COLORS.length],
      inputs: (ports.ins || []).map((id, j) => ({id: String(id), name: String(lbl(id) || 'E' + (j + 1)).slice(0, 8)})),
      outputs: (ports.outs || []).map((id, j) => ({id: String(id), name: String(lbl(id) || 'A' + (j + 1)).slice(0, 8)})),
      modified: Number(c.mod) || Date.now(), circuit: {comps: [], wires: []}};
  });
  const tmp = Object.assign({}, library, defs);
  const conv = c => {
    const comps = [], byId = new Map();
    for (const n of (c && c.nodes) || []) {
      if (!n) continue;
      const type = {IN: 'SWITCH', OUT: 'LED', AND: 'AND', OR: 'OR', NOT: 'NOT'}[n.type] || (defs[n.type] ? 'CUSTOM' : null);
      if (!type) continue;
      const k = {id: String(n.id), type, x: 0, y: 0, rot: ((Math.round(+n.rot || 0) % 4) + 4) % 4,
                 label: (type === 'SWITCH' || type === 'LED') ? String(n.label || '').slice(0, 8) : '', props: defaultProps(type)};
      if (type === 'CUSTOM') k.def = n.type;
      if (type === 'AND' || type === 'OR') k.props.n = clamp(Math.round(+n.nIn) || 2, 2, 8);
      if (type === 'SWITCH') k.props.on = n.val ? 1 : 0;
      const g = geom(k, tmp);
      k.x = snap10((+n.x || 0) - g.w / 2); k.y = snap10((+n.y || 0) - g.h / 2);
      comps.push(k); byId.set(k.id, k);
    }
    const wires = [];
    for (const w of (c && c.wires) || []) {
      if (!w || !w.from || !w.to) continue;
      const f = byId.get(w.from.nodeId), t = byId.get(w.to.nodeId);
      if (!f || !t) continue;
      const fp = f.type === 'CUSTOM' ? defs[f.def].outputs.findIndex(p => p.id === String(w.from.pin)) : 0;
      const tp = t.type === 'CUSTOM' ? defs[t.def].inputs.findIndex(p => p.id === String(w.to.pin)) : (Math.round(+w.to.pin) || 0);
      if (fp < 0 || tp < 0) continue;
      const nw = {id: String(w.id || uid()), from: {c: f.id, p: fp}, to: {c: t.id, p: tp}};
      if (w.tap && typeof w.tap.wire === 'string') nw.tap = {wire: w.tap.wire, x: +w.tap.x || 0, y: +w.tap.y || 0};
      wires.push(nw);
    }
    return {comps, wires};
  };
  for (const k in defs) defs[k].circuit = conv(src[k]);
  if (d.kind === 'project') return {app: 'logiksim', v: 2, kind: 'circuit', circuit: conv(d.main), library: defs};
  if (d.kind === 'component') return {app: 'logiksim', v: 2, kind: 'chip', root: d.root, library: defs};
  if (d.kind === 'fragment') { const f = conv({nodes: d.nodes, wires: d.wires}); return {app: 'logiksim', v: 2, kind: 'fragment', comps: f.comps, wires: f.wires, library: defs}; }
  throw new Error('Unbekannter Logikwerk-Dateityp.');
}
async function importPayload(p, origin) {
  if (p && p.format === 'logikwerk') p = fromLogikwerk(p);
  if (!p || p.app !== 'logiksim') throw new Error('Das ist keine Datei bzw. kein Code des Logiksimulators.');
  if (p.kind === 'fragment') { await pasteFragment(p); return 'fragment'; }
  if (p.kind === 'chip') {
    if (!p.library || !p.library[p.root]) throw new Error('Die Datei enthält keinen Baustein.');
    const remap = await mergeLibraryInteractive(p.library);
    if (remap === null) return null;
    const id = remap[p.root] || p.root;
    rebuild();
    toast(`Baustein „${library[id]?.name || '?'}“ ist jetzt in deiner Bausteinleiste.`);
    return 'chip';
  }
  if (p.kind === 'circuit') {
    if (editing) { toast('Bitte zuerst die Baustein-Bearbeitung beenden.'); return null; }
    const circ = normalizeCircuit(p.circuit);
    const go = async () => {
      try {
        const remap = await mergeLibraryInteractive(p.library || {});
        if (remap === null) return;
        remapCirc(circ, remap);
        pushUndo();
        circuit = circ; selection = null; pendingPin = null;
        buildPalette(); rebuild(); fitView();
        toast(origin === 'link' ? 'Schaltung aus dem Link geladen.' : 'Schaltung geladen.');
      } catch (e) { showError(e); }
    };
    if (circuit.comps.length) confirmBox('Schaltung laden?', 'Die aktuelle Schaltung auf der Arbeitsfläche wird ersetzt. (Mit „Rückgängig“ kommst du zurück.)', 'Laden', go);
    else await go();
    return 'circuit';
  }
  throw new Error('Unbekannter Inhalt.');
}
function showError(e) { modal({title: 'Das hat nicht geklappt', body: `<p>${esc((e && e.message) || 'Die Datei ist beschädigt oder hat ein falsches Format.')}</p>`, buttons: [{label: 'OK', primary: true}]}); }
async function importSafely(p, origin) { try { return await importPayload(p, origin); } catch (e) { showError(e); return null; } }
/* Als veröffentlichtes Claude-Artefakt laufen Downloads über die Plattform (mit Rückfrage);
   offline, in Moodle oder auf einer Website über einen normalen Download-Link. */
const inArtifact = () => !!(window.claude && typeof window.claude.use === 'function');
let dlCap;
async function hostDownloads() {
  if (!inArtifact()) return null;
  if (dlCap === undefined) { try { dlCap = await window.claude.use('downloads'); } catch (e) { dlCap = null; } }
  return dlCap;
}
async function downloadBlob(name, blob) {
  const dl = await hostDownloads();
  if (dl) {
    try { await dl.save({filename: name, data: blob}); }
    catch (e) { if (e && e.code !== 'declined') toast('Speichern ist hier nicht möglich. Öffne den Simulator als eigene Datei im Browser.', 4000); }
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function downloadText(name, text, mime = 'application/json') { downloadBlob(name, new Blob([text], {type: mime})); }
function safeName(s) { return (s || 'schaltung').replace(/[^a-z0-9äöüß_-]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'schaltung'; }

/* Teil-Code: komprimiertes JSON in Base64url */
function b64u(bytes) { let s = ''; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function unb64u(str) { str = str.replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '='; const s = atob(str); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; }
async function streamBytes(bytes, stream) { const r = new Blob([bytes]).stream().pipeThrough(stream); return new Uint8Array(await new Response(r).arrayBuffer()); }
async function encodeCode(obj) {
  const raw = new TextEncoder().encode(JSON.stringify(obj));
  if (typeof CompressionStream !== 'undefined') {
    try { return 'LS1.' + b64u(await streamBytes(raw, new CompressionStream('deflate-raw'))); } catch (e) {}
  }
  return 'LS0.' + b64u(raw);
}
async function decodeCode(code) {
  code = (code || '').trim();
  const m = code.match(/LS([01])\.([A-Za-z0-9_-]+)/);
  if (!m) throw new Error('Der Code ist ungültig oder unvollständig.');
  let bytes = unb64u(m[2]);
  if (m[1] === '1') {
    if (typeof DecompressionStream === 'undefined') throw new Error('Dieser Browser ist zu alt, um den Code zu lesen.');
    bytes = await streamBytes(bytes, new DecompressionStream('deflate-raw'));
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}
function canLink() { return false; }
function linkFor(code) { return location.href.split('#')[0] + '#code=' + code; }
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {}
  try { const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (e) { return false; }
}

/* ---------- Bildexport (SVG / PNG) ---------- */
function exportCss(mono) {
  const z = mono ? COL.ink : COL.zero, f = 'font-family:system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;';
  return `.body{fill:#fff;stroke:#1e293b;stroke-width:2}
.sym{${f}font-weight:700;font-size:19px;fill:#1e293b;text-anchor:middle;dominant-baseline:central}
.lead{stroke-width:2.5;stroke-linecap:round}
.s0{stroke:${z}}.s1{stroke:${COL.one}}.sx{stroke:${COL.osc}}
.wire{fill:none;stroke-width:${mono ? 2.4 : 3};stroke-linejoin:round;stroke-linecap:round}
.jn{stroke:none}.jn.s0{fill:${z}}.jn.s1{fill:${COL.one}}.jn.sx{fill:${COL.osc}}
.pin{fill:#fff;stroke:#334155;stroke-width:1.6}.pin.p1{fill:${COL.one};stroke:${COL.one}}.pin.px{fill:${COL.osc};stroke:${COL.osc}}
.lbl{${f}font-size:13.5px;font-weight:700;fill:#334155}
.plbl{${f}font-size:10.5px;font-weight:600;fill:#334155}
.cname{${f}font-size:14px;font-weight:700;fill:#1e293b;text-anchor:middle;dominant-baseline:central}`;
}
function buildExportSvg(mono, bg) {
  const keepSel = selection, keepPend = pendingPin;
  selection = null; pendingPin = null; exportMono = mono;
  let out;
  try {
    const {s, routes} = sceneMarkup(true);
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    const grow = (a, b, c, d) => { x1 = Math.min(x1, a); y1 = Math.min(y1, b); x2 = Math.max(x2, c); y2 = Math.max(y2, d); };
    for (const c of circuit.comps) {
      const b = boxOf(c); grow(b.x1, b.y1, b.x2, b.y2);
      if (c.label && IO_TYPES.includes(c.type)) { const L = c.label.length * 9 + 14; grow(b.x1 - L, b.y1 - 22, b.x2 + L, b.y2 + 22); }
    }
    for (const [, C] of routes) for (const p of C) grow(p.x, p.y, p.x, p.y);
    const m = 16; x1 = Math.floor(x1 - m); y1 = Math.floor(y1 - m); x2 = Math.ceil(x2 + m); y2 = Math.ceil(y2 + m);
    const w = x2 - x1, h = y2 - y1;
    out = {w, h, svg: `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x1} ${y1} ${w} ${h}" width="${w}" height="${h}"><style>${exportCss(mono)}</style>${bg ? `<rect x="${x1}" y="${y1}" width="${w}" height="${h}" fill="#fff"/>` : ''}${s}</svg>`};
  } finally { selection = keepSel; pendingPin = keepPend; exportMono = false; }
  return out;
}
async function svgToPngBlob(svg, w, h, scale) {
  const url = URL.createObjectURL(new Blob([svg], {type: 'image/svg+xml'}));
  try {
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('Das Bild konnte nicht erzeugt werden.')); img.src = url; });
    const cv = document.createElement('canvas');
    cv.width = Math.ceil(w * scale); cv.height = Math.ceil(h * scale);
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    return await new Promise(res => cv.toBlob(res, 'image/png'));
  } finally { URL.revokeObjectURL(url); }
}
function exportDialog() {
  if (!circuit.comps.length) { toast('Die Arbeitsfläche ist leer.'); return; }
  const base = editing ? 'baustein-' + safeName(library[editing.defId]?.name) : 'schaltung';
  const canClip = !!(window.ClipboardItem && navigator.clipboard && navigator.clipboard.write);
  const read = back => ({
    fmt: back.querySelector('input[name=fmt]:checked').value,
    mono: back.querySelector('input[name=look]:checked').value === 'mono',
    bg: back.querySelector('#xbg').checked,
    scale: +back.querySelector('#xscale').value,
    name: safeName(back.querySelector('#xname').value),
  });
  const run = async (o, toClipboard) => {
    try {
      const {svg, w, h} = buildExportSvg(o.mono, o.bg);
      if (o.fmt === 'svg' && !toClipboard) { downloadText(o.name + '.svg', svg, 'image/svg+xml'); return; }
      const blob = await svgToPngBlob(svg, w, h, o.scale);
      if (toClipboard) { await navigator.clipboard.write([new ClipboardItem({'image/png': blob})]); toast('Bild in die Zwischenablage kopiert.'); }
      else downloadBlob(o.name + '.png', blob);
    } catch (e) { showError(e); }
  };
  modal({
    title: 'Als Bild exportieren',
    body: `<div class="field"><label>Format</label><div class="opts">
        <label><input type="radio" name="fmt" value="svg" checked> SVG – Vektorgrafik, beliebig skalierbar (z. B. für LaTeX, Word, Inkscape)</label>
        <label><input type="radio" name="fmt" value="png"> PNG – Pixelbild (z. B. für Moodle, Präsentationen)</label></div></div>
      <div class="field"><label>Darstellung</label><div class="opts">
        <label><input type="radio" name="look" value="color" checked> Farbig mit den aktuellen Signalwerten</label>
        <label><input type="radio" name="look" value="mono"> Neutral ohne Signalwerte (für Arbeitsblätter)</label></div></div>
      <div class="field"><label>Weitere Einstellungen</label><div class="opts">
        <label><input type="checkbox" id="xbg" checked> weißer Hintergrund (sonst durchsichtig)</label>
        <label>PNG-Auflösung <select id="xscale"><option value="2">2-fach</option><option value="3" selected>3-fach</option><option value="4">4-fach</option></select></label></div></div>
      <div class="field"><label>Dateiname</label><input type="text" id="xname" value="${esc(base)}"></div>`,
    buttons: [
      ...(canClip ? [{label: 'Als PNG kopieren', action: back => { run(Object.assign(read(back), {fmt: 'png'}), true); }}] : []),
      {label: 'Exportieren', primary: true, action: back => { run(read(back), false); }},
    ],
  });
}

/* ---------- Datei speichern / öffnen ---------- */
const canPick = () => typeof window.showSaveFilePicker === 'function';
async function saveFile(forceAs) {
  if (editing) { toast('Bitte zuerst die Baustein-Bearbeitung beenden (oben „Änderungen übernehmen“).'); return; }
  const text = JSON.stringify(payloadCircuit());
  if (canPick()) {
    try {
      if (!fileHandle || forceAs) fileHandle = await window.showSaveFilePicker({suggestedName: 'schaltung.json', types: [{description: 'Logiksimulator-Datei', accept: {'application/json': ['.json']}}]});
      const w = await fileHandle.createWritable(); await w.write(text); await w.close();
      toast('Gespeichert: ' + fileHandle.name);
      return;
    } catch (e) { if (e && e.name === 'AbortError') return; fileHandle = null; }
  }
  modal({
    title: 'Schaltung speichern',
    body: `<div class="field"><label>Dateiname</label><input type="text" id="fname" value="schaltung"></div><p class="note">Die Datei enthält auch alle eigenen Bausteine, die in der Schaltung verwendet werden. Du kannst sie in Moodle hochladen oder weitergeben und später über <b>Datei → Datei öffnen</b> wieder laden.</p>`,
    buttons: [{label: 'Abbrechen'}, {label: 'Speichern', primary: true, action: back => { downloadText(safeName(back.querySelector('#fname').value) + '.json', text); }}],
  });
}
async function openFile() {
  if (typeof window.showOpenFilePicker === 'function') {
    try {
      const [h] = await window.showOpenFilePicker({types: [{description: 'Logiksimulator-Datei', accept: {'application/json': ['.json']}}]});
      const kind = await readFileText(await h.getFile());
      if (kind === 'circuit') fileHandle = h;
      return;
    } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  $('#fileIn').click();
}
async function readFileText(f) {
  let p;
  try { p = JSON.parse(await f.text()); } catch (e) { showError(new Error('Die Datei ist beschädigt oder keine Logiksimulator-Datei.')); return null; }
  return importSafely(p, 'file');
}

/* =========================================================================
   Wertetabelle
   ========================================================================= */
let tt = {open: false, dirty: true, data: null};
const TT_RH = 28;
function ttMarkDirty() { tt.dirty = true; if (tt.open) { clearTimeout(tt.t); tt.t = setTimeout(computeTable, 250); } }
function hasCycle() {
  const n = net.type.length, state = new Uint8Array(n);
  for (let s = 0; s < n; s++) {
    if (state[s]) continue;
    const stack = [[s, 0]]; state[s] = 1;
    while (stack.length) {
      const top = stack[stack.length - 1], [u, i] = top;
      if (i < net.fan[u].length) {
        top[1]++;
        const w = net.fan[u][i];
        if (state[w] === 1) return true;
        if (!state[w]) { state[w] = 1; stack.push([w, 0]); }
      } else { state[u] = 2; stack.pop(); }
    }
  }
  return false;
}
function ttColumns() {
  const ins = ioSort(circuit.comps.filter(c => c.type === 'SWITCH' || c.type === 'CLOCK'));
  const outs = ioSort(circuit.comps.filter(c => c.type === 'LED' || c.type === 'NUMBER'));
  return {ins, outs};
}
function computeTable() {
  tt.dirty = false;
  const {ins, outs} = ttColumns();
  const info = $('#ttInfo');
  info.classList.remove('warn');
  if (!ins.length || !outs.length) {
    tt.data = null;
    info.textContent = 'Für eine Wertetabelle brauchst du mindestens einen Schalter (Eingang) und eine LED oder Zahlenanzeige (Ausgang).';
    renderTable(); return;
  }
  if (ins.length > 16) {
    tt.data = null; info.classList.add('warn');
    info.textContent = `Die Schaltung hat ${ins.length} Eingänge. Die Wertetabelle ist auf höchstens 16 Eingänge begrenzt.`;
    renderTable(); return;
  }
  settle(500000);
  const srcNodes = ins.map(c => net.outMap[c.id][0]);
  const outSrc = outs.map(c => c.type === 'LED' ? [net.inSrc[c.id]?.[0] ?? -1] : range(c.props.bits || 4).map(i => net.inSrc[c.id]?.[i] ?? -1));
  const outW = outs.map(c => c.type === 'LED' ? [1] : range(c.props.bits || 4).map(i => 2 ** ((c.props.bits || 4) - 1 - i)));
  const n = ins.length, rows = 1 << n, m = outs.length;
  const res = new Int32Array(rows * m), bad = new Uint8Array(rows);
  const snap = val.slice();
  for (let r = 0; r < rows; r++) {
    val.set(snap); queue = []; qHead = 0; inQ.fill(0);
    for (let k = 0; k < n; k++) {
      const bit = (r >> (n - 1 - k)) & 1, nd = srcNodes[k];
      if (val[nd] !== bit) { val[nd] = bit; enqueueFan(nd); }
    }
    if (settle(60000)) bad[r] = 1;
    for (let j = 0; j < m; j++) { let s = 0; outSrc[j].forEach((nd, i) => { if (nd >= 0 && val[nd]) s += outW[j][i]; }); res[r * m + j] = s; }
  }
  val.set(snap); queue = []; qHead = 0; inQ.fill(0);
  const cyc = hasCycle();
  tt.data = {ins: ins.map(c => ({id: c.id, label: c.label || '?', node: net.outMap[c.id][0]})), outs: outs.map(c => ({label: c.label || '?', num: c.type === 'NUMBER'})), rows, res, bad, cyc};
  const badCount = bad.reduce((a, b) => a + b, 0);
  let txt = `${n} Eingänge → ${rows.toLocaleString('de-DE')} Zeilen. Die gelb markierte Zeile zeigt den aktuellen Zustand.`;
  if (ins.some(c => c.type === 'CLOCK')) txt += ' Takte werden wie Eingänge behandelt.';
  if (cyc) { txt += ' Achtung: Die Schaltung hat Rückkopplungen (z. B. Flipflop). Die Ausgänge hängen dann auch vom gespeicherten Zustand ab – die Tabelle geht vom aktuellen Zustand aus.'; info.classList.add('warn'); }
  if (badCount) { txt += ` ${badCount} Zeile(n) sind instabil (Schaltung schwingt), markiert mit ~.`; info.classList.add('warn'); }
  info.textContent = txt;
  $('#bTtRecalc').style.display = cyc ? '' : 'none';
  renderTable();
}
function ttCurrentRow() {
  if (!tt.data) return -1;
  let r = 0; for (const c of tt.data.ins) r = (r << 1) | val[c.node]; return r;
}
function renderTable() {
  const head = $('#ttHead'), body = $('#ttBody');
  if (!tt.data) { head.innerHTML = ''; body.innerHTML = ''; body.style.height = '0px'; $('#bTtCsv').style.display = 'none'; return; }
  $('#bTtCsv').style.display = '';
  const d = tt.data, ni = d.ins.length;
  const cols = [...d.ins.map(() => '38px'), ...d.outs.map(o => o.num ? '62px' : '42px')].join(' ');
  const width = ni * 38 + d.outs.reduce((a, o) => a + (o.num ? 62 : 42), 0);
  const style = `grid-template-columns:${cols};width:${Math.max(width, 10)}px`;
  head.innerHTML = `<div class="ttrow tthead" style="${style}">${d.ins.map((c, i) => `<div class="ci${i === ni - 1 ? ' sepc' : ''}">${esc(c.label)}</div>`).join('')}${d.outs.map(o => `<div class="co">${esc(o.label)}</div>`).join('')}</div>`;
  body.style.height = d.rows * TT_RH + 'px';
  body.style.width = width + 'px';
  tt.style = style;
  ttPaint();
}
function ttPaint() {
  const d = tt.data; if (!d || !tt.open) return;
  const wrap = $('#ttWrap'), body = $('#ttBody');
  const top = Math.max(0, wrap.scrollTop - 34), hgt = wrap.clientHeight;
  const r0 = Math.max(0, Math.floor(top / TT_RH) - 5), r1 = Math.min(d.rows, Math.ceil((top + hgt) / TT_RH) + 5);
  const cur = ttCurrentRow(), ni = d.ins.length, no = d.outs.length;
  let s = '';
  for (let r = r0; r < r1; r++) {
    s += `<div class="ttrow${r === cur ? ' cur' : ''}" style="${tt.style};top:${r * TT_RH}px">`;
    for (let k = 0; k < ni; k++) { const b = (r >> (ni - 1 - k)) & 1; s += `<div class="ci v${b}${k === ni - 1 ? ' sepc' : ''}">${b}</div>`; }
    for (let j = 0; j < no; j++) {
      const v = d.res[r * no + j];
      s += `<div class="co ${d.outs[j].num ? '' : 'v' + (v ? 1 : 0)}">${v}${d.bad[r] ? '~' : ''}</div>`;
    }
    s += '</div>';
  }
  body.innerHTML = s;
  tt.lastCur = cur;
}
function ttScrollToCurrent() {
  const r = ttCurrentRow(); if (r < 0) return;
  const wrap = $('#ttWrap'), y = r * TT_RH + 34;
  if (y < wrap.scrollTop + 34 || y + TT_RH > wrap.scrollTop + wrap.clientHeight) wrap.scrollTop = y - wrap.clientHeight / 2;
}
function toggleTable(force) {
  tt.open = force ?? !tt.open;
  $('#tt').classList.toggle('open', tt.open);
  $('#bTable').classList.toggle('on', tt.open);
  if (tt.open) { computeTable(); ttScrollToCurrent(); ttPaint(); }
  tutorialCheck(); requestAnimationFrame(placeTut);
}
function ttCsv() {
  const d = tt.data; if (!d) return;
  const lines = [[...d.ins.map(c => c.label), ...d.outs.map(o => o.label)].join(';')];
  const ni = d.ins.length, no = d.outs.length;
  for (let r = 0; r < d.rows; r++) {
    const row = [];
    for (let k = 0; k < ni; k++) row.push((r >> (ni - 1 - k)) & 1);
    for (let j = 0; j < no; j++) row.push(d.res[r * no + j]);
    lines.push(row.join(';'));
  }
  downloadText('wertetabelle.csv', '﻿' + lines.join('\r\n'), 'text/csv');
}

/* =========================================================================
   Ansicht (Zoom / Verschieben)
   ========================================================================= */
function toWorld(cx, cy) { const r = $('#svg').getBoundingClientRect(); return {x: (cx - r.left - view.x) / view.s, y: (cy - r.top - view.y) / view.s}; }
function zoomAt(cx, cy, factor) {
  const r = $('#svg').getBoundingClientRect();
  const px = cx - r.left, py = cy - r.top, ns = clamp(view.s * factor, 0.3, 3);
  view.x = px - (px - view.x) * ns / view.s; view.y = py - (py - view.y) * ns / view.s; view.s = ns;
  scheduleRender();
}
function fitView() {
  const r = $('#svg').getBoundingClientRect();
  if (!circuit.comps.length) { view = {x: 80, y: 60, s: 1}; scheduleRender(); return; }
  let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
  for (const c of circuit.comps) { const b = boxOf(c); x1 = Math.min(x1, b.x1); y1 = Math.min(y1, b.y1); x2 = Math.max(x2, b.x2); y2 = Math.max(y2, b.y2); }
  x1 -= 60; y1 -= 50; x2 += 60; y2 += 60;
  const s = clamp(Math.min(r.width / (x2 - x1), (r.height - 70) / (y2 - y1)), 0.3, 1.6);
  view.s = s; view.x = (r.width - (x2 - x1) * s) / 2 - x1 * s; view.y = (r.height - 70 - (y2 - y1) * s) / 2 - y1 * s;
  scheduleRender();
}

/* =========================================================================
   Zeiger-Steuerung auf der Arbeitsfläche (Maus, Stift, Finger)
   Maus: Ziehen auf freier Fläche = Auswahlrahmen, rechte Taste/Leertaste = verschieben.
   Finger: Ziehen = verschieben, lange drücken (oder Rahmen-Knopf) = Auswahlrahmen.
   ========================================================================= */
const pointers = new Map();
let gesture = null, lastTap = {id: null, t: 0}, mouseInCanvas = false, lastPointerMouse = true, mouseWorld = null, spaceDown = false;
const svgEl = $('#svg');
function nearestPin(wp, wantKind, excludeKey) {
  let best = null, bd = 22 / view.s;
  for (const c of circuit.comps) {
    const g = geom(c);
    (wantKind !== 'o' ? g.ins : []).forEach((p, i) => { const d = Math.hypot(c.x + p.x - wp.x, c.y + p.y - wp.y); if (d < bd) { bd = d; best = {c: c.id, kind: 'i', p: i, key: c.id + ':i:' + i}; } });
    (wantKind !== 'i' ? g.outs : []).forEach((p, i) => { const d = Math.hypot(c.x + p.x - wp.x, c.y + p.y - wp.y); if (d < bd) { bd = d; best = {c: c.id, kind: 'o', p: i, key: c.id + ':o:' + i}; } });
  }
  if (best && best.key === excludeKey) return null;
  return best;
}
function previewRoute(pin, wp) {
  let a, d;
  if (pin.tap) {
    const T = tapPoint(pin.tap); if (!T) return null;
    a = {x: T.x, y: T.y}; d = T.horiz ? {x: 0, y: wp.y >= T.y ? 1 : -1} : {x: wp.x >= T.x ? 1 : -1, y: 0};
  } else {
    const c = getComp(pin.c); if (!c) return null;
    a = pinPos(c, pin.kind, pin.p); d = pinDir(c, pin.kind);
  }
  const a1 = {x: a.x + d.x * STUB, y: a.y + d.y * STUB};
  const m = d.x ? {x: wp.x, y: a1.y} : {x: a1.x, y: wp.y};
  return [[a.x, a.y], [a1.x, a1.y], [m.x, m.y], [wp.x, wp.y]];
}
function clearTransient() { pendingPin = null; preview = null; candPin = null; }
svgEl.addEventListener('pointerdown', e => {
  lastPointerMouse = e.pointerType === 'mouse';
  try { svgEl.setPointerCapture(e.pointerId); } catch (err) {}
  pointers.set(e.pointerId, {x: e.clientX, y: e.clientY});
  closeMenus();
  const ae = root.activeElement;
  if (ae && /^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName)) ae.blur();
  if (pointers.size === 2) {
    if (gesture && gesture.lp) clearTimeout(gesture.lp);
    if (gesture && (gesture.kind === 'move' || gesture.kind === 'seg') && gesture.moved) rebuild();
    const [p1, p2] = [...pointers.values()];
    gesture = {kind: 'pinch', d0: Math.hypot(p1.x - p2.x, p1.y - p2.y), c0: {x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2}, v0: {...view}};
    preview = null; candPin = null; selBox = null; scheduleRender();
    return;
  }
  if (pointers.size > 2) return;
  const t = e.target, wp = toWorld(e.clientX, e.clientY), start = {x: e.clientX, y: e.clientY}, mouse = e.pointerType === 'mouse';
  mouseWorld = wp;
  if (mouse && (e.button === 1 || e.button === 2 || spaceDown)) { gesture = {kind: 'pan', start, v0: {...view}, moved: false, right: true}; e.preventDefault(); return; }
  if (e.button > 0) { gesture = null; return; }
  const pinEl = t.closest && t.closest('[data-pin]'), segEl = t.closest && t.closest('[data-seg]');
  const compEl = t.closest && t.closest('[data-comp]'), wireEl = t.closest && t.closest('[data-wire]');
  const now = performance.now();
  if (pinEl) { gesture = {kind: 'wire', pin: parsePin(pinEl.dataset.pin), start, moved: false}; return; }
  if (segEl) {
    const w = findWire(segEl.dataset.wire), E = w && wireRoute(w);
    gesture = E ? {kind: 'seg', wire: w, E: cleanRoute(E), seg: +segEl.dataset.seg, w0: wp, start, moved: false} : null;
    return;
  }
  if (compEl) {
    const c = getComp(compEl.dataset.comp);
    if (!c) { gesture = null; return; }
    if (e.shiftKey) {
      const ids = selIds(); const i = ids.indexOf(c.id);
      if (i >= 0) ids.splice(i, 1); else ids.push(c.id);
      setSel(ids); clearTransient(); gesture = null; renderProps(); updateStatus(); scheduleRender(); return;
    }
    if (lastTap.id === c.id && now - lastTap.t < 400 && c.type === 'CUSTOM' && library[c.def] && !editing) { lastTap = {id: null, t: 0}; gesture = null; startEditDef(c.def); return; }
    lastTap = {id: c.id, t: now};
    const ids = selection && selection.kind === 'multi' && selection.ids.includes(c.id) ? selection.ids.slice() : [c.id];
    const comps = ids.map(id => getComp(id)).filter(Boolean), set = new Set(ids);
    const vias = circuit.wires.filter(w => (w.via || w.tap) && set.has(w.from.c) && set.has(w.to.c))
      .map(w => ({w, via: w.via ? clone(w.via) : null, tap: w.tap ? {x: w.tap.x, y: w.tap.y} : null}));
    gesture = {kind: 'move', hit: c, comps, origs: comps.map(k => ({x: k.x, y: k.y})), vias, start, w0: wp, moved: false};
    return;
  }
  if (wireEl) {
    const w = findWire(wireEl.dataset.wire);
    if (!w) { gesture = null; return; }
    if (pendingPin && pendingPin.kind === 'i' && !pendingPin.tap) { gesture = null; connectBranch(w, pendingPin, wp); updateStatus(); return; }
    if (lastTap.id === 'w:' + w.id && now - lastTap.t < 400) { lastTap = {id: null, t: 0}; gesture = null; startBranch(w, wp); return; }
    lastTap = {id: 'w:' + w.id, t: now};
    const wasSel = selection && selection.kind === 'wire' && selection.id === w.id;
    selection = {kind: 'wire', id: w.id, at: wp}; clearTransient();
    gesture = {kind: 'wiretap', start};
    if (mouse || wasSel) {
      const E = wireRoute(w);
      if (E) { const C = cleanRoute(E), ns = nearestSeg(C, wp); if (ns.seg >= 1 && ns.dist <= 10 / view.s + 2) gesture = {kind: 'seg', wire: w, E: C, seg: ns.seg, w0: wp, start, moved: false}; }
    }
    renderProps(); updateStatus(); scheduleRender();
    return;
  }
  // freie Fläche
  if (mouse || boxMode) { gesture = {kind: 'box', start, w0: wp, add: e.shiftKey, moved: false}; return; }
  gesture = {kind: 'pan', start, v0: {...view}, moved: false};
  const g = gesture;
  g.lp = setTimeout(() => {
    if (gesture !== g || g.moved) return;
    gesture = {kind: 'box', start, w0: wp, add: false, moved: true};
    selBox = {x1: wp.x, y1: wp.y, x2: wp.x, y2: wp.y};
    if (navigator.vibrate) try { navigator.vibrate(12); } catch (err) {}
    toast('Auswahlrahmen: jetzt ziehen');
    scheduleRender();
  }, 500);
});
svgEl.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse') { mouseWorld = toWorld(e.clientX, e.clientY); lastPointerMouse = true; }
  if (!pointers.has(e.pointerId)) {
    // Maus ohne gedrückte Taste: Vorschau für Antippen-Verbinden
    if (pendingPin && e.pointerType === 'mouse') { const wp = mouseWorld; preview = previewRoute(pendingPin, wp); const cp = nearestPin(wp, pendingPin.kind === 'o' ? 'i' : 'o'); candPin = cp ? cp.key : null; scheduleRender(); }
    return;
  }
  pointers.set(e.pointerId, {x: e.clientX, y: e.clientY});
  if (!gesture) return;
  const dist = Math.hypot(e.clientX - (gesture.start?.x ?? 0), e.clientY - (gesture.start?.y ?? 0));
  if (gesture.kind === 'pinch') {
    const [p1, p2] = [...pointers.values()];
    const d = Math.hypot(p1.x - p2.x, p1.y - p2.y), c = {x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2};
    const g = gesture, ns = clamp(g.v0.s * d / g.d0, 0.3, 3), r = svgEl.getBoundingClientRect();
    const wx = (g.c0.x - r.left - g.v0.x) / g.v0.s, wy = (g.c0.y - r.top - g.v0.y) / g.v0.s;
    view.s = ns; view.x = c.x - r.left - wx * ns; view.y = c.y - r.top - wy * ns;
    scheduleRender(); return;
  }
  const wp = toWorld(e.clientX, e.clientY);
  if (gesture.kind === 'wire') {
    if (dist > 6) gesture.moved = true;
    if (gesture.moved) {
      preview = previewRoute(gesture.pin, wp);
      const cp = nearestPin(wp, gesture.pin.kind === 'o' ? 'i' : 'o', gesture.pin.key);
      candPin = cp ? cp.key : null;
      scheduleRender();
    }
  } else if (gesture.kind === 'move') {
    if (!gesture.moved && dist > 5) { gesture.moved = true; pushUndo(); }
    if (gesture.moved) {
      const g = gesture, dx = wp.x - g.w0.x, dy = wp.y - g.w0.y;
      g.comps.forEach((k, i) => { k.x = snap10(g.origs[i].x + dx); k.y = snap10(g.origs[i].y + dy); });
      const sdx = g.comps[0].x - g.origs[0].x, sdy = g.comps[0].y - g.origs[0].y;
      g.vias.forEach(v => {
        if (v.via) v.w.via = v.via.map(q => ({x: q.x + sdx, y: q.y + sdy}));
        if (v.tap && v.w.tap) { v.w.tap.x = v.tap.x + sdx; v.w.tap.y = v.tap.y + sdy; }
      });
      scheduleRender();
    }
  } else if (gesture.kind === 'seg') {
    if (!gesture.moved && dist > 4) { gesture.moved = true; pushUndo(); }
    if (gesture.moved) { applySegDrag(gesture, wp.x - gesture.w0.x, wp.y - gesture.w0.y); scheduleRender(); }
  } else if (gesture.kind === 'pan') {
    if (dist > 4) { gesture.moved = true; clearTimeout(gesture.lp); }
    view.x = gesture.v0.x + e.clientX - gesture.start.x; view.y = gesture.v0.y + e.clientY - gesture.start.y;
    scheduleRender();
  } else if (gesture.kind === 'box') {
    if (dist > 4) gesture.moved = true;
    if (gesture.moved) { selBox = {x1: gesture.w0.x, y1: gesture.w0.y, x2: wp.x, y2: wp.y}; scheduleRender(); }
  }
});
function endPointer(e) {
  if (!pointers.has(e.pointerId)) return;
  pointers.delete(e.pointerId);
  const g = gesture;
  if (!g) return;
  if (g.kind === 'pinch') { gesture = pointers.size === 0 ? null : {kind: 'none'}; return; }
  if (pointers.size > 0) return;
  gesture = null;
  if (g.lp) clearTimeout(g.lp);
  const cancelled = e.type === 'pointercancel';
  const wp = toWorld(e.clientX, e.clientY);
  if (g.kind === 'wire') {
    preview = null; candPin = null;
    if (g.moved && !cancelled) {
      const target = nearestPin(wp, g.pin.kind === 'o' ? 'i' : 'o', g.pin.key);
      if (target) connect(g.pin, target);
      else if (g.pin.kind === 'i') {
        const el = root.elementFromPoint(e.clientX, e.clientY), we = el && el.closest && el.closest('[data-wire]'), w = we && findWire(we.dataset.wire);
        if (w) connectBranch(w, g.pin, wp);
      }
      pendingPin = null;
    } else if (!cancelled) {
      // Antippen: erst Anschluss wählen, dann zweiten antippen
      if (pendingPin && pendingPin.key === g.pin.key) pendingPin = null;
      else if (pendingPin && pendingPin.kind !== g.pin.kind) { connect(pendingPin, g.pin); pendingPin = null; }
      else { pendingPin = g.pin; selection = null; renderProps(); }
    }
    updateStatus(); scheduleRender();
  } else if (g.kind === 'move') {
    if (g.moved) rebuild();
    else if (!cancelled) {
      clearTransient();
      selection = {kind: 'comp', id: g.hit.id};
      if (g.hit.type === 'SWITCH') {
        g.hit.props.on = g.hit.props.on ? 0 : 1;
        setSource(net.outMap[g.hit.id]?.[0], g.hit.props.on);
        persist();
      }
      renderProps(); updateStatus(); scheduleRender();
    }
  } else if (g.kind === 'seg') {
    if (g.moved) rebuild();
  } else if (g.kind === 'pan') {
    if (!g.moved && !cancelled) {
      if (!g.right) selection = null;
      clearTransient(); renderProps(); updateStatus(); scheduleRender();
    }
  } else if (g.kind === 'box') {
    if (!cancelled && selBox && g.moved) {
      const x1 = Math.min(selBox.x1, selBox.x2), x2 = Math.max(selBox.x1, selBox.x2), y1 = Math.min(selBox.y1, selBox.y2), y2 = Math.max(selBox.y1, selBox.y2);
      const hit = circuit.comps.filter(c => { const b = boxOf(c), cx = (b.x1 + b.x2) / 2, cy = (b.y1 + b.y2) / 2; return cx >= x1 && cx <= x2 && cy >= y1 && cy <= y2; }).map(c => c.id);
      setSel(g.add ? selIds().concat(hit) : hit);
      clearTransient();
    } else if (!cancelled && !g.moved) { if (!g.add) selection = null; clearTransient(); }
    selBox = null; renderProps(); updateStatus(); scheduleRender();
  }
}
svgEl.addEventListener('pointerup', endPointer);
svgEl.addEventListener('pointercancel', endPointer);
svgEl.addEventListener('contextmenu', e => e.preventDefault());
svgEl.addEventListener('pointerenter', () => { mouseInCanvas = true; });
svgEl.addEventListener('pointerleave', () => { mouseInCanvas = false; });
svgEl.addEventListener('wheel', e => {
  e.preventDefault();
  if (e.ctrlKey || e.deltaMode !== 0 || Math.abs(e.deltaX) < 1) zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)));
  else { view.x -= e.deltaX; view.y -= e.deltaY; scheduleRender(); }
}, {passive: false});
host.addEventListener('gesturestart', e => e.preventDefault());
/* Dateien auf die Fläche ziehen */
$('#stage').addEventListener('dragover', e => e.preventDefault());
$('#stage').addEventListener('drop', e => { e.preventDefault(); const f = e.dataTransfer?.files?.[0]; if (f) readFileText(f); });

/* =========================================================================
   Bauteilleiste (Drag & Drop + Antippen)
   ========================================================================= */
function sampleComp(type, def, rot = settings.defRot) {
  const c = {id: '_ico', type, x: 0, y: 0, rot, label: '', props: defaultProps(type)};
  if (def) c.def = def;
  return c;
}
function buildPalette() {
  const pal = $('#palette');
  let s = '<div class="pal-h">Ein- und Ausgabe</div>';
  for (const t of ['SWITCH', 'LED', 'NUMBER', 'CLOCK']) s += palItem(t);
  s += '<div class="pal-h">Gatter</div>';
  for (const t of ['AND', 'OR', 'NOT']) s += palItem(t);
  s += '<div class="pal-h">Eigene Bausteine</div>';
  const defs = Object.values(library).sort((a, b) => a.name.localeCompare(b.name, 'de'));
  if (!defs.length) s += '<div class="pal-empty">Noch keine. Baue eine Schaltung mit Schaltern und LEDs und tippe oben auf <b>Baustein speichern</b>.</div>';
  for (const d of defs) {
    const dis = editing && (d.id === editing.defId || containsDef(d.id, editing.defId));
    s += `<div class="pal-item${dis ? ' disabled' : ''}" data-type="CUSTOM" data-def="${esc(d.id)}" title="${esc(d.name)}: ${d.inputs.length} Eingänge, ${d.outputs.length} Ausgänge">
      ${iconSvg(sampleComp('CUSTOM', d.id))}<div class="tx"><div class="t">${esc(d.name)}</div><div class="d">${d.inputs.map(p => esc(p.name)).join(', ') || '–'} → ${d.outputs.map(p => esc(p.name)).join(', ') || '–'}</div></div>
      <button class="more" data-more="${esc(d.id)}" title="Optionen">⋯</button></div>`;
  }
  pal.innerHTML = s;
}
function palItem(t) {
  return `<div class="pal-item" data-type="${t}" title="${esc(TYPES[t].name)} – ${esc(TYPES[t].desc)}">${iconSvg(sampleComp(t))}<div class="tx"><div class="t">${esc(TYPES[t].name)}</div><div class="d">${esc(TYPES[t].desc)}</div></div></div>`;
}
let pdrag = null;
function freeSpot(x0, y0, w, h) {
  const boxes = circuit.comps.map(boxOf), m = 20;
  const free = (x, y) => boxes.every(b => x + w + m <= b.x1 || x - m >= b.x2 || y + h + m <= b.y1 || y - m >= b.y2);
  for (let r = 0; r <= 600; r += 20) {
    for (let dx = -r; dx <= r; dx += 20) for (const dy of r ? [-r, r] : [0]) if (free(x0 + dx, y0 + dy)) return {x: x0 + dx, y: y0 + dy};
    for (let dy = -r + 20; dy <= r - 20; dy += 20) for (const dx of [-r, r]) if (free(x0 + dx, y0 + dy)) return {x: x0 + dx, y: y0 + dy};
  }
  return {x: x0, y: y0};
}
$('#palette').addEventListener('pointerdown', e => {
  const more = e.target.closest('[data-more]');
  if (more) return;
  const it = e.target.closest('.pal-item');
  if (!it || it.classList.contains('disabled')) return;
  pdrag = {type: it.dataset.type, def: it.dataset.def, x0: e.clientX, y0: e.clientY, id: e.pointerId, started: false, scrolling: false, mouse: e.pointerType === 'mouse', el: it, sc0: $('#palette').scrollTop};
  try { it.setPointerCapture(e.pointerId); } catch (err) {}
  // Langes Drücken startet das Ziehen ebenfalls (praktisch auf dem iPad)
  const pd = pdrag;
  pd.lp = setTimeout(() => { if (pdrag === pd && !pd.started && !pd.scrolling) startPalDrag(pd, pd.x0, pd.y0); }, 350);
});
function startPalDrag(pd, x, y) {
  pd.started = true; clearTimeout(pd.lp);
  const gh = $('#ghost');
  gh.innerHTML = iconSvg(sampleComp(pd.type, pd.def));
  gh.style.display = 'block';
  gh.style.left = (x - 35) + 'px'; gh.style.top = (y - 26) + 'px';
}
$('#palette').addEventListener('pointermove', e => {
  if (!pdrag || e.pointerId !== pdrag.id) return;
  const dx = e.clientX - pdrag.x0, dy = e.clientY - pdrag.y0;
  if (pdrag.scrolling) { $('#palette').scrollTop = pdrag.sc0 - dy; return; }
  if (!pdrag.started) {
    if ((pdrag.mouse && Math.hypot(dx, dy) > 4) || (dx > 10 && dx >= Math.abs(dy) * 0.6)) startPalDrag(pdrag, e.clientX, e.clientY);
    else if (!pdrag.mouse && Math.abs(dy) > 10) { pdrag.scrolling = true; clearTimeout(pdrag.lp); return; }
    else return;
  }
  const gh = $('#ghost');
  gh.style.left = (e.clientX - 35) + 'px'; gh.style.top = (e.clientY - 26) + 'px';
});
function palEnd(e) {
  if (!pdrag || e.pointerId !== pdrag.id) return;
  const p = pdrag; pdrag = null;
  clearTimeout(p.lp);
  $('#ghost').style.display = 'none';
  if (e.type === 'pointercancel' || p.scrolling) return;
  const g = geom(sampleComp(p.type, p.def));
  if (p.started) {
    const r = svgEl.getBoundingClientRect();
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
      const wp = toWorld(e.clientX, e.clientY);
      addComp(p.type, wp.x - g.w / 2, wp.y - g.h / 2, p.def);
    }
  } else {
    // Antippen: nahe der Mitte der Ansicht auf einen freien Platz legen
    const r = svgEl.getBoundingClientRect();
    const wp = toWorld(r.left + r.width / 2, r.top + r.height / 2);
    const f = freeSpot(snap10(wp.x - g.w / 2), snap10(wp.y - g.h / 2 - 40), g.w, g.h);
    addComp(p.type, f.x, f.y, p.def);
  }
}
$('#palette').addEventListener('pointerup', palEnd);
$('#palette').addEventListener('pointercancel', palEnd);
$('#palette').addEventListener('click', e => {
  const more = e.target.closest('[data-more]');
  if (more) { e.stopPropagation(); chipMenu(more.dataset.more, more); }
});

/* =========================================================================
   Eigenschaften-Leiste
   ========================================================================= */
let labelUndoPushed = false;
const B_ROT = '<button class="btn" data-act="rot" title="Drehen (Taste R)">↻ Drehen</button>';
const B_COPY = '<button class="btn" data-act="copy" title="Kopieren (Strg+C)">Kopieren</button>';
const B_DUP = '<button class="btn" data-act="dup" title="Duplizieren (Strg+D)">Duplizieren</button>';
const B_DEL = '<button class="btn danger" data-act="del" title="Löschen (Entf)">Löschen</button>';
function renderProps() {
  const box = $('#props');
  if (!selection) { box.style.display = 'none'; return; }
  let s = '';
  if (selection.kind === 'wire') {
    const w = findWire(selection.id);
    if (!w) { box.style.display = 'none'; return; }
    s = `<span class="ptitle">Leitung</span>
      ${w.via ? '<button class="btn" data-act="wauto" title="Von Hand gesetzte Knicke entfernen">Automatisch verlegen</button>' : ''}
      <button class="btn" data-act="wbranch" title="Auch: Doppeltippen auf die Leitung">Abzweig von hier</button>
      ${w.tap ? '<button class="btn" data-act="wdetach" title="Leitung direkt vom Ausgang aus führen">Vom Ausgang führen</button>' : ''}
      <span class="hlbl">Griffpunkte ○ ziehen = Verlauf ändern</span>${B_DEL}`;
  } else if (selection.kind === 'multi') {
    s = `<span class="ptitle">${selection.ids.length} Bauteile</span>${B_ROT}<button class="btn" data-act="mkchip">Als Baustein …</button><span class="vsep"></span>${B_COPY}<button class="btn" data-act="cut" title="Ausschneiden (Strg+X)">Ausschneiden</button>${B_DUP}${B_DEL}`;
  } else {
    const c = getComp(selection.id);
    if (!c) { box.style.display = 'none'; return; }
    const title = c.type === 'CUSTOM' ? (library[c.def]?.name || 'Baustein') : TYPES[c.type].name;
    s = `<span class="ptitle">${esc(title)}</span>`;
    if (IO_TYPES.includes(c.type)) s += `<label>Name <input type="text" maxlength="8" data-prop="label" value="${esc(c.label)}"></label>`;
    if (c.type === 'AND' || c.type === 'OR') { const n = clamp(c.props.n || 2, 2, 8); s += `<label>Eingänge <span class="stepper"><button class="btn" data-act="nminus"${n <= 2 ? ' disabled' : ''}>−</button>${n}<button class="btn" data-act="nplus"${n >= 8 ? ' disabled' : ''}>＋</button></span></label>`; }
    if (c.type === 'NUMBER') s += `<label>Bits <select data-prop="bits">${range(MAX_DISPLAY_BITS).map(i => `<option value="${i + 1}"${(c.props.bits || 4) === i + 1 ? ' selected' : ''}>${i + 1}</option>`).join('')}</select></label>`;
    if (c.type === 'CLOCK') s += `<label>Frequenz <select data-prop="freq">${FREQS.map(f => `<option value="${f}"${(c.props.freq || 1) === f ? ' selected' : ''}>${String(f).replace('.', ',')} Hz</option>`).join('')}</select></label>`;
    if (c.type === 'LED') s += `<span class="swatches">${Object.entries(LED_COLORS).map(([k, col]) => `<button class="swatch${(c.props.color || 'green') === k ? ' on' : ''}" data-color="${k}" style="background:${col}" title="${k}"></button>`).join('')}</span>`;
    if (editing && (c.type === 'SWITCH' || c.type === 'LED')) {
      const list = editing.order[c.type === 'SWITCH' ? 'ins' : 'outs'], i = list.indexOf(c.id);
      s += `<label title="Reihenfolge der Anschlüsse am fertigen Baustein">${c.type === 'SWITCH' ? 'Eingang' : 'Ausgang'} ${i + 1} von ${list.length}
        <button class="btn" data-act="pprev"${i <= 0 ? ' disabled' : ''}>◀</button><button class="btn" data-act="pnext"${i >= list.length - 1 ? ' disabled' : ''}>▶</button></label>`;
    }
    s += `<span class="vsep"></span>${B_ROT}`;
    if (c.type === 'CUSTOM' && library[c.def] && !editing) s += `<button class="btn" data-act="open" title="Auch: Doppeltippen auf den Baustein">Innenleben bearbeiten</button>`;
    s += `${B_COPY}${B_DUP}${B_DEL}`;
  }
  box.innerHTML = s;
  box.style.display = 'flex';
  labelUndoPushed = false;
}
$('#props').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const c = selection && selection.kind === 'comp' ? getComp(selection.id) : null;
  const w = selection && selection.kind === 'wire' ? findWire(selection.id) : null;
  const act = b.dataset.act;
  if (act === 'del') deleteSelection();
  else if (act === 'dup') duplicateSelection();
  else if (act === 'rot') rotateSelection();
  else if (act === 'copy') copySelection(false);
  else if (act === 'cut') copySelection(true);
  else if (act === 'mkchip') saveChipDialog(true);
  else if (act === 'open' && c) startEditDef(c.def);
  else if ((act === 'nminus' || act === 'nplus') && c) { pushUndo(); c.props.n = clamp((c.props.n || 2) + (act === 'nplus' ? 1 : -1), 2, 8); rebuild(); }
  else if ((act === 'pprev' || act === 'pnext') && c && editing) {
    const list = editing.order[c.type === 'SWITCH' ? 'ins' : 'outs'], i = list.indexOf(c.id), j = i + (act === 'pnext' ? 1 : -1);
    if (i >= 0 && j >= 0 && j < list.length) { [list[i], list[j]] = [list[j], list[i]]; persist(); renderProps(); }
  }
  else if (act === 'wauto' && w) { pushUndo(); delete w.via; rebuild(); }
  else if (act === 'wdetach' && w) { pushUndo(); delete w.tap; delete w.via; rebuild(); }
  else if (act === 'wbranch' && w) {
    let at = selection.at;
    if (!at) { const E = wireRoute(w); if (E) at = E[Math.floor(E.length / 2)]; }
    if (at) startBranch(w, at);
  }
  else if (b.dataset.color && c) { pushUndo(); c.props.color = b.dataset.color; rebuild(); }
});
$('#props').addEventListener('input', e => {
  const c = selection && selection.kind === 'comp' && getComp(selection.id); if (!c) return;
  if (e.target.dataset.prop === 'label') {
    if (!labelUndoPushed) { pushUndo(); labelUndoPushed = true; }
    c.label = e.target.value.trim().slice(0, 8);
    persist(); scheduleRender(); ttMarkDirty();
  }
});
$('#props').addEventListener('change', e => {
  const c = selection && selection.kind === 'comp' && getComp(selection.id); if (!c) return;
  const p = e.target.dataset.prop;
  if (p === 'bits') { pushUndo(); c.props.bits = +e.target.value; rebuild(); }
  if (p === 'freq') { pushUndo(); c.props.freq = +e.target.value; rebuild(); }
});

/* =========================================================================
   Status / Hinweise
   ========================================================================= */
function updateStatus() {
  const st = $('#status');
  let msg = '', kind = 'info';
  if (unstable) { msg = '⚠ Die Schaltung ist instabil: Die rot markierten Signale kippen ständig hin und her (Rückkopplung ohne stabilen Zustand, z. B. ein NICHT-Gatter, das auf sich selbst zurückführt).'; kind = 'warn'; }
  else if (pendingPin && pendingPin.tap) msg = 'Abzweig: Tippe jetzt auf einen Eingang. Antippen der freien Fläche bricht ab.';
  else if (pendingPin) msg = pendingPin.kind === 'o' ? 'Ausgang gewählt – tippe jetzt auf einen Eingang. Antippen der freien Fläche bricht ab.' : 'Eingang gewählt – tippe jetzt auf einen Ausgang oder auf eine Leitung (Abzweig). Antippen der freien Fläche bricht ab.';
  st.className = 'floating ' + kind;
  st.style.top = editing ? '66px' : '12px';
  st.textContent = msg;
  st.style.display = msg ? 'block' : 'none';
}
function toast(msg, ms = 2600) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  $('#toasts').appendChild(t); setTimeout(() => t.remove(), ms);
}

/* =========================================================================
   Menüs & Dialoge
   ========================================================================= */
function closeMenus() { root.querySelectorAll('.menu').forEach(m => m.remove()); }
function openMenu(anchor, items) {
  closeMenus();
  const m = document.createElement('div'); m.className = 'menu';
  m.innerHTML = items.map((it, i) => it === '-' ? '<hr>' : it.head ? `<div class="mh">${esc(it.head)}</div>` : `<button data-i="${i}">${it.icon || ''}${esc(it.label)}</button>`).join('');
  root.appendChild(m);
  const r = anchor.getBoundingClientRect();
  m.style.left = clamp(r.left, 8, innerWidth - m.offsetWidth - 8) + 'px';
  m.style.top = (r.bottom + 6 + m.offsetHeight > innerHeight ? Math.max(8, r.top - m.offsetHeight - 6) : r.bottom + 6) + 'px';
  m.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; closeMenus(); items[+b.dataset.i].action(); });
  setTimeout(() => document.addEventListener('pointerdown', function h(ev) { if (!ev.composedPath().includes(m)) { closeMenus(); document.removeEventListener('pointerdown', h, true); } }, true), 0);
}
let modalSeq = 0, modalDismiss = null;
function modal({title, body, buttons = [], wide = false, onOpen, onDismiss}) {
  const back = $('#modalBack'), token = ++modalSeq;
  if (modalDismiss) { const f = modalDismiss; modalDismiss = null; f(); }
  back.innerHTML = `<div class="modal${wide ? ' wide' : ''}" role="dialog" aria-modal="true"><div class="mhd"><h2>${esc(title)}</h2><button class="btn icon" data-close title="Schließen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="mbd">${body}</div>${buttons.length ? `<div class="mft">${buttons.map((b, i) => `<button class="btn${b.primary ? ' primary' : ''}${b.danger ? ' danger' : ''}" data-b="${i}">${esc(b.label)}</button>`).join('')}</div>` : ''}</div>`;
  back.classList.add('open');
  modalDismiss = onDismiss || null;
  const close = () => { if (token !== modalSeq) return; modalDismiss = null; back.classList.remove('open'); back.innerHTML = ''; };
  back.onclick = e => {
    if (e.target === back || e.target.closest('[data-close]')) { const f = modalDismiss; close(); if (f) f(); return; }
    const b = e.target.closest('[data-b]'); if (!b) return;
    modalDismiss = null;
    const r = buttons[+b.dataset.b].action?.(back);
    if (r === false) modalDismiss = onDismiss || null; else close();
  };
  onOpen?.(back);
  return close;
}
const modalOpen = () => $('#modalBack').classList.contains('open');
function confirmBox(title, text, okLabel, ok, danger) {
  modal({title, body: `<p>${esc(text)}</p>`, buttons: [{label: 'Abbrechen'}, {label: okLabel, primary: !danger, danger, action: () => { setTimeout(ok, 0); }}]});
}
const ICO = {
  new: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 12v6M9 15h6"/></svg>',
  open: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  paste: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"/></svg>',
  ex: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
};
function fileMenu() {
  const items = [
    {label: 'Neue Schaltung', icon: ICO.new, action: newCircuit},
    {label: 'Datei öffnen …', icon: ICO.open, action: openFile},
    {label: 'Speichern' + (canPick() && fileHandle ? ' (' + fileHandle.name + ')' : ' …'), icon: ICO.save, action: () => saveFile(false)},
    ...(canPick() ? [{label: 'Speichern unter …', icon: ICO.save, action: () => saveFile(true)}] : []),
    {label: 'Als Bild exportieren (SVG/PNG) …', icon: ICO.image, action: exportDialog},
    '-',
    {label: 'Schaltung teilen (Code/Link) …', icon: ICO.share, action: shareCircuit},
    {label: 'Code einfügen …', icon: ICO.paste, action: pasteCode},
    '-', {head: 'Beispiele'},
    ...EXAMPLES.map(ex => ({label: ex.name, icon: ICO.ex, action: () => loadExample(ex)})),
  ];
  openMenu($('#bFile'), items);
}
function newCircuit() {
  if (editing) { toast('Bitte zuerst die Baustein-Bearbeitung beenden.'); return; }
  const go = () => { pushUndo(); circuit = {comps: [], wires: []}; selection = null; pendingPin = null; fileHandle = null; rebuild(); fitView(); };
  if (circuit.comps.length) confirmBox('Neue Schaltung', 'Die aktuelle Schaltung wird geleert. Eigene Bausteine bleiben erhalten. (Mit „Rückgängig“ kommst du zurück.)', 'Leeren', go, true); else go();
}
async function shareDialog(title, payload, what) {
  const code = await encodeCode(payload);
  const link = canLink() ? linkFor(code) : null;
  modal({
    title,
    body: `<p>Gib diesen Code weiter (z. B. per Moodle-Forum oder Chat). Die anderen fügen ihn über <b>Datei → Code einfügen</b> ein.</p>
      <textarea id="codeOut" readonly>${esc(code)}</textarea>
      ${link ? `<p class="note">Oder teile den Link: Wer ihn öffnet, bekommt ${what} direkt angezeigt.</p>` : '<p class="note">Ein direkter Link ist nur möglich, wenn der Simulator über eine Internetadresse (z. B. Moodle) geöffnet wurde.</p>'}`,
    buttons: [
      ...(link ? [{label: 'Link kopieren', action: () => { copyText(link).then(ok => toast(ok ? 'Link kopiert.' : 'Kopieren nicht möglich – bitte manuell kopieren.')); return false; }}] : []),
      {label: 'Code kopieren', primary: true, action: () => { copyText(code).then(ok => toast(ok ? 'Code kopiert.' : 'Kopieren nicht möglich – bitte Text markieren und kopieren.')); return false; }},
    ],
    onOpen: back => { const ta = back.querySelector('#codeOut'); ta.addEventListener('focus', () => ta.select()); },
  });
}
function shareCircuit() {
  if (!circuit.comps.length) { toast('Die Arbeitsfläche ist leer.'); return; }
  if (editing) { toast('Bitte zuerst die Baustein-Bearbeitung beenden.'); return; }
  shareDialog('Schaltung teilen', payloadCircuit(), 'die Schaltung');
}
function pasteCode() {
  modal({
    title: 'Code einfügen',
    body: `<p>Füge hier einen Code ein, den du bekommen hast. Es kann eine ganze Schaltung, ein einzelner Baustein oder ein kopierter Ausschnitt sein.</p><textarea id="codeIn" placeholder="LS1.…"></textarea><div class="err" id="codeErr"></div>`,
    buttons: [{label: 'Abbrechen'}, {label: 'Laden', primary: true, action: back => {
      const err = back.querySelector('#codeErr'), text = back.querySelector('#codeIn').value;
      (async () => {
        let p;
        try { p = looksLikePayload(text) ? JSON.parse(text) : await decodeCode(text); }
        catch (e) { err.textContent = e.message || 'Der Code konnte nicht gelesen werden.'; return; }
        $('#modalBack').classList.remove('open'); $('#modalBack').innerHTML = ''; modalSeq++;
        importSafely(p, 'code');
      })();
      return false;
    }}],
    onOpen: back => setTimeout(() => back.querySelector('#codeIn').focus(), 50),
  });
}
$('#fileIn').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return;
  readFileText(f);
  e.target.value = '';
});

/* ---------- Baustein speichern / bearbeiten ---------- */
function saveChipDialog(fromSelOnly) {
  if (editing && !fromSelOnly) { applyEdit(); return; }
  const fromSel = selection && selection.kind === 'multi';
  const ids = fromSel ? selIds() : circuit.comps.map(c => c.id);
  const an = analyzeSelection(ids);
  if (!an.core.size || !an.outs.length) {
    modal({title: 'Baustein speichern', body: `<p>Ein Baustein braucht <b>Gatter</b>, mindestens <b>eine LED</b> (wird zum Ausgang) und meist <b>Schalter</b> (werden zu Eingängen).</p>
      <p class="note">Baue zuerst die Schaltung, z. B. einen Halbaddierer mit den Schaltern A, B und den LEDs S, Ü. Willst du nur einen Teil zum Baustein machen, markiere ihn vorher mit einem Rahmen.</p>`, buttons: [{label: 'OK', primary: true}]});
    return;
  }
  let color = CHIP_COLORS[Object.keys(library).length % CHIP_COLORS.length];
  const list = arr => arr.map(p => esc(p.label)).join(', ') || '–';
  const dialog = () => modal({
    title: fromSel ? 'Markierung als Baustein speichern' : 'Baustein speichern',
    body: `<div class="field"><label>Name des Bausteins (kurz, z. B. HA, VA, NAND)</label><input type="text" id="cname" maxlength="14" placeholder="z. B. HA"></div>
      <div class="field"><label>Farbe</label><div class="swatches" id="ccol">${CHIP_COLORS.map(c => `<button class="swatch${c === color ? ' on' : ''}" data-c="${c}" style="background:${c}"></button>`).join('')}</div></div>
      <div class="pinlist"><div class="box"><b>Eingänge</b>${list(an.ins)}</div><div class="box"><b>Ausgänge</b>${list(an.outs)}</div></div>
      <p class="note">Schalter werden zu Eingängen, LEDs zu Ausgängen${fromSel ? '; Leitungen, die über den Rand der Markierung führen, ebenfalls' : ''}. Die Reihenfolge richtet sich nach der Lage (${(settings.defRot & 1) ? 'von links nach rechts' : 'von oben nach unten'}) und lässt sich später im Innenleben ändern.</p>
      <div class="field opts">
        <label><input type="radio" name="cmode" value="replace"${fromSel ? ' checked' : ''}> Gatter auf der Fläche durch den neuen Baustein ersetzen (Schalter und LEDs bleiben zum Testen)</label>
        <label><input type="radio" name="cmode" value="keep"${fromSel ? '' : ' checked'}> Schaltung unverändert lassen, Baustein nur in die Leiste aufnehmen</label>
      </div>
      <div class="err" id="cerr"></div>`,
    buttons: [{label: 'Abbrechen'}, {label: 'Speichern', primary: true, action: back => {
      const name = back.querySelector('#cname').value.trim();
      if (!name) { back.querySelector('#cerr').textContent = 'Bitte gib dem Baustein einen Namen.'; return false; }
      const replace = back.querySelector('input[name=cmode]:checked').value === 'replace';
      setTimeout(() => buildComponent(an, name, color, replace), 0);
    }}],
    onOpen: back => {
      back.querySelector('#ccol').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; color = b.dataset.c; back.querySelectorAll('#ccol .swatch').forEach(x => x.classList.toggle('on', x === b)); });
      const inp = back.querySelector('#cname');
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') back.querySelector('.mft .primary').click(); });
      setTimeout(() => inp.focus(), 50);
    },
  });
  if (!an.ins.length) confirmBox('Baustein ohne Eingänge?', 'Die Schaltung hat keinen Eingang (kein Schalter und keine Leitung von außen). Trotzdem einen Baustein ohne Eingänge erstellen?', 'Weiter', dialog);
  else dialog();
}
function startEditDef(defId) {
  if (editing) return;
  const d = library[defId]; if (!d) return;
  editing = {defId, order: {ins: d.inputs.map(p => p.id), outs: d.outputs.map(p => p.id)}, stash: {circuit: clone(circuit), view: {...view}, undo: undoStack, redo: redoStack}};
  circuit = clone(d.circuit);
  undoStack = []; redoStack = []; updateUndoBtns();
  selection = null; pendingPin = null;
  buildPalette(); rebuild(); fitView(); updateEditBanner();
}
function leaveEdit() {
  const st = editing.stash;
  editing = null;
  circuit = st.circuit; view = st.view || view;
  undoStack = st.undo || []; redoStack = st.redo || []; updateUndoBtns();
  selection = null; pendingPin = null;
  sanitizeAll();
  buildPalette(); rebuild(); updateEditBanner();
}
/* Leitungen an Instanzen eines Bausteins neu zuordnen, wenn sich Anschlüsse ändern */
function remapPins(defId, oi, ni, oo, no) {
  const circs = [editing.stash.circuit, ...Object.values(library).map(x => x.circuit)];
  for (const circ of circs) {
    const inst = new Set(circ.comps.filter(c => c.type === 'CUSTOM' && c.def === defId).map(c => c.id));
    if (!inst.size) continue;
    circ.wires = circ.wires.filter(w => {
      if (inst.has(w.to.c)) { const j = ni.indexOf(oi[w.to.p]); if (j < 0) return false; w.to.p = j; }
      if (inst.has(w.from.c)) { const j = no.indexOf(oo[w.from.p]); if (j < 0) return false; w.from.p = j; }
      return true;
    });
  }
}
function applyEdit() {
  const d = library[editing.defId];
  syncOrder();
  const io = chipIO(circuit, editing.order);
  if (!io.outputs.length) { toast('Der Baustein braucht mindestens eine LED als Ausgang.'); return; }
  const oi = d.inputs.map(p => p.id), oo = d.outputs.map(p => p.id), ni = io.inputs.map(p => p.id), no = io.outputs.map(p => p.id);
  const lost = oi.some(id => !ni.includes(id)) || oo.some(id => !no.includes(id));
  const go = () => {
    Object.assign(d, io, {circuit: clone(circuit), modified: Date.now()});
    remapPins(d.id, oi, ni, oo, no);
    leaveEdit();
    toast(`Baustein „${d.name}“ aktualisiert.`);
  };
  if (lost) confirmBox('Anschlüsse entfernt', 'Der Baustein hat jetzt weniger Anschlüsse als vorher. Leitungen an weggefallenen Anschlüssen werden überall entfernt.', 'Übernehmen', go);
  else go();
}
function updateEditBanner() {
  const b = $('#editBanner'), lbl = $('#bChip .lbltxt');
  $('#stage').classList.toggle('editing', !!editing);
  if (!editing) { b.style.display = 'none'; lbl.textContent = 'Baustein speichern'; return; }
  const d = library[editing.defId];
  b.innerHTML = `<span>Du bearbeitest den Baustein <b>${esc(d?.name)}</b>.</span><button class="btn" id="bEditCancel">Abbrechen</button><button class="btn primary" id="bEditApply">Änderungen übernehmen</button>`;
  b.style.display = 'flex';
  $('#bEditCancel').onclick = () => confirmBox('Bearbeitung abbrechen?', 'Deine Änderungen am Baustein werden verworfen.', 'Verwerfen', leaveEdit, true);
  $('#bEditApply').onclick = applyEdit;
  lbl.textContent = 'Baustein übernehmen';
}
function chipMenu(defId, anchor) {
  const d = library[defId]; if (!d) return;
  openMenu(anchor, [
    {head: d.name},
    {label: 'Innenleben bearbeiten', icon: ICO.edit, action: () => editing ? toast('Bitte zuerst die aktuelle Bearbeitung beenden.') : startEditDef(defId)},
    {label: 'Umbenennen …', icon: ICO.edit, action: () => renameChip(defId)},
    {label: 'Als Datei speichern', icon: ICO.save, action: () => downloadText('baustein-' + safeName(d.name) + '.json', JSON.stringify(payloadChip(defId)))},
    {label: 'Teilen (Code/Link) …', icon: ICO.share, action: () => shareDialog(`Baustein „${d.name}“ teilen`, payloadChip(defId), 'den Baustein')},
    '-',
    {label: 'Löschen', icon: ICO.trash, action: () => deleteChip(defId)},
  ]);
}
function renameChip(defId) {
  const d = library[defId];
  modal({title: 'Baustein umbenennen', body: `<div class="field"><label>Neuer Name</label><input type="text" id="rn" maxlength="14" value="${esc(d.name)}"></div>`,
    buttons: [{label: 'Abbrechen'}, {label: 'Umbenennen', primary: true, action: back => { const v = back.querySelector('#rn').value.trim(); if (!v) return false; d.name = v; d.modified = Date.now(); buildPalette(); rebuild(); updateEditBanner(); }}]});
}
function deleteChip(defId) {
  const d = library[defId], where = usedIn(defId);
  if (where.length) { modal({title: 'Löschen nicht möglich', body: `<p>Der Baustein „${esc(d.name)}“ wird noch verwendet:</p><ul>${where.map(w => `<li>${esc(w)}</li>`).join('')}</ul><p class="note">Entferne ihn dort zuerst.</p>`, buttons: [{label: 'OK', primary: true}]}); return; }
  confirmBox('Baustein löschen?', `Der Baustein „${d.name}“ wird aus deiner Bausteinleiste gelöscht.`, 'Löschen', () => { delete library[defId]; buildPalette(); rebuild(); }, true);
}

/* ---------- Richtung neuer Bauteile ---------- */
function setDefRot(r) {
  settings.defRot = r & 3;
  updateOrientBtns(); buildPalette(); persist();
  toast(`Neue Bauteile: Signal ${['von links nach rechts', 'von oben nach unten', 'von rechts nach links', 'von unten nach oben'][settings.defRot]}. Vorhandene drehst du mit ↻ oder der Taste R.`, 3200);
}
function updateOrientBtns() { root.querySelectorAll('#segOrient button').forEach(b => b.classList.toggle('on', +b.dataset.r === settings.defRot)); }

/* ---------- Takt ---------- */
const ICO_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>';
const ICO_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
function updateRunBtn() {
  $('#bRun').innerHTML = running ? `${ICO_PAUSE}<span class="lbltxt">Takt anhalten</span>` : `${ICO_PLAY}<span class="lbltxt">Takt starten</span>`;
  $('#bRun').title = running ? 'Takt anhalten' : 'Takt starten';
  $('#bRun').classList.toggle('on', !running);
}
function stepClocks() {
  if (!net.clocks.length) { toast('Es gibt keinen Takt in der Schaltung.'); return; }
  for (const ck of net.clocks) { toggleClock(ck); ck.acc = 0; }
}

/* =========================================================================
   Beispiele (waagerecht notiert; bei senkrechter Voreinstellung gespiegelt)
   ========================================================================= */
function W(id, fc, fp, tc, tp) { return {id, from: {c: fc, p: fp}, to: {c: tc, p: tp}}; }
const EXAMPLES = [
  {name: 'UND-Gatter testen', circuit: {orient: 'h', comps: [
    {id: 'a', type: 'SWITCH', x: 0, y: 0, label: 'A', props: {on: 0}},
    {id: 'b', type: 'SWITCH', x: 0, y: 80, label: 'B', props: {on: 0}},
    {id: 'g', type: 'AND', x: 140, y: 20, label: '', props: {n: 2}},
    {id: 'y', type: 'LED', x: 280, y: 30, label: 'Y', props: {color: 'green'}}],
    wires: [W('w1', 'a', 0, 'g', 0), W('w2', 'b', 0, 'g', 1), W('w3', 'g', 0, 'y', 0)]}},
  {name: 'Halbaddierer (aus UND, ODER, NICHT)', circuit: {orient: 'h', comps: [
    {id: 'ha_a', type: 'SWITCH', x: 0, y: 0, label: 'A', props: {on: 0}},
    {id: 'ha_b', type: 'SWITCH', x: 0, y: 220, label: 'B', props: {on: 0}},
    {id: 'ha_or', type: 'OR', x: 160, y: 20, label: '', props: {n: 2}},
    {id: 'ha_and', type: 'AND', x: 160, y: 140, label: '', props: {n: 2}},
    {id: 'ha_not', type: 'NOT', x: 270, y: 90, label: '', props: {}},
    {id: 'ha_and2', type: 'AND', x: 380, y: 40, label: '', props: {n: 2}},
    {id: 'ha_s', type: 'LED', x: 500, y: 50, label: 'S', props: {color: 'green'}},
    {id: 'ha_c', type: 'LED', x: 500, y: 150, label: 'Ü', props: {color: 'yellow'}}],
    wires: [W('1', 'ha_a', 0, 'ha_or', 0), W('2', 'ha_b', 0, 'ha_or', 1), W('3', 'ha_a', 0, 'ha_and', 0), W('4', 'ha_b', 0, 'ha_and', 1),
      W('5', 'ha_and', 0, 'ha_not', 0), W('6', 'ha_or', 0, 'ha_and2', 0), W('7', 'ha_not', 0, 'ha_and2', 1), W('8', 'ha_and2', 0, 'ha_s', 0), W('9', 'ha_and', 0, 'ha_c', 0)]}},
  {name: 'RS-Flipflop (Speicher)', circuit: {orient: 'h', comps: [
    {id: 'rs_r', type: 'SWITCH', x: 0, y: 0, label: 'R', props: {on: 0}},
    {id: 'rs_s', type: 'SWITCH', x: 0, y: 220, label: 'S', props: {on: 0}},
    {id: 'rs_o1', type: 'OR', x: 140, y: 10, label: '', props: {n: 2}},
    {id: 'rs_n1', type: 'NOT', x: 240, y: 20, label: '', props: {}},
    {id: 'rs_o2', type: 'OR', x: 140, y: 170, label: '', props: {n: 2}},
    {id: 'rs_n2', type: 'NOT', x: 240, y: 180, label: '', props: {}},
    {id: 'rs_q', type: 'LED', x: 420, y: 20, label: 'Q', props: {color: 'green'}},
    {id: 'rs_nq', type: 'LED', x: 420, y: 180, label: 'nQ', props: {color: 'red'}}],
    wires: [W('1', 'rs_r', 0, 'rs_o1', 0), W('2', 'rs_n2', 0, 'rs_o1', 1), W('3', 'rs_o1', 0, 'rs_n1', 0), W('4', 'rs_n1', 0, 'rs_q', 0),
      W('5', 'rs_n1', 0, 'rs_o2', 0), W('6', 'rs_s', 0, 'rs_o2', 1), W('7', 'rs_o2', 0, 'rs_n2', 0), W('8', 'rs_n2', 0, 'rs_nq', 0)]}},
  {name: 'Blinklicht mit Takt', circuit: {orient: 'h', comps: [
    {id: 'bl_t', type: 'CLOCK', x: 0, y: 40, label: 'T', props: {freq: 1}},
    {id: 'bl_n', type: 'NOT', x: 140, y: 110, label: '', props: {}},
    {id: 'bl_l1', type: 'LED', x: 280, y: 40, label: 'Y', props: {color: 'yellow'}},
    {id: 'bl_l2', type: 'LED', x: 280, y: 110, label: 'Z', props: {color: 'blue'}}],
    wires: [W('1', 'bl_t', 0, 'bl_l1', 0), W('2', 'bl_t', 0, 'bl_n', 0), W('3', 'bl_n', 0, 'bl_l2', 0)]}},
  {name: 'Binärzahlen (4 Bit)', circuit: {orient: 'h', comps: [
    {id: 'bz_a', type: 'SWITCH', x: 0, y: 0, label: '8', props: {on: 0}},
    {id: 'bz_b', type: 'SWITCH', x: 0, y: 60, label: '4', props: {on: 0}},
    {id: 'bz_c', type: 'SWITCH', x: 0, y: 120, label: '2', props: {on: 0}},
    {id: 'bz_d', type: 'SWITCH', x: 0, y: 180, label: '1', props: {on: 0}},
    {id: 'bz_n', type: 'NUMBER', x: 180, y: 60, label: 'Zahl', props: {bits: 4}}],
    wires: [W('1', 'bz_a', 0, 'bz_n', 0), W('2', 'bz_b', 0, 'bz_n', 1), W('3', 'bz_c', 0, 'bz_n', 2), W('4', 'bz_d', 0, 'bz_n', 3)]}},
];
/* x<->y tauschen: waagerechte Schaltung wird zur senkrechten (Drehung 0 <-> 1, 2 <-> 3) */
function transposeCircuit(circ) {
  for (const c of circ.comps) { [c.x, c.y] = [c.y, c.x]; c.rot = (c.rot || 0) ^ 1; }
  for (const w of circ.wires) { if (w.via) w.via = w.via.map(p => ({x: p.y, y: p.x})); if (w.tap) [w.tap.x, w.tap.y] = [w.tap.y, w.tap.x]; }
  return circ;
}
function loadExample(ex) {
  if (editing) { toast('Bitte zuerst die Baustein-Bearbeitung beenden.'); return; }
  const go = () => {
    pushUndo();
    const c = normalizeCircuit(clone(ex.circuit));
    if (settings.defRot & 1) transposeCircuit(c);
    // eindeutige IDs, damit Beispiele mehrfach geladen werden können
    const map = {}; c.comps.forEach(k => { map[k.id] = k.id + '_' + uid().slice(0, 3); k.id = map[k.id]; });
    c.wires.forEach(w => { w.id = uid(); w.from.c = map[w.from.c]; w.to.c = map[w.to.c]; });
    circuit = c; selection = null; fileHandle = null;
    rebuild(); fitView();
  };
  if (circuit.comps.length) confirmBox('Beispiel laden?', 'Die aktuelle Schaltung wird ersetzt. (Mit „Rückgängig“ kommst du zurück.)', 'Laden', go); else go();
}

/* =========================================================================
   Hilfe
   ========================================================================= */
function lexIcon(type, props) { const c = sampleComp(type, null, 0); Object.assign(c.props, props || {}); return iconSvg(c); }
function miniTable(rows) { return `<table class="mini">${rows.map((r, i) => `<tr>${r.map(x => i ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</table>`; }
function openHelp() {
  modal({title: 'Hilfe', wide: true, body: `<div class="help">
    <p>Mit dem Logiksimulator baust du digitale Schaltungen aus Gattern und probierst sie sofort aus. <b>Leitungen mit dem Wert 1 sind grün</b>, Leitungen mit 0 grau. <b>Rot</b> bedeutet: Das Signal kippt ständig hin und her (instabile Rückkopplung).</p>
    <p><button class="btn primary" id="hTut">Tutorial starten</button></p>
    <h3>Bedienung</h3>
    <ul>
      <li><b>Bauteil einfügen:</b> aus der Leiste links auf die Arbeitsfläche ziehen – oder einfach antippen, dann erscheint es in der Mitte.</li>
      <li><b>Verbinden:</b> vom Ausgangspunkt eines Bauteils zu einem Eingangspunkt ziehen. Auf dem iPad geht es auch so: ersten Punkt antippen, dann den zweiten. Die Leitung wird automatisch rechtwinklig verlegt.</li>
      <li><b>Abzweigen:</b> Doppeltippen auf eine Leitung (oder Leitung antippen → „Abzweig von hier“), dann einen Eingang antippen. Alternativ: erst einen Eingang antippen, dann die Leitung. Ein Punkt ● zeigt die Verzweigung.</li>
      <li><b>Leitungsverlauf ändern:</b> Leitung antippen und an einem Griffpunkt ○ zur Seite ziehen. „Automatisch verlegen“ stellt den ursprünglichen Verlauf wieder her.</li>
      <li><b>Drehen:</b> Bauteil antippen → „↻ Drehen“ (oder Taste <kbd>R</kbd>). Oben bei <b>Neue Bauteile</b> legst du fest, in welche Richtung neue Bauteile zeigen (Standard: von oben nach unten).</li>
      <li><b>Mehrere markieren:</b> Mit der Maus auf freier Fläche einen Rahmen ziehen (<kbd>Umschalt</kbd> ergänzt die Auswahl). Auf dem iPad: lange auf die freie Fläche drücken und dann ziehen – oder den Rahmen-Knopf unten rechts einschalten. <kbd>Strg</kbd>+<kbd>A</kbd> markiert alles.</li>
      <li><b>Kopieren & Einfügen:</b> markieren, dann „Kopieren“ bzw. <kbd>Strg</kbd>+<kbd>C</kbd>, einfügen mit dem Einfügen-Knopf oben oder <kbd>Strg</kbd>+<kbd>V</kbd>. Das klappt auch zwischen zwei Browser-Tabs.</li>
      <li><b>Verschieben:</b> Bauteil (oder Markierung) ziehen. <b>Arbeitsfläche verschieben:</b> mit dem Finger ziehen; mit der Maus rechte Taste oder <kbd>Leertaste</kbd> halten und ziehen. <b>Zoomen:</b> Mausrad, zwei Finger oder die Knöpfe unten rechts.</li>
      <li><b>Schalter umschalten:</b> Schalter antippen.</li>
      <li><b>Tastatur:</b> <kbd>Entf</kbd> löscht, <kbd>Strg</kbd>+<kbd>Z</kbd>/<kbd>Y</kbd> rückgängig/wiederholen, <kbd>Strg</kbd>+<kbd>D</kbd> dupliziert, <kbd>Strg</kbd>+<kbd>S</kbd> speichert, <kbd>Esc</kbd> bricht ab.</li>
    </ul>
    <h3>Bauteile</h3>
    <div class="lex">${lexIcon('SWITCH')}<div><b>Schalter</b> – Eingang der Schaltung. Antippen schaltet zwischen 0 und 1 um.</div>
    ${lexIcon('LED')}<div><b>LED</b> – Ausgang. Leuchtet, wenn am Eingang 1 anliegt. Farbe einstellbar.</div>
    ${lexIcon('AND')}<div><b>UND-Gatter (&)</b> – Ausgang ist 1, wenn <i>alle</i> Eingänge 1 sind.${miniTable([['A', 'B', 'Y'], [0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]])}</div>
    ${lexIcon('OR')}<div><b>ODER-Gatter (≥1)</b> – Ausgang ist 1, wenn <i>mindestens ein</i> Eingang 1 ist.${miniTable([['A', 'B', 'Y'], [0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]])}</div>
    ${lexIcon('NOT')}<div><b>NICHT-Gatter (1 mit Kreis)</b> – kehrt das Signal um: aus 0 wird 1, aus 1 wird 0. Der kleine Kreis steht für die Negation.</div>
    ${lexIcon('CLOCK')}<div><b>Takt</b> – wechselt regelmäßig zwischen 0 und 1. Frequenz einstellbar. Oben kannst du alle Takte anhalten und mit ⏭ Schritt für Schritt weiterschalten.</div>
    ${lexIcon('NUMBER')}<div><b>Zahlenanzeige</b> – zeigt die anliegende Binärzahl als Dezimalzahl. Die kleinen Zahlen an den Eingängen sind die Stellenwerte (8, 4, 2, 1). Anzahl der Bits einstellbar (1–${MAX_DISPLAY_BITS}).</div></div>
    <p class="note">UND- und ODER-Gatter können 2 bis 8 Eingänge haben (unten in der Leiste mit −/＋ einstellen, wenn das Gatter ausgewählt ist).</p>
    <h3>Eigene Bausteine</h3>
    <ol>
      <li>Baue eine Schaltung. Ihre <b>Schalter</b> werden die Eingänge, ihre <b>LEDs</b> die Ausgänge des Bausteins. Die Namen der Schalter und LEDs werden zu Anschlussnamen.</li>
      <li>Tippe oben auf <b>Baustein speichern</b>. Ist ein Teil der Schaltung mit einem Rahmen markiert, wird nur dieser Teil zum Baustein; Leitungen über den Rand der Markierung werden dann ebenfalls zu Anschlüssen. Auf Wunsch ersetzt der neue Baustein die Gatter gleich auf der Fläche.</li>
      <li>Der Baustein erscheint links unter <b>Eigene Bausteine</b> und kann wie ein Gatter verwendet werden – auch in weiteren Bausteinen (z. B. zwei HA → Volladdierer → 4-Bit-Addierer).</li>
      <li><b>Doppeltippen</b> auf einen Baustein (oder <b>⋯</b> in der Leiste) öffnet sein Innenleben. Dort kannst du bei Schaltern und LEDs auch die Reihenfolge der Anschlüsse (◀ ▶) ändern.</li>
    </ol>
    <h3>Wertetabelle</h3>
    <p>Der Knopf <b>Wertetabelle</b> blendet die Tabelle zur aktuellen Schaltung ein (bis zu 16 Eingänge). Spalten links sind die Eingänge (Schalter, Takte), rechts die Ausgänge (LEDs, Zahlenanzeigen). Die gelbe Zeile entspricht den aktuellen Schalterstellungen. Bei Schaltungen mit Rückkopplung (Flipflops) hängt das Ergebnis vom gespeicherten Zustand ab.</p>
    <h3>Speichern, Teilen, Exportieren</h3>
    <ul>
      <li>Deine Arbeit wird in diesem Browser automatisch zwischengespeichert. Auf geteilten Geräten solltest du sie zusätzlich als <b>Datei</b> speichern (Datei → Speichern). In Chrome und Edge wird danach dieselbe Datei überschrieben.</li>
      <li><b>Teilen per Code:</b> Datei → Schaltung teilen. Den Code kopieren und weitergeben; die anderen fügen ihn über Datei → Code einfügen ein. Einzelne Bausteine teilst du über <b>⋯</b> neben dem Baustein.</li>
      <li><b>Als Bild:</b> Datei → Als Bild exportieren – als SVG (für LaTeX/Word) oder PNG, farbig oder neutral für Arbeitsblätter.</li>
      <li>Dateien aus <b>Logikwerk</b> lassen sich ebenfalls öffnen. Dateien kannst du auch einfach auf die Arbeitsfläche ziehen.</li>
      <li>Es werden keine Konten benötigt und keine Daten an einen Server geschickt.</li>
    </ul>
  </div>`, onOpen: back => back.querySelector('#hTut').onclick = () => { $('#modalBack').classList.remove('open'); startTutorial(); }});
}

/* =========================================================================
   Tutorial (interaktiv)
   ========================================================================= */
const count = t => circuit.comps.filter(c => c.type === t).length;
const TUT = [
  {title: 'Willkommen!', text: 'In wenigen Schritten lernst du, wie du mit dem Logiksimulator eine Schaltung baust. Du kannst das Tutorial jederzeit über „Hilfe“ erneut starten.'},
  {target: '.pal-item[data-type=SWITCH]', title: 'Eingänge: Schalter', text: 'Schalter sind die Eingänge deiner Schaltung. Ziehe ihn auf die Arbeitsfläche – oder tippe ihn einfach an.', todo: 'Füge zwei Schalter ein.', check: () => count('SWITCH') >= 2},
  {target: '.pal-item[data-type=AND]', title: 'Ein Gatter', text: 'Das UND-Gatter (Zeichen &) gibt nur dann 1 aus, wenn alle Eingänge 1 sind.', todo: 'Füge ein UND-Gatter ein.', check: () => count('AND') >= 1},
  {target: '.pal-item[data-type=LED]', title: 'Ausgang: LED', text: 'Die LED zeigt das Ergebnis an: Sie leuchtet bei 1.', todo: 'Füge eine LED ein.', check: () => count('LED') >= 1},
  {target: '#stage', title: 'Verbinden', text: 'Das Signal fließt von oben nach unten: Ausgänge sind die Punkte unten, Eingänge die Punkte oben. Ziehe vom Ausgang des Schalters zu einem Eingang des Gatters. Auf dem iPad kannst du auch erst den einen und dann den anderen Punkt antippen. Bauteile verschiebst du, indem du sie ziehst.', todo: 'Verbinde beide Schalter mit dem Gatter und das Gatter mit der LED (3 Leitungen).', check: () => circuit.wires.length >= 3, nodim: true},
  {target: '#stage', title: 'Ausprobieren', text: 'Tippe die Schalter an, um sie zwischen 0 und 1 umzuschalten. Leitungen mit dem Wert 1 werden grün.', todo: 'Bringe die LED zum Leuchten.', check: () => circuit.comps.some(c => c.type === 'LED' && inVal(c.id, 0) === 1), nodim: true},
  {target: '#bTable', title: 'Wertetabelle', text: 'Hier blendest du die Wertetabelle zu deiner Schaltung ein. Die gelbe Zeile zeigt die aktuelle Schalterstellung.', todo: 'Öffne die Wertetabelle.', check: () => tt.open},
  {target: '#segOrient', title: 'Richtung & Drehen', text: 'Hier wählst du, in welche Richtung neue Bauteile zeigen. Ein einzelnes Bauteil drehst du, indem du es antippst und unten „↻ Drehen“ wählst (oder die Taste R drückst).'},
  {target: '#bBox', title: 'Mehrere markieren', text: 'Mit der Maus ziehst du auf freier Fläche einfach einen Rahmen. Auf dem iPad drückst du lange auf die freie Fläche oder schaltest diesen Knopf ein. Markiertes kannst du gemeinsam verschieben, drehen, kopieren oder zu einem Baustein machen.'},
  {target: '#bChip', title: 'Eigene Bausteine', text: 'Fertige Schaltungen kannst du als eigenen Baustein speichern. Schalter werden zu Eingängen, LEDs zu Ausgängen. Der Baustein erscheint dann links unter „Eigene Bausteine“ und kann immer wieder verwendet und mit anderen geteilt werden.'},
  {target: '#clockCtl', title: 'Takt', text: 'Für Schaltungen mit dem Takt-Bauteil kannst du hier alle Takte anhalten und Schritt für Schritt weiterschalten.'},
  {target: '#bFile', title: 'Speichern, Teilen, Bild', text: 'Im Menü „Datei“ speicherst du deine Schaltung, teilst sie per Code, exportierst sie als Bild oder lädst Beispiele, z. B. einen Halbaddierer oder ein Flipflop.'},
  {title: 'Geschafft!', text: 'Jetzt kannst du loslegen. Eine Übersicht über alle Bauteile findest du unter „Hilfe“. Viel Spaß beim Tüfteln!'},
];
let tut = null;
function startTutorial() { tut = {i: 0}; showTut(); }
function endTutorial() { if (tut) clearTimeout(tut.autoT); tut = null; $('#spot').style.display = 'none'; $('#tcard').style.display = 'none'; tutorialDone = true; persist(); }
function tutorialCheck() { if (tut) showTut(true); }
function showTut(soft) {
  if (!tut) return;
  const st = TUT[tut.i], card = $('#tcard');
  const done = st.check ? st.check() : false;
  if (soft && tut.renderedDone === done && tut.renderedI === tut.i) return;
  if (tut.renderedI !== tut.i) { tut.startDone = done; clearTimeout(tut.autoT); }
  tut.renderedDone = done; tut.renderedI = tut.i;
  if (done && !tut.startDone) { const i = tut.i; clearTimeout(tut.autoT); tut.autoT = setTimeout(() => { if (tut && tut.i === i) { tut.i++; showTut(); } }, 1300); }
  const last = tut.i === TUT.length - 1;
  card.innerHTML = `<div class="tstep">Schritt ${tut.i + 1} von ${TUT.length}</div><h3>${esc(st.title)}</h3><div>${esc(st.text)}</div>${st.todo ? `<div class="tdo${done ? ' done' : ''}">${done ? '✓ Super, erledigt!' : '→ ' + esc(st.todo)}</div>` : ''}
    <div class="tft">${last ? '' : '<button class="btn" id="tSkip">Beenden</button>'}${tut.i > 0 && !last ? '<button class="btn" id="tBack">Zurück</button>' : ''}<button class="btn primary" id="tNext">${last ? 'Los geht’s' : (st.todo && !done ? 'Überspringen' : 'Weiter')}</button></div>`;
  card.style.display = 'block';
  card.querySelector('#tNext').onclick = () => { if (last) endTutorial(); else { tut.i++; showTut(); } };
  card.querySelector('#tSkip') && (card.querySelector('#tSkip').onclick = endTutorial);
  card.querySelector('#tBack') && (card.querySelector('#tBack').onclick = () => { tut.i--; showTut(); });
  placeTut();
}
function placeTut() {
  if (!tut) return;
  const st = TUT[tut.i], card = $('#tcard'), spot = $('#spot');
  const el = st.target && root.querySelector(st.target);
  const cw = card.offsetWidth, ch = card.offsetHeight;
  if (!el) {
    spot.style.display = 'none';
    card.style.left = (innerWidth - cw) / 2 + 'px'; card.style.top = Math.max(12, (innerHeight - ch) / 2) + 'px';
    return;
  }
  const nodim = !!st.todo, r = el.getBoundingClientRect(), pad = st.nodim ? -4 : 6;
  spot.className = nodim ? 'nodim' : '';
  Object.assign(spot.style, {display: 'block', left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + 2 * pad + 'px', height: r.height + 2 * pad + 'px'});
  let x, y;
  if (nodim) { const sr = $('#stage').getBoundingClientRect(); x = sr.right - cw - 16; y = sr.top + 16; }
  else if (r.right + 16 + cw < innerWidth) { x = r.right + 16; y = r.top; }
  else if (r.left - 16 - cw > 0) { x = r.left - 16 - cw; y = r.top - ch / 2; }
  else if (r.bottom + 16 + ch < innerHeight) { x = r.left; y = r.bottom + 16; }
  else { x = r.left; y = r.top - ch - 16; }
  card.style.left = clamp(x, 12, innerWidth - cw - 12) + 'px';
  card.style.top = clamp(y, 12, innerHeight - ch - 12) + 'px';
}
addEventListener('resize', () => { placeTut(); scheduleRender(); });

/* =========================================================================
   Verkabelung der Oberfläche
   ========================================================================= */
$('#bFile').onclick = fileMenu;
$('#bUndo').onclick = undo;
$('#bRedo').onclick = redo;
$('#bPaste').onclick = pasteButton;
root.querySelectorAll('#segOrient button').forEach(b => b.onclick = () => setDefRot(+b.dataset.r));
$('#bRun').onclick = () => { running = !running; updateRunBtn(); };
$('#bStep').onclick = () => { if (running) { running = false; updateRunBtn(); } stepClocks(); };
$('#bTable').onclick = () => toggleTable();
$('#bTtClose').onclick = () => toggleTable(false);
$('#bTtRecalc').onclick = () => { computeTable(); ttScrollToCurrent(); };
$('#bTtCsv').onclick = ttCsv;
$('#ttWrap').addEventListener('scroll', () => ttPaint(), {passive: true});
$('#bChip').onclick = () => saveChipDialog(false);
$('#bHelp').onclick = openHelp;
$('#bBox').onclick = () => { boxMode = !boxMode; $('#bBox').classList.toggle('on', boxMode); toast(boxMode ? 'Auswahlrahmen an: Ziehen auf freier Fläche markiert Bauteile.' : 'Auswahlrahmen aus: Ziehen verschiebt die Arbeitsfläche.'); };
$('#bZin').onclick = () => { const r = svgEl.getBoundingClientRect(); zoomAt(r.left + r.width / 2, r.top + r.height / 2, 1.25); };
$('#bZout').onclick = () => { const r = svgEl.getBoundingClientRect(); zoomAt(r.left + r.width / 2, r.top + r.height / 2, 0.8); };
$('#bFit').onclick = fitView;
const editingText = () => /^(INPUT|TEXTAREA|SELECT)$/.test(root.activeElement?.tagName);
document.addEventListener('keydown', e => {
  if (!active) return;
  if (modalOpen()) { if (e.key === 'Escape') { const f = modalDismiss; modalDismiss = null; $('#modalBack').classList.remove('open'); $('#modalBack').innerHTML = ''; modalSeq++; if (f) f(); } return; }
  const mod = e.ctrlKey || e.metaKey, k = (e.key || '').toLowerCase();
  if (mod && k === 's') { e.preventDefault(); saveFile(e.shiftKey); return; }
  if (editingText()) return;
  if (e.key === ' ') { spaceDown = true; e.preventDefault(); return; }
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); deleteSelection(); }
  else if (mod && k === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
  else if (mod && (k === 'y' || (k === 'z' && e.shiftKey))) { e.preventDefault(); redo(); }
  else if (mod && k === 'd') { e.preventDefault(); duplicateSelection(); }
  else if (mod && k === 'a') { e.preventDefault(); setSel(circuit.comps.map(c => c.id)); clearTransient(); renderProps(); scheduleRender(); }
  else if (!mod && k === 'r' && selIds().length) { e.preventDefault(); rotateSelection(); }
  else if (e.key === 'Escape') { clearTransient(); selection = null; selBox = null; closeMenus(); renderProps(); updateStatus(); scheduleRender(); }
});
document.addEventListener('keyup', e => { if (e.key === ' ') spaceDown = false; });
const hasTextSel = () => { const s = window.getSelection && window.getSelection(); return !!s && String(s).length > 0; };
function onCopyCut(e, cut) {
  if (editingText() || modalOpen() || hasTextSel()) return;
  const f = makeFragment(selIds()); if (!f) return;
  const t = JSON.stringify(f);
  e.preventDefault(); e.clipboardData.setData('text/plain', t);
  clipText = t; clipSynced = true; pasteCount = 0;
  if (cut) deleteSelection();
  toast(`${cut ? 'Ausgeschnitten' : 'Kopiert'}: ${f.comps.length} Bauteil${f.comps.length === 1 ? '' : 'e'}.`);
}
document.addEventListener('copy', e => { if (active) onCopyCut(e, false); });
document.addEventListener('cut', e => { if (active) onCopyCut(e, true); });
document.addEventListener('paste', e => {
  if (!active) return;
  if (editingText() || modalOpen()) return;
  const t = e.clipboardData && e.clipboardData.getData('text');
  if (t && (looksLikePayload(t) || /LS[01]\.[A-Za-z0-9_-]{8,}/.test(t))) { e.preventDefault(); importText(t).catch(showError); }
  else if (clipText) { e.preventDefault(); importText(clipText).catch(showError); }
});

/* ---------- Einbettung ins Hyperbook ---------- */
let ready = false, looping = false, active = false, defaultState = null;
const storeId = host.id ? 'logik-simulator:' + host.id : null;
/* Der Store liegt je nach Hyperbook-Version unter hyperbook.store.db (aktuell) oder global als store */
function db() {
  if (!storeId) return null;
  if (typeof hyperbook !== 'undefined' && hyperbook.store && hyperbook.store.db) return hyperbook.store.db;
  if (typeof store !== 'undefined' && store) return store.db || (store.custom ? store : null);
  return null;
}
async function loadState() {
  const d = db(); if (!d) return null;
  try { const e = await d.custom.get(storeId); return e && e.payload ? JSON.parse(e.payload) : null; } catch (e) { return null; }
}
function saveState(json) {
  const d = db(); if (!d) return;
  d.custom.put({id: storeId, payload: json}).catch(() => {});
}
/* ---------- Vorlage in Textform ----------
   eingaenge: A, B=1        Schalter (=1: eingeschaltet)
   T = takt(2)              Takt mit 2 Hz (0.5, 1, 2, 4, 8)
   X = und(A, B, …)         und, oder (2–8 Eingänge), nicht, xor, nand, nor
   Zahl = anzeige(C, S)     Zahlenanzeige, höchstwertiges Bit zuerst
   ausgaenge: S, C          LEDs; ohne Angabe alle Gatter, die nichts weiter speisen
   # Kommentar
   Zeilen durch Zeilenumbruch oder ; getrennt. */
const DSL_GATES = {und: 'AND', oder: 'OR', nicht: 'NOT'};
const DSL_CHIPS = {xor: 'XOR', nand: 'NAND', nor: 'NOR'};
function dslError(msg, line) { return new Error(line ? `${msg}\nZeile: „${line}“` : msg); }
function parseDsl(text) {
  const lines = text.split(/[;\n]/).map(l => l.replace(/#.*$/, '').trim()).filter(Boolean);
  const nodes = [], by = new Map(); let outs = null; let tmp = 0;
  const NAME = /^[A-Za-zÄÖÜäöüß_][\wÄÖÜäöüß]*$/;
  const add = n => { if (by.has(n.name)) throw dslError(`„${n.name}“ ist doppelt vergeben.`); by.set(n.name, n); nodes.push(n); return n; };
  for (const line of lines) {
    let m = line.match(/^(eingaenge|eingänge|ausgaenge|ausgänge)\s*:\s*(.*)$/i);
    if (m) {
      const items = m[2].split(',').map(s => s.trim()).filter(Boolean);
      if (/^ein/i.test(m[1])) for (const it of items) {
        const [nm, v] = it.split('=').map(s => s.trim());
        if (!NAME.test(nm) || (v !== undefined && !/^[01]$/.test(v))) throw dslError(`Eingang „${it}“ verstehe ich nicht. Beispiel: A oder A=1`, line);
        add({name: nm, type: 'SWITCH', args: [], props: {on: v === '1' ? 1 : 0}});
      } else outs = (outs || []).concat(items);
      continue;
    }
    m = line.match(/^([^=\s]+)\s*=\s*([a-zA-ZäöüÄÖÜ]+)\s*\(([^)]*)\)$/);
    if (!m || !NAME.test(m[1])) throw dslError('Diese Zeile verstehe ich nicht. Beispiel: Y = und(A, B)', line);
    const [, name, kindRaw, argText] = m, kind = kindRaw.toLowerCase();
    const args = argText.split(',').map(s => s.trim()).filter(Boolean);
    if (kind === 'takt') {
      const f = args.length ? +args[0] : 1;
      if (!FREQS.includes(f)) throw dslError(`Ein Takt kann ${FREQS.join(', ')} Hz haben.`, line);
      add({name, type: 'CLOCK', args: [], props: {freq: f}}); continue;
    }
    for (const a of args) if (!by.has(a)) throw dslError(`„${a}“ ist noch nicht definiert. Eingänge und Gatter müssen vor ihrer Verwendung stehen.`, line);
    if (kind === 'anzeige') {
      if (args.length < 1 || args.length > MAX_DISPLAY_BITS) throw dslError(`Eine Anzeige hat 1 bis ${MAX_DISPLAY_BITS} Eingänge.`, line);
      add({name, type: 'NUMBER', args, props: {bits: args.length}, sink: true}); continue;
    }
    if (kind === 'nicht') {
      if (args.length !== 1) throw dslError('NICHT hat genau einen Eingang.', line);
      add({name, type: 'NOT', args, props: {}}); continue;
    }
    if (args.length < 2 || args.length > 8) throw dslError(`${kindRaw} braucht 2 bis 8 Eingänge.`, line);
    if (DSL_GATES[kind]) { add({name, type: DSL_GATES[kind], args, props: {n: args.length}}); continue; }
    if (kind === 'xor') {  // mehrere Eingänge: XOR-Bausteine hintereinander
      let prev = args[0];
      for (let i = 1; i < args.length; i++) {
        const nm = i === args.length - 1 ? name : `${name}_${++tmp}`;
        add({name: nm, type: 'CUSTOM', chip: ['xor', 2], args: [prev, args[i]], props: {}}); prev = nm;
      }
      continue;
    }
    if (DSL_CHIPS[kind]) { add({name, type: 'CUSTOM', chip: [kind, args.length], args, props: {}}); continue; }
    throw dslError(`Unbekanntes Bauteil „${kindRaw}“. Erlaubt: und, oder, nicht, xor, nand, nor, takt, anzeige.`, line);
  }
  if (!nodes.length) throw dslError('Die Vorlage ist leer.');
  const used = new Set(nodes.flatMap(n => n.args));
  if (!outs) outs = nodes.filter(n => !used.has(n.name) && !['SWITCH', 'CLOCK', 'NUMBER'].includes(n.type)).map(n => n.name);
  for (const o of outs) {
    if (!by.has(o)) throw dslError(`Ausgang „${o}“ ist nicht definiert.`);
    add({name: '→' + o, label: o, type: 'LED', args: [o], props: {color: 'green'}, sink: true});
  }
  return nodes;
}
/* Ebenen von oben nach unten (Signal ↓), in jeder Ebene unter die Quellen gerückt */
function layoutDsl(nodes, lib) {
  const by = new Map(nodes.map(n => [n.name, n]));
  const lv = n => n.lvl ?? (n.lvl = n.args.length ? 1 + Math.max(...n.args.map(a => lv(by.get(a)))) : 0);
  nodes.forEach(lv);
  const last = Math.max(0, ...nodes.filter(n => !n.sink).map(n => n.lvl)) + 1;
  nodes.filter(n => n.sink).forEach(n => n.lvl = last);
  const ids = new Set(), comps = [], wires = [];
  for (const n of nodes) {
    let id = 'g_' + n.name.replace(/[^\w]/g, '_'); while (ids.has(id)) id += '_'; ids.add(id);
    n.comp = {id, type: n.type, x: 0, y: 0, rot: 1, label: n.label ?? (['SWITCH', 'CLOCK', 'NUMBER'].includes(n.type) ? n.name : ''), props: n.props};
    if (n.def) n.comp.def = n.def;
    n.g = geom(n.comp, lib);
    comps.push(n.comp);
  }
  let y = 0;
  for (let L = 0; L <= last; L++) {
    const row = nodes.filter(n => n.lvl === L);
    if (!row.length) continue;
    for (const n of row) n.want = n.args.length ? n.args.reduce((s, a, i) => { const src = by.get(a); return s + src.comp.x + src.g.outs[0].x - n.g.ins[i].x; }, 0) / n.args.length : null;
    if (L > 0) row.sort((a, b) => a.want - b.want);
    let cursor = -Infinity;
    for (const n of row) {
      const x = snap10(Math.max(n.want ?? cursor, cursor === -Infinity ? 0 : cursor));
      n.comp.x = x; n.comp.y = y; cursor = x + n.g.w + 40;
    }
    y = snap10(y + Math.max(...row.map(n => n.g.h)) + 70);
  }
  let k = 0;
  for (const n of nodes) n.args.forEach((a, i) => wires.push({id: 'w' + (++k), from: {c: by.get(a).comp.id, p: 0}, to: {c: n.comp.id, p: i}}));
  return {comps, wires};
}
/* XOR, NAND, NOR gibt es nicht als Gatter: als Baustein aus UND, ODER, NICHT erzeugen */
function dslChip(kind, n, lib) {
  const id = `vorlage-${kind}${n}`;
  if (lib[id]) return id;
  const pins = range(n).map(i => String.fromCharCode(65 + i));
  const inner = kind === 'xor' ? 'X = oder(A, B); U = und(A, B); N = nicht(U); Y = und(X, N)'
    : `Z = ${kind === 'nand' ? 'und' : 'oder'}(${pins.join(', ')}); Y = nicht(Z)`;
  const nodes = parseDsl(`eingaenge: ${pins.join(', ')}; ${inner}; ausgaenge: Y`);
  const circ = layoutDsl(nodes, lib);
  const name = DSL_CHIPS[kind] + (n > 2 ? n : '');
  const ins = nodes.filter(x => x.type === 'SWITCH'), led = nodes.find(x => x.type === 'LED');
  lib[id] = {id, name, color: {xor: '#dbeafe', nand: '#fef3c7', nor: '#dcfce7'}[kind], modified: 1,
    inputs: ins.map(x => ({id: x.comp.id, name: x.name})), outputs: [{id: led.comp.id, name: 'Y'}], circuit: circ};
  return id;
}
function dslToPayload(text) {
  const nodes = parseDsl(text), lib = {};
  for (const n of nodes) if (n.chip) n.def = dslChip(n.chip[0], n.chip[1], lib);
  return {app: 'logiksim', v: 2, kind: 'circuit', circuit: layoutDsl(nodes, lib), library: lib};
}
/* Vorlage: Textform im Element, Teilen-Code (Attribut vorlage oder Text) oder JSON einer gespeicherten Datei */
async function readDefault() {
  const t = (host.getAttribute('vorlage') || host.textContent || '').trim();
  if (!t) return null;
  try {
    let p = t.startsWith('{') ? JSON.parse(t) : /^LS[01]\./.test(t) ? await decodeCode(t) : dslToPayload(t);
    if (p && p.format === 'logikwerk') p = fromLogikwerk(p);
    if (!p || p.app !== 'logiksim') throw new Error('keine Logiksimulator-Daten');
    return {v: 2, circuit: p.kind === 'circuit' ? p.circuit : {comps: [], wires: []}, library: p.library || {}};
  } catch (e) {
    console.warn('logik-simulator: Vorlage nicht lesbar', e);
    showError(new Error('Die Vorlage dieses Simulators ist fehlerhaft: ' + e.message));
    return null;
  }
}
function resetAll() {
  if (tut) endTutorial();
  closeMenus();
  editing = null; selection = null; pendingPin = null; fileHandle = null;
  circuit = {comps: [], wires: []}; library = {};
  if (defaultState) restore(Object.assign(clone(defaultState), {settings, tutorialDone}));
  undoStack = []; redoStack = [];
  sanitizeAll(); updateOrientBtns(); updateUndoBtns();
  buildPalette(); rebuild(); updateEditBanner(); fitView(); persist();
  toast(defaultState ? 'Die Vorlage ist wiederhergestellt.' : 'Die Arbeitsfläche ist leer.');
}
$('#bReset').onclick = () => confirmBox('Zurücksetzen?',
  (defaultState ? 'Die Schaltung wird auf die Vorlage zurückgesetzt.' : 'Die Arbeitsfläche wird geleert.') +
  ' Deine Änderungen und eigenen Bausteine gehen dabei verloren.', 'Zurücksetzen', resetAll, true);
if (host.requestFullscreen) {
  $('#bFull').onclick = () => document.fullscreenElement === host ? document.exitFullscreen() : host.requestFullscreen().catch(() => {});
  document.addEventListener('fullscreenchange', () => { if (ready) requestAnimationFrame(() => { fitView(); placeTut(); }); });
} else $('#bFull').style.display = 'none';
document.addEventListener('pointerdown', e => { active = e.composedPath().includes(host); }, true);
document.addEventListener('focusin', e => { active = e.composedPath().includes(host); });
host._resume = () => { if (ready && !looping) { looping = true; lastT = performance.now(); requestAnimationFrame(loop); } };

/* ---------- Hauptschleife ---------- */
let lastT = performance.now();
function loop(t) {
  const dt = Math.min(0.25, (t - lastT) / 1000); lastT = t;
  if (net) {
    if (running) for (const ck of net.clocks) { ck.acc += dt; const half = 1 / (2 * ck.freq); if (ck.acc >= half) { ck.acc -= half; if (ck.acc > half) ck.acc = 0; toggleClock(ck); } }
    oscTmp.fill(0);
    const busy = settle(30000, oscTmp);
    if (busy) oscMark.set(oscTmp);
    if (busy !== unstable) { unstable = busy; if (!busy) oscMark.fill(0); updateStatus(); sigChanged = true; }
  }
  if (sigChanged) {
    sigChanged = false; scheduleRender();
    if (tt.open && tt.data && ttCurrentRow() !== tt.lastCur) { ttPaint(); ttScrollToCurrent(); }
    if (tut) tutorialCheck();
  }
  if (host.isConnected) requestAnimationFrame(loop); else looping = false;
}

/* ---------- Start ---------- */
async function init() {
  defaultState = await readDefault();
  if (!restore(await loadState()) && defaultState) restore(defaultState);
  sanitizeAll();
  updateOrientBtns(); updateRunBtn(); updateUndoBtns();
  buildPalette(); rebuild(); updateEditBanner();
  ready = true;
  requestAnimationFrame(() => { fitView(); });
  looping = true; requestAnimationFrame(loop);
}
host.LS = {get circuit() { return circuit; }, set circuit(c) { circuit = c; }, get library() { return library; }, get selection() { return selection; }, rebuild, compile, computeTable, get tt() { return tt; },
  encodeCode, decodeCode, importPayload, payloadCircuit, payloadChip, addComp, connect, get net() { return net; }, get val() { return val; }, settle, setDefRot, loadExample, EXAMPLES,
  inVal, outVal, chipIO, startEditDef, applyEdit, toggleTable, get unstable() { return unstable; }, setSel, rotateSelection, makeFragment, pasteFragment, analyzeSelection, buildComponent,
  buildExportSvg, svgToPngBlob, wireRoute, startBranch, connectBranch, fromLogikwerk, normalizeCircuit, sceneMarkup, get editing() { return editing; }, duplicateSelection};
init();

}

/* Hyperbook lädt dock.js/dock.css nur für Direktiven mit dock (remarkDock), nicht für
   eigene Elemente: dann selbst nachladen – aus demselben Asset-Ordner, einmal je Seite. */
function ladeDock() {
  if (window.__logikSimDock || document.querySelector('script[src*="/dock.js"]')) return;
  const ref = document.querySelector('script[src*="/__hyperbook_assets/"]');
  if (!ref) return;
  window.__logikSimDock = true;
  const base = ref.src.replace(/[^/?]*(\?.*)?$/, ''), v = (ref.src.match(/\?v=[^&]*/) || [''])[0];
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = base + 'dock.css' + v;
  const js = document.createElement('script'); js.src = base + 'dock.js' + v;
  document.head.append(css, js);
}

class LogikSimulator extends HTMLElement {
  connectedCallback() {
    if (this._started) { if (this._resume) this._resume(); return; }
    this._started = true;
    // dock="Logiksimulator: …" wie bei den Hyperbook-Direktiven; dock.js sucht beim
    // DOMContentLoaded nach data-dock, das Element ist dann schon verbunden.
    if (this.hasAttribute('dock') && !this.hasAttribute('data-dock')) this.setAttribute('data-dock', this.getAttribute('dock') || 'Logiksimulator');
    if (this.hasAttribute('data-dock')) ladeDock();
    // Shadow Root sofort anhängen: verdeckt den Vorlagentext, bis der Simulator steht
    if (!this.shadowRoot) this.attachShadow({mode: 'open'});
    // Skripte stehen im <head>: auf die Kindknoten (Vorlage als Text) warten
    const start = () => logiksim(this);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
    else start();
  }
}
if (!customElements.get('logik-simulator')) customElements.define('logik-simulator', LogikSimulator);
})();
