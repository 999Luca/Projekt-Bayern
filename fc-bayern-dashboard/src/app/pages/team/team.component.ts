import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerCardComponent } from '../../components/player-card/player-card.component';

interface SquadPlayer {
  name: string;
  number: number;
  positionGroup: 'Tor' | 'Abwehr' | 'Mittelfeld' | 'Angriff';
  position: string;
  nationality: string;
  age: number;
  goals: number;
  assists: number;
  minutes: number;
  formIndex: number;
  role?: string;
  status: 'fit' | 'fraglich' | 'verletzt';
}

type PositionFilter = 'Alle' | SquadPlayer['positionGroup'];

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, PlayerCardComponent],
  templateUrl: './team.component.html',
  styleUrl: './team.component.css'
})
export class TeamComponent {
  lastUpdated = '08.04.2026, 12:00';
  searchTerm = '';
  activePositionFilter: PositionFilter = 'Alle';
  positionFilters: PositionFilter[] = ['Alle', 'Tor', 'Abwehr', 'Mittelfeld', 'Angriff'];

  squad: SquadPlayer[] = [
    {
      name: 'Manuel Neuer',
      number: 1,
      positionGroup: 'Tor',
      position: 'Torwart',
      nationality: 'Deutschland',
      age: 39,
      goals: 0,
      assists: 0,
      minutes: 2250,
      formIndex: 8,
      role: 'Kapitän',
      status: 'fit'
    },
    {
      name: 'Dayot Upamecano',
      number: 2,
      positionGroup: 'Abwehr',
      position: 'Innenverteidiger',
      nationality: 'Frankreich',
      age: 28,
      goals: 1,
      assists: 0,
      minutes: 1890,
      formIndex: 7,
      status: 'fit'
    },
    {
      name: 'Min-jae Kim',
      number: 3,
      positionGroup: 'Abwehr',
      position: 'Innenverteidiger',
      nationality: 'Südkorea',
      age: 29,
      goals: 2,
      assists: 1,
      minutes: 2010,
      formIndex: 7,
      status: 'fit'
    },
    {
      name: 'Jonathan Tah',
      number: 4,
      positionGroup: 'Abwehr',
      position: 'Innenverteidiger',
      nationality: 'Deutschland',
      age: 30,
      goals: 2,
      assists: 1,
      minutes: 1811,
      formIndex: 8,
      role: 'Defensivchef',
      status: 'fit'
    },
    {
      name: 'Alphonso Davies',
      number: 19,
      positionGroup: 'Abwehr',
      position: 'Linksverteidiger',
      nationality: 'Kanada',
      age: 25,
      goals: 3,
      assists: 6,
      minutes: 1870,
      formIndex: 8,
      status: 'fit'
    },
    {
      name: 'Josip Stanisic',
      number: 44,
      positionGroup: 'Abwehr',
      position: 'Rechtsverteidiger',
      nationality: 'Kroatien',
      age: 26,
      goals: 1,
      assists: 3,
      minutes: 1620,
      formIndex: 8,
      status: 'fit'
    },
    {
      name: 'Joshua Kimmich',
      number: 6,
      positionGroup: 'Mittelfeld',
      position: 'Sechser',
      nationality: 'Deutschland',
      age: 31,
      goals: 5,
      assists: 9,
      minutes: 2360,
      formIndex: 9,
      role: 'Spielmacher',
      status: 'fit'
    },
    {
      name: 'Aleksandar Pavlovic',
      number: 45,
      positionGroup: 'Mittelfeld',
      position: 'Defensives Mittelfeld',
      nationality: 'Deutschland',
      age: 21,
      goals: 2,
      assists: 4,
      minutes: 1540,
      formIndex: 8,
      status: 'fit'
    },
    {
      name: 'Tom Bischof',
      number: 20,
      positionGroup: 'Mittelfeld',
      position: 'Zentrales Mittelfeld',
      nationality: 'Deutschland',
      age: 20,
      goals: 1,
      assists: 5,
      minutes: 1260,
      formIndex: 7,
      status: 'fit'
    },
    {
      name: 'Leon Goretzka',
      number: 8,
      positionGroup: 'Mittelfeld',
      position: 'Zentrales Mittelfeld',
      nationality: 'Deutschland',
      age: 31,
      goals: 7,
      assists: 4,
      minutes: 1750,
      formIndex: 7,
      status: 'fraglich'
    },
    {
      name: 'Jamal Musiala',
      number: 42,
      positionGroup: 'Mittelfeld',
      position: 'Offensives Mittelfeld',
      nationality: 'Deutschland',
      age: 23,
      goals: 13,
      assists: 8,
      minutes: 2080,
      formIndex: 10,
      role: 'Difference Maker',
      status: 'fit'
    },
    {
      name: 'Michael Olise',
      number: 17,
      positionGroup: 'Angriff',
      position: 'Rechtsaußen',
      nationality: 'Frankreich',
      age: 24,
      goals: 11,
      assists: 6,
      minutes: 2010,
      formIndex: 9,
      status: 'fit'
    },
    {
      name: 'Luis Díaz',
      number: 14,
      positionGroup: 'Angriff',
      position: 'Linksaußen',
      nationality: 'Kolumbien',
      age: 29,
      goals: 15,
      assists: 5,
      minutes: 2166,
      formIndex: 9,
      role: 'Key Transfer',
      status: 'fit'
    },
    {
      name: 'Serge Gnabry',
      number: 7,
      positionGroup: 'Angriff',
      position: 'Flügel / 2. Spitze',
      nationality: 'Deutschland',
      age: 30,
      goals: 8,
      assists: 3,
      minutes: 1540,
      formIndex: 8,
      status: 'fit'
    },
    {
      name: 'Lennart Karl',
      number: 43,
      positionGroup: 'Angriff',
      position: 'Offensives Talent',
      nationality: 'Deutschland',
      age: 18,
      goals: 5,
      assists: 2,
      minutes: 720,
      formIndex: 7,
      status: 'fit'
    },
    {
      name: 'Nicolas Jackson',
      number: 11,
      positionGroup: 'Angriff',
      position: 'Mittelstürmer',
      nationality: 'Senegal',
      age: 24,
      goals: 9,
      assists: 4,
      minutes: 1320,
      formIndex: 8,
      status: 'fit'
    },
    {
      name: 'Harry Kane',
      number: 9,
      positionGroup: 'Angriff',
      position: 'Mittelstürmer',
      nationality: 'England',
      age: 32,
      goals: 26,
      assists: 10,
      minutes: 2070,
      formIndex: 10,
      role: 'Topscorer',
      status: 'fit'
    }
  ];

