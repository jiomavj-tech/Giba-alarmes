
// ═══ DESENHOS ═══ SVG próprio, sem reprodução de manual
const SVG = {};

// ── Emenda soldada, 4 etapas ──
SVG.emenda = `<svg viewBox="0 0 340 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Etapas da emenda soldada">
<style>
.cap{fill:#3D6EA5}.cob{fill:#C98A4B}.sol{fill:#B8BFC9}.tub{fill:#2E7D32;opacity:.85}
.lb{fill:#8992A0;font:600 10px ui-monospace,monospace;letter-spacing:.06em}
.nm{fill:#F5C518;font:700 12px ui-monospace,monospace}
.ln{stroke:#4A5260;stroke-width:1;stroke-dasharray:3 3}
.ar{stroke:#F5C518;stroke-width:1.4;fill:none}
</style>
<!-- 1 -->
<text class="nm" x="8" y="18">01</text><text class="lb" x="30" y="18">TUBO ANTES DE TUDO</text>
<rect class="cap" x="14" y="30" width="120" height="9" rx="4"/>
<rect class="tub" x="40" y="27" width="30" height="15" rx="3"/>
<rect class="cap" x="200" y="30" width="126" height="9" rx="4"/>
<rect class="cob" x="134" y="32" width="26" height="5" rx="2"/>
<rect class="cob" x="180" y="32" width="20" height="5" rx="2"/>
<path class="ar" d="M55 50 v10"/><text class="lb" x="66" y="58">enfie o termorretrátil e empurre longe</text>
<!-- 2 -->
<text class="nm" x="8" y="92">02</text><text class="lb" x="30" y="92">TORÇA — EMENDA MECÂNICA</text>
<rect class="cap" x="14" y="104" width="112" height="9" rx="4"/>
<rect class="cap" x="214" y="104" width="112" height="9" rx="4"/>
<path d="M126 108.5 q10 -7 20 0 q10 7 20 0 q10 -7 20 0 q10 7 20 0" stroke="#C98A4B" stroke-width="5" fill="none" stroke-linecap="round"/>
<path class="ar" d="M170 124 v10"/><text class="lb" x="30" y="140">precisa ficar firme ANTES da solda</text>
<!-- 3 -->
<text class="nm" x="8" y="172">03</text><text class="lb" x="30" y="172">FERRO NO FIO, SOLDA EM CIMA</text>
<rect class="cap" x="14" y="184" width="112" height="9" rx="4"/>
<rect class="cap" x="214" y="184" width="112" height="9" rx="4"/>
<rect class="sol" x="126" y="181" width="88" height="15" rx="7"/>
<path d="M150 218 l-16 22" stroke="#8992A0" stroke-width="7" stroke-linecap="round"/>
<path d="M150 218 l-6 8" stroke="#C0C0C0" stroke-width="4" stroke-linecap="round"/>
<text class="lb" x="112" y="252">ferro por baixo</text>
<path d="M190 172 l14 -16" stroke="#C0C0C0" stroke-width="3" stroke-linecap="round"/>
<text class="lb" x="212" y="152">solda</text>
<path class="ar" d="M175 200 v14"/>
<!-- 4 -->
<text class="nm" x="8" y="278">04</text><text class="lb" x="30" y="278">PUXE O TUBO E AQUEÇA</text>
<rect class="cap" x="14" y="288" width="112" height="9" rx="4"/>
<rect class="cap" x="214" y="288" width="112" height="9" rx="4"/>
<rect class="tub" x="118" y="284" width="104" height="17" rx="5"/>
</svg>`;

