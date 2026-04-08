const PLAYER_IMAGE_MAP: Record<string, string> = {
  'Manuel Neuer': '/images/players/manuel-neuer.jpg',
  'Dayot Upamecano': '/images/players/dayot-upamecano.jpg',
  'Min-jae Kim': '/images/players/min-jae-kim.jpg',
  'Jonathan Tah': '/images/players/jonathan-tah.jpg',
  'Joshua Kimmich': '/images/players/joshua-kimmich.jpg',
  'Jamal Musiala': '/images/players/jamal-musiala.jpg',
  'Harry Kane': '/images/players/harry-kane.jpg',
  'Michael Olise': '/images/players/michael-olise.jpg',
  'Alphonso Davies': '/images/players/alphonso-davies.jpg',
  'Josip Stanisic': '/images/players/josip-stanisic.jpg',
  'Aleksandar Pavlovic': '/images/players/aleksandar-pavlovic.svg',
  'Tom Bischof': '/images/players/tom-bischof.svg',
  'Leon Goretzka': '/images/players/leon-goretzka.svg',
  'Luis Díaz': '/images/players/luis-diaz.svg',
  'Luis Diaz': '/images/players/luis-diaz.svg',
  'Serge Gnabry': '/images/players/serge-gnabry.jpg',
  'Lennart Karl': '/images/players/lennart-karl.svg',
  'Nicolas Jackson': '/images/players/nicolas-jackson.jpg'
};

export function getPlayerImageUrl(name: string): string {
  return PLAYER_IMAGE_MAP[name] ?? '';
}

export function createPlayerAvatar(name: string, number: number): string {
  const palette = [
    ['#be123c', '#7f1d1d'],
    ['#1d4ed8', '#0f172a'],
    ['#059669', '#064e3b'],
    ['#9333ea', '#581c87'],
    ['#ea580c', '#7c2d12']
  ];

  const seed = `${name}-${number}`;
  const hash = seed.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const [start, end] = palette[hash % palette.length];

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 220'>
    <defs>
      <linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0%' stop-color='${start}'/>
        <stop offset='100%' stop-color='${end}'/>
      </linearGradient>
    </defs>
    <rect width='320' height='220' fill='url(#bg)'/>
    <circle cx='160' cy='78' r='38' fill='rgba(255,255,255,0.24)'/>
    <rect x='72' y='132' width='176' height='56' rx='28' fill='rgba(255,255,255,0.2)'/>
    <text x='160' y='118' text-anchor='middle' font-family='Segoe UI, sans-serif' font-size='44' font-weight='700' fill='#ffffff'>${initials}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
