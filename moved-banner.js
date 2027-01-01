/* Shows a gentle "we have moved" notice on the old GitHub address only.
   Preview on any address by adding ?showmoved=1 to the link. */
(function(){
  var NEW_URL='https://study.inayahinabah.com/';
  var host=location.hostname||'';
  var preview=/[?&]showmoved=1\b/.test(location.search);
  if(!(/\.github\.io$/.test(host)||preview))return;
  function build(){
    if(document.getElementById('moved-notice'))return;
    var d=document.createElement('section');
    d.id='moved-notice';
    d.setAttribute('role','region');
    d.setAttribute('aria-label','We have moved to a new address');
    d.style.cssText='background:#fff4d6;color:#16233f;border-bottom:4px solid #16233f;padding:16px 18px;font:18px/1.55 "DM Sans",system-ui,sans-serif;position:relative;z-index:9999';
    d.innerHTML=
      '<h2 style="margin:0 0 6px;font:700 22px/1.3 \'Cormorant Garamond\',Georgia,serif;color:#16233f">We have moved, dear sister</h2>'+
      '<p style="margin:0 0 8px">As-salāmu ʿalaykum wa raḥmatullāhi wa barakātuh. The app now lives at a new private address, and we moved it there to keep the information private.</p>'+
      '<p style="margin:0 0 8px"><a href="'+NEW_URL+'" style="color:#16233f;font-weight:700;text-decoration:underline">Open study.inayahinabah.com</a></p>'+
      '<ol style="margin:0 0 8px;padding-left:24px">'+
        '<li>Tap the link above to open the new address.</li>'+
        '<li>Add it to your home screen. iPhone: tap Share, then Add to Home Screen. Android: tap the ⋮ menu, then Install app.</li>'+
        '<li>Remove the old icon: press and hold it, then choose Remove.</li>'+
      '</ol>'+
      '<p style="margin:0 0 10px">Your saved progress stays in this old copy, so you can keep both until you are ready. This old address may stop working later.</p>'+
      '<button type="button" id="moved-close" style="min-height:44px;min-width:44px;padding:8px 18px;font-weight:700;font-size:18px;font-family:inherit;background:#16233f;color:#ffffff;border:2px solid #16233f;border-radius:8px;cursor:pointer">Hide this for now</button>';
    document.body.insertBefore(d,document.body.firstChild);
    document.getElementById('moved-close').addEventListener('click',function(){d.remove();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
