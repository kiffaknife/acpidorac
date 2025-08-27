const pollForm = document.getElementById('storePollForm');
const voteButton = document.getElementById('voteButton');
const resultsButton = document.getElementById('resultsButton');
const pollResultsDisplay = document.getElementById('pollResultsDisplay');
const pollResultsList = document.getElementById('pollResultsList');
const radioButtons = document.querySelectorAll('input[name="store"]');
const languageToggle = document.getElementById('languageToggle'); // Get the language toggle button

const localStorageKeyResults = 'pollResults_store';
const localStorageKeyVoted = 'hasVoted_store';
const localStorageKeyLang = 'lang'; // Key for storing language preference

let pollResults = {}; // Stores counts for each option
let totalVotes = 0;
let currentLanguage = localStorage.getItem(localStorageKeyLang) || 'ru'; // Default to Russian

const translations = {
    "ru": {
        "page_title": "АСПИДОРАС",
        "page_title_404": "404 - Страница не найдена",
        "slogan": "Выбор миллиардов!",
        "nav_home": "Главная",
        "nav_sitemap": "Карта сайта",
        "nav_email": "Написать письмо",
        "nav_lang_switch": "English version",

        "left_title_stores": "Магазины нового поколения",
        "left_link_about": "О компании",
        "left_link_stores": "Магазины",
        "left_link_customers": "Покупателям",
        "left_link_partners": "Партнерам",
        "left_link_vacancies": "Вакансии",
        "poll_question": "В каких магазинах самые низкие цены?",
        "poll_option_aspidoras": "Аспидорас",
        "poll_option_ashan": "Ашан",
        "poll_option_pyaterochka": "Пятерочка",
        "poll_option_lenta": "Лента",
        "poll_option_perekrestok": "Перекресток",
        "poll_option_metro": "Метро",
        "poll_vote_button": "Голосовать",
        "poll_results_button": "Результаты",
        "poll_voted_button": "Вы уже голосовали",
        "poll_results_title": "Результаты голосования:",
        "poll_no_votes": "Пока нет голосов.",
        "poll_vote_unit_single": "голос",
        "poll_vote_unit_plural": "голоса", // For 2-4 votes
        "poll_vote_unit_many": "голосов", // For 5+ votes (Russian uses different forms)
        "poll_alert_select_option": "Пожалуйста, выберите один из вариантов.",
        "left_link_map": "Карта расположения магазинов в регионе",

        "center_title_vacancies": "Горячие вакансии",
        "vacancy_1": "Оператор ЭВМ по ценам",
        "vacancy_2": "Руководитель дивизиона логистики",
        "vacancy_3": "Юрист по недвижимости",
        "vacancy_4": "Специалист по закупу",
        "vacancy_5": "Специалист по закупу торгового оборудования",
        "vacancy_6": "Системный администратор",
        "vacancy_7": "Руководитель группы аналитиков",
        "vacancy_8": "Администратор баз данных (Oracle)",
        "vacancy_9": "Оператор Service Desk (специалист по технической поддержке пользователей)",
        "vacancy_10": "Начальник отдела маркетинга",
        "center_link_all_vacancies": "Все вакансии",
        "center_download_form_text": "Скачать анкету претендента:",
        "center_download_form_link": "Скачать анкету",
        "center_email_form_link": "почта/анкета",
        "contacts_address_title": "Наш адрес:",
        "contacts_head_office": "Головной офис",
        "contacts_mailing_address_title": "Почтовый адрес:",
        "contacts_mailing_address_content": "Россия, 620100, г. Екатеринбург,<br>Сибирский тракт, 12",
        "contacts_tel_title": "Тел.",
        "contacts_fax_title": "Факс",
        "contacts_hr_title": "Служба персонала:",
        "contacts_working_hours_title": "Режим работы:",
        "contacts_working_hours_content": "пн.-пт, с 9.00 до 19.00,<br>сб.-вскр. - выходной",
        "contacts_phone_title": "Телефон:",
        "contacts_fax_title_2": "Факс:",

        "right_title_news": "Новости",
        "news_item_1_title": "ОТКРЫЛСЯ НОВЫЙ МАГАЗИН ТС \"АСПИДОРАС\" в г. ЕКАТЕРИНБУРГ",
        "news_item_1_desc": "Открылся новый магазин ТС \"Аспидорас\" в г. Екатеринбург по адресу: ул. Седова, 42",
        "news_item_2_title": "ОТКРЫЛСЯ НОВЫЙ МАГАЗИН ТС \"АСПИДОРАС\" в г. СЕРОВ по адресу ул. Алломератчиков, 21",
        "news_item_3_title": "ОТКРЫЛСЯ НОВЫЙ МАГАЗИН ТС \"АСПИДОРАС\" в г. СУХОЙ ЛОГ",
        "news_item_3_desc": "Открылся новый магазин ТС \"Аспидорас\" в г. Сухой Лог по адресу: ул. Юбилейная, 4/5",
        "subscribe_text": "Подписаться на новости:",
        "subscribe_email_label": "Ваш e-mail",
        "subscribe_mobile_label": "Номер сотового",
        "subscribe_ok_button": "OK",
        "right_title_about_network": "О торговой сети",
        "right_title_promo": "Акция!",
        "right_about_text_p1": "В основе торговой сети АСПИДОРАС лежит крупнейшая оптовая компания R-Modul, основанная в 1994 году, специализирующаяся на продаже шоколада, сигарет и кондитерских изделий.",
        "right_about_text_p2": "Сегодня торговая сеть АСПИДОРАС - одна из лидирующих торговых сетей Екатеринбурга. В составе сети на январь 2008 г. - 145 магазинов. Из них 15 - универсамов Аспидорас-Супер и 130 - магазины эконом-класса Аспидорас. Наши магазины работают в Свердловской, Челябинской, Тюменской, Курганской, Московской областях, Башкортостане и ХМАО.",
        "right_about_text_p3": "В сети действует единая система - скидок по дисконтным картам. Оформление всех универсамов решено в едином фирменном стиле. Мы постоянно обновляем ассортимент, предлагаем новинки и размещаем товары таким образом, что бы вы тратили минимум своего времени. Заботясь о своих покупателях, мы проводим удобную ценовую политику, предоставляем дополнительные скидки, проводим розыгрыши призов.",
        "right_about_text_p4": "Торговая сеть развивается, открывая новые универсамы в Екатеринбурге, области и регионах. Привлекая новых покупателей и совершенствуя технологии.",
        "right_link_all_promo_items": "Посмотреть все товары участвующие в Акции",

        "footer_made_by": "Сделано в студии",
        "footer_medosoft_link": "«Медософт»",
        "footer_dev_link": "доработка, создание сайта в Екатеринбурге",
        "footer_promo_link": "продвижение сайта Екатеринбург",
        "footer_region_link": "регион",

        "error_404_title": "404 - Страница не найдена",
        "error_404_message": "К сожалению, запрашиваемая страница не существует.",
        "error_404_return_home": "Вернуться на главную"
    },
    "en": {
        "page_title": "ASPIDORAS",
        "page_title_404": "404 - Page Not Found",
        "slogan": "Choice of Billions!",
        "nav_home": "Home",
        "nav_sitemap": "Sitemap",
        "nav_email": "Write an email",
        "nav_lang_switch": "Русская версия",

        "left_title_stores": "New Generation Stores",
        "left_link_about": "About Us",
        "left_link_stores": "Stores",
        "left_link_customers": "For Customers",
        "left_link_partners": "For Partners",
        "left_link_vacancies": "Vacancies",
        "poll_question": "Which stores have the lowest prices?",
        "poll_option_aspidoras": "Aspidoras",
        "poll_option_ashan": "Auchan",
        "poll_option_pyaterochka": "Pyaterochka",
        "poll_option_lenta": "Lenta",
        "poll_option_perekrestok": "Perekrestok",
        "poll_option_metro": "Metro",
        "poll_vote_button": "Vote",
        "poll_results_button": "Results",
        "poll_voted_button": "You have already voted",
        "poll_results_title": "Voting Results:",
        "poll_no_votes": "No votes yet.",
        "poll_vote_unit_single": "vote",
        "poll_vote_unit_plural": "votes",
        "poll_vote_unit_many": "votes",
        "poll_alert_select_option": "Please select an option.",
        "left_link_map": "Map of store locations in the region",

        "center_title_vacancies": "Hot Vacancies",
        "vacancy_1": "Computer Operator for Prices",
        "vacancy_2": "Head of Logistics Division",
        "vacancy_3": "Real Estate Lawyer",
        "vacancy_4": "Purchasing Specialist",
        "vacancy_5": "Purchasing Specialist for Trade Equipment",
        "vacancy_6": "System Administrator",
        "vacancy_7": "Head of Analyst Group",
        "vacancy_8": "Database Administrator (Oracle)",
        "vacancy_9": "Service Desk Operator (User Technical Support Specialist)",
        "vacancy_10": "Head of Marketing Department",
        "center_link_all_vacancies": "All vacancies",
        "center_download_form_text": "Download applicant form:",
        "center_download_form_link": "Download form",
        "center_email_form_link": "email/form",
        "contacts_address_title": "Our Address:",
        "contacts_head_office": "Head Office",
        "contacts_mailing_address_title": "Mailing Address:",
        "contacts_mailing_address_content": "Russia, 620100, Yekaterinburg,<br>Siberian Trakt, 12",
        "contacts_tel_title": "Tel.",
        "contacts_fax_title": "Fax",
        "contacts_hr_title": "HR Department:",
        "contacts_working_hours_title": "Working Hours:",
        "contacts_working_hours_content": "Mon-Fri, 9:00 to 19:00,<br>Sat-Sun - closed",
        "contacts_phone_title": "Phone:",
        "contacts_fax_title_2": "Fax:",

        "right_title_news": "News",
        "news_item_1_title": "NEW \"ASPIDORAS\" RETAIL CHAIN STORE OPENED IN YEKATERINBURG",
        "news_item_1_desc": "A new \"Aspidoras\" retail chain store opened in Yekaterinburg at: Sedova St., 42",
        "news_item_2_title": "NEW \"ASPIDORAS\" RETAIL CHAIN STORE OPENED IN SEROV at Allomeratchikov St., 21",
        "news_item_3_title": "NEW \"ASPIDORAS\" RETAIL CHAIN STORE OPENED IN SUKHOY LOG",
        "news_item_3_desc": "A new \"Aspidoras\" retail chain store opened in Sukhoy Log at: Yubileynaya St., 4/5",
        "subscribe_text": "Subscribe to news:",
        "subscribe_email_label": "Your e-mail",
        "subscribe_mobile_label": "Mobile number",
        "subscribe_ok_button": "OK",
        "right_title_about_network": "About the retail chain",
        "right_title_promo": "Promotion!",
        "right_about_text_p1": "The Aspidoras retail chain is based on R-Modul, the largest wholesale company founded in 1994, specializing in the sale of chocolate, cigarettes, and confectionery products.",
        "right_about_text_p2": "Today, the Aspidoras retail chain is one of the leading retail chains in Yekaterinburg. As of January 2008, the chain comprises 145 stores. Of these, 15 are Aspidoras-Super supermarkets and 130 are Aspidoras economy-class stores. Our stores operate in Sverdlovsk, Chelyabinsk, Tyumen, Kurgan, Moscow regions, Bashkortostan, and KhMAO.",
        "right_about_text_p3": "The chain operates a unified discount card system. The design of all supermarkets is consistent with a single corporate style. We constantly update our assortment, offer new products, and arrange goods in a way that minimizes your time spent. Caring for our customers, we pursue a convenient pricing policy, provide additional discounts, and hold prize draws.",
        "right_about_text_p4": "The retail chain is developing by opening new supermarkets in Yekaterinburg, the region, and other areas, attracting new customers and improving technologies.",
        "right_link_all_promo_items": "View all products participating in the Promotion",

        "footer_made_by": "Made in studio",
        "footer_medosoft_link": "«Medosoft»",
        "footer_dev_link": "development, website creation in Yekaterinburg",
        "footer_promo_link": "website promotion Yekaterinburg",
        "footer_region_link": "region",

        "error_404_title": "404 - Page Not Found",
        "error_404_message": "Unfortunately, the requested page does not exist.",
        "error_404_return_home": "Return to homepage"
    }
};

