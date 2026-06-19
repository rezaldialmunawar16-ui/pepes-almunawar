/* ==========================
   PESAN MENU WHATSAPP
========================== */

function pesanMenu(namaMenu){

    const nomor = "6283898784462";

    const pesan =
`Halo PEPES ALMUNAWAR,

Saya ingin memesan:

🍽️ ${namaMenu}

Mohon informasi lebih lanjut.

Terima kasih.`;

    const url =
    `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

    window.open(url, "_blank");
}

/* ==========================
   RESERVASI WHATSAPP
========================== */

const reservationForm =
document.getElementById("reservationForm");

if(reservationForm){

    reservationForm.addEventListener("submit", function(e){

        e.preventDefault();

        const nama =
        document.getElementById("nama").value;

        const orang =
        document.getElementById("orang").value;

        const tanggal =
        document.getElementById("tanggal").value;

        const waktu =
        document.getElementById("waktu").value;

        const catatan =
        document.getElementById("catatan").value;

        const pesan =
`Halo PEPES ALMUNAWAR,

Saya ingin melakukan reservasi meja.

👤 Nama : ${nama}

👥 Jumlah Orang : ${orang}

📅 Tanggal : ${tanggal}

🕒 Waktu : ${waktu}

📝 Catatan :
${catatan}

Mohon konfirmasi reservasi saya.

Terima kasih.`;

        const nomor = "6283898784462";

        const url =
        `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

        window.open(url, "_blank");

    });

}

/* ==========================
   NAVBAR SCROLL EFFECT
========================== */

window.addEventListener("scroll", () => {

    const header =
    document.querySelector("header");

    if(window.scrollY > 50){

        header.style.background =
        "rgba(0,0,0,0.95)";

        header.style.boxShadow =
        "0 5px 20px rgba(0,0,0,.5)";

    }else{

        header.style.background =
        "rgba(0,0,0,0.85)";

        header.style.boxShadow =
        "none";

    }

});

/* ==========================
   SCROLL ANIMATION
========================== */

const observer =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document
.querySelectorAll(
".menu-card, .feature-box, .gallery-container img, .contact-box"
)
.forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});

/* ==========================
   LOADING SCREEN
========================== */

window.addEventListener("load", ()=>{

    const loader =
    document.querySelector(".loader");

    if(loader){

        setTimeout(()=>{

            loader.style.opacity = "0";

            setTimeout(()=>{

                loader.style.display = "none";

            },500);

        },1200);

    }

});

/* ==========================
   BUTTON BACK TO TOP
========================== */

const topButton =
document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topBtn";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "30px";
topButton.style.right = "30px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.cursor = "pointer";
topButton.style.fontSize = "20px";
topButton.style.fontWeight = "bold";
topButton.style.background = "#d4af37";
topButton.style.color = "#000";
topButton.style.display = "none";
topButton.style.zIndex = "9999";

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 400){

        topButton.style.display = "block";

    }else{

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", ()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

/* ==========================
   WELCOME MESSAGE
========================== */

setTimeout(()=>{

    console.log(
    "Selamat datang di PEPES ALMUNAWAR"
    );

},1000);