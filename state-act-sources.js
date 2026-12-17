/* State and Union Territory source routing.
   Direct collection handles are used only where verified on India Code.
   Other jurisdictions open an India Code location-filtered legislation search. */
(function(){
 const jurisdictions = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana",
  "Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
  "Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu",
  "Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"
 ];
 const aliases = {
  "Andaman & Nicobar Islands":"Andaman and Nicobar Islands",
  "Dadra & Nagar Haveli and Daman & Diu":"Dadra and Nagar Haveli and Daman and Diu",
  "Delhi (NCT)":"Delhi",
  "Jammu & Kashmir":"Jammu and Kashmir"
 };
 // Collection handles checked against India Code jurisdiction headings.
 const collections = {
  "Andhra Pradesh":{handle:"2486"},
  "Assam":{handle:"2513"},
  "Bihar":{handle:"2488"},
  "Chandigarh":{handle:"2489"},
  "Goa":{handle:"2514"},
  "Gujarat":{handle:"2455"},
  "Haryana":{handle:"2193"},
  "Himachal Pradesh":{handle:"2494"},
  "Kerala":{handle:"2516"},
  "Madhya Pradesh":{handle:"2497"},
  "Manipur":{handle:"2498"},
  "Maharashtra":{handle:"2517"},
  "Mizoram":{handle:"2500"},
  "Nagaland":{handle:"2501"},
  "Odisha":{handle:"2502"},
  "Punjab":{handle:"2504"},
  "Uttar Pradesh":{handle:"2510"}
 };
 function canonicalName(state){return aliases[state]||state;}
 function browseUrl(state){
  const name=canonicalName(state), entry=collections[name];
  if(entry) return "https://www.indiacode.nic.in/handle/123456789/"+entry.handle+"/browse?type=shorttitle&sort_by=3&order=ASC&rpp=20&etal=-1&null=";
  return "https://www.indiacode.nic.in/handle/123456789/2180/simple-search?filter_field_1=location&filter_type_1=equals&filter_value_1="+encodeURIComponent(name)+"&query=&rpp=20&sort_by=score&order=desc";
 }
 window.LawGuideStateSources={jurisdictions,collections,browseUrl,canonicalName};
 document.querySelectorAll(".state-card").forEach(card=>{
  const label=card.querySelector("strong")?.textContent?.trim();
  if(!label)return;
  card.href=browseUrl(label);card.target="_blank";card.rel="noopener";
  let note=card.querySelector("span");
  if(!note){note=document.createElement("span");card.appendChild(note);}
  note.textContent=collections[canonicalName(label)]?"Official India Code jurisdiction catalogue":"Search official India Code for this jurisdiction";
 });
})();