document.addEventListener("DOMContentLoaded", function() {
    
    const tombolMode = document.getElementById("tombol-mode");
    const elemenBody = document.body;

    if (tombolMode) {
        tombolMode.addEventListener("click", function() {
            elemenBody.classList.toggle("dark-theme");
            if (elemenBody.classList.contains("dark-theme")) {
                tombolMode.innerHTML = `<i class="fa-regular fa-sun"></i> Mode Terang`;
            } else {
                tombolMode.innerHTML = `<i class="fa-regular fa-moon"></i> Mode Redup`;
            }
        });
    }

    const formKontak = document.getElementById("form-kontak-minimal");
    const toastSukses = document.getElementById("toast-sukses");

    if (formKontak) {
        formKontak.addEventListener("submit", function(event) {
            event.preventDefault();
            toastSukses.classList.remove("d-none");
            formKontak.reset();
            setTimeout(function() {
                toastSukses.classList.add("d-none");
            }, 6000);
        });
    }

});