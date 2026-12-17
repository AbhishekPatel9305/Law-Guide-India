/* Verified India Code State/UT browse collections. Unmapped jurisdictions fall back to official search. */
(function(){
 const collections={
  "Punjab":{handle:"2504",count:405},
  "Haryana":{handle:"2193",count:282},
  "Uttar Pradesh":{handle:"2510",count:427},
  "Bihar":{handle:"2488",count:335},
  "Maharashtra":{handle:"2517",count:461},
  "Chandigarh":{handle:"2489",count:408}
 };
 function browseUrl(state){
  const entry=collections[state];
  if(entry)return "https://www.indiacode.nic.in/indiacode/handle/123456789/"+entry.handle+"/browse?type=shorttitle&sort_by=3&order=ASC&rpp=20&etal=-1&null=";
  return "https://www.indiacode.nic.in/indiacode/home.jsp";
 }
 window.LawGuideStateSources={collections,browseUrl};
 document.querySelectorAll(".state-card").forEach(card=>{
  const name=card.querySelector("strong")?.textContent?.trim();if(!name)return;
  card.href=browseUrl(name);card.target="_blank";card.rel="noopener";
  const note=card.querySelector("span");if(note)note.textContent=collections[name]?"Official India Code State Acts catalogue":"Official India Code portal";
 });
})();