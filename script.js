// Hover/focus state for elements that carry a style-hover / style-focus attribute.
document.querySelectorAll('[style-hover]').forEach(function (el) {
  var base = el.getAttribute('style') || '';
  var hover = base + ';' + el.getAttribute('style-hover');
  el.addEventListener('mouseenter', function () { el.style.cssText = hover; });
  el.addEventListener('mouseleave', function () { el.style.cssText = base; });
});

document.querySelectorAll('[style-focus]').forEach(function (el) {
  var base = el.getAttribute('style') || '';
  var focus = base + ';' + el.getAttribute('style-focus');
  el.addEventListener('focus', function () { el.style.cssText = focus; });
  el.addEventListener('blur', function () { el.style.cssText = base; });
});

// Scroll/load-in reveal: elements marked data-reveal fade in on their own;
// direct children of a data-reveal-group cascade in with a staggered delay.
document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
  Array.from(group.children).forEach(function (child, i) {
    child.style.transitionDelay = (i * 0.08) + 's';
  });
});

var revealTargets = document.querySelectorAll('[data-reveal], [data-reveal-group] > *');
if ('IntersectionObserver' in window) {
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach(function (el) { revealObserver.observe(el); });
} else {
  revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
}

// Contact form: shows a confirmation message instead of actually sending
// until a real form backend (Formspree / Netlify Forms) is wired up.
var form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = document.getElementById('sent-msg');
    if (msg) msg.style.display = 'block';
    form.reset();
  });
}

