const F=(n,w)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(n)+'?width='+w;
const cities=[
 {id:'KEN',name:'Nairobi',country:'Kenia',coord:'1,3° S · 36,8° E',file:'Buffalo Nairobi Skyline Savannah Kenya May19 R1600769.jpg',credit:'Tagooty',lic:'CC (licencja na stronie pliku)',
  text:'Stolica Kenii leży na wysokości ok. 1800 m n.p.m. Tuż obok wieżowców rozciąga się Park Narodowy Nairobi, gdzie żyją żyrafy, bawoły i lwy.'},
 {id:'EGY',name:'Kair',country:'Egipt',coord:'30,0° N · 31,2° E',file:'Cairo Nile River.jpg',credit:'Jawed',lic:'CC BY-SA',
  text:'Największe miasto Egiptu leży nad Nilem, tuż przy początku jego delty. Niedaleko, w Gizie, stoją słynne piramidy.'},
 {id:'BRA',name:'Rio de Janeiro',country:'Brazylia',coord:'22,9° S · 43,2° W',file:'Rio de Janeiro, Brazil -08.jpg',credit:'Wilfredor',lic:'CC0',
  text:'Miasto wciśnięte między ocean a granitowe góry. Wznoszą się nad nim Pão de Açúcar i Corcovado z posągiem Chrystusa Odkupiciela.'},
 {id:'USA',name:'Nowy Jork',country:'USA',coord:'40,7° N · 74,0° W',file:'Midtown Manhattan from Weehawken September 2021 HDR.jpg',credit:'King of Hearts',lic:'CC BY-SA 4.0',
  text:'Manhattan to wyspa pełna drapaczy chmur, położona u ujścia rzeki Hudson do Atlantyku.'}
];
const grid=document.getElementById('cityGrid'),dlg=document.getElementById('cityDialog');
if(grid&&dlg){
  grid.innerHTML=cities.map((c,i)=>'<button type="button" class="city-card" data-i="'+i+'"><span class="city-ph"><img src="'+F(c.file,900)+'" alt="'+c.name+', '+c.country+'" loading="lazy" decoding="async"></span><span class="city-shade"></span><span class="city-meta"><small>'+c.country+'</small><strong>'+c.name+'</strong><em>'+c.coord+'</em></span><span class="city-go">Zobacz zdjęcie</span></button>').join('');
  let cur=0;const $=id=>document.getElementById(id);
  const open=i=>{
    const c=cities[cur=i];
    $('cityPhoto').src=F(c.file,1800);$('cityPhoto').alt=c.name+', '+c.country;
    $('cityCredit').innerHTML='Fot.: '+c.credit+' · '+c.lic+' · <a href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(c.file.replace(/ /g,'_'))+'" target="_blank" rel="noopener">Wikimedia Commons</a>';
    $('cityCountry').textContent=c.country;$('cityName').textContent=c.name;$('cityCoord').textContent=c.coord;$('cityText').textContent=c.text;
    dlg.showModal();
  };
  grid.addEventListener('click',e=>{const b=e.target.closest('.city-card');if(b)open(+b.dataset.i)});
  $('cityClose').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  $('cityFly').addEventListener('click',()=>{
    dlg.close();scrollTo({top:0,behavior:'smooth'});
    setTimeout(()=>document.querySelector('[data-destination="'+cities[cur].id+'"]')?.click(),650);
  });
}
