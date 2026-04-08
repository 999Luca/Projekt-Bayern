import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
import { PlayerCardComponent } from '../../components/player-card/player-card.component';
import { createPlayerAvatar, getPlayerImageUrl } from '../../shared/player-images';

type MatchOutcome = 'S' | 'U' | 'N';

interface Player {
  name: string;
  position: string;
  number: number;
  nationality: string;
  age: number;
  goals: number;
  assists: number;
  formIndex: number;
  role?: string;
}

interface RecentMatch {
  competition: string;
  opponent: string;
  home: boolean;
  date: string;
  result: string;
  outcome: MatchOutcome;
}

interface UpcomingMatch {
  competition: string;
  opponent: string;
  home: boolean;
  date: string;
  time: string;
}

interface TableRow {
  rank: number;
  team: string;
  games: number;
  goalDiff: number;
  points: number;
}

interface NewsItem {
  title: string;
  text: string;
  tag: string;
}

interface MatchDetail {
  title: string;
  storyline: string;
  keyMoments: string[];
  possession?: string;
  xg?: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, PlayerCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

  players: Player[] = [
    {
      name: 'Manuel Neuer',
      position: 'Torwart',
      number: 1,
      nationality: 'Deutschland',
      age: 39,
      goals: 0,
      assists: 0,
      formIndex: 8,
      role: 'Kapitän'
    },
    {
      name: 'Jonathan Tah',
      position: 'Innenverteidiger',
      number: 4,
      nationality: 'Deutschland',
      age: 30,
      goals: 2,
      assists: 1,
      formIndex: 8
    },
    {
      name: 'Joshua Kimmich',
      position: 'Sechser / Rechtsverteidiger',
      number: 6,
      nationality: 'Deutschland',
      age: 31,
      goals: 5,
      assists: 9,
      formIndex: 9,
      role: 'Motor'
    },
    {
      name: 'Jamal Musiala',
      position: 'Offensives Mittelfeld',
      number: 10,
      nationality: 'Deutschland',
      age: 23,
      goals: 13,
      assists: 8,
      formIndex: 10,
      role: 'Difference Maker'
    },
    {
      name: 'Harry Kane',
      position: 'Mittelstürmer',
      number: 9,
      nationality: 'England',
      age: 32,
      goals: 26,
      assists: 10,
      formIndex: 10,
      role: 'Topscorer'
    },
    {
      name: 'Michael Olise',
      position: 'Rechtsaußen',
      number: 17,
      nationality: 'Frankreich',
      age: 24,
      goals: 11,
      assists: 6,
      formIndex: 9
    }
  ];

  teamStats = {
    competition: 'Bundesliga',
    season: '2025/26',
    position: 1,
    games: 30,
    wins: 23,
    draws: 4,
    losses: 3,
    goals: '100:27',
    cleanSheets: 12,
    points: 73,
    xG: 2.35,
    possession: 63,
    passAccuracy: 89,
    pressing: 7.8,
    formLastFive: ['S', 'S', 'S', 'S', 'U'],
  };

  nextMatch = {
    competition: 'Bundesliga',
    matchday: 29,
    opponent: 'FC St. Pauli',
    home: false,
    date: 'Samstag, 11. April 2026',
    time: '18:30 Uhr',
    venue: 'Millerntor-Stadion',
    broadcast: 'Sky / DAZN',
    story: 'Auswaertsspiel mit Fokus auf fruehes Pressing und Spielkontrolle.'
  };

  upcomingMatches: UpcomingMatch[] = [
    {
      competition: 'Bundesliga',
      opponent: 'VfB Stuttgart',
      home: true,
      date: '19. April 2026',
      time: '17:30',
    },
    {
      competition: 'DFB-Pokal',
      opponent: 'Bayer Leverkusen',
      home: false,
      date: '22. April 2026',
      time: '20:45',
    },
    {
      competition: 'Bundesliga',
      opponent: 'Mainz 05',
      home: false,
      date: '25. April 2026',
      time: '15:30',
    }
  ];

  recentMatches: RecentMatch[] = [
    {
      competition: 'Champions League',
      opponent: 'Real Madrid',
      home: false,
      date: '07. April 2026',
      result: '2:1',
      outcome: 'S',
    },
    {
      competition: 'Bundesliga',
      opponent: 'SC Freiburg',
      home: false,
      date: '04. April 2026',
      result: '3:2',
      outcome: 'S',
    },
    {
      competition: 'Bundesliga',
      opponent: 'Union Berlin',
      home: true,
      date: '21. März 2026',
      result: '4:0',
      outcome: 'S',
    },
    {
      competition: 'Bundesliga',
      opponent: 'Bayer Leverkusen',
      home: true,
      date: '15. März 2026',
      result: '1:1',
      outcome: 'U',
    },
    {
      competition: 'Bundesliga',
      opponent: 'VfL Wolfsburg',
      home: false,
      date: '08. März 2026',
      result: '2:1',
      outcome: 'S',
    }
  ];

  leagueTable: TableRow[] = [
    { rank: 1, team: 'FC Bayern', games: 30, goalDiff: 73, points: 73 },
    { rank: 2, team: 'Bayer Leverkusen', games: 30, goalDiff: 41, points: 67 },
    { rank: 3, team: 'Borussia Dortmund', games: 30, goalDiff: 30, points: 60 },
    { rank: 4, team: 'RB Leipzig', games: 30, goalDiff: 24, points: 58 },
    { rank: 5, team: 'VfB Stuttgart', games: 30, goalDiff: 17, points: 54 },
    { rank: 6, team: 'Eintracht Frankfurt', games: 30, goalDiff: 11, points: 51 }
  ];

