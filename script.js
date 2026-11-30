const WA_NUMBER = "13155661715";
const SERVICES = [
  ["Real Estate","Property development, investment opportunities and connections across the real estate sector.","real-estate.html"],
  ["Digital Innovations","Exploring digital tools, technology and innovative solutions that help businesses move forward.","digital-innovations.html"],
  ["Start-up Guide","Practical guidance for entrepreneurs shaping an idea into a structured business.","startup-guide.html"],
  ["Business Expansion","Helping businesses explore new markets, build relationships and plan for sustainable growth.","business-expansion.html"],
  ["Connect with Businesses","Bringing entrepreneurs, companies and potential partners together for meaningful collaboration.","business-connections.html"],
  ["Digital Marketing","Supporting brand visibility, audience engagement and digital growth strategies.","digital-marketing.html"]
];
function waLink(message){return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`}
function serviceMessage(name){return `Hello Ethanbridge, I would like to make an inquiry about ${name}. Please share more information.`}
function renderShell(){
 const header=document.querySelector("[data-header]");
 if(header) header.innerHTML=`<div class="container nav-wrap">
  <a class="brand" href="index.html">Ethan<span>bridge</span><small>Global business connections</small></a>
  <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
  <nav class="nav-links" aria-label="Main navigation">
   <a href="index.html">Home</a><a href="about.html">About</a>
   <div class="nav-item"><button class="nav-trigger" aria-expanded="false">Business Services ▾</button><div class="dropdown">${SERVICES.map(s=>`<a href="${s[2]}">${s[0]}</a>`).join("")}</div></div>
   <a href="partnerships.html">Partnerships</a><a href="contact.html">Contact</a>
   <div class="language-picker"><span class="language-label">🌐 Translate</span><div id="google_translate_element"></div></div>
   <a class="nav-cta" href="${waLink("Hello Ethanbridge, I would like to discuss a business opportunity.")}" target="_blank" rel="noopener">Let's Talk</a>
  </nav></div>`;
 const footer=document.querySelector("[data-footer]");
 if(footer) footer.innerHTML=`<div class="container"><div class="footer-grid">
  <div><a class="brand" href="index.html">Ethan<span>bridge</span><small>Global business connections</small></a><p>Connecting businesses, creating opportunities and building partnerships for growth across borders.</p></div>
  <div><h4>Explore</h4><div class="footer-links"><a href="about.html">About</a><a href="partnerships.html">Partnerships</a><a href="contact.html">Contact</a></div></div>
  <div><h4>Business services</h4><div class="footer-links">${SERVICES.map(s=>`<a href="${s[2]}">${s[0]}</a>`).join("")}</div></div>
 </div><div class="footer-bottom">© ${new Date().getFullYear()} Ethanbridge. All rights reserved.</div></div>`;
 document.querySelectorAll("[data-wa]").forEach(a=>{a.href=waLink(a.dataset.message||"Hello Ethanbridge, I would like to make a business inquiry.");a.target="_blank";a.rel="noopener"});
 document.querySelectorAll("[data-service-list]").forEach(el=>el.innerHTML=SERVICES.map((s,i)=>`<article class="card"><div class="card-icon">${["⌂","✦","↗","◎","⇄","◈"][i]}</div><h3>${s[0]}</h3><p>${s[1]}</p><a class="text-link" href="${s[2]}">Explore service →</a></article>`).join(""));
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav-links");
 if(toggle&&nav) toggle.addEventListener("click",()=>{const open=nav.classList.toggle("show");toggle.setAttribute("aria-expanded",open);toggle.textContent=open?"×":"☰"});
 const trigger=document.querySelector(".nav-trigger"),item=document.querySelector(".nav-item");
 if(trigger&&item) trigger.addEventListener("click",()=>{const open=item.classList.toggle("open");trigger.setAttribute("aria-expanded",open)});
}
document.addEventListener("DOMContentLoaded",()=>{
 renderShell();
 const form=document.querySelector("#inquiry-form");
 if(form){form.addEventListener("submit",e=>{const email=form.querySelector('[name="_replyto"]').value.trim();const message=form.querySelector('[name="message"]').value.trim();if(!email||!message){e.preventDefault();alert("Please add your email address and message.");return;}const btn=form.querySelector('button[type="submit"]');if(btn){btn.disabled=true;btn.textContent="Sending…";}});}
});


// Google Translate website language selector.
// This translates visible website content; contact-form messages remain unchanged.
function googleTranslateElementInit() {
  if (window.google && google.translate && google.translate.TranslateElement) {
    new google.translate.TranslateElement({
      pageLanguage: "en",
      includedLanguages: "en,fr,es,pt,de,it,ko,nl,tr,pl,th,uk,ja,vi,id,zh-CN",
      autoDisplay: false
    }, "google_translate_element");
  }
}

(function loadGoogleTranslate() {
  if (document.getElementById("google-translate-script")) return;
  const script = document.createElement("script");
  script.id = "google-translate-script";
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  document.head.appendChild(script);
})();