/**
 * Loads poll results from localStorage or initializes them if not found.
 */
function loadPollResults() {
    // Only attempt to load poll results if poll elements are present on the page
    if (pollForm) {
        const storedResults = localStorage.getItem(localStorageKeyResults);
        if (storedResults) {
            pollResults = JSON.parse(storedResults);
            // Recalculate total votes from loaded results
            totalVotes = Object.values(pollResults).reduce((sum, count) => sum + count, 0);
        } else {
            // Initialize results for all defined options to 0 if no results are found
            // Use the keys from the translation object for consistency
            Object.keys(translations.ru).filter(key => key.startsWith('poll_option_')).map(key => key.replace('poll_option_', '')).forEach(key => {
                pollResults[key] = 0;
            });
            totalVotes = 0;
        }
    }
}

/**
 * Saves current poll results to localStorage.
 */
function savePollResults() {
    localStorage.setItem(localStorageKeyResults, JSON.stringify(pollResults));
}

/**
 * Translates poll vote count into a language-specific string (e.g., "1 vote", "2-4 votes", "5+ votes").
 * For simplicity, English will just use "votes" for plural.
 * @param {number} count - The vote count.
 * @returns {string} The translated unit for votes.
 */
function getTranslatedVoteUnit(count) {
    if (currentLanguage === 'ru') {
        // Russian pluralization rules
        const lastDigit = count % 10;
        const lastTwoDigits = count % 100;

        if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
            return translations.ru.poll_vote_unit_many; // e.g., 11-19 голосов
        }
        if (lastDigit === 1) {
            return translations.ru.poll_vote_unit_single; // e.g., 1 голос
        }
        if (lastDigit >= 2 && lastDigit <= 4) {
            return translations.ru.poll_vote_unit_plural; // e.g., 2-4 голоса
        }
        return translations.ru.poll_vote_unit_many; // e.g., 5-10, 20+ голосов
    } else { // English
        return count === 1 ? translations.en.poll_vote_unit_single : translations.en.poll_vote_unit_plural;
    }
}