  kpis = [
    { label: 'Kaderwert (TM)', value: '€965.95 Mio.' },
    { label: 'Bundesliga nach 28 Sp.', value: '1. Platz · 73 Pkt' },
    { label: 'Tore / Gegentore', value: '100 : 27' },
    { label: 'Topscorer', value: 'Kane (26)' }
  ];

  setSearch(term: string): void {
    this.searchTerm = term.trim().toLowerCase();
  }

  setPositionFilter(filter: PositionFilter): void {
    this.activePositionFilter = filter;
  }

  get filteredSquad(): SquadPlayer[] {
    return this.squad.filter((player) => {
      const positionMatch = this.activePositionFilter === 'Alle' || player.positionGroup === this.activePositionFilter;
      const searchMatch =
        this.searchTerm.length === 0 ||
        player.name.toLowerCase().includes(this.searchTerm) ||
        player.position.toLowerCase().includes(this.searchTerm) ||
        player.nationality.toLowerCase().includes(this.searchTerm);

      return positionMatch && searchMatch;
    });
  }

  get byGoalkeepers(): SquadPlayer[] {
    return this.filteredSquad.filter((player) => player.positionGroup === 'Tor');
  }

  get byDefense(): SquadPlayer[] {
    return this.filteredSquad.filter((player) => player.positionGroup === 'Abwehr');
  }

  get byMidfield(): SquadPlayer[] {
    return this.filteredSquad.filter((player) => player.positionGroup === 'Mittelfeld');
  }

  get byAttack(): SquadPlayer[] {
    return this.filteredSquad.filter((player) => player.positionGroup === 'Angriff');
  }

  get topContributors(): SquadPlayer[] {
    return [...this.filteredSquad]
      .sort((a, b) => b.goals + b.assists - (a.goals + a.assists))
      .slice(0, 6);
  }

  get availabilityList(): SquadPlayer[] {
    return [...this.filteredSquad].sort((a, b) => a.name.localeCompare(b.name));
  }
}
