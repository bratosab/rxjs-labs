import { from } from "rxjs";

const ride = new Promise<string>((resolve, reject) => {
  const arrived = false;
  if (arrived) {
    setTimeout(() => resolve("Ride is ready 🚗"), 3000)
  } else {
    reject("Driver bailed 😭");
  }
});

// ride
//     .then((message) => { 
//         console.log("BEFORE MESSAGE")
//         console.log(message)
//         console.log("VERY GOOD !, j'arrive")
//         return message + ' modified'
//     })
//     .then((message) => { 
//         console.log("Second THEN")
//         console.log(message)
//     })
//     .catch((error) => console.error(error));

// async function resolveRide() {
//     try {
//         console.log("BEFORE AWAIT")
//         const result: string = await ride
//         console.log(result)
//     } catch (err) {
//         console.error(err)
//     }
// }
// resolveRide()

// Promise.all([ride, ride, ride]).then((results) => {
//     console.table(results)
// })


const ride$ = from(ride)
// ride$.subscribe(value => console.log(value))
ride$.subscribe({
    next: (value) => console.log(value),
    error: (err) => console.error(err),
})

console.log("END")
