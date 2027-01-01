(function () {
  'use strict';

  var STRINGS = {
    ru: {
      title: 'Музей открыток Минска',
      tagline: 'Больше чем просто открытки',
      footerNavTitle: 'Разделы',
      footerContact: 'Связаться:',
      footerRights: function (y) { return '© ' + y + ' postcard-museum.by'; },
      metaDescription: 'Музей открыток Минска: как менялся город на открытках разных лет. Улицы, площади, здания, издатели и серии.',
      metaTag: function (name) { return name + ' на открытках Минска. Музей открыток Минска: как менялся город на открытках разных лет.'; },
      metaSeries: function (pub, label) { return 'Серия открыток Минска: ' + pub + (label ? ', ' + label : '') + '. Пример оборотной стороны и все открытки серии.'; },
      metaPlaces: 'Места Минска на открытках: улицы, площади, здания, религиозные объекты, по периодам.',
      metaAbout: 'О проекте «Музей открыток Минска»: некоммерческая галерея открыток Минска, сотрудничество с филокартистами, благодарности и контакты.',
      navGallery: 'Галерея',
      navPlaces: 'Места',
      navAbout: 'О проекте',
      navMap: 'Карта',
      mapTitle: 'Карта мест',
      mapLoading: 'Загружаю карту…',
      mapError: 'Не удалось загрузить карту. Проверьте подключение к интернету.',
      mapNone: 'Для этого периода пока нет мест с координатами.',
      mapPlaces: function (n) { return 'Мест на карте: ' + n; },
      metaMap: 'Карта мест Минска на открытках: где снимали улицы, площади и здания, по периодам.',
      navPublishers: 'Издатели',
      galleryTitle: 'Галерея',
      homeStats: function (o) { return ['Открыток: ' + o.cards, 'Серий: ' + o.series, 'Издателей: ' + o.pubs, 'Мест: ' + o.places]; },
      tileGallery: 'Вся галерея', tileGalleryText: 'Открытки по издателям и сериям',
      tilePlaces: 'Места', tilePlacesText: 'Улицы, площади и здания по периодам',
      tilePublishers: 'Издатели и серии', tilePublishersText: 'Кто выпускал открытки и в каких сериях',
      tileRandom: 'Случайная открытка', tileRandomText: 'Открыть любую и листать дальше',
      recentTitle: 'Недавно добавлено', recentSeries: function (n) { return 'Открыток: ' + n; },
      publishersTitle: 'Издатели и серии',
      metaPublishers: 'Издатели открыток Минска и их серии: кто выпускал открытки и в каком году. Музей открыток Минска.',
      searchPlaceholder: 'Поиск: улица, издатель, год…', searchLabel: 'Поиск по сайту', searchTitle: 'Поиск',
      searchHint: 'Введите слово для поиска: название, улицу, издателя, серию или год.',
      searchNone: 'Ничего не найдено.',
      searchPlaces: 'Места', searchPublishers: 'Издатели', searchSeries: 'Серии', searchCards: 'Открытки',
      searchAllCards: function (q) { return 'Все открытки по запросу «' + q + '»'; },
      randomAgain: 'Другая случайная',
      relSeries: 'Ещё из этой серии', relSeriesAll: 'Вся серия',
      relPlace: function (name) { return 'Ещё: ' + name; }, relPlaceAll: 'Все открытки места',
      pubCount: function (n) { return 'Издателей: ' + n; },
      pubMore: function (n) { return 'ещё ' + n; }, pubLess: 'свернуть',
      sortBy: 'Сортировка', sortYear: 'По году', sortName: 'По алфавиту', sortCount: 'По числу открыток',
      aboutTitle: 'О проекте',
      aboutP: [
        '«Музей открыток Минска» — онлайн-собрание открыток с видами города, изданных с начала XX века до наших дней. В нём представлены улицы и площади, храмы, вокзалы, гостиницы, театры, рынки и другие городские объекты в том виде, в каком их фиксировали издатели разных лет.',
        'Открытки систематизированы так, как они выпускались: по издателям и сериям. Все издатели собраны в общем списке, а у каждой серии есть отдельная страница с образцом оборотной стороны. У каждого места (улицы, площади, здания) тоже есть своя страница, где все его открытки расположены по годам. Места постепенно отмечаются на карте.',
        { h: 'Развитие проекта' },
        'Коллекция пополняется, идёт разметка мест на открытках и их геопривязка, готовятся новые описания серий и мест. Ведутся переговоры с другими филокартистами об объединении собраний на базе сайта.',
        { h: 'Сотрудничество' },
        'Автор заинтересован в сотрудничестве с коллекционерами и исследователями. Сейчас актуальны следующие направления:',
        { ul: [
          'объединение коллекций в рамках музея',
          'приобретение открыток Минска, которых в собрании пока нет: автор готов выкупить их для пополнения онлайн-музея',
          'уточнение подписей, годов издания и мест съёмки у открыток, уже представленных на сайте'
        ] },
        'Открытки, размещённые на сайте, находятся в собрании автора либо предоставлены другими филокартистами.',
        'Проект некоммерческий. Он рассчитан на всех, кому интересна история Минска и её отражение в открытках.',
        { h: 'Источники' },
        'Для дореволюционных открыток используется нумерация по книге:',
        'Величко, А. М. История Минска в открытках до 1918 г. / А. М. Величко, Е. И. Хорошевич. — Минск : Рифтур, 2026. — ISBN 978-985-7332-29-8.',
        { h: 'Использование материалов' },
        'Материалы сайта можно просматривать и использовать в личных целях, а цитировать их со ссылкой на postcard-museum.by. Для публикаций в СМИ и любого коммерческого использования нужно письменное согласие автора: напишите ему по адресу из раздела «Связаться с автором».'
      ],
      aboutThanksTitle: 'Благодарности и ссылки',
      aboutContactTitle: 'Связаться с автором',
      aboutContactBefore: 'По любым вопросам, идеям, правкам и дополнениям пишите на адрес ',
      aboutContactAfter: '.',

      seriesPageSub: 'Страница серии',
      crumbsLabel: 'Навигационная цепочка',
      backSample: 'Пример оборотной стороны',
      backZoom: 'Нажмите, чтобы увеличить', backShrink: 'Нажмите, чтобы уменьшить',
      vShowBack: 'Оборот (пример)', vShowFront: 'Лицевая сторона',
      vLoan: '* Открытка из частной коллекции', vYear: 'Год', vCity: 'Город', vNumber: 'Номер',
      copyLink: 'Скопировать ссылку', linkCopied: 'Ссылка скопирована', shareLink: 'Поделиться',
      noBack: 'Пример оборотной стороны пока не добавлено.',
      moreInfo: 'Дополнительная информация о серии появится позже.',
      showOnMap: 'Показать на карте', onMap: 'На карте', panorama: 'Панорама', openPanorama: 'Открыть панораму места', noMap: 'Локация не указана',
      showMore: 'Показать ещё',
      noSeries: 'Такой серии нет.',
      seriesCards: 'Открытки серии',
      seriesInfo: 'Информация о серии', seriesAbout: 'Описание',
      aboutPublisher: 'Об издателе', pubSources: 'Источники',
      pubAllCards: 'Все открытки издателя',
      city: 'Город',
      allCities: 'Все города',
      publisher: 'Издатель',
      allPublishers: 'Все издатели',
      noPublisher: 'Издатель не указан',
      period: 'Период',
      allPeriods: 'Все периоды',
      found: function (n) { return 'Открыток: ' + n; },
      foundOf: function (n, total) { return 'Открыток: ' + n + ' из ' + total; },
      galleryCount: function (n, total) { return n === total ? 'всего ' + total : 'показано ' + n + ' из ' + total; },
      empty: 'По этим условиям открыток нет.',
      noTag: 'Такой метки нет.',
      placesTitle: 'Места на открытках',
      placesIn: function (city) { return 'Места города ' + city; },
      placesAll: 'Все периоды', placesSearch: 'Найти место…', placesNone: 'Ничего не найдено.',
      typeOther: 'Прочее', eOther: 'Метка',
      allPeriodsLink: 'Показать все периоды',
      sameAs: 'Также известно как',
      sameLabel: 'Это же место',
      sameShow: function (n) { return 'Показать открытки других эпох (+' + n + ')'; },
      sameHide: function (n) { return 'Открытки других эпох показаны (+' + n + ')'; },
      viewMode: 'Вид', viewGrouped: 'По издателям и сериям', viewFlat: 'Одним списком', viewSeries: 'Серии', viewPub: 'Издатели',
      circa: 'ок. ', yearSuffix: ' г.', yearsSuffix: ' гг.',
      series: 'Серия',
      no: '#',
      decade: function (d) { return d + '-е'; },
      loadError: 'Не удалось загрузить данные. Если вы открыли index.html двойным щелчком, запустите локальный сервер (например, python -m http.server) и откройте http://localhost:8000.',
      close: 'Закрыть', prev: 'Предыдущая', next: 'Следующая', viewerLabel: 'Просмотр открытки',
      vMore: 'Подробнее', vLess: 'Свернуть', zoomOpen: 'Увеличить открытку', zoomLabel: 'Увеличение открытки', toTop: 'Наверх',
      navFav: 'Избранное',
      favAdd: 'В избранное', favIn: 'В избранном', favRemove: 'Убрать из избранного',
      favTitle: 'Избранное', favSharedTitle: 'Подборка открыток',
      favCountLabel: 'Открыток: ',
      favEmpty: 'Пока здесь пусто. Нажмите на сердечко на открытке, чтобы сохранить её сюда.',
      favEmptyShared: 'По этой ссылке нет открыток: возможно, они были удалены или ссылка повреждена.',
      favNote: 'Избранное хранится в этом браузере. Чтобы открыть его на другом устройстве или показать другу, скопируйте ссылку на подборку.',
      favSharedNote: 'Эту подборку собрал другой посетитель. Её можно добавить в своё избранное.',
      favShare: 'Скопировать ссылку на подборку', favShareSend: 'Поделиться подборкой', favLinkCopied: 'Ссылка скопирована',
      favClear: 'Очистить избранное', favClearAsk: 'Убрать все открытки из избранного?',
      favAddAll: 'Добавить всё в мои', favAddedAll: 'Добавлено в избранное', favMine: 'Моё избранное',
      metaFav: 'Избранные открытки Минска: личная подборка из музея открыток, которой можно поделиться по ссылке.'
    },
    en: {
      title: 'Minsk Postcard Museum',
      tagline: 'More than just postcards',
      footerNavTitle: 'Sections',
      footerContact: 'Contact:',
      footerRights: function (y) { return '© ' + y + ' postcard-museum.by'; },
      metaDescription: 'Minsk Postcard Museum: how the city has changed, through postcards of different years. Streets, squares, buildings, publishers and series.',
      metaTag: function (name) { return name + ' on postcards of Minsk. Minsk Postcard Museum: how the city has changed, through postcards of different years.'; },
      metaSeries: function (pub, label) { return 'A series of postcards of Minsk: ' + pub + (label ? ', ' + label : '') + '. A sample of the back side and every postcard of the series.'; },
      metaPlaces: 'Places of Minsk on postcards: streets, squares, buildings, religious sites, by period.',
      metaAbout: 'About the Minsk Postcard Museum: a non-commercial gallery of postcards of Minsk, collaboration with collectors, acknowledgements and contact.',
      navGallery: 'Gallery',
      navPlaces: 'Places',
      navAbout: 'About',
      navMap: 'Map',
      mapTitle: 'Map of places',
      mapLoading: 'Loading the map…',
      mapError: 'The map could not be loaded. Please check your internet connection.',
      mapNone: 'No places with coordinates for this period yet.',
      mapPlaces: function (n) { return 'Places on the map: ' + n; },
      metaMap: 'Map of places of Minsk on postcards: where streets, squares and buildings were photographed, by period.',
      navPublishers: 'Publishers',
      galleryTitle: 'Gallery',
      homeStats: function (o) { return ['Postcards: ' + o.cards, 'Series: ' + o.series, 'Publishers: ' + o.pubs, 'Places: ' + o.places]; },
      tileGallery: 'Full gallery', tileGalleryText: 'Postcards by publisher and series',
      tilePlaces: 'Places', tilePlacesText: 'Streets, squares and buildings by period',
      tilePublishers: 'Publishers and series', tilePublishersText: 'Who issued the postcards, and in which series',
      tileRandom: 'Random postcard', tileRandomText: 'Open any one and keep browsing',
      recentTitle: 'Recently added', recentSeries: function (n) { return 'Postcards: ' + n; },
      publishersTitle: 'Publishers and series',
      metaPublishers: 'Publishers of postcards of Minsk and their series: who issued postcards and when. Minsk Postcard Museum.',
      searchPlaceholder: 'Search: street, publisher, year…', searchLabel: 'Search the site', searchTitle: 'Search',
      searchHint: 'Type a word to search: a title, a street, a publisher, a series or a year.',
      searchNone: 'Nothing found.',
      searchPlaces: 'Places', searchPublishers: 'Publishers', searchSeries: 'Series', searchCards: 'Postcards',
      searchAllCards: function (q) { return 'All postcards for “' + q + '”'; },
      randomAgain: 'Another random one',
      relSeries: 'More from this series', relSeriesAll: 'Whole series',
      relPlace: function (name) { return 'More: ' + name; }, relPlaceAll: 'All postcards of the place',
      pubCount: function (n) { return 'Publishers: ' + n; },
      pubMore: function (n) { return n + ' more'; }, pubLess: 'show less',
      sortBy: 'Sort', sortYear: 'By year', sortName: 'A to Z', sortCount: 'By number of postcards',
      aboutTitle: 'About the project',
      aboutP: [
        'The Minsk Postcard Museum is an online collection of postcards with views of the city, published from the beginning of the 20th century to the present day. It shows streets and squares, churches, railway stations, hotels, theatres, markets and other city landmarks as the publishers of different years captured them.',
        'The postcards are organised the way they were issued: by publisher and series. All publishers are gathered in one list, and every series has its own page with a sample of the back side. Every place (a street, a square, a building) also has its own page where all its postcards are arranged by year. Places are gradually being marked on the map.',
        { h: 'Development' },
        'The collection keeps growing: places are being identified on the postcards and given map locations, and new descriptions of series and places are in preparation. Talks are under way with other postcard collectors (philocartists) about combining collections on the basis of this site.',
        { h: 'Collaboration' },
        'The author is interested in working with collectors and researchers. The current areas are:',
        { ul: [
          'combining collections within the museum',
          'acquiring postcards of Minsk that are not yet in the collection: the author is ready to buy them to enrich the online museum',
          'clarifying captions, years of issue and shooting locations for postcards already shown on the site'
        ] },
        'The postcards shown on the site belong to the author\'s collection or have been kindly provided by other postcard collectors.',
        'The project is non-commercial. It is meant for everyone who is interested in the history of Minsk and how it is reflected in postcards.',
        { h: 'Sources' },
        'For pre-revolutionary postcards the numbering from the following book is used:',
        'Velichko, A. M. Istoriya Minska v otkrytkakh do 1918 g. [History of Minsk in Postcards before 1918] / A. M. Velichko, E. I. Khoroshevich. — Minsk : Riftur, 2026. — ISBN 978-985-7332-29-8.',
        { h: 'Use of materials' },
        'You may view the materials of the site and use them for personal purposes, and quote them with a link to postcard-museum.by. Publication in the media and any commercial use require the written consent of the author: write to the address in the "Contact the author" section.'
      ],
      aboutThanksTitle: 'Acknowledgements and links',
      aboutContactTitle: 'Contact the author',
      aboutContactBefore: 'For any questions, ideas, corrections and additions, write to ',
      aboutContactAfter: '.',

      seriesPageSub: 'Series page',
      crumbsLabel: 'Breadcrumbs',
      backSample: 'Sample of the back side',
      backZoom: 'Click to enlarge', backShrink: 'Click to reduce',
      vShowBack: 'Back side (sample)', vShowFront: 'Front side',
      vLoan: '* Postcard from a private collection', vYear: 'Year', vCity: 'City', vNumber: 'Number',
      copyLink: 'Copy link', linkCopied: 'Link copied', shareLink: 'Share',
      noBack: 'No back-side sample has been added yet.',
      moreInfo: 'More information about the series will appear later.',
      showOnMap: 'Show on map', onMap: 'On the map', panorama: 'Panorama', openPanorama: 'Open the panorama of the place', noMap: 'No location set',
      showMore: 'Show more',
      noSeries: 'No such series.',
      seriesCards: 'Postcards of the series',
      seriesInfo: 'About the series', seriesAbout: 'Description',
      aboutPublisher: 'About the publisher', pubSources: 'Sources',
      pubAllCards: 'All postcards of the publisher',
      city: 'City',
      allCities: 'All cities',
      publisher: 'Publisher',
      allPublishers: 'All publishers',
      noPublisher: 'Publisher unknown',
      period: 'Period',
      allPeriods: 'All periods',
      found: function (n) { return 'Postcards: ' + n; },
      foundOf: function (n, total) { return 'Postcards: ' + n + ' of ' + total; },
      galleryCount: function (n, total) { return n === total ? total + ' in total' : 'showing ' + n + ' of ' + total; },
      empty: 'No postcards match these filters.',
      noTag: 'No such tag.',
      placesTitle: 'Places on postcards',
      placesIn: function (city) { return 'Places in ' + city; },
      placesAll: 'All periods', placesSearch: 'Find a place…', placesNone: 'Nothing found.',
      typeOther: 'Other', eOther: 'Tag',
      allPeriodsLink: 'Show all periods',
      sameAs: 'Also known as',
      sameLabel: 'Same place',
      sameShow: function (n) { return 'Show postcards of other eras (+' + n + ')'; },
      sameHide: function (n) { return 'Postcards of other eras shown (+' + n + ')'; },
      viewMode: 'View', viewGrouped: 'By publisher and series', viewFlat: 'Single list', viewSeries: 'Series', viewPub: 'Publishers',
      circa: 'c. ', yearSuffix: '', yearsSuffix: '',
      series: 'Series',
      no: '#',
      decade: function (d) { return d + 's'; },
      loadError: 'Could not load the data. If you opened index.html by double-clicking it, start a local server (for example python -m http.server) and open http://localhost:8000.',
      close: 'Close', prev: 'Previous', next: 'Next', viewerLabel: 'Postcard viewer',
      vMore: 'Details', vLess: 'Collapse', zoomOpen: 'Zoom in', zoomLabel: 'Postcard zoom', toTop: 'Back to top',
      navFav: 'Favourites',
      favAdd: 'Add to favourites', favIn: 'In favourites', favRemove: 'Remove from favourites',
      favTitle: 'Favourites', favSharedTitle: 'A selection of postcards',
      favCountLabel: 'Postcards: ',
      favEmpty: 'Nothing here yet. Tap the heart on a postcard to save it here.',
      favEmptyShared: 'There are no postcards at this link: they may have been removed or the link is damaged.',
      favNote: 'Favourites are kept in this browser. To open them on another device or show them to a friend, copy the link to the selection.',
      favSharedNote: 'This selection was made by another visitor. You can add it to your own favourites.',
      favShare: 'Copy link to the selection', favShareSend: 'Share the selection', favLinkCopied: 'Link copied',
      favClear: 'Clear favourites', favClearAsk: 'Remove all postcards from favourites?',
      favAddAll: 'Add all to mine', favAddedAll: 'Added to favourites', favMine: 'My favourites',
      metaFav: 'Favourite postcards of Minsk: a personal selection from the postcard museum that can be shared by link.'
    }
  };

  var CONTACT_EMAIL = 'contact@postcard-museum.by';
  var PUB_CHIPS = 4;
  var app = document.getElementById('app');
  var lang = localStorage.getItem('lang') === 'en' ? 'en' : 'ru';
  var cards = [];
  var tags = {};
  var publishers = {};
  var cities = {};
  var series = {};
  var tagTypes = {};
  var periods = {};
  var thanks = { items: [], note: {} };  // data/thanks.json: the "Acknowledgements and links" part of About
  var lazy = null;
  var orderedAll = null;
  var bySid = {};
  var byTag = {};
  var byPub = {};
  var byId = {};
  var shownHash = null; // hash of the page drawn in #app (null until the first render)
  var loadMore = null;  // draws the next batch of the page's lazy blocks; returns false when there is nothing left (null: page has no batches)
  var pageId = null;    // id of the history entry whose page is drawn (kept in history.state), the key of its saved scroll position
  var scrollMem = {};   // { pageId: scrollY } so that Back returns to the same place in a long gallery
  try { scrollMem = JSON.parse(sessionStorage.getItem('scrollMem') || '{}') || {}; } catch (e) { scrollMem = {}; }
  var ready = false;    // the data is loaded
  var searchIndexData = null;
  var searchInput = null;
  var searchClose = function () {};

  var viewer = {
    root: document.getElementById('viewer'),
    imgbox: document.getElementById('v-imgbox'),
    img: document.getElementById('v-img'),
    caption: document.getElementById('v-caption'),
    prev: document.getElementById('v-prev'),
    next: document.getElementById('v-next'),
    close: document.getElementById('v-close'),
    expand: document.getElementById('v-expand'),
    status: document.getElementById('v-status'),
    opener: null,  // the element that had focus when the viewer opened: it gets the focus back on close
    list: [],
    index: 0,
    back: false,    // true = the picture shows the back-side sample of the series instead of the card
    details: false, // narrow window: the caption below the picture is a one-line "drawer"; true = opened with "Details"
    base: '',      // hash of the page under the viewer: the address goes back to it when the viewer closes
    pushed: false  // true when opening the viewer added a history entry (closing then goes Back)
  };

  // Full-screen picture with magnifying (pinch, wheel, double tap) and dragging. Lives inside #viewer.
  var zoom = {
    root: document.getElementById('v-zoom'),
    img: document.getElementById('vz-img'),
    close: document.getElementById('vz-close'),
    open: false,
    s: 1, tx: 0, ty: 0,  // scale and offset of the picture (px) relative to its fitted size
    w: 0, h: 0,          // fitted size of the picture (px)
    W: 0, H: 0,          // size of the screen (px)
    max: 4,              // biggest scale
    dx: 0, dy: 0,        // the picture follows the finger while it is not magnified (swipe to page or to close)
    pointers: {},        // pointerId -> {x, y}
    g: null,             // current gesture
    pinched: false,      // two fingers were used since the first finger went down: no paging or closing swipe until all fingers are up
    lastTap: null
  };

  function t(key, arg, arg2) {
    var v = STRINGS[lang][key];
    return typeof v === 'function' ? v(arg, arg2) : v;
  }

  function loc(obj) {
    if (!obj) return '';
    return obj[lang] || obj.ru || obj.en || '';
  }

  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'text') node.textContent = attrs[k];
        else if (k === 'class') node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    for (var i = 2; i < arguments.length; i++) {
      if (arguments[i]) node.appendChild(arguments[i]);
    }
    return node;
  }

  // ---- years ----------------------------------------------------------

  function yearStart(c) { return c.year != null ? c.year : c.yearFrom; }
  function yearEnd(c) { return c.year != null ? c.year : c.yearTo; }

  // 1900 and 1910 are not real dates: they stand for "1900-1910" and "1910-1918" (see APPROX_YEARS), so they are shown as a range.
  var APPROX_YEARS = { 1900: 1910, 1910: 1918 };
  function isApprox(c) { return c.year != null && !!APPROX_YEARS[c.year]; }
  function shownEnd(c) { return isApprox(c) ? APPROX_YEARS[c.year] : yearEnd(c); }

  function yearLabel(c) {
    if (isApprox(c)) return c.year + '–' + APPROX_YEARS[c.year];
    if (c.year != null) return (c.circa ? t('circa') : '') + c.year;
    return c.yearFrom + '–' + c.yearTo;
  }

  // Year for the caption under a card: "1900 г.", "1910-1919 гг.", "ок. 1898 г." (English: no suffix).
  function yearCaption(c) {
    if (isApprox(c)) return c.year + '–' + APPROX_YEARS[c.year] + t('yearsSuffix');
    if (c.year != null) return (c.circa ? t('circa') : '') + c.year + t('yearSuffix');
    return c.yearFrom + '\u2013' + c.yearTo + t('yearsSuffix');
  }

  // "Без названия" / "Untitled" is a placeholder, not a real title: the caption shows it muted.
  function isUntitled(c) {
    var ti = c.title || {};
    return !loc(ti) || ti.ru === '\u0411\u0435\u0437 \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u044f' || ti.en === 'Untitled';
  }

  function catalogLabel(c) {
    var parts = [];
    var nm = seriesName(sid(c));
    if (nm) parts.push(nm);
    else if (c.series != null) parts.push(t('series') + ' ' + c.series);
    if (c.number != null) parts.push(t('no') + c.number);
    return parts.join(', ');
  }

  // Catalogue numbers may carry a letter (73, 73a, 74): compare the digits, then the suffix.
  function numCmp(a, b) {
    var pa = String(a == null ? 0 : a).match(/^(\d*)(.*)$/), pb = String(b == null ? 0 : b).match(/^(\d*)(.*)$/);
    return (parseInt(pa[1] || 0, 10) - parseInt(pb[1] || 0, 10)) || (pa[2] < pb[2] ? -1 : pa[2] > pb[2] ? 1 : 0);
  }

  function sortCards(list) {
    return list.slice().sort(function (a, b) {
      return yearStart(a) - yearStart(b) || yearEnd(a) - yearEnd(b) ||
        (a.series || 0) - (b.series || 0) || numCmp(a.number, b.number) ||
        (a.id < b.id ? -1 : 1);
    });
  }

  // A series is one publisher's set of cards; seriesId in the data names it (old data falls back to publisher-series).
  function sid(c) { return c.seriesId || (c.series != null ? (c.publisher || '') + '-' + c.series : ''); }

  // Some series carry their own name (data/series.json "name"): the minor publishers are grouped under "Other publishers"
  // and the real publisher is the name of the series. Such a name replaces "Series N" everywhere.
  function seriesName(id) { var e = id && series[id]; return e && e.name ? loc(e.name) : ''; }

  function cityLabel(id) { return loc(cities[id]) || id; }
  function pubName(id) { return id ? (loc(publishers[id]) || id) : t('noPublisher'); }

  // Publishers ordered by their earliest card, then series ascending (no series last), then year and number.
  // Returns consecutive groups of one publisher + one series.
  function groupByPublisherSeries(list) {
    var first = {};
    list.forEach(function (c) {
      var p = c.publisher || '';
      if (first[p] == null || yearStart(c) < first[p]) first[p] = yearStart(c);
    });
    var rank = function (c) { return c.series == null ? 1e9 : c.series; };
    var sorted = list.slice().sort(function (a, b) {
      var pa = a.publisher || '', pb = b.publisher || '';
      if (pa !== pb) return first[pa] - first[pb] || pubName(pa).localeCompare(pubName(pb)) || (pa < pb ? -1 : 1);
      return rank(a) - rank(b) || yearStart(a) - yearStart(b) || yearEnd(a) - yearEnd(b) ||
        (sid(a) < sid(b) ? -1 : sid(a) > sid(b) ? 1 : 0) || numCmp(a.number, b.number) || (a.id < b.id ? -1 : 1);
    });
    var groups = [];
    sorted.forEach(function (c) {
      var p = c.publisher || '';
      var s = sid(c);
      var last = groups[groups.length - 1];
      if (last && last.publisher === p && last.sid === s) last.cards.push(c);
      else groups.push({ publisher: p, series: c.series == null ? null : c.series, sid: s, cards: [c] });
    });
    return groups;
  }

  function yearRange(list) {
    var lo = Infinity, hi = -Infinity;
    list.forEach(function (c) {
      lo = Math.min(lo, yearStart(c));
      hi = Math.max(hi, shownEnd(c));
    });
    return lo === hi ? String(lo) : lo + '–' + hi;
  }

  // ---- images -----------------------------------------------------------

  function setImage(img, c, folder) {
    img.src = 'images/' + folder + '/' + c.file;
  }

  // The back-side sample of the card's series (file name in images/backs/), or ''.
  function backOf(c) {
    var s = sid(c);
    return (s && series[s] && series[s].back) || '';
  }

  // What the viewer shows for a card now: the front, or the back-side sample of its series (viewer.back).
  function viewerSrc(c) {
    var b = viewer.back && backOf(c);
    return b ? 'images/backs/' + b : 'images/full/' + c.file;
  }

  // Wrap an <img> in a box with a small spinner that disappears when the image has loaded (or failed).
  function withLoader(img, boxClass) {
    var box = el('span', { class: 'imgbox ' + (boxClass || '') + ' loading' }, img);
    var done = function () { box.classList.remove('loading'); };
    img.addEventListener('load', done);
    img.addEventListener('error', done);
    if (img.complete && img.naturalWidth) done();
    return box;
  }



  // ---- viewer ----------------------------------------------------------

  function cardUrl(c) { return location.pathname + location.search + '#/card/' + encodeURIComponent(c.id); }

  // Ctrl/Cmd/Shift/Alt click or a non-main button: the user wants the browser's own behaviour (a new tab), not our viewer.
  function modifiedClick(e) { return !!(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button); }

  // The address to share: the static page of the postcard (pages/card/<id>.html, made by tools/make_pages.py).
  // Unlike #/card/<id> it shows a picture, title and description when the link is pasted into a messenger or a social network.
  // The file name rule is the same as card_slug() in tools/make_pages.py: lower case, anything but a-z 0-9 . _ - becomes a dash.
  function cardPageUrl(c) {
    var name = c.id.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
    return location.origin + location.pathname.replace(/[^\/]*$/, '') + 'pages/card/' + name + '.html';
  }

  // fromHash: the address already is #/card/<id> (direct link, Forward), so no history entry is added.
  function openViewer(list, index, random, fromHash) {
    var wasOpen = !viewer.root.hidden;
    viewer.list = list;
    viewer.index = index;
    viewer.random = !!random;
    if (!wasOpen) {
      viewer.details = false;
      var active = document.activeElement;
      viewer.opener = active && active !== document.body && !viewer.root.contains(active) ? active : null;
      if (fromHash) { viewer.base = shownHash || ''; viewer.pushed = false; }
      else { viewer.base = location.hash; viewer.pushed = true; history.pushState(null, '', cardUrl(list[index])); }
    }
    showCard();
    viewer.root.hidden = false;
    setPageInert(true);
    document.body.classList.add('viewer-open');
    fitViewerImage();
    viewer.close.focus();
  }

  // While the viewer is open the page behind it can not take focus (the viewer is a modal dialog).
  function setPageInert(on) {
    Array.prototype.forEach.call(document.querySelectorAll('.site-header, #app, .site-footer'), function (n) {
      if (on) n.setAttribute('inert', ''); else n.removeAttribute('inert');
    });
  }

  // Switch the open viewer to another list (a series or a place) and continue paging through it.
  function jumpTo(list, index) {
    viewer.list = list;
    viewer.index = index;
    viewer.random = false;
    showCard();
  }

  // Every card in gallery order (publisher, series, year, number): the list the viewer pages through when opened at random.
  function allOrdered() {
    if (!orderedAll) {
      orderedAll = [];
      groupByPublisherSeries(cards).forEach(function (g) { g.cards.forEach(function (c) { orderedAll.push(c); }); });
    }
    return orderedAll;
  }

  function openRandom() {
    var list = allOrdered();
    if (!list.length) return;
    openViewer(list, Math.floor(Math.random() * list.length), true);
  }

  // A row of small previews under the caption: label, thumbnails (click to continue in that list), link to the full list.
  // shown: cards to preview; list: the whole list the viewer continues with.
  function relRow(label, shown, list, href, hrefText) {
    var items = el('span', { class: 'v-rel-items' });
    shown.forEach(function (c) {
      var img = el('img', { alt: loc(c.title) || c.id, loading: 'lazy', decoding: 'async' });
      setImage(img, c, 'thumbs');
      var b = el('button', { type: 'button', class: 'v-rel-thumb', title: (loc(c.title) || c.id) + ' · ' + yearLabel(c) }, img);
      img.addEventListener('error', function () { b.hidden = true; });
      b.addEventListener('click', function () { jumpTo(list, list.indexOf(c)); });
      items.appendChild(b);
    });
    return el('div', { class: 'v-rel' },
      el('div', { class: 'v-rel-head' }, el('span', { class: 'v-rel-label', text: label }), el('a', { class: 'v-rel-all', href: href, text: hrefText })),
      items);
  }

  // Up to n cards of the same series around the current one (it stays in the list, so paging keeps working).
  function nearby(list, c, n) {
    var i = list.indexOf(c);
    var from = Math.max(0, Math.min(i - Math.floor(n / 2), list.length - n - 1));
    return list.slice(from, from + n + 1).filter(function (x) { return x !== c; }).slice(0, n);
  }

  // Up to n other cards of one place, one per year first so that the view shows the place in different years.
  function otherYears(list, c, n) {
    var seen = {}, pick = [], rest = [];
    seen[yearLabel(c)] = true;
    list.forEach(function (x) {
      if (x === c) return;
      var y = yearLabel(x);
      if (!seen[y]) { seen[y] = true; pick.push(x); } else rest.push(x);
    });
    return pick.concat(rest).slice(0, n).sort(function (a, b) { return list.indexOf(a) - list.indexOf(b); });
  }

  // giveFocusBack: the viewer was closed by the user, so the focus returns to the element that opened it
  // (not when the page is being redrawn: that element is gone).
  function hideViewer(giveFocusBack) {
    var wasOpen = !viewer.root.hidden;
    closeZoom(false);
    viewer.root.hidden = true;
    viewer.pushed = false;
    setPageInert(false);
    document.body.classList.remove('viewer-open');
    var opener = viewer.opener;
    viewer.opener = null;
    if (wasOpen && giveFocusBack && opener && document.body.contains(opener) && opener.focus) opener.focus({ preventScroll: true });
  }

  // Closing by the user: Back when opening added a history entry, otherwise put the page address back in place of #/card/<id>.
  function closeViewer() {
    if (viewer.root.hidden) return;
    if (viewer.pushed) {
      history.back();
      setTimeout(function () { if (!viewer.root.hidden) hideViewer(true); }, 400);
    } else {
      hideViewer(true);
      history.replaceState(history.state, '', location.pathname + location.search + viewer.base);
    }
  }

  // Tab stays inside the open viewer.
  function trapTab(e) {
    var root = zoom.open ? zoom.root : viewer.root;
    var nodes = Array.prototype.filter.call(root.querySelectorAll('a[href], button'), function (n) {
      return !n.disabled && n.getClientRects().length > 0;
    });
    if (!nodes.length) return;
    var first = nodes[0], last = nodes[nodes.length - 1];
    var cur = document.activeElement;
    if (!root.contains(cur)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && cur === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && cur === last) { e.preventDefault(); first.focus(); }
  }

  function step(delta) {
    var i = viewer.index + delta;
    if (i < 0 || i >= viewer.list.length) return;
    viewer.index = i;
    showCard();
  }

  // The picture gets whatever height is left under the caption, so the caption (tags, map link, "more from..." rows)
  // never pushes the viewer past the window and no scrollbar appears. Measured, not guessed: the caption height varies.
  function fitViewerImage() {
    if (viewer.root.hidden) return;
    var side = window.matchMedia('(min-width: 901px), (min-width: 600px) and (max-height: 500px)').matches; // wide window: the caption is a column to the right of the picture
    var phone = window.matchMedia('(max-width: 600px)').matches; // the close button needs its own strip above the picture
    viewer.root.classList.toggle('details-open', viewer.details);
    var room = side ? window.innerHeight - 32 : window.innerHeight - viewer.caption.offsetHeight - (phone ? 160 : 56);
    viewer.img.style.maxHeight = Math.max(120, room) + 'px';
  }

  // ---- zoom: the picture over the whole screen, pinch / wheel / double tap to magnify, drag to move ----
  // Not magnified: swipe left or right pages to the next card, swipe down closes. Magnified: dragging moves the picture.
  // Pointer events cover finger, mouse and pen with the same code; the CSS (touch-action: none) keeps the browser's own gestures away.

  function zoomPaint() {
    zoom.img.style.transform = 'translate3d(' + (zoom.tx + zoom.dx) + 'px,' + (zoom.ty + zoom.dy) + 'px,0) scale(' + zoom.s + ')';
    var fade = zoom.dy > 0 ? Math.min(0.6, zoom.dy / (zoom.H * 0.6)) : 0; // pulling down dims the background: it is about to close
    zoom.root.style.backgroundColor = 'rgba(13,10,8,' + (0.97 - fade) + ')';
  }

  // Keep the picture on the screen: smaller than the screen = centred, bigger = no empty edges.
  function zoomClamp() {
    var cw = zoom.w * zoom.s, ch = zoom.h * zoom.s;
    zoom.tx = cw <= zoom.W ? (zoom.W - cw) / 2 : Math.min(0, Math.max(zoom.W - cw, zoom.tx));
    zoom.ty = ch <= zoom.H ? (zoom.H - ch) / 2 : Math.min(0, Math.max(zoom.H - ch, zoom.ty));
  }

  // New scale ns, the point (px, py) of the screen stays under the finger.
  function zoomTo(ns, px, py) {
    ns = Math.min(zoom.max, Math.max(1, ns));
    var k = ns / zoom.s;
    zoom.tx = px - (px - zoom.tx) * k;
    zoom.ty = py - (py - zoom.ty) * k;
    zoom.s = ns;
    zoomClamp();
  }

  function zoomAnimate() {
    zoom.root.classList.add('anim');
    clearTimeout(zoomAnimate.timer);
    zoomAnimate.timer = setTimeout(function () { zoom.root.classList.remove('anim'); }, 260);
  }

  // The picture has loaded or the window changed: fit it to the screen again.
  function zoomLayout() {
    if (!zoom.open) return;
    var nw = zoom.img.naturalWidth, nh = zoom.img.naturalHeight;
    if (!nw || !nh) return;
    zoom.W = zoom.root.clientWidth;
    zoom.H = zoom.root.clientHeight;
    var k = Math.min(zoom.W / nw, zoom.H / nh);
    zoom.w = nw * k;
    zoom.h = nh * k;
    zoom.img.style.width = zoom.w + 'px';
    zoom.img.style.height = zoom.h + 'px';
    zoom.max = Math.max(3, nw / zoom.w * 1.5); // a little past the real pixels of the scan
    zoom.s = 1; zoom.dx = 0; zoom.dy = 0;
    zoomClamp();
    zoomPaint();
    zoom.img.style.opacity = '1';
  }

  // Show the current card of the viewer in the zoom screen.
  function zoomLoad() {
    var c = viewer.list[viewer.index];
    zoom.img.alt = loc(c.title);
    zoom.s = 1; zoom.dx = 0; zoom.dy = 0;
    if (zoom.img.getAttribute('src') !== viewerSrc(c)) {
      zoom.img.style.opacity = '0';
      zoom.img.src = viewerSrc(c);
    }
    if (zoom.img.complete && zoom.img.naturalWidth) zoomLayout();
  }

  function openZoom() {
    if (zoom.open || viewer.root.hidden) return;
    zoom.open = true;
    zoom.root.hidden = false;
    zoom.pointers = {}; zoom.g = null; zoom.lastTap = null;
    zoomLoad();
    zoom.close.focus();
  }

  function closeZoom(giveFocusBack) {
    if (!zoom.open) return;
    zoom.open = false;
    zoom.root.hidden = true;
    zoom.pointers = {}; zoom.g = null;
    if (giveFocusBack) viewer.expand.focus({ preventScroll: true });
  }

  function zoomPointerList() {
    return Object.keys(zoom.pointers).map(function (k) { return zoom.pointers[k]; });
  }

  // One finger = drag (or a tap), two fingers = pinch. Called whenever the number of fingers changes.
  function zoomStartGesture() {
    var p = zoomPointerList();
    if (p.length >= 2) {
      zoom.pinched = true;
      zoom.dx = 0; zoom.dy = 0; // a drag that began before the second finger landed must not stay as an offset
      zoom.g = { kind: 'pinch', d: Math.max(1, Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y)), mx: (p[0].x + p[1].x) / 2, my: (p[0].y + p[1].y) / 2, moved: true };
    } else if (p.length === 1) {
      var prev = zoom.g;
      zoom.g = { kind: 'pan', x: p[0].x, y: p[0].y, x0: p[0].x, y0: p[0].y, t0: Date.now(), moved: !!(prev && prev.moved), axis: null };
    } else {
      zoom.g = null;
    }
  }

  function zoomDown(e) {
    if (e.target.closest && e.target.closest('button')) return;
    if (e.pointerType === 'mouse' && e.button) return;
    if (!Object.keys(zoom.pointers).length) zoom.pinched = false;
    zoom.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    try { zoom.root.setPointerCapture(e.pointerId); } catch (err) { /* the pointer is already gone */ }
    zoom.root.classList.remove('anim');
    zoomStartGesture();
  }

  function zoomMove(e) {
    var p = zoom.pointers[e.pointerId];
    if (!p || !zoom.g) return;
    p.x = e.clientX; p.y = e.clientY;
    var g = zoom.g;
    if (g.kind === 'pinch') {
      var q = zoomPointerList();
      var d = Math.max(1, Math.hypot(q[0].x - q[1].x, q[0].y - q[1].y));
      var mx = (q[0].x + q[1].x) / 2, my = (q[0].y + q[1].y) / 2;
      zoom.tx += mx - g.mx; zoom.ty += my - g.my;     // the two fingers also move the picture
      zoomTo(zoom.s * d / g.d, mx, my);
      g.d = d; g.mx = mx; g.my = my;
      zoomPaint();
      return;
    }
    var ddx = e.clientX - g.x0, ddy = e.clientY - g.y0;
    if (!g.moved && Math.hypot(ddx, ddy) > 10) g.moved = true;
    if (zoom.s > 1.001) {
      zoom.tx += e.clientX - g.x; zoom.ty += e.clientY - g.y;
      zoomClamp();
    } else if (g.moved && !zoom.pinched) {
      if (!g.axis) g.axis = Math.abs(ddx) > Math.abs(ddy) * 1.3 ? 'h' : 'v'; // a diagonal drag counts as "down" (closing is harmless), not as paging
      zoom.dx = g.axis === 'h' ? ddx * 0.8 : 0; // a little resistance: the picture lags behind the finger, so paging feels deliberate
      zoom.dy = g.axis === 'v' ? Math.max(0, ddy) : 0;
    }
    g.x = e.clientX; g.y = e.clientY;
    zoomPaint();
  }

  function zoomUp(e) {
    if (!zoom.pointers[e.pointerId]) return;
    var g = zoom.g;
    delete zoom.pointers[e.pointerId];
    if (Object.keys(zoom.pointers).length) { zoomStartGesture(); return; } // one finger of the pinch is left: carry on as a drag
    zoom.g = null;
    if (!g) return;
    if (zoom.s < 1.03) { zoom.s = 1; zoomClamp(); }
    if (g.kind === 'pan' && !g.moved && Date.now() - g.t0 < 400) { zoomTap(e.clientX, e.clientY); return; }
    var dx = zoom.dx, dy = zoom.dy;
    zoom.dx = 0; zoom.dy = 0;
    zoomAnimate();
    if (zoom.pinched) { zoomPaint(); return; } // the end of a pinch is never a swipe
    if (zoom.s === 1 && g.axis === 'v' && dy > Math.min(120, zoom.H * 0.15)) { zoomPaint(); closeZoom(true); return; }
    zoomPaint();
    // paging needs a clear, long, horizontal swipe (a third of the screen) or a quick flick; a short drag only springs back
    var flick = Date.now() - g.t0 < 220 && Math.abs(dx) > 60;
    if (zoom.s === 1 && g.axis === 'h' && (Math.abs(dx) > Math.min(130, zoom.W * 0.33) || flick)) step(dx < 0 ? 1 : -1);
  }

  // The window size changes on phones also when the address bar slides in or out: only a real change refits (and resets the magnifying).
  function zoomResize() {
    if (zoom.open && zoom.root.clientWidth === zoom.W && zoom.root.clientHeight === zoom.H) return;
    zoomLayout();
  }

  // Double tap: magnify around the tapped point, or back to the whole picture.
  function zoomTap(x, y) {
    var now = Date.now(), last = zoom.lastTap;
    if (last && now - last.t < 320 && Math.hypot(x - last.x, y - last.y) < 40) {
      zoom.lastTap = null;
      zoomAnimate();
      if (zoom.s > 1.01) { zoomTo(1, x, y); } else { zoomTo(Math.min(zoom.max, 2), x, y); }
      zoomPaint();
    } else {
      zoom.lastTap = { t: now, x: x, y: y };
    }
  }

  function zoomWheel(e) {
    e.preventDefault();
    zoomTo(zoom.s * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002)), e.clientX, e.clientY);
    zoomPaint();
  }

  // Keyboard: + and - magnify around the centre of the screen.
  function zoomKey(delta) {
    zoomAnimate();
    zoomTo(zoom.s * (delta > 0 ? 1.5 : 1 / 1.5), zoom.W / 2, zoom.H / 2);
    zoomPaint();
  }

  // True when the data has more than one city; with a single city the city is not repeated in the viewer.
  var cityCount = null;
  // Phones: a row of chips that scrolls sideways. A small arrow at the right edge shows that there is more (it is
  // visible even when exactly N chips fit) and scrolls the row on tap; it disappears at the end of the row.
  function addScrollHint(wrap, chips) {
    var btn = el('button', { type: 'button', class: 'chips-more', 'aria-hidden': 'true', tabindex: '-1', text: '›' });
    btn.addEventListener('click', function () {
      chips.scrollBy ? chips.scrollBy({ left: chips.clientWidth * 0.6, behavior: 'smooth' }) : (chips.scrollLeft += chips.clientWidth * 0.6);
    });
    wrap.appendChild(btn);
    function update() {
      wrap.classList.toggle('has-more', chips.scrollWidth - chips.clientWidth - chips.scrollLeft > 4);
    }
    chips.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    setTimeout(update, 0);
    requestAnimationFrame(update);
  }

  function multiCity() {
    if (cityCount === null) { var seen = {}; cards.forEach(function (c) { if (c.city) seen[c.city] = true; }); cityCount = Object.keys(seen).length; }
    return cityCount > 1;
  }

  function showCard() {
    var c = viewer.list[viewer.index];
    history.replaceState(history.state, '', cardUrl(c));
    var title = loc(c.title);
    viewer.status.textContent = (title ? title + ', ' : '') + yearLabel(c) + ', ' + (viewer.index + 1) + ' / ' + viewer.list.length;
    viewer.img.alt = title;
    viewer.imgbox.classList.add('loading');
    viewer.back = false;
    viewer.img.src = viewerSrc(c);

    viewer.caption.replaceChildren();
    if (title) viewer.caption.appendChild(el('div', { class: 'v-title', text: title }));

    // narrow window: only the title, one line of the main facts (year, publisher, series), the heart and this button are visible;
    // the rest opens with it (CSS: .v-brief, .details-open)
    var more = el('button', { type: 'button', class: 'v-share v-more', text: t(viewer.details ? 'vLess' : 'vMore'), 'aria-expanded': viewer.details ? 'true' : 'false' });
    more.addEventListener('click', function () {
      viewer.details = !viewer.details;
      more.textContent = t(viewer.details ? 'vLess' : 'vMore');
      more.setAttribute('aria-expanded', viewer.details ? 'true' : 'false');
      fitViewerImage();
    });
    var briefText = [yearLabel(c) + (c.loan ? ' *' : ''), c.publisher ? pubName(c.publisher) : '', catalogLabel(c)].filter(Boolean).join(' \u00b7 ');
    viewer.caption.appendChild(el('div', { class: 'v-brief' }, el('span', { class: 'v-yr', text: briefText }),
      el('span', { class: 'v-brief-btns' }, favButton(c, 'v-fav-brief', false), more)));

    var facts = el('dl', { class: 'v-facts' });
    var fact = function (label, value) {
      facts.appendChild(el('dt', { text: label }));
      facts.appendChild(el('dd', null, typeof value === 'string' ? document.createTextNode(value) : value));
    };
    if (multiCity() && c.city) fact(t('vCity'), el('a', { href: buildHash({ city: c.city }), text: cityLabel(c.city) }));
    fact(t('vYear'), yearLabel(c) + (c.loan ? ' *' : ''));
    if (c.publisher) {
      var pubLinks = el('span', null, el('a', { href: buildHash({ city: c.city, pub: c.publisher }), text: pubName(c.publisher) }));
      // "About the publisher": only when the text exists and the card belongs to a series (the text lives on the series page)
      if (pubInfo(c.publisher) && sid(c)) {
        pubLinks.appendChild(document.createTextNode(' \u00b7 '));
        pubLinks.appendChild(el('a', { class: 'v-pub-about', href: pubAboutHash(sid(c)), text: t('aboutPublisher') }));
      }
      fact(t('publisher'), pubLinks);
    }
    if (seriesName(sid(c))) fact(t('series'), seriesName(sid(c)) + (c.number != null ? ', ' + t('no') + c.number : ''));
    else if (c.series != null) fact(t('series'), String(c.series) + (c.number != null ? ', ' + t('no') + c.number : ''));
    else if (c.number != null) fact(t('vNumber'), String(c.number));
    viewer.caption.appendChild(facts);
    if (c.loan) viewer.caption.appendChild(el('p', { class: 'v-loan', text: t('vLoan') })); // quiet mark, only here: no filter, no owner name

    var ul = el('ul', { class: 'v-tags' });
    (c.tags || []).forEach(function (id) {
      if (!tags[id]) return;
      ul.appendChild(el('li', null, el('a', { href: '#/tag/' + encodeURIComponent(id), text: loc(tags[id]) })));
    });
    viewer.caption.appendChild(ul);

    var actions = el('div', { class: 'v-actions' });
    var pano = panoramaOf(c), coordsId = coordsPlaceOf(c);
    if (pano || coordsId) {
      var mapBox = el('div', { class: 'v-map' + (coordsId ? '' : ' pano') }, pinIcon(16));
      if (pano) mapBox.appendChild(el('a', { class: 'pano', href: pano, target: '_blank', rel: 'noopener', text: t('panorama') }));
      if (coordsId) mapBox.appendChild(el('a', { href: placeMapHash(coordsId), text: t('onMap') }));
      actions.appendChild(mapBox);
    }
    // Phones and tablets: the system "Share" sheet (messengers, social networks). Elsewhere: copy the link.
    var canShare = !!(navigator.share && window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    var shareLabel = t(canShare ? 'shareLink' : 'copyLink');
    var share = el('button', { type: 'button', class: 'v-share', text: shareLabel });
    function copyAndTell() {
      copyText(cardPageUrl(c)).then(function (ok) {
        if (ok) share.textContent = t('linkCopied');
        setTimeout(function () { share.textContent = shareLabel; }, 2000);
      });
    }
    share.addEventListener('click', function () {
      if (!canShare) { copyAndTell(); return; }
      navigator.share({ title: title || t('title'), url: cardPageUrl(c) }).catch(function (err) {
        if (!err || err.name !== 'AbortError') copyAndTell(); // the user closing the sheet is not an error
      });
    });
    actions.appendChild(share);
    actions.appendChild(favButton(c, 'v-share v-fav', true));
    if (backOf(c)) {
      var flip = el('button', { type: 'button', class: 'v-share v-flip', text: t('vShowBack') });
      flip.addEventListener('click', function () {
        viewer.back = !viewer.back;
        flip.textContent = t(viewer.back ? 'vShowFront' : 'vShowBack');
        flip.setAttribute('aria-pressed', viewer.back ? 'true' : 'false');
        viewer.imgbox.classList.add('loading');
        var src = viewerSrc(c);
        if (viewer.img.getAttribute('src') !== src) viewer.img.src = src; else viewer.imgbox.classList.remove('loading');
        viewer.img.alt = viewer.back ? t('backSample') : title;
        if (zoom.open) zoomLoad();
      });
      actions.appendChild(flip);
    }
    viewer.caption.appendChild(actions);

    var rels = el('div', { class: 'v-rels' });
    var s = sid(c);
    if (s && bySid[s] && bySid[s].length > 1) {
      rels.appendChild(relRow(t('relSeries'), nearby(bySid[s], c, 6), bySid[s], '#/series/' + encodeURIComponent(s), t('relSeriesAll')));
    }
    var place = (c.tags || []).filter(function (id) { return tags[id] && byTag[id] && byTag[id].length > 1; })[0];
    if (place) {
      rels.appendChild(relRow(t('relPlace', loc(tags[place])), otherYears(byTag[place], c, 6), byTag[place], tagHash(place, '', true), t('relPlaceAll')));
    }
    if (rels.firstChild) viewer.caption.appendChild(rels);

    if (viewer.random) {
      var again = el('button', { type: 'button', class: 'v-again', text: t('randomAgain') });
      again.addEventListener('click', openRandom);
      viewer.caption.appendChild(again);
    }

    viewer.prev.disabled = viewer.index === 0;
    viewer.next.disabled = viewer.index === viewer.list.length - 1;
    fitViewerImage();
    if (zoom.open) zoomLoad();
    if (viewer.img.complete && viewer.img.naturalWidth) preloadNeighbours(); // already cached: there will be no load event
  }

  // The neighbours are fetched only after the current picture has arrived, so they do not compete with it for the connection.
  function preloadNeighbours() {
    [viewer.index - 1, viewer.index + 1].forEach(function (i) {
      if (viewer.list[i]) new Image().src = 'images/full/' + viewer.list[i].file;
    });
  }

  function legacyCopy(text) {
    var ta = el('textarea', { readonly: '', 'aria-hidden': 'true' });
    ta.value = text;
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  // Resolves to true when the text was copied.
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  // panorama = a link to a street-view panorama of the place (a string starting with http). A card's own link wins;
  // otherwise the first of its tags (in the order listed) that has one. On phones the panorama does not work, so CSS hides everything with class "pano".
  function panoramaOf(c) {
    var link = c.panorama;
    var ids = c.tags || [];
    for (var i = 0; !link && i < ids.length; i++) if (tags[ids[i]] && tags[ids[i]].panorama) link = tags[ids[i]].panorama;
    return typeof link === 'string' && /^https?:\/\//i.test(link) ? link : null;
  }

  // The first tag of the card that has coordinates (the place that is shown on our map), or null.
  function coordsPlaceOf(c) {
    var ids = c.tags || [];
    for (var i = 0; i < ids.length; i++) if (tagCoords(tags[ids[i]])) return ids[i];
    return null;
  }

  function placeMapHash(id) { return '#/map?place=' + encodeURIComponent(id); }

  // Small clickable icons: a panorama (an outside link, hidden on phones) and a pin (our map). Returns a list of elements, may be empty.
  function geoIcons(panoLink, placeId) {
    var out = [];
    if (panoLink) {
      out.push(el('a', { class: 'geo-ico pano', href: panoLink, target: '_blank', rel: 'noopener',
        title: t('openPanorama'), 'aria-label': t('openPanorama') }, panoIcon(16)));
    }
    if (placeId) {
      out.push(el('a', { class: 'geo-ico', href: placeMapHash(placeId),
        title: t('showOnMap'), 'aria-label': t('showOnMap') }, pinIcon(16)));
    }
    return out;
  }

  function panoIcon(size) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size || 16));
    svg.setAttribute('height', String(size || 16));
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M21 4H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM8.5 12.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z');
    path.setAttribute('fill', 'currentColor');
    svg.appendChild(path);
    return svg;
  }

  function pinIcon(size) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size || 16));
    svg.setAttribute('height', String(size || 16));
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z');
    path.setAttribute('fill', 'currentColor');
    svg.appendChild(path);
    return svg;
  }

  // ---- favourites ---------------------------------------------------------
  // The ids of saved cards live in localStorage (this browser only, nothing goes to a server). A selection is shared
  // as a plain link: #/favorites?ids=a,b,c shows those cards to anyone and offers to add them to their own list.

  var FAV_KEY = 'favs';
  var favIds = loadFavs();

  function loadFavs() {
    try {
      var v = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return Array.isArray(v) ? v.filter(function (x) { return typeof x === 'string'; }) : [];
    } catch (e) { return []; }
  }

  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favIds)); } catch (e) { /* storage is blocked: the list lives until the page is closed */ }
  }

  function isFav(id) { return favIds.indexOf(id) >= 0; }

  // Saved cards that still exist in the data, in the order they were added.
  function favCards() {
    return favIds.map(function (id) { return byId[id]; }).filter(Boolean);
  }

  function toggleFav(id) {
    var i = favIds.indexOf(id);
    if (i >= 0) favIds.splice(i, 1); else favIds.push(id);
    saveFavs();
    refreshFavs();
  }

  function heartIcon(size) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size || 18));
    svg.setAttribute('height', String(size || 18));
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z');
    svg.appendChild(path);
    return svg;
  }

  // Colour, label and tooltip of one heart button follow the saved list. withText: a pill with words next to the heart.
  function paintFav(b) {
    var on = isFav(b.getAttribute('data-fav'));
    var label = t(on ? 'favRemove' : 'favAdd');
    b.classList.toggle('on', on);
    b.setAttribute('aria-label', label);
    b.setAttribute('title', label);
    var txt = b.querySelector('.fav-txt');
    if (txt) txt.textContent = t(on ? 'favIn' : 'favAdd');
  }

  function favButton(c, cls, withText) {
    var b = el('button', { type: 'button', class: 'fav-btn ' + cls, 'data-fav': c.id }, heartIcon(withText ? 15 : 18));
    if (withText) b.appendChild(el('span', { class: 'fav-txt' }));
    paintFav(b);
    b.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      toggleFav(c.id);
    });
    return b;
  }

  // Every heart on the screen (grid, viewer) and the counter in the header.
  function refreshFavs() {
    Array.prototype.forEach.call(document.querySelectorAll('.fav-btn'), paintFav);
    var link = document.getElementById('nav-fav');
    if (link) {
      var n = ready ? favCards().length : favIds.length;
      link.hidden = n === 0;
      var num = document.getElementById('nav-fav-n');
      if (num) num.textContent = String(n);
    }
  }

  function favLink(list) {
    return location.origin + location.pathname + '#/favorites?ids=' + list.map(function (c) { return encodeURIComponent(c.id); }).join(',');
  }

  // A small pill button that shares (phones) or copies (elsewhere) the link, and tells it in its own label for 2 seconds.
  function linkButton(url, title) {
    var canShare = !!(navigator.share && window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    var label = t(canShare ? 'favShareSend' : 'favShare');
    var btn = el('button', { type: 'button', class: 'chip', text: label });
    function copyAndTell() {
      copyText(url).then(function (ok) {
        if (ok) btn.textContent = t('favLinkCopied');
        setTimeout(function () { btn.textContent = label; }, 2000);
      });
    }
    btn.addEventListener('click', function () {
      if (!canShare) { copyAndTell(); return; }
      navigator.share({ title: title, url: url }).catch(function (err) {
        if (!err || err.name !== 'AbortError') copyAndTell();
      });
    });
    return btn;
  }

  // #/favorites: your saved cards; #/favorites?ids=a,b,c: a selection somebody sent you.
  function renderFavorites(params) {
    var shared = typeof params.ids === 'string';
    var list;
    if (shared) {
      var seen = {};
      list = params.ids.split(',').map(function (id) { return byId[id]; }).filter(function (c) {
        if (!c || seen[c.id]) return false;
        seen[c.id] = true;
        return true;
      });
    } else {
      list = favCards();
    }
    var title = t(shared ? 'favSharedTitle' : 'favTitle');
    setPageMeta(title, t('metaFav'));
    app.appendChild(el('h1', null, document.createTextNode(title), el('span', { class: 'h1-count', text: ' (' + list.length + ')' })));

    if (!list.length) {
      app.appendChild(el('p', { class: 'empty', text: t(shared ? 'favEmptyShared' : 'favEmpty') }));
      if (shared && favIds.length) app.appendChild(el('a', { class: 'chip', href: '#/favorites', text: t('favMine') }));
      return;
    }

    var bar = el('div', { class: 'fav-bar' });
    if (shared) {
      var addAll = el('button', { type: 'button', class: 'chip', text: t('favAddAll') });
      addAll.addEventListener('click', function () {
        list.forEach(function (c) { if (!isFav(c.id)) favIds.push(c.id); });
        saveFavs();
        refreshFavs();
        addAll.textContent = t('favAddedAll');
        setTimeout(function () { addAll.textContent = t('favAddAll'); }, 2000);
      });
      bar.appendChild(addAll);
      if (favIds.length) bar.appendChild(el('a', { class: 'chip', href: '#/favorites', text: t('favMine') }));
    } else {
      bar.appendChild(linkButton(favLink(list), title + ' — ' + t('title')));
      var clear = el('button', { type: 'button', class: 'chip', text: t('favClear') });
      clear.addEventListener('click', function () {
        if (!window.confirm(t('favClearAsk'))) return;
        favIds = [];
        saveFavs();
        render();
      });
      bar.appendChild(clear);
    }
    app.appendChild(bar);
    app.appendChild(el('p', { class: 'count', text: t(shared ? 'favSharedNote' : 'favNote') }));
    renderBlocks(flatBlocks(list));
  }

  function initViewer() {
    viewer.close.addEventListener('click', closeViewer);
    viewer.prev.addEventListener('click', function () { step(-1); });
    viewer.next.addEventListener('click', function () { step(1); });
    viewer.root.addEventListener('click', function (e) {
      if (e.target === viewer.root) closeViewer();
    });
    viewer.img.addEventListener('load', function () { viewer.imgbox.classList.remove('loading'); fitViewerImage(); preloadNeighbours(); });
    window.addEventListener('resize', fitViewerImage);
    viewer.img.addEventListener('error', function () { viewer.imgbox.classList.remove('loading'); });
    viewer.expand.addEventListener('click', openZoom);
    viewer.imgbox.addEventListener('click', openZoom);
    zoom.close.addEventListener('click', function () { closeZoom(true); });
    zoom.img.addEventListener('load', zoomLayout);
    window.addEventListener('resize', zoomResize);
    zoom.img.addEventListener('dragstart', function (e) { e.preventDefault(); });
    zoom.root.addEventListener('pointerdown', zoomDown);
    zoom.root.addEventListener('pointermove', zoomMove);
    zoom.root.addEventListener('pointerup', zoomUp);
    zoom.root.addEventListener('pointercancel', zoomUp);
    zoom.root.addEventListener('wheel', zoomWheel, { passive: false });
    viewer.caption.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      var href = a && a.getAttribute('href');
      if (!href || href.charAt(0) !== '#' || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      e.preventDefault();
      hideViewer(false);
      history.replaceState(null, '', location.pathname + location.search + href);
      render();
    });
    document.addEventListener('keydown', function (e) {
      if (viewer.root.hidden) return;
      if (e.key === 'Escape') { if (zoom.open) closeZoom(true); else closeViewer(); }
      else if (e.key === 'Tab') trapTab(e);
      else if (e.key === 'ArrowLeft') { if (!zoom.open || zoom.s === 1) step(-1); }
      else if (e.key === 'ArrowRight') { if (!zoom.open || zoom.s === 1) step(1); }
      else if (zoom.open && (e.key === '+' || e.key === '=')) zoomKey(1);
      else if (zoom.open && (e.key === '-' || e.key === '_')) zoomKey(-1);
    });
    var startX = null;
    var startY = null;
    viewer.root.addEventListener('touchstart', function (e) {
      // two fingers are never a swipe; a swipe must also be mostly horizontal (see touchend)
      if (zoom.open || e.touches.length > 1) { startX = null; return; }
      startX = e.touches[0].clientX; startY = e.touches[0].clientY;
    }, { passive: true });
    viewer.root.addEventListener('touchcancel', function () { startX = null; }, { passive: true });
    viewer.root.addEventListener('touchend', function (e) {
      if (startX == null) return;
      var dx = e.changedTouches[0].clientX - startX, dy = e.changedTouches[0].clientY - startY;
      startX = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  // ---- views -----------------------------------------------------------

  // viewerList/offset let a grid page through a longer list than the one it shows
  // ctx (optional) says what the block heading already tells: { year: label shown above, series: true if the series is in the heading }.
  // Without ctx (search, places, flat lists) the caption is complete: year, publisher, series and number.
  // Tag page with the "other eras" switch on: card id -> name of the place it carries (shown under the caption).
  var otherNames = {};

  function thumbs(list, viewerList, offset, ctx) {
    var grid = el('div', { class: 'grid' });
    list.forEach(function (c, i) {
      var img = el('img', { loading: 'lazy', decoding: 'async', alt: loc(c.title) });
      setImage(img, c, 'thumbs');
      var a = el('a', { class: 'thumb', href: cardUrl(c), title: loc(c.title) }, withLoader(img, 'fill'));
      a.addEventListener('click', function (e) {
        if (modifiedClick(e)) return; // Ctrl/Cmd/middle click: the browser opens the real link in a new tab
        e.preventDefault();
        openViewer(viewerList || list, (offset || 0) + i);
      });
      var full = [yearLabel(c), pubName(c.publisher), catalogLabel(c)].filter(Boolean).join(' \u00b7 ');
      var untitled = isUntitled(c);
      var name = loc(c.title) || c.id;
      var titleBox, metaLine = '';
      if (ctx && !ctx.byPub) {
        // Inside a block the heading already names publisher and series: the caption is one line,
        // "[year \u00b7] #N Title", where the prefix never shrinks and only the title is cut with an ellipsis.
        // noYear (gallery by series): the year is never shown, so the numbers stay aligned.
        var pre = [ctx.noYear || ctx.year === yearLabel(c) ? '' : yearLabel(c), c.number != null ? t('no') + c.number : ''].filter(Boolean).join(' \u00b7 ');
        if (pre && untitled) titleBox = el('div', { class: 'cap-title' }, el('span', { class: 'cap-pre', text: pre }));
        else if (pre) titleBox = el('div', { class: 'cap-title has-pre' }, el('span', { class: 'cap-pre', text: pre }), el('span', { class: 'cap-name', text: name }));
        else titleBox = el('div', { class: 'cap-title' + (untitled ? ' untitled' : ''), text: name });
      } else {
        // Flat lists (search, places, tag): title, then one line "year \u00b7 series, #N \u00b7 publisher" (the publisher is cut first).
        titleBox = el('div', { class: 'cap-title' + (untitled ? ' untitled' : ''), text: name });
        // byPub: the block heading already names the publisher, so the line is only "year · series, #N".
        metaLine = [yearCaption(c), catalogLabel(c), c.publisher && !(ctx && ctx.byPub) ? pubName(c.publisher) : ''].filter(Boolean).join(' \u00b7 ');
      }
      var caption = el('div', { class: 'cap', title: name + '\n' + full }, titleBox);
      if (metaLine) caption.appendChild(el('div', { class: 'cap-meta', text: metaLine }));
      if (otherNames[c.id]) caption.appendChild(el('div', { class: 'cap-same', text: otherNames[c.id] + ' \u00b7 ' + yearLabel(c) }));
      var card = el('div', { class: 'card' }, a, caption);
      card.appendChild(favButton(c, 'fav-card', false));
      var gis = geoIcons(panoramaOf(c), coordsPlaceOf(c));
      if (gis.length) {
        var gbox = el('div', { class: 'card-geo' });
        gis.forEach(function (g) { gbox.appendChild(g); });
        card.appendChild(gbox);
      }
      img.addEventListener('error', function () { card.hidden = true; });
      grid.appendChild(card);
    });
    return grid;
  }

  function parseHash(fullHash) {
    var h = (fullHash == null ? location.hash : fullHash).replace(/^#\/?/, '');
    var qs = '';
    var q = h.indexOf('?');
    if (q >= 0) { qs = h.slice(q + 1); h = h.slice(0, q); }
    var params = {};
    qs.split('&').forEach(function (p) {
      if (!p) return;
      var kv = p.split('=');
      params[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
    });
    return { parts: h.split('/').filter(Boolean).map(decodeURIComponent), params: params };
  }

  // params.view: '' (by publisher and series, the default), 'pub' (by publisher) or 'flat' (one list).
  function buildHash(params) {
    var q = Object.keys(params).filter(function (k) { return params[k]; })
      .map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]); }).join('&');
    return '#/gallery' + (q ? '?' + q : '');
  }

  // options: [{ id, label }]; the first option is always "all" with an empty value
  function makeSelect(id, allLabel, options, current, onChange) {
    var select = el('select', { id: id });
    select.appendChild(el('option', { value: '', text: allLabel }));
    options.forEach(function (o) {
      var opt = el('option', { value: o.id, text: o.label });
      if (o.id === current) opt.selected = true;
      select.appendChild(opt);
    });
    select.addEventListener('change', function () { onChange(select.value); });
    return select;
  }

  // One publisher + series block: heading, then thumbnails. Blocks are separated by a rule (see .group + .group in CSS).
  // newPub: this block starts a new publisher (heavy rule); otherwise it is another series of the same publisher (dashed rule).
  // yearKnown: the year label already shown above the block (the tag page); otherwise the series years in the heading.
  function drawGroup(g, ordered, offset, showYears, newPub, yearKnown) {
    var title = el('h3', { class: 'group-title' }, el('span', { class: 'gt-pub', text: pubName(g.publisher) }));
    if (g.sid) {
      var label = seriesName(g.sid) || t('series') + ' ' + (g.series != null ? g.series : yearRange(g.cards));
      title.appendChild(el('a', { class: 'gt-series', href: '#/series/' + encodeURIComponent(g.sid), text: label }));
    }
    if (showYears && g.series != null) title.appendChild(el('span', { class: 'gt-years', text: yearRange(g.cards) }));
    return el('section', { class: 'group ' + (newPub ? 'pub-new' : 'series-next') }, title, thumbs(g.cards, ordered, offset, { year: yearKnown || ((showYears && g.series != null) || (g.sid && g.series == null) ? yearRange(g.cards) : null), series: !!g.sid, noYear: !!showYears }));
  }

  // One publisher block without splitting into series: heading (name, years, count), then all its cards in year order.
  function drawPubGroup(pub, cardsOfPub, ordered, offset, newPub) {
    var title = el('h3', { class: 'group-title' }, el('span', { class: 'gt-pub', text: pubName(pub) }),
      el('span', { class: 'gt-years', text: yearRange(cardsOfPub) + ' \u00b7 ' + t('recentSeries', cardsOfPub.length) }));
    return el('section', { class: 'group ' + (newPub ? 'pub-new' : 'series-next') }, title, thumbs(cardsOfPub, ordered, offset, { byPub: true }));
  }

  // Draws blocks ({ n: card count, draw: () => node }) in batches while the user scrolls; the button is a fallback.
  function renderBlocks(blocks) {
    var i = 0;
    var btn = el('button', { type: 'button', class: 'more-btn', text: t('showMore') });
    var sentinel = el('div', { class: 'more' }, btn);
    app.appendChild(sentinel);
    function next() {
      var n = 0;
      while (i < blocks.length && n < 60) { app.insertBefore(blocks[i].draw(), sentinel); n += blocks[i].n; i++; }
      if (i >= blocks.length) {
        sentinel.remove();
        if (lazy) { lazy.disconnect(); lazy = null; }
      } else if (lazy) {
        lazy.unobserve(sentinel);
        lazy.observe(sentinel);
      }
    }
    btn.addEventListener('click', next);
    // the saved scroll position of a long page: draw batches until the page is tall enough
    loadMore = function () {
      if (i >= blocks.length) return false;
      next();
      return true;
    };
    if ('IntersectionObserver' in window) {
      lazy = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) next();
      }, { rootMargin: '800px 0px' });
      lazy.observe(sentinel);
    } else {
      next();
    }
  }

  // One sequence of cards cut into batches of 60 for renderBlocks; the viewer pages through the whole list.
  function flatBlocks(list) {
    var chunks = [];
    for (var s = 0; s < list.length; s += 60) {
      (function (start) {
        chunks.push({ n: Math.min(60, list.length - start), draw: function () { return thumbs(list.slice(start, start + 60), list, start); } });
      })(s);
    }
    return chunks;
  }

  // One sequence of cards cut into batches of 60 for renderBlocks; the viewer pages through the whole list.
  function flatBlocks(list) {
    var chunks = [];
    for (var s = 0; s < list.length; s += 60) {
      (function (start) {
        chunks.push({ n: Math.min(60, list.length - start), draw: function () { return thumbs(list.slice(start, start + 60), list, start); } });
      })(s);
    }
    return chunks;
  }

  function seriesLabel(list) {
    var f = list[0];
    return seriesName(sid(f)) || (f.series != null ? t('series') + ' ' + f.series : yearRange(list));
  }

  function randomOf(list) { return list[Math.floor(Math.random() * list.length)]; }

  // eager: pictures that are on screen at once (the home page tiles) must not wait for the lazy-loading logic;
  // first: the largest one on the page gets the highest fetch priority.
  function coverImg(c, eager, first) {
    var img = el('img', { alt: '', loading: eager ? 'eager' : 'lazy', decoding: 'async' });
    if (first) img.setAttribute('fetchpriority', 'high');
    setImage(img, c, 'thumbs');
    img.addEventListener('error', function () { img.hidden = true; });
    return img;
  }

  function renderHome() {
    // the series count is hidden on phones (class hs-series) so that the line fits on one row
    var statParts = t('homeStats', {
      cards: cards.length, series: Object.keys(bySid).length,
      pubs: Object.keys(byPub).filter(Boolean).length, places: Object.keys(byTag).length
    });
    var stats = el('p', { class: 'count home-stats' });
    statParts.forEach(function (txt, i) {
      stats.appendChild(el('span', { class: i === 1 ? 'hs-series' : '' }, document.createTextNode((i ? ' · ' : '') + txt)));
    });
    app.appendChild(stats);

    // The big tiles show a random cover from cards before 1920 (more attractive); if there are none, from all cards.
    var early = cards.filter(function (c) { return yearStart(c) < 1920; });
    if (!early.length) early = cards;
    var earlyTags = early.filter(function (c) { return (c.tags || []).length; });
    var withTags = cards.filter(function (c) { return (c.tags || []).length; });
    var tiles = el('div', { class: 'tiles' });
    function tile(tag, attrs, cover, title, text) {
      var first = !tiles.firstChild;
      var node = el(tag, attrs, el('span', { class: 'tile-img' }, cover ? coverImg(cover, true, first) : null),
        el('span', { class: 'tile-body' }, el('span', { class: 'tile-title', text: title }), el('span', { class: 'tile-text', text: text })));
      tiles.appendChild(node);
      return node;
    }
    if (cards.length) {
      tile('a', { class: 'tile', href: '#/gallery' }, randomOf(early), t('tileGallery'), t('tileGalleryText'));
      tile('a', { class: 'tile', href: '#/places' }, randomOf(earlyTags.length ? earlyTags : withTags.length ? withTags : early), t('tilePlaces'), t('tilePlacesText'));
      tile('a', { class: 'tile', href: '#/publishers' }, randomOf(early), t('tilePublishers'), t('tilePublishersText'));
      tile('button', { class: 'tile', type: 'button' }, randomOf(early), t('tileRandom'), t('tileRandomText')).addEventListener('click', openRandom);
    }
    app.appendChild(tiles);

    // "Recently added": postcards are appended to postcards.json as they are scanned, so the last ones in the file are the newest.
    // The 12 newest cards (two rows of 6), at most 3 from one series so that one big import does not fill the whole block.
    var newest = [], perSeries = {};
    for (var i = cards.length - 1; i >= 0 && newest.length < 12; i--) {
      var key = sid(cards[i]) || cards[i].id;
      if ((perSeries[key] || 0) >= 3) continue;
      perSeries[key] = (perSeries[key] || 0) + 1;
      newest.push(cards[i]);
    }
    if (newest.length) {
      app.appendChild(el('h2', { text: t('recentTitle') }));
      var row = el('div', { class: 'recent' });
      // The strip is compact and its captions are cut to one line with an ellipsis: the full text is in the tooltip.
      // A click opens the viewer paging through these cards.
      newest.forEach(function (c, i) {
        var title = isUntitled(c) ? pubName(c.publisher) : loc(c.title);
        var meta = [yearLabel(c), catalogLabel(c)].filter(Boolean).join(' · ');
        var item = el('a', { class: 'recent-item', href: cardUrl(c), title: title + ' · ' + meta },
          el('span', { class: 'tile-img' }, coverImg(c)),
          el('span', { class: 'tile-body' }, el('span', { class: 'tile-title', text: title }),
            el('span', { class: 'tile-text', text: meta })));
        item.addEventListener('click', function (e) {
          if (modifiedClick(e)) return;
          e.preventDefault();
          openViewer(newest, i);
        });
        row.appendChild(item);
      });
      app.appendChild(row);
    }
  }

  function pubsHash(period, sort) {
    var q = [];
    if (period) q.push('period=' + encodeURIComponent(period));
    if (sort) q.push('sort=' + encodeURIComponent(sort));
    return '#/publishers' + (q.length ? '?' + q.join('&') : '');
  }

  // The optional description of a publisher: publishers.json -> "<id>": { ru, en, info: { ru, en }, sources: [text] }.
  function pubInfo(id) {
    var p = publishers[id];
    return p && p.info ? loc(p.info) : '';
  }

  function pubParagraphs(id) {
    return pubInfo(id).split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean);
  }

  // Link to the "About the publisher" block of a series page: the page opens scrolled to it (?to=pub).
  function pubAboutHash(seriesId) { return '#/series/' + encodeURIComponent(seriesId) + '?to=pub'; }

  // "About the publisher" on a series page: the whole text on the left, the sources in a narrower column on the right.
  function pubSection(pid) {
    var paras = pubParagraphs(pid);
    if (!paras.length) return null;
    var sources = (publishers[pid] && publishers[pid].sources) || [];
    var sec = el('section', { class: 'pub-block', id: 'pub-about', 'aria-labelledby': 'pub-about-h' });
    sec.appendChild(el('h2', { id: 'pub-about-h', text: t('aboutPublisher') + ': ' + pubName(pid) }));
    var box = el('div', { class: 'pub-block-box' + (sources.length ? ' has-sources' : '') });
    var text = el('div', { class: 'pub-block-text' });
    paras.forEach(function (p) { text.appendChild(linkify('p', p)); });
    text.appendChild(el('p', { class: 'pub-block-foot' }, el('a', { href: buildHash({ pub: pid }), text: t('pubAllCards') })));
    box.appendChild(text);
    if (sources.length) {
      var side = el('div', { class: 'pub-block-side' });
      side.appendChild(el('h3', { text: t('pubSources') }));
      var ol = el('ol', { class: 'pub-sources' });
      sources.forEach(function (s) { ol.appendChild(linkify('li', s)); });
      side.appendChild(ol);
      box.appendChild(side);
    }
    sec.appendChild(box);
    return sec;
  }


  function renderPublishers(params) {
    params = params || {};
    setPageMeta(t('publishersTitle'), t('metaPublishers'));
    app.appendChild(el('h1', { text: t('publishersTitle') }));

    var per = periods[params.period] ? periods[params.period] : null;
    var periodId = per ? params.period : '';
    var sort = params.sort === 'name' || params.sort === 'count' ? params.sort : '';

    // each publisher's cards, limited to the chosen period
    var lists = {};
    Object.keys(byPub).filter(Boolean).forEach(function (id) {
      var l = per ? byPub[id].filter(function (c) { return inPeriod(c, per); }) : byPub[id];
      if (l.length) lists[id] = l;
    });
    var ids = Object.keys(lists).sort(function (a, b) {
      var byName = pubName(a).localeCompare(pubName(b));
      if (sort === 'name') return byName;
      if (sort === 'count') return lists[b].length - lists[a].length || byName;
      return yearStart(lists[a][0]) - yearStart(lists[b][0]) || byName;
    });

    // filters: period (chips with the number of publishers) and sorting
    var perChips = el('div', { class: 'chips', role: 'group', 'aria-label': t('period') });
    var allChip = el('a', { class: 'chip', href: pubsHash('', sort), text: t('allPublishers') },
      el('span', { class: 'chip-n', text: String(Object.keys(byPub).filter(Boolean).length) }));
    if (!per) allChip.setAttribute('aria-current', 'true');
    perChips.appendChild(allChip);
    Object.keys(periods).forEach(function (pid) {
      var n = Object.keys(byPub).filter(function (id) {
        return id && byPub[id].some(function (c) { return inPeriod(c, periods[pid]); });
      }).length;
      if (!n) return;
      var a = el('a', { class: 'chip', href: pubsHash(pid, sort), text: loc(periods[pid].title) }, el('span', { class: 'chip-n', text: String(n) }));
      if (pid === periodId) a.setAttribute('aria-current', 'true');
      perChips.appendChild(a);
    });
    var sortChips = el('div', { class: 'chips' });
    [['', 'sortYear'], ['name', 'sortName'], ['count', 'sortCount']].forEach(function (o) {
      var a = el('a', { class: 'chip', href: pubsHash(periodId, o[0]), text: t(o[1]) });
      if (o[0] === sort) a.setAttribute('aria-current', 'true');
      sortChips.appendChild(a);
    });
    var perWrap = el('div', { class: 'filters-period' }, perChips);
    app.appendChild(el('div', { class: 'filters' }, perWrap));
    addScrollHint(perWrap, perChips);
    app.appendChild(el('div', { class: 'view-bar' }, sortChips));

    var grid = el('div', { class: 'pubs' });
    ids.forEach(function (id) {
      var list = lists[id];
      var sids = [];
      list.forEach(function (c) { var k = sid(c); if (k && sids.indexOf(k) < 0) sids.push(k); });
      var chips = el('div', { class: 'chips' });
      // long lists of series are folded: the first PUB_CHIPS chips plus a "more" button (a single leftover chip is not worth a button)
      var fold = sids.length > PUB_CHIPS + 1;
      sids.forEach(function (k, i) {
        var chip = el('a', { class: 'chip', href: '#/series/' + encodeURIComponent(k),
          text: seriesLabel(bySid[k]) + (bySid[k][0].series != null && !bySid[k].some(isApprox) ? ' · ' + yearRange(bySid[k]) : '') });
        if (fold && i >= PUB_CHIPS) chip.hidden = true;
        chips.appendChild(chip);
      });
      if (fold) {
        var extra = sids.length - PUB_CHIPS;
        var toggle = el('button', { type: 'button', class: 'chip chip-more', text: t('pubMore', extra), 'aria-expanded': 'false' });
        toggle.addEventListener('click', function () {
          var open = toggle.getAttribute('aria-expanded') !== 'true';
          Array.prototype.forEach.call(chips.querySelectorAll('a.chip'), function (c, i) { c.hidden = !open && i >= PUB_CHIPS; });
          toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
          toggle.textContent = open ? t('pubLess') : t('pubMore', extra);
        });
        chips.appendChild(toggle);
      }
      var count = el('p', { class: 'count', text: yearRange(list) + ' · ' + t('found', list.length) });
      if (pubInfo(id) && sids.length) {
        count.appendChild(document.createTextNode(' · '));
        count.appendChild(el('a', { class: 'pub-more', href: pubAboutHash(sids[0]), text: t('aboutPublisher') }));
      }
      grid.appendChild(el('section', { class: 'pub' },
        el('a', { class: 'pub-img', href: buildHash({ pub: id }) }, coverImg(list[0])),
        el('div', { class: 'pub-body' },
          el('h3', null, el('a', { href: buildHash({ pub: id }), text: pubName(id) })),
          count,
          chips)));
    });
    app.appendChild(grid);
  }

  // ---- search ----------------------------------------------------------

  function normText(x) { return String(x == null ? '' : x).toLowerCase().replace(/ё/g, 'е'); }

  function bothLangs(obj) { return obj ? normText((obj.ru || '') + ' ' + (obj.en || '')) : ''; }

  function buildSearchIndex() {
    var idx = { places: [], pubs: [], series: [], cards: [] };
    Object.keys(byTag).forEach(function (id) {
      idx.places.push({ text: bothLangs(tags[id]), label: loc(tags[id]), n: byTag[id].length, href: tagHash(id, '', true) });
    });
    Object.keys(byPub).forEach(function (id) {
      if (!id) return;
      idx.pubs.push({ text: bothLangs(publishers[id]) + ' ' + bothLangs((publishers[id] || {}).info), label: pubName(id), n: byPub[id].length, href: buildHash({ pub: id }) });
    });
    Object.keys(bySid).forEach(function (k) {
      var list = bySid[k], f = list[0];
      var num = f.series != null ? ' серия series ' + f.series : '';
      idx.series.push({ text: bothLangs(publishers[f.publisher]) + ' ' + bothLangs((series[k] || {}).name) + num + ' ' + yearRange(list), label: pubName(f.publisher) + ' · ' + seriesLabel(list), n: list.length, href: '#/series/' + encodeURIComponent(k) });
    });
    cards.forEach(function (c) {
      var parts = [bothLangs(c.title), String(c.catalog || ''), yearLabel(c), String(yearStart(c)), String(yearEnd(c)), bothLangs(publishers[c.publisher]), bothLangs(cities[c.city])];
      if (c.series != null) parts.push('серия series ' + c.series);
      parts.push(bothLangs((series[sid(c)] || {}).name));
      (c.tags || []).forEach(function (id) { if (tags[id]) parts.push(bothLangs(tags[id])); });
      idx.cards.push({ c: c, text: normText(parts.join(' ')) });
    });
    return idx;
  }

  function searchAll(q) {
    if (!searchIndexData) searchIndexData = buildSearchIndex();
    var words = normText(q).split(/\s+/).filter(Boolean);
    var hit = function (text) { return words.every(function (w) { return text.indexOf(w) >= 0; }); };
    var first = words[0] || '';
    var rank = function (x) { return x.text.indexOf(first) === 0 || x.text.indexOf(' ' + first) >= 0 ? 0 : 1; };
    var byRank = function (a, b) { return rank(a) - rank(b) || b.n - a.n; };
    return {
      places: searchIndexData.places.filter(function (x) { return hit(x.text); }).sort(byRank),
      pubs: searchIndexData.pubs.filter(function (x) { return hit(x.text); }).sort(byRank),
      series: searchIndexData.series.filter(function (x) { return hit(x.text); }).sort(byRank),
      cards: sortCards(searchIndexData.cards.filter(function (x) { return hit(x.text); }).map(function (x) { return x.c; }))
    };
  }

  function renderSearch(params) {
    var q = (params.q || '').trim();
    setPageMeta(t('searchTitle'), t('metaDescription'));
    if (searchInput) searchInput.value = q;
    app.appendChild(el('h1', { text: t('searchTitle') }));
    if (!q) { app.appendChild(el('p', { class: 'empty', text: t('searchHint') })); return; }
    var r = searchAll(q);
    if (!r.places.length && !r.pubs.length && !r.series.length && !r.cards.length) {
      app.appendChild(el('p', { class: 'empty', text: t('searchNone') }));
      return;
    }
    [['searchPlaces', r.places], ['searchPublishers', r.pubs], ['searchSeries', r.series]].forEach(function (g) {
      if (!g[1].length) return;
      app.appendChild(el('h2', { text: t(g[0]) }));
      var chips = el('div', { class: 'chips' });
      g[1].forEach(function (x) { chips.appendChild(el('a', { class: 'chip', href: x.href, text: x.label }, el('span', { class: 'chip-n', text: String(x.n) }))); });
      app.appendChild(chips);
    });
    if (r.cards.length) {
      app.appendChild(el('h2', { text: t('searchCards') }));
      app.appendChild(el('p', { class: 'count', text: t('found', r.cards.length) }));
      renderBlocks(flatBlocks(r.cards));
    }
  }

  function initSearch() {
    var input = document.getElementById('site-search');
    var box = document.getElementById('suggest');
    if (!input || !box) return;
    searchInput = input;
    var active = -1;
    function close() { box.hidden = true; box.replaceChildren(); active = -1; }
    searchClose = close;
    function items() { return Array.prototype.slice.call(box.querySelectorAll('a')); }
    function mark(i) {
      items().forEach(function (a, k) { a.classList.toggle('on', k === i); });
      active = i;
    }
    function open() {
      var q = input.value.trim();
      box.replaceChildren();
      active = -1;
      if (!q) { box.hidden = true; return; }
      var r = searchAll(q);
      [['searchPlaces', r.places, 5], ['searchPublishers', r.pubs, 3], ['searchSeries', r.series, 3]].forEach(function (g) {
        if (!g[1].length) return;
        box.appendChild(el('li', { class: 'sg-head', text: t(g[0]) }));
        g[1].slice(0, g[2]).forEach(function (x) {
          box.appendChild(el('li', null, el('a', { href: x.href }, el('span', { text: x.label }), el('span', { class: 'sg-n', text: String(x.n) }))));
        });
      });
      if (r.cards.length) {
        box.appendChild(el('li', null, el('a', { class: 'sg-all', href: '#/search?q=' + encodeURIComponent(q), text: t('searchAllCards', q) + ' (' + r.cards.length + ')' })));
      } else if (!box.firstChild) {
        box.appendChild(el('li', { class: 'sg-head', text: t('searchNone') }));
      }
      box.hidden = false;
    }
    input.addEventListener('input', open);
    input.addEventListener('focus', function () { if (input.value.trim()) open(); });
    input.addEventListener('keydown', function (e) {
      var list = items();
      if (e.key === 'ArrowDown') { e.preventDefault(); if (box.hidden) open(); else mark(Math.min(list.length - 1, active + 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark(Math.max(-1, active - 1)); }
      else if (e.key === 'Escape') { close(); input.blur(); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        var q = input.value.trim();
        if (active >= 0 && list[active]) location.hash = list[active].getAttribute('href');
        else if (q) location.hash = '#/search?q=' + encodeURIComponent(q);
        close();
        input.blur();
      }
    });
    box.addEventListener('click', function () { setTimeout(close, 0); });
    document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.search')) close(); });
  }

  function renderGallery(params) {
    var city = params.city && cities[params.city] ? params.city : '';
    var inCity = cards.filter(function (c) { return !city || c.city === city; });

    var pubIds = {};
    inCity.forEach(function (c) { pubIds[c.publisher || ''] = true; });
    var pub = params.pub && pubIds[params.pub] ? params.pub : '';
    var inPub = inCity.filter(function (c) { return !pub || c.publisher === pub; });

    var decades = [];
    inPub.forEach(function (c) {
      for (var d = Math.floor(yearStart(c) / 10) * 10; d <= yearEnd(c); d += 10) {
        if (decades.indexOf(d) < 0) decades.push(d);
      }
    });
    decades.sort(function (a, b) { return a - b; });

    var view = params.view === 'flat' || params.view === 'pub' ? params.view : '';
    var dec = params.decade ? parseInt(params.decade, 10) : null;
    var list = inPub.filter(function (c) {
      return dec == null || (yearStart(c) <= dec + 9 && yearEnd(c) >= dec);
    });

    // the number of postcards sits in the heading: "Gallery (showing 55 of 847)"
    app.appendChild(el('h1', null, document.createTextNode(t('galleryTitle')),
      el('span', { class: 'h1-count', text: ' (' + t('galleryCount', list.length, cards.length) + ')' })));

    var usedCities = {};
    cards.forEach(function (c) { if (c.city) usedCities[c.city] = true; });
    var cityIds = Object.keys(usedCities);
    // With a single city show just its name; the selector appears once there are several.
    var cityControl = cityIds.length > 1
      ? el('div', null, el('label', { for: 'f-city', text: t('city') }), makeSelect('f-city', t('allCities'),
        cityIds.map(function (id) { return { id: id, label: cityLabel(id) }; })
          .sort(function (a, b) { return a.label.localeCompare(b.label); }),
        city,
        function (v) { location.hash = buildHash({ city: v }); }))
      : null; // one city: its name is already in the site header

    var pubSelect = makeSelect('f-pub', t('allPublishers'),
      Object.keys(pubIds).filter(Boolean)
        .map(function (id) { return { id: id, label: pubName(id) }; })
        .sort(function (a, b) { return a.label.localeCompare(b.label); }),
      pub,
      function (v) { location.hash = buildHash({ city: city, pub: v, decade: params.decade, view: view }); });
    if (pub) pubSelect.setAttribute('aria-current', 'true'); // a chosen publisher is highlighted like an active chip

    var chips = el('div', { class: 'chips', role: 'group', 'aria-label': t('period') });
    var all = el('a', { class: 'chip', href: buildHash({ city: city, pub: pub, view: view }), text: t('allPeriods') });
    if (dec == null) all.setAttribute('aria-current', 'true');
    chips.appendChild(all);
    decades.forEach(function (d) {
      var a = el('a', { class: 'chip', href: buildHash({ city: city, pub: pub, decade: d, view: view }), text: t('decade', d) });
      if (d === dec) a.setAttribute('aria-current', 'true');
      chips.appendChild(a);
    });

    // View switch: the same chips as on the place page, plus "by publisher" (one block per publisher, no split into series).
    var modes = el('div', { class: 'chips' });
    [['', 'viewSeries'], ['pub', 'viewPub'], ['flat', 'viewFlat']].forEach(function (m) {
      var a = el('a', { class: 'chip', href: buildHash({ city: city, pub: pub, decade: params.decade, view: m[0] }), text: t(m[1]) });
      if (m[0] === view) a.setAttribute('aria-current', 'true');
      modes.appendChild(a);
    });

    // filters: period chips
    var chipsWrap = el('div', { class: 'filters-period' }, chips);
    app.appendChild(el('div', { class: 'filters' }, chipsWrap));
    addScrollHint(chipsWrap, chips);

    // on phones the chips scroll sideways: bring the chosen period into view
    var curChip = chips.querySelector('[aria-current]');
    if (curChip && chips.scrollWidth > chips.clientWidth) chips.scrollLeft = Math.max(0, curChip.offsetLeft - 48);

    // one row: the view switch, then the publisher (and city) list
    app.appendChild(el('div', { class: 'view-bar' }, modes,
      el('div', { class: 'view-bar-right' },
        cityControl,
        el('div', null, el('label', { for: 'f-pub', class: 'sr-only', text: t('publisher') }), pubSelect))));
    if (!list.length) {
      app.appendChild(el('p', { class: 'empty', text: t('empty') }));
      return;
    }

    // single list: every card in one sequence (year, series, number), no headings
    if (view === 'flat') {
      renderBlocks(flatBlocks(sortCards(list)));
      return;
    }

    var groups = groupByPublisherSeries(list);
    var ordered = [];
    var blocks = [];
    var offset = 0;
    if (view === 'pub') {
      // by publisher: the series of one publisher are merged into one block, cards in year, series, number order
      var pubGroups = [];
      groups.forEach(function (g) {
        var last = pubGroups[pubGroups.length - 1];
        if (last && last.publisher === g.publisher) last.cards = last.cards.concat(g.cards);
        else pubGroups.push({ publisher: g.publisher, cards: g.cards.slice() });
      });
      pubGroups.forEach(function (pg, i) {
        pg.cards = sortCards(pg.cards);
        pg.cards.forEach(function (c) { ordered.push(c); });
        var off = offset;
        blocks.push({ n: pg.cards.length, draw: function () { return drawPubGroup(pg.publisher, pg.cards, ordered, off, i === 0 || pubGroups[i - 1].publisher !== pg.publisher); } });
        offset += pg.cards.length;
      });
    } else {
      groups.forEach(function (g) { g.cards.forEach(function (c) { ordered.push(c); }); });
      groups.forEach(function (g, i) {
        var off = offset, newPub = i === 0 || groups[i - 1].publisher !== g.publisher;
        blocks.push({ n: g.cards.length, draw: function () { return drawGroup(g, ordered, off, true, newPub); } });
        offset += g.cards.length;
      });
    }
    renderBlocks(blocks);
  }

  // A card belongs to a period when its year range overlaps the period's [from, to]; null means open-ended.
  function inPeriod(c, per) {
    return (per.to == null || yearStart(c) <= per.to) && (per.from == null || yearEnd(c) >= per.from);
  }

  // A place can be tied to one period (tag.period) and linked to its other names (tag.same: id or list of ids).
  // Links work both ways and through a chain (A-B, B-C gives A-C), so it is enough to write them on one side.
  var sameMap = null;
  function sameOf(id) {
    if (!sameMap) {
      var adj = {};
      Object.keys(tags).forEach(function (a) {
        [].concat(tags[a].same || []).forEach(function (b) {
          if (!tags[b] || b === a) return;
          (adj[a] = adj[a] || {})[b] = true;
          (adj[b] = adj[b] || {})[a] = true;
        });
      });
      sameMap = {};
      Object.keys(adj).forEach(function (a) {
        var seen = {}, stack = [a];
        seen[a] = true;
        while (stack.length) Object.keys(adj[stack.pop()] || {}).forEach(function (b) { if (!seen[b]) { seen[b] = true; stack.push(b); } });
        delete seen[a];
        sameMap[a] = Object.keys(seen);
      });
    }
    return sameMap[id] || [];
  }

  // A place tied to another period is not listed in this one, even if a postcard of this period carries the tag.
  function tagInSection(id, sectionId) {
    var own = tags[id] && tags[id].period;
    return !own || !sectionId || !periods[own] || own === sectionId;
  }

  function tagHash(id, periodId, flat, withSame) {
    var q = [];
    if (periodId && !withSame) q.push('period=' + encodeURIComponent(periodId));
    if (!flat) q.push('view=grouped');
    if (withSame) q.push('same=1');
    return '#/tag/' + encodeURIComponent(id) + (q.length ? '?' + q.join('&') : '');
  }

  function renderTag(id, params) {
    var tag = tags[id];
    if (!tag) {
      app.appendChild(el('p', { class: 'empty', text: t('noTag') }));
      return;
    }
    setPageMeta(loc(tag), t('metaTag', loc(tag)));
    var own = cards.filter(function (c) { return (c.tags || []).indexOf(id) >= 0; });
    var list = own;
    var per = params && periods[params.period] ? periods[params.period] : null;

    // Other names of the same place: off by default; the switch adds their postcards (all eras, so the period filter is dropped).
    otherNames = {};
    var extra = [];
    var seen = {};
    own.forEach(function (c) { seen[c.id] = true; });
    sameOf(id).forEach(function (x) {
      (byTag[x] || []).forEach(function (c) {
        if (seen[c.id]) return;
        seen[c.id] = true;
        extra.push(c);
        otherNames[c.id] = loc(tags[x]);
      });
    });
    var withSame = !!(params && params.same === '1' && extra.length);
    if (withSame) { list = own.concat(extra); per = null; } else { otherNames = {}; }
    list = sortCards(list);
    if (per) list = list.filter(function (c) { return inPeriod(c, per); });

    var kind = tagTypes[tag.type] ? loc(tagTypes[tag.type].name) : t('eOther');
    app.appendChild(crumbs([[t('navPlaces'), placesHash(params && params.period)],
      [tag.city ? kind + ' · ' + cityLabel(tag.city) : kind, null]]));
    app.appendChild(el('h1', { text: loc(tag) }));
    if (tag.description) app.appendChild(el('p', { text: loc(tag.description) }));
    var same = sameOf(id);
    if (same.length) {
      var sp = el('p', { class: 'same-as' }, document.createTextNode(t('sameAs') + ': '));
      same.forEach(function (sid, i) {
        var sper = tags[sid].period && periods[tags[sid].period];
        if (i) sp.appendChild(document.createTextNode(', '));
        sp.appendChild(el('a', { href: '#/tag/' + encodeURIComponent(sid), text: loc(tags[sid]) }));
        if (sper) sp.appendChild(document.createTextNode(' (' + loc(sper.title) + ')'));
      });
      app.appendChild(sp);
    }
    app.appendChild(el('p', { class: 'count', text: t('found', list.length) }));
    var flat = !(params && params.view === 'grouped');
    var periodId = per ? params.period : '';
    if (per) {
      app.appendChild(el('p', { class: 'count' }, document.createTextNode(t('period') + ': ' + loc(per.title) + ' · '),
        el('a', { href: tagHash(id, '', flat), text: t('allPeriodsLink') })));
    }

    var modes = el('div', { class: 'chips' });
    [[true, 'viewFlat'], [false, 'viewGrouped']].forEach(function (m) {
      var a = el('a', { class: 'chip', href: tagHash(id, periodId, m[0], withSame), text: t(m[1]) });
      if (m[0] === flat) a.setAttribute('aria-current', 'true');
      modes.appendChild(a);
    });
    var filterRow = el('div', { class: 'filters' }, el('div', null, el('label', { text: t('viewMode') }), modes));
    if (extra.length) {
      var sameChip = el('a', { class: 'chip', href: tagHash(id, periodId, flat, !withSame), text: t(withSame ? 'sameHide' : 'sameShow', extra.length) });
      if (withSame) sameChip.setAttribute('aria-current', 'true');
      filterRow.appendChild(el('div', null, el('label', { text: t('sameLabel') }), el('div', { class: 'chips' }, sameChip)));
    }
    app.appendChild(filterRow);

    if (!list.length) {
      app.appendChild(el('p', { class: 'empty', text: t('empty') }));
      return;
    }

    // single-list mode: every card in one sequence, as if from one series (rendered in batches while scrolling)
    if (flat) {
      renderBlocks(flatBlocks(list));
      return;
    }

    // years, then publisher + series blocks inside a year; the viewer pages through the whole list in the same order
    var years = [];
    var byYear = {};
    list.forEach(function (c) {
      var key = yearLabel(c);
      if (!byYear[key]) { byYear[key] = []; years.push(key); }
      byYear[key].push(c);
    });
    var yearGroups = years.map(function (y) { return { year: y, groups: groupByPublisherSeries(byYear[y]) }; });

    var ordered = [];
    yearGroups.forEach(function (yg) {
      yg.groups.forEach(function (g) { g.cards.forEach(function (c) { ordered.push(c); }); });
    });

    var blocks = [];
    var offset = 0;
    yearGroups.forEach(function (yg) {
      yg.groups.forEach(function (g, i) {
        var off = offset, newPub = i === 0 || yg.groups[i - 1].publisher !== g.publisher, head = i === 0 ? yg.year : null;
        blocks.push({ n: g.cards.length, draw: function () {
          var frag = document.createDocumentFragment();
          if (head) frag.appendChild(el('h2', { text: head }));
          frag.appendChild(drawGroup(g, ordered, off, false, newPub, yg.year));
          return frag;
        } });
        offset += g.cards.length;
      });
    });
    renderBlocks(blocks);
  }

  // Breadcrumbs above the title, the same look as on the static pages: items are [text, hash or null].
  function crumbs(items) {
    var box = el('div', { class: 'eyebrow', role: 'navigation', 'aria-label': t('crumbsLabel') });
    items.forEach(function (it, i) {
      if (i) box.appendChild(document.createTextNode(' / '));
      if (it[1]) box.appendChild(el('a', { href: it[1], text: it[0] }));
      else box.appendChild(document.createTextNode(it[0]));
    });
    return box;
  }

  function renderSeries(id) {
    var list = sortCards(cards.filter(function (c) { return sid(c) === id; }));
    if (!list.length) {
      app.appendChild(el('p', { class: 'empty', text: t('noSeries') }));
      return;
    }
    var first = list[0];
    var numbered = first.series != null;
    var named = seriesName(id); // own name of the series, else "Series N" (numbered), else nothing
    var sLabel = named || (numbered ? t('series') + ' ' + first.series : '');
    setPageMeta(pubName(first.publisher) + (sLabel ? ', ' + sLabel : ''),
      t('metaSeries', pubName(first.publisher), sLabel || yearRange(list)));
    var info = series[id] || {};

    app.appendChild(crumbs([[t('navPublishers'), '#/publishers'],
      first.publisher ? [pubName(first.publisher), buildHash({ pub: first.publisher })] : [t('noPublisher'), null],
      [sLabel || t('seriesPageSub'), null]]));
    app.appendChild(el('h1', { text: pubName(first.publisher) }));
    var countP = el('p', { class: 'count', text: (sLabel ? sLabel + ' · ' : '') + yearRange(list) + ' · ' + t('found', list.length) });
    var pubBox = first.publisher ? pubSection(first.publisher) : null;
    if (pubBox) { // a quiet link to the block below: the page is long and the text about the publisher is easy to miss
      countP.appendChild(document.createTextNode(' · '));
      countP.appendChild(el('a', { href: pubAboutHash(id), class: 'to-pub', text: t('aboutPublisher') + ' ↓' }));
    }
    app.appendChild(countP);

    // Section 1: the postcards of the series (first: the series descriptions are not written yet).
    app.appendChild(el('h2', { class: 'series-cards-h', text: t('seriesCards') + ' (' + list.length + ')' }));
    app.appendChild(thumbs(list, null, 0, { year: yearRange(list), series: true }));

    // Section 2: information about the series, two columns (back-side sample | description).
    var infoSec = el('section', { class: 'series-info', 'aria-labelledby': 'series-info-h' });
    infoSec.appendChild(el('h2', { id: 'series-info-h', text: t('seriesInfo') }));
    var cols = el('div', { class: 'series-cols' });

    var colBack = el('div', { class: 'series-col series-col-back' });
    colBack.appendChild(el('h3', { text: t('backSample') }));
    if (info.back) {
      var img = el('img', { alt: t('backSample'), decoding: 'async' });
      img.src = 'images/backs/' + info.back;
      var box = withLoader(img, 'auto');
      var hint = el('span', { class: 'back-hint', text: t('backZoom') });
      var zoom = el('button', { type: 'button', class: 'back-zoom', 'aria-expanded': 'false' }, box);
      var wrap = el('div', { class: 'back-sample' }, zoom, hint);
      img.addEventListener('error', function () { wrap.replaceWith(el('p', { class: 'muted', text: t('noBack') })); });
      zoom.addEventListener('click', function () {
        var open = wrap.classList.toggle('open');
        cols.classList.toggle('zoomed', open); // the enlarged picture gets a wider column, the text stays beside it
        zoom.setAttribute('aria-expanded', open ? 'true' : 'false');
        hint.textContent = t(open ? 'backShrink' : 'backZoom');
      });
      colBack.appendChild(wrap);
    } else {
      colBack.appendChild(el('p', { class: 'muted', text: t('noBack') }));
    }

    var colText = el('div', { class: 'series-col series-col-text' });
    colText.appendChild(el('h3', { text: t('seriesAbout') }));
    if (info.info) {
      loc(info.info).split(/\n\s*\n/).forEach(function (p) { if (p.trim()) colText.appendChild(el('p', { text: p.trim() })); });
    } else {
      colText.appendChild(el('p', { class: 'muted', text: t('moreInfo') }));
    }
    cols.appendChild(colBack);
    cols.appendChild(colText);
    infoSec.appendChild(cols);
    app.appendChild(infoSec);

    // Section 3: about the publisher (the same text on every series of the publisher).
    if (pubBox) app.appendChild(pubBox);
  }

  // Text with links written as [text](https://address): builds the element and turns only http(s) links into <a>.
  function linkify(tag, text, cls) {
    var node = el(tag, cls ? { class: cls } : null);
    var re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) node.appendChild(document.createTextNode(text.slice(last, m.index)));
      node.appendChild(el('a', { href: m[2], target: '_blank', rel: 'noopener', text: m[1] }));
      last = re.lastIndex;
    }
    if (last < text.length) node.appendChild(document.createTextNode(text.slice(last)));
    return node;
  }

  function renderAbout() {
    setPageMeta(t('aboutTitle'), t('metaAbout'));
    app.appendChild(el('h1', { text: t('aboutTitle') }));
    t('aboutP').forEach(function (b) {
      if (typeof b === 'string') app.appendChild(el('p', { class: 'about', text: b }));
      else if (b.h) app.appendChild(el('h2', { class: 'about-h', text: b.h }));
      else {
        var ul = el('ul', { class: 'about about-list' });
        b.ul.forEach(function (x) { ul.appendChild(el('li', { text: x })); });
        app.appendChild(ul);
      }
    });
    app.appendChild(el('h2', { class: 'about-h', text: t('aboutThanksTitle') }));
    var thanksItems = (thanks.items || []).filter(function (x) { return loc(x); });
    if (thanksItems.length) {
      var thanksList = el('ul', { class: 'about about-list' });
      thanksItems.forEach(function (x) { thanksList.appendChild(linkify('li', loc(x))); });
      app.appendChild(thanksList);
    }
    if (loc(thanks.note)) app.appendChild(linkify('p', loc(thanks.note), 'about about-thanks'));
    app.appendChild(el('h2', { class: 'about-h', text: t('aboutContactTitle') }));
    app.appendChild(el('p', { class: 'about' }, document.createTextNode(t('aboutContactBefore')),
      el('a', { href: 'mailto:' + CONTACT_EMAIL, text: CONTACT_EMAIL }), document.createTextNode(t('aboutContactAfter'))));
  }

  // ---- map ----------------------------------------------------------------
  // Leaflet (js/vendor/leaflet, a local copy) is loaded only when the map page is opened; tiles come from OpenStreetMap.
  // A place is on the map when its tag has "coords": { lat, lng }.
  var LEAFLET_DIR = 'js/vendor/leaflet/';
  var activeMap = null;

  function loadLeaflet(done, fail) {
    if (window.L) { done(); return; }
    document.head.appendChild(el('link', { rel: 'stylesheet', href: LEAFLET_DIR + 'leaflet.css' }));
    var s = el('script', { src: LEAFLET_DIR + 'leaflet.js' });
    s.onload = done;
    s.onerror = fail;
    document.head.appendChild(s);
  }

  function tagCoords(tag) {
    var c = tag && tag.coords;
    return c && typeof c.lat === 'number' && typeof c.lng === 'number' ? c : null;
  }

  // period: a period id, 'all' for every period, '' for the default (the first period, the Russian Empire)
  function mapHash(period) { return '#/map' + (period ? '?period=' + encodeURIComponent(period) : ''); }

  function renderMap(params) {
    setPageMeta(t('mapTitle'), t('metaMap'));
    app.appendChild(el('h1', { text: t('mapTitle') }));

    var focusId = params && params.place && tags[params.place] ? params.place : ''; // open this place's marker (link from a card)
    // The Russian Empire (the first period in periods.json) is the default: it is the most interesting part of the collection.
    // 'all' is chosen explicitly (?period=all). A link to one place without a period opens the first period that has this place on the map.
    var periodIds = Object.keys(periods);
    var selected = periodIds.length ? periodIds[0] : 'all';
    if (params && params.period === 'all') selected = 'all';
    else if (params && periods[params.period]) selected = params.period;
    else if (focusId) {
      var own = periodIds.filter(function (pid) {
        return cards.some(function (c) { return (c.tags || []).indexOf(focusId) >= 0 && inPeriod(c, periods[pid]) && tagInSection(focusId, pid); });
      });
      selected = own.length ? own[0] : 'all';
    }
    var per = selected === 'all' ? null : periods[selected];

    var chips = el('div', { class: 'chips' });
    var allChip = el('a', { class: 'chip', href: mapHash('all'), text: t('placesAll') });
    if (selected === 'all') allChip.setAttribute('aria-current', 'true');
    chips.appendChild(allChip);
    Object.keys(periods).forEach(function (pid) {
      var a = el('a', { class: 'chip', href: mapHash(pid === periodIds[0] ? '' : pid), text: loc(periods[pid].title) });
      if (pid === selected) a.setAttribute('aria-current', 'true');
      chips.appendChild(a);
    });
    app.appendChild(el('div', { class: 'places-bar' }, chips));

    // the places of the chosen period with their postcards (a place tied to another period is not counted here, as on "Places")
    var lists = {};
    cards.forEach(function (c) {
      if (per && !inPeriod(c, per)) return;
      (c.tags || []).forEach(function (id) {
        if (!tagCoords(tags[id])) return;
        if (per && !tagInSection(id, selected)) return;
        (lists[id] = lists[id] || []).push(c);
      });
    });
    var ids = Object.keys(lists);
    app.appendChild(el('p', { class: 'count', text: t('mapPlaces', ids.length) }));
    if (!ids.length) {
      app.appendChild(el('p', { class: 'empty', text: t('mapNone') }));
      return;
    }

    var box = el('div', { class: 'map-box' }, el('p', { class: 'map-msg', text: t('mapLoading') }));
    app.appendChild(box);

    // places with the same point share one marker
    var points = {};
    ids.forEach(function (id) {
      var c = tagCoords(tags[id]);
      var key = c.lat.toFixed(5) + ',' + c.lng.toFixed(5);
      (points[key] = points[key] || { lat: c.lat, lng: c.lng, ids: [] }).ids.push(id);
    });

    loadLeaflet(function () {
      if (!box.isConnected) return; // the user has already left the page
      box.replaceChildren();
      L.Icon.Default.prototype.options.imagePath = LEAFLET_DIR + 'images/';
      var map = L.map(box, { scrollWheelZoom: false });
      activeMap = map;
      map.on('focus', function () { map.scrollWheelZoom.enable(); });
      map.on('blur', function () { map.scrollWheelZoom.disable(); });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
      }).addTo(map);

      var bounds = [], focusMarker = null;
      Object.keys(points).forEach(function (key) {
        var pt = points[key];
        var pop = el('div', { class: 'map-pop' });
        pt.ids.sort(function (x, y) { return loc(tags[x]).localeCompare(loc(tags[y])); }).forEach(function (id) {
          var list = sortCards(lists[id]);
          var block = el('div', { class: 'map-pop-item' },
            el('a', { class: 'map-pop-name', href: tagHash(id, selected === 'all' ? '' : selected, true), text: loc(tags[id]) }),
            el('span', { class: 'map-pop-n', text: ' \u00b7 ' + t('found', list.length) }));
          if (pt.ids.length === 1) {
            var row = el('div', { class: 'map-pop-thumbs' });
            list.slice(0, 3).forEach(function (c) {
              var img = el('img', { alt: loc(c.title), loading: 'lazy' });
              setImage(img, c, 'thumbs');
              row.appendChild(el('a', { href: tagHash(id, selected === 'all' ? '' : selected, true) }, img));
            });
            block.appendChild(row);
          }
          pop.appendChild(block);
        });
        var names = pt.ids.map(function (id) { return loc(tags[id]); }).join(' \u00b7 ');
        var marker = L.marker([pt.lat, pt.lng], { title: names, alt: names }).addTo(map).bindPopup(pop, { minWidth: 220, maxWidth: 260 });
        if (focusId && pt.ids.indexOf(focusId) >= 0) focusMarker = marker;
        bounds.push([pt.lat, pt.lng]);
      });
      if (focusMarker) {
        map.setView(focusMarker.getLatLng(), 17);
        focusMarker.openPopup();
        return;
      }
      if (bounds.length === 1) map.setView(bounds[0], 16);
      else map.fitBounds(bounds, { padding: [30, 30], maxZoom: 16 });
    }, function () {
      box.replaceChildren(el('p', { class: 'map-msg', text: t('mapError') }));
    });
  }

  function placesHash(period) { return '#/places' + (period ? '?period=' + encodeURIComponent(period) : ''); }

  function normPlace(s) { return String(s).toLowerCase().replace(/ё/g, 'е'); }

  function renderPlaces(params) {
    setPageMeta(t('placesTitle'), t('metaPlaces'));
    var placeCities = {};
    cards.forEach(function (c) { if (c.city) placeCities[c.city] = true; });
    var placeCityIds = Object.keys(placeCities);
    app.appendChild(el('h1', { text: t('placesTitle') }));
    if (placeCityIds.length === 1) app.appendChild(el('p', { class: 'places-city', text: t('placesIn', cityLabel(placeCityIds[0])) }));

    // Sections come from data/periods.json; without it everything is one section.
    var defs = Object.keys(periods).map(function (pid) { return { id: pid, per: periods[pid] }; });
    if (!defs.length) defs = [{ id: '', per: { from: null, to: null } }];

    var built = [];
    defs.forEach(function (sec) {
      var counts = {};
      cards.forEach(function (c) {
        if (!inPeriod(c, sec.per)) return;
        (c.tags || []).forEach(function (id) { if (tagInSection(id, sec.id)) counts[id] = (counts[id] || 0) + 1; });
      });
      var byCity = {};
      var total = 0;
      Object.keys(tags).forEach(function (id) {
        if (!counts[id]) return;
        var cityId = tags[id].city || '';
        var type = tagTypes[tags[id].type] ? tags[id].type : 'other';
        var c = byCity[cityId] = byCity[cityId] || {};
        (c[type] = c[type] || []).push(id);
        total++;
      });
      var cityIds = Object.keys(byCity).sort(function (a, b) { return cityLabel(a).localeCompare(cityLabel(b)); });
      if (cityIds.length) built.push({ id: sec.id, per: sec.per, counts: counts, byCity: byCity, cityIds: cityIds, total: total });
    });

    // One period at a time by default; "all" shows every period; searching looks through all of them.
    var multi = built.length > 1 && built[0].id !== '';
    var selected = built.length ? built[0].id : '';
    if (multi && params && params.period) {
      if (params.period === 'all') selected = 'all';
      else if (built.some(function (b) { return b.id === params.period; })) selected = params.period;
    }

    var input = el('input', { type: 'search', class: 'places-search', placeholder: t('placesSearch'), 'aria-label': t('placesSearch'), autocomplete: 'off' });
    var bar = el('div', { class: 'places-bar' });
    if (multi) {
      var chips = el('div', { class: 'chips' });
      built.forEach(function (b) {
        var a = el('a', { class: 'chip', href: placesHash(b.id), text: loc(b.per.title) }, el('span', { class: 'chip-n', text: String(b.total) }));
        if (b.id === selected) a.setAttribute('aria-current', 'true');
        chips.appendChild(a);
      });
      var allChip = el('a', { class: 'chip', href: placesHash('all'), text: t('placesAll') });
      if (selected === 'all') allChip.setAttribute('aria-current', 'true');
      chips.appendChild(allChip);
      bar.appendChild(chips);
    }
    bar.appendChild(input);
    app.appendChild(bar);

    var wrap = el('div', { class: 'places-all' });
    var secEls = [];
    built.forEach(function (b) {
      var secEl = el('section', { class: 'places-sec' });
      if (b.id) secEl.appendChild(el('h2', { class: 'period-title', text: loc(b.per.title) }));
      var groups = [];
      b.cityIds.forEach(function (cityId) {
        if (b.cityIds.length > 1) secEl.appendChild(el('h3', { class: 'city-title', text: cityLabel(cityId) }));
        var cols = el('div', { class: 'places' });
        Object.keys(tagTypes).concat('other').forEach(function (type) {
          var ids = b.byCity[cityId][type];
          if (!ids) return;
          var ul = el('ul');
          var items = [];
          ids.sort(function (x, y) { return loc(tags[x]).localeCompare(loc(tags[y])); }).forEach(function (id) {
            var li = el('li', null,
              el('a', { href: tagHash(id, b.id, true), text: loc(tags[id]) }),
              el('span', { class: 'n', text: ' (' + b.counts[id] + ')' }),
              el('span', { class: 'geo-icos' })
            );
            var gis = geoIcons(panoramaOf({ tags: [id] }), tagCoords(tags[id]) ? id : null);
            if (!gis.length) gis = [el('span', { class: 'geo-ico off', title: t('noMap'), 'aria-hidden': 'true' }, pinIcon(16))];
            gis.forEach(function (g) { li.lastChild.appendChild(g); });
            ul.appendChild(li);
            items.push({ li: li, text: normPlace(loc(tags[id])) });
          });
          var heading = type === 'other' ? t('typeOther') : loc(tagTypes[type].title);
          var box = el('div', null, el('h4', { class: 'type-title', text: heading }), ul);
          cols.appendChild(box);
          groups.push({ el: box, items: items });
        });
        secEl.appendChild(cols);
      });
      wrap.appendChild(secEl);
      secEls.push({ id: b.id, el: secEl, groups: groups });
    });
    app.appendChild(wrap);
    var none = el('p', { class: 'empty', text: t('placesNone'), hidden: '' });
    app.appendChild(none);

    function apply() {
      var q = normPlace(input.value.trim());
      var searching = q.length > 0;
      var any = false;
      secEls.forEach(function (s) {
        var visible = 0;
        s.groups.forEach(function (g) {
          var n = 0;
          g.items.forEach(function (it) {
            var ok = !searching || it.text.indexOf(q) >= 0;
            it.li.hidden = !ok;
            if (ok) n++;
          });
          g.el.hidden = n === 0;
          visible += n;
        });
        s.el.hidden = visible === 0 || (!searching && multi && selected !== 'all' && s.id !== selected);
        if (!s.el.hidden) any = true;
      });
      wrap.classList.toggle('single', multi && !searching && selected !== 'all');
      none.hidden = any;
    }
    input.addEventListener('input', apply);
    apply();
  }

  // Sets the tab title and the description used by search engines and link previews.
  function setPageMeta(title, desc) {
    var full = title ? title + ' — ' + t('title') : t('title');
    document.title = full;
    [['meta[name="description"]', desc], ['meta[property="og:description"]', desc], ['meta[property="og:title"]', full]].forEach(function (p) {
      var m = document.querySelector(p[0]);
      if (m) m.setAttribute('content', p[1] || t('metaDescription'));
    });
    var og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', full);
  }

  // ---- scroll position -------------------------------------------------
  // Every history entry gets an id in history.state ({ pid }); the scroll position is remembered per id,
  // so Back/Forward (and a reload) return to the same place, while a click on a link starts at the top.

  var scrollTimer = 0;
  function saveScroll() {
    if (pageId == null || !viewer.root.hidden) return;
    scrollMem[pageId] = Math.round(window.scrollY);
  }
  function persistScroll() {
    saveScroll();
    var keys = Object.keys(scrollMem);
    if (keys.length > 60) keys.slice(0, keys.length - 60).forEach(function (k) { delete scrollMem[k]; });
    try { sessionStorage.setItem('scrollMem', JSON.stringify(scrollMem)); } catch (e) { /* private mode: no memory */ }
  }
  function initScrollMemory() {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.addEventListener('scroll', function () {
      if (scrollTimer) return;
      scrollTimer = setTimeout(function () { scrollTimer = 0; saveScroll(); }, 150);
    }, { passive: true });
    window.addEventListener('pagehide', persistScroll);
  }

  // The "back to top" button: shown after about one and a half screens of scrolling.
  function initToTop() {
    var btn = document.getElementById('to-top');
    if (!btn) return;
    var queued = false;
    function update() {
      queued = false;
      btn.hidden = window.scrollY < window.innerHeight * 1.5;
    }
    window.addEventListener('scroll', function () {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    }, { passive: true });
    btn.addEventListener('click', function () {
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    });
    update();
  }

  // The scroll position saved for the history entry we are on, or null (a new entry, nothing saved).
  function savedScroll() {
    var s = history.state;
    return s && s.pid && typeof scrollMem[s.pid] === 'number' ? scrollMem[s.pid] : null;
  }

  // Gives the current history entry an id (once) and makes it the page whose scroll position is tracked.
  function stampEntry() {
    var s = history.state;
    if (!s || !s.pid) {
      s = { pid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) };
      history.replaceState(s, '');
    }
    pageId = s.pid;
  }

  function restoreScroll(y) {
    var guard = 200; // batches; far more than any list needs
    while (loadMore && guard-- > 0 && document.documentElement.scrollHeight < y + window.innerHeight && loadMore());
    window.scrollTo(0, y);
  }

  // hash: draw this page instead of the one in the address (a direct #/card/<id> link draws the series page under the viewer).
  // restoreY: scroll here after drawing (Back/Forward, language change) instead of going to the top.
  function render(hash, restoreY) {
    if (pageId != null) persistScroll();
    if (hash == null && /^#\/card\//.test(location.hash)) {
      hash = viewer.base;
      history.replaceState(null, '', location.pathname + location.search + hash);
    }
    hideViewer(false);
    shownHash = hash != null ? hash : location.hash;
    searchClose();
    if (lazy) { lazy.disconnect(); lazy = null; }
    loadMore = null;
    stampEntry();
    if (activeMap) { activeMap.remove(); activeMap = null; }
    app.replaceChildren();
    otherNames = {};
    setPageMeta('', '');
    var route = parseHash(hash);
    var p = route.parts;
    if (p[0] === 'tag' && p[1]) renderTag(p[1], route.params);
    else if (p[0] === 'series' && p[1]) renderSeries(p[1]);
    else if (p[0] === 'about') renderAbout();
    else if (p[0] === 'places') renderPlaces(route.params);
    else if (p[0] === 'map') renderMap(route.params);
    else if (p[0] === 'publishers') renderPublishers(route.params);
    else if (p[0] === 'search') renderSearch(route.params);
    else if (p[0] === 'favorites') renderFavorites(route.params);
    else if (p[0] === 'gallery' || Object.keys(route.params).length) renderGallery(route.params);
    else renderHome();
    if (typeof restoreY === 'number' && restoreY > 0) restoreScroll(restoreY);
    else if (route.params.to === 'pub' && document.getElementById('pub-about')) document.getElementById('pub-about').scrollIntoView(); // the link "About the publisher"
    else window.scrollTo(0, 0);
    saveScroll();
  }

  // The address changed: a link, Back, Forward, or the page has just loaded.
  function onHashChange() {
    if (!ready) return;
    var route = parseHash();
    if (route.parts[0] === 'card' && route.parts[1]) { openFromHash(route.parts[1]); return; }
    // Back from an open viewer: the page under it is already drawn, only the viewer closes
    if (!viewer.root.hidden && location.hash === viewer.base) { hideViewer(true); return; }
    render(undefined, savedScroll());
  }

  function openFromHash(id) {
    var c = byId[id];
    if (!c) {
      history.replaceState(null, '', location.pathname + location.search + '#/gallery');
      render();
      return;
    }
    var s = sid(c);
    var list = (s && bySid[s]) || [c];
    // direct link: draw the series page under the viewer; otherwise the page the user was on stays
    if (shownHash === null) render(s ? '#/series/' + encodeURIComponent(s) : '#/gallery');
    openViewer(list, Math.max(0, list.indexOf(c)), false, true);
  }

  // ---- static texts ----------------------------------------------------

  function buildFooter() {
    var copy = document.getElementById('footer-copy');
    if (copy) copy.textContent = t('footerRights', new Date().getFullYear());
    Array.prototype.forEach.call(document.querySelectorAll('[data-aria]'), function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-aria'))); });
  }

  function applyLang() {
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (n) {
      n.textContent = t(n.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    buildFooter();
    var si = document.getElementById('site-search');
    if (si) { si.setAttribute('placeholder', t('searchPlaceholder')); si.setAttribute('aria-label', t('searchLabel')); }
    viewer.close.setAttribute('aria-label', t('close'));
    viewer.prev.setAttribute('aria-label', t('prev'));
    viewer.next.setAttribute('aria-label', t('next'));
    viewer.root.setAttribute('aria-label', t('viewerLabel'));
    viewer.expand.setAttribute('aria-label', t('zoomOpen'));
    viewer.expand.setAttribute('title', t('zoomOpen'));
    zoom.root.setAttribute('aria-label', t('zoomLabel'));
    zoom.close.setAttribute('aria-label', t('close'));
    var top = document.getElementById('to-top');
    if (top) { top.setAttribute('aria-label', t('toTop')); top.setAttribute('title', t('toTop')); }
    var fav = document.getElementById('nav-fav');
    if (fav) { fav.setAttribute('aria-label', t('navFav')); fav.setAttribute('title', t('navFav')); }
    refreshFavs();
  }

  function setLang(next) {
    lang = next;
    searchIndexData = null;
    localStorage.setItem('lang', lang);
    applyLang();
    render(undefined, viewer.root.hidden ? window.scrollY : undefined);
  }

  // ---- start -----------------------------------------------------------

  // cache: 'no-cache' = always ask the server (a cheap 304 when nothing changed), so new data never hides behind the browser cache.
  function getJSON(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ': ' + r.status);
      return r.json();
    });
  }

  function checkGeo(where, o) {
    if (o.geo != null) console.warn(where + ': "geo" was renamed to "panorama"');
    if (o.panorama != null && !(typeof o.panorama === 'string' && /^https?:\/\//i.test(o.panorama))) console.warn(where + ': panorama must be a link starting with http(s)');
    if (o.coords != null && !tagCoords(o)) console.warn(where + ': coords must be { "lat": number, "lng": number }');
  }

  function validate() {
    cards.forEach(function (c) {
      if (c.year == null && (c.yearFrom == null || c.yearTo == null)) console.warn('Postcard ' + c.id + ': no year or yearFrom/yearTo');
      if (!c.city) console.warn('Postcard ' + c.id + ': no city');
      else if (!cities[c.city]) console.warn('Postcard ' + c.id + ': unknown city "' + c.city + '"');
      if (c.publisher && !publishers[c.publisher]) console.warn('Postcard ' + c.id + ': unknown publisher "' + c.publisher + '"');
      checkGeo('Postcard ' + c.id, c);
      (c.tags || []).forEach(function (id) {
        if (!tags[id]) console.warn('Postcard ' + c.id + ': unknown tag "' + id + '"');
        else if (tags[id].city && c.city && tags[id].city !== c.city) console.warn('Postcard ' + c.id + ': tag "' + id + '" belongs to another city');
      });
    });
    Object.keys(tags).forEach(function (id) {
      checkGeo('Tag "' + id + '"', tags[id]);
      if (!tags[id].type) console.warn('Tag "' + id + '": no type');
      else if (!tagTypes[tags[id].type]) console.warn('Tag "' + id + '": unknown type "' + tags[id].type + '" (add it to data/tag-types.json)');
      if (!tags[id].city) console.warn('Tag "' + id + '": no city');
      else if (!cities[tags[id].city]) console.warn('Tag "' + id + '": unknown city "' + tags[id].city + '"');
    });
  }

  function buildIndexes() {
    bySid = {}; byTag = {}; byPub = {}; byId = {}; orderedAll = null; searchIndexData = null;
    sortCards(cards).forEach(function (c) {
      byId[c.id] = c;
      var k = sid(c);
      if (k) (bySid[k] = bySid[k] || []).push(c);
      (byPub[c.publisher || ''] = byPub[c.publisher || ''] || []).push(c);
      (c.tags || []).forEach(function (id) { if (tags[id]) (byTag[id] = byTag[id] || []).push(c); });
    });
  }

  // The page itself (index.html) may sit in the browser cache (the server sends no Cache-Control), and it holds the ?v= numbers.
  // So after a deploy a phone can keep the old page and the old code. Compare our own ?v= with the one in the fresh index.html;
  // if they differ, reload once (the flag stops a loop if the server still serves an old copy).
  function checkVersion() {
    var me = document.querySelector('script[src*="js/app.js"]');
    var mine = me && /[?&]v=([^&]+)/.exec(me.getAttribute('src'));
    if (!mine || !window.fetch) return;
    fetch('index.html', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
      var fresh = /js\/app\.js\?v=([^"'&\s]+)/.exec(html);
      if (!fresh || fresh[1] === mine[1]) { try { sessionStorage.removeItem('reloadedFor'); } catch (e) { /* private mode */ } return; }
      try {
        if (sessionStorage.getItem('reloadedFor') === fresh[1]) return;
        sessionStorage.setItem('reloadedFor', fresh[1]);
      } catch (e) { return; }
      location.reload();
    }).catch(function () { /* offline: nothing to do */ });
  }

  function start() {
    checkVersion();
    initViewer();
    initScrollMemory();
    initToTop();
    initSearch();
    applyLang();
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });
    window.addEventListener('hashchange', onHashChange);

    Promise.all([
      getJSON('data/postcards.json'),
      getJSON('data/tags.json'),
      getJSON('data/publishers.json'),
      getJSON('data/cities.json'),
      getJSON('data/series.json').catch(function () { return {}; }),
      getJSON('data/tag-types.json').catch(function () { return {}; }),
      getJSON('data/periods.json').catch(function () { return {}; }),
      getJSON('data/thanks.json').catch(function () { return { items: [], note: {} }; })
    ]).then(function (res) {
      cards = res[0];
      tags = res[1];
      publishers = res[2];
      cities = res[3];
      series = res[4];
      tagTypes = res[5];
      periods = res[6];
      thanks = res[7];
      buildIndexes();
      validate();
      buildFooter();
      ready = true;
      refreshFavs();
      onHashChange();
    }).catch(function (err) {
      console.error(err);
      app.appendChild(el('p', { class: 'empty', text: t('loadError') }));
    });
  }

  start();
})();
