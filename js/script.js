(function(){
  "use strict";

  var translations = {
    es: {
      logoSub: "Barcelona · Desde 1989",
      navAbout: "La casa",
      navMenu: "La carta",
      navGallery: "Sala",
      navLocation: "Cómo llegar",
      navBook: "Reservar mesa",
      heroEyebrow: "Tapas, brasa y cocina de cuchara · Junto a la Sagrada Família",
      heroTitle: "De toda la vida, a la brasa y en su punto.",
      heroLede: "Guisos de casa, carnes a la brasa y tapas de siempre, en el mismo barrio desde 1989. Sin prisas, sin pretensiones — como debe ser.",
      heroCtaPrimary: "Reservar mesa",
      heroCtaSecondary: "Ver la carta",
      stripYear: "Abiertos desde",
      stripFamilyNum: "3ª generación",
      stripFamilyLabel: "Negocio familiar",
      stripRiceNum: "Cocina de cuchara",
      stripRiceLabel: "Guisos hechos a fuego lento, cada día",
      stripLocNum: "Sagrada Família",
      stripLocLabel: "A 8 minutos andando",
      aboutEyebrow: "La casa",
      aboutTitle: "Un mismo local, un mismo barrio, desde 1989.",
      aboutBody1: "El Mirador abrió sus puertas en la calle Sardenya hace más de tres décadas, y desde entonces lo lleva la misma familia. No ha cambiado de dirección, ni de forma de cocinar: fuego de carbón, guisos a fuego lento y una carta que no persigue modas.",
      aboutBody2: "Es un local de barrio, con las mesas cerca y el ruido de una cocina que no para. Aquí se viene a comer bien, en buena compañía, sin necesidad de reservar tres semanas antes.",
      dishEyebrow: "El plato que todos piden",
      dishTitle: "Rabo de toro",
      dishBody: "Es el plato que más se repite en las mesas — y en las opiniones de quienes vuelven. Guisado a fuego lento durante horas, hasta que la carne se deshace sola. Un clásico de cuchara que resume bien lo que somos: cocina de casa, sin prisas.",
      dishCta: "Ver toda la carta",
      menuEyebrow: "La carta",
      menuTitle: "Cuchara, brasa, tapas y postres de casa",
      menuSub: "Selección de la carta. Los guisos se cocinan a fuego lento, cada día.",
      menuCat1: "De cuchara",
      menuCat2: "A la brasa",
      menuCat3: "Tapas de la casa",
      menuCat4: "Postres caseros",
      d1n: "Rabo de toro", d2n: "Fricandó de ternera", d3n: "Estofado de la casa", d4n: "Sopa de picadillo",
      d5n: "Entrecot de ternera", d6n: "Costillas a la brasa", d7n: "Pollo de payés a la brasa", d8n: "Chuletillas de cordero",
      d9n: "Calamares a la romana", d10n: "Pan con tomate y jamón", d11n: "Croquetas de la abuela", d12n: "Pimientos de Padrón",
      d13n: "Tarta de queso", d14n: "Carrot cake", d15n: "Tartaletas de frambuesa", d16n: "Bombones de la casa",
      menuNote: "Precios orientativos, sujetos a la carta del día. Consulta alérgenos con el equipo de sala.",
      galleryEyebrow: "De la cocina",
      galleryTitle: "Lo que más se pide en las mesas",
      galCal: "Calamares a la romana",
      galPimientos: "Pimientos de Padrón",
      galCostillas: "Costillas a la brasa",
      galPostre: "Tarta de queso casera",
      reserveEyebrow: "Reservas",
      reserveTitle: "Te guardamos mesa",
      reserveLede: "La forma más rápida de reservar es por teléfono. También puedes escribirnos y te confirmamos en el día.",
      reserveCallLabel: "Llamar ahora",
      formName: "Nombre",
      formDate: "Fecha",
      formTime: "Hora",
      formPeople: "Comensales",
      formPhone: "Teléfono",
      formSubmit: "Solicitar reserva",
      formNote: "Te confirmamos por teléfono en el mismo día.",
      locEyebrow: "Cómo llegar",
      locTitle: "Carrer de Sardenya, 380",
      locAddressLabel: "Dirección",
      locPhoneLabel: "Teléfono",
      locHoursLabel: "Horario",
      locHoursValue: "Todos los días, 12:00–17:00 y 20:00–24:00",
      locMetroLabel: "Metro",
      locMetroValue: "Sagrada Família (L2 / L5), 8 min a pie",
      locCta: "Cómo llegar en Google Maps",
      footerTag: "Cocina catalana junto a la Sagrada Família, desde 1989.",
      footerVisitTitle: "Visítanos",
      footerHoursTitle: "Horario",
      footerRights: "Todos los derechos reservados."
    },
    ca: {
      logoSub: "Barcelona · Des de 1989",
      navAbout: "La casa",
      navMenu: "La carta",
      navGallery: "Sala",
      navLocation: "Com arribar",
      navBook: "Reservar taula",
      heroEyebrow: "Tapes, brasa i cuina de cullera · Al costat de la Sagrada Família",
      heroTitle: "De tota la vida, a la brasa i al punt.",
      heroLede: "Guisats de casa, carns a la brasa i tapes de sempre, al mateix barri des de 1989. Sense presses, sense pretensions — com ha de ser.",
      heroCtaPrimary: "Reservar taula",
      heroCtaSecondary: "Veure la carta",
      stripYear: "Oberts des de",
      stripFamilyNum: "3a generació",
      stripFamilyLabel: "Negoci familiar",
      stripRiceNum: "Cuina de cullera",
      stripRiceLabel: "Guisats fets a foc lent, cada dia",
      stripLocNum: "Sagrada Família",
      stripLocLabel: "A 8 minuts caminant",
      aboutEyebrow: "La casa",
      aboutTitle: "Un mateix local, un mateix barri, des de 1989.",
      aboutBody1: "El Mirador va obrir les portes al carrer Sardenya fa més de tres dècades, i des de llavors el porta la mateixa família. No ha canviat d'adreça, ni de manera de cuinar: foc de carbó, guisats a foc lent i una carta que no persegueix modes.",
      aboutBody2: "És un local de barri, amb les taules a prop i el soroll d'una cuina que no para. Aquí es ve a menjar bé, en bona companyia, sense necessitat de reservar tres setmanes abans.",
      dishEyebrow: "El plat que tothom demana",
      dishTitle: "Cua de brau",
      dishBody: "És el plat que més es repeteix a les taules — i a les opinions de qui torna. Guisat a foc lent durant hores, fins que la carn es desfà sola. Un clàssic de cullera que resumeix bé qui som: cuina de casa, sense presses.",
      dishCta: "Veure tota la carta",
      menuEyebrow: "La carta",
      menuTitle: "Cullera, brasa, tapes i postres de casa",
      menuSub: "Selecció de la carta. Els guisats es cuinen a foc lent, cada dia.",
      menuCat1: "De cullera",
      menuCat2: "A la brasa",
      menuCat3: "Tapes de la casa",
      menuCat4: "Postres casolans",
      d1n: "Cua de brau", d2n: "Fricandó de vedella", d3n: "Estofat de la casa", d4n: "Sopa de picadillo",
      d5n: "Entrecot de vedella", d6n: "Costelles a la brasa", d7n: "Pollastre de pagès a la brasa", d8n: "Xulletes de xai",
      d9n: "Calamars a la romana", d10n: "Pa amb tomàquet i pernil", d11n: "Croquetes de l'àvia", d12n: "Pebrots de Padrón",
      d13n: "Tarta de formatge", d14n: "Carrot cake", d15n: "Tartaletes de gerd", d16n: "Bombons de la casa",
      menuNote: "Preus orientatius, subjectes a la carta del dia. Consulta al·lèrgens amb l'equip de sala.",
      galleryEyebrow: "De la cuina",
      galleryTitle: "El que més es demana a les taules",
      galCal: "Calamars a la romana",
      galPimientos: "Pebrots de Padrón",
      galCostillas: "Costelles a la brasa",
      galPostre: "Tarta de formatge casolana",
      reserveEyebrow: "Reserves",
      reserveTitle: "Et guardem taula",
      reserveLede: "La manera més ràpida de reservar és per telèfon. També pots escriure'ns i et confirmem el mateix dia.",
      reserveCallLabel: "Trucar ara",
      formName: "Nom",
      formDate: "Data",
      formTime: "Hora",
      formPeople: "Comensals",
      formPhone: "Telèfon",
      formSubmit: "Sol·licitar reserva",
      formNote: "Et confirmem per telèfon el mateix dia.",
      locEyebrow: "Com arribar",
      locTitle: "Carrer de Sardenya, 380",
      locAddressLabel: "Adreça",
      locPhoneLabel: "Telèfon",
      locHoursLabel: "Horari",
      locHoursValue: "Tots els dies, 12:00–17:00 i 20:00–24:00",
      locMetroLabel: "Metro",
      locMetroValue: "Sagrada Família (L2 / L5), 8 min a peu",
      locCta: "Com arribar amb Google Maps",
      footerTag: "Cuina catalana al costat de la Sagrada Família, des de 1989.",
      footerVisitTitle: "Visita'ns",
      footerHoursTitle: "Horari",
      footerRights: "Tots els drets reservats."
    },
    en: {
      logoSub: "Barcelona · Since 1989",
      navAbout: "Our story",
      navMenu: "Menu",
      navGallery: "The room",
      navLocation: "Getting here",
      navBook: "Book a table",
      heroEyebrow: "Tapas, charcoal grill and slow-cooked stews · Steps from Sagrada Família",
      heroTitle: "Old-school cooking, grilled over charcoal.",
      heroLede: "Home-style stews, charcoal-grilled meats and classic tapas, in the same neighborhood since 1989. No rush, no pretense — the way it should be.",
      heroCtaPrimary: "Book a table",
      heroCtaSecondary: "View the menu",
      stripYear: "Open since",
      stripFamilyNum: "3rd generation",
      stripFamilyLabel: "Family-run",
      stripRiceNum: "Slow-cooked",
      stripRiceLabel: "House stews, made fresh every day",
      stripLocNum: "Sagrada Família",
      stripLocLabel: "8 minutes on foot",
      aboutEyebrow: "Our story",
      aboutTitle: "Same address, same neighborhood, since 1989.",
      aboutBody1: "El Mirador opened its doors on Carrer de Sardenya more than three decades ago, and it's been run by the same family ever since. The address hasn't changed, and neither has the way we cook: charcoal fire, slow-cooked stews, and a menu that doesn't chase trends.",
      aboutBody2: "It's a neighborhood restaurant, tables close together, a kitchen that doesn't stop. People come here to eat well, in good company, without booking three weeks in advance.",
      dishEyebrow: "The dish everyone orders",
      dishTitle: "Oxtail stew",
      dishBody: "It's the dish that comes up most at the tables — and in what regulars say about us. Slow-braised for hours, until the meat falls off the bone on its own. A house classic that sums up who we are: honest, unhurried home cooking.",
      dishCta: "See the full menu",
      menuEyebrow: "The menu",
      menuTitle: "Stews, charcoal grill, tapas and homemade desserts",
      menuSub: "A selection from our menu. Stews are slow-cooked fresh every day.",
      menuCat1: "Slow-cooked",
      menuCat2: "From the grill",
      menuCat3: "House tapas",
      menuCat4: "Homemade desserts",
      d1n: "Oxtail stew", d2n: "Beef fricandó", d3n: "House stew", d4n: "Picadillo soup",
      d5n: "Grilled beef entrecôte", d6n: "Grilled ribs", d7n: "Grilled free-range chicken", d8n: "Lamb chops",
      d9n: "Fried calamari", d10n: "Bread with tomato and ham", d11n: "Grandma's croquettes", d12n: "Padrón peppers",
      d13n: "Cheesecake", d14n: "Carrot cake", d15n: "Raspberry tartlets", d16n: "House chocolates",
      menuNote: "Prices are indicative and may vary with the daily menu. Ask staff about allergens.",
      galleryEyebrow: "From the kitchen",
      galleryTitle: "What people order most",
      galCal: "Fried calamari",
      galPimientos: "Padrón peppers",
      galCostillas: "Grilled ribs",
      galPostre: "Homemade cheesecake",
      reserveEyebrow: "Reservations",
      reserveTitle: "We'll hold your table",
      reserveLede: "The fastest way to book is by phone. You can also send us a request and we'll confirm the same day.",
      reserveCallLabel: "Call now",
      formName: "Name",
      formDate: "Date",
      formTime: "Time",
      formPeople: "Guests",
      formPhone: "Phone",
      formSubmit: "Request a table",
      formNote: "We'll confirm by phone the same day.",
      locEyebrow: "Getting here",
      locTitle: "Carrer de Sardenya, 380",
      locAddressLabel: "Address",
      locPhoneLabel: "Phone",
      locHoursLabel: "Hours",
      locHoursValue: "Every day, 12:00pm–5:00pm and 8:00pm–12:00am",
      locMetroLabel: "Metro",
      locMetroValue: "Sagrada Família (L2 / L5), 8 min walk",
      locCta: "Get directions on Google Maps",
      footerTag: "Catalan cooking next to Sagrada Família, since 1989.",
      footerVisitTitle: "Visit us",
      footerHoursTitle: "Hours",
      footerRights: "All rights reserved."
    }
  };

  var htmlLangMap = { es: "es", ca: "ca", en: "en" };
  var STORAGE_KEY = "elmirador-lang";

  function applyLanguage(lang){
    var dict = translations[lang] || translations.es;
    document.querySelectorAll("[data-i18n]").forEach(function(el){
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.documentElement.lang = htmlLangMap[lang] || "es";
    document.querySelectorAll(".lang-btn").forEach(function(btn){
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch(e) {}
  }

  function initLangSwitch(){
    var buttons = document.querySelectorAll(".lang-btn");
    buttons.forEach(function(btn){
      btn.addEventListener("click", function(){
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });
    var saved = "es";
    try { saved = localStorage.getItem(STORAGE_KEY) || "es"; } catch(e) {}
    applyLanguage(saved);
  }

  function initMobileNav(){
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.querySelector(".main-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function(){
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function(link){
      link.addEventListener("click", function(){
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initReserveForm(){
    var form = document.getElementById("reserve-form");
    if (!form) return;
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var data = new FormData(form);
      var subject = "Reserva — El Mirador";
      var body = [
        "Nombre: " + data.get("name"),
        "Fecha: " + data.get("date"),
        "Hora: " + data.get("time"),
        "Comensales: " + data.get("people"),
        "Teléfono: " + data.get("phone")
      ].join("\n");
      window.location.href = "mailto:restaurant@elmiradorbcn.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  document.addEventListener("DOMContentLoaded", function(){
    initLangSwitch();
    initMobileNav();
    initReserveForm();
  });
})();
