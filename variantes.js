// Pistas y variantes numéricas de los otros temas. Se carga después de extra.js.
// Mismo formato que GEN en extra.js: r = reemplazos del enunciado, ok = respuesta, bad = distractores, x = solución.
Object.assign(HINT, {
  ec3q2:["1 / [1 − c × (1 − t)]"],
  ec5q2:["F = S × (1 + tasa de la moneda de arriba) / (1 + tasa de la base)"],
  cf2q1:["Inventario + cobro − pago"],
  cf3q1:["Trae cada flujo a hoy y resta la inversión.","CF0 = −inversión, C01 = flujo, F01 = 2. Luego NPV, I = tasa, CPT"],
  cf4q1:["Peso del patrimonio × su costo + peso de la deuda × su costo × (1 − impuesto)"],
  fs3q1:["Utilidad + depreciación − aumento por cobrar + aumento por pagar"],
  fs7q1:["Margen × rotación × apalancamiento"],
  eq2q2:["Precio × (1 − margen inicial) / (1 − margen de mantenimiento)"],
  eq3q1:["R<sub>f</sub> + β × (R<sub>m</sub> − R<sub>f</sub>)"],
  eq5q2:["payout / (r − g)"],
  fi2q2:["Trae cada cupón y el principal a hoy.","N = años, I/Y = rendimiento, PMT = cupón, FV = 100, CPT PV"],
  fi4q1:["(1 + S<sub>2</sub>)² / (1 + S<sub>1</sub>) − 1"],
  fi5q1:["−duración × cambio en la tasa. 100 puntos básicos = 1%"],
  fi5q2:["−duración × Δy + ½ × convexidad × Δy², con Δy en decimal"],
  fi6q1:["Probabilidad de default × (1 − recuperación)"],
  de1q1:["max(0, precio − strike) − prima"],
  de4q2:["p = c + X / (1 + r) − S"],
  pm1q1:["(retorno − tasa libre) / desviación"],
  pm1q2:["correlación × σ de la acción / σ del mercado"]
});
const both = s => [s, s];
Object.assign(GEN, {
ec3q2:{base:[.9,20],rnd:()=>[rg(.6,.95,.05),rg(10,35,5)],f:([c,t])=>{const v=1/(1-c*(1-t/100)),w=1/(1-c*t/100);return{r:{"0.90":c.toFixed(2),"20%":t+"%"},ok:v.toFixed(2),bad:[w.toFixed(2),(1/(1-c)).toFixed(2)],x:both(`1 / [1 − ${c.toFixed(2)} × (1 − ${t/100})] = ${v.toFixed(2)}`)}}},
cf2q1:{base:[50,40,30],rnd:()=>[rg(50,90,5),rg(20,45,5),rg(15,50,5)],f:([i,s,p])=>{const D=n=>[`${n} days`,`${n} días`],v=i+s-p;return{r:{"50 ":i+" ","40 ":s+" ","30 ":p+" "},ok:D(v),bad:[D(Math.abs(i-s-p)),D(i+s+p)],x:[`${i} + ${s} − ${p} = ${v} days. Payables are subtracted because suppliers finance those days.`,`${i} + ${s} − ${p} = ${v} días. Los de pago se restan porque los proveedores financian esos días.`]}}},
cf3q1:{base:[600,10],rnd:()=>[rg(600,720,10),rg(5,10)],f:([f,r])=>{const k=1+r/100,v=f/k+f/k/k-1000;return{r:{"$600":"$"+f,"10%":r+"%"},ok:usd(v),bad:[usd(2*f-1000),usd(2*f/k-1000)],x:both(`${f} / ${k.toFixed(2)} + ${f} / ${k.toFixed(2)}² − 1,000 = ${n0(v)}`)}}},
cf4q1:{base:[60,12,6,25],rnd:()=>[rg(50,75,5),rg(9,15),rg(4,8),rg(20,35,5)],f:([w,e,d,t])=>{const D=100-w,v=(w*e+D*d*(1-t/100))/100,z=(w*e+D*d)/100;return{r:{"60%":w+"%","12%":e+"%","40%":D+"%","6%":d+"%","25%":t+"%"},ok:pc(v),bad:[pc(z),pc(z*(1-t/100))],x:both(`${w/100} × ${e} + ${D/100} × ${d} × ${(1-t/100).toFixed(2)} = ${pc(v)}`)}}},
fs3q1:{base:[200,50,30,10],rnd:()=>[rg(150,500,10),rg(30,90,10),rg(20,70,10),rg(10,60,5)],f:([n,d,r,p])=>({r:{"$200":"$"+n,"$50":"$"+d,"$30":"$"+r,"$10":"$"+p},ok:"$"+(n+d-r+p),bad:["$"+(n+d-r-p),"$"+(n+d+r+p)],x:both(`${n} + ${d} − ${r} + ${p} = ${n+d-r+p}`)})},
fs7q1:{base:[10,1.2,2],rnd:()=>[rg(4,14),rg(.6,1.8,.1),rg(1.5,3.2,.1)],f:([m,t,l])=>({r:{"10%":m+"%","1.2":t.toFixed(1),"2.0":l.toFixed(1)},ok:pc(m*t*l),bad:[pc(m*t),pc(m*l)],x:both(`${m}% × ${t.toFixed(1)} × ${l.toFixed(1)} = ${pc(m*t*l)}`)})},
eq2q2:{base:[40,50,25],rnd:()=>[rg(30,90,5),rg(40,60,5),rg(20,35,5)],f:([p,i,m])=>{const v=p*(1-i/100)/(1-m/100);return{r:{"$40":"$"+p,"50%":i+"%","25%":m+"%"},ok:"$"+v.toFixed(2),bad:["$"+(p*(1-i/100)).toFixed(2),"$"+(p*(1-m/100)).toFixed(2)],x:both(`${p} × (1 − ${i/100}) / (1 − ${m/100}) = ${v.toFixed(2)}`)}}},
eq3q1:{base:[3,8,1.2],rnd:()=>[rg(2,5),rg(7,12),rg(.6,1.8,.1)],f:([f,m,b])=>{const v=pc(f+b*(m-f));return{r:{"3%":f+"%","8%":m+"%","1.2":b.toFixed(1)},ok:v,bad:[pc(b*m),pc(f+b*m)],x:[`${f} + ${b} × (${m} − ${f}) = ${v}. Beta multiplies the premium, not the market return.`,`${f} + ${b} × (${m} − ${f}) = ${v}. Beta multiplica la prima, no el retorno del mercado.`]}}},
eq5q2:{base:[40,10,5],rnd:()=>[rg(30,70,5),rg(9,13),rg(3,6)],f:([p,r,g])=>{const v=p/(r-g);return{r:{"40%":p+"%","10%":r+"%","5%":g+"%"},ok:v.toFixed(1),bad:[(v*(1+g/100)).toFixed(1),((100-p)/(r-g)).toFixed(1)],x:both(`${p/100} / (${r/100} − ${g/100}) = ${v.toFixed(1)}`)}}},
fi4q1:{base:[3,4],rnd:()=>{const a=rg(2,5,.5);return[a,a+rg(.5,2,.5)]},f:([a,b])=>{const v=((1+b/100)**2/(1+a/100)-1)*100;return{r:{"3%":a+"%","4%":b+"%"},ok:pc(v,2),bad:[pc((a+b)/2,2),pc(b,2)],x:both(`${(1+b/100).toFixed(3)}² / ${(1+a/100).toFixed(3)} − 1 = ${pc(v,2)}`)}}},
fi5q1:{base:[7,50],rnd:()=>[rg(3,15),rg(25,150,25)],f:([d,b])=>{const v=pc(-d*b/100,2);return{r:{" 7":" "+d,"50 ":b+" "},ok:v,bad:[pc(-d*2,2),"+"+pc(d*b/100,2)],x:[`−${d} × ${b/100}% = ${v}. If the yield rises, the price falls.`,`−${d} × ${b/100}% = ${v}. Si la tasa sube, el precio baja.`]}}},
fi5q2:{base:[7,60,100],rnd:()=>{const d=rg(4,14);return[d,rg(d*d+5,d*d+60,5),rg(100,200,50)]},f:([d,c,b])=>{const y=b/1e4,a=-d*y*100,e=.5*c*y*y*100;return{r:{" 7":" "+d," 60":" "+c,"100 ":b+" "},ok:pc(a+e,2),bad:[pc(a,2),pc(a-e,2)],x:[`${pc(a,2)} + ${pc(e,2)} = ${pc(a+e,2)}. Convexity adds, whether rates rise or fall.`,`${pc(a,2)} + ${pc(e,2)} = ${pc(a+e,2)}. La convexidad suma, suban o bajen las tasas.`]}}},
fi6q1:{base:[2,40],rnd:()=>[rg(1,8,.5),rg(20,70,5)],f:([p,r])=>{const v=pc(p*(1-r/100),2);return{r:{"2%":p+"%","40%":r+"%"},ok:v,bad:[pc(p*r/100,2),pc(p,2)],x:[`${p}% × (1 − ${r/100}) = ${v}. Multiply by what is lost, not by what is recovered.`,`${p}% × (1 − ${r/100}) = ${v}. Multiplica por lo que se pierde, no por lo que se recupera.`]}}},
de1q1:{base:[3,50,58],rnd:()=>{const k=rg(30,90,5),p=rg(2,5);return[p,k,k+p+rg(1,9)]},f:([p,k,s])=>({r:{"$3":"$"+p,"$50":"$"+k,"$58":"$"+s},ok:"$"+(s-k-p),bad:["$"+(s-k),"$"+(s-k+p)],x:[`max(0, ${s} − ${k}) − ${p} = $${s-k-p}. $${s-k} is the payoff, before the premium.`,`max(0, ${s} − ${k}) − ${p} = $${s-k-p}. $${s-k} es el pago, antes de restar la prima.`]})},
de4q2:{base:[50,6,52,4],rnd:()=>{const k=rg(40,90,5);return[k,rg(8,12),k+rg(0,4),rg(2,6)]},f:([k,c,s,r])=>{const P=k/(1+r/100),v=c+P-s;return{r:{"$50":"$"+k,"$6":"$"+c,"$52":"$"+s,"4%":r+"%"},ok:"$"+v.toFixed(2),bad:["$"+(c+k-s).toFixed(2),"$"+(c-P+s).toFixed(2)],x:both(`${c} + ${P.toFixed(2)} − ${s} = ${v.toFixed(2)}`)}}},
pm1q1:{base:[10,14,3],rnd:()=>[rg(7,15),rg(9,24),rg(2,5)],f:([a,s,r])=>({r:{"10%":a+"%","14%":s+"%","3%":r+"%"},ok:((a-r)/s).toFixed(2),bad:[(a/s).toFixed(2),(r/s).toFixed(2)],x:both(`(${a} − ${r}) / ${s} = ${((a-r)/s).toFixed(2)}`)})},
pm1q2:{base:[25,15,.6],rnd:()=>[rg(20,45),rg(12,20),rg(.3,.9,.1)],f:([s,m,c])=>({r:{"25%":s+"%","15%":m+"%","0.60":c.toFixed(2)},ok:(c*s/m).toFixed(2),bad:[(c*m/s).toFixed(2),(s/m).toFixed(2)],x:both(`${c.toFixed(2)} × ${s} / ${m} = ${(c*s/m).toFixed(2)}`)})}
});
