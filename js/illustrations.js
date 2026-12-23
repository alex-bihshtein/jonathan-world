// Storybook SVG Scenes for Jonathan's World
// ViewBox: 0 0 1200 750 — generous spacing, forgiving toddler hit-pads,
// and personalized home rooms modeled after Jonathan's real home!

window.JW = window.JW || {};
window.JW.renderSceneSVG = function renderSceneSVG(sceneId, toggleStates = {}, lang = 'ru') {
  switch (sceneId) {
    case 'farm':
      return renderFarmScene();
    case 'safari':
      return renderSafariScene();
    case 'forest':
      return renderForestScene();
    case 'kitchen':
      return renderKitchenScene(toggleStates, lang);
    case 'living':
      return renderLivingRoomScene(toggleStates, lang);
    case 'home':
      return renderCozyHomeScene(toggleStates, lang);
    default:
      return renderFarmScene();
  }
};

function renderFarmScene() {
  return `
  <svg class="scene-svg" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sunny Farm">
    <defs>
      <linearGradient id="farmSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#87DCFF"/>
        <stop offset="100%" stop-color="#D9F5FF"/>
      </linearGradient>
      <linearGradient id="farmHillBack" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8CD96B"/>
        <stop offset="100%" stop-color="#68BE49"/>
      </linearGradient>
      <linearGradient id="farmHillFront" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#76CC56"/>
        <stop offset="100%" stop-color="#53A838"/>
      </linearGradient>
      <linearGradient id="pondGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#5CC8FF"/>
        <stop offset="100%" stop-color="#2B9CE6"/>
      </linearGradient>
    </defs>

    <!-- Sky & Sun -->
    <rect width="1200" height="750" fill="url(#farmSky)"/>
    <circle cx="135" cy="110" r="68" fill="#FFE66D" opacity="0.45"/>
    <circle cx="135" cy="110" r="48" fill="#FFD43B"/>

    <!-- Fluffy Clouds -->
    <g fill="#FFFFFF" opacity="0.92">
      <circle cx="340" cy="110" r="32"/><circle cx="375" cy="98" r="40"/><circle cx="415" cy="110" r="30"/>
      <circle cx="960" cy="125" r="28"/><circle cx="995" cy="112" r="36"/><circle cx="1032" cy="125" r="27"/>
    </g>

    <!-- Rolling Hills -->
    <path d="M0 320 Q320 230 660 305 T1200 285 L1200 750 L0 750 Z" fill="url(#farmHillBack)"/>

    <!-- Background Red Barn -->
    <g transform="translate(690, 130)">
      <polygon points="105,0 20,65 190,65" fill="#B8292F"/>
      <rect x="32" y="65" width="146" height="120" rx="6" fill="#E03E45"/>
      <polygon points="105,8 28,65 182,65" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linejoin="round"/>
      <rect x="78" y="108" width="54" height="77" rx="4" fill="#8E1E24" stroke="#FFFFFF" stroke-width="5"/>
      <line x1="78" y1="108" x2="132" y2="185" stroke="#FFFFFF" stroke-width="4"/>
      <line x1="132" y1="108" x2="78" y2="185" stroke="#FFFFFF" stroke-width="4"/>
      <rect x="88" y="34" width="34" height="24" rx="3" fill="#5A1519" stroke="#FFFFFF" stroke-width="4"/>
    </g>

    <!-- Wooden Fence -->
    <g stroke="#C68B59" stroke-width="10" stroke-linecap="round">
      <line x1="40" y1="275" x2="40" y2="330"/>
      <line x1="120" y1="265" x2="120" y2="320"/>
      <line x1="200" y1="258" x2="200" y2="313"/>
      <line x1="280" y1="255" x2="280" y2="310"/>
      <line x1="30" y1="282" x2="295" y2="266" stroke-width="8"/>
      <line x1="30" y1="306" x2="295" y2="290" stroke-width="8"/>
    </g>

    <!-- Foreground Meadow & Dirt Path -->
    <path d="M0 410 Q420 355 820 405 T1200 390 L1200 750 L0 750 Z" fill="url(#farmHillFront)"/>
    <path d="M510 750 Q560 585 690 480 Q760 430 795 315 L845 315 Q825 445 765 510 Q660 615 645 750 Z" fill="#F2D29B" opacity="0.72"/>

    <!-- Blue Duck Pond -->
    <ellipse cx="1000" cy="605" rx="175" ry="92" fill="#A5E187"/>
    <ellipse cx="1000" cy="608" rx="158" ry="78" fill="url(#pondGrad)"/>
    <path d="M895 605 Q945 592 995 605" stroke="#9EE0FF" stroke-width="5" stroke-linecap="round" fill="none"/>

    <!-- Little Wildflowers -->
    <g fill="#FFF3B0">
      <circle cx="90" cy="630" r="7"/><circle cx="115" cy="650" r="6"/>
      <circle cx="570" cy="485" r="6"/><circle cx="1120" cy="455" r="7"/>
    </g>

    <!-- 1. COW -->
    <g class="scene-item" data-id="cow" transform="translate(205, 425)">
      <circle class="hit-pad" cx="0" cy="0" r="128" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="5" cy="88" rx="88" ry="18" fill="#000000" opacity="0.14"/>
        <path d="M-84 -10 Q-112 10 -102 45" stroke="#4A3F35" stroke-width="7" fill="none" stroke-linecap="round"/>
        <ellipse cx="-102" cy="48" rx="8" ry="12" fill="#3B312B"/>
        <rect x="-62" y="42" width="20" height="44" rx="9" fill="#FFFFFF"/>
        <rect x="-28" y="46" width="20" height="42" rx="9" fill="#FFFFFF"/>
        <rect x="18" y="46" width="20" height="42" rx="9" fill="#FFFFFF"/>
        <rect x="48" y="42" width="20" height="44" rx="9" fill="#FFFFFF"/>
        <rect x="-62" y="73" width="20" height="13" rx="5" fill="#3B312B"/>
        <rect x="-28" y="75" width="20" height="13" rx="5" fill="#3B312B"/>
        <rect x="18" y="75" width="20" height="13" rx="5" fill="#3B312B"/>
        <rect x="48" y="73" width="20" height="13" rx="5" fill="#3B312B"/>
        <ellipse cx="-2" cy="54" rx="22" ry="14" fill="#FFB5C2"/>
        <rect x="-82" y="-32" width="156" height="90" rx="44" fill="#FFFFFF" stroke="#E8ECEF" stroke-width="3"/>
        <ellipse cx="-38" cy="-4" rx="26" ry="20" fill="#2F2D2E"/>
        <ellipse cx="14" cy="20" rx="22" ry="16" fill="#2F2D2E"/>
        <circle cx="-8" cy="-18" r="13" fill="#2F2D2E"/>
        <g transform="translate(68, -28)">
          <ellipse cx="-36" cy="-18" rx="18" ry="10" transform="rotate(-20 -36 -18)" fill="#3B312B"/>
          <ellipse cx="36" cy="-18" rx="18" ry="10" transform="rotate(20 36 -18)" fill="#3B312B"/>
          <path d="M-20 -32 Q-24 -48 -10 -44" stroke="#F6D58E" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path d="M20 -32 Q24 -48 10 -44" stroke="#F6D58E" stroke-width="9" stroke-linecap="round" fill="none"/>
          <rect x="-36" y="-34" width="72" height="68" rx="30" fill="#FFFFFF" stroke="#E8ECEF" stroke-width="2"/>
          <ellipse cx="0" cy="18" rx="36" ry="24" fill="#FFC2CC"/>
          <circle cx="-13" cy="15" r="4.5" fill="#9E475B"/>
          <circle cx="13" cy="15" r="4.5" fill="#9E475B"/>
          <path d="M-11 26 Q0 35 11 26" stroke="#9E475B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <circle cx="-16" cy="-11" r="7" fill="#222222"/>
          <circle cx="16" cy="-11" r="7" fill="#222222"/>
          <circle cx="-14" cy="-13" r="2.5" fill="#FFFFFF"/>
          <circle cx="18" cy="-13" r="2.5" fill="#FFFFFF"/>
        </g>
      </g>
    </g>

    <!-- 2. SHEEP -->
    <g class="scene-item" data-id="sheep" transform="translate(525, 345)">
      <circle class="hit-pad" cx="0" cy="0" r="105" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="70" rx="68" ry="14" fill="#000000" opacity="0.13"/>
        <rect x="-38" y="34" width="13" height="34" rx="6" fill="#433A3F"/>
        <rect x="-16" y="36" width="13" height="34" rx="6" fill="#433A3F"/>
        <rect x="12" y="36" width="13" height="34" rx="6" fill="#433A3F"/>
        <rect x="34" y="34" width="13" height="34" rx="6" fill="#433A3F"/>
        <g fill="#FFFDF9" stroke="#EAE4DC" stroke-width="3">
          <circle cx="-42" cy="4" r="28"/>
          <circle cx="-18" cy="-18" r="30"/>
          <circle cx="16" cy="-18" r="30"/>
          <circle cx="40" cy="4" r="26"/>
          <circle cx="-18" cy="20" r="28"/>
          <circle cx="18" cy="20" r="28"/>
          <circle cx="0" cy="2" r="32" stroke="none"/>
        </g>
        <g transform="translate(46, -8)">
          <ellipse cx="-26" cy="-6" rx="14" ry="8" transform="rotate(-25 -26 -6)" fill="#433A3F"/>
          <ellipse cx="26" cy="-6" rx="14" ry="8" transform="rotate(25 26 -6)" fill="#433A3F"/>
          <ellipse cx="0" cy="2" rx="24" ry="27" fill="#433A3F"/>
          <circle cx="-8" cy="-22" r="11" fill="#FFFDF9"/>
          <circle cx="6" cy="-23" r="12" fill="#FFFDF9"/>
          <circle cx="0" cy="-18" r="10" fill="#FFFDF9"/>
          <circle cx="-9" cy="-2" r="5" fill="#FFFFFF"/>
          <circle cx="9" cy="-2" r="5" fill="#FFFFFF"/>
          <circle cx="-8" cy="-2" r="2.8" fill="#1D1D1D"/>
          <circle cx="10" cy="-2" r="2.8" fill="#1D1D1D"/>
          <ellipse cx="-14" cy="8" rx="4.5" ry="3" fill="#FF9EBB" opacity="0.65"/>
          <ellipse cx="14" cy="8" rx="4.5" ry="3" fill="#FF9EBB" opacity="0.65"/>
          <path d="M-6 13 Q0 19 6 13" stroke="#FFC2D1" stroke-width="3" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    </g>

    <!-- 3. CHICKEN -->
    <g class="scene-item" data-id="chicken" transform="translate(855, 360)">
      <circle class="hit-pad" cx="0" cy="0" r="95" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="56" rx="48" ry="11" fill="#000000" opacity="0.13"/>
        <line x1="-12" y1="32" x2="-12" y2="53" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
        <line x1="12" y1="32" x2="12" y2="53" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
        <path d="M-21 53 L-4 53 M1 53 L20 53" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
        <path d="M-34 -8 Q-65 -30 -52 -2 Q-68 -10 -48 12 Z" fill="#F59E0B"/>
        <circle cx="8" cy="-46" r="10" fill="#EF4444"/>
        <circle cx="20" cy="-48" r="11" fill="#EF4444"/>
        <circle cx="30" cy="-41" r="9" fill="#EF4444"/>
        <ellipse cx="0" cy="4" rx="44" ry="38" fill="#FFF8E7" stroke="#FDE68A" stroke-width="3"/>
        <circle cx="18" cy="-20" r="25" fill="#FFF8E7"/>
        <ellipse cx="-6" cy="8" rx="22" ry="15" transform="rotate(-10 -6 8)" fill="#FDE68A"/>
        <polygon points="40,-22 58,-15 40,-8" fill="#F59E0B"/>
        <ellipse cx="38" cy="-3" rx="6" ry="9" fill="#EF4444"/>
        <circle cx="26" cy="-22" r="5" fill="#1F2937"/>
        <circle cx="28" cy="-24" r="1.8" fill="#FFFFFF"/>
        <circle cx="22" cy="-11" r="5" fill="#FCA5A5" opacity="0.7"/>
      </g>
    </g>

    <!-- 4. DOG -->
    <g class="scene-item" data-id="dog" transform="translate(415, 585)">
      <circle class="hit-pad" cx="0" cy="0" r="112" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="70" rx="70" ry="15" fill="#000000" opacity="0.15"/>
        <path d="M-52 15 Q-86 -12 -74 -34" stroke="#E09F3E" stroke-width="14" stroke-linecap="round" fill="none"/>
        <ellipse cx="-10" cy="25" rx="52" ry="38" fill="#F4B95F"/>
        <ellipse cx="4" cy="30" rx="26" ry="25" fill="#FFF3D6"/>
        <ellipse cx="-42" cy="58" rx="16" ry="11" fill="#E09F3E"/>
        <ellipse cx="-8" cy="61" rx="15" ry="11" fill="#FFF3D6"/>
        <ellipse cx="24" cy="61" rx="15" ry="11" fill="#FFF3D6"/>
        <rect x="-12" y="-6" width="48" height="12" rx="6" fill="#EF4444"/>
        <circle cx="14" cy="8" r="7" fill="#FFD43B"/>
        <g transform="translate(14, -26)">
          <ellipse cx="-38" cy="4" rx="16" ry="30" transform="rotate(18 -38 4)" fill="#8D5524"/>
          <ellipse cx="38" cy="4" rx="16" ry="30" transform="rotate(-18 38 4)" fill="#8D5524"/>
          <circle cx="0" cy="-2" r="37" fill="#F4B95F"/>
          <ellipse cx="0" cy="10" rx="23" ry="17" fill="#FFF3D6"/>
          <ellipse cx="0" cy="3" rx="10" ry="7" fill="#3B281E"/>
          <path d="M-5 19 Q0 33 6 19 Z" fill="#FF758F"/>
          <path d="M-11 15 Q0 24 11 15" stroke="#3B281E" stroke-width="3.2" fill="none" stroke-linecap="round"/>
          <circle cx="-14" cy="-10" r="6.5" fill="#222222"/>
          <circle cx="14" cy="-10" r="6.5" fill="#222222"/>
          <circle cx="-12" cy="-12" r="2.3" fill="#FFFFFF"/>
          <circle cx="16" cy="-12" r="2.3" fill="#FFFFFF"/>
        </g>
      </g>
    </g>

    <!-- 5. CAT -->
    <g class="scene-item" data-id="cat" transform="translate(700, 565)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="64" rx="58" ry="13" fill="#000000" opacity="0.14"/>
        <path d="M36 36 Q78 24 68 -12 Q62 -28 48 -18" stroke="#FB923C" stroke-width="13" stroke-linecap="round" fill="none"/>
        <ellipse cx="0" cy="24" rx="38" ry="38" fill="#FB923C"/>
        <ellipse cx="0" cy="30" rx="20" ry="24" fill="#FFEDD5"/>
        <ellipse cx="-18" cy="56" rx="13" ry="9" fill="#FFEDD5"/>
        <ellipse cx="18" cy="56" rx="13" ry="9" fill="#FFEDD5"/>
        <g transform="translate(0, -24)">
          <polygon points="-32,-12 -26,-46 -4,-26" fill="#FB923C"/>
          <polygon points="-28,-16 -24,-38 -10,-25" fill="#FDA4AF"/>
          <polygon points="32,-12 26,-46 4,-26" fill="#FB923C"/>
          <polygon points="28,-16 24,-38 10,-25" fill="#FDA4AF"/>
          <ellipse cx="0" cy="0" rx="35" ry="30" fill="#FB923C"/>
          <path d="M0 -28 L0 -17 M-9 -26 L-6 -17 M9 -26 L6 -17" stroke="#EA580C" stroke-width="4" stroke-linecap="round"/>
          <g stroke="#7C2D12" stroke-width="2.5" stroke-linecap="round">
            <line x1="-24" y1="5" x2="-46" y2="1"/><line x1="-24" y1="11" x2="-46" y2="13"/>
            <line x1="24" y1="5" x2="46" y2="1"/><line x1="24" y1="11" x2="46" y2="13"/>
          </g>
          <circle cx="-13" cy="-4" r="6" fill="#1F2937"/>
          <circle cx="13" cy="-4" r="6" fill="#1F2937"/>
          <circle cx="-11" cy="-6" r="2.2" fill="#FFFFFF"/>
          <circle cx="15" cy="-6" r="2.2" fill="#FFFFFF"/>
          <polygon points="-5,6 5,6 0,12" fill="#F43F5E"/>
          <path d="M-8 15 Q-4 20 0 14 Q4 20 8 15" stroke="#7C2D12" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    </g>

    <!-- 6. DUCK -->
    <g class="scene-item" data-id="duck" transform="translate(1005, 585)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="36" rx="68" ry="18" fill="none" stroke="#BDF0FF" stroke-width="5"/>
        <path d="M-54 12 Q-52 42 4 42 Q54 42 52 8 Q34 -4 -10 0 Q-38 2 -54 12 Z" fill="#FFD43B"/>
        <ellipse cx="-4" cy="18" rx="25" ry="14" transform="rotate(-8 -4 18)" fill="#FCC419"/>
        <circle cx="-26" cy="-20" r="25" fill="#FFD43B"/>
        <path d="M-48 -22 Q-70 -22 -68 -13 Q-66 -6 -46 -10 Z" fill="#FF7A00"/>
        <circle cx="-33" cy="-24" r="5.5" fill="#1E293B"/>
        <circle cx="-34" cy="-26" r="2" fill="#FFFFFF"/>
        <circle cx="-25" cy="-13" r="5" fill="#FFA8A8" opacity="0.75"/>
      </g>
    </g>
  </svg>
  `;
}

