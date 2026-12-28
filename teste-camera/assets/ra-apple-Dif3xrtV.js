import{J as e,K as t,S as n,Z as r,b as i,bt as a,ct as o,d as s,i as c,jt as l,o as u,s as d,yt as f}from"./three.module-Bkm_RkHz.js";var p=function(e){return URL.createObjectURL(new Blob([e],{type:`text/javascript`}))};try{URL.revokeObjectURL(p(``))}catch{p=function(e){return`data:application/javascript;charset=UTF-8,`+encodeURI(e)}}var m=Uint8Array,h=Uint16Array,g=Uint32Array,_=new m([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),v=new m([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),y=new m([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),b=function(e,t){for(var n=new h(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new g(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return[n,i]},x=b(_,2),S=x[0],C=x[1];S[28]=258,C[258]=28;var w=b(v,0);w[0];for(var T=w[1],E=new h(32768),D=0;D<32768;++D){var O=(D&43690)>>>1|(D&21845)<<1;O=(O&52428)>>>2|(O&13107)<<2,O=(O&61680)>>>4|(O&3855)<<4,E[D]=((O&65280)>>>8|(O&255)<<8)>>>1}for(var k=(function(e,t,n){for(var r=e.length,i=0,a=new h(t);i<r;++i)++a[e[i]-1];var o=new h(t);for(i=0;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new h(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[E[d]>>>c]=l}else for(s=new h(r),i=0;i<r;++i)e[i]&&(s[i]=E[o[e[i]-1]++]>>>15-e[i]);return s}),A=new m(288),D=0;D<144;++D)A[D]=8;for(var D=144;D<256;++D)A[D]=9;for(var D=256;D<280;++D)A[D]=7;for(var D=280;D<288;++D)A[D]=8;for(var j=new m(32),D=0;D<32;++D)j[D]=5;var ee=k(A,9,0),M=k(j,5,0),te=function(e){return(e/8|0)+(e&7&&1)},N=function(e,t,n){(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length);var r=new(e instanceof h?h:e instanceof g?g:m)(n-t);return r.set(e.subarray(t,n)),r},P=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>>8},F=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>>8,e[r+2]|=n>>>16},I=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(!i)return[V,0];if(i==1){var o=new m(n[0].s+1);return o[n[0].s]=1,[o,1]}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var s=n[0],c=n[1],l=0,u=1,d=2;for(n[0]={s:-1,f:s.f+c.f,l:s,r:c};u!=i-1;)s=n[n[l].f<n[d].f?l++:d++],c=n[l!=u&&n[l].f<n[d].f?l++:d++],n[u++]={s:-1,f:s.f+c.f,l:s,r:c};for(var f=a[0].s,r=1;r<i;++r)a[r].s>f&&(f=a[r].s);var p=new h(f+1),g=L(n[u-1],p,0);if(g>t){var r=0,_=0,v=g-t,y=1<<v;for(a.sort(function(e,t){return p[t.s]-p[e.s]||e.f-t.f});r<i;++r){var b=a[r].s;if(p[b]>t)_+=y-(1<<g-p[b]),p[b]=t;else break}for(_>>>=v;_>0;){var x=a[r].s;p[x]<t?_-=1<<t-p[x]++-1:++r}for(;r>=0&&_;--r){var S=a[r].s;p[S]==t&&(--p[S],++_)}g=t}return[new m(p),g]},L=function(e,t,n){return e.s==-1?Math.max(L(e.l,t,n+1),L(e.r,t,n+1)):t[e.s]=n},R=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new h(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return[n.subarray(0,r),t]},z=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},ne=function(e,t,n){var r=n.length,i=te(t+2);e[i]=r&255,e[i+1]=r>>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},B=function(e,t,n,r,i,a,o,s,c,l,u){P(t,u++,n),++i[256];for(var d=I(i,15),f=d[0],p=d[1],m=I(a,15),g=m[0],b=m[1],x=R(f),S=x[0],C=x[1],w=R(g),T=w[0],E=w[1],D=new h(19),O=0;O<S.length;++O)D[S[O]&31]++;for(var O=0;O<T.length;++O)D[T[O]&31]++;for(var te=I(D,7),N=te[0],L=te[1],B=19;B>4&&!N[y[B-1]];--B);var re=l+5<<3,V=z(i,A)+z(a,j)+o,H=z(i,f)+z(a,g)+o+14+3*B+z(D,N)+(2*D[16]+3*D[17]+7*D[18]);if(re<=V&&re<=H)return ne(t,u,e.subarray(c,c+l));var U,W,ie,G;if(P(t,u,1+(H<V)),u+=2,H<V){U=k(f,p,0),W=f,ie=k(g,b,0),G=g;var K=k(N,L,0);P(t,u,C-257),P(t,u+5,E-1),P(t,u+10,B-4),u+=14;for(var O=0;O<B;++O)P(t,u+3*O,N[y[O]]);u+=3*B;for(var ae=[S,T],q=0;q<2;++q)for(var J=ae[q],O=0;O<J.length;++O){var Y=J[O]&31;P(t,u,K[Y]),u+=N[Y],Y>15&&(P(t,u,J[O]>>>5&127),u+=J[O]>>>12)}}else U=ee,W=A,ie=M,G=j;for(var O=0;O<s;++O)if(r[O]>255){var Y=r[O]>>>18&31;F(t,u,U[Y+257]),u+=W[Y+257],Y>7&&(P(t,u,r[O]>>>23&31),u+=_[Y]);var X=r[O]&31;F(t,u,ie[X]),u+=G[X],X>3&&(F(t,u,r[O]>>>5&8191),u+=v[X])}else F(t,u,U[r[O]]),u+=W[r[O]];return F(t,u,U[256]),u+W[256]},re=new g([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),V=new m(0),H=function(e,t,n,r,i,a){var o=e.length,s=new m(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=0;if(!t||o<8)for(var u=0;u<=o;u+=65535){var d=u+65535;d<o?l=ne(c,l,e.subarray(u,d)):(c[u]=a,l=ne(c,l,e.subarray(u,o)))}else{for(var f=re[t-1],p=f>>>13,y=f&8191,b=(1<<n)-1,x=new h(32768),S=new h(b+1),w=Math.ceil(n/3),E=2*w,D=function(t){return(e[t]^e[t+1]<<w^e[t+2]<<E)&b},O=new g(25e3),k=new h(288),A=new h(32),j=0,ee=0,u=0,M=0,P=0,F=0;u<o;++u){var I=D(u),L=u&32767,R=S[I];if(x[L]=R,S[I]=L,P<=u){var z=o-u;if((j>7e3||M>24576)&&z>423){l=B(e,c,0,O,k,A,ee,M,F,u-F,l),M=j=ee=0,F=u;for(var H=0;H<286;++H)k[H]=0;for(var H=0;H<30;++H)A[H]=0}var U=2,W=0,ie=y,G=L-R&32767;if(z>2&&I==D(u-G))for(var K=Math.min(p,z)-1,ae=Math.min(32767,u),q=Math.min(258,z);G<=ae&&--ie&&L!=R;){if(e[u+U]==e[u+U-G]){for(var J=0;J<q&&e[u+J]==e[u+J-G];++J);if(J>U){if(U=J,W=G,J>K)break;for(var Y=Math.min(G,J-2),X=0,H=0;H<Y;++H){var Z=u-G+H+32768&32767,oe=Z-x[Z]+32768&32767;oe>X&&(X=oe,R=Z)}}}L=R,R=x[L],G+=L-R+32768&32767}if(W){O[M++]=268435456|C[U]<<18|T[W];var se=C[U]&31,ce=T[W]&31;ee+=_[se]+v[ce],++k[257+se],++A[ce],P=u+U,++j}else O[M++]=e[u],++k[e[u]]}}l=B(e,c,a,O,k,A,ee,M,F,u-F,l),!a&&l&7&&(l=ne(c,l+1,V))}return N(s,0,r+te(l)+i)},U=(function(){for(var e=new g(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&0xedb88320)^n>>>1;e[t]=n}return e})(),W=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=U[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},ie=function(e,t,n,r,i){return H(e,t.level==null?6:t.level,t.mem==null?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):12+t.mem,n,r,!i)},G=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},K=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8};function ae(e,t){return ie(e,t||{},0,0)}var q=function(e,t,n,r){for(var i in e){var a=e[i],o=t+i;a instanceof m?n[o]=[a,r]:Array.isArray(a)?n[o]=[a[0],G(r,a[1])]:q(a,o+`/`,n,r)}},J=typeof TextEncoder<`u`&&new TextEncoder,Y=typeof TextDecoder<`u`&&new TextDecoder;try{Y.decode(V,{stream:!0})}catch{}function X(e,t){if(t){for(var n=new m(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(J)return J.encode(e);for(var i=e.length,a=new m(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new m(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+(l&0xffc00)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return N(a,0,o)}var Z=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;if(r>65535)throw`extra field too long`;t+=r+4}return t},oe=function(e,t,n,r,i,a,o,s){var c=r.length,l=n.extra,u=s&&s.length,d=Z(l);K(e,t,o==null?67324752:33639248),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a==null&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if(p<0||p>119)throw`date not in range 1980-2099`;if(K(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>>1),t+=4,a!=null&&(K(e,t,n.crc),K(e,t+4,a),K(e,t+8,n.size)),K(e,t+12,c),K(e,t+14,d),t+=16,o!=null&&(K(e,t,u),K(e,t+6,n.attrs),K(e,t+10,o),t+=14),e.set(r,t),t+=c,d)for(var m in l){var h=l[m],g=h.length;K(e,t,+m),K(e,t+2,g),e.set(h,t+4),t+=4+g}return u&&(e.set(s,t),t+=u),t},se=function(e,t,n,r,i){K(e,t,0x6054b50),K(e,t+8,n),K(e,t+10,n),K(e,t+12,r),K(e,t+16,i)};function ce(e,t){t||={};var n={},r=[];q(e,``,n,t);var i=0,a=0;for(var o in n){var s=n[o],c=s[0],l=s[1],u=l.level==0?0:8,d=X(o),f=d.length,p=l.comment,h=p&&X(p),g=h&&h.length,_=Z(l.extra);if(f>65535)throw`filename too long`;var v=u?ae(c,l):c,y=v.length,b=W();b.p(c),r.push(G(l,{size:c.length,crc:b.d(),c:v,f:d,m:h,u:f!=o.length||h&&p.length!=g,o:i,compression:u})),i+=30+f+_+y,a+=76+2*(f+_)+(g||0)+y}for(var x=new m(a+22),S=i,C=a-i,w=0;w<r.length;++w){var d=r[w];oe(x,d.o,d,d.f,d.u,d.c.length);var T=30+d.f.length+Z(d.extra);x.set(d.c,d.o+T),oe(x,i,d,d.f,d.u,d.c.length,d.o,d.m),i+=16+T+(d.m?d.m.length:0)}return se(x,i,r.length,C,S),x}var le=class{async parse(e,t={}){t=Object.assign({ar:{anchoring:{type:`plane`},planeAnchoring:{alignment:`horizontal`}},quickLookCompatible:!1},t);let n={},r=`model.usda`;n[r]=null;let i=de();i+=et(t);let a={},o={};e.traverseVisible(e=>{if(e.isMesh){let t=e.geometry,r=e.material;if(r.isMeshStandardMaterial){let o=`geometries/Geometry_`+t.id+`.usda`;if(!(o in n)){let e=ot(t);n[o]=nt(e)}r.uuid in a||(a[r.uuid]=r),i+=rt(e,t,r)}else console.warn(`THREE.USDZExporter: Unsupported material type (USDZ only supports MeshStandardMaterial)`,e)}else e.isCamera&&(i+=rn(e))}),i+=tt(),i+=dt(a,o,t.quickLookCompatible),n[r]=X(i),i=null;for(let e in o){let t=o[e],r=ue(t.image,t.flipY),i=await new Promise(e=>r.toBlob(e,`image/png`,1));n[`textures/Texture_${e}.png`]=new Uint8Array(await i.arrayBuffer())}let s=0;for(let e in n){let t=n[e],r=34+e.length;s+=r;let i=s&63;if(i!==4){let r=64-i;n[e]=[t,{extra:{12345:new Uint8Array(r)}}]}s=t.length}return ce(n,{level:0})}};function ue(e,t){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let n=1024/Math.max(e.width,e.height),r=document.createElement(`canvas`);r.width=e.width*Math.min(1,n),r.height=e.height*Math.min(1,n);let i=r.getContext(`2d`);return t===!0&&(i.translate(0,r.height),i.scale(1,-1)),i.drawImage(e,0,0,r.width,r.height),r}throw Error(`THREE.USDZExporter: No valid image data found. Unable to process texture.`)}var Q=7;function de(){return`#usda 1.0
(
	customLayerData = {
		string creator = "Three.js USDZExporter"
	}
	defaultPrim = "Root"
	metersPerUnit = 1
	upAxis = "Y"
)

`}function et(e){return`def Xform "Root"
{
	def Scope "Scenes" (
		kind = "sceneLibrary"
	)
	{
		def Xform "Scene" (
			customData = {
				bool preliminary_collidesWithEnvironment = 0
				string sceneName = "Scene"
			}
			sceneName = "Scene"
		)
		{
		token preliminary:anchoring:type = "${e.ar.anchoring.type}"
		token preliminary:planeAnchoring:alignment = "${e.ar.planeAnchoring.alignment}"

`}function tt(){return`
		}
	}
}

`}function nt(e){let t=de();return t+=e,X(t)}function rt(e,t,n){let r=`Object_`+e.id,i=it(e.matrixWorld);return e.matrixWorld.determinant()<0&&console.warn(`THREE.USDZExporter: USDZ does not support negative scales`,e),`def Xform "${r}" (
	prepend references = @./geometries/Geometry_${t.id}.usda@</Geometry>
	prepend apiSchemas = ["MaterialBindingAPI"]
)
{
	matrix4d xformOp:transform = ${i}
	uniform token[] xformOpOrder = ["xformOp:transform"]

	rel material:binding = </Materials/Material_${n.id}>
}

`}function it(e){let t=e.elements;return`( ${at(t,0)}, ${at(t,4)}, ${at(t,8)}, ${at(t,12)} )`}function at(e,t){return`(${e[t+0]}, ${e[t+1]}, ${e[t+2]}, ${e[t+3]})`}function ot(e){return`
def "Geometry"
{
${function(e){let t=e.attributes,n=t.position.count;return`
	def Mesh "Geometry"
	{
		int[] faceVertexCounts = [${function(e){let t=e.index===null?e.attributes.position.count:e.index.count;return Array(t/3).fill(3).join(`, `)}(e)}]
		int[] faceVertexIndices = [${st(e)}]
		normal3f[] normals = [${ct(t.normal,n)}] (
			interpolation = "vertex"
		)
		point3f[] points = [${ct(t.position,n)}]
${ut(t)}
		uniform token subdivisionScheme = "none"
	}
`}(e)}
}
`}function st(e){let t=e.index,n=[];if(t!==null)for(let e=0;e<t.count;e++)n.push(t.getX(e));else{let t=e.attributes.position.count;for(let e=0;e<t;e++)n.push(e)}return n.join(`, `)}function ct(e,t){if(e===void 0)return console.warn(`USDZExporter: Normals missing.`),Array(t).fill(`(0, 0, 0)`).join(`, `);let n=[];for(let t=0;t<e.count;t++){let r=e.getX(t),i=e.getY(t),a=e.getZ(t);n.push(`(${r.toPrecision(Q)}, ${i.toPrecision(Q)}, ${a.toPrecision(Q)})`)}return n.join(`, `)}function lt(e){let t=[];for(let n=0;n<e.count;n++){let r=e.getX(n),i=e.getY(n);t.push(`(${r.toPrecision(Q)}, ${1-i.toPrecision(Q)})`)}return t.join(`, `)}function ut(e){let t=``;for(let n=0;n<4;n++){let r=n>0?n:``,i=e[`uv`+r];i!==void 0&&(t+=`
		texCoord2f[] primvars:st${r} = [${lt(i)}] (
			interpolation = "vertex"
		)`)}return t}function dt(e,t,n=!1){let r=[];for(let i in e){let a=e[i];r.push(en(a,t,n))}return`def "Materials"
{
${r.join(``)}
}

`}function en(e,t,n=!1){let r=[],i=[];function a(r,i,a){let o=r.source.id+`_`+r.flipY;t[o]=r;let s=r.channel>0?`st`+r.channel:`st`,c={1e3:`repeat`,1001:`clamp`,1002:`mirror`},l=r.repeat.clone(),u=r.offset.clone(),d=r.rotation,f=Math.sin(d),p=Math.cos(d);return u.y=1-u.y-l.y,n?(u.x/=l.x,u.y/=l.y,u.x+=f/l.x,u.y+=p-1):(u.x+=f*l.x,u.y+=(1-p)*l.y),`
		def Shader "PrimvarReader_${i}"
		{
			uniform token info:id = "UsdPrimvarReader_float2"
			float2 inputs:fallback = (0.0, 0.0)
			token inputs:varname = "${s}"
			float2 outputs:result
		}

		def Shader "Transform2d_${i}"
		{
			uniform token info:id = "UsdTransform2d"
			token inputs:in.connect = </Materials/Material_${e.id}/PrimvarReader_${i}.outputs:result>
			float inputs:rotation = ${(180/Math.PI*d).toFixed(Q)}
			float2 inputs:scale = ${nn(l)}
			float2 inputs:translation = ${nn(u)}
			float2 outputs:result
		}

		def Shader "Texture_${r.id}_${i}"
		{
			uniform token info:id = "UsdUVTexture"
			asset inputs:file = @textures/Texture_${o}.png@
			float2 inputs:st.connect = </Materials/Material_${e.id}/Transform2d_${i}.outputs:result>
			${a===void 0?``:`float4 inputs:scale = (${a.r}, ${a.g}, ${a.b}, 1.0)`}
			token inputs:sourceColorSpace = "${r.colorSpace===``?`raw`:`sRGB`}"
			token inputs:wrapS = "${c[r.wrapS]}"
			token inputs:wrapT = "${c[r.wrapT]}"
			float outputs:r
			float outputs:g
			float outputs:b
			float3 outputs:rgb
			${e.transparent||e.alphaTest>0?`float outputs:a`:``}
		}`}return e.side===2&&console.warn(`THREE.USDZExporter: USDZ does not support double sided materials`,e),e.map===null?r.push(`			color3f inputs:diffuseColor = ${tn(e.color)}`):(r.push(`			color3f inputs:diffuseColor.connect = </Materials/Material_${e.id}/Texture_${e.map.id}_diffuse.outputs:rgb>`),e.transparent?r.push(`			float inputs:opacity.connect = </Materials/Material_${e.id}/Texture_${e.map.id}_diffuse.outputs:a>`):e.alphaTest>0&&(r.push(`			float inputs:opacity.connect = </Materials/Material_${e.id}/Texture_${e.map.id}_diffuse.outputs:a>`),r.push(`			float inputs:opacityThreshold = ${e.alphaTest}`)),i.push(a(e.map,`diffuse`,e.color))),e.emissiveMap===null?e.emissive.getHex()>0&&r.push(`			color3f inputs:emissiveColor = ${tn(e.emissive)}`):(r.push(`			color3f inputs:emissiveColor.connect = </Materials/Material_${e.id}/Texture_${e.emissiveMap.id}_emissive.outputs:rgb>`),i.push(a(e.emissiveMap,`emissive`))),e.normalMap!==null&&(r.push(`			normal3f inputs:normal.connect = </Materials/Material_${e.id}/Texture_${e.normalMap.id}_normal.outputs:rgb>`),i.push(a(e.normalMap,`normal`))),e.aoMap!==null&&(r.push(`			float inputs:occlusion.connect = </Materials/Material_${e.id}/Texture_${e.aoMap.id}_occlusion.outputs:r>`),i.push(a(e.aoMap,`occlusion`))),e.roughnessMap!==null&&e.roughness===1?(r.push(`			float inputs:roughness.connect = </Materials/Material_${e.id}/Texture_${e.roughnessMap.id}_roughness.outputs:g>`),i.push(a(e.roughnessMap,`roughness`))):r.push(`			float inputs:roughness = ${e.roughness}`),e.metalnessMap!==null&&e.metalness===1?(r.push(`			float inputs:metallic.connect = </Materials/Material_${e.id}/Texture_${e.metalnessMap.id}_metallic.outputs:b>`),i.push(a(e.metalnessMap,`metallic`))):r.push(`			float inputs:metallic = ${e.metalness}`),e.alphaMap===null?r.push(`			float inputs:opacity = ${e.opacity}`):(r.push(`			float inputs:opacity.connect = </Materials/Material_${e.id}/Texture_${e.alphaMap.id}_opacity.outputs:r>`),r.push(`			float inputs:opacityThreshold = 0.0001`),i.push(a(e.alphaMap,`opacity`))),e.isMeshPhysicalMaterial&&(r.push(`			float inputs:clearcoat = ${e.clearcoat}`),r.push(`			float inputs:clearcoatRoughness = ${e.clearcoatRoughness}`),r.push(`			float inputs:ior = ${e.ior}`)),`
	def Material "Material_${e.id}"
	{
		def Shader "PreviewSurface"
		{
			uniform token info:id = "UsdPreviewSurface"
${r.join(`
`)}
			int inputs:useSpecularWorkflow = 0
			token outputs:surface
		}

		token outputs:surface.connect = </Materials/Material_${e.id}/PreviewSurface.outputs:surface>

${i.join(`
`)}

	}
`}function tn(e){return`(${e.r}, ${e.g}, ${e.b})`}function nn(e){return`(${e.x}, ${e.y})`}function rn(e){let t=e.name?e.name:`Camera_`+e.id,n=it(e.matrixWorld);return e.matrixWorld.determinant()<0&&console.warn(`THREE.USDZExporter: USDZ does not support negative scales`,e),e.isOrthographicCamera?`def Camera "${t}"
		{
			matrix4d xformOp:transform = ${n}
			uniform token[] xformOpOrder = ["xformOp:transform"]

			float2 clippingRange = (${e.near.toPrecision(Q)}, ${e.far.toPrecision(Q)})
			float horizontalAperture = ${((Math.abs(e.left)+Math.abs(e.right))*10).toPrecision(Q)}
			float verticalAperture = ${((Math.abs(e.top)+Math.abs(e.bottom))*10).toPrecision(Q)}
			token projection = "orthographic"
		}
	
	`:`def Camera "${t}"
		{
			matrix4d xformOp:transform = ${n}
			uniform token[] xformOpOrder = ["xformOp:transform"]

			float2 clippingRange = (${e.near.toPrecision(Q)}, ${e.far.toPrecision(Q)})
			float focalLength = ${e.getFocalLength().toPrecision(Q)}
			float focusDistance = ${e.focus.toPrecision(Q)}
			float horizontalAperture = ${e.getFilmWidth().toPrecision(Q)}
			token projection = "perspective"
			float verticalAperture = ${e.getFilmHeight().toPrecision(Q)}
		}
	
	`}var $=9.3,an=.41;function on(e){e.updateMatrixWorld(!0);let n=new Map,a=new l,o=new l,c=new l;return e.traverseVisible(e=>{if(!e.isMesh||!e.material.isMeshStandardMaterial)return;let r=e.geometry,{position:i,normal:l,uv:u,color:d}=r.attributes,f=e.material,p=new t().getNormalMatrix(e.matrixWorld),m=[],h=[];e.isSkinnedMesh&&e.skeleton.update();for(let t=0;t<i.count;t++)a.fromBufferAttribute(i,t),c.fromBufferAttribute(l,t),e.isSkinnedMesh&&(o.copy(a).addScaledVector(c,.01),e.applyBoneTransform(t,a),e.applyBoneTransform(t,o),c.copy(o).sub(a)),a.applyMatrix4(e.matrixWorld),c.applyMatrix3(p).normalize(),m.push(a.x,a.y,a.z),h.push(c.x,c.y,c.z);let g=r.index?r.index.count:i.count,_=e=>r.index?r.index.getX(e):e;for(let t=0;t<g;t+=3){let r=_(t),i=d?new s(d.getX(r),d.getY(r),d.getZ(r)).getHexString():``,a=f.uuid+i,o=n.get(a);o||n.set(a,o={mat:f,cor:i,P:[],N:[],U:[],I:[],novo:new Map});for(let n=0;n<3;n++){let r=_(t+n),i=e.id+`:`+r,a=o.novo.get(i);a===void 0&&(o.novo.set(i,a=o.P.length/3),o.P.push(m[r*3],m[r*3+1],m[r*3+2]),o.N.push(h[r*3],h[r*3+1],h[r*3+2]),u?o.U.push(u.getX(r),u.getY(r)):o.U.push(0,0)),o.I.push(a)}}}),[...n.values()].map(e=>{let t=new u;return t.setAttribute(`position`,new i(e.P,3)),t.setAttribute(`normal`,new i(e.N,3)),t.setAttribute(`uv`,new i(e.U,2)),t.setIndex(e.I),[t,new r({color:e.cor?`#`+e.cor:e.mat.color,map:e.mat.map,roughness:e.mat.roughness,metalness:0})]})}function sn(e,t){let n=document.createElement(`canvas`);n.width=n.height=1024;let r=n.getContext(`2d`),i=1024/$,a=e=>(e+$/2)*i;r.fillStyle=e.moldura,r.fillRect(0,0,1024,1024),r.fillStyle=e.friso||`#2A1A10`,r.fillRect(a(-4.08),a(-4.08),8.16*i,8.16*i),r.drawImage(t.image,a(-4),a(-4),8*i,8*i),r.fillStyle=e.letra,r.font=Math.round(.26*i)+`px "Titan One", Rubik, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`;let o=(e,t,n,i)=>{r.save(),r.translate(a(t),a(n)),i&&r.rotate(Math.PI),r.fillText(e,0,0),r.restore()};for(let e=0;e<8;e++)o(`abcdefgh`[e],e-3.5,4.35),o(`abcdefgh`[e],e-3.5,-4.35,!0),o(String(8-e),-4.35,e-3.5),o(String(8-e),4.35,e-3.5,!0);let s=new d(n);return s.colorSpace=f,s}async function cn({bd:t,faz:i,casa:s,cores:l,ladrilho:u,lado:d,gira:f}){let p=new a,m=new n,h=new Map,g=d/$;m.scale.setScalar(g),m.position.y=an*g,m.rotation.y=f?Math.PI:0,p.add(m);let _=new e(new c($,.4,$),new r({color:l.moldura,roughness:.72}));_.position.y=-.21,m.add(_);let v=new e(new o($,$).rotateX(-Math.PI/2),new r({map:sn(l,u),roughness:.6}));return v.position.y=.002,m.add(v),u.dispose(),t.forEach((t,n)=>{if(t){h.has(t)||h.set(t,on(i(t)));for(let[r,i]of h.get(t)){let t=new e(r,i);t.position.copy(s(n)),m.add(t)}}}),p.updateMatrixWorld(!0),new Blob([await new le().parse(p,{quickLookCompatible:!0})],{type:`model/vnd.usdz+zip`})}export{cn as montaUSDZ};