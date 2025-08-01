// Immediately Invoked Function Expression (IIFE) //
// named IIFE //
(function chai() {
  console.log(`DB CONNECTED`);
})();

// unnamed IIFE //
((name) => {
  console.log(`DB CONNECTED TWO ${name}`);
})("salam");
