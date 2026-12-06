// Race result overlay: finishing order / times, the player's numbers, coaching notes.
import type { RaceResult } from '../race/Race';

export class Results {
  readonly root = document.createElement('div');
  onRetry: () => void = () => {};
  onExit: () => void = () => {};

  constructor(parent: HTMLElement) {
    this.root.className = 'results';
    this.root.hidden = true;
    parent.append(this.root);
    this.root.addEventListener('click', (e) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>('[data-act]')?.dataset.act;
      if (a === 'retry') this.onRetry();
      if (a === 'exit') this.onExit();
    });
  }

  /** text in rows/stats is our own markup (numbers + names we wrote); names come from vehicle data */
  show(r: RaceResult, best: string) {
    this.root.innerHTML = `<div class="r-box" role="dialog" aria-label="결과">
      <div class="r-title">${r.title}<small>${r.sub}</small></div>
      <div class="r-table"><table><thead><tr>${r.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${r.rows.map((row) => `<tr class="${row.me ? 'me' : ''}"><td>${row.name}</td>${row.cells.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="r-stats">${r.stats.map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join('')}${best ? `<div><small>내 최고 기록</small><b>${best}</b></div>` : ''}</div>
      <ul class="r-notes">${r.notes.map((n) => `<li>${n}</li>`).join('')}</ul>
      <div class="r-btns"><button class="primary" data-act="retry">다시 하기</button><button data-act="exit">메뉴로</button></div></div>`;
    this.root.hidden = false;
    this.root.querySelector<HTMLButtonElement>('[data-act=retry]')?.focus();
  }

  hide() { this.root.hidden = true; }
}
