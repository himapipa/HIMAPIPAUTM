// Initialize AOS
AOS.init({
    duration: 800,
    once: true
});

// Scroll Progress + Navbar
window.onscroll = function () {

    const winScroll =
        document.body.scrollTop ||
        document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrolled = (winScroll / height) * 100;

    document.getElementById("progress-bar").style.width =
        scrolled + "%";

    const nav = document.getElementById('navbar');
    const btt = document.getElementById('backToTop');

    if (winScroll > 50) {

        nav.classList.add('py-2', 'shadow-sm');
        nav.classList.remove('py-4');

        if (btt) {
            btt.classList.remove('opacity-0', 'translate-y-10');
            btt.classList.add('opacity-100', 'translate-y-0');
        }

    } else {

        nav.classList.remove('py-2', 'shadow-sm');
        nav.classList.add('py-4');

        if (btt) {
            btt.classList.add('opacity-0', 'translate-y-10');
            btt.classList.remove('opacity-100', 'translate-y-0');
        }
    }
};

// Back To Top
const backToTopButton = document.getElementById('backToTop');
if (backToTopButton) {
    backToTopButton.onclick = function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

};

// Premium Mobile Menu Logic (Smooth Slide & Fade Animation)
const menuBtn = document.getElementById('menuBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const sidebarPanel = document.getElementById('sidebarPanel');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

function openSidebar() {
    if (mobileMenu && sidebarPanel) {
        // Aktifkan backdrop overlay (fade in)
        mobileMenu.classList.remove('pointer-events-none', 'opacity-0');
        mobileMenu.classList.add('opacity-100');

        // Geser panel masuk ke layar (slide in dari kanan)
        sidebarPanel.classList.remove('translate-x-full');
        sidebarPanel.classList.add('translate-x-0');

        // Kunci scroll halaman belakang agar tidak bergeser saat sidebar dibuka
        document.body.style.overflow = 'hidden';
    }
}

function closeSidebar() {
    if (mobileMenu && sidebarPanel) {
        // Hilangkan backdrop overlay (fade out)
        mobileMenu.classList.remove('opacity-100');
        mobileMenu.classList.add('opacity-0', 'pointer-events-none');

        // Geser kembali panel ke kanan (slide out)
        sidebarPanel.classList.remove('translate-x-0');
        sidebarPanel.classList.add('translate-x-full');

        // Kembalikan scroll halaman belakang ke normal
        document.body.style.overflow = '';
    }
}

// Event Listener Tombol Buka & Tutup
if (menuBtn) menuBtn.addEventListener('click', openSidebar);
if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeSidebar);

// Tutup otomatis jika pengguna mengklik area buram (di luar panel menu)
if (mobileMenu) {
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) closeSidebar();
    });
}

// Tutup otomatis jika salah satu menu navigasi diklik
mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeSidebar);
});

// Overlay Toggle
function toggleOverlay(id) {

    const overlay = document.getElementById(id);

    const content =
        overlay.querySelector('.overlay-content');

    // TUTUP
    if (overlay.style.visibility === 'visible') {

        overlay.style.opacity = '0';
        overlay.style.visibility = 'hidden';

        content.style.transform = 'translateY(40px)';

    }

    // BUKA
    else {

        overlay.style.visibility = 'visible';

        setTimeout(() => {

            overlay.style.opacity = '1';

            content.style.transform = 'translateY(0)';

        }, 10);
    }
}

