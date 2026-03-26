function hitungBMI() {
    let berat = parseFloat(document.getElementById("berat").value);
    let tinggi = parseFloat(document.getElementById("tinggi").value);

    if (isNaN(berat) || isNaN(tinggi)) {
        alert("Masukkan data yang valid!");
        return;
    }

    tinggi = tinggi / 100;
    let bmi = berat / (tinggi * tinggi);
    bmi = bmi.toFixed(2);

    document.getElementById("hasil").innerText = bmi;

    let kategori = "";

    if (bmi < 18.5) kategori = "Kurus";
    else if (bmi < 25) kategori = "Normal";
    else if (bmi < 30) kategori = "Kelebihan berat badan";
    else kategori = "Obesitas";

    document.getElementById("kategori").innerText = "Kategori: " + kategori;

    document.getElementById("bar").style.width = (bmi * 3) + "%";
}

function resetForm() {
    document.getElementById("berat").value = "";
    document.getElementById("tinggi").value = "";
    document.getElementById("hasil").innerText = "0";
    document.getElementById("kategori").innerText = "Kategori: -";
    document.getElementById("bar").style.width = "0%";
}