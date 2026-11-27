/* ================================================================= *
   DATABASE KATA-KATA ROMANTIS & PESAN KHUSUS UNTUK AMINAH
 * ================================================================= */

const categoriesData = [
    { id: "kata-romantis", name: "Kata-Kata Romantis" },
    { id: "ungkapan-cinta", name: "Ungkapan Cinta" },
    { id: "tentang-rindu", name: "Tentang Rindu" },
    { id: "puisi-aminah", name: "Puisi Untuk Aminah" },
    { id: "kata-manis", name: "Kata-Kata Manis" },
    { id: "pesan-tidur", name: "Pesan Sebelum Tidur" },
    { id: "janji-setia", name: "Janji & Kesetiaan" },
    { id: "penyemangat", name: "Kata Penyemangat" }
];

const quotesDatabase = [
    // --- 1. KATA-KATA ROMANTIS (10 item) ---
    { id: 1, category: "kata-romantis", text: "Aminah, senyummu adalah pagi terbaik yang selalu kutunggu untuk mengawali hari." },
    { id: 2, category: "kata-romantis", text: "Di antara jutaan takdir, bertemu denganmu adalah hal terindah yang patut disyukuri setiap detik." },
    { id: 3, category: "kata-romantis", text: "Namamu begitu lembut disebut, dan selamanya punya tempat paling hangat di dalam dadaku." },
    { id: 4, category: "kata-romantis", text: "Menatap matamu membuatku percaya bahwa keajaiban kecil itu benar-benar ada di dunia nyata." },
    { id: 5, category: "kata-romantis", text: "Setiap hembusan angin seolah membawa sapaan hangat, mengingatkanku pada dirimu yang manis, Aminah." },
    { id: 6, category: "kata-romantis", text: "Tidak perlu alasan muluk untuk mencintaimu, karena kehadiranmu saja sudah menjadi alasan yang lebih dari cukup." },
    { id: 7, category: "kata-romantis", text: "Waktu terasa berjalan begitu lambat saat jauh darimu, dan berlalu terlalu cepat saat aku di dekatmu." },
    { id: 8, category: "kata-romantis", text: "Suaramu adalah melodi paling menenangkan yang bisa menghapus segala lelah setelah seharian beraktivitas." },
    { id: 9, category: "kata-romantis", text: "Bersamamu, aku belajar arti rumah yang sesungguhnya—bukan tempat, melainkan pelukan hangat bersamamu." },
    { id: 10, category: "kata-romantis", text: "Dunia terasa jauh lebih berwarna sejak tawa kecilmu mengisi hari-hari yang tadinya biasa saja." },

    // --- 2. UNGKAPAN CINTA (10 item) ---
    { id: 11, category: "ungkapan-cinta", text: "Cintaku padamu bukanlah tentang seberapa lama kita kenal, tapi tentang seberapa tulus hatiku memilihmu." },
    { id: 12, category: "ungkapan-cinta", text: "Aminah, kamu adalah satu-satunya nama yang selalu kusebut dalam doa-doa terbaikku kepada Sang Pencipta." },
    { id: 13, category: "ungkapan-cinta", text: "Jika cinta adalah perjalanan, maka bersamamu adalah tujuan akhir yang paling ingin aku tuju." },
    { id: 14, category: "ungkapan-cinta", text: "Perasaan ini tumbuh tanpa paksaan, mengakar kuat di dalam hati, dan hanya bersemi untuk seorang Aminah." },
    { id: 15, category: "ungkapan-cinta", text: "Mencintaimu adalah keputusan terbaik yang pernah kuambil dalam hidup ini, tanpa ragu sedikit pun." },
    { id: 16, category: "ungkapan-cinta", text: "Kasih sayang ini tulus dari lubuk hati terdalam, murni dan tidak meminta balasan apa pun selain senyumanmu." },
    { id: 17, category: "ungkapan-cinta", text: "Hatiku sudah terkunci rapat, dan kuncinya dengan sengaja kuberikan kepadamu untuk kamu jaga." },
    { id: 18, category: "ungkapan-cinta", text: "Dalam diamku, ada doa panjang agar kamu senantiasa bahagia di mana pun kamu berada." },
    { id: 19, category: "ungkapan-cinta", text: "Cinta ini sederhana: melihatmu bahagia, itu sudah lebih dari cukup untuk membuat hariku sempurna." },
    { id: 20, category: "ungkapan-cinta", text: "Engkau adalah nafas cinta yang menghidupkan setiap ruang kosong di dalam jiwaku." },

    // --- 3. TENTANG RINDU (10 item) ---
    { id: 21, category: "tentang-rindu", text: "Jarak mungkin memisahkan raga kita sejenak, tapi rindu ini selalu berhasil menemukan jalan pulang ke hatimu." },
    { id: 22, category: "tentang-rindu", text: "Aminah, tahukah kamu? Setiap kali senja tiba, rinduku padamu selalu bertambah berkali-kali lipat." },
    { id: 23, category: "tentang-rindu", text: "Detik demi detik terasa lebih panjang ketika aku tidak mendengarkan kabarmu hari ini." },
    { id: 24, category: "tentang-rindu", text: "Rindu ini tidak pernah lelah mengetuk pintu hatiku, membisikkan namamu dengan begitu lembut." },
    { id: 25, category: "tentang-rindu", text: "Andai angin bisa menyampaikan pesan, sudah kuutus ia untuk memelukmu dan meredakan rinduku." },
    { id: 26, category: "tentang-rindu", text: "Bayangan wajahmu selalu hadir di setiap sudut sepi, menemaniku menanti waktu kita bisa bersua kembali." },
    { id: 27, category: "tentang-rindu", text: "Rindu kepada Aminah adalah candu manis yang membuatku selalu ingin kembali merajut kenangan." },
    { id: 28, category: "tentang-rindu", text: "Hujan turun rintik-rintik, membawa serta aroma rindu yang semakin pekat menyebut namamu." },
    { id: 29, category: "tentang-rindu", text: "Terkadang aku tersenyum sendiri mengingat candamu, bukti nyata bahwa rinduku sudah teramat dalam." },
    { id: 30, category: "tentang-rindu", text: "Semoga lekas, ya. Agar rasa rindu ini berubah menjadi pelukan hangat yang menenangkan." },

    // --- 4. PUISI UNTUK AMINAH (10 item) ---
    { id: 31, category: "puisi-aminah", text: "Aminah... Engkau bagai fajar di ujung malam, membawa terang dan menghilangkan segala kelam." },
    { id: 32, category: "puisi-aminah", text: "Di atas kertas putih ini, kutulis namamu dengan tinta rindu, mengalirkan cinta yang tak pernahu surut." },
    { id: 33, category: "puisi-aminah", text: "Bintang di langit bersaksi gemilang, namun sinarmu jauh lebih tenang menghiasi relung hati yang bimbang." },
    { id: 34, category: "puisi-aminah", text: "Langkah kakimu membawa keindahan, menorehkan jejak kasih di setiap lembar perjalanan kehidupan." },
    { id: 35, category: "puisi-aminah", text: "Bagai embun pagi di daun keladi, kehadiranmu menyejukkan hati yang letih oleh sepinya hari." },
    { id: 36, category: "puisi-aminah", text: "Kumerangkai aksara demi aksara, demi mengeja betapa berharganya dirimu dalam hidup yang fana." },
    { id: 37, category: "puisi-aminah", text: "Angin malam berbisik pelan, membawa kidung rindu untuk gadis berhati lembut di kejauhan." },
    { id: 38, category: "puisi-aminah", text: "Takkan lelah jemari ini merajut puisi, khusus untuk Aminah yang bertahta di singgasana hati." },
    { id: 39, category: "puisi-aminah", text: "Waktu berganti musim pun berlalu, namun namamu tetap abadi di dalam bait-bait rindu." },
    { id: 40, category: "puisi-aminah", text: "Engkau adalah sajak terindah yang takkan pernah selesai kutulis hingga akhir waktu." },

    // --- 5. KATA-KATA MANIS (10 item) ---
    { id: 41, category: "kata-manis", text: "Hai manis, jangan lupa tersenyum hari ini ya. Senyumanmu adalah kebahagiaan untuk orang sekitarmu." },
    { id: 42, category: "kata-manis", text: "Kamu itu seperti secangkir cokelat hangat di hari yang dingin; menenangkan dan selalu membuat rindu." },
    { id: 43, category: "kata-manis", text: "Tahukah kamu? Hari-hari biasa pun terasa istimewa sekadar karena ada kamu di dalamnya." },
    { id: 44, category: "kata-manis", text: "Semoga harimu seindah hatimu, Aminah. Penuh warna dan dipenuhi hal-hal baik." },
    { id: 45, category: "kata-manis", text: "Tertawalah yang lepas, karena suara tawamu adalah musik paling merdu yang pernah kudengar." },
    { id: 46, category: "kata-manis", text: "Kamu tidak perlu sempurna untuk membuatku kagum, cukup jadi diri sendiri apa adanya." },
    { id: 47, category: "kata-manis", text: "Setiap kali aku melihatmu, aku selalu bersyukur karena semesta mempertemukan kita." },
    { id: 48, category: "kata-manis", text: "Gadis baik sepertimu berhak mendapatkan seluruh kebahagiaan terbaik yang ada di muka bumi." },
    { id: 49, category: "kata-manis", text: "Bahkan bunga-bunga di taman pun mungkin iri melihat senyumanmu yang begitu tulus." },
    { id: 50, category: "kata-manis", text: "Tetaplah jadi matahari kecil yang hangat bagi siapa saja yang mengenalmu, ya." },

    // --- 6. PESAN SEBELUM TIDUR (10 item) ---
    { id: 51, category: "pesan-tidur", text: "Selamat tidur, Aminah kesayangan. Semoga mimpi indah memeluk lelapmu malam ini." },
    { id: 52, category: "pesan-tidur", text: "Tutuplah matamu dengan tenang, lepaskan lelah hari ini. Esok hari baru yang indah sudah menunggumu." },
    { id: 53, category: "pesan-tidur", text: "Sebelum matamu terpejam, ingatlah bahwa ada seseorang yang mendoakan kebaikanmu malam ini." },
    { id: 54, category: "pesan-tidur", text: "Semoga malaikat melindungimu dalam tidur malammu dan membawamu ke dalam mimpi yang manis." },
    { id: 55, category: "pesan-tidur", text: "Istirahatkan ragamu yang lelah. Kamu sudah berjuang dengan hebat hari ini, Aminah." },
    { id: 56, category: "pesan-tidur", text: "Biarlah lelah berganti damai dalam tidurmu. Selamat malam, semoga lelapmu nyenyak." },
    { id: 57, category: "pesan-tidur", text: "Kuharap bayanganku singgah di mimpimu malam ini, mengucapkan selamat tidur dengan tulus." },
    { id: 58, category: "pesan-tidur", text: "Malam telah tiba, biarkan bintang-bintang menjaga tidurmu hingga mentari menyapa kembali." },
    { id: 59, category: "pesan-tidur", text: "Tidur yang nyenyak ya. Sampai jumpa di pagi hari dengan semangat yang baru." },
    { id: 60, category: "pesan-tidur", text: "Pejamkan matamu, lepaskan beban pikiran. Tenangkan hatimu, selamat tidur Aminah ❤️." },

    // --- 7. JANJI DAN KESETIAAN (10 item) ---
    { id: 61, category: "janji-setia", text: "Aku berjanji untuk tetap ada di sampingmu, baik dalam suka maupun di saat badai menguji." },
    { id: 62, category: "janji-setia", text: "Kesetiaan ini bukan sekadar kata-kata, tapi komitmen tulus yang kujaga hanya untukmu seorang." },
    { id: 63, category: "janji-setia", text: "Apapun yang terjadi di masa depan, tanganku akan tetap erat menggenggam tanganmu." },
    { id: 64, category: "janji-setia", text: "Aminah, percayalah bahwa ketulusan hati ini tidak akan pernah berubah oleh waktu atau jarak." },
    { id: 65, category: "janji-setia", text: "Tempat paling setia di dunia ini adalah hatiku, yang selalu memilihmu dalam keadaan apapun." },
    { id: 66, category: "janji-setia", text: "Aku berjanji menjadi pendengar setiamu saat kamu ingin berbagi suka maupun duka." },
    { id: 67, category: "janji-setia", text: "Janji ini suci, terukir dalam niat tulus untuk selalu membersamai hari-hari indahmu." },
    { id: 68, category: "janji-setia", text: "Badai mungkin datang menerjang, namun komitmen kita tidak akan pernah goyah." },
    { id: 69, category: "janji-setia", text: "Bersama Aminah, aku belajar arti setia yang sesungguhnya hingga akhir usia." },
    { id: 70, category: "janji-setia", text: "Menjaga hatimu adalah amanah terindah yang dengan senang hati kuemban selamanya." },

    // --- 8. KATA-KATA PENYEMANGAT (10 item) ---
    { id: 71, category: "penyemangat", text: "Semangat ya hari ini, Aminah! Kamu perempuan kuat yang mampu melewati rintangan apapun." },
    { id: 72, category: "penyemangat", text: "Jangan pernah meragukan kemampuan dirimu. Kamu jauh lebih hebat dari yang kamu bayangkan." },
    { id: 73, category: "penyemangat", text: "Setiap kesulitan pasti ada jalan keluar. Tarik napas dalam-dalam, kamu pasti bisa melewatinya." },
    { id: 74, category: "penyemangat", text: "Kegagalan hanyalah batu loncatan menuju sukses. Tetap optimis dan jangan patah semangat!" },
    { id: 75, category: "penyemangat", text: "Aku selalu percaya padamu, bahkan di saat kamu sendiri ragu. Kejar mimpimu setinggi langit." },
    { id: 76, category: "penyemangat", text: "Senyumlah, karena lelahmu hari ini akan berbuah manis di kemudian hari. Semangat pejuang hebatku!" },
    { id: 77, category: "penyemangat", text: "Jika lelah, istirahatlah sejenak. Tapi jangan pernah berpikir untuk menyerah pada impianmu." },
    { id: 78, category: "penyemangat", text: "Tuhan bersama orang-orang yang sabar dan gigih. Teruslah melangkah maju dengan penuh keyakinan." },
    { id: 79, category: "penyemangat", text: "Hari ini adalah kesempatan baru untuk membuktikan betapa luar biasanya dirimu, Aminah." },
    { id: 80, category: "penyemangat", text: "Kamu tidak sendiri. Doa dan dukunganku akan selalu mengiringi setiap langkah perjuanganmu." }
];