// Data pusat program kerja agar bisa diakses index.html dan see all proker.html
const prokerData = [
    {
        id: 1,
        divisi: 'keagamaan',
        judul: 'Buka Puasa Bersama & sharing hearing',
        deskripsi: 'Mellakukan kegiatan buka puasa bersama dan sharing hearing untuk mempererat tali silaturahmi.',
        foto: 'https://blogger.googleusercontent.com/img/a/AVvXsEjiLT9GTzSQ4EJRKHP8_fBI0ZaWr_mRXwZrchZgQryM3GBWmPzXJlRVvqXBfxJbL4dez3AgIqsOh1aCQjoSPhSubNuKrFbvTWuYqTm1wNugMKOpjL_LX-zPLLL7VvNuatSeZB6uy5_svvJbxHY4Hqmm3ES9TY5shg-jVGHV6gnjNtVbPPvc_8s6_e7fEsw',
        tahun: '2026',
        tim: 'Pengurus HIMAPIPA 2026'
    },
    {
        id: 2,
        divisi: 'kaderisasi',
        judul: 'pelantikan pengurus HIMAPIPA 2026',
        deskripsi: 'Pelantikan pengurus HIMAPIPA 2026 untuk periode 2026-2027 dengan penuh semangat dan harapan baru.',
        foto: 'https://blogger.googleusercontent.com/img/a/AVvXsEgukBsXPSuLdGQ9dbltbVR4bs6Ep1L70KxVIe557g4omDXEn1Nm2ek8qsVOi0HGXK4UDYFlZvkWRAfGiToeIpEPskIHonHWChdy_7IPWIeGu4z3fJ3nF4_f_cttHtToAE4FU5qdH2awzs2x0kFXUaFzebu5ykJYkVXJFNhkOnSpiUwIFlTws1_vHojlMxA',
        tahun: '2026',
        tim: 'Pengurus HIMAPIPA 2026'
    },
    {
        id: 3,
        divisi: 'kaderisasi',
        judul: 'LKMM',
        deskripsi: 'Latihan Keterampilan Manajemen Mahasiswa untuk membekali anggota dengan kemampuan organisasi dan kepemimpinan.',
        foto: 'https://blogger.googleusercontent.com/img/a/AVvXsEjxtOz7I90cLJQHN4_stayvnSZtos9MVU8hwWCczvqLnneUgU8W7H8OL8GBiBbUWUC0JdMV4ZKFfwes4RLcAS_vPcd1kA5AxWkZXH2oXxo8laXU9dVqTX40LgFKmVIE3sQUMaRhK_H3ZbVxEUSplEsqi0oLaweL04-iz1e4GWludBdsgH630RkjlT4qmjo',
        tahun: '2026',
        tim: 'Pengurus HIMAPIPA 2026'
    },
    {
        id: 4,
        divisi: 'ppa',
        judul: 'Cromoshom 10th',
        deskripsi: 'Olimpiade Science SMA Jawa-Bali.',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhFRFNseBd1hzBLWYGIvkk0_oAJ-g4kQPbcEcKbV_Xb98vsZndHjiB3GjqqMoogiiMcNgN-XItmcsjUqOLLoyC7Ms0uqUZ07-FFn3KKu4lETBg_JBwLMTGqPkoknu9Hmflm2djEtmIm8fTIK1-p2n5jO4_q_pwxLzwzOPbDCOxVX1SZxxBWERxahHpJ0H4/s320/2.png',
        tanggal: '2026',
        tim: 'Pengurus HIMAPIPA 2026 & Oprec'
    },
    {
        id: 5,
        divisi: 'kaderisasi',
        judul: 'Science Vol.2',
        deskripsi: 'Makrap bersama mahasiswa pendidikan IPA.',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhDh4lRB_dbmrJ91zUm898k3cYCN8jlhJd9-o2OC3MyxKNytbxQWCSrAI5H6yheJvBrakJ17eKBM-zlWMbY6S_bNoBd0f65lkkDuaYXibULdBnbyuKIXAPGuAYNpbMrCJDqrJTZzVxbJe2BtTBMtWXlcoWWw6DwTL1A7fIvEvh8Mc2ETubi5Z3ZeISEwUk/s320/1.png',
        tanggal: '2026',
        tim: 'Pengurus HIMAPIPA 2026'
    },
    {
        id: 6,
        divisi: 'pmb',
        judul: 'Science Education Mounth 14th ',
        deskripsi: 'Kompetisi ide kreatif untuk solusi pendidikan sains.',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrayiqsUiyL5S3oasrJ-3b8OZwt76i0k97sWrp2tc7nwFmgtP1rMcOfTPZK0uwgeifC64Uqv0b35x6qs-_GX2EcaQ-Xx9dOom-LMWoOcOvG5r40PEOHEoqJLBsTz0TZtykuaGcXZYAHljza3qLhsuwMCn448G6EVCJpwgTYykMIbDuPAsVSono-8cgHZE/s320/semdok.png',
        tanggal: '2026',
        tim: 'Pengurus HIMAPIPA 2026 & Oprec'
    },
    {
        id: 7,
        divisi: 'infokom',
        judul: 'Education Training Center',
        deskripsi: 'Webinar Pendidikan IPA.',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhCuftLAqkI_Ji7esy9vgRgp-uAEGoIi3mGg4P3py9RFnSBioFpeGjVBKR2Tt1j5j0XFDNkgsEF9pCIXp4tAg4Y_zGBwW5URIFDqiv2maC8lZoA_LovaFQQxA1JWSyh2_MGN7Ty606Qf-5mFYQ0VE7WyBNJaUT5U1AVAhbft7WgAHKYIbPyuvvf2M2zh9k/s320/etc.png',
        tanggal: '2026',
        tim: 'Pengurus HIMAPIPA 2026'
    },
    {
        id: 8,
        divisi: 'keagamaan',
        judul: 'santunan',
        deskripsi: 'Santunan anak yatim.',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhD0DNDTwaeg2sdbD1We4OzIhIlTECZrO2TjH3Wcofn4A7A69o7ZgsB5umt9Tg_TnIqx1o-kQ8avQehujnNfefYfuUK0KBZlB1x9rhh3KBJGJIHASdv8keFwyjLOlW2KcZP4LSxpHgXs4M1HuJsXOuVwfXRlHwKWZwH2vTc6SaSbglNBzd0tRGNIjqHlEM/s320/Desain%20Tanpa%20Judul.png',
        tanggal: '28 Februari 2024',
        tim: 'Pengurus HIMAPIPA 2026'
    },
];

const prokerColorMap = {
    'infokom': '#0ea5e9',
    'kaderisasi': '#00A6E7',
    'kewirausahaan': '#C0007A',
    'keagamaan': '#FACC15',
    'ppa': '#8B5CF6',
    'pmb': '#22C55E'
};

const prokerCategoryLabel = {
    'infokom': 'Infokom',
    'kaderisasi': 'Kaderisasi',
    'kewirausahaan': 'Kewirausahaan',
    'keagamaan': 'Keagamaan',
    'ppa': 'PPA',
    'pmb': 'PMB'
};

// Fungsi global pembuat komponen kartu PROKER (Terkunci & Rata)
function createProkerCardElement(proker, index) {
    const card = document.createElement('div');
    card.className = 'card-news bg-white rounded-2xl overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-lg hover:border-gray-200 cursor-pointer flex flex-col h-full';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', (index % 3) * 100);

    card.innerHTML = `
        <div class="relative w-full aspect-[4/5] shrink-0 overflow-hidden group bg-gray-50">
            
            <img src="${proker.foto}" class="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105">
            
            <div class="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <span class="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded inline-block bg-white/10 backdrop-blur-sm" style="color: ${prokerColorMap[proker.divisi]};">
                    ${prokerCategoryLabel[proker.divisi]}
                </span>
                <h4 class="text-base font-bold text-white mt-1.5 leading-tight line-clamp-2">
                    ${proker.judul}
                </h4>
            </div>
        </div>

        <div class="p-4 flex-1 flex flex-col justify-between bg-white">
            <p class="text-xs text-gray-600 mb-3 line-clamp-2">${proker.deskripsi}</p>
            <div class="space-y-1 text-[11px] text-gray-500 pt-2 border-t border-gray-50 mt-auto">
                <div class="flex items-center gap-2">
                    <i class="far fa-calendar-alt text-[10px]" style="color: ${prokerColorMap[proker.divisi]}"></i>
                    <span>${proker.tahun}</span>
                </div>
                <div class="flex items-center gap-2">
                    <i class="far fa-user text-[10px]" style="color: ${prokerColorMap[proker.divisi]}"></i>
                    <span>${proker.tim}</span>
                </div>
            </div>
        </div>
    `;
    return card;
}

// Inisialisasi otomatis hanya untuk Beranda (index.html)
document.addEventListener('DOMContentLoaded', function () {
    const prokerHomeContainer = document.getElementById('proker-home-container');

    // Hanya berjalan jika elemen ini ditemukan (Proteksi aman untuk file bph, infokom, dll)
    if (prokerHomeContainer) {
        prokerHomeContainer.innerHTML = '';

        // AMAN: Membuat salinan sementara, membaliknya (dari ID terbesar), lalu mengambil 3 teratas
        const latestProker = [...prokerData].reverse().slice(0, 3);

        latestProker.forEach((proker, index) => {
            const card = createProkerCardElement(proker, index);
            prokerHomeContainer.appendChild(card);
        });
    }
});

