const navToggle=document.querySelector(".nav-toggle");
const siteNav=document.querySelector(".site-nav");
if(navToggle&&siteNav){
 navToggle.addEventListener("click",()=>{const open=siteNav.classList.toggle("open");navToggle.setAttribute("aria-expanded",String(open));});
 siteNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{siteNav.classList.remove("open");navToggle.setAttribute("aria-expanded","false");}));
 document.addEventListener("keydown",event=>{if(event.key==="Escape"&&siteNav.classList.contains("open")){siteNav.classList.remove("open");navToggle.setAttribute("aria-expanded","false");navToggle.focus();}});
}
const searchInput=document.getElementById("law-search");
const clearSearch=document.getElementById("clear-search");
const cards=[...document.querySelectorAll(".category-card")];
const noResults=document.getElementById("no-results");
function filterTopics(value){
 const query=value.trim().toLocaleLowerCase();let visible=0;
 cards.forEach(card=>{const match=!query||((card.textContent+" "+(card.dataset.keywords||"")).toLocaleLowerCase().includes(query));card.hidden=!match;if(match)visible++;});
 if(noResults)noResults.hidden=visible!==0;
 const box=document.getElementById("home-law-results"),db=window.INDIAN_LAWS;
 if(!box||!db)return;box.replaceChildren();box.hidden=!query;if(!query)return;
 const matches=[];
 db.acts.forEach(act=>{
  const actText=[act.title,act.shortName,act.year,act.category,act.overview,(act.replaces||[]).join(" ")].join(" ").toLocaleLowerCase();
  if(actText.includes(query))matches.push({act,section:null});
  act.sections.forEach((section,index)=>{const sectionText=[section.sectionNumber,section.title,section.simpleExplanation,section.keywords].join(" ").toLocaleLowerCase();const compact=query.replace(/\s/g,"");const combined=compact===String(act.shortName).toLocaleLowerCase()+String(section.sectionNumber).toLocaleLowerCase();const sectionNumberQuery=query==="section "+String(section.sectionNumber).toLocaleLowerCase();if(sectionText.includes(query)||combined||sectionNumberQuery)matches.push({act,section,index});});
 });
 const heading=document.createElement("p");heading.className="eyebrow";heading.textContent=matches.length+" matching Acts / sections";box.appendChild(heading);
 matches.slice(0,6).forEach(match=>{const card=document.createElement("article");card.className="directory-card";const title=document.createElement("h3");title.textContent=match.section?match.act.shortName+" · Section "+match.section.sectionNumber+": "+match.section.title:match.act.title;const desc=document.createElement("p");desc.textContent=match.section?match.section.simpleExplanation:match.act.overview;const link=document.createElement("a");link.href="act-reader.html?id="+encodeURIComponent(match.act.id)+(match.section?"#section-"+match.index:"");link.textContent=match.section?"Read section ↗":"Open Act Reader ↗";card.append(title,desc,link);box.appendChild(card);});
 if(!matches.length){const note=document.createElement("p");note.textContent="No exact match in the curated library. Try a broader term or search the complete official India Code portal.";const link=document.createElement("a");link.href="search.html?q="+encodeURIComponent(query);link.textContent="Open detailed search ↗";box.append(note,link);}
 const more=document.createElement("p"),moreLink=document.createElement("a");moreLink.href="search.html?q="+encodeURIComponent(query);moreLink.textContent="View all search results ↗";more.appendChild(moreLink);box.appendChild(more);
}
function syncClearButton(){if(clearSearch&&searchInput)clearSearch.hidden=!searchInput.value;}
if(searchInput){searchInput.addEventListener("input",()=>{filterTopics(searchInput.value);syncClearButton();});syncClearButton();}
if(clearSearch&&searchInput){clearSearch.addEventListener("click",()=>{searchInput.value="";filterTopics("");syncClearButton();searchInput.focus();});}
document.querySelectorAll(".search-chip").forEach(button=>button.addEventListener("click",()=>{if(!searchInput)return;searchInput.value=button.dataset.search||"";filterTopics(searchInput.value);syncClearButton();document.getElementById("explore")?.scrollIntoView({behavior:"smooth"});}));
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();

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
if(languageSelect){
 const translateScript=document.createElement("script");
 translateScript.src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
 translateScript.async=true;document.head.appendChild(translateScript);
}

