import { from, fromEvent, interval, Observable, of } from "rxjs";

const greetings$ = new Observable<string>((observer) => {
  observer.next('Bonjour !');
  observer.next('Bonsoir !');
  observer.next('Bonne Nuit !');
  observer.complete();
});

greetings$.subscribe(val => console.log(val))
greetings$.subscribe(val => console.log(val))

const click$ = fromEvent<MouseEvent>(document, 'click')
click$.subscribe(val => console.log(val))

const everySecond$ = interval(1000);
// everySecond$.subscribe(val => console.log(val))

const data$ = of('example', 25, { data: 'hello' }, [1,2,3,4,5])
const from$ = from(['example', 25, { data: 'hello' }, [1,2,3,4,5]])
// data$.subscribe(val => console.log(val))
from$.subscribe(val => console.log(val))