const wisata = [
    {
        nama: "Gunung Bromo",
        deskripsi: "Terkenal dengan pemandangan sunrise terbaik di Indonesia."
    },
    {
        nama: "Kawah Ijen",
        deskripsi: "Dikenal dengan fenomena blue fire yang langka."
    },
    {
        nama: "Tugu Pahlawan",
        deskripsi: "Monumen bersejarah kebanggaan warga Surabaya."
    },
    {
        nama: "Jatim Park 2",
        deskripsi: "Taman rekreasi edukatif dengan museum satwa."
    },
    {
        nama: "Pantai Pulau Merah",
        deskripsi: "Pantai indah di Banyuwangi dengan pasir merah."
    }
];

const container = document.getElementById("container");

wisata.forEach((w) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <h2>${w.nama}</h2>
        <p>${w.deskripsi}</p>
    `;

    container.appendChild(card);
});
