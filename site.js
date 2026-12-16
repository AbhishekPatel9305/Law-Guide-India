const navToggle=document.querySelector(".nav-toggle");
const siteNav=document.querySelector(".site-nav");
if(navToggle&&siteNav){
 navToggle.addEventListener("click",()=>{const open=siteNav.classList.toggle("open");navToggle.setAttribute("aria-expanded",String(open));});
 siteNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{siteNav.classList.remove("open");navToggle.setAttribute("aria-expanded","false");}));
}
const searchInput=document.getElementById("law-search");
const clearSearch=document.getElementById("clear-search");
const cards=[...document.querySelectorAll(".category-card")];
const noResults=document.getElementById("no-results");
function filterTopics(value){
 const query=value.trim().toLowerCase();let visible=0;
 cards.forEach(card=>{const match=!query||((card.textContent+" "+(card.dataset.keywords||"")).toLowerCase().includes(query));card.hidden=!match;if(match)visible++;});
 if(noResults)noResults.hidden=visible!==0;
}
if(searchInput){searchInput.addEventListener("input",()=>filterTopics(searchInput.value));}
if(clearSearch){clearSearch.addEventListener("click",()=>{searchInput.value="";filterTopics("");searchInput.focus();});}
document.querySelectorAll(".search-chip").forEach(button=>button.addEventListener("click",()=>{searchInput.value=button.dataset.search||"";filterTopics(searchInput.value);document.getElementById("explore").scrollIntoView({behavior:"smooth"});}));
document.getElementById("year").textContent=new Date().getFullYear();

// Google Translate is an optional convenience layer, not an authoritative legal translation.
const languageSelect=document.getElementById("language-select");
const languageFeedback=document.getElementById("language-feedback");
const translateCodes=new Set(["as","bn","gu","hi","kn","ks","ml","mr","ne","or","pa","sa","sd","ta","te","ur"]);
window.googleTranslateElementInit=function(){
 new google.translate.TranslateElement({pageLanguage:"en",includedLanguages:[...translateCodes].join(","),autoDisplay:false}, "google_translate_element");
};
if(languageSelect){
 languageSelect.addEventListener("change",()=>{
  const code=languageSelect.value;if(!code)return;
  const combo=document.querySelector(".goog-te-combo");
  if(combo&&[...combo.options].some(option=>option.value===code)){
   combo.value=code;combo.dispatchEvent(new Event("change"));
   languageFeedback.textContent="Translation selected. Automated translations can contain errors; verify legal wording with official sources.";
  }else{
   languageFeedback.textContent="An automatic translation is not currently available for this language in this browser. Please use the official India Code portal for legal texts and available language support.";
   window.open("https://www.indiacode.nic.in/","_blank","noopener");
  }
 });
}
const translateScript=document.createElement("script");
translateScript.src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
translateScript.async=true;document.head.appendChild(translateScript);