// Naskah Surat Panjang untuk Halaman Pesan Khusus
const loveLetterText = `Untuk Aminah tercinta,

Di tempat paling tenang dalam hatiku, namamu selalu bersemayam dengan keindahan yang tak pernah pudar. Menulis surat ini, aku merenungkan betapa beruntungnya semesta mempertemukan jalanku dengan seseorang berhati lembut sepertimu.

Aminah, kamu adalah jawaban dari doa-doa sunyi yang seringku panjatkan. Dalam dirimu, aku menemukan ketulusan yang jarang kutemukan pada dunia yang begitu bising ini. Senyummu adalah penawar lelah, dan tawamu adalah melodi yang selalu berhasil mengembalikan semangatku.

Mungkin hari-hari ke depan tidak selalu mudah. Akan ada lelah, ada kalanya keraguan datang menyapa, atau jarak dan waktu menguji kesabaran kita. Namun ketahuilah, di setiap musim kehidupan yang kita lalui, perasaanku padamu tidak akan pernah surut sedikit pun. 

Terima kasih sudah menjadi perempuan hebat yang sabar, tulus, dan selalu membawa hangat di sekitarmu. Tetaplah menjadi Aminah yang kukenal—perempuan berhati baik yang selalu dikelilingi cinta dan doa-doa terbaik.

Aku mencintaimu, hari ini, esok, dan selamanya.

Dari seseorang yang selalu merindukanmu ❤️`;


