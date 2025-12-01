function calculate() {
    const T0 = parseFloat(document.getElementById("T0").value);
    const Ta = parseFloat(document.getElementById("Ta").value);
    const k  = parseFloat(document.getElementById("k").value);
    const t  = parseFloat(document.getElementById("t").value);

    const Tt = Ta + (T0 - Ta) * Math.exp(-k * t);

    document.getElementById("result").style.display = "block";
    document.getElementById("result").innerText =
        "Suhu pada t = " + t + " menit adalah " + Tt.toFixed(2) + "°C";
}