/**
 * Disables the poll form elements (radio buttons and vote button)
 * and updates the vote button text based on current language.
 */
function disablePoll() {
    if (radioButtons) {
        radioButtons.forEach(radio => radio.disabled = true);
    }
    if (voteButton) {
        voteButton.disabled = true;
        voteButton.value = translations[currentLanguage].poll_voted_button;
    }
}

/**
 * Displays the current poll results in the designated display area, translated.
 */
function displayResults() {
    if (!pollResultsList || !pollResultsDisplay) return;

    pollResultsList.innerHTML = ''; // Clear previous results
    totalVotes = Object.values(pollResults).reduce((sum, count) => sum + count, 0);

    // Sort options by vote count in descending order for better readability
    const sortedOptions = Object.keys(pollResults).sort((a, b) => pollResults[b] - pollResults[a]);

    if (totalVotes === 0) {
        const listItem = document.createElement('li');
        listItem.textContent = translations[currentLanguage].poll_no_votes;
        pollResultsList.appendChild(listItem);
    } else {
        sortedOptions.forEach(optionValue => {
            const count = pollResults[optionValue];
            const percentage = ((count / totalVotes) * 100).toFixed(1);

            const listItem = document.createElement('li');
            const translatedOptionName = translations[currentLanguage][`poll_option_${optionValue}`] || optionValue;
            const voteUnit = getTranslatedVoteUnit(count);

            listItem.textContent = `${translatedOptionName}: ${count} ${voteUnit} (${percentage}%)`;
            pollResultsList.appendChild(listItem);
        });
    }
    pollResultsDisplay.style.display = 'block'; // Make results visible
}