(function(){
 const key="lgi-reading-list-v1";
 const readList=()=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch(e){return []}};
 const writeList=items=>{try{localStorage.setItem(key,JSON.stringify(items))}catch(e){}};
 const panel=document.createElement("aside");
 panel.className="reading-widget";panel.setAttribute("aria-label","My reading list");
 panel.innerHTML='<button class="reading-toggle" type="button" aria-expanded="false">♡ <span>My reading list</span> <b class="reading-count">0</b></button><div class="reading-panel" hidden><div class="reading-panel-head"><strong>Saved for later</strong><button type="button" class="reading-close" aria-label="Close reading list">×</button></div><div class="reading-items"></div><p class="reading-empty">Save a guide or glossary term and it will appear here on this device.</p><p class="reading-private">Saved only in this browser · Clear site data to remove</p></div>';
 const footer=document.querySelector(".site-footer");if(footer)footer.before(panel);else document.body.appendChild(panel);
 const toggle=panel.querySelector(".reading-toggle"),box=panel.querySelector(".reading-panel"),itemsBox=panel.querySelector(".reading-items");
 function render(){
  const items=readList();panel.querySelector(".reading-count").textContent=items.length;itemsBox.replaceChildren();
  items.forEach((item,index)=>{const row=document.createElement("div");row.className="reading-row";const link=document.createElement("a");link.href=item.href;link.textContent=item.title;const remove=document.createElement("button");remove.type="button";remove.textContent="×";remove.setAttribute("aria-label","Remove "+item.title);remove.addEventListener("click",()=>{const next=readList();next.splice(index,1);writeList(next);render()});row.append(link,remove);itemsBox.append(row)});
  panel.querySelector(".reading-empty").hidden=items.length>0;
 }
 toggle.addEventListener("click",()=>{const open=box.hidden;box.hidden=!open;toggle.setAttribute("aria-expanded",String(open))});
 panel.querySelector(".reading-close").addEventListener("click",()=>{box.hidden=true;toggle.setAttribute("aria-expanded","false")});
 function attachCard(card){
  if(card.dataset.actionsReady)return;
  const title=card.querySelector("h3")?.textContent?.trim();if(!title)return;
  const isSpeakable=card.matches(".guide-card,.glossary-card"),body=card.querySelector("p")?.textContent?.trim();
  const actions=document.createElement("div");actions.className="card-actions";
  const save=document.createElement("button");save.type="button";save.className="save-reading";save.textContent="♡ Save";
  save.addEventListener("click",()=>{const items=readList();const slug=title.toLowerCase().replace(/[^a-z0-9]+/g,"-");card.id=card.id||slug;const href=location.pathname+"#"+card.id;if(items.some(x=>x.title===title&&x.href===href)){save.textContent="✓ Saved";return}items.push({title,href});writeList(items);save.textContent="✓ Saved";render()});
  actions.append(save);
  if(isSpeakable&&body&&("speechSynthesis" in window)){
   const listen=document.createElement("button");listen.type="button";listen.className="read-aloud";listen.textContent="▶ Listen";
   listen.addEventListener("click",()=>{window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(title+". "+body);utterance.lang=document.documentElement.lang||"en-IN";window.speechSynthesis.speak(utterance)});
   actions.append(listen);
  }
  card.dataset.actionsReady="true";card.append(actions);
 }
 function scan(node){if(!(node instanceof Element))return;if(node.matches(".guide-card,.directory-card,.glossary-card"))attachCard(node);node.querySelectorAll?.(".guide-card,.directory-card,.glossary-card").forEach(attachCard)}
 document.querySelectorAll(".guide-card,.directory-card,.glossary-card").forEach(attachCard);
 new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(scan))).observe(document.body,{childList:true,subtree:true});
 render();
})();
