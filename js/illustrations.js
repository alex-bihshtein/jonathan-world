// Storybook SVG Scenes for Jonathan's World
// ViewBox: 0 0 1200 750 — designed with generous spacing & forgiving toddler hit-pads

window.JW = window.JW || {};
window.JW.renderSceneSVG = function renderSceneSVG(sceneId, toggleStates = {}) {
  switch (sceneId) {
    case 'farm':
      return renderFarmScene();
    case 'safari':
      return renderSafariScene();
    case 'living':
      return renderLivingRoomScene(toggleStates);
    case 'home':
      return renderCozyHomeScene(toggleStates);
    default:
      return renderFarmScene();
  }
}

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

    <!-- Background Red Barn (decorative context) -->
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

    <!-- ================= 1. COW (פָּרָה) ================= -->
    <g class="scene-item" data-id="cow" transform="translate(205, 425)">
      <circle class="hit-pad" cx="0" cy="0" r="128" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="5" cy="88" rx="88" ry="18" fill="#000000" opacity="0.14"/>
        <!-- Tail -->
        <path d="M-84 -10 Q-112 10 -102 45" stroke="#4A3F35" stroke-width="7" fill="none" stroke-linecap="round"/>
        <ellipse cx="-102" cy="48" rx="8" ry="12" fill="#3B312B"/>
        <!-- Legs -->
        <rect x="-62" y="42" width="20" height="44" rx="9" fill="#FFFFFF"/>
        <rect x="-28" y="46" width="20" height="42" rx="9" fill="#FFFFFF"/>
        <rect x="18" y="46" width="20" height="42" rx="9" fill="#FFFFFF"/>
        <rect x="48" y="42" width="20" height="44" rx="9" fill="#FFFFFF"/>
        <rect x="-62" y="73" width="20" height="13" rx="5" fill="#3B312B"/>
        <rect x="-28" y="75" width="20" height="13" rx="5" fill="#3B312B"/>
        <rect x="18" y="75" width="20" height="13" rx="5" fill="#3B312B"/>
        <rect x="48" y="73" width="20" height="13" rx="5" fill="#3B312B"/>
        <!-- Udder -->
        <ellipse cx="-2" cy="54" rx="22" ry="14" fill="#FFB5C2"/>
        <!-- Body -->
        <rect x="-82" y="-32" width="156" height="90" rx="44" fill="#FFFFFF" stroke="#E8ECEF" stroke-width="3"/>
        <!-- Cow Spots -->
        <ellipse cx="-38" cy="-4" rx="26" ry="20" fill="#2F2D2E"/>
        <ellipse cx="14" cy="20" rx="22" ry="16" fill="#2F2D2E"/>
        <circle cx="-8" cy="-18" r="13" fill="#2F2D2E"/>
        <!-- Head -->
        <g transform="translate(68, -28)">
          <!-- Ears & Horns -->
          <ellipse cx="-36" cy="-18" rx="18" ry="10" transform="rotate(-20 -36 -18)" fill="#3B312B"/>
          <ellipse cx="36" cy="-18" rx="18" ry="10" transform="rotate(20 36 -18)" fill="#3B312B"/>
          <path d="M-20 -32 Q-24 -48 -10 -44" stroke="#F6D58E" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path d="M20 -32 Q24 -48 10 -44" stroke="#F6D58E" stroke-width="9" stroke-linecap="round" fill="none"/>
          <rect x="-36" y="-34" width="72" height="68" rx="30" fill="#FFFFFF" stroke="#E8ECEF" stroke-width="2"/>
          <!-- Snout -->
          <ellipse cx="0" cy="18" rx="36" ry="24" fill="#FFC2CC"/>
          <circle cx="-13" cy="15" r="4.5" fill="#9E475B"/>
          <circle cx="13" cy="15" r="4.5" fill="#9E475B"/>
          <path d="M-11 26 Q0 35 11 26" stroke="#9E475B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <!-- Eyes -->
          <circle cx="-16" cy="-11" r="7" fill="#222222"/>
          <circle cx="16" cy="-11" r="7" fill="#222222"/>
          <circle cx="-14" cy="-13" r="2.5" fill="#FFFFFF"/>
          <circle cx="18" cy="-13" r="2.5" fill="#FFFFFF"/>
        </g>
      </g>
    </g>

    <!-- ================= 2. SHEEP (כִּבְשָׂה) ================= -->
    <g class="scene-item" data-id="sheep" transform="translate(525, 345)">
      <circle class="hit-pad" cx="0" cy="0" r="105" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="70" rx="68" ry="14" fill="#000000" opacity="0.13"/>
        <!-- Legs -->
        <rect x="-38" y="34" width="13" height="34" rx="6" fill="#433A3F"/>
        <rect x="-16" y="36" width="13" height="34" rx="6" fill="#433A3F"/>
        <rect x="12" y="36" width="13" height="34" rx="6" fill="#433A3F"/>
        <rect x="34" y="34" width="13" height="34" rx="6" fill="#433A3F"/>
        <!-- Fluffy Cloud Wool Body -->
        <g fill="#FFFDF9" stroke="#EAE4DC" stroke-width="3">
          <circle cx="-42" cy="4" r="28"/>
          <circle cx="-18" cy="-18" r="30"/>
          <circle cx="16" cy="-18" r="30"/>
          <circle cx="40" cy="4" r="26"/>
          <circle cx="-18" cy="20" r="28"/>
          <circle cx="18" cy="20" r="28"/>
          <circle cx="0" cy="2" r="32" stroke="none"/>
        </g>
        <!-- Head -->
        <g transform="translate(46, -8)">
          <ellipse cx="-26" cy="-6" rx="14" ry="8" transform="rotate(-25 -26 -6)" fill="#433A3F"/>
          <ellipse cx="26" cy="-6" rx="14" ry="8" transform="rotate(25 26 -6)" fill="#433A3F"/>
          <ellipse cx="0" cy="2" rx="24" ry="27" fill="#433A3F"/>
          <!-- Fluffy Wool Tuft on Head -->
          <circle cx="-8" cy="-22" r="11" fill="#FFFDF9"/>
          <circle cx="6" cy="-23" r="12" fill="#FFFDF9"/>
          <circle cx="0" cy="-18" r="10" fill="#FFFDF9"/>
          <!-- Eyes & Smile -->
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

    <!-- ================= 3. CHICKEN (תַּרְנְגֹלֶת) ================= -->
    <g class="scene-item" data-id="chicken" transform="translate(855, 360)">
      <circle class="hit-pad" cx="0" cy="0" r="95" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="56" rx="48" ry="11" fill="#000000" opacity="0.13"/>
        <!-- Legs & Feet -->
        <line x1="-12" y1="32" x2="-12" y2="53" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
        <line x1="12" y1="32" x2="12" y2="53" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
        <path d="M-21 53 L-4 53 M1 53 L20 53" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
        <!-- Tail Feathers -->
        <path d="M-34 -8 Q-65 -30 -52 -2 Q-68 -10 -48 12 Z" fill="#F59E0B"/>
        <!-- Red Comb -->
        <circle cx="8" cy="-46" r="10" fill="#EF4444"/>
        <circle cx="20" cy="-48" r="11" fill="#EF4444"/>
        <circle cx="30" cy="-41" r="9" fill="#EF4444"/>
        <!-- Plump Body -->
        <ellipse cx="0" cy="4" rx="44" ry="38" fill="#FFF8E7" stroke="#FDE68A" stroke-width="3"/>
        <circle cx="18" cy="-20" r="25" fill="#FFF8E7"/>
        <!-- Wing -->
        <ellipse cx="-6" cy="8" rx="22" ry="15" transform="rotate(-10 -6 8)" fill="#FDE68A"/>
        <!-- Beak & Wattle -->
        <polygon points="40,-22 58,-15 40,-8" fill="#F59E0B"/>
        <ellipse cx="38" cy="-3" rx="6" ry="9" fill="#EF4444"/>
        <!-- Eye & Cheek -->
        <circle cx="26" cy="-22" r="5" fill="#1F2937"/>
        <circle cx="28" cy="-24" r="1.8" fill="#FFFFFF"/>
        <circle cx="22" cy="-11" r="5" fill="#FCA5A5" opacity="0.7"/>
      </g>
    </g>

    <!-- ================= 4. DOG (כֶּלֶב) ================= -->
    <g class="scene-item" data-id="dog" transform="translate(415, 585)">
      <circle class="hit-pad" cx="0" cy="0" r="112" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="70" rx="70" ry="15" fill="#000000" opacity="0.15"/>
        <!-- Wagging Tail -->
        <path d="M-52 15 Q-86 -12 -74 -34" stroke="#E09F3E" stroke-width="14" stroke-linecap="round" fill="none"/>
        <!-- Body -->
        <ellipse cx="-10" cy="25" rx="52" ry="38" fill="#F4B95F"/>
        <ellipse cx="4" cy="30" rx="26" ry="25" fill="#FFF3D6"/>
        <!-- Paws -->
        <ellipse cx="-42" cy="58" rx="16" ry="11" fill="#E09F3E"/>
        <ellipse cx="-8" cy="61" rx="15" ry="11" fill="#FFF3D6"/>
        <ellipse cx="24" cy="61" rx="15" ry="11" fill="#FFF3D6"/>
        <!-- Red Collar -->
        <rect x="-12" y="-6" width="48" height="12" rx="6" fill="#EF4444"/>
        <circle cx="14" cy="8" r="7" fill="#FFD43B"/>
        <!-- Head -->
        <g transform="translate(14, -26)">
          <!-- Floppy Brown Ears -->
          <ellipse cx="-38" cy="4" rx="16" ry="30" transform="rotate(18 -38 4)" fill="#8D5524"/>
          <ellipse cx="38" cy="4" rx="16" ry="30" transform="rotate(-18 38 4)" fill="#8D5524"/>
          <circle cx="0" cy="-2" r="37" fill="#F4B95F"/>
          <!-- Snout Patch -->
          <ellipse cx="0" cy="10" rx="23" ry="17" fill="#FFF3D6"/>
          <!-- Nose & Happy Tongue -->
          <ellipse cx="0" cy="3" rx="10" ry="7" fill="#3B281E"/>
          <path d="M-5 19 Q0 33 6 19 Z" fill="#FF758F"/>
          <path d="M-11 15 Q0 24 11 15" stroke="#3B281E" stroke-width="3.2" fill="none" stroke-linecap="round"/>
          <!-- Eyes -->
          <circle cx="-14" cy="-10" r="6.5" fill="#222222"/>
          <circle cx="14" cy="-10" r="6.5" fill="#222222"/>
          <circle cx="-12" cy="-12" r="2.3" fill="#FFFFFF"/>
          <circle cx="16" cy="-12" r="2.3" fill="#FFFFFF"/>
        </g>
      </g>
    </g>

    <!-- ================= 5. CAT (חָתוּל) ================= -->
    <g class="scene-item" data-id="cat" transform="translate(700, 565)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="64" rx="58" ry="13" fill="#000000" opacity="0.14"/>
        <!-- Curly Tail -->
        <path d="M36 36 Q78 24 68 -12 Q62 -28 48 -18" stroke="#FB923C" stroke-width="13" stroke-linecap="round" fill="none"/>
        <!-- Sitting Body -->
        <ellipse cx="0" cy="24" rx="38" ry="38" fill="#FB923C"/>
        <ellipse cx="0" cy="30" rx="20" ry="24" fill="#FFEDD5"/>
        <!-- Paws -->
        <ellipse cx="-18" cy="56" rx="13" ry="9" fill="#FFEDD5"/>
        <ellipse cx="18" cy="56" rx="13" ry="9" fill="#FFEDD5"/>
        <!-- Head -->
        <g transform="translate(0, -24)">
          <!-- Pointy Ears -->
          <polygon points="-32,-12 -26,-46 -4,-26" fill="#FB923C"/>
          <polygon points="-28,-16 -24,-38 -10,-25" fill="#FDA4AF"/>
          <polygon points="32,-12 26,-46 4,-26" fill="#FB923C"/>
          <polygon points="28,-16 24,-38 10,-25" fill="#FDA4AF"/>
          <ellipse cx="0" cy="0" rx="35" ry="30" fill="#FB923C"/>
          <!-- Forehead Stripes -->
          <path d="M0 -28 L0 -17 M-9 -26 L-6 -17 M9 -26 L6 -17" stroke="#EA580C" stroke-width="4" stroke-linecap="round"/>
          <!-- Whiskers -->
          <g stroke="#7C2D12" stroke-width="2.5" stroke-linecap="round">
            <line x1="-24" y1="5" x2="-46" y2="1"/><line x1="-24" y1="11" x2="-46" y2="13"/>
            <line x1="24" y1="5" x2="46" y2="1"/><line x1="24" y1="11" x2="46" y2="13"/>
          </g>
          <!-- Eyes & Pink Nose -->
          <circle cx="-13" cy="-4" r="6" fill="#1F2937"/>
          <circle cx="13" cy="-4" r="6" fill="#1F2937"/>
          <circle cx="-11" cy="-6" r="2.2" fill="#FFFFFF"/>
          <circle cx="15" cy="-6" r="2.2" fill="#FFFFFF"/>
          <polygon points="-5,6 5,6 0,12" fill="#F43F5E"/>
          <path d="M-8 15 Q-4 20 0 14 Q4 20 8 15" stroke="#7C2D12" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    </g>

    <!-- ================= 6. DUCK (בַּרְוָז) ================= -->
    <g class="scene-item" data-id="duck" transform="translate(1005, 585)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <!-- Water Ripple -->
        <ellipse cx="0" cy="36" rx="68" ry="18" fill="none" stroke="#BDF0FF" stroke-width="5"/>
        <!-- Body -->
        <path d="M-54 12 Q-52 42 4 42 Q54 42 52 8 Q34 -4 -10 0 Q-38 2 -54 12 Z" fill="#FFD43B"/>
        <!-- Wing -->
        <ellipse cx="-4" cy="18" rx="25" ry="14" transform="rotate(-8 -4 18)" fill="#FCC419"/>
        <!-- Head -->
        <circle cx="-26" cy="-20" r="25" fill="#FFD43B"/>
        <!-- Orange Bill -->
        <path d="M-48 -22 Q-70 -22 -68 -13 Q-66 -6 -46 -10 Z" fill="#FF7A00"/>
        <!-- Eye & Rosy Cheek -->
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

    <!-- Warm Golden Sky & Sun -->
    <rect width="1200" height="750" fill="url(#safariSky)"/>
    <circle cx="1040" cy="110" r="64" fill="#FFD166" opacity="0.45"/>
    <circle cx="1040" cy="110" r="46" fill="#FFB703"/>

    <!-- Distant Acacia Hills -->
    <path d="M0 350 Q300 280 650 335 T1200 320 L1200 750 L0 750 Z" fill="url(#savannaBack)"/>

    <!-- Big Safari Tree (for Monkey & Bird) -->
    <g>
      <path d="M620 430 Q630 270 600 175 L655 175 Q670 280 685 430 Z" fill="#8D5B3C"/>
      <path d="M625 215 Q520 175 450 185" stroke="#8D5B3C" stroke-width="20" stroke-linecap="round" fill="none"/>
      <path d="M645 205 Q770 160 885 185" stroke="#8D5B3C" stroke-width="18" stroke-linecap="round" fill="none"/>
      <ellipse cx="640" cy="115" rx="235" ry="62" fill="#5EA83C"/>
      <ellipse cx="470" cy="145" rx="115" ry="42" fill="#6BB946"/>
      <ellipse cx="830" cy="145" rx="125" ry="44" fill="#6BB946"/>
    </g>

    <!-- Foreground Lush Grass & Oasis -->
    <path d="M0 445 Q420 390 830 435 T1200 420 L1200 750 L0 750 Z" fill="url(#savannaFront)"/>
    <ellipse cx="1030" cy="645" rx="165" ry="78" fill="#48CAE4"/>
    <ellipse cx="1045" cy="635" rx="58" ry="24" fill="#52B788"/>

    <!-- ================= 1. GIRAFFE (גִּ׳ירָפָה) ================= -->
    <g class="scene-item" data-id="giraffe" transform="translate(195, 415)">
      <rect class="hit-pad" x="-110" y="-230" width="220" height="390" rx="40" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="145" rx="74" ry="15" fill="#000000" opacity="0.14"/>
        <!-- Legs -->
        <rect x="-46" y="65" width="15" height="78" rx="7" fill="#FCCA46"/>
        <rect x="-20" y="70" width="15" height="75" rx="7" fill="#FCCA46"/>
        <rect x="14" y="70" width="15" height="75" rx="7" fill="#FCCA46"/>
        <rect x="38" y="65" width="15" height="78" rx="7" fill="#FCCA46"/>
        <!-- Tail -->
        <path d="M-56 35 Q-82 55 -74 84" stroke="#D97706" stroke-width="6" fill="none" stroke-linecap="round"/>
        <!-- Body -->
        <ellipse cx="-2" cy="36" rx="62" ry="42" fill="#FFD166"/>
        <!-- Long Neck -->
        <path d="M12 10 L32 -145 L64 -140 L48 22 Z" fill="#FFD166"/>
        <!-- Brown Spots -->
        <g fill="#C86D25">
          <circle cx="-24" cy="28" r="12"/><circle cx="8" cy="44" r="11"/><circle cx="-6" cy="15" r="9"/>
          <circle cx="34" cy="-30" r="9"/><circle cx="42" cy="-75" r="10"/><circle cx="45" cy="-115" r="8"/>
        </g>
        <!-- Head -->
        <g transform="translate(54, -162)">
          <!-- Ossicones (little horns) -->
          <line x1="-10" y1="-26" x2="-14" y2="-46" stroke="#FCCA46" stroke-width="6" stroke-linecap="round"/>
          <line x1="10" y1="-26" x2="14" y2="-46" stroke="#FCCA46" stroke-width="6" stroke-linecap="round"/>
          <circle cx="-14" cy="-48" r="6" fill="#C86D25"/>
          <circle cx="14" cy="-48" r="6" fill="#C86D25"/>
          <!-- Ears -->
          <ellipse cx="-28" cy="-14" rx="14" ry="7" transform="rotate(-20 -28 -14)" fill="#FFD166"/>
          <ellipse cx="28" cy="-14" rx="14" ry="7" transform="rotate(20 28 -14)" fill="#FFD166"/>
          <ellipse cx="4" cy="-4" rx="30" ry="26" fill="#FFD166"/>
          <ellipse cx="10" cy="10" rx="22" ry="15" fill="#FFE8A3"/>
          <!-- Eyes & Smile -->
          <circle cx="-4" cy="-10" r="5.5" fill="#1F2937"/>
          <circle cx="17" cy="-10" r="5.5" fill="#1F2937"/>
          <circle cx="-2" cy="-12" r="2" fill="#FFFFFF"/>
          <circle cx="19" cy="-12" r="2" fill="#FFFFFF"/>
          <path d="M2 13 Q10 20 19 13" stroke="#9A4E16" stroke-width="3" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    </g>

    <!-- ================= 2. MONKEY (קוֹף) ================= -->
    <g class="scene-item" data-id="monkey" transform="translate(520, 250)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <!-- Curly Tail up to branch -->
        <path d="M26 24 Q68 10 56 -42 Q48 -68 28 -56" stroke="#8D5524" stroke-width="10" stroke-linecap="round" fill="none"/>
        <!-- Body -->
        <ellipse cx="0" cy="28" rx="32" ry="36" fill="#8D5524"/>
        <ellipse cx="0" cy="30" rx="19" ry="24" fill="#F1C27D"/>
        <!-- Arms & Legs -->
        <path d="M-26 12 Q-52 -10 -40 -36" stroke="#8D5524" stroke-width="12" stroke-linecap="round" fill="none"/>
        <path d="M26 12 Q48 28 38 48" stroke="#8D5524" stroke-width="12" stroke-linecap="round" fill="none"/>
        <ellipse cx="-16" cy="62" rx="13" ry="9" fill="#F1C27D"/>
        <ellipse cx="16" cy="62" rx="13" ry="9" fill="#F1C27D"/>
        <!-- Head & Big Ears -->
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

    <!-- ================= 3. BIRD (צִפּוֹר) ================= -->
    <g class="scene-item" data-id="bird" transform="translate(885, 190)">
      <circle class="hit-pad" cx="0" cy="0" r="92" fill="transparent"/>
      <g class="item-visual">
        <!-- Feet -->
        <line x1="-8" y1="26" x2="-8" y2="40" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
        <line x1="8" y1="26" x2="8" y2="40" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
        <!-- Tail -->
        <polygon points="28,8 62,-8 54,18" fill="#0284C7"/>
        <!-- Plump Blue Body -->
        <ellipse cx="0" cy="4" rx="36" ry="30" fill="#38BDF8"/>
        <ellipse cx="-6" cy="12" rx="22" ry="16" fill="#BAE6FD"/>
        <!-- Wing -->
        <ellipse cx="8" cy="4" rx="18" ry="12" transform="rotate(-15 8 4)" fill="#0284C7"/>
        <!-- Crest -->
        <path d="M-6 -25 Q0 -44 10 -28 Q18 -40 16 -23" fill="#38BDF8"/>
        <!-- Beak & Eye -->
        <polygon points="-34,-6 -54,1 -34,8" fill="#FFB703"/>
        <circle cx="-18" cy="-5" r="5.5" fill="#1E293B"/>
        <circle cx="-19" cy="-7" r="2" fill="#FFFFFF"/>
        <circle cx="-12" cy="5" r="4.5" fill="#FDA4AF" opacity="0.8"/>
      </g>
    </g>

    <!-- ================= 4. LION (אַרְיֵה) ================= -->
    <g class="scene-item" data-id="lion" transform="translate(455, 560)">
      <circle class="hit-pad" cx="0" cy="0" r="118" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="76" rx="76" ry="15" fill="#000000" opacity="0.15"/>
        <!-- Tufted Tail -->
        <path d="M-48 34 Q-92 16 -82 -18" stroke="#F59E0B" stroke-width="9" stroke-linecap="round" fill="none"/>
        <ellipse cx="-82" cy="-22" rx="11" ry="14" fill="#D97706"/>
        <!-- Body -->
        <ellipse cx="-6" cy="34" rx="54" ry="38" fill="#FBBF24"/>
        <ellipse cx="-28" cy="66" rx="16" ry="11" fill="#F59E0B"/>
        <ellipse cx="18" cy="66" rx="16" ry="11" fill="#F59E0B"/>
        <!-- Fluffy Scalloped Mane -->
        <g transform="translate(8, -18)">
          <g fill="#D97706">
            <circle cx="0" cy="-42" r="22"/><circle cx="30" cy="-30" r="22"/><circle cx="42" cy="0" r="22"/>
            <circle cx="30" cy="30" r="22"/><circle cx="0" cy="42" r="22"/><circle cx="-30" cy="30" r="22"/>
            <circle cx="-42" cy="0" r="22"/><circle cx="-30" cy="-30" r="22"/>
          </g>
          <!-- Ears -->
          <circle cx="-28" cy="-28" r="12" fill="#FBBF24"/>
          <circle cx="28" cy="-28" r="12" fill="#FBBF24"/>
          <!-- Face -->
          <circle cx="0" cy="0" r="36" fill="#FCD34D"/>
          <ellipse cx="0" cy="11" rx="20" ry="14" fill="#FEF3C7"/>
          <polygon points="-8,4 8,4 0,12" fill="#92400E"/>
          <path d="M-10 16 Q-5 22 0 15 Q5 22 10 16" stroke="#78350F" stroke-width="3" fill="none" stroke-linecap="round"/>
          <!-- Eyes -->
          <circle cx="-13" cy="-7" r="6" fill="#1F2937"/>
          <circle cx="13" cy="-7" r="6" fill="#1F2937"/>
          <circle cx="-11" cy="-9" r="2.2" fill="#FFFFFF"/>
          <circle cx="15" cy="-9" r="2.2" fill="#FFFFFF"/>
        </g>
      </g>
    </g>

    <!-- ================= 5. ELEPHANT (פִּיל) ================= -->
    <g class="scene-item" data-id="elephant" transform="translate(795, 480)">
      <circle class="hit-pad" cx="0" cy="0" r="128" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="10" cy="88" rx="90" ry="17" fill="#000000" opacity="0.15"/>
        <!-- Sturdy Legs -->
        <rect x="-46" y="38" width="26" height="48" rx="11" fill="#7C93AC"/>
        <rect x="-10" y="42" width="26" height="46" rx="11" fill="#8FA6BF"/>
        <rect x="34" y="42" width="26" height="46" rx="11" fill="#7C93AC"/>
        <rect x="66" y="38" width="26" height="48" rx="11" fill="#8FA6BF"/>
        <!-- Big Round Body -->
        <ellipse cx="24" cy="12" rx="76" ry="56" fill="#93AAC2"/>
        <!-- Tail -->
        <path d="M98 4 Q116 20 112 40" stroke="#7C93AC" stroke-width="7" stroke-linecap="round" fill="none"/>
        <!-- Head & Floppy Ears -->
        <g transform="translate(-48, -10)">
          <!-- Back Ear -->
          <ellipse cx="-26" cy="-4" rx="26" ry="36" fill="#7C93AC"/>
          <!-- Head -->
          <circle cx="0" cy="-4" r="40" fill="#9BB2CA"/>
          <!-- Big Right Ear -->
          <ellipse cx="32" cy="-2" rx="28" ry="38" fill="#88A0B9"/>
          <ellipse cx="30" cy="0" rx="18" ry="26" fill="#FBCFE8" opacity="0.65"/>
          <!-- Playful Curved Trunk -->
          <path d="M-28 8 Q-68 12 -64 -24 Q-61 -40 -46 -34" stroke="#9BB2CA" stroke-width="20" stroke-linecap="round" fill="none"/>
          <!-- Water Splash Droplets above trunk -->
          <circle cx="-52" cy="-54" r="4.5" fill="#38BDF8"/>
          <circle cx="-40" cy="-60" r="5" fill="#38BDF8"/>
          <circle cx="-30" cy="-52" r="4" fill="#38BDF8"/>
          <!-- Eye & Smile -->
          <circle cx="-12" cy="-12" r="6" fill="#1E293B"/>
          <circle cx="-13" cy="-14" r="2.2" fill="#FFFFFF"/>
          <circle cx="-2" cy="4" r="6" fill="#FDA4AF" opacity="0.7"/>
        </g>
      </g>
    </g>

    <!-- ================= 6. FROG (צְפַרְדֵּעַ) ================= -->
    <g class="scene-item" data-id="frog" transform="translate(1045, 610)">
      <circle class="hit-pad" cx="0" cy="0" r="95" fill="transparent"/>
      <g class="item-visual">
        <!-- Back Legs -->
        <ellipse cx="-32" cy="22" rx="18" ry="12" transform="rotate(-20 -32 22)" fill="#22C55E"/>
        <ellipse cx="32" cy="22" rx="18" ry="12" transform="rotate(20 32 22)" fill="#22C55E"/>
        <!-- Body -->
        <ellipse cx="0" cy="12" rx="34" ry="26" fill="#4ADE80"/>
        <ellipse cx="0" cy="16" rx="22" ry="16" fill="#DCFCE7"/>
        <!-- Head & Big Bulging Frog Eyes -->
        <ellipse cx="0" cy="-8" rx="34" ry="22" fill="#4ADE80"/>
        <circle cx="-18" cy="-26" r="13" fill="#4ADE80"/>
        <circle cx="18" cy="-26" r="13" fill="#4ADE80"/>
        <circle cx="-18" cy="-26" r="8.5" fill="#FFFFFF"/>
        <circle cx="18" cy="-26" r="8.5" fill="#FFFFFF"/>
        <circle cx="-18" cy="-26" r="5" fill="#1E293B"/>
        <circle cx="18" cy="-26" r="5" fill="#1E293B"/>
        <circle cx="-16" cy="-28" r="2" fill="#FFFFFF"/>
        <circle cx="20" cy="-28" r="2" fill="#FFFFFF"/>
        <!-- Big Happy Smile -->
        <path d="M-18 -4 Q0 10 18 -4" stroke="#166534" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <circle cx="-23" cy="-5" r="5" fill="#FDA4AF" opacity="0.75"/>
        <circle cx="23" cy="-5" r="5" fill="#FDA4AF" opacity="0.75"/>
      </g>
    </g>
  </svg>
  `;
}

function renderLivingRoomScene(toggleStates = {}) {
  const lampOn = toggleStates.lamp !== false; // default cozy warm ON
  return `
  <svg class="scene-svg" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Living Room">
    <defs>
      <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFF5E4"/>
        <stop offset="100%" stop-color="#FFE8CC"/>
      </linearGradient>
      <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E6B980"/>
        <stop offset="100%" stop-color="#D29E62"/>
      </linearGradient>
      <linearGradient id="lampCone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFE066" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#FFE066" stop-opacity="0.0"/>
      </linearGradient>
    </defs>

    <!-- Cozy Living Room Wall & Baseboard -->
    <rect width="1200" height="495" fill="url(#wallGrad)"/>
    <rect y="480" width="1200" height="20" fill="#FFFDF9"/>
    <rect y="500" width="1200" height="250" fill="url(#floorGrad)"/>

    <!-- Sunny Background Window (decorative) -->
    <g transform="translate(530, 80)">
      <rect x="0" y="0" width="175" height="190" rx="14" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="12"/>
      <circle cx="128" cy="48" r="22" fill="#FFD43B"/>
      <path d="M0 140 Q55 120 110 138 T175 135 L175 190 L0 190 Z" fill="#86EFAC"/>
      <line x1="87.5" y1="0" x2="87.5" y2="190" stroke="#FFFFFF" stroke-width="10"/>
      <line x1="0" y1="95" x2="175" y2="95" stroke="#FFFFFF" stroke-width="10"/>
      <!-- Soft Curtains -->
      <path d="M-24 -10 L18 -10 L8 205 L-28 205 Z" fill="#FDA4AF"/>
      <path d="M157 -10 L199 -10 L203 205 L167 205 Z" fill="#FDA4AF"/>
    </g>

    <!-- Soft Round Living Room Rug -->
    <ellipse cx="535" cy="615" rx="340" ry="98" fill="#FDE2E4" stroke="#F9BEC7" stroke-width="10"/>

    <!-- Small Side Table under Phone (decorative support) -->
    <g transform="translate(865, 450)">
      <rect x="-55" y="18" width="12" height="82" rx="5" fill="#A47148"/>
      <rect x="43" y="18" width="12" height="82" rx="5" fill="#A47148"/>
      <ellipse cx="0" cy="18" rx="82" ry="20" fill="#C68B59" stroke="#A47148" stroke-width="4"/>
    </g>

    <!-- ================= 1. CLOCK (שָׁעוֹן) ================= -->
    <g class="scene-item" data-id="clock" transform="translate(245, 175)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <circle cx="0" cy="8" r="76" fill="#000000" opacity="0.1"/>
        <circle cx="0" cy="0" r="76" fill="#38BDF8"/>
        <circle cx="0" cy="0" r="62" fill="#FFFFFF"/>
        <!-- Hour Dots -->
        <g fill="#64748B">
          <circle cx="0" cy="-48" r="5"/><circle cx="48" cy="0" r="5"/>
          <circle cx="0" cy="48" r="5"/><circle cx="-48" cy="0" r="5"/>
          <circle cx="24" cy="-41" r="3.5"/><circle cx="41" cy="-24" r="3.5"/>
          <circle cx="41" cy="24" r="3.5"/><circle cx="24" cy="41" r="3.5"/>
          <circle cx="-24" cy="41" r="3.5"/><circle cx="-41" cy="24" r="3.5"/>
          <circle cx="-41" cy="-24" r="3.5"/><circle cx="-24" cy="-41" r="3.5"/>
        </g>
        <!-- Clock Hands -->
        <line x1="0" y1="0" x2="-22" y2="-16" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/>
        <g class="clock-hand-spin">
          <line x1="0" y1="0" x2="0" y2="-40" stroke="#EF4444" stroke-width="5.5" stroke-linecap="round"/>
        </g>
        <circle cx="0" cy="0" r="7" fill="#F59E0B"/>
      </g>
    </g>

    <!-- ================= 2. LAMP (מְנוֹרָה) ================= -->
    <g class="scene-item ${lampOn ? 'is-toggled-on' : 'is-toggled-off'}" data-id="lamp" transform="translate(165, 455)">
      <rect class="hit-pad" x="-95" y="-155" width="190" height="310" rx="35" fill="transparent"/>
      <g class="item-visual">
        <!-- Warm Light Cone -->
        <polygon class="lamp-glow-cone" points="-48,-40 48,-40 125,135 -125,135" fill="url(#lampCone)" opacity="${lampOn ? '1' : '0'}"/>
        <!-- Base & Pole -->
        <ellipse cx="0" cy="122" rx="52" ry="14" fill="#94A3B8"/>
        <rect x="-7" y="-50" width="14" height="170" rx="5" fill="#CBD5E1"/>
        <!-- Pull Chain -->
        <line x1="22" y1="-42" x2="22" y2="-10" stroke="#F59E0B" stroke-width="3"/>
        <circle cx="22" cy="-7" r="6" fill="#F59E0B"/>
        <!-- Glowing Bulb peek -->
        <circle cx="0" cy="-42" r="18" fill="${lampOn ? '#FFE066' : '#E2E8F0'}"/>
        <!-- Cheerful Shade -->
        <polygon points="-42,-125 42,-125 66,-42 -66,-42" fill="${lampOn ? '#FFD43B' : '#FCD34D'}" stroke="#F59E0B" stroke-width="5" stroke-linejoin="round"/>
      </g>
    </g>

    <!-- ================= 3. CHAIR / ARMCHAIR (כִּסֵּא) ================= -->
    <g class="scene-item" data-id="chair" transform="translate(555, 435)">
      <circle class="hit-pad" cx="0" cy="10" r="128" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="116" rx="108" ry="18" fill="#000000" opacity="0.13"/>
        <!-- Wooden Legs -->
        <line x1="-74" y1="78" x2="-84" y2="112" stroke="#8D5524" stroke-width="13" stroke-linecap="round"/>
        <line x1="74" y1="78" x2="84" y2="112" stroke="#8D5524" stroke-width="13" stroke-linecap="round"/>
        <!-- Backrest -->
        <rect x="-82" y="-92" width="164" height="145" rx="42" fill="#2DD4BF" stroke="#14B8A6" stroke-width="4"/>
        <!-- Tuft Buttons -->
        <circle cx="-32" cy="-35" r="6" fill="#0F766E" opacity="0.5"/>
        <circle cx="32" cy="-35" r="6" fill="#0F766E" opacity="0.5"/>
        <!-- Armrests -->
        <rect x="-106" y="-18" width="42" height="96" rx="21" fill="#14B8A6"/>
        <rect x="64" y="-18" width="42" height="96" rx="21" fill="#14B8A6"/>
        <!-- Seat Cushion -->
        <rect x="-72" y="28" width="144" height="52" rx="22" fill="#5EEAD4"/>
        <!-- Cute Star Throw Pillow -->
        <rect x="-24" y="-22" width="54" height="48" rx="14" transform="rotate(-10 0 0)" fill="#FDE047"/>
      </g>
    </g>

    <!-- ================= 4. BOOK (סֵפֶר) ================= -->
    <g class="scene-item" data-id="book" transform="translate(415, 645)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="34" rx="86" ry="16" fill="#000000" opacity="0.13"/>
        <!-- Book Covers -->
        <path d="M-78 -12 L0 6 L78 -12 L84 24 L0 40 L-84 24 Z" fill="#EF4444"/>
        <!-- Left & Right Open Pages -->
        <path d="M-74 -22 Q-36 -34 0 -12 L0 28 Q-36 10 -76 18 Z" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="2"/>
        <path d="M74 -22 Q36 -34 0 -12 L0 28 Q36 10 76 18 Z" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="2"/>
        <!-- Cute Picture & Lines inside Book -->
        <circle cx="-38" cy="-4" r="12" fill="#FBBF24"/>
        <line x1="18" y1="-8" x2="54" y2="-13" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
        <line x1="18" y1="3" x2="50" y2="-2" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
      </g>
    </g>

    <!-- ================= 5. PHONE (טֶלֶפוֹן) ================= -->
    <g class="scene-item" data-id="phone" transform="translate(865, 415)">
      <circle class="hit-pad" cx="0" cy="0" r="98" fill="transparent"/>
      <g class="item-visual">
        <!-- Base -->
        <path d="M-46 38 L-34 -8 L34 -8 L46 38 Z" fill="#EF4444" stroke="#DC2626" stroke-width="3" stroke-linejoin="round"/>
        <rect x="-50" y="32" width="100" height="16" rx="8" fill="#DC2626"/>
        <!-- Dial Circle -->
        <circle cx="0" cy="18" r="19" fill="#FFFDF9"/>
        <circle cx="0" cy="18" r="7" fill="#FCA5A5"/>
        <!-- Handset on Cradle -->
        <g class="phone-handset">
          <path d="M-48 -18 Q0 -40 48 -18" stroke="#B91C1C" stroke-width="16" stroke-linecap="round" fill="none"/>
          <ellipse cx="-48" cy="-12" rx="18" ry="13" fill="#EF4444"/>
          <ellipse cx="48" cy="-12" rx="18" ry="13" fill="#EF4444"/>
        </g>
      </g>
    </g>

    <!-- ================= 6. BALL (כַּדּוּר) ================= -->
    <g class="scene-item" data-id="ball" transform="translate(955, 615)">
      <circle class="hit-pad" cx="0" cy="0" r="102" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="60" rx="56" ry="13" fill="#000000" opacity="0.15"/>
        <circle cx="0" cy="0" r="56" fill="#FF6B6B"/>
        <!-- Colorful Beach-Ball Stripes -->
        <path d="M0 -56 A42 56 0 0 1 0 56 A20 56 0 0 0 0 -56 Z" fill="#FFD43B"/>
        <path d="M0 -56 A42 56 0 0 0 0 56 A20 56 0 0 1 0 -56 Z" fill="#4DABF7"/>
        <circle cx="0" cy="-42" r="11" fill="#FFFFFF"/>
        <circle cx="-18" cy="-20" r="8" fill="#FFFFFF" opacity="0.45"/>
      </g>
    </g>
  </svg>
  `;
}

function renderCozyHomeScene(toggleStates = {}) {
  const doorOpen = Boolean(toggleStates.door);
  return `
  <svg class="scene-svg" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="My Cozy Home">
    <defs>
      <linearGradient id="roomWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#EBF8FF"/>
        <stop offset="100%" stop-color="#DBEAFE"/>
      </linearGradient>
      <linearGradient id="roomFloor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E7C697"/>
        <stop offset="100%" stop-color="#CFA46B"/>
      </linearGradient>
    </defs>

    <!-- Wall & Floor -->
    <rect width="1200" height="495" fill="url(#roomWall)"/>
    <rect y="480" width="1200" height="20" fill="#FFFFFF"/>
    <rect y="500" width="1200" height="250" fill="url(#roomFloor)"/>

    <!-- Kitchen / Counter Shelf on Upper-Right (holds Cup & Spoon cleanly separate from Table!) -->
    <g transform="translate(760, 295)">
      <rect x="0" y="0" width="390" height="22" rx="10" fill="#C68B59"/>
      <rect x="25" y="22" width="16" height="24" rx="4" fill="#9C6644"/>
      <rect x="349" y="22" width="16" height="24" rx="4" fill="#9C6644"/>
    </g>

    <!-- Soft Bedroom Rug -->
    <ellipse cx="475" cy="630" rx="250" ry="74" fill="#FEF08A" stroke="#FDE047" stroke-width="8"/>

    <!-- ================= 1. DOOR (דֶּלֶת) ================= -->
    <g class="scene-item" data-id="door" transform="translate(155, 330)">
      <rect class="hit-pad" x="-105" y="-190" width="210" height="380" rx="24" fill="transparent"/>
      <g class="item-visual">
        <!-- Door Frame -->
        <rect x="-78" y="-170" width="156" height="340" rx="12" fill="#FFFFFF"/>
        <!-- Peekaboo Sunny Garden when opened -->
        <rect x="-66" y="-158" width="132" height="326" rx="8" fill="${doorOpen ? '#BAE6FD' : '#FB923C'}"/>
        ${
          doorOpen
            ? `
          <circle cx="-18" cy="-95" r="24" fill="#FFD43B"/>
          <path d="M-66 80 Q-20 55 30 85 L30 168 L-66 168 Z" fill="#86EFAC"/>
          <!-- Slightly swung door panel -->
          <polygon points="15,-158 66,-142 66,154 15,168" fill="#F97316"/>
          <circle cx="28" cy="12" r="8" fill="#FACC15"/>
        `
            : `
          <!-- Closed Cozy Door Panels -->
          <rect x="-48" y="-135" width="96" height="115" rx="8" fill="#EA580C" opacity="0.35"/>
          <rect x="-48" y="8" width="96" height="125" rx="8" fill="#EA580C" opacity="0.35"/>
          <!-- Cute Star Sign -->
          <circle cx="0" cy="-78" r="22" fill="#FEF3C7"/>
          <text x="0" y="-70" text-anchor="middle" font-size="24">⭐</text>
          <!-- Golden Doorknob -->
          <circle cx="44" cy="8" r="11" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
        `
        }
      </g>
    </g>

    <!-- ================= 2. BED (מִטָּה) ================= -->
    <g class="scene-item" data-id="bed" transform="translate(510, 445)">
      <rect class="hit-pad" x="-185" y="-115" width="370" height="225" rx="30" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="95" rx="175" ry="16" fill="#000000" opacity="0.13"/>
        <!-- Headboard & Footboard -->
        <rect x="-165" y="-85" width="26" height="175" rx="12" fill="#B45309"/>
        <rect x="139" y="-32" width="24" height="122" rx="12" fill="#B45309"/>
        <!-- Mattress -->
        <rect x="-145" y="-12" width="290" height="68" rx="18" fill="#FFFFFF"/>
        <!-- Fluffy Pillow -->
        <rect x="-132" y="-44" width="84" height="42" rx="20" fill="#FFFDF9" stroke="#CBD5E1" stroke-width="3"/>
        <!-- Cozy Starry Blanket -->
        <path d="M-48 -16 L132 -16 Q146 -16 146 0 L146 56 L-48 56 Z" fill="#60A5FA"/>
        <circle cx="-10" cy="20" r="8" fill="#FEF08A"/>
        <circle cx="45" cy="10" r="6" fill="#FEF08A"/>
        <circle cx="95" cy="28" r="9" fill="#FEF08A"/>
        <!-- Bed Frame Rail -->
        <rect x="-150" y="48" width="300" height="22" rx="6" fill="#D97706"/>
      </g>
    </g>

    <!-- ================= 3. SHOES (נַעֲלַיִם) ================= -->
    <g class="scene-item" data-id="shoe" transform="translate(465, 645)">
      <circle class="hit-pad" cx="0" cy="0" r="98" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="34" rx="76" ry="13" fill="#000000" opacity="0.13"/>
        <!-- Left Sneaker -->
        <g transform="translate(-38, 0)">
          <path d="M-32 -16 L2 -16 L14 4 L34 8 Q42 12 40 24 L-34 24 Z" fill="#EF4444"/>
          <path d="M18 6 Q38 8 40 24 L18 24 Z" fill="#FFFFFF"/>
          <rect x="-35" y="20" width="76" height="9" rx="4" fill="#FFFFFF"/>
          <line x1="0" y1="-6" x2="10" y2="-6" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
          <line x1="5" y1="1" x2="15" y2="1" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        </g>
        <!-- Right Sneaker -->
        <g transform="translate(42, 4)">
          <path d="M-32 -16 L2 -16 L14 4 L34 8 Q42 12 40 24 L-34 24 Z" fill="#EF4444"/>
          <path d="M18 6 Q38 8 40 24 L18 24 Z" fill="#FFFFFF"/>
          <rect x="-35" y="20" width="76" height="9" rx="4" fill="#FFFFFF"/>
          <line x1="0" y1="-6" x2="10" y2="-6" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
          <line x1="5" y1="1" x2="15" y2="1" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        </g>
      </g>
    </g>

    <!-- ================= 4. CUP (כּוֹס) ================= -->
    <g class="scene-item" data-id="cup" transform="translate(860, 240)">
      <circle class="hit-pad" cx="0" cy="0" r="92" fill="transparent"/>
      <g class="item-visual">
        <!-- Two Toddler Handles -->
        <path d="M-34 -18 Q-60 -18 -56 8 Q-54 28 -30 26" stroke="#38BDF8" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M34 -18 Q60 -18 56 8 Q54 28 30 26" stroke="#38BDF8" stroke-width="10" fill="none" stroke-linecap="round"/>
        <!-- Cup Body -->
        <path d="M-36 -34 L36 -34 L28 48 Q26 56 16 56 L-16 56 Q-26 56 -28 48 Z" fill="#7DD3FC" stroke="#0284C7" stroke-width="4"/>
        <!-- Lid & Straw -->
        <path d="M8 -38 L16 -72" stroke="#F43F5E" stroke-width="10" stroke-linecap="round"/>
        <rect x="-41" y="-44" width="82" height="16" rx="8" fill="#FACC15"/>
        <!-- Water Level -->
        <path d="M-28 6 Q0 0 28 6 L25 46 L-25 46 Z" fill="#38BDF8" opacity="0.65"/>
      </g>
    </g>

    <!-- ================= 5. SPOON (כַּף) ================= -->
    <g class="scene-item" data-id="spoon" transform="translate(1055, 235)">
      <circle class="hit-pad" cx="0" cy="0" r="92" fill="transparent"/>
      <g class="item-visual">
        <!-- Chunky Toddler Spoon angled nicely -->
        <g transform="rotate(28)">
          <rect x="-9" y="-58" width="18" height="78" rx="9" fill="#A855F7"/>
          <circle cx="0" cy="-54" r="6" fill="#E9D5FF"/>
          <ellipse cx="0" cy="34" rx="26" ry="34" fill="#CBD5E1" stroke="#94A3B8" stroke-width="4"/>
          <ellipse cx="-5" cy="30" rx="12" ry="18" fill="#F8FAFC"/>
        </g>
      </g>
    </g>

    <!-- ================= 6. TABLE (שֻׁלְחָן) ================= -->
    <g class="scene-item" data-id="table" transform="translate(945, 560)">
      <rect class="hit-pad" x="-165" y="-95" width="330" height="205" rx="28" fill="transparent"/>
      <g class="item-visual">
        <ellipse cx="0" cy="95" rx="145" ry="18" fill="#000000" opacity="0.14"/>
        <!-- Back Legs -->
        <rect x="-105" y="-12" width="18" height="86" rx="7" fill="#8D5524"/>
        <rect x="87" y="-12" width="18" height="86" rx="7" fill="#8D5524"/>
        <!-- Front Legs -->
        <rect x="-128" y="4" width="22" height="94" rx="8" fill="#A47148"/>
        <rect x="106" y="4" width="22" height="94" rx="8" fill="#A47148"/>
        <!-- Tabletop -->
        <ellipse cx="0" cy="-14" rx="158" ry="38" fill="#C68B59"/>
        <ellipse cx="0" cy="-22" rx="158" ry="36" fill="#DDA15E" stroke="#BC6C25" stroke-width="4"/>
      </g>
    </g>
  </svg>
  `;
}
