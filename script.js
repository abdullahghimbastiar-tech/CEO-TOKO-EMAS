let keranjang = [];
let totalHarga = 0;

// ===== MENU MOBILE =====
function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}

// ===== MENU AKTIF =====
const menuLinks = document.querySelectorAll("#navMenu a");

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");

    // Tutup menu mobile setelah klik
    document.getElementById("navMenu").classList.remove("show");
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document
      .querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

function initMap() {
  const toko = { lat: -6.2, lng: 106.816666 };

  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 15,
    center: toko,
    mapTypeControl: false,
  });

  const marker = new google.maps.Marker({
    position: toko,
    map: map,
    title: "Toko Emas Nusantara",
    animation: google.maps.Animation.BOUNCE,
  });

  const infoWindow = new google.maps.InfoWindow({
    content: "<b>Toko Emas Nusantara</b><br>Jl. Raya Emas No.10",
  });

  marker.addListener("click", () => {
    infoWindow.open(map, marker);
  });
}
function initMap() {
  const lokasiToko = { lat: -6.2, lng: 106.816666 };

  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 15,
    center: lokasiToko,
    mapTypeControl: false,
  });

  const marker = new google.maps.Marker({
    position: lokasiToko,
    map: map,
    title: "Toko Emas Nusantara",
    animation: google.maps.Animation.DROP,
  });

  const infoWindow = new google.maps.InfoWindow({
    content: `
            <b>Toko Emas Nusantara</b><br>
            Jl. Raya Emas No.10<br>
            Jakarta
        `,
  });

  marker.addListener("click", () => {
    infoWindow.open(map, marker);
  });
}
<script>
  document.querySelectorAll('a[href^="#"]').forEach(anchor ={" "}
  {anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document
      .querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  })}
  );
</script>;
