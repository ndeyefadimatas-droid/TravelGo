/* ==========================================================================
   TRAVELGO AFRIQUE - LOGIQUE INTERACTIVE, MULTILINGUE (6 LANGUES + RTL) & SIMULATION
   ========================================================================== */

const translations = {
    fr: {
        nav_home: "Accueil",
        nav_dest: "Destinations",
        nav_hotels: "Hôtels & Activités",
        nav_book: "Réservation",
        hero_badge: "Collection Afrique d'Exception",
        hero_title: "Le voyage commence ici. L’expérience fait la différence.",
        hero_desc: "Explorez dix destinations africaines emblématiques avec des guides culturels authentiques, des conseils pratiques, des adresses confidentielles et une simulation de budget en euros.",
        btn_explore: "Explorer les 10 destinations",
        btn_simulate: "Simuler mon séjour",
        sec_dest_sub: "Sélection Continentale",
        sec_dest_title: "10 Destinations Africaines Emblématiques",
        sec_test_sub: "Récits de Voyageurs",
        sec_test_title: "Témoignages Clients (Exemples Fictifs)",
        disclaimer_global: "Projet pédagogique TravelGo : Les hôtels, tarifs indicatifs en euros (€) et avis affichés sont des exemples fictifs de démonstration. Aucun paiement réel n'est effectué.",
        footer_about: "Plateforme internationale dédiée au voyage culturel et raffiné en Afrique. Patrimoine, savoir-faire, conseils pratiques et itinéraires sur mesure.",
        no_results: "Aucune destination africaine ne correspond à vos critères de recherche ou de budget."
    },
    en: {
        nav_home: "Home",
        nav_dest: "Destinations",
        nav_hotels: "Hotels & Activities",
        nav_book: "Booking",
        hero_badge: "Signature Africa Collection",
        hero_title: "The journey begins here. Experience makes the difference.",
        hero_desc: "Explore ten iconic African destinations with authentic cultural guides, practical tips, curated stays, and real-time budget simulation in euros.",
        btn_explore: "Explore All 10 Destinations",
        btn_simulate: "Simulate My Trip",
        sec_dest_sub: "Continental Selection",
        sec_dest_title: "10 Iconic African Destinations",
        sec_test_sub: "Traveler Stories",
        sec_test_title: "Client Testimonials (Fictional Examples)",
        disclaimer_global: "TravelGo Educational Project: Hotels, indicative euro (€) prices, and reviews shown are fictional demonstration examples. No real booking or payment is processed.",
        footer_about: "International platform dedicated to refined cultural travel across Africa. Heritage, craftsmanship, practical tips, and bespoke itineraries.",
        no_results: "No African destinations match your search or budget criteria."
    },
    ar: {
        nav_home: "الرئيسية",
        nav_dest: "الوجهات الأفريقية",
        nav_hotels: "الفنادق والأنشطة",
        nav_book: "الحجز التجريبي",
        hero_badge: "مجموعة رحلات أفريقية مختارة",
        hero_title: "الرحلة تبدأ من هنا. والتجربة تصنع الفارق.",
        hero_desc: "اكتشف عشر وجهات أفريقية مميزة مع أدلة ثقافية أصيلة، ونصائح عملية، وإقامات مختارة، ومحاكاة فورية للميزانية باليورو.",
        btn_explore: "استكشف الوجهات العشر",
        btn_simulate: "احسب تكلفة رحلتك",
        sec_dest_sub: "مجموعة قارية مختارة",
        sec_dest_title: "أبرز 10 وجهات في أفريقيا",
        sec_test_sub: "تجارب المسافرين",
        sec_test_title: "آراء العملاء (أمثلة افتراضية للتوضيح)",
        disclaimer_global: "مشروع تعليمي TravelGo: الفنادق والأسعار التقديرية باليورو والآراء المعروضة هي أمثلة افتراضية لأغراض العرض الأكاديمي فقط.",
        footer_about: "منصة دولية مخصصة للسفر الثقافي الراقي في أفريقيا. تراث، حرف يدوية، نصائح عملية ومسارات مصممة بعناية.",
        no_results: "لا توجد وجهات أفريقية تطابق معايير البحث أو الميزانية المحددة."
    },
    es: {
        nav_home: "Inicio",
        nav_dest: "Destinos",
        nav_hotels: "Hoteles y Actividades",
        nav_book: "Reserva",
        hero_badge: "Colección África de Excelencia",
        hero_title: "El viaje comienza aquí. La experiencia marca la diferencia.",
        hero_desc: "Explora diez destinos africanos emblemáticos con guías culturales auténticos, consejos prácticos, alojamientos selectos y simulación en euros.",
        btn_explore: "Explorar los 10 destinos",
        btn_simulate: "Simular mi viaje",
        sec_dest_sub: "Selección Continental",
        sec_dest_title: "10 Destinos Africanos Emblemáticos",
        sec_test_sub: "Relatos de Viajeros",
        sec_test_title: "Testimonios de Clientes (Ejemplos Ficticios)",
        disclaimer_global: "Proyecto educativo TravelGo: Los hoteles, precios indicativos en euros (€) y opiniones son ejemplos ficticios de demostración.",
        footer_about: "Plataforma internacional dedicada al viaje cultural y refinado en África. Patrimonio, artesanía, consejos prácticos e itinerarios a medida.",
        no_results: "Ningún destino africano coincide con tus criterios de búsqueda o presupuesto."
    },
    de: {
        nav_home: "Startseite",
        nav_dest: "Reiseziele",
        nav_hotels: "Hotels & Aktivitäten",
        nav_book: "Buchung",
        hero_badge: "Exklusive Afrika-Kollektion",
        hero_title: "Die Reise beginnt hier. Die Erfahrung macht den Unterschied.",
        hero_desc: "Entdecken Sie zehn ikonische Reiseziele in Afrika mit authentischen Kulturführern, praktischen Tipps, ausgewählten Häusern und Budgetsimulation in Euro.",
        btn_explore: "Alle 10 Reiseziele entdecken",
        btn_simulate: "Reise simulieren",
        sec_dest_sub: "Kontinentale Auswahl",
        sec_dest_title: "10 Ikonische Reiseziele in Afrika",
        sec_test_sub: "Reiseberichte",
        sec_test_title: "Kundenstimmen (Fiktive Beispiele)",
        disclaimer_global: "Bildungsprojekt TravelGo: Angezeigte Hotels, Richtpreise in Euro (€) und Bewertungen sind fiktive Demonstrationsbeispiele.",
        footer_about: "Internationale Plattform für kultiviertes Reisen in Afrika. Kulturerbe, Handwerkskunst, Praxistipps und maßgeschneiderte Routen.",
        no_results: "Keine Reiseziele in Afrika entsprechen Ihren Such- oder Budgetkriterien."
    },
    it: {
        nav_home: "Home",
        nav_dest: "Destinazioni",
        nav_hotels: "Hotel e Attività",
        nav_book: "Prenotazione",
        hero_badge: "Collezione Africa d'Eccellenza",
        hero_title: "Il viaggio inizia qui. L'esperienza fa la differenza.",
        hero_desc: "Esplora dieci destinazioni africane iconiche con guide culturali autentiche, consigli pratici, strutture selezionate e simulazione in euro.",
        btn_explore: "Scopri le 10 destinazioni",
        btn_simulate: "Simula il tuo viaggio",
        sec_dest_sub: "Selezione Continentale",
        sec_dest_title: "10 Destinazioni Africane Iconiche",
        sec_test_sub: "Racconti di Viaggio",
        sec_test_title: "Testimonianze dei Clienti (Esempi Fittizi)",
        disclaimer_global: "Progetto didattico TravelGo: Gli hotel, i prezzi indicativi in euro (€) e le recensioni sono esempi fittizi a scopo dimostrativo.",
        footer_about: "Piattaforma internazionale dedicata ai viaggi culturali e raffinati in Africa. Patrimonio, artigianato, consigli pratici e itinerari su misura.",
        no_results: "Nessuna destinazione africana corrisponde ai criteri di ricerca o di budget."
    }
};

