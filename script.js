function convertTemp() {
  let temp = parseFloat(document.getElementById("temp").value);
  let unit = document.getElementById("unit").value;
  let result = document.getElementById("result");

  if (isNaN(temp)) {
    result.innerHTML = "Please enter a valid number!";
    return;
  }

  let c, f, k;

  if (unit === "celsius") {
    c = temp;
    f = (temp * 9/5) + 32;
    k = temp + 273.15;
  }

  if (unit === "fahrenheit") {
    f = temp;
    c = (temp - 32) * 5/9;
    k = c + 273.15;
  }

  if (unit === "kelvin") {
    k = temp;
    c = temp - 273.15;
    f = (c * 9/5) + 32;
  }

  result.innerHTML = `
    🌡️ <strong>Converted Values:</strong><br><br>
    Celsius: ${c.toFixed(2)} °C<br>
    Fahrenheit: ${f.toFixed(2)} °F<br>
    Kelvin: ${k.toFixed(2)} K
  `;
}