/**
 * Handles the vote submission.
 * @param {Event} event - The click event from the vote button.
 */
function handleVote(event) {
    event.preventDefault(); // Prevent form default submission behavior

    const selectedOption = document.querySelector('input[name="store"]:checked');

    if (selectedOption) {
        const value = selectedOption.value;
        pollResults[value] = (pollResults[value] || 0) + 1; // Increment vote count
        savePollResults(); // Save updated results
        localStorage.setItem(localStorageKeyVoted, 'true'); // Mark user as having voted
        disablePoll(); // Disable the poll to prevent re-voting
        displayResults(); // Show updated results
    } else {
        alert(translations[currentLanguage].poll_alert_select_option); // Prompt user if no option is selected
    }
}

/**
 * Applies translations to all elements with data-i18n attribute.
 * Also updates the document title and the language toggle button.
 * @param {string} lang - The language code ('ru' or 'en').
 */
function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem(localStorageKeyLang, lang);

    // Update page title, checking for a specific 404 title if applicable
    if (document.title.includes('404')) { // Simple check if it's the 404 page based on current title
        document.title = translations[lang].page_title_404;
    } else {
        document.title = translations[lang].page_title;
    }

    // List of keys whose content might contain HTML (e.g., <br>)
    const htmlContentKeys = [
        'contacts_mailing_address_content',
        'contacts_working_hours_content'
    ];

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            if (element.tagName === 'INPUT' && (element.type === 'submit' || element.type === 'button')) {
                element.value = translations[lang][key];
            } else if (htmlContentKeys.includes(key)) {
                element.innerHTML = translations[lang][key];
            }
            else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // Update the vote button text if the user has already voted, only if voteButton exists
    if (voteButton) {
        const hasVoted = localStorage.getItem(localStorageKeyVoted) === 'true';
        if (hasVoted) {
            voteButton.value = translations[lang].poll_voted_button;
        } else {
            voteButton.value = translations[lang].poll_vote_button;
        }
    }

    // Re-display results if visible, to update option names and vote counts
    if (pollResultsDisplay && pollResultsDisplay.style.display === 'block') {
        displayResults();
    }
}

/**
 * Initializes the poll and language settings.
 */
function initializeApp() {
    loadPollResults(); // Load existing poll data

    // Apply initial language based on localStorage or default
    setLanguage(currentLanguage);

    const hasVoted = localStorage.getItem(localStorageKeyVoted) === 'true';
    if (hasVoted && pollForm) { // Only disable poll if on a page with a poll
        disablePoll(); // If user has voted, disable the poll
        // Results are displayed by setLanguage if pollResultsDisplay is visible
    }

    // Attach event listeners for poll, only if poll elements exist
    if (voteButton) {
        voteButton.addEventListener('click', handleVote);
    }
    if (resultsButton) {
        resultsButton.addEventListener('click', displayResults);
    }

    // Attach event listener for language toggle
    if (languageToggle) {
        languageToggle.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior
            const newLang = currentLanguage === 'ru' ? 'en' : 'ru';
            setLanguage(newLang);
        });
    }
}

// Ensure the DOM is fully loaded before initializing the app
document.addEventListener('DOMContentLoaded', initializeApp);