function renderSafariScene() {
  return `
  <svg class="scene-svg" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Safari Friends">
    <defs>
      <linearGradient id="safariSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFE49E"/>
        <stop offset="100%" stop-color="#FFF7D6"/>
      </linearGradient>
      <linearGradient id="savannaBack" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F6CA69"/>
        <stop offset="100%" stop-color="#E5B048"/>
      </linearGradient>
      <linearGradient id="savannaFront" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#C2D868"/>
        <stop offset="100%" stop-color="#8FB339"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="750" fill="url(#safariSky)"/>
    <circle cx="1040" cy="110" r="64" fill="#FFD166" opacity="0.45"/>
    <circle cx="1040" cy="110" r="46" fill="#FFB703"/>

    <path d="M0 350 Q300 280 650 335 T1200 320 L1200 750 L0 750 Z" fill="url(#savannaBack)"/>

    <!-- Big Safari Tree -->
    <g>
      <path d="M620 430 Q630 270 600 175 L655 175 Q670 280 685 430 Z" fill="#8D5B3C"/>
      <path d="M625 215 Q520 175 450 185" stroke="#8D5B3C" stroke-width="20" stroke-linecap="round" fill="none"/>
      <path d="M645 205 Q770 160 885 185" stroke="#8D5B3C" stroke-width="18" stroke-linecap="round" fill="none"/>
      <ellipse cx="640" cy="115" rx="235" ry="62" fill="#5EA83C"/>
      <ellipse cx="470" cy="145" rx="115" ry="42" fill="#6BB946"/>
      <ellipse cx="830" cy="145" rx="125" ry="44" fill="#6BB946"/>
    </g>

    <path d="M0 445 Q420 390 830 435 T1200 420 L1200 750 L0 750 Z" fill="url(#savannaFront)"/>
    <ellipse cx="1030" cy="645" rx="165" ry="78" fill="#48CAE4"/>
    <ellipse cx="1045" cy="635" rx="58" ry="24" fill="#52B788"/>

    <!-- 1. GIRAFFE -->
    <g class="scene-item" data-id="giraffe" transform="translate(195, 415)">
      <rect class="hit-pad" x="-110" y="-230" width="220" height="390" rx="40" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="145" rx="74" ry="15" fill="#000000" opacity="0.14"/>
        <rect x="-46" y="65" width="15" height="78" rx="7" fill="#FCCA46"/>
        <rect x="-20" y="70" width="15" height="75" rx="7" fill="#FCCA46"/>
        <rect x="14" y="70" width="15" height="75" rx="7" fill="#FCCA46"/>
        <rect x="38" y="65" width="15" height="78" rx="7" fill="#FCCA46"/>
        <path d="M-56 35 Q-82 55 -74 84" stroke="#D97706" stroke-width="6" fill="none" stroke-linecap="round"/>
        <ellipse cx="-2" cy="36" rx="62" ry="42" fill="#FFD166"/>
        <path d="M12 10 L32 -145 L64 -140 L48 22 Z" fill="#FFD166"/>
        <g fill="#C86D25">
          <circle cx="-24" cy="28" r="12"/><circle cx="8" cy="44" r="11"/><circle cx="-6" cy="15" r="9"/>
          <circle cx="34" cy="-30" r="9"/><circle cx="42" cy="-75" r="10"/><circle cx="45" cy="-115" r="8"/>
        </g>
        <g transform="translate(54, -162)">
          <line x1="-10" y1="-26" x2="-14" y2="-46" stroke="#FCCA46" stroke-width="6" stroke-linecap="round"/>
          <line x1="10" y1="-26" x2="14" y2="-46" stroke="#FCCA46" stroke-width="6" stroke-linecap="round"/>
          <circle cx="-14" cy="-48" r="6" fill="#C86D25"/>
          <circle cx="14" cy="-48" r="6" fill="#C86D25"/>
          <ellipse cx="-28" cy="-14" rx="14" ry="7" transform="rotate(-20 -28 -14)" fill="#FFD166"/>
          <ellipse cx="28" cy="-14" rx="14" ry="7" transform="rotate(20 28 -14)" fill="#FFD166"/>
          <ellipse cx="4" cy="-4" rx="30" ry="26" fill="#FFD166"/>
          <ellipse cx="10" cy="10" rx="22" ry="15" fill="#FFE8A3"/>
          <circle cx="-4" cy="-10" r="5.5" fill="#1F2937"/>
          <circle cx="17" cy="-10" r="5.5" fill="#1F2937"/>
          <circle cx="-2" cy="-12" r="2" fill="#FFFFFF"/>
          <circle cx="19" cy="-12" r="2" fill="#FFFFFF"/>
          <path d="M2 13 Q10 20 19 13" stroke="#9A4E16" stroke-width="3" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    </g>

    <!-- 2. MONKEY -->
    <g class="scene-item" data-id="monkey" transform="translate(520, 250)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <path d="M26 24 Q68 10 56 -42 Q48 -68 28 -56" stroke="#8D5524" stroke-width="10" stroke-linecap="round" fill="none"/>
        <ellipse cx="0" cy="28" rx="32" ry="36" fill="#8D5524"/>
        <ellipse cx="0" cy="30" rx="19" ry="24" fill="#F1C27D"/>
        <path d="M-26 12 Q-52 -10 -40 -36" stroke="#8D5524" stroke-width="12" stroke-linecap="round" fill="none"/>
        <path d="M26 12 Q48 28 38 48" stroke="#8D5524" stroke-width="12" stroke-linecap="round" fill="none"/>
        <ellipse cx="-16" cy="62" rx="13" ry="9" fill="#F1C27D"/>
        <ellipse cx="16" cy="62" rx="13" ry="9" fill="#F1C27D"/>
        <g transform="translate(0, -18)">
          <circle cx="-34" cy="0" r="14" fill="#8D5524"/>
          <circle cx="-34" cy="0" r="9" fill="#F1C27D"/>
          <circle cx="34" cy="0" r="14" fill="#8D5524"/>
          <circle cx="34" cy="0" r="9" fill="#F1C27D"/>
          <circle cx="0" cy="-2" r="30" fill="#8D5524"/>
          <circle cx="-10" cy="-6" r="14" fill="#F1C27D"/>
          <circle cx="10" cy="-6" r="14" fill="#F1C27D"/>
          <ellipse cx="0" cy="10" rx="22" ry="15" fill="#F1C27D"/>
          <circle cx="-10" cy="-6" r="5" fill="#1F2937"/>
          <circle cx="10" cy="-6" r="5" fill="#1F2937"/>
          <circle cx="-8" cy="-8" r="1.8" fill="#FFFFFF"/>
          <circle cx="12" cy="-8" r="1.8" fill="#FFFFFF"/>
          <path d="M-10 11 Q0 21 10 11" stroke="#5C3310" stroke-width="3" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    </g>

    <!-- 3. BIRD -->
    <g class="scene-item" data-id="bird" transform="translate(885, 190)">
      <circle class="hit-pad" cx="0" cy="0" r="92" fill="transparent"/>
      <g class="item-visual">
        <line x1="-8" y1="26" x2="-8" y2="40" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
        <line x1="8" y1="26" x2="8" y2="40" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
        <polygon points="28,8 62,-8 54,18" fill="#0284C7"/>
        <ellipse cx="0" cy="4" rx="36" ry="30" fill="#38BDF8"/>
        <ellipse cx="-6" cy="12" rx="22" ry="16" fill="#BAE6FD"/>
        <ellipse cx="8" cy="4" rx="18" ry="12" transform="rotate(-15 8 4)" fill="#0284C7"/>
        <path d="M-6 -25 Q0 -44 10 -28 Q18 -40 16 -23" fill="#38BDF8"/>
        <polygon points="-34,-6 -54,1 -34,8" fill="#FFB703"/>
        <circle cx="-18" cy="-5" r="5.5" fill="#1E293B"/>
        <circle cx="-19" cy="-7" r="2" fill="#FFFFFF"/>
        <circle cx="-12" cy="5" r="4.5" fill="#FDA4AF" opacity="0.8"/>
      </g>
    </g>

    <!-- 4. LION -->
    <g class="scene-item" data-id="lion" transform="translate(455, 560)">
      <circle class="hit-pad" cx="0" cy="0" r="118" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="76" rx="76" ry="15" fill="#000000" opacity="0.15"/>
        <path d="M-48 34 Q-92 16 -82 -18" stroke="#F59E0B" stroke-width="9" stroke-linecap="round" fill="none"/>
        <ellipse cx="-82" cy="-22" rx="11" ry="14" fill="#D97706"/>
        <ellipse cx="-6" cy="34" rx="54" ry="38" fill="#FBBF24"/>
        <ellipse cx="-28" cy="66" rx="16" ry="11" fill="#F59E0B"/>
        <ellipse cx="18" cy="66" rx="16" ry="11" fill="#F59E0B"/>
        <g transform="translate(8, -18)">
          <g fill="#D97706">
            <circle cx="0" cy="-42" r="22"/><circle cx="30" cy="-30" r="22"/><circle cx="42" cy="0" r="22"/>
            <circle cx="30" cy="30" r="22"/><circle cx="0" cy="42" r="22"/><circle cx="-30" cy="30" r="22"/>
            <circle cx="-42" cy="0" r="22"/><circle cx="-30" cy="-30" r="22"/>
          </g>
          <circle cx="-28" cy="-28" r="12" fill="#FBBF24"/>
          <circle cx="28" cy="-28" r="12" fill="#FBBF24"/>
          <circle cx="0" cy="0" r="36" fill="#FCD34D"/>
          <ellipse cx="0" cy="11" rx="20" ry="14" fill="#FEF3C7"/>
          <polygon points="-8,4 8,4 0,12" fill="#92400E"/>
          <path d="M-10 16 Q-5 22 0 15 Q5 22 10 16" stroke="#78350F" stroke-width="3" fill="none" stroke-linecap="round"/>
          <circle cx="-13" cy="-7" r="6" fill="#1F2937"/>
          <circle cx="13" cy="-7" r="6" fill="#1F2937"/>
          <circle cx="-11" cy="-9" r="2.2" fill="#FFFFFF"/>
          <circle cx="15" cy="-9" r="2.2" fill="#FFFFFF"/>
        </g>
      </g>
    </g>

    <!-- 5. ELEPHANT -->
    <g class="scene-item" data-id="elephant" transform="translate(795, 480)">
      <circle class="hit-pad" cx="0" cy="0" r="128" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="10" cy="88" rx="90" ry="17" fill="#000000" opacity="0.15"/>
        <rect x="-46" y="38" width="26" height="48" rx="11" fill="#7C93AC"/>
        <rect x="-10" y="42" width="26" height="46" rx="11" fill="#8FA6BF"/>
        <rect x="34" y="42" width="26" height="46" rx="11" fill="#7C93AC"/>
        <rect x="66" y="38" width="26" height="48" rx="11" fill="#8FA6BF"/>
        <ellipse cx="24" cy="12" rx="76" ry="56" fill="#93AAC2"/>
        <path d="M98 4 Q116 20 112 40" stroke="#7C93AC" stroke-width="7" stroke-linecap="round" fill="none"/>
        <g transform="translate(-48, -10)">
          <ellipse cx="-26" cy="-4" rx="26" ry="36" fill="#7C93AC"/>
          <circle cx="0" cy="-4" r="40" fill="#9BB2CA"/>
          <ellipse cx="32" cy="-2" rx="28" ry="38" fill="#88A0B9"/>
          <ellipse cx="30" cy="0" rx="18" ry="26" fill="#FBCFE8" opacity="0.65"/>
          <path d="M-28 8 Q-68 12 -64 -24 Q-61 -40 -46 -34" stroke="#9BB2CA" stroke-width="20" stroke-linecap="round" fill="none"/>
          <circle cx="-52" cy="-54" r="4.5" fill="#38BDF8"/>
          <circle cx="-40" cy="-60" r="5" fill="#38BDF8"/>
          <circle cx="-30" cy="-52" r="4" fill="#38BDF8"/>
          <circle cx="-12" cy="-12" r="6" fill="#1E293B"/>
          <circle cx="-13" cy="-14" r="2.2" fill="#FFFFFF"/>
          <circle cx="-2" cy="4" r="6" fill="#FDA4AF" opacity="0.7"/>
        </g>
      </g>
    </g>

    <!-- 6. FROG -->
    <g class="scene-item" data-id="frog" transform="translate(1045, 610)">
      <circle class="hit-pad" cx="0" cy="0" r="95" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="-32" cy="22" rx="18" ry="12" transform="rotate(-20 -32 22)" fill="#22C55E"/>
        <ellipse cx="32" cy="22" rx="18" ry="12" transform="rotate(20 32 22)" fill="#22C55E"/>
        <ellipse cx="0" cy="12" rx="34" ry="26" fill="#4ADE80"/>
        <ellipse cx="0" cy="16" rx="22" ry="16" fill="#DCFCE7"/>
        <ellipse cx="0" cy="-8" rx="34" ry="22" fill="#4ADE80"/>
        <circle cx="-18" cy="-26" r="13" fill="#4ADE80"/>
        <circle cx="18" cy="-26" r="13" fill="#4ADE80"/>
        <circle cx="-18" cy="-26" r="8.5" fill="#FFFFFF"/>
        <circle cx="18" cy="-26" r="8.5" fill="#FFFFFF"/>
        <circle cx="-18" cy="-26" r="5" fill="#1E293B"/>
        <circle cx="18" cy="-26" r="5" fill="#1E293B"/>
        <circle cx="-16" cy="-28" r="2" fill="#FFFFFF"/>
        <circle cx="20" cy="-28" r="2" fill="#FFFFFF"/>
        <path d="M-18 -4 Q0 10 18 -4" stroke="#166534" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <circle cx="-23" cy="-5" r="5" fill="#FDA4AF" opacity="0.75"/>
        <circle cx="23" cy="-5" r="5" fill="#FDA4AF" opacity="0.75"/>
      </g>
    </g>
  </svg>
  `;
}

/* ============================================================================
   NEW WORLD 3: FOREST FRIENDS — Wolf, Hedgehog, Bear, Owl, Fox, Rabbit
   ============================================================================ */