// ================================================================
// KODE AMAN: OTOMATISASI PRESTASI & FILTER URL SINKRON
// ================================================================

// Data Pusat Prestasi
const prestasiData = [
    {
        id: 1,
        kategori: 'akademik',
        judul: 'Edutalk Fair Competition x UNDIP 2026',
        deskripsi: 'Mendapatkan Bronze Medal Essay National Competition.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjEUYv0spJ8DFJ-73kFCULwIkBUAOBt0QXdYpRPv21pl-t4m_hFkd2VJ7GoMylD3nIb2_s0T4xvDkdYi6pDJ-ML1QbttSSzWWIOGKm-C0hWx3Oe9tA_JerSIPRLzC-MqTmiLPjX1zK1ufszBpSk28mkWjC3xECTl3FBfbm-IYwSzJ9_KBIhamZZHURJ1pM/s320/WhatsApp%20Image%202026-06-06%20at%2013.32.01.jpeg'
    },
    {
        id: 2,
        kategori: 'akademik',
        judul: 'Lomba Essay Tingkat Nasional 7',
        deskripsi: 'Mendapatkan Bronze Medal Lomba Essay Tingkat Nasional 7.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgFjzpcifzJXqfGJx6jZDkLJUckxyOmrgP_XsbHZS0ctI1TjzRMsK6td60NUtjpiyoRAqm5KvhcOmpvPFP2_dsiKFUdjJNZkC65MI_KU9MgtONr9euih7LulqZTGh_2kzPfBq92bWkXvANyW3G6hhlxUZ0SoflxeH55gFcO7SuruR0iqKrpZqmL7ziW5jI/s320/WhatsApp%20Image%202026-06-06%20at%2013.32.04.jpeg'
    },
    {
        id: 3,
        kategori: 'akademik',
        judul: 'Lomba Essay Tingkat Nasional 7',
        deskripsi: 'Mendapatkan Bronze Medal Lomba Essay Tingkat Nasional 7.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMP48pR-7brpsvlShPOkM89cChEzFz1FOsQvf2cGlqflNFPgazmq6WGp_GssFnNZsNnVnJPMgFgjJN2EFEihaVbCEirtSh1KItGoeKgNgeU1NEzibR-glPe9ABtlo6N1HB7vzmB6JJj3jlemXpd61NGjAwHZmBdRSbmOr7YU5KTUBGi3AlpZhyphenhyphenO46P2QA/s320/WhatsApp%20Image%202026-06-06%20at%2013.32.05.jpeg'
    },
    {
        id: 4,
        kategori: 'akademik',
        judul: 'Forum Indonesia Muda 2',
        deskripsi: 'Mendapatkan Bronze Medal Forum Indonesia Muda 2.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEirGPJk9RK0TJk6VkIMyxyzBvtqggfpQE4Vjpzq4q2N_F6SByMjOXv1yEVuAIaHmDG5vQahJi5bHU7b0sRgbdwvduAQPo0kLMJrjxkOKLQxPMR1AmIkCpcTAFYjIihOUtsYtfnpOSGBqmIxiWoQEoZDbpCjoZX4uV-2CklYXTvd5rUpvGY9j7LDPtOy2q0/s320/WhatsApp%20Image%202026-06-06%20at%2013.32.06.jpeg'
    },
    {
        id: 5,
        kategori: 'akademik',
        judul: 'Forum Indonesia Muda 2',
        deskripsi: 'Mendapatkan Bronze Medal Forum Indonesia Muda 2.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMP48pR-7brpsvlShPOkM89cChEzFz1FOsQvf2cGlqflNFPgazmq6WGp_GssFnNZsNnVnJPMgFgjJN2EFEihaVbCEirtSh1KItGoeKgNgeU1NEzibR-glPe9ABtlo6N1HB7vzmB6JJj3jlemXpd61NGjAwHZmBdRSbmOr7YU5KTUBGi3AlpZhyphenhyphenO46P2QA/s1040/WhatsApp%20Image%202026-06-06%20at%2013.32.05.jpeg'
    },
    {
        id: 6,
        kategori: 'akademik',
        judul: '2nd International Student Competition',
        deskripsi: 'Mendapatkan Bronze Medal 2nd International Student Competition.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgJFfgAMMFtenFhAJ6Yo9pHQKGqp6lQ3Qu33-l1sL7e7ZTPpAh4jLLbyLjbbu9N82khvDzBiDkMLNlDme-tszN9m_u_GPSoUW3bHd3c-6uUGyZAby12toSoLBr2_QnFSj1U52IxPuDP89Yna281gub-8FHYjw2sWDlopMzHsyyypTpzttzUcT1aSEvkQiM/s1055/WhatsApp%20Image%202026-06-06%20at%2013.32.07.jpeg'
    },
    {
        id: 7,
        kategori: 'akademik',
        judul: '2nd International Student Summit',
        deskripsi: 'Mendapatkan Bronze Medal 2nd International Student Summit.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEicBUMMfYaYII0rB5FnWvWwIFhIeT0GtIcy4HSIAHvY2R9n8pWIYv-dZPVyouyDc_uqvPA3MF1GreLfHnZYu8J71YDaoGCd39J_C-cci31zz4BnSVsEMYhmZPk873tAHPZljt7HcAaPJeO_qxfbTSQC8qPjsRgoeWw1rNd26a3xeBVZHhVPrI6k_8C-ImY/s1055/WhatsApp%20Image%202026-06-06%20at%2013.32.071.jpeg'
    },
    {
        id: 8,
        kategori: 'akademik',
        judul: '2nd International Student Competition',
        deskripsi: 'Mendapatkan Silver Medal 2nd International Student Competition.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgSDAb7qq23TA5VBuNYtgDWMqAU_t3vQfEz4IWXMKOI94wnD-Ig8rAZ95VgN84lKinstPCgIpLBl2DySgPhQ3FtdbT9NxcHzu6Z3BifK0yYc7XqRjQaXg056X2CO4nTHm4I4DIMbSAQ7ZIor01gVL8F0bTGOaKNW8zJqbubGW_oUTuHFDu2dNZ-5tn4Nrg/s1055/WhatsApp%20Image%202026-06-06%20at%2013.32.072.jpeg    '
    },
    {
        id: 9,
        kategori: 'akademik',
        judul: 'Lomba Essay Futura Innovation Hub x UIN Sunan Gunung Djati',
        deskripsi: 'Mendapatkan Honorobel Medal Bidang Gizi dan Kesehatan.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjd5zi0t0jRNBtAg9_6rXuDAlc7diHPIGAId1opN3q9bg3zJCl-2Utw69aID3g5mgX89auPnMCo5nKU348N5E3ycQyaRihLwtaeu11WPBm-COA1mReF1ZheaCqABCdDe4LN86SX82MPEMBIQS8Wq1uQaQ6IcjJEHYTTbzLqxRdEEq9vDa2sVM_AO4zPu7w/s1280/WhatsApp%20Image%202026-06-06%20at%2013.32.08.jpeg'
    },
    {
        id: 10,
        kategori: 'akademik',
        judul: 'Pilmapres kategori Pratama',
        deskripsi: 'Juara 2 Pilmapres kategori Pratama Tingkat Fakultas Keguruan dan Ilmu Pendidikan.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhfXLa29sMuhwHFyFYGjQJtd5le1IHvX-ERlU8lfLtCw_HKpujnFHB0UgF3Vhes8A7o3ZbmBSYyPEmR69deKK9flEnMg-Ay97-mNUERUxt9Muz1_A_wbZjtqPwVcoVEg_DbabRdrM-r1LZ0sIbrWQOL_-lp2aDGN45RivDnq5tEY2f048LrXOHwkYa6kNs/s1600/WhatsApp%20Image%202026-06-06%20at%2013.32.081.jpeg'
    },
    {
        id: 11,
        kategori: 'akademik',
        judul: 'Pilmapres kategori Pratama',
        deskripsi: 'Juara 3 Pilmapres kategori Pratama Tingkat Fakultas Keguruan dan Ilmu Pendidikan.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjLo69EiT2Ppfb1zTEaCzdSYzp6lBXz3nJ3_PhXVDzzvI25XvUnaic5NOvNDKtMvmwmRhcQiakvT-2K5Sjg_xpvzKitrvWmR_BiiTyV-TFpwbPZXnxh_ptmSYtgklqNy9MO_1TReQ5bq7Wt8XE50LzjUwSdZRxfYXBHFRaxcgoV8cBAd6eKiI6tD4jpq_o/s1600/WhatsApp%20Image%202026-06-06%20at%2013.32.09.jpeg'
    },
    {
        id: 12,
        kategori: 'akademik',
        judul: 'Pilmapres kategori Pratama',
        deskripsi: 'Juara 1 Pilmapres kategori Pratama Tingkat Fakultas Keguruan dan Ilmu Pendidikan.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjZOG6xwSwaEEKqK4ZZFt4UHneSRw0zBi-P7MZuMIh4eYH4fWNBEe96NKyXYZCmuzlUibIGBbNz5-4b8DjUtpynfHkboHMxb8aV6iFImWuyJ9aFSaBIwZ84rpBTabSniuxEw9zx_x6aqXVsH0jXEPZWvzkYdCbhUVjn5ZpHHhRh0vTMZ9c2LuBM61IuH_U/s1040/WhatsApp%20Image%202026-06-06%20at%2013.32.091.jpeg'
    },
    {
        id: 13,
        kategori: 'akademik',
        judul: 'Lomba Essay Tingkat Nasional 7',
        deskripsi: 'Lolos Pilmapres Perwakilan Tingkat Provinsi Mewakili Univerrsitas Trunodjoyo Madura.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEimHQOvpPsIfSakoSBqOeVFjYAJD-8qsrKogF-F-vBpQhT8UIUfdxxhpVomQzXqepedsmzXVlyMXaxqyfuZLr2EE69jIoQQaJvR2waQOwCXxuuu9zm0rp2NdguaeR1O1oAQygLFm8TaQURhxt3RMWio7pFdT_L7JxvYy_k4L0aSr-ouFP5KTPc5KoGjpQg/s1040/WhatsApp%20Image%202026-06-06%20at%2013.32.092.jpeg'
    },
    {
        id: 14,
        kategori: 'akademik',
        judul: 'Asistensi Mengajar Internasional 2026',
        deskripsi: 'Lolos Asistensi Mengajar Internasional 2026.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjpWXQcS4mU8NytxdI0a803gsMRe6j1pgV2gpcRG38wq1NDso0RCUew4DVLSYzZIlVbRYFxISopd2rHpfestGLnpyc1da87jyckb7bycfgYEU4nAkyVwzPaek1KI5XpF22lcoYuPyFviPlh-5hG4kJJEEFH6-TLWxBIqonlvSDKsAvnWoMY4PuFAvZ4Mvg/s1280/WhatsApp%20Image%202026-06-06%20at%2013.32.11.jpeg'
    },
    {
        id: 15,
        kategori: 'akademik',
        judul: 'Asistensi Mengajar Internasional 2026',
        deskripsi: 'Lolos Asistensi Mengajar Internasional 2026.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-YTbPSiCDmmLNTWXICdfP1hJkAfpTkd1g90ck0MaOjsQLANudJlHA-w2ZhGhi8Kz0VmpT316rDyaUXVYUp-qdXBNhcKRoqV5jg8tDm5obDp7klQo8nq-mSxwb6EdUNqHFx5nO-xKfU6iZmuAG7kNzvY64ylXmYIQYTkxcPg8XToeB1hyfNc3jAwxNmt4/s1280/WhatsApp%20Image%202026-06-06%20at%2013.32.113.jpeg'
    },
    {
        id: 16,
        kategori: 'akademik',
        judul: 'International Canvas Business Competition',
        deskripsi: 'Top 6 Interrnational Canvas Business Competition.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi5jxK0ydz7jFJj8UnLT6WI3q-3lgjiqqNw4rXLnL4N_G6bV2WCyauDC5PD4xkraX061AgVpmRpEAwkacYiKoHZkwLhmu8Cmxwd37Y-TYjFNxDCWq3K9dwlcdDupVT8nTqvuLOiqnXOeSiBqZXnKUjWcW_hbZSSIoiWLpI277WdC2OcyJN2NgiVpSTlqNI/s1280/WhatsApp%20Image%202026-06-06%20at%2013.32.122.jpeg'
    },
    {
        id: 17,
        kategori: 'akademik',
        judul: 'ONMIPA Bidang Kimia Tingkat Nasional',
        deskripsi: 'Lolos ONMIPA Bidang Kimia Tingkat Nasional Mewakili Universitas Trunodjoyo Madura 2026.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtoxSl6pW4tbg68dGW706K7FjxlZV-Un6n06Xkxd8599N0nusYbclYFmLxMoUJSrjkbMbgj8ANlkfDoPNaSum4dBpiD3fafnuguOF1rOzejP10HmCcvdf976OmUUQZyvY2Q0wWXAYbbtU-uIsAyEUkcLIuIvwVkDt834oRlicfGRbJbqOF4DFJPWiQb8E/s1280/WhatsApp%20Image%202026-06-06%20at%2013.32.13.jpeg'
    },
    {
        id: 18,
        kategori: 'akademik',
        judul: 'Inspiring Lecturer Program',
        deskripsi: 'Terpilihnya Dalam Inspiring Lecturer Program (ILP) Paragon Tahun 2026.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/a/AVvXsEhoiud9ksmJJubBhNvKE5_x5GBz8p2TSAiApum6fATUuJQkKTj15Ghhbd5Zfo9Jy8K3saFmnG9mcQRViplQTh2-DvcBi00OM_F615bGCGQzPF5mEWa81VHHPdL-gJ9kl9bkSafLY9s8ZQ6sl4ccMEX4sExgpsgfQXauUBxfREbNXQqJF-ogfwfz468w0ks'
    },
    {
        id: 19,
        kategori: 'akademik',
        judul: 'Gelar Doktor',
        deskripsi: 'selamat atas gelar Doktor yang telah diraih oleh Ibu Dr. Wiwin Puspita Hadi, S. Si., M. Pd.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhEYTUgb7zud2HhhqzidpuNEJSQQsTXW3MYzpl9-ufm5h41B6ndLF31Sz96T5p9tuK1j0J9o9tNSl76R0N8xLGF98qYqiAErwXp2f0-aKNN817DHMbtzYi14aFUH7vRNw_qzB7a7SQRh34XLbYnXKJyfmDphzIl_Bz4LEZw-k9JmFgCdUvNBd_pHrtZrXk/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.07.jpeg'
    },
    {
        id: 20,
        kategori: 'akademik',
        judul: 'Koorprodi S2 Pendidikan IPA',
        deskripsi: 'Terpilihnya sebagai Koorprodi S2 Pendidikan IPA.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiis2ia2k8Q9w8I7xal2Xpu-QPntvtGyrSsMeejFa-G4-QoL0AzlvEEEoIK0_xXyrB3pzBkvAlVkytdvtLkdHQnF_71jwhyphenhyphenqu4A7SgIMQyIQfmafJPpfKNf2-gvFvSwZKUb0-X2QrD9Deyn5B9gRElD8VjqSpwNXLUm_VvHswB9h-vwMYih22pnMxsqLlE/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.07%20(1).jpeg'
    },
    {
        id: 21,
        kategori: 'akademik',
        judul: 'WORLD INNOVATION FOR SUSTAINABILITY ESSAY COMPETITION',
        deskripsi: 'Gold medal di WORLD INNOVATION FOR SUSTAINABILITY ESSAY COMPETITION.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhSJiF9qgvel7jUMZ8npD9X-10uQzHPPHLvoD07pSIFWgemwOj8HKCXflcfCa6qUaxtkxWwcmMh_y-3_hb28abblKCK3YolCR87E2yQGB76jPweXHF7_0EYmE5PMspEm2jXP8HRgKBu7_MYJnQ8PaW8f1x3pecxBDBts0SpeNFpyaIK2j1Kd6GseZ7YK_w/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.07%20(2).jpeg'
    },
    {
        id: 22,
        kategori: 'akademik',
        judul: 'PEKAN ILMIAH NUSANTARA 2',
        deskripsi: 'Juara umum PEKAN ILMIAH NUSANTARA 2.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjTH071rlBE8hXewuHjLWnBak3p_c8ykHk9iICmUbeImYPZhqZXJP1HP6FMdpWIgqoSWgVVtyvHeUgflfCdwlI7meH0HOX3KIFGkFnJaoG_vv8yuETHKvrN6ZucFjUtEWpSKg_9eML3IXIiQ196ryGtzMYtFwlqrbR-T53bzt7Ynl3wlsB5ti65sYxd458/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.08.jpeg'
    },
    {
        id: 23,
        kategori: 'akademik',
        judul: 'PEKAN ILMIAH NUSANTARA 2',
        deskripsi: 'Silver medal PEKAN ILMIAH NUSANTARA 2.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-z7E_qQx8tDN1lyo5y6w2zp6Xi-w03UnTb3pXd9ARxIy6AYX1maGT6MU9Boz9sugsXdnhw2xJSjpfQCNo3zghe7QhYNoryyQNB4uuRmtUwkKDdkallrL4a7Q1IkmI_Nm8nYw07u21QDl8PFvhyRe0YCN97GaC2yf-06cGg80rirOH_mkUH9da8cMO0mw/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.09%20(1).jpeg'
    },
    {
        id: 24,
        kategori: 'akademik',
        judul: 'PEKAN ILMIAH NUSANTARA 2',
        deskripsi: 'Bronze medal PEKAN ILMIAH NUSANTARA 2.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_jJJUNLIRe69neUqYpRsu7TzCObnkFhMwUVF7wbDu_sAPjW0L0YxjmMeaNBj4s6qndJgnoAiVFleOoeftuHO6SaDdFoYMfBkoGapEzHLsFgFck3OwNbodAyEQ-WsFcY9rWcNGrzQk7qwCIamB1IFjt_vtgQEQCmFVoOREJDjKQUIy0KVcd5WAvhqXrFU/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.09%20(2).jpeg'
    },
    {
        id: 25,
        kategori: 'akademik',
        judul: 'JOGJA ESSAY COMPETITION',
        deskripsi: 'Bronze & silver medal JOGJA ESSAY COMPETITION.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhLe3Yf9FMmDZYGorlWgWU-lXi-7EMiGU3w5q_2rtqBP0Uiksni4U6DDGh5gpoNrbxGpDbYAmjnRPiu6o495Lhb7U7E3svI3khUVMG4V1kZLfDw-R1FEETs10c9DrQr3Xaf493OXxHDWSFDeZ6RrY38-kLlzK1OjRYgaJH4z8D5TNYGaydq4V4bgjfTZlU/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.09%20(3).jpeg'
    },
    {
        id: 26,
        kategori: 'akademik',
        judul: 'SAYEMBARA KARYA ESSAY NASIONAL 2026',
        deskripsi: 'Juara umum SAYEMBARA KARYA ESSAY NASIONAL 2026.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhsHJHKRtwFSaXu0xoSafwY2AMONaerYsG-acC0hBJ9cTekN9TBLwiLAybBrO6Dg7WGy1fLiAZIIJw4XoUmFqq8qmmxdckg92vjTA166lrvqg1ZnKK0_JmJvK7V-8cOUSh9vT6_g-l-NQ62Gn11Bz88bCRkQlbl4DPfFxUQLOsINQXmr0TBVWuRojS3Jsc/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.09.jpeg'
    },
    {
        id: 27,
        kategori: 'akademik',
        judul: 'JOGJA ESSAY COMPETITION',
        deskripsi: 'Bronze medal JOGJA ESSAY COMPETITION.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjA5ddBtkqGr1acIqo8jeI0VgdbW94qgjUL3WqiF-6BCbkJ7xOCLUnS3Ztkfrm1PBzlk-_yZMVvq3ZwodH7KKnk9oOazInSs_ARP642qennczPIEUTqLXpNW-igqopoz_FN_Gia39xXj5fQoaMJ5t3kZTjI23kRf-2Q9LMW3OnQSwYhUhDQdjArSE6Q9sU/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.10%20(1).jpeg'
    },
    {
        id: 28,
        kategori: 'akademik',
        judul: 'INTERNATIONAL FUTURE LEADERS COMPETITION',
        deskripsi: 'Bronze medal INTERNATIONAL FUTURE LEADERS COMPETITION.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhzKopLNU6hGS7PVjKX84Mv56yfgPmO3UjBlf74o71uh6i-ztD1VJs-JqZGOtcA9FtLSJjp24Ctp-BqAx0JFs698XoQYSgVx0xi5WNGsQ-AgZCSgfmhQUGls0l6cvUqgDkj1adskyiTkcCWb08U5nDTdi9hkGediyvNmj0EqKzZ7hyO0JHOB5mSxy1MpM0/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.10%20(2).jpeg'
    },
    {
        id: 29,
        kategori: 'akademik',
        judul: 'TOBA ESSAY COMPETITION',
        deskripsi: 'Juara 3 & gold medal TOBA ESSAY COMPETITION.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjTsmTkWtWpLjEXgVYHBTUlJoVPeVqFyjBYC15p3iyxbTJJw4LeJvlZ7lx6nyqkvOrzKEiRW0lKU0iSFZcSTrE9GNvqOwhM4FvAVjcxAtIcbndAoS6PLdaY992-4fyClV_iNpgWZuNwYO00LV_tnrAhHBXBkIf6GDijxesGc_vI4hruPss7e9hmEIrxFrA/s1600/WhatsApp%20Image%202026-11-29%20at%2014.17.10%20(3).jpeg'
    },
    {
        id: 30,
        kategori: 'akademik',
        judul: 'JOGJA ESSAY COMPETITION',
        deskripsi: 'Bronze medal JOGJA ESSAY COMPETITION.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi5hvLKU6ORXM9YDnWYy2cj6z0He43Wz2DQ8v7alGH7E5qejznGTwK_TktZeBUut5aPiz0uI1kfgv4Leky2Y8uVqtL3cqPnfLxHXkv1x_n1gz2l_jtDv8BGQLVwqOeWImQNOAs1mfTnGgAra0q3OCUZ7PFikHChPPjeKaLNnBnFGchHiGMMOkCqu2vbSDM/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.10.jpeg'
    },
    {
        id: 31,
        kategori: 'akademik',
        judul: 'NATIONAL EMPOWERMENT INNOVATION, RESEARCH AND ART 3',
        deskripsi: 'Gold medal & best poster NATIONAL EMPOWERMENT INNOVATION, RESEARCH AND ART 3.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtXpSSyZ3aqlxxKSUWa1HAQUBcRTw1OfP6cWIj2DyOqD1QlS67npgEOlXqHrLc6mtMOCV74hipSV795JXT5z6MCHOirVq3qnEsm3XiDnvkCOJi2jn_r212TodeqynPW9SoS47G1KmPyotrMLmIJVSsFFHdbpKTjhwIAdpfhpaek7yMbE9wjHM0PkHogYA/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.11%20(1).jpeg'
    },
    {
        id: 32,
        kategori: 'akademik',
        judul: 'NATIONAL ESSAY COMPETITION 3',
        deskripsi: 'Bronze medal, Silver medal, & Favorite paper NATIONAL ESSAY COMPETITION 3.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi2zzn-SVSEF4D8pFpJ3X5e3O1yMEu8r0Bl8LpOJKAIjgCosiFBjF820ArLsMMsRf9ixhQgSPZFB92yWbe4hVyI7IUQ8PLqZeKXJS0Uj6oXDSpbzItSYkq86WZ-hez4k6f3vRMB6XiYluYtoX6YvHhqbwlqFQ2p9kkitkBxFKMeToxKwjRbgtc8hkBaVQY/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.11%20(2).jpeg'
    },
    {
        id: 33,
        kategori: 'akademik',
        judul: 'INTERNATIONAL STEM PROJECT COMPETITION',
        deskripsi: 'Juara 1 INTERNATIONAL STEM PROJECT COMPETITION.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgNnou6pyE0DZNf8L8XkUrQup4PbxrZT4G6q5x68br9FhCs11XwwCc1ls0vey6RSUwVbB0nQVAf5gm91eX6QEgEReRNxts22PAhaXrPEyzaLC7uKeOQMdKn_FBEPRWr66huE5sFRDD4M0pLSYFYA4uO-iVaENknhu_RyfIcvUTOjZrEmdfjU7DP9wOskBU/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.11%20(3).jpeg'
    },
    {
        id: 34,
        kategori: 'akademik',
        judul: 'IDEA FESTIVAL 6',
        deskripsi: 'Bronze medal IDEA FESTIVAL 6.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhx59E7n7PoofXQzyp2lfU2-6Lk3VTCkL4_piynqxWCsTdYrLyJaMkdxs5V-EpxWz5jzHaqNi4vP7jEjYgWBH8U20XwldQs-zl-QJUpQalCaLqrHx8UhIkwmNZKJ6xH4U65dbHwtsKURL8g1mKJpnIokxQeGD1rlWE5dOEQbpe4JcephIXS4DjxcsgFUIw/s1600/WhatsApp%20Image%202026-11-29%20at%2014.17.11%20(4).jpeg'
    },
    {
        id: 35,
        kategori: 'akademik',
        judul: 'SUSTAINABLE EDUCATION 2026',
        deskripsi: 'Silver medal SUSTAINABLE EDUCATION 2026.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhWr1Sy6ok5phiI_nnCvuAAtW1kycp7V_WRky5dWCHVE5dYvQqTQ_1E5XmiY4c99zEzhjbqMzdSUzjezsEwoaLU5_xp9d5I_h2HB3B3faL8T8YJJMNDLwZ1RGYAIcZDAtQnim-lyVSLqK9fuo9xEYzVm3bBiPjmAcOds7qeU2KUgg4SmNViGNMj5geKVaU/s1040/WhatsApp%20Image%202026-11-29%20at%2014.17.11.jpeg'
    },
    {
        id: 36,
        kategori: 'akademik',
        judul: 'FORUM INDONESIA MUDA 3',
        deskripsi: 'Silver medal FORUM INDONESIA MUDA 3.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjQeYVYs2wfWEHyYdrFotn-fx2TYlL7-AQHlCfvetPS5fAhEF_v6myETacF2Cj7ms-_5f8hUjn7NInQ5VyA2JCJushtshtkxluZ-L9SV0HLwaWyGd6yI7ms42xfPgvSEXxlmL46Zlce_T64SJLhq9y_HPD22xZXIcaTirR496_rPdJ110vVkEnqUFNLFTI/s1600/WhatsApp%20Image%202026-11-29%20at%2014.17.12%20(1).jpeg'
    },
    {
        id: 37,
        kategori: 'akademik',
        judul: 'AJANG FESTIVAL TALENTA PENDIDIKAN INDONESIA',
        deskripsi: 'JUARA 1 MEDIA DIGITAL AJANG FESTIVAL TALENTA PENDIDIKAN INDONESIA.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEguOT0c4apm0QE_BNs0uCrZNDpcvKaIey31uS9ax0sdxjpTRVnWBkwvJQAtPXinnvvgxUoGF9DKAOVDE2xvZ-cs7KL9QGvDSN0-0KGuu7Bg8AklbOUukSI2RX7AJll9S8hZu3FAx640vnoqcwYbpa8eKClR86uR6_6lscAfF7jM5BtS9bDjv9p7xUY_rcE/s1599/WhatsApp%20Image%202026-11-29%20at%2014.17.12%20(2).jpeg'
    },
    {
        id: 38,
        kategori: 'akademik',
        judul: 'FORUM INDONESIA MUDA 3',
        deskripsi: 'Bronze medal & Favorite poster FORUM INDONESIA MUDA 3.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEivDmnp49xyb6VZCiWZfHeW_rfVS9cqu5HP8IJpNEIkITeb3Njm-eQGDlZuVNbM8D8Q4zdaS2h_iFWiEcCzBExIvKrzrjKa7IXiqLwsZY1rVts368WEarcj3F5kcA76XgduskUh-8NhvEKSUj9SzseKd_M8J65b7OuUb0hVKRSTl9Q0C_HVTLnEGmYkvj8/s1600/WhatsApp%20Image%202026-11-29%20at%2014.17.12.jpeg'
    },
    {
        id: 39,
        kategori: 'akademik',
        judul: 'Penghargaan ORMAWA',
        deskripsi: 'ORMAWA FKIP TERBAIK 2026.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgzho6tp2bbI3BMnffNHQIZNCA6W6wFhDonEQgWESRnXS7UtcVf9eJqM2YWIjDSssLeInFwkanfZNXErLxnn0MTcu30sq8jKwzQ5iIxD5nHE0wsCoH2EaRwH176tS2nTYSjtye-5Jfam5PUMQ7iSjHnEyP93l7VaeK3_k67VX4dMMqtdVvbi5nU_odZ230/s1599/WhatsApp%20Image%202026-11-29%20at%2014.17.14%20(1).jpeg'
    },
    {
        id: 40,
        kategori: 'akademik',
        judul: 'AJANG KREASI BUDAYA NASIONAL',
        deskripsi: 'JUARA 2 LOMBA BUSINESS MODEL CANVAS AJANG KREASI BUDAYA NASIONAL.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiIrgkI3cmw_IhddHUxPrOga6Jbq6BUVr2fAAtCcYnCCmAndnbDtKS-PE9RTbgQfLc_FXvnm-Lx0JIdd2jSOeBHMiPpvEqvMXzDgBYoiAuHOFHbdYGr4C255_gPXrFS-8jxKpqy-JZ9Ve6_ImaV76dFlcdBhVr1alcjL4hPXTfz9Z7uvF7WlmDSKB9gPY8/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.14.jpeg'
    },
    {
        id: 41,
        kategori: 'akademik',
        judul: 'Penganugerahan potre UTM',
        deskripsi: 'WAKIL 1 POTRE DUTA KAMPUS UNIVERSITAS TRUNODJOYO MADURA 2026-2027.',
        tanggal: '2026',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjpojZIzyRPw2AQOFj3k7ty00OuGWHtFkqE0cB1iNhRgO7wAQJ_WOhB5pw0vjsMGfPhZNDM78JIRInPFllEf9dYCExjm97ufmekhcGx14pmDZBTwwiBBRzS3KrujpysZ21cbqiD8Aluox964way0N8x-aC3iBHzOPggG39vWGXPIhUTrrFzNjeeD7N1QEE/s1280/WhatsApp%20Image%202026-11-29%20at%2014.17.15.jpeg'
    },

    {
        id: 42,
        kategori: 'nonakademik',
        judul: 'NIGHT PARTY ENGLISH WEEK UKM-F EXCELLENT 2026',
        deskripsi: 'JUARA 1 BEST SUPPORTER NIGHT PARTY ENGLISH WEEK UKM-F EXCELLENT 2026.',
        tanggal: '15 Agustus 2025',
        tim: 'Tim Olahraga HIMAPIPA',
        foto: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhRG2kXzudqggUgrN_y-Sa-wRtxVfYj11e1KKXumGKRflvdssnVaBvc-6WXfOE9FAgZgQWLmIW9EdgBoKUaZufYeBhTIMdzNVm7t-Pv76GeCRZmdtglIYurP8iCgUPRzLeovRrbx8Yw_dCNFeeAMsuyoUyKKQJng1jkn77a90uQfxmFps9n-o7QlbjoAx0/s1599/WhatsApp%20Image%202026-11-29%20at%2014.17.14%20(2).jpeg'
    }
    // {
    //     id: 42,
    //     kategori: 'nonakademik',
    //     judul: 'Juara 1 Futsal Antar Jurusan',
    //     deskripsi: 'Memenangkan turnamen futsal tahunan tingkat fakultas dengan rekor tak terkalahkan.',
    //     tanggal: '15 Agustus 2025',
    //     tim: 'Tim Olahraga HIMAPIPA',
    //     foto: 'https://via.placeholder.com/400x280/3b82f6/ffffff?text=Futsal+Juara'
    // }
];
// Fungsi render kartu prestasi
// Fungsi render kartu PRESTASI (Format Kembar dengan Proker)
function renderPrestasi(filterValue) {
    const container = document.getElementById('prestasi-container');
    if (!container) return;

    container.innerHTML = '';

    let filtered = prestasiData;
    if (filterValue !== 'semua') {
        filtered = prestasiData.filter(p => p.kategori === filterValue);
    }

    filtered.forEach((prestasi, index) => {
        const isAkademik = prestasi.kategori === 'akademik';
        const icon = isAkademik ? '<i class="fas fa-graduation-cap"></i>' : '<i class="fas fa-trophy"></i>';
        const color = isAkademik ? '#EAB308' : '#3B82F6';
        const label = isAkademik ? 'Akademik' : 'Non-Akademik';

        const card = document.createElement('div');
        card.className = 'bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group flex flex-col h-full';
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', (index % 3) * 100);

        card.innerHTML = `
            <div class="relative w-full aspect-[4/5] shrink-0 overflow-hidden group bg-gray-50">
                <img src="${prestasi.foto}" class="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105">
                
                <div class="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                    <span class="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded inline-block bg-white/10 backdrop-blur-sm" style="color: ${color};">
                        ${icon} ${label}
                    </span>
                    <h4 class="text-base font-bold text-white mt-1.5 leading-tight line-clamp-2">
                        ${prestasi.judul}
                    </h4>
                </div>
            </div>
            
            <div class="p-4 flex-1 flex flex-col justify-between bg-white">
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">${prestasi.deskripsi}</p>
                <div class="space-y-1 text-[11px] text-gray-500 pt-2 border-t border-gray-50 mt-auto">
                    <div class="flex items-center gap-2">
                        <i class="far fa-calendar-alt text-[10px]" style="color: ${color}"></i>
                        <span>${prestasi.tanggal}</span>
                    </div>                    
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}
// Inisialisasi Fitur di Halaman See All Prestasi
document.addEventListener('DOMContentLoaded', function () {
    const prestasiContainer = document.getElementById('prestasi-container');

    if (prestasiContainer) {
        // 1. Baca parameter dari URL (misal: ?filter=akademik)
        const urlParams = new URLSearchParams(window.location.search);
        let currentFilter = urlParams.get('filter') || 'semua'; // Default 'semua' jika tidak ada param

        // 2. Render data sesuai filter dari URL
        renderPrestasi(currentFilter);

        // 3. Atur status tombol filter agar menyala sesuai parameter
        const filterButtons = document.querySelectorAll('.filter-prestasi-btn');

        function updateButtonUI(activeFilter) {
            filterButtons.forEach(btn => {
                if (btn.dataset.filter === activeFilter) {
                    btn.classList.add('bg-primary', 'text-white', 'border-primary');
                    btn.classList.remove('border-gray-200', 'text-gray-500', 'hover:bg-gray-50');
                } else {
                    btn.classList.remove('bg-primary', 'text-white', 'border-primary');
                    btn.classList.add('border-gray-200', 'text-gray-500', 'hover:bg-gray-50');
                }
            });
        }

        updateButtonUI(currentFilter);

        // 4. Tambahkan event klik manual pada tombol-tombol tersebut
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function () {
                const selectedFilter = this.dataset.filter;
                updateButtonUI(selectedFilter);
                renderPrestasi(selectedFilter);

                // Ubah URL di atas secara diam-diam tanpa reload halaman (UX halus)
                const newUrl = new URL(window.location);
                newUrl.searchParams.set('filter', selectedFilter);
                window.history.pushState({}, '', newUrl);

                if (typeof AOS !== 'undefined') AOS.refresh();
            });
        });
    }
});

// ================================================================
// KODE AMAN: OTOMATISASI STATISTIK PRESTASI DI BERANDA
// ================================================================
document.addEventListener('DOMContentLoaded', function () {
    // Tangkap elemen HTML berdasarkan ID
    const statAkademikEl = document.getElementById('stat-akademik');
    const statNonAkademikEl = document.getElementById('stat-nonakademik');

    // Pastikan script hanya berjalan jika elemen tersebut ada (di index.html)
    if (statAkademikEl && statNonAkademikEl) {
        // Hitung total masing-masing kategori dari prestasiData
        const totalAkademik = prestasiData.filter(p => p.kategori === 'akademik').length;
        const totalNonAkademik = prestasiData.filter(p => p.kategori === 'nonakademik').length;

        // Animasi angka berjalan (Counter Animation) opsional tapi bikin web makin keren
        animateValue(statAkademikEl, 0, totalAkademik, 1500);
        animateValue(statNonAkademikEl, 0, totalNonAkademik, 1500);
    }
});

// Fungsi untuk membuat animasi angka berjalan dari 0 ke target
function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        // Menghitung angka saat ini
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}