const F=(n,w)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(n)+'?width='+w;
const cities=[
 {id:'MAR',name:'Marrakesz',country:'Maroko',coord:'31,6° N · 8,0° W',file:'Jamaa el-Fnaa (7346233518).jpg',credit:'Jorge Láscar',lic:'CC BY 2.0',
  text:'Miasto u stóp Atlasu Wysokiego. Serce starej medyny bije na placu Jemaa el-Fna, wpisanym na listę dziedzictwa UNESCO.'},
 {id:'EGY',name:'Kair',country:'Egipt',coord:'30,0° N · 31,2° E',file:'Cairo Nile River.jpg',credit:'Jawed',lic:'CC BY-SA',
  text:'Największe miasto Egiptu leży nad Nilem, tuż przy początku jego delty. Niedaleko, w Gizie, stoją słynne piramidy.'},
 {id:'KEN',name:'Nairobi',country:'Kenia',coord:'1,3° S · 36,8° E',file:'Buffalo Nairobi Skyline Savannah Kenya May19 R1600769.jpg',credit:'Tagooty',lic:'licencja CC',
  text:'Stolica Kenii leży na wysokości ok. 1800 m n.p.m. Tuż obok wieżowców rozciąga się Park Narodowy Nairobi, gdzie żyją żyrafy, bawoły i lwy.'},
 {id:'PER',name:'Cusco',country:'Peru',coord:'13,5° S · 72,0° W',file:'Plaza de Armas, Cusco, Perú, 2015-07-31, DD 53-56 PAN.jpg',credit:'Diego Delso',lic:'CC BY-SA 4.0',w:[3000,3600],
  text:'Dawna stolica państwa Inków leży w Andach na wysokości ok. 3400 m n.p.m. Główny rynek, Plaza de Armas, otaczają kolonialne kościoły.'},
 {id:'BRA',name:'Rio de Janeiro',country:'Brazylia',coord:'22,9° S · 43,2° W',file:'Rio de Janeiro, Brazil -08.jpg',credit:'Wilfredor',lic:'CC0',
  text:'Miasto wciśnięte między ocean a granitowe góry. Wznoszą się nad nim Pão de Açúcar i Corcovado z posągiem Chrystusa Odkupiciela.'},
 {id:'USA',name:'Nowy Jork',country:'USA',coord:'40,7° N · 74,0° W',file:'Midtown Manhattan from Weehawken September 2021 HDR.jpg',credit:'King of Hearts',lic:'CC BY-SA 4.0',
  text:'Manhattan to wyspa pełna drapaczy chmur, położona u ujścia rzeki Hudson do Atlantyku.'}
];
const grid=document.getElementById('cityGrid'),dlg=document.getElementById('cityDialog');
if(grid&&dlg){
  const $=id=>document.getElementById(id);let cur=0;
  grid.innerHTML=cities.map((c,i)=>'<button type="button" class="city-card" data-i="'+i+'"><span class="city-ph"><img src="'+F(c.file,(c.w||[900])[0])+'" alt="'+c.name+', '+c.country+'" loading="lazy" decoding="async"></span><span class="city-shade"></span><span class="city-meta"><small>'+c.country+'</small><strong>'+c.name+'</strong><em>'+c.coord+'</em></span><span class="city-go">Zobacz zdjęcie</span></button>').join('');
  grid.querySelectorAll('img').forEach(im=>{im.addEventListener('load',()=>im.closest('.city-card').classList.add('ok'));im.addEventListener('error',()=>im.closest('.city-card').classList.add('err'));if(im.complete&&im.naturalWidth)im.closest('.city-card').classList.add('ok')});
  const photo=$('cityPhoto'),fig=photo.closest('.city-fig');
  photo.addEventListener('load',()=>fig.classList.remove('loading','err'));photo.addEventListener('error',()=>{fig.classList.remove('loading');fig.classList.add('err')});
  const show=i=>{
    const c=cities[cur=(i+cities.length)%cities.length];
    fig.classList.add('loading');fig.classList.remove('err');photo.src=F(c.file,(c.w||[0,1800])[1]);photo.alt=c.name+', '+c.country;
    $('cityCredit').innerHTML='Fot.: '+c.credit+' · '+c.lic+' · <a href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(c.file.replace(/ /g,'_'))+'" target="_blank" rel="noopener">Wikimedia Commons</a>';
    $('cityCountry').textContent=c.country;$('cityName').textContent=c.name;$('cityCoord').textContent=c.coord;$('cityText').textContent=c.text;
    $('cityNum').textContent=(cur+1)+' / '+cities.length;
  };
  grid.addEventListener('click',e=>{const b=e.target.closest('.city-card');if(b){show(+b.dataset.i);dlg.showModal()}});
  $('cityPrev').addEventListener('click',()=>show(cur-1));$('cityNext').addEventListener('click',()=>show(cur+1));
  dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){show(cur-1)}else if(e.key==='ArrowRight'){show(cur+1)}});
  $('cityClose').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  $('cityFly').addEventListener('click',()=>{
    const id=cities[cur].id;dlg.close();scrollTo({top:0,behavior:'smooth'});
    setTimeout(()=>document.querySelector('[data-destination="'+id+'"]')?.click(),650);
  });
}