  newsItems: NewsItem[] = [
    {
      tag: 'Training',
      title: 'Intensive Vorbereitung auf den Klassiker',
      text: 'Fokus auf Gegenpressing und Umschaltmomente gegen Dortmund.'
    },
    {
      tag: 'Injury Update',
      title: 'Kader nahezu komplett',
      text: 'Mehrere Stammspieler sind rechtzeitig wieder voll im Mannschaftstraining.'
    },
    {
      tag: 'Inside',
      title: 'Jungtalente erhalten Einsatzminuten',
      text: 'Der Staff plant gezielt Rotationen in den kommenden englischen Wochen.'
    }
  ];

  heroSpotlightIndex = 0;
  selectedPlayerIndex: number | null = null;
  selectedMatch: MatchDetail | null = null;
  private heroTicker?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.heroTicker = setInterval(() => {
      this.heroSpotlightIndex = (this.heroSpotlightIndex + 1) % this.players.length;
    }, 4500);
  }

  ngOnDestroy(): void {
    if (this.heroTicker) {
      clearInterval(this.heroTicker);
    }
  }

  get heroSpotlight(): Player {
    return this.players[this.heroSpotlightIndex];
  }

  get selectedPlayer(): Player | null {
    if (this.selectedPlayerIndex === null) {
      return null;
    }

    return this.players[this.selectedPlayerIndex] ?? null;
  }

  playerImageUrl(player: Player): string {
    return getPlayerImageUrl(player.name) || createPlayerAvatar(player.name, player.number);
  }

  openPlayerDetails(index: number): void {
    this.selectedPlayerIndex = index;
  }

  closePlayerDetails(): void {
    this.selectedPlayerIndex = null;
  }

  showNextPlayer(): void {
    if (this.selectedPlayerIndex === null) {
      return;
    }

    this.selectedPlayerIndex = (this.selectedPlayerIndex + 1) % this.players.length;
  }

  showPreviousPlayer(): void {
    if (this.selectedPlayerIndex === null) {
      return;
    }

    this.selectedPlayerIndex =
      (this.selectedPlayerIndex - 1 + this.players.length) % this.players.length;
  }

  openMatchDetails(match: RecentMatch | UpcomingMatch, phase: 'recent' | 'upcoming'): void {
    const key = `${match.competition}|${match.opponent}|${phase}`;

    const matchInsights: Record<string, MatchDetail> = {
      'Champions League|Real Madrid|recent': {
        title: '1/4-Finale: Real Madrid vs FC Bayern',
        storyline: 'Sehr reifes Auswaertsspiel mit klaren Umschaltmomenten und effizientem Abschluss.',
        keyMoments: ['18\': Kane zum 0:1', '63\': Ausgleich nach Standard', '79\': Musiala mit Sololauf zum 1:2'],
        possession: '48% : 52%',
        xg: '1.4 : 1.7'
      },
      'Bundesliga|SC Freiburg|recent': {
        title: 'Bundesliga: SC Freiburg vs FC Bayern',
        storyline: 'Intensives Auswaertsspiel mit hoher Chancenqualität in der zweiten Halbzeit.',
        keyMoments: ['11\': Freiburg geht in Führung', '44\': Olise gleicht aus', '87\': Siegtor nach Kimmich-Assist'],
        possession: '43% : 57%',
        xg: '1.2 : 2.3'
      },
      'Bundesliga|Union Berlin|recent': {
        title: 'Bundesliga: FC Bayern vs Union Berlin',
        storyline: 'Dominanter Auftritt mit hoher Kontrolle im Zentrum und sauberen Abläufen.',
        keyMoments: ['9\': Fruehes 1:0', '35\': Doppelschlag vor der Pause', '72\': 4:0 per Kopfball nach Ecke'],
        possession: '67% : 33%',
        xg: '2.8 : 0.4'
      },
      'Bundesliga|FC St. Pauli|upcoming': {
        title: 'Vorschau: FC St. Pauli vs FC Bayern',
        storyline: 'Hoher Pressingdruck erwartet, Bayern setzt auf schnelle Verlagerungen.',
        keyMoments: ['Matchplan: fruehes Gegenpressing', 'Fokuszone: Halbraeume hinter der Kette', 'Standards als Schluesselfaktor']
      },
      'Bundesliga|VfB Stuttgart|upcoming': {
        title: 'Vorschau: FC Bayern vs VfB Stuttgart',
        storyline: 'Topspiel mit hoher Intensitaet und viel Tempofußball ueber die Fluegel.',
        keyMoments: ['Duell im Mittelfeld als Schluesselebene', 'Timing der Tiefenlaeufe entscheidend', 'Kane als Wandspieler im Fokus']
      }
    };

    this.selectedMatch =
      matchInsights[key] ?? {
        title: `${match.competition}: FC Bayern vs ${match.opponent}`,
        storyline: 'Detailanalyse wird im Match Center aktualisiert.',
        keyMoments: ['Aufstellung folgt am Spieltag', 'Datenupdate 90 Minuten vor Anpfiff', 'Live-Taktikboard im Ausbau']
      };
  }

  closeMatchDetails(): void {
    this.selectedMatch = null;
  }
}
