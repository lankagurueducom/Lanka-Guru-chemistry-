/* LANKA GURU CHEMISTRY SITE
   Edit the arrays below to add, remove, or update paper buttons.
   English is the default language. */

const PAGE_LINKS = {
  home: "index.html",
  search: "search.html",
  pastPapers: "chemistry-past-papers.html",
  markingSchemes: "chemistry-marking-schemes.html",
  schoolPapers: "chemistry-school-papers.html",
  shortNotes: "chemistry-short-notes.html",
  otherResources: "chemistry-other-resources.html"
};

/* Add/remove/edit objects in the matching array.
   Each item: { titleEn, titleSi, year, view, download }
   Replace # with your real PDF or document links. */
const CHEMISTRY_PAPERS = {
  pastPapers: [
    {titleEn:"2025 Chemistry Past Paper",titleSi:"2025 රසායන විද්‍යා පසුගිය ප්‍රශ්න පත්‍රය",year:"2025",view:"#",download:"#"},
    {titleEn:"2024 Chemistry Past Paper",titleSi:"2024 රසායන විද්‍යා පසුගිය ප්‍රශ්න පත්‍රය",year:"2024",view:"#",download:"#"}
  ],
  markingSchemes: [
    {titleEn:"2025 Chemistry Marking Scheme",titleSi:"2025 රසායන විද්‍යා ලකුණු දීමේ පටිපාටිය",year:"2025",view:"#",download:"#"}
  ],
  schoolPapers: [
    {titleEn:"Chemistry School Paper",titleSi:"රසායන විද්‍යා පාසල් ප්‍රශ්න පත්‍රය",year:"School",view:"#",download:"#"}
  ],
  shortNotes: [
    {titleEn:"Chemistry Short Notes",titleSi:"රසායන විද්‍යා කෙටි සටහන්",year:"Notes",view:"#",download:"#"}
  ],
  otherResources: [
    {titleEn:"Chemistry Learning Resource",titleSi:"රසායන විද්‍යා අධ්‍යාපනික සම්පත",year:"Resource",view:"#",download:"#"}
  ]
};

const PAGE_INFO = {
  pastPapers:{en:"Past Papers",si:"පසුගිය ප්‍රශ්න පත්‍ර"},
  markingSchemes:{en:"Marking Schemes",si:"ලකුණු දීමේ පටිපාටි"},
  schoolPapers:{en:"School Papers",si:"පාසල් ප්‍රශ්න පත්‍ර"},
  shortNotes:{en:"Short Notes",si:"කෙටි සටහන්"},
  otherResources:{en:"Other Resources",si:"වෙනත් සම්පත්"}
};

let currentLanguage = "en";
const languageButton = document.getElementById("languageToggle");

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-si]").forEach(el => {
    el.textContent = el.dataset[language];
  });
  const input = document.getElementById("searchInput");
  if (input) input.placeholder = input.dataset[language === "si" ? "placeholderSi" : "placeholderEn"] || (language === "si" ? "සම්පත් සොයන්න..." : "Search resources...");
  const searchButton = document.getElementById("searchButton");
  if (searchButton) searchButton.textContent = language === "si" ? "සොයන්න" : "Search";
  if (languageButton) languageButton.textContent = language === "si" ? "English" : "සිංහල";
  renderPaperCards();
}
if (languageButton) languageButton.addEventListener("click", () => applyLanguage(currentLanguage === "en" ? "si" : "en"));

function safeLink(url) {
  return typeof url === "string" && url.trim() ? url.trim() : "#";
}
function renderPaperCards() {
  const list = document.getElementById("paperList");
  if (!list) return;
  const key = document.body.dataset.page;
  const papers = CHEMISTRY_PAPERS[key] || [];
  list.innerHTML = "";
  if (!papers.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = currentLanguage === "si" ? "දැනට සම්පත් එකතු කර නොමැත." : "No resources have been added yet.";
    list.appendChild(empty);
    return;
  }
  papers.forEach(paper => {
    const card = document.createElement("article");
    card.className = "paper-card";
    const title = document.createElement("div");
    title.className = "paper-title";
    title.textContent = currentLanguage === "si" ? (paper.titleSi || paper.titleEn) : paper.titleEn;
    const details = document.createElement("div");
    details.className = "paper-details";
    const year = document.createElement("span");
    year.className = "paper-year";
    year.textContent = "▦ " + (paper.year || "—");
    details.appendChild(year);

    const actions = document.createElement("div");
    actions.className = "paper-actions";
    const view = document.createElement("a");
    view.className = "view";
    view.href = safeLink(paper.view);
    view.textContent = currentLanguage === "si" ? "  විවෘත කරන්න" : " View";
    if (/^https?:\/\//i.test(view.href)) { view.target = "_blank"; view.rel = "noopener noreferrer"; }
    const download = document.createElement("a");
    download.className = "download";
    download.href = safeLink(paper.download);
    download.textContent = currentLanguage === "si" ? "↓  බාගත කරන්න" : "↓  Download";
    if (/^https?:\/\//i.test(download.href)) { download.target = "_blank"; download.rel = "noopener noreferrer"; }
    actions.append(view, download);
    card.append(title, details, actions);
    list.appendChild(card);
  });
}
renderPaperCards();

const form = document.getElementById("siteSearch");
if (form) form.addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("searchInput");
  const query = input ? input.value.trim() : "";
  if (!query) { if (input) input.focus(); return; }
  window.location.href = PAGE_LINKS.search + "?q=" + encodeURIComponent(query);
});

const adsGrid = document.getElementById("adsGrid");
if (adsGrid) {
  const note = document.createElement("div");
  note.className = "empty";
  note.textContent = currentLanguage === "si" ? "ප්‍රවර්ධන තොරතුරු ඉදිරියේදී එක් කෙරේ." : "Learning partner and promotion details can be added here.";
  adsGrid.appendChild(note);
}
