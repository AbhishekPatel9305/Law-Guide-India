/* Nyaykosh (NeGD) read-only law-source adapter.
   API docs: https://lawascode.negd.in/api-docs
   Keep source provenance visible; never silently treat summaries/OCR as Gazette text. */
(function(){
"use strict";
const BASE="https://lawascode.negd.in/laac-api/v1";
let lawListPromise;
async function getJson(url){
 const response=await fetch(url,{headers:{Accept:"application/json"}});
 if(!response.ok)throw new Error("Law source returned HTTP "+response.status);
 return response.json();
}
function asArray(value){
 if(Array.isArray(value))return value;
 if(value&&Array.isArray(value.data))return value.data;
 if(value&&Array.isArray(value.laws))return value.laws;
 if(value&&Array.isArray(value.provisions))return value.provisions;
 if(value&&Array.isArray(value.items))return value.items;
 return [];
}
function textOf(value){
 if(typeof value==="string")return value;
 if(value==null)return "";
 return String(value.text??value.fullText??value.content??value.provisionText??value.body??"");
}
function normalizeProvision(p){
 return {
  number:String(p.provisionNumber??p.sectionNumber??p.number??p.provision??p.section??p.articleNumber??""),
  title:String(p.title??p.heading??p.name??""),
  text:textOf(p),
  sourceType:String(p.textSource??p.text_source??p.sourceType??"government-structured"),
  raw:p
 };
}
async function listLaws(){
 if(!lawListPromise)lawListPromise=getJson(BASE+"/laws").then(asArray).catch(error=>{lawListPromise=null;throw error});
 return lawListPromise;
}
function matchLaw(laws,record){
 const wanted=[record.shortName,record.title].filter(Boolean).map(x=>x.toLowerCase().replace(/[^a-z0-9]+/g," ").trim());
 return laws.find(l=>{
  const title=String(l.title??l.name??"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const slug=String(l.apiSlug??l.slug??"").toLowerCase();
  return wanted.some(w=>title===w||title.includes(w)||w.includes(title))||
   (record.id==="dpdp-2023"&&slug.includes("dpdp"))||
   (record.id==="it-2000"&&slug.includes("information-technology-act-2000"));
 });
}
async function resolveAct(record){
 const laws=await listLaws(),law=matchLaw(laws,record);
 if(!law)return null;
 const slug=law.apiSlug??law.slug;
 if(!slug)return null;
 const full=await getJson(BASE+"/laws/"+encodeURIComponent(slug));
 return {summary:law,detail:full,slug:String(slug),provisions:asArray(full.provisions??full.sections??full.clauses)};
}
async function getProvision(slug,number){
 const p=await getJson(BASE+"/laws/"+encodeURIComponent(slug)+"/provisions/"+encodeURIComponent(number));
 return normalizeProvision(p.provision??p);
}
window.LawGuideSourceAPI={listLaws,resolveAct,getProvision,normalizeProvision,baseUrl:BASE};
})();