function renderForestScene() {
  return `
  <svg class="scene-svg" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Forest Friends">
    <defs>
      <linearGradient id="forestSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#A7F3D0"/>
        <stop offset="100%" stop-color="#ECFDF5"/>
      </linearGradient>
      <linearGradient id="forestHillBack" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#34D399"/>
        <stop offset="100%" stop-color="#059669"/>
      </linearGradient>
      <linearGradient id="forestHillFront" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#6EE7B7"/>
        <stop offset="100%" stop-color="#10B981"/>
      </linearGradient>
    </defs>

    <!-- Woodland Sky & Glowing Sun -->
    <rect width="1200" height="750" fill="url(#forestSky)"/>
    <circle cx="170" cy="105" r="65" fill="#FEF08A" opacity="0.55"/>
    <circle cx="170" cy="105" r="44" fill="#FDE047"/>

    <!-- Distant Pine Trees Silhouette -->
    <g fill="#10B981" opacity="0.45">
      <polygon points="80,340 140,145 200,340"/>
      <polygon points="220,340 280,165 340,340"/>
      <polygon points="560,330 620,140 680,330"/>
      <polygon points="1030,330 1100,135 1170,330"/>
    </g>

    <!-- Back Mossy Hill -->
    <path d="M0 325 Q310 250 640 315 T1200 295 L1200 750 L0 750 Z" fill="url(#forestHillBack)"/>

    <!-- Tall Woodland Pine & Owl Branch on Right -->
    <g>
      <rect x="820" y="130" width="46" height="295" rx="14" fill="#78350F"/>
      <path d="M852 232 Q950 222 1035 235" stroke="#78350F" stroke-width="18" stroke-linecap="round" fill="none"/>
      <polygon points="725,210 843,50 960,210" fill="#047857"/>
      <polygon points="750,150 843,25 936,150" fill="#059669"/>
      <circle cx="1010" cy="215" r="24" fill="#10B981" opacity="0.85"/>
    </g>

    <!-- Cozy Pine on Left -->
    <g>
      <rect x="52" y="250" width="32" height="150" rx="10" fill="#78350F"/>
      <polygon points="0,285 68,120 140,285" fill="#047857"/>
      <polygon points="12,215 68,80 128,215" fill="#059669"/>
    </g>

    <!-- Foreground Forest Clearing -->
    <path d="M0 435 Q390 375 810 430 T1200 410 L1200 750 L0 750 Z" fill="url(#forestHillFront)"/>

    <!-- Cute Woodland Mushrooms & Flowers -->
    <g transform="translate(360, 660)">
      <rect x="-7" y="0" width="14" height="22" rx="5" fill="#FEF3C7"/>
      <path d="M-22 4 Q0 -26 22 4 Z" fill="#EF4444"/>
      <circle cx="-8" cy="-6" r="3.5" fill="#FFFFFF"/><circle cx="7" cy="-8" r="3" fill="#FFFFFF"/>
    </g>
    <g transform="translate(705, 650)">
      <rect x="-6" y="0" width="12" height="18" rx="4" fill="#FEF3C7"/>
      <path d="M-18 3 Q0 -20 18 3 Z" fill="#F97316"/>
      <circle cx="-5" cy="-5" r="3" fill="#FFFFFF"/><circle cx="6" cy="-4" r="2.5" fill="#FFFFFF"/>
    </g>
    <g fill="#FEF08A">
      <circle cx="120" cy="645" r="7"/><circle cx="145" cy="660" r="5"/>
      <circle cx="880" cy="670" r="6"/><circle cx="910" cy="655" r="7"/>
    </g>

    <!-- ================= 1. WOLF (זְאֵב) ================= -->
    <g class="scene-item" data-id="wolf" transform="translate(215, 505)">
      <circle class="hit-pad" cx="0" cy="0" r="126" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="92" rx="86" ry="17" fill="#000000" opacity="0.15"/>
        <!-- Big Bushy Wolf Tail -->
        <path d="M-54 25 Q-118 0 -106 -52 Q-82 -44 -72 -12 Q-64 10 -46 18 Z" fill="#64748B"/>
        <path d="M-106 -52 Q-92 -48 -84 -28 Q-98 -24 -106 -52 Z" fill="#E2E8F0"/>
        <!-- Legs -->
        <rect x="-48" y="38" width="18" height="52" rx="8" fill="#64748B"/>
        <rect x="-18" y="42" width="18" height="48" rx="8" fill="#94A3B8"/>
        <rect x="18" y="42" width="18" height="48" rx="8" fill="#64748B"/>
        <rect x="44" y="38" width="18" height="52" rx="8" fill="#94A3B8"/>
        <ellipse cx="-39" cy="88" rx="11" ry="7" fill="#E2E8F0"/>
        <ellipse cx="-9" cy="88" rx="11" ry="7" fill="#E2E8F0"/>
        <ellipse cx="27" cy="88" rx="11" ry="7" fill="#E2E8F0"/>
        <ellipse cx="53" cy="88" rx="11" ry="7" fill="#E2E8F0"/>
        <!-- Wolf Body & Fluffy Chest -->
        <ellipse cx="0" cy="14" rx="64" ry="44" fill="#64748B"/>
        <ellipse cx="32" cy="18" rx="34" ry="34" fill="#E2E8F0"/>
        <!-- Head -->
        <g transform="translate(46, -42)">
          <!-- Tall Pointy Wolf Ears -->
          <polygon points="-32,-18 -26,-62 -2,-32" fill="#475569"/>
          <polygon points="-26,-24 -22,-50 -8,-32" fill="#CBD5E1"/>
          <polygon points="32,-18 26,-62 2,-32" fill="#475569"/>
          <polygon points="26,-24 22,-50 8,-32" fill="#CBD5E1"/>
          <!-- Face & Cheek Fluff -->
          <ellipse cx="0" cy="-2" rx="40" ry="34" fill="#64748B"/>
          <polygon points="-44,2 -32,-10 -28,16" fill="#64748B"/>
          <polygon points="44,2 32,-10 28,16" fill="#64748B"/>
          <!-- Pale Mask & Snout -->
          <ellipse cx="-14" cy="6" rx="18" ry="18" fill="#E2E8F0"/>
          <ellipse cx="14" cy="6" rx="18" ry="18" fill="#E2E8F0"/>
          <ellipse cx="0" cy="14" rx="22" ry="16" fill="#F8FAFC"/>
          <!-- Nose & Friendly Howl/Smile -->
          <ellipse cx="0" cy="6" rx="10" ry="7" fill="#1E293B"/>
          <ellipse cx="0" cy="21" rx="7" ry="6" fill="#F43F5E"/>
          <path d="M-11 18 Q0 25 11 18" stroke="#1E293B" stroke-width="2.8" fill="none" stroke-linecap="round"/>
          <!-- Friendly Amber Eyes -->
          <circle cx="-15" cy="-10" r="7" fill="#FBBF24"/>
          <circle cx="15" cy="-10" r="7" fill="#FBBF24"/>
          <circle cx="-15" cy="-10" r="4.2" fill="#1E293B"/>
          <circle cx="15" cy="-10" r="4.2" fill="#1E293B"/>
          <circle cx="-13" cy="-12" r="2" fill="#FFFFFF"/>
          <circle cx="17" cy="-12" r="2" fill="#FFFFFF"/>
        </g>
      </g>
    </g>

    <!-- ================= 2. FOX (שׁוּעָל) ================= -->
    <g class="scene-item" data-id="fox" transform="translate(465, 365)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="68" rx="64" ry="14" fill="#000000" opacity="0.14"/>
        <!-- Big Fluffy Tail with White Tip -->
        <path d="M-28 42 Q-92 38 -82 -14 Q-62 -26 -42 4 Q-32 24 -20 34 Z" fill="#F97316"/>
        <path d="M-82 -14 Q-68 -24 -56 -8 Q-72 2 -82 -14 Z" fill="#FFFDF9"/>
        <!-- Body -->
        <ellipse cx="0" cy="24" rx="38" ry="36" fill="#F97316"/>
        <ellipse cx="4" cy="30" rx="20" ry="24" fill="#FFF7ED"/>
        <!-- Dark Little Paws -->
        <ellipse cx="-16" cy="58" rx="12" ry="8" fill="#431407"/>
        <ellipse cx="18" cy="58" rx="12" ry="8" fill="#431407"/>
        <!-- Head -->
        <g transform="translate(6, -24)">
          <polygon points="-32,-10 -28,-48 -4,-24" fill="#F97316"/>
          <polygon points="-27,-16 -25,-40 -10,-24" fill="#431407"/>
          <polygon points="32,-10 28,-48 4,-24" fill="#F97316"/>
          <polygon points="27,-16 25,-40 10,-24" fill="#431407"/>
          <ellipse cx="0" cy="0" rx="38" ry="29" fill="#F97316"/>
          <path d="M-38 2 Q-20 26 0 22 Q20 26 38 2 Q22 10 0 4 Q-22 10 -38 2 Z" fill="#FFFDF9"/>
          <circle cx="-13" cy="-5" r="5.5" fill="#1E293B"/>
          <circle cx="13" cy="-5" r="5.5" fill="#1E293B"/>
          <circle cx="-11" cy="-7" r="2" fill="#FFFFFF"/>
          <circle cx="15" cy="-7" r="2" fill="#FFFFFF"/>
          <ellipse cx="0" cy="10" rx="6.5" ry="5" fill="#1E293B"/>
          <path d="M-8 17 Q0 23 8 17" stroke="#7C2D12" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    </g>

    <!-- ================= 3. HEDGEHOG (קִפּוֹד) ================= -->
    <g class="scene-item" data-id="hedgehog" transform="translate(530, 595)">
      <circle class="hit-pad" cx="0" cy="0" r="108" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="54" rx="76" ry="15" fill="#000000" opacity="0.15"/>
        <!-- Spiky Quills Silhouette (Back & Top) -->
        <g fill="#78350F">
          <polygon points="-76,12 -96,-10 -66,-22"/>
          <polygon points="-72,-16 -88,-42 -54,-40"/>
          <polygon points="-58,-38 -64,-68 -32,-52"/>
          <polygon points="-36,-50 -30,-80 -4,-58"/>
          <polygon points="-10,-56 6,-82 22,-54"/>
          <polygon points="18,-52 40,-72 44,-40"/>
          <polygon points="40,-38 66,-48 56,-18"/>
        </g>
        <!-- Round Spiky Dome -->
        <ellipse cx="-10" cy="-2" rx="66" ry="50" fill="#92400E"/>
        <!-- Lighter Quill Texture Marks -->
        <g stroke="#FDE68A" stroke-width="4" stroke-linecap="round" opacity="0.7">
          <line x1="-54" y1="-10" x2="-40" y2="-22"/>
          <line x1="-38" y1="-26" x2="-22" y2="-36"/>
          <line x1="-14" y1="-34" x2="2" y2="-40"/>
          <line x1="-46" y1="12" x2="-30" y2="2"/>
          <line x1="-22" y1="-8" x2="-6" y2="-16"/>
          <line x1="6" y1="-20" x2="20" y2="-26"/>
        </g>
        <!-- Cute Little Apple on its Back! -->
        <g transform="translate(-20, -64)">
          <circle cx="0" cy="0" r="12" fill="#EF4444"/>
          <path d="M0 -12 Q4 -20 10 -16" stroke="#16A34A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        </g>
        <!-- Soft Warm Tan Face & Belly -->
        <path d="M12 -28 Q68 -24 78 12 Q74 44 26 44 Q-12 44 -16 20 Q-16 -24 12 -28 Z" fill="#FDE68A"/>
        <!-- Cute Round Ear -->
        <circle cx="16" cy="-24" r="12" fill="#F59E0B"/>
        <circle cx="16" cy="-24" r="7" fill="#FBCFE8"/>
        <!-- Little Paws -->
        <ellipse cx="-26" cy="44" rx="14" ry="9" fill="#D97706"/>
        <ellipse cx="14" cy="46" rx="14" ry="9" fill="#D97706"/>
        <ellipse cx="44" cy="44" rx="12" ry="8" fill="#D97706"/>
        <!-- Shiny Black Nose, Eye & Rosy Cheek -->
        <circle cx="78" cy="10" r="9" fill="#1E293B"/>
        <circle cx="80" cy="7" r="2.6" fill="#FFFFFF"/>
        <circle cx="42" cy="-2" r="6.5" fill="#1E293B"/>
        <circle cx="44" cy="-4" r="2.2" fill="#FFFFFF"/>
        <circle cx="38" cy="12" r="6.5" fill="#FDA4AF" opacity="0.8"/>
        <path d="M46 18 Q56 26 66 18" stroke="#92400E" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
    </g>

    <!-- ================= 4. BEAR (דֹּב) ================= -->
    <g class="scene-item" data-id="bear" transform="translate(790, 470)">
      <circle class="hit-pad" cx="0" cy="0" r="126" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="96" rx="84" ry="17" fill="#000000" opacity="0.15"/>
        <!-- Big Cozy Body -->
        <ellipse cx="0" cy="30" rx="68" ry="62" fill="#92400E"/>
        <ellipse cx="0" cy="36" rx="40" ry="42" fill="#D97706" opacity="0.55"/>
        <!-- Waving Arms & Paws -->
        <ellipse cx="-66" cy="12" rx="22" ry="34" transform="rotate(32 -66 12)" fill="#78350F"/>
        <ellipse cx="66" cy="-4" rx="22" ry="34" transform="rotate(-40 66 -4)" fill="#78350F"/>
        <ellipse cx="-32" cy="84" rx="24" ry="16" fill="#78350F"/>
        <ellipse cx="32" cy="84" rx="24" ry="16" fill="#78350F"/>
        <ellipse cx="-32" cy="84" rx="13" ry="9" fill="#FDE68A"/>
        <ellipse cx="32" cy="84" rx="13" ry="9" fill="#FDE68A"/>
        <!-- Head & Round Ears -->
        <g transform="translate(0, -46)">
          <circle cx="-38" cy="-32" r="18" fill="#78350F"/>
          <circle cx="-38" cy="-32" r="10" fill="#FDE68A"/>
          <circle cx="38" cy="-32" r="18" fill="#78350F"/>
          <circle cx="38" cy="-32" r="10" fill="#FDE68A"/>
          <circle cx="0" cy="0" r="46" fill="#92400E"/>
          <!-- Snout -->
          <ellipse cx="0" cy="14" rx="24" ry="18" fill="#FDE68A"/>
          <ellipse cx="0" cy="7" rx="11" ry="8" fill="#1E293B"/>
          <path d="M-11 20 Q0 29 11 20" stroke="#451A03" stroke-width="3.2" fill="none" stroke-linecap="round"/>
          <!-- Eyes & Rosy Cheeks -->
          <circle cx="-17" cy="-10" r="6.5" fill="#1E293B"/>
          <circle cx="17" cy="-10" r="6.5" fill="#1E293B"/>
          <circle cx="-15" cy="-12" r="2.2" fill="#FFFFFF"/>
          <circle cx="19" cy="-12" r="2.2" fill="#FFFFFF"/>
          <circle cx="-26" cy="4" r="6" fill="#FCA5A5" opacity="0.65"/>
          <circle cx="26" cy="4" r="6" fill="#FCA5A5" opacity="0.65"/>
        </g>
      </g>
    </g>

    <!-- ================= 5. OWL (יַנְשׁוּף) ================= -->
    <g class="scene-item" data-id="owl" transform="translate(965, 185)">
      <circle class="hit-pad" cx="0" cy="0" r="98" fill="transparent"/>
      <g class="item-visual">
        <!-- Feet clutching branch -->
        <path d="M-16 42 L-16 54 M-22 52 L-10 52 M16 42 L16 54 M10 52 L22 52" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
        <!-- Ear Tufts -->
        <polygon points="-32,-32 -42,-58 -14,-44" fill="#92400E"/>
        <polygon points="32,-32 42,-58 14,-44" fill="#92400E"/>
        <!-- Plump Owl Body -->
        <ellipse cx="0" cy="2" rx="44" ry="48" fill="#B45309"/>
        <ellipse cx="0" cy="14" rx="28" ry="30" fill="#FEF3C7"/>
        <!-- Feather Scallops on Belly -->
        <path d="M-16 10 Q-10 18 -4 10 M4 10 Q10 18 16 10 M-8 24 Q0 32 8 24" stroke="#D97706" stroke-width="3" fill="none" stroke-linecap="round"/>
        <!-- Wings -->
        <ellipse cx="-40" cy="8" rx="14" ry="28" transform="rotate(14 -40 8)" fill="#78350F"/>
        <ellipse cx="40" cy="8" rx="14" ry="28" transform="rotate(-14 40 8)" fill="#78350F"/>
        <!-- Big Bright Owl Eyes -->
        <circle cx="-17" cy="-14" r="18" fill="#FFFFFF" stroke="#78350F" stroke-width="3"/>
        <circle cx="17" cy="-14" r="18" fill="#FFFFFF" stroke="#78350F" stroke-width="3"/>
        <circle cx="-15" cy="-14" r="9.5" fill="#F59E0B"/>
        <circle cx="15" cy="-14" r="9.5" fill="#F59E0B"/>
        <circle cx="-15" cy="-14" r="5.5" fill="#1E293B"/>
        <circle cx="15" cy="-14" r="5.5" fill="#1E293B"/>
        <circle cx="-13" cy="-17" r="2.4" fill="#FFFFFF"/>
        <circle cx="17" cy="-17" r="2.4" fill="#FFFFFF"/>
        <!-- Orange Beak -->
        <polygon points="-8,-2 8,-2 0,12" fill="#F59E0B"/>
      </g>
    </g>

    <!-- ================= 6. RABBIT (אַרְנָב) ================= -->
    <g class="scene-item" data-id="rabbit" transform="translate(1045, 585)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="64" rx="58" ry="13" fill="#000000" opacity="0.14"/>
        <!-- Fluffy Cotton Tail -->
        <circle cx="38" cy="34" r="16" fill="#FFFFFF"/>
        <!-- Tall Bunny Ears -->
        <ellipse cx="-16" cy="-64" rx="13" ry="38" transform="rotate(-12 -16 -64)" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="3"/>
        <ellipse cx="-16" cy="-62" rx="7" ry="26" transform="rotate(-12 -16 -62)" fill="#FBCFE8"/>
        <ellipse cx="16" cy="-64" rx="13" ry="38" transform="rotate(12 16 -64)" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="3"/>
        <ellipse cx="16" cy="-62" rx="7" ry="26" transform="rotate(12 16 -62)" fill="#FBCFE8"/>
        <!-- Body & Paws -->
        <ellipse cx="2" cy="24" rx="36" ry="38" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="3"/>
        <ellipse cx="-16" cy="56" rx="17" ry="10" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="2"/>
        <ellipse cx="18" cy="56" rx="17" ry="10" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="2"/>
        <!-- Cute Carrot -->
        <g transform="translate(-44, 34) rotate(-25)">
          <polygon points="0,-12 14,18 -14,18" fill="#F97316"/>
          <path d="M-4 -12 L-10 -24 M0 -12 L0 -26 M4 -12 L10 -24" stroke="#22C55E" stroke-width="4" stroke-linecap="round"/>
        </g>
        <!-- Head -->
        <g transform="translate(0, -18)">
          <circle cx="0" cy="0" r="32" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="3"/>
          <circle cx="-12" cy="-5" r="5.5" fill="#1E293B"/>
          <circle cx="12" cy="-5" r="5.5" fill="#1E293B"/>
          <circle cx="-10" cy="-7" r="2" fill="#FFFFFF"/>
          <circle cx="14" cy="-7" r="2" fill="#FFFFFF"/>
          <circle cx="-18" cy="5" r="5.5" fill="#FDA4AF" opacity="0.7"/>
          <circle cx="18" cy="5" r="5.5" fill="#FDA4AF" opacity="0.7"/>
          <polygon points="-5,4 5,4 0,10" fill="#F43F5E"/>
          <path d="M-8 14 Q-4 19 0 13 Q4 19 8 14" stroke="#94A3B8" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    </g>
  </svg>
  `;
}

/* ============================================================================
   NEW WORLD 4: OUR KITCHEN — Modeled directly on Photos 1 & 2!
   Dark cherry cabinets w/ white porcelain handles, white subway tile backsplash,
   silver magnet fridge, dark charcoal Siemens dishwasher (Open -> Wash -> Clean!),
   induction stovetop, espresso machine + grinder, white sink + bottle rack!
   ============================================================================ */
