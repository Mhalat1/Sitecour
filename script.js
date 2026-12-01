(function(){
  var g=document.getElementById('grid'),s='';
  for(var i=0;i<=400;i+=40) s+='<line x1="'+i+'" y1="0" x2="'+i+'" y2="280"/>';
  for(var j=0;j<=280;j+=40) s+='<line x1="0" y1="'+j+'" x2="400" y2="'+j+'"/>';
  g.innerHTML=s;
  var A=document.getElementById('a'),B=document.getElementById('b'),C=document.getElementById('curve'),E=document.getElementById('eq');
  function fmt(n){return n.toFixed(1).replace('.',',')}
  function draw(){
    var a=+A.value,b=+B.value,d='';
    for(var px=0;px<=400;px+=4){
      var x=(px-200)/40,y=a*x*x+b*x;
      d+=(px?'L':'M')+px+' '+(140-y*40);
    }
    C.setAttribute('d',d);
    E.textContent='y = '+fmt(a)+'x² '+(b<0?'− ':'+ ')+fmt(Math.abs(b))+'x';
  }
  A.addEventListener('input',draw);B.addEventListener('input',draw);draw();
})();