// ── Preparar o cabo coaxial ──
SVG.coaxial = `<svg viewBox="0 0 340 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Preparo do cabo coaxial">
<style>
.cp{fill:#22262E;stroke:#3A4150;stroke-width:1}.ml{fill:#9E9E9E}.di{fill:#E8E4DA}
.nu{fill:#C98A4B}.lb{fill:#8992A0;font:600 10px ui-monospace,monospace;letter-spacing:.06em}
.nm{fill:#F5C518;font:700 12px ui-monospace,monospace}
.er{fill:#E5484D;font:700 10px ui-monospace,monospace}
.gd{stroke:#30A46C;stroke-width:1.6;fill:none}.bd{stroke:#E5484D;stroke-width:1.6;fill:none}
</style>
<text class="nm" x="8" y="18">01</text><text class="lb" x="30" y="18">CABO INTEIRO — AS QUATRO CAMADAS</text>
<rect class="cp" x="14" y="30" width="312" height="26" rx="4"/>
<rect class="ml" x="14" y="36" width="312" height="14" rx="2" opacity=".5"/>
<rect class="di" x="14" y="39" width="312" height="8" rx="2" opacity=".6"/>
<rect class="nu" x="14" y="41" width="312" height="4" rx="2"/>
<text class="lb" x="14" y="70">capa · malha · dielétrico · núcleo</text>

<text class="nm" x="8" y="104">02</text><text class="lb" x="30" y="104">DESCASQUE A CAPA, PRESERVE A MALHA</text>
<rect class="cp" x="14" y="116" width="180" height="26" rx="4"/>
<rect class="ml" x="194" y="122" width="80" height="14" rx="2"/>
<rect class="di" x="274" y="124" width="34" height="10" rx="2"/>
<rect class="nu" x="308" y="126" width="20" height="5" rx="2"/>
<text class="lb" x="196" y="158">15 mm</text><text class="lb" x="278" y="158">5 mm</text>

<text class="nm" x="8" y="190">03</text><text class="lb" x="30" y="190">DOBRE A MALHA PARA TRÁS</text>
<rect class="cp" x="14" y="202" width="170" height="26" rx="4"/>
<path d="M184 206 q26 -12 46 -2" stroke="#9E9E9E" stroke-width="4" fill="none"/>
<path d="M184 224 q26 12 46 2" stroke="#9E9E9E" stroke-width="4" fill="none"/>
<rect class="di" x="228" y="210" width="42" height="10" rx="2"/>
<rect class="nu" x="270" y="212" width="46" height="5" rx="2"/>
<circle class="gd" cx="300" cy="214" r="13"/>
<text class="lb" x="14" y="245">núcleo limpo, sem nenhum fio da malha por perto</text>
</svg>`;

// ── O erro do fiozinho ──
SVG.curto = `<svg viewBox="0 0 340 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fio da malha causando curto">
<style>.cp{fill:#22262E;stroke:#3A4150}.ml{fill:#9E9E9E}.di{fill:#E8E4DA}.nu{fill:#C98A4B}
.lb{fill:#8992A0;font:600 10px ui-monospace,monospace}.er{fill:#E5484D;font:700 11px ui-monospace,monospace}</style>
<rect class="cp" x="14" y="30" width="150" height="24" rx="4"/>
<path d="M164 34 q24 -10 42 -2" stroke="#9E9E9E" stroke-width="4" fill="none"/>
<path d="M164 50 q24 10 42 2" stroke="#9E9E9E" stroke-width="4" fill="none"/>
<rect class="di" x="204" y="36" width="40" height="10" rx="2"/>
<rect class="nu" x="244" y="38" width="72" height="5" rx="2"/>
<path d="M186 40 q40 -6 76 1" stroke="#E5484D" stroke-width="2" fill="none"/>
<circle cx="262" cy="41" r="14" fill="none" stroke="#E5484D" stroke-width="1.6"/>
<text class="er" x="14" y="82">UM FIO DA MALHA NO NÚCLEO</text>
<text class="lb" x="14" y="100">É o curto que causa chuvisco.</text>
<text class="lb" x="14" y="116">Olhe contra a luz e teste continuidade.</text>
</svg>`;

// ── Resistor em série (zona) ──
SVG.serie = `<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Resistor em série na zona">
<style>.bx{fill:#1E222A;stroke:#3A4150;stroke-width:1.4}.wr{stroke:#8992A0;stroke-width:2.4;fill:none}
.rs{fill:#D9CBA8}.fx{fill:#C62828}.lb{fill:#8992A0;font:600 10px ui-monospace,monospace;letter-spacing:.05em}
.tt{fill:#EDEFF2;font:600 11px -apple-system,sans-serif}.am{fill:#F5C518;font:700 10px ui-monospace,monospace}</style>
<rect class="bx" x="14" y="14" width="96" height="42" rx="5"/>
<text class="tt" x="30" y="32">CENTRAL</text><text class="lb" x="30" y="46">Z1    COM</text>
<circle cx="36" cy="56" r="3" fill="#8992A0"/><circle cx="86" cy="56" r="3" fill="#8992A0"/>
<rect class="bx" x="212" y="130" width="112" height="46" rx="5"/>
<text class="tt" x="228" y="150">SENSOR</text><text class="lb" x="228" y="165">ALARM   NF</text>
<circle cx="234" cy="130" r="3" fill="#8992A0"/><circle cx="300" cy="130" r="3" fill="#8992A0"/>
<path class="wr" d="M36 56 v40 h130 v-6"/>
<rect class="rs" x="152" y="72" width="30" height="18" rx="3"/>
<rect class="fx" x="158" y="72" width="3" height="18"/><rect class="fx" x="165" y="72" width="3" height="18"/>
<rect class="fx" x="172" y="72" width="3" height="18"/>
<path class="wr" d="M166 72 v-8 h68 v66"/>
<path class="wr" d="M86 56 v100 h114"/>
<path class="wr" d="M200 156 h12"/>
<text class="am" x="130" y="106">RESISTOR EM SÉRIE</text>
<text class="lb" x="130" y="120">no meio do caminho, junto do sensor</text>
</svg>`;

