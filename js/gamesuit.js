var p = prompt("Pilih: gajah, orang, semut");
var comp = Math.random();
if (comp < 0.34) comp = "gajah";
else if (comp >= 0.34 && comp < 0.67) comp = "orang";
else comp = "semut";

var hasil = "";
if (p === comp) hasil = "SERI!";
else if (p === "gajah") hasil = comp === "orang" ? "MENANG!" : "KALAH!";
else if (p === "orang") hasil = comp === "semut" ? "MENANG!" : "KALAH!";
else if (p === "semut") hasil = comp === "gajah" ? "MENANG!" : "KALAH!";

alert(`Kamu pilih: ${p}\nKomputer pilih: ${comp}\nHasil: ${hasil}`);
