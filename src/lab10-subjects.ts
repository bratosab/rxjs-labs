import { Subject, BehaviorSubject } from 'rxjs';

const subject$ = new Subject<string>();

// TODO: Subscribe A and B to subject
subject$.next(Math.random() + '')

subject$.subscribe(console.log)
subject$.subscribe(console.log)

subject$.next(Math.random() + '')



const behavior$ = new BehaviorSubject<string>('initial');

behavior$.subscribe(console.log)
behavior$.subscribe(console.log)

behavior$.next(Math.random() + '')

behavior$.subscribe(console.log)
behavior$.subscribe(console.log)

console.log(behavior$.value)