// ── Resistor em paralelo (sirene) ──
SVG.paralelo = `<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Resistor em paralelo na sirene">
<style>.bx{fill:#1E222A;stroke:#3A4150;stroke-width:1.4}.wr{stroke:#8992A0;stroke-width:2.4;fill:none}
.rs{fill:#D9CBA8}.fx{fill:#C62828}.lb{fill:#8992A0;font:600 10px ui-monospace,monospace;letter-spacing:.05em}
.tt{fill:#EDEFF2;font:600 11px -apple-system,sans-serif}.am{fill:#F5C518;font:700 10px ui-monospace,monospace}</style>
<rect class="bx" x="14" y="14" width="96" height="42" rx="5"/>
<text class="tt" x="26" y="32">CENTRAL</text><text class="lb" x="26" y="46">SIR+   SIR−</text>
<circle cx="36" cy="56" r="3" fill="#8992A0"/><circle cx="86" cy="56" r="3" fill="#8992A0"/>
<rect class="bx" x="228" y="120" width="96" height="52" rx="5"/>
<text class="tt" x="248" y="144">SIRENE</text>
<circle cx="248" cy="120" r="3" fill="#8992A0"/><circle cx="304" cy="120" r="3" fill="#8992A0"/>
<path class="wr" d="M36 56 v64 h212"/>
<path class="wr" d="M86 56 v40 h218 v24"/>
<rect class="rs" x="255" y="82" width="30" height="18" rx="3"/>
<rect class="fx" x="261" y="82" width="3" height="18"/><rect class="fx" x="268" y="82" width="3" height="18"/>
<rect class="fx" x="275" y="82" width="3" height="18"/>
<path class="wr" d="M255 91 h-7 v29"/>
<path class="wr" d="M285 91 h19"/>
<text class="am" x="24" y="150">RESISTOR EM PARALELO</text>
<text class="lb" x="24" y="164">atravessado, junto da sirene</text>
<text class="lb" x="24" y="178">Intelbras: 2K2 Ω</text>
</svg>`;

// ── Os três estados que a central lê ──
SVG.estados = `<svg viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Os três estados de uma zona com resistor">
<style>.wr{stroke:#8992A0;stroke-width:2.2;fill:none}.rs{fill:#D9CBA8}.fx{fill:#C62828}
.lb{fill:#8992A0;font:600 9.5px ui-monospace,monospace}.ok{fill:#30A46C;font:700 11px ui-monospace,monospace}
.bad{fill:#E5484D;font:700 11px ui-monospace,monospace}.cut{stroke:#E5484D;stroke-width:2.4}</style>
<!-- normal -->
<text class="ok" x="14" y="20">NORMAL</text>
<path class="wr" d="M14 40 h58"/><rect class="rs" x="72" y="32" width="26" height="16" rx="3"/>
<rect class="fx" x="77" y="32" width="3" height="16"/><rect class="fx" x="83" y="32" width="3" height="16"/>
<rect class="fx" x="89" y="32" width="3" height="16"/>
<path class="wr" d="M98 40 h40"/><path class="wr" d="M138 40 h6 m8 0 h6"/>
<circle cx="147" cy="40" r="4" fill="none" stroke="#8992A0" stroke-width="1.6"/>
<path class="wr" d="M158 40 h50"/>
<text class="lb" x="216" y="36">a central lê o valor</text><text class="lb" x="216" y="49">do resistor</text>
<!-- aberto -->
<text class="bad" x="14" y="106">FIO CORTADO</text>
<path class="wr" d="M14 126 h58"/><rect class="rs" x="72" y="118" width="26" height="16" rx="3"/>
<rect class="fx" x="77" y="118" width="3" height="16"/><rect class="fx" x="83" y="118" width="3" height="16"/>
<rect class="fx" x="89" y="118" width="3" height="16"/>
<path class="wr" d="M98 126 h30"/><path class="cut" d="M132 116 l14 20 M146 116 l-14 20"/>
<path class="wr" d="M150 126 h58"/>
<text class="lb" x="216" y="122">resistência infinita</text><text class="lb" x="216" y="135">= violação</text>
<!-- curto -->
<text class="bad" x="14" y="192">FIO EM CURTO</text>
<path class="wr" d="M14 212 h58"/><rect class="rs" x="72" y="204" width="26" height="16" rx="3"/>
<rect class="fx" x="77" y="204" width="3" height="16"/><rect class="fx" x="83" y="204" width="3" height="16"/>
<rect class="fx" x="89" y="204" width="3" height="16"/>
<path class="wr" d="M98 212 h110"/>
<path d="M60 212 q22 -26 52 0" stroke="#E5484D" stroke-width="2.4" fill="none"/>
<text class="lb" x="216" y="208">resistência zero</text><text class="lb" x="216" y="221">= sabotagem</text>
</svg>`;

