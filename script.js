function converter() {
  let v = parseFloat(document.getElementById("valor").value);
  let de = document.getElementById("de").value;
  let para = document.getElementById("para").value;
  let resultado = "";

  if (isNaN(v)) {
    resultado = "Digite um valor válido.";
  } else if (de === para) {
    resultado = `${v.toFixed(2)}°`;
  } else {
    let valorConvertido;

    if (de === "c" && para === "f") {
      valorConvertido = v * 9 / 5 + 32;
      resultado = `${valorConvertido.toFixed(2)} °F`;
    } else if (de === "c" && para === "k") {
      valorConvertido = v + 273.15;
      resultado = `${valorConvertido.toFixed(2)} K`;
    } else if (de === "f" && para === "c") {
      valorConvertido = (v - 32) * 5 / 9;
      resultado = `${valorConvertido.toFixed(2)} °C`;
    } else if (de === "f" && para === "k") {
      valorConvertido = (v - 32) * 5 / 9 + 273.15;
      resultado = `${valorConvertido.toFixed(2)} K`;
    } else if (de === "k" && para === "c") {
      valorConvertido = v - 273.15;
      resultado = `${valorConvertido.toFixed(2)} °C`;
    } else if (de === "k" && para === "f") {
      valorConvertido = (v - 273.15) * 9 / 5 + 32;
      resultado = `${valorConvertido.toFixed(2)} °F`;
    }
  }

  document.getElementById("resultado").innerText = resultado;
}