function renderKitchenScene(toggleStates = {}, lang = 'ru') {
  const dwState = toggleStates.dishwasher || 'closed'; // 'closed' | 'open_dirty' | 'washing' | 'unload' | 'empty_done'
  const unloaded = Array.isArray(toggleStates.unloadedDishes) ? toggleStates.unloadedDishes : [];
  const fridgeOpen = Boolean(toggleStates.fridge);
  const cabinetOpen = Boolean(toggleStates.cabinet);
  const sinkOn = Boolean(toggleStates.sink);
  const coffeeOn = Boolean(toggleStates.coffee);
  const washLabel = lang === 'he' ? '🫧 לִשְׁטֹף!' : '🫧 Мыть!';
  const unloadLabel = lang === 'he' ? `🍽️ לָאָרוֹן! ${unloaded.length}/4` : `🍽️ В шкаф! ${unloaded.length}/4`;
  const doneLabel = lang === 'he' ? '✨ סִיַּמְנוּ! לִסְגֹּר' : '✨ Готово! Закрыть';
  const closeLabel = lang === 'he' ? 'לִסְגֹּר' : 'Закрыть';
  const isUnloadMode = dwState === 'unload';
  const hasDish = (key) => !unloaded.includes(key);
  const putDish = (key) => unloaded.includes(key);

  return `
  <svg class="scene-svg" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Our Kitchen">
    <defs>
      <linearGradient id="kitchenWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F8FAFC"/>
        <stop offset="100%" stop-color="#EEF2F6"/>
      </linearGradient>
      <linearGradient id="cherryWood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7B341E"/>
        <stop offset="100%" stop-color="#5B2414"/>
      </linearGradient>
      <linearGradient id="silverFridge" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#94A3B8"/>
        <stop offset="50%" stop-color="#CBD5E1"/>
        <stop offset="100%" stop-color="#7E8E9F"/>
      </linearGradient>
      <linearGradient id="charcoalDW" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#374151"/>
        <stop offset="100%" stop-color="#1F2937"/>
      </linearGradient>
      <pattern id="subwayTile" width="64" height="28" patternUnits="userSpaceOnUse">
        <rect width="64" height="28" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
        <line x1="32" y1="0" x2="32" y2="14" stroke="#E2E8F0" stroke-width="2"/>
        <line x1="0" y1="14" x2="64" y2="14" stroke="#E2E8F0" stroke-width="2"/>
      </pattern>
      <pattern id="diagTile" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="80" height="80" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="2"/>
      </pattern>
    </defs>

    <!-- Wall, White Subway Tile Backsplash & Diagonal Ceramic Floor -->
    <rect width="1200" height="630" fill="url(#kitchenWall)"/>
    <rect x="260" y="265" width="850" height="195" fill="url(#subwayTile)"/>
    <rect y="625" width="1200" height="125" fill="url(#diagTile)"/>

    <!-- Tall Dark Cherry Pantry on Far Right (from Photo 2) + Hanging Striped Towel -->
    <g transform="translate(1105, 12)">
      <rect x="0" y="0" width="90" height="615" rx="6" fill="url(#cherryWood)" stroke="#431407" stroke-width="3"/>
      <rect x="12" y="18" width="66" height="120" rx="4" fill="#6B2B18" stroke="#9A3412" stroke-width="2"/>
      <rect x="12" y="160" width="66" height="85" rx="6" fill="#CBD5E1" stroke="#431407" stroke-width="3"/>
      <rect x="12" y="275" width="66" height="310" rx="4" fill="#6B2B18" stroke="#9A3412" stroke-width="2"/>
      <!-- Hanging Striped Dish Towel -->
      <g transform="translate(-14, 210)">
        <path d="M0 0 L28 18 L24 96 L-6 86 Z" fill="#FFFDF9" stroke="#CBD5E1" stroke-width="2"/>
        <line x1="2" y1="20" x2="22" y2="30" stroke="#EF4444" stroke-width="3"/>
        <line x1="0" y1="42" x2="22" y2="52" stroke="#EF4444" stroke-width="3"/>
        <line x1="-2" y1="64" x2="20" y2="74" stroke="#EF4444" stroke-width="3"/>
      </g>
    </g>

    <!-- White Countertop + Black Induction Stovetop + Wooden Cutting Boards -->
    <rect x="278" y="438" width="828" height="24" rx="5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="3"/>
    <!-- Wooden Cutting Boards behind Stovetop -->
    <rect x="330" y="346" width="54" height="92" rx="6" fill="#D99B58" stroke="#B47333" stroke-width="3"/>
    <rect x="445" y="376" width="56" height="62" rx="5" fill="#C68B59" stroke="#9C6644" stroke-width="3"/>
    <!-- Black Induction Stovetop above Dishwasher -->
    <polygon points="335,436 530,436 544,458 320,458" fill="#111827"/>
    <ellipse cx="385" cy="447" rx="22" ry="6" fill="none" stroke="#64748B" stroke-width="2"/>
    <ellipse cx="472" cy="447" rx="24" ry="6" fill="none" stroke="#64748B" stroke-width="2"/>

    <!-- Lower Cherry Wood Cabinets (Right of Dishwasher) -->
    <g transform="translate(565, 462)">
      <rect x="0" y="0" width="538" height="172" rx="4" fill="url(#cherryWood)" stroke="#431407" stroke-width="3"/>
      <!-- Left Lower Door + Drawer -->
      <rect x="12" y="10" width="150" height="44" rx="4" fill="#6E2E1A" stroke="#9A3412" stroke-width="2"/>
      <rect x="66" y="27" width="42" height="10" rx="5" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
      <rect x="12" y="62" width="150" height="100" rx="4" fill="#6E2E1A" stroke="#9A3412" stroke-width="2"/>
      <rect x="136" y="88" width="10" height="36" rx="5" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
      <!-- Middle Lower Cabinet Doors -->
      <rect x="176" y="62" width="166" height="100" rx="4" fill="#6E2E1A" stroke="#9A3412" stroke-width="2"/>
      <rect x="192" y="88" width="10" height="36" rx="5" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
      <!-- Slightly Pulled-Open Cutlery Drawer (like Photo 2!) -->
      <rect x="172" y="14" width="174" height="46" rx="4" fill="#8B3A22" stroke="#431407" stroke-width="3"/>
      <rect x="238" y="32" width="42" height="10" rx="5" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
      <!-- Right Under-Sink Doors -->
      <rect x="356" y="12" width="170" height="150" rx="4" fill="#6E2E1A" stroke="#9A3412" stroke-width="2"/>
      <line x1="441" y1="12" x2="441" y2="162" stroke="#431407" stroke-width="3"/>
      <rect x="421" y="55" width="10" height="36" rx="5" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
      <rect x="451" y="55" width="10" height="36" rx="5" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
    </g>

    <!-- Upper Left Cherry Wood Cabinet (Decorative) + Paper Towel Roll -->
    <g transform="translate(295, 16)">
      <rect x="0" y="0" width="245" height="238" rx="6" fill="url(#cherryWood)" stroke="#431407" stroke-width="3"/>
      <rect x="14" y="14" width="217" height="210" rx="4" fill="#6E2E1A" stroke="#9A3412" stroke-width="2"/>
      <rect x="198" y="145" width="12" height="44" rx="6" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
    </g>
    <!-- Paper Towel Roll under upper cabinet -->
    <g transform="translate(730, 266)">
      <rect x="-46" y="0" width="92" height="42" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
      <ellipse cx="42" cy="21" rx="8" ry="18" fill="#E2E8F0"/>
      <ellipse cx="42" cy="21" rx="3" ry="7" fill="#94A3B8"/>
    </g>

    <!-- ================= 1. FRIDGE (מְקָרֵר) — Silver with Magnets! ================= -->
    <g class="scene-item" data-id="fridge" transform="translate(148, 375)">
      <rect class="hit-pad" x="-130" y="-335" width="260" height="635" rx="22" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="274" rx="116" ry="18" fill="#000000" opacity="0.14"/>
        ${
          fridgeOpen
            ? `
          <!-- OPEN FRIDGE INTERIOR -->
          <rect x="-112" y="-325" width="224" height="590" rx="14" fill="#E0F2FE" stroke="#64748B" stroke-width="6"/>
          <rect x="-100" y="-310" width="200" height="360" rx="8" fill="#F0F9FF"/>
          <!-- Glowing Fridge Light -->
          <rect x="-52" y="-304" width="104" height="14" rx="7" fill="#FEF08A"/>
          <!-- Shelves -->
          <rect x="-98" y="-185" width="196" height="9" rx="4" fill="#93C5FD"/>
          <rect x="-98" y="-65" width="196" height="9" rx="4" fill="#93C5FD"/>
          <rect x="-98" y="42" width="196" height="9" rx="4" fill="#93C5FD"/>
          <!-- Tappable Milk Carton inside Fridge! -->
          <g class="closet-subitem" data-subid="milk" transform="translate(-44, -228)">
            <circle cx="0" cy="0" r="46" fill="transparent"/>
            <g class="subitem-visual">
              <rect x="-22" y="-26" width="44" height="66" rx="6" fill="#FFFFFF" stroke="#38BDF8" stroke-width="3"/>
              <polygon points="-22,-26 0,-42 22,-26" fill="#38BDF8"/>
              <rect x="-14" y="-8" width="28" height="22" rx="4" fill="#BAE6FD"/>
              <text x="0" y="9" text-anchor="middle" font-size="18">🥛</text>
            </g>
          </g>
          <!-- Tappable Red Apple inside Fridge! -->
          <g class="closet-subitem" data-subid="apple" transform="translate(46, -214)">
            <circle cx="0" cy="0" r="42" fill="transparent"/>
            <g class="subitem-visual">
              <circle cx="0" cy="4" r="22" fill="#EF4444"/>
              <path d="M0 -18 Q6 -30 14 -24" stroke="#22C55E" stroke-width="4" fill="none" stroke-linecap="round"/>
              <circle cx="-7" cy="-2" r="5" fill="#FCA5A5" opacity="0.6"/>
            </g>
          </g>
          <!-- Cheese, Yogurt & Bananas on middle shelf -->
          <polygon points="-76,-70 -20,-70 -32,-112" fill="#FACC15" stroke="#EAB308" stroke-width="3"/>
          <circle cx="-48" cy="-84" r="4" fill="#CA8A04"/>
          <rect x="8" y="-114" width="38" height="44" rx="8" fill="#FBCFE8" stroke="#F472B6" stroke-width="3"/>
          <path d="M56 -80 Q74 -116 86 -74" stroke="#FDE047" stroke-width="11" stroke-linecap="round" fill="none"/>
          <!-- Crisper Drawer -->
          <rect x="-86" y="-44" width="172" height="72" rx="10" fill="#BAE6FD" stroke="#60A5FA" stroke-width="3"/>
          <circle cx="-42" cy="-8" r="14" fill="#22C55E"/><circle cx="-12" cy="-4" r="14" fill="#F97316"/><circle cx="28" cy="-8" r="15" fill="#EF4444"/>
          <!-- Freezer Bottom -->
          <rect x="-100" y="68" width="200" height="184" rx="8" fill="#CBD5E1" stroke="#64748B" stroke-width="3"/>
          <rect x="-100" y="156" width="200" height="8" fill="#94A3B8"/>
          <!-- Close Badge -->
          <g class="item-action-btn" data-action="close" transform="translate(0, 198)">
            <rect x="-56" y="-22" width="112" height="44" rx="22" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3"/>
            <text x="0" y="7" text-anchor="middle" font-size="20" font-weight="800" fill="#1E40AF">${closeLabel}</text>
          </g>
        `
            : `
          <!-- CLOSED SILVER FRIDGE WITH PHOTO & ANIMAL MAGNETS (from Photo 1!) -->
          <rect x="-112" y="-325" width="224" height="590" rx="14" fill="url(#silverFridge)" stroke="#64748B" stroke-width="4"/>
          <line x1="-112" y1="62" x2="112" y2="62" stroke="#475569" stroke-width="5"/>
          <!-- Vertical Recessed Handles -->
          <rect x="84" y="-82" width="12" height="118" rx="6" fill="#475569"/>
          <rect x="84" y="88" width="12" height="110" rx="6" fill="#475569"/>
          <!-- Family Photo Magnets -->
          <rect x="-78" y="-270" width="44" height="54" rx="4" transform="rotate(-6 -56 -243)" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
          <rect x="-72" y="-264" width="32" height="36" rx="2" transform="rotate(-6 -56 -243)" fill="#93C5FD"/>
          <rect x="-16" y="-248" width="46" height="54" rx="4" transform="rotate(5 7 -221)" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
          <rect x="-10" y="-242" width="34" height="36" rx="2" transform="rotate(5 7 -221)" fill="#FDE68A"/>
          <rect x="-64" y="-175" width="52" height="42" rx="4" transform="rotate(4 -38 -154)" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
          <rect x="-58" y="-170" width="40" height="28" rx="2" transform="rotate(4 -38 -154)" fill="#86EFAC"/>
          <!-- Cute Pink Pig & Fire Truck Magnets (just like Photo 1!) -->
          <text x="-22" y="-76" font-size="34">🐷</text>
          <text x="26" y="-110" font-size="30">🚒</text>
          <text x="-52" y="148" font-size="32">⭐</text>
          <text x="12" y="168" font-size="32">🦁</text>
        `
        }
      </g>
    </g>

    <!-- ================= 2. DISHWASHER (מֵדִיחַ) — Open, Wash & Clean! ================= -->
    <g class="scene-item ${dwState === 'washing' ? 'is-washing' : ''}" data-id="dishwasher" transform="translate(425, 558)">
      <rect class="hit-pad" x="-132" y="-105" width="264" height="235" rx="22" fill="transparent"/>
      <g class="item-visual">
        ${
          dwState === 'closed'
            ? `
          <!-- CLOSED CHARCOAL SIEMENS DISHWASHER (from Photo 1!) -->
          <rect x="-112" y="-94" width="224" height="196" rx="10" fill="url(#charcoalDW)" stroke="#111827" stroke-width="4"/>
          <!-- Top Control Panel Strip -->
          <rect x="-104" y="-86" width="208" height="32" rx="5" fill="#111827"/>
          <rect x="-24" y="-76" width="48" height="10" rx="5" fill="#4B5563"/>
          <!-- LED Indicators -->
          <circle cx="-78" cy="-70" r="4.5" fill="#38BDF8"/>
          <circle cx="-62" cy="-70" r="4.5" fill="#9CA3AF"/>
          <circle cx="-46" cy="-70" r="4.5" fill="#9CA3AF"/>
          <rect x="44" y="-77" width="42" height="14" rx="4" fill="#0F172A"/>
          <text x="65" y="-66" text-anchor="middle" font-size="11" font-weight="700" fill="#38BDF8">0:30</text>
          <!-- Subtle Sheen & Bottom Toe Kick -->
          <line x1="-102" y1="-48" x2="102" y2="-48" stroke="#4B5563" stroke-width="2"/>
          <rect x="-108" y="84" width="216" height="18" rx="3" fill="#111827"/>
          <!-- Friendly Tap Hint Icon -->
          <circle cx="0" cy="18" r="28" fill="#FFFFFF" opacity="0.1"/>
          <text x="0" y="28" text-anchor="middle" font-size="30">🍽️</text>
        `
            : `
          <!-- OPEN DISHWASHER CAVITY & RACKS -->
          <rect x="-116" y="-96" width="232" height="192" rx="10" fill="#CBD5E1" stroke="#334155" stroke-width="5"/>
          <rect x="-104" y="-84" width="208" height="168" rx="6" fill="#E2E8F0"/>

          <!-- Upper Wire Rack (2 Chunky Cups + 1 Bowl) -->
          <rect x="-94" y="-36" width="188" height="8" rx="4" fill="#64748B"/>
          ${
            hasDish('cup_blue')
              ? `
            <g class="${isUnloadMode ? 'unload-dish' : ''}" data-dish="cup_blue" data-emoji="🥤" transform="translate(-58, -56)">
              <circle cx="0" cy="0" r="38" fill="transparent"/>
              <g class="game-piece-visual">
                <rect x="-20" y="-18" width="40" height="38" rx="9" fill="${dwState === 'unload' ? '#BAE6FD' : '#FEF3C7'}" stroke="#0284C7" stroke-width="3.5"/>
                ${dwState === 'open_dirty' ? `<circle cx="-4" cy="2" r="5.5" fill="#B45309" opacity="0.85"/><circle cx="7" cy="-4" r="4" fill="#92400E" opacity="0.75"/>` : ''}
                ${dwState === 'unload' ? `<text x="12" y="-12" font-size="18">✨</text>` : ''}
              </g>
            </g>
          `
              : ''
          }
          ${
            hasDish('cup_pink')
              ? `
            <g class="${isUnloadMode ? 'unload-dish' : ''}" data-dish="cup_pink" data-emoji="☕" transform="translate(0, -56)">
              <circle cx="0" cy="0" r="38" fill="transparent"/>
              <g class="game-piece-visual">
                <rect x="-20" y="-18" width="40" height="38" rx="9" fill="${dwState === 'unload' ? '#FBCFE8' : '#FFEDD5'}" stroke="#DB2777" stroke-width="3.5"/>
                ${dwState === 'open_dirty' ? `<circle cx="4" cy="4" r="6" fill="#9A3412" opacity="0.85"/>` : ''}
                ${dwState === 'unload' ? `<text x="12" y="-12" font-size="18">✨</text>` : ''}
              </g>
            </g>
          `
              : ''
          }
          ${
            hasDish('bowl_green')
              ? `
            <g class="${isUnloadMode ? 'unload-dish' : ''}" data-dish="bowl_green" data-emoji="🥣" transform="translate(58, -56)">
              <circle cx="0" cy="0" r="38" fill="transparent"/>
              <g class="game-piece-visual">
                <path d="M-26 -10 L26 -10 Q22 22 0 22 Q-22 22 -26 -10 Z" fill="${dwState === 'unload' ? '#A7F3D0' : '#FEF9C3'}" stroke="#059669" stroke-width="3.5"/>
                ${dwState === 'open_dirty' ? `<circle cx="-3" cy="5" r="5.5" fill="#A16207" opacity="0.85"/>` : ''}
                ${dwState === 'unload' ? `<text x="14" y="-12" font-size="18">✨</text>` : ''}
              </g>
            </g>
          `
              : ''
          }

          <!-- Lower Wire Rack (Big Sparkling Plate Stack!) -->
          <rect x="-94" y="44" width="188" height="8" rx="4" fill="#64748B"/>
          ${
            hasDish('plate_big')
              ? `
            <g class="${isUnloadMode ? 'unload-dish' : ''}" data-dish="plate_big" data-emoji="🍽️" transform="translate(0, 12)">
              <circle cx="0" cy="0" r="46" fill="transparent"/>
              <g class="game-piece-visual">
                <circle cx="-44" cy="0" r="28" fill="${dwState === 'unload' ? '#FFFFFF' : '#FEF3C7'}" stroke="#0EA5E9" stroke-width="3.5"/>
                <circle cx="0" cy="0" r="30" fill="${dwState === 'unload' ? '#FFFFFF' : '#FFEDD5'}" stroke="#F59E0B" stroke-width="3.5"/>
                <circle cx="44" cy="0" r="28" fill="${dwState === 'unload' ? '#FFFFFF' : '#FEF9C3'}" stroke="#10B981" stroke-width="3.5"/>
                <circle cx="0" cy="0" r="18" fill="none" stroke="#CBD5E1" stroke-width="2"/>
                ${dwState === 'open_dirty' ? `<circle cx="-46" cy="-4" r="7" fill="#C2410C" opacity="0.82"/><circle cx="4" cy="-5" r="7" fill="#B45309" opacity="0.82"/><circle cx="42" cy="5" r="6.5" fill="#92400E" opacity="0.82"/>` : ''}
                ${dwState === 'unload' ? `<text x="-12" y="8" font-size="24">✨</text><text x="36" y="-12" font-size="20">⭐</text>` : ''}
              </g>
            </g>
          `
              : ''
          }

          ${
            dwState === 'washing'
              ? `
            <!-- ANIMATED WATER SPRAYS & SOAP BUBBLES! -->
            <g class="dw-wash-fx">
              <path d="M-85 55 Q-40 -20 0 -75 M0 60 Q25 -15 65 -70 M80 55 Q30 -10 -55 -70" stroke="#38BDF8" stroke-width="8" stroke-linecap="round" fill="none" opacity="0.85"/>
              <circle class="wash-bubble" cx="-55" cy="20" r="16" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3"/>
              <circle class="wash-bubble" cx="15" cy="-12" r="20" fill="#FFFFFF" stroke="#38BDF8" stroke-width="3"/>
              <circle class="wash-bubble" cx="62" cy="18" r="15" fill="#BAE6FD" stroke="#0284C7" stroke-width="3"/>
              <circle class="wash-bubble" cx="-18" cy="-48" r="14" fill="#FFFFFF" stroke="#38BDF8" stroke-width="3"/>
              <circle class="wash-bubble" cx="46" cy="-42" r="13" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3"/>
            </g>
          `
              : ''
          }

          ${
            dwState === 'empty_done'
              ? `
            <!-- EMPTY SPARKLING DISHWASHER! -->
            <text x="-48" y="-44" font-size="28">✨</text>
            <text x="26" y="-42" font-size="28">⭐</text>
            <text x="-12" y="22" font-size="34">✨</text>
          `
              : ''
          }

          <!-- Dropped-Down Open Door Lip + Interactive Wash / Unload / Done Pill -->
          <polygon points="-116,96 116,96 130,138 -130,138" fill="#374151" stroke="#111827" stroke-width="3"/>
          ${
            dwState === 'open_dirty'
              ? `
            <g class="item-action-btn" data-action="wash" transform="translate(0, 114)">
              <rect x="-78" y="-24" width="156" height="46" rx="23" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="4"/>
              <text x="0" y="7" text-anchor="middle" font-size="22" font-weight="800" fill="#FFFFFF">${washLabel}</text>
            </g>
          `
              : dwState === 'unload'
                ? `
            <g class="item-action-btn" data-action="unload_hint" transform="translate(0, 114)">
              <rect x="-98" y="-24" width="196" height="46" rx="23" fill="#F59E0B" stroke="#FFFFFF" stroke-width="4"/>
              <text x="0" y="7" text-anchor="middle" font-size="20" font-weight="800" fill="#FFFFFF">${unloadLabel}</text>
            </g>
          `
                : dwState === 'empty_done'
                  ? `
            <g class="item-action-btn" data-action="close" transform="translate(0, 114)">
              <rect x="-102" y="-24" width="204" height="46" rx="23" fill="#10B981" stroke="#FFFFFF" stroke-width="4"/>
              <text x="0" y="7" text-anchor="middle" font-size="19" font-weight="800" fill="#FFFFFF">${doneLabel}</text>
            </g>
          `
                  : `
            <g transform="translate(0, 114)">
              <rect x="-66" y="-20" width="132" height="38" rx="19" fill="#0284C7"/>
              <text x="0" y="6" text-anchor="middle" font-size="19" font-weight="800" fill="#FFFFFF">🫧 🫧 🫧</text>
            </g>
          `
          }
        `
        }
      </g>
    </g>

    <!-- ================= 3. KITCHEN CLOSET / UPPER CABINETS (אֲרוֹן מִטְבָּח) ================= -->
    <g class="scene-item ${isUnloadMode ? 'drop-target-glow' : ''}" data-id="cabinet" data-drop-zone="cabinet" transform="translate(815, 134)">
      <rect class="hit-pad" x="-260" y="-122" width="520" height="248" rx="18" fill="transparent"/>
      <g class="item-visual">
        ${
          cabinetOpen
            ? `
          <!-- OPEN CHERRY WOOD KITCHEN CLOSET WITH DISHES & OFFLOADING TARGET SLOTS! -->
          <rect x="-235" y="-116" width="470" height="232" rx="8" fill="#FFFFFF" stroke="${isUnloadMode ? '#F59E0B' : '#5B2414'}" stroke-width="8"/>
          <!-- Interior Shelf -->
          <rect x="-228" y="4" width="456" height="10" fill="#E2E8F0"/>
          <!-- Swung-open Cherry Doors on Sides -->
          <polygon class="item-action-btn" data-action="close" points="-235,-116 -278,-98 -278,98 -235,116" fill="#7B341E" stroke="#431407" stroke-width="3"/>
          <polygon class="item-action-btn" data-action="close" points="235,-116 278,-98 278,98 235,116" fill="#7B341E" stroke="#431407" stroke-width="3"/>

          <!-- Slot 1 (Top-Left): PLATES from Dishwasher (or default plates) -->
          ${
            isUnloadMode && !putDish('plate_big')
              ? `
            <g transform="translate(-145, -42)">
              <rect x="-56" y="-42" width="112" height="80" rx="14" fill="#FEF9C3" stroke="#F59E0B" stroke-width="3.5" stroke-dasharray="8 6"/>
              <text x="0" y="10" text-anchor="middle" font-size="30" opacity="0.55">🍽️</text>
            </g>
          `
              : `
            <g class="closet-subitem" data-subid="plate" transform="translate(-145, -40)">
              <circle cx="0" cy="0" r="56" fill="transparent"/>
              <g class="subitem-visual">
                <ellipse cx="0" cy="30" rx="44" ry="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="3"/>
                <ellipse cx="0" cy="18" rx="44" ry="12" fill="#FFFFFF" stroke="#0284C7" stroke-width="3"/>
                <ellipse cx="0" cy="6" rx="44" ry="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>
                <ellipse cx="0" cy="-6" rx="44" ry="12" fill="#FFFFFF" stroke="#10B981" stroke-width="3"/>
                ${putDish('plate_big') ? `<text x="26" y="-14" font-size="22">✨</text>` : ''}
              </g>
            </g>
          `
          }

          <!-- Slot 2 (Top-Middle): GREEN BOWL from Dishwasher -->
          ${
            isUnloadMode && !putDish('bowl_green')
              ? `
            <g transform="translate(-15, -42)">
              <rect x="-52" y="-42" width="104" height="80" rx="14" fill="#ECFDF5" stroke="#10B981" stroke-width="3.5" stroke-dasharray="8 6"/>
              <text x="0" y="10" text-anchor="middle" font-size="30" opacity="0.55">🥣</text>
            </g>
          `
              : `
            <g class="closet-subitem" data-subid="spoon" transform="translate(-15, -40)">
              <circle cx="0" cy="0" r="56" fill="transparent"/>
              <g class="subitem-visual">
                <path d="M-40 -4 L40 -4 Q34 36 0 36 Q-34 36 -40 -4 Z" fill="${putDish('bowl_green') ? '#6EE7B7' : '#F472B6'}" stroke="${putDish('bowl_green') ? '#059669' : '#DB2777'}" stroke-width="3"/>
                <g transform="translate(18, -14) rotate(24)">
                  <rect x="-6" y="-30" width="12" height="42" rx="6" fill="#A855F7"/>
                  <ellipse cx="0" cy="16" rx="13" ry="17" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
                </g>
                ${putDish('bowl_green') ? `<text x="-38" y="-16" font-size="22">✨</text>` : ''}
              </g>
            </g>
          `
          }

          <!-- Slot 3 & 4 (Top-Right): BLUE CUP & PINK CUP from Dishwasher -->
          <g transform="translate(135, -42)">
            ${
              isUnloadMode && !putDish('cup_blue')
                ? `
              <rect x="-64" y="-42" width="58" height="80" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="3.5" stroke-dasharray="7 5"/>
              <text x="-35" y="10" text-anchor="middle" font-size="26" opacity="0.55">🥤</text>
            `
                : `
              <g class="closet-subitem" data-subid="milk" transform="translate(-35, 0)">
                <circle cx="0" cy="0" r="34" fill="transparent"/>
                <g class="subitem-visual">
                  <rect x="-20" y="-22" width="40" height="48" rx="8" fill="#7DD3FC" stroke="#0284C7" stroke-width="3"/>
                  ${putDish('cup_blue') ? `<text x="6" y="-18" font-size="18">✨</text>` : ''}
                </g>
              </g>
            `
            }
            ${
              isUnloadMode && !putDish('cup_pink')
                ? `
              <rect x="6" y="-42" width="58" height="80" rx="12" fill="#FCE7F3" stroke="#DB2777" stroke-width="3.5" stroke-dasharray="7 5"/>
              <text x="35" y="10" text-anchor="middle" font-size="26" opacity="0.55">☕</text>
            `
                : `
              <g class="closet-subitem" data-subid="milk" transform="translate(35, 0)">
                <circle cx="0" cy="0" r="34" fill="transparent"/>
                <g class="subitem-visual">
                  <rect x="-20" y="-18" width="40" height="44" rx="8" fill="#FBCFE8" stroke="#DB2777" stroke-width="3"/>
                  ${putDish('cup_pink') ? `<text x="6" y="-16" font-size="18">✨</text>` : ''}
                </g>
              </g>
            `
            }
          </g>

          <!-- Bottom Dish Rack (like Photo 2!) -->
          <g stroke="#CBD5E1" stroke-width="3" fill="#FFFFFF">
            <rect x="-180" y="34" width="14" height="62" rx="7"/>
            <rect x="-152" y="34" width="14" height="62" rx="7"/>
            <rect x="-124" y="34" width="14" height="62" rx="7"/>
            <rect x="-96" y="34" width="14" height="62" rx="7"/>
            <rect x="-68" y="34" width="14" height="62" rx="7"/>
          </g>
          <rect x="20" y="36" width="52" height="60" rx="8" fill="#60A5FA"/>
          <rect x="86" y="44" width="44" height="52" rx="8" fill="#34D399"/>
          <!-- Close Button -->
          <g class="item-action-btn" data-action="close" transform="translate(178, 66)">
            <rect x="-46" y="-20" width="92" height="40" rx="20" fill="#7B341E" stroke="#FFFFFF" stroke-width="3"/>
            <text x="0" y="7" text-anchor="middle" font-size="17" font-weight="800" fill="#FFFFFF">${closeLabel}</text>
          </g>
        `
            : `
          <!-- CLOSED CHERRY WOOD UPPER CABINETS WITH WHITE PORCELAIN HANDLES (from Photos 1 & 2!) -->
          <rect x="-245" y="-118" width="490" height="236" rx="6" fill="url(#cherryWood)" stroke="#431407" stroke-width="3"/>
          <line x1="-82" y1="-118" x2="-82" y2="118" stroke="#431407" stroke-width="4"/>
          <line x1="82" y1="-118" x2="82" y2="118" stroke="#431407" stroke-width="4"/>
          <!-- 3 Raised Cherry Panels -->
          <rect x="-230" y="-102" width="134" height="204" rx="4" fill="#6E2E1A" stroke="#9A3412" stroke-width="2"/>
          <rect x="-68" y="-102" width="136" height="204" rx="4" fill="#6E2E1A" stroke="#9A3412" stroke-width="2"/>
          <rect x="96" y="-102" width="134" height="204" rx="4" fill="#6E2E1A" stroke="#9A3412" stroke-width="2"/>
          <!-- Signature White Porcelain Handles -->
          <rect x="-118" y="36" width="12" height="44" rx="6" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
          <rect x="44" y="36" width="12" height="44" rx="6" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
          <rect x="114" y="36" width="12" height="44" rx="6" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
        `
        }
      </g>
    </g>

    <!-- ================= 4. COFFEE MAKER & GRINDER (מְכוֹנַת קָפֶה — from Photos 1 & 2!) ================= -->
    <g class="scene-item" data-id="coffee" transform="translate(650, 382)">
      <circle class="hit-pad" cx="0" cy="-4" r="96" fill="transparent"/>
      <g class="item-visual">
        <!-- Espresso Machine -->
        <rect x="-62" y="-58" width="84" height="114" rx="10" fill="#1F2937" stroke="#111827" stroke-width="3"/>
        <rect x="-54" y="-48" width="68" height="26" rx="5" fill="#111827"/>
        <!-- Glowing Blue LED Buttons (just like Photo 1!) -->
        <circle cx="-38" cy="-35" r="5" fill="${coffeeOn ? '#38BDF8' : '#64748B'}"/>
        <circle cx="-20" cy="-35" r="6" fill="${coffeeOn ? '#60A5FA' : '#94A3B8'}"/>
        <circle cx="-2" cy="-35" r="5" fill="${coffeeOn ? '#38BDF8' : '#64748B'}"/>
        <rect x="-52" y="-14" width="64" height="58" rx="4" fill="#CBD5E1"/>
        <!-- Portafilter & Glass Espresso Cup -->
        <rect x="-34" y="-12" width="28" height="12" rx="3" fill="#374151"/>
        <path d="M-34 14 L-6 14 L-10 42 L-30 42 Z" fill="#FFFDF9" stroke="#94A3B8" stroke-width="2.5"/>
        <rect x="-30" y="24" width="20" height="16" rx="2" fill="#78350F"/>
        <!-- Silver Coffee Grinder right beside it -->
        <rect x="30" y="-26" width="44" height="82" rx="6" fill="#CBD5E1" stroke="#64748B" stroke-width="3"/>
        <polygon points="34,-26 70,-26 74,-58 30,-58" fill="#92400E" opacity="0.65" stroke="#64748B" stroke-width="2"/>
        <rect x="40" y="-12" width="24" height="24" rx="4" fill="#1E293B"/>
        ${
          coffeeOn
            ? `
          <!-- Cozy Rising Coffee Steam -->
          <path d="M-26 -64 Q-34 -82 -20 -96 M-12 -66 Q-4 -84 -16 -98" stroke="#94A3B8" stroke-width="4.5" stroke-linecap="round" fill="none" opacity="0.8"/>
          <line x1="-20" y1="0" x2="-20" y2="24" stroke="#78350F" stroke-width="4"/>
        `
            : ''
        }
      </g>
    </g>

    <!-- ================= 5. SINK & BOTTLE RACK (כִּיּוֹר — from Photo 2!) ================= -->
    <g class="scene-item" data-id="sink" transform="translate(952, 386)">
      <rect class="hit-pad" x="-142" y="-92" width="284" height="160" rx="24" fill="transparent"/>
      <g class="item-visual">
        <!-- Baby Bottle Drying Rack (left of sink, just like Photo 2!) -->
        <g transform="translate(-102, 2)">
          <rect x="-32" y="34" width="64" height="16" rx="6" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/>
          <rect x="-22" y="-18" width="18" height="48" rx="8" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
          <circle cx="-13" cy="-24" r="7" fill="#38BDF8"/>
          <rect x="4" y="-10" width="18" height="40" rx="8" fill="#DDD6FE" stroke="#7C3AED" stroke-width="2"/>
          <circle cx="13" cy="-16" r="7" fill="#A78BFA"/>
        </g>
        <!-- White Sink Basin -->
        <rect x="-56" y="28" width="136" height="32" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="4"/>
        <ellipse cx="12" cy="44" rx="54" ry="10" fill="${sinkOn ? '#7DD3FC' : '#E2E8F0'}"/>
        <!-- High Curved Kitchen Faucet + Yellow Bib/Sponge (from Photo 2!) -->
        <path d="M12 30 L12 -34 Q12 -64 -10 -64 Q-28 -64 -28 -36" stroke="#94A3B8" stroke-width="10" stroke-linecap="round" fill="none"/>
        <path d="M-2 -44 Q16 -44 18 -12 Q10 -4 2 -12 Z" fill="#FDE047" stroke="#EAB308" stroke-width="2"/>
        <!-- White Tami4 Water Bar on Right (from Photo 2!) -->
        <g transform="translate(106, -4)">
          <rect x="-24" y="-32" width="52" height="84" rx="10" fill="#FFFDF9" stroke="#CBD5E1" stroke-width="3"/>
          <rect x="-14" y="-18" width="32" height="16" rx="4" fill="#38BDF8"/>
          <rect x="-14" y="10" width="32" height="34" rx="4" fill="#E2E8F0"/>
        </g>
        ${
          sinkOn
            ? `
          <!-- Running Water & Splashy Bubbles! -->
          <path d="M-28 -30 L-28 42" stroke="#38BDF8" stroke-width="9" stroke-linecap="round"/>
          <circle cx="-42" cy="24" r="9" fill="#BAE6FD" stroke="#38BDF8" stroke-width="2"/>
          <circle cx="-12" cy="20" r="11" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2"/>
          <circle cx="12" cy="28" r="8" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2"/>
        `
            : ''
        }
      </g>
    </g>

    <!-- White & Butcher-Block Kitchen Island Foreground (from Photos 3 & 5!) -->
    <g transform="translate(740, 616)">
      <rect x="-14" y="0" width="328" height="134" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="4"/>
      <rect x="-24" y="-14" width="348" height="24" rx="8" fill="#D9A36A" stroke="#B07A43" stroke-width="3.5"/>
    </g>

    <!-- ================= 6. CUP & SPOON ON KITCHEN ISLAND (כּוֹס) ================= -->
    <g class="scene-item" data-id="cup" transform="translate(885, 558)">
      <circle class="hit-pad" cx="0" cy="0" r="92" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="60" rx="64" ry="13" fill="#000000" opacity="0.14"/>
        <!-- Cute Toddler Sippy Cup -->
        <g transform="translate(-14, 0)">
          <path d="M-30 -16 Q-54 -16 -50 8 Q-48 26 -26 24" stroke="#38BDF8" stroke-width="9" fill="none" stroke-linecap="round"/>
          <path d="M30 -16 Q54 -16 50 8 Q48 26 26 24" stroke="#38BDF8" stroke-width="9" fill="none" stroke-linecap="round"/>
          <path d="M-32 -30 L32 -30 L24 44 Q22 52 14 52 L-14 52 Q-22 52 -24 44 Z" fill="#7DD3FC" stroke="#0284C7" stroke-width="4"/>
          <path d="M6 -34 L14 -64" stroke="#F43F5E" stroke-width="9" stroke-linecap="round"/>
          <rect x="-36" y="-40" width="72" height="14" rx="7" fill="#FACC15"/>
          <path d="M-24 6 Q0 0 24 6 L22 42 L-22 42 Z" fill="#38BDF8" opacity="0.65"/>
        </g>
        <!-- Little Toddler Spoon leaning beside it -->
        <g transform="translate(52, 12) rotate(22)">
          <rect x="-7" y="-42" width="14" height="58" rx="7" fill="#A855F7"/>
          <ellipse cx="0" cy="24" rx="18" ry="24" fill="#CBD5E1" stroke="#94A3B8" stroke-width="3"/>
        </g>
      </g>
    </g>
  </svg>
  `;
}

