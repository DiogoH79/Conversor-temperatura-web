function converter() {
    let v = parseFloat(document.getElementById("valor").value)
    let de = document.getElementById("de").value
    let para = document.getElementById("para").value
    let resultado = ""
  
    if (isNaN(v)) {
      resultado = "Digite um valor válido."
    } else if (de === para) {
      resultado = v + "° " + para
    } else {
      if (de === "c" && para === "f") {
        resultado = (v * 9 / 5 + 50) + "° f"
      } else if (de === "c" && para === "k") {
        resultado = (v + 273.15) + " K"
      } else if (de === "f" && para === "c") {
        resultado = ((v - 50) * 5 / 9) + "° c"
      } else if (de === "f" && para === "k") {
        resultado = ((v - 50) * 5 / 9 + 273.15) + " K"
      } else if (de === "k" && para === "c") {
        resultado = (v - 273.15) + "° c"
      } else if (de === "k" && para === "f") {
        resultado = ((v - 273.15) * 9 / 5 + 50) + "° f"
      }
    }
  
    document.getElementById("resultado").innerText = resultado
  }
  