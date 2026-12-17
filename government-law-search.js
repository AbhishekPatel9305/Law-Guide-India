document.addEventListener("DOMContentLoaded",function(){
 const button=document.getElementById("government-search");if(!button)return;
 button.addEventListener("click",async function(){
  const box=document.getElementById("government-search-results"),query=document.getElementById("q").value.trim().toLowerCase();
  button.disabled=true;button.textContent="Searching…";
  try{
   const laws=await window.LawGuideSourceAPI.listLaws();
   const terms=query.split(/\s+/).filter(Boolean);
   const hits=laws.filter(l=>{const hay=[l.title,l.description,l.summary,l.category,l.authority,l.status].join(" ").toLowerCase();return !terms.length||terms.every(t=>hay.includes(t));});
   box.replaceChildren();const note=document.createElement("p");note.textContent=hits.length+" matching records in the live government catalogue.";box.append(note);
   hits.forEach(l=>{const slug=l.apiSlug||l.slug;if(!slug)return;const article=document.createElement("article");article.className="directory-card";const h=document.createElement("h3");h.textContent=l.title||l.name||slug;const p=document.createElement("p");p.textContent=l.description||l.summary||"Government structured law record.";const link=document.createElement("a");link.href=window.LawGuideSourceAPI.baseUrl+"/laws/"+encodeURIComponent(slug);link.target="_blank";link.rel="noopener";link.textContent="Open structured law record ↗";article.append(h,p,link);box.append(article);});
   if(!hits.length){const p=document.createElement("p");p.textContent="No match in the current government catalogue. Search the complete India Code repository.";box.append(p);}
  }catch(e){box.textContent="Could not reach the government catalogue. Please try again later.";}
  finally{button.disabled=false;button.textContent="Search government catalogue";}
 });
});