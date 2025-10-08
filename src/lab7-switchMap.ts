import { fromEvent, interval, of } from 'rxjs';
import { switchMap, finalize, takeUntil, takeWhile, mergeMap } from 'rxjs/operators';

const clicks$ = fromEvent(document, 'click');

// TODO: On click, start a new interval (500ms)
clicks$.pipe(
    switchMap(click => {
        console.log(click)
        return interval(1000)
    })
).subscribe(console.log)

// TODO: Cancel interval after 3s or when value >= 5