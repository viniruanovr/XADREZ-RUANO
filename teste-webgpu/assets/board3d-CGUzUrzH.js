const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./motor-gpu-BS4gY_W3.js","./skin-yebDWkcu.js","./index-BsFgRT6D.js","./index-BShMXrMf.css"])))=>i.map(i=>d[i]);
import{$ as e,An as t,B as n,C as r,Cr as i,Ct as a,D as o,Dn as s,E as c,Er as l,F as u,Fr as d,Ft as f,G as p,Gn as m,Gt as h,H as g,Ht as _,I as v,In as y,It as b,J as x,K as S,Kn as C,Lt as w,M as T,Mr as E,Mt as D,N as O,Nn as k,Nr as A,Nt as j,O as M,On as N,Or as P,P as F,Pr as I,Pt as ee,R as L,Rn as R,Rt as z,S as B,Sr as te,St as ne,T as re,Tr as V,U as ie,Ut as ae,V as oe,Wn as se,X as ce,Xt as le,Y as ue,Yt as de,Zn as fe,_ as pe,_r as me,a as he,ar as ge,at as _e,bt as ve,c as ye,ct as be,d as xe,dr as Se,f as Ce,fr as we,ft as Te,g as Ee,gr as H,h as et,hr as tt,ht as nt,i as rt,ir as it,jr as at,jt as U,k as ot,kn as st,kr as ct,kt as W,l as lt,lr as ut,m as G,mr as dt,mt as ft,n as pt,nr as mt,or as ht,ot as gt,pr as _t,pt as vt,qn as yt,rr as bt,sr as xt,t as St,tr as Ct,u as wt,ut as Tt,v as Et,vr as en,vt as tn,w as nn,wr as rn,x as an,xr as on,xt as sn,y as cn,yr as ln,yt as un,z as dn,zn as fn,zt as pn}from"./skin-yebDWkcu.js";import{a as mn,c as hn,d as gn,f as _n,i as vn,l as yn,n as bn,o as K,r as xn,s as Sn,t as Cn,u as wn}from"./index-BsFgRT6D.js";function Tn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function En(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},er=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wt(5,5,5),i=new yt({name:`CubemapFromEquirect`,uniforms:te(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ve(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Tt),new B(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tr=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new B(1,10,null),this._boxMesh=new ve(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ar(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ir(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ar(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ir(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nr(e,t,n){return new er(e,{minFilter:Te,generateMipmaps:t,type:ue,colorSpace:ft,depthBuffer:n})}function rr(e,t,n){return new yt({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ir(e){return rr(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ar(e){return rr(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var or=256,sr=256,cr=512,lr=class{constructor(e){this._cubeMapGenerator=new tr(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(l(6/i),16),or),o=Math.min(2*a,sr),s=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nr(a,!1,!1),n.texture.minFilter=Tt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ur());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(l(n),sr),cr);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ur(){return rr(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var J={common:{diffuse:{value:new Et(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tn}},envmap:{envMap:{value:null},envMapRotation:{value:new tn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tn},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0},uvTransform:{value:new tn}},sprite:{diffuse:{value:new Et(0xffffff)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}}},dr={basic:{uniforms:E([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:E([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:E([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:E([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:E([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new Et(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:E([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:E([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:E([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:E([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:E([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:E([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new tn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tn}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:E([J.common,J.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:E([J.lights,J.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};dr.physical={uniforms:E([dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tn},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tn},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tn},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tn},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tn},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tn}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var fr={r:0,b:0,g:0},pr=new un,mr=new tn;mr.set(-1,0,0,0,1,0,0,0,1);function hr(e,t,n,r,i,a){let o=new Et(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,h=null;function g(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?_(e):t.get(n)}return n}function _(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;h===null&&(h=new lr(e)),r.renderTarget=h.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function v(t,r){t.getRGB(fr,ct(e)),n.buffers.color.setClear(fr.r,fr.g,fr.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,v(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,v(o,s)},render:function(t){let r=!1,i=g(t);i===null?v(o,s):i&&i.isColor&&(v(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=g(n);i&&i.isCubeTexture?(l===void 0&&(l=new ve(new wt(1,1,1),new yt({name:`BackgroundCubeMaterial`,uniforms:te(dr.backgroundCube.uniforms),vertexShader:dr.backgroundCube.vertexShader,fragmentShader:dr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pr.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mr),l.material.toneMapped=cn.getTransfer(i.colorSpace)!==m,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ve(new pn(2,2),new yt({name:`BackgroundMaterial`,uniforms:te(dr.background.uniforms),vertexShader:dr.background.vertexShader,fragmentShader:dr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=cn.getTransfer(i.colorSpace)!==m,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function gr(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function _r(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vr(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function yr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new z,s=new tn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var br=256,xr=3,Sr=20,Cr=256,wr=16,Tr=3,Er=new H,ei=new Et,ti=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tr(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Er}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ei));let h=new B(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(br,l(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?br:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nr(e,!1,!1),n=Math.log2(e)-xr;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nr(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ni(),this._integrationMaterial=ri());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wr);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tr)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cr*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ii());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ni(){return rr(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cr}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ri(){return rr(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wr}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ii(){return rr(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sr}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ai(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new er(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ti(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ti(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function oi(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&d(`WebGLRenderer: `+e+` extension not supported.`),t}}}function si(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ge:it)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ci(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function li(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function ui(e,t,n){let r=new WeakMap,i=new me;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new M(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new tt(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function di(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var fi={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pi(e,t,n,r,i,a){let o=new ln(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ce;u.setAttribute(`position`,new oe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oe([0,2,0,0,2,0],2));let d=new st({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ve(u,d),p=new b(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],x=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,x=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ln(t,n,{type:ue,depthBuffer:!1,stencilBuffer:!1}),c=new ln(t,n,{type:ue,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new F(t,n),a===!0&&(l.format=O,l.type=ut)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fi[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var mi=new Ct,hi=new F(1,1),gi=new r(1),_i=new M,vi=new o,yi=new nn,bi=[],xi=[],Si=new Float32Array(16),Ci=new Float32Array(9),wi=new Float32Array(4);function Ti(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bi[i];if(a===void 0&&(a=new Float32Array(i),bi[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ei(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ea(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ta(e,t){let n=xi[t];n===void 0&&(n=new Int32Array(t),xi[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function na(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ra(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ei(n,t))return;e.uniform2fv(this.addr,t),ea(n,t)}}function ia(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ei(n,t))return;e.uniform3fv(this.addr,t),ea(n,t)}}function aa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ei(n,t))return;e.uniform4fv(this.addr,t),ea(n,t)}}function oa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ei(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ea(n,t)}else{if(Ei(n,r))return;wi.set(r),e.uniformMatrix2fv(this.addr,!1,wi),ea(n,r)}}function sa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ei(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ea(n,t)}else{if(Ei(n,r))return;Ci.set(r),e.uniformMatrix3fv(this.addr,!1,Ci),ea(n,r)}}function ca(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ei(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ea(n,t)}else{if(Ei(n,r))return;Si.set(r),e.uniformMatrix4fv(this.addr,!1,Si),ea(n,r)}}function la(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ua(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ei(n,t))return;e.uniform2iv(this.addr,t),ea(n,t)}}function da(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ei(n,t))return;e.uniform3iv(this.addr,t),ea(n,t)}}function fa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ei(n,t))return;e.uniform4iv(this.addr,t),ea(n,t)}}function pa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ma(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ei(n,t))return;e.uniform2uiv(this.addr,t),ea(n,t)}}function ha(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ei(n,t))return;e.uniform3uiv(this.addr,t),ea(n,t)}}function ga(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ei(n,t))return;e.uniform4uiv(this.addr,t),ea(n,t)}}function _a(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function va(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_a(hi):mi,n.setTexture2D(t||a,i)}function ya(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vi,i)}function ba(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_a(gi):yi,n.setTextureCube(t||a,i)}function xa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_i,i)}function Sa(e){switch(e){case 5126:return na;case 35664:return ra;case 35665:return ia;case 35666:return aa;case 35674:return oa;case 35675:return sa;case 35676:return ca;case 5124:case 35670:return la;case 35667:case 35671:return ua;case 35668:case 35672:return da;case 35669:case 35673:return fa;case 5125:return pa;case 36294:return ma;case 36295:return ha;case 36296:return ga;case 35678:case 36198:case 36298:case 36306:case 35682:return va;case 35679:case 36299:case 36307:return ya;case 35680:case 36300:case 36308:case 36293:return ba;case 36289:case 36303:case 36311:case 36292:return xa}}function Ca(e,t){e.uniform1fv(this.addr,t)}function wa(e,t){let n=Ti(t,this.size,2);e.uniform2fv(this.addr,n)}function Ta(e,t){let n=Ti(t,this.size,3);e.uniform3fv(this.addr,n)}function Ea(e,t){let n=Ti(t,this.size,4);e.uniform4fv(this.addr,n)}function eo(e,t){let n=Ti(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function to(e,t){let n=Ti(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function no(e,t){let n=Ti(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ro(e,t){e.uniform1iv(this.addr,t)}function io(e,t){e.uniform2iv(this.addr,t)}function ao(e,t){e.uniform3iv(this.addr,t)}function oo(e,t){e.uniform4iv(this.addr,t)}function so(e,t){e.uniform1uiv(this.addr,t)}function co(e,t){e.uniform2uiv(this.addr,t)}function lo(e,t){e.uniform3uiv(this.addr,t)}function uo(e,t){e.uniform4uiv(this.addr,t)}function fo(e,t,n){let r=this.cache,i=t.length,a=ta(n,i),o;Ei(r,a)||(e.uniform1iv(this.addr,a),ea(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_a(hi):mi;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function po(e,t,n){let r=this.cache,i=t.length,a=ta(n,i);Ei(r,a)||(e.uniform1iv(this.addr,a),ea(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vi,a[e])}function mo(e,t,n){let r=this.cache,i=t.length,a=ta(n,i),o;Ei(r,a)||(e.uniform1iv(this.addr,a),ea(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_a(gi):yi;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ho(e,t,n){let r=this.cache,i=t.length,a=ta(n,i);Ei(r,a)||(e.uniform1iv(this.addr,a),ea(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_i,a[e])}function go(e){switch(e){case 5126:return Ca;case 35664:return wa;case 35665:return Ta;case 35666:return Ea;case 35674:return eo;case 35675:return to;case 35676:return no;case 5124:case 35670:return ro;case 35667:case 35671:return io;case 35668:case 35672:return ao;case 35669:case 35673:return oo;case 5125:return so;case 36294:return co;case 36295:return lo;case 36296:return uo;case 35678:case 36198:case 36298:case 36306:case 35682:return fo;case 35679:case 36299:case 36307:return po;case 35680:case 36300:case 36308:case 36293:return mo;case 36289:case 36303:case 36311:case 36292:return ho}}var _o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sa(t.type)}},vo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=go(t.type)}},yo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bo=/(\w+)(\])?(\[|\.)?/g;function xo(e,t){e.seq.push(t),e.map[t.id]=t}function So(e,t,n){let r=e.name,i=r.length;for(bo.lastIndex=0;;){let a=bo.exec(r),o=bo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xo(n,l===void 0?new _o(s,e,t):new vo(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yo(s),xo(n,e)),n=e}}}var Co=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);So(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wo(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var To=37297,Eo=0;function es(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ts=new tn;function ns(e){cn._getMatrix(ts,cn.workingColorSpace,e);let t=`mat3( ${ts.elements.map(e=>e.toFixed(4))} )`;switch(cn.getTransfer(e)){case nt:return[t,`LinearTransferOETF`];case m:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function rs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+es(e.getShaderSource(t),r)}return i}var is={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},as=new H;function os(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ss(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function cs(e){return e!==``}function ls(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function us(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ds=/^[ \t]*#include +<([\w\d./]+)>/gm;function fs(e){return e.replace(ds,ps)}function ps(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fs(n)}var ms=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hs(e){return e.replace(ms,gs)}function gs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _s(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vs={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ys={302:`ENVMAP_MODE_REFRACTION`},bs={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xs(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vs[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ys[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bs[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cs).join(`
`),p=os(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cs).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cs).join(`
`)).length>0&&(g+=`
`)):(h=[_s(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cs).join(`
`),g=[_s(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=is[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=ns(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(cn.getLuminanceCoefficients(as),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${as.x.toFixed(4)}, ${as.y.toFixed(4)}, ${as.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cs).join(`
`)),o=fs(o),o=ls(o,n),o=us(o,n),s=fs(s),s=ls(s,n),s=us(s,n),o=hs(o),s=hs(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=wo(i,i.VERTEX_SHADER,v),x=wo(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rs(i,b,`vertex`),n=rs(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Co(i,m),w=ss(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,To)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Eo++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ss=0,Cs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ws(e),t.set(e,n)),n}},ws=class{constructor(e){this.id=Ss++,this.code=e,this.usedTimes=0}};function Ts(e,t,n,r,i,a){let o=new gt,s=new Cs,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=dr[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,z=!!i.aoMap,B=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,V=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,H=pe&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,nt=i.alphaTest>0,rt=!!i.alphaHash,it=!!i.extensions,at=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(at=e.toneMapping);let U=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ot={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?U.length-1:null,envMapSize:R?U[0].width:null,aoMap:z,lightMap:B,bumpMap:te,normalMap:ne,displacementMap:re,emissiveMap:V,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:H,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:nt,alphaHash:rt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:z&&p(i.aoMap.channel),lightMapUv:B&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:V&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:H&&p(i.thicknessMap.channel),alphaMapUv:tt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ne||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||tt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:V&&i.emissiveMap.isVideoTexture===!0&&cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=dr[t];n=ht.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xs(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Es(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ec(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nc(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ec),r.length>1&&r.sort(t||tc),i.length>1&&i.sort(t||tc)}}}function rc(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new nc,e.set(t,[i])):n>=r.length?(i=new nc,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ic(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new Et};break;case`SpotLight`:n={position:new H,direction:new H,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new Et,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new Et,groundColor:new Et};break;case`RectAreaLight`:n={color:new Et,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function ac(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var oc=0;function sc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cc(e){let t=new ic,n=ac(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new un,o=new un;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(sc);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=oc++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function lc(e){let t=new cc(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function uc(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new lc(e),t.set(n,[a])):r>=i.length?(a=new lc(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var dc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fc=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pc=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],mc=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],hc=new un,gc=new H,_c=new H;function vc(e,t,n){let i=new p,o=new tt,c=new tt,l=new me,u=new ne,d=new a,f={},m=n.maxTextureSize,h={0:1,1:0,2:2},_=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:dc,fragmentShader:fc}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Ce;y.setAttribute(`position`,new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ve(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,a){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],f=d.shadow;if(f===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;o.copy(f.mapSize);let _=f.getFrameExtents();o.multiply(_),c.copy(f.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(c.x=Math.floor(m/_.x),o.x=c.x*_.x,f.mapSize.x=c.x),o.y>m&&(c.y=Math.floor(m/_.y),o.y=c.y*_.y,f.mapSize.y=c.y));let v=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=v,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ln(o.x,o.y,{format:s,type:ue,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),f.map.texture.name=d.name+`.shadowMap`,f.map.depthTexture=new F(o.x,o.y,g),f.map.depthTexture.name=d.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=D,f.map.depthTexture.magFilter=D}else d.isPointLight?(f.map=new er(o.x),f.map.depthTexture=new r(o.x,Se)):(f.map=new ln(o.x,o.y),f.map.depthTexture=new F(o.x,o.y,Se)),f.map.depthTexture.name=d.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=v?518:515,f.map.depthTexture.minFilter=Tt,f.map.depthTexture.magFilter=Tt):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=D,f.map.depthTexture.magFilter=D);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==o.x||f.map.height!==o.y)&&f.map.setSize(o.x,o.y);let y=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();d.isPointLight!==!0&&f.updateMatrices(d,a);let b=f.camera.layers.mask&0xfffffffe?f.camera.layers:a.layers;for(let t=0;t<y;t++){let r=f.getCamera(t);if(d.isPointLight){let e=f.camera,n=f.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),gc.setFromMatrixPosition(d.matrixWorld),e.position.copy(gc),_c.copy(e.position),_c.add(pc[t]),e.up.copy(mc[t]),e.lookAt(_c),e.updateMatrixWorld(),n.makeTranslation(-gc.x,-gc.y,-gc.z),hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(hc,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);l.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),p.viewport(l)}i=f.getFrustum(t),E(n,a,r,d,b,this.type)}f.isPointLightShadow!==!0&&this.type===3&&C(f,a),f.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,f)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ln(o.x,o.y,{format:s,type:ue}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?d:u,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=f[e];r===void 0&&(r={},f[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in f){let n=f[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function yc(e,t){let n=new function(){let t=!1,n=new me,r=null,i=new me(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?te(e.DEPTH_TEST):ne(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=R[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?te(e.STENCIL_TEST):ne(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Et(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new me().fromArray(F),L=new me().fromArray(I);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),te(e.DEPTH_TEST),r.setFunc(3),oe(!1),se(1),te(e.CULL_FACE),ae(0);function te(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ne(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let re={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};re[103]=e.MIN,re[104]=e.MAX;let ie={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ae(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ne(e.BLEND),p=!1);else if(p===!1&&(te(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(re[n],re[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ie[r],ie[i],ie[o],ie[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?ne(e.CULL_FACE):(te(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ce(t,n,i){t?(te(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ne(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:te,disable:ne,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ae,setMaterial:function(t,a){t.side===2?ne(e.CULL_FACE):te(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?ae(0):ae(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):ne(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:se,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ce,setScissorTest:function(t){t?te(e.SCISSOR_TEST):ne(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Et(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function bc(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,f=new Set,p,m=new WeakMap,h=new Set,g=new FinalizationRegistry(e=>h.delete(e)),_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,t){return _?new OffscreenCanvas(e,t):rn(`canvas`)}function b(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=v(n,a));let o=t?v(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?nt:cn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),g.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),g.unregister(t))}function M(e){F(e.target)}function N(e){L(e.target)}function F(e){e.removeEventListener(`dispose`,M),A(e),R(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&f.delete(e)}function L(e){e.removeEventListener(`dispose`,N),A(e),B(e)}function R(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&z(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function z(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function B(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&F(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[y]:e.REPEAT,[pe]:e.CLAMP_TO_EDGE,[U]:e.MIRRORED_REPEAT},oe={[D]:e.NEAREST,[ee]:e.NEAREST_MIPMAP_NEAREST,[j]:e.NEAREST_MIPMAP_LINEAR,[Tt]:e.LINEAR,[vt]:e.LINEAR_MIPMAP_NEAREST,[Te]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&d(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=D,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ee:D),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),k(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&z(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=cn.getPrimaries(cn.workingColorSpace),r=o.colorSpace===``?null:cn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=b(o.image,!1,i.maxTextureSize);r=Se(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=w(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=d.__version===void 0||l===!0,C=u.dataReady,D=E(o,r);if(o.isDepthTexture)h=T(o.format===O,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),C&&de(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(C){if(o.layerUpdates.size>0){let r=P(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),C){if(o.layerUpdates.size>0){let t=P(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),f.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);x(o)&&o.mipmapsAutoUpdate===!0&&S(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=cn.getPrimaries(cn.workingColorSpace),r=o.colorSpace===``?null:cn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=w(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,C=u.__version===void 0||c===!0,D=l.dataReady,k=E(o,h),A;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=T(o.format===O,o.type),C){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,v,h.width,h.height);for(let t=0;t<6;t++){A=m[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];o.format===1023?y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(A=o.mipmaps,y&&C){A.length>0&&k++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<A.length;r++){let i=A[r];y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(o)&&o.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=w(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=w(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=w(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?L(t):F(t))}h.clear(),f.clear()}}function xc(e,t){return{convert:function(n,r=``){let i,a=cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Sc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cc=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new n(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:Sc,fragmentShader:Cc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends dn{constructor(e,t){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new wc,v={},y=t.getContextAttributes(),b=null,x=null,S=[],C=[],E=new tt,D=null,k=null,A=new w;A.viewport=new me;let j=new w;j.viewport=new me;let M=[A,j],N=new ye,P=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new on,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new on,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new on,S[e]=t),t.getHandSpace()};function L(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){i.removeEventListener(`select`,L),i.removeEventListener(`selectstart`,L),i.removeEventListener(`selectend`,L),i.removeEventListener(`squeeze`,L),i.removeEventListener(`squeezestart`,L),i.removeEventListener(`squeezeend`,L),i.removeEventListener(`end`,R),i.removeEventListener(`inputsourceschange`,z);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}P=null,ee=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,d=null,i=null,x=null,re.stop(),r.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(n){if((i=n)!==null){if(b=e.getRenderTarget(),i.addEventListener(`select`,L),i.addEventListener(`selectstart`,L),i.addEventListener(`selectend`,L),i.addEventListener(`squeeze`,L),i.addEventListener(`squeezestart`,L),i.addEventListener(`squeezeend`,L),i.addEventListener(`end`,R),i.addEventListener(`inputsourceschange`,z),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:T,r=y.stencil?ut:Se);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(s),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ln(f.textureWidth,f.textureHeight,{format:de,type:xt,depthTexture:new F(f.textureWidth,f.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ln(p.framebufferWidth,p.framebufferHeight,{format:de,type:xt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),re.setContext(i),re.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function B(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=A.near=t,N.far=j.far=A.far=n,(P!==N.near||ee!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,ee=N.far),N.layers.mask=e.layers.mask|6,A.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let r=e.parent,a=N.cameras;B(N,r);for(let e=0;e<a.length;e++)B(a[e],r);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),te(e,N,r)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=h*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ne=null,re=new Tn;re.setAnimationLoop(function(t,a){if(u=a.getViewerPose(l||o),m=a,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let a=!1;t.length!==N.cameras.length&&(N.cameras.length=0,a=!0);for(let n=0;n<t.length;n++){let r=t[n],i=null;if(p!==null)i=p.getViewport(r);else{let t=d.getViewSubImage(f,r);i=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=M[n];o===void 0&&(o=new w,o.layers.enable(n),o.viewport=new me,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(i.x,i.y,i.width,i.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),a===!0&&N.cameras.push(o)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&g){d=r.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&g){e.state.unbindTexture(),d=r.getBinding();for(let e=0;e<t.length;e++){let r=t[e].camera;if(r){let e=v[r];e||(e=new n,v[r]=e);let t=d.getCameraImage(r);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,a,l||o)}ne&&ne(t,a),a.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:a}),m=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},Ec=new un,el=new tn;el.set(-1,0,0,0,1,0,0,0,1);function tl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ec.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(el),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ct(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function nl(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var rl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),il=null;function al(){return il===null&&(il=new ot(rl,16,16,s,ue),il.name=`DFG_LUT`,il.minFilter=Tt,il.magFilter=Tt,il.wrapS=pe,il.wrapT=pe,il.generateMipmaps=!1,il.needsUpdate=!0),il}var ol=class{constructor(e={}){let{canvas:t=i(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=xt}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=o;let g=m,_=new Set([le,N,k]),v=new Set([xt,Se,dt,ut,we,_t]),y=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,T=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,j=!1,M=null,P=null,F=null,ee=null;this._outputColorSpace=se;let L=0,R=0,z=null,B=-1,te=null,ne=new me,re=new me,ie=null,ae=new Et(0),oe=0,ce=t.width,de=t.height,fe=1,pe=null,he=null,ge=new me(0,0,ce,de),_e=new me(0,0,ce,de),ve=!1,ye=new p,be=new S,xe=!1,Ce=!1,Ee=new un,et=new H,tt=new me,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return z===null?fe:1}let U=n;function ot(e,n){return t.getContext(e,n)}let st,ct,W,lt,G,ft,pt,mt,ht,gt,vt,yt,bt,St,Ct,wt,Tt,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),U===null){let t=`webgl2`;if((U=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),V(`WebGLRenderer: `+e.message),e}function dn(){st=new oi(U),st.init(),an=new xc(U,st),ct=new vr(U,st,e,an),W=new yc(U,st),ct.reversedDepthBuffer&&f&&W.buffers.depth.setReversed(!0),P=U.createFramebuffer(),F=U.createFramebuffer(),ee=U.createFramebuffer(),lt=new li(U),G=new Es,ft=new bc(U,st,W,G,ct,an,lt),pt=new ai(O),mt=new En(U),on=new gr(U,mt),ht=new si(U,mt,lt,on),gt=new di(U,ht,mt,on,lt),tn=new ui(U,ct,ft),Ct=new yr(G),vt=new Ts(O,pt,st,ct,on,Ct),yt=new tl(O,G),bt=new rc,St=new uc(st),Tt=new hr(O,pt,W,gt,h,c),wt=new vc(O,gt,ct),sn=new nl(U,lt,ct,W),nn=new _r(U,st,lt),rn=new ci(U,st,lt),lt.programs=vt.programs,O.capabilities=ct,O.extensions=st,O.properties=G,O.renderLists=bt,O.shadowMap=wt,O.state=W,O.info=lt}g!==1009&&(D=new pi(g,t.width,t.height,s,r,a));let fn=new Tc(O,U);this.xr=fn,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&e!==fe&&(fe=e,this.setSize(ce,de,!1))},this.getSize=function(e){return e.set(ce,de)},this.setSize=function(e,n,r=!0){fn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}D.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),W.viewport(ne.copy(ge).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),W.scissor(re.copy(_e).multiplyScalar(it()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){W.setScissorTest(ve=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(z!==null){let t=z.texture.format;e=_.has(t)}if(e){let e=z.texture.type,t=v.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,U.clearBufferuiv(U.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,U.clearBufferiv(U.COLOR,0,b))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),D!==null&&D.dispose(),Tt.dispose(),bt.dispose(),St.dispose(),ft.dispose(),G.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),on.dispose(),sn.dispose(),vt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,bn),K.stop()};function pn(e){e.preventDefault(),at(`WebGLRenderer: Context Lost.`),j=!0}function mn(){at(`WebGLRenderer: Context Restored.`),j=!1;let e=lt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;dn(),lt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function hn(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),G.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ar(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=mt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*it()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*it()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _n(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),xe===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),w=St.get(n),w.init(t),E.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),M!==null&&M.updateLights(w.state.lightsArray),Ce=this.localClippingEnabled,(xe=Ct.init(this.clippingPlanes,Ce))===!0&&Ct.setGlobalState(this.clippingPlanes,t),M!==null&&wt.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),w=E.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){K.stop()}function bn(){K.start()}let K=new Tn;K.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&K.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?K.stop():K.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;M!==null&&M.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=D!==null&&(z===null||n)&&D.begin(O,z);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,z),w=St.get(e,E.length),w.init(t),w.state.textureUnits=ft.getTextureUnits(),E.push(w),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ye.setFromProjectionMatrix(Ee,en,t.reversedDepth),Ce=this.localClippingEnabled,xe=Ct.init(this.clippingPlanes,Ce),C=bt.get(e,T.length),C.init(),T.push(C),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,O.sortObjects)}xn(e,t,0,O.sortObjects),C.finish(),M!==null&&M.updateLights(w.state.lightsArray),O.sortObjects===!0&&C.sort(pe,he),(rt=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&Tt.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Ct.beginShadows();let i=w.state.shadowsArray;if(wt.render(i,e,t),xe===!0&&Ct.endShadows(),(r&&D.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);rt&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(C,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),rt&&Tt.render(e),Sn(C,e,t)}z!==null&&R===0&&(ft.updateMultisampleRenderTarget(z),ft.updateRenderTargetMipmap(z)),r&&D.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),on.resetDefaultState(),B=-1,te=null,E.pop(),E.length>0?(w=E[E.length-1],ft.setTextureUnits(w.state.textureUnits),xe===!0&&Ct.setGlobalState(O.clippingPlanes,w.state.camera)):w=null,T.pop(),C=T.length>0?T[T.length-1]:null,M!==null&&M.renderEnd()};function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=gt.update(e),a=e.material;a.visible&&C.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,tt.z,s,t)}}else a.visible&&C.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),xe===!0&&Ct.setGlobalState(O.clippingPlanes,n),r&&W.viewport(ne.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new ln(1,1,{generateMipmaps:!0,type:e?ue:xt,minFilter:Te,samples:Math.max(4,ct.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:cn.workingColorSpace})}let i=w.state.transmissionRenderTarget[r.id],o=r.viewport||ne;i.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(i),O.getClearColor(ae),(oe=O.getClearAlpha())<1&&O.setClearColor(0xffffff,.5),O.clear(),rt&&Tt.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),xe===!0&&Ct.setGlobalState(O.clippingPlanes,r),wn(e,n,r),ft.updateMultisampleRenderTarget(i),ft.updateRenderTargetMipmap(i),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,q(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(i),ft.updateRenderTargetMipmap(i))}O.setRenderTarget(s,c,l),O.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),O.toneMapping=u}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&q(o,t,n,s,l,c)}}function q(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tr(e,t,n){t.isScene!==!0&&(t=nt);let r=G.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=vt.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,O),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nr(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Co.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ar(e,t,n,r,i){t.isScene!==!0&&(t=nt),ft.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=z===null?O.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:cn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),y=w.state.lights;if(xe===!0&&(Ce===!0||e!==te)){let t=e===te&&r.id===B;Ct.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===er(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?nr(r,t,i,s,h):tr(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,k=C.getUniforms(),A=v.uniforms;if(W.useProgram(C.program)&&(D=E=T=!0),r.id!==B&&(B=r.id,E=!0),T||te!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(U,`projectionMatrix`,e.projectionMatrix),k.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(U,et.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&k.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(U,`sunShadowMap`,y.state.sunShadowMap,ft),y.state.directionalShadowMap.length>0&&k.setValue(U,`directionalShadowMap`,y.state.directionalShadowMap,ft),y.state.spotShadowMap.length>0&&k.setValue(U,`spotShadowMap`,y.state.spotShadowMap,ft),y.state.pointShadowMap.length>0&&k.setValue(U,`pointShadowMap`,y.state.pointShadowMap,ft)),i.isSkinnedMesh){k.setOptional(U,i,`bindMatrix`),k.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(U,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(k.setOptional(U,i,`batchingTexture`),k.setValue(U,`batchingTexture`,i._matricesTexture,ft),k.setOptional(U,i,`batchingIdTexture`),k.setValue(U,`batchingIdTexture`,i._indirectTexture,ft),k.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(U,`batchingColorTexture`,i._colorsTexture,ft));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&tn.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=al()),E){if(k.setValue(U,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&or(A,D),a&&r.fog===!0&&yt.refreshFogUniforms(A,a),yt.refreshMaterialUniforms(A,r,fe,de,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}Co.upload(U,rr(v),A,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Co.upload(U,rr(v),A,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(U,`center`,i.center),k.setValue(U,`modelViewMatrix`,i.modelViewMatrix),k.setValue(U,`normalMatrix`,i.normalMatrix),k.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,C),sn.bind(n,C)}}return C}function or(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){z=e,L=t,R=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,W.viewport(ne),W.scissor(re),W.setScissorTest(ie),B=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(ge).multiplyScalar(fe).round(),re.copy(_e).multiplyScalar(fe).round(),ie=ve;if(n!==0&&(r=P),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(ne),W.scissor(re),W.setScissorTest(ie),i){let r=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}B=-1};function sr(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{W.bindFramebuffer(U.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let f=sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(U.READ_FRAMEBUFFER,o);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await A(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(p),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),W.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,F),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){L=0,R=0,z=null,W.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=cn._getUnpackColorSpace()}},Y={ink:`#2A1A10`,terra:`#C5653D`,terraD:`#A8502B`,terraL:`#D88257`,caramel:`#C97B3D`,caramelD:`#9B5726`,caramelL:`#EDB57A`,pink:`#E2566E`,orange:`#DE7838`,orangeD:`#B95A26`,red:`#C83D24`,redD:`#A11E18`,green:`#3E9B4F`,greenD:`#456B36`,greenL:`#6DBB5A`,soil:`#5A3420`,jacket:`#3B3B3F`,ocre:`#D9902F`,ocreL:`#F6DDA8`,bark:`#7A4424`,barkL:`#A9663A`,blue:`#164BA5`,blueD:`#16307E`,branch:`#B5582F`,yellow:`#F5CE2E`,grey:`#8A8A90`},sl={w:{c:`#FFC928`,l:`#FFE58A`},b:{c:`#D3132B`,l:`#F2606E`}},cl={},ll=(e,t=.78)=>cl[e+t]||(cl[e+t]=new W({color:e,roughness:t,metalness:0})),ul={},dl=(e,t)=>ul[e]||(ul[e]=t());function fl(e,t,n=0,r=0,i=0,a=1,o=1,s=1){let c=new ve(e,ll(t,t===Y.ink?.24:.87));return c.position.set(n,r,i),c.scale.set(a,o,s),c.castShadow=!0,c.receiveShadow=!0,c}var X=(e,t,n,r,i,a,o,s)=>fl(dl(`s`,()=>new fe(1,18,12)),t,n,r,i,e*(a||1),e*(o||1),e*(s||1)),pl=(e,t,n,r,i=0,a=0,o=0)=>fl(new c(e,t,n,32),r,i,a,o),ml=(e,t,n,r=0,i=0,a=0)=>fl(new et(e,t,6,14),n,r,i,a),hl=(e,t,n,r=0,i=0,a=0)=>fl(new bt(e,t,12,32),n,r,i,a),gl=(e,t,n,r,i=0,a=0,o=0)=>fl(new wt(e,t,n),r,i,a,o),_l=(e,t=0,n=0,r=0)=>(e.rotation.set(t,n,r),e);function vl(e,t,n){return e.add(pl(n+.01,n+.02,.05,Y.terraD,0,.025,0)),e.add(pl(n+.015,n+.015,.045,t.c,0,.07,0)),e.add(pl(n,n+.01,.035,t.c,0,.108,0)),e.add(_l(hl(n-.012,.032,t.c,0,.126,0),Math.PI/2)),e.add(pl(n-.01,n-.01,.01,Y.terra,0,.125,0)),.13}function yl(e,t,n,r,i=0){e.add(pl(r,r*.92,.06,t.c,0,n+.03,i));for(let a=0;a<5;a++){let o=a/5*Math.PI*2;e.add(fl(dl(`cone`,()=>new an(.026,.07,10)),t.c,Math.sin(o)*r*.85,n+.09,i+Math.cos(o)*r*.85))}e.add(X(.018,t.l,0,n+.035,i+r+.005))}var bl={p:function(e){let t=new x,n=vl(t,e,.3);t.add(_l(ml(.032,.12,Y.caramel,.1,n+.06,-.16),1.1,0,-.5)),t.add(X(.17,Y.caramel,0,n+.14,-.03,1,.95,1.05)),t.add(X(.1,Y.caramelL,0,n+.2,.09,1,1.25,.7));for(let e of[-1,1])t.add(ml(.045,.13,Y.caramel,e*.065,n+.1,.1)),t.add(X(.05,Y.caramelL,e*.065,n+.025,.14,1,.6,1.2)),t.add(_l(X(.065,Y.caramelD,e*.125,n+.38,0,.45,1.25,.85),0,0,e*.35)),t.add(X(.022,Y.ink,e*.058,n+.43,.147)),t.add(X(.007,`#ffffff`,e*.058+.008,n+.44,.167));return t.add(X(.145,Y.caramel,0,n+.39,.02)),t.add(X(.07,Y.caramelL,0,n+.355,.115,1.15,.8,1)),t.add(X(.028,Y.ink,0,n+.38,.185,1.2,.9,1)),t.add(X(.032,Y.pink,0,n+.3,.15,1,.5,.7)),t.add(_l(hl(.105,.026,e.c,0,n+.27,.01),Math.PI/2+.25)),t.add(X(.03,e.l,0,n+.235,.12,1,1,.6)),t},r:function(e){let t=new x,n=vl(t,e,.33);t.add(pl(.11,.15,.08,Y.orangeD,0,n+.04,0)),t.add(pl(.205,.2,.4,Y.orange,0,n+.28,0)),t.add(pl(.212,.212,.045,Y.red,0,n+.16,0)),t.add(pl(.212,.212,.045,Y.red,0,n+.4,0)),t.add(pl(.209,.209,.012,Y.orangeD,0,n+.3,0));let r=fl(new fe(.205,32,16,0,Math.PI*2,0,Math.PI/2),Y.orange,0,n+.48,0,1,.55,1);return t.add(r),t.add(pl(.05,.06,.03,Y.orangeD,0,n+.6,0)),t.add(X(.05,e.c,0,n+.64,0)),t.add(_l(pl(.024,.024,.1,Y.orangeD,0,n+.2,.24),Math.PI/2)),t.add(pl(.02,.02,.05,Y.orangeD,0,n+.175,.28)),t},b:function(e){let t=new x,n=vl(t,e,.32);return t.add(pl(.2,.15,.28,Y.terra,0,n+.14,0)),t.add(pl(.181,.181,.045,e.c,0,n+.13,0)),t.add(pl(.225,.22,.055,Y.terra,0,n+.3,0)),t.add(pl(.2,.2,.01,Y.soil,0,n+.33,0)),[[0,.62,.05],[1.2,.5,.32],[2.4,.55,.3],[3.6,.47,.34],[4.8,.52,.3],[.6,.4,.45],[3,.42,.42]].forEach(([e,r,i],a)=>{let o=new x;o.position.set(Math.sin(e)*.06,n+.32,Math.cos(e)*.06),o.rotation.set(0,e,0,`YXZ`);let s=new x;s.rotation.x=i,o.add(s);let c=fl(new _e([[0,-.5],[.055,-.38],[.082,-.14],[.073,.13],[.043,.34],[0,.5]].map(([e,t])=>new tt(e,r*t)),16),a%2?Y.greenD:Y.green,0,r/2,0,1,1,.38);s.add(c);let l=fl(new an(.04,r*.8,10),a%2?Y.green:Y.greenL,0,r*.42,.018,1,1,.2);s.add(l),t.add(o)}),t},n:function(e){let t=new x,n=vl(t,e,.34),r=(e,n,r)=>{t.add(_l(hl(r,.045,Y.ink,0,e,n),0,Math.PI/2)),t.add(_l(pl(r*.45,r*.45,.1,Y.ocre,0,e,n),0,0,Math.PI/2))};r(n+.13,-.12,.1),r(n+.46,.19,.09),t.add(_l(ml(.025,.36,Y.grey,0,n+.3,.04),-.85)),t.add(_l(ml(.075,.26,Y.red,0,n+.3,0),-.95)),t.add(_l(gl(.13,.06,.16,Y.ink,0,n+.3,-.1),-.6)),t.add(_l(ml(.085,.15,Y.jacket,0,n+.44,-.1),.35));for(let e of[-1,1])t.add(_l(ml(.03,.2,Y.jacket,e*.09,n+.47,.04),-1.25)),t.add(_l(ml(.035,.15,Y.jacket,e*.07,n+.3,-.03),-.5)),t.add(X(.03,Y.ink,e*.1,n+.5,.15));t.add(_l(ml(.012,.2,Y.grey,0,n+.52,.15),0,0,Math.PI/2)),t.add(X(.119,Y.red,0,n+.64,-.08)),t.add(X(.075,Y.ink,0,n+.63,-.01,1,.7,.8));let i=gl(.095,.14,.023,Y.ink,.075,n+.585,.17);return i.name=`celular`,t.add(i),t.add(X(.043,Y.yellow,0,n+.46,.29)),t.add(gl(.22,.2,.2,e.c,0,n+.5,-.27)),t.add(gl(.02,.1,.01,Y.ink,0,n+.5,-.16)),t.add(gl(.1,.02,.01,Y.ink,0,n+.5,-.16)),t},q:function(e){let t=new x,n=vl(t,e,.34);t.add(pl(.22,.25,.22,Y.bark,0,n+.11,0));for(let e=0;e<10;e++){let r=e/10*Math.PI*2;t.add(_l(gl(.025,.2,.02,Y.barkL,Math.sin(r)*.232,n+.1,Math.cos(r)*.232),0,r))}t.add(pl(.225,.225,.02,Y.barkL,0,n+.225,0)),t.add(_l(hl(.12,.008,Y.bark,0,n+.236,0),Math.PI/2));let r=n+.235;t.add(_l(ml(.032,.22,Y.ocre,.19,r-.02,-.02),.3,0,.25)),t.add(X(.15,Y.ocre,0,r+.14,-.03,1,1.12,1));for(let e of[-1,1])t.add(X(.095,Y.ocre,e*.1,r+.08,-.03));t.add(X(.09,Y.ocreL,0,r+.17,.09,1,1.35,.6));for(let e of[-1,1])t.add(ml(.042,.14,Y.ocre,e*.065,r+.09,.1)),t.add(X(.048,Y.ocreL,e*.065,r+.02,.14,1,.6,1.2)),t.add(X(.045,Y.ocre,e*.1,r+.48,0,1,1,.6)),t.add(X(.025,Y.ink,e*.1,r+.48,.02,1,1,.4)),t.add(X(.024,`#F7D24A`,e*.052,r+.41,.115,1,.7,.6)),t.add(X(.014,Y.ink,e*.052,r+.41,.128));t.add(X(.13,Y.ocre,0,r+.38,.02,1.15,.95,1)),t.add(X(.066,Y.ocreL,0,r+.335,.11,1.25,.8,.9)),t.add(X(.026,`#5A2E1A`,0,r+.365,.17,1.2,.8,1));let i=[],a=(e,t,n,r,a,o,s,c,l,u=()=>!0)=>{for(let d=0;d<s;d++){let s=(d*.618+c)%1,f=(d*.381+c*1.7)%1,p=s*Math.PI*2,m=.35+f*1.9,h=Math.sin(m)*Math.cos(p),g=Math.cos(m),_=Math.sin(m)*Math.sin(p);_>l&&u(h,g,_)&&i.push([e+h*r,t+g*a,n+_*o,d%3==0?.022:.015])}};a(0,r+.14,-.03,.151,.168,.151,55,.13,-.35),a(0,r+.4,.02,.15,.124,.131,30,.41,-.6,(e,t,n)=>t>.35&&n<.75||Math.abs(e)>.8);for(let e of[-1,1])[[.12,.2,.06],[.14,.1,.03],[.1,.04,.1],[.065,.15,.13],[.065,.07,.14],[.1,.29,.07],[.115,.38,.07],[.05,.47,.085]].forEach(([t,n,a],o)=>i.push([e*t,r+n,a,o%2?.016:.021]));return i.push([0,r+.49,.07,.014]),i.forEach(([e,n,i,a])=>{let o=new H(e,n-(n>r+.3?r+.4:r+.14),i-(n>r+.3?.02:-.03)).normalize(),s=X(a*1.25,`#9E5E16`,e,n,i,1,1,.5);s.lookAt(s.position.clone().add(o)),t.add(s);let c=new H().crossVectors(o,new H(0,1,0)).normalize(),l=new H().crossVectors(o,c);for(let r=0;r<5;r++){let s=r/5*Math.PI*2,u=a*1.25,d=new H(e,n,i).addScaledVector(c,Math.cos(s)*u).addScaledVector(l,Math.sin(s)*u).addScaledVector(o,.004);t.add(X(a*.42,Y.ink,d.x,d.y,d.z))}}),t.add(_l(hl(.11,.025,e.c,0,r+.27,.01),Math.PI/2+.2)),t.add(X(.028,e.l,0,r+.24,.12,1,1,.6)),yl(t,e,r+.48,.085),t},k:function(e){let t=new x,n=vl(t,e,.33);t.add(pl(.05,.065,.26,Y.branch,0,n+.13,-.02));for(let e of[-1,1])t.add(_l(ml(.04,.2,Y.branch,e*.09,n+.34,-.02),0,0,e*-.65)),t.add(X(.045,Y.branch,e*.165,n+.43,-.02));t.add(_l(ml(.05,.3,Y.blueD,0,n+.28,-.1,1.5,1,.5),-.25)),t.add(X(.12,Y.blue,0,n+.5,0,1,1.45,1));for(let e of[-1,1])t.add(_l(X(.09,Y.blueD,e*.095,n+.48,-.02,.45,1.55,1),0,0,e*.12)),t.add(X(.03,Y.ink,e*.045,n+.32,.06,1,.7,1.3)),t.add(_l(hl(.024,.009,Y.yellow,e*.07,n+.76,.055),0,e*1.15)),t.add(X(.013,Y.ink,e*.078,n+.76,.066));return t.add(X(.115,Y.blue,0,n+.74,.02)),t.add(X(.05,Y.yellow,0,n+.68,.09,1.2,.7,.9)),t.add(X(.065,Y.ink,0,n+.715,.13,.8,1,1.15)),t.add(_l(fl(dl(`beak`,()=>new an(.04,.09,12)),Y.ink,0,n+.66,.18),Math.PI*.85)),t.add(X(.045,`#3a3a3a`,0,n+.665,.115,.9,.8,1)),yl(t,e,n+.84,.075),t}},xl={arara:{junta:[-.027,.775,.03],cor:{w:`#d99a1c`,b:`#f0dfc4`},olhos:[[-.074,.854,.117,.018,.019,.012,-52,4],[.01,.854,.124,.018,.019,.012,40,4]]},onca:{junta:[.005,.715,.02],cor:{w:`#e08a26`,b:`#e08a26`},olhos:[[-.049,.878,.116,.031,.019,.014,-32,14],[.058,.878,.116,.031,.019,.014,32,14]],lingua:[.003,.822,.196]},caramelo:{junta:[0,.7,.02],cor:{w:`#dc6a34`,b:`#8a4b26`},olhos:[[.047,.894,.136,.031,.032,.017,26,22],[-.09,.859,.128,.031,.032,.017,-38,14]]}},Sl=()=>dl(`rosto`,()=>new fe(1,18,12)),Cl=Math.PI/180;function wl(e,t,n=`w`){if(e===`filtro`)return Tl(t.torneira);let r=xl[e],i=t.cabeca;if(!r||!i)return null;let a=[],o=([e,t,n],a)=>{let o=new x,s=new ve(Sl(),ll(a));return s.raycast=()=>{},o.position.set(e-r.junta[0],t-r.junta[1],n-r.junta[2]),o.add(s),o.visible=!1,i.add(o),o};for(let e of r.olhos){let t=o(e,r.cor[n]);t.rotation.set(-e[7]*Cl,e[6]*Cl,0,`YXZ`);let i=new ve(Sl(),ll(`#2a1a12`));i.raycast=()=>{},t.add(i),a.push([t,e])}let s=r.lingua&&o(r.lingua,`#e8747c`);return({olho:e=0,lingua:t=0}={})=>{for(let[t,n]of a){t.visible=e>.04,t.children[0].scale.set(n[3],n[4]*e,n[5]),t.children[0].position.y=n[4]*(1-e);let r=n[4]*(1-2*e)+.004;t.children[1].position.set(0,r*.8,n[5]*.55),t.children[1].scale.set(n[3]*.86*Math.sqrt(Math.max(.05,1-(r*.8/n[4])**2)),.0035,n[5]*.5)}s&&(s.visible=t>.04,s.children[0].scale.set(.016,.007,.03*t),s.children[0].position.set(0,-.008*t,.018*t))}}function Tl(e){let t=new ve(Sl(),new W({color:`#58c4e6`,roughness:.2}));return t.raycast=()=>{},t.visible=!1,t.scale.setScalar(1e-4),e.add(t),({gota:e=0}={})=>{if(t.visible=e>.02&&e<.98,!t.visible)return;let n=Math.min(1,e/.45),r=Math.max(0,(e-.45)/.3),i=Math.max(0,(e-.75)/.25),a=.02*n;t.position.set(0,-.058-.163*Math.min(1,r*r),.078),t.scale.set(a*(1+1.6*i)*(1-i*.6),i?a*.3*(1-i):a*(1+.35*(r>0&&r<1)),a*(1+1.6*i)*(1-i*.6))}}var El=Math.PI/180,eu=()=>new ae,tu=new L,nu=(e,t,n,r,i=`YXZ`)=>r.setFromEuler(tu.set(e*El,t*El,n*El,i)),ru=class{constructor(e){this.ossos=Object.keys(e.ossos).filter(t=>!e.rabo.includes(t)),this.pai=e.ossos,this.rabo=e.rabo,this.ponta=e.ponta,this.repouso=e.repouso,this.soltas=e.soltas||[],this.crescem=e.crescem||[],this.ordem=e.ordem||{};let t=3+this.ossos.length*3+this.rabo.length*2,n=t+this.soltas.length*3;this.n=n+this.crescem.length,this.i={},this.ossos.forEach((e,t)=>this.i[e]=3+t*3),this.rabo.forEach((e,t)=>this.i[e]=3+this.ossos.length*3+t*2),this.soltas.forEach((e,n)=>this.i[e+`@`]=t+n*3),this.crescem.forEach((e,t)=>this.i[e+`*`]=n+t)}pose(e={}){let t=new Float32Array(this.n);e.raiz&&t.set(e.raiz,0);for(let n of this.ossos){let r=this.i[n],i=e[n];if(i===void 0){let e=this.pai[n];e&&t.copyWithin(r,this.i[e],this.i[e]+3)}else typeof i==`number`?t[r]=i:t.set(i,r)}this.rabo.forEach((n,r)=>t.set(e.rabo?e.rabo[Math.min(r,e.rabo.length-1)]:this.repouso[r],this.i[n]));for(let n of this.soltas)e[n+`@`]&&t.set(e[n+`@`],this.i[n+`@`]);for(let n of this.crescem)t[this.i[n+`*`]]=e[n+`*`]??1;return t}};function iu(e,t,n,r){for(let i=0;i<e.length;i++)e[i]=t[i]+(n[i]-t[i])*r;return e}var au=e=>e*e*(3-2*e);function ou(e,t,n){let r=0;for(;r<t.length-1&&n>=t[r+1][0];)r++;let i=t[r],a=t[r+1];if(!a)return e.set(i[1]),e;let o=Math.min(1,Math.max(0,(n-i[0])/(a[0]-i[0])));return iu(e,i[1],a[1],(a[2]||au)(o))}var Z=(e,t,n)=>au(Math.min(1,Math.max(0,(e-t)/(n-t))));function su(e,t,n,r,i,a){let o=Math.min(1,Math.max(0,(e-t)/(n-t)));return r+(i-r)*o+a*4*o*(1-o)}var cu=(e,t,n)=>e<t?0:-n*Math.sin((e-t)*26)*Math.exp(-(e-t)*11);function lu(e){let t=e.length,n=[],r=[];for(let r=0;r<t-1;r++)n.push((e[r+1][1]-e[r][1])/Math.max(1e-6,e[r+1][0]-e[r][0]));for(let e=0;e<t;e++)r.push(e===0?n[0]:e===t-1?n[t-2]:n[e-1]*n[e]<=0?0:2*n[e-1]*n[e]/(n[e-1]+n[e]));return n=>{if(n<=e[0][0])return e[0][1];let i=0;for(;i<t-1&&n>=e[i+1][0];)i++;if(i===t-1)return e[i][1];let a=e[i+1][0]-e[i][0],o=(n-e[i][0])/a,s=o*o,c=s*o;return(2*c-3*s+1)*e[i][1]+(c-2*s+o)*a*r[i]+(3*s-2*c)*e[i+1][1]+(c-s)*a*r[i+1]}}function uu(e){e=e.slice().sort((e,t)=>e[0]-t[0]).filter((e,t,n)=>t===n.length-1||n[t+1][0]-e[0]>.004);let t=e.length,n=e.map((n,r)=>{if(n[2]!==void 0)return n[2];if(!r||r===t-1)return 0;let i=(n[1]-e[r-1][1])/(n[0]-e[r-1][0]),a=(e[r+1][1]-n[1])/(e[r+1][0]-n[0]);return i*a<=0?0:2*i*a/(i+a)});return r=>{if(r<=e[0][0])return e[0][1];let i=0;for(;i<t-1&&r>=e[i+1][0];)i++;if(i===t-1)return e[i][1];let a=e[i+1][0]-e[i][0],o=(r-e[i][0])/a,s=o*o,c=s*o;return(2*c-3*s+1)*e[i][1]+(c-2*s+o)*a*n[i]+(3*s-2*c)*e[i+1][1]+(c-s)*a*n[i+1]}}function du(e,t,n,r,i){let a=i?new H(...i):fu,o=Math.ceil(n*90)+1,s=n/(o-1),c=[],l=[],u=new H;for(let e=0;e<o;e++){let{cabeca:n,base:r}=t(e*s);n.updateWorldMatrix(!0,!1),c.push(r.clone().applyMatrix4(n.matrixWorld)),l.push(u.setFromMatrixColumn(n.matrixWorld,2).clone().normalize())}for(let e=0;e<2;e++)for(let e=1,t=c[0].clone();e<o-1;e++){let n=c[e].clone();c[e].multiplyScalar(2).add(t).add(c[e+1]).divideScalar(4),t=n}let d=new Float32Array(o),f=new Float32Array(o),p=s/6,m=.05,h=0,g=0,_=0,v=0;for(let e=1;e<o-1;e++){let t=Math.max(-60,Math.min(60,(c[e+1].y-2*c[e].y+c[e-1].y)/s/s)),n=Math.max(0,e-3),i=Math.min(o-1,e+3),a=u.copy(c[i]).sub(c[e]).divideScalar(Math.max(1,i-e)).sub(c[e].clone().sub(c[n]).divideScalar(Math.max(1,e-n))).divideScalar(s*s*3).dot(l[e]);for(let e=0;e<6;e++){let e=-24-t-14*h/m;(h>0||e>0)&&(g+=e*p,h+=g*p),h<=0&&(h=0,g=g<-.45?-g*.4:0),h>m&&(h=m,g=Math.min(g,0)),v+=(-420*_-19*v-1.6*Math.max(-40,Math.min(40,a)))*p,_=Math.max(-.3,Math.min(.3,_+v*p))}d[e]=h/r,f[e]=_*(.4+.6*Math.min(1,h/.06))}return(t,r)=>{let i=Math.min(o-1.001,Math.max(0,t/s)),c=i|0,l=i-c,u=1-Z(t,n*.95,n);e.position.copy(r).addScaledVector(a,(d[c]+(d[c+1]-d[c])*l)*u),e.rotation.set((f[c]+(f[c+1]-f[c])*l)*u,0,0)}}var fu=new H(0,.936,-.351),pu=class{constructor(e,t){this.molde=t,this.osso={},this.base=new H,this.abs={},e.traverse(e=>{e.isBone&&e.name in t.pai&&(this.osso[e.name]=e),e.name===`coroa`&&(this.coroa=e),e.name===`tronco`&&(this.tronco=e)}),this.raiz=this.osso[t.ossos[0]],this.base.copy(this.raiz.position);for(let e in t.pai)this.abs[e]=eu();this.coroa&&(this.coroaBase=this.coroa.position.clone()),this.v=t.pose(),this.tq=eu(),this.qq=eu(),this.lugar=t.soltas.map(e=>this.osso[e].position.clone()),this.rep=t.rabo.map((e,n)=>{let r=(n<t.rabo.length-1?this.osso[t.rabo[n+1]].position.clone():new H(...t.ponta)).normalize();return[Math.atan2(r.x,r.z)/El,Math.asin(r.y)/El]}),this.inv=this.rep.map(([e,t])=>nu(-t,e,0,eu()).invert())}aplica(e){let t=this.molde;this.raiz.position.set(this.base.x+e[0],this.base.y+e[1],this.base.z+e[2]);for(let n of t.ossos){let r=t.i[n],i=nu(e[r],e[r+1],e[r+2],this.abs[n],t.ordem[n]),a=t.pai[n];a?this.osso[n].quaternion.copy(this.tq.copy(this.abs[a]).invert().multiply(i)):this.osso[n].quaternion.copy(i)}t.soltas.forEach((n,r)=>{let i=t.i[n+`@`],a=this.lugar[r];this.osso[n].position.set(a.x+e[i],a.y+e[i+1],a.z+e[i+2])});for(let n of t.crescem)this.osso[n].scale.setScalar(Math.max(.001,e[t.i[n+`*`]]));t.rabo.forEach((n,r)=>{let i=t.i[n],a=nu(-e[i+1],e[i],0,this.abs[n]).multiply(this.inv[r]);this.osso[n].quaternion.copy(this.tq.copy(this.abs[t.pai[n]]).invert().multiply(a))})}},mu=new ru({ossos:{quadril:null,peito:`quadril`,cabeca:`peito`,orelhaE:`cabeca`,orelhaD:`cabeca`,bracoE:`peito`,maoE:`bracoE`,bracoD:`peito`,maoD:`bracoD`,coxaE:`quadril`,peE:`coxaE`,coxaD:`quadril`,peD:`coxaD`,rabo1:`quadril`,rabo2:`rabo1`,rabo3:`rabo2`,rabo4:`rabo3`},rabo:[`rabo1`,`rabo2`,`rabo3`,`rabo4`],ponta:[.048,.001,.102],repouso:[[-146,-80],[-64.5,-2.8],[-25,0],[25,.5]]}),hu={sentada:{},agacha:{quadril:14,peito:30,cabeca:-4,bracoE:-32,maoE:20,bracoD:-32,maoD:20,coxaE:0,coxaD:0,orelhaE:-18,orelhaD:-18}},gu={sentada:.1749,agacha:.1483},_u=Object.fromEntries(Object.entries(hu).map(([e,t])=>[e,mu.pose({...t,raiz:[0,gu.sentada-gu[e],0]})])),vu=_u.sentada,yu=mu.pose({quadril:3,peito:7,cabeca:-2,orelhaE:8,orelhaD:8}),bu=mu.pose({quadril:8,peito:20,cabeca:52,orelhaE:26,orelhaD:26}),xu=mu.pose({quadril:-1,peito:-3,cabeca:-13,orelhaE:-16,orelhaD:-16}),Su=mu.pose({quadril:1,peito:5,cabeca:[17,9,7],orelhaE:[26,9,14],orelhaD:[26,9,0]}),Cu=(e,t,n,r)=>{for(let i of[`cabeca`,`orelhaE`,`orelhaD`])e[mu.i[i]]+=t,e[mu.i[i]+1]+=n,e[mu.i[i]+2]+=r},wu=(e,t)=>Math.abs(Math.sin(e*12.9+t*78.2))*43758.5%1,Tu=(e,t)=>{let n=3.4+1.3*wu(3,t),r=(e+t)%n;return Math.max(0,1-Math.abs(r-.09)/.085,wu(Math.floor((e+t)/n),t)<.3?1-Math.abs(r-.33)/.085:0)},Eu=Math.PI/180,{sin:ed,cos:td,atan2:nd,hypot:rd,max:id,min:ad,PI:od,abs:sd}=Math,cd={quadril:[.315,-.19],ventre:[.325,-.03],peito:[.325,.12],pescoco:[.362,.15],cabeca:[.486,.258],braco:[.285,.165],antebraco:[.165,.125],mao:[.05,.15],solaF:[0,.178],coxa:[.305,-.195],canela:[.185,-.125],pe:[.095,-.245],dedo:[.024,-.205],solaT:[0,-.19]},ld={quadril:null,ventre:`quadril`,peito:`ventre`,pescoco:`peito`,cabeca:`pescoco`};for(let e of`ED`)Object.assign(ld,{[`braco`+e]:`peito`,[`antebraco`+e]:`braco`+e,[`mao`+e]:`antebraco`+e,[`coxa`+e]:`quadril`,[`canela`+e]:`coxa`+e,[`pe`+e]:`canela`+e,[`dedo`+e]:`pe`+e});for(let e=1;e<7;e++)ld[`rabo`+e]=e>1?`rabo`+(e-1):`quadril`;var ud=new ru({ossos:ld,rabo:[],ponta:[0,0,0]}),dd=new ru({ossos:{...ld,orelhaE:`cabeca`,orelhaD:`cabeca`,lingua:`cabeca`},rabo:[],ponta:[0,0,0]}),fd=(e,[t,n])=>{let r=td(e*Eu),i=ed(e*Eu);return[t*r-n*i,t*i+n*r]},pd=(e,t)=>[e[0]+t[0],e[1]+t[1]],md=(e,t)=>[e[0]-t[0],e[1]-t[1]],hd=e=>nd(e[1],e[0])/Eu,gd=e=>rd(e[0],e[1]),_d=e=>((e+180)%360+360)%360-180;function vd(e,t,n,r,i,a,o=-999){let s=md(r,n),c=md(i,r),l=gd(s),u=gd(c),d=md(t,e),f=ad(l+u-1e-4,id(sd(l-u)+.012,gd(d))),p=Math.acos(id(-1,ad(1,(l*l+f*f-u*u)/(2*l*f))))/Eu,m=hd(d),h=id(o,(m+360)%360+a*p),g=pd(e,[l*td(h*Eu),l*ed(h*Eu)]),_=hd(md(pd(e,[td(m*Eu)*f,ed(m*Eu)*f]),g)),v=pd(g,[u*td(_*Eu),u*ed(_*Eu)]);return[_d(h-hd(s)),_d(_-hd(c)),gd(md(v,t))]}var yd=[`TE`,`TD`,`FE`,`FD`];function bd(e,t,n={},r=ud){let i=new Float32Array(r.n),a=r.i,o=(e,t,n=0,r=0)=>{let o=a[e];i[o]=t,i[o+1]=n,i[o+2]=r},s={falta:0,patas:{}},c=(e,n)=>{let r=t[e],i=0;for(;i<r.length-1&&n>=r[i+1].t0;)i++;let a=r[i],o=r[i+1];if(n<=a.t1||!o){let e=ad(1,id(0,(n-a.t0)/id(.01,a.cd||a.t1-a.t0)));return{x:a.x+(a.corre||0)*e*(2-e),y:a.h,u:e,no:1}}let s=(n-a.t1)/(o.t0-a.t1),c=a.x+(a.corre||0),l=(s**+(o.jeito||1))**2*(3-2*s**+(o.jeito||1)),u=(o.alto??.085)*ad(1,(o.t0-a.t1)/.1);return{x:c+(o.x-c)*(l*.8+s*.2),y:a.h+(o.h-a.h)*Z(s,a.h>o.h?.35:0,a.h>o.h?1:.6)+u*ed(od*s**.8),u:s,no:0}};return{info:s,pata:c,junta:(t,n)=>{let r=e.incl(n),i=e.arco(n),a=[0,cd.ventre[1]+e.dz(n)],o=t[0]===`F`,s=o?r+i:r-i,c=o?pd(a,fd(r,md(cd.peito,cd.ventre))):md(a,fd(s,md(cd.ventre,cd.quadril)));return e.x(n)+pd(c,fd(s,o?md(cd.braco,cd.peito):md(cd.coxa,cd.quadril)))[1]},pose(t){let r=e.x(t),l=e.incl(t),u=e.arco(t),d=l-u,f=l+u,p=[e.y(t),cd.ventre[1]+e.dz(t)],m=md(p,fd(d,md(cd.ventre,cd.quadril))),h=pd(p,fd(l,md(cd.peito,cd.ventre)));i[0]=e.lado?.(t)||0,i[1]=m[0]-cd.quadril[0],i[2]=m[1]-cd.quadril[1],o(`quadril`,d,e.gingado?.(t)||0),o(`ventre`,l),o(`peito`,f),o(`pescoco`,e.pesc(t)),o(`cabeca`,e.cab(t),e.olha?.(t)||0,e.torto?.(t)||0),s.falta=0;for(let i of yd){let a=i[1],l=i[0]===`F`,u=n[i]?.(t)||c(i,t),p=l?0:e.senta?.(t)||0,g=[u.y,u.x-r+.07*p];if(s.patas[i]=u,l){let e=pd(h,fd(f,md(cd.braco,cd.peito))),t=g[1]-e[1],n=u.pulso??(u.no?34*Z(-t,.05,.19):34+42*ed(od*ad(1,u.u*1.25))-40*Z(u.u,.5,1)),[r,i,c]=vd(e,pd(g,fd(n,md(cd.mao,cd.solaF))),cd.braco,cd.antebraco,cd.mao,1);o(`braco`+a,r),o(`antebraco`+a,i),o(`mao`+a,n),s.falta=id(s.falta,u.no?c:0)}else{let e=pd(m,fd(d,md(cd.coxa,cd.quadril))),t=g[1]-e[1],n=u.no?(-6+52*Z(-t,-.12,.22))*(1-p)-50*p:46+26*ed(od*ad(1,u.u*1.3))-62*Z(u.u,.35,1),r=u.no?0:34*ed(od*u.u),[i,c,l]=vd(e,pd(pd(g,fd(r,md(cd.dedo,cd.solaT))),fd(n,md(cd.pe,cd.dedo))),cd.coxa,cd.canela,cd.pe,-1,u.no?40:40+60*ad(1,3*u.u,5*(1-u.u)));o(`coxa`+a,i),o(`canela`+a,c),o(`pe`+a,n),o(`dedo`+a,r),s.falta=id(s.falta,u.no?l:0)}}for(let n=1;n<7;n++){let r=t-n*.034;o(`rabo`+n,e.rabo(r,n)-.55*(e.incl(r)-e.arco(r)),e.balanca?.(r,n)||0,e.abana?.(r,n)||0)}if(a.orelhaE){let n=e.cab(t),r=e.orelha(t),i=e.torto?.(t)||0,a=e.olha?.(t)||0;o(`orelhaE`,n,a,i+r),o(`orelhaD`,n,a,i-r),o(`lingua`,n-r*.5,a,i)}return i}}}var xd=(e,...t)=>n=>t.reduce((e,[t,r],i)=>e+t*td(2*od*(i+1)*(n-r)),e),Sd={toca:{TE:0,TD:.11,FE:.47,FD:.56},dura:.26,arco:xd(1,[13,.96],[2.5,.22]),incl:xd(2,[8,.6],[1.4,.25]),y:xd(-.004,[.01,.34],[.011,.25]),pesc:xd(12,[11,.55],[4.5,.22]),cab:xd(6,[9,.53],[4,.22])},Cd=10,{PI:wd,sin:Td,cos:Ed,abs:ef,sqrt:tf,min:nf,max:rf,round:af}=Math,of=wd/180,sf=(e,[t,n])=>[t*Ed(e*of)-n*Td(e*of),t*Td(e*of)+n*Ed(e*of)],cf=(e,t)=>[e[0]-t[0],e[1]-t[1]],lf=(e,t,n,r,i)=>Z(e,t,n)*(1-Z(e,r,i)),uf=e=>e<2?`curto`:e<4?`medio`:`longo`;function df({molde:e,pronta:t,quadril:n,peito:r,cabeca:i,junta:a,jp:o=cd.pescoco,jc:s=cd.cabeca,incl:c,arco:l,pesc:u}){let d=e.i,f=(e,t)=>[e[0]+t[0],e[1]+t[1]],p=t[d.cabeca],m=cf(cf(cf(f(f(f([n[0]+t[1],n[1]+t[2]],sf(t[d.quadril],r)),sf(t[d.peito],i)),sf(p,a)),sf(u,cf(s,o))),sf(c+l,cf(o,cd.peito))),sf(c,cf(cd.peito,cd.ventre)));return{y:m[0],dz:m[1]-cd.ventre[1],incl:c,arco:l,pesc:u,cab:p}}function ff(e){let{ALTURA:t,TOPO:n,MOLDE:r,SENTADA:i,PRONTA:a,SENTA:o}=e,s=new Float32Array(r.n);function c(c,l,u,d,f){let p={x:[],y:[],dz:[],incl:[],arco:[],pesc:[],cab:[]},m={TE:[],TD:[],FE:[],FD:[]},h=[],g=ef(f)>.4,_=(e,t)=>{for(let n in t)Array.isArray(t[n])?p[n].push([e,...t[n]]):p[n].push([e,t[n]])},v=(e,t,n,r,i)=>m[e].push({t0:t,t1:99,x:n,h:r,...i}),y=(e,t)=>{m[e].at(-1).t1=t},b=(e,t,n)=>{v(`FE`,e,t+.115,n),v(`FD`,e,t+.095,n),v(`TE`,e,t-.075,n),v(`TD`,e,t-.06,n)},x=[],S=[],C=()=>0,w=()=>0,T,E=()=>1,D=0,O,k,A={},j=.12,M=j;if(_(M,{...o,x:0,y:[o.y,-.7],incl:[o.incl,260]}),b(-1,0,n),g){let e=M+.07,t=e+.16;_(e,{y:[n+.245,.75],dz:0,incl:-14,arco:12,pesc:-10}),_((e+t)/2,{y:n+.285,incl:-8,arco:6}),_(t,{y:[n+.245,-.75],incl:0,arco:10}),yd.forEach(t=>y(t,e)),b(t,0,n),T=n=>Z(n,e-.01,t+.01),h.push([e,`passo`],[t,`passo`]),M=t+.06}else T=e=>Z(e,j,.24),M+=.1;_(M,{x:0,y:n+.195,dz:0,incl:3,arco:17,pesc:20,cab:5});let N=(e,t,n,r,i,a,o,s={})=>{let c=e+.11,l=n+.335,u=.13,d=r,f=(d+tf(rf(0,d*d-20*(a-l))))/Cd,p=(i-t-u)/f;return _(e-.03,{x:t}),_(c,{x:[t+u,p],y:[l,d],incl:-20,arco:-12,pesc:-8,cab:-7}),_(c+f,{x:[i,o??p],y:[a,d-Cd*f],incl:s.incl??13,arco:s.arco??-5,pesc:24,cab:13}),f>.24&&_(c+f*.5,{incl:-2,arco:s.meio??7,pesc:8,cab:6}),y(`FE`,e+.03),y(`FD`,e+.015),y(`TE`,c+.005),y(`TD`,c-.01),h.push([c-.02,`pulo`]),c+f},P=(e,t)=>(e+tf(e*e-20*t))/Cd,F=e.jeito?.(l,u,d)||{},I=F.bote??(l===`medio`&&u===1),ee=d||(F.freia??(l===`longo`&&u===1)),L=d?nf(d===`n`?.86:.74,c-.3):.6;if(F.prepara&&(M=F.prepara(_,M,h)),I){let e=M;M+=.3,_(M,{x:0,y:n+.2,dz:0,incl:6,arco:14,pesc:40,cab:19}),S.push(t=>17*Td((t-e)*42)*lf(t,e,e+.06,e+.22,e+.3))}let R=0,z=n,B,te=l===`curto`&&c<(e.perto||.8)||!d&&(l===`curto`||I),ne=e=>{O=t=>1-Z(t,e,e+.2)};if(!te){let e=I?1.7:.55,t=P(e,.3-(n+.335)),r=P(2.3,n+.325-.335),i=.3,a=l===`longo`?4.2:2.5,o=.13,s=ee?c-L:c-.1,u=e=>(s-o)/(ee?t+(e?i*e:0)+.095:t+i*(e-.08)+r),f=e=>{let t=u(e)-a;return t>0?t*2.2:-t},p=+!ee,m=l===`curto`||I?0:5;for(let e=p;e<=m;e++)f(e)<f(p)&&(p=e);let g=u(p),b=M,S=N(M,0,n,e,o+g*t,.3);ne(b+.2),h.push([S,`poeira`],[S,`passo`]);let T=S,E=o+g*t;if(p){let e=e=>S+(e-.45)*i;w=e=>.45+(e-S)/i;for(let t of yd)for(let n=0;n<=p;n++){let r=n+Sd.toca[t];r>.44&&r<p+.3&&(v(t,e(r),null,0),y(t,e(r+Sd.dura)),t===`TE`||t===`FE`)&&h.push([e(r),`passo`])}T=e(p+.37),E+=g*(T-S),C=e=>lf(e,S,S+.07,T-.09,T),_(S+.09,{y:.285,pesc:20,cab:10}),(p>1||ee)&&_(T-.09,{y:.285}),ee&&(T=e(p+.45),E+=g*.08*i)}if(ee){let e=nf(.16,g*.095*.45);if(R=c-L,_(T,{x:[E,g],y:[.3,-.6],incl:6,arco:2,pesc:14,cab:4}),_(T+.11,{y:.235,incl:-15,arco:17,pesc:-14,cab:5}),_(T+.25,{x:R,y:.3,incl:-1,arco:5,pesc:2,cab:3}),[[`FE`,0,.15],[`FD`,.02,.13],[`TE`,.06,-.13],[`TD`,.08,-.11]].forEach(([t,n,r])=>v(t,T+n,R+r-e*(r>0?1:.8),0,{corre:e*(r>0?1:.8),cd:.2})),h.push([T+.03,`poeira`],[T+.1,`poeira`],[T+.02,`passo`]),d)M=T+.24;else{let e=T;x.push(t=>-42*Z(t,e,e+.22)),M=T+.3}z=0}else _(T,{x:[E,g]}),R=null,B=T+r,_(T,{y:[.335,2.3],incl:-19,arco:-12,pesc:-8,cab:-7}),_(T+r*.5,{incl:-8,arco:9,pesc:4,cab:4}),_(B,{x:[c-.1,g],y:[n+.325,2.3-Cd*r],incl:11,arco:-3,pesc:22,cab:12}),h.push([T-.02,`pulo`])}if(d&&e.golpe)M=e.golpe({k:_,giros:x,ev:h,t:M,x:R,h:z,v:u,cap:d,acerta:e=>{D=e}});else if(d){let e=u===1&&l===`curto`,t=z,n=R,r=[],i=M,a=i,o=(e,i)=>{r.push([a+.1*i,n+.2,t+.27,40],[a+.17*i,n+.34+.25*e,t+.3+.05*e,-50],[a+.23*i,n+.32+.2*e,t+.12,-10]),_(a+.1*i,{x:n-.01,y:t+.315,incl:-11,arco:5,pesc:-12,cab:0}),_(a+.17*i,{x:n+.13*e,y:t+.3,incl:2,arco:-3,pesc:-14,cab:17}),_(a+.25*i,{pesc:14,cab:12}),D=a+.165*i};r.push([i,n+.15,t,0]),_(i,{x:n,y:t+.3,incl:0,arco:4,pesc:4,cab:4,dz:0}),e&&(o(.55,.8),a+=.2),o(1,1),a+=.31,r.push([a,n+.15,t,0]),_(a,{x:n,y:t+.27,incl:2,arco:9,pesc:10,cab:4});let s=[1,2,3].map(e=>lu(r.map(t=>[t[0],t[e]]))),c={no:0,u:0};A.FD=e=>e<i||e>a?null:(c.x=s[0](e),c.y=s[1](e),c.pulso=s[2](e),c);let d=uu([[i,0],[D-.07,13],[D+.01,-15],[D+.12,0]]);x.push(d),y(`FD`,i),v(`FD`,a,n+.15,t),h.push([D,`golpe`]),M=a}if(R!==null){let e=z>0&&!d?1.15+.42*c:z===0?2.35:1.25;(z===0||d)&&(M+=.07,_(M,{x:R,y:z+.215,incl:5,arco:16,pesc:20,cab:6})),te&&ne(M+.15);let t=M;B=N(M,R,z,e,c-.1,n+.325),ee&&!d&&x.push(e=>42*Z(e,t+.05,B))}let re=d?D+.1:B-.38;if(k=e=>Z(e,re,re+.2),[[`FE`,0,.115],[`FD`,.02,.095],[`TE`,.065,-.075],[`TD`,.08,-.06]].forEach(([e,t,r])=>v(e,B+t,c+r,n)),p.x.at(-1)[2]=nf(2.6,p.x.at(-1)[2]),h.push([B+.02,`pousa`]),M=B+.12,_(M,{x:c+.03,y:n+.2,incl:3,arco:17,pesc:17,cab:9}),g){let e=M+.05,t=e+.16;_(e,{x:c,y:[n+.245,.75],incl:-8,arco:11,pesc:-8,cab:2}),_((e+t)/2,{y:n+.285,incl:-14}),_(t,{y:[n+.245,-.75],incl:-22,arco:12,dz:0}),yd.forEach(t=>y(t,e)),b(t,c,n),E=n=>1-Z(n,e-.01,t+.01),h.push([e,`passo`],[t,`passo`]),M=t+.09}else{let e=M;_(M+.06,{x:c,dz:0}),E=t=>1-Z(t,e,e+.13),M+=.15}let V=M,ie=M+.22;_(M,{...o,x:c});let ae={};for(let e in p)ae[e]=uu(p[e]);let oe=e=>{let t=ae[e];return n=>{let r=C(n);return r?t(n)*(e===`y`?1:1-r)+r*Sd[e](w(n)):t(n)}};for(let e of[`incl`,`arco`,`y`,`pesc`,`cab`])ae[e]=oe(e);ae.senta=e=>rf(1-Z(e,j,.22999999999999998),Z(e,V-.11,V)),ae.gingado=e=>S.reduce((t,n)=>t+n(e),0);let se=e=>1-Z(e,.06,.28)+Z(e,V-.3,V-.07),ce=e=>C(e)?9*C(e)*Td(2*wd*w(e)):0;ae.rabo=(e,t)=>{let n=se(e);return(6+t*2.5+ce(e))*(1-n)-34*n*(t<3?1:.2)},ae.balanca=(e,t)=>(34*t-8)*se(e)+7*Td(e*9-t*.5)*(1-se(e)),e.extra?.(ae,{troca:j,assenta:V,w:C,passo:w,frente:B,dur:ie,cap:d,hit:D});let le=bd(ae,m,A,e.corpo);for(let e of yd)for(let t of m[e])t.x===null&&(t.x=le.junta(e,(t.t0+t.t1)/2)+(e[0]===`F`?.015:.03));for(let e of yd)m[e].forEach((t,n,r)=>{(n?t.t0-r[n-1].t1:0)>.24&&(t.alto=e[0]===`F`?.13:.07,t.jeito=e[0]===`F`?.72:1.45)});h.sort((e,t)=>e[0]-t[0]);let ue={pose:new Float32Array(r.n),esc:1},de=[[0,a],[.22,i]],fe=[[0,i],[j,a]];return{dur:ie,hit:D,junto:!1,eventos:h,troca:j,assenta:V,bicho:le,tr:ae,objeto:F.objeto?.({D:c,troca:j,frente:B,tr:ae,hit:D}),quadro(e){return ue.corre=e>=j&&e<V,ue.corre?(ue.pose=le.pose(e),ue.x=ae.x(e)*t):(ue.pose=s,ou(ue.pose,e<j?fe:de,e<j?e:e-V),ue.x=e<j?0:c*t),ue.y=0,ue.vira=T(e)*E(e),ue.giro=ue.corre?x.reduce((t,n)=>t+n(e),0):0,ue.sai=O(e),ue.entra=k(e),ue}}}function l(t){let n=.15,o=.45,s=.6,c=.9,l=[[0,i],[.08,a],[n,a],[.27,i],[o,i],[.51,a],[.67,i]],u=lu([[0,0],[n,0],[o,t*.93],[s,t],[c,t]]),d={pose:new Float32Array(r.n),corre:!1,vira:0,sai:1,entra:0};return{dur:c,hit:0,junto:!0,eventos:[[n,`pulo`],[o,`poeira`],[o,`pousa`]],quadro(t){return ou(d.pose,l,t),d.x=u(t),d.y=t<o?su(t,n,o,0,0,.24):su(t,o,s,0,0,.04),e.solto?.(d.pose,t<o?su(t+.03,n,o,0,0,.24)-su(t-.03,n,o,0,0,.24):su(t+.03,o,s,0,0,.04)-su(t-.03,o,s,0,0,.04)),d.giro=0,d.esc=1-.09*lf(t,.03,.12,n,.2)+cu(t,o,.11)+cu(t,s,.04),d}}}return function(e,n,r,i,a=wd){let o=uf(n);return o===`curto`&&!r&&!i?l(e):c(e/t,o,r,i,a)}}var pf=iu(new Float32Array(mu.n),vu,_u.agacha,1),mf=ff({ALTURA:1.4,TOPO:.2165,MOLDE:mu,SENTADA:vu,PRONTA:pf,SENTA:df({molde:mu,pronta:pf,quadril:[.3315,-.09],peito:[.14,.07],cabeca:[.235,.04],junta:[.0835,-.01],incl:-52,arco:14,pesc:-20})}),hf=new ru({ossos:{quadril:null,peito:`quadril`,cabeca:`peito`,orelhaE:`cabeca`,orelhaD:`cabeca`,bracoE:`peito`,maoE:`bracoE`,bracoD:`peito`,maoD:`bracoD`,coxaE:`quadril`,peE:`coxaE`,coxaD:`quadril`,peD:`coxaD`,rabo1:`quadril`,rabo2:`rabo1`,rabo3:`rabo2`,rabo4:`rabo3`},rabo:[`rabo1`,`rabo2`,`rabo3`,`rabo4`],ponta:[-.021,-.001,.048],repouso:[[-110,-44],[-63,-9],[-40,-1.5],[-24,-1]]}),gf=hf.i,_f=hf.pose(),vf=hf.pose({quadril:6,peito:24,cabeca:2,bracoE:-22,maoE:14,bracoD:-22,maoD:14,coxaE:0,coxaD:0}),yf=hf.pose({quadril:-2,peito:-4,cabeca:[-20,0,0]}),bf=hf.pose({quadril:4,peito:12,cabeca:[40,0,6]});function xf(e,t,n,r,i=0){for(let i of[`cabeca`,`orelhaE`,`orelhaD`])e[gf[i]]+=t,e[gf[i]+1]+=n,e[gf[i]+2]+=r;e[gf.orelhaE+2]+=i,e[gf.orelhaD+2]-=i}var Sf=hf.pose({quadril:5,peito:15,cabeca:[43,0,9]}),Cf=.2325,{sin:wf,min:Tf,max:Ef,PI:ep,abs:tp}=Math,np=(e,t,n)=>Tf(n,Ef(t,e)),rp=df({molde:hf,pronta:vf,quadril:[.34,-.09],peito:[.14,.07],cabeca:[.22,.04],junta:[.0798,0],jp:[.362,.145],jc:[.5098,.2501],incl:-54,arco:14,pesc:-14}),ip=[0,-40,-58,-70,-80,-96,-112],ap=[0,40,70,100,125,140,150],op=(e,t,n,r,i,a,o=0)=>s=>{let c=np((s-r)/(i-r),0,1);return{x:e+(t-e)*c,y:.06+o*c+.3*tp(wf(ep*n*c))*(1-.35*c),gira:c*(t-e)/.075,some:s<r||s>a,tam:Z(s,r,r+.06)*(1-Z(s,a-.07,a))}},sp=({D:e,troca:t,frente:n,tr:r})=>i=>{let a=Math.min(r.x(i)+.46-.1*Z(i,n-.25,n),e+.12),o=tp(wf(ep*(i-t)/.24));return{x:a,y:.06+Cf*Ef(1-Z(a,.3,.42),Z(a,e-.36,e-.24))+.2*o,gira:a/.075,some:i<t||i>n+.05,tam:Z(i,t,t+.08)*(1-Z(i,n-.03,n+.05))}},cp=ff({ALTURA:1.04,TOPO:Cf,MOLDE:hf,SENTADA:_f,PRONTA:vf,SENTA:rp,corpo:dd,perto:1,jeito(e,t,n){return n?{}:e===`curto`?t===1?{prepara(e,t,n){let r=(n,r)=>e(t+n,{x:.04+r,y:.4675,incl:13,arco:4,pesc:44,cab:27});return r(.14,0),r(.22,.012),e(t+.22,{cab:20}),r(.3,0),e(t+.38,{cab:20}),r(.46,.012),n.push([t+.16,`fareja`],[t+.32,`fareja`]),e(t+.6,{x:0,y:.4275,incl:3,arco:17,pesc:8,cab:0}),t+.6}}:{objeto:({D:e,troca:t,frente:n})=>op(.4,e+.02,1.5,t+.06,n-.16,n+.04,Cf)}:{bote:!1,freia:t===2,objeto:t===1?sp:void 0}},golpe({k:e,ev:t,t:n,x:r,h:i,cap:a,acerta:o}){e(n,{x:r,y:i+.3,dz:0,incl:0,arco:4,pesc:4,cab:0}),e(n+.16,{x:r-.03,y:i+.245,incl:17,arco:-9,pesc:-22,cab:-4});let s=n+.2,c=a===`n`;for(let n of c?[.7,.9,1]:[.7,1])e(s,{pesc:-14,cab:6}),e(s+.07,{y:i+.245+.05*n,incl:13-12*n,pesc:-36,cab:-26*n}),e(s+.17,{x:r-.02,y:i+.245,incl:17,pesc:-20,cab:0}),t.push([s+.04,`late`]),s+=.21;return o(s-.15),c&&(t.push([s-.15,`tomba`]),e(s+.1,{y:i+.25,incl:14,pesc:-18,cab:0}),e(s+.2,{y:i+.265,incl:8,pesc:-24,cab:-8}),s+=.26),e(s+.04,{x:r,y:i+.27,incl:3,arco:8,pesc:4,cab:0}),s+.04},extra(e,{troca:t,assenta:n,w:r,passo:i,cap:a,hit:o}){let s=e=>1-Z(e,t-.04,t+.15)+Z(e,n-.22,n-.02),c=t=>e.y(t)-.3*wf((e.incl(t)+e.arco(t))*ep/180);e.torto=e=>13.7*s(e),e.lado=e=>.0147*s(e),e.olha=()=>0;let l=e=>(c(e)-c(e-.03))/.03;e.orelha=e=>(np(-20*l(e-.01),-16,62)+np(-20*l(e-.035),-16,62))/2*(1-s(e))+6*r(e),e.rabo=(e,t)=>{let n=s(e);return(-14*r(e)-(t>2?10*r(e):0))*(1-n)+ip[t]*n},e.balanca=(e,t)=>ap[t]*s(e),e.abana=(e,t)=>(a&&e>o-.5&&e<o+.5?1.5:1)*(5+4.5*t)*wf(e*(r(e)>.5?21:27)-t*.35)*(1-s(e))*(1-.45*r(e))},solto(e,t){xf(e,np(t*30,-9,9),0,0,np(-t*170,-14,52))}}),lp=new ru({ossos:{moto:null,rodaT:`moto`,rodaF:`moto`,torso:`moto`,cabeca:`torso`,mochila:`torso`,coxaE:`moto`,coxaD:`moto`},rabo:[],ponta:[0,0,0]}),up=lp.pose(),dp=lp.i;function fp(e,t,n=.5){for(let n of[`moto`,`rodaT`,`rodaF`,`coxaE`,`coxaD`])e[dp[n]]+=t;e[dp.torso]+=t*n,e[dp.mochila]+=t*n,e[dp.cabeca]+=t*n*.4}var{PI:pp,sin:mp,cos:hp,atan2:gp,atan:_p,hypot:vp,min:yp,max:bp,abs:xp,round:Sp,floor:Cp}=Math,wp=pp/180,Tp=lp.i,Ep=1.14,em=.2*Ep,tm=.048*Ep,nm=.108*Ep,rm=.163*Ep,im=.145*Ep,am=.4765*Ep,om=.28*Ep,sm=12,cm=30.3,lm=(e,t,n)=>yp(n,bp(t,e)),um=e=>gp(mp(e),hp(e)),dm=(e,t,n,r,i)=>Z(e,t,n)*(1-Z(e,r,i));function fm(e,t,n,r){let i=(e,t)=>vp(t.x-e.x,t.z-e.z),a=(e,t)=>{let n=i(e,t);return{x:(t.x-e.x)/n,z:(t.z-e.z)/n}};if(!t){let t=a(e,n),r=gp(t.x,t.z);return{total:i(e,n),curva:()=>0,c0:9,c1:9,ponto:n=>[e.x+t.x*n,e.z+t.z*n,r]}}let o=a(e,t),s=a(t,n),c=i(e,t)-r,l=r*pp/2,u=i(t,n)-r,d=o.z*s.x-o.x*s.z,f=gp(o.x,o.z),p={x:t.x-o.x*r+s.x*r,z:t.z-o.z*r+s.z*r};return{total:c+l+u,c0:c,c1:c+l,lado:d,curva:e=>e>c&&e<c+l?d/r:0,ponto(n){if(n<=c)return[e.x+o.x*n,e.z+o.z*n,f];if(n>=c+l){let e=n-c-l;return[t.x+s.x*(r+e),t.z+s.z*(r+e),f+d*pp/2]}let i=(n-c)/r;return[p.x-s.x*r*hp(i)+o.x*r*mp(i),p.z-s.z*r*hp(i)+o.z*r*mp(i),f+d*i]}}}var pm=e=>Math.sqrt(2*e/sm),mm=e=>uu(e),hm=()=>dl(`cuboLiso`,()=>new wt(1,1,1)),gm=(e,t,n,r,i,a,o)=>fl(hm(),e,t,n,r,i,a,o),_m=e=>Math.min(1,Math.max(0,e));function vm(t){let{rota:n,chao:r,lombada:i,salta:a,fim:o}=t,s=a?i.de:.16,c=a?i.ate:o-.3,l=Math.round((c-s)/.062),u=(c-s)/l,d=new x,p=e=>a||i&&e>=i.de&&e<=i.ate?i.h(e):0,m=[];for(let e=0;e<l;e++){let t=s+(e+.5)*u,r=n.ponto(t-u/2),i=n.ponto(t+u/2),a=p(t-u/2+1e-4),o=p(t+u/2-1e-4),c=Math.max(0,(a+o)/2);m.push({s:t,x:(r[0]+i[0])/2,z:(r[1]+i[1])/2,r:n.ponto(t)[2],y:c,inc:-Math.atan2(o-a,u),c:Math.hypot(u,o-a)*(1.12+(Math.abs(n.curva(t-u))+Math.abs(n.curva(t+u))>0?.78:0)),risco:e%4<2})}let h=new f,g=(t,n)=>{let r=new e(hm(),ll(t),n);return r.frustumCulled=!1,r.receiveShadow=!0,d.add(r),r},_=g(`#4d4545`,l),v=g(`#ffc928`,l),y=g(`#fff5dc`,l*2),b=g(`#c9603a`,l);return _.castShadow=b.castShadow=!0,h.rotation.order=`YXZ`,{grupo:d,anda(e,t,n){m.forEach((r,i)=>{let a=Math.max(1e-4,_m((t*(o+.4)-r.s)*5)*(1-_m((e-r.s-.75)*4))*(1-n)),s=a<.02?-9:(1-a)*-.05,c=Math.sin(r.r),l=Math.cos(r.r),d=r.y*a,f=(e,t,n,i,o,s,u,d)=>{h.position.set(r.x+l*n,i,r.z-c*n),h.rotation.set(d,r.r,0),h.scale.set(o*a,s,u),h.updateMatrix(),e.setMatrixAt(t,h.matrix)};f(_,i,0,.014+d+s,.56,.03,r.c,r.inc),f(v,i,0,.031+d+s,.03,.006,r.c,r.inc);for(let e of[0,1])f(y,i*2+e,e?.225:-.225,.031+d+s,r.risco?.03:1e-4,.006,r.c,r.inc);f(b,i,0,d/2+(a<.02?-9:0),r.y>.01?.5:1e-4,Math.max(1e-4,d),u*1.02,0)});for(let e of[_,v,y,b])e.instanceMatrix.needsUpdate=!0},fim(){for(let e of[_,v,y,b])e.dispose()}}}function ym(){let e=new x,t=gm(`#53c7f0`,0,0,-.022,.185,.3,.012),n=gm(`#49cf62`,0,0,-.024,.185,.3,.012),r=`#fff5dc`;return e.add(gm(`#2c2a2e`,0,0,0,.225,.38,.04),t,n,gm(r,0,.03,-.032,.125,.125,.006),gm(`#e0962f`,0,.062,-.037,.085,.032,.008),gm(`#5da84c`,0,.038,-.038,.095,.01,.008),gm(`#7a3b1d`,0,.022,-.037,.088,.018,.008),gm(`#e0962f`,0,0,-.037,.085,.02,.008),gm(r,0,-.1,-.032,.12,.025,.006)),{grupo:e,anda(r,i,a){let o=_m((r-i+.08)/.12),s=_m((r-a-.16)/.12),c=+(r>i&&r<a);e.visible=o>0&&s<1,e.scale.setScalar(Math.max(.001,(o+.25*Math.sin(Math.PI*o))*(1-s)*(1+.18*Math.sin(Math.PI*_m((r-a)/.14))))),e.children[0].parent.rotation.z=c*.16*Math.sin(r*75),n.visible=r>=a,t.visible=!n.visible}}}function bm(){let e=new ve(dl(`facho`,()=>{let e=new an(.17,.62,20,8,!0);e.translate(0,-.31,0),e.rotateX(-Math.PI/2);let t=e.attributes.position,n=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)n.fill(Math.max(0,1-t.getZ(e)/.62)**1.6,e*3,e*3+3);return e.setAttribute(`color`,new xe(n,3)),e}),new sn({color:`#ffe9a0`,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,side:2,blending:2}));return e.position.set(0,.45,.285+.108),e.rotation.x=-.2,e.renderOrder=3,e}function xm(){let e=new x,t=`#d98a2b`,n=X(.088,t,0,0,0),r=fl(dl(`bico`,()=>new an(.072,.15,18)),t,0,.092,0);for(let t=0;t<9;t++)e.add(X(.012,`#f0b45a`,.083*Math.cos(t*2.4),-.03+.009*t,.083*Math.sin(t*2.4)));return e.add(n,r),e}var Sm=new ru({ossos:{baixo:null,cima:`baixo`,tampa:`cima`,torneira:`baixo`,registro:`torneira`},rabo:[],soltas:[`cima`,`tampa`]}),Cm=Sm.pose(),wm=Sm.i,{sin:Tm,cos:Em,abs:eh,max:th,min:nh,PI:rh,sign:ih}=Math,ah=rh/180,oh=.148;function sh(e,t,n){for(let r of Sm.ossos)e[wm[r]]+=t,e[wm[r]+2]+=n;e[0]+=-ih(n)*oh*(1-Em(n*ah)),e[2]+=ih(t)*oh*(1-Em(t*ah)),e[1]+=oh*(eh(Tm(n*ah))+eh(Tm(t*ah)))}function ch(e,t,n=0,r=0,i=0){e[wm[`tampa@`]+1]+=t,e[wm[`tampa@`]+2]+=i,e[wm.tampa]+=n,e[wm.tampa+2]+=r}var lh=(e,t)=>{e[wm.registro+1]+=t},uh=()=>dl(`gota`,()=>new fe(1,10,8)),dh={agua:[uh,`#58c4e6`,.82,[1,1,1]],espuma:[uh,`#eefaff`,.9,[1,1,1]],poca:[uh,`#6fcfea`,.62,[1,.05,1]],terra:[()=>dl(`caco`,()=>new v(1)),`#7a4a2c`,1,[1,1,1]],monte:[uh,`#8a5533`,1,[1,.42,1]],folha:[uh,`#4f8f3a`,1,[.42,.1,1]],broto:[uh,`#79b34a`,1,[.2,1,.34]],pena:[uh,`#1f52c0`,1,[.24,.06,1]],poeira:[uh,`#ecd9ad`,.55,[1,.8,1]],fagulha:[uh,`#ffd24a`,.95,[1,1,1]]},fh=Object.keys(dh),ph={w:`#2a72cf`,b:`#d8182b`},mh={},hh=new f,gh=e=>Math.min(1,Math.max(0,e));function _h(t,n,r,i=`w`){let a=new x,o=[];a.position.copy(n),a.rotation.y=r;for(let n in dh){let r=t.filter(e=>e.tipo===n);if(!r.length)continue;let[s,c,l,u]=dh[n],d=n===`pena`?ph[i]:c,f=n+d,p=new e(s(),mh[f]||=new W({color:d,emissive:d,emissiveIntensity:l<1?.38:.06,roughness:l<1?.25:.8,transparent:l<1,opacity:l,depthWrite:l===1||n===`agua`}),r.length);p.frustumCulled=!1,p.castShadow=l===1,p.raycast=()=>{},a.add(p),o.push([p,r,u])}let s={grupo:a,anda(e){for(let[t,n,r]of o)n.forEach((n,i)=>{let a=e-n.t,o=a/n.vida,s=0;if(o>0&&o<1){s=n.r*(n.fica?Math.min(1,o/(n.cresce??.18))*(1-gh((o-.72)/.28)):Math.min(1,a/.04)*(1-gh((o-.6)/.4)));let e=n.g??9,[t,c,l]=n.v||[0,0,0],u=n.ar?(1-Math.exp(-n.ar*a))/n.ar:a,d=n.p[1]+c*u-.5*e*a*a*(n.ar?.25:1);!n.fica&&d<.03&&(d=.03),hh.position.set(n.p[2]+l*u+(n.dança?n.dança*Math.sin(a*7+i):0),d,n.p[0]+t*u);let f=n.gira??0;hh.rotation.set(f*a*.8+(n.inc||0),(n.rumo??i*2.4)+f*a,f*a*.5),hh.scale.set(s*r[0],s*r[1],s*r[2])}else hh.position.set(0,-9,0),hh.scale.setScalar(1e-4);hh.updateMatrix(),t.setMatrixAt(i,hh.matrix)}),t.instanceMatrix.needsUpdate=!0},fim(){for(let[e]of o)e.dispose();a.removeFromParent()}};return s.anda(-1),s}var vh=e=>{let t=Math.sin(e*127.1+3.7)*43758.5453;return t-Math.floor(t)};function yh(e,t,n,r,i={}){let{f:a=1,r:o=.03,vida:s=.5,sobe:c=1.7,abre:l=.9,g:u,ar:d,gira:f=6,frente:p=0}=i;return Array.from({length:r},(r,i)=>{let m=i*2.399+n[0]*5,h=.45+.55*vh(i+n[0]*13+t*7);return{tipo:e,t:t+.03*vh(i+5),vida:s*(.75+.5*vh(i+9)),p:n,v:[Math.cos(m)*l*h*a+p,c*a*(.55+.6*vh(i+2)),Math.sin(m)*l*h*a],g:u,ar:d,gira:f,r:o*(.6+.7*vh(i+4))}})}var{PI:bh,sin:xh,cos:Sh,abs:Ch,max:wh,min:Th,round:Eh,ceil:eg,floor:tg}=Math,ng=-.172,rg=1.2768,ig=[.228*rg,.35*rg],ag=(e,t,n,r,i)=>Z(e,t,n)*(1-Z(e,r,i));function og(e,t,n=.3){let r=[[e,n,t],[e+n,n*.55,t*.3],[e+n*1.55,n*.34,t*.11]];return{y:e=>{for(let[t,n,i]of r)if(e>t&&e<t+n){let r=(e-t)/n;return i*4*r*(1-r)}return 0},bate:r.map(([e,t])=>e+t),fim:e+n*1.89}}var sg={vaso:null,copa:`vaso`};for(let e=1;e<=5;e++)sg[`f${e}a`]=`copa`,sg[`f${e}b`]=`f${e}a`,sg[`f${e}c`]=`f${e}b`;var cg=new ru({ossos:sg,rabo:[],soltas:[]}),lg=cg.pose(),ug=cg.i,{sin:dg,cos:fg,abs:pg,max:mg,min:hg,PI:gg,sign:_g}=Math,vg=gg/180,yg=.125,bg=[4,138,-88,42,-156];function xg(e,t,n,r=0,i=[.42,.74,1]){let a=bg[t]*vg;[...`abc`].forEach((o,s)=>{let c=ug[`f${t+1}${o}`];e[c]+=(n*fg(a)-r*dg(a))*i[s],e[c+2]-=(n*dg(a)+r*fg(a))*i[s]})}var Sg=(e,t)=>{for(let n=0;n<5;n++){let r=t(n);Array.isArray(r)?xg(e,n,...r):xg(e,n,r)}};function Cg(e,t){for(let n of cg.ossos)n!==`vaso`&&(e[ug[n]+1]+=t)}function wg(e,t,n,r=0){for(let r of cg.ossos)e[ug[r]]+=t,e[ug[r]+2]+=n;r&&Sg(e,e=>{let i=bg[e]*vg;return[-(t*fg(i)-n*dg(i))*r,(t*dg(i)+n*fg(i))*r]}),e[0]-=_g(n)*yg*(1-fg(n*vg)),e[2]+=_g(t)*yg*(1-fg(t*vg)),e[1]+=yg*(pg(dg(n*vg))+pg(dg(t*vg)))}var Tg=(e,t,n)=>Sg(e,e=>{let r=bg[e]*vg;return[t*fg(r)-n*dg(r),-t*dg(r)-n*fg(r)]}),{PI:Eg,sin:e_,cos:t_,abs:n_,max:r_,min:i_,round:a_,ceil:o_,floor:s_}=Math,c_=-.168;Eg/180;var l_=(e,t,n,r,i)=>Z(e,t,n)*(1-Z(e,r,i)),u_=uu([[0,0],[.16,-46],[.3,84],[.36,72],[.42,78],[.62,0]]),d_=[`E`,`D`],f_={corpo:null,cabeca:`corpo`,peE:`corpo`,peD:`corpo`,fechadaE:`corpo`,fechadaD:`corpo`},p_={};for(let e of d_){f_[`ombro`+e]=`corpo`,f_[`punho`+e]=`ombro`+e,f_[`ponta`+e]=`punho`+e;for(let t of[`ombro`,`punho`,`ponta`])p_[t+e]=`ZXY`}Object.assign(f_,{rabo1:`corpo`,rabo2:`rabo1`,rabo3:`rabo2`});var m_=new ru({ossos:f_,ordem:p_,rabo:[`rabo1`,`rabo2`,`rabo3`],ponta:[-.009,-.12,-.055],repouso:[[188,-63],[190,-65],[189,-65]],soltas:[`corpo`,`cabeca`],crescem:[`fechadaE`,`fechadaD`,`ombroE`,`ombroD`]}),h_=m_.pose({peE:0,peD:0,"ombroE*":0,"ombroD*":0}),g_=m_.i,{sin:__,cos:v_,abs:y_,max:b_,min:x_,PI:S_,exp:C_,floor:w_}=Math;function T_(e,t,n=0,r=0,i=0,a=0,o=null){let s=x_(1,b_(0,t)),c=1-s;d_.forEach((t,l)=>{if(o!==null&&o!==l)return;let u=l?-1:1,d=g_[`fechada`+t],f=a+62*c;e[g_[`ombro${t}*`]]=s<.03?0:.42+.58*Z(s,0,.8),e[g_[`fechada${t}*`]]=s<.03?1:b_(0,1-1.5*s),e[d+2]+=u*46*s;let[p,m,h]=[`ombro`,`punho`,`ponta`].map(e=>g_[e+t]);for(let[t,a,o]of[[p,-.34*f,n],[m,.6*f,n+i*.55],[h,1.18*f,n+i*1.25]])e[t]=r,e[t+1]=u*a,e[t+2]=u*o})}var E_=(e,t,n=null)=>d_.forEach((r,i)=>{(n===null||n===i)&&(e[g_[`fechada`+r]+2]+=(i?-1:1)*t,e[g_[`fechada`+r]]-=t*.3)});function e1(e,t,n=0,r=.35){for(let r of[`corpo`,`fechadaE`,`fechadaD`])e[g_[r]]+=t,e[g_[r]+2]+=n;e[g_.cabeca]+=t*r,e[g_.cabeca+2]+=n*r;for(let n of m_.rabo)e[g_[n]+1]+=t*.8}var t1=(e,t,n=0,r=0)=>{e[g_.cabeca]+=t,e[g_.cabeca+1]+=n,e[g_.cabeca+2]+=r},n1=(e,t)=>{e[g_.peE]+=t,e[g_.peD]+=t},r1=(e,t)=>{let n=w_(e/1.7),r=Z(e-n*1.7,0,.13),i=e=>e%3==2?0:-46+92*wu(e*7+3,t),a=e=>-8+16*wu(e*5+1,t+4);return[i(n-1)+(i(n)-i(n-1))*r,a(n-1)+(a(n)-a(n-1))*r]},{PI:i1,sin:a1,cos:o1,max:s1,min:c1}=Math,l1=m_.i,u1=(e,t,n,r,i)=>Z(e,t,n)*(1-Z(e,r,i));function d1(e,t,n,r){return-7*u1(e,.18,t-.1,t-.06,t+.04)+13*u1(e,t-.02,t+.12,n-.1,n)+6*a1((e-n)*19)*Math.exp(-(e-n)*6)*Z(e,n,n+.04)*(1-Z(e,r-.12,r))}var f1=new H(0,1,0),{sin:p1,cos:m1,max:h1,min:g1,abs:_1,PI:v1,exp:y1}=Math,b1=e=>g1(1,h1(0,e));function x1(e,t,n,r,i,a,o,s){e.position.copy(r).multiplyScalar(i).addScaledVector(o,s).divideScalar(n).applyAxisAngle(f1,-t),e.position.y=a}var S1=(e,t)=>{let n=h1(.001,1-Z(t,0,.15));e.scale.setScalar(n)};function C1(e,t,n,r,i){let a={},o=null;return s=>{let c=i(),l=Math.atan2(c.x-r.x,c.z-r.z)-t,u=h1(-68,g1(68,Math.atan2(p1(l),m1(l))*180/v1)),d=(s+20)*1e3;e.b.aplica(e.f.parada(a,d,o===null?.016:h1(0,s-o),n,u,`calma`)),o=s;let f=Z(s,-.42,-.22);e.corpo.scale.set(e.alt*(1+.05*f),e.alt*(1-.1*f),e.alt*(1+.05*f)),e.corpo.position.y=0,e.corpo.rotation.y=0,f&&(e.corpo.position.x=.008*f*p1(s*70))}}function w1(e,t,n,r){let{f:i,b:a,c:o,corpo:s,escultura:c,corre:l,ped:u,alt:d}=e,f=Math.atan2(r.x,r.z),p=Math.atan2(p1(f-t),m1(f-t)),m=i.cena(4,4,0,null,p),h=0;for(;h<m.dur&&m.quadro(h).x<.1;)h+=.01;return e=>{let i=m.quadro(g1(m.dur,h+e*.62)),f=h1(.001,1-Z(i.x,.78,1.3)),g=i.esc*d*f,_=d*f/Math.sqrt(i.esc);x1(s,t,n,r,i.x,i.y*d+.1*p1(v1*b1(e/.24)),r,0),s.rotation.set(0,p*Z(e,-.02,.1),0),s.scale.set(_,g,_),S1(u,e),c.visible=!i.corre,l.visible=i.corre,(i.corre?o:a).aplica(i.pose)}}function T1(e,t,n,r,i){let{b:a,corpo:o,ped:s,alt:c}=e,l=new Float32Array(cg.n),u=new H().crossVectors(f1,i).normalize(),d=new H().crossVectors(f1,r).normalize(),f=new ae,p=new ae,m=new ae().setFromAxisAngle(f1,-t),h=new ae().setFromAxisAngle(f1,t),g=new H,_=.168;return e=>{let v=Z(e,-.02,.2),y=.92*Z(e,.02,.62),b=h1(.001,1-Z(e,.4,.62)),x=e>.2?.05*_1(p1((e-.2)*16))*y1(-(e-.2)*7):.2*p1(v1*b1((e+.02)/.22));l.set(lg),Sg(l,t=>[18*v+16*p1(e*21+t*1.4)*v,10*p1(e*17+t)*v]),a.aplica(l),f.setFromAxisAngle(u,v1/2*.93*v),p.setFromAxisAngle(d,y*.9/(.135*c)),f.premultiply(p),o.quaternion.copy(m).multiply(f).multiply(h),o.scale.setScalar(c*b),g.copy(r).multiplyScalar(y).addScaledVector(i,.1*v).divideScalar(n).applyAxisAngle(f1,-t),g.y=(_+-.033*v)*c*b+x,o.position.copy(g).sub(new H(0,_*c*b,0).applyQuaternion(o.quaternion)),S1(s,e)}}function E1(e,t,n,r,i){let{b:a,corpo:o,ped:s,alt:c}=e,l=new Float32Array(Sm.n),u=Sm.i;return e=>{let d=Z(e,-.04,.12),f=h1(.001,1-Z(e,.44,.66)),p=1500*h1(0,e)*(1-.35*b1(e/.7)),m=(7+15*Z(e,.15,.6))*d*v1/180,h=e*15,g=.86*Z(e,0,.6);l.set(Cm),ch(l,h1(0,1.9*e-4.2*e*e)*+(e>0)+.01*d,60*d*p1(e*9),40*d),l[u.registro+1]+=90*d,a.aplica(l),x1(o,t,n,r,g,.16*p1(v1*b1((e+.02)/.22))-(e>.1?.168*c*Z(e,.06,.2)*.6:0),i,.1*d),o.rotation.set(m*m1(h),p*v1/180,m*p1(h),`XZY`),o.scale.setScalar(c*f),S1(s,e)}}function e0(e,t,n,r){let i=[],a=(e,t)=>{for(let r=0;r<e;r++)i.push(t(r,n(r+11),n(r+31),n(r+53)))};return e===`b`&&(a(12,(e,n,i,a)=>({tipo:`terra`,t:t+.1+.025*e,vida:.5,p:[.1+.2*n,.22,r*(.05+.05*e)],v:[1.2*n,1+i,r*(.6+a)],g:8,r:.022+.018*i,gira:6})),a(7,(e,n,i,a)=>({tipo:`folha`,t:t+.04*e,vida:.85,p:[.1,.55+.3*n,r*.08*e],v:[.8*n,.9+.6*i,r*(.4+.8*a)],g:4,ar:2,r:.07,gira:6}))),e===`r`&&a(34,(e,n,i,a)=>{let o=e*.9,s=.86*e/34;return{tipo:e%4?`agua`:`espuma`,t:t+.015*e,vida:.45,p:[.1,.42,r*s],v:[m1(o)*(1.5+n),.6+.8*i,p1(o)*(1.5+a)],g:7,r:.03+.02*i,gira:2}}),e===`r`&&a(4,e=>({tipo:`poca`,fica:!0,t:t+.08+.1*e,vida:.8,p:[.08,.04,r*.22*e],r:.22,g:0})),(e===`p`||e===`q`)&&a(8,(e,n,i,a)=>({tipo:`poeira`,t:t+.03*e,vida:.45,p:[0,.06,r*(.1+.08*e)],v:[.5*(n-.5),.5+.4*i,r*-.3*a],g:1,r:.06+.03*n})),i}var{sin:t0,cos:n0,max:r0,min:i0,abs:a0,PI:o0,exp:s0}=Math,c0=(e,t,n,r,i)=>Z(e,t,n)*(1-Z(e,r,i));function l0(e,t,n,r,i,a,o){if(t===`n`&&n===`q`){let t=lp.i;return e[t.torso]+=15*r,e[t.cabeca]+=24*r,e[t.mochila]+=8*r,0}if(t===`b`){if(n===`r`)Tg(e,17*r*t0(i),17*r*n0(i));else if(`nkq`.includes(n)){let t=r*(13+5*t0(a*19));Tg(e,-t*t0(i),-t*n0(i))}return 0}return t===`r`&&`nq`.includes(n)?(ch(e,.022*r*a0(t0(a*23)),0,5*r*t0(a*23)),0):t===`k`&&n===`q`?(T_(e,.7*r,20+14*t0(a*17),-56,8,26),e1(e,-9*r*n0(i),9*r*t0(i)),t1(e,12*r+7*r*t0(a*17),0,0),0):t===`p`&&n===`p`&&o?.055*r*a0(t0(a*11)):0}function u0(e,t,n,r,i){let a=t*n,o=new Float32Array(h_);if(r){let n=c0(t,.16,.4,.66,.9);T_(o,c0(t,.1,.2,.88,1),14+44*t0(a*21),-8*n-30*c0(t,.72,.82,.9,.98),-20*n0(a*21)),e1(o,14*n,5*t0(a*7)*n),t1(o,16*n,22*t0(a*9)*n),n1(o,40*n),e.corpo.position.y=.66*n+.03*n*t0(a*21-1.2)}else{let n=r0(0,t0(o0*i0(1,r0(0,(t-.3)/.26)))),r=c0(t,.24,.34,.74,1);T_(o,.8*r,24+26*t0(a*24)*r,-56,8,24),e1(o,-10*r,0),t1(o,8*r,26*t0(a*12)*r),e.corpo.position.y=.17*n}i&&iu(o,i,o,c0(t,.12,.3,.8,.94)),e.b.aplica(o),t>=1&&(e.corpo.position.y=0)}var d0=iu(new Float32Array(mu.n),vu,_u.agacha,.55);function f0(e,t,n){let r=c0(t,0,.22,.72,1),i=iu(new Float32Array(mu.n),vu,d0,r),a=r0(-68,i0(68,n*180/o0))*r,o=c0(t,.2,.28,.52,.62),s=mu.i;for(let e of[`cabeca`,`orelhaE`,`orelhaD`])i[s[e]]+=-9*o+1.6*o*t0(t*160),i[s[e]+1]+=a;i[s.peito+1]+=a*.16,e.b.aplica(i)}var p0=e=>{let t=new ve(dl(`ondaSom`,()=>new bt(1,.085,8,34)),m0[e]||=new sn({color:`#ffa726`,transparent:!0,opacity:.8,depthWrite:!1}));return t.raycast=()=>{},t.visible=!1,t},m0=[];function h0(){let e=new x,t=dl(`cuboLiso`,()=>new wt(1,1,1));for(let n of[-1,1]){let r=fl(t,n<0?`#16845b`:`#ffd24a`,n*.055,.13,-.012,.055,.24,.014);r.rotation.z=-n*.42,e.add(r)}let n=fl(dl(`moeda`,()=>new c(.115,.115,.035,30)),`#ffc928`,0,0,0),r=X(.05,`#fff1b0`,0,0,.02);return n.rotation.x=o0/2,r.scale.z=.02,e.add(n,r),e}var g0=1.35;function _0(e,t,n,r,i,a){let o=.72,s=a<o,c=i0(1,a/.26),l=c0(a,.24,.29,.3,.42),u=Z(a,.36,1.12),d=u*6*o0,f=.42*t0(o0*i0(1,r0(0,(a-.34)/.72)));e.visible=s,t.visible=!s;let p=r0(.001,s?1-.75*Z(a,.52,o):1-.75*s0(-(a-o)*11)*n0((a-o)*17)),m=s?e:t;m.rotation.y=a>=1.35?0:d,m.position.y=i+f;let h=.16*l;m.scale.set(p*(1+h),p*(1-h),p*(1+h)),a>=1.35&&m.scale.setScalar(1);let g=.3+.12*t0(o0*u),_=r+d,v=i+.72+(1-c*c)*1.7+f;n.position.set(m.position.x+t0(_)*g,v,m.position.z+n0(_)*g),n.rotation.set(0,_,.16*t0(a*26)*s0(-r0(0,a-.26)*5)),n.scale.setScalar(r0(.001,1.15*i0(1,a/.1)*(1-Z(a,1.02,1.25))))}var{sin:Q,cos:v0,max:y0,min:b0,abs:x0,PI:S0,exp:C0,atan2:w0,floor:T0}=Math,E0=new H(0,1,0),ev=e=>b0(1,y0(0,e)),tv=e=>w0(Q(e),v0(e)),nv=(e,t,n,r,i)=>Z(e,t,n)*(1-Z(e,r,i)),rv=new L(0,0,0,`YXZ`),iv=()=>dl(`cuboLiso`,()=>new wt(1,1,1)),av=(e,t,n,r,i,a,o)=>fl(iv(),e,t,n,r,i,a,o),ov=(e,t,n,r,i=0,a=0,o=0)=>fl(dl(`cano${e}_${t}_${n}`,()=>new c(e,t,n,22)),r,i,a,o),sv=(...e)=>{let t=new x;return e.length&&t.add(...e),t},cv=()=>{let e=sv(ov(.028,.034,.34,`#8a5a2e`),ov(.014,.018,.12,`#8a5a2e`,.04,.07));return e.children[0].rotation.z=e.children[1].rotation.z=S0/2,e.children[1].rotation.z=.9,e},lv=()=>sv(X(.095,`#f5ce2e`,0,0,0),fl(dl(`risco`,()=>new bt(.089,.018,10,26)),`#c83d24`)),uv=()=>sv(ov(.17,.12,.09,`#c83d24`,0,.045),ov(.145,.145,.012,`#6fcfea`,0,.092)),dv=()=>sv(av(`#fff1d8`,0,0,0,.1,.075,1),av(`#c83d24`,0,.002,.22,.105,.08,.1),av(`#16845b`,0,.002,-.05,.105,.08,.1),av(`#c83d24`,0,.002,-.32,.105,.08,.1)),fv=()=>sv(av(`#fff0d2`,0,0,0,.19,.055,.055),...[-.1,.1].flatMap(e=>[-.032,.032].map(t=>X(.045,`#fff0d2`,e,t,0)))),pv=e=>{let t=X(.17,e===`b`?`#d8182b`:`#2a72cf`,0,0,0),n=av(`#ffd24a`,0,0,0,.012,.012,.4);return t.scale.set(.045,.016,.17),sv(t,n)};function mv(e,t=.56,n=.5){let[r,i,a]=e===`b`?[`#d3132b`,`#8e0f22`,`#fff1d8`]:[`#ffcb00`,`#c79200`,`#2b2524`],o=new x,s=.026;o.add(av(i,0,s/2,0,t,s,t));for(let[e,i]of[[1,0],[-1,0],[0,1],[0,-1]])o.add(av(r,e*t/2,n/2,i*t/2,e?s:t+s,n,e?t:s),av(`#e9edf0`,e*(t/2+.015),n*.84,i*(t/2+.015),e?.006:t+s,.035,e?t+s:.006));let c=[[1,0],[-1,0],[0,1],[0,-1]].map(([e,i])=>{let a=new x;return a.position.set(e*t/2,n,i*t/2),a.add(av(r,-e*t/4,0,-i*t/4,e?t/2:t-.03,s,e?t-.03:t/2)),o.add(a),{q:a,x:e,z:i}}),l=t/2+.016;o.add(av(a,.07,n*.4,l,.028,.24,.008),av(a,.08,n*.52,l,.045,.12,.008),av(a,-.07,n*.34,l,.024,.18,.008),av(a,-.07,n*.5,l,.1,.024,.008));for(let e of[-.11,-.07,-.03])o.add(av(a,e,n*.6,l,.018,.09,.008));let u=av(`#ffd24a`,0,n+.016,0,.03,.008,t+.02);return o.add(u),o.userData.abre=e=>{for(let{q:t,x:n,z:r}of c)t.rotation.set(-r*-2.2*e,0,-n*2.2*e);u.visible=e<.02},o.userData.abre(0),o}function hv(){let e=sv();e.add(av(`#d9a566`,0,.25,0,.4,.5,.28));for(let t of[-1,1]){let n=av(`#bd8648`,t*.202,.25,0,.008,.5,.05);e.add(n)}e.add(av(`#e6b87c`,0,.53,.01,.41,.09,.3),av(`#d8dcdf`,0,.53,.165,.08,.014,.008),av(`#fff1d8`,0,.28,.143,.2,.17,.006),av(`#c83d24`,0,.31,.148,.14,.022,.006),av(`#8a7a66`,0,.26,.148,.14,.014,.006),av(`#8a7a66`,-.02,.23,.148,.1,.014,.006));let t=X(1,`#b27a3c`,.12,.1,.139);return t.scale.set(.05,.04,.008),e.add(t),e}function gv(){let e=ov(.018,.018,.3,`#c83d24`,.05,.7);return e.rotation.z=-.22,sv(ov(.21,.155,.5,`#fff5dc`,0,.25),ov(.197,.176,.17,`#f2a127`,0,.27),ov(.225,.225,.035,`#e9edf0`,0,.515),ov(.185,.205,.05,`#f7f9fa`,0,.55),e)}var _v=[];function vv(){let e=new x;for(let t=0;t<8;t++){let n=fl(dl(`gomo`,()=>new fe(.62,5,9,0,S0*2/8,0,S0*.42)),t%2?`#ffc928`:`#c83d24`);n.material=_v[t%2]||=Object.assign(n.material.clone(),{side:2}),n.rotation.y=t*2*S0/8,e.add(n)}for(let t=0;t<4;t++){let n=t*S0/2+.4,r=ov(.006,.006,.72,`#fff5dc`,.26*v0(n),-.13,.26*Q(n));r.rotation.set(.62*Q(n),0,-.62*v0(n)),e.add(r)}return e}var yv=e=>{let t=X(1,e,0,0,0);return t.scale.set(.15,.5,.035),t};function bv(){let e=sv(ov(.035,.045,.52,`#8a5533`,0,.26)),t=new x;t.position.y=.5;for(let e=0;e<5;e++){let n=X(1,e%2?`#e7d34a`:`#3f8b46`,.11+e*.17,0,0);n.scale.set(.105,.045,.02),t.add(n)}return e.add(t),e.userData.braco=t,e}var xv=()=>{let e=sv(ov(.012,.014,.16,`#3f8b46`,0,.08),X(.032,`#ffc928`,0,.17,0));for(let t=0;t<5;t++){let n=t*S0*.4,r=X(.034,[`#e8567a`,`#ff9fb6`,`#f7f0ff`][t%3],.045*v0(n),.17,.045*Q(n));e.add(r)}return e};function Sv(e){let t=new H,{a:n}=e;return e.alt=n.alt,e.antes=C1(n,e.yaw,e.i,e.p,e.quem),e.rumo=w0(e.lado.x,e.lado.z),e.rumoG=w0(e.golpe.x,e.golpe.z),e.ponto=(n,r,i=0,a=t)=>a.copy(e.p).addScaledVector(e.lado,n).addScaledVector(e.golpe,i).setY(e.p.y+r),e.corpo=(t,r,i,a=0,o=0,s=0,c=1,l=c)=>{let u=n.corpo;u.position.copy(e.lado).multiplyScalar(t).addScaledVector(e.golpe,i).divideScalar(e.S).applyAxisAngle(E0,-e.yaw),u.position.y=r/e.S,rv.set(o,a,s),u.rotation.set(0,0,0),u.quaternion.setFromEuler(rv),u.scale.set(e.alt*c,e.alt*l,e.alt*c)},e.base=e=>n.ped.scale.setScalar(y0(.001,1-Z(e,0,.15))),e.inteira=()=>{n.escultura.visible=!0,n.corre&&(n.corre.visible=!1)},e.boca=(e,t=.17)=>{let r=(n.corre?.visible?n.c:n.b).osso.cabeca;return r.updateWorldMatrix(!0,!1),e.set(0,.03,t).applyMatrix4(r.matrixWorld)},e}var Cv=(e,t,n=e.antes)=>e=>e<-.03?n(e):t(e),wv=(e,t)=>{e.visible=t>.01,e.scale.setScalar(y0(.001,t))},Tv=.168;function Ev(e,t,n,r,i=-.5){let a=w1(e.a,e.yaw,e.S,e.lado),o=e.poe(t),s=new H;return t=>{t<-.03?e.antes(t):a(t);let c=Z(t,-.55,-.08),l=.3*c+1.5*ev(t/.74)**1.2;e.ponto(l,n+(t<0?.1:.16)*x0(Q(t*11))*r,i*(1-c),s),o.position.copy(s),o.rotation.set(r?t*13:0,e.rumo,r?0:.1*Q(t*20)),wv(o,Z(t,-.6,-.46)*(1-Z(t,.4,.56)))}}function ey(e,t=.78,n=0){let r=w1(e.a,e.yaw,e.S,e.lado),i=n?cy(e):()=>{};return n=>{if(n<-.03)e.antes(n);else{r(y0(0,n-.2));let i=ev(n/.36);e.a.corpo.position.y+=t*4*i*(1-i),e.a.corpo.scale.y*=1+.22*Q(S0*i),n<.36&&(e.a.corpo.rotation.z=.16*Q(n*60)*(1-i)),e.base(n)}i(n)}}function ty(e,t,n,r,i,a,o,s){rv.set(0,a,o*S0/180),e.position.set(0,-.152*t,.108*t).applyEuler(rv).multiplyScalar(s).add(i).sub(n).divideScalar(s).applyAxisAngle(E0,-r),rv.y-=r,e.rotation.copy(rv)}function ny(e,t){let{a:n,yaw:r,p:i,S:a}=e,o=new Float32Array(up.length),s=lp.i,c=new H,l=new H;return u=>{let d={l:0,g:0,y:.173,rumo:r,inc:0,tomba:0,e:1,olha:0,braco:0,...t(u)},f=e.alt*d.e;o.set(up);for(let e of[`moto`,`rodaT`,`rodaF`,`coxaE`,`coxaD`])o[s[e]]=d.inc;o[s.torso]=d.inc*.5+d.braco,o[s.mochila]=d.inc*.45,o[s.cabeca]=d.inc*.25,o[s.cabeca+1]=d.olha,o[s.torso+2]=-d.tomba*.3,d.roda&&(o[s.rodaT]+=d.roda,o[s.rodaF]+=d.roda),n.b.aplica(o),c.copy(i).addScaledVector(e.lado,d.l).addScaledVector(e.golpe,d.g).addScaledVector(l.set(Q(d.rumo),0,v0(d.rumo)),-.108*f*a),c.y=i.y+d.y,n.corpo.scale.setScalar(f),ty(n.corpo,f,i,r,c,d.rumo,d.tomba,a),e.base(u-.02)}}var ry=30.3,iy=e=>.173*(1-Z(e,-.02,.13)),ay=e=>nv(e,-.5,-.3,-.05,.02),oy=(e,t)=>38*ay(t)*Q(t*9),sy=e=>ny(e,t=>{let n=Z(t,0,.66),r=1-(1-ev(t/.66))**2;return{l:.98*r,g:.3*Q(S0*n),y:t<0?.173+.02*ay(t)*x0(Q(t*30)):iy(t),rumo:e.yaw+(t>0?3*S0*r:0),inc:t<0?-9*ay(t):ry*Z(t,0,.13),tomba:20*nv(t,0,.1,.34,.6)*(1+.3*Q(t*30)),e:y0(.001,1-Z(t,.5,.7)),olha:oy(e,t)}});function cy(e){let t=[0,1,2].map(t=>e.poe(p0(t))),n=new H;return r=>t.forEach((t,i)=>{let a=(r+.42-i*.12)/.44;t.visible=a>0&&a<1,t.visible&&(n.copy(e.quem()).setY(.85),t.position.lerpVectors(n,e.ponto(0,.75,0),a),t.rotation.set(0,e.rumoG,0),t.scale.setScalar(.1+.34*a),t.material.opacity=.85*(1-a))})}function ly(e,t){let n=new Float32Array(cg.n);return r=>{if(r<-.45)return e.antes(r);n.set(lg);let i={l:0,g:0,y:0,giro:0,x:0,z:0,e:1,...t(r,n)};e.a.b.aplica(n),e.corpo(i.l,i.y,i.g,i.giro,i.x,i.z,i.e,i.ey??i.e),e.base(r)}}var uy=e=>ly(e,(e,t)=>{let n=Z(e,-.42,.1),r=y0(0,e-.02);return Sg(t,e=>[52*n,24*n]),Cg(t,1700*(e+.42)*(.35+.65*n)),{l:.45*Z(e,.1,.8),y:+r+2.4*r*r+.015*n*Q(e*70),x:.12*Q(e*9)*Z(e,0,.2),z:.14*v0(e*8)*Z(e,0,.2),e:y0(.001,1-Z(e,.5,.78))}}),dy=e=>ly(e,(t,n)=>{let r=Z(t,-.03,.08),i=1300*y0(0,t)*(1-.35*ev(t/.8));Sg(n,()=>[26*r,-22*r]);let a=(.1+.18*Z(t,.2,.6))*r;return{l:.95*Z(t,.05,.68),g:.16*Q(y0(0,t)*9),y:t>0?.1*Q(S0*ev(t/.2))-Tv*e.alt*e.S*Z(t,.06,.2)*.6:0,giro:i*S0/180,x:a*v0(t*15),z:a*Q(t*15),e:y0(.001,1-Z(t,.46,.7))}}),fy=e=>ly(e,(t,n)=>{let r=nv(t,-.45,-.38,-.04,.02),i=Z(t,0,.14),a=tv(e.rumoG+S0-e.yaw),o=Q((t+.45)*21),s=y0(0,t-.1);return Tg(n,r*30*o*v0(a),r*-30*o*Q(a)),Sg(n,()=>-9*i),i&&Tg(n,9*i*Q(t*22),0),{l:1.25*s,y:s>0?.2*x0(Q(s*13))-Tv*e.alt*e.S*.6*Z(t,.06,.2):.03*r*x0(o),z:0,e:y0(.001,(1-.12*i)*(1-Z(t,.54,.76))),x:.1*r*o}});function py(e){let t=e.poe(e.planta?hv():gv()),n=e.poe(e.planta?yv(`#3f8b46`):sv()),r=new H,i=new H;return a=>{let o=Z(a,-.22,-.04);if(a<-.1)e.antes(a);else{let t=1-.55*Z(a,-.1,.06);e.corpo(0,0,0,0,0,0,t),e.base(a)}e.a.corpo.visible=a<.06;let s=Z(a,.16,.52),c=a<-.02?1-Z(a,-.22,-.02)**2:0;e.ponto(0,c,0,r),i.copy(e.quem()).setY(e.p.y+.95),t.position.lerpVectors(r,i,s),t.position.y+=4*s*(1-s)*.7;let l=nv(a,-.02,.03,.05,.15);t.rotation.set(0,e.rumoG+S0+3*s,.12*Q(a*30)*(1-s)*Z(a,.03,.08)),wv(t,o*(1-.72*s)*(1-Z(a,.48,.56))),t.scale.y*=1-.22*l,t.scale.x*=1+.12*l,t.scale.z*=1+.12*l;let u=t.scale.y;n.visible=t.visible&&a>0,n.scale.set(.09*u,.24*u,.03*u),n.position.copy(t.position).add(r.set(.06,.66,0).multiplyScalar(u).applyAxisAngle(E0,t.rotation.y)),n.rotation.set(.1*Q(a*20),t.rotation.y,-.35,`YXZ`)}}function my(e,t){let n=new Float32Array(Sm.n);return r=>{if(r<-.45)return e.antes(r);n.set(Cm);let i={l:0,g:0,y:0,giro:0,x:0,z:0,e:1,...t(r,n)};e.a.b.aplica(n),e.corpo(i.l,i.y,i.g,i.giro,i.x,i.z,i.e,i.ey??i.e),e.base(r)}}function hy(e,t){let n=t&&e.poe(t),r=t?[]:Array.from({length:6},()=>e.poe(xv())),i=my(e,(t,n)=>{let r=Z(t,-.42,.14),i=x0(Q((t+.42)*17))*nv(t,-.42,-.36,.08,.16),a=y0(0,t-.2);return ch(n,.03*i+.1*nv(t,.12,.18,.2,.3),0,8*i),{l:1.35*a,y:a>0?.13*x0(Q(a*15))-Tv*e.alt*e.S*.6*Z(t,.16,.28):0,z:a>0?.1*Q(a*15):0,e:(1+.16*r-.05*i)*y0(.001,1-Z(t,.56,.78)),ey:(1-.46*r+.06*i)*y0(.001,1-Z(t,.56,.78))}}),a=new H;return t=>{i(t),n&&(e.ponto(0,.02,-.42,n.position),n.rotation.y=e.rumoG,n.children[1].scale.y=1,n.children[1].position.y=.092-.05*Z(t,-.1,.2),wv(n,Z(t,-.62,-.5)*(1-Z(t,.3,.44)))),r.forEach((n,r)=>{let i=r*1.05;a.copy(e.quem()),n.position.set(a.x+.46*Q(i),e.p.y,a.z+.46*v0(i)),n.rotation.set(.14*Q(t*11+r),i,0),wv(n,1.3*Z(t,.06+r*.04,.22+r*.04)*(1-Z(t,.62,.78)))})}}var gy=e=>my(e,(t,n)=>{let r=nv(t,-.2,-.1,.05,.1),i=y0(0,t-.1);return ch(n,.05*x0(Q(t*40))*Z(t,-.2,0),0,7*Q(t*38)*Z(t,-.2,0)),{y:.5*i+5.2*i*i+.02*r*x0(Q(t*60)),l:.3*Z(t,.1,.7),z:.05*Q(t*44)+.16*Z(t,.1,.6)*(e.lado.x>0?-1:1)*0,giro:5*i*i,e:y0(.001,1-Z(t,.54,.76)),ey:(1+.1*Z(t,.06,.2)-.12*nv(t,-.12,0,.04,.12))*y0(.001,1-Z(t,.54,.76))}}),_y=e=>my(e,(t,n)=>{let r=Z(t,-.02,.12);return n[Sm.i.registro+1]+=150*Z(t,-.4,-.2),ch(n,.04*x0(Q(t*24))*r,0,9*Q(t*24)*r),{l:1.25*ev(t/.74)**1.4,y:t>0?.1*Q(S0*ev(t/.2))-Tv*e.alt*e.S*.6*Z(t,.06,.2)+.05*x0(Q(t*11))*r:0,giro:tv(e.rumo-e.yaw)*Z(t,0,.16),x:-.22*r+.1*Q(t*11)*r,z:.1*Q(t*13)*r,e:y0(.001,1-Z(t,.54,.76))}}),vy=(e,t)=>Array.from({length:e},(e,n)=>t(n)),yy={terraVoa:(e,t,n)=>vy(26,n=>({tipo:`terra`,t:e-.42+.021*n,vida:.5,p:[-.3,.06,.16*(t(n)-.5)],v:[-1-.8*t(n+5),1.7+t(n+9),.8*(t(n+3)-.5)],g:8,r:.022+.02*t(n+7),gira:7})),jatos:e=>vy(54,t=>{let n=t/54;return{tipo:t%6?`agua`:`espuma`,t:e-.42+.44*n,vida:.22,p:[-.24,.52,.02*Q(t)],v:[-2,.5+.5*Q(t*7),.4*Q(t*5)],g:7,r:.04}}),choque:(e,t)=>vy(30,n=>{let r=n*2.4;return{tipo:n%3?`agua`:`espuma`,t:e-.32+.012*n,vida:.38,p:[-.44,.56,0],v:[.5*v0(r),1.2+.8*t(n),1.3*Q(r)],g:6,r:.035+.02*t(n+3)}}),chuva:(e,t)=>vy(34,n=>({tipo:`agua`,t:e-.5+.018*n,vida:.34,p:[-.05+.3*(t(n)-.5),1.55,.4*(t(n+4)-.5)],v:[0,-1.4,0],g:5,r:.032})),pocaCheia:(e,t,n)=>vy(7,t=>({tipo:`poca`,fica:!0,t:e-.45+.1*t,vida:1,p:[.04*Q(t*3),.04,n*.19*t],r:.27-.012*t,g:0})),fumaca:(e,t,n)=>vy(22,r=>({tipo:`poeira`,t:e+.02*r,vida:.42,p:[.12*Q(r),.06,n*.95*(1-(1-r/22)**2)],v:[.5*(t(r)-.5),.5+.4*t(r+2),-n*.3],g:.6,r:.07+.04*t(r+6)})),escape:(e,t,n)=>vy(18,r=>({tipo:`poeira`,t:e+.1+.025*r,vida:.4,p:[0,.1,n*(.1+.9*(r/18)**2)],v:[.4*(t(r)-.5),.4,-n*.7],g:.4,r:.055+.03*t(r)})),fagulhas:(e,t)=>vy(24,n=>{let r=T0(n/8),i=n*2.4;return{tipo:`fagulha`,t:e-.38+r*.14+.004*n,vida:.3,p:[-.4,.85+.1*t(n),0],v:[1.1*v0(i),.9+.7*t(n+2),1.1*Q(i)],g:6,r:.024+.012*t(n)}}),folhas:(e,t,n)=>vy(12,r=>({tipo:`folha`,t:e-.02+.02*r,vida:.9,p:[0,.5+.4*t(r),0],v:[1.3*(t(r+2)-.5),1.3+t(r+5),1.5*(t(r+8)-.5)+n*.5],g:4,ar:1.8,r:.075,gira:7})),jatoBaixo:(e,t)=>vy(54,n=>{let r=.08+.5*n/54,i=n*2.4;return{tipo:n%4?`agua`:`espuma`,t:e+r-.06,vida:.4,p:[.05*v0(i),.1+y0(0,.5*(r-.1)+5.2*(r-.1)**2),.05*Q(i)],v:[.9*v0(i),-1.5,.9*Q(i)],g:5,r:.05+.02*t(n)}}),espuma:(e,t,n)=>vy(30,r=>({tipo:r%2?`espuma`:`agua`,t:e+.022*r,vida:.42,p:[.2*(t(r)-.5),.06,n*1.25*(r/30)**1.4],v:[.9*(t(r+4)-.5),1.1+.6*t(r+2),-n*.5],g:7,r:.042})),corre:(e,t,n)=>vy(8,r=>({tipo:`poeira`,t:e+.18+.03*r,vida:.45,p:[0,.06,n*(.1+.08*r)],v:[.5*(t(r)-.5),.5,-n*.3],g:1,r:.06+.03*t(r)})),gotinhas:(e,t)=>vy(26,n=>{let r=n*2.4;return{tipo:`agua`,t:e+.012*n,vida:.36,p:[0,.75+.2*t(n),0],v:[1.7*v0(r),.7+t(n+1),1.7*Q(r)],g:7,r:.026}}),atchim:(e,t)=>vy(20,n=>({tipo:n%3?`poeira`:`espuma`,t:e+.003*n,vida:.36,p:[-.24,.74,.1*(t(n)-.5)],v:[-1.9*t(n+2)-.4,.3*(t(n+3)-.3),t(n+4)-.5],g:.8,r:.03+.03*t(n)})),penas:(e,t)=>vy(6,n=>({tipo:`pena`,t:e-.1+.05*n,vida:1,p:[.2*(t(n)-.5),1+.3*t(n+2),0],v:[1.2*(t(n+3)-.3),.8,1.4*(t(n+5)-.5)],g:3,ar:2.4,r:.08,gira:4}))},by={pp:{cena:function(e){let t=w1(e.a,e.yaw,e.S,e.lado),n=e.poe(dv()),r=new H,i=new H;return a=>{let o=Z(a,-.62,-.48);if(a<0){e.antes(a);let t=.05*Q(a*24)*o;e.a.corpo.position.addScaledVector(i.copy(e.golpe).applyAxisAngle(E0,-e.yaw),t),e.a.corpo.rotation.x=0}else t(a);if(e.boca(r),wv(n,o*(1-Z(a,.4,.55))),a<0){i.copy(e.quem());let t=y0(.24,b0(.7,r.distanceTo(i.setY(r.y))-.3));n.position.copy(r).addScaledVector(e.golpe,-t/2),n.position.y=r.y-.02+.02*Q(a*40),n.rotation.set(0,e.rumoG,0),n.scale.z=y0(.001,t*o)}else n.position.copy(r).addScaledVector(e.lado,.02).setY(r.y-.06),n.rotation.set(.5+.5*Q(a*26),e.rumo,0),n.scale.z=.34*(1-Z(a,.4,.55))+.001}},partes:[`corre`],sons:[[-.5,`rosna`],[-.22,`rosna`],[0,`estica`],[.12,`late`]]},pb:{cena:function(e){let t=Cv(e,T1(e.a,e.yaw,e.S,e.lado,e.golpe)),n=e.poe(fv());return r=>{t(r);let i=ev((r+.3)/.62);e.ponto(-.18*i,.1+4.4*i*(1-i)*.8,-.3-.1*i,n.position),n.rotation.set(r*11,e.rumoG,r*13),wv(n,Z(r,-.32,-.24)*(1-Z(r,.34,.46))*1.3)}},partes:[`terraVoa`,`folhas`],sons:[[-.42,`terra`],[-.2,`terra`],[-.26,`brota`],[.04,`terra`]]},pr:{cena:e=>hy(e,uv()),partes:[],sons:[[-.42,`bolha`],[-.18,`bolha`],[.06,`bolha`],[.16,`tampa`],[.3,`passo`],[.46,`passo`]]},pq:{cena:e=>ey(e,.78),partes:[`corre`],sons:[[-.05,`fino`],[.02,`mia`],[.34,`pousa`]]},nn:{cena:sy,partes:[`fumaca`],sons:[[-.4,`acelera`],[0,`freia`],[.26,`freia`]]},nb:{cena:e=>py(Object.assign(e,{planta:!0})),partes:[],sons:[[-.05,`papelao`],[.08,`amassa`],[.18,`pulo`],[.48,`papelao`]]},nr:{cena:py,partes:[],sons:[[-.04,`estala`],[.04,`bolha`],[.18,`pulo`],[.48,`papelao`]]},nq:{cena:function(e){let t=e.poe(mv(e.time)),n=.6;return r=>{let i=Z(r,-.62,-.44),a=ev((r+.1)/.34),o=r>.24,s=Z(r,.22,.34),c=y0(0,r-.4),l=c>0?x0(Q(c*15))*.16:0,u=1-Z(r,.62,.8);if(r<-.1)e.antes(r);else{e.inteira(),e.a.b.aplica(e.a.f.parada({},1500,.016,1,null,`escolhida`));let t=1-.42*Z(r,0,.22);e.corpo(n*a,2*a*(1-a)+(1-a)*0-.06*a,0,tv(e.rumo-e.yaw)*Z(r,-.1,.06)*(1-Z(r,.1,.3)),0,0,t),e.a.corpo.visible=!o||s<.8,e.base(r)}e.ponto(n+1*c,0+l,0,t.position),t.rotation.set(0,e.rumo+S0+.14*Q(r*20)*!!o,o?.1*Q(c*15):0),t.userData.abre(1-s);let d=1+.16*nv(r,.22,.27,.28,.36);wv(t,i*u),t.scale.y*=2-d,t.scale.x*=d,t.scale.z*=d}},partes:[],sons:[[-.58,`papelao`],[-.08,`pulo`],[.22,`fita`],[.44,`mia`],[.52,`passo`],[.7,`passo`]]},bp:{petisco:cv,sons:[[-.42,`corte`],[.06,`late`]]},bn:{cena:function(e){let t=e.poe(bv()),n=tv(e.rumo-e.yaw),r=ny(e,t=>{let r=y0(0,t-.16);return{l:1.7*r*r+.25*r,y:iy(t),rumo:e.yaw+n*Z(t,-.04,.2),inc:t<0?-5*ay(t):ry*Z(t,0,.12)-26*nv(t,.14,.22,.3,.46),roda:900*r,tomba:14*nv(t,-.02,.08,.12,.22),e:y0(.001,1-Z(t,.56,.76)),olha:oy(e,t)}});return n=>{r(n),e.ponto(-.36,0,-.3,t.position),t.rotation.y=w0(-e.lado.z,e.lado.x);let i=Z(n,-.3,-.08),a=n>-.08?6*Q((n+.08)*34)*C0(-(n+.08)*9):0;t.userData.braco.rotation.z=(78*(1-i)+a)*S0/180,wv(t,Z(n,-.52,-.38)*(1-Z(n,.4,.56)))}},partes:[`escape`],sons:[[-.3,`folha`],[-.09,`passo`],[-.02,`freia`],[.14,`acelera`]]},bb:{cena:fy,partes:[`fagulhas`],sons:[[-.38,`corte`],[-.24,`corte`],[-.1,`corte`],[.02,`folha`],[.22,`passo`],[.45,`passo`]]},br:{cena:e=>hy(e,null),partes:[],sons:[[-.42,`bolha`],[-.18,`bolha`],[.06,`bolha`],[.12,`brota`],[.22,`brota`],[.32,`brota`]]},bq:{cena:function(e){let t=Array.from({length:9},(t,n)=>e.poe(yv([`#3f8b46`,`#5da84c`,`#2f6f3a`][n%3])));return n=>{let r=Z(n,-.42,.06),i=Z(n,-.05,.16),a=Z(n,.34,.62);n<.1&&e.antes(b0(n,-.03)),e.a.corpo.visible=n<.17;let o=1-.35*Z(n,0,.16);e.a.corpo.scale.multiplyScalar(o),e.base(n),t.forEach((t,o)=>{let s=o*2*S0/9+.9*i+2.6*a,c=.5-.22*i+.3*a,l=r*(1-Z(n,.46,.66));t.visible=l>.01,t.position.copy(e.p).add(t.position.set(Q(s)*c,0,v0(s)*c)),t.position.set(e.p.x+Q(s)*c,e.p.y+.46*l-.1*a,e.p.z+v0(s)*c),rv.set(-.3*i+.9*a+.06*Q(n*24+o),s,0),t.quaternion.setFromEuler(rv),t.scale.set(.165*l,.52*l,.035)})}},partes:[`folhas`],sons:[[-.36,`folha`],[0,`corte`],[.12,`mia`],[.36,`folha`]]},rp:{ataque:0,cena:e=>Ev(e,uv(),.02,0),partes:[`corre`],sons:[[-.4,`agua`],[.05,`late`],[.3,`late`]]},rn:{ataque:0,cena:sy,partes:[`pocaCheia`,`gotinhas`],sons:[[-.3,`agua`],[0,`freia`],[.16,`agua`]]},rb:{ataque:0,cena:function(e){let t=Array.from({length:5},()=>e.poe(xv())),n=ly(e,(e,t)=>{let n=Z(e,-.05,.34),r=y0(0,e-.34),i=Q(e*34)*nv(e,-.05,.05,.3,.4);return Sg(t,e=>[-12*n+7*i,5*i]),{y:5.5*r*r+.9*r,l:.1*n,e:(1+.28*n)*y0(.001,1-Z(e,.56,.82)),ey:(1+.85*n+.06*i)*y0(.001,1-Z(e,.62,.84)),z:.05*i}});return r=>{n(r),t.forEach((t,n)=>{let i=n*1.26,a=Z(r,.02+n*.05,.16+n*.05)*(1-Z(r,.6,.78));e.ponto(.42*v0(i),0,.42*Q(i),t.position),t.rotation.set(.12*Q(r*12+n),i,0),wv(t,1.25*a)})}},partes:[`gotinhas`],sons:[[-.2,`agua`],[.02,`brota`],[.14,`brota`],[.26,`brota`],[.38,`pulo`]]},rr:{ataque:0,cena:function(e){let t=E1(e.a,e.yaw,e.S,e.lado,e.golpe),n=e.poe(sv(ov(.15,.17,.05,`#b9582f`,0,0),X(.045,`#b9582f`,0,.05,0)));return r=>{r<-.03?e.antes(r):t(r),e.a.b.osso.tampa&&e.a.b.osso.tampa.scale.setScalar(r>0?.001:1);let i=y0(0,r);e.ponto(-.35*i,.95+3.6*i-2.6*i*i,.25*i,n.position),n.rotation.set(r*9,r*14,r*5),wv(n,r<0?0:1-Z(r,.58,.78))}},partes:[`jatos`,`choque`,`pocaCheia`],sons:[[-.4,`jato`],[-.14,`jato`],[0,`tampa`],[.08,`agua`]]},rq:{ataque:0,cena:function(e){let t=w1(e.a,e.yaw,e.S,e.lado);return n=>{if(n<-.03)return e.antes(n);t(y0(0,n-.16));let r=nv(n,0,.04,.26,.4);e.a.corpo.rotation.z+=.2*r*Q(n*62),e.a.corpo.rotation.y+=.22*r*Q(n*47),e.base(n)}},partes:[`gotinhas`,`corre`],sons:[[-.05,`pinga`],[.02,`mia`],[.1,`fareja`]]},qp:{cena:e=>{let t=ey(e,.8,3),n=e.poe(lv());return r=>{t(r),e.ponto(.25-.1*r,.11+.34*x0(Q(r*10))*C0(-x0(r)*1.5),-.12+.55*r,n.position),n.rotation.set(r*9,e.rumoG,0),wv(n,Z(r,-.62,-.5)*(1-Z(r,.5,.66)))}},partes:[`corre`],sons:[[-.4,`ruge`],[0,`fino`],[.34,`pousa`]]},qn:{cena:function(e){let t=cy(e),n=tv(e.rumo+S0-e.yaw),r=ny(e,t=>{let r=y0(0,t-.1);return{l:1.5*r*r+.35*r,y:iy(t),rumo:e.yaw+n*Z(t,-.02,.18)+.16*Q(t*21)*Z(t,.1,.2),inc:t<0?-8*ay(t):ry*Z(t,0,.12),roda:-900*r,tomba:9*Q(t*27)*Z(t,.05,.15),e:y0(.001,1-Z(t,.56,.76)),braco:-10*Z(t,-.05,.1)}});return e=>{r(e),t(e)}},partes:[`escape`],sons:[[-.4,`ruge`],[.05,`acelera`],[.2,`bi`],[.34,`bi`],[.48,`bi`]]},qb:{cena:dy,partes:[`folhas`],sons:[[-.03,`corte`],[.02,`folha`],[.12,`helice`]]},qr:{cena:gy,partes:[`jatoBaixo`],sons:[[0,`tampa`],[.04,`jato`],[.24,`jato`],[.44,`jato`]]},qq:{cena:e=>ey(e,.55,3),partes:[`corre`],sons:[[-.42,`ruge`],[-.02,`mia`],[.34,`pousa`]]},kp:{ataque:2,castanha:!0,sons:[[.06,`late`]]},kn:{ataque:1,cena:function(e){let t=e.poe(vv()),n=ny(e,t=>{let n=y0(0,t);return{l:.55*Z(t,.05,.9),g:.3*Z(t,.05,.8),y:.173+1.15*n+1.2*n*n,rumo:e.yaw+.7*n,inc:t<0?-7*ay(t):16*Z(t,0,.2),tomba:13*Q(t*7)*Z(t,0,.2),e:y0(.001,1-Z(t,.56,.84)),olha:oy(e,t)}}),r=new H;return i=>{n(i);let a=Z(i,-.1,.16)*(1-Z(i,.56,.84));e.a.corpo.updateWorldMatrix(!0,!1),t.position.copy(r.set(0,1.02,-.05).applyMatrix4(e.a.corpo.matrixWorld)),t.position.y+=.3*a,t.rotation.set(0,i*1.2,.16*Q(i*7)),wv(t,a),t.scale.y*=.35+.65*Z(i,-.02,.2)+.08*Q(i*25)*C0(-y0(0,i)*5)}},partes:[`penas`],sons:[[-.1,`vento`],[.02,`abre`],[.24,`plana`]]},kb:{ataque:1,cena:uy,partes:[`folhas`],sons:[[-.4,`helice`],[-.05,`helice`],[.25,`helice`]]},kr:{ataque:2,cena:_y,partes:[`pocaCheia`,`espuma`,`chuva`],sons:[[-.4,`bica`],[-.3,`agua`],[0,`agua`],[.2,`tampa`]]},kq:{ataque:1,cena:function(e){let t=w1(e.a,e.yaw,e.S,e.lado),n=e.poe(pv(e.time)),r=new H,i=new H;return a=>{if(a<0){e.antes(a);let t=Z(a,-.3,-.05);e.a.corpo.rotation.x=-.16*t,e.a.corpo.scale.y*=1+.07*t}else{t(y0(0,a-.16));let n=ev(a/.2);e.a.corpo.rotation.x+=.42*Q(S0*n),e.a.corpo.scale.y*=1-.16*Q(S0*n),e.base(a)}e.boca(r,.24);let o=Z(a,-.72,-.1);a<0?n.position.copy(r).add(i.set(.2*Q(a*10)*(1-o),.72*(1-o)+.04,0)):(n.position.y+=.02,n.position.addScaledVector(e.golpe,-.05*C0(-a*5))),n.rotation.set(.5*Q(a*10),e.rumoG+a*2,.5*v0(a*9)),wv(n,Z(a,-.74,-.62)*(1-Z(a,.3,.45)))}},partes:[`atchim`,`corre`],sons:[[-.2,`inspira`],[0,`atchim`]]}},xy=(e,t,n,r)=>(e.partes||[]).flatMap(e=>yy[e](t,n,r)),Sy=`./cenarios/`,Cy=(e,t,n,r,i,a,o)=>fl(dl(`cube`,()=>new wt),e,t,n,r,i,a,o),wy=e=>e.traverse(e=>{if(e.isMesh||e.isInstancedMesh){if(e.userData.proprio){e.geometry.dispose();for(let t of[].concat(e.material))t.map?.dispose(),t.dispose()}e.dispose?.()}}),Ty=4,Ey=84,e2={varanda:function(e,t){let n=new x,r=[],i=t.clone();i.repeat.set(20,9),i.needsUpdate=!0;let a=new ve(new Ee(30,64),new W({color:`#bb7946`,roughness:.95,bumpMap:i,bumpScale:.14}));a.userData.proprio=!0,a.rotation.x=-Math.PI/2,a.position.y=-.42,a.receiveShadow=!0,n.add(a);for(let e=-7;e<=7;e++)n.add(Cy(`#8b4c2b`,0,-.418,e*1.45,26,.006,.015));for(let[e,t]of[[-5.6,-4.6],[5.7,4.7],[5.7,-5],[-6,4.8]]){let i=new x;i.userData.em=new H(e,1,t),r.push(i),n.add(i),i.add(pl(.55,.36,.83,Y.terra,e,0,t),pl(.58,.58,.13,Y.terraL,e,.4,t),pl(.5,.5,.1,Y.soil,e,.43,t));for(let n=0;n<12;n++){let r=n*2.4,a=.42+n%3*.15,o=X(.32,[Y.green,Y.greenD,`#82923b`][n%3],e+a*Math.sin(r),.98+n%4*.16,t+a*Math.cos(r),.78,2.6,.26);o.rotation.set(.7,r,0,`YXZ`),i.add(o)}}n.add(pl(.38,.29,.62,`#ffe7bd`,3.5,-.1,-5.35),pl(.32,.32,.01,`#4a2514`,3.5,.216,-5.35),hl(.18,.05,`#ffe7bd`,3.88,-.06,-5.35));for(let e=-5;e<=5;e++)n.add(pl(.13,.16,4,Y.terra,e*2,-.5,-9));return n.add(Cy(Y.terraL,0,1.52,-9,22,.23,.33)),{grupo:n,vasos:r,ceu:new Et(`#9dd9ea`),nevoa:new ie(`#F4E3BF`,22,40),anda(){},lado(){},solta(){wy(n),i.dispose()},luz:{alto:`#FFF6E3`,baixo:`#8A5A3A`,claro:1.1,sol:`#FFF1D6`,forca:2.1,de:[5,11,7],lado:.5,exposicao:1.05,alcance:7}}},praca:async function(t){let n=new mt,r=new rt,i=new x,{mesa:a}=t,o=e=>(e.colorSpace=se,e.anisotropy=4,e),[s,c,l,u]=await Promise.all([n.loadAsync(Sy+`praca-360.webp`).then(o),r.loadAsync(Sy+a.arquivo+`.glb`),...[`w`,`b`].map(e=>a.arte?n.loadAsync(Sy+a.arte[e]+`.webp`).then(e=>(e.flipY=!1,o(e))):null)]),d=new fe(Ey,96,48);d.scale(1,1,-1);let p=d.attributes.position,m=new H;for(let e=0;e<p.count;e++)m.fromBufferAttribute(p,e),m.y>=0||(m.multiplyScalar(m.y<-33?-22/m.y:1-m.y*m.y/3267),p.setXYZ(e,m.x,m.y,m.z));let h=new ve(d,new sn({map:s,toneMapped:!1,fog:!1}));h.position.y=Ty,h.rotation.y=Math.PI/2,h.userData.proprio=!0,i.add(h);let g=document.createElement(`canvas`);g.width=g.height=128;let _=g.getContext(`2d`),v=_.createRadialGradient(64,64,8,64,64,64);v.addColorStop(0,`rgba(20,6,2,.62)`),v.addColorStop(1,`rgba(20,6,2,0)`),_.fillStyle=v,_.fillRect(0,0,128,128);let y=new ve(new pn(44,44),new sn({map:new G(g),transparent:!0,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.y=-17.85,y.userData.proprio=!0,i.add(y);let b=[],S=null;c.scene.traverse(e=>{if(!e.isMesh)return;let t=e.material;if(e.userData.proprio=!0,e.receiveShadow=!0,e.castShadow=!t.transparent,t.map&&(t.map.anisotropy=8),(t.name===`time`||t.name.includes(`'#A30F18'`)&&!t.map)&&b.push(t),t.name.includes(`mesa-verm`)&&t.map){S=t;for(let e of[l,u])e&&(e.repeat.copy(t.map.repeat),e.offset.copy(t.map.offset),e.rotation=t.map.rotation,e.channel=t.map.channel,e.wrapS=t.map.wrapS,e.wrapT=t.map.wrapT)}}),i.add(c.scene);let C=new e(new Ee(.2,6),new W({color:`#FFC928`,side:2,roughness:.7}),22),w=new f,T=e=>{let t=Math.sin(e*127.1+3.7)*43758.5;return t-Math.floor(t)},E=[...Array(22)].map((e,t)=>{let n=T(t)*6.28,r=7.5+T(t+50)*13;return{x:Math.sin(n)*r,z:Math.cos(n)*r,f:T(t+99)*33,v:1.1+T(t+140)*.8}});C.frustumCulled=!1,C.userData.proprio=!0,i.add(C);let D=new sn({colorWrite:!1,depthWrite:!1,side:2}),O=[];for(let t=0;t<5;t++){let n=new e(new pn(.95,.6),D,46);for(let e=0;e<46;e++){let r=n=>T(t*400+e*7+n);w.position.set((r(0)-.5)*6,(r(1)-.5)*2,(r(2)-.5)*5),w.rotation.set(r(3)*3,r(4)*3,r(5)*3),w.updateMatrix(),n.setMatrixAt(e,w.matrix)}n.castShadow=!0,n.frustumCulled=!1,n.userData.proprio=!0,n.position.set(-14+t*2.6,17+t*.5,-1-t*2.4),i.add(n),O.push(n)}return{grupo:i,vasos:[],ceu:h,nevoa:null,anda(e,t,n){C.visible=!t;for(let e of O)e.visible=!t;if(t)return;let r=e/1e3;O.forEach((e,t)=>{e.rotation.z=Math.sin(r*.9+t)*.09,e.position.y=17+t*.5+Math.sin(r*.6+t*2)*.35}),E.forEach((e,t)=>{w.position.set(e.x+Math.sin(r*.8+t)*1.2,15-(r*e.v+e.f)%33,e.z+Math.cos(r*.6+t)),w.rotation.set(r*1.3+t,r+t,t),w.scale.setScalar(Math.max(1e-4,Math.min(1,w.position.distanceTo(n)/4-1.2))),w.updateMatrix(),C.setMatrixAt(t,w.matrix)}),C.instanceMatrix.needsUpdate=!0},lado(e){for(let t of b)t.color.set(a.time[e]);S&&(e===`w`?l:u)&&(S.map=e===`w`?l:u)},solta(){wy(i),l?.dispose(),u?.dispose()},luz:{alto:`#FFF0DC`,baixo:`#A07C5C`,claro:1.15,sol:`#FFD9A8`,forca:3.1,de:[-21,23,13],lado:0,exposicao:.97,alcance:9.5,reflexo:.8}}}},t2=(e,t)=>e2[e.cenario](e,t),n2=`xadrezSemGpu`,r2=`28/12 17:27`,i2=!(`gpu`in navigator),a2=()=>{try{return i2||localStorage.getItem(n2)===r2}catch{return i2}},o2=()=>{i2=!0;try{localStorage.setItem(n2,r2)}catch{}};async function s2(e,t){if(e===`gpu`&&!a2())try{let e=await(await _n(async()=>{let{motorGpu:e}=await import(`./motor-gpu-BS4gY_W3.js`);return{motorGpu:e}},__vite__mapDeps([0,1,2,3]),import.meta.url)).motorGpu(t);if(e)return e;i2=!0}catch(e){console.warn(`WebGPU não abriu, seguindo no WebGL`,e),o2()}return function(){let e=new ol({antialias:!0});return e.shadowMap.enabled=!0,e.shadowMap.type=1,e.toneMapping=4,{tipo:`gl`,renderer:e,desenha:(t,n)=>e.render(t,n),ajusta(){},azulejo(){},ceu(){},pmrem:()=>new ti(e),solta(){e.dispose(),e.forceContextLoss()}}}()}var c2={onca:{molde:mu,corrida:ud,sentada:vu,parada:function(e,t,n,r,i,a){e.v??=new Float32Array(vu),e.alvo??=new Float32Array(mu.n);let o=t/1e3+r*1.7,s=e.alvo,c=mu.i,l=9.5,u=o%l,d=wu(Math.floor(o/l),r),f=a===`calma`&&i===null,p=1;if(s.set(a===`escolhida`?yu:a===`perdeu`?bu:a===`venceu`?xu:vu),e.olho=a===`perdeu`?.45:Tu(o,r),e.lingua=0,s[c.peito]+=1.1*Math.sin(o*1.9),Cu(s,-.8*Math.sin(o*1.9-.5),0,0),f&&d<.34){let t=Z(u,.6,1.1)*(1-Z(u,3.6,4.3)),n=Z(u,1,1.2)*(1-Z(u,3.2,3.5)),r=.5-.5*Math.cos((u-1)*8.4);iu(s,s,Su,t),Cu(s,-9*n*r,0,4*n*Math.sin((u-1)*4.2)),e.lingua=n*r,e.olho=Math.max(e.olho,.75*n),p=1-t}else if(f&&d<.56){let e=(d<.45?1:-1)*(Z(u,.6,1.5)*(1-Z(u,3.4,4.3))*62);Cu(s,-3*Math.abs(e)/62,e,0),s[c.peito+1]+=e*.16,p=1-Math.abs(e)/62}else if(f&&d<.72){let t=Z(u,.8,1)*(1-Z(u,1.5,1.9)),n=Math.sin((u-.8)*34);Cu(s,7*t,9*t*n,15*t*n),s[c.orelhaE+2]+=16*t*Math.sin((u-.86)*34),s[c.orelhaD+2]+=16*t*Math.sin((u-.86)*34),e.olho=Math.max(e.olho,t),p=1-t}let m=Math.max(0,Math.sin(o*.9+2)-.93)*14;if(s[c.orelhaE+2]+=m*12*Math.sin(o*38),a!==`perdeu`){let e=i??13*Math.sin(o*.37)*p;Cu(s,0,e,0),s[c.peito+1]+=e*.16}let h=Math.max(0,Math.sin(o*.7))**2*(a===`escolhida`?1.8:1);return s[c.rabo4+1]+=26*h*(.5+.5*Math.sin(o*5)),s[c.rabo3+1]+=7*h*(.5+.5*Math.sin(o*5-.8)),iu(e.v,e.v,s,1-Math.exp(-n*13)),e.v},cena:mf},caramelo:{molde:hf,corrida:dd,sentada:_f,parada:function(e,t,n,r,i,a){e.v??=new Float32Array(_f),e.alvo??=new Float32Array(hf.n);let o=t/1e3+r*2.3,s=e.alvo,c=7.5,l=wu(Math.floor(o/c),r),u=o%c,d=a===`escolhida`||a===`venceu`,f=a===`calma`&&i===null,p=1,m=14;if(s.set(a===`perdeu`?bf:_f),s[gf.peito]+=.9*Math.sin(o*2.4),e.olho=a===`perdeu`?.4:Tu(o,r),a===`perdeu`)xf(s,0,6*Math.sin(o*.5),0,-8);else{let t=f?Z(u,.7,1.2)*(1-Z(u,3.4,4)):0,n=r%2?1:-1;if(i!==null)xf(s,-4,i,0,16);else if(l<.2)xf(s,0,0,-30*t,8*t);else if(l<.36)xf(s,0,34*n*t,0);else if(l<.52)xf(s,-15*t+3*t*Math.sin(u*19),12*n*t*Math.sin(u*1.7),0,4*t),p=1+t;else if(l<.66){let t=f?Z(u,.7,.9)*(1-Z(u,1.5,1.9)):0,n=Math.sin((u-.7)*30);xf(s,6*t,8*t*n,20*t*n),s[gf.orelhaE+2]+=42*t*Math.sin((u-.78)*30),s[gf.orelhaD+2]+=42*t*Math.sin((u-.78)*30),e.olho=Math.max(e.olho,t),m=30}else if(l<.82&&f){let t=Z(u,.6,2.6),r=Z(u,5,5.12),i=t*(1-r);iu(s,s,Sf,i),xf(s,i*(3*Math.sin(u*2.2)-6*Z(u,2.9,3.1)*(1-Z(u,3.1,3.6))),0,0,-6*i);let a=r*(1-Z(u,5.5,6.2));xf(s,-4*a,24*n*a*Math.sin((u-5)*5),0,30*a),s[gf.peito]-=3*a,e.olho=Math.max(e.olho*(1-r),Z(u,.9,2.3)*(1-Z(u,5,5.05))),p=1-i,r>0&&(m=26)}d&&xf(s,-3+3*Math.sin(o*9),0,5*Math.sin(o*3.1),8+5*Math.sin(o*9)),(a===`venceu`||a===`late`)&&(iu(s,s,yf,Math.max(0,Math.sin(o*(a===`late`?11:5)))**3*.7),a===`late`&&(s[gf.cabeca+1]=s[gf.orelhaE+1]=s[gf.orelhaD+1]=i??0))}let h=a===`perdeu`?0:d?1:i===null?Math.min(1,Math.max(0,Math.sin(o*.9))**3*p+Math.max(0,p-1)):.6,g=.5-.5*Math.cos(o*(d?17:12));return s[gf.rabo2]-=26*h*g,s[gf.rabo3]-=48*h*g,s[gf.rabo4]-=66*h*g,iu(e.v,e.v,s,1-Math.exp(-n*m)),e.v},cena:cp},motoboy:{molde:lp,sentada:up,parada:function(e,t,n,r,i,a){e.v??=new Float32Array(up),e.alvo??=new Float32Array(lp.n);let o=t/1e3+r*1.7,s=e.alvo,c=Math.floor(o/5.5),l=Math.abs(Math.sin(c*12.9+r*78.2))*43758.5%1,u=o/5.5%1,d=Math.sin;if(s.set(up),s[dp.torso]+=.8*d(o*2.1),s[dp.mochila]+=1.1*d(o*2.1-.6),a===`perdeu`)fp(s,5,.8),s[dp.cabeca]+=32,s[dp.torso]+=6,s[dp.mochila]+=6,s[dp.cabeca+1]+=9*d(o*.7);else if(a===`escolhida`||a===`venceu`){let e=Math.max(0,d(o*(a===`venceu`?4.2:3)))**6;fp(s,-9*e+.5*d(o*46),.4),s[dp.mochila]+=4*e,a===`venceu`&&(s[dp.cabeca]+=7*d(o*8.4)),s[dp.cabeca+1]+=i??0}else{let e=Z(u,.1,.16)*(1-Z(u,.52,.6)),t=r%2?1:-1;if(i!==null)s[dp.cabeca+1]+=i*.9,s[dp.cabeca]-=3;else if(l<.3)s[dp.cabeca]+=20*e,s[dp.cabeca+1]+=10*t*e;else if(l<.55)s[dp.cabeca+1]+=42*t*e*d(Math.PI*Math.min(1,u*1.6));else if(l<.75){let t=e*Math.max(0,d(o*9))**3;fp(s,-6*t+.4*e*d(o*46),.4),s[dp.mochila]+=3*t}}return iu(e.v,e.v,s,1-Math.exp(-n*13)),e.v},cena:function({A:e,B:t,yaw:n,quina:r,cap:i,v:a,folga:o=!0}){let s=fm(e,r,t,.4),c=s.total,l=[],u=[],d=[],f=[],p=!r&&a===2&&!i,m=!r&&!p,h=!!r&&a===2,g=r?vp(t.x-r.x,t.z-r.z):0,_=s.ponto(0)[2],v=s.ponto(c)[2],y=um(_-n),b=um(n-v),x=.17328,S=0,C=[],w=null,T=null,E=e=>e+nm,D=.1,O=.44,k=.3,A=k+(xp(y)>.1?.16+.08*xp(y):0),j=bp(.56,A+.06);l.push([D,`pedido`],[O,`aceita`],[j-.16,`acelera`]),u.push([0,0,0],[j,0,0]),d.push([0,x,0],[j-.16,x,0],[j,x,0]),f.push([0,0,0],[k,0],[(k+A)/2,xp(y)>.1?-7:0],[A,0],[j-.1,7],[j,2]);let M=j;if(m){let e=.04,t=.6,n=.4,r=[2.35,2.25,2.3][a];w={de:e,ate:t,h:t=>em+n*lm((t-e)/.5599999999999999,0,1)**2};let o=E(t),s=2*o/r*.94,d=M+s,p=c-r*.06,m=(p-o)/r,h=(-.4+7*m*m)/m;u.push([d,o,r],[d+m,p,r],[d+m+.15,c,0]),C.push([d,d+m,.628,h,14]),l.push([d,`pulo`],[d+m,`pousa`]);let g=-_p(2*n/.5599999999999999)/wp;f.push([M+s*.45,12],[d-.05,cm+g],[d+.02,cm+g-2]),f.push([d+m*.5,6],[d+m,-4]),M=d+m,i&&(S=M-.03)}else{let e=2.5,t=E(.29919999999999997),n=2*t/e,r=pm(em),o=M+n,d=o+r,m=t+e*r;u.push([o,t,e],[d,m,e]),C.push([o,d,em,0,sm]),l.push([o,`pulo`],[d,`poeira`]),f.push([o-.05,-9],[d,-5]),M=d,h?f.push([M+.14,-3]):f.push([M+.15,cm]);let _=a===1?3.3:2.9,v=(s.c0+s.c1)/2;if(i){let e=c-.98,t=3.4,n=bp(.15,e-m-.5),r=2*n/5.9;u.push([M+r,m+n,t]),M+=r;let i=2*(e-m-n)/t;u.push([M+i,e,0]),l.push([M,`freia`],[M+i*.5,`poeira`]),f.push([M,cm],[M+i*.8,47.3],[M+i+.14,cm],[M+i+.3,-8],[M+i+.42,13],[M+i+.52,6],[M+i+.66,10]),S=M+i+.41,l.push([S,`golpe`]),M+=i+.66;let a=.4,o=(c-.12-e)/a;u.push([M,e,0],[M+.1,e+.05,o],[M+.1+a*.92,c-.12,o],[M+.1+a*.92+.15,c,0]),C.push([M+.08,M+.1+a*.92,0,(em+.5*sm*.38800000000000007**2)/.38800000000000007,sm]),l.push([M+.08,`pulo`],[M+.1+a*.92,`pousa`]),f.push([M+.08,-8],[M+.28,2],[M+.1+a*.92,-3]),M+=.4680000000000001}else{let e=g>1.5?.92:.46,t=.27,n=e/t,r=c-n*.06-e,i=r-nm,a=i-.42;w={de:a,ate:i,h:e=>.15*lm((e-a)/.42,0,1)**1.6};let o=M,d=(e,t)=>{let[,n,r]=u.at(-1),i=e-n;i>.02&&(M+=2*i/(r+t),u.push([M,e,t]))};if(p){let e=c/2;d(e-.34,1.15),l.push([M-.14,`bi`],[M+.06,`bi`],[M+.24,`bi`]),T=[M-.3,0],d(e+.22,1.15),T[1]=M+.1,l.push([M,`acelera`])}else d(s.c0,_),d(v,_*.94),r>s.c1+.1&&d(s.c1,_);if(d(r,n),h){let e=bp(2,Sp((M-.3-o)/.2));for(let t=1;t<e;t++)f.push([o+.14+(M-.44-o)*t/e,t%2?4:-4]);for(let e=0;e<3;e++)l.push([o+.2+e*.17,`corta`])}C.push([M,M+t,.15,1.908888888888889,sm]),l.push([M,`pulo`],[M+t,`pousa`]),h?f.push([M-.3,6]):f.push([M-.2,cm]),f.push([M-.02,6],[M+t*.5,-2],[M+t,-4]),u.push([M+t,r+e,n],[M+t+.15,c,0]),M+=t}}let N=M,P=pp*2;f.push([M+.1,9],[M+.24,-4],[M+.36,1],[M+.46,0]);let F=M+.1,I=F+(xp(b)>.1?.18+.08*xp(b):0),ee=bp(M+.56,I+.2);l.push([M+.16,`buzina`],[M+.34,`buzina`]),l.sort((e,t)=>e[0]-t[0]);let L=mm(u),R=uu(f),z=e=>(L(e+.012)-L(e-.012))/.024,B=e=>w&&e>w.de&&e<w.ate?w.h(e):e<om||e>c-om&&!m||m&&e>1?em:0;function te(e){for(let[t,n,r,i,a]of C)if(e>=t&&e<n)return r+i*(e-t)-.5*a*(e-t)**2;let t=e>N?em:i&&!m&&e>C[0][1]?0:B(L(e)-nm);return t-(t>.22699999999999998&&t<.22899999999999998?tm*(e>N?Z(e,N,N+.07)+.5*dm(e,N,N+.07,N+.07,N+.2):1-Z(e,j,j+.18)):0)}let ne=e=>i&&!m?bp(0,R(e)-cm)*wp:0,re=(e,t,n)=>(e(t-n)+2*e(t)+e(t+n))/4,V=e=>{let t=L(e),n=0;for(let e=-4;e<=4;e++)n+=s.curva(t+e*.07+.06);n/=9;let r=z(e);return lm(_p(r*r*n/9)/wp,-ae,ae)},ie=e=>re(V,e,.03),ae=o?a===1?50:40:24,oe=L(ee),se=Sp(oe/rm/P)||1,ce=Sp(oe/im/P)||1,le=e=>Z(e,j-.16,j+.12);return{dur:ee,hit:S,eventos:l,rota:s,fim:c,salta:m,lombada:w,chao:B,sai:j,aceita:O,toca:D,pousou:N,passagem:T,distancia:L,quadro(e){let t=L(e),o=Z(e,k,A+.001),l=Z(e,F,I+.001),u=t-nm,[d,f,p]=s.ponto(t);p=_;let h=s.ponto(t-.1),g=s.ponto(t+am-.1);if(r&&(p=gp(g[0]-h[0],g[1]-h[1]),t<.02&&(p=_),t>c-.02&&(p=v)),r){let e=Z(t,c-.3,c-.02);p+=um(v-p)*e}let x=e<j?n+y*o:e>F?v+b*l:p,w=R(e),E=-ie(e),M=m&&a===1?26*dm(e,C[0][0],C[0][0]+.22,C[0][1]-.22,C[0][1]):0,P=new Float32Array(lp.n),re=(e,t,n=0,r=0)=>P.set([t,n,r],Tp[e]),V=le(e),ae=lm((z(e+.03)-z(e-.03))/.06,-14,14),de=lm((te(e-.02)-te(e-.07))/.05,-3,3);if(re(`moto`,w),re(`torso`,w*.42+lm(ae*.7,-8,9)-2.5*de,0,E*-.12),re(`cabeca`,w*.06+lm(ae*.3,-4,4)+(m?10*dm(e,C[0][0]+.1,C[0][0]+.3,C[0][1]-.1,C[0][1]):0),E*-.35,E*-.35),re(`mochila`,w*.42+lm(ae*.7,-8,9)+5*de,0,E*-.05),P[Tp.cabeca]+=13*dm(e,D,.2,O,.56),T){let t=dm(e,T[0],T[0]+.15,T[1]-.1,T[1]+.1);P[Tp.cabeca+1]+=34*t*mp((e-T[0])/(T[1]-T[0])*pp*2),P[Tp.torso]-=5*t}let fe=a===1?60*yp(1,xp(E)/40):0;re(`coxaE`,w,0,E<0?0:fe),re(`coxaD`,w,0,E<0?-fe:0);let pe=t/oe*360;re(`rodaT`,w+pe*se+720*V*(e<ee)),re(`rodaF`,w+pe*ce);let me=te(e)+am*mp(ne(e)),he=Z(e,ee-.12,ee);return he>0&&iu(P,P,ue(P),he),{x:d+mp(x)*-.12312,z:f+hp(x)*-.12312,y:me,rumo:x,tomba:E+M,giro:M*.8,pose:P,farol:Z(e,O,.54)*(1-Z(e,ee-.15,ee)),chao:B(u),velocidade:z(e),sai:1-Z(e,j+(m?.42:.34),j+(m?.6:.5)),entra:i?Z(e,S+(m?-.12:.1),S+(m?.02:.28)):Z(e,N-.52,N-.3)}}};function ue(e){let t=new Float32Array(up);for(let n=3;n<t.length;n++)t[n]+=360*Sp((e[n]-t[n])/360);return t}},anda:`moto`},filtro:{molde:Sm,sentada:Cm,parada:function(e,t,n,r,i,a){e.v??=new Float32Array(Cm),e.alvo??=new Float32Array(Sm.n);let o=t/1e3+r*2.9,s=e.alvo,c=6.8,l=o%c,u=wu(Math.floor(o/c),r),d=a===`calma`&&i===null;if(s.set(Cm),e.gota=0,a===`perdeu`)sh(s,0,5),ch(s,.012,0,19),s[wm[`tampa@`]]-=.03,s[wm.cima+2]+=4,e.gota=o*.8%1;else if(a===`venceu`)sh(s,0,9*Tm(o*6)),ch(s,.1*eh(Tm(o*6)),0,9*Tm(o*6));else if(a===`escolhida`){ch(s,.035*eh(Tm(o*5.2)),0,5*Tm(o*5.2)),lh(s,26*Tm(o*2.6));for(let e of[`baixo`,`cima`,`torneira`,`tampa`,`registro`])s[wm[e]+1]+=i===null?0:th(-24,nh(24,i*.35))}else if(i!==null)s[wm.cima+1]+=i*.22,s[wm.tampa+1]+=i*.22,ch(s,.008,3);else if(u<.34){let e=Z(l,.6,1)*(1-Z(l,2.9,3.4));ch(s,e*.016*eh(Tm(o*23)),0,e*3.5*Tm(o*23))}else if(u<.74){let t=u<.54?2:1;for(let n=0;n<t;n++){let t=(l-.8-n*1.5)/1.1;t>0&&t<1&&(e.gota=t)}lh(s,20*Z(l,.5,.9)*(1-Z(l,4,4.5)))}else if(u<.86){let e=Z(l,.6,.8)*(1-Z(l,2.4,2.8));sh(s,0,e*3.4*Tm((l-.6)*9)),ch(s,0,0,e*-4*Tm((l-.6)*9))}return a===`calma`&&!d&&(e.gota=0),iu(e.v,e.v,s,1-Math.exp(-n*(a===`calma`?22:16))),e.v},cena:function(e,t,n,r,i=bh){let a=[],o=[],s=[],c={pose:new Float32Array(Sm.n),corre:!1,vira:0,giro:0,esc:1,sai:1,entra:0,rumo:null,inc:null},l=(e,t,n,r)=>o.push(...yh(`agua`,e,t,n,{r:.032,...r})),u=(e,t,n,r=1,i=0)=>o.push({tipo:`poca`,fica:!0,t:e,vida:r,p:[t,.03,i],r:n,g:0}),d=e=>e.bate.forEach(e=>a.push([e,`tampa`])),f=e=>{for(a.sort((e,t)=>e[0]-t[0]);a.length&&a.at(-1)[0]>=e.dur;)a.pop();return{hit:0,junto:!1,eventos:a,particulas:o,...e}};if(t<2&&!r){if(n===0){let t=.16,n=.46,r=.6,i=1.02,o=lu([[0,0],[t,0],[n,e*.95],[r,e],[i,e]]),s=og(.26,.23,.32);return d(s),a.push([t,`pulo`],[n,`pousa`],[n,`poeira`]),l(.32,[e*.45,1.35,0],5,{sobe:1.2,abre:.35,r:.022}),f({dur:i,junto:!0,quadro(e){c.pose.set(Cm),c.x=o(e),c.y=e<n?su(e,t,n,0,0,.2):su(e,n,r,0,0,.03),c.esc=1-.07*ag(e,.03,.12,t,.21000000000000002)+cu(e,n,.09)+cu(e,r,.03);let i=s.y(e);return ch(c.pose,i,0,14*xh((e-t)*13)*Th(1,i*9)),c}})}if(n===1){let t=.42,n=1.02,r=uu([[t,0,0],[.54,e*.06],[n,e,0]]),i=og(1.04,.07,.18);d(i),a.push([.08,`pinga`],[.3,`pinga`],[t,`agua`],[n,`pousa`]);for(let e of[.06,.24])o.push({tipo:`agua`,t:e,vida:.34,p:[ig[0],ig[1],0],v:[0,0,0],g:9,r:.036});for(let t=0;t<6;t++)u(.32+t*.1,.34+t*e*.14,.3-.02*Ch(t-2),.95,.05*xh(t*2));return l(.56,[.45,.04,.2],5,{abre:.7}),l(.97,[e+.25,.05,0],9,{frente:.5}),f({dur:1.34,junto:!0,quadro(e){c.pose.set(Cm),c.x=r(e),c.y=0,c.vira=Z(e,.12,.36)*(1-Z(e,.97,1.24));let a=-8*ag(e,t,.54,.86,n)+7*ag(e,.92,n,1.05,1.22);return c.incFrente=a,lh(c.pose,80*ag(e,0,.06,.34,.44)),ch(c.pose,i.y(e)+.02*ag(e,t,.52,.8200000000000001,n)*Ch(xh(e*30)),-a*.6),c}})}let t=.1,r=.24,i=.82;for(let e=0;e<3;e++)a.push([t+(e+1)*r-.02,`passo`],[t+(e+1)*r,`tampa`]);return a.push([i,`pousa`]),f({dur:1.08,junto:!0,quadro(n){c.pose.set(Cm);let a=wh(0,Th(3,(n-t)/r)),o=Th(2,tg(a)),s=a-o,l=o%2?1:-1,u=(n<i?xh(bh*s):0)*10*l;c.x=e*(o+Z(s,.1,.9))/3,n>=i&&(c.x=e),c.y=0,c.vira=0;let d=[0,15,-15,0];return c.giro=d[o]+(d[o+1]-d[o])*Z(s,.1,.9),n>=i&&(c.giro=0),c.incLado=u,c.esc=1+cu(n,i,.05),ch(c.pose,.035*Ch(xh(bh*s))*(n<i),0,-u*.8),c}})}let p=t>=4,m=r&&t<2,h=e,g=p&&n!==1,_=p&&n===1,v=!p&&n===1,y=!p&&n===2,b=.58,x=r?h-.8:h-.6,S=.16,C=.45999999999999996,w=wh(0,x-b),T=r?n:0,E=[[0,0,0],[S,0,0]],D=[],O=[],k=[],A=[],j=S,M=[],N=g?i+(i>.1?-bh:bh):i;if(!m){s.push([S,C,0,ng,.16]),a.push([S,`pulo`],[C,`pousa`],[C,`poeira`]),E.push([C,b]),j=C,l(C,[b,.05,0],6),u(.43999999999999995,b,.34,.8);let e=wh(.18,Th(1.3,w/(g?4.6:_?3.9:v?1.75:2.7))),t=j,n=j+e;if(w>.05?E.push([n-e*.12,b+w*.93],[n,x,0]):E[2][2]=0,j=n,M=[t,n],g||_||y)for(let n=b;n<x;n+=.2)u(t+(n-b)/wh(.1,w)*e,n,.24+.06*vh(n*7),.75,.07*xh(n*9));if(g){a.push([t-.02,`jato`],[t+e*.4,`agua`]);for(let n=0;n<84;n++){let r=n/84,i=t-.1+e*.96*r,a=b+w*Th(1,wh(0,(i-t)/e))-ig[0];o.push({tipo:n%5?`agua`:`espuma`,t:i,vida:.34,p:[a,.4,.02*xh(n)],v:[-2.2-vh(n),-.2+.9*vh(n+40),.7*(vh(n+80)-.5)],g:7,r:.048*(.7+.6*vh(n+7))})}D.push([t-.1,0],[t+.1,13],[n-.16,11],[n,-8],[n+.16,0])}else if(_){a.push([t,`agua`],[t+e*.5,`agua`],[n,`freia`]),D.push([t,0],[t+.12,-11],[n-.2,-9],[n,15],[n+.22,0]);for(let n=0;n<40;n++){let r=n/40,i=t+e*r,a=b+w*r;o.push({tipo:n%3?`agua`:`espuma`,t:i,vida:.42,p:[a+.18,.06,.24*(n%2?1:-1)],v:[.9,1+.8*vh(n),(n%2?1:-1)*(.5+.5*vh(n+3))],g:7,r:.05*(.7+.6*vh(n+7))})}l(n,[x+.1,1.25,0],16,{frente:1.1,sobe:1.1,abre:.5}),u(n+.1,x+.45,.4,.8)}else if(v){let r=wh(2,Eh(w/.34));for(let n=0;n<r;n++){let i=t+e*(n+.5)/r,o=n%2?1:-1;O.push([t+e*n/r,0],[i,11*o]),A.push([i,13*o]),k.push([i,-15*o]),a.push([t+e*(n+1)/r,`passo`],[i,`tampa`])}O.push([n,0]),A.push([n,0]),k.push([n,0]),A.unshift([t,0]),k.unshift([t,0])}else if(y){a.push([t,`agua`],[n,`tampa`]),A.push([t-.05,0,0],[n+.05,720,0]);for(let n=0;n<30;n++){let r=n/30,i=t+e*r,a=r*4*bh;o.push({tipo:`agua`,t:i,vida:.36,p:[b+w*r+.26*Sh(a),.42,.26*xh(a)],v:[1.7*Sh(a),.6,1.7*xh(a)],g:8,r:.036})}O.push([t,0],[t+e*.3,7],[t+e*.7,-7],[n,0])}else a.push([t,`agua`]),D.push([t-.04,0],[t+.1,-13],[n-.12,-11],[n,9],[n+.16,0]),l(t+.06,[.6799999999999999,.05,.2],6,{abre:.7}),l(n,[x+.28,.05,0],8,{frente:.7})}let P=0,F=[],I=[],ee=[],L=null;if(r){let e=j+(m?.02:.08),t=h-(m?0:x);if(T===2)P=e+.34,I.push([e+.1,0,0],[P,t/rg-.12],[P+.3,0,0]),ee.push([e,0],[e+.1,.1],[P,-.24],[P+.16,.16],[P+.3,0]),D.push([e,0],[e+.1,-12],[e+.2,10],[P+.1,0]),a.push([e+.1,`corte`],[P,`golpe`],[P,`tampa`],[P+.3,`tampa`]),j=P+.36;else if(T===1)P=e+.32,F.push([e,0,0,0],[e+.16,.1,-.1,-16],[P,.06,.26,58],[P+.14,.1,.1,22],[P+.3,0,0,0]),D.push([e,0],[e+.16,-9],[P,12],[P+.3,0]),a.push([e+.16,`tampa`],[P,`golpe`],[P+.3,`tampa`]),l(P,[h-.25,.9,0],14,{frente:.9,sobe:1.4}),j=P+.36;else{P=e+.24,L=[e,e+.1,e+.52,e+.62],D.push([e,0],[e+.1,-9],[e+.5,-7],[e+.62,0]),a.push([e,`tampa`],[e+.1,`jato`],[e+.32,`jato`],[P,`agua`]);let n=h-t+ig[0];for(let r=0;r<60;r++){let i=e+.1+.42*r/60;o.push({tipo:r%6?`agua`:`espuma`,t:i,vida:.36,p:[n,ig[1]+.02,.015*xh(r*3)],v:[(t-ig[0])/.17+.4*vh(r),1.1+.25*vh(r+4),.28*(vh(r+9)-.5)],g:15,r:.046*(.7+.6*vh(r))})}for(let e of[0,.1,.2])l(P+e,[h-.2,.45,0],8,{frente:.7,sobe:1.6,abre:1});u(P,h-.1,.4,1),j=e+.64}}let R=j+.08,z=R+(m?.36:.3),B=z+.52;s.push([R,z,m?0:ng,0,.2]),E.push([R,m?0:x,0],[z,h,0]),a.push([R,`pulo`],[z,`pousa`]);let te=og(z-.14,.15,.26),ne=og(.26,.1,.22);d(te),m||d(ne);let re=uu(E),V=e=>e.length?uu(e):()=>0,ie=V(D),ae=V(O),oe=V(k),se=V(A),ce=V(I),le=V(ee),ue=V(F.map(e=>[e[0],e[1]])),de=V(F.map(e=>[e[0],e[2]])),fe=V(F.map(e=>[e[0],e[3]])),pe=e=>{for(let[t,n,r,i,a]of s){if(e<t)return r;if(e<n)return su(e,t,n,r,i,a)}return 0};return f({dur:B,hit:P,quadro(e){c.pose.set(Cm),c.x=re(e),c.y=pe(e);let t=Z(e,.06,m?.24:C),n=Z(e,R-.04,z+.04);Z(e,S,.22),c.rumo=N*t*(1-n)+(g&&M[0],0)+(i-N)*ag(e,(M[1]??9)-.02,(M[1]??9)+.1,R-.04,z+.04)*(r&&g?1:0)+se(e)*bh/180*(e<z),c.esc=1-.07*ag(e,.02,.11,S,.21000000000000002)+(m?0:cu(e,C,.07))-.07*ag(e,R-.07,R-.01,R,R+.05)+cu(e,z,.09);let a=ie(e),o=ae(e);sh(c.pose,g&&!(r&&e>M[1]+.05)?-a:a,o),c.pose[Sm.i.cima+1]+=oe(e),c.pose[Sm.i.tampa+1]+=oe(e);let s=te.y(e)+(m?0:ne.y(e)),l=M.length?ag(e,M[0],M[0]+.1,M[1]-.1,M[1])*Ch(xh(e*27))*.045:0;ch(c.pose,s+l+le(e),-a*.5+40*ce(e)*0,10*xh(e*21)*Th(1,(s+l)*8)-o*.7,ce(e)),I.length&&(c.pose[Sm.i.tampa+1]+=720*Z(e,I[0][0],I.at(-1)[0]));let u=Sm.i[`cima@`];return c.pose[u+1]+=ue(e),c.pose[u+2]+=de(e),c.pose[Sm.i.cima]+=fe(e),c.pose[Sm.i.tampa]+=fe(e),lh(c.pose,L?160*ag(e,L[0],L[1],L[2],L[3]):g&&M.length?160*ag(e,M[0]-.14,M[0],M[1]-.1,M[1]+.06):0),c.sai=1-Z(e,m?R+.12:.33999999999999997,m?R+.32:.54),c.entra=Z(e,r?P+.16:z-.4,r?P+.36:z-.2),c}})}},planta:{molde:cg,sentada:lg,parada:function(e,t,n,r,i,a){e.v??=new Float32Array(lg),e.alvo??=new Float32Array(cg.n);let o=t/1e3+r*2.1,s=e.alvo,c=7.2,l=o%c,u=wu(Math.floor(o/c),r),d=a===`calma`&&i===null;if(s.set(lg),Sg(s,e=>[1.6*dg(o*1.5+e*1.3),1.4*dg(o*1.1+e*2)]),a===`perdeu`)Sg(s,e=>[62+6*e%9+3*dg(o*1.2+e),0]);else if(a===`venceu`){let e=13*dg(o*6);wg(s,0,e*.5,.5),Sg(s,t=>[10+12*dg(o*12+t),e])}else if(a===`escolhida`)Sg(s,e=>e?-5+3*dg(o*7+e):0),xg(s,0,15*dg(o*5.2),0),i!==null&&Cg(s,mg(-50,hg(50,i))*.5);else if(i!==null){let e=i*vg;Tg(s,13*fg(e),-13*dg(e))}else if(u<.3){let e=Z(l,.6,1.3)*(1-Z(l,3.4,4.4));Tg(s,5*e*dg(l*5.5),e*(12+6*dg(l*7)))}else if(u<.52){let e=Z(l,.6,1.7)*(1-Z(l,2.7,3.1)),t=Z(l,2.8,3)*(1-Z(l,3.1,4));Sg(s,n=>24*e-7*t*dg((l-2.8)*22)+(n?0:-9*e))}else if(u<.74){let e=Z(l,.7,1.1)*(1-Z(l,2.8,3.3));xg(s,1+Math.floor(u*50)%4,e*(-7+9*dg(l*16)),0,[.1,.5,1.2]),xg(s,0,e*4*dg(l*16+1),0,[0,.4,1])}else if(u<.86){let e=Z(l,.6,.7)*Math.exp(-mg(0,l-.7)*1.6);Sg(s,t=>[e*10*dg((l-.6)*19+t),0])}return!d&&a===`calma`&&(s[ug.copa+1]+=0),iu(e.v,e.v,s,1-Math.exp(-n*11)),e.v},cena:function(e,t,n,r,i=Eg){let a=[],o=[],s={pose:new Float32Array(cg.n),corre:!1,vira:0,giro:0,esc:1,sai:1,entra:0,rumo:null},c=(e,t,n=9,r)=>{o.push(...yh(`terra`,e,[t,.05,0],n,{r:.034,sobe:1.5,abre:.8,vida:.45,...r}))},l=(e,t,n=.2,r=.7)=>o.push({tipo:`monte`,fica:!0,t:e,vida:r,p:[t,.01,0],r:n,g:0}),u=(e,t,n,r,i)=>o.push(...yh(`folha`,e,[t,n,0],r,{r:.075,sobe:1.2,abre:1.1,vida:.75,g:5,ar:2.2,gira:7,...i})),d=(e,t,n,r,i)=>o.push({tipo:`broto`,fica:!0,cresce:.3,t:e,vida:r,p:[t,.05,n],r:i,g:0,rumo:t*9,inc:.25*e_(t*7)}),f=e=>{for(a.sort((e,t)=>e[0]-t[0]);a.length&&a.at(-1)[0]>=e.dur;)a.pop();return{hit:0,junto:!1,eventos:a,particulas:o,...e}};if(t<2&&!r){let t=.16,r=.48,i=.62,o=lu([[0,0],[t,0],[r,e*.95],[i,e],[1,e]]);if(a.push([t,`pulo`],[r,`pousa`],[r,`poeira`],[.18,`folha`]),n===2){let t=.1,n=.25,r=.85,i=1.15;a.length=0;for(let e=0;e<3;e++)a.push([t+(e+1)*n-.02,`terra`]);return a.push([t,`folha`]),f({dur:i,junto:!0,quadro(a){s.pose.set(lg);let o=r_(0,i_(3,(a-t)/n)),c=i_(2,s_(o)),l=o-c,u=c%2?1:-1,d=(a<r?e_(Eg*l):0)*11*u;s.x=a>=r?e:e*(c+Z(l,.1,.9))/3,s.y=0,s.incLado=d;let f=16*u*(a<r?e_(Eg*r_(0,l-.2)/.8):0)+12*l_(a,.83,.87,.88,i)*e_((a-r)*24);return Tg(s.pose,0,-f),s.esc=1+cu(a,r,.05),s}})}return f({dur:1,junto:!0,quadro(e){if(s.pose.set(lg),s.x=o(e),s.y=e<r?su(e,t,r,0,0,.21):su(e,r,i,0,0,.035),s.esc=1-.08*l_(e,.03,.12,t,.21000000000000002)+cu(e,r,.1)+cu(e,i,.04),n===0){let t=e=>360*Z(e,.14,.5);s.giro=t(e);let n=t(e)-t(e-.07);Sg(s.pose,()=>[i_(24,n*.16),-i_(34,n*.3)])}else Sg(s.pose,()=>-9*l_(e,.04,.14,.39999999999999997,r)+34*l_(e,.44,.5599999999999999,.6,.94)+8*l_(e,.53,.58,.7,1)*e_((e-r)*26));let a=e<r?(e-t)/.31999999999999995:0;return a>0&&a<1&&Tg(s.pose,-9*e_(Eg*a),0),s}})}let p=t>=4,m=e,h=e/t,g=!(r&&t<2)&&(p?n===2:n===1),_=p&&n===0,v=[],y=[],b=[],x=[[0,0,0]],S=[],C=[],w=.16,T=r?m-.82:m,E=w,D=0,O=null;if(g){let e=r?t-1:t,n=.34,i=0;a.push([.1,`terra`]);for(let o=0;o<e;o++){let s=r&&o===e-1?T:(o+1)*h,d=w+o*n*(t>4?.82:1),f=n*(t>4?.82:1);C.push([d,d+f*.42,d+f*.52,d+f,i,s]),c(d+f*.2,i,10),l(d+f*.1,i,.26,.6),c(d+f*.56,s,12),(o<e-1||r)&&l(d+f*.45,s,.26,.7),u(d+f*.62,s,.5,3,{f:.7}),a.push([d+f*.5,`brota`],[d+f*.56,`terra`]),i=s,E=d+f}}else{let e=.56,t=r?T:m-.6,n=r_(0,t-e),i=.45999999999999996;S.push([w,i,0,c_,.15]),a.push([w,`pulo`],[i,`pousa`],[i,`poeira`]),x.push([w,0,0],[i,e,1]),E=i,c(i,e,6);let s=r_(1,i_(4,a_(n/.52))),l=r_(.16,_?i_(1.75,n/4.4+.1):p?i_(1.7,n/3.6+.1):s*.27),f=E,h=E+l;if(O=h,_){x.push([f+.08,e+n*.06],[h-.1,e+n*.92],[h,t,0]),a.push([f-.05,`helice`],[f+l*.5,`helice`]);for(let r=e;r<t;r+=.16){let t=f+l*(r-e)/n;o.push(...yh(`poeira`,t,[r,.05,0],3,{r:.06,sobe:.5,abre:1.3,vida:.4,g:1})),vh(r*31)<.35&&u(t,r,.5,1)}}else if(p){x.push([f+l*.15,e+n*.1],[h-l*.12,e+n*.93],[h,t,0]),v.push([f,0],[f+.1,-11],[h-.12,-9],[h+.02,11],[h+.18,0]);for(let r=.3,i=0;r<t-.05;r+=.17,i++){let t=f+l*r_(0,(r-e)/n);d(t+.06,r,.1*(i%2?1:-1),1,.12+.05*vh(i)),c(t,r,2,{r:.024}),i%3==0&&a.push([t+.04,`brota`])}a.push([f,`terra`],[h,`terra`])}else{for(let t=0;t<s;t++){let r=f+l*t/s,i=l/s,u=e+n*t/s;x.push([r+i*.38,u,0],[r+i,u+n/s,0]),v.push([r,0],[r+i*.3,13],[r+i*.75,-9]),c(r+i*.36,u+.3,5),o.push(...[-.13,0,.13].map(e=>({tipo:`broto`,fica:!0,cresce:.35,t:r,vida:i*1.05,p:[u+.22,.02,e],r:.15,g:0,inc:1.35,rumo:-e*2}))),a.push([r+i*.36,`terra`])}v.push([h,0])}E=h}if(r){let e=E+.06;if(y.push([e,0]),n===1)D=e+.3,b.push([e,0],[e+.16,58],[e+.3,-30],[e+.44,-62],[e+.6,26],[e+.76,0]),a.push([e+.2,`corte`],[e+.46,`corte`],[D,`golpe`]),u(D,m-.2,.7,6,{frente:.6}),E=e+.72;else if(n===2){D=e+.34,a.push([e+.06,`helice`],[D,`golpe`]);for(let t=0;t<26;t++)o.push({tipo:t%4?`poeira`:`folha`,t:e+.16+.016*t,vida:.5,p:[m-.55,.35+.5*vh(t),.4*(vh(t+3)-.5)],v:[2.6+vh(t+5),.3,1.2*(vh(t+8)-.5)],g:.5,r:t%4?.05:.07,gira:8});E=e+.7}else D=e+.3,a.push([e+.2,`corte`],[D,`golpe`]),u(D,m-.15,.8,7,{frente:.6}),E=e+.56;y.push([D,1],[E,2])}let k=y.length?y[0][0]:0,A=n===1?`cancela`:n===2?`helice`:`espada`,j=E+.06,M=j+.3,N=g&&!r,P=N?E+.34:M+.42;N||(S.push([j,M,c_,0,.19]),x.push([j,r?T:m-.6,0],[M,m,0]),a.push([j,`pulo`],[M,`pousa`]));let F=uu(x),I=v.length?uu(v):()=>0,ee=b.length?uu(b):()=>0,L=e=>{for(let[t,n,r,i,a]of S){if(e<t)return r;if(e<n)return su(e,t,n,r,i,a)}return 0},R=.45999999999999996,z=g?.26:R,B=N?E-.02:j-.04,te=N?E+.22:M+.04;return f({dur:P,hit:D,quadro(e){s.pose.set(lg),s.x=F(e),s.y=L(e),s.esc=1,s.giro=0;let t=s.pose;if(g&&e<=C.at(-1)[3]+(N?9:0)){let n=0,i=0,a=0,o=C.length;C.forEach(([t,s,c,l,u,d],f)=>{if(e>=t){let p=Z(e,t,s),m=Z(e,c,l);n=p*(1-m),a=e<(s+c)/2?u:d;let h=f===o-1&&!r?0:c_,g=f?c_:0;i=e<c?g+(-.95-g)*p:-.95+(h+.95)*m,i+=(h===0?.05:.06)*l_(e,l-.1,l,l,l+.1)}}),s.x=a,s.y=i,Sg(t,()=>-10*n+26*l_(e,C.at(-1)[3]-.08,C.at(-1)[3]+.03,C.at(-1)[3]+.06,C.at(-1)[3]+.28)),s.giro=200*Z(e,C[0][0],C[0][1])-200*Z(e,C.at(-1)[2],C.at(-1)[3]),s.esc=1+.08*n,N&&(s.esc+=cu(e,C.at(-1)[3],.08))}else g&&!r?s.x=m:g&&r&&e<j&&(s.x=T,s.y=c_);let n=I(e);if(n&&wg(t,n,0,.75),_){let n=l_(e,.22,.52,O-.14,O+.04);Sg(t,()=>66*n);let r=e-w-.06,i=O+.1-w-.06,a=r_(0,i_(1,r/i));Cg(t,360*a_(i*3.4)*(a<.2?2.78*a*a:a>.8?1-2.78*(1-a)**2:.111+(a-.2)*1.296)),s.y+=n*.1,wg(t,9*n,0)}if(S.length)for(let[n,r]of S){let i=(e-n)/(r-n);i>0&&i<1&&Tg(t,-14*e_(Eg*i),0)}if(g||(s.esc+=cu(e,R,.07)),s.esc-=.08*l_(e,.02,.11,w,.21000000000000002),r){let n=l_(e,k,k+.12,j-.04,j+.06);if(A===`espada`){let r=u_(e-k);xg(t,0,r,0,[.42,.74,1.02]),wg(t,r*.17,0,0),Sg(t,e=>e?-6*n:0)}else if(A===`cancela`){let r=ee(e);xg(t,0,58*n,0,[.5,.8,1]),Cg(t,r),wg(t,5*n,0)}else{let n=l_(e,k,k+.16,k+.54,k+.7),r=r_(0,i_(1,(e-k)/.7));Sg(t,()=>58*n),Cg(t,1080*r*r*(3-2*r)),wg(t,12*n,0)}}return N||(s.esc+=-.07*l_(e,j-.07,j-.01,j,j+.05)+cu(e,M,.1),Sg(t,()=>24*l_(e,M-.03,M+.06,M+.1,P-.05))),s.rumo=i*Z(e,.05,z)*(1-Z(e,B,te)),s.sai=1-(g?Z(e,.26,.42000000000000004):Z(e,.33999999999999997,.54)),s.entra=N?Z(e,C.at(-1)[2]-.06,C.at(-1)[2]+.12):Z(e,r?D+.14:M-.42,r?D+.34:M-.22),s}})}},arara:{molde:m_,sentada:h_,parada:function(e,t,n,r,i,a){e.v??=new Float32Array(h_),e.alvo??=new Float32Array(m_.n);let o=t/1e3+r*2.7,s=e.alvo,c=7.6,l=o%c,u=wu(w_(o/c),r);s.set(h_);let d=13;e.olho=Tu(o,r);let f=__(o*1.9);if(e1(s,.7*f,0,.2),E_(s,.8+.8*f),a===`perdeu`)e1(s,9,0,0),t1(s,40,6*__(o*.8),5),E_(s,13),e.olho=b_(e.olho,.55);else if(a===`venceu`){let e=__(o*9);T_(s,1,18+32*e,-52,-14*v_(o*9)),e1(s,-7,6*__(o*4.5)),t1(s,-9+6*e,0,8*__(o*4.5)),d=22}else if(a===`xeque`){let t=.5+.5*__(o*1.3),n=__(o*31);e1(s,-7+n*.7,2*__(o*3.1)),t1(s,7,34*__(o*3.1)+n,0),T_(s,.62+.1*t,24+7*t+n*2,-58,8,34),e.olho=0,d=20}else if(a===`escolhida`){let e=b_(0,__(o*5));e1(s,-4,0),T_(s,.8,6+13*e,-62,6*v_(o*5),20),t1(s,-4+6*e,i===null?0:b_(-62,x_(62,i)),0)}else if(i!==null&&a!==`empate`)t1(s,4,b_(-62,x_(62,i)),7*(u<.5?1:-1));else{let[t,n]=r1(o,r),i=1;if(u<.26||a===`empate`){let t=Z(l,1,1.4)*(1-Z(l,3.9,4.3)),n=w_(u*100)%2,r=n?-1:1;i=1-t,t1(s,t*(15+5*__(l*17)),r*t*(58+4*__(l*8.5)),r*t*-12),E_(s,t*8,n),e1(s,0,-r*4*t),e.olho=b_(e.olho,t*.7)}else if(u<.46){for(let e of[0,1]){let t=Z(l,1+e*1.7,1.5+e*1.7)*(1-Z(l,2.2+e*1.7,2.65+e*1.7));t>.001&&(T_(s,t,-14+12*t,-48,-8,16*(1-t),e),e1(s,0,(e?-1:1)*5*t),i-=t)}i=b_(0,i)}else if(u<.62){let e=Z(l,1,1.15)*(1-Z(l,1.8,2.2)),t=__(l*42);e1(s,0,3.4*e*t),t1(s,0,15*e*t,0),E_(s,e*(9+4*t)),i=1-e,e>.1&&(d=40)}else if(u<.76){let e=Z(l,1,1.3)*(1-Z(l,4,4.5)),t=__(l*7.4);s[g_[`corpo@`]+1]-=.018*e*(1+t),e1(s,0,6*e*__(l*3.7)),t1(s,-9*e*t,0,11*e*__(l*3.7)),E_(s,6*e*(1+t)),i=1-e}t1(s,n*i*.5,t*i,n*i)}return iu(e.v,e.v,s,1-C_(-n*d)),e.v},cena:function(e,t,n,r,i=i1,a=null){let o=[],s=[],c={pose:new Float32Array(m_.n),corre:!1,vira:0,giro:0,esc:1,sai:1,entra:0,rumo:0},l=e,u=(e,t,n,r=3,i)=>s.push(...yh(`pena`,e,[t,n,0],r,{r:.085,sobe:.5,abre:.8,vida:1,g:3.2,ar:2.4,gira:4,...i})),d=e=>{for(o.sort((e,t)=>e[0]-t[0]);o.length&&o.at(-1)[0]>=e.dur;)o.pop();return{hit:0,junto:!1,eventos:o,particulas:s,...e}};if(t<2&&!r&&n===1){let t=a1(i),n=o1(i),r=.46,a=.84,s=1.32,l=uu([[0,0],[r,.02*e],[.52,.1*e,1.6*e],[a,e],[s,e]]);return o.push([.1,`passo`],[.26,`passo`],[.44,`asa`],[r,`pulo`],[a,`pousa`],[a,`poeira`],[.86,`folha`]),u(.5800000000000001,.2*e,1.1,2),d({dur:s,junto:!0,quadro(e){let o=c.pose;o.set(h_),c.x=l(e),c.y=e<a?su(e,r,a,0,0,.17):su(e,a,.97,0,0,.025);let u=d1(e,r,a,s);c.incFrente=u*n,c.incLado=-u*t;let d=Z(e,.02,.14)*.5+Z(e,.2,.34)*.5-Z(e,.8999999999999999,1.26),f=a1(i1*s1(0,c1(1,(e-.02)/.13)))+a1(i1*s1(0,c1(1,(e-.2)/.14))),p=a1(i1*s1(0,c1(1,(e-a-.06)/.3)));return o[0]+=.038*t*d,o[2]+=.012*n*d,o[1]+=.02*(f+p),e1(o,6*f*n+u*n*.3,-7*f*t-u*t*.3),t1(o,-8*f,s1(-60,c1(60,i*57))*u1(e,.02,.2,a,1.22),0),T_(o,u1(e,.4,.52,.86,1.1),22+26*a1((e-r)*24),-34,-12*o1((e-r)*24)),c.esc=1+cu(e,a,.06)-.04*u1(e,.36,.44,r,.51),c}})}let f=.2,p=[],m=[[0,0],[f,0]],h=[[0,0],[f,0]],g=[[0,0],[.14,15]],_=[],v,y=0,b=null,x=()=>0,S=0,C=(e,t,n=42,r=12)=>{p.push([e,t,n,r]),o.push([e+t*.08,`asa`])};if(r){let e=n===1?l-.92:n===2?l-.6:l-.8,t=.6000000000000001;if(C(.18000000000000002,.3,46),C(.48000000000000004,.26,40),n===0){let n=.7000000000000001;y=.9600000000000001,m.push([t,e*.8],[n,e],[y,l-.16,1.2],[y+.24,l-.1]),h.push([t,.44],[n,.6,.2],[y,.2],[y+.26,.46]),g.push([.36,34],[.68,4],[.8200000000000001,38],[y-.03,-26],[y+.22,10]),C(y,.3,48,16),b=[.76,y],o.push([.66,`grito`],[.7200000000000001,`plana`],[y,`golpe`]),u(y,l-.1,.8,5,{frente:.5}),v=y+.62}else if(n===1){y=1.04,m.push([t,e],[y+.26,e-.05],[y+.34,e]),h.push([t,.2],[y,.24],[y+.26,.28]),g.push([.38,34],[t,-20],[y+.22,-22],[y+.4,24]);for(let t=0;t<3;t++){let n=.56+t*.24;C(n,.24,46,4),_.push(n);for(let r=0;r<9;r++)s.push({tipo:`poeira`,t:n+.06+.008*r,vida:.42,p:[e+.3,.35+.75*vh(r+t*9),.7*(vh(r+3+t*5)-.5)],v:[3+vh(r+5),.1,.8*(vh(r+8)-.5)],g:.3,r:.045+.03*vh(r),gira:3})}o.push([t,`vento`],[.8600000000000001,`vento`],[y,`golpe`]),u(y,e+.2,.8,3,{frente:1.6}),v=y+.82}else{y=1.08,m.push([t,e],[y+.1,e+.02],[y+.2,e+.02]),h.push([t,.26],[y,.2],[y+.16,.28]),g.push([.38,32],[t,2],[y,6],[y+.2,22]);for(let e=0;e<3;e++)C(.56+e*.2,.2,30,26),o.push([.7200000000000001+e*.18,`bica`]),s.push(...yh(`fagulha`,.7200000000000001+e*.18,[l-.28,1.15,0],3,{r:.022,sobe:1.2,abre:.9,vida:.28}));o.push([y,`golpe`]),u(y,l-.3,.9,3),v=y+.66}m.push([v-.1,l-.03],[v,l]),h.push([v-.28,.4],[v,0]),g.push([v-.22,-16],[v-.02,-20],[v+.22,0]),C(v-.3,.26,40,10)}else if(t>=2){let e=.92+.1*(t-2);if(v=f+e+.12,m.push([.42000000000000004,l*.2],[f+e*.7,l*.82],[v,l]),h.push([.44,.46],[f+e*.55,.62],[f+e*.8,.36],[v,0]),g.push([.38,40],[f+e*.6,26],[v-.2,-18],[v-.02,-20],[v+.22,0]),C(.18000000000000002,.3,50),a===`longo`){C(v-.32,.28,40,10),o.push([.5,`plana`],[.30000000000000004,`agua`]);for(let e=0;e<34;e++){let t=e/34,n=.22+.8*t,r=l*(.05+.95*t);s.push({tipo:`poca`,fica:!0,t:n,vida:.8,p:[r,.05,.22*(vh(e)-.5)],r:.2+.1*vh(e+4),g:0}),e%2&&s.push(...yh(`espuma`,n+.06,[r,.1,.3*(vh(e+7)-.5)],2,{r:.035,sobe:1.3,abre:.5,frente:1.2,vida:.4})),s.push(...yh(`agua`,n+.04,[r,.08,0],1,{r:.04,sobe:1.4,abre:.6,frente:1,vida:.42}))}}else C(.5,.26,36),C(.78,.24,30),C(v-.32,.28,40,10),s.push({tipo:`pena`,t:f+e*.42,vida:1.7,p:[l*.5,1.55,.06],v:[.05,-.42,0],g:.1,r:.13,gira:1.4,dança:.16})}else n===2?(v=1.22,m.push([.5,l*.2],[v-.16,l*.95],[v,l]),h.push([.46,.4,.5],[.66,.44],[v-.12,.07],[v,0]),g.push([.36,30],[.6000000000000001,20],[v-.26,14],[v-.04,-18],[v+.2,0]),C(.18000000000000002,.34,54),C(v-.22,.22,28,12),o.push([.5,`plana`]),x=e=>-360*Z(e,.34,v-.14),S=26,u(.7,l*.4,1.2,2)):(v=1.04,m.push([.44,l*.22],[v-.16,l*.93],[v,l]),h.push([.44,.3,.5],[.66,.34],[v-.1,.05],[v,0]),g.push([.36,34],[.64,22],[v-.2,-18],[v-.02,-20],[v+.2,0]),C(.18000000000000002,.32,48),C(.51,.28,38),C(v-.24,.24,32,12));o.push([f,`pulo`],[v,`pousa`],[v+.02,`folha`]);let w=v+.46,T=uu(m),E=uu(h),D=uu(g),O=x(v)?v-.3:v-.34;return d({dur:w,hit:y,quadro(e){let t=c.pose;t.set(h_),c.x=T(e),c.y=s1(0,E(e)),c.giro=x(e),c.esc=1-.06*u1(e,.03,.13,.18000000000000002,.26)+cu(e,v,.07);let a=u1(e,f,.36,v-.2,v),o=u1(e,.08000000000000002,.22,v+.02,v+.28),s=D(e),l=14,u=3;for(let[t,n,r,i]of p){let a=(e-t)/n;if(a>0&&a<1){let e=c1(1,6*a,6*(1-a)),t=a<.45?a/.9:.5+(a-.45)/1.1;l+=(i+r*o1(2*i1*t)-l)*e,u+=(r*.5*a1(2*i1*t)-u)*e}}let d=S*a*a1(i1*Z(e,.30000000000000004,v-.1));e1(t,s,-d,.12),t1(t,e<f?0:-s*.1,0,d*.6);let m=_.length?u1(e,_[0]-.06,_[0]+.06,_.at(-1)+.22,_.at(-1)+.34):0,h=u1(e,v-.26,v-.1,v+.05,v+.3);if(T_(t,o,l,s*.55-58*m-34*h-20*(1-Z(e,.15000000000000002,.32)),u,0),n1(t,66*a*(1-Z(e,v-.24,v-.06))-30*h*Z(e,0,v)*(1-Z(e,v-.04,v+.02))),b&&n1(t,-120*u1(e,b[0],b[0]+.12,b[1]+.02,b[1]+.16)),t[l1[`corpo@`]+1]=0,r&&n===2){let n=0;for(let t=0;t<3;t++)n+=u1(e,y-.42+t*.18,y-.36+t*.18,y-.35+t*.18,y-.27+t*.18);e1(t,20*n,0,1.5),c.x+=.07*n}return e>v&&(E_(t,9*u1(e,v+.16,v+.26,v+.3,w)),t1(t,13*u1(e,v,v+.06,v+.08,w-.1),0,0)),c.rumo=i*Z(e,.06,.44)*(1-Z(e,O,v-.02)),c.sai=1-Z(e,.36,.6000000000000001),c.entra=r?Z(e,y+.16,y+.42):Z(e,v-.5,v-.22),c}})},arvore:!0,eixo:[0,.992,-.129]}},$={duration:0,congela:null},l2=1.14,u2=.74,d2={};function f2(e){if(!d2[e]){let t,n=pt(e);n?(t=new x,n.scale.divideScalar(l2),t.add(n)):(t=bl[e[1]](sl[e[0]]),t.userData.parts=!0,t.traverse(e=>{e.material&&e.material.roughness>.4&&(e.material.bumpMap=$.grain,e.material.bumpScale=.006)})),t.scale.setScalar(l2);let r=new x;r.add(t);let i=n&&n.userData.boneco;if(n){let a=pl(.44,.45,.035,sl[e[0]].c,0,.0175,0);a.name=`time`,i?b2(t,n,a,St(e)):r.add(a)}r.userData.code=e,r.userData.boneco=i,r.userData.yaw=e[0]===`w`?Math.PI:0,d2[e]=r}let t=d2[e].userData.boneco?he(d2[e]):d2[e].clone();if(t.children[0].rotation.set(0,t.userData.yaw,0,`YXZ`),t.userData.boneco){let n=t.getObjectByName(`corpo`),r=n.getObjectByName(`escultura`),i=c2[t.userData.boneco],a=new pu(r,i.molde),o=n.getObjectByName(`corredora`);p2.set(t,{f:i,b:a,corpo:n,escultura:r,corre:o,c:o&&new pu(o,i.corrida),rosto:wl(t.userData.boneco,a.osso,e[0]),ped:t.getObjectByName(`pedestal`),alt:n.scale.y,mem:{}}),t.traverse(e=>{e.isMesh&&e.name!==`alvo`&&(e.raycast=()=>{})}),a.aplica(i.sentada),p2.get(t).rosto?.()}return t}var p2=new WeakMap,m2=e=>{e.traverse(e=>{e.isSkinnedMesh&&e.skeleton.dispose()});for(let t of e===r4?e.children:[e])h2.add(t)},h2=new Set,g2=[];function _2(){for(let e of g2)e.traverse(e=>{e.isMesh&&e.dispose()});for(let e of v2)e.parent||(h2.add(e),v2.delete(e));g2=[...h2],h2.clear()}var v2=new Set,y2=e=>v2.add(e.child);function b2(e,t,n,r){let i=new x,a=new x,o=new x,s=t.getObjectByName(`tronco`),c=t.scale.x;i.name=`corpo`,a.name=`escultura`,o.name=`pedestal`,i.scale.setScalar(c);let l=s.parent;for(let e of[...l.children])e!==s&&a.add(e);i.add(a),r&&(r.visible=!1,i.add(r)),s.scale.setScalar(c),o.add(s),n.scale.divideScalar(l2),n.position.divideScalar(l2),o.add(n);let u=pl(.24,.3,1.2,`#fff`,0,.6,0);u.name=`alvo`,u.visible=!1,o.add(u),e.remove(t),e.add(i,o),e.parent.userData.boneco=t.userData.boneco}var x2={};$.portrait=e=>x2[e];function S2(){let e=new ol({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(160,160,!1),e.toneMapping=4,e.toneMappingExposure=1.15;let t=new C,n=new lt,r=new H,i=new H;t.add(new ce(`#FFF6E3`,`#A0704A`,1.5));let a=new u(`#FFF1D6`,2.2);a.position.set(2,4,5),t.add(a);let o=new w(24,1,.1,30);for(let a of[`w`,`b`].flatMap(e=>[...`pnbrqk`].map(t=>e+t))){let s=f2(a);s.getObjectByName(`time`).removeFromParent();for(let e of[`alvo`,`corredora`])s.getObjectByName(e)?.removeFromParent();s.children[0].rotation.y=a[1]===`n`?.75:0,t.add(s),s.updateMatrixWorld(!0),n.setFromObject(s),n.getCenter(r),n.getSize(i);let c=Math.max(i.x,i.y)*2.75;o.position.set(r.x+c*.12,r.y+c*.16,r.z+c),o.lookAt(r),e.render(t,o),x2[a]=e.domElement.toDataURL(`image/png`),t.remove(s)}e.dispose(),e.forceContextLoss()}function C2(e){let t=document.createElement(`canvas`);t.width=t.height=2048;let n=t.getContext(`2d`),r=6.4;n.scale(r,r);for(let t=0;t<8;t++)for(let r=0;r<8;r++){let i=r*40,a=t*40;if((t+r)%2){n.fillStyle=e.escura,n.fillRect(i,a,40,40),n.fillStyle=e.flor;for(let[e,t,r]of[[0,0,0],[40,0,90],[40,40,180],[0,40,270]])n.save(),n.translate(i+e,a+t),n.rotate(r*Math.PI/180),n.fill(new Path2D(`M0 0h10a10 10 0 0 1-10 10z`)),n.restore();n.fill(new Path2D(`M${i+20} ${a+8}Q${i+26} ${a+14} ${i+20} ${a+20}Q${i+14} ${a+14} ${i+20} ${a+8}ZM${i+20} ${a+32}Q${i+26} ${a+26} ${i+20} ${a+20}Q${i+14} ${a+26} ${i+20} ${a+32}ZM${i+8} ${a+20}Q${i+14} ${a+14} ${i+20} ${a+20}Q${i+14} ${a+26} ${i+8} ${a+20}ZM${i+32} ${a+20}Q${i+26} ${a+14} ${i+20} ${a+20}Q${i+26} ${a+26} ${i+32} ${a+20}Z`)),n.fillStyle=e.miolo,n.beginPath(),n.arc(i+20,a+20,2.2,0,7),n.fill()}else n.fillStyle=e.clara,n.fillRect(i,a,40,40);n.strokeStyle=`rgba(42,26,16,.22)`,n.lineWidth=.8,n.strokeRect(i+.4,a+.4,39.2,39.2)}let i=new G(t);return i.colorSpace=se,i.anisotropy=8,i}function w2(e,t){let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`);r.fillStyle=t,r.font=`78px "Titan One", Rubik, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,64,70);let i=new G(n);return i.colorSpace=se,i}var T2,E2,e4,t4,n4,r4,i4,a4,o4,s4,c4,l4,u4=null,d4=null,f4=null,p4,m4=0,h4={theta:0,phi:u2,radius:14,tTheta:0},g4=[],_4=new Map;$.init=async function(e){o4=e,T2=await s2(n3(),r3),E2=T2.renderer,e.appendChild(E2.domElement),t4=new C,n4=new w(38,1,.2,220),t4.add(s4=new ce(`#FFF6E3`,`#8A5A3A`,1.1));let t=e4=new u(`#FFF1D6`,2.1);t.castShadow=!0,t.shadow.bias=-5e-4,t.shadow.radius=4,t4.add(t),(c4=new u(`#FFD9B0`,.5)).position.set(-6,5,-4),t4.add(c4),$.grain=v4(),t4.add(c6),c6.addEventListener(`childadded`,y2),a4=new ve(new wt(8,.06,8)),a4.position.y=-.01,a4.visible=!1,t4.add(a4),S2(),r4=new x,t4.add(r4),i4=new x,t4.add(i4),i4.addEventListener(`childadded`,y2),y4(),vn(()=>$.lugar()),new ResizeObserver(x4).observe(e),$.qualidade(),s8(),$.passo||requestAnimationFrame(e6)};function v4(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);for(let e=0;e<256;e++)for(let n=0;n<256;n++){let r=115+Math.random()*28+14*Math.sin(e*.51+Math.sin(n*.06)+Math.sin(e*.1));t.fillStyle=`rgb(`+r+`,`+r+`,`+r+`)`,t.fillRect(e,n,1,1)}let n=new G(e);return n.wrapS=n.wrapT=y,n}function y4(){let e=mn().tabuleiro,t=new x;p4&&(p4.removeFromParent(),p4.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(let t of[].concat(e.material))t.map&&(t.map.dispose(),t.dispose())}})),l4=new ve(new wt(9.3,.4,9.3),ll(e.moldura,.72)),l4.position.y=-.21,l4.castShadow=l4.receiveShadow=!0,t.add(l4);let n=new ve(new wt(8.16,.02,8.16),ll(e.friso||Y.ink));n.position.y=-.005,t.add(n);let r=C2(e),i=new W({map:r,bumpMap:r,bumpScale:.025,roughness:e.brilho||.6}),a=ll(e.moldura),o=new ve(new wt(8,.06,8),[a,a,i,a,a,a]);o.position.y=-.01,o.receiveShadow=!0,t.add(o);let s=(n,r,i,a)=>{let o=new ve(new pn(.42,.42),new sn({map:w2(n,e.letra),transparent:!0}));o.rotation.x=-Math.PI/2,o.position.set(r,.002,i),a&&(o.rotation.z=Math.PI),t.add(o)};for(let e=0;e<8;e++)s(`abcdefgh`[e],e-3.5,4.35),s(`abcdefgh`[e],e-3.5,-4.35,!0),s(String(8-e),-4.35,e-3.5),s(String(8-e),4.35,e-3.5,!0);T2.azulejo(o,2),t4.add(p4=t)}$.lugar=async()=>{let e=++m4,t=mn(),n;try{n=await t2(t,$.grain)}catch(e){console.warn(`cenário não carregou`,e),n=await t2({cenario:`varanda`},$.grain)}if(e!==m4){n.solta();return}u4&&(u4.grupo.removeFromParent(),u4.solta()),d4?.dispose(),d4=null,u4=n,(f4=u4.ceu.isMesh?u4.ceu.material:null)&&T2.ceu(u4.ceu),y4(),r6.splice(0,r6.length,...u4.vasos);let r=u4.luz;s4.color.set(r.alto),s4.groundColor.set(r.baixo),e4.color.set(r.sol),e4.intensity=r.forca,e4.position.set(...r.de),c4.intensity=r.lado,E2.toneMappingExposure=r.exposicao;let i=e4.position.length();Object.assign(e4.shadow.camera,{left:-r.alcance,right:r.alcance,top:r.alcance,bottom:-r.alcance,near:Math.max(1,i-30),far:i+14}),e4.shadow.camera.updateProjectionMatrix(),e4.shadow.normalBias=r.alcance>8?.03:0,t4.fog=u4.nevoa,t4.background=u4.ceu.isColor?u4.ceu:null,t4.add(u4.grupo),$.time(),$.qualidade()},$.time=()=>u4?.lado(Sn.mode===`dupla`?`w`:Sn.human);function b4(e){let t=u4?.luz.reflexo;if(e&&t&&!d4){let e=T2.pmrem(),n=new C,r=u4.ceu.clone();r.material=f4.clone(),r.material.color.setScalar(t),n.add(r);let i=E2.toneMapping;E2.toneMapping=0,d4=e.fromScene(n,0,.1,200),E2.toneMapping=i,r.material.dispose(),e.dispose()}t4.environment=e&&d4?d4.texture:null,u4&&(s4.intensity=u4.luz.claro*(t4.environment?.35:1))}function x4(){let e=o4.clientWidth,t=o4.clientHeight;e&&t&&(E2.setSize(e,t,!1),n4.aspect=e/t,n4.updateProjectionMatrix(),h4.minR=16.58,h4.radius<h4.minR&&(h4.radius=h4.minR))}var S4=[];$.qualidade=()=>{let e=E4(),t=e===2?2048:1024;E2.setPixelRatio(Math.min(devicePixelRatio,[1,1.5,2][e])),s6=e?0:30,e4.castShadow=e>0,e4.shadow.mapSize.x!==t&&(e4.shadow.mapSize.set(t,t),e4.shadow.map?.dispose(),e4.shadow.map=null),T2.ajusta(e3(),e4),b4(e),S4.length=0,x4(),a3()};var C4=0,w4=!1,T4=null,E4=()=>K.qualidade===`auto`?K.nivel:{alta:2,media:1,leve:0}[K.qualidade],e3=()=>K.efeitos&&E4()===2&&(K.qualidade===`alta`||K.aparelho===`pc`),t3=()=>K.grafico===`sim`||K.grafico===`auto`&&K.aparelho===`pc`&&!K.gpuLento,n3=()=>!w4&&t3()&&E4()>0&&!a2()?`gpu`:`gl`,r3=()=>{o2(),a3()};function i3(){for(let e of[t4,...Object.values(d2)])e.traverse(e=>{let t=e.isSkinnedMesh&&e.geometry.attributes.skinIndex;t&&t.array.constructor!==Uint16Array&&(t.array=new Uint16Array(t.array),t.needsUpdate=!0)})}async function a3(){let e=n3(),t=++C4;if(!T2||T2.tipo===e)return;let n=await s2(e,r3);if(t!==C4||n.tipo===T2.tipo){n.solta();return}let r=T2,i=n.renderer.domElement;if(d4?.dispose(),d4=null,t4.environment=null,e4.shadow.map?.dispose(),e4.shadow.map=null,T2=n,E2=n.renderer,r.renderer.domElement.replaceWith(i),wb=null,s8(),E2.toneMappingExposure=u4?.luz.exposicao??1.05,T2.tipo===`gl`){i3();for(let e of[n4,e4.shadow.camera])e.coordinateSystem=en,e.updateProjectionMatrix()}e4.shadow.map=null,y4(),f4&&(u4.ceu.material!==f4&&u4.ceu.material.dispose(),u4.ceu.material=f4,T2.ceu(u4.ceu)),r.solta(),e4.shadow.map=null,$.qualidade()}var o3=null;function s3(){T4=T2,o3&&h2.add(o3),o3=new x;for(let e of[`w`,`b`].flatMap(e=>[...`pnbrqk`].map(t=>e+t))){let t=f2(e),n=t.getObjectByName(`corredora`);n&&(n.visible=!0),o3.add(t)}for(let e of[`w`,`b`])o3.add(_h(fh.map((e,t)=>({tipo:e,t:-.2,vida:1,p:[t*.1,.5,0],r:.03})),new H,0,e).grupo);o3.position.y=.02,t4.add(o3),T2.desenha(t4,n4,0),e3()&&T2.desenha(t4,n4,5),o3.removeFromParent()}var c3=[],l3=0;async function u3(e){if(K.grafico!==`auto`||K.gpuLento||c3.push(e)<45)return;let t=c3.splice(0).slice(10).sort((e,t)=>e-t)[17],n=T2,r=performance.now();await n.renderer.backend.device.queue.onSubmittedWorkDone(),T2!==n||document.hidden||(l3=l3?Math.min(l3,performance.now()-r):performance.now()-r,(t>9||++d3>=3&&l3>15)&&(K.gpuLento=!0,yn(),a3()),d3>=3&&(l3=d3=0))}var d3=0;$.usaMotor=async e=>(w4=e===`gl`,await a3(),E2);var f3=null,p3=0,m3=[];async function h3(){let e=performance.now(),t=T2.tipo===`gl`&&E2.getContext();t?t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)):await E2.backend.device.queue.onSubmittedWorkDone(),p3=performance.now()-e}function g3(e){if(e>1e3||m3.push(e)<60)return;let t=m3.splice(0).sort((e,t)=>e-t),n=$.stats();f3||(f3=document.body.appendChild(document.createElement(`div`)),f3.id=`velocidade`,f3.style.cssText=`position:fixed;left:8px;bottom:8px;z-index:99;padding:4px 8px;border-radius:6px;background:#000b;color:#fff;font:12px Rubik,sans-serif;pointer-events:none`),f3.textContent=`${n.motor===`gpu`?`WebGPU`:`WebGL`} · ${Math.round(6e4/t.reduce((e,t)=>e+t))} quadros/s · pior ${Math.round(t[57])} ms · placa ${p3.toFixed(1)} ms · ${[`leve`,`média`,`alta`][n.nivel]}${n.efeitos?` com efeitos`:``}`}function _3(e){if(g3(e),K.qualidade!==`auto`||K.lab||e>1e3||S4.push(e)<110)return;let t=S4.splice(0).slice(20).sort((e,t)=>e-t),n=t.reduce((e,t)=>e+t)/t.length,r=t[4]>31&&t[85]<36;K.nivel&&n>24&&!r?(T2.tipo===`gpu`&&e3()?K.efeitos=!1:K.nivel--,yn(),$.qualidade()):!K.nivel&&n>60&&$.lenta?.()}var v3=38,y3=42,b3=4.95,x3=0;$.assenta=(e,t)=>{let n=!!x3;(x3=e===null?0:t)?(h4.tTheta=h4.theta=-e*Math.PI/2,$.time()):n&&(n4.up.set(0,1,0),$.resetView());let r=x3?y3:v3;n4.fov!==r&&(n4.fov=r,n4.updateProjectionMatrix())};function S3(){n4.position.set(0,b3/x3/(Math.tan(y3*Math.PI/360)*Math.min(1,n4.aspect)),0),i6.set(0,0,0),n4.up.set(-Math.sin(h4.theta),0,-Math.cos(h4.theta))}var C3=.46,w3=new un;function T3(){for(let e of r4.children){let t=e.userData,n=x3&&!t.anim&&!t.riding?C3:0;t.inclina=Math.abs(n-(t.inclina||0))<.004?n:(t.inclina||0)+(n-(t.inclina||0))*.16,t.inclina?(w3.identity(),w3.elements[6]=t.code[0]===`w`?t.inclina:-t.inclina,e.matrixAutoUpdate=!1,e.updateMatrix(),e.matrix.premultiply(w3),e.matrixWorldNeedsUpdate=!0):e.matrixAutoUpdate=!0}}var E3=e=>new H((e&7)-3.5,.02,(e>>3)-3.5);function e6(e){$.passo||requestAnimationFrame(e6);let t=$.coberta&&!$.parada&&T2.tipo===`gpu`&&T2!==T4&&r4.children.length>0;if(document.hidden||$.parada||$.coberta&&!t){S4.length=0;return}if(e-o6<s6)return;_3(e-o6),o6=e;let n=performance.now();h4.theta+=(h4.tTheta-h4.theta)*(1-Math.exp(-Math.min(.1,(e-n6)/1e3)*7.5)),u4?.anda(e,K.reduce||!K.fx||s6>0,n4.position);let r=h6(e),i=h4.theta+r*.55,a=h4.phi+r*.56,o=(h4.radius-a6)*(1+.27*Math.abs(Math.sin(2*h4.theta)))*Math.max(1,1/n4.aspect)*1.035*(1+r*.3);i8(),n4.position.set(Math.sin(i)*Math.sin(a)*o,Math.cos(a)*o,Math.cos(i)*Math.sin(a)*o),i6.set(Math.sin(h4.theta)*-.12,-.1,Math.cos(h4.theta)*-.12),t6&&t6.peso>0&&(n4.position.lerp(t6.pos,t6.peso),i6.lerp(t6.olha,t6.peso)),x3&&S3(),n4.lookAt(i6);for(let e of r6)e.visible=e.userData.em.distanceTo(n4.position)>n4.position.distanceTo(i6);for(let t=g4.length-1;t>=0;t--){let n=g4[t],r=$.congela??Math.min(1,(e-(n.t0??=e))/n.dur);n.fn(r<1?r:1),r>=1&&(g4.splice(t,1),n.done&&n.done())}r4.children.forEach(e=>{let t=e.children[0];t&&!e.userData.riding&&(t.rotation.y=e.userData.yaw)}),g6(e,Math.min(.1,(e-n6)/1e3)),n6=e,T3(),T2.desenha(t4,n4,t6&&t6.peso>.5?n4.position.distanceTo(i6):0),t?s3():T2.tipo===`gpu`&&u3(performance.now()-n),_2(),m3.length===30&&h3()}var t6=null,n6=0,r6=[],i6=new H,a6=0,o6=0,s6=0,c6=new x,l6=e=>Math.min(1,Math.max(0,e)),u6=e=>Math.sin(Math.PI*l6(e)),d6=e=>e*e*(3-2*e),f6=(e,t,n,r,i,a,o)=>fl(dl(`cube`,()=>new wt),e,t,n,r,i,a,o),p6=null,m6=1900;$.abertura=()=>K.reduce||K.mode===`competitive`||$.parada?0:(p6={k:0,t:0},m6);function h6(e){return p6?(p6.k+=p6.t?Math.min(50,e-p6.t)/m6:0,p6.t=e,p6.k>=1?(p6=null,0):1-d6(l6(p6.k))):0}function g6(e,t){$.checkMat&&($.checkMat.opacity=K.reduce?1:.82+.17*Math.sin(e/155)),_4.forEach((n,r)=>{if(n.userData.anim)return;let i=p2.get(n);if(i){if(K.reduce)return;let a=!K.lab&&r===Sn.sel,o=n.userData.code[0],s=i.f.arvore&&!K.lab,c=Sn.over?.win&&!K.lab&&!g4.length?Sn.over.win===o?`venceu`:`perdeu`:s&&Sn.over&&!Sn.over.win?`empate`:a?`escolhida`:s&&o===db?`xeque`:`calma`;a?i.mem.desde??=e:i.mem.desde=null;let l=null,u=a&&e-i.mem.desde<1500?n4.position:lb;if(u){let e=Math.atan2(u.x-n.position.x,u.z-n.position.z)-n.userData.yaw;l=Math.max(-68,Math.min(68,Math.atan2(Math.sin(e),Math.cos(e))*180/Math.PI))}let d=i.f.parada(i.mem,e,t,r,l,c===`calma`&&ub&&lb&&lb.distanceTo(n.position)<sb?`late`:c),f=lb&&fb?Math.hypot(lb.x-n.position.x,lb.z-n.position.z):9,p=i.mem;if(f>1.9&&f<9&&(p.longe=!0),p.perto=(p.perto||0)+((f<9?1-d6(l6((f-.75)/1.25)):0)-(p.perto||0))*(1-Math.exp(-t*9)),fb&&p.perto>.01&&(p.longe||n.userData.code[1]!==`k`)){lb&&(p.de=Math.atan2(lb.x-n.position.x,lb.z-n.position.z)-n.userData.yaw);let t=n.userData.code[1],r=n.userData.code===fb,a=e/1e3;d=(p.soma||=new Float32Array(d.length)).fill(0).map((e,t)=>d[t]),i.corpo.position.y=l0(d,t,fb[1],p.perto,p.de||0,a,r),p.fora=!0,p.perto>.62&&!pb&&(t===`k`&&fb[1]===`q`||t===`p`&&r)&&(pb=!0,bn(t===`k`?`grito`:`late`))}else p.fora&&(p.fora=!1,i.corpo.position.y=0);i.b.aplica(d),i.rosto?.(i.mem),s&&c===`perdeu`&&hb(n,i,e);return}let a=n.children[0],o=n.userData.code[1],s=!K.lab&&r===Sn.sel,c=K.reduce?0:Math.sin(e/460+r*3),l=(Math.floor(e/3500)+r)%4;if(a.rotation.z=c*(s?.09:l===1?.024:.006),a.rotation.x=s?-.08:l===2?.024*c:0,a.rotation.y+=l===3?.08*c:0,a.scale.y=l2+(s?.06:l===0?.02:0)*c,a.userData.parts){if(o===`p`&&(a.children[5].rotation.y=c*.7),o===`b`)for(let e of a.children.slice(9))e.rotation.x=c*.05+(s?.16:0);if(o===`r`&&(a.children[10].position.y=.61+(s?.035:.008)*(c+1)),o===`k`)for(let e of[12,16])a.children[e].rotation.z=(e===12?-1:1)*(.12+(s?.65:.06)*(1+c));o===`n`&&s&&(a.getObjectByName(`celular`).rotation.z=.12*Math.sin(e/55))}Sn.over?.win&&!K.lab&&(a.rotation.x=n.userData.code[0]===Sn.over.win?-.08:.32)})}function _6(e){let t=new x;c6.add(t);let n=[];for(let r=0;r<36;r++){let i=e.getPointAt(r/36),a=e.getPointAt((r+1)/36),o=new x;if(o.position.lerpVectors(i,a,.5),o.position.y=.062,o.rotation.y=Math.atan2(a.x-i.x,a.z-i.z),o.add(f6(`#494040`,0,0,0,.55,.036,.098),f6(`#ffc928`,0,.021,0,.025,.007,.095)),r%4<2)for(let e of[-.215,.215])o.add(f6(`#fff5dc`,e,.022,0,.027,.008,.094));(r===19||r===24)&&o.add(fl(dl(`cone2`,()=>new an(.055,.14,10)),Y.red,.31,.08,0)),t.add(o),n.push(o)}return e=>n.forEach((t,n)=>t.scale.setScalar(Math.max(1e-4,Math.min(l6((e-.16)*190-n),l6((1-e)*320-35+n)))))}function v6(e,t,n,r,i,a,o){let s=e.userData.code[1],l=E3(t),u=E3(n),d=l.distanceTo(u),f=s===`n`,p=K.fx&&!K.reduce&&K.mode!==`competitive`,m=u.clone().sub(l).normalize(),h=Math.abs(m.x)>Math.abs(m.z)?new H(u.x,.02,l.z):new H(l.x,.02,u.z),g=new re;if(f&&l.distanceTo(h)>.4&&h.distanceTo(u)>.4){let e=h.clone().lerp(l,.25/l.distanceTo(h)),t=h.clone().lerp(u,.25/u.distanceTo(h));g.add(new be(l,e)),g.add(new _(e,h,t)),g.add(new be(t,u))}else g.add(new be(l,u));let v=f&&p?_6(g):null,y=[];if(p&&`rbq`.includes(s))for(let e=0;e<d*5;e++){let t=l.clone().lerp(u,e/(d*5)),n=s===`r`,r=X(.12,n?`#44bcd8`:e%2?Y.greenD:Y.greenL,t.x+.08*Math.sin(e),.061,t.z+.07*Math.cos(e),n?1.5:.64,.22,1.45);r.rotation.y=Math.atan2(m.x,m.z)+(e%2?1:-1)*.47,c6.add(r),y.push(r)}let b=r.cap?.[1],S=new x;if(c6.add(S),f&&b===`p`&&i===0){S.add(f6(`#ffbe74`,0,0,0,.23,.07,.07));for(let e of[-.12,.12])for(let t of[-.035,.035])S.add(X(.044,`#ffbe74`,e,t,0))}else b===`q`||b===`b`?S.add(f6(`#d9924f`,0,0,0,.46,.38,.4),f6(`#ffe195`,0,0,0,.09,.39,.41)):b===`r`?S.add(fl(dl(`cup`,()=>new c(.12,.09,.22,18)),`#fff5df`),X(.1,`#49c8ea`,0,.11,0,1,.13,1)):S.add(X(.093,b===`n`?Y.red:i===1?`#8fcb3c`:Y.yellow,0,0,0));e.position.copy(l),e.userData.anim=!0;let C=!1,w=!1;f&&p&&xn([784,1175],.084,`sine`),g4.push({dur:a,fn(t){let n=d6(l6(p?(t-(f?.34:.1))/(f?.34:.64):t)),a=u6(n),o=u6((t-.68)/.32);e.position.copy(g.getPointAt(n)),v&&v(t);let c=e.children[0];if(p){if(f){let r=g.getTangentAt(n);e.userData.riding=!0;let i=e.userData.yaw,s=Math.atan2(r.x,r.z)-i;c.rotation.y=i+Math.atan2(Math.sin(s),Math.cos(s))*d6(l6(t/.25))*d6(l6((1-t)/.2)),e.rotation.z=.34*u6((n-.48)/.32),c.rotation.x=.21*u6(t/.15)-.32*a+.09*o;let l=c.getObjectByName(`celular`);l&&(l.scale.y=.14+.06*u6(t/.19)),e.position.y+=1.49*Math.min(1,a*1.52),b&&e.position.addScaledVector(r,-.32*u6((t-.48)/.38)),!C&&t>=.3&&(C=!0,xn([75,109,155],.075,`sawtooth`)),!w&&t>=.675&&(w=!0,xn([424,424],.13,`square`))}else{let t=s===`p`?Math.round(d):s===`q`?Math.ceil(d/2):1;if(e.position.y+=Math.abs(Math.sin(Math.PI*n*t))*{k:r.castle?1.5:.84,q:.51,p:.31,r:.025,b:.04}[s]*(.9+.1*i),c.rotation.z=(i-1)*a*.18+o*.09,s===`k`&&c.userData.parts)for(let e of[12,16])c.children[e].rotation.z=(e===12?-1:1)*(.12+a*1.26)}y.forEach((e,r)=>e.visible=r/y.length<=n&&r/y.length>n-.55&&t<.91),S.visible=!!b&&o>.01||s===`p`&&!b&&a>.01,S.position.lerpVectors(l,u,b?1:Math.min(1,n+.18)),S.position.y=b?.38+o*(.34+.14*i):.13+.32*Math.abs(Math.sin(Math.PI*n*Math.round(d))),S.position.x+=(b?.32:.21)*(i===2?-1:1),S.scale.setScalar(b?o:a),f&&b===`r`&&(S.rotation.z=-.86*o,S.position.y=.42+.39*o),f&&b===`b`&&S.position.lerp(c.localToWorld(new H(0,.67,-.29)),l6((t-.72)*4)),f&&b===`p`&&(S.position.x+=l6((t-.68)*4)*(i===1?-1:1)*.54),f&&b===`q`&&(S.rotation.y=o*1.6),f&&b===`n`&&(S.visible=!1),c.scale.y=l2*(1+o*[.08,-.08,.04][i])}else S.visible=!1;r.promo&&e.scale.setScalar(Math.max(.01,Math.abs(t*2-1)))},done(){e.position.copy(u),e.rotation.set(0,0,0),e.scale.setScalar(1),e.userData.anim=!1,e.userData.riding=!1,o()}})}function y6(e,t,n,r,i,a){let o=[],s=new H,c=(e,t=5,n=1)=>{if(K.fx)for(let r=0;r<t;r++){let t=X(.085*n,`#ecd9ad`,e.x,.05,e.z,1.15,.6,1.15);t.material=xb(`#f3e4c0`,.42),t.userData.r=t.scale.clone(),t.castShadow=!1,c6.add(t);let i=r*2.4+e.x*9;o.push({s:t,x:e.x,z:e.z,a:i,t:-1})}};if(!a&&(K.lab?K.lado:K.mode===`cinematic`&&K.cine)){let e=t.clone().lerp(n,.5),a=new H(-i.z,0,i.x);a.dot(n4.position.clone().sub(e))<0&&a.negate();let o=(3.1+r*.22)*Math.max(1,1/n4.aspect);t6={peso:0,pos:new H,olha:e.clone(),meio:e,n:a,r:o,de:x6()}}let l=t6,u=()=>{let n=new H,{n:a,r:o}=l,s=0;for(let c of[0,.5,1])for(let l of r4.children){if(l===e)continue;n.copy(l.position).sub(t).addScaledVector(i,-r*c);let u=n.dot(a);u>.45&&u<o&&Math.abs(n.dot(i))<.55&&s++}return .46+Math.min(.5,s*.13)};return{aqui:s,poeira:c,fim(){a||(t6===l&&!b6&&(t6=null),lb=null,ub=!1)},segue(e,t){a||(lb=s);for(let t of o){t.t<0&&(t.t=e);let n=Math.min(1,(e-t.t)/.32);t.s.position.set(t.x+Math.sin(t.a)*.3*n,.05+.13*n,t.z+Math.cos(t.a)*.3*n),t.s.scale.copy(t.s.userData.r).multiplyScalar(Math.max(.001,Math.sin(Math.PI*Math.min(1,.25+n*.75))))}l&&(t>0&&(l.sobe??=u()),l.peso=(l.de?1:d6(l6(t/.16)))*(b6?1:d6(l6((1-t)/.14))),l.olha.copy(l.meio).lerp(s,.7).setY(.5+.4*Math.max(0,s.y-.1)),l.pos.copy(l.olha).addScaledVector(l.n,l.r).setY(.9+l.r*(l.sobe??.46)),S6(l,t))}}}var b6=0,x6=()=>t6?.peso>.5?{pos:t6.pos.clone(),olha:t6.olha.clone()}:null;function S6(e,t){if(!e.de)return;let n=1-d6(l6(t/.24));e.pos.lerp(e.de.pos,n),e.olha.lerp(e.de.olha,n)}function C6(e,t,n){if(K.mode!==`cinematic`||!K.cine||K.lab)return()=>{};let r=n4.position.clone().sub(e).setY(0).normalize(),i=t*Math.max(1,1/n4.aspect),a=t6={peso:0,pos:new H,olha:new H,de:x6()};return t=>{t>=1?t6===a&&!b6&&(t6=null):(a.peso=(a.de?1:d6(l6(t/.2)))*(b6?1:d6(l6((1-t)/.16))),a.olha.copy(e).setY(n),a.pos.copy(e).addScaledVector(r,i).setY(n+i*.48),S6(a,t))}}var w6=new H(0,1,0);function T6(e,t,n,r,i,a,o){let{f:s,b:c,corpo:l,ped:u,alt:d,c:f,corre:p,escultura:m}=p2.get(e),h=e.children[0],g=e.userData.yaw,_=E3(t),v=E3(n),y=_.distanceTo(v),b=Math.max(Math.abs((t&7)-(n&7)),Math.abs((t>>3)-(n>>3))),x=v.clone().sub(_).normalize(),S=Math.atan2(x.x,x.z),{aqui:C,poeira:w,fim:T,segue:E}=y6(e,_,v,y,x,!!r.castle&&e.userData.code[1]!==`k`),D=Math.atan2(Math.sin(S-g),Math.cos(S-g)),O=d*l2,k=s.cena(y,b,i,r.cap?.[1],D,r.castle&&(r.castle===`K`?`curto`:`longo`)),A=0,j=k.hit+.08,M=o?j*1.9:k.dur,N=E6(M),P=e=>o?e*M<j?e*M:j-(e*M-j)/.9:e*M,F=c.coroa,I=F&&{cabeca:F.parent,base:c.coroaBase},ee=F&&f&&{cabeca:f.osso.cabeca,base:c.coroaBase.clone().add(new H(0,-.0835,.01))},L=(e,t,n)=>{let r=Math.cos(g),i=Math.sin(g);return n.set((e*r-t*i)/l2,0,(e*i+t*r)/l2)};e.position.copy(v),e.userData.anim=!0,p2.get(e).rosto?.();let R=u.clone();h.add(R);let z=e=>e<=0?0:e>=1?1:1+2.2*(e-1)**3+1.2*(e-1)**2,B=(e,t)=>{e.visible=t>.01,s.arvore?e.scale.set(.35+.65*Math.min(1,t*1.5),Math.max(.01,t),.35+.65*Math.min(1,t*1.5)):(e.position.y=-(1-t)*.36/l2,e.scale.y=.6+.4*Math.min(1.1,t))},te=e=>{let t=k.quadro(e),n=t.x-y;C.set(v.x+x.x*n,.02+t.y*O,v.z+x.z*n);let r=t.lado||0;L(x.x*n-x.z*r,x.z*n+x.x*r,l.position),l.position.y=t.y*d,l.rotation.set(0,(t.rumo??D*t.vira)+t.giro*Math.PI/180,0);let i=t.esc,a=1/Math.sqrt(i);if(l.scale.set(d*a,d*i,d*a),k.junto){R.visible=!1,u.visible=!0;let e=t.incLado||0,n=t.incFrente||0;(e||n)&&(l.quaternion.premultiply(eb.setFromEuler(nb.set(n*Math.PI/180,D*t.vira,e*Math.PI/180,`YXZ`)).multiply(tb.setFromAxisAngle(w6,-D*t.vira))),l.position.y+=.25*d*(Math.abs(Math.sin(e*Math.PI/180))+Math.abs(Math.sin(n*Math.PI/180)))),u.quaternion.copy(l.quaternion),u.position.copy(l.position),u.scale.set(a,i,a)}else L(-x.x*y,-x.z*y,R.position),B(R,o?1:t.sai),B(u,o?0:z(t.entra));if(p&&(m.visible=!t.corre,p.visible=t.corre),(t.corre?f:c).aplica(t.pose),!F)return;let s=t.corre?ee:I;return F.parent!==s.cabeca&&s.cabeca.add(F),s},ne=F&&du(F,te,o?j:k.dur,O,s.eixo),re=!o&&k.particulas?.length&&K.fx?_h(k.particulas,_,S,e.userData.code[0]):null;re&&c6.add(re.grupo);let V=k.objeto&&K.fx?X(.095,Y.yellow,0,0,0):null;return V&&(V.add(hl(.93,.2,Y.red,0,0,0)),c6.add(V)),{ms:N,dur:M,rumo:x,hit:k.hit/M,poe:e=>{let t=Math.max(0,P(e)),n=te(t);if(re?.anda(t),F&&ne(t,n.base),V){let e=k.objeto(t),n=e.x*O-y;V.visible=!e.some,V.position.set(v.x+x.x*n,e.y*O+.035,v.z+x.z*n),V.rotation.set(e.gira*x.z,0,-e.gira*x.x),V.scale.setScalar(Math.max(.001,e.tam)*.095)}for(;A<k.eventos.length&&t>=k.eventos[A][0];){let[t,n]=k.eventos[A++];e>=1||(bn(n),n===`pousa`&&F&&setTimeout(()=>bn(`coroa`),70),(n===`poeira`||n===`pousa`&&!k.junto)&&w(C,n===`pousa`?6:4))}E(t,e)},fim(){re?.fim(),R.removeFromParent(),h2.add(R),l.position.set(0,0,0),l.rotation.set(0,0,0),l.scale.setScalar(d),u.position.set(0,0,0),u.rotation.set(0,0,0),u.scale.setScalar(1),u.visible=!0,m.visible=!0,p&&(p.visible=!1),F&&(I.cabeca.add(F),F.position.copy(c.coroaBase),F.rotation.set(0,0,0)),c.aplica(s.sentada),p2.get(e).mem.v=null,e.userData.anim=!1,o&&e.position.copy(_),T(),a()}}}var E6=e=>e*1e3*(K.mode===`cinematic`?1.3:Math.max(.74,Math.min(.86,2.35/e))),eb=new ae,tb=new ae,nb=new L;new L(0,0,0,`YXZ`);function rb(e,t,n,r,i=xm()){let{f:a,b:o,c:s,corpo:c,escultura:l,corre:u,ped:d,alt:f}=p2.get(e),p=e.userData.yaw,m=Math.atan2(n.x,n.z),h=Math.atan2(Math.sin(m-p),Math.cos(m-p)),g=a.cena(.8,1,2,null,h),_=g.eventos.find(e=>e[1]===`pulo`&&e[0]>.3)?.[0]??.5,v=new H,y=new H;c6.add(i);let b=t.clone().addScaledVector(n,.52).setY(1.12),x=!1;return e=>{let t=Math.max(0,Math.min(g.dur,e+_+.16)),a=g.quadro(t),S=d6(l6((e-.14)/.22));c.position.set(n.x*a.x,0,n.z*a.x).divideScalar(l2).applyAxisAngle(w6,-p),c.position.y=a.y*f+.1*Math.max(0,Math.sin(Math.PI*l6((e+.12)/.4))),c.rotation.y=h*a.vira;let C=Math.max(.001,1-S);c.scale.set(f*C/Math.sqrt(a.esc),f*C*a.esc,f*C/Math.sqrt(a.esc)),d.scale.setScalar(Math.max(.001,1-d6(l6((e+.06)/.2)))),l.visible=!a.corre,u.visible=a.corre,(a.corre?s:o).aplica(a.pose);let w=l6((e+.42)/.42);if(i.visible=e>-.42&&S<1,w>0&&!x&&(x=!0,v.copy(r()),v.y=Math.max(v.y+.9,1)),e<0)i.position.lerpVectors(v,b,w).setY(v.y+(b.y-v.y)*w+1.5*w*(1-w));else{let e=(a.corre?s:o).osso.cabeca;e.updateWorldMatrix(!0,!1),i.position.copy(y.set(0,.03,.17).applyMatrix4(e.matrixWorld))}i.rotation.set(e<0?e*14:0,m+Math.PI/2*(e<0?0:1),e<0?e*9:0),i.scale.setScalar(1.15*C)}}function ib(e,t,n){let{b:r,corpo:i,ped:a,alt:o}=p2.get(e),s=e.userData.yaw,c=new H(Math.sin(s),0,Math.cos(s)),l=new H(c.z,0,-c.x),u=l.dot(n)>0?1:-1,d=new H,f=new Float32Array(up.length),p=lp.i;return e=>{let n=l6((e+.55)/.5),m=l6(e/.3),h=e>.3?9*Math.abs(Math.sin((e-.3)*17))*Math.exp(-(e-.3)*9):0,g=-u*(e<0?-15*n*Math.sin(e*17):84*m*m-h),_=d6(l6((e-.46)/.2)),v=Math.max(.001,1-_);f.set(up);let y=d6(l6((e+1.05)/.22)),b=e<0?-15*y+6*n*Math.sin(e*23):-15+41*m;for(let e of[`moto`,`rodaT`,`rodaF`,`coxaE`,`coxaD`])f[p[e]]=b;f[p.torso]=b*.6,f[p.mochila]=b*.5,f[p.torso+2]=-g*(e<0?.5:.1),f[p.cabeca]=e<0?6*n:b*.3,f[p.cabeca+1]=e<0?20*n*Math.sin(e*9):0,f[p.cabeca+2]=-g*(e<0?.7:.15),r.aplica(f),d.copy(t).addScaledVector(c,-.108*o*l2-.17*y).addScaledVector(l,u*(.3*m+.12*l6((e-.2)/.3))),d.y=t.y+.173*(1-m*m)+.12*m*m+.16*Math.sin(Math.PI*m),i.scale.setScalar(o*v),ty(i,o*v,t,s,d,s,g,l2),a.scale.setScalar(Math.max(.001,1-d6(l6((e-.02)/.2))))}}function ab(e,t,n,r,i){let a=new H(-t.z,0,t.x),o=new H,s=[];for(let r of _4.values()){let i=o.copy(r.position).sub(e).dot(t),c=o.dot(a);i>.3&&i<n-.3&&Math.abs(c)<.6&&Math.abs(c)>.1&&s.push({o:r,p:r.position.clone(),e:i,s:Math.sign(c),y:0})}return e=>{for(let t of s){if(e<0||e>=i){t.o.position.copy(t.p),t.o.rotation.set(0,0,0);continue}let n=r(e),o=d6(l6((n-t.e+1)/.34))*(1-d6(l6((n-t.e-.36)/.36))),s=Math.sin(Math.PI*o);t.o.position.copy(t.p).addScaledVector(a,t.s*.15*o).setY(t.p.y+.05*s);let c=t.s*.13*o;t.o.rotation.set(a.z*c,0,-a.x*c)}}}function ob(e,t,n,r,i,a,o){let{f:s,b:c,corpo:l,ped:u,alt:d}=p2.get(e),f=e.children[0],p=e.userData.yaw,m=E3(t),h=E3(n),g=m.distanceTo(h),_=h.clone().sub(m).normalize(),v=t&7,y=t>>3,b=n&7,x=n>>3,S=(e,n)=>!o[n*8+e]||n*8+e===t,C=(e,t,n,r)=>{let i=Math.max(Math.abs(n-e),Math.abs(r-t));for(let a=1;a<=i;a++){let o=e+(n-e)/i*a,s=t+(r-t)/i*a;if((o!==b||s!==x)&&!S(o,s))return!1}return!0},w=Math.abs(b-v)===2?{x:b,y}:{x:v,y:x},T=Math.abs(b-v)===2?{x:v,y:x}:{x:b,y},E=(r.cap?[T]:i===2?[T,w]:[w,T]).find(e=>C(v,y,e.x,e.y)&&C(e.x,e.y,b,x)),D=E&&(E===w?{x:v+Math.sign(b-v)*(Math.abs(b-v),1),y:y+Math.sign(x-y)}:{x:v+Math.sign(b-v),y:y+Math.sign(x-y)}),O=s.cena({A:m,B:h,yaw:p,quina:E?E3(E.y*8+E.x):null,cap:r.cap?.[1]||null,v:i,folga:!E||S(D.x,D.y)}),k=E6(O.dur),{aqui:A,poeira:j,fim:M,segue:N}=y6(e,m,h,g,_),P=K.fx,F=P&&vm(O),I=P&&ym(),ee=P&&bm(),L=0,R=!1;P&&(c6.add(F.grupo,I.grupo),c.raiz.add(ee));let z=O.passagem?ab(m,_,g,O.distancia,O.dur):null;e.position.copy(h),e.userData.anim=!0,p2.get(e).rosto?.();let B=u.clone();f.add(B);let te=(e,t)=>{e.visible=t>.01,e.position.y=-(1-t)*.36/l2,e.scale.y=.6+.4*Math.min(1.1,t)},ne=e=>e<=0?0:e>=1?1:1+2.2*(e-1)**3+1.2*(e-1)**2,re=e=>{let t=O.quadro(e);return A.set(t.x,h.y+t.y,t.z),ty(l,d,h,p,A,t.rumo+t.giro*Math.PI/180,t.tomba,l2),c.aplica(t.pose),B.position.copy(m).sub(h).divideScalar(l2).applyAxisAngle(w6,-p),te(B,t.sai),te(u,ne(t.entra)),P&&(F.anda(O.distancia(e),l6((e-O.aceita+.1)/.5),l6((e-O.pousou-.05)/.3)),I.anda(e,O.toca,O.aceita),I.grupo.position.set(A.x+Math.sin(t.rumo)*.58,h.y+1.36,A.z+Math.cos(t.rumo)*.58),I.grupo.rotation.set(-.1,Math.atan2(I.grupo.position.x-n4.position.x,I.grupo.position.z-n4.position.z),I.grupo.rotation.z,`YXZ`),ee.material.opacity=.26*t.farol,ee.visible=t.farol>.01),t};return{ms:k,dur:O.dur,rumo:_,hit:O.hit/O.dur,poe:e=>{let t=e*O.dur;for(re(t),z?.(t),ub=t>O.sai&&t<O.pousou+.3;L<O.eventos.length&&t>=O.eventos[L][0];){let[,t]=O.eventos[L++];e>=1||(bn(t),(t===`poeira`||t===`pousa`||t===`freia`)&&j(A,t===`pousa`?7:5),t===`pulo`&&j(A,4,.8),(t===`corta`||t===`acelera`)&&j(A.clone().addScaledVector(_,-.24),3,.7),t===`pulo`&&!R&&cb(m,h)&&(R=!0,setTimeout(()=>bn(`late`),260),setTimeout(()=>bn(`late`),470)))}N(t,e)},fim(){z?.(-1),B.removeFromParent(),h2.add(B),P&&(F.fim(),ee.removeFromParent(),ee.material.dispose()),l.position.set(0,0,0),l.rotation.set(0,0,0),u.position.set(0,0,0),u.scale.setScalar(1),u.visible=!0,c.aplica(s.sentada),p2.get(e).mem.v=null,e.userData.anim=!1,M(),a()}}}var sb=2.3,cb=(e,t)=>[..._4.values()].some(n=>!n.userData.anim&&n.userData.boneco===`caramelo`&&Math.min(n.position.distanceTo(e),n.position.distanceTo(t))<sb),lb=null,ub=!1,db=null,fb=null,pb=!1;function mb(e,t,n,r,i,a){let o,s,c=.05,l=Math.min(1,a+.42);g4.push({dur:i,fn:n=>{if(n<a-.01)return;o||(t.updateMatrixWorld(!0),c6.attach(e),o=e.position.clone(),s=e.scale.x);let i=l6((n-a)/(l-a)),u=i<.5?i/.5:i<.8?(i-.5)/.3:(i-.8)/.2,d=i<.5?o.y+(c-o.y)*u*u+1.4*u*(1-u):c+(i<.8?.28:.09)*4*u*(1-u);e.position.set(o.x+r*.42*i,d,o.z+.18*i),e.rotation.set(i*9*(1-i*.3),0,-r*i*7),e.scale.setScalar(s*(1-d6(l6((i-.86)/.14)))+1e-4)},done:()=>e.removeFromParent()})}function hb(e,t,n){let r=t.b.coroa,i=e.children[0],a=t.mem.queda??={t:n};if(n-a.t<700)return;a.a||(e.updateMatrixWorld(!0),i.attach(r),a.a=r.position.clone(),a.giro=r.quaternion.clone(),a.f=i.worldToLocal(n4.position.clone()).z<0?-1:1,bn(`coroa`));let o=(n-a.t-700)/1e3,s=e.userData.code[0]===`w`?1:-1,c=[[0,.42,0],[.42,.3,.22],[.72,.16,.07]],l=.045,u=!1;for(let[e,t,n]of c){let r=(o-e)/t;if(r>=0&&r<1){let t=e?.045:a.a.y;l=t+(.045-t)*r*r+n*4*r*(1-r),u=!0;break}}let d=c.filter(([e,t])=>o>=e+t).length;d>(a.n||0)&&(a.n=d,bn(`coroa`));let f=1-Math.exp(-o*2.1),p=Math.min(1,o/.42);r.position.set(a.a.x*(1-p)+s*(.2*p+.17*f),l,a.a.z*(1-p)+a.f*(.2*p+.08*f)),r.quaternion.copy(a.giro).premultiply(eb.setFromEuler(nb.set(0,0,-s*(1.78*Math.min(1,o/.42)+(u?0:.16*Math.sin(o*15)*Math.exp(-(o-.8)*5))),`YXZ`))).premultiply(tb.setFromAxisAngle(w6,-s*2.6*f))}function gb(e,t,n){let r=t.position,i=r.y,a=h0(),o=_h(Array.from({length:34},(e,t)=>{let n=t*2.4;return{tipo:t%3?`fagulha`:`poeira`,t:.6+.006*t,vida:.55,p:[0,.45,0],v:[(1.1+vh(t))*Math.cos(n),1.5+1.6*vh(t+9),(1.1+vh(t+4))*Math.sin(n)],g:5,r:.03+.03*vh(t+2)}}),r,0);c6.add(a,o.grupo),a.scale.setScalar(.001);let s=[[0,`late`],[.24,`coroa`],[.4,`medalha`],[1.06,`pousa`]],c=0;e.userData.anim=!0;let l=C6(r.clone(),3,.85);g4.push({dur:g0*1e3,fn:n=>{let r=n*g0;for(l(n),_0(e,t,a,t.userData.yaw,i,n<1?r:g0),o.anda(r);c<s.length&&r>=s[c][0];){let e=s[c++][1];n<1&&bn(e)}},done(){o.fim(),m2(e),e.removeFromParent(),t.visible=!0,t.position.y=i,t.userData.anim=!1,c6.clear(),n()}})}var _b={p:[[.18,`late`],[.36,`late`]],n:[[.16,`bi`],[.34,`bi`]],b:[[.2,`corte`]],r:[[.2,`jato`]],q:[[.16,`ruge`]],k:[]};function vb(e,t,n){let r=_4.get(n),i=e.userData.code[1],a=p2.get(e),o=p2.get(r),s=E3(t),c=E3(n),l=i===`q`&&a&&Math.max(Math.abs((t&7)-(n&7)),Math.abs((t>>3)-(n>>3)))===1,u=Math.atan2(c.x-s.x,c.z-s.z)-e.userData.yaw,d=Math.atan2(Math.sin(u),Math.cos(u)),f=i===`q`?1.05:.8;if(!a||!o)return{ms:0,anda:e=>e()};let p=(e,t,n)=>{r.userData.anim=!0;let i=o.mem.v&&new Float32Array(o.mem.v),a=_h(Array.from({length:t?7:3},(t,n)=>({tipo:`pena`,t:.3*e/1e3+.04*n,vida:1,p:[0,1.15,0],v:[1.4*(vh(n)-.5),.7,1.4*(vh(n+5)-.5)],g:3,ar:2.4,r:.08,gira:4})),c,0,r.userData.code[0]);c6.add(a.grupo);let s=!1;g4.push({dur:e,fn:n=>{r.userData.anim||(r.userData.anim=!0),u0(o,n,e/1e3,t,i),a.anda(n*e/1e3),!s&&n>.26&&(s=!0,n<1&&bn(t?`asa`:`grito`))},done(){a.fim(),r.userData.anim=!1,n()}})};if(l){let r=s.distanceTo(c);return{ms:E6(a.f.cena(r,1,0,`k`,d).hit*1.9+.152),anda:r=>{let i=2,a=()=>{--i||(c6.clear(),r())},o=T6(e,t,n,{cap:`wk`},0,a,!0);bn(`ruge`),o.poe(0),g4.push({dur:o.ms,fn:o.poe,done:o.fim}),p(o.ms,!0,a)}}}let m=f*1e3;return{ms:m,anda:t=>{let n=i===`q`?[0,1,2].map(p0):[],r=c.clone().sub(s).normalize(),o=_b[i],l=0,u=2,h=()=>{--u||(c6.clear(),t())};c6.add(...n),i===`q`&&(e.userData.anim=!0),lb=c.clone().setY(.6);let g=lb,_=C6(s.clone().lerp(c,.6),2.8+s.distanceTo(c)*.42,.7);g4.push({dur:m,fn:t=>{let u=t*f;if(_(t),i===`q`)f0(a,t,d);else{let n=Math.abs(Math.sin(Math.PI*2*l6((t-.16)/.5)));e.position.copy(s).setY(s.y+.09*n);let i=.1*u6((t-.05)/.8);e.rotation.set(r.z*i,0,-r.x*i)}for(n.forEach((e,t)=>{let n=(u-.16-t*.12)/.42;e.visible=n>0&&n<1,e.visible&&(e.position.lerpVectors(s,c,.12+.8*n).setY(.95+.12*n),e.rotation.y=Math.atan2(r.x,r.z),e.scale.setScalar(.1+.32*n),e.material.opacity=.85*(1-n))});l<o.length&&u>=o[l][0];){let e=o[l++][1];t<1&&bn(e)}},done(){e.position.copy(s),e.rotation.set(0,0,0),i===`q`&&(a.mem.v=null,e.userData.anim=!1),lb===g&&(lb=null),h()}}),p(m,!1,h)}}}function yb(e,t){let n=e=>{let t=`pqrbk`.includes(e.piece[1])&&d2[e.piece]?.userData.boneco;return e.piece+(t?uf(Math.max(Math.abs((e.from&7)-(e.to&7)),Math.abs((e.from>>3)-(e.to>>3)))):e.cap?.[1]||`-`)},r=n(e[t]),i=0;for(let a=0;a<t;a++)n(e[a])===r&&i++;let a=e[0].from+e[0].to,o=e[t];if(o.cap&&by[r[1]+o.cap[1]]){let n=0;for(let r=0;r<t;r++)e[r].piece===o.piece&&e[r].cap===o.cap&&n++;return n%3==1?1:r[1]!==`q`&&(i+a)%2?2:0}return r[1]===`q`?i%2:(i+a)%3}$.animando=()=>g4.length>0||!!p6,$.pula=()=>{p6=null;for(let e=0;g4.length&&e<9;e++)for(let e of g4.splice(0))e.fn(1),e.done?.()},$.render=function(e,t,n){wb=null,g4.length=0,c6.clear(),a6=0,t6=null,b6=0,lb=null,ub=!1,fb=null,pb=!1,m2(r4),r4.clear(),_4.clear();let r=t||hn(),i=e&&(t?.move||Sn.moves.at(-1)),a=i?t?K.variant:yb(Sn.moves,Sn.moves.length-1):0,o=i?.cap&&a!==1&&K.fx&&!K.reduce&&K.mode!==`competitive`?by[i.piece[1]+i.cap[1]]:null,s=$.duration=i?K.reduce?125:{competitive:240,casual:i.cap?1120:850,cinematic:i.cap?2850:2150}[K.mode]/(t?K.speed:1):0;fb=i?i.piece:null;let c=.46,l=.28,u=null,d=1,f=0,p=e?.length||1,m=[],h=()=>{let e=m.shift();b6=m.length,e?.(h)},g=()=>{--p||(c6.clear(),h())},_=i&&K.fx&&!K.reduce&&K.mode!==`competitive`;if(r.bd.forEach((p,h)=>{if(!p)return;let v=f2(p);v.userData.sq=h,v.position.copy(E3(h)),r4.add(v),_4.set(h,v);let y=e?.find(e=>e[1]===h);if(y){let e=n&&h===i.to,p=e&&_&&n.clone().sub(E3(y[0]));if(e&&!i.promo&&(!i.cap||!_)){s=a8,$.duration=i.castle&&f++?Math.max($.duration,s):s,c=.3;let e=o8(v,n,h,g);e.fn(0),g4.push({dur:s,...e});return}if(i.promo&&_&&d2[i.piece]?.userData.boneco){let e=f2(i.piece);r4.add(e),v.visible=!1,v.userData.anim=!0,e.userData.sq=h;let t=T6(e,y[0],h,i,o?.ataque??a,g);$.duration=s=t.ms,i.cap&&(c=t.hit,u=t.rumo,d=t.dur),t.poe(0),g4.push({dur:s,fn:t.poe,done:t.fim}),m.push(t=>gb(e,v,t)),$.duration+=g0*1e3;return}if(i.promo){let e=f2(i.piece);e.getObjectByName(`time`).removeFromParent(),v.add(e),v.children[0].visible=!1,g4.push({dur:s,fn:t=>{e.visible=t<.5,v.children[0].visible=t>=.5},done:()=>v.remove(e)})}if(p2.get(v)&&!i.promo&&!K.reduce&&K.mode!==`competitive`){let e=p2.get(v).f.anda,n=(e?ob:T6)(v,y[0],h,i,o?.ataque??a,g,e&&r.bd);s=n.ms/(t?K.speed:1),$.duration=i.castle&&f++?Math.max($.duration,s):s,i.cap&&(c=n.hit,l=.22/n.dur,u=n.rumo,d=n.dur);let m=E3(h),_=p?e=>{n.poe(e),v.position.copy(m).addScaledVector(p,1-d6(l6(e*s/210)))}:n.poe;_(0),g4.push({dur:s,fn:_,done(){v.position.copy(m),n.fim()}})}else v6(v,y[0],h,i,a,s,g)}}),i){if(K.mode===`cinematic`&&K.cine&&!K.reduce&&g4.push({dur:s,fn:e=>a6=t6?0:.64*u6(e),done:()=>a6=0}),i.cap){let e=f2(i.cap),t=E3(i.ep?i.to+(i.piece[0]===`w`?8:-8):i.to);r4.add(e),e.position.copy(t),e.userData.anim=!0;let n=e=>{let n=Math.round(t.x-u.z*e+3.5),i=Math.round(t.z+u.x*e+3.5);return n>=0&&n<8&&i>=0&&i<8&&!!r.bd[i*8+n]},f=a===(o?2:1)?-1:1,p=u&&n(f)&&!n(-f)?-f:f,m=u&&new H(-u.z*p,0,u.x*p),h=i.piece[1],g=i.cap[1],_=h+g;if(u&&p2.get(e)&&K.fx){let n=p2.get(e),r=e.userData.yaw,a=()=>lb||t,l=o?.petisco?.()||(o?.castanha?function(){let e=new x,t=X(.075,`#8a4f24`,0,0,0),n=X(.05,`#c99a63`,0,.045,0);return t.scale.y*=.8,n.scale.y*=.5,e.add(t,n),e}():_===`np`?xm():null),f=o?.cena&&Sv({a:n,time:i.piece[0],yaw:r,S:l2,p:t,golpe:u,lado:m,quem:a,i:i.to,poe:e=>(e.traverse(e=>{e.raycast=()=>{}}),c6.add(e),e)}),h=f&&o.cena(f),v=h||(l?rb(e,t,m,a,l):g===`n`?ib(e,t,m):g===`b`?T1(n,r,l2,m,u):g===`r`?E1(n,r,l2,m,u):w1(n,r,l2,m)),y=h||l||g===`n`?null:C1(n,r,i.to,t,a),b=l?.28:0,S=h?xy(o,c*d,vh,p):l?[]:e0(g,c*d,vh,p),C=S.length?_h(S,t,Math.atan2(u.x,u.z),i.piece[0]):null;C&&c6.add(C.grupo);let w=(o?.sons||[[0,{p:`late`,n:`tomba`,b:`terra`,r:`agua`,q:`pulo`}[g]],...g===`r`?[[0,`tampa`]]:[]]).slice().sort((e,t)=>e[0]-t[0]),T=0;g4.push({dur:s,fn:e=>{let t=(e-c)*d;for(y&&t<-.03?y(t):v(t+b),C?.anda(e*d);T<w.length&&t>=w[T][0];){let t=w[T++][1];e<1&&bn(t)}},done:()=>{C?.fim(),m2(e),r4.remove(e)}})}else g4.push({dur:s,fn:n=>{let r=d6(l6((n-(K.reduce?.08:c))/(K.reduce?.34:l))),o=i.cap[1],s=a===1?-1:1;e.position.x=t.x+s*r*{p:.75,n:.91,b:.24,q:.62,r:.15}[o],u&&e.position.set(t.x+u.x*.5*r-u.z*.55*s*r,0,t.z+u.z*.5*r+u.x*.55*s*r),e.position.y=t.y+u6(r)*{p:.25,n:.1,b:.34,q:.57,r:.08}[o],e.rotation.y=r*(o===`b`?6:2)*s,e.scale.setScalar(Math.max(.001,1-r))},done:()=>{m2(e),r4.remove(e)}});p2.get(e)?.b.coroa&&!K.reduce&&K.fx&&mb(p2.get(e).b.coroa,e,t,a===1?-1:1,s,c)}let e=_&&wn(r)&&gn(r).length&&r.bd.indexOf(r.turn+`k`);if(e>=0&&e!==!1&&_4.get(i.to)){let t=vb(_4.get(i.to),i.to,e);m.push(t.anda),$.duration+=t.ms}b6=m.length,!K.reduce&&i.piece[1]!==`n`&&!d2[i.piece]?.userData.boneco&&xn({p:[610,430],k:[870,1140],q:[99,62],b:[523,659],r:[700,940]}[i.piece[1]],.065,`triangle`)}t?i4.clear():$.renderHL()},$.stats=()=>({motor:T2.tipo,efeitos:T2.tipo===`gpu`&&e3(),nivel:E4(),pieces:r4.children.length,effects:c6.children.length,tracks:g4.length,draws:E2.info.render.calls,memory:E2.info.memory});var bb={},xb=(e,t)=>bb[e+t]||(bb[e+t]=new sn({color:e,transparent:!0,opacity:t,depthWrite:!1})),Sb;$.renderHL=function(){let e=hn();i4.clear(),db=wn(e)?e.turn:null;let t=(e,t,n,r=.032)=>{let i=new ve(dl(`pl`,()=>new pn(1,1)),xb(t,n));i.rotation.x=-Math.PI/2;let a=E3(e);i.position.set(a.x,r,a.z),i4.add(i)},n=Sn.moves[Sn.moves.length-1];if(Sn.foco>=0&&t(Sn.foco,`#FF5470`,.7,.034),n&&(t(n.from,`#FFC928`,.42),t(n.to,`#FFC928`,.5)),wn(e)){if(!Sb){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,64);n.addColorStop(0,`rgba(215,50,42,.95)`),n.addColorStop(.5,`rgba(215,50,42,.55)`),n.addColorStop(1,`rgba(215,50,42,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),Sb=new G(e)}let t=new ve(dl(`pl`,()=>new pn(1,1)),$.checkMat||=new sn({map:Sb,transparent:!0,depthWrite:!1}));t.rotation.x=-Math.PI/2;let n=E3(e.bd.indexOf(e.turn+`k`));t.position.set(n.x,.037,n.z),t.scale.setScalar(1.25),i4.add(t)}if(Sn.sel>=0){t(Sn.sel,`#FFC928`,.75,.034);let n=new Set;for(let t of gn(e))if(t.from===Sn.sel&&!n.has(t.to)){n.add(t.to);let e=E3(t.to),r=t.cap?dl(`ring`,()=>new fn(.38,.47,40)):dl(`dot`,()=>new Ee(.15,28)),i=new ve(t.cap?dl(`ringL`,()=>new fn(.345,.505,40)):dl(`dotL`,()=>new Ee(.27,28)),xb(`#FFF7F4`,.93));i.rotation.x=-Math.PI/2,i.position.set(e.x,.04,e.z),i4.add(i);let a=new ve(r,xb(`#25122F`,.85));a.rotation.x=-Math.PI/2,a.position.set(e.x,.041,e.z),i4.add(a)}}},$.setSide=function(e,t){let n=(e?Math.PI:0)-h4.tTheta%(Math.PI*2);n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),h4.tTheta+=n,t&&(h4.theta=h4.tTheta),$.time()},$.rumo=(e,t)=>{let n=Math.round(h4.tTheta/(Math.PI/2))*Math.PI/2,r=Math.round(Math.sin(n)),i=Math.round(Math.cos(n));return[e*i-t*r,-e*r-t*i]},$.gira=e=>{h4.tTheta+=e*Math.PI/4},$.cam=h4,$.PHI=u2,$.screenOf=(e,t=0)=>{n4.updateMatrixWorld();let n=E3(e);n.y+=t,n.project(n4);let r=E2.domElement.getBoundingClientRect();return[r.left+(n.x+1)/2*r.width,r.top+(1-n.y)/2*r.height]};function Cb(e){let n=E2.domElement.getBoundingClientRect(),r=new tt((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1);n4.updateMatrixWorld(),r4.updateMatrixWorld(!0);let i=new t;i.setFromCamera(r,n4);let a=i.intersectObjects(r4.children,!0)[0],o=i.intersectObject(a4)[0];if(a&&o&&Sn.sel>=0){let e=Math.floor(o.point.x+4),t=Math.floor(o.point.z+4),n=t*8+e;if(Math.hypot(o.point.x-e+3.5,o.point.z-t+3.5)<(x3?.42:.25)&&!hn().bd[n]){let e=a.object;for(;e&&e.userData.sq===void 0;)e=e.parent;let t=e=>gn(hn()).some(t=>t.from===Sn.sel&&t.to===e);if(e&&!t(e.userData.sq)&&t(n))return n}}if(a){let e=a.object;for(;e&&e.userData.sq===void 0;)e=e.parent;if(e)return e.userData.sq}let s=o;if(s){let e=Math.floor(s.point.x+4),t=Math.floor(s.point.z+4);if(e>=0&&e<8&&t>=0&&t<8)return t*8+e}return-1}$.pick=Cb;var wb=null,Tb=new H,Eb=new t,e8=new z(new H(0,1,0));function t8(e,t){let n=E2.domElement.getBoundingClientRect();return n4.updateMatrixWorld(),Eb.setFromCamera(new tt((e.clientX-n.left)/n.width*2-1,1-(e.clientY-n.top)/n.height*2),n4),e8.constant=-t,Eb.ray.intersectPlane(e8,Tb)}var n8=e=>{let t=Math.floor(e.x+4),n=Math.floor(e.z+4);return t>=0&&t<8&&n>=0&&n<8?n*8+t:-1},r8={animando:()=>g4.length>0||!!p6,pula:()=>$.pula(),casa:Cb,levanta(e,t){let n=_4.get(e),r=t8(t,0)?.clone(),i=Eb.intersectObject(n,!0)[0]?.point,a=i?i.y:0,o=i||r||n.position,s=new ve(dl(`aro`,()=>new fn(.4,.49,4,1,Math.PI/4).scale(1.41,1.41,1)),xb(`#FFF6E3`,.95));s.rotation.x=-Math.PI/2,i4.add(s),wb={o:n,y:a,dx:n.position.x-o.x,dz:n.position.z-o.z,em:n.position.clone(),alvo:s,i:e,vai:new Set(gn(hn()).filter(t=>t.from===e).map(e=>e.to))}},leva(e){if(!wb)return-1;let t=t8(e,0),n=t?n8(t):-1,r=t8(e,wb.y);if(!r)return-1;wb.em.set(Math.max(-5,Math.min(5,r.x+wb.dx)),.42,Math.max(-5,Math.min(5,r.z+wb.dz)));let i=n8(wb.em);if(!wb.vai.has(i)&&wb.vai.has(n)&&(i=n),wb.alvo.visible=i>=0,i>=0){let e=E3(i);wb.alvo.position.set(e.x,.045,e.z),wb.alvo.material=xb(wb.vai.has(i)?`#16845B`:`#FFF6E3`,.95)}return i},devolve(){if(!wb)return;let{o:e,alvo:t,i:n}=wb,r=e.position.clone(),i=E3(n);wb=null,t.removeFromParent(),g4.push({dur:190,fn:t=>{let n=d6(t);e.position.lerpVectors(r,i,n),e.rotation.x*=1-n,e.rotation.z*=1-n},done(){e.position.copy(i),e.rotation.set(0,0,0)}})},gira(e,t,n){x3||(n.th??=h4.tTheta,n.ph??=h4.phi,h4.tTheta=h4.theta=n.th-e*.008,h4.phi=Math.min(1.25,Math.max(.2,n.ph-t*.006)))},aproxima(e){h4.radius=Math.min(22,Math.max(h4.minR*.7,h4.radius*e))}};function i8(){if(!wb)return;let{o:e,em:t}=wb,n=e.position.x,r=e.position.z;e.position.lerp(t,.45);let i=K.reduce?0:1.1;e.rotation.x+=(Math.max(-.35,Math.min(.35,(e.position.z-r)*-i))-e.rotation.x)*.3,e.rotation.z+=(Math.max(-.35,Math.min(.35,(e.position.x-n)*i))-e.rotation.z)*.3}$.solta=()=>wb&&wb.o.position.clone();var a8=230;function o8(e,t,n,r){let i=E3(n);e.position.copy(t),e.userData.anim=!!p2.get(e);let a=!1;return{fn(n){let r=l6(n/.42),o=l6((n-.42)/.58);e.position.lerpVectors(t,i,d6(r)),e.position.y=i.y+(t.y-i.y)*(1-r*r)+(K.reduce?0:.05*u6(o));let s=K.reduce?0:.1*u6(l6(o*1.7));e.scale.set(1+s*.6,1-s,1+s*.6),!a&&n>=.42&&(a=!0,K.mode!==`competitive`&&bn(`pousa`))},done(){e.position.copy(i),e.scale.setScalar(1),e.rotation.set(0,0,0),e.userData.anim=!1,r()}}}function s8(){let e=E2.domElement;Cn(e,r8),e.addEventListener(`wheel`,e=>{e.preventDefault(),(K.livre||K.lab)&&r8.aproxima(1+Math.sign(e.deltaY)*.08)},{passive:!1})}$.resetView=()=>{h4.phi=u2,h4.radius=h4.minR||14};export{$ as T3};