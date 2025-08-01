const form = document.querySelector("form");
// console.log(form);
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector("#height").value);
  console.log(height);

  const weight = parseInt(document.querySelector("#weight").value);
  console.log(weight);

  const results = document.querySelector("#result");
  console.log(results);

  if (height === "" || height < 0 || isNaN(height)) {
    results.innerHTML = `please give a valid height ${height}`;
  } else if (weight === "" || weight < 0 || isNaN(weight)) {
    results.innerHTML = `please give a valid weight ${weight}`;
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    // show the result
    // results.innerHTML = `<span>${bmi}</span>`;// 1 //

    if (bmi < 18.6) {
      results.innerHTML = `<span>${bmi}<br>Under Weight</span>`;
    } else if (bmi >= 18.6 && bmi <= 24.9) {
      results.innerHTML = `<span>${bmi}<br>Normal range</span>`;
    } else if (bmi > 24.9) {
      results.innerHTML = `<span>${bmi}<br>Overweight</span>`;
    }
  }
});
