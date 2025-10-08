import { fromEvent } from 'rxjs';
import { debounceTime, throttleTime, bufferCount } from 'rxjs/operators';

const mouse$ = fromEvent<MouseEvent>(document, 'mousemove');

// mouse$.subscribe(console.log)

// TODO: Log position with throttle (500ms), then with debounce
mouse$.pipe(
    throttleTime(500)
)//.subscribe(console.log)

mouse$.pipe(
    debounceTime(500)
)//.subscribe(console.log)

// TODO: Log every 50 mouse events using bufferCount
mouse$.pipe(
    bufferCount(50)
).subscribe(console.log)