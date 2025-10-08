import { Observable, of, publish } from "rxjs";

const cold$ = new Observable<number>((observer) => {
  observer.next(Math.random());
});

// cold$.subscribe(console.log)
// cold$.subscribe(console.log)
// cold$.subscribe(console.log)
// cold$.subscribe(console.log)


const x = Math.random();
const hot$ = new Observable<number>((observer) => {
  observer.next(x);
});

// hot$.subscribe(console.log)
// hot$.subscribe(console.log)
// hot$.subscribe(console.log)
// hot$.subscribe(console.log)