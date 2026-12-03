// Ilustração autoral da página inicial: cão e gato sentados, passarinho em um galho e folhagens.
// Cores via tokens (variáveis CSS) quando pertencem à paleta; tons de pelagem são variações locais.
export default function HeroPets() {
  const linha = { stroke: 'var(--marrom)', strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' }
  return (
    <svg viewBox="0 0 480 380" role="img" aria-labelledby="hero-pets-titulo" className="hero-pets">
      <title id="hero-pets-titulo">
        Ilustração de um cachorro e um gato sentados lado a lado, com um passarinho em um galho.
      </title>

      {/* Fundo orgânico */}
      <path
        d="M60 220 C40 120 140 60 250 70 C360 60 450 110 450 220 C460 310 400 370 250 370 C110 370 70 320 60 220Z"
        fill="var(--bege)"
      />

      {/* Folhagem à esquerda */}
      <g {...linha} strokeWidth={2.5} fill="none">
        <path d="M18 120 C46 92 78 62 118 36" />
      </g>
      <g fill="var(--verde-salvia)" stroke="var(--marrom)" strokeWidth="2.5" strokeLinejoin="round">
        <ellipse cx="44" cy="96" rx="9" ry="19" transform="rotate(-50 44 96)" />
        <ellipse cx="66" cy="76" rx="9" ry="19" transform="rotate(35 66 76)" />
        <ellipse cx="88" cy="58" rx="9" ry="19" transform="rotate(-45 88 58)" />
        <ellipse cx="112" cy="46" rx="8" ry="17" transform="rotate(40 112 46)" />
      </g>

      {/* Coração */}
      <path
        d="M0 8 C-8 -4 -20 4 -10 14 L0 24 L10 14 C20 4 8 -4 0 8Z"
        transform="translate(140 86) scale(0.9)"
        fill="var(--caramelo)"
        {...linha}
        strokeWidth={2.5}
      />

      {/* Sombras no chão */}
      <ellipse cx="190" cy="352" rx="90" ry="10" fill="var(--marrom)" opacity="0.12" />
      <ellipse cx="352" cy="362" rx="62" ry="8" fill="var(--marrom)" opacity="0.12" />

      {/* Galho e passarinho */}
      <path d="M300 102 C340 96 400 108 470 90" fill="none" {...linha} strokeWidth={5} />
      <g fill="var(--verde-salvia)" stroke="var(--marrom)" strokeWidth="2.5" strokeLinejoin="round">
        <ellipse cx="320" cy="92" rx="7" ry="14" transform="rotate(60 320 92)" />
        <ellipse cx="450" cy="92" rx="7" ry="14" transform="rotate(-60 450 92)" />
      </g>
      <g {...linha} strokeWidth={2.5}>
        <path d="M392 94 v8 M404 94 v8" fill="none" />
        <path d="M384 80 L360 92 L386 90 Z" fill="var(--caramelo)" />
        <ellipse cx="400" cy="78" rx="21" ry="17" fill="var(--amarelo-pastel)" />
        <circle cx="416" cy="62" r="12" fill="var(--amarelo-pastel)" />
        <path d="M426 60 L438 65 L426 69 Z" fill="var(--caramelo)" />
        <path d="M388 76 C396 66 410 70 408 84 C400 88 390 85 388 76Z" fill="#E6B85C" />
      </g>
      <circle cx="419" cy="60" r="2.4" fill="var(--marrom)" />

      {/* Cachorro */}
      <g {...linha}>
        <path d="M262 304 C300 296 312 256 296 238 C288 256 272 268 256 272 Z" fill="#B8662F" />
        <ellipse cx="190" cy="272" rx="82" ry="78" fill="var(--caramelo)" />
        <ellipse cx="190" cy="292" rx="42" ry="50" fill="#E9BE88" />
        <rect x="150" y="288" width="34" height="62" rx="17" fill="#E9BE88" />
        <rect x="196" y="288" width="34" height="62" rx="17" fill="#E9BE88" />
        <path d="M167 322 v26 M213 322 v26" fill="none" strokeWidth={2} />
        <circle cx="190" cy="160" r="64" fill="var(--caramelo)" />
        <path d="M135 118 C106 124 98 172 118 202 C142 196 152 166 152 140 Z" fill="#A85F2C" />
        <path d="M245 118 C274 124 282 172 262 202 C238 196 228 166 228 140 Z" fill="#A85F2C" />
        <ellipse cx="190" cy="188" rx="34" ry="27" fill="var(--bege)" />
        <path d="M190 186 v8 M190 194 q-10 10 -20 2 M190 194 q10 10 20 2" fill="none" />
        <path d="M183 198 q7 20 14 0 Z" fill="#E39A86" />
        <path d="M178 172 q12 -8 24 0 q-2 12 -12 14 q-10 -2 -12 -14Z" fill="var(--marrom)" />
      </g>
      <circle cx="166" cy="152" r="6.5" fill="var(--marrom)" />
      <circle cx="214" cy="152" r="6.5" fill="var(--marrom)" />
      <circle cx="168" cy="150" r="2" fill="var(--creme)" />
      <circle cx="216" cy="150" r="2" fill="var(--creme)" />
      {/* Coleira */}
      <path d="M146 216 q44 22 88 0" fill="none" stroke="var(--marrom)" strokeWidth="13" strokeLinecap="round" />
      <path d="M146 216 q44 22 88 0" fill="none" stroke="var(--verde-salvia)" strokeWidth="8" strokeLinecap="round" />
      <circle cx="190" cy="231" r="8" fill="var(--amarelo-pastel)" {...linha} strokeWidth={2.5} />

      {/* Gato */}
      <g {...linha}>
        <path d="M398 338 C444 338 454 292 428 276" fill="none" stroke="var(--marrom)" strokeWidth="20" />
        <path d="M398 338 C444 338 454 292 428 276" fill="none" stroke="#D88B4C" strokeWidth="14" />
        <ellipse cx="350" cy="314" rx="52" ry="48" fill="#FFF6EA" />
        <path d="M312 300 C322 280 336 276 348 280 C340 296 330 312 322 330 C312 322 308 312 312 300Z" fill="#D88B4C" />
        <rect x="330" y="334" width="22" height="30" rx="11" fill="#FFF6EA" />
        <rect x="356" y="334" width="22" height="30" rx="11" fill="#FFF6EA" />
        <path d="M312 210 L314 168 L346 194 Z" fill="#D88B4C" />
        <path d="M388 210 L386 168 L354 194 Z" fill="#FFF6EA" />
        <circle cx="350" cy="238" r="44" fill="#FFF6EA" />
        <path d="M312 232 C312 208 326 196 346 196 C346 214 340 232 324 252 C316 248 312 240 312 232Z" fill="#D88B4C" stroke="none" />
        <path d="M345 207 v10 M352 205 v12 M359 207 v10" fill="none" strokeWidth={2.5} stroke="#B8662F" />
        <path d="M346 254 h10 l-5 6z" fill="#E39A86" strokeWidth={2} />
        <path d="M351 260 q-6 9 -13 4 M351 260 q6 9 13 4" fill="none" strokeWidth={2.5} />
        <path d="M316 250 l-18 -4 M316 258 l-18 4 M386 250 l18 -4 M386 258 l18 4" fill="none" strokeWidth={2} />
      </g>
      <ellipse cx="336" cy="238" rx="6.5" ry="7.5" fill="var(--verde-salvia)" stroke="var(--marrom)" strokeWidth="2" />
      <ellipse cx="366" cy="238" rx="6.5" ry="7.5" fill="var(--verde-salvia)" stroke="var(--marrom)" strokeWidth="2" />
      <ellipse cx="336" cy="238" rx="2.2" ry="5" fill="var(--marrom)" />
      <ellipse cx="366" cy="238" rx="2.2" ry="5" fill="var(--marrom)" />
    </svg>
  )
}
