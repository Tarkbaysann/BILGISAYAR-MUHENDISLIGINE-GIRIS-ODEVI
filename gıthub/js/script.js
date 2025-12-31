function mesajGonder() {
    let ad = document.getElementById("ad").value;
    let mesaj = document.getElementById("mesaj").value;

    if (ad === "" || mesaj === "") {
        alert("Lütfen tüm alanları doldurun");
        return false;
    }

    document.getElementById("sonuc").innerText =
        "Teşekkürler " + ad + ", mesajınız alınmıştır.";

    return false;
}