/* ============================================================================
   WORLD 5: OUR LIVING ROOM — Modeled directly on Photos 3, 4 & 5!
   White walls, light tiled floor, balcony sliding doors with palms & blue sea,
   floating warm-wood staircase with vertical silver steel cables, 5-globe brass
   chandelier, light-oak slatted CLOSET (opens with 6 tappable items!), sage
   tufted sofa, warm wood dining table + blue chairs + beige high chair, playmat!
   ============================================================================ */
function renderLivingRoomScene(toggleStates = {}, lang = 'ru') {
  const lampOn = toggleStates.lamp !== false;
  const closetOpen = Boolean(toggleStates.closet);
  const closeLabel = lang === 'he' ? 'לִסְגֹּר' : 'Закрыть';

  return `
  <svg class="scene-svg" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Living Room">
    <defs>
      <linearGradient id="lrWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FAF9F6"/>
        <stop offset="100%" stop-color="#F1EFEA"/>
      </linearGradient>
      <linearGradient id="seaSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7DD3FC"/>
        <stop offset="100%" stop-color="#E0F2FE"/>
      </linearGradient>
      <linearGradient id="lampCone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFE066" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#FFE066" stop-opacity="0.0"/>
      </linearGradient>
      <pattern id="lrTile" width="84" height="84" patternUnits="userSpaceOnUse">
        <rect width="84" height="84" fill="#F1F5F9" stroke="#DCE3EC" stroke-width="2"/>
      </pattern>
    </defs>

    <!-- White Walls & Tiled Living Room Floor -->
    <rect width="1200" height="490" fill="url(#lrWall)"/>
    <rect y="484" width="1200" height="10" fill="#E2E8F0"/>
    <rect y="494" width="1200" height="256" fill="url(#lrTile)"/>

    <!-- Balcony Sliding Glass Doors with Sunny Coastal City, Palms & Blue Sea! (from Photos 3 & 4) -->
    <g transform="translate(530, 88)">
      <rect x="0" y="0" width="230" height="396" rx="8" fill="url(#seaSky)" stroke="#94A3B8" stroke-width="10"/>
      <!-- Blue Mediterranean Sea strip -->
      <rect x="6" y="218" width="218" height="48" fill="#0EA5E9" opacity="0.85"/>
      <!-- Sunny White Coastal Buildings -->
      <rect x="14" y="192" width="44" height="96" fill="#FFFFFF"/>
      <rect x="66" y="214" width="38" height="74" fill="#F8FAFC"/>
      <rect x="166" y="204" width="48" height="84" fill="#FFFFFF"/>
      <!-- Palm Trees -->
      <path d="M128 288 L128 242 M128 244 Q108 232 98 248 M128 244 Q148 232 158 248 M128 242 Q128 224 114 226" stroke="#16A34A" stroke-width="5" stroke-linecap="round" fill="none"/>
      <!-- Balcony Railing -->
      <rect x="6" y="286" width="218" height="104" fill="#E2E8F0"/>
      <line x1="6" y1="286" x2="224" y2="286" stroke="#64748B" stroke-width="6"/>
      <g stroke="#94A3B8" stroke-width="3">
        <line x1="36" y1="286" x2="36" y2="390"/><line x1="76" y1="286" x2="76" y2="390"/>
        <line x1="116" y1="286" x2="116" y2="390"/><line x1="156" y1="286" x2="156" y2="390"/>
        <line x1="196" y1="286" x2="196" y2="390"/>
      </g>
      <!-- Center Glass Door Mullion -->
      <line x1="115" y1="0" x2="115" y2="396" stroke="#94A3B8" stroke-width="8"/>
      <!-- Big Green Monstera Plant beside Balcony -->
      <g transform="translate(22, 342)">
        <rect x="-18" y="0" width="36" height="44" rx="6" fill="#CBD5E1"/>
        <ellipse cx="-16" cy="-22" rx="18" ry="12" transform="rotate(-30 -16 -22)" fill="#15803D"/>
        <ellipse cx="14" cy="-28" rx="18" ry="12" transform="rotate(28 14 -28)" fill="#16A34A"/>
        <ellipse cx="0" cy="-42" rx="15" ry="20" fill="#22C55E"/>
      </g>
    </g>

    <!-- Two Framed Wall Prints above Sofa (Purple Flower & Mountain from Photo 5!) -->
    <g transform="translate(335, 165)">
      <rect x="0" y="0" width="74" height="90" rx="3" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="4"/>
      <rect x="10" y="10" width="54" height="70" fill="#E2E8F0"/>
      <path d="M37 72 L37 32" stroke="#16A34A" stroke-width="4"/>
      <circle cx="37" cy="28" r="10" fill="#A855F7"/>
      <rect x="88" y="0" width="96" height="90" rx="3" fill="#FFFFFF" stroke="#1E293B" stroke-width="5"/>
      <rect x="96" y="8" width="80" height="74" fill="#CBD5E1"/>
      <polygon points="96,82 126,38 150,62 164,44 176,82" fill="#475569"/>
    </g>

    <!-- ICONIC FLOATING WARM-WOOD STAIRCASE WITH SILVER VERTICAL CABLES! (from Photos 3, 4 & 5) -->
    <g transform="translate(805, 0)">
      <!-- Staircase White Under-Wall -->
      <polygon points="10,486 10,370 155,215 245,120 245,486" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="3"/>
      <!-- Vertical Silver Steel Tension Cables to Ceiling -->
      <g stroke="#94A3B8" stroke-width="2.6">
        <line x1="25" y1="0" x2="25" y2="412"/>
        <line x1="62" y1="0" x2="62" y2="365"/>
        <line x1="99" y1="0" x2="99" y2="318"/>
        <line x1="136" y1="0" x2="136" y2="271"/>
        <line x1="173" y1="0" x2="173" y2="224"/>
        <line x1="210" y1="0" x2="210" y2="177"/>
      </g>
      <!-- Warm Honey-Mahogany Wooden Floating Steps -->
      <g fill="#9A4B24" stroke="#6B3014" stroke-width="2.5">
        <rect x="-12" y="458" width="128" height="24" rx="4"/>
        <rect x="4" y="422" width="118" height="24" rx="4"/>
        <rect x="24" y="386" width="110" height="24" rx="4"/>
        <rect x="48" y="350" width="104" height="24" rx="4"/>
        <rect x="74" y="314" width="98" height="24" rx="4"/>
        <rect x="102" y="278" width="94" height="24" rx="4"/>
        <rect x="130" y="242" width="90" height="24" rx="4"/>
        <rect x="158" y="206" width="88" height="24" rx="4"/>
        <rect x="186" y="170" width="84" height="24" rx="4"/>
      </g>
    </g>

    <!-- Cream Foldable Animal Playmat on Living Room Floor (from Photos 3 & 4!) -->
    <g transform="translate(425, 550)">
      <rect x="0" y="0" width="380" height="162" rx="16" fill="#FEF9EC" stroke="#E7DCC6" stroke-width="6"/>
      <line x1="95" y1="4" x2="95" y2="158" stroke="#E7DCC6" stroke-width="3"/>
      <line x1="190" y1="4" x2="190" y2="158" stroke="#E7DCC6" stroke-width="3"/>
      <line x1="285" y1="4" x2="285" y2="158" stroke="#E7DCC6" stroke-width="3"/>
      <line x1="4" y1="81" x2="376" y2="81" stroke="#E7DCC6" stroke-width="3"/>
    </g>

    <!-- ================= 1. SLATTED OAK CLOSET (אָרוֹן — from Photos 3 & 4!) ================= -->
    <g class="scene-item" data-id="closet" transform="translate(155, 425)">
      <rect class="hit-pad" x="-136" y="-235" width="272" height="430" rx="22" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="186" rx="122" ry="16" fill="#000000" opacity="0.14"/>
        <!-- Plants & Family Photo Frames sitting on top of the Slatted Closet (from Photo 3 & 4!) -->
        <g transform="translate(0, -214)">
          <rect x="-82" y="-32" width="32" height="32" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
          <ellipse cx="-66" cy="-48" rx="22" ry="14" fill="#16A34A"/>
          <rect x="-34" y="-36" width="36" height="36" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/>
          <rect x="-28" y="-30" width="24" height="24" fill="#FDE68A"/>
          <rect x="12" y="-36" width="36" height="36" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/>
          <rect x="18" y="-30" width="24" height="24" fill="#BAE6FD"/>
          <rect x="62" y="-26" width="26" height="26" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
          <ellipse cx="75" cy="-46" rx="14" ry="22" fill="#15803D"/>
        </g>

        <!-- Wooden Legs -->
        <rect x="-92" y="156" width="14" height="30" rx="5" fill="#B47333"/>
        <rect x="78" y="156" width="14" height="30" rx="5" fill="#B47333"/>

        ${
          closetOpen
            ? `
          <!-- OPEN SLATTED CLOSET WITH 6 TAPPABLE TREASURES INSIDE! -->
          <rect x="-112" y="-212" width="224" height="372" rx="10" fill="#FFFDF7" stroke="#C68B59" stroke-width="8"/>
          <!-- Swung-open Slatted Doors -->
          <polygon class="item-action-btn" data-action="close" points="-112,-212 -148,-192 -148,142 -112,160" fill="#D49A62" stroke="#A46B39" stroke-width="3"/>
          <polygon class="item-action-btn" data-action="close" points="112,-212 148,-192 148,142 112,160" fill="#D49A62" stroke="#A46B39" stroke-width="3"/>
          <!-- 3 Shelves -->
          <rect x="-106" y="-88" width="212" height="9" fill="#D49A62"/>
          <rect x="-106" y="28" width="212" height="9" fill="#D49A62"/>

          <!-- Top-Left: HAT (כּוֹבַע) -->
          <g class="closet-subitem" data-subid="hat" transform="translate(-52, -138)">
            <circle cx="0" cy="0" r="44" fill="transparent"/>
            <g class="subitem-visual">
              <path d="M-28 12 Q-26 -22 0 -22 Q26 -22 28 12 Z" fill="#3B82F6"/>
              <path d="M-36 12 Q0 22 38 12 Q28 4 -36 12 Z" fill="#FACC15"/>
              <circle cx="0" cy="-24" r="6" fill="#FACC15"/>
            </g>
          </g>
          <!-- Top-Right: BLANKET (שְׂמִיכָה) -->
          <g class="closet-subitem" data-subid="blanket" transform="translate(52, -132)">
            <circle cx="0" cy="0" r="44" fill="transparent"/>
            <g class="subitem-visual">
              <rect x="-36" y="-8" width="72" height="22" rx="9" fill="#F472B6" stroke="#DB2777" stroke-width="2.5"/>
              <rect x="-34" y="-26" width="68" height="20" rx="9" fill="#FDE047" stroke="#EAB308" stroke-width="2.5"/>
            </g>
          </g>
          <!-- Middle-Left: JACKET (מְעִיל) -->
          <g class="closet-subitem" data-subid="jacket" transform="translate(-52, -30)">
            <circle cx="0" cy="0" r="46" fill="transparent"/>
            <g class="subitem-visual">
              <path d="M-24 -26 L-38 4 L-24 12 L-20 -4 L-20 38 L20 38 L20 -4 L24 12 L38 4 L24 -26 Z" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="3" stroke-linejoin="round"/>
              <line x1="0" y1="-22" x2="0" y2="38" stroke="#93C5FD" stroke-width="3"/>
            </g>
          </g>
          <!-- Middle-Right: TEDDY BEAR (דֻּבִּי) -->
          <g class="closet-subitem" data-subid="teddy" transform="translate(52, -26)">
            <circle cx="0" cy="0" r="46" fill="transparent"/>
            <g class="subitem-visual">
              <circle cx="-18" cy="-26" r="10" fill="#B45309"/><circle cx="18" cy="-26" r="10" fill="#B45309"/>
              <ellipse cx="0" cy="14" rx="22" ry="24" fill="#D97706"/>
              <circle cx="0" cy="-12" r="20" fill="#D97706"/>
              <ellipse cx="0" cy="-6" rx="10" ry="8" fill="#FEF3C7"/>
              <circle cx="-7" cy="-16" r="3" fill="#1E293B"/><circle cx="7" cy="-16" r="3" fill="#1E293B"/>
              <circle cx="0" cy="-9" r="3.5" fill="#1E293B"/>
            </g>
          </g>
          <!-- Bottom-Left: BLOCKS (קֻבִּיּוֹת) -->
          <g class="closet-subitem" data-subid="blocks" transform="translate(-52, 88)">
            <circle cx="0" cy="0" r="44" fill="transparent"/>
            <g class="subitem-visual">
              <rect x="-32" y="2" width="28" height="28" rx="5" fill="#EF4444" stroke="#B91C1C" stroke-width="2.5"/>
              <rect x="2" y="2" width="28" height="28" rx="5" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
              <rect x="-15" y="-26" width="28" height="28" rx="5" fill="#FACC15" stroke="#CA8A04" stroke-width="2.5"/>
            </g>
          </g>
          <!-- Bottom-Right: BACKPACK (תִּיק) -->
          <g class="closet-subitem" data-subid="backpack" transform="translate(52, 86)">
            <circle cx="0" cy="0" r="44" fill="transparent"/>
            <g class="subitem-visual">
              <path d="M-12 -28 Q0 -42 12 -28" stroke="#0F766E" stroke-width="5" fill="none"/>
              <rect x="-24" y="-26" width="48" height="58" rx="16" fill="#14B8A6" stroke="#0F766E" stroke-width="3"/>
              <rect x="-16" y="4" width="32" height="20" rx="8" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5"/>
            </g>
          </g>

          <!-- Close Button at Bottom -->
          <g class="item-action-btn" data-action="close" transform="translate(0, 152)">
            <rect x="-54" y="-20" width="108" height="40" rx="20" fill="#B47333" stroke="#FFFFFF" stroke-width="3"/>
            <text x="0" y="7" text-anchor="middle" font-size="18" font-weight="800" fill="#FFFFFF">${closeLabel}</text>
          </g>
        `
            : `
          <!-- CLOSED LIGHT-OAK SLATTED CLOSET (Exact match to Photos 3 & 4!) -->
          <rect x="-112" y="-212" width="224" height="372" rx="10" fill="#D69F69" stroke="#A46B39" stroke-width="5"/>
          <!-- Vertical Oak Slats -->
          <g stroke="#B47944" stroke-width="4">
            <line x1="-92" y1="-204" x2="-92" y2="152"/><line x1="-76" y1="-204" x2="-76" y2="152"/>
            <line x1="-60" y1="-204" x2="-60" y2="152"/><line x1="-44" y1="-204" x2="-44" y2="152"/>
            <line x1="-28" y1="-204" x2="-28" y2="152"/><line x1="-12" y1="-204" x2="-12" y2="152"/>
            <line x1="12" y1="-204" x2="12" y2="152"/><line x1="28" y1="-204" x2="28" y2="152"/>
            <line x1="44" y1="-204" x2="44" y2="152"/><line x1="60" y1="-204" x2="60" y2="152"/>
            <line x1="76" y1="-204" x2="76" y2="152"/><line x1="92" y1="-204" x2="92" y2="152"/>
          </g>
          <!-- Center Door Seam & Handles -->
          <line x1="0" y1="-212" x2="0" y2="160" stroke="#8D5524" stroke-width="4"/>
          <rect x="-16" y="-22" width="7" height="44" rx="3.5" fill="#78350F"/>
          <rect x="9" y="-22" width="7" height="44" rx="3.5" fill="#78350F"/>
        `
        }
      </g>
    </g>

    <!-- ================= 2. 5-GLOBE BRASS CHANDELIER LAMP (מְנוֹרָה — from Photos 3, 4 & 5!) ================= -->
    <g class="scene-item ${lampOn ? 'is-toggled-on' : 'is-toggled-off'}" data-id="lamp" transform="translate(645, 118)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <!-- Warm Ceiling Light Glow -->
        <polygon points="-58,28 58,28 165,240 -165,240" fill="url(#lampCone)" opacity="${lampOn ? '1' : '0'}"/>
        <!-- Brass Canopy & Suspension Cords -->
        <rect x="-24" y="-118" width="48" height="14" rx="7" fill="#B45309"/>
        <g stroke="#B45309" stroke-width="3.5">
          <line x1="0" y1="-104" x2="-46" y2="4"/>
          <line x1="0" y1="-104" x2="-20" y2="14"/>
          <line x1="0" y1="-104" x2="0" y2="2"/>
          <line x1="0" y1="-104" x2="22" y2="14"/>
          <line x1="0" y1="-104" x2="46" y2="4"/>
        </g>
        <!-- 5 Frosted Glass Globes -->
        <circle cx="-46" cy="14" r="20" fill="${lampOn ? '#FEF08A' : '#E2E8F0'}" stroke="#F59E0B" stroke-width="3"/>
        <circle cx="46" cy="14" r="20" fill="${lampOn ? '#FEF08A' : '#E2E8F0'}" stroke="#F59E0B" stroke-width="3"/>
        <circle cx="-20" cy="24" r="22" fill="${lampOn ? '#FDE047' : '#CBD5E1'}" stroke="#F59E0B" stroke-width="3"/>
        <circle cx="22" cy="24" r="22" fill="${lampOn ? '#FDE047' : '#CBD5E1'}" stroke="#F59E0B" stroke-width="3"/>
        <circle cx="0" cy="14" r="23" fill="${lampOn ? '#FFFBEB' : '#E2E8F0'}" stroke="#F59E0B" stroke-width="3"/>
      </g>
    </g>

    <!-- ================= 3. SAGE GREEN TUFTED SOFA / CHAIR (כִּסֵּא — from Photo 5!) ================= -->
    <g class="scene-item" data-id="chair" transform="translate(425, 452)">
      <circle class="hit-pad" cx="0" cy="0" r="120" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="84" rx="116" ry="16" fill="#000000" opacity="0.13"/>
        <!-- Metal Legs -->
        <rect x="-86" y="54" width="10" height="28" rx="4" fill="#94A3B8"/>
        <rect x="76" y="54" width="10" height="28" rx="4" fill="#94A3B8"/>
        <!-- Sage-Green Tufted Sofa Back -->
        <rect x="-102" y="-58" width="204" height="92" rx="22" fill="#9BB5A8" stroke="#7A9A8B" stroke-width="4"/>
        <!-- Grid Tufting Lines -->
        <g stroke="#7A9A8B" stroke-width="2.5" opacity="0.65">
          <line x1="-50" y1="-50" x2="-50" y2="22"/><line x1="0" y1="-50" x2="0" y2="22"/><line x1="50" y1="-50" x2="50" y2="22"/>
          <line x1="-94" y1="-14" x2="94" y2="-14"/>
        </g>
        <!-- Armrests -->
        <rect x="-112" y="-12" width="28" height="72" rx="12" fill="#88A596"/>
        <rect x="84" y="-12" width="28" height="72" rx="12" fill="#88A596"/>
        <!-- Cushions -->
        <rect x="-88" y="14" width="176" height="44" rx="14" fill="#B2C9BD" stroke="#7A9A8B" stroke-width="3"/>
        <!-- Mustard-Yellow Throw Pillow (exact match to Photo 5!) -->
        <rect x="34" y="-42" width="52" height="36" rx="10" transform="rotate(8 60 -24)" fill="#EAB308" stroke="#CA8A04" stroke-width="2.5"/>
      </g>
    </g>

    <!-- ================= 4. WOOD DINING TABLE, BLUE CHAIRS & HIGH CHAIR (שֻׁלְחָן — from Photos 4 & 5!) ================= -->
    <g class="scene-item" data-id="table" transform="translate(1005, 545)">
      <rect class="hit-pad" x="-170" y="-110" width="340" height="215" rx="26" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="96" rx="158" ry="18" fill="#000000" opacity="0.14"/>
        <!-- Light Blue-Grey Dining Chairs behind Table (from Photo 4 & 5!) -->
        <g transform="translate(-82, -26)">
          <rect x="-32" y="-42" width="64" height="44" rx="12" fill="#93C5FD" stroke="#60A5FA" stroke-width="3"/>
          <rect x="-24" y="2" width="10" height="106" rx="4" fill="#C68B59"/>
          <rect x="14" y="2" width="10" height="106" rx="4" fill="#C68B59"/>
        </g>
        <g transform="translate(42, -26)">
          <rect x="-32" y="-42" width="64" height="44" rx="12" fill="#93C5FD" stroke="#60A5FA" stroke-width="3"/>
          <rect x="-24" y="2" width="10" height="106" rx="4" fill="#C68B59"/>
          <rect x="14" y="2" width="10" height="106" rx="4" fill="#C68B59"/>
        </g>
        <!-- Jonathan's Beige Toddler High Chair on the right (from Photos 3 & 5!) -->
        <g transform="translate(128, -14)">
          <line x1="-22" y1="22" x2="-34" y2="104" stroke="#C68B59" stroke-width="8" stroke-linecap="round"/>
          <line x1="22" y1="22" x2="34" y2="104" stroke="#C68B59" stroke-width="8" stroke-linecap="round"/>
          <rect x="-28" y="-42" width="56" height="66" rx="18" fill="#F5F5F4" stroke="#CBD5E1" stroke-width="3"/>
          <rect x="-38" y="4" width="68" height="16" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/>
        </g>
        <!-- Warm Honey-Oak Dining Table -->
        <rect x="-126" y="4" width="18" height="90" rx="6" fill="#B47333"/>
        <rect x="74" y="4" width="18" height="90" rx="6" fill="#B47333"/>
        <rect x="-148" y="-14" width="260" height="26" rx="8" fill="#D99B58" stroke="#A46B39" stroke-width="3.5"/>
        <!-- Little Fruit Bowl & Toy Cow on Table (like Photo 3!) -->
        <path d="M-86 -14 L-38 -14 Q-42 -36 -62 -36 Q-82 -36 -86 -14 Z" fill="#FACC15"/>
        <circle cx="-62" cy="-34" r="9" fill="#EF4444"/>
      </g>
    </g>

    <!-- ================= 5. PICTURE BOOK ON PLAYMAT (סֵפֶר) ================= -->
    <g class="scene-item" data-id="book" transform="translate(525, 638)">
      <circle class="hit-pad" cx="0" cy="0" r="95" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="34" rx="82" ry="15" fill="#000000" opacity="0.12"/>
        <path d="M-74 -12 L0 6 L74 -12 L80 22 L0 38 L-80 22 Z" fill="#EF4444"/>
        <path d="M-70 -20 Q-34 -32 0 -10 L0 26 Q-34 10 -72 16 Z" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="2"/>
        <path d="M70 -20 Q34 -32 0 -10 L0 26 Q34 10 72 16 Z" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="2"/>
        <circle cx="-36" cy="-4" r="12" fill="#FBBF24"/>
        <line x1="16" y1="-8" x2="50" y2="-13" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
        <line x1="16" y1="3" x2="46" y2="-2" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
      </g>
    </g>

    <!-- ================= 6. BALL ON PLAYMAT (כַּדּוּר) ================= -->
    <g class="scene-item" data-id="ball" transform="translate(725, 628)">
      <circle class="hit-pad" cx="0" cy="0" r="94" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="56" rx="52" ry="12" fill="#000000" opacity="0.14"/>
        <circle cx="0" cy="0" r="52" fill="#FF6B6B"/>
        <path d="M0 -52 A38 52 0 0 1 0 52 A18 52 0 0 0 0 -52 Z" fill="#FFD43B"/>
        <path d="M0 -52 A38 52 0 0 0 0 52 A18 52 0 0 1 0 -52 Z" fill="#4DABF7"/>
        <circle cx="0" cy="-38" r="10" fill="#FFFFFF"/>
        <circle cx="-16" cy="-18" r="7" fill="#FFFFFF" opacity="0.45"/>
      </g>
    </g>
  </svg>
  `;
}

