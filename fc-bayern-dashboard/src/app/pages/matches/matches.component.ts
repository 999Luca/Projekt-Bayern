import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type CompetitionFilter = 'Alle' | 'Bundesliga' | 'Champions League' | 'DFB-Pokal';
type VenueFilter = 'Alle' | 'Heim' | 'Auswärts';
type MatchOutcome = 'S' | 'U' | 'N';

interface MatchCard {
  competition: Exclude<CompetitionFilter, 'Alle'>;
  opponent: string;
  date: string;
  time: string;
  venue: string;
  home: boolean;
  phase: 'upcoming' | 'recent';
  result?: string;
  outcome?: MatchOutcome;
  xgFor?: number;
  xgAgainst?: number;
}

@Component({
  selector: 'app-matches',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.css'
})
export class MatchesComponent {
  lastUpdated = '08.04.2026, 12:00';
  activeFilter: CompetitionFilter = 'Alle';
  activeVenueFilter: VenueFilter = 'Alle';

  filters: CompetitionFilter[] = ['Alle', 'Bundesliga', 'Champions League', 'DFB-Pokal'];
  venueFilters: VenueFilter[] = ['Alle', 'Heim', 'Auswärts'];

  matches: MatchCard[] = [
    {
      competition: 'Bundesliga',
      opponent: 'FC St. Pauli',
      date: '11.04.2026',
      time: '18:30',
      venue: 'Millerntor-Stadion',
      home: false,
      phase: 'upcoming'
    },
    {
      competition: 'Champions League',
      opponent: 'Real Madrid',
      date: '15.04.2026',
      time: '21:00',
      venue: 'Allianz Arena',
      home: true,
      phase: 'upcoming'
    },
    {
      competition: 'Bundesliga',
      opponent: 'VfB Stuttgart',
      date: '19.04.2026',
      time: '17:30',
      venue: 'Allianz Arena',
      home: true,
      phase: 'upcoming'
    },
    {
      competition: 'DFB-Pokal',
      opponent: 'Bayer Leverkusen',
      date: '22.04.2026',
      time: '20:45',
      venue: 'BayArena',
      home: false,
      phase: 'upcoming'
    },
    {
      competition: 'Bundesliga',
      opponent: 'Mainz 05',
      date: '25.04.2026',
      time: '15:30',
      venue: 'MEWA Arena',
      home: false,
      phase: 'upcoming'
    },
    {
      competition: 'Champions League',
      opponent: 'Real Madrid',
      date: '07.04.2026',
      time: '21:00',
      venue: 'Santiago Bernabeu',
      home: false,
      phase: 'recent',
      result: '2:1',
      outcome: 'S',
      xgFor: 1.7,
      xgAgainst: 1.4
    },
    {
      competition: 'Bundesliga',
      opponent: 'SC Freiburg',
      date: '04.04.2026',
      time: '15:30',
      venue: 'Europa-Park Stadion',
      home: false,
      phase: 'recent',
      result: '3:2',
      outcome: 'S',
      xgFor: 2.3,
      xgAgainst: 1.2
    },
    {
      competition: 'Bundesliga',
      opponent: 'Union Berlin',
      date: '21.03.2026',
      time: '15:30',
      venue: 'Allianz Arena',
      home: true,
      phase: 'recent',
      result: '4:0',
      outcome: 'S',
      xgFor: 2.8,
      xgAgainst: 0.4
    }
  ];

  setFilter(filter: CompetitionFilter): void {
    this.activeFilter = filter;
  }

  setVenueFilter(filter: VenueFilter): void {
    this.activeVenueFilter = filter;
  }

  get filteredMatches(): MatchCard[] {
    return this.matches.filter((match) => {
      const competitionMatch = this.activeFilter === 'Alle' || match.competition === this.activeFilter;
      const venueMatch =
        this.activeVenueFilter === 'Alle' ||
        (this.activeVenueFilter === 'Heim' && match.home) ||
        (this.activeVenueFilter === 'Auswärts' && !match.home);

      return competitionMatch && venueMatch;
    });
  }

  get upcomingMatches(): MatchCard[] {
    return this.filteredMatches.filter((match) => match.phase === 'upcoming');
  }

  get recentMatches(): MatchCard[] {
    return this.filteredMatches.filter((match) => match.phase === 'recent');
  }

  get recentRecord(): string {
    const record = this.recentMatches.reduce(
      (accumulator, match) => {
        if (match.outcome === 'S') {
          accumulator.wins += 1;
        }
        if (match.outcome === 'U') {
          accumulator.draws += 1;
        }
        if (match.outcome === 'N') {
          accumulator.losses += 1;
        }

        return accumulator;
      },
      { wins: 0, draws: 0, losses: 0 }
    );

    return `${record.wins}S-${record.draws}U-${record.losses}N`;
  }
}
