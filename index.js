import{a as q,S as P,i as r}from"./assets/vendor-DvfmeZXB.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function i(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(e){if(e.ep)return;e.ep=!0;const o=i(e);fetch(e.href,o)}})();const M="https://pixabay.com/api/",B="53720827-61573bf1b5aa28f0604879aae";async function f(a,t=1){const i={key:B,q:a,image_type:"photo",orientation:"horizontal",safesearch:!0,per_page:15,page:t},{data:s}=await q.get(M,{params:i});return s}const g=document.querySelector(".gallery"),y=document.querySelector(".loader"),p=document.querySelector(".loading-text"),m=document.querySelector(".load-more"),E=new P(".gallery a",{captionsData:"alt",captionDelay:250});function h(a){const t=a.map(({webformatURL:i,largeImageURL:s,tags:e,likes:o,views:l,comments:S,downloads:w})=>`
        <li class="gallery-item">
            <a class="gallery-link" href="${s}">
            <img class="gallery-img" src="${i}" alt="${e}" />
            </a>
            <div class="gallery-info">
            <div class="gallery-info-item">
                <span class="gallery-info-label">Likes</span>
                <span class="gallery-info-value">${o}</span>
            </div>
            <div class="gallery-info-item">
                <span class="gallery-info-label">Views</span>
                <span class="gallery-info-value">${l}</span>
            </div>
            <div class="gallery-info-item">
                <span class="gallery-info-label">Comments</span>
                <span class="gallery-info-value">${S}</span>
            </div>
            <div class="gallery-info-item">
                <span class="gallery-info-label">Downloads</span>
                <span class="gallery-info-value">${w}</span>
            </div>
            </div>
        </li>`).join("");g.insertAdjacentHTML("beforeend",t),E.refresh()}function R(){g.innerHTML=""}function v(){y.classList.remove("is-hidden"),p.classList.remove("is-hidden")}function L(){y.classList.add("is-hidden"),p.classList.add("is-hidden")}function b(){m.classList.remove("is-hidden")}function u(){m.classList.add("is-hidden")}const $=document.querySelector(".form"),x=document.querySelector(".form-input"),O=document.querySelector(".load-more");let c="",n=1,d=0;$.addEventListener("submit",A);O.addEventListener("click",D);async function A(a){if(a.preventDefault(),c=x.value.trim(),!c){r.warning({message:"Please enter a search query",position:"topRight"});return}n=1,d=0,R(),u(),v();try{const t=await f(c,n);if(!t.hits.length){r.info({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}h(t.hits),d=Math.ceil(t.totalHits/15),n<d?b():(u(),r.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"}))}catch{r.error({message:"Something went wrong. Please try again later.",position:"topRight"})}finally{L()}}async function D(){n+=1,v(),u();try{const a=await f(c,n);h(a.hits),T(),n<d?b():(u(),r.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"}))}catch{r.error({message:"Something went wrong. Please try again later.",position:"topRight"})}finally{L()}}function T(){const a=document.querySelector(".gallery-item");if(!a)return;const{height:t}=a.getBoundingClientRect();window.scrollBy({top:t*2,behavior:"smooth"})}
//# sourceMappingURL=index.js.map