/* ================================================================= *
   LOGIKA UTAMA APLIKASI (STATE & CONTROLLER)
 * ================================================================= */

document.addEventListener('DOMContentLoaded', () => {
    // Inisialisasi Partikel Hati Melayang
    initFloatingHearts();

    // State Aplikasi dari LocalStorage
    let favorites = JSON.parse(localStorage.getItem('aminah_favorites')) || [];
    let currentTheme = localStorage.getItem('aminah_theme') || 'light';
    let currentCategory = 'all';
    let searchQuery = '';

    // Terapkan Tema Awal
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.getElementById('theme-icon').textContent = '☀️';
    }

    // Elemen DOM
    const navLinks = document.querySelectorAll('[data-target], .nav-link, .bottom-nav-item');
    const pageViews = document.querySelectorAll('.page-view');
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    
    // Navigasi Antar Halaman
    function switchView(targetId) {
        pageViews.forEach(view => view.classList.remove('active'));
        const targetView = document.getElementById(`view-${targetId}`);
        if (targetView) {
            targetView.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Perbarui Status Aktif di Navigasi Atas & Bawah
        document.querySelectorAll('.nav-link, .bottom-nav-item').forEach(item => {
            if (item.getAttribute('data-target') === targetId) {
                item.classList.add('active');
            } else {
                item.removeAttribute('data-active') || item.classList.remove('active');
            }
        });

        // Render spesifik halaman jika diperlukan
        if (targetId === 'favorit') {
            renderFavorites();
        }
    }

    // Event Klik Navigasi
    document.querySelectorAll('[data-target]').forEach(element => {
        element.addEventListener('click', (e) => {
            e.preventDefault();
            const target = element.getAttribute('data-target');
            if (target) switchView(target);
        });
    });

    // Toggle Tema Terang / Gelap
    themeToggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('aminah_theme', 'light');
            themeIcon.textContent = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('aminah_theme', 'dark');
            themeIcon.textContent = '☀️';
        }
    });

    // Perbarui Badge Favorit
    function updateFavoriteBadges() {
        const count = favorites.length;
        const desktopBadge = document.getElementById('fav-badge-desktop');
        const mobileBadge = document.getElementById('fav-badge-mobile');
        if (desktopBadge) desktopBadge.textContent = count;
        if (mobileBadge) mobileBadge.textContent = count;
    }
    updateFavoriteBadges();

    // Toast Notifikasi
    function showToast(message) {
        const toast = document.getElementById('toast-notification');
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    // ================= 1. RENDER KATA HARI INI (HOME) =================
    function renderDailyQuote() {
        const container = document.getElementById('daily-quote-container');
        if (!container) return;

        // Pilih quote berdasarkan tanggal hari ini agar konsisten sepanjang hari
        const todayIndex = new Date().getDate() % quotesDatabase.length;
        const quote = quotesDatabase[todayIndex];
        const categoryName = categoriesData.find(c => c.id === quote.category)?.name || 'Pilihan';
        const isFav = favorites.includes(quote.id);

        container.innerHTML = `
            <div class="quote-card">
                <div class="quote-card-header">
                    <span class="quote-category-badge">${categoryName}</span>
                    <button class="quote-fav-btn" onclick="toggleFavorite(${quote.id})" title="Simpan ke Favorit">
                        ${isFav ? '❤️' : '🤍'}
                    </button>
                </div>
                <p class="quote-body">"${quote.text}"</p>
                <div class="quote-footer">
                    <span style="font-size: 0.85rem; color: var(--text-muted);">Untuk Aminah ❤️</span>
                    <div class="quote-actions">
                        <button class="icon-btn" onclick="copyQuote('${quote.text.replace(/'/g, "\\'")}')" title="Salin Tulisan">📋</button>
                        <button class="icon-btn" onclick="shareWhatsApp('${quote.text.replace(/'/g, "\\'")}')" title="Bagikan ke WhatsApp">💬</button>
                    </div>
                </div>
            </div>
        `;
    }
    renderDailyQuote();

    // Tombol Acak Kata di Home
    const btnRandomQuote = document.getElementById('btn-random-quote');
    if (btnRandomQuote) {
        btnRandomQuote.addEventListener('click', () => {
            const randomIndex = Math.floor(Math.random() * quotesDatabase.length);
            const quote = quotesDatabase[randomIndex];
            const categoryName = categoriesData.find(c => c.id === quote.category)?.name || 'Pilihan';
            const isFav = favorites.includes(quote.id);
            const container = document.getElementById('daily-quote-container');

            container.innerHTML = `
                <div class="quote-card" style="animation: fadeIn 0.3s ease;">
                    <div class="quote-card-header">
                        <span class="quote-category-badge">${categoryName}</span>
                        <button class="quote-fav-btn" onclick="toggleFavorite(${quote.id})" title="Simpan ke Favorit">
                            ${isFav ? '❤️' : '🤍'}
                        </button>
                    </div>
                    <p class="quote-body">"${quote.text}"</p>
                    <div class="quote-footer">
                        <span style="font-size: 0.85rem; color: var(--text-muted);">Acak Spesial Untukmu</span>
                        <div class="quote-actions">
                            <button class="icon-btn" onclick="copyQuote('${quote.text.replace(/'/g, "\\'")}')" title="Salin Tulisan">📋</button>
                            <button class="icon-btn" onclick="shareWhatsApp('${quote.text.replace(/'/g, "\\'")}')" title="Bagikan ke WhatsApp">💬</button>
                        </div>
                    </div>
                </div>
            `;
            showToast("Kata romantis baru dipilih untukmu ✨");
        });
    }

    // ================= 2. HALAMAN KATEGORI & PENCARIAN =================
    function initCategoryChips() {
        const chipsContainer = document.getElementById('category-chips');
        if (!chipsContainer) return;

        let html = `<button class="chip active" data-cat="all">Semua Kategori</button>`;
        categoriesData.forEach(cat => {
            html += `<button class="chip" data-cat="${cat.id}">${cat.name}</button>`;
        });
        chipsContainer.innerHTML = html;

        // Event klik chip
        chipsContainer.querySelectorAll('.chip').forEach(chip => {
            chip.addEventListener('click', () => {
                chipsContainer.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                currentCategory = chip.getAttribute('data-cat');
                filterAndRenderQuotes();
            });
        });
    }
    initCategoryChips();

    const searchInput = document.getElementById('search-input');
    const clearSearchBtn = document.getElementById('clear-search');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase();
            if (searchQuery.length > 0) {
                clearSearchBtn.classList.remove('hidden');
            } else {
                clearSearchBtn.classList.add('hidden');
            }
            filterAndRenderQuotes();
        });
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            searchInput.value = '';
            searchQuery = '';
            clearSearchBtn.classList.add('hidden');
            filterAndRenderQuotes();
        });
    }

    function filterAndRenderQuotes() {
        const grid = document.getElementById('quotes-grid');
        const resultsCount = document.getElementById('results-count');
        if (!grid) return;

        let filtered = quotesDatabase.filter(item => {
            const matchesCat = (currentCategory === 'all' || item.category === currentCategory);
            const matchesSearch = item.text.toLowerCase().includes(searchQuery);
            return matchesCat && matchesSearch;
        });

        if (resultsCount) {
            resultsCount.textContent = `Menampilkan ${filtered.length} tulisan romantis`;
        }

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
                    <p>Tidak ditemukan tulisan yang sesuai dengan pencarianmu.</p>
                </div>
            `;
            return;
        }

        let html = '';
        filtered.forEach(quote => {
            const catName = categoriesData.find(c => c.id === quote.category)?.name || '';
            const isFav = favorites.includes(quote.id);
            html += `
                <div class="quote-card">
                    <div class="quote-card-header">
                        <span class="quote-category-badge">${catName}</span>
                        <button class="quote-fav-btn" onclick="toggleFavorite(${quote.id})" title="Simpan ke Favorit">
                            ${isFav ? '❤️' : '🤍'}
                        </button>
                    </div>
                    <p class="quote-body">"${quote.text}"</p>
                    <div class="quote-footer">
                        <span style="font-size: 0.80rem; color: var(--text-muted);">Untuk Aminah</span>
                        <div class="quote-actions">
                            <button class="icon-btn" onclick="copyQuote('${quote.text.replace(/'/g, "\\'")}')" title="Salin">📋</button>
                            <button class="icon-btn" onclick="shareWhatsApp('${quote.text.replace(/'/g, "\\'")}')" title="WhatsApp">💬</button>
                        </div>
                    </div>
                </div>
            `;
        });
        grid.innerHTML = html;
    }
    filterAndRenderQuotes();

    // ================= 3. HALAMAN FAVORIT =================
    window.toggleFavorite = function(id) {
        const index = favorites.indexOf(id);
        if (index > -1) {
            favorites.splice(index, 1);
            showToast("Dihapus dari daftar favorit");
        } else {
            favorites.push(id);
            showToast("Berhasil disimpan ke favorit ❤️");
        }
        localStorage.setItem('aminah_favorites', JSON.stringify(favorites));
        updateFavoriteBadges();
        filterAndRenderQuotes();
        renderDailyQuote();
        if (document.getElementById('view-favorit').classList.contains('active')) {
            renderFavorites();
        }
    };

    function renderFavorites() {
        const grid = document.getElementById('favorites-grid');
        const emptyState = document.getElementById('empty-favorites');
        if (!grid || !emptyState) return;

        const favQuotes = quotesDatabase.filter(q => favorites.includes(q.id));

        if (favQuotes.length === 0) {
            grid.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        }

        emptyState.classList.add('hidden');
        let html = '';
        favQuotes.forEach(quote => {
            const catName = categoriesData.find(c => c.id === quote.category)?.name || '';
            html += `
                <div class="quote-card">
                    <div class="quote-card-header">
                        <span class="quote-category-badge">${catName}</span>
                        <button class="quote-fav-btn" onclick="toggleFavorite(${quote.id})" title="Hapus">❤️</button>
                    </div>
                    <p class="quote-body">"${quote.text}"</p>
                    <div class="quote-footer">
                        <span style="font-size: 0.80rem; color: var(--text-muted);">Favorit Aminah</span>
                        <div class="quote-actions">
                            <button class="icon-btn" onclick="copyQuote('${quote.text.replace(/'/g, "\\'")}')" title="Salin">📋</button>
                            <button class="icon-btn" onclick="shareWhatsApp('${quote.text.replace(/'/g, "\\'")}')" title="WhatsApp">💬</button>
                        </div>
                    </div>
                </div>
            `;
        });
        grid.innerHTML = html;
    }

    // ================= 4. FITUR SALIN & WHATSAPP =================
    window.copyQuote = function(text) {
        navigator.clipboard.writeText(`"${text}" — Untuk Aminah ❤️`).then(() => {
            showToast("Berhasil disalin ke clipboard! 📋");
        }).catch(() => {
            showToast("Gagal menyalin teks.");
        });
    };

    window.shareWhatsApp = function(text) {
        const encoded = encodeURIComponent(`"${text}"\n\n— Didedikasikan khusus untuk Aminah ❤️`);
        window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
    };

    // ================= 5. HALAMAN PESAN KHUSUS (AMPLOP & SURAT) =================
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const openEnvelopeBtn = document.getElementById('open-envelope-btn');
    const loveLetterContent = document.getElementById('love-letter-content');
    const letterBody = document.getElementById('letter-body');
    const closeEnvelopeBtn = document.getElementById('close-envelope-btn');
    const copyLetterBtn = document.getElementById('copy-letter-btn');
    const shareLetterBtn = document.getElementById('share-letter-btn');

    if (letterBody) {
        letterBody.textContent = loveLetterText;
    }

    function openEnvelope() {
        if (envelopeWrapper) {
            envelopeWrapper.classList.add('open');
            setTimeout(() => {
                envelopeWrapper.style.display = 'none';
                if (loveLetterContent) {
                    loveLetterContent.classList.remove('hidden');
                }
            }, 500);
        }
    }

    if (openEnvelopeBtn) {
        openEnvelopeBtn.addEventListener('click', openEnvelope);
    }
    if (envelopeWrapper) {
        envelopeWrapper.addEventListener('click', openEnvelope);
    }

    if (closeEnvelopeBtn) {
        closeEnvelopeBtn.addEventListener('click', () => {
            if (loveLetterContent) {
                loveLetterContent.classList.add('hidden');
            }
            if (envelopeWrapper) {
                envelopeWrapper.style.display = 'block';
                envelopeWrapper.classList.remove('open');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    if (copyLetterBtn) {
        copyLetterBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(`Untuk Aminah, Dari Hati yang Tulus ❤️\n\n${loveLetterText}`).then(() => {
                showToast("Surat berhasil disalin! 📋");
            });
        });
    }

    if (shareLetterBtn) {
        shareLetterBtn.addEventListener('click', () => {
            const encoded = encodeURIComponent(`Untuk Aminah, Dari Hati yang Tulus ❤️\n\n${loveLetterText}`);
            window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
        });
    }

    // ================= 6. PARTIKEL HATI MELAYANG =================
    function initFloatingHearts() {
        const container = document.getElementById('floating-hearts');
        if (!container) return;

        const hearts = ['❤️', '💖', '✨', '💕', '🌹'];
        const count = 15; // Jumlah partikel agar ringan di HP

        for (let i = 0; i < count; i++) {
            const span = document.createElement('span');
            span.className = 'heart-particle';
            span.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            span.style.left = `${Math.random() * 100}%`;
            span.style.animationDuration = `${8 + Math.random() * 7}s`;
            span.style.animationDelay = `${Math.random() * 5}s`;
            span.style.fontSize = `${12 + Math.random() * 14}px`;
            container.appendChild(span);
        }
    }
});