// Layered parallax hero graphic
(function(){
  var STAR_IN="data:image/webp;base64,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", STAR_OUT="data:image/webp;base64,UklGRrQWAABXRUJQVlA4WAoAAAAQAAAAVAAATgAAQUxQSNQHAAABz8agbSRH7+w/f9C9EIiIXHyQ8+Rcyj4OyWWwzVAOK8E4Vi7SuM5V/kkwbNs2Uvy0dYrbf+H/NojofxRoG0tShbYkkpXkFFmVALvPHt2Y06Y0EGHBBIDkAFAX8g9sa9t2WJL0vt/3/xFLmVnILFe1u8e2bdu27QOYvTkC7dq2sdu2mc6szLVWRPz/922ko9cBRMQEYPfa3XRM3hNvup6cPPLaRz4H5KTB81778Y/3KGwLAQYeHC/6Rv/FH+pQpQ2kAiee8Yx4YIR+i+NHv38GBHlAJAR8/Fuf/cnQAn4EcvhFX3mmFkoeBAmJ4LOe97je63lgEDxr0MHhZ3zu7YEAuG8Uikv58becOHLPDNqwcM9gJuLQ6z84JYr9d7BgdyoPNq74/DoPjsy3W3DVqTc/Zhbm+0Q4EgdXzGG8+sSnooUUXjcyFp0ydC8+xaDcF6ELL7Us06PpL83QDw7EL1a7yBRYaoyE+d6cknD8TGo2ee/sWwUtJLBxr3pASeaMc6RwT2Qo2MmjDI3rb3xMO0hcGVGZkUDs9vtobFcEBWCfnsU5Wn6tircAEPxqrRRnEOTYnTklCLtxqipgOeUQdLp85PMlgi0gfPhHjjBmMkTTauZSywBFCZBOBs51+oNQdlIMH5xzop3K9bMbRShi6BZd2bz4Ice9IxpCCEpKTHOqjhA7Jdh9LSNa6r54plfQGODAOFej2SlzgkEgFm0mxE5ENtX6eVdYIFtBCnDJZlGrUwuGAdnviKpI0DL4qUEliZ0ysujNvlANLQEEd19uooIEwrWyNT8qSRHh5aGzUxqMBYssw1dcoU6ire46taHoeEkv1GGDmaLshbIXLuqzcAZ2tQRGL9HSIK0hrp4trY6kiGd3K9lMHR8Xh+cKNGUHVHqM9TMehRJkWwigPjqaagRClQh2Q+zG2eHt40Yzg2qvH7uD6ccrgxNtdcBvPq6WRQQQggGx7HzzipWopQpjoR3p5/c8CiDas209W5XIcGx1UwAZqJQU9Yzaht1FcbSZAG6a6jJQyS1wAvAMZgaAoNVTGQHCFoGiTKfPh8Kwa4dpIlUBtcO2YiBaTVG/56JCDeq72WriABFw6M8WqGyVCCnFySTq5B6cThEzrPyjC22bhhBuDEURRLB3khgP/vPfrku7GFQ0aDybmeHcE5gtxB8vwSnCNmkIjGHxESGIEnuXwN7Vvy8VEKG0hiAEUv/ovxTHfv//95uVZ7jD2yJCgLDN03D4vjghS0t3VHU2R1tJugTEN78Y2cF9gSVad3Pt/iQGb4nAJeOKz168NDbBPhssFXGuuWHZQYAtUEpkePo7DldZDL5PcPNOVQcu3OPB3Q9MwEKg73iP1DlGGvbXAUveJA9htLI8MtWDAkr3h37mqRW1RCMG36+cQUuxnjo1vrATAiCyf4SYx9d85vQqQ3AzwAnfB7h5dgeYgSOvfMZhqRkV3B+hBM3H3v0iJqpHMuQAOLgP5pJdoYR4He2mn/95RUhS9kZoIcLLL7t8WBnpwQu4aRbCd+eEg+YQuAd31BC7/fv/GCeKgHuBk83ZZx2tGhGGHihWJFdXJ9x3MroLDOLZTU0ytEGdi+r/fykBIchdkEDjfsVTZ5vaggzYoWrSxsGQjRBu4wKnQRySEOjuoOSE7An5zU9gNhA7OyjSHHlks0Yau1XPUjHqb0ZIdkpApgNwAEYxY1MAgAVXyQiVoWHNePETLwoAuAsHHvuoYlSbZSMa0zRWA1hAkOh0gjDAcgNPCIma6MgiyGYpDF2aunnUS4/ntBsLp0+s50KAIoWZIcuRh4SsrlK5ZwEMgsDAnNAYQw4VUm0bRWOGqjNKXttwNPXQR0Xbxj17+dCpw+qFSo1UL8sD1WrdbWhTiAjmeSQiDs+Vc4BRQKI1GIdhNRqvC4YSINZsVM0QR5/0/HILHY/78KPyetVByOawbnOkCTIaLp9fX1ueuqM3hofsyERAwV+OvG8dnZZDvTJCQ5210pwbSdBkU+Nvf/ScQOTk8153+PwRQ9Ds2dbnx/eNFjYXNtaGFZtO+JFJRE6ZLhlSrN5y12iluyGVxn5HtVv2p2YkzMzoICYO57trX/roS85KfNvjz0yl5eirqxsra2vri2uLI8PWWJiW5S3jmbHGEllS9rHMF93c1KjrnB07Bw2hE3tBOFrrBFXURWkWKxhAh3lWgnAXgGSIaeFETDSRpFYR91X9rC4eGjqNTse2BAjHjg4ABKmgCWDMyGIEQSGCLUxPV4BB3DteXu9HXODihl1ziwOAbwMQEBBbHeZ0bM9tJW0c2xRJliNTLv4wM6NC0NFC7uTY/RbG1Uf0QStKjnLGL/rOADge1EKX8bEziSq5ajKr73WqYHjQ09nIw8cwg4iXq2tI5g8+UJr5J4TcMDWpHp/P0QyT0FN+6NEa7qkJWBthQhoQTjYcNq4pny8y4JMAxPwjc6UURbGxbpiQDGnusDfZndVV5hOCVJu+yJ3ScHx3xsSUvPboXoY1YTif8qQguXF21km3NIRPClBtcbbMrrp2PmNyEotz0SzbXUPziUHQDgmy250+QeDI52/naIT73CcI6BuLYajVvBsmqfs1ivHqomOiEn+9daNZuJeTBX79AxwvDCcMpf7fKN9gPlkA/9fCxu2YtMQ9t+WbfdIAzc3DBzCBb7s5wyfPHd8ztBZWUDggug4AALA3AJ0BKlUATwA+GQiDQSEF37dgBABhLYAVJagqT7tfpn4+exjTn6j96fx+3gg0PaZ+u+6D5pf4f1AeYB+ov999ZH++9QH9a/2vqA/nn9y/cD3tvQB/Z/UA/o/+D9Y/1AP6p6gH7AerN/vf3B+A/+w/7f9wfgV/Zv/+ewB/5/UA4QD+V/hn32/2P8hPN3v2+Jfav1HMe/S9fr/qf7L5t/5bwB91v9j6gX47/MP8R5u3r/+W7XjLP67/t/UC9a/nX+3/u3h66gXrF9O9gD+Sfzb/d+pP9V8Ab5z/XP1p+AD+U/0P/i/2D/FfB/+x/8T+7/vB/t/Yj+Y/1b/h/3b/K/IJ/Jf6H/t/7l/kv/j/pfl99Z/7D+xp+ov6b/v+z3+fRE2b4tN5V1t5BrLWx1oIB38Jw1WFXd/QXDrhJqocJxVKFSPnH9jdlZbDlgFfL+KrMEHAejuwmsH37rxV1xxJfeIorzEGYtLULrYn5RpCnbGbM7ddmPAtPSociJd7CxahCexVsuXit/8SSnX+Sc320LnAfJ+mOqQdCCj39iPJ6r//FLM9x03dAgOEEANBFr1ArKKJ3879rBh0D3tuwf1JlcviuT+c/AAA/v7QaI7sZdqa+NlNfMX17KhfcbvGV6Vi/j6MAMQ1uxUDR7YGw7cEdjfTVpyfx4GbgEofz5rusAWF7wIeU0CEtBBZ82Had4C/AM/yxJsZa9LERDZEDLwclNkC4bDVpeGWjeBGvcUnO8j6upBTwJEc2C4qblXv1Btk0JhD5zCIVGBqGyysFjF3h5MNBcI0kCpWA7Un4UqemMwzjb0BUoffA9n4GUKt0drqkuAFW2GYzun3mUusTW0gvcCGfV0mj9BeB2jwMX4zv6M0ezumI7jyh0+zb8gu4y/vuev736ixHXSPAJxTzjLNfp3imgpWW7HFAJG1zvThU3w5OV+xkzMxF0wuwPlRuj2xJmAAvAUQfMIj2bCktQl/Zli3FK/EbtJnbseQWYmYB2Ji37YrDBsdbdI2xgKpf6AwimQErxqBmMgH2rhWnviS4ILYWxTWe6BCqw+Utt/PLL5F+PFjYyD45pHZCPsbS4Zb34uN8eekNlyTz5Fw96YCmAUf7rD81d/hIMTJnvKae/uLZ4q6WpULMXO9VbaCx4pIGyd2hgssfNk1q2F/DsuAxLPDMjF4f0F0bk+uyr3dhCWRZqZ7zh1HIqidg4EdWtGzfQgv6nCPgbAnl95V/kVldKyRL5De76N5tnTW3pNtvsP/SRvWD+bd6rFnnsePjbndwxVV7QAoMStmLht1SIb9xvNiZMg2RQkueHYgUWlyPRFo3/EIl5HqWdp9X12FWFVKTbJLHPPoIwKdH+RlEeO79q7jaxBsVXtKcE5zDIstkIQyitdnQp+ZQZqoXapm7c1/NLE3DBz+7oN1cH7fPpPVX2wLFh3MChKTOaQ2x/moVQPwGyTqcDU8130QGwuvb+a4ezgT4Z2KLeQYCjpWraBs360UH+49YCevzqLengu2nJ+ObcrJF85LzPTky4EGUJy3eBRihFl/5fb59Ap8hPKMVlU8Emr+NlSSRfFuFWSDLTskZBjfDdUnUf5piKSSCkeo2wnaFT3176eJsvt2a8wyEREntrd4jylDDDzLT3DurNlDi5J1WjRTl2yubIHdZQO6NW+KE04fjWz4VHuMkf3XgKtvFaUiDuRle/tGoHzn7TjvoPP6ETNkrtjA8T3POli5R66bdj8vHoT1XGHp135CXsCNx+mgvI+XqGOdF67d542mMm2TwYuPBL4SWbY4pjmL7QKn9d/KY38h4RnCZTr14H0+hFHMguVjI3SEgUgBY28XyjeQ5EtYUf3FTO47F4Mb1MmKEDteTCKHS6tsKLqzi/6yIJW30pEyln9u+O78o4DUEZs1ofBHo8yIIZoYXteJaVFov00V58PabvgHx+DPa0nhYKnyHd5y9XfqL6nJniQqGe0c8Im765iCdf5led1Nkdz5wbzr6r4m7to0lW8nCN/tPCmPkCQ0JNDMjIVk9MAKgzTRGWAt4RVTf0TjC1MGiWr/qYjQPgbUYQtl73d+e1biiujiR+U60skMj5VdnGoS9GiZWlyrrqMuOspkoMvCLYOOFeKdusQDof/oZNf/6AdOutknbO2NdN/MfFXalxtGi9zmqSmr2Ws0G2ARSUxasXaXgGNvemf2hKaUe6hKIT2D+wKpJcmiDoWrG9Lc/t4SLgp32cy5ooF5Xq8dez5WMsWh1Vv/9bv59jYrUJb1IdLgQF550LOG49UrvyncLS9Yox6mg4MCT9dPxLqB58SRqVIcVDTHFL5kGh9E8ZUo/vviHuPgyPgNqit3Rvr5iTv5MirTUmpz/ycgxa07syUEyUAQsfRxLMpZlnpQiAda3bbRgC0QtRbiwAJQvo/XC5HUq/6L1dyxAbZiHjQymX4SDr1vGWOymTanHLNt3iHqfUW+RDNWC2B59VjPalwP1SSOBPkjYlcExhJ1FlAfyg8OUR30Ae9LeLCISC8Im53ZS2361KcbBa4Fv/YxPTa2GGU9lv15ufZGPX8FdkqW4z6c3Fzg6nd/vETUjDBPKhfSeCSvp1TmH+hVkbE8+ooh385S7j0T3t0Rpth9FRgIk+dkq9ZiKA3h8c9VP7vIc6Ro6yz9v4o1nr7cLn1SXGt1wstR0Z0M+pAbE0wwxieZQlxJNm84nJJY91DLlZg9oD9HRrucz+WTSbJyE4cp9FX3ZnuMVWgwarj89aeco3LclNI1OR7MauchngOkwU3gtlfhjCe9yM9WuN4RMnQHPe1ceptp7/ayJ+atls0BUjSy9XAg/svaYNiGrfc4EjB+X5rvc6WgvkgEFYopeic6DE23KvC+dvpteNqNZD+0dh4QkaUAgypKRCygMNdJH/l6qVcOSMOOKTBGdqAqp6JMrvrbUPsG7NnhAMVkkFWqzXwQAaUDeE3mm0IqD3e97Bh35H4JtzU/Hk9uMoUdPuL4x3JN2uS2zlsg/HiNOVjN2zI5eRTPs0yC9pykQVLltpzrBtd2ByQ/rlBIkcmuvta2cf0nv8eqG0AGvtR9HPZm+vqmRLiMmdaYKVjOtKcz9OnTLFDoybJBYXyNdZ4FQqmfMa5XpsiJZ+hvxTBwrmWkOiNNwCn+G1muybeEl0VNTiq5txzJqzxKuR1wW9CO0qjOmztdMURDtwOhBu6xIC+Qves/VLZ+hvDqH0lplMBox43ZWjqv0zmOTXAJWxlCUpfEjc5g9QDtsrhteoSjkjwGCquBLESipl2/R0v+Iv6rsLg/aCt0JE8KM3AOHNI9E8mlrFF23DMisCsRBo2+w5gAihon9aqHu4UAY5tilOhFPoDO+GoWfCkDO4AL2KBdKL4qB3xrodhNPUWs85PeqNzFMqXMZUNrFMMGpPa9Ajr2ESkNv6Wj7cbh3SVPb6Mh61dkaaspdxDnvnRkVtSGaMoqwXBSP56jniKFzv1oAO097oinLHA8/zL/w1i074rfghk/enQ6mdq33m+dWdSpLj9EVZEt6fGvnrkQFmPn55KtTD8virn/F4z3aG4OROLHPTHtSO4ruHxT4FvjGpETO/UJn6efN0hPWfzeDBfVbe+6S0k1CJQ25aZ2J43Eb1119fP0DVbZNUMBfXHYZLaVttz7Yfkccdhb6yxjcXNQTDva53tAnsK1Uqc0gZ0PsoumP0I4PrmZSvh7us4gN8SUrIQiZgELrqdGYbzO9obUBb4jKmz3vP1LXqiTxEhnFQcML0c2pum/QuiTr3aSqBdxoY7oVPnFp0rJS8f2VBNVL91d7mmDsttdRi8RD01lfZvYPpI5oq7uYr8jlHgwNyTySvntKTDJADfOj4KpNHNbGhnkHJSvOSwBN2jzFNmqireOdLhjk6H39bppKpGR+kqu+kJmqqW+tPSg4FebalXqyRk7ihoZL+/LBdAOFSS+VkwGB1ATCOY0khf4C1KP2vq1VbM+MztOX744fdCOaWELK1J8tAqZf+TDVq9xOVcvz/5GUI1/Ss3zZPghvx7prJTs9g+L8bwyRuSYMCi6xBMjt7CHXYjPCI86xFSBfKj8/cDJOP3ls5aQLBNiuGXAqFFDhMox6M8PqujTAMsKSt2q7grXp5aU34D1+AY009lYB69XqXY2TGIAnzC/ZYF3J8FE1WGD1RGJc25k/3XlSux6pFawpgOFPw3E+ByHz4eSTW+4bOsoQEa6iVZELPplFpDm/iaQbkvmR5gFBz5ptphek3hGqV6iuMeNWzUSEPPoKoKmmwMcM+GlKVFaPfOlP/0EoAypsDi1oZpuslgcg6+s3HQF4EKp/SKPKKRWLayq2aiuqw7eqTpwC/K+wrCvA3pTBHXnN34L7yntGLC5Drul1E1w8/LmrLltFwGlUP/BZV0SJGiDywEqgFACvbaHRtsT7ITeANUzD7OZIcoNwJ81EXGE8gt7bG3p6CCYGA9TYI3HzRoZHtPnTCzZMnn85LF5/dguCn7DBZLJxwL45l+czTWQSLCvCMOjv87hdBZf1lk7kGBJAopklsb9oRB7imjPgjGUTgC8H15MrIzgPu0W4/Pmu9Jf4iOnCcN4Cif7a0ZOhecZnFOVXVfdLlpyYwqHfn75h7Z0ExhF4zsaMCBscS68xj5d3if0lpRNFVCQBq/5B2AxGXVvnfMzufBwIpbwW/yQN+4zR3G5UI6+mrXYExihNMZMKPmX7ZIDZiAdhDDh7QolGEwShkMFCZjvxYad1V3XkDDViyw8qmnzo2vSAgdiSc2Bt0MmVNSmyKxE7BEW9F44zKMONQX98l914W49PbWhxMp6k6I5BRvsAeMjVdHKayjKAk04uwx67x40+h+DW1lluGEbyhhtNiUXPLefUCqEueZuLkK/X6uqrVphgSHWilYoBH9G5mPqGWXfevqV+Opp+sDW8QCNj4hc08cqRgiZI3+MNN+2LB50yZ+oLUS4payKeT9z4DYrKBj3WN8HzRDmNcgpVzRIAUqk+ZAlgI0qX6tQuH07QnsSLQx5I7sZVhLzjkCIkAagxAAj6kuwAAAA";
  var sl=document.getElementById('starlayer');
  var seeds=[[36,22],[58,18],[30,38],[64,40],[44,30],[52,52],[38,60],[60,58],
             [26,50],[68,30],[48,14],[34,46],[56,64],[42,44],[70,48],[24,34],[50,26],[62,50]];
  seeds.forEach(function(p,i){
    var st=document.createElement('div');st.className='st';
    var out=(i%3===0); var sz=out?1.8:(2.4+Math.random()*1.6);
    st.style.left=p[0]+'%';st.style.top=p[1]+'%';st.style.width=sz+'%';
    st.style.setProperty('--dur',(1.2+Math.random()*1.8)+'s');
    st.style.setProperty('--del',(Math.random()*2)+'s');
    st.style.animation='twk var(--dur) ease-in-out var(--del) infinite alternate';
    var im=document.createElement('img');im.src=out?STAR_OUT:STAR_IN;st.appendChild(im);
    sl.appendChild(st);
  });
  var kf=document.createElement('style');
  kf.textContent='@keyframes twk{0%{opacity:.2;transform:scale(.5) rotate(0deg);}100%{opacity:1;transform:scale(1.25) rotate(40deg);}}';
  document.head.appendChild(kf);

  var layers=[].slice.call(document.querySelectorAll('.layer'));
  function getScroll(){return window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0;}
  function update(){
    var y=getScroll();
    for(var i=0;i<layers.length;i++){
      var sp=parseFloat(layers[i].getAttribute('data-sp'))||0;
      layers[i].style.transform='translate3d(0,'+(-y*sp/100)+'px,0)';
    }
  }
  update();
  window.addEventListener('scroll',update,{passive:true});
  document.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update,{passive:true});
})();

// Hamburger menu (mobile)
var navToggle = document.getElementById('nav-toggle');
var mobileMenu = document.getElementById('mobile-menu');
if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', function () {
    var open = mobileMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}
