import { timer, interval, of } from 'rxjs';
import { finalize, takeUntil, takeWhile } from 'rxjs/operators';

// Emits once after 1s and completes
const oneShot$ = timer(1000).pipe(finalize(() => console.log('Completed Timer')))

// oneShot$.subscribe(console.log)
// oneShot$.subscribe(console.log)
// oneShot$.subscribe(console.log)


// Emits every 0.5s, but you unsubscribe after 3s
const continuous$ = interval(500).pipe(finalize(() => console.log('Unsubscribed')));

// const subscription = continuous$.subscribe(console.log)
// setTimeout(() => subscription.unsubscribe(), 3000)



const interval$ = interval(1000).pipe(
    takeWhile(value => value < 6),
    finalize(() => console.log('Completed Interval'))
)
// interval$.subscribe(console.log)

const timer$ = timer(5000)
const interval2$ = interval(1000).pipe(
    takeUntil(timer$),
    finalize(() => console.log('Completed Interval'))
)
// interval2$.subscribe(console.log)

const countdown$ = of(5,4,3,2,1).pipe(
    takeWhile(value => value > 2),
    finalize(() => console.log('Completed Interval'))
)
countdown$.subscribe(console.log)