/* ============================================================================
   WORLD 6: OUR BEDROOM — Modeled directly on Photo 7!
   Clean white walls, tiled floor, left window, warm honey-oak bed with white/grey
   mesh toddler safety guard rails & pale blue sheets + white slatted baby crib
   nestled right beside it, BIG interactive Wardrobe Closet packed with clothes
   & toys, bedroom door, clock, mint bedside cart with phone, and toddler shoes!
   ============================================================================ */
function renderCozyHomeScene(toggleStates = {}, lang = 'ru') {
  const doorOpen = Boolean(toggleStates.door);
  const wardrobeOpen = Boolean(toggleStates.wardrobe);
  const bedState = toggleStates.bed || 'messy'; // 'messy' | 'making' | 'made'
  const foldedCount = Number(toggleStates.foldedClothes || 0); // 0..3
  const laundryStage = toggleStates.laundryStage || 'idle'; // 'idle' | 'unfolded' | 'folded' | 'done'
  const closeLabel = lang === 'he' ? 'לִסְגֹּר' : 'Закрыть';
  const makeBedLabel = lang === 'he' ? '🛏️ לְסַדֵּר!' : '🛏️ Заправить!';
  const bedNeatLabel = lang === 'he' ? '✨ מְסֻדָּר!' : '✨ Аккуратно!';
  const foldLabel = lang === 'he' ? '🧺 לְקַפֵּל!' : '🧺 Сложить!';
  const tapToFoldLabel = lang === 'he' ? '👉 לְקַפֵּל!' : '👉 Сложить!';
  const putInClosetLabel = lang === 'he' ? '⬅️ לָאָרוֹן!' : '⬅️ В шкаф!';
  const allFoldedLabel = lang === 'he' ? '✨ מְקֻפָּל!' : '✨ Сложено!';

  const garmentPalette = [
    { fill: '#FB7185', stroke: '#E11D48', stripe: '#FFE4E6', emoji: '👕', type: 'shirt' },
    { fill: '#FACC15', stroke: '#CA8A04', stripe: '#FEF9C3', emoji: '🧥', type: 'sweater' },
    { fill: '#34D399', stroke: '#059669', stripe: '#D1FAE5', emoji: '👖', type: 'pants' },
  ];
  const activeGarment = garmentPalette[Math.min(foldedCount, 2)];
  const showClosetDropGlow = laundryStage === 'folded';

  return `
  <svg class="scene-svg" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bedroom">
    <defs>
      <linearGradient id="brWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F8FAFC"/>
        <stop offset="100%" stop-color="#F1F5F9"/>
      </linearGradient>
      <pattern id="brTile" width="84" height="84" patternUnits="userSpaceOnUse">
        <rect width="84" height="84" fill="#EEF2F6" stroke="#D5DEE8" stroke-width="2"/>
      </pattern>
    </defs>

    <!-- White Bedroom Walls & Light Grey Tiled Floor (from Photo 7!) -->
    <rect width="1200" height="515" fill="url(#brWall)"/>
    <rect y="508" width="1200" height="10" fill="#E2E8F0"/>
    <rect y="518" width="1200" height="232" fill="url(#brTile)"/>

    <!-- Left Bedroom Window (from Photo 7!) -->
    <g transform="translate(14, 120)">
      <polygon points="0,0 56,36 56,286 0,336" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="10" stroke-linejoin="round"/>
      <line x1="28" y1="18" x2="28" y2="310" stroke="#FFFFFF" stroke-width="6"/>
    </g>

    <!-- Soft Cozy Rug under Shoes -->
    <ellipse cx="670" cy="665" rx="165" ry="48" fill="#FEF9C3" stroke="#FDE047" stroke-width="6"/>

    <!-- Mint-Green Bedside Rolling Cart under Phone (from Photo 7!) -->
    <g transform="translate(1060, 610)">
      <rect x="-56" y="-8" width="112" height="96" rx="10" fill="#A7F3D0" stroke="#6EE7B7" stroke-width="4"/>
      <rect x="-46" y="4" width="92" height="26" rx="6" fill="#D1FAE5"/>
      <rect x="-46" y="42" width="92" height="28" rx="6" fill="#D1FAE5"/>
      <circle cx="-38" cy="94" r="8" fill="#475569"/><circle cx="38" cy="94" r="8" fill="#475569"/>
    </g>

    <!-- ================= 1. BIG BEDROOM WARDROBE CLOSET (אָרוֹן בְּגָדִים) ================= -->
    <g class="scene-item ${showClosetDropGlow ? 'drop-target-glow' : ''}" data-id="wardrobe" data-drop-zone="wardrobe" transform="translate(215, 375)">
      <rect class="hit-pad" x="-140" y="-235" width="280" height="450" rx="22" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="196" rx="126" ry="16" fill="#000000" opacity="0.13"/>
        ${
          wardrobeOpen
            ? `
          <!-- OPEN BEDROOM CLOSET PACKED WITH CLOTHES, TOYS & FOLDED CLOTHES SHELF! -->
          <rect x="-118" y="-220" width="236" height="408" rx="12" fill="#FFFDF9" stroke="#C68B59" stroke-width="8"/>
          <!-- Swung-open White & Oak Doors -->
          <polygon class="item-action-btn" data-action="close" points="-118,-220 -154,-198 -154,166 -118,188" fill="#E2E8F0" stroke="#94A3B8" stroke-width="3"/>
          <polygon class="item-action-btn" data-action="close" points="118,-220 154,-198 154,166 118,188" fill="#E2E8F0" stroke="#94A3B8" stroke-width="3"/>

          <!-- Top Shelf + Clothes Rod + Folding Shelf -->
          <rect x="-112" y="-114" width="224" height="9" fill="#D49A62"/>
          <rect x="-112" y="-92" width="224" height="7" rx="3.5" fill="#94A3B8"/>
          <rect x="-112" y="54" width="224" height="9" fill="#D49A62"/>

          <!-- Top-Left: HAT (כּוֹבַע) -->
          <g class="closet-subitem" data-subid="hat" transform="translate(-54, -156)">
            <circle cx="0" cy="0" r="44" fill="transparent"/>
            <g class="subitem-visual">
              <path d="M-26 14 Q-24 -20 0 -20 Q24 -20 26 14 Z" fill="#F97316"/>
              <path d="M-34 14 Q0 24 36 14 Q26 6 -34 14 Z" fill="#FDE047"/>
              <circle cx="0" cy="-22" r="5.5" fill="#FDE047"/>
            </g>
          </g>
          <!-- Top-Right: COZY BLANKET (שְׂמִיכָה) -->
          <g class="closet-subitem" data-subid="blanket" transform="translate(52, -152)">
            <circle cx="0" cy="0" r="44" fill="transparent"/>
            <g class="subitem-visual">
              <rect x="-36" y="-4" width="72" height="22" rx="9" fill="#60A5FA" stroke="#2563EB" stroke-width="2.5"/>
              <rect x="-34" y="-22" width="68" height="20" rx="9" fill="#BAE6FD" stroke="#38BDF8" stroke-width="2.5"/>
            </g>
          </g>

          <!-- Hanging Rail Left: STRIPED SHIRT (חֻלְצָה) -->
          <g class="closet-subitem" data-subid="shirt" transform="translate(-54, -22)">
            <circle cx="0" cy="0" r="48" fill="transparent"/>
            <g class="subitem-visual">
              <path d="M0 -68 Q0 -58 -24 -46 L24 -46 Z" fill="none" stroke="#92400E" stroke-width="3.5" stroke-linejoin="round"/>
              <path d="M-24 -44 L-40 -22 L-24 -12 L-22 -24 L-22 36 L22 36 L22 -24 L24 -12 L40 -22 L24 -44 Z" fill="#22C55E" stroke="#15803D" stroke-width="3" stroke-linejoin="round"/>
              <line x1="-20" y1="-10" x2="20" y2="-10" stroke="#FEF08A" stroke-width="6"/>
              <line x1="-20" y1="8" x2="20" y2="8" stroke="#FEF08A" stroke-width="6"/>
            </g>
          </g>

          <!-- Hanging Rail Right: BLUE JACKET (מְעִיל) -->
          <g class="closet-subitem" data-subid="jacket" transform="translate(54, -22)">
            <circle cx="0" cy="0" r="48" fill="transparent"/>
            <g class="subitem-visual">
              <path d="M0 -68 Q0 -58 -24 -46 L24 -46 Z" fill="none" stroke="#92400E" stroke-width="3.5" stroke-linejoin="round"/>
              <path d="M-24 -44 L-40 -14 L-24 -6 L-20 -20 L-20 40 L20 40 L20 -20 L24 -6 L40 -14 L24 -44 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3" stroke-linejoin="round"/>
              <line x1="0" y1="-42" x2="0" y2="40" stroke="#DBEAFE" stroke-width="3.5"/>
            </g>
          </g>

          <!-- Bottom-Left: TEDDY BEAR (דֻּבִּי) & SOCKS -->
          <g class="closet-subitem" data-subid="teddy" transform="translate(-56, 108)">
            <circle cx="0" cy="0" r="44" fill="transparent"/>
            <g class="subitem-visual">
              <circle cx="-16" cy="-22" r="9" fill="#B45309"/><circle cx="16" cy="-22" r="9" fill="#B45309"/>
              <ellipse cx="0" cy="14" rx="20" ry="20" fill="#D97706"/>
              <circle cx="0" cy="-9" r="17" fill="#D97706"/>
              <ellipse cx="0" cy="-4" rx="8" ry="6" fill="#FEF3C7"/>
              <circle cx="-6" cy="-13" r="2.8" fill="#1E293B"/><circle cx="6" cy="-13" r="2.8" fill="#1E293B"/>
              <circle cx="0" cy="-7" r="2.8" fill="#1E293B"/>
            </g>
          </g>

          <!-- Bottom-Right: FOLDED CLOTHES STACK (grows 0 -> 1 -> 2 -> 3 as Jonathan folds laundry!) -->
          <g class="closet-subitem" data-subid="${foldedCount > 0 ? 'clothes_folded' : 'socks'}" transform="translate(52, 112)">
            <circle cx="0" cy="0" r="48" fill="transparent"/>
            <g class="subitem-visual">
              ${
                foldedCount === 0
                  ? `
                <!-- Neat empty shelf space + socks waiting for folded clothes -->
                <rect x="-40" y="6" width="80" height="28" rx="8" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="2.5" stroke-dasharray="6 5"/>
                <g transform="translate(-14, -8) rotate(-8)">
                  <path d="M-8 -18 L6 -18 L6 4 Q16 9 14 18 Q4 24 -10 16 Z" fill="#F43F5E" stroke="#BE123C" stroke-width="2"/>
                  <rect x="-8" y="-18" width="14" height="6" rx="2" fill="#FEF08A"/>
                </g>
                <g transform="translate(14, -6) rotate(10)">
                  <path d="M-8 -18 L6 -18 L6 4 Q16 9 14 18 Q4 24 -10 16 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
                  <rect x="-8" y="-18" width="14" height="6" rx="2" fill="#FEF08A"/>
                </g>
              `
                  : `
                <!-- Folded Layer 1 (Coral-Red Folded Shirt) -->
                <rect x="-42" y="16" width="84" height="20" rx="8" fill="#FB7185" stroke="#E11D48" stroke-width="2.5"/>
                <line x1="-22" y1="26" x2="22" y2="26" stroke="#FFE4E6" stroke-width="3" stroke-linecap="round"/>
                ${
                  foldedCount >= 2
                    ? `
                  <!-- Folded Layer 2 (Sunny Yellow Folded Sweater) -->
                  <rect x="-40" y="-4" width="80" height="20" rx="8" fill="#FACC15" stroke="#CA8A04" stroke-width="2.5"/>
                  <line x1="-20" y1="6" x2="20" y2="6" stroke="#FEF9C3" stroke-width="3" stroke-linecap="round"/>
                `
                    : ''
                }
                ${
                  foldedCount >= 3
                    ? `
                  <!-- Folded Layer 3 (Mint-Green Folded Pajamas + Sparkles!) -->
                  <rect x="-38" y="-24" width="76" height="20" rx="8" fill="#34D399" stroke="#059669" stroke-width="2.5"/>
                  <line x1="-18" y1="-14" x2="18" y2="-14" stroke="#D1FAE5" stroke-width="3" stroke-linecap="round"/>
                  <text x="-38" y="-28" font-size="20">✨</text>
                  <text x="22" y="-26" font-size="20">⭐</text>
                `
                    : ''
                }
              `
              }
            </g>
          </g>

          <!-- Close Button -->
          <g class="item-action-btn" data-action="close" transform="translate(0, 178)">
            <rect x="-54" y="-20" width="108" height="40" rx="20" fill="#3B82F6" stroke="#FFFFFF" stroke-width="3"/>
            <text x="0" y="7" text-anchor="middle" font-size="18" font-weight="800" fill="#FFFFFF">${closeLabel}</text>
          </g>
        `
            : `
          <!-- CLOSED BEDROOM CLOSET -->
          <rect x="-118" y="-220" width="236" height="408" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="5"/>
          <rect x="-118" y="-220" width="236" height="22" rx="6" fill="#D49A62"/>
          <rect x="-118" y="168" width="236" height="20" rx="4" fill="#D49A62"/>
          <line x1="0" y1="-198" x2="0" y2="168" stroke="#CBD5E1" stroke-width="4"/>
          <rect x="-104" y="-184" width="90" height="336" rx="8" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="3"/>
          <rect x="14" y="-184" width="90" height="336" rx="8" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="3"/>
          <!-- Cute Wooden Star Knobs -->
          <circle cx="-22" cy="-8" r="12" fill="#D49A62" stroke="#A46B39" stroke-width="3"/>
          <circle cx="22" cy="-8" r="12" fill="#D49A62" stroke="#A46B39" stroke-width="3"/>
          <text x="-58" y="-110" text-anchor="middle" font-size="26">👕</text>
          <text x="58" y="-110" text-anchor="middle" font-size="26">🧸</text>
        `
        }
      </g>
    </g>

    <!-- ================= LAUNDRY BASKET: STEP-BY-STEP FOLDING GAME! ================= -->
    <g class="laundry-basket" data-action="fold_start" transform="translate(392, 622)">
      <circle class="hit-pad" cx="0" cy="-6" r="96" fill="transparent"/>
      <g class="basket-visual">
        <ellipse cx="0" cy="64" rx="74" ry="14" fill="#000000" opacity="0.14"/>
        ${
          foldedCount < 3 && !(laundryStage !== 'idle' && foldedCount === 2)
            ? `<path d="M-46 -22 Q-26 -54 4 -34 Q26 -52 46 -22 Z" fill="#34D399" stroke="#059669" stroke-width="3"/>`
            : ''
        }
        ${
          foldedCount < 2 && !(laundryStage !== 'idle' && foldedCount === 1)
            ? `<path d="M-54 -14 Q-32 -44 -2 -26 Q28 -44 50 -14 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>`
            : ''
        }
        ${
          foldedCount < 1 && laundryStage === 'idle'
            ? `<path d="M-48 -18 Q-12 -38 22 -18 Q48 -32 54 -6 L-44 -4 Z" fill="#FB7185" stroke="#E11D48" stroke-width="3"/>`
            : ''
        }
        <path d="M-64 -16 L64 -16 L50 58 Q48 66 38 66 L-38 66 Q-48 66 -50 58 Z" fill="#E7C697" stroke="#B47333" stroke-width="4"/>
        <rect x="-70" y="-22" width="140" height="15" rx="7.5" fill="#D49A62" stroke="#A46B39" stroke-width="3"/>
        <g stroke="#C68B59" stroke-width="3" opacity="0.85">
          <line x1="-54" y1="8" x2="54" y2="8"/><line x1="-50" y1="26" x2="50" y2="26"/><line x1="-46" y1="44" x2="46" y2="44"/>
          <line x1="-26" y1="-6" x2="-20" y2="62"/><line x1="0" y1="-6" x2="0" y2="62"/><line x1="26" y1="-6" x2="20" y2="62"/>
        </g>
        <g transform="translate(0, 26)">
          <rect x="-66" y="-20" width="132" height="40" rx="20" fill="${foldedCount >= 3 ? '#10B981' : '#F97316'}" stroke="#FFFFFF" stroke-width="3.5"/>
          <text x="0" y="7" text-anchor="middle" font-size="17" font-weight="800" fill="#FFFFFF">${foldedCount >= 3 ? allFoldedLabel : `${foldLabel} ${foldedCount}/3`}</text>
        </g>
      </g>
    </g>

    ${
      laundryStage === 'unfolded' || laundryStage === 'folded'
        ? `
      <!-- INTERACTIVE FOLDING MAT RIGHT BESIDE THE OPEN BEDROOM CLOSET! -->
      <g class="folding-piece" data-fold-action="${laundryStage === 'unfolded' ? 'fold' : 'put_away'}" data-emoji="${activeGarment.emoji}" transform="translate(565, 590)">
        <rect x="-118" y="-92" width="236" height="184" rx="26" fill="#FFFFFF" stroke="${laundryStage === 'folded' ? '#10B981' : '#38BDF8'}" stroke-width="6"/>
        <g class="game-piece-visual">
          ${
            laundryStage === 'unfolded'
              ? `
            <!-- STEP 1: BIG UNFOLDED GARMENT WITH FOLD GUIDES! -->
            ${
              activeGarment.type === 'pants'
                ? `
              <path d="M-38 -58 L38 -58 L46 28 L10 28 L0 -12 L-10 28 L-46 28 Z" fill="${activeGarment.fill}" stroke="${activeGarment.stroke}" stroke-width="4" stroke-linejoin="round"/>
              <line x1="-44" y1="-16" x2="44" y2="-16" stroke="#FFFFFF" stroke-width="3.5" stroke-dasharray="7 5"/>
            `
                : `
              <path d="M-38 -56 L-82 -26 L-64 -2 L-42 -16 L-42 32 L42 32 L42 -16 L64 -2 L82 -26 L38 -56 Z" fill="${activeGarment.fill}" stroke="${activeGarment.stroke}" stroke-width="4" stroke-linejoin="round"/>
              <line x1="-40" y1="-50" x2="-40" y2="28" stroke="#FFFFFF" stroke-width="3.5" stroke-dasharray="6 5"/>
              <line x1="40" y1="-50" x2="40" y2="28" stroke="#FFFFFF" stroke-width="3.5" stroke-dasharray="6 5"/>
              <line x1="-36" y1="-12" x2="36" y2="-12" stroke="${activeGarment.stripe}" stroke-width="5" stroke-linecap="round"/>
            `
            }
            <text x="-88" y="4" font-size="22">👉</text>
            <text x="64" y="4" font-size="22">👈</text>
            <g transform="translate(0, 62)">
              <rect x="-78" y="-20" width="156" height="40" rx="20" fill="#F97316" stroke="#FFFFFF" stroke-width="3.5"/>
              <text x="0" y="7" text-anchor="middle" font-size="19" font-weight="800" fill="#FFFFFF">${tapToFoldLabel}</text>
            </g>
          `
              : `
            <!-- STEP 2: NEATLY FOLDED GARMENT READY TO DRAG OR TAP INTO CLOSET! -->
            <rect x="-56" y="-44" width="112" height="62" rx="14" fill="${activeGarment.fill}" stroke="${activeGarment.stroke}" stroke-width="4"/>
            <line x1="-34" y1="-14" x2="34" y2="-14" stroke="${activeGarment.stripe}" stroke-width="6" stroke-linecap="round"/>
            <text x="-64" y="-42" font-size="24">✨</text>
            <text x="44" y="-40" font-size="24">⭐</text>
            <g transform="translate(0, 56)">
              <rect x="-82" y="-22" width="164" height="44" rx="22" fill="#10B981" stroke="#FFFFFF" stroke-width="4"/>
              <text x="0" y="7" text-anchor="middle" font-size="20" font-weight="800" fill="#FFFFFF">${putInClosetLabel}</text>
            </g>
          `
          }
        </g>
      </g>
    `
        : ''
    }

    <!-- ================= 2. CLOCK (שָׁעוֹן) ================= -->
    <g class="scene-item" data-id="clock" transform="translate(690, 138)">
      <circle class="hit-pad" cx="0" cy="0" r="84" fill="transparent"/>
      <g class="item-visual">
        <circle cx="0" cy="6" r="60" fill="#000000" opacity="0.09"/>
        <circle cx="0" cy="0" r="60" fill="#38BDF8"/>
        <circle cx="0" cy="0" r="48" fill="#FFFFFF"/>
        <g fill="#64748B">
          <circle cx="0" cy="-37" r="4"/><circle cx="37" cy="0" r="4"/>
          <circle cx="0" cy="37" r="4"/><circle cx="-37" cy="0" r="4"/>
        </g>
        <line x1="0" y1="0" x2="-16" y2="-12" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>
        <g class="clock-hand-spin">
          <line x1="0" y1="0" x2="0" y2="-32" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
        </g>
        <circle cx="0" cy="0" r="5.5" fill="#F59E0B"/>
      </g>
    </g>

    <!-- ================= 3. INTERACTIVE BED (MAKE THE BED!) + WHITE BABY CRIB (מִטָּה — Photo 7!) ================= -->
    <g class="scene-item" data-id="bed" transform="translate(690, 430)">
      <rect class="hit-pad" x="-220" y="-140" width="435" height="270" rx="28" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="108" rx="205" ry="18" fill="#000000" opacity="0.13"/>

        <!-- White Slatted Baby Crib nestled beside the bed (from Photo 7!) -->
        <g transform="translate(-142, -55)">
          <rect x="-66" y="-44" width="132" height="106" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="4"/>
          <rect x="-58" y="-8" width="116" height="44" rx="8" fill="#D6A989" stroke="#C28E6B" stroke-width="2"/>
          <g stroke="#E2E8F0" stroke-width="5">
            <line x1="-44" y1="-40" x2="-44" y2="56"/><line x1="-22" y1="-40" x2="-22" y2="56"/>
            <line x1="0" y1="-40" x2="0" y2="56"/><line x1="22" y1="-40" x2="22" y2="56"/>
            <line x1="44" y1="-40" x2="44" y2="56"/>
          </g>
          <rect x="-68" y="-48" width="136" height="10" rx="5" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        </g>

        <!-- Honey-Oak Wooden Headboard (from Photo 7!) -->
        <rect x="-78" y="-108" width="276" height="145" rx="10" fill="#C68B59" stroke="#9C6644" stroke-width="4"/>
        <line x1="-74" y1="-60" x2="194" y2="-60" stroke="#B07443" stroke-width="2.5"/>
        <line x1="-74" y1="-14" x2="194" y2="-14" stroke="#B07443" stroke-width="2.5"/>

        <!-- Pale Blue Mattress -->
        <rect x="-132" y="-14" width="332" height="84" rx="16" fill="#E0F2FE" stroke="#BAE6FD" stroke-width="3"/>

        ${
          bedState === 'messy'
            ? `
          <!-- MESSY / UNMADE BED (Crooked Pillows & Bunched-up Blanket!) -->
          <rect x="-24" y="-44" width="92" height="42" rx="18" transform="rotate(-14 22 -23)" fill="#FCE7F3" stroke="#F9A8D4" stroke-width="3"/>
          <rect x="82" y="-40" width="88" height="40" rx="18" transform="rotate(16 126 -20)" fill="#DBEAFE" stroke="#93C5FD" stroke-width="3"/>
          <!-- Bunched Rumpled Blanket Pile -->
          <path d="M-126 16 Q-80 -22 -24 8 Q18 -14 58 22 Q92 4 128 32 L120 68 L-126 68 Z" fill="#93C5FD" stroke="#60A5FA" stroke-width="3"/>
          <path d="M-104 34 Q-55 12 -14 38 Q30 16 74 44" stroke="#3B82F6" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.55"/>
          <path d="M-86 52 Q-35 34 12 56" stroke="#2563EB" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0.45"/>
        `
            : bedState === 'making'
              ? `
          <!-- ANIMATED BED-MAKING SMOOTHING WAVE! -->
          <g class="bed-make-fx">
            <rect x="-18" y="-52" width="96" height="44" rx="18" fill="#FCE7F3" stroke="#F9A8D4" stroke-width="3"/>
            <rect x="86" y="-50" width="92" height="42" rx="18" fill="#DBEAFE" stroke="#93C5FD" stroke-width="3"/>
            <path d="M-126 -4 Q30 -24 190 -4 L190 68 L-126 68 Z" fill="#60A5FA" stroke="#3B82F6" stroke-width="3"/>
            <text x="-60" y="-12" font-size="26">✨</text>
            <text x="40" y="-18" font-size="28">⭐</text>
            <text x="128" y="-8" font-size="24">✨</text>
          </g>
        `
              : `
          <!-- NEATLY MADE COZY BED WITH SPARKLING STARS! -->
          <rect x="-18" y="-50" width="96" height="44" rx="18" fill="#FCE7F3" stroke="#F9A8D4" stroke-width="3"/>
          <rect x="86" y="-48" width="92" height="42" rx="18" fill="#DBEAFE" stroke="#93C5FD" stroke-width="3"/>
          <!-- Smooth Neatly Tucked Striped Blanket + Crisp White Folded Top Edge -->
          <path d="M-126 -6 L194 -6 L194 68 L-126 68 Z" fill="#60A5FA"/>
          <rect x="-126" y="-8" width="320" height="16" rx="6" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2"/>
          <path d="M-112 22 L180 22 M-112 40 L180 40 M-112 56 L180 56" stroke="#2563EB" stroke-width="3.5" opacity="0.35"/>
          <text x="-76" y="34" font-size="24">✨</text>
          <text x="34" y="28" font-size="26">⭐</text>
          <text x="134" y="36" font-size="24">✨</text>
        `
        }

        <!-- Wooden Bed Frame Base -->
        <rect x="-140" y="64" width="346" height="28" rx="7" fill="#B47333" stroke="#8D5524" stroke-width="3"/>
        <rect x="-126" y="90" width="20" height="20" rx="5" fill="#8D5524"/>
        <rect x="174" y="90" width="20" height="20" rx="5" fill="#8D5524"/>

        <!-- SIGNATURE WHITE & GREY MESH TODDLER GUARD RAILS (from Photo 7!) -->
        <g>
          <rect x="-132" y="-36" width="332" height="98" rx="10" fill="#FFFFFF" fill-opacity="0.28" stroke="#94A3B8" stroke-width="7"/>
          <rect x="-132" y="42" width="332" height="20" rx="4" fill="#64748B" opacity="0.82"/>
          <rect x="-138" y="-44" width="16" height="110" rx="6" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2.5"/>
          <rect x="190" y="-44" width="16" height="110" rx="6" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2.5"/>
        </g>

        <!-- Friendly Make Bed / Neat Pill Badge -->
        <g class="item-action-btn" data-action="make_bed" transform="translate(32, 86)">
          <rect x="-86" y="-22" width="172" height="44" rx="22" fill="${bedState === 'made' ? '#10B981' : '#3B82F6'}" stroke="#FFFFFF" stroke-width="4"/>
          <text x="0" y="7" text-anchor="middle" font-size="19" font-weight="800" fill="#FFFFFF">${bedState === 'made' ? bedNeatLabel : bedState === 'making' ? '✨ 🛏️ ✨' : makeBedLabel}</text>
        </g>
      </g>
    </g>

    <!-- ================= 4. DOOR (דֶּלֶת) ================= -->
    <g class="scene-item" data-id="door" transform="translate(1055, 305)">
      <rect class="hit-pad" x="-95" y="-175" width="190" height="350" rx="22" fill="transparent"/>
      <g class="item-visual">
        <rect x="-72" y="-160" width="144" height="320" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="4"/>
        <rect x="-60" y="-148" width="120" height="306" rx="6" fill="${doorOpen ? '#FEF3C7' : '#F8FAFC'}" stroke="#CBD5E1" stroke-width="3"/>
        ${
          doorOpen
            ? `
          <circle cx="-12" cy="-86" r="22" fill="#FDE047"/>
          <rect x="-56" y="44" width="84" height="16" rx="4" fill="#9A4B24"/>
          <rect x="-46" y="72" width="74" height="16" rx="4" fill="#9A4B24"/>
          <rect x="-36" y="100" width="64" height="16" rx="4" fill="#9A4B24"/>
          <polygon points="16,-148 60,-132 60,144 16,158" fill="#E2E8F0" stroke="#94A3B8" stroke-width="3"/>
          <circle cx="28" cy="12" r="7" fill="#64748B"/>
        `
            : `
          <rect x="-44" y="-128" width="88" height="110" rx="6" fill="#F1F5F9" stroke="#E2E8F0" stroke-width="3"/>
          <rect x="-44" y="6" width="88" height="122" rx="6" fill="#F1F5F9" stroke="#E2E8F0" stroke-width="3"/>
          <circle cx="0" cy="-72" r="20" fill="#FEF3C7"/>
          <text x="0" y="-64" text-anchor="middle" font-size="22">⭐</text>
          <rect x="-48" y="4" width="24" height="9" rx="4.5" fill="#94A3B8"/>
        `
        }
      </g>
    </g>

    <!-- ================= 5. PHONE ON MINT BEDSIDE CART (טֶלֶפוֹן) ================= -->
    <g class="scene-item" data-id="phone" transform="translate(1060, 562)">
      <circle class="hit-pad" cx="0" cy="0" r="88" fill="transparent"/>
      <g class="item-visual">
        <path d="M-40 34 L-30 -6 L30 -6 L40 34 Z" fill="#EF4444" stroke="#DC2626" stroke-width="3" stroke-linejoin="round"/>
        <rect x="-44" y="28" width="88" height="14" rx="7" fill="#DC2626"/>
        <circle cx="0" cy="16" r="16" fill="#FFFDF9"/>
        <circle cx="0" cy="16" r="6" fill="#FCA5A5"/>
        <g class="phone-handset">
          <path d="M-42 -16 Q0 -34 42 -16" stroke="#B91C1C" stroke-width="14" stroke-linecap="round" fill="none"/>
          <ellipse cx="-42" cy="-10" rx="16" ry="11" fill="#EF4444"/>
          <ellipse cx="42" cy="-10" rx="16" ry="11" fill="#EF4444"/>
        </g>
      </g>
    </g>

    <!-- ================= 6. SHOES (נַעֲלַיִם) ================= -->
    <g class="scene-item" data-id="shoe" transform="translate(670, 658)">
      <circle class="hit-pad" cx="0" cy="0" r="90" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="34" rx="76" ry="13" fill="#000000" opacity="0.13"/>
        <g transform="translate(-38, 0)">
          <path d="M-32 -16 L2 -16 L14 4 L34 8 Q42 12 40 24 L-34 24 Z" fill="#EF4444"/>
          <path d="M18 6 Q38 8 40 24 L18 24 Z" fill="#FFFFFF"/>
          <rect x="-35" y="20" width="76" height="9" rx="4" fill="#FFFFFF"/>
          <line x1="0" y1="-6" x2="10" y2="-6" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
          <line x1="5" y1="1" x2="15" y2="1" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        </g>
        <g transform="translate(42, 4)">
          <path d="M-32 -16 L2 -16 L14 4 L34 8 Q42 12 40 24 L-34 24 Z" fill="#EF4444"/>
          <path d="M18 6 Q38 8 40 24 L18 24 Z" fill="#FFFFFF"/>
          <rect x="-35" y="20" width="76" height="9" rx="4" fill="#FFFFFF"/>
          <line x1="0" y1="-6" x2="10" y2="-6" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
          <line x1="5" y1="1" x2="15" y2="1" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        </g>
      </g>
    </g>
  </svg>
  `;
}
