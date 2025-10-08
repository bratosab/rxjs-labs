import { Observable, of, throwError } from 'rxjs';
import { catchError, retry, tap } from 'rxjs/operators';

const faulty$ = new Observable<string>((observer) => {
  observer.next('One');
  throw 'Oops!';
});

let lastValue: string
faulty$.pipe(
    tap(value => lastValue = value),
    retry(2),
    catchError(err => {
        console.error(err)
        return of(lastValue)
    })
).subscribe({
    next: () => console.log,
    error: () => console.error
})

// TODO: Retry twice before giving up
// TODO: Catch and emit fallback value