function getCurrentLang() {
    return localStorage.getItem('travelgo_lang') || 'fr';
}

function setLanguage(lang) {
    const validLang = translations[lang] ? lang : 'fr';
    localStorage.setItem('travelgo_lang', validLang);
    const dict = translations[validLang];

    document.documentElement.setAttribute('dir', validLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', validLang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    const selector = document.getElementById('languageSelector');
    if (selector) selector.value = validLang;
}

document.addEventListener('DOMContentLoaded', () => {
    setLanguage(getCurrentLang());

    const langSelector = document.getElementById('languageSelector');
    if (langSelector) {
        langSelector.addEventListener('change', (e) => setLanguage(e.target.value));
    }

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuToggle && navLinks) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    const searchInput = document.getElementById('destSearch');
    const regionFilter = document.getElementById('regionFilter');
    const budgetFilter = document.getElementById('budgetFilter');
    const resetFiltersBtn = document.getElementById('resetFilters');
    const noResultsMsg = document.getElementById('noResultsMsg');
    const destCards = Array.from(document.querySelectorAll('.dest-detail-card'));

    function filterDestinations() {
        if (!destCards.length) return;
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const region = regionFilter ? regionFilter.value : 'all';
        const maxBudget = budgetFilter ? (parseInt(budgetFilter.value, 10) || 99999) : 99999;

        let visibleCount = 0;

        destCards.forEach((card) => {
            const name = (card.getAttribute('data-name') || '').toLowerCase();
            const cardRegion = card.getAttribute('data-region') || '';
            const price = parseInt(card.getAttribute('data-price'), 10) || 0;

            const matchText = name.includes(query);
            const matchRegion = (region === 'all' || cardRegion === region);
            const matchBudget = (price <= maxBudget);
            const shouldShow = matchText && matchRegion && matchBudget;

            card.style.display = shouldShow ? 'grid' : 'none';
            if (shouldShow) visibleCount += 1;
        });

        if (noResultsMsg) {
            const dict = translations[getCurrentLang()] || translations.fr;
            noResultsMsg.textContent = dict.no_results;
            noResultsMsg.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }

    if (searchInput) searchInput.addEventListener('input', filterDestinations);
    if (regionFilter) regionFilter.addEventListener('change', filterDestinations);
    if (budgetFilter) budgetFilter.addEventListener('change', filterDestinations);
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            if (regionFilter) regionFilter.value = 'all';
            if (budgetFilter) budgetFilter.value = '99999';
            filterDestinations();
        });
    }

    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        const destSelect = document.getElementById('bookDest');
        const nightsInput = document.getElementById('bookNights');
        const guestsInput = document.getElementById('bookGuests');
        const activityChecks = Array.from(document.querySelectorAll('.activity-check'));
        const sumDest = document.getElementById('sumDest');
        const sumHotel = document.getElementById('sumHotel');
        const sumActivities = document.getElementById('sumActivities');
        const sumTotal = document.getElementById('sumTotal');
        const confirmBox = document.getElementById('confirmationBox');
        const nameInput = document.getElementById('clientName');

        function calculateTotal() {
            const selectedOption = destSelect.options[destSelect.selectedIndex];
            const nightRate = parseInt(selectedOption.getAttribute('data-rate'), 10) || 0;
            const nights = Math.max(1, parseInt(nightsInput.value, 10) || 1);
            const guests = Math.max(1, parseInt(guestsInput.value, 10) || 1);

            let activitiesTotal = 0;
            activityChecks.forEach((chk) => {
                if (chk.checked) {
                    activitiesTotal += (parseInt(chk.value, 10) || 0) * guests;
                }
            });

            const roomsCount = Math.ceil(guests / 2);
            const hotelSubtotal = nightRate * nights * roomsCount;
            const grandTotal = hotelSubtotal + activitiesTotal;

            if (sumDest) sumDest.textContent = selectedOption.text;
            if (sumHotel) sumHotel.textContent = hotelSubtotal.toLocaleString('fr-FR') + ' €';
            if (sumActivities) sumActivities.textContent = activitiesTotal.toLocaleString('fr-FR') + ' €';
            if (sumTotal) sumTotal.textContent = grandTotal.toLocaleString('fr-FR') + ' €';
        }

        destSelect.addEventListener('change', calculateTotal);
        nightsInput.addEventListener('input', calculateTotal);
        guestsInput.addEventListener('input', calculateTotal);
        activityChecks.forEach((chk) => chk.addEventListener('change', calculateTotal));

        calculateTotal();

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!confirmBox) return;

            const clientName = nameInput ? nameInput.value.trim() : '';
            const totalDisplayed = sumTotal ? sumTotal.textContent : '0 €';
            const refCode = 'TGAF-' + Math.floor(100000 + Math.random() * 900000);

            confirmBox.textContent = '';

            const titleEl = document.createElement('h3');
            titleEl.textContent = `Simulation enregistrée (Réf : ${refCode})`;

            const bodyEl = document.createElement('p');
            bodyEl.style.marginTop = '8px';
            bodyEl.append('Merci ');
            const strongName = document.createElement('strong');
            strongName.textContent = clientName;
            bodyEl.appendChild(strongName);
            bodyEl.append('. Votre estimation indicative pour l\'Afrique s\'élève à ');
            const strongTotal = document.createElement('strong');
            strongTotal.textContent = totalDisplayed;
            bodyEl.appendChild(strongTotal);
            bodyEl.append('.');

            const noteEl = document.createElement('p');
            noteEl.style.marginTop = '8px';
            const smallEl = document.createElement('small');
            const emEl = document.createElement('em');
            emEl.textContent = 'Rappel pédagogique : Ceci est une simulation académique. Aucun prélèvement ni réservation réelle n\'a été effectué.';
            smallEl.appendChild(emEl);
            noteEl.appendChild(smallEl);

            confirmBox.append(titleEl, bodyEl, noteEl);
            confirmBox.style.display = 'block';
        });
    }
});