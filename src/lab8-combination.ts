import { of, zip, forkJoin, combineLatest, merge, interval } from 'rxjs';

const names$ = of('Hello', 'Bonjour', 'Britney');
const surnames$ = of('World', 'RxJS', 'Spears');

const interval1$ = interval(1)
const interval2$ = interval(1)

// TODO: Combine with zip, combineLatest, forkJoin, and merge
// zip(names$, surnames$).subscribe(console.log)

// combineLatest([interval1$, interval2$]).subscribe(console.log)

// forkJoin([names$, surnames$]).subscribe(console.log)
// forkJoin([interval1$, interval2$]).subscribe(console.log)

merge(names$, surnames$).subscribe(console.log)

