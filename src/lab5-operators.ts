import { from, of } from 'rxjs';
import { map, tap, filter, first, last } from 'rxjs/operators';

const numbers$ = from([1, 2, 3, 4, 5]);

// TODO: Map values to their squares
numbers$.pipe(
    map(value => value * value)
)//.subscribe(console.log)


// TODO: Tap to log before and after transformation
let currentValue: number
numbers$.pipe(
    tap(value => {
        currentValue = value
    }),
    map(value => value * value),
    tap(value => console.log('after : ', value)),
)//.subscribe(console.log)


// TODO: Filter odd numbers
numbers$.pipe(
    filter(val => !(val % 2))
)//.subscribe(console.log)


// TODO: Get only the first and last values
numbers$.pipe(
    first()
).subscribe(console.log)

numbers$.pipe(
    last()
).subscribe(console.log)