// ── Onde o resistor NÃO pode ficar ──
SVG.errado = `<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Resistor no lugar errado">
<style>.bx{fill:#1E222A;stroke:#3A4150;stroke-width:1.4}.wr{stroke:#8992A0;stroke-width:2.4;fill:none}
.rs{fill:#D9CBA8}.fx{fill:#C62828}.lb{fill:#8992A0;font:600 10px ui-monospace,monospace}
.tt{fill:#EDEFF2;font:600 11px -apple-system,sans-serif}
.bad{fill:#E5484D;font:700 10px ui-monospace,monospace}
.desp{stroke:#E5484D;stroke-width:2.4;stroke-dasharray:5 4;fill:none}</style>
<rect class="bx" x="14" y="14" width="90" height="40" rx="5"/>
<text class="tt" x="28" y="38">CENTRAL</text>
<rect class="rs" x="108" y="26" width="28" height="16" rx="3"/>
<rect class="fx" x="113" y="26" width="3" height="16"/><rect class="fx" x="119" y="26" width="3" height="16"/>
<rect class="fx" x="125" y="26" width="3" height="16"/>
<path class="desp" d="M136 34 h170"/>
<rect class="bx" x="240" y="90" width="86" height="40" rx="5"/>
<text class="tt" x="256" y="114">SENSOR</text>
<path class="desp" d="M306 34 v56"/>
<path d="M150 60 l150 0" stroke="none"/>
<text class="bad" x="150" y="62">TODO ESTE TRECHO FICA DESPROTEGIDO</text>
<text class="lb" x="14" y="148">Resistor na régua da central:</text>
<text class="lb" x="14" y="163">o corte lá fora não muda o que ela lê.</text>
</svg>`;

// ── Borne de parafuso ──
SVG.borne = `<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Certo e errado no borne">
<style>.bo{fill:#2A2F38;stroke:#4A5260;stroke-width:1.4}.pf{fill:#8992A0}
.cap{fill:#3D6EA5}.cob{fill:#C98A4B}
.lb{fill:#8992A0;font:600 9.5px ui-monospace,monospace}
.ok{fill:#30A46C;font:700 11px ui-monospace,monospace}.bad{fill:#E5484D;font:700 11px ui-monospace,monospace}</style>
<text class="ok" x="14" y="18">CERTO</text>
<rect class="bo" x="14" y="28" width="86" height="46" rx="4"/>
<circle class="pf" cx="57" cy="38" r="7"/><rect fill="#2A2F38" x="52" y="37" width="10" height="2"/>
<rect class="cob" x="100" y="49" width="30" height="6" rx="2"/>
<rect class="cap" x="130" y="47" width="86" height="10" rx="4"/>
<text class="lb" x="224" y="47">só o metal entra</text>
<text class="lb" x="224" y="61">no borne</text>

<text class="bad" x="14" y="116">ERRADO — ISOLAMENTO PRESO</text>
<rect class="bo" x="14" y="126" width="86" height="46" rx="4"/>
<circle class="pf" cx="57" cy="136" r="7"/><rect fill="#2A2F38" x="52" y="135" width="10" height="2"/>
<rect class="cap" x="60" y="145" width="90" height="10" rx="4"/>
<rect class="cob" x="150" y="147" width="26" height="6" rx="2"/>
<text class="lb" x="184" y="145">o parafuso aperta o plástico</text>
<text class="lb" x="184" y="159">e não conduz nada</text>
<text class="lb" x="14" y="192">Depois de apertar, puxe o fio.</text>
<text class="lb" x="14" y="205">Se deslizar, não estava apertado.</text>
</svg>`;
