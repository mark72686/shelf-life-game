import{$ as e,$n as t,A as n,At as r,B as i,Bn as a,C as o,Cn as s,D as c,E as l,Et as u,F as d,Fn as f,Gn as p,H as m,Jn as h,Kn as g,L as _,Ln as v,M as y,Mn as b,P as x,Pn as S,Q as C,Qn as w,Rn as T,S as E,Sn as D,T as O,Tn as k,Un as A,Vn as j,X as M,Xn as N,Yn as P,Z as ee,Zn as te,_ as ne,ar as F,at as I,b as re,bt as L,c as ie,cn as ae,cr as R,ct as oe,dr as se,dt as ce,er as le,et as ue,f as de,fn as fe,ft as z,gn as pe,gt as me,h as he,hn as ge,ht as _e,ir as ve,it as B,j as ye,jt as be,ln as xe,lr as Se,lt as Ce,m as V,mn as we,mt as Te,n as Ee,nr as De,o as Oe,or as ke,ot as H,p as Ae,pt as je,q as Me,qn as Ne,rr as Pe,s as Fe,sn as Ie,sr as Le,st as Re,tr as U,u as ze,ur as Be,v as Ve,vt as He,wt as W,x as Ue,xt as G,y as We,yt as Ge,z as Ke}from"./three.core-SJ2OJrt2.js";import{_ as qe,f as Je,g as Ye,h as Xe,m as Ze,n as Qe,p as $e,v as et,x as tt}from"./settings-CIZDDdry.js";import{t as nt}from"./simRandom-DBTSS4SV.js";import{t as rt}from"./BufferGeometryUtils-C2jMrkui.js";import{c as it,d as at,u as ot}from"./carts-CDL6kKNR.js";import{d as st,o as ct,p as lt,t as K}from"./kit-B_iLLQq0.js";function ut(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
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
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
}`},J={common:{diffuse:{value:new V(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new V(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(16777215)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},ft={basic:{uniforms:R([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:R([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:R([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:R([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:R([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new V(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:R([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:R([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:R([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:R([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:R([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:R([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:R([J.common,J.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:R([J.lights,J.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};ft.physical={uniforms:R([ft.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var pt={r:0,b:0,g:0},mt=new I,ht=new B;ht.set(-1,0,0,0,1,0,0,0,1);function gt(e,t,n,r,i,a){let o=new V(0),c=i===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(o,c):i&&i.isColor&&(_(i,1),r=!0);let s=e.xr.getEnvironmentBlendMode();s===`additive`?n.buffers.color.setClear(0,0,0,1,a):s===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&(i.isCubeTexture||i.mapping===306)?(u===void 0&&(u=new H(new Oe(1,1,1),new k({name:`BackgroundCubeMaterial`,uniforms:U(ft.backgroundCube.uniforms),vertexShader:ft.backgroundCube.vertexShader,fragmentShader:ft.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ht),u.material.toneMapped=he.getTransfer(i.colorSpace)!==s,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new H(new G(2,2),new k({name:`BackgroundMaterial`,uniforms:U(ft.background.uniforms),vertexShader:ft.background.vertexShader,fragmentShader:ft.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=he.getTransfer(i.colorSpace)!==s,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(pt,ke(e)),n.buffers.color.setClear(pt.r,pt.g,pt.b,r,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),c=t,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(o,c)},render:h,addToRenderList:g,dispose:v}}function _t(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function vt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function yt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Be(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&Be(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function bt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new L,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var xt=4,St=6,Ct=20,wt=256,Tt=new He,Et=new V,Dt=null,Ot=0,kt=0,At=!1,jt=new N,Mt=new N,Nt=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=jt}=i;Dt=this._renderer.getRenderTarget(),Ot=this._renderer.getActiveCubeFace(),kt=this._renderer.getActiveMipmapLevel(),At=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Dt,Ot,kt),this._renderer.xr.enabled=At,e.scissorTest=!1,It(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dt=this._renderer.getRenderTarget(),Ot=this._renderer.getActiveCubeFace(),kt=this._renderer.getActiveMipmapLevel(),At=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:M,minFilter:M,generateMipmaps:!1,type:i,format:r,colorSpace:e,depthBuffer:!1},o=Ft(t,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ft(t,n,a);let{_lodMax:e}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Pt(e)),this._blurMaterial=Rt(e,t,n),this._ggxMaterial=Lt(e,t,n)}return o}_compileMaterial(e){let t=new H(new ie,e);this._renderer.compile(t,Tt)}_sceneToCubeUV(e,t,n,r,i){let a=new Ge(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Et),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new H(new Oe,new Re({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Et),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;It(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bt()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zt());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;It(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Tt)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-xt?n-d+xt:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,It(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Tt),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,It(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Tt)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];It(t,3*l*(r>this._lodMax-xt?r-this._lodMax+xt:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,Tt)}};function Pt(e){let t=[],n=[],r=e,i=e-xt+1+St;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?Mt.set(1,r,n):e===1?Mt.set(-n,1,-r):e===2?Mt.set(-n,r,1):e===3?Mt.set(-1,r,-n):e===4?Mt.set(-n,-1,r):Mt.set(n,r,-1),Mt.toArray(l,(e*6+t)*3)}}let u=new ie;u.setAttribute(`position`,new Fe(c,3)),u.setAttribute(`outputDirection`,new Fe(l,3)),n.push(new H(u,null)),r>xt&&r--}return{lodMeshes:n,sizeLods:t}}function Ft(e,n,r){let i=new t(e,n,r);return i.texture.mapping=306,i.texture.name=`PMREM.cubeUv`,i.scissorTest=!0,i}function It(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Lt(e,t,n){return new k({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:wt,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Vt(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Rt(e,t,n){return new k({name:`SphericalGaussianBlur`,defines:{SAMPLES:Ct,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Vt(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function zt(){return new k({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Vt(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Bt(){return new k({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vt(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vt(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ht=class extends t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new We(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oe(5,5,5),i=new k({name:`CubemapFromEquirect`,uniforms:U(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=M),new ne(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Ut(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Ht(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Nt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Nt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Wt(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&se(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Gt(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?T:v)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Kt(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function qt(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ve(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Jt(e,t,n){let r=new WeakMap,i=new te;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==u){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new E(g,m,h,u);_.type=d,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new P(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:a}}function Yt(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Xt={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Zt(e,n,r,a,o,s){let c=new t(n,r,{type:e,depthBuffer:o,stencilBuffer:s,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,d=new ie;d.setAttribute(`position`,new x([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new x([0,2,0,0,2,0],2));let f=new xe({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new H(d,f),m=new He(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],S=!1;this.setSize=function(e,t){c.setSize(e,t),l!==null&&l.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let n=c.width,r=c.height;b.length>0&&l===null&&(l=new t(n,r,{type:i,depthBuffer:!1,stencilBuffer:!1}),u=new t(n,r,{type:i,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<b.length;e++){let t=b[e];t.setSize&&t.setSize(n,r)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(c.width!==e||c.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(c),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=c,r=l;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===l?u:l))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},he.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Xt[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var Qt=new S,$t=new c(1,1),en=new E,tn=new Ue,nn=new We,rn=[],an=[],on=new Float32Array(16),sn=new Float32Array(9),cn=new Float32Array(4);function ln(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rn[i];if(a===void 0&&(a=new Float32Array(i),rn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function un(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function dn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fn(e,t){let n=an[t];n===void 0&&(n=new Int32Array(t),an[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function pn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2fv(this.addr,t),dn(n,t)}}function hn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(un(n,t))return;e.uniform3fv(this.addr,t),dn(n,t)}}function gn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4fv(this.addr,t),dn(n,t)}}function _n(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(un(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dn(n,t)}else{if(un(n,r))return;cn.set(r),e.uniformMatrix2fv(this.addr,!1,cn),dn(n,r)}}function vn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(un(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dn(n,t)}else{if(un(n,r))return;sn.set(r),e.uniformMatrix3fv(this.addr,!1,sn),dn(n,r)}}function yn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(un(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dn(n,t)}else{if(un(n,r))return;on.set(r),e.uniformMatrix4fv(this.addr,!1,on),dn(n,r)}}function bn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2iv(this.addr,t),dn(n,t)}}function Sn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3iv(this.addr,t),dn(n,t)}}function Cn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4iv(this.addr,t),dn(n,t)}}function wn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Tn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2uiv(this.addr,t),dn(n,t)}}function En(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3uiv(this.addr,t),dn(n,t)}}function Dn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4uiv(this.addr,t),dn(n,t)}}function On(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?($t.compareFunction=n.isReversedDepthBuffer()?518:515,a=$t):a=Qt,n.setTexture2D(t||a,i)}function kn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||tn,i)}function An(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||nn,i)}function jn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||en,i)}function Mn(e){switch(e){case 5126:return pn;case 35664:return mn;case 35665:return hn;case 35666:return gn;case 35674:return _n;case 35675:return vn;case 35676:return yn;case 5124:case 35670:return bn;case 35667:case 35671:return xn;case 35668:case 35672:return Sn;case 35669:case 35673:return Cn;case 5125:return wn;case 36294:return Tn;case 36295:return En;case 36296:return Dn;case 35678:case 36198:case 36298:case 36306:case 35682:return On;case 35679:case 36299:case 36307:return kn;case 35680:case 36300:case 36308:case 36293:return An;case 36289:case 36303:case 36311:case 36292:return jn}}function Nn(e,t){e.uniform1fv(this.addr,t)}function Pn(e,t){let n=ln(t,this.size,2);e.uniform2fv(this.addr,n)}function Fn(e,t){let n=ln(t,this.size,3);e.uniform3fv(this.addr,n)}function In(e,t){let n=ln(t,this.size,4);e.uniform4fv(this.addr,n)}function Ln(e,t){let n=ln(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Rn(e,t){let n=ln(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function zn(e,t){let n=ln(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Bn(e,t){e.uniform1iv(this.addr,t)}function Vn(e,t){e.uniform2iv(this.addr,t)}function Hn(e,t){e.uniform3iv(this.addr,t)}function Un(e,t){e.uniform4iv(this.addr,t)}function Wn(e,t){e.uniform1uiv(this.addr,t)}function Gn(e,t){e.uniform2uiv(this.addr,t)}function Kn(e,t){e.uniform3uiv(this.addr,t)}function qn(e,t){e.uniform4uiv(this.addr,t)}function Jn(e,t,n){let r=this.cache,i=t.length,a=fn(n,i);un(r,a)||(e.uniform1iv(this.addr,a),dn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?$t:Qt;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Yn(e,t,n){let r=this.cache,i=t.length,a=fn(n,i);un(r,a)||(e.uniform1iv(this.addr,a),dn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||tn,a[e])}function Xn(e,t,n){let r=this.cache,i=t.length,a=fn(n,i);un(r,a)||(e.uniform1iv(this.addr,a),dn(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||nn,a[e])}function Zn(e,t,n){let r=this.cache,i=t.length,a=fn(n,i);un(r,a)||(e.uniform1iv(this.addr,a),dn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||en,a[e])}function Qn(e){switch(e){case 5126:return Nn;case 35664:return Pn;case 35665:return Fn;case 35666:return In;case 35674:return Ln;case 35675:return Rn;case 35676:return zn;case 5124:case 35670:return Bn;case 35667:case 35671:return Vn;case 35668:case 35672:return Hn;case 35669:case 35673:return Un;case 5125:return Wn;case 36294:return Gn;case 36295:return Kn;case 36296:return qn;case 35678:case 36198:case 36298:case 36306:case 35682:return Jn;case 35679:case 36299:case 36307:return Yn;case 35680:case 36300:case 36308:case 36293:return Xn;case 36289:case 36303:case 36311:case 36292:return Zn}}var $n=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mn(t.type)}},er=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qn(t.type)}},tr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},nr=/(\w+)(\])?(\[|\.)?/g;function rr(e,t){e.seq.push(t),e.map[t.id]=t}function ir(e,t,n){let r=e.name,i=r.length;for(nr.lastIndex=0;;){let a=nr.exec(r),o=nr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){rr(n,l===void 0?new $n(s,e,t):new er(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new tr(s),rr(n,e)),n=e}}}var ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ir(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function or(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sr=37297,cr=0;function lr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ur=new B;function dr(e){he._getMatrix(ur,he.workingColorSpace,e);let t=`mat3( ${ur.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(e)){case ue:return[t,`LinearTransferOETF`];case s:return[t,`sRGBTransferOETF`];default:return Be(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function fr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+lr(e.getShaderSource(t),r)}return i}function pr(e,t){let n=dr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var mr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function hr(e,t){let n=mr[t];return n===void 0?(Be(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var gr=new N;function _r(){return he.getLuminanceCoefficients(gr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${gr.x.toFixed(4)}, ${gr.y.toFixed(4)}, ${gr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function vr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(xr).join(`
`)}function yr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function br(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function xr(e){return e!==``}function Sr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tr(e){return e.replace(wr,Dr)}var Er=new Map;function Dr(e,t){let n=q[t];if(n===void 0){let e=Er.get(t);if(e!==void 0)n=q[e],Be(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Tr(n)}var Or=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kr(e){return e.replace(Or,Ar)}function Ar(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function jr(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Mr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Nr(e){return Mr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Pr={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Fr(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Pr[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Ir={302:`ENVMAP_MODE_REFRACTION`};function Lr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ir[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Rr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function zr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Rr[e.combine]||`ENVMAP_BLENDING_NONE`}function Br(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Vr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Nr(n),l=Fr(n),u=Lr(n),d=zr(n),f=Br(n),p=vr(n),m=yr(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(xr).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(xr).join(`
`),_.length>0&&(_+=`
`)):(g=[jr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(xr).join(`
`),_=[jr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:hr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,pr(`linearToOutputTexel`,n.outputColorSpace),_r(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(xr).join(`
`)),o=Tr(o),o=Sr(o,n),o=Cr(o,n),s=Tr(s),s=Sr(s,n),s=Cr(s,n),o=kr(o),s=kr(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=or(i,i.VERTEX_SHADER,y),S=or(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=fr(i,x,`vertex`),n=fr(i,S,`fragment`);ve(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Be(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new ar(i,h),T=br(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,sr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cr++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Hr=0,Ur=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wr(e),t.set(e,n)),n}},Wr=class{constructor(e){this.id=Hr++,this.code=e,this.usedTimes=0}};function Gr(e){return e===1030||e===37490||e===36285}function Kr(e,t,n,r,i,o){let s=new Me,c=new Ur,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p=r.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(i,a,s,u,d,g){let _=u.fog,v=d.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=m[i.type];i.precision!==null&&(p=r.getMaxPrecision(i.precision),p!==i.precision&&Be(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,p,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=ft[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=c.getVertexShaderStage(i),t=c.getFragmentShaderStage(i);c.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=d.isInstancedMesh===!0,P=d.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,F=!!i.aoMap,I=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,R=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,z=i.transmission>0,pe=se&&!!i.anisotropyMap,me=ce&&!!i.clearcoatMap,ge=ce&&!!i.clearcoatNormalMap,_e=ce&&!!i.clearcoatRoughnessMap,ve=de&&!!i.iridescenceMap,B=de&&!!i.iridescenceThicknessMap,ye=fe&&!!i.sheenColorMap,be=fe&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,V=z&&!!i.transmissionMap,we=z&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,De=i.alphaTest>0,Oe=!!i.alphaHash,ke=!!i.extensions,H=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(H=e.toneMapping);let Ae={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:p,batching:P,batchingColor:P&&d._colorsTexture!==null,instancing:N,instancingColor:N&&d.instanceColor!==null,instancingMorph:N&&d.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapCubeUVHeight:S,aoMap:F,lightMap:I,bumpMap:re,normalMap:L,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&Gr(i.normalMap.format),metalnessMap:R,roughnessMap:oe,anisotropy:se,anisotropyMap:pe,clearcoat:ce,clearcoatMap:me,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ve,iridescenceThicknessMap:B,sheen:fe,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:z,transmissionMap:V,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Oe,combine:i.combine,mapUv:ee&&h(i.map.channel),aoMapUv:F&&h(i.aoMap.channel),lightMapUv:I&&h(i.lightMap.channel),bumpMapUv:re&&h(i.bumpMap.channel),normalMapUv:L&&h(i.normalMap.channel),displacementMapUv:ie&&h(i.displacementMap.channel),emissiveMapUv:ae&&h(i.emissiveMap.channel),metalnessMapUv:R&&h(i.metalnessMap.channel),roughnessMapUv:oe&&h(i.roughnessMap.channel),anisotropyMapUv:pe&&h(i.anisotropyMap.channel),clearcoatMapUv:me&&h(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&h(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&h(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&h(i.iridescenceMap.channel),iridescenceThicknessMapUv:B&&h(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&h(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&h(i.sheenRoughnessMap.channel),specularMapUv:xe&&h(i.specularMap.channel),specularColorMapUv:Se&&h(i.specularColorMap.channel),specularIntensityMapUv:Ce&&h(i.specularIntensityMap.channel),transmissionMapUv:V&&h(i.transmissionMap.channel),thicknessMapUv:we&&h(i.thicknessMap.channel),alphaMapUv:Ee&&h(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!v.attributes.uv&&(ee||Ee),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:a.sun.length,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numSunLightShadows:a.sunShadowMap.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbes:a.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&s.length>0,shadowMapType:e.shadowMap.type,toneMapping:H,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&he.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&he.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ke&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=ft[t];n=a.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r=d.get(n);return r===void 0?(r=new Vr(e,n,t,i),u.push(r),d.set(n,r)):++r.usedTimes,r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function qr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Jr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xr(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Jr),r.length>1&&r.sort(t||Yr),i.length>1&&i.sort(t||Yr)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Zr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Xr,e.set(t,[i])):n>=r.length?(i=new Xr,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Qr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new N,color:new V};break;case`SpotLight`:n={position:new N,direction:new N,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new N,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new N,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new N,halfWidth:new N,halfHeight:new N}}return e[t.id]=n,n}}}function $r(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ei=0;function ti(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ni(e){let t=new Qr,n=$r(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new N);let i=new N,a=new I,o=new I;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ti);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ei++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ri(e){let t=new ni(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function ii(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ri(e),t.set(n,[a])):r>=i.length?(a=new ri(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ai=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oi=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,si=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ci=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],li=new I,ui=new N,di=new N;function fi(e,n,r){let a=new _,o=new P,s=new P,l=new te,u=new oe,f=new Ce,m={},h=r.maxTextureSize,g={0:1,1:0,2:2},v=new k({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:ai,fragmentShader:oi}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let b=new ie;b.setAttribute(`position`,new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new H(b,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(n,r,u){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||n.length===0)return;this.type===2&&(Be(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let f=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=C!==this.type;v&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let f=0,m=n.length;f<m;f++){let m=n[f],g=m.shadow;if(g===void 0){Be(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;o.copy(g.mapSize);let y=g.getFrameExtents();o.multiply(y),s.copy(g.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/y.x),o.x=s.x*y.x,g.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/y.y),o.y=s.y*y.y,g.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(g.camera._reversedDepth=b,g.map===null||v===!0){if(g.map!==null&&(g.map.depthTexture!==null&&(g.map.depthTexture.dispose(),g.map.depthTexture=null),g.map.dispose()),this.type===3){if(m.isPointLight){Be(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}g.map=new t(o.x,o.y,{format:Ie,type:i,minFilter:M,magFilter:M,generateMipmaps:!1}),g.map.texture.name=m.name+`.shadowMap`,g.map.depthTexture=new c(o.x,o.y,d),g.map.depthTexture.name=m.name+`.shadowMapDepth`,g.map.depthTexture.format=O,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=Te,g.map.depthTexture.magFilter=Te}else m.isPointLight?(g.map=new Ht(o.x),g.map.depthTexture=new Ve(o.x,p)):(g.map=new t(o.x,o.y),g.map.depthTexture=new c(o.x,o.y,p)),g.map.depthTexture.name=m.name+`.shadowMap`,g.map.depthTexture.format=O,this.type===1?(g.map.depthTexture.compareFunction=b?518:515,g.map.depthTexture.minFilter=M,g.map.depthTexture.magFilter=M):(g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=Te,g.map.depthTexture.magFilter=Te);g.camera.updateProjectionMatrix()}g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==o.x||g.map.height!==o.y)&&g.map.setSize(o.x,o.y);let x=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();m.isPointLight!==!0&&g.updateMatrices(m,u);for(let t=0;t<x;t++){let n=g.getCamera(t);if(m.isPointLight){let e=g.camera,n=g.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ui.setFromMatrixPosition(m.matrixWorld),e.position.copy(ui),di.copy(e.position),di.add(si[t]),e.up.copy(ci[t]),e.lookAt(di),e.updateMatrixWorld(),n.makeTranslation(-ui.x,-ui.y,-ui.z),li.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g._frustum.setFromProjectionMatrix(li,e.coordinateSystem,e.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)e.setRenderTarget(g.map,t),e.clear();else{t===0&&(e.setRenderTarget(g.map),e.clear());let n=g.getViewport(t);l.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(l)}a=g.getFrustum(t),E(r,u,n,m,this.type)}g.isPointLightShadow!==!0&&this.type===3&&w(g,u),g.needsUpdate=!1}C=this.type,S.needsUpdate=!1,e.setRenderTarget(f,m,g)};function w(r,a){let s=n.update(x);v.defines.VSM_SAMPLES!==r.blurSamples&&(v.defines.VSM_SAMPLES=r.blurSamples,y.defines.VSM_SAMPLES=r.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),r.mapPass===null?r.mapPass=new t(o.x,o.y,{format:Ie,type:i}):(r.mapPass.width!==r.map.width||r.mapPass.height!==r.map.height)&&r.mapPass.setSize(r.map.width,r.map.height),v.uniforms.shadow_pass.value=r.map.depthTexture,v.uniforms.resolution.value.set(r.map.width,r.map.height),v.uniforms.radius.value=r.radius,e.setRenderTarget(r.mapPass),e.clear(),e.renderBufferDirect(a,null,s,v,x,null),y.uniforms.shadow_pass.value=r.mapPass.texture,y.uniforms.resolution.value.set(r.map.width,r.map.height),y.uniforms.radius.value=r.radius,e.setRenderTarget(r.map),e.clear(),e.renderBufferDirect(a,null,s,y,x,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?f:u,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(t,r,i,o,s){if(t.visible===!1)return;if(t.layers.test(r.layers)&&(t.isMesh||t.isLine||t.isPoints)&&(t.castShadow||t.receiveShadow&&s===3)&&(!t.frustumCulled||t.intersectsFrustum(a))){t.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,t.matrixWorld);let a=n.update(t),c=t.material;if(Array.isArray(c)){let n=a.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=c[u.materialIndex];if(d&&d.visible){let n=T(t,d,o,s);t.onBeforeShadow(e,t,r,i,a,n,u),e.renderBufferDirect(i,null,a,n,t,u),t.onAfterShadow(e,t,r,i,a,n,u)}}}else if(c.visible){let n=T(t,c,o,s);t.onBeforeShadow(e,t,r,i,a,n,null),e.renderBufferDirect(i,null,a,n,t,null),t.onAfterShadow(e,t,r,i,a,n,null)}}let c=t.children;for(let e=0,t=c.length;e<t;e++)E(c[e],r,i,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pi(e,t){function n(){let t=!1,n=new te,r=null,i=new te(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let ne=null,F={},I=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),L=new te().fromArray(I),ie=new te().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),oe(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),oe(e.CULL_FACE),z(0);function oe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function z(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(oe(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ve(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ve(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ve(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ve(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?z(0):z(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),B(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(N&&e.lineWidth(t),k=t)}function B(t,n,r){t?(oe(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ye(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),ne!==t&&(e.activeTexture(t),ne=t)}function xe(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+M-1:ne);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)}function Se(){let t=F[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){ve(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){ve(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){ve(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){ve(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ve(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ve(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){ve(`WebGLState:`,e)}}function H(){try{e.texStorage3D(...arguments)}catch(e){ve(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){ve(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){ve(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))}function Fe(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Le(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,F={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,L.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:oe,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:z,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:B,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:Ae,texImage3D:je,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:ke,texStorage3D:H,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Pe,viewport:Fe,reset:Re}}function mi(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new P,d=new WeakMap,f=new Set,p,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function g(e,t){return h?new OffscreenCanvas(e,t):Pe(`canvas`)}function _(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=g(n,a));let o=t?g(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Be(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Be(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function v(e){return e.generateMipmaps}function y(t){e.generateMipmap(t)}function b(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Be(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Be(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ue:he.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function S(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Be(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return v(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=e.target;t.removeEventListener(`dispose`,T),D(t),t.isVideoTexture&&d.delete(t),t.isHTMLTexture&&f.delete(t)}function E(e){let t=e.target;t.removeEventListener(`dispose`,E),k(t)}function D(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&O(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function O(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function k(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let A=0;function j(){A=0}function N(){return A}function te(e){A=e}function ne(){let e=A;return e>=i.maxTextures&&Be(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),A+=1,e}function I(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&H(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Be(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Be(`WebGLRenderer: Texture marked for update but image is incomplete`);else{z(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function ie(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let R={[ge]:e.REPEAT,[Ae]:e.CLAMP_TO_EDGE,[je]:e.MIRRORED_REPEAT},oe={[Te]:e.NEAREST,[me]:e.NEAREST_MIPMAP_NEAREST,[_e]:e.NEAREST_MIPMAP_LINEAR,[M]:e.LINEAR,[C]:e.LINEAR_MIPMAP_NEAREST,[ee]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Be(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,R[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,R[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,R[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,T));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=I(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&O(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function z(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let u=le(t,o),d=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let p=r.get(d);if(d.version!==p.__version||u===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=he.getPrimaries(he.workingColorSpace),r=o.colorSpace===``?null:he.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=_(o.image,!1,i.maxTextureSize);t=Me(o,t);let r=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=x(o.internalFormat,r,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,b=o.mipmaps,C=o.isVideoTexture!==!0,T=p.__version===void 0||u===!0,E=d.dataReady,D=w(o,t);if(o.isDepthTexture)h=S(o.format===l,o.type),T&&(C?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(o.isDataTexture){if(b.length>0){C&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,b[0].width,b[0].height);for(let t=0,i=b.length;t<i;t++)g=b[t],C?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);o.generateMipmaps=!1}else C?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height),E&&fe(o,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,b[0].width,b[0].height,t.depth);for(let i=0,a=b.length;i<a;i++)if(g=b[i],o.format!==1023){if(r!==null){if(C){if(E){if(o.layerUpdates.size>0){let t=F(g.width,g.height,o.format,o.type);for(let a of o.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else Be(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{C&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,b[0].width,b[0].height);for(let t=0,i=b.length;t<i;t++)g=b[t],o.format===1023?C?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?Be(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(C){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,t.width,t.height,t.depth),E){if(o.layerUpdates.size>0){let i=F(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(o.isData3DTexture)C?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,t.width,t.height,t.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(o.isFramebufferTexture){if(T){if(C)n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<D;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(b.length>0){if(C&&T){let t=Ne(b[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,i=b.length;t<i;t++)g=b[t],C?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);o.generateMipmaps=!1}else if(C){if(T){let r=Ne(t);n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);v(o)&&y(c),p.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=he.getPrimaries(he.workingColorSpace),r=o.colorSpace===``?null:he.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=_(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),b=a.convert(o.type),S=x(o.internalFormat,g,b,o.normalized,o.colorSpace),C=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=w(o,h);ce(e.TEXTURE_CUBE_MAP,o);let O;if(f){C&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,S,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,b,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,g,b,i.data):g===null?Be(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,C&&T){O.length>0&&D++;let t=Ne(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,S,t.width,t.height)}for(let t=0;t<6;t++)if(p){C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,b,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,m[t].width,m[t].height,0,g,b,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,b,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,i.width,i.height,0,g,b,i.data)}}else{C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,b,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,g,b,m[t]);for(let r=0;r<O.length;r++){let i=O[r];C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,b,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,g,b,i.image[t])}}}v(o)&&y(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function B(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=x(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=S(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=x(o.internalFormat,c,l,o.normalized,o.colorSpace);ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,T)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else re(i.depthTexture,0);let u=l.__webglTexture,d=Oe(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,i){let a=r.get(t);n!==void 0&&B(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)}function Ce(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,E);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ke(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=x(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)B(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);v(i)&&y(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),B(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),v(a)&&y(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else B(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);v(i)&&y(r),n.unbindTexture()}t.depthBuffer&&xe(t)}function V(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(v(a)){let t=b(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),y(t),n.unbindTexture()}}}let we=[],Ee=[];function De(t){if(t.samples>0){if(ke(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(we.length=0,Ee.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(we.push(l),Ee.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ee)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Oe(e){return Math.min(i.maxSamples,e.samples)}function ke(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function H(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(he.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Be(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ve(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=ne,this.resetTextureUnits=j,this.getTextureUnits=N,this.setTextureUnits=te,this.setTexture2D=re,this.setTexture2DArray=L,this.setTexture3D=ie,this.setTextureCube=ae,this.rebindTextures=Se,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=B,this.useMultisampledRTT=ke,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function hi(e,t){function n(n,r=``){let i,a=he.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var gi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_i=`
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

}`,vi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new y(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new k({vertexShader:gi,fragmentShader:_i,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new G(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yi=class extends ye{constructor(e,n){super();let i=this,a=null,o=1,s=null,d=`local-floor`,f=1,m=null,h=null,g=null,_=null,v=null,b=null,x=typeof XRWebGLBinding<`u`,S=new vi,C={},w=n.getContextAttributes(),T=null,E=null,D=[],k=[],M=new P,ee=null,ne=null,F=new Ge;F.viewport=new te;let I=new Ge;I.viewport=new te;let re=[F,I],L=new Ee,ie=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=D[e];return t===void 0&&(t=new le,D[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=D[e];return t===void 0&&(t=new le,D[e]=t),t.getGripSpace()},this.getHand=function(e){let t=D[e];return t===void 0&&(t=new le,D[e]=t),t.getHandSpace()};function R(e){let t=k.indexOf(e.inputSource);if(t===-1)return;let n=D[t];n!==void 0&&(n.update(e.inputSource,e.frame,m||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){a.removeEventListener(`select`,R),a.removeEventListener(`selectstart`,R),a.removeEventListener(`selectend`,R),a.removeEventListener(`squeeze`,R),a.removeEventListener(`squeezestart`,R),a.removeEventListener(`squeezeend`,R),a.removeEventListener(`end`,oe),a.removeEventListener(`inputsourceschange`,se);for(let e=0;e<D.length;e++){let t=k[e];t!==null&&(k[e]=null,D[e].disconnect(t))}ie=null,ae=null,S.reset();for(let e in C)delete C[e];if(e.setRenderTarget(T),v=null,_=null,g=null,a=null,E=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(ee),e.setSize(M.width,M.height,!1),ne!==null){let e=ne.camera;e.fov=ne.fov,e.zoom=ne.zoom,e.updateProjectionMatrix(),ne=null}i.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,i.isPresenting===!0&&Be(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){d=e,i.isPresenting===!0&&Be(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return m||s},this.setReferenceSpace=function(e){m=e},this.getBaseLayer=function(){return _===null?v:_},this.getBinding=function(){return g===null&&x&&(g=new XRWebGLBinding(a,n)),g},this.getFrame=function(){return b},this.getSession=function(){return a},this.setSession=async function(u){if(a=u,a!==null){if(T=e.getRenderTarget(),a.addEventListener(`select`,R),a.addEventListener(`selectstart`,R),a.addEventListener(`selectend`,R),a.addEventListener(`squeeze`,R),a.addEventListener(`squeezestart`,R),a.addEventListener(`squeezeend`,R),a.addEventListener(`end`,oe),a.addEventListener(`inputsourceschange`,se),w.xrCompatible!==!0&&await n.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(M),x&&`createProjectionLayer`in XRWebGLBinding.prototype){let i=null,s=null,u=null;w.depth&&(u=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,i=w.stencil?l:O,s=w.stencil?A:p);let d={colorFormat:n.RGBA8,depthFormat:u,scaleFactor:o};g=this.getBinding(),_=g.createProjectionLayer(d),a.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),E=new t(_.textureWidth,_.textureHeight,{format:r,type:j,depthTexture:new c(_.textureWidth,_.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,i),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{let i={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};v=new XRWebGLLayer(a,n,i),a.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),E=new t(v.framebufferWidth,v.framebufferHeight,{format:r,type:j,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(f),m=null,s=await a.requestReferenceSpace(d),he.setContext(a),he.start(),i.isPresenting=!0,i.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=k.indexOf(n);r>=0&&(k[r]=null,D[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=k.indexOf(n);if(r===-1){for(let e=0;e<D.length;e++)if(e>=k.length){k.push(n),r=e;break}else if(k[e]===null){k[e]=n,r=e;break}if(r===-1)break}let i=D[r];i&&i.connect(n)}}let ce=new N,ue=new N;function de(e,t,n){ce.setFromMatrixPosition(t.matrixWorld),ue.setFromMatrixPosition(n.matrixWorld);let r=ce.distanceTo(ue),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function fe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(a===null)return;let t=e.near,n=e.far;S.texture!==null&&(S.depthNear>0&&(t=S.depthNear),S.depthFar>0&&(n=S.depthFar)),L.near=I.near=F.near=t,L.far=I.far=F.far=n,(ie!==L.near||ae!==L.far)&&(a.updateRenderState({depthNear:L.near,depthFar:L.far}),ie=L.near,ae=L.far),L.layers.mask=e.layers.mask|6,F.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let r=e.parent,i=L.cameras;fe(L,r);for(let e=0;e<i.length;e++)fe(i[e],r);i.length===2?de(L,F,I):L.projectionMatrix.copy(F.projectionMatrix),ne===null&&e.isPerspectiveCamera&&(ne={camera:e,fov:e.fov,zoom:e.zoom}),z(e,L,r)};function z(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=u*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(_!==null||v!==null)return f},this.setFoveation=function(e){f=e,_!==null&&(_.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(L)},this.getCameraTexture=function(e){return C[e]};let pe=null;function me(t,n){if(h=n.getViewerPose(m||s),b=n,h!==null){let t=h.views;v!==null&&(e.setRenderTargetFramebuffer(E,v.framebuffer),e.setRenderTarget(E));let n=!1;t.length!==L.cameras.length&&(L.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(v!==null)a=v.getViewport(i);else{let t=g.getViewSubImage(_,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(E,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(E))}let o=re[r];o===void 0&&(o=new Ge,o.layers.enable(r),o.viewport=new te,re[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(L.matrix.copy(o.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),n===!0&&L.cameras.push(o)}let r=a.enabledFeatures;if(r&&r.includes(`depth-sensing`)&&a.depthUsage==`gpu-optimized`&&x){g=i.getBinding();let e=g.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&S.init(e,a.renderState)}if(r&&r.includes(`camera-access`)&&x){e.state.unbindTexture(),g=i.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=C[n];e||(e=new y,C[n]=e);let t=g.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<D.length;e++){let t=k[e],r=D[e];t!==null&&r!==void 0&&r.update(t,n,m||s)}pe&&pe(t,n),n.detectedPlanes&&i.dispatchEvent({type:`planesdetected`,data:n}),b=null}let he=new ut;he.setAnimationLoop(me),this.setAnimationLoop=function(e){pe=e},this.dispose=function(){}}},bi=new I,xi=new B;xi.set(-1,0,0,0,1,0,0,0,1);function Si(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ke(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(bi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(xi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ci(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return ve(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?Be(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):Be(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var wi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function Ei(){return Ti===null&&(Ti=new o(wi,16,16,Ie,i),Ti.name=`DFG_LUT`,Ti.minFilter=M,Ti.magFilter=M,Ti.wrapS=Ae,Ti.wrapT=Ae,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Di=class{constructor(e={}){let{canvas:n=De(),context:r=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:v=j}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);y=r.getContextAttributes().alpha}else y=s;let b=v,x=new Set([be,ae,we]),S=new Set([j,p,h,A,g,Ne]),C=new Uint32Array(4),T=new Int32Array(4),E=new N,O=null,k=null,M=[],P=[],ne=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,L=null,ie=null,R=null,oe=null;this._outputColorSpace=D;let se=0,ce=0,le=null,ue=-1,de=null,fe=new te,z=new te,pe=null,me=new V(0),ge=0,_e=n.width,B=n.height,ye=1,xe=null,Ce=null,Te=new te(0,0,_e,B),Ee=new te(0,0,_e,B),Oe=!1,ke=new _,H=!1,Ae=!1,je=new I,Me=new N,Pe=new te,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Re(){return le===null?ye:1}let U=r;function ze(e,t){return n.getContext(e,t)}let Ve,He,W,Ue,G,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st;try{let e={alpha:!0,depth:a,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r186`),n.addEventListener(`webglcontextlost`,K,!1),n.addEventListener(`webglcontextrestored`,q,!1),n.addEventListener(`webglcontextcreationerror`,J,!1),U===null){let t=`webgl2`;if(U=ze(t,e),U===null)throw ze(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw n.removeEventListener(`webglcontextlost`,K,!1),n.removeEventListener(`webglcontextrestored`,q,!1),n.removeEventListener(`webglcontextcreationerror`,J,!1),ve(`WebGLRenderer: `+e.message),e}function ct(){Ve=new Wt(U),Ve.init(),at=new hi(U,Ve),He=new yt(U,Ve,e,at),W=new pi(U,Ve),He.reversedDepthBuffer&&m&&W.buffers.depth.setReversed(!0),ie=U.createFramebuffer(),R=U.createFramebuffer(),oe=U.createFramebuffer(),Ue=new qt(U),G=new qr,We=new mi(U,Ve,W,G,He,at,Ue),Ge=new Ut(F),Ke=new dt(U),ot=new _t(U,Ke),qe=new Gt(U,Ke,Ue,ot),Je=new Yt(U,qe,Ke,ot,Ue),nt=new Jt(U,He,We),$e=new bt(G),Ye=new Kr(F,Ge,Ve,He,ot,$e),Xe=new Si(F,G),Ze=new Zr,Qe=new ii(Ve),tt=new gt(F,Ge,W,Je,y,l),et=new fi(F,Je,He),st=new Ci(U,Ue,He,W),rt=new vt(U,Ve,Ue),it=new Kt(U,Ve,Ue),Ue.programs=Ye.programs,F.capabilities=He,F.extensions=Ve,F.properties=G,F.renderLists=Ze,F.shadowMap=et,F.state=W,F.info=Ue}b!==1009&&(ne=new Zt(b,n.width,n.height,c,a,o));let lt=new yi(F,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=Ve.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ve.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,B,!1))},this.getSize=function(e){return e.set(_e,B)},this.setSize=function(e,t,r=!0){lt.isPresenting?Be(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,B=t,n.width=Math.floor(e*ye),n.height=Math.floor(t*ye),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),ne!==null&&ne.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,B*ye).floor()},this.setDrawingBufferSize=function(e,t,r){_e=e,B=t,ye=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(b===1009)ve(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Be(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),W.viewport(fe.copy(Te).multiplyScalar(ye).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),W.scissor(z.copy(Ee).multiplyScalar(ye).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(e){W.setScissorTest(Oe=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=x.has(t)}if(e){let e=le.texture.type,t=S.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,U.clearBufferuiv(U.COLOR,0,C)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,U.clearBufferiv(U.COLOR,0,T))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,K,!1),n.removeEventListener(`webglcontextrestored`,q,!1),n.removeEventListener(`webglcontextcreationerror`,J,!1),tt.dispose(),Ze.dispose(),Qe.dispose(),G.dispose(),Ge.dispose(),Je.dispose(),ot.dispose(),st.dispose(),Ye.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,Ct),lt.removeEventListener(`sessionend`,wt),Tt.stop()};function K(e){e.preventDefault(),Le(`WebGLRenderer: Context Lost.`),re=!0}function q(){Le(`WebGLRenderer: Context Restored.`),re=!1;let e=Ue.autoReset,t=et.enabled,n=et.autoUpdate,r=et.needsUpdate,i=et.type;ct(),Ue.autoReset=e,et.enabled=t,et.autoUpdate=n,et.needsUpdate=r,et.type=i}function J(e){ve(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),G.remove(e)}function mt(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){Ye.releaseProgram(e)}),e.isShaderMaterial&&Ye.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Fe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=qe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=Ke.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*Re()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*Re()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(Ve.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ke.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),H===!0&&$e.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),k=Qe.get(n),k.init(t),P.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),L!==null&&L.updateLights(k.state.lightsArray),Ae=this.localClippingEnabled,H=$e.init(this.clippingPlanes,Ae),H===!0&&$e.setGlobalState(this.clippingPlanes,t),L!==null&&et.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),k=P.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ve.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(e){xt&&xt(e)}function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new ut;Tt.setAnimationLoop(St),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){xt=e,lt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},lt.addEventListener(`sessionstart`,Ct),lt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ve(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;L!==null&&L.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=ne!==null&&(le===null||n)&&ne.begin(F,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,le),k=Qe.get(e,P.length),k.init(t),k.state.textureUnits=We.getTextureUnits(),P.push(k),je.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ke.setFromProjectionMatrix(je,w,t.reversedDepth),Ae=this.localClippingEnabled,H=$e.init(this.clippingPlanes,Ae),O=Ze.get(e,M.length),O.init(),M.push(O),lt.enabled===!0&&lt.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,F.sortObjects)}Et(e,t,0,F.sortObjects),O.finish(),L!==null&&L.updateLights(k.state.lightsArray),F.sortObjects===!0&&O.sort(xe,Ce),Ie=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ie&&tt.addToRenderList(O,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),H===!0&&$e.beginShadows();let i=k.state.shadowsArray;if(et.render(i,e,t),H===!0&&$e.endShadows(),(r&&ne.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ot(n,r,e,a)}Ie&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Dt(O,e,n,n.viewport)}}else r.length>0&&Ot(n,r,e,t),Ie&&tt.render(e),Dt(O,e,t)}le!==null&&ce===0&&(We.updateMultisampleRenderTarget(le),We.updateRenderTargetMipmap(le)),r&&ne.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),ot.resetDefaultState(),ue=-1,de=null,P.pop(),P.length>0?(k=P[P.length-1],We.setTextureUnits(k.state.textureUnits),H===!0&&$e.setGlobalState(F.clippingPlanes,k.state.camera)):k=null,M.pop(),O=M.length>0?M[M.length-1]:null,L!==null&&L.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)k.pushLightProbeGrid(e);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(ke)){r&&Pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(je);let i=Je.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Pe.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(ke))){let i=Je.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Pe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Pe.copy(e.boundingSphere.center)),Pe.applyMatrix4(e.matrixWorld).applyMatrix4(je)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Pe.z,s,t)}}else a.visible&&O.push(e,i,a,n,Pe.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function Dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),H===!0&&$e.setGlobalState(F.clippingPlanes,n),r&&W.viewport(fe.copy(r)),i.length>0&&kt(i,t,n),a.length>0&&kt(a,t,n),o.length>0&&kt(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Ot(e,n,r,a){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[a.id]===void 0){let e=Ve.has(`EXT_color_buffer_half_float`)||Ve.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[a.id]=new t(1,1,{generateMipmaps:!0,type:e?i:j,minFilter:ee,samples:Math.max(4,He.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let s=k.state.transmissionRenderTarget[a.id],c=a.viewport||fe;s.setSize(c.z*F.transmissionResolutionScale,c.w*F.transmissionResolutionScale);let l=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(s),F.getClearColor(me),ge=F.getClearAlpha(),ge<1&&F.setClearColor(16777215,.5),F.clear(),Ie&&tt.render(r);let f=F.toneMapping;F.toneMapping=0;let p=a.viewport;if(a.viewport!==void 0&&(a.viewport=void 0),k.setupLightsView(a),H===!0&&$e.setGlobalState(F.clippingPlanes,a),kt(e,r,a),We.updateMultisampleRenderTarget(s),We.updateRenderTargetMipmap(s),Ve.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let t=0,i=n.length;t<i;t++){let{object:i,geometry:o,material:s,group:c}=n[t];if(s.side===2&&i.layers.test(a.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,At(i,r,a,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(We.updateMultisampleRenderTarget(s),We.updateRenderTargetMipmap(s))}F.setRenderTarget(l,u,d),F.setClearColor(me,ge),p!==void 0&&(a.viewport=p),F.toneMapping=f}function kt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&At(o,t,n,s,l,c)}}function At(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function jt(e,t,n){t.isScene!==!0&&(t=Fe);let r=G.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ye.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ye.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ge.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=Ye.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,F),d=Ye.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=$e.uniform),Nt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=k.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ar.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];E.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(E))return n}return null}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=Fe),We.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?F.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:he.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ge.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),y=k.state.lights;if(H===!0&&(Ae===!0||e!==de)){let t=e===de&&r.id===ue;$e.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==$e.numPlanes||v.numIntersection!==$e.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=k.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=jt(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(W.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==ue&&(ue=r.id,C=!0),v.needsLights){let e=Pt(k.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||de!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(U,`projectionMatrix`,e.projectionMatrix),T.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(U,Me.setFromMatrixPosition(e.matrixWorld)),He.logarithmicDepthBuffer&&T.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(U,`sunShadowMap`,y.state.sunShadowMap,We),y.state.directionalShadowMap.length>0&&T.setValue(U,`directionalShadowMap`,y.state.directionalShadowMap,We),y.state.spotShadowMap.length>0&&T.setValue(U,`spotShadowMap`,y.state.spotShadowMap,We),y.state.pointShadowMap.length>0&&T.setValue(U,`pointShadowMap`,y.state.pointShadowMap,We)),i.isSkinnedMesh){T.setOptional(U,i,`bindMatrix`),T.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(U,`boneTexture`,e.boneTexture,We))}i.isBatchedMesh&&(T.setOptional(U,i,`batchingTexture`),T.setValue(U,`batchingTexture`,i._matricesTexture,We),T.setOptional(U,i,`batchingIdTexture`),T.setValue(U,`batchingIdTexture`,i._indirectTexture,We),T.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(U,`batchingColorTexture`,i._colorsTexture,We));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&nt.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=Ei()),C){if(T.setValue(U,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&It(E,w),a&&r.fog===!0&&Xe.refreshFogUniforms(E,a),Xe.refreshMaterialUniforms(E,r,ye,B,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}ar.upload(U,Mt(v),E,We)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ar.upload(U,Mt(v),E,We),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(U,`center`,i.center),T.setValue(U,`modelViewMatrix`,i.modelViewMatrix),T.setValue(U,`normalMatrix`,i.normalMatrix),T.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,x),st.bind(n,x)}}return x}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),z.copy(e.scissor),pe=e.scissorTest,W.viewport(fe),W.scissor(z),W.setScissorTest(pe),ue=-1;return}if(o.__webglFramebuffer===void 0)We.setupRenderTarget(e);else if(o.__hasExternalTextures)We.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);We.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&We.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),z.copy(e.scissor),pe=e.scissorTest}else fe.copy(Te).multiplyScalar(ye).floor(),z.copy(Ee).multiplyScalar(ye).floor(),pe=Oe;if(n!==0&&(r=ie),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(fe),W.scissor(z),W.setScissorTest(pe),i){let r=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Rt(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=He.textureFormatReadable(e.format),t.__typeReadable=He.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ve(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){W.bindFramebuffer(U.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){ve(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ve(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=le===null?null:G.get(le).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){W.bindFramebuffer(U.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let p=le===null?null:G.get(le).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,p);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Se(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(f),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;We.setTexture2D(e,0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(We.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(We.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(We.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,o,s,f,p,o,s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,R),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,o,s,f,p,o,s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&We.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?We.setTextureCube(e,0):e.isData3DTexture?We.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?We.setTexture2DArray(e,0):We.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,W.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return w}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=he._getDrawingBufferColorSpace(e),t.unpackColorSpace=he._getUnpackColorSpace()}},Oi=2500,ki={released:0,missed:0,misses:[]},Ai=e=>!!e&&typeof e.getContext==`function`&&typeof e.width==`number`,ji=new WeakMap,Mi=new WeakMap,Ni=new Set,Pi=null;function Fi(e,t){if(typeof document>`u`)return{width:e,height:t};let n=document.createElement(`canvas`);n.width=n.height=1;let r=n.getContext(`2d`);return r&&(r.fillStyle=`#8a8a88`,r.fillRect(0,0,1,1)),Object.defineProperty(n,"getContext",{value:void 0}),n}function Ii(e,t){return ji.set(e.source,t),zi(e),e}function Li(e){let t=e.source,n=t.data;if(Mi.has(t)||!Ai(n))return;let r=new WeakRef(n),i=n.width,a=n.height,o=null,s=null;Mi.set(t,{there:()=>s!==null||r.deref()!==void 0,sent:()=>{s=null}}),Object.defineProperty(t,"data",{configurable:!0,enumerable:!0,get:()=>{let e=s??r.deref();if(e)return e;let n=ji.get(t)?.();return Ai(n)?(r=new WeakRef(n),s=n,n):o??=Fi(i,a)},set(e){Mi.delete(t),delete t.needsUpdate,Object.defineProperty(t,"data",{value:e,writable:!0,configurable:!0,enumerable:!0})}}),Object.defineProperty(t,"needsUpdate",{configurable:!0,set(e){let n=e?r.deref():void 0;n&&(s=n,t.version++)}}),ki.released++}var Ri=e=>{Ni.delete(e.target),e.target.removeEventListener(`dispose`,Ri)};function zi(e){Ni.has(e)||(Ni.add(e),e.addEventListener(`dispose`,Ri)),Pi??=setTimeout(Bi,Oi)}function Bi(){Pi=null;let e=[...Ni];Ni.clear();for(let t of e)t.removeEventListener(`dispose`,Ri),Li(t)}function Vi(e){return ji.has(e.source)||(Mi.get(e.source)?.there()??!0)}function Hi(e){let t=Mi.get(e.source);t?(t.there()||(ki.missed++,ki.misses.length<40&&ki.misses.push(`${e.name||`a texture`} ${e.uuid.slice(0,8)}: ${(Error().stack??``).split(`
`).slice(3,5).join(` `).trim()}`)),t.sent()):Ai(e.source.data)&&zi(e)}var Ui=new WeakMap;Object.defineProperty(ze.prototype,"onUpdate",{configurable:!0,get(){let e=Ui.get(this);return e?t=>{e(t),Hi(t)}:Hi},set(e){e?Ui.set(this,e):Ui.delete(this)}});function Wi(e,t,n=()=>location.reload()){e.addEventListener(`webglcontextlost`,()=>{try{t()}catch{}}),e.addEventListener(`webglcontextrestored`,n)}var Gi={_comment:`Fictional brands only. Archetype drives price, margin and velocity in the catalog generator and the label look in W2. Palettes are [primary, secondary] hex.`,brands:[{id:`harvest_hollow`,name:`Harvest Hollow`,archetype:`national_value`,palette:[`#C8102E`,`#FFFFFF`]},{id:`goldcrest`,name:`Gildersby`,archetype:`national_value`,palette:[`#F2B705`,`#1F2A44`]},{id:`bluebarn`,name:`Blue Barn`,archetype:`national_value`,palette:[`#1E5AA8`,`#FFFFFF`]},{id:`pantry_pride`,name:`Larderby`,archetype:`national_value`,palette:[`#2E7D32`,`#FFF3C4`]},{id:`sunbury`,name:`Sunbury`,archetype:`national_value`,palette:[`#FF8A00`,`#3A2B1F`]},{id:`millstone`,name:`Millerby`,archetype:`national_value`,palette:[`#7A4E2D`,`#F7E7CE`]},{id:`redwagon`,name:`Wagonby`,archetype:`national_value`,palette:[`#B3001B`,`#FFD166`]},{id:`clearwater`,name:`Wexmoor`,archetype:`national_value`,palette:[`#0EA5E9`,`#FFFFFF`]},{id:`homestead`,name:`Hobbleton`,archetype:`national_value`,palette:[`#6B8E23`,`#FFF8E7`]},{id:`northfield`,name:`Northfield`,archetype:`national_value`,palette:[`#003366`,`#C0C0C0`]},{id:`kettle_and_crumb`,name:`Crumbledown`,archetype:`national_value`,palette:[`#8B4513`,`#FFE4B5`]},{id:`brightside`,name:`Brightwhistle`,archetype:`national_value`,palette:[`#FFD400`,`#0057B8`]},{id:`silverline`,name:`Silverline`,archetype:`national_value`,palette:[`#708090`,`#FFFFFF`]},{id:`cornerstone`,name:`Cornerstone`,archetype:`national_value`,palette:[`#4B5563`,`#F59E0B`]},{id:`oakridge`,name:`Oakridge Farms`,archetype:`national_value`,palette:[`#355E3B`,`#F5DEB3`]},{id:`maple_mesa`,name:`Maple Mesa`,archetype:`national_premium`,palette:[`#5B2333`,`#D4AF37`]},{id:`aurelia`,name:`Aurevanna`,archetype:`national_premium`,palette:[`#1B1B1B`,`#C9A227`]},{id:`velveteen`,name:`Velveteen`,archetype:`national_premium`,palette:[`#3F0D3F`,`#E8D5F0`]},{id:`stonebridge`,name:`Stonebridge Reserve`,archetype:`national_premium`,palette:[`#2F3E46`,`#CAD2C5`]},{id:`larkspur`,name:`Larkspur`,archetype:`national_premium`,palette:[`#6A5ACD`,`#FFF`]},{id:`copperleaf`,name:`Copperleaf`,archetype:`national_premium`,palette:[`#B87333`,`#1C1C1C`]},{id:`winterhill`,name:`Winterhill Creamery`,archetype:`national_premium`,palette:[`#0B3D91`,`#E6F0FF`]},{id:`ember_and_oak`,name:`Ember & Oak`,archetype:`national_premium`,palette:[`#7C2D12`,`#FDE68A`]},{id:`saltmarsh`,name:`Saltmarsh`,archetype:`national_premium`,palette:[`#0F766E`,`#ECFDF5`]},{id:`ninefold`,name:`Ninefold`,archetype:`national_premium`,palette:[`#111827`,`#F9FAFB`]},{id:`verdant`,name:`Verdigrove`,archetype:`natural`,palette:[`#2D6A4F`,`#F1FAEE`]},{id:`wildroot`,name:`Wildermoss`,archetype:`natural`,palette:[`#588157`,`#DAD7CD`]},{id:`true_meadow`,name:`True Meadow`,archetype:`natural`,palette:[`#80B918`,`#FFFFFF`]},{id:`little_fern`,name:`Little Fern`,archetype:`natural`,palette:[`#40916C`,`#FFF4E6`]},{id:`honest_acre`,name:`Honest Acre`,archetype:`natural`,palette:[`#9C6644`,`#FEFAE0`]},{id:`clover_and_co`,name:`Clover & Co.`,archetype:`natural`,palette:[`#52B788`,`#1B4332`]},{id:`riverstone`,name:`Riverstone Organics`,archetype:`natural`,palette:[`#386641`,`#F2E8CF`]},{id:`sunflower_lane`,name:`Sunflower Lane`,archetype:`natural`,palette:[`#E9C46A`,`#264653`]},{id:`store_brand`,name:`Store Brand`,archetype:`private_label`,palette:[`#1F2937`,`#FFFFFF`],_comment:`Renamed at runtime to the player's private label.`},{id:`store_select`,name:`Store Select`,archetype:`private_label`,palette:[`#111827`,`#D4AF37`],_comment:`Premium private label tier.`},{id:`store_basics`,name:`Store Basics`,archetype:`private_label`,palette:[`#FFFFFF`,`#1F2937`],_comment:`Value private label tier.`},{id:`fizzco`,name:`FizzCo`,archetype:`dsd_soda`,palette:[`#E10600`,`#FFFFFF`]},{id:`blue_comet`,name:`Blue Comet`,archetype:`dsd_soda`,palette:[`#0033A0`,`#E10600`]},{id:`citrus_rocket`,name:`Citrus Rocket`,archetype:`dsd_soda`,palette:[`#7CFC00`,`#FF6A00`]},{id:`crisp_peak`,name:`Crisp Peak`,archetype:`dsd_snacks`,palette:[`#FFC800`,`#D7191C`]},{id:`ridgeline_chips`,name:`Ridgeline`,archetype:`dsd_snacks`,palette:[`#003F5C`,`#FFA600`]},{id:`pop_and_crackle`,name:`Crunchadoo`,archetype:`dsd_snacks`,palette:[`#FF4D6D`,`#FFF1E6`]},{id:`sunrise_bakery`,name:`Loafington`,archetype:`dsd_bread`,palette:[`#F4A261`,`#FFFFFF`]},{id:`hearthstone_bread`,name:`Crustwick`,archetype:`dsd_bread`,palette:[`#8D5524`,`#FFF8E7`]},{id:`grainwright`,name:`Grainwright`,archetype:`dsd_bread`,palette:[`#B5651D`,`#F5F5DC`]},{id:`valley_dairy`,name:`Butterwold Dairy`,archetype:`dsd_dairy`,palette:[`#1E90FF`,`#FFFFFF`]},{id:`morning_bell`,name:`Morning Bell`,archetype:`dsd_dairy`,palette:[`#FFB703`,`#023047`]},{id:`iron_anvil`,name:`Iron Anvil Brewing`,archetype:`dsd_beer`,palette:[`#2B2B2B`,`#C0C0C0`]},{id:`lakeshore`,name:`Dockmere Light`,archetype:`dsd_beer`,palette:[`#1C64F2`,`#FFFFFF`]},{id:`old_mill_ale`,name:`Old Mill Ale`,archetype:`dsd_beer`,palette:[`#6B3E26`,`#F2E2C4`]},{id:`harbor_seltzer`,name:`Harbor Seltzer`,archetype:`dsd_beer`,palette:[`#00B4D8`,`#FFFFFF`]},{id:`mrs_delgado`,name:`Mrs. Delgado's`,archetype:`local`,palette:[`#C1121F`,`#FDF0D5`]},{id:`twin_oaks_farm`,name:`Twillowby Farm`,archetype:`local`,palette:[`#386641`,`#FFFFFF`]},{id:`hilltop_honey`,name:`Bumblewick Honey`,archetype:`local`,palette:[`#E9A400`,`#3D2B1F`]},{id:`sawyers_smokehouse`,name:`Sawyer's Smokehouse`,archetype:`local`,palette:[`#3A3A3A`,`#D97706`]},{id:`pine_street_roasters`,name:`Pine Street Roasters`,archetype:`local`,palette:[`#2F1B12`,`#E7D3B1`]},{id:`river_bend_kombucha`,name:`River Bend`,archetype:`local`,palette:[`#2A9D8F`,`#F4F1DE`]},{id:`nonnas_kitchen`,name:`Nonna Zaffira's`,archetype:`local`,palette:[`#9B2226`,`#FFF`]},{id:`big_sky_salsa`,name:`Big Sky Salsa`,archetype:`local`,palette:[`#E63946`,`#F1FAEE`]},{id:`fieldhouse`,name:`Fieldhouse`,archetype:`national_value`,palette:[`#0A9396`,`#FFFFFF`]},{id:`tidewater`,name:`Brinewick`,archetype:`national_value`,palette:[`#005F73`,`#94D2BD`]},{id:`cobblestone`,name:`Cobblewick`,archetype:`national_value`,palette:[`#555B6E`,`#FFD6BA`]},{id:`sprout_and_sparrow`,name:`Sprout & Sparrow`,archetype:`national_premium`,palette:[`#3C6E71`,`#FFFFFF`]},{id:`petal_and_stem`,name:`Posywick`,archetype:`national_value`,palette:[`#FF7AA2`,`#FFFFFF`]},{id:`evergreen_paper`,name:`Spruceling`,archetype:`national_value`,palette:[`#1B5E20`,`#FFFFFF`]},{id:`whitecap`,name:`Whitecap`,archetype:`national_value`,palette:[`#00A6FB`,`#FFFFFF`]},{id:`sparkline`,name:`Sparkline`,archetype:`national_premium`,palette:[`#7B2CBF`,`#E0AAFF`]},{id:`pawsome`,name:`Wagglesby`,archetype:`national_value`,palette:[`#F77F00`,`#003049`]},{id:`little_sprouts`,name:`Little Sprouts`,archetype:`national_premium`,palette:[`#90BE6D`,`#FFFFFF`]},{id:`glowbright`,name:`GlowBright`,archetype:`national_value`,palette:[`#FFBE0B`,`#3A86FF`]},{id:`arcadia_vineyards`,name:`Arcavelle Vineyards`,archetype:`national_premium`,palette:[`#4A0E2B`,`#D4AF37`]},{id:`red_fence_wines`,name:`Red Fence`,archetype:`national_value`,palette:[`#9D0208`,`#FFFFFF`]},{id:`cloudline`,name:`Cloudline`,archetype:`national_value`,palette:[`#90E0EF`,`#03045E`]},{id:`nightowl_news`,name:`Nightwhistle`,archetype:`national_value`,palette:[`#14213D`,`#FCA311`]},{id:`meadowlark_eggs`,name:`Larkwhistle`,archetype:`local`,palette:[`#E9C46A`,`#264653`]},{id:`frostline`,name:`Frostenby`,archetype:`national_value`,palette:[`#48CAE4`,`#03045E`]},{id:`casa_verde`,name:`Casa Tamarela`,archetype:`national_value`,palette:[`#2A9D8F`,`#E76F51`]},{id:`lumen`,name:`Lathermere`,archetype:`national_premium`,palette:[`#111111`,`#F5F5F5`]},{id:`bearcub`,name:`Bearcub`,archetype:`national_value`,palette:[`#8B5E3C`,`#FFF5E1`]},{id:`prairie_scoop`,name:`Prairie Scoop`,archetype:`natural`,palette:[`#7A5C2E`,`#F3E9D2`]},{id:`jade_harbor`,name:`Jade Harbor`,archetype:`national_value`,palette:[`#0F6E5A`,`#F6E7B4`]},{id:`caravel_spice`,name:`Saffrillo Spice Co.`,archetype:`national_premium`,palette:[`#8C2F1B`,`#F2D5A0`]},{id:`barkley_bend`,name:`Barkley Bend`,archetype:`national_premium`,palette:[`#2C4A7A`,`#F5C243`]},{id:`sugar_pine`,name:`Sugar Pine Confections`,archetype:`national_value`,palette:[`#B5179E`,`#FFF0F6`]},{id:`tidewave_sushi`,name:`Tidewave Sushi`,archetype:`local`,palette:[`#1B2A41`,`#E63946`]},{id:`villa_serena`,name:`Villa Serena`,archetype:`national_premium`,palette:[`#4F6D3A`,`#F1E7C9`]},{id:`kettlewood`,name:`Kettlewood Kitchen`,archetype:`national_value`,palette:[`#3D405B`,`#E07A5F`]},{id:`inkwell_lane`,name:`Inkwell Lane`,archetype:`national_value`,palette:[`#5E3A87`,`#FDF6E3`]}]},Ki={_comment:`Category definitions. web/tools/genCatalog.ts expands these with brands.json into products.json (npm run gen:catalog). Sizes are [label, priceMul, velocityMul, widthCm, heightCm, depthCm]; segments are names or [name, priceMul]; brandMix is {archetype: brand count}; brands lists explicit brands (specialistBrands appear only where listed); kviSegments are 'Segment' or 'Segment@Size'. Retail = anchor x size x segment x archetype price multiplier; price bands low/mid/high come from the archetype. Fictional brands only.`,generator:{seed:7,archetypePriceMul:{national_value:.85,private_label:.78,national_premium:1.35,natural:1.3,local:1.2,dsd_soda:1,dsd_beer:1,dsd_snacks:1,dsd_bread:1,dsd_dairy:1},archetypeMarginAdj:{private_label:.04,national_premium:-.03},archetypePriceBand:{private_label:`low`,national_value:`mid`,dsd_soda:`mid`,dsd_beer:`mid`,dsd_snacks:`mid`,dsd_bread:`mid`,dsd_dairy:`mid`,local:`high`,natural:`high`,national_premium:`high`},archetypeVelocityMul:{national_value:1,private_label:.9,national_premium:.55,natural:.45,local:.4,dsd_soda:1.2,dsd_beer:1.2,dsd_snacks:1.2,dsd_bread:1.2,dsd_dairy:1.2},velocityClassWeight:{A:10,B:4,C:1.5,D:.5},marginPosition:.15,marginJitter:.15,kviMarginPosition:0,kviVelocityMul:2.5,velocityJitter:.25,priceJitter:.06},specialistBrands:`petal_and_stem.evergreen_paper.whitecap.pawsome.glowbright.red_fence_wines.cloudline.nightowl_news.frostline.casa_verde.bearcub.meadowlark_eggs.tidewater.fieldhouse.winterhill.saltmarsh.sprout_and_sparrow.sparkline.little_sprouts.arcadia_vineyards.lumen.copperleaf.mrs_delgado.twin_oaks_farm.hilltop_honey.sawyers_smokehouse.pine_street_roasters.river_bend_kombucha.nonnas_kitchen.big_sky_salsa.prairie_scoop.jade_harbor.caravel_spice.barkley_bend.sugar_pine.tidewave_sushi.villa_serena.kettlewood.inkwell_lane`.split(`.`),categories:[{id:`canned_vegetables`,name:`Canned Vegetables`,department:`grocery`,weight:7,velocityClass:`B`,skuTarget:210,shelfLifeDays:730,casePack:24,source:`warehouse`,anchorRetailCents:106,segments:[`Cut Green Beans`,`Whole Kernel Corn`,`Sweet Peas`,`Diced Tomatoes`,`Mixed Vegetables`],sizes:[[`14.5 oz`,1,1,7.5,11,7.5],[`28 oz`,1.75,.45,10,12,10]],brandMix:{national_value:9,private_label:3,natural:8,national_premium:7},kviSegments:[],tags:[`canned`,`shelf_stable`]},{id:`canned_soup`,name:`Canned Soup`,department:`grocery`,weight:6,velocityClass:`B`,skuTarget:180,shelfLifeDays:730,casePack:12,source:`warehouse`,anchorRetailCents:155,segments:[`Chicken Noodle`,`Tomato`,`Vegetable Beef`,`Cream of Mushroom`,[`Clam Chowder`,1.3]],sizes:[[`10.5 oz`,1,1,7,10,7],[`18.6 oz`,1.6,.6,8,12,8]],brandMix:{national_value:8,private_label:3,national_premium:6,natural:6},kviSegments:[],tags:[`canned`,`soup`,`seasonal_winter`]},{id:`canned_fruit`,name:`Canned Fruit`,department:`grocery`,weight:2.5,velocityClass:`C`,skuTarget:75,shelfLifeDays:730,casePack:24,source:`warehouse`,anchorRetailCents:147,segments:[`Peach Slices`,`Pear Halves`,`Mandarin Oranges`,`Pineapple Chunks`,`Fruit Cocktail`],sizes:[[`15 oz`,1,1,7.5,11,7.5],[`4 ct cups`,1.6,.6,13,6,9]],brandMix:{national_value:4,private_label:3,national_premium:2,natural:1},kviSegments:[],tags:[`canned`,`shelf_stable`]},{id:`canned_fish`,name:`Canned Tuna & Fish`,department:`grocery`,weight:3,velocityClass:`B`,skuTarget:90,shelfLifeDays:1095,casePack:24,source:`warehouse`,anchorRetailCents:139,segments:[`Chunk Light Tuna`,[`Solid White Albacore`,1.5],[`Pink Salmon`,2.2],`Sardines`],sizes:[[`5 oz`,1,1,8.5,4,8.5],[`4 pk 5 oz`,3.5,.4,17,8,17]],brandMix:{national_value:5,private_label:3,national_premium:4,natural:3},brands:[`tidewater`,`saltmarsh`],kviSegments:[],tags:[`canned`,`protein`]},{id:`beans`,name:`Canned & Dry Beans`,department:`grocery`,weight:4,velocityClass:`C`,skuTarget:120,shelfLifeDays:730,casePack:24,source:`warehouse`,anchorRetailCents:98,segments:[`Black Beans`,`Pinto Beans`,`Kidney Beans`,`Chickpeas`,`Refried Beans`],sizes:[[`15 oz`,1,1,7.5,11,7.5],[`1 lb dry bag`,1.3,.45,13,20,5]],brandMix:{national_value:5,private_label:3,natural:4,national_premium:3},brands:[`casa_verde`],kviSegments:[],tags:[`canned`,`shelf_stable`]},{id:`pasta`,name:`Dry Pasta`,department:`grocery`,weight:6,velocityClass:`B`,skuTarget:180,shelfLifeDays:730,casePack:20,source:`warehouse`,anchorRetailCents:139,segments:[`Spaghetti`,`Penne`,`Elbows`,`Rotini`,`Egg Noodles`,[`Lasagna`,1.3]],sizes:[[`16 oz`,1,1,7,26,4],[`32 oz`,1.8,.4,10,28,6]],brandMix:{national_value:6,private_label:3,national_premium:5,natural:5},kviSegments:[],tags:[`dry`,`pasta`]},{id:`pasta_sauce`,name:`Pasta Sauce`,department:`grocery`,weight:4,velocityClass:`B`,skuTarget:120,shelfLifeDays:545,casePack:12,source:`warehouse`,anchorRetailCents:245,segments:[`Marinara`,`Tomato Basil`,`Meat Sauce`,[`Alfredo`,1.1],[`Vodka Sauce`,1.2]],sizes:[[`24 oz jar`,1,1,8.5,17,8.5],[`45 oz jar`,1.7,.4,10.5,21,10.5]],brandMix:{national_value:5,national_premium:4,private_label:3,local:1,natural:2},brands:[`nonnas_kitchen`],kviSegments:[],tags:[`jarred`,`pasta`]},{id:`rice_grains`,name:`Rice & Grains`,department:`grocery`,weight:3,velocityClass:`C`,skuTarget:90,shelfLifeDays:730,casePack:12,source:`warehouse`,anchorRetailCents:229,segments:[`Long Grain White Rice`,`Jasmine Rice`,`Brown Rice`,[`Quinoa`,1.6],`Instant Rice`],sizes:[[`2 lb bag`,1,1,15,22,6],[`5 lb bag`,2.1,.4,20,30,8]],brandMix:{national_value:4,private_label:3,natural:3,national_premium:2},kviSegments:[],tags:[`dry`,`grains`]},{id:`cereal`,name:`Cold Cereal`,department:`grocery`,weight:7,velocityClass:`A`,skuTarget:210,shelfLifeDays:365,casePack:12,source:`warehouse`,anchorRetailCents:327,segments:[`Toasted Oats`,`Frosted Flakes`,`Honey Nut Rings`,`Raisin Bran`,[`Granola`,1.2],`Fruity Puffs`,`Bran Flakes`],sizes:[[`12 oz box`,1,1,19,28,7],[`18 oz family size`,1.45,.6,22,32,7.5]],brandMix:{national_value:7,private_label:3,natural:5,national_premium:4},kviSegments:[],tags:[`breakfast`,`dry`]},{id:`hot_cereal`,name:`Oatmeal & Hot Cereal`,department:`grocery`,weight:2,velocityClass:`C`,skuTarget:60,shelfLifeDays:545,casePack:12,source:`warehouse`,anchorRetailCents:286,segments:[`Old Fashioned Oats`,`Quick Oats`,`Instant Oatmeal Packets`,`Grits`],sizes:[[`18 oz`,1,1,13,18,13],[`42 oz`,1.9,.4,16,25,16]],brandMix:{national_value:3,private_label:3,natural:3,national_premium:1},kviSegments:[],tags:[`breakfast`,`dry`]},{id:`coffee`,name:`Coffee`,department:`grocery`,weight:3,velocityClass:`B`,skuTarget:90,shelfLifeDays:365,casePack:6,source:`warehouse`,anchorRetailCents:696,segments:[`Medium Roast Ground`,`Dark Roast Ground`,`Decaf Ground`,[`Whole Bean`,1.15],[`Single Serve Pods`,1.25]],sizes:[[`12 oz`,1,1,10,20,7],[`30 oz`,2.1,.45,15,18,15]],brandMix:{national_value:4,private_label:3,national_premium:3,local:1,natural:1},brands:[`copperleaf`,`pine_street_roasters`],kviSegments:[],tags:[`beverage`,`breakfast`]},{id:`tea_cocoa`,name:`Tea & Cocoa`,department:`grocery`,weight:2,velocityClass:`C`,skuTarget:60,shelfLifeDays:545,casePack:6,source:`warehouse`,anchorRetailCents:311,segments:[`Black Tea`,`Green Tea`,`Herbal Tea`,`Hot Cocoa Mix`],sizes:[[`20 ct`,1,1,13,8,7],[`40 ct`,1.7,.5,14,13,8]],brandMix:{national_value:3,national_premium:3,natural:2,private_label:2},brands:[`copperleaf`],kviSegments:[],tags:[`beverage`]},{id:`baking`,name:`Baking & Flour`,department:`grocery`,weight:3,velocityClass:`C`,skuTarget:90,shelfLifeDays:365,casePack:8,source:`warehouse`,anchorRetailCents:270,segments:[`All Purpose Flour`,`Granulated Sugar`,`Brown Sugar`,[`Cake Mix`,.75],[`Brownie Mix`,.75],`Pancake Mix`],sizes:[[`2 lb`,1,1,13,20,8],[`5 lb`,2,.45,16,28,9]],brandMix:{national_value:4,private_label:3,natural:2,national_premium:1},kviSegments:[],tags:[`baking`,`dry`,`seasonal_fall`]},{id:`spices`,name:`Spices & Seasonings`,department:`grocery`,weight:2,velocityClass:`D`,skuTarget:60,shelfLifeDays:730,casePack:12,source:`warehouse`,anchorRetailCents:270,segments:[`Black Pepper`,`Garlic Powder`,`Ground Cinnamon`,`Chili Powder`,`Italian Seasoning`,[`Taco Seasoning`,.45]],sizes:[[`2 oz jar`,1,1,5,11,5],[`6 oz jar`,2,.4,7,14,7]],brandMix:{national_value:3,private_label:2,national_premium:2},kviSegments:[],tags:[`dry`,`baking`]},{id:`condiments`,name:`Condiments & Pickles`,department:`grocery`,weight:4,velocityClass:`B`,skuTarget:120,shelfLifeDays:365,casePack:12,source:`warehouse`,anchorRetailCents:237,segments:[`Ketchup`,`Yellow Mustard`,[`Mayonnaise`,1.3],`Dill Pickles`,`Sweet Relish`,`Hot Sauce`],sizes:[[`20 oz`,1,1,8,20,5],[`32 oz`,1.5,.5,9,24,6]],brandMix:{national_value:4,private_label:3,national_premium:3,natural:3},kviSegments:[],tags:[`condiments`,`grilling`]},{id:`dressing_oil`,name:`Salad Dressing & Oil`,department:`grocery`,weight:3,velocityClass:`C`,skuTarget:90,shelfLifeDays:365,casePack:12,source:`warehouse`,anchorRetailCents:270,segments:[`Ranch`,`Italian`,`Balsamic Vinaigrette`,[`Extra Virgin Olive Oil`,2.2],`Vegetable Oil`],sizes:[[`16 oz`,1,1,7,20,7],[`48 oz`,2.3,.4,10,28,10]],brandMix:{national_value:4,private_label:3,national_premium:3,natural:2},kviSegments:[],tags:[`condiments`]},{id:`pb_jelly`,name:`Peanut Butter, Jelly & Honey`,department:`grocery`,weight:3,velocityClass:`B`,skuTarget:90,shelfLifeDays:365,casePack:12,source:`warehouse`,anchorRetailCents:245,segments:[`Creamy Peanut Butter`,`Crunchy Peanut Butter`,`Grape Jelly`,`Strawberry Jam`,[`Honey`,1.6]],sizes:[[`16 oz jar`,1,1,9,13,9],[`40 oz jar`,2.1,.4,12,18,12]],brandMix:{national_value:4,private_label:3,natural:3,local:1,national_premium:1},brands:[`hilltop_honey`],kviSegments:[],tags:[`spreads`,`breakfast`]},{id:`soda`,name:`Carbonated Soft Drinks`,department:`grocery`,weight:6,velocityClass:`A`,skuTarget:180,shelfLifeDays:270,casePack:4,source:`dsd_soda`,anchorRetailCents:614,segments:[`Cola`,`Diet Cola`,`Lemon-Lime`,`Root Beer`,`Orange Soda`,`Ginger Ale`],sizes:[[`12 pk cans`,1,1,40,12,27],[`2 L bottle`,.33,.7,11,33,11],[`6 pk bottles`,.62,.35,22,24,15]],brandMix:{dsd_soda:3,private_label:3,national_value:3,national_premium:2,natural:2},kviSegments:[`Cola@12 pk cans`,`Diet Cola@12 pk cans`,`Lemon-Lime@12 pk cans`],tags:[`beverage`,`dsd`,`grilling`,`promo_driver`]},{id:`water`,name:`Bottled Water`,department:`grocery`,weight:6,velocityClass:`A`,skuTarget:180,shelfLifeDays:730,casePack:2,source:`warehouse`,anchorRetailCents:409,segments:[`Purified Water`,`Spring Water`,[`Sparkling Water`,1.1],[`Flavored Sparkling`,1.2]],sizes:[[`24 pk 16.9 oz`,1,1,40,22,27],[`1 gal`,.28,.6,15,29,15],[`8 pk 12 oz cans`,.95,.3,27,12,13]],brandMix:{national_value:6,private_label:3,national_premium:6,natural:4},brands:[`clearwater`,`sparkline`],kviSegments:[`Purified Water@24 pk 16.9 oz`,`Spring Water@24 pk 16.9 oz`],tags:[`beverage`,`bulky`]},{id:`juice`,name:`Juice & Drinks`,department:`grocery`,weight:4,velocityClass:`B`,skuTarget:120,shelfLifeDays:270,casePack:8,source:`warehouse`,anchorRetailCents:270,segments:[`Apple Juice`,`Cranberry Cocktail`,`Grape Juice`,`Fruit Punch`,`Lemonade`],sizes:[[`64 oz`,1,1,10,26,10],[`8 pk juice boxes`,1.1,.5,20,11,10]],brandMix:{national_value:5,private_label:3,natural:4,national_premium:3},kviSegments:[],tags:[`beverage`]},{id:`sports_energy`,name:`Sports & Energy Drinks`,department:`grocery`,weight:3,velocityClass:`B`,skuTarget:90,shelfLifeDays:270,casePack:12,source:`dsd_soda`,anchorRetailCents:155,segments:[`Sports Drink Lemon-Lime`,`Sports Drink Fruit Punch`,[`Energy Drink`,1.4],[`Sugar Free Energy`,1.4]],sizes:[[`28 oz bottle`,1,1,8,24,8],[`6 pk 20 oz`,3.4,.35,25,22,16]],brandMix:{national_value:4,dsd_soda:3,private_label:3,national_premium:3,natural:2},brands:[`fieldhouse`],kviSegments:[],tags:[`beverage`,`dsd`]},{id:`salty_snacks`,name:`Chips & Salty Snacks`,department:`grocery`,weight:8,velocityClass:`A`,skuTarget:240,shelfLifeDays:90,casePack:8,source:`dsd_snacks`,anchorRetailCents:352,segments:[`Potato Chips`,`Kettle Chips`,`Tortilla Chips`,`Cheese Puffs`,`Pretzels`,`Popcorn`],sizes:[[`8 oz bag`,1,1,23,30,8],[`13 oz party size`,1.45,.5,28,36,10],[`1 oz single`,.3,.4,13,18,3]],brandMix:{dsd_snacks:3,private_label:3,natural:5,national_value:3,national_premium:3},kviSegments:[],tags:[`snacks`,`dsd`,`impulse`,`promo_driver`]},{id:`cookies_crackers`,name:`Cookies & Crackers`,department:`grocery`,weight:6,velocityClass:`B`,skuTarget:180,shelfLifeDays:180,casePack:12,source:`warehouse`,anchorRetailCents:311,segments:[`Chocolate Chip Cookies`,`Sandwich Cookies`,`Saltine Crackers`,`Cheese Crackers`,`Graham Crackers`,`Butter Crackers`],sizes:[[`13 oz`,1,1,20,6,15],[`20 oz family size`,1.4,.5,22,8,17]],brandMix:{national_value:7,private_label:3,national_premium:5,natural:4},kviSegments:[],tags:[`snacks`]},{id:`snack_bars_nuts`,name:`Snack Bars & Nuts`,department:`grocery`,weight:3,velocityClass:`B`,skuTarget:90,shelfLifeDays:270,casePack:12,source:`warehouse`,anchorRetailCents:327,segments:[`Granola Bars`,[`Protein Bars`,1.4],[`Mixed Nuts`,1.5],`Trail Mix`,`Fruit Snacks`],sizes:[[`6 ct box`,1,1,18,13,5],[`12 ct box`,1.7,.5,22,14,8]],brandMix:{national_value:4,private_label:3,natural:3,national_premium:2},kviSegments:[],tags:[`snacks`,`trend_protein`]},{id:`bread`,name:`Sandwich Bread & Buns`,department:`grocery`,weight:8,velocityClass:`A`,skuTarget:240,shelfLifeDays:6,casePack:6,source:`dsd_bread`,anchorRetailCents:229,segments:[`White Bread`,`Wheat Bread`,[`Multigrain Bread`,1.2],`Potato Bread`,`Hamburger Buns`,`Hot Dog Buns`],sizes:[[`Standard`,1,1,13,12,30],[`Large`,1.25,.5,13,13,34]],brandMix:{dsd_bread:3,private_label:3,national_value:7,national_premium:6,natural:6},kviSegments:[`White Bread@Standard`,`Wheat Bread@Standard`],tags:[`bread`,`dsd`,`perishable`]},{id:`tortillas_international`,name:`Tortillas & International`,department:`grocery`,weight:3,velocityClass:`C`,skuTarget:90,shelfLifeDays:60,casePack:12,source:`warehouse`,anchorRetailCents:245,segments:[`Flour Tortillas`,`Corn Tortillas`,`Salsa`,`Taco Shells`,`Soy Sauce`,`Coconut Milk`],sizes:[[`Regular`,1,1,20,4,20],[`Large`,1.6,.4,25,5,25]],brandMix:{national_value:4,private_label:2,local:2,national_premium:1,natural:1},brands:[`casa_verde`,`mrs_delgado`,`big_sky_salsa`],kviSegments:[],tags:[`international`,`trend_global`]},{id:`baby_food`,name:`Baby Food`,department:`grocery`,weight:1.5,velocityClass:`C`,skuTarget:45,shelfLifeDays:365,casePack:12,source:`warehouse`,anchorRetailCents:139,segments:[`Fruit Purees`,`Vegetable Purees`,[`Baby Cereal`,2.2],[`Toddler Snacks`,2]],sizes:[[`single`,1,1,8,14,2],[`4 pk`,3.5,.5,16,14,8]],brandMix:{national_value:3,national_premium:2,natural:2,private_label:1},brands:[`bearcub`,`sprout_and_sparrow`],kviSegments:[],tags:[`baby`]},{id:`pet_food`,name:`Pet Food & Treats`,department:`grocery`,weight:2.5,velocityClass:`B`,skuTarget:75,shelfLifeDays:365,casePack:6,source:`warehouse`,anchorRetailCents:983,segments:[`Dry Dog Food`,[`Wet Dog Food`,.18],`Dry Cat Food`,[`Wet Cat Food`,.12],[`Cat Litter`,.85],[`Pet Treats`,.4]],sizes:[[`Regular`,1,1,30,40,10],[`Large`,2.2,.4,40,55,14]],brandMix:{national_value:3,private_label:2,national_premium:2,natural:1},brands:[`pawsome`],kviSegments:[],tags:[`pet`,`bulky`]},{id:`paper`,name:`Paper Products`,department:`grocery`,weight:3.5,velocityClass:`A`,skuTarget:105,shelfLifeDays:1825,casePack:4,source:`warehouse`,anchorRetailCents:901,segments:[`Bath Tissue`,`Paper Towels`,[`Napkins`,.35],[`Facial Tissue`,.3]],sizes:[[`Standard pack`,1,1,40,25,28],[`Bulk pack`,1.8,.4,45,40,30]],brandMix:{national_value:6,private_label:3,national_premium:4,natural:4},brands:[`evergreen_paper`,`cloudline`],kviSegments:[`Bath Tissue@Standard pack`],tags:[`household`,`bulky`,`non_food`]},{id:`cleaning`,name:`Laundry & Cleaning`,department:`grocery`,weight:3,velocityClass:`B`,skuTarget:90,shelfLifeDays:1825,casePack:6,source:`warehouse`,anchorRetailCents:819,segments:[`Liquid Laundry Detergent`,[`Dish Soap`,.35],[`All Purpose Cleaner`,.4],[`Bleach`,.4],[`Dishwasher Pods`,1.1],[`Trash Bags`,.9]],sizes:[[`Standard`,1,1,15,25,10],[`Large`,1.7,.45,20,32,13]],brandMix:{national_value:4,private_label:3,natural:2,national_premium:1},brands:[`whitecap`],kviSegments:[],tags:[`household`,`non_food`]},{id:`foil_wraps`,name:`Foil, Wraps & Bags`,department:`grocery`,weight:2,velocityClass:`C`,skuTarget:60,shelfLifeDays:1825,casePack:12,source:`warehouse`,anchorRetailCents:311,segments:[`Aluminum Foil`,`Plastic Wrap`,`Zipper Bags`,`Parchment Paper`],sizes:[[`Standard`,1,1,32,6,6],[`Large`,1.7,.4,32,8,8]],brandMix:{national_value:3,private_label:3,national_premium:2,natural:2},brands:[`whitecap`],kviSegments:[],tags:[`household`,`non_food`]},{id:`bananas`,name:`Bananas`,department:`produce`,weight:7,velocityClass:`A`,skuTarget:15,shelfLifeDays:5,casePack:4,source:`produce`,anchorRetailCents:130,segments:[`Bananas`,[`Plantains`,1.3]],sizes:[[`per bunch`,1,1,22,10,14]],brandMix:{private_label:3,natural:4,national_value:3},kviSegments:[`Bananas`],tags:[`fruit`,`produce`]},{id:`apples_pears`,name:`Apples & Pears`,department:`produce`,weight:6,velocityClass:`A`,skuTarget:15,shelfLifeDays:28,casePack:4,source:`produce`,anchorRetailCents:163,segments:[`Gala Apples`,[`Honeycrisp Apples`,1.6],`Granny Smith Apples`,`Fuji Apples`,`Bartlett Pears`],sizes:[[`per lb`,1,1,16,8,16],[`3 lb bag`,2.4,.5,25,30,12]],brandMix:{private_label:1,natural:1,local:1},brands:[`twin_oaks_farm`],kviSegments:[],tags:[`fruit`,`produce`,`seasonal_fall`]},{id:`citrus`,name:`Citrus`,department:`produce`,weight:3,velocityClass:`B`,skuTarget:15,shelfLifeDays:21,casePack:4,source:`produce`,anchorRetailCents:106,segments:[`Navel Oranges`,`Lemons`,`Limes`,[`Mandarins`,1.6]],sizes:[[`each`,1,1,8,8,8],[`bag`,3.8,.4,25,30,12]],brandMix:{private_label:2,natural:1},kviSegments:[],tags:[`fruit`,`produce`,`seasonal_winter`]},{id:`berries_grapes`,name:`Berries & Grapes`,department:`produce`,weight:5,velocityClass:`A`,skuTarget:15,shelfLifeDays:5,casePack:4,source:`produce`,anchorRetailCents:327,segments:[`Strawberries`,`Blueberries`,[`Raspberries`,1.2],`Red Grapes`,`Green Grapes`],sizes:[[`1 lb clamshell`,1,1,18,8,12],[`2 lb clamshell`,1.8,.4,22,10,16]],brandMix:{private_label:1,natural:1,local:1},brands:[`twin_oaks_farm`],kviSegments:[],tags:[`fruit`,`produce`,`seasonal_summer`]},{id:`salad_greens`,name:`Salad & Greens`,department:`produce`,weight:5,velocityClass:`A`,skuTarget:15,shelfLifeDays:7,casePack:4,source:`produce`,anchorRetailCents:270,segments:[`Spring Mix`,`Romaine Hearts`,[`Iceberg Lettuce`,.6],`Baby Spinach`,`Kale`,`Caesar Salad Kit`],sizes:[[`5 oz`,1,1,18,8,13],[`16 oz`,2,.4,25,10,18]],brandMix:{private_label:1,natural:1,national_value:1},kviSegments:[],tags:[`vegetable`,`produce`]},{id:`vegetables`,name:`Fresh Vegetables`,department:`produce`,weight:8,velocityClass:`A`,skuTarget:20,shelfLifeDays:10,casePack:4,source:`produce`,anchorRetailCents:139,segments:[`Tomatoes`,`Yellow Onions`,`Russet Potatoes`,`Carrots`,`Broccoli`,`Bell Peppers`,`Cucumbers`,`Avocados`],sizes:[[`per lb`,1,1,15,8,15],[`bag`,2.6,.4,25,35,12]],brandMix:{private_label:1,natural:1,local:1},brands:[`twin_oaks_farm`],kviSegments:[],tags:[`vegetable`,`produce`]},{id:`fresh_cut`,name:`Fresh Cut Fruit & Veg`,department:`produce`,weight:2,velocityClass:`B`,skuTarget:15,shelfLifeDays:4,casePack:2,source:`produce`,anchorRetailCents:368,segments:[`Cut Fruit Bowl`,`Veggie Tray`,`Pico de Gallo`,`Cut Watermelon`],sizes:[[`16 oz`,1,1,15,8,15],[`32 oz`,1.8,.4,20,10,20]],brandMix:{private_label:2,national_value:1},kviSegments:[],tags:[`produce`,`convenience`,`trend_convenience`]},{id:`melons_tropical`,name:`Melons & Tropical`,department:`produce`,weight:2,velocityClass:`C`,skuTarget:15,shelfLifeDays:10,casePack:2,source:`produce`,anchorRetailCents:286,segments:[`Watermelon`,`Cantaloupe`,`Pineapple`,[`Mangoes`,.4]],sizes:[[`each`,1,1,25,25,25]],brandMix:{private_label:2,natural:2,national_value:1},kviSegments:[],tags:[`fruit`,`produce`,`seasonal_summer`]},{id:`ground_beef`,name:`Ground Meat`,department:`meat`,weight:8,velocityClass:`A`,skuTarget:20,shelfLifeDays:4,casePack:4,source:`meat`,anchorRetailCents:450,segments:[`80/20 Ground Beef`,[`90/10 Ground Beef`,1.25],[`Ground Turkey`,.95],`Ground Chuck`],sizes:[[`1 lb`,1,1,15,5,20],[`3 lb family pack`,2.75,.45,22,6,28]],brandMix:{private_label:2,natural:1,national_value:1},kviSegments:[`80/20 Ground Beef@1 lb`],tags:[`meat`,`grilling`]},{id:`chicken`,name:`Fresh Chicken`,department:`meat`,weight:9,velocityClass:`A`,skuTarget:20,shelfLifeDays:4,casePack:4,source:`meat`,anchorRetailCents:532,segments:[`Boneless Chicken Breast`,[`Chicken Thighs`,.75],[`Drumsticks`,.55],[`Whole Chicken`,1.1],`Chicken Wings`],sizes:[[`1.5 lb pack`,1,1,18,6,24],[`family pack`,2.4,.5,24,7,30]],brandMix:{private_label:1,national_value:1,natural:1},kviSegments:[`Boneless Chicken Breast@1.5 lb pack`],tags:[`meat`,`poultry`]},{id:`beef_cuts`,name:`Beef Steaks & Roasts`,department:`meat`,weight:4,velocityClass:`B`,skuTarget:20,shelfLifeDays:5,casePack:4,source:`meat`,anchorRetailCents:983,segments:[[`Ribeye Steak`,1.5],`Sirloin Steak`,[`Chuck Roast`,.8],[`Stew Beef`,.7],`Flank Steak`],sizes:[[`per pack`,1,1,20,4,26]],brandMix:{private_label:3,national_premium:2},kviSegments:[],tags:[`meat`,`grilling`]},{id:`pork`,name:`Fresh Pork`,department:`meat`,weight:4,velocityClass:`B`,skuTarget:20,shelfLifeDays:5,casePack:4,source:`meat`,anchorRetailCents:532,segments:[`Pork Chops`,`Pork Tenderloin`,[`Pork Shoulder`,1.2],[`Baby Back Ribs`,1.6]],sizes:[[`per pack`,1,1,20,5,26],[`family pack`,2.2,.4,24,6,30]],brandMix:{private_label:2,national_value:2},kviSegments:[],tags:[`meat`,`grilling`]},{id:`seafood`,name:`Fresh Seafood`,department:`meat`,weight:3,velocityClass:`C`,skuTarget:20,shelfLifeDays:3,casePack:2,source:`meat`,anchorRetailCents:819,segments:[[`Atlantic Salmon Fillet`,1.2],`Raw Shrimp`,[`Cod Fillet`,1.1],[`Tilapia Fillet`,.7]],sizes:[[`1 lb`,1,1,18,4,24],[`2 lb`,1.9,.4,22,5,28]],brandMix:{private_label:2,national_value:1,national_premium:1},brands:[`tidewater`,`saltmarsh`],kviSegments:[],tags:[`seafood`,`perishable`]},{id:`bacon_sausage`,name:`Bacon, Sausage & Hot Dogs`,department:`meat`,weight:5,velocityClass:`A`,skuTarget:20,shelfLifeDays:30,casePack:12,source:`meat`,anchorRetailCents:450,segments:[[`Bacon`,1.15],`Breakfast Sausage`,`Italian Sausage`,`Hot Dogs`,`Bratwurst`],sizes:[[`12 oz`,1,1,25,3,15],[`24 oz`,1.8,.45,30,4,20]],brandMix:{national_value:2,private_label:1,national_premium:1,local:1},brands:[`sawyers_smokehouse`],kviSegments:[],tags:[`meat`,`breakfast`,`grilling`]},{id:`lunch_meat`,name:`Packaged Lunch Meat`,department:`meat`,weight:4,velocityClass:`B`,skuTarget:20,shelfLifeDays:21,casePack:12,source:`meat`,anchorRetailCents:368,segments:[`Sliced Turkey`,`Sliced Ham`,`Bologna`,`Salami`],sizes:[[`9 oz`,1,1,18,3,15],[`16 oz`,1.6,.45,22,4,18]],brandMix:{national_value:2,private_label:1,natural:1},kviSegments:[],tags:[`meat`,`lunch`]},{id:`milk`,name:`Milk`,department:`dairy`,weight:10,velocityClass:`A`,skuTarget:80,shelfLifeDays:14,casePack:4,source:`dsd_dairy`,anchorRetailCents:311,segments:[`Whole Milk`,`2% Milk`,`1% Milk`,`Skim Milk`,[`Chocolate Milk`,1.1],[`Lactose Free Milk`,1.35]],sizes:[[`1 gal`,1,1,15,26,15],[`half gal`,.62,.6,10,24,10]],brandMix:{dsd_dairy:2,private_label:3,natural:2,national_value:1,national_premium:1},kviSegments:[`Whole Milk@1 gal`,`2% Milk@1 gal`],tags:[`dairy`,`perishable`]},{id:`eggs`,name:`Eggs`,department:`dairy`,weight:6,velocityClass:`A`,skuTarget:48,shelfLifeDays:28,casePack:6,source:`warehouse`,anchorRetailCents:270,segments:[`Large White Eggs`,[`Large Brown Eggs`,1.15],[`Cage Free Eggs`,1.4]],sizes:[[`dozen`,1,1,30,7,10],[`18 ct`,1.45,.5,30,7,15]],brandMix:{private_label:3,national_value:3,local:1,natural:2,national_premium:1},brands:[`meadowlark_eggs`],kviSegments:[`Large White Eggs@dozen`],tags:[`dairy`,`breakfast`]},{id:`cheese`,name:`Packaged Cheese`,department:`dairy`,weight:6,velocityClass:`A`,skuTarget:48,shelfLifeDays:60,casePack:12,source:`warehouse`,anchorRetailCents:327,segments:[`Shredded Cheddar`,`Shredded Mozzarella`,`Sliced American`,`Sliced Swiss`,`Block Cheddar`,[`Cream Cheese`,.75],[`Grated Parmesan`,1.3]],sizes:[[`8 oz`,1,1,15,20,2],[`16 oz`,1.8,.5,18,24,3]],brandMix:{national_value:3,private_label:1,national_premium:1},brands:[`winterhill`],kviSegments:[],tags:[`dairy`]},{id:`yogurt`,name:`Yogurt`,department:`dairy`,weight:6,velocityClass:`A`,skuTarget:48,shelfLifeDays:30,casePack:12,source:`warehouse`,anchorRetailCents:98,segments:[`Strawberry Yogurt`,`Vanilla Yogurt`,[`Greek Plain`,1.3],[`Greek Honey`,1.3],[`Kids Yogurt Tubes`,2.6]],sizes:[[`single cup`,1,1,7,8,7],[`32 oz tub`,3.3,.4,12,13,12]],brandMix:{national_value:3,private_label:2,natural:1},brands:[`winterhill`],kviSegments:[],tags:[`dairy`,`breakfast`,`trend_protein`]},{id:`butter`,name:`Butter & Spreads`,department:`dairy`,weight:3,velocityClass:`B`,skuTarget:30,shelfLifeDays:90,casePack:12,source:`warehouse`,anchorRetailCents:368,segments:[`Salted Butter`,`Unsalted Butter`,[`Margarine Spread`,.6]],sizes:[[`1 lb`,1,1,13,7,7],[`2 lb`,1.9,.3,14,7,13]],brandMix:{national_value:2,private_label:2,national_premium:2,natural:1},brands:[`winterhill`],kviSegments:[],tags:[`dairy`,`baking`]},{id:`cream_creamer`,name:`Cream & Creamer`,department:`dairy`,weight:3,velocityClass:`B`,skuTarget:30,shelfLifeDays:21,casePack:6,source:`dsd_dairy`,anchorRetailCents:229,segments:[`Half and Half`,[`Heavy Cream`,1.5],[`French Vanilla Creamer`,1.4],`Sour Cream`],sizes:[[`pint`,1,1,7,15,7],[`quart`,1.7,.45,9,20,9]],brandMix:{dsd_dairy:2,private_label:2,national_value:1},kviSegments:[],tags:[`dairy`,`perishable`]},{id:`refrigerated_juice`,name:`Refrigerated Juice & Kombucha`,department:`dairy`,weight:3,velocityClass:`B`,skuTarget:30,shelfLifeDays:21,casePack:6,source:`warehouse`,anchorRetailCents:327,segments:[`Orange Juice`,`Orange Juice No Pulp`,`Chilled Apple Juice`,[`Kombucha`,.9]],sizes:[[`52 oz`,1,1,10,25,10],[`89 oz`,1.55,.4,12,30,12]],brandMix:{national_value:2,private_label:1,natural:1,local:1},brands:[`river_bend_kombucha`],kviSegments:[],tags:[`beverage`,`perishable`,`trend_wellness`]},{id:`cottage_dips`,name:`Cottage Cheese & Dips`,department:`dairy`,weight:2,velocityClass:`C`,skuTarget:30,shelfLifeDays:21,casePack:12,source:`warehouse`,anchorRetailCents:245,segments:[`Cottage Cheese`,`Ricotta`,`French Onion Dip`,[`Pudding Cups`,.9]],sizes:[[`16 oz`,1,1,11,8,11],[`24 oz`,1.4,.4,12,9,12]],brandMix:{national_value:3,private_label:2},kviSegments:[],tags:[`dairy`]},{id:`frozen_meals`,name:`Frozen Meals`,department:`frozen`,weight:6,velocityClass:`A`,skuTarget:48,shelfLifeDays:365,casePack:12,source:`warehouse`,anchorRetailCents:270,segments:[`Chicken Alfredo`,`Beef Enchiladas`,`Mac and Cheese`,`Teriyaki Bowl`,[`Breakfast Sandwiches`,1.6],[`Burritos`,.5]],sizes:[[`single serve`,1,1,18,4,13],[`family size`,3.1,.3,25,7,20]],brandMix:{national_value:2,private_label:1,natural:1,national_premium:1},brands:[`frostline`,`casa_verde`],kviSegments:[],tags:[`frozen`,`convenience`]},{id:`frozen_pizza`,name:`Frozen Pizza`,department:`frozen`,weight:5,velocityClass:`A`,skuTarget:40,shelfLifeDays:365,casePack:12,source:`warehouse`,anchorRetailCents:450,segments:[`Pepperoni Pizza`,`Cheese Pizza`,`Supreme Pizza`,[`Pizza Rolls`,.75]],sizes:[[`single`,1,1,30,5,30],[`2 pack`,1.8,.35,30,9,30]],brandMix:{national_value:3,private_label:2,national_premium:2},brands:[`frostline`],kviSegments:[],tags:[`frozen`,`convenience`]},{id:`frozen_vegetables`,name:`Frozen Vegetables & Fruit`,department:`frozen`,weight:4,velocityClass:`B`,skuTarget:32,shelfLifeDays:365,casePack:12,source:`warehouse`,anchorRetailCents:155,segments:[`Broccoli Florets`,`Mixed Vegetables`,`Sweet Corn`,`Green Peas`,[`Mixed Berries`,1.8]],sizes:[[`12 oz bag`,1,1,18,25,4],[`2 lb bag`,2.2,.4,25,33,6]],brandMix:{national_value:2,private_label:1,natural:1},brands:[`frostline`],kviSegments:[],tags:[`frozen`,`vegetable`]},{id:`ice_cream`,name:`Ice Cream & Novelties`,department:`frozen`,weight:6,velocityClass:`A`,skuTarget:48,shelfLifeDays:365,casePack:6,source:`warehouse`,anchorRetailCents:409,segments:[`Vanilla`,`Chocolate`,`Cookies and Cream`,`Mint Chip`,[`Ice Cream Bars`,.95],[`Ice Pops`,.75]],sizes:[[`1.5 qt`,1,1,16,12,16],[`pint`,.85,.6,9,11,9]],brandMix:{national_value:3,private_label:1,national_premium:1},brands:[`winterhill`],kviSegments:[],tags:[`frozen`,`dessert`,`seasonal_summer`]},{id:`frozen_breakfast`,name:`Frozen Breakfast`,department:`frozen`,weight:3,velocityClass:`B`,skuTarget:30,shelfLifeDays:365,casePack:12,source:`warehouse`,anchorRetailCents:270,segments:[`Waffles`,`Pancakes`,[`Breakfast Burritos`,1.3],`French Toast Sticks`],sizes:[[`10 ct`,1,1,20,5,13],[`24 ct`,2,.4,25,9,18]],brandMix:{national_value:3,private_label:2},brands:[`frostline`],kviSegments:[],tags:[`frozen`,`breakfast`]},{id:`frozen_potatoes_apps`,name:`Frozen Potatoes & Appetizers`,department:`frozen`,weight:4,velocityClass:`B`,skuTarget:32,shelfLifeDays:365,casePack:12,source:`warehouse`,anchorRetailCents:311,segments:[`French Fries`,`Tater Tots`,[`Chicken Nuggets`,1.6],[`Mozzarella Sticks`,1.4],`Egg Rolls`],sizes:[[`regular bag`,1,1,20,28,6],[`large bag`,1.8,.4,25,35,8]],brandMix:{national_value:3,private_label:1},brands:[`frostline`],kviSegments:[],tags:[`frozen`,`snacks`]},{id:`frozen_protein`,name:`Frozen Meat & Seafood`,department:`frozen`,weight:2,velocityClass:`C`,skuTarget:30,shelfLifeDays:365,casePack:6,source:`warehouse`,anchorRetailCents:696,segments:[[`Frozen Shrimp`,1.2],[`Breaded Fish Fillets`,.8],`Chicken Breast Bag`,`Burger Patties`],sizes:[[`2 lb bag`,1,1,25,33,6],[`3 lb bag`,1.45,.4,28,38,7]],brandMix:{national_value:2,private_label:2,national_premium:1},brands:[`tidewater`],kviSegments:[],tags:[`frozen`,`protein`]},{id:`deli_meats`,name:`Deli Sliced Meats`,department:`deli`,weight:5,velocityClass:`A`,skuTarget:20,shelfLifeDays:7,casePack:1,source:`warehouse`,anchorRetailCents:819,segments:[`Oven Roasted Turkey`,`Black Forest Ham`,[`Roast Beef`,1.25],`Genoa Salami`,[`Chicken Breast`,.95]],sizes:[[`per lb`,1,1,18,4,14]],brandMix:{private_label:2,national_premium:2,national_value:1},kviSegments:[],tags:[`deli`,`service_counter`]},{id:`deli_cheese`,name:`Deli Cheese`,department:`deli`,weight:3,velocityClass:`B`,skuTarget:20,shelfLifeDays:14,casePack:1,source:`warehouse`,anchorRetailCents:696,segments:[`Provolone`,`Swiss`,`American`,`Pepper Jack`],sizes:[[`per lb`,1,1,18,4,14]],brandMix:{private_label:3,national_premium:2,national_value:1,natural:1},kviSegments:[],tags:[`deli`,`service_counter`]},{id:`prepared_foods`,name:`Prepared Foods`,department:`deli`,weight:7,velocityClass:`A`,skuTarget:20,shelfLifeDays:2,casePack:1,source:`warehouse`,anchorRetailCents:614,segments:[`Rotisserie Chicken`,[`Fried Chicken 8 pc`,1.4],[`Mac and Cheese`,.6],[`Potato Salad`,.55],[`Turkey Club Sandwich`,.9],[`California Roll`,1]],sizes:[[`each`,1,1,22,10,22]],brandMix:{private_label:3,local:1,national_value:1},brands:[`nonnas_kitchen`],kviSegments:[`Rotisserie Chicken`],tags:[`deli`,`prepared`,`trend_convenience`]},{id:`specialty_cheese`,name:`Specialty Cheese`,department:`deli`,weight:2,velocityClass:`C`,skuTarget:20,shelfLifeDays:30,casePack:6,source:`warehouse`,anchorRetailCents:532,segments:[`Brie`,`Aged Gouda`,`Goat Cheese`,`Fresh Mozzarella`],sizes:[[`8 oz`,1,1,12,4,12],[`16 oz`,1.8,.3,15,5,15]],brandMix:{national_premium:3,private_label:1},kviSegments:[],tags:[`deli`,`entertaining`]},{id:`hummus_dips`,name:`Hummus, Salsa & Olives`,department:`deli`,weight:3,velocityClass:`B`,skuTarget:20,shelfLifeDays:21,casePack:6,source:`warehouse`,anchorRetailCents:352,segments:[`Classic Hummus`,`Guacamole`,`Fresh Salsa`,[`Olive Bar Mix`,1.4]],sizes:[[`10 oz`,1,1,11,6,11],[`17 oz`,1.5,.4,13,7,13]],brandMix:{national_value:1,natural:1,private_label:1,local:1},brands:[`big_sky_salsa`],kviSegments:[],tags:[`deli`,`snacks`,`trend_global`]},{id:`artisan_bread`,name:`Artisan Bread & Rolls`,department:`bakery`,weight:4,velocityClass:`A`,skuTarget:10,shelfLifeDays:3,casePack:1,source:`warehouse`,anchorRetailCents:311,segments:[[`French Baguette`,.75],`Sourdough Loaf`,`Ciabatta`,`Dinner Rolls 12 ct`,[`Bagels 6 ct`,.9]],sizes:[[`each`,1,1,15,10,35]],brandMix:{private_label:2},kviSegments:[],tags:[`bakery`,`in_store`]},{id:`pastries`,name:`Donuts & Pastries`,department:`bakery`,weight:4,velocityClass:`A`,skuTarget:10,shelfLifeDays:2,casePack:1,source:`warehouse`,anchorRetailCents:368,segments:[`Glazed Donuts 6 ct`,`Blueberry Muffins 4 ct`,`Butter Croissants 4 ct`,`Cinnamon Rolls 4 ct`,[`Danish`,.6]],sizes:[[`each`,1,1,22,8,15]],brandMix:{private_label:2},kviSegments:[],tags:[`bakery`,`breakfast`,`in_store`]},{id:`cakes_pies`,name:`Cakes & Pies`,department:`bakery`,weight:2,velocityClass:`B`,skuTarget:8,shelfLifeDays:4,casePack:1,source:`warehouse`,anchorRetailCents:983,segments:[[`Quarter Sheet Cake`,1.8],`Layer Cake`,[`Apple Pie`,.7],[`Cupcakes 12 ct`,.75]],sizes:[[`each`,1,1,25,12,25]],brandMix:{private_label:2},kviSegments:[],tags:[`bakery`,`celebration`,`in_store`]},{id:`bakery_cookies`,name:`Bakery Cookies & Brownies`,department:`bakery`,weight:3,velocityClass:`B`,skuTarget:8,shelfLifeDays:5,casePack:1,source:`warehouse`,anchorRetailCents:368,segments:[`Chocolate Chip Cookies 12 ct`,`Sugar Cookies 12 ct`,`Fudge Brownies 8 ct`,[`Cookie Platter`,2.4]],sizes:[[`each`,1,1,22,6,15]],brandMix:{private_label:2},kviSegments:[],tags:[`bakery`,`in_store`]},{id:`oral_care`,name:`Oral Care`,department:`hbc`,weight:3,velocityClass:`B`,skuTarget:60,shelfLifeDays:1095,casePack:12,source:`warehouse`,anchorRetailCents:286,segments:[`Toothpaste`,[`Toothbrush`,1.1],[`Mouthwash`,1.6],[`Dental Floss`,.9]],sizes:[[`single`,1,1,5,20,4],[`twin pack`,1.8,.4,10,20,4]],brandMix:{national_value:4,private_label:3,national_premium:2,natural:1},brands:[`glowbright`],kviSegments:[],tags:[`hbc`,`personal_care`]},{id:`hair_care`,name:`Hair Care`,department:`hbc`,weight:3,velocityClass:`C`,skuTarget:60,shelfLifeDays:1095,casePack:6,source:`warehouse`,anchorRetailCents:450,segments:[`Shampoo`,`Conditioner`,`2-in-1`,[`Styling Gel`,.8]],sizes:[[`12 oz`,1,1,7,20,4],[`28 oz`,1.8,.4,9,26,6]],brandMix:{national_value:4,private_label:3,national_premium:2,natural:1},brands:[`lumen`],kviSegments:[],tags:[`hbc`,`personal_care`]},{id:`body_care`,name:`Soap, Skin & Deodorant`,department:`hbc`,weight:3,velocityClass:`C`,skuTarget:60,shelfLifeDays:1095,casePack:6,source:`warehouse`,anchorRetailCents:450,segments:[`Body Wash`,[`Bar Soap 4 pk`,.8],`Hand Lotion`,[`Deodorant`,.9],[`Sunscreen`,1.6]],sizes:[[`standard`,1,1,7,20,5],[`value size`,1.7,.4,9,25,7]],brandMix:{national_value:3,private_label:2,national_premium:2,natural:1},brands:[`lumen`],kviSegments:[],tags:[`hbc`,`personal_care`,`seasonal_summer`]},{id:`otc_health`,name:`Pharmacy & Wellness`,department:`hbc`,weight:4,velocityClass:`B`,skuTarget:80,shelfLifeDays:730,casePack:6,source:`warehouse`,anchorRetailCents:614,segments:[`Pain Reliever`,`Cold and Flu`,[`Allergy Relief`,1.4],[`Antacid`,.8],[`Adhesive Bandages`,.6],[`Multivitamins`,1.3]],sizes:[[`regular`,1,1,8,12,4],[`value size`,1.8,.4,10,14,6]],brandMix:{national_value:4,private_label:2,natural:2,national_premium:1},kviSegments:[],tags:[`hbc`,`wellness`,`seasonal_winter`,`trend_wellness`]},{id:`diapers_wipes`,name:`Diapers & Wipes`,department:`hbc`,weight:2,velocityClass:`B`,skuTarget:40,shelfLifeDays:1095,casePack:4,source:`warehouse`,anchorRetailCents:1229,segments:[`Diapers Size 1`,`Diapers Size 3`,`Diapers Size 5`,[`Baby Wipes`,.3]],sizes:[[`jumbo pack`,1,1,35,25,20],[`mega box`,2.1,.35,40,35,25]],brandMix:{national_value:2,national_premium:2,private_label:2,natural:1},brands:[`bearcub`,`little_sprouts`],kviSegments:[`Diapers Size 3@jumbo pack`],tags:[`hbc`,`baby`,`bulky`]},{id:`feminine_shave`,name:`Feminine Care & Shaving`,department:`hbc`,weight:2,velocityClass:`C`,skuTarget:40,shelfLifeDays:1095,casePack:6,source:`warehouse`,anchorRetailCents:532,segments:[`Pads`,`Tampons`,[`Razors`,1.5],[`Shave Gel`,.6]],sizes:[[`regular`,1,1,12,15,8],[`value size`,1.8,.4,15,20,10]],brandMix:{national_value:3,private_label:2,national_premium:1,natural:1},kviSegments:[],tags:[`hbc`,`personal_care`]},{id:`housewares`,name:`Housewares`,department:`gm`,weight:2,velocityClass:`C`,skuTarget:40,shelfLifeDays:3650,casePack:6,source:`warehouse`,anchorRetailCents:491,segments:[`Food Storage Containers`,`Kitchen Utensils`,`Dish Sponges`,`Mixing Bowls`],sizes:[[`single`,1,1,20,10,15],[`set`,2.2,.3,30,15,20]],brandMix:{national_value:3,private_label:2,national_premium:1,natural:1},kviSegments:[],tags:[`gm`,`non_food`]},{id:`batteries_lighting`,name:`Batteries & Light Bulbs`,department:`gm`,weight:2,velocityClass:`C`,skuTarget:40,shelfLifeDays:3650,casePack:6,source:`warehouse`,anchorRetailCents:696,segments:[`AA Batteries`,`AAA Batteries`,[`9V Batteries`,.8],[`LED Light Bulbs`,.9]],sizes:[[`4 pack`,1,1,10,18,3],[`8 pack`,1.7,.4,14,20,3]],brandMix:{national_value:3,private_label:2,national_premium:1,natural:1},kviSegments:[],tags:[`gm`,`non_food`,`impulse`]},{id:`seasonal_gm`,name:`Seasonal & Outdoor`,department:`gm`,weight:2,velocityClass:`D`,skuTarget:40,shelfLifeDays:365,casePack:6,source:`warehouse`,anchorRetailCents:819,segments:[`Grilling Tools`,`Picnic Supplies`,`Holiday Decor`,[`Gift Wrap`,.6],[`Charcoal Briquets`,1.1]],sizes:[[`standard`,1,1,30,20,10],[`large`,1.8,.3,40,30,15]],brandMix:{national_value:2,private_label:2,national_premium:1},kviSegments:[],tags:[`gm`,`seasonal`,`grilling`]},{id:`party_disposable`,name:`Party & Disposables`,department:`gm`,weight:3,velocityClass:`C`,skuTarget:60,shelfLifeDays:3650,casePack:12,source:`warehouse`,anchorRetailCents:327,segments:[`Paper Plates`,`Plastic Cups`,`Plastic Cutlery`,[`Birthday Candles`,.6]],sizes:[[`regular`,1,1,25,10,25],[`bulk`,2,.4,28,20,28]],brandMix:{national_value:4,private_label:3,national_premium:2,natural:1},brands:[`evergreen_paper`],kviSegments:[],tags:[`gm`,`entertaining`,`non_food`]},{id:`pet_supplies`,name:`Pet Supplies`,department:`gm`,weight:1.5,velocityClass:`D`,skuTarget:30,shelfLifeDays:3650,casePack:6,source:`warehouse`,anchorRetailCents:573,segments:[`Dog Toys`,`Cat Toys`,`Pet Bowls`,`Leashes`],sizes:[[`standard`,1,1,15,20,8],[`large`,1.6,.3,20,25,10]],brandMix:{national_value:2,private_label:2,national_premium:1},brands:[`pawsome`],kviSegments:[],tags:[`gm`,`pet`,`non_food`]},{id:`domestic_beer`,name:`Domestic Beer`,department:`beer_wine`,weight:6,velocityClass:`A`,skuTarget:20,shelfLifeDays:120,casePack:2,source:`dsd_beer`,anchorRetailCents:1229,segments:[`Lager`,`Light Lager`,[`Amber Ale`,1.1]],sizes:[[`12 pk cans`,1,1,40,12,27],[`6 pk bottles`,.6,.5,20,24,14],[`24 pk cans`,1.8,.3,40,24,27]],brandMix:{dsd_beer:3},brands:[`lakeshore`],kviSegments:[],tags:[`beer`,`dsd`,`grilling`,`age_restricted`]},{id:`craft_beer`,name:`Craft & Import Beer`,department:`beer_wine`,weight:3,velocityClass:`B`,skuTarget:20,shelfLifeDays:120,casePack:4,source:`dsd_beer`,anchorRetailCents:901,segments:[`IPA`,`Pale Ale`,`Stout`,`Wheat Beer`,`Pilsner`],sizes:[[`6 pk`,1,1,20,24,14],[`12 pk`,1.75,.4,40,24,27]],brandMix:{dsd_beer:3},brands:[`iron_anvil`,`old_mill_ale`],kviSegments:[],tags:[`beer`,`dsd`,`age_restricted`,`trend_craft`]},{id:`seltzer_cider`,name:`Hard Seltzer & Cider`,department:`beer_wine`,weight:2,velocityClass:`B`,skuTarget:20,shelfLifeDays:180,casePack:4,source:`dsd_beer`,anchorRetailCents:1475,segments:[`Hard Seltzer Variety`,`Hard Cider`,[`Hard Lemonade`,.9]],sizes:[[`12 pk`,1,1,40,12,27],[`6 pk`,.55,.5,20,14,14]],brandMix:{dsd_beer:3,national_value:1,national_premium:1},brands:[`harbor_seltzer`],kviSegments:[],tags:[`beer`,`dsd`,`age_restricted`,`seasonal_summer`]},{id:`wine`,name:`Wine`,department:`beer_wine`,weight:4,velocityClass:`B`,skuTarget:20,shelfLifeDays:730,casePack:12,source:`warehouse`,anchorRetailCents:819,segments:[`Cabernet Sauvignon`,`Chardonnay`,`Pinot Grigio`,`Red Blend`,`Rose`,[`Sparkling Wine`,1.2]],sizes:[[`750 ml`,1,1,8,30,8],[`1.5 L`,1.6,.4,11,35,11]],brandMix:{national_value:1,national_premium:1,private_label:1},brands:[`red_fence_wines`,`arcadia_vineyards`],kviSegments:[],tags:[`wine`,`age_restricted`,`entertaining`]},{id:`bouquets`,name:`Fresh Bouquets`,department:`floral`,weight:3,velocityClass:`B`,skuTarget:15,shelfLifeDays:7,casePack:1,source:`produce`,anchorRetailCents:983,segments:[`Mixed Bouquet`,[`Dozen Roses`,1.7],`Sunflowers`,`Seasonal Bouquet`],sizes:[[`each`,1,1,25,50,25]],brandMix:{national_value:2,private_label:2,natural:1},brands:[`petal_and_stem`],kviSegments:[],tags:[`floral`,`celebration`]},{id:`potted_plants`,name:`Potted Plants`,department:`floral`,weight:1,velocityClass:`C`,skuTarget:15,shelfLifeDays:14,casePack:1,source:`produce`,anchorRetailCents:1229,segments:[[`Orchid`,1.4],[`Succulent`,.5],[`Potted Mum`,.8],`Fern`],sizes:[[`each`,1,1,18,30,18]],brandMix:{national_value:3,natural:1,private_label:1},brands:[`petal_and_stem`],kviSegments:[],tags:[`floral`,`seasonal`]},{id:`candy_gum`,name:`Candy & Gum`,department:`front_end`,weight:5,velocityClass:`A`,skuTarget:16,shelfLifeDays:365,casePack:24,source:`warehouse`,anchorRetailCents:155,segments:[`Chocolate Bar`,[`Chewing Gum`,.9],[`Mints`,1],`Gummy Candy`,`Peanut Butter Cups`],sizes:[[`single`,1,1,13,2,3],[`share size`,1.5,.4,15,3,4]],brandMix:{national_value:3,national_premium:1},kviSegments:[],tags:[`impulse`,`checkout`]},{id:`checkout_drinks`,name:`Checkout Cold Drinks`,department:`front_end`,weight:3,velocityClass:`A`,skuTarget:15,shelfLifeDays:270,casePack:24,source:`dsd_soda`,anchorRetailCents:180,segments:[`Cola 20 oz`,[`Spring Water 20 oz`,.75],[`Energy Drink 16 oz`,1.4],`Iced Tea 20 oz`],sizes:[[`single`,1,1,7,22,7]],brandMix:{dsd_soda:3,national_value:1,national_premium:1},kviSegments:[],tags:[`impulse`,`checkout`,`dsd`,`beverage`]},{id:`magazines`,name:`Magazines & Puzzles`,department:`front_end`,weight:1,velocityClass:`D`,skuTarget:15,shelfLifeDays:14,casePack:4,source:`warehouse`,anchorRetailCents:491,segments:[`Celebrity Weekly`,`Home and Garden`,`Puzzle Book`],sizes:[[`issue`,1,1,21,28,1]],brandMix:{national_value:3,national_premium:2,natural:1,private_label:1},brands:[`nightowl_news`],kviSegments:[],tags:[`impulse`,`checkout`,`non_food`]},{id:`bulk_foods`,name:`Bulk Foods`,department:`grocery`,weight:1.5,velocityClass:`C`,skuTarget:45,shelfLifeDays:180,casePack:1,source:`warehouse`,anchorRetailCents:449,segments:[`Raw Almonds`,`Trail Mix`,`Rolled Oats`,[`Granola`,1.1],[`Dried Mango`,1.4],`Yogurt Pretzels`,[`Jasmine Rice`,.5],[`Black Beans`,.45]],sizes:[[`per lb`,1,1,14,20,6]],brandMix:{natural:3,private_label:3,national_value:1,national_premium:1},brands:[`prairie_scoop`],kviSegments:[],tags:[`bulk`,`dry`,`natural`,`fixture_bulk_bins`]},{id:`international_foods`,name:`International Aisle`,department:`grocery`,weight:2.5,velocityClass:`C`,skuTarget:75,shelfLifeDays:540,casePack:12,source:`warehouse`,anchorRetailCents:329,segments:[`Coconut Milk`,`Red Curry Paste`,`Soy Sauce`,`Instant Ramen`,`Basmati Rice`,`Harissa`,`Mole Sauce`,`Pickled Ginger`],sizes:[[`13.5 oz`,1,1,7.5,11,7.5],[`20 oz`,1.4,.6,7,20,7]],brandMix:{national_value:2,national_premium:2,private_label:2},brands:[`jade_harbor`,`caravel_spice`],kviSegments:[],tags:[`international`,`trend_global`,`shelf_stable`]},{id:`spice_blends`,name:`Spice Blends & Rubs`,department:`grocery`,weight:1,velocityClass:`D`,skuTarget:30,shelfLifeDays:720,casePack:6,source:`warehouse`,anchorRetailCents:549,segments:[`Taco Seasoning`,`Steak Rub`,`Everything Bagel Blend`,`Curry Powder`,`Italian Herbs`],sizes:[[`2.5 oz`,1,1,5,10,5]],brandMix:{national_premium:3,private_label:3,national_value:1,natural:1},brands:[`caravel_spice`],kviSegments:[],tags:[`dry`,`baking`,`grilling`,`fixture_spice_wall`]},{id:`pet_treats`,name:`Pet Treats & Toys`,department:`grocery`,weight:1.5,velocityClass:`C`,skuTarget:45,shelfLifeDays:365,casePack:8,source:`warehouse`,anchorRetailCents:449,segments:[`Dog Biscuits`,`Dental Chews`,`Cat Treats`,`Jerky Strips`],sizes:[[`10 oz`,1,1,15,22,6],[`24 oz`,1.9,.5,20,28,8]],brandMix:{national_value:3,national_premium:2,private_label:2,natural:1},brands:[`pawsome`,`barkley_bend`],kviSegments:[],tags:[`pet`,`non_food`]},{id:`seasonal_candy`,name:`Seasonal Candy`,department:`grocery`,weight:1.5,velocityClass:`D`,skuTarget:45,shelfLifeDays:270,casePack:12,source:`warehouse`,anchorRetailCents:399,segments:[`Holiday Chocolates`,`Candy Corn`,`Peppermint Bark`,`Egg Candy`,`Gift Tin`],sizes:[[`10 oz bag`,1,1,16,22,5],[`gift box`,2.4,.4,20,20,6]],brandMix:{national_value:3,private_label:2,national_premium:1},brands:[`sugar_pine`],kviSegments:[],tags:[`seasonal`,`snacks`,`impulse`,`fixture_seasonal_pallet`]},{id:`prepared_meals`,name:`Prepared Meals & Meal Kits`,department:`deli`,weight:3,velocityClass:`B`,skuTarget:20,shelfLifeDays:4,casePack:6,source:`warehouse`,anchorRetailCents:899,segments:[`Chicken Parmesan`,`Beef Stroganoff`,[`Salmon Meal Kit`,1.4],[`Family Lasagna`,1.2],`Veggie Bowl`],sizes:[[`single`,1,1,18,6,14],[`family`,2.6,.4,28,8,22]],brandMix:{private_label:2,local:1},brands:[`nonnas_kitchen`],kviSegments:[],tags:[`deli`,`prepared`,`trend_convenience`,`perishable`]},{id:`sushi`,name:`Sushi`,department:`deli`,weight:1.5,velocityClass:`C`,skuTarget:20,shelfLifeDays:2,casePack:6,source:`local`,anchorRetailCents:799,segments:[`California Roll`,`Spicy Tuna Roll`,[`Salmon Nigiri`,1.2],[`Veggie Roll`,.8],[`Rainbow Roll`,1.3]],sizes:[[`8 pc`,1,1,20,5,11],[`party tray`,3.2,.25,30,6,22]],brandMix:{local:1,national_value:1,national_premium:1},brands:[`tidewave_sushi`],kviSegments:[],tags:[`deli`,`prepared`,`seafood`,`perishable`,`fixture_sushi_kiosk`]},{id:`hot_foods`,name:`Hot Foods & Rotisserie`,department:`deli`,weight:4,velocityClass:`A`,skuTarget:20,shelfLifeDays:1,casePack:1,source:`warehouse`,anchorRetailCents:799,segments:[`Rotisserie Chicken`,[`Fried Chicken 8 pc`,1.25],[`Mac and Cheese`,.7],[`Pizza Slice`,.45],[`Soup of the Day`,.6],[`Wings`,1.1]],sizes:[[`each`,1,1,20,12,16],[`family`,2.2,.35,28,14,22]],brandMix:{private_label:2,national_value:1},kviSegments:[`Rotisserie Chicken@each`],tags:[`deli`,`prepared`,`hot`,`trend_convenience`,`fixture_hot_bar`]},{id:`olive_antipasto`,name:`Olives & Antipasto`,department:`deli`,weight:1,velocityClass:`C`,skuTarget:20,shelfLifeDays:14,casePack:1,source:`warehouse`,anchorRetailCents:999,segments:[`Castelvetrano Olives`,`Kalamata Olives`,`Stuffed Peppers`,[`Marinated Mozzarella`,1.2],`Antipasto Mix`],sizes:[[`per lb`,1,1,12,6,12]],brandMix:{private_label:2,national_premium:2,national_value:1},brands:[`villa_serena`],kviSegments:[],tags:[`deli`,`entertaining`,`fixture_olive_bar`]},{id:`coffee_bar_drinks`,name:`Coffee Bar Drinks`,department:`bakery`,weight:2,velocityClass:`A`,skuTarget:10,shelfLifeDays:1,casePack:1,source:`warehouse`,anchorRetailCents:425,segments:[`Latte`,`Cappuccino`,[`Drip Coffee`,.55],`Cold Brew`,`Chai Latte`,[`Hot Cocoa`,.8]],sizes:[[`12 oz`,1,1,8,12,8],[`16 oz`,1.18,.7,9,15,9]],brandMix:{private_label:1},brands:[`pine_street_roasters`],kviSegments:[],tags:[`beverage`,`in_store`,`breakfast`,`fixture_coffee_bar`]},{id:`baby_formula`,name:`Baby Formula`,department:`hbc`,weight:1.5,velocityClass:`B`,skuTarget:30,shelfLifeDays:540,casePack:6,source:`warehouse`,anchorRetailCents:2899,segments:[`Infant Formula`,`Sensitive Formula`,[`Toddler Formula`,.8]],sizes:[[`12.4 oz`,1,1,11,15,11],[`22 oz`,1.6,.6,13,18,13]],brandMix:{national_value:2,national_premium:2,private_label:2,natural:1},brands:[`bearcub`,`little_sprouts`],kviSegments:[],tags:[`hbc`,`baby`,`high_theft`]},{id:`kitchenware`,name:`Kitchen Gadgets`,department:`gm`,weight:1.5,velocityClass:`C`,skuTarget:30,shelfLifeDays:3650,casePack:6,source:`warehouse`,anchorRetailCents:699,segments:[`Vegetable Peeler`,`Can Opener`,`Silicone Spatula`,`Measuring Cups`,[`Food Storage Set`,1.8],`Oven Mitt`],sizes:[[`each`,1,1,8,25,3]],brandMix:{national_value:3,private_label:2,national_premium:1,natural:1},brands:[`kettlewood`],kviSegments:[],tags:[`gm`,`non_food`,`kitchen`,`fixture_clip_strip`]},{id:`greeting_cards`,name:`Greeting Cards`,department:`gm`,weight:1,velocityClass:`D`,skuTarget:30,shelfLifeDays:3650,casePack:6,source:`warehouse`,anchorRetailCents:449,segments:[`Birthday`,`Sympathy`,`Thank You`,`Anniversary`,`Get Well`,`Holiday`],sizes:[[`card`,1,1,13,18,1]],brandMix:{national_value:3,private_label:2,national_premium:1,natural:1},brands:[`inkwell_lane`],kviSegments:[],tags:[`gm`,`celebration`,`non_food`]},{id:`floral_arrangements`,name:`Floral Arrangements`,department:`floral`,weight:1,velocityClass:`C`,skuTarget:15,shelfLifeDays:7,casePack:1,source:`produce`,anchorRetailCents:2999,segments:[`Rose Dozen`,`Spring Arrangement`,[`Orchid Pot`,1.2],`Sympathy Spray`],sizes:[[`each`,1,1,25,45,25]],brandMix:{national_value:2,private_label:2,natural:1},brands:[`petal_and_stem`],kviSegments:[],tags:[`floral`,`celebration`,`premium`,`fixture_floral_cooler`]}]},qi={Void:0,Sales:1,Backroom:2},Ji=[[0,1],[-1,0],[0,-1],[1,0]],Yi={front:[0,1],back:[0,-1],left:[-1,0],right:[1,0]},Xi=e=>(Math.round(e)%4+4)%4;function Zi(e,t,n,r){let i=Xi(r)%2==1;return{x:t,y:n,w:i?e.footprint.d:e.footprint.w,h:i?e.footprint.w:e.footprint.d}}function Qi(e,t){let n=e.access.includes(`all`)?[`front`,`back`,`left`,`right`]:e.access.filter(e=>e!==`all`),r=Xi(t);return n.map(e=>{let[t,n]=Yi[e];for(let e=0;e<r;e++)[t,n]=[-n,t];return[t+0,n+0]})}var $i=e=>Ji[Xi(e)],ea=[`wall`,`hang`,`mat`];function ta(e,t){let n=Math.max(0,Math.max(e.x,t.x)-Math.min(e.x+e.w,t.x+t.w)),r=Math.max(0,Math.max(e.y,t.y)-Math.min(e.y+e.h,t.y+t.h));return Math.hypot(n,r)}var na=class e{file;rules;fixtures;w=0;h=0;stage;salesFloorSqFt=0;area=new Uint8Array;wall=new Uint8Array;keepClear=new Uint8Array;zone=new Int16Array;occupant=new Int32Array;mounted={wall:new Int32Array,hang:new Int32Array,mat:new Int32Array};doors=[];walls=[];areas=[];zones=[];instances=new Map;roomGeo=null;roomCell=new Int32Array;roomFloors=new Map;constructor(e,t,n,r=e.stage){this.file=e,this.rules=t,this.fixtures=n,this.stage=r,this.buildGeometry(r)}get cellM(){return this.file.cellM}get clearanceCells(){return Math.round(this.rules.aisleClearanceM/this.file.cellM)}idx(e,t){return t*this.w+e}inBounds(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h}buildGeometry(e){let t=this.file,n=t.expansions.filter(t=>t.toStage<=e).sort((e,t)=>e.toStage-t.toStage),r=n[n.length-1];this.stage=e,this.w=r?r.grid.w:t.grid.w,this.h=r?r.grid.h:t.grid.h,this.salesFloorSqFt=r?r.salesFloorSqFt:t.salesFloorSqFt;let i=this.w*this.h;this.area=new Uint8Array(i),this.wall=new Uint8Array(i),this.keepClear=new Uint8Array(i),this.zone=new Int16Array(i).fill(-1),this.doors=[],this.walls=[],this.areas=[],this.zones=[];let a=(e,t)=>{for(let n=Math.max(0,e.y);n<Math.min(this.h,e.y+e.h);n++)for(let r=Math.max(0,e.x);r<Math.min(this.w,e.x+e.w);r++)t(this.idx(r,n))},o=(e,t,n,r,i)=>{for(let t of e){this.areas.push(t);let e=t.kind===`sales`?qi.Sales:qi.Backroom;a(t,t=>{this.area[t]=e})}for(let e of t)a(e,e=>{this.wall[e]=0});for(let e of n)this.walls.push(e),a(e,e=>{this.wall[e]=1});for(let e of r){this.doors.push(e),a(e,e=>{this.wall[e]=0});for(let t of e.clear)a(t,e=>{this.keepClear[e]=1})}for(let e of i){this.zones.push(e);let t=this.fixtures.departmentIndex(e.department);a(e,e=>{this.zone[e]=t})}};o(t.areas,[],t.walls,t.doors,t.zones);for(let e of n)o(e.areas,e.removeWalls,e.walls,e.doors,e.zones);this.roomCell=new Int32Array(i),this.roomFloors.clear();let s=this.roomGeo;if(s){for(let e of s.floors)this.roomFloors.set(e.id,{policy:e.policy,name:e.name}),a(e.rect,t=>{this.roomCell[t]=e.id});o([],[],s.walls,s.doors,[])}this.walls=this.walls.filter(e=>this.rectHasWall(e)),this.occupant=new Int32Array(i);for(let e of ea)this.mounted[e]=new Int32Array(i);for(let e of this.instances.values())this.stamp(e,e.id)}setRooms(e){this.roomGeo=e,this.buildGeometry(this.stage)}rectHasWall(e){for(let t=e.y;t<e.y+e.h;t++)for(let n=e.x;n<e.x+e.w;n++)if(this.inBounds(n,t)&&this.wall[this.idx(n,t)])return!0;return!1}wallRuns(){let e=[];for(let t=0;t<this.h;t++){let n=0;for(;n<this.w;){if(!this.wall[this.idx(n,t)]){n++;continue}let r=n;for(;n<this.w&&this.wall[this.idx(n,t)];)n++;e.push({x:r,y:t,w:n-r,h:1})}}let t=[],n=new Map;for(let r of e){let e=`${r.x}:${r.w}`,i=n.get(e);if(i&&i.y+i.h===r.y){i.h++;continue}let a={...r};t.push(a),n.set(e,a)}return t}defOf(e){return this.fixtures.get(e.fixtureId)}rectOf(e){return Zi(this.defOf(e),e.x,e.y,e.rot)}stamp(e,t){let n=this.defOf(e),r=Zi(n,e.x,e.y,e.rot),i=n.mount?this.mounted[n.mount.on]:this.occupant;for(let e=r.y;e<r.y+r.h;e++)for(let n=r.x;n<r.x+r.w;n++)this.inBounds(n,e)&&(i[this.idx(n,e)]=t)}add(e){this.instances.set(e.id,e),this.stamp(e,e.id)}remove(e){let t=this.instances.get(e);if(t)return this.stamp(t,0),this.instances.delete(e),t}clear(){this.instances.clear(),this.occupant.fill(0);for(let e of ea)this.mounted[e].fill(0)}instanceAt(e,t){if(!this.inBounds(e,t))return;let n=this.occupant[this.idx(e,t)];return n?this.instances.get(n):void 0}mountedAt(e,t,n){if(!this.inBounds(t,n))return;let r=this.mounted[e][this.idx(t,n)];return r?this.instances.get(r):void 0}anyAt(e){return this.occupant[e]||this.mounted.wall[e]||this.mounted.hang[e]||this.mounted.mat[e]}mountHeight(e,t){let n=e.mount;if(!n)return 0;if(n.on===`mat`)return n.atM;let r=this.fixtures.mounts[n.on],i=0;for(let e=t.y;e<t.y+t.h;e++)for(let n=t.x;n<t.x+t.w;n++){let t=this.instanceAt(n,e);t&&(i=Math.max(i,this.defOf(t).heightM))}return!r||i<=0?n.atM:Math.max(n.atM,Math.min(i+r.gapM,r.topM-e.heightM))}hangsAt(e){return this.mountHeight(this.defOf(e),this.rectOf(e))}wallBehind(t,n){let[r,i]=$i(n),a=e.strip(t,-r,-i,1),o=this.entrances()[0];for(let e=a.y;e<a.y+a.h;e++)for(let t=a.x;t<a.x+a.w;t++){if(!this.inBounds(t,e)||!this.wall[this.idx(t,e)])return`Hangs on a wall: point at one with room for its whole width.`;if(o&&o.h===1&&e===o.y)return`The storefront is glass: hang it on a side or back wall.`}return``}nearestWallSpot(e,t,n,r,i){let a=null,o=1/0;for(let s=0;s<4;s++){let c=Xi(r+s),l=Zi(e,0,0,c),[u]=$i(c),d=t-Math.floor(l.w/2),f=n-Math.floor(l.h/2);for(let e=-i;e<=i;e++)for(let t=-i;t<=i;t++){let n=Math.hypot(e,t*1.5)+(s?.5:0);if(n>=o)continue;let r={x:d+(u?e:t),y:f+(u?t:e),w:l.w,h:l.h};!this.wallBehind(r,c)&&this.openFloor(r)&&(a={x:r.x,y:r.y,rot:c},o=n)}}return a}openFloor(e){for(let t=e.y;t<e.y+e.h;t++)for(let n=e.x;n<e.x+e.w;n++){if(!this.inBounds(n,t))return!1;let e=this.idx(n,t);if(this.wall[e]||this.area[e]!==qi.Sales)return!1}return!0}zoneAt(e){let t=Math.min(this.w-1,Math.max(0,e.x+Math.floor(e.w/2))),n=Math.min(this.h-1,Math.max(0,e.y+Math.floor(e.h/2)));return this.zone[this.idx(t,n)]}resolveDepartment(e,t){let n=this.fixtures.candidateDepartments(e.id);if(n.length===0)return-1;if(n.length===1)return n[0];let r=this.zoneAt(t);if(r>=0&&n.includes(r))return r;let i=this.fixtures.departmentIndex(e.department);return n.includes(i)?i:n[0]}departmentOf(e){return this.resolveDepartment(this.defOf(e),this.rectOf(e))}blocked(e,t,n){if(!this.inBounds(e,t))return!0;let r=this.idx(e,t);if(this.wall[r]||this.area[r]===qi.Void)return!0;let i=this.occupant[r];return i!==0&&i!==n}clearanceCellsOnSide(e,t,n,r,i){let a=r,o=t===0?e.w:e.h;for(let r=0;r<o;r++){let o=t>0?e.x+e.w:t<0?e.x-1:e.x+r,s=n>0?e.y+e.h:n<0?e.y-1:e.y+r,c=0;for(;c<a&&!this.blocked(o+t*c,s+n*c,i);)c++;if(c<a&&(a=c),a===0)break}return a}static strip(e,t,n,r){return t>0?{x:e.x+e.w,y:e.y,w:r,h:e.h}:t<0?{x:e.x-r,y:e.y,w:r,h:e.h}:n>0?{x:e.x,y:e.y+e.h,w:e.w,h:r}:{x:e.x,y:e.y-r,w:e.w,h:r}}laneNumbers(e=`checkstand_belt`){let t=[...this.instances.values()].filter(t=>t.fixtureId===e).map(e=>({id:e.id,r:this.rectOf(e)}));return t.sort((e,t)=>e.r.x*2+e.r.w-(t.r.x*2+t.r.w)||e.r.y*2+e.r.h-(t.r.y*2+t.r.h)||e.id-t.id),new Map(t.map((e,t)=>[e.id,t+1]))}entrances(){return this.doors.filter(e=>e.kind===`entrance`)}check(t,n,r,i,a,o=0){let s=this.fixtures.get(t),c=[],l=[];if(!s)return{ok:!1,errors:[`Unknown fixture '${t}'.`],warnings:l,costCents:0,rect:{x:n,y:r,w:1,h:1},department:-1};let u=Zi(s,Math.round(n),Math.round(r),i),d=this.resolveDepartment(s,u),f=s.area===`sales`?qi.Sales:qi.Backroom,p=!1,m=!1,h=!1,g=!1,_=0,v=0;for(let e=u.y;e<u.y+u.h;e++)for(let t=u.x;t<u.x+u.w;t++){if(!this.inBounds(t,e)){p=!0;continue}let n=this.idx(t,e);this.roomCell[n]&&this.roomFloors.get(this.roomCell[n])?.policy!==`all`&&(v=this.roomCell[n]),this.wall[n]?h=!0:this.area[n]===qi.Void?p=!0:this.area[n]!==f&&(m=!0),this.keepClear[n]&&(g=!0);let r=s.mount?this.mounted[s.mount.on][n]:this.occupant[n];r&&r!==o&&(_=r)}if(s.mount&&(g=!1),s.mount?.on===`wall`&&!p&&!h&&!m){let e=this.wallBehind(u,i);e&&c.push(e)}if(p&&c.push(`Outside the store floor.`),h&&c.push(`Overlaps a wall.`),m&&c.push(s.area===`sales`?`Belongs on the sales floor, not in the back room.`:`Belongs in the back room, not on the sales floor.`),g&&c.push(`Blocks a doorway (keep the door path clear).`),_&&c.push(`Overlaps ${this.fixtures.get(this.instances.get(_).fixtureId)?.name??`a fixture`}.`),v){let e=this.roomFloors.get(v);c.push(e.policy===`building`?`The ${e.name} is under construction.`:`The ${e.name} holds no fixtures.`)}if(s.level>a&&c.push(this.fixtures.unlockInfo(s.level).text+`.`),c.length===0&&!s.mount){let t=this.clearanceCells,n=this.cellM;for(let[e,r]of Qi(s,i)){let i=this.clearanceCellsOnSide(u,e,r,t,o);i<t&&l.push(`Aisle ${(i*n).toFixed(1)} m on one side (needs ${this.rules.aisleClearanceM} m).`)}let r=new Set;for(let n=u.y-t;n<u.y+u.h+t;n++)for(let i=u.x-t;i<u.x+u.w+t;i++){if(!this.inBounds(i,n))continue;let a=this.occupant[this.idx(i,n)];if(!a||a===o||r.has(a))continue;r.add(a);let s=this.instances.get(a),c=this.defOf(s),d=this.rectOf(s);for(let[n,r]of Qi(c,s.rot))if(ra(e.strip(d,n,r,t),u)){l.push(`Narrows the aisle in front of ${c.name}.`);break}}let a=this.fixtures.candidateDepartments(s.id),c=this.zoneAt(u);a.length&&c>=0&&!a.includes(c)&&l.push(`${s.name} sells ${a.map(e=>this.fixtures.departmentName(e)).join(` / `)}; this is the ${this.fixtures.departmentName(c)} zone.`),d>=0&&s.area===`sales`&&l.push(...this.adjacencyWarnings(d,u,o))}return{ok:c.length===0,errors:c,warnings:l,costCents:s.costCents,rect:u,department:d}}adjacencyWarnings(e,t,n=0){let r=[],i=this.fixtures.catalog.departments[e]?.id;for(let e of this.rules.avoid){let a=e.a===i?e.b:e.b===i?e.a:null;if(!a)continue;let o=this.fixtures.departmentIndex(a),s=e.minM/this.cellM;for(let i of this.instances.values())if(i.id!==n&&this.defOf(i).area===`sales`&&ta(this.rectOf(i),t)<s&&this.departmentOf(i)===o){r.push(e.message);break}}let a=this.entrances()[0];if(a){let e=a.x+a.w/2,n=a.y+a.h/2,o=Math.hypot(t.x+t.w/2-e,t.y+t.h/2-n)*this.cellM;for(let e of this.rules.entrance)e.department===i&&(e.maxM!==void 0&&o>e.maxM&&r.push(e.message),e.minM!==void 0&&o<e.minM&&r.push(e.message))}return r}},ra=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h,ia={_comment:`The shelf set as a shopper sees it (web/src/game/fixtures/shelfSet.ts; VISUAL_DIRECTION 6.4b 'Shelf set, 2026-11-18'): gondola hardware, the brand-block arrangement of a section, shelf dressing and the imperfection of a worked shelf. View only: the sim's planogram (planogram_rules.json, sim/store/shelfFill.ts) deals SKUs, facings and capacity; this file only says where a dealt block stands on its section and what hardware carries it. Lengths in metres.`,version:1,hardware:{_comment:`A US gondola (Lozier-style): 4 ft sections on slotted uprights (slots 1 in on centre), a pegboard back (1/4 in holes 1 in on centre), a base deck on a 6 in kickplate, shelf decks with a 1 1/4 in ticket channel on the front edge, a bracket under each shelf end. Colours are the enamel and vinyl of a mid-market independent; the channel is a mid grey so white tags read against it.`,colors:{enamel:`#e7e3da`,deck:`#dcd8cf`,back:`#d6d0c4`,hole:`#4a4a48`,slot:`#26272a`,kick:`#4b4c50`,channel:`#9aa0a6`,channelLip:`#787d84`,wire:`#c5c9ce`,header:`#b8232a`,headerText:`#ffffff`,headerAccent:`#ffd31a`},pegboard:{pitchM:.0254,holeM:.0064,tileHoles:24},upright:{widthM:.032,proudM:.035,slotPitchM:.0254},deck:{channelM:.032,channelProudM:.012,bracketDropM:.045,bracketThickM:.006,endGapM:.006},endcapHeader:{fixtureIds:[`endcap`],heightM:.2,riseM:.11,text:`WEEKLY SPECIALS`,sub:`this week only`}},brandBlocks:{_comment:`A category's blocks on a section are re-laid as vertical brand blocks (a planogrammer's 'brand block vertical, segment horizontal'): the brands, in the sim's order (leader first, the private label right after it), take strips across the section in proportion to their linear need; a brand too small for a strip of its own shares one with its neighbours, stacked top to bottom by tier (tierRise: higher stands higher). Inside a brand the smallest packs stand highest and the largest on the lowest shelf, variants side by side. Only positions change: every block keeps its SKU and the sim's facings as its target, and a section keeps exactly its blocks. minRows: a region of fewer shelves keeps the sim's order. minBlocksPerRow: a strip holds at least this many blocks per shelf it spans. stripGapM: the gap between strips (a finger's width, as a divider would leave).`,enabled:!0,minRows:2,minBlocksPerRow:1,stripGapM:.012,tierRise:{national_premium:3,natural:3,local:3,national_value:2,dsd:2,private_label:1}},decks:{_comment:`Where the shelves sit (fixtures/shelfDecks.ts; VISUAL_DIRECTION 6.4, the real-store standard). Decks hang in notches of notchM; each is set to the tallest goods on it plus fingerM (never more than maxAirM over them, the open top deck excepted); the shortest goods on a deck are at least minShare of the tallest, or stacked up to it. Bays side by side in one category share their deck lines. topOverM: how far goods on the top deck may stand over the uprights; topDeckUnderM: the top deck's notch is at least this far under them. pegGapM: air under a hanging row. A pack is never scaled to fit.`,enabled:!0,notchM:.025,fingerM:.04,maxAirM:.09,minShare:.75,minDecks:2,maxDecks:7,relax:[.66,.55,.4],topStockM:.4,pegGapM:.03,topOverM:.1,topDeckUnderM:.12},rows:{_comment:"Every row behind the front is a true copy of the pack. Drawn everywhere: the front, the open top deck and what a deck shows past the shallower one above it. Within packagingHero.backRadiusM of an eye-level camera also the first `seen` rows of every column (by low-poly shape) and the whole depth where a block ends. shortShare of the columns are a unit short: the front one is sold, or the top one of a stack.",seen:{box:2,bag:3,can:3,jar:3,tub:2,jug:3,bottle:4,wine:4},shortShare:.05},pegs:{_comment:`Hang-tab product hangs: a row whose blocks are all hang items (a shape family in families) loses its shelf deck and gets a peg hook per facing off the pegboard, with a ticket rail on two arms under the row at the hook tips (the tag stays under the first facing). The pack's bottom hangs at the shelf notch. hookM: hook length; maxPerHook: packs shown on a hook; the base deck is never a peg row.`,enabled:!0,families:[`bag_peg`,`blister_card`],hookM:.2,hookThickM:.004,holeDropM:.014,maxPerHook:6,railThickM:.008},dressing:{_comment:`What a set-up crew adds to a shelf: a wire front fence on shelves of loose packs (families), a divider between the facings of packs that slump (families), by shape family. maxBars caps the instanced bars a store spends on dressing (decks and hooks are not counted).`,fence:{families:[`bag_standup`,`pouch_spout`,`pack_round`,`gum_pack`,`candy_roll`,`tube`,`stick`,`bottle_pill`],heightM:.045,wireM:.004,postPitchM:.15},dividers:{families:[`bag_pillow`,`bag_standup`,`bag_sack`,`bag_coffee`,`pouch_spout`,`pack_soft`,`pack_round`],heightM:.07,thickM:.003,depthShare:.92},trays:{_comment:`stacked cans stand in their case cut down to a tray: a printed lip of lipM under each layer, in the brand's colour`,families:[`can`],lipM:.02,thickM:.002},maxBars:4e4},stacking:{_comment:`Short stackable packs are stacked, as a set-up crew stacks canned vegetables three high: families gives the most layers per shape family, for a pack no taller than maxPackM (its own limit where maxPackByFamilyM lists one) and a stack no taller than maxStackM. How many it takes is the deck's height (decks).`,enabled:!0,families:{can:4,tub:3,tub_square:2,box:3,box_flat:5,box_tissue:3,pint:3,cup_yogurt:3,carton_handle:3,pack_round:5,pack_soft:3,canister:2,candy_bar:2,bag_bread:2,jar:2,jar_spice:2},maxPackM:.15,maxPackByFamilyM:{jar:.135,bag_bread:.14},maxStackM:.36},imperfection:{_comment:`Fronted, not rendered: fronts stand within pullM of the lip. Round packs turned off their facing are packagingHero.turnedShare in planogram_rules.json; columns a unit short are rows.shortShare; holes come from the sim's stock.`,pullM:.008},caseLabels:{_comment:`Printed labels on the stock baked into cases (fixtures/caseLabels.ts): one atlas of pagePx with cellPx cells rides on the stock material (no extra draw). A case item prints one of brandsPerItem brands its category carries (the store brand among them when the category has a private label) on one of variantsPerItem of its segments.`,pagePx:2048,cellPx:128,brandsPerItem:3,variantsPerItem:2},shade:{_comment:"The shade a stocked shelf throws on itself (fixtures/shelfPackagingView.ts): the store's lights cast no shadow between packs, so the pack materials carry it. rowDark: how much light a pack `rowDepth` rows behind the front loses (its top keeps most of it: topKeep), so a shelf has depth and an empty facing reads as a dark gap; contact: loss at a pack's foot over the first contactM share of its height; gapRound / gapBox: loss on the side of a round pack or a box, where neighbours stand close; deckTop / deckUnder: how bright a shelf deck's top and underside stay. The faces that look at the aisle keep their full brightness.",rowDark:.55,rowDepth:3.2,topKeep:.7,contact:.3,contactShare:.07,gapRound:.42,gapBox:.2,deckTop:.84,deckUnder:.5},variantTone:{_comment:`A variant's colour is pulled toward the label's ground (towardGround of the way) so a brand block still reads as one block from the aisle; it keeps at least minContrast against the ground so the band is still seen.`,towardGround:.45,minContrast:1.35},shelfTag:{_comment:`The shelf tag's print (shelfPackagingView.ts drawShelfTag / tagText.ts): the price large at the right, the brand and item, the size, a unit price in an orange box (per oz, per ct, per fl oz ... from the size text), and a barcode block with the item code. unitOrder: the units a size text is read in, first match wins.`,unitPriceBox:`#f6a21a`,barcode:!0}};Object.assign(Je,ia.variantTone);function aa(e,t,n,r=.045){let i=[],a=Y.baseKickH;for(let n=0;n<e.length;n++){i.push(a);let o=a+e[n]+r+Y.shelfT;if(n+1<e.length&&o+e[n+1]>t)break;a=o}return{depths:i.map((e,t)=>n[Math.min(t,n.length-1)]),heights:i}}var Y={sectionWidth:1.219,uprightW:.05,shelfT:.03,priceChannelH:.032,baseKickH:.15,backPanelT:.03},oa=[.46,.41,.36,.33,.33,.3,.3],sa={sections:4,height:1.83,sides:[{depths:[.46,.41,.36,.33,.33],heights:[.15,.56,.92,1.24,1.54]},{depths:[.46,.41,.36,.33,.33],heights:[.15,.56,.92,1.24,1.54]}]},ca={store_white:{steel:15328733,deck:14276303,back:15921128,metal:.08},black:{steel:2039842,deck:2763566,back:3158324,metal:.25},platinum:{steel:12106688,deck:12896204,back:14211805,metal:.4},bronze:{steel:5916210,deck:7034174,back:9073752,metal:.35},wood_top:{steel:2763566,deck:11107151,back:14271395,metal:.2},two_tone:{steel:2039842,deck:14276303,back:15921128,metal:.2}};function la(e=15328733,t){let n=t?ca[t]:void 0;return{steel:new z({color:n?n.steel:e,roughness:n&&n.metal>.3?.35:.45,metalness:n?n.metal:.08}),deck:new z({color:n?n.deck:14276303,roughness:t===`wood_top`?.7:.5,metalness:t===`wood_top`?0:.05}),backPanel:new z({color:n?n.back:15921128,roughness:.7}),kick:new z({color:5921374,roughness:.6}),priceChannel:new z({color:16250869,roughness:.35})}}function ua(e,t){let n=new Ke;n.name=`Gondola`;let r=[],i=e.sections*Y.sectionWidth,a=e.sides.length>1?[1,-1]:[1],o=Y.backPanelT,s=(e,t,r,i,a,o,s)=>{let c=new H(new Oe(e,t,r),i);return c.position.set(a,o,s),c.castShadow=!0,c.receiveShadow=!0,n.add(c),c};s(i,e.height-Y.baseKickH,o,t.backPanel,0,Y.baseKickH+(e.height-Y.baseKickH)/2,0);for(let n=0;n<=e.sections;n++){let r=-i/2+n*Y.sectionWidth;s(Y.uprightW,e.height,o+.06,t.steel,r,e.height/2,0);for(let n of a)s(.014,e.height-Y.baseKickH-.06,.003,t.kick,r,Y.baseKickH+(e.height-Y.baseKickH-.06)/2,n*(o/2+.031))}for(let n of a){let a=e.sides[n===1?0:1],c=a.depths[0],l=n*(c-.02);s(i,Y.baseKickH,.04,t.kick,0,Y.baseKickH/2,l);for(let e of[-1,1])s(.012,Y.baseKickH-Y.shelfT,c-.02,t.kick,e*(i/2-.006),(Y.baseKickH-Y.shelfT)/2,n*(o/2+(c-.02)/2));for(let c=0;c<a.heights.length;c++){let l=a.depths[c],u=a.heights[c],d=n*(o/2+l/2);s(i-.01,Y.shelfT,l,c===0?t.deck:t.steel,0,u-Y.shelfT/2,d),s(i-.01,Y.priceChannelH,.012,t.priceChannel,0,u-Y.shelfT/2-.004,n*(o/2+l)+n*.006),s(i-.01,.012,.02,t.kick,0,u-Y.shelfT-.006,n*(o/2+l-.01));for(let d=0;d<e.sections;d++){let f=-i/2+d*Y.sectionWidth;s(.01,.06,l*.9,t.steel,f+Y.uprightW/2+.006,u-Y.shelfT-.03,n*(o/2+l*.45));let p=c+1<a.heights.length?a.heights[c+1]-Y.shelfT:e.height+.3;r.push({sectionIndex:d,shelfIndex:c,side:n,x0:f+Y.uprightW/2+.01,x1:f+Y.sectionWidth-Y.uprightW/2-.01,y:u,depth:l,zFront:n*(o/2+l),clearance:p-u})}}}return s(i,.02,o+.08,t.steel,0,e.height+.01,0),{group:n,slots:r}}function da(e,t,n,r,i=!1){let a=document.createElement(`canvas`);a.width=256,a.height=96;let o=a.getContext(`2d`);o.fillStyle=i?`#ffd400`:`#ffffff`,o.fillRect(0,0,256,96),o.fillStyle=`#111`,o.textBaseline=`top`,t>0?(o.font=`bold 44px "DejaVu Sans", Arial, sans-serif`,o.fillText(`$${(t/100).toFixed(2)}`,8,6),o.font=`15px "DejaVu Sans", Arial, sans-serif`,o.fillText(e.slice(0,26),8,56)):(o.font=`bold 24px "DejaVu Sans", Arial, sans-serif`,o.fillText(e.slice(0,20),8,14),o.font=`15px "DejaVu Sans", Arial, sans-serif`,o.fillText(e.length>20?e.slice(20,46).trim():``,8,56)),o.fillStyle=`#444`,o.font=`12px "DejaVu Sans", Arial, sans-serif`,o.fillText(n,8,76),o.textAlign=`right`,o.fillText(r,248,76);let s=new ze(a);return s.colorSpace=D,s.anisotropy=8,s}function fa(e,t=.07,n=.026){let r=new H(new G(t,n),new z({map:e,roughness:.5}));return r.castShadow=!1,r.receiveShadow=!1,r}var pa=512,ma=(e,t,n,r)=>({u0:e/pa,v0:t/pa,uw:n/pa,vh:r/pa}),ha={peg:ma(0,0,384,384),slot:ma(400,0,32,384),channel:ma(0,400,384,32),header:ma(0,438,384,72)},ga=[`enamel`,`deck`,`kick`,`channel`,`wire`,`slot`,`back`,`header`];function _a(e){let t=ga.indexOf(e);return[480/pa,(t*48+24)/pa]}function va(e,t=ia.hardware){let n=t.colors;e.fillStyle=n.back,e.fillRect(0,0,pa,pa);let r=t.pegboard.tileHoles,i=384/r,a=Math.max(1.2,t.pegboard.holeM/t.pegboard.pitchM*i/2);for(let t=0;t<r;t++)for(let o=0;o<r;o++){let r=(o+.5)*i,s=(t+.5)*i;e.fillStyle=n.hole,e.beginPath(),e.arc(r,s,a,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255,255,255,0.35)`,e.beginPath(),e.arc(r,s+a*.9,a*.7,0,Math.PI),e.fill()}e.fillStyle=n.enamel,e.fillRect(392,0,48,392),e.fillStyle=`rgba(0,0,0,0.10)`,e.fillRect(400,0,2,384),e.fillRect(430,0,2,384),e.fillStyle=n.slot;for(let t=0;t<r;t++)e.fillRect(413,t*i+3,6,i-7);e.fillStyle=n.channel,e.fillRect(0,392,392,44),e.fillStyle=n.channelLip,e.fillRect(0,400,384,3),e.fillRect(0,428,384,4),e.fillStyle=`rgba(255,255,255,0.28)`,e.fillRect(0,404,384,2);let o=t.endcapHeader;e.fillStyle=n.header,e.fillRect(0,436,392,78),e.fillStyle=n.headerAccent,e.fillRect(0,501,384,5),e.fillStyle=n.headerText,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold 34px "Liberation Sans", "DejaVu Sans", Arial, sans-serif`,e.fillText(o.text,192,464,368),e.fillStyle=n.headerAccent,e.font=`italic bold 15px "Liberation Sans", "DejaVu Sans", Arial, sans-serif`,e.fillText(o.sub.toUpperCase(),192,489,368),ga.forEach((t,r)=>{e.fillStyle=n[t],e.fillRect(440,r*48,72,48)})}var ya=null;function ba(){if(ya)return ya;let e=document.createElement(`canvas`);e.width=e.height=pa;let t=e.getContext(`2d`);t&&va(t);let n=new ze(e);return n.colorSpace=D,n.anisotropy=8,n.flipY=!1,ya=new z({map:n,roughness:.52,metalness:.06}),ya.name=`gondola-hardware`,ya}var xa=class{pos=[];nor=[];uv=[];get triangles(){return this.pos.length/9}face(e,t,n){for(let r of[0,1,2,0,2,3])this.pos.push(e[r][0],e[r][1],e[r][2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n[r][0],n[r][1])}box(e,t,n,r,i,a,o){let[s,c]=_a(o),l=[[s,c],[s,c],[s,c],[s,c]],u=e-r/2,d=e+r/2,f=t-i/2,p=t+i/2,m=n-a/2,h=n+a/2;return this.face([[u,f,h],[d,f,h],[d,p,h],[u,p,h]],[0,0,1],l),this.face([[d,f,m],[u,f,m],[u,p,m],[d,p,m]],[0,0,-1],l),this.face([[d,f,h],[d,f,m],[d,p,m],[d,p,h]],[1,0,0],l),this.face([[u,f,m],[u,f,h],[u,p,h],[u,p,m]],[-1,0,0],l),this.face([[u,p,h],[d,p,h],[d,p,m],[u,p,m]],[0,1,0],l),this.face([[u,f,m],[d,f,m],[d,f,h],[u,f,h]],[0,-1,0],l),this}quad(e,t,n,r,i,a,o,s=0,c=1,l=0,u=1){let d=e=>o.u0+e*o.uw,f=e=>o.v0+e*o.vh;return a===1?this.face([[e,n,i],[t,n,i],[t,r,i],[e,r,i]],[0,0,1],[[d(s),f(u)],[d(c),f(u)],[d(c),f(l)],[d(s),f(l)]]):this.face([[t,n,i],[e,n,i],[e,r,i],[t,r,i]],[0,0,-1],[[d(s),f(u)],[d(c),f(u)],[d(c),f(l)],[d(s),f(l)]]),this}tiled(e,t,n,r,i,a,o,s,c){for(let l=r;l>n+1e-6;l-=c)for(let r=e;r<t-1e-6;r+=s){let e=Math.min(t,r+s),u=Math.max(n,l-c);this.quad(r,e,u,l,i,a,o,0,(e-r)/s,0,(l-u)/c)}return this}geometry(){let e=new ie;return e.setAttribute(`position`,new x(this.pos,3)),e.setAttribute(`normal`,new x(this.nor,3)),e.setAttribute(`uv`,new x(this.uv,2)),e}};function Sa(e,t,n,r,i,a,o=ia.hardware){let s=o.deck,c=t-2*s.endGapM-o.upright.widthM*.5;e.box(0,n-Y.shelfT/2,i*(a/2+r/2),c,Y.shelfT,r,`enamel`),Ca(e,c,n,i*(a/2+r),i,o);for(let t of[-1,1])e.box(t*(c/2-s.bracketThickM/2),n-Y.shelfT-s.bracketDropM/2,i*(a/2+r*.44),s.bracketThickM,s.bracketDropM,r*.88,`enamel`)}function Ca(e,t,n,r,i,a){let o=a.deck,s=n-Y.shelfT/2-.004;e.box(0,s,r+i*o.channelProudM/2,t,o.channelM,o.channelProudM,`channel`),e.tiled(-t/2,t/2,s-o.channelM/2,s+o.channelM/2,r+i*(o.channelProudM+4e-4),i,ha.channel,.4,o.channelM)}function wa(e,t=ia.hardware){let n=new Ke;n.name=`Gondola`;let r=new xa,i=e.widthM,a=e.height,o=Y.backPanelT,s=Y.baseKickH,c=e.sides.length>1?[1,-1]:[1],l=t.pegboard.pitchM*t.pegboard.tileHoles,u=t.upright.widthM,d=t.upright.proudM;for(let e of c)r.tiled(-i/2+u,i/2-u,s,a,e*o/2,e,ha.peg,l,l);c.length===1&&r.quad(-i/2,i/2,0,a,-o/2,-1,{u0:_a(`enamel`)[0],v0:_a(`enamel`)[1],uw:0,vh:0}),r.box(0,a+.008,0,i,.024,o+.05,`enamel`);let f=c.length>1?o/2+d:o/2;for(let e of[-1,1]){let t=e*(i/2-u/2);r.box(t,a/2,(o/2+d-f)/2,u,a,o/2+d+f,`enamel`);for(let e of c)r.tiled(t-u/2,t+u/2,s,a-.02,e*(o/2+d+5e-4),e,ha.slot,u,l)}for(let n of c){let a=e.sides[n===1?0:1],c=a.depths[0];r.box(0,(s-Y.shelfT)/2,n*(o/2+c-.035),i-.004,s-Y.shelfT,.02,`kick`);for(let e of[-1,1])r.box(e*(i/2-.007),(s-Y.shelfT)/2,n*(o/2+(c-.035)/2),.014,s-Y.shelfT,c-.035,`enamel`);if(r.box(0,s-Y.shelfT/2,n*(o/2+c/2),i-2*t.deck.endGapM,Y.shelfT,c,`deck`),Ca(r,i-2*t.deck.endGapM,s,n*(o/2+c),n,t),e.decks!==!1)for(let e=1;e<a.heights.length;e++)Sa(r,i,a.heights[e],a.depths[e],n,o,t)}if(e.header){let e=t.endcapHeader,n=a+e.riseM,o=n+e.heightM;r.box(0,a+e.riseM/2,0,i-2*u,e.riseM+.01,.014,`enamel`),r.box(0,(n+o)/2,0,i,e.heightM,.018,`header`),r.quad(-i/2,i/2,n,o,.0095,1,ha.header);for(let t of[-1,1])r.box(t*(i/2-u/2),a+e.riseM/2,0,u,e.riseM+.01,.02,`enamel`)}let p=new H(r.geometry(),ba());return p.castShadow=!0,p.receiveShadow=!0,p.name=`GondolaHardware`,n.add(p),n}function Ta(e,t,n,r,i,a,o,s){e.save(),e.translate(n,r),e.scale(i/100,i/100),e.lineCap=e.lineJoin=`round`;let c=(t,n)=>{e.fillStyle=t,e.beginPath(),n(),e.fill()},l=(t,n,r)=>{e.strokeStyle=t,e.lineWidth=n,e.beginPath(),r(),e.stroke()},u=(t,n,r,i,a=0)=>{e.moveTo(t+r*Math.cos(a),n+r*Math.sin(a)),e.ellipse(t,n,r,i,a,0,Math.PI*2)},d=(...t)=>{e.moveTo(t[0],t[1]);for(let n=2;n<t.length;n+=2)e.lineTo(t[n],t[n+1]);e.closePath()};switch(t){case`wheat`:for(let t of[-1,0,1]){e.save(),e.rotate(t*.42),e.translate(0,10),l(o,7,()=>{e.moveTo(0,88),e.lineTo(0,-66)});for(let e=0;e<5;e++)for(let t of[-1,1])c(a,()=>u(t*15,24-e*24,9,18,t*.5));c(a,()=>u(0,-96,9,19)),e.restore()}c(o,()=>e.roundRect(-26,58,52,13,6));break;case`salami`:{e.save(),e.rotate(-.32),c(a,()=>e.roundRect(-98,-52,142,84,[34,8,8,34])),l(s,4,()=>{for(let t of[-72,-44,-16])e.moveTo(t,-52),e.quadraticCurveTo(t+14,-10,t,32)}),c(o,()=>{e.moveTo(-96,-20),e.lineTo(-112,-30),e.lineTo(-112,10),e.lineTo(-96,0),e.closePath()});let t=(e,t,n,r)=>{c(o,()=>u(e,t,n,r)),c(a,()=>u(e,t,n*.86,r*.88));for(let i of[[-.4,-.45],[.3,-.5],[0,-.1],[-.45,.2],[.42,.15],[.05,.5]])c(o,()=>u(e+i[0]*n,t+i[1]*r,n*.13,r*.1))};t(44,-10,26,43),e.restore(),t(50,40,34,38),t(76,60,30,32);break}case`loaf`:c(a,()=>{e.moveTo(-90,46),e.bezierCurveTo(-108,-10,-70,-46,0,-46),e.bezierCurveTo(70,-46,108,-10,90,46),e.closePath()}),l(o,11,()=>{for(let t of[-46,-6,34])e.moveTo(t,4),e.lineTo(t+22,-30)});break;case`donut`:c(a,()=>{u(0,0,84,76)}),c(o,()=>{u(0,-8,74,60)}),c(s,()=>u(0,-2,26,22));break;case`cake`:c(a,()=>e.roundRect(-78,-14,156,74,8)),c(o,()=>{e.moveTo(-78,-18),e.lineTo(78,-18),e.lineTo(78,8);for(let t=0;t<6;t++)e.quadraticCurveTo(78-t*26-13,t%2?0:30,78-(t+1)*26,8);e.closePath()}),c(o,()=>u(0,-36,15,15)),c(a,()=>e.roundRect(-96,64,192,11,5));break;case`apple`:c(a,()=>{e.moveTo(0,-34),e.bezierCurveTo(-40,-58,-82,-32,-76,18),e.bezierCurveTo(-70,66,-34,92,0,78),e.bezierCurveTo(34,92,70,66,76,18),e.bezierCurveTo(82,-32,40,-58,0,-34)}),l(o,9,()=>{e.moveTo(0,-34),e.quadraticCurveTo(0,-62,14,-80)}),c(o,()=>u(36,-68,24,11,-.5));break;case`leaf`:c(a,()=>{e.moveTo(-74,70),e.bezierCurveTo(-90,-30,-10,-92,84,-80),e.bezierCurveTo(92,10,30,88,-74,70)}),l(s,7,()=>{e.moveTo(-74,70),e.quadraticCurveTo(-6,20,50,-44),e.moveTo(-20,28),e.lineTo(-24,-12),e.moveTo(8,2),e.lineTo(44,4)});break;case`banana`:c(a,()=>{e.moveTo(-72,-56),e.bezierCurveTo(-74,40,10,84,86,38),e.lineTo(90,22),e.bezierCurveTo(30,40,-30,6,-48,-62),e.closePath()}),c(o,()=>{e.rect(-74,-74,24,18)});break;case`drumstick`:e.rotate(.7),c(a,()=>{e.moveTo(-14,34),e.bezierCurveTo(-70,4,-58,-88,0,-88),e.bezierCurveTo(58,-88,70,4,14,34),e.closePath()}),c(o,()=>{e.rect(-10,30,20,40),u(-13,74,15,14),u(13,74,15,14)});break;case`sandwich`:c(a,()=>{e.moveTo(-86,-30),e.quadraticCurveTo(-94,-62,-62,-60),e.lineTo(62,-60),e.quadraticCurveTo(94,-62,86,-30),e.closePath()}),c(`#6fa044`,()=>{e.moveTo(-94,-26);for(let t=0;t<8;t++)e.quadraticCurveTo(-94+t*23.5+12,t%2?-4:-14,-94+(t+1)*23.5,-22);e.lineTo(94,-30),e.lineTo(-94,-30),e.closePath()}),c(`#c8453a`,()=>e.roundRect(-84,-12,168,13,6)),c(`#f4c542`,()=>d(-88,3,88,3,70,13,30,24,-10,13)),c(`#e8a59a`,()=>{for(let t of[14,25,36])e.roundRect(-86+t%3*4,t,168,9,4)}),c(a,()=>e.roundRect(-86,48,172,28,[4,4,10,10])),l(o,6,()=>{e.moveTo(0,-60),e.lineTo(0,-96)}),c(o,()=>u(0,-90,13,10));break;case`burger`:c(a,()=>{e.moveTo(-88,-8),e.bezierCurveTo(-88,-92,88,-92,88,-8),e.closePath()});for(let[e,t]of[[-40,-44],[-8,-56],[28,-48],[52,-30],[-14,-30]])c(`#fff0cc`,()=>u(e,t,6,3.6,.5));c(o,()=>{e.moveTo(-94,0);for(let t=0;t<=8;t++)e.quadraticCurveTo(-94+t*23.5-12,t%2?22:10,-94+t*23.5,4);e.lineTo(94,-4),e.lineTo(-94,-4),e.closePath()}),c(`#c8453a`,()=>e.roundRect(-84,14,168,14,7)),c(`#f4c542`,()=>d(-86,28,86,28,52,46,20,30,-30,48)),c(a,()=>e.roundRect(-86,44,172,32,[6,6,22,22]));break;case`cow`:c(a,()=>{e.moveTo(-96,-34),e.lineTo(-78,-48),e.lineTo(-70,-62),e.lineTo(-62,-48),e.lineTo(-46,-46),e.bezierCurveTo(-10,-54,40,-54,78,-46),e.bezierCurveTo(94,-42,96,-20,92,10),e.lineTo(98,34),e.lineTo(88,36),e.lineTo(84,6),e.lineTo(80,62),e.lineTo(64,62),e.lineTo(60,26),e.bezierCurveTo(30,34,0,34,-24,26),e.lineTo(-28,62),e.lineTo(-44,62),e.lineTo(-50,16),e.bezierCurveTo(-60,6,-66,-4,-72,-10),e.lineTo(-92,-10),e.bezierCurveTo(-100,-14,-102,-28,-96,-34)});for(let t of[[-46,-46,-44,20],[-18,-51,-20,27],[16,-53,14,31],[46,-51,48,28]])l(s,5,()=>{e.moveTo(t[0],t[1]),e.lineTo(t[2],t[3])});l(s,5,()=>{e.moveTo(-46,-8),e.lineTo(84,-8)}),c(o,()=>d(-15,-44,11,-46,11,-13,-16,-13)),c(s,()=>u(-80,-30,4,4));break;case`fish`:c(a,()=>{e.moveTo(-96,2),e.bezierCurveTo(-60,-58,20,-58,56,-6),e.lineTo(96,-42),e.lineTo(84,4),e.lineTo(98,46),e.lineTo(56,14),e.bezierCurveTo(20,62,-60,58,-96,2)}),l(s,5,()=>{e.moveTo(-50,-34),e.quadraticCurveTo(-30,2,-50,38);for(let[t,n]of[[-16,-16],[-16,16],[12,0],[12,-28],[12,28],[36,-10],[36,14]])e.moveTo(t-6,n-10),e.quadraticCurveTo(t+8,n,t-6,n+10)}),c(o,()=>u(-66,-8,7,7));break;case`cheese`:c(o,()=>{e.moveTo(-88,0),e.lineTo(-88,34),e.bezierCurveTo(-60,78,60,78,88,34),e.lineTo(88,0),e.closePath()}),c(a,()=>u(0,0,88,44)),c(s,()=>d(0,0,96,-30,96,34,30,48)),c(`#f3cf6b`,()=>{e.moveTo(0,0),e.lineTo(30,43),e.lineTo(30,72),e.lineTo(0,30),e.closePath()});for(let e of[[-46,-8,12,6],[-14,18,10,5],[-6,-22,13,6],[-56,14,7,4]])c(o,()=>u(e[0],e[1],e[2],e[3]));c(a,()=>d(26,-30,92,-56,92,-20,40,-2)),c(o,()=>d(40,-2,92,-20,92,0,40,18));break;case`carrot`:e.rotate(.55),c(a,()=>{e.moveTo(-34,-20),e.bezierCurveTo(-30,-40,30,-40,34,-20),e.bezierCurveTo(30,40,10,86,0,98),e.bezierCurveTo(-10,86,-30,40,-34,-20)}),l(s,5,()=>{e.moveTo(-30,4),e.lineTo(-8,8),e.moveTo(28,24),e.lineTo(8,27),e.moveTo(-20,44),e.lineTo(-4,46)});for(let t of[-.6,0,.6])e.save(),e.translate(0,-30),e.rotate(t),c(o,()=>{e.moveTo(0,4),e.bezierCurveTo(26,-20,20,-54,0,-72),e.bezierCurveTo(-20,-54,-26,-20,0,4)}),e.restore();break;case`bloom`:l(o,8,()=>{e.moveTo(0,10),e.quadraticCurveTo(-6,60,4,98)}),c(o,()=>{u(28,62,28,12,-.6),u(-26,72,24,10,.6)});for(let e=0;e<8;e++){let t=e*Math.PI/4;c(a,()=>u(Math.cos(t)*34,-26+Math.sin(t)*34,26,16,t))}for(let t=0;t<8;t++){let n=t*Math.PI/4+.39;l(s,2.5,()=>{e.moveTo(Math.cos(n)*20,-26+Math.sin(n)*20),e.lineTo(Math.cos(n)*44,-26+Math.sin(n)*44)})}c(`#f4c33a`,()=>u(0,-26,17,17));break;case`pan`:c(a,()=>{e.moveTo(-86,18),e.lineTo(52,18),e.bezierCurveTo(48,66,30,78,6,78),e.lineTo(-40,78),e.bezierCurveTo(-66,78,-82,66,-86,18)}),c(a,()=>e.roundRect(48,20,52,14,7));for(let[t,n]of[[-52,.8],[-16,1.15],[20,.8]])c(o,()=>{e.moveTo(t,8),e.bezierCurveTo(t-34*n,-24*n,t-4*n,-46*n,t+2*n,-84*n),e.bezierCurveTo(t+28*n,-46*n,t+30*n,-14*n,t,8)});break;case`pizza`:c(o,()=>{e.moveTo(-80,-58),e.bezierCurveTo(-40,-96,40,-96,80,-58),e.lineTo(66,-40),e.lineTo(-66,-40),e.closePath()}),c(a,()=>{e.moveTo(-68,-46),e.quadraticCurveTo(0,-72,68,-46),e.lineTo(4,94),e.closePath()});for(let e of[[-24,-30,15],[26,-20,14],[0,18,13],[4,52,9]])c(o,()=>u(e[0],e[1],e[2],e[2]));break;case`maki`:for(let[e,t]of[[-46,22],[46,22],[0,-44]])c(`#101a16`,()=>u(e,t,45,45)),c(a,()=>u(e,t,36,36)),c(o,()=>u(e-6,t-2,14,12)),c(`#7fb25a`,()=>u(e+12,t+6,8,8));break;case`cup`:c(a,()=>{e.moveTo(-64,-18),e.lineTo(44,-18),e.bezierCurveTo(44,38,26,62,-10,62),e.bezierCurveTo(-46,62,-64,38,-64,-18)}),l(a,12,()=>{e.moveTo(44,-4),e.bezierCurveTo(88,-10,82,40,32,34)}),c(a,()=>e.roundRect(-82,72,144,12,6)),l(o,9,()=>{for(let t of[-36,-8,20])e.moveTo(t,-34),e.bezierCurveTo(t-18,-52,t+18,-66,t,-90)});break;case`milk`:c(a,()=>{e.moveTo(-20,-94),e.lineTo(20,-94),e.lineTo(20,-60),e.bezierCurveTo(22,-40,42,-30,42,-2),e.lineTo(42,82),e.quadraticCurveTo(42,94,30,94),e.lineTo(-30,94),e.quadraticCurveTo(-42,94,-42,82),e.lineTo(-42,-2),e.bezierCurveTo(-42,-30,-22,-40,-20,-60),e.closePath()}),c(o,()=>{e.moveTo(-32,8),e.quadraticCurveTo(-16,-6,0,6),e.quadraticCurveTo(16,18,32,4),e.lineTo(32,84),e.lineTo(-32,84),e.closePath()}),c(o,()=>e.roundRect(-24,-98,48,14,5));break;case`flake`:for(let t=0;t<6;t++)e.save(),e.rotate(t*Math.PI/3),l(t%2?o:a,10,()=>{e.moveTo(0,0),e.lineTo(0,-92),e.moveTo(-24,-84),e.lineTo(0,-60),e.lineTo(24,-84),e.moveTo(-18,-52),e.lineTo(0,-34),e.lineTo(18,-52)}),e.restore();break;case`grapes`:l(`#6b4a2a`,9,()=>{e.moveTo(0,-56),e.quadraticCurveTo(6,-80,24,-92)}),c(o,()=>{e.moveTo(4,-62),e.bezierCurveTo(24,-96,74,-84,82,-56),e.bezierCurveTo(58,-36,26,-40,4,-62)}),[[-38,-36],[0,-40],[38,-36],[-20,-6],[20,-6],[-38,0],[38,0],[0,26],[-22,30],[22,30],[0,62]].forEach(e=>{c(a,()=>u(e[0],e[1],22,22)),c(`rgba(255,255,255,0.35)`,()=>u(e[0]-7,e[1]-8,6,5))});break;case`mortar`:c(o,()=>{e.save(),e.rotate(.62),e.roundRect(-9,-108,18,96,9),e.restore()}),c(a,()=>{e.moveTo(-74,-22),e.lineTo(74,-22),e.bezierCurveTo(72,34,46,54,22,58),e.lineTo(34,84),e.lineTo(-34,84),e.lineTo(-22,58),e.bezierCurveTo(-46,54,-72,34,-74,-22)}),c(a,()=>e.roundRect(-84,-36,168,18,9)),c(s,()=>{e.rect(-7,-8,14,48),e.rect(-24,9,48,14)});break;default:c(a,()=>u(0,0,80,80))}e.restore()}var Ea=new URL(`Archivo-latin-wdth-wght-DY7AcnAa.woff2`,import.meta.url).href,Da={poster:`"Sign Poster", "Arial Narrow", "Liberation Sans Narrow", "Liberation Sans", Arial, sans-serif`,sign:`"Sign Medium", "Liberation Sans", Arial, sans-serif`,wide:`"Sign Wide", "Liberation Sans", Arial, sans-serif`},Oa=(async()=>{if(typeof FontFace>`u`||typeof document>`u`||!document.fonts?.add)return!1;let e=new Promise(e=>{setTimeout(()=>e(!1),3e3)}),t=(async()=>{try{return await Promise.all([[`Sign Poster`,`62%`],[`Sign Medium`,`84%`],[`Sign Wide`,`118%`]].map(async([e,t])=>{let n=new FontFace(e,`url(${Ea})`,{weight:`100 900`,stretch:t});document.fonts.add(await n.load())})),!0}catch{return!1}})();return Promise.race([t,e])})(),ka={a:[54,`M38 42C31 54 8 52 6 25C5 -5 27 -4 38 24M42 49L38 15C37 0 48 0 56 16`],b:[46,`M-2 16C14 36 29 80 25 95C21 107 10 94 10 70L9 20C9 -6 36 -4 36 22C36 38 28 47 18 40M35 30C38 36 42 38 48 36`],c:[43,`M36 38C33 55 8 52 6 25C5 -5 28 -4 45 16`],d:[54,`M38 42C31 54 8 52 6 25C5 -5 27 -4 38 24M47 98L38 15C37 0 48 0 56 16`],e:[42,`M-2 16C14 18 34 30 32 43C29 54 8 51 7 25C6 -5 28 -4 44 16`],f:[32,`M-2 16C18 38 36 80 31 95C26 106 16 92 15 68L12 -28C11 -44 1 -36 8 -20C12 -8 24 4 34 16`],g:[52,`M38 42C31 54 8 52 6 25C5 -5 27 -4 38 24M42 49L35 -20C33 -42 6 -42 8 -24C10 -10 36 2 54 16`],h:[50,`M-2 16C14 36 27 80 23 95C19 107 10 94 10 70L5 1M8 24C15 48 35 58 34 37L31 15C30 0 42 0 52 16`],i:[26,`M-2 16C6 24 11 36 14 48L10 15C9 0 20 0 28 16M19 68L20 70`],j:[24,`M-2 16C6 24 11 36 14 48L6 -20C4 -42 -20 -40 -16 -24C-12 -10 10 2 26 16M19 68L20 70`],k:[48,`M-2 16C14 36 27 80 23 95C19 107 10 94 10 70L5 1M8 22C16 48 38 54 32 37C29 26 17 25 14 25C25 23 26 1 37 0C43 0 46 8 50 16`],l:[28,`M-2 16C16 38 28 82 24 95C20 107 10 94 10 68L9 16C9 0 21 0 30 16`],m:[72,`M-2 16C4 28 10 40 12 48L8 1M11 26C19 50 35 56 34 38L30 1M33 26C41 50 57 56 56 37L53 15C52 0 63 0 74 16`],n:[50,`M-2 16C4 28 10 40 12 48L8 1M11 26C19 50 35 58 34 37L31 15C30 0 41 0 52 16`],o:[42,`M28 48C12 54 5 36 6 21C8 -5 36 -5 37 23C37 38 32 48 25 47C27 36 36 32 44 38`],p:[48,`M-2 16C6 30 12 42 14 49L6 -38M12 28C21 55 42 53 39 25C37 0 20 -3 11 9M34 4C42 4 46 10 50 16`],q:[52,`M38 42C31 54 8 52 6 25C5 -5 27 -4 38 24M42 49L36 -36C42 -20 48 0 54 16`],r:[40,`M-2 16C6 28 11 42 12 54C15 44 26 47 33 45C27 34 24 22 25 11C27 0 36 4 42 16`],s:[38,`M-2 16C9 28 17 42 19 56C22 40 35 27 31 10C27 -4 8 -2 4 9M28 3C34 4 38 10 40 16`],t:[30,`M-2 16C8 32 15 60 18 84L11 16C10 0 22 0 32 16M4 57L32 60`],u:[52,`M-2 16C4 28 9 40 11 48L9 19C8 -4 28 -3 36 20M40 48L36 15C35 0 45 0 54 16`],v:[42,`M-2 16C4 28 9 40 11 48L15 2C24 10 34 28 34 48C36 40 40 38 44 38`],w:[66,`M-2 16C4 28 9 40 11 48L13 14C15 -5 32 0 35 40L37 14C40 -5 58 4 58 47C60 40 64 38 68 38`],x:[44,`M2 40C14 54 20 44 21 25C22 4 28 -4 46 16M38 48L6 0`],y:[52,`M-2 16C4 28 9 40 11 48L9 22C8 2 28 2 36 22M41 49L34 -20C32 -42 6 -42 8 -24C10 -10 36 2 54 16`],z:[42,`M4 42C16 54 30 44 32 46L6 2C20 10 26 -6 44 16`]},Aa={A:[72,`M4 6C16 -8 30 20 46 98L58 12C58 0 66 2 74 16M22 36L58 40`],B:[66,`M20 92C18 60 15 30 10 2M2 80C20 106 62 108 57 78C54 60 34 54 23 54C46 56 68 46 62 22C56 -4 24 -6 4 10`],C:[62,`M58 80C56 106 28 100 15 70C2 40 8 2 34 0C50 -1 58 8 64 16`],D:[72,`M22 94C20 60 14 30 14 4C60 -10 80 42 62 76C50 100 18 102 2 82`],E:[54,`M52 84C46 104 16 102 18 78C20 60 36 56 42 56C22 56 4 40 8 18C12 -6 40 -4 56 16`],F:[56,`M4 80C20 98 44 90 72 98M40 92C38 58 34 30 24 8C17 -5 2 0 4 14M18 50L54 55`],G:[66,`M56 80C54 106 26 100 14 70C2 40 8 4 32 0C50 -2 56 20 58 46L54 -18C52 -40 28 -40 28 -26C30 -8 54 4 68 16`],H:[76,`M4 80C16 98 24 98 22 84L12 2M66 98C58 70 54 40 54 16C54 0 68 0 78 16M12 46C30 56 46 54 62 52`],I:[38,`M4 78C14 100 36 92 40 98M28 92C28 50 24 -2 4 6M24 6C32 4 36 10 40 16`],J:[44,`M6 80C18 100 36 92 42 98M32 94L26 -14C24 -40 0 -38 4 -22C10 -8 30 4 46 16`],K:[70,`M4 80C16 98 24 98 22 84L12 2M66 96C52 78 34 58 18 50C36 44 42 2 58 0C64 0 68 8 72 16`],L:[56,`M10 66C28 76 46 98 34 102C22 104 22 60 18 26C16 6 6 -4 2 4C0 14 22 10 34 4C44 0 52 6 58 16`],M:[92,`M4 4C12 0 20 40 24 96L42 14L66 96L70 16C70 0 82 2 94 16`],N:[76,`M4 4C12 0 20 40 24 96L50 2L62 90C64 100 72 100 74 92`],O:[70,`M40 98C10 96 2 50 8 24C16 -8 54 -6 62 34C68 72 54 100 34 96C24 92 26 80 40 80`],P:[60,`M20 92L10 0M2 80C20 108 66 106 60 74C57 50 34 44 18 50`],Q:[70,`M40 98C10 96 2 50 8 24C16 -8 54 -6 62 34C68 72 54 100 34 96M36 20C46 16 56 -4 72 6`],R:[68,`M20 92L10 0M2 80C20 108 64 106 58 76C54 56 34 52 20 54C40 50 42 2 56 0C62 0 66 8 70 16`],S:[58,`M56 84C52 108 18 102 20 78C22 58 58 48 54 22C50 -8 8 -8 4 16`],T:[60,`M2 80C16 100 44 90 70 98M42 92C42 56 38 24 26 6C18 -4 4 0 6 14`],U:[70,`M4 80C16 98 22 96 20 80C16 44 10 2 32 0C50 0 56 40 58 94L54 18C54 0 64 2 72 16`],V:[62,`M4 84C18 100 22 84 24 4C40 30 54 70 62 98`],W:[92,`M4 84C18 100 20 84 20 4L46 84L52 4C70 34 82 70 88 98`],X:[66,`M6 80C22 104 28 74 34 48C40 14 46 -6 66 14M62 98L6 2`],Y:[62,`M4 84C16 100 20 82 20 62C20 40 44 44 54 66M62 98L50 -10C46 -40 18 -40 20 -24C24 -8 48 4 64 16`],Z:[62,`M6 80C20 100 44 90 62 96L6 4C24 14 40 -6 64 14`]},ja={A:[62,`M4 0L31 100L58 0M14 36L48 36`],B:[58,`M8 0L8 100L32 100C54 100 54 54 32 54L8 54M32 54C62 54 62 0 32 0L8 0`],C:[62,`M57 78C46 108 6 106 6 50C6 -6 46 -8 57 22`],D:[62,`M8 0L8 100L26 100C66 100 66 0 26 0L8 0`],E:[50,`M46 100L8 100L8 0L46 0M8 52L40 52`],F:[48,`M46 100L8 100L8 0M8 52L40 52`],G:[66,`M58 80C46 108 6 106 6 50C6 -8 58 -8 58 34L58 44L36 44`],H:[62,`M8 0L8 100M54 0L54 100M8 52L54 52`],I:[18,`M9 0L9 100`],J:[44,`M36 100L36 26C36 -8 6 -8 6 22`],K:[58,`M8 0L8 100M52 100L8 44M24 60L54 0`],L:[46,`M8 100L8 0L44 0`],M:[76,`M8 0L10 100L38 30L66 100L68 0`],N:[64,`M8 0L8 100L56 0L56 100`],O:[70,`M35 101C-4 101 -4 -1 35 -1C74 -1 74 101 35 101`],P:[56,`M8 0L8 100L32 100C58 100 58 46 32 46L8 46`],Q:[70,`M35 101C-4 101 -4 -1 35 -1C74 -1 74 101 35 101M42 24L64 -6`],R:[60,`M8 0L8 100L32 100C56 100 56 50 32 50L8 50M32 50L54 0`],S:[54,`M48 82C40 108 8 104 8 76C8 46 50 56 50 26C50 -8 10 -8 4 20`],T:[56,`M4 100L52 100M28 100L28 0`],U:[62,`M8 100L8 32C8 -10 54 -10 54 32L54 100`],V:[60,`M4 100L30 0L56 100`],W:[84,`M4 100L22 0L42 78L62 0L80 100`],X:[58,`M6 100L52 0M52 100L6 0`],Y:[56,`M4 100L28 50L52 100M28 50L28 0`],Z:[54,`M6 100L48 100L6 0L48 0`],0:[58,`M29 100C-2 100 -2 0 29 0C60 0 60 100 29 100`],1:[32,`M6 80L20 100L20 0`],2:[54,`M6 76C8 108 48 108 48 74C48 50 6 24 6 0L50 0`],3:[54,`M8 82C14 108 48 104 46 76C46 58 32 54 22 54C36 54 50 46 50 26C50 -8 8 -8 5 20`],4:[58,`M42 0L42 100L4 30L54 30`],5:[54,`M46 100L12 100L8 56C24 70 50 60 50 32C50 -8 10 -8 5 18`],6:[54,`M44 94C18 96 6 60 6 32C6 -10 50 -10 50 30C50 66 12 66 7 34`],7:[50,`M4 100L46 100L18 0`],8:[54,`M27 54C2 58 4 100 27 100C50 100 52 58 27 54C-2 50 -2 0 27 0C56 0 56 50 27 54`],9:[54,`M10 6C36 4 48 40 48 68C48 110 4 110 4 70C4 34 42 34 47 66`],"&":[64,`M60 0L16 72C8 104 46 106 42 78C40 60 6 54 6 26C6 -8 48 -8 58 36`],$:[54,`M48 80C40 102 8 100 8 76C8 48 50 56 50 26C50 -2 10 -2 4 20M28 112L28 -12`],".":[18,`M9 1L9 3`],",":[18,`M10 3L6 -12`],"'":[16,`M9 100L7 82`],"-":[36,`M6 48L30 48`],"·":[28,`M14 50L14 52`],"/":[40,`M4 -6L36 106`],"%":[70,`M8 0L60 100M18 98C4 98 4 66 18 66C32 66 32 98 18 98M52 34C38 34 38 2 52 2C66 2 66 34 52 34`],"!":[18,`M9 100L9 30M9 1L9 3`]},Ma=new Map;function Na(e){let t=Ma.get(e);return t||(t=(e.match(/[MLC][^MLC]*/g)??[]).map(e=>[e.charCodeAt(0),...e.slice(1).trim().split(/[ ,]+/).flatMap(e=>e.match(/-?\d+(?:\.\d+)?/g)??[]).map(Number)]),Ma.set(e,t)),t}function Pa(e,t){let n=[],r=0,i=[...t===`caps`?e.toUpperCase():e];for(let e of i){if(e===` `){r+=t===`caps`?34:30;continue}let i=t===`caps`?ja[e]:ka[e]??Aa[e]??ja[e];i?(n.push({d:i[1],at:r}),r+=i[0]+(t===`caps`?13:0)):r+=30}return{parts:n,width:Math.max(1,r-(t===`caps`?13:0))}}var Fa=(e,t)=>[...t===`caps`?e.toUpperCase():e].every(e=>e===` `||(t===`caps`?!!ja[e]:!!(ka[e]??Aa[e]??ja[e]))),Ia=(e,t)=>Pa(e,t).width/100+(t===`script`?.2:0);function La(e,t,n,r,i,a,o){let s=a/100,{parts:c}=Pa(t,n),l=o.slant??(n===`script`?.22:0);e.save(),e.lineCap=e.lineJoin=`round`,e.strokeStyle=o.color,e.lineWidth=Math.max(1,o.weight*a);let u=o.nib?Math.max(3,Math.ceil(o.nib/Math.max(.01,o.weight*.28))):1,d=e=>o.jitter?Math.sin(e*12.9898+(o.seed??1)*78.233)*o.jitter*100:0,f=Math.cos(o.angle??.6435),p=Math.sin(o.angle??.6435);for(let t=0;t<u;t++){let n=u>1?(t/(u-1)-.5)*(o.nib??0)*100:0,a=n*f,m=n*p;e.beginPath();let h=0,g=(e,t)=>r+(e+a+(t+m)*l)*s,_=e=>i-(e+m)*s,v=e;for(let e of c){let t=d(++h)*1.4;for(let n of Na(e.d)){let r=n.slice(1),i=n=>{let i=e.at+r[n]+d(h*7+n),a=r[n+1]+t+d(h*11+n);return[g(i,a),_(a)]};if(n[0]===77)v.moveTo(...i(0));else if(n[0]===76)v.lineTo(...i(0));else for(let e=0;e+5<r.length;e+=6)v.bezierCurveTo(...i(e),...i(e+2),...i(e+4))}}e.stroke()}if(o.serif){e.beginPath(),e.lineCap=`butt`,e.lineWidth=Math.max(1,o.weight*a*1.15);let t=(o.serif+(o.nib??0))*50,n=new Set;for(let a of c)for(let[c,u]of Ra(a.d))for(let[d,f]of[c,u]){if(f!==0&&f!==100)continue;let c=`${a.at+d}|${f}`;if(n.has(c))continue;n.add(c);let u=i-(f+(f?-1:1)*o.weight*30)*s;e.moveTo(r+(a.at+d-t+f*l)*s,u),e.lineTo(r+(a.at+d+t+f*l)*s,u)}e.stroke()}e.restore()}function Ra(e){let t=[],n=[0,0];for(let r of Na(e)){let e=[r[r.length-2],r[r.length-1]];r[0]===76&&Math.abs(e[1]-n[1])>40&&Math.abs(e[0]-n[0])<40&&t.push([n,e]),n=e}return t}var za={deepLightness:.62,paleTowardWhite:.78,charcoal:`#2b2d30`,minLightnessGap:.18},Ba=e=>{let t=e.replace(`#`,``),n=parseInt(t.length===3?t.split(``).map(e=>e+e).join(``):t,16);return[n>>16&255,n>>8&255,n&255]},Va=(e,t,n)=>`#${[e,t,n].map(e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,`0`)).join(``)}`;function Ha(e){let[t,n,r]=Ba(e);return(Math.max(t,n,r)+Math.min(t,n,r))/510}function Ua(e,t,n=za){let[r,i,a]=Ba(t.primary);switch(e){case`secondary`:return t.secondary;case`accent`:return t.accent;case`charcoal`:return n.charcoal;case`primary-deep`:return Va(r*n.deepLightness,i*n.deepLightness,a*n.deepLightness);case`primary-pale`:return Va(r+(255-r)*n.paleTowardWhite,i+(255-i)*n.paleTowardWhite,a+(255-a)*n.paleTowardWhite);default:return t.primary}}function Wa(e,t,n=za){let r=Ua(e.top,t,n),i=Ua(e.apron,t,n);if(e.asBuilt)return{top:r,apron:i};let a=e=>Math.abs(Ha(e)-Ha(r));if(a(i)<n.minLightnessGap){let e=[Ua(`primary-pale`,t,n),t.secondary,n.charcoal];i=e.find(e=>a(e)>=n.minLightnessGap)??e.sort((e,t)=>a(t)-a(e))[0]}return{top:r,apron:i}}function Ga(e){let t=e.identity,n=t=>e.store[t]?e.option(t,e.store[t]):void 0,r=n(`awning`),i=e.store.awning===`none`&&!e.colors.awning,a=n(`uniform`),o=n(`cart_color`),s=e.uniformWay&&!e.uniformWay.asBuilt?Wa(e.uniformWay,t,e.tokens??za):null;return{sign:t.primary,signInk:t.secondary,accent:t.accent,awning:i?null:e.colors.awning??r?.color??t.primary,awningStripe:i?null:r?.stripe??null,uniformTop:e.colors.uniform??a?.colors?.[0]??s?.top??t.primary,uniformApron:a?.colors?.[1]??s?.apron??t.secondary,apron:s&&!a&&!e.colors.uniform?s.apron:null,cart:e.colors.cart_color??o?.color??t.primary,tagBand:t.primary,packPrimary:t.primary,packSecondary:t.secondary}}var Ka=Ga({identity:{primary:`#1f4d3a`,secondary:`#f2e9d8`,accent:`#d9a441`},store:{},colors:{},option:()=>void 0}),qa=0;function Ja(){return Ka}function Ya(e){return`${e.uniformTop}${e.uniformApron}${e.apron??``}`}function Xa(e){return JSON.stringify(e)!==JSON.stringify(Ka)&&(Ka=e,qa++,!0)}var Za={"fl oz":1,gal:128,qt:32,pt:16,l:33.814,ml:1/29.5735},Qa=[[`dozen`,12,`ct`],[`half gal`,64,`fl oz`],[`half gallon`,64,`fl oz`],[`pint`,16,`fl oz`],[`quart`,32,`fl oz`]],$a=`(\\d+(?:\\.\\d+)?)`,eo=RegExp(`${$a}\\s*(?:pk|pack|ct|x)\\s*${$a}\\s*(fl oz|oz|lb|l|ml)\\b`),to=RegExp(`${$a}\\s*(fl oz|oz|lbs?|gal|qt|pt|ml|l|ct|pk|pack|count)\\b`);function no(e){let t=e.toLowerCase().replace(`1/2 gal`,`half gal`),n=eo.exec(t);if(n){let e=no(`${n[2]} ${n[3]}`);if(e)return{amount:e.amount*Number(n[1]),unit:e.unit}}for(let[e,n,r]of Qa)if(` ${t} `.includes(` ${e} `))return{amount:n,unit:r};let r=to.exec(t);if(!r)return null;let i=Number(r[1]),a=r[2];return i>0?a===`oz`?{amount:i,unit:`oz`}:a===`lb`||a===`lbs`?{amount:i,unit:`lb`}:a===`ct`||a===`pk`||a===`pack`||a===`count`?{amount:i,unit:`ct`}:{amount:i*Za[a],unit:`fl oz`}:null}function ro(e,t){let n=no(t),r=e=>e<100?`${e.toFixed(1)}¢`:`$${(e/100).toFixed(2)}`;return!n||!(e>0)?{value:e>0?r(e):``,per:`EACH`,units:1}:{value:r(e/n.amount),per:`PER ${n.unit.toUpperCase()}`,units:n.amount}}function io(e,t,n=30){let r=`${e} ${t}`.split(` `).filter(Boolean).join(` `);return r.length<=n?r:`${r.slice(0,n-1).trimEnd()}…`}var ao={_comment:`The store's price tags as one system (VISUAL_DIRECTION 6.4ai, REAL_STORE 9). card: the shelf tag's thickness, bow and finish; flags: the few cards that stand out from the shelf, one shape and colour a kind (edge: hangs off an arm and reads down the aisle; hang: hangs under the tag and faces the aisle); newDays: how long an item a category review put on the shelf wears its new flag; perFixture: at most this many flags of a kind on one fixture; service: the cards on picks in the service cases.`,version:1,card:{bowM:.0035,thickM:.0012,columns:3,roughness:.36,paper:`#fffdf6`,ink:`#15171a`,soft:`#5a5f66`},sale:{bg:`#ffd31a`,panel:`#c8202a`,ink:`#1a1206`},disc:{panel:`#e8641a`,gap:`#8a8f96`},pending:`#1d5fb8`,newDays:28,perFixture:2,cellPx:128,flags:{sale:{words:[`SALE`],bg:`#c8202a`,ink:`#ffffff`,trim:`#ffd31a`,shape:`disc`,hang:`edge`,sizeM:.074},new:{words:[`NEW`],bg:`#1f7ac2`,ink:`#ffffff`,trim:`#ffffff`,shape:`burst`,hang:`edge`,sizeM:.066},local:{words:[`LOCAL`],bg:`#2f7a3c`,ink:`#ffffff`,trim:`#d8ecc8`,shape:`leaf`,hang:`hang`,sizeM:.05},lower:{words:[`LOWER`,`PRICE`],bg:`#ffffff`,ink:`#c8202a`,trim:`#c8202a`,shape:`arrow`,hang:`hang`,sizeM:.05},last:{words:[`LAST`,`CHANCE`],bg:`#e8641a`,ink:`#ffffff`,trim:`#ffffff`,shape:`ticket`,hang:`hang`,sizeM:.05}},itemEmblems:[[`sandwich|sub\\b|club|wrap|hoagie`,`sandwich`],[`salami|ham\\b|turkey|bologna|pastrami|prosciutto|pepperoni|mortadella|roast beef|corned`,`salami`],[`cheese|cheddar|swiss|gouda|brie|provolone|parmesan|havarti|muenster|mozzarella`,`cheese`],[`chicken|wings|drumstick|thigh`,`drumstick`],[`steak|beef|ribeye|sirloin|chuck|brisket|burger|short rib`,`cow`],[`salmon|tilapia|cod|trout|tuna|catfish|halibut|snapper|haddock|fish`,`fish`],[`pizza`,`pizza`],[`donut`,`donut`],[`cake|pie\\b|tart|cheesecake`,`cake`],[`loaf|bread|roll|baguette|bagel|ciabatta|sourdough|croissant`,`loaf`],[`soup|hot bar`,`pan`],[`coffee|latte|cappuccino|espresso|cold brew`,`cup`],[`apple`,`apple`],[`banana|plantain`,`banana`],[`carrot`,`carrot`],[`lettuce|kale|spinach|chard|greens|cabbage|herb|basil|parsley|cilantro|romaine`,`leaf`],[`grape`,`grapes`],[`rose|bouquet|tulip|sunflower|daisy`,`bloom`],[`sushi|roll tray`,`maki`]],service:{deli:{bg:`#fbf4e4`,ink:`#2a211a`,price:`#2a211a`,band:`P`,emblem:`sandwich`},meat:{bg:`#26231f`,ink:`#f7efe0`,price:`#ffffff`,band:`#b3312a`,emblem:`cow`},fish:{bg:`#f4f8fa`,ink:`#123a52`,price:`#123a52`,band:`#1c4f6e`,emblem:`fish`},bakery:{bg:`#fff6e4`,ink:`#4a2a14`,price:`#4a2a14`,band:`#b57b2c`,emblem:`wheat`},produce:{bg:`#26332a`,ink:`#f6f2e2`,price:`#ffe08a`,band:`#8a5a30`,emblem:`carrot`},cheese:{bg:`#fff3cf`,ink:`#4a2a10`,price:`#4a2a10`,band:`#d09a2c`,emblem:`cheese`},hot:{bg:`#2a1c14`,ink:`#fff0dc`,price:`#ffc56a`,band:`#b0693c`,emblem:`pan`},plain:{bg:`#fffdf6`,ink:`#15171a`,price:`#15171a`,band:`A`,emblem:``}}},oo=ao,so=ao.card,co=.686,lo=(e,t=900)=>`${t} ${e.toFixed(1)}px ${Da.poster}`,uo=(e,t=700)=>`${t} ${e.toFixed(1)}px ${Da.sign}`,fo=(e,t,n,r,i,a,o)=>{e.font=a(o);let s=e.measureText(t)?.width||t.length*o*.4,c=Math.min(1,i/s);c<.72&&(e.font=a(o*c/.72));let l=e.measureText(t)?.width||s*c;return e.fillText(t,n,r,i),Math.min(i,l)};function po(e,t,n,r,i){let a=qe();e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=i,e.fillRect(0,0,t,n*.14),e.fillRect(0,n*.94,t,n*.06),$e(e,a,n*.44,n*.55,n*.26,i,r),e.fillStyle=i,e.textBaseline=`alphabetic`,e.textAlign=`left`,fo(e,a.shortName.toUpperCase(),n*.82,n*.66,t-n*.92,e=>lo(e,850),n*.36)}function mo(e,t,n,r,i,a,o,s=``){let c=t<100,l=String(c?t:Math.floor(t/100)),u=c?`¢`:String(t%100).padStart(2,`0`),d=i/co;e.textBaseline=`alphabetic`,e.textAlign=`left`,e.fillStyle=o;let f=t=>{e.font=lo(d*t);let n=e.measureText(l)?.width||l.length*d*t*.42;e.font=lo(d*t*.52);let r=e.measureText(u)?.width||u.length*d*t*.22;return e.font=lo(d*t*.46),[c?0:e.measureText(`$`)?.width||d*t*.2,n,r]},p=1,m=f(1),h=e=>e[0]+e[1]+e[2]+i*.1;h(m)>a&&(p=a/h(m),m=f(p));let g=n-h(m),_=i*p,v=r-_;return c||(e.font=lo(d*p*.46),e.fillText(`$`,g,v+.46*_)),e.font=lo(d*p),e.fillText(l,g+m[0]+i*.04,r),e.font=lo(d*p*.52),e.fillText(u,g+m[0]+m[1]+i*.1,v+.52*_),s&&(e.textAlign=`right`,fo(e,s,n,r,m[2]+(c?-i*.02:m[1]*.12),e=>uo(e,750),_*.27),e.textAlign=`left`),g}var ho=(e,t,n,r,i,a,o,s,c)=>{let l=0;for(let e=0;e<a.length;e++)l=l*31+a.charCodeAt(e)>>>0;l=(l^o)>>>0||7,e.fillStyle=s;let u=t;for(;u<t+r;){let t=Math.max(1,Math.round((.7+(l&1)*.8)*c));e.fillRect(Math.round(u),n,t,i),u+=t+Math.max(1,Math.round((.7+(l>>1&1)*.7)*c)),l=Math.imul(l,1103515245)+12345>>>0}},go=(e,t,n,r,i,a,o)=>{e.fillStyle=a,e.fillRect(t,n,r,i),e.fillStyle=`rgba(0,0,0,0.16)`,e.fillRect(t,n+i-Math.max(1,o),r,Math.max(1,o)),e.fillRect(t+r-Math.max(1,o*.8),n,Math.max(1,o*.8),i)};function _o(e,t,n,r,i,a,o,s,c,l=null){let u=i/48,d=ro(a,s);e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),go(e,t,n,r,i,so.paper,u),e.fillStyle=Ja().tagBand,e.fillRect(t,n,r,Math.max(2,3*u)),e.textBaseline=`alphabetic`,e.textAlign=`left`,e.fillStyle=so.ink,fo(e,o,t+4*u,n+13*u,r-8*u,e=>lo(e,750),10.5*u);let f=l!==null,p=t+3.5*u,m=n+17*u,h=34*u,g=f?16.5*u:17*u;e.fillStyle=ia.shelfTag.unitPriceBox,e.beginPath(),e.roundRect?.(p,m,h,g,2*u),e.fill(),e.fillStyle=so.ink,e.textAlign=`center`,fo(e,d.value,p+h/2,m+9.4*u,h-3*u,e=>lo(e,850),11.5*u),fo(e,d.per,p+h/2,m+15.2*u,h-3*u,uo,5.4*u),e.textAlign=`left`,a>0?mo(e,a,t+r-4.5*u,n+(f?33.5:44.5)*u,(f?17.5:27.5)*u,r-48*u,so.ink):(e.fillStyle=so.ink,e.textAlign=`right`,fo(e,`SEE CLERK`,t+r-5*u,n+32*u,r-46*u,lo,15*u),e.textAlign=`left`),f?(e.fillStyle=ao.pending,e.fillRect(t,n+35.5*u,r,i-35.5*u),e.fillStyle=`#ffffff`,fo(e,`TONIGHT`,t+4*u,n+45*u,r*.5,uo,9*u),e.textAlign=`right`,fo(e,`$${(l/100).toFixed(2)}`,t+r-4*u,n+45.4*u,r*.5,lo,12.5*u),e.restore()):(ia.shelfTag.barcode&&ho(e,t+4*u,n+36.5*u,33*u,5.5*u,c,a,so.ink,u*.8),e.fillStyle=so.soft,fo(e,s.slice(0,16),t+4*u,n+46.8*u,34*u,uo,5*u),e.restore())}function vo(e,t,n,r,i,a,o,s,c,l){let u=i/48,d=ao.sale,f=l!==void 0&&l<a?l:Math.round(a*(1-o/100));e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),go(e,t,n,r,i,d.bg,u);let p=38*u;e.fillStyle=d.panel,e.beginPath(),e.moveTo(t,n),e.lineTo(t+p+5*u,n),e.lineTo(t+p-2*u,n+i),e.lineTo(t,n+i),e.closePath?.(),e.fill(),e.fillStyle=`#ffffff`,e.textBaseline=`alphabetic`,e.textAlign=`center`;let m=t+p*.48;fo(e,`SAVE`,m,n+14*u,p-6*u,lo,13.5*u),fo(e,`${o}%`,m,n+33*u,p-6*u,lo,24*u),e.fillStyle=d.bg,fo(e,`WEEKLY AD`,m-1.5*u,n+43*u,p-9*u,uo,6.4*u),e.textAlign=`left`,e.fillStyle=d.ink,fo(e,`${s.slice(0,26)} ${c.slice(0,9)}`,t+p+8*u,n+9.5*u,r-p-12*u,e=>lo(e,750),8.6*u),mo(e,f,t+r-4*u,n+38*u,24*u,r-p-12*u,d.ink);let h=`was $${(a/100).toFixed(2)}`;e.textAlign=`right`,e.fillStyle=d.ink;let g=fo(e,h,t+r-5*u,n+46*u,50*u,uo,6.6*u);e.fillRect(t+r-5*u-g*.7,n+43.2*u,g*.7,Math.max(1,.9*u)),e.restore()}function yo(e,t,n,r,i,a,o,s,c,l){let u=i/48;if(e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),go(e,t,n,r,i,l?`#eceded`:so.paper,u),e.fillStyle=l?ao.disc.gap:ao.disc.panel,e.fillRect(t,n,r,13*u),e.fillStyle=`#ffffff`,e.textBaseline=`alphabetic`,e.textAlign=`center`,fo(e,l?`MAKING ROOM`:`DISCONTINUED`,t+r/2,n+10.4*u,r-8*u,lo,11.5*u),e.textAlign=`left`,e.fillStyle=so.ink,l){e.fillStyle=`#4a4f56`,fo(e,s.slice(0,28),t+4*u,n+23*u,r-8*u,e=>lo(e,750),9*u),e.textAlign=`center`,fo(e,`RESET COMING`,t+r/2,n+40*u,r-10*u,lo,15*u),e.restore();return}let d=Math.max(1,Math.round(a*(1-o/100)));if(fo(e,s.slice(0,28),t+4*u,n+22*u,60*u,e=>lo(e,750),8.6*u),mo(e,d,t+r-4*u,n+44*u,25*u,r-68*u,so.ink),o>0){e.fillStyle=ao.sale.panel,e.beginPath(),e.roundRect?.(t+4*u,n+25.5*u,34*u,13*u,2*u),e.fill(),e.fillStyle=`#ffffff`,e.textAlign=`center`,fo(e,`${o}% OFF`,t+21*u,n+35.4*u,31*u,lo,10.5*u),e.textAlign=`left`,e.fillStyle=so.soft;let r=fo(e,`was $${(a/100).toFixed(2)}`,t+4*u,n+46*u,40*u,uo,6.4*u);e.fillRect(t+4*u+r*.3,n+43.4*u,r*.7,Math.max(1,.8*u))}else e.fillStyle=so.soft,fo(e,`WHILE IT LASTS`,t+4*u,n+33*u,52*u,uo,6.6*u),fo(e,c.slice(0,14),t+4*u,n+44*u,50*u,uo,6*u);e.restore()}function bo(e,t,n,r,i,a,o){let s=i/48,c=Math.max(1,Math.round((1-o/Math.max(1,a))*100)),l=r*.7,u=i*.78;e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.translate(t+r*.61,n+i*.5),e.rotate(-.06),e.fillStyle=`rgba(0,0,0,0.3)`,e.beginPath(),e.roundRect?.(-l/2+1.4*s,-u/2+1.6*s,l,u,3*s),e.fill(),e.fillStyle=`#b9ec2f`,e.beginPath(),e.roundRect?.(-l/2,-u/2,l,u,3*s),e.fill(),e.fillStyle=`#17330a`,e.fillRect(-l/2,-u/2+2*s,l,11*s),e.fillStyle=`#ffffff`,e.textBaseline=`alphabetic`,e.textAlign=`center`,fo(e,`REDUCED ${c}%`,0,-u/2+11*s,l-6*s,lo,10.5*s),e.fillStyle=`#17330a`,fo(e,`$${(o/100).toFixed(2)}`,0,u/2-4.5*s,l-8*s,lo,25*s),e.restore()}var xo=null;function So(){if(xo)return xo;let e=so.columns,t=e=>so.bowM*(1-4*e*e),n=new G(1,1,e,1),r=n.getAttribute(`position`),i=n.getAttribute(`normal`);for(let e=0;e<r.count;e++){let n=r.getX(e);r.setZ(e,t(n));let a=8*so.bowM*n/.07,o=Math.hypot(a,1);i.setXYZ(e,a/o,0,1/o)}let a=new G(1,1,1,1),o=a.getAttribute(`position`),s=a.getAttribute(`normal`),c=a.getAttribute(`uv`);for(let e=0;e<o.count;e++){let t=o.getY(e)<0;o.setXYZ(e,o.getX(e),.5,t?so.bowM*.5:-so.thickM),s.setXYZ(e,0,1,0),c.setY(e,.99)}return xo=rt([n,a],!1)}function Co(e,t=!1){let n=new z({map:e,roughness:so.roughness,metalness:0,...t?{alphaTest:.5,side:2}:{}});return n.name=t?`tag-flags`:`shelf-tag`,n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aUvRect;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
#ifdef USE_MAP
  vMapUv = aUvRect.xy + vec2(MAP_UV.x, 1.0 - MAP_UV.y) * aUvRect.zw;
#endif`)},n.customProgramCacheKey=()=>`shelf-tag`,n}var wo=Object.keys(ao.flags),To=e=>ao.flags[e];function Eo(e,t,n,r,i){let a=To(i),o=r/100;e.save(),e.translate(t+r/2,n+r/2),e.scale(o,o),e.lineJoin=`round`;let s=t=>{switch(e.beginPath(),a.shape){case`burst`:for(let n=0;n<24;n++){let r=n%2?t*.84:t,i=n/24*Math.PI*2;e.lineTo(Math.cos(i)*r,Math.sin(i)*r)}e.closePath();break;case`leaf`:e.moveTo(-t,t*.5),e.bezierCurveTo(-t,-t*.75,t*.2,-t*.9,t,-t*.62),e.bezierCurveTo(t*1.02,t*.35,t*.4,t*.95,-t*.62,t*.66),e.closePath();break;case`arrow`:e.moveTo(-t,-t*.72),e.lineTo(t,-t*.72),e.lineTo(t,t*.28),e.lineTo(0,t*.86),e.lineTo(-t,t*.28),e.closePath();break;case`ticket`:e.moveTo(-t,-t*.62),e.lineTo(t,-t*.62),e.lineTo(t,-t*.18),e.arc(t,0,t*.18,-Math.PI/2,Math.PI/2,!0),e.lineTo(t,t*.62),e.lineTo(-t,t*.62),e.lineTo(-t,t*.18),e.arc(-t,0,t*.18,Math.PI/2,-Math.PI/2,!0),e.closePath();break;default:e.arc(0,0,t,0,Math.PI*2)}};e.fillStyle=a.trim,s(48),e.fill(),e.fillStyle=a.bg,s(43),e.fill(),a.shape===`disc`&&(e.strokeStyle=a.trim,e.lineWidth=2,s(37),e.stroke()),a.shape===`leaf`&&(e.strokeStyle=`rgba(255,255,255,0.35)`,e.lineWidth=2,e.beginPath(),e.moveTo(-38,26),e.quadraticCurveTo(4,14,38,-24),e.stroke()),e.fillStyle=a.ink,e.textAlign=`center`,e.textBaseline=`alphabetic`;let c=a.words.length,l={leaf:64,disc:60,burst:56,arrow:68,ticket:58}[a.shape]??60;a.words.forEach((t,n)=>{let r=c>1?a.shape===`arrow`?25:28:42;e.font=lo(r);let i=e.measureText(t)?.width||60;i>l&&(r*=l/i,e.font=lo(r)),e.fillText(t,0,(a.shape===`arrow`?-9:0)+(n-(c-1)/2)*24+r*co/2)}),e.restore()}var Do=null,Oo=null,ko=null,Ao=null;function jo(){if(Oo)return Oo;let e=ao.cellPx,t=Do=document.createElement(`canvas`);t.width=e*wo.length,t.height=e;let n=t.getContext(`2d`);return n&&wo.forEach((t,r)=>Eo(n,r*e,0,e,t)),Oo=new ze(t),Oo.colorSpace=D,Oo.anisotropy=4,Oo.flipY=!1,Oo}function Mo(){let e=Do?.getContext(`2d`);e&&Oo&&(e.clearRect(0,0,e.canvas.width,e.canvas.height),wo.forEach((t,n)=>Eo(e,n*ao.cellPx,0,ao.cellPx,t)),Oo.needsUpdate=!0)}var No=e=>[wo.indexOf(e)/wo.length,0,1/wo.length,1],Po=()=>ko??=Co(jo(),!0);function Fo(){if(Ao)return Ao;let e=new G(1,1).translate(0,-.5,0).toNonIndexed(),t=new Oe(1.1,.03,.03).translate(-.55,-.12,0).toNonIndexed(),n=t.getAttribute(`uv`);for(let e=0;e<n.count;e++)n.setXY(e,.5,.86);return Ao=rt([e,t],!1)}function Io(e,t,n,r=[]){let i=To(e),a=i.sizeM,o=i.hang===`edge`?[0,0,a,0,0,a,0,0,-a,0,0,0,t/2+.006,n/2+.006,.02+a/2+.018,1]:[a,0,0,0,0,a,0,0,0,0,a,0,-t/2+a/2+.002,-n/2-a*.3,-.002,1];for(let e=0;e<16;e++)r[e]=o[e];return r}ao.itemEmblems.map(([e,t])=>[RegExp(`\\b(${e})`,`i`),t]);var Lo={_comment:`Version 28: the look of every sign in and on the store (VISUAL_DIRECTION 6.4af). Which sign a store has is chosen in store_style.json (exterior.sign, exterior.signLight); this file says how each kind is built, how big it may be and how bright. Metres, 0..1 colours as hex, glow as emissive strength at night.`,faces:{_comment:`One bounded store of sign pictures for the whole game: least recently used pictures are released past either limit.`,maxCount:320,maxMB:64,pxPerM:760,maxPx:2048,tierDetail:{low:.5,medium:.75,high:1,ultra:1}},building:{_comment:`The sign on the entry tower. The fascia is the clear brick between the canopy's sight line and the belt course.`,fascia:{centreAboveDoorShare:.575,maxHeightM:1.9,sideMarginM:.3,standOffM:.02},descriptors:[`MARKET`,`MARKETS`,`MARKETPLACE`,`FOODS`,`FOOD`,`GROCERY`,`GROCERS`,`GROCER`,`SUPERMARKET`,`MART`,`FRESH`,`PANTRY`,`PROVISIONS`,`CO-OP`,`COOP`,`FARMS`,`STORES`,`STORE`,`SUPPLY`,`FOODLAND`,`CENTER`,`CENTRE`],oneLineMaxChars:12,secondLine:{heightShare:.38,lift:.38,gapShare:.3,trackEm:.32,maxChars:34},twoLineGapShare:.16,maxLetterM:1.45,minLetterM:.34,letterPx:176,channel:{depthM:.13,slices:10,trimPx:5,racewayH:.2,racewayD:.09,glow:1.75,dayShare:.42,wallWash:.26,returnsDeep:.42},box:{rimM:.13,rimGlow:1.5,depthM:.24,frameM:.07,glow:1.15,dayShare:.4,wallWash:.2,heightShare:.86},neon:{tubePx:9,glow:2.3,dayShare:.5,wallWash:.42,panDepthM:.06,standM:.05,pan:`#17181b`},medallion:{discShare:1,depthM:.1,rimM:.07,glow:1.1,dayShare:.4,gapM:.32},painted:{glow:.2,lampGlow:.6,dayShare:.12,wearSpecks:420,shadow:.5},lampWash:{color:`#ffd9a0`,glow:.5},washDayShare:.04},road:{_comment:`The sign by the road at the lot's entrance: a monument on a masonry base with the store's cabinet, a changeable-letter board under it and the street number. heightM over 5 builds the pylon form on two clad legs.`,heightM:3.3,widthM:4.4,depthM:.62,baseH:.62,cabinetH:1.35,boardH:.92,boardRows:3,boardCols:22,glow:1.25,dayShare:.38,boardGlow:.62,stone:`#8f867a`,cap:`#5d554c`,clad:`#2b2d30`,hours:[`OPEN DAILY`,`6 AM - 11 PM`],idle:[`FRESH EVERY DAY`,`WELCOME NEIGHBORS`]},interior:{_comment:`Department signs and aisle markers share one picture sheet per store (atlasW wide, as tall as it needs, never past atlasMaxH).`,_comment_plates:`From above the ceiling the hanging boards give way to plates lying nearly flat (plateTiltDeg up at the back, toward the camera): hanging.plate and aisle.plate. tests/game/signCover.test.ts holds that they hide less of the shelves than version 27's boards.`,plateTiltDeg:20,atlasW:2048,atlasMaxH:4096,header:{_comment:`bulkheadM is a little shallower than version 27's 0.42 so that the board, its letters and the lamp bar all stay inside what the old header covered of the cases under it from above.`,bulkheadM:.37,letterM:.44,maxShare:.82,depthM:.05,slices:5,iconM:.66,pxPerM:250,glow:.62,washGlow:.55,wash:`#fff1d6`,barM:.035},hanging:{_comment:`No larger than the version 27 blade (2.4 x 0.6 m): a sign over a department never hides more of the fixtures under it than it did.`,minW:1.4,maxW:2.38,aspect:4,y:3.3,pxPerM:330,glow:.6,thickM:.03,rimM:.025,cableM:.006,minZoneM:10,plate:{maxW:1.9,dM:.4,y:2.3,capShare:.56,pxPerM:230}},aisle:{_comment:`There only while the camera is under the ceiling; from above a plate lies flat between the shelves in its place, lower and smaller. capM is the least height of a category's letters (docs/VISUAL_DIRECTION.md 6.4ag: read from 10 m in a 1280 x 720 picture is 9 pixels, 87 mm). words: the short name a category takes on a sign, for those whose full name cannot be set at that height.`,wM:1.86,hM:.88,bottomM:3.12,thickM:.06,rimM:.035,numberShare:.29,squeeze:.76,capM:.09,capMaxM:.12,maxCategories:4,pxPerM:310,glow:.62,plate:{wM:.95,dM:.62,y:2.3,pxPerM:170,glow:.16,shade:.52},cableM:.006,fromFrontM:1.5,backFromM:14,showWithinM:13,dropOverM:3,everyM:24,words:{"Canned Vegetables":`Vegetables`,"Canned Tuna & Fish":`Tuna & Fish`,"Canned & Dry Beans":`Beans`,"Oatmeal & Hot Cereal":`Oatmeal`,"Baking & Flour":`Baking Needs`,"Spices & Seasonings":`Spices`,"Condiments & Pickles":`Condiments`,"Salad Dressing & Oil":`Dressing & Oil`,"Peanut Butter, Jelly & Honey":`Peanut Butter`,"Carbonated Soft Drinks":`Soft Drinks`,"Sports & Energy Drinks":`Energy Drinks`,"Chips & Salty Snacks":`Chips & Snacks`,"Cookies & Crackers":`Cookies`,"Snack Bars & Nuts":`Bars & Nuts`,"Sandwich Bread & Buns":`Bread & Buns`,"Tortillas & International":`Tortillas`,"Pet Food & Treats":`Pet Food`,"Laundry & Cleaning":`Cleaning`,"Foil, Wraps & Bags":`Foil & Bags`,"Soap, Skin & Deodorant":`Soap & Skin`,"Pharmacy & Wellness":`Pharmacy`,"Diapers & Wipes":`Diapers`,"Feminine Care & Shaving":`Personal Care`,"Batteries & Light Bulbs":`Batteries`,"Seasonal & Outdoor":`Seasonal`,"Party & Disposables":`Party Supplies`,"Craft & Import Beer":`Craft Beer`,"Hard Seltzer & Cider":`Seltzer & Cider`,"Magazines & Puzzles":`Magazines`,"International Aisle":`International`,"Spice Blends & Rubs":`Spice Blends`,"Pet Treats & Toys":`Pet Treats`,"Prepared Meals & Meal Kits":`Meal Kits`,"Checkout Cold Drinks":`Cold Drinks`,"Frozen Vegetables & Fruit":`Frozen Veg`,"Ice Cream & Novelties":`Ice Cream`,"Frozen Potatoes & Appetizers":`Frozen Potatoes`,"Frozen Meat & Seafood":`Meat & Seafood`,"Domestic Beer":`Beer`,"Refrigerated Juice & Kombucha":`Cold Juice`,"Cottage Cheese & Dips":`Dips`,"Bacon, Sausage & Hot Dogs":`Bacon & Sausage`,"Packaged Lunch Meat":`Lunch Meat`,"Fresh Cut Fruit & Veg":`Cut Fruit`,"Melons & Tropical":`Melons`,"Beef Steaks & Roasts":`Beef`,"Hummus, Salsa & Olives":`Hummus & Salsa`,"Artisan Bread & Rolls":`Artisan Bread`,"Donuts & Pastries":`Donuts`,"Bakery Cookies & Brownies":`Bakery Cookies`,"Deli Sliced Meats":`Sliced Meats`,"Hot Foods & Rotisserie":`Hot Foods`,"Olives & Antipasto":`Olives`,"Coffee Bar Drinks":`Coffee Bar`,"Floral Arrangements":`Arrangements`}},departments:{produce:{icon:`leaf`,board:`wood`,font:`serif`,ink:`#f6f0df`},meat:{icon:`chicken`,board:`enamel`,font:`sans`,ink:`#ffffff`},seafood:{icon:`fish`,board:`enamel`,font:`sans`,ink:`#ffffff`},deli:{icon:`cheese`,board:`paint`,font:`serif`,ink:`#f7f0e0`},bakery:{icon:`bread`,board:`wood`,font:`serif`,ink:`#fbf1dc`},dairy:{icon:`droplet`,board:`enamel`,font:`sans`,ink:`#ffffff`},frozen:{icon:`icecream`,board:`enamel`,font:`sans`,ink:`#f4f9ff`},beer_wine:{icon:`grape`,board:`wood`,font:`serif`,ink:`#f4e7d2`},floral:{icon:`leaf`,board:`paint`,font:`serif`,ink:`#fff3f7`},hbc:{icon:`sparkle`,board:`paint`,font:`sans`,ink:`#ffffff`},gm:{icon:`sparkle`,board:`paint`,font:`sans`,ink:`#ffffff`},front_end:{icon:`logo`,board:`paint`,font:`sans`,ink:`#ffffff`},grocery:{icon:`logo`,board:`paint`,font:`sans`,ink:`#ffffff`}}},frieze:{_comment:`More than one line for a long wall: the frieze's panels take these in turn after the department's own words (set_dressing.json), so a 72 m wall never says one thing eight times.`,phrases:{produce:[[`IN SEASON NOW`,`Grown close to home`],[`CRISP & COLORFUL`,`Washed, trimmed, ready`]],meat:[[`HAND TRIMMED`,`Ask our butchers for any cut`],[`FRESH SEAFOOD`,`On ice every morning`]],deli:[[`MADE TO ORDER`,`Sandwiches, salads and hot meals`],[`FINE CHEESE`,`Cut from the wheel`]],bakery:[[`WARM FROM THE OVEN`,`Bread at six, pastry at seven`],[`CAKES TO ORDER`,`Ask at the counter`]],dairy:[[`MILK & EGGS`,`Delivered cold every day`],[`CHEESE & YOGURT`,`From farms we know`]],frozen:[[`ICE CREAM`,`Pints, bars and cones`],[`QUICK MEALS`,`Dinner in minutes`]],beer_wine:[[`LOCAL BREWS`,`Cold and ready`],[`THE CELLAR`,`Reds, whites and bubbles`]],floral:[[`FRESH CUT`,`Bouquets made here`]],hbc:[[`PHARMACY NEEDS`,`Care for the whole family`]],gm:[[`KITCHEN & CLEANING`,`Stock up and save`]],front_end:[[`SEE YOU SOON`,`{tagline}`]],grocery:[[`PANTRY FAVORITES`,`Low prices every day`],[`COFFEE · CEREAL · SNACKS`,`Aisle by aisle`],[`WEEKLY SPECIALS`,`Look for the yellow tags`]]}},selling:{_comment:`Window posters at the front by season (calendar season ids), the banners the store hangs for its own news, and the hours plate by the door.`,posters:{any:[[`FRESH BAKED`,`EVERY MORNING`,`bread`,`#8a4f24`],[`ROTISSERIE`,`CHICKEN $7.99`,`chicken`,`#b8232a`],[`DELI SANDWICHES`,`MADE TO ORDER`,`cheese`,`#1f4d3a`],[`WEEKLY AD`,`INSIDE`,`sparkle`,`#1d4ed8`]],spring:[[`STRAWBERRIES`,`2 FOR $5`,`berry`,`#c2334a`],[`GARDEN CENTER`,`NOW OPEN`,`leaf`,`#2d6a3a`]],summer:[[`GRILLING SEASON`,`STEAKS & CORN`,`chicken`,`#b8402a`],[`ICE COLD`,`DRINKS & ICE`,`soda`,`#1f6fb5`],[`SWEET PEACHES`,`$1.49 LB`,`orange`,`#d9772b`]],fall:[[`PUMPKINS`,`$4.99 EACH`,`orange`,`#c5631c`],[`APPLE CIDER`,`FRESH PRESSED`,`orange`,`#8a3b1e`],[`SOUP WEATHER`,`STOCK UP`,`bowl`,`#6b4a2a`]],winter:[[`HOLIDAY BAKING`,`ALL YOU NEED`,`cookies`,`#a3222c`],[`CITRUS SEASON`,`ORANGES $3.99 BAG`,`orange`,`#d98a1c`],[`WARM UP`,`COFFEE & COCOA`,`coffee`,`#4a3426`]]},posterEvery:3,posterGlow:.55,posterFrameM:.028,banner:{wM:5.6,hM:.95,grandOpeningDays:14,glow:.25},hoursPlate:{wM:.46,hM:.62,y:1.55,bg:`#1e1f21`,fg:`#f4f1ea`},exitSign:{hM:.62,glow:.9}}},Ro=Lo,zo=Lo.faces,Bo=new Map,Vo=0,Ho=0,Uo=0,Wo=(e,t)=>Math.round(e*t*4*1.34);function Go(e,t,n){let r=Bo.get(e);if(r)return Bo.delete(e),Bo.set(e,r),r.tex;let i=t(),a=new ze(i);a.colorSpace=D,a.anisotropy=8,a.name=`sign:${e.slice(0,48)}`,a.userData.aspect=(i.width||1)/(i.height||1),n?.(a);let o={tex:a,bytes:Wo(i.width||1,i.height||1)};for(Bo.set(e,o),Vo+=o.bytes,Ho++;Bo.size>zo.maxCount||Vo>zo.maxMB*1048576;){let t=Bo.keys().next().value;if(t===e)break;let n=Bo.get(t);Bo.delete(t),Vo-=n.bytes,n.tex.dispose(),Uo++}return Ii(a,t)}function Ko(){return{count:Bo.size,mb:Math.round(Vo/104857.6)/10,made:Ho,released:Uo,maxCount:zo.maxCount,maxMB:zo.maxMB}}typeof window<`u`&&typeof location<`u`&&/[?&]dev\b/.test(location.search??``)&&(window.shelfLifeSignFaces=Ko);function qo(e,t=``){let n=Ro.building,r=e.trim().toUpperCase().split(/\s+/).filter(Boolean);if(!r.length)return{main:[``],second:``};let i=``,a=r[r.length-1];r.length>=2&&n.descriptors.includes(a)&&r.slice(0,-1).join(` `).length>=4&&r.join(` `).length>9&&(i=a,r.pop());let o=r.join(` `),s=[o];if(r.length>=2&&o.length>n.oneLineMaxChars){let e=1,t=1/0;for(let n=1;n<r.length;n++){let i=Math.abs(r.slice(0,n).join(` `).length-r.slice(n).join(` `).length);i<t&&(t=i,e=n)}s=[r.slice(0,e).join(` `),r.slice(e).join(` `)]}let c=t.trim().toUpperCase();return!i&&c&&c.length<=n.secondLine.maxChars&&(i=c),{main:s,second:i}}function Jo(e,t,n,r){let i=Ro.building,a=Math.max(1,e.length),o=i.secondLine,s=i.twoLineGapShare,c=Math.max(.01,...e),l=a+(a-1)*s+(t>0?o.gapShare+o.heightShare:0),u=Math.min(i.maxLetterM,r/l,n/c);u=Math.max(Math.min(i.minLetterM,r/l,n/c),u);let d=t>0?Math.min(u*o.heightShare,n/t):0,f=(l-(t>0?o.heightShare:0))*u+d,p=[],m=f/2;for(let e=0;e<a;e++)p.push(m-u/2),m-=u*(1+s);m+=u*s;let h=t>0?m-u*o.gapShare-d/2:0;return{letterM:u,widthM:Math.max(c*u,t*d),heightM:f,secondM:d,lineYs:p,secondY:h}}function Yo(e,t,n){let r=[];for(let i of e){let e=i.toUpperCase().replace(/[^A-Z0-9 $.,&:%'/·!+-]/g,` `).replace(/\s+/g,` `).trim();for(;e.length>n&&r.length<t;){let t=e.lastIndexOf(` `,n);t<n*.4&&(t=n),r.push(e.slice(0,t).trim()),e=e.slice(t).trim()}if(e&&r.length<t&&r.push(e),r.length>=t)break}return r}var Xo=class{maxW;maxH;detail;asks=[];texture=null;width=0;height=0;constructor(e=Ro.interior.atlasW,t=Ro.interior.atlasMaxH,n=1){this.maxW=e,this.maxH=t,this.detail=n}cell(e,t,n){let r={w:Math.max(8,Math.min(this.maxW,Math.round(e))),h:Math.max(8,Math.min(this.maxH,Math.round(t))),draw:n,uv:[0,0,1,1]};return this.asks.push(r),r.uv}get cells(){return this.asks.length}build(){let e=[...this.asks].sort((e,t)=>t.h-e.h||t.w-e.w),t=[],n=0,r=0,i=0,a=0;for(let o of e)n+o.w>this.maxW&&(r+=i+2,n=0,i=0),t.push([o,n,r]),n+=o.w+2,i=Math.max(i,o.h),a=Math.max(a,n-2);let o=r+i,s=Math.min(this.detail,this.maxH/o);o=Math.max(16,Math.ceil(o*s/16)*16);let c=Math.max(16,Math.ceil(Math.max(1,a)*s/16)*16),l=document.createElement(`canvas`);l.width=c,l.height=o;let u=l.getContext(`2d`);for(let[e,n,r]of t){let t=n*s,i=r*s,a=e.w*s,l=e.h*s;u.save(),u.translate(t,i),u.beginPath(),u.rect(0,0,a,l),u.clip(),s!==1&&u.scale(s,s),e.draw(u,e.w,e.h),u.restore();let d=.5;e.uv[0]=(t+d)/c,e.uv[1]=1-(i+l-d)/o,e.uv[2]=(t+a-d)/c,e.uv[3]=1-(i+d)/o}let d=new ze(l);return d.colorSpace=D,d.anisotropy=8,d.name=`signAtlas`,this.texture=d,this.width=c,this.height=o,d}get mb(){return Math.round(Wo(this.width,this.height)/104857.6)/10}dispose(){this.texture?.dispose(),this.texture=null}},Zo=`"Liberation Sans", "DejaVu Sans", Arial, Helvetica, sans-serif`,Qo=`"Liberation Serif", "DejaVu Serif", Georgia, serif`;function $o(e,t){let n=e;`letterSpacing`in n&&(n.letterSpacing=`${Math.round(t)}px`)}function es(e){let t=parseInt(e.replace(`#`,``).padEnd(6,`0`).slice(0,6),16);return[t>>16&255,t>>8&255,t&255]}function ts(e,t){let[n,r,i]=es(e);return`rgba(${n},${r},${i},${t})`}function ns(e,t){let n=e=>Math.max(0,Math.min(255,Math.round(t>=0?e+(255-e)*t:e*(1+t)))).toString(16).padStart(2,`0`),[r,i,a]=es(e);return`#${n(r)}${n(i)}${n(a)}`}function rs(e){let[t,n,r]=es(e);return(.2126*t+.7152*n+.0722*r)/255}function is(e,t,n,r,i,a){a=Math.min(a,r/2,i/2),e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+r-a,n),e.quadraticCurveTo(t+r,n,t+r,n+a),e.lineTo(t+r,n+i-a),e.quadraticCurveTo(t+r,n+i,t+r-a,n+i),e.lineTo(t+a,n+i),e.quadraticCurveTo(t,n+i,t,n+i-a),e.lineTo(t,n+a),e.quadraticCurveTo(t,n,t+a,n),e.closePath()}function as(e,t,n,r,i,a=0,o=8){let s=n,c=()=>{e.font=i(s),$o(e,s*a)};for(c();s>o&&e.measureText(t).width>r;)s=Math.max(o,Math.floor(s*.94)),c();return s}var os={_comment:`One face for each department's signs, one family across the store (VISUAL_DIRECTION 6.4ah, REAL_STORE 8). ground: what the board is made of; face: its lettering (drawn: brush, script, chalk, neon; set: poster, sign, wide, serif, slab); colours are hex or P/A/S, the store's primary, accent and secondary; frame and lamp: how it is built; words: the strips and boards on fixtures that belong to it, by how they begin.`,version:1,strip:{capShare:.4,subShare:.2,emblemShare:.36},build:{letterM:.045,emblemM:.03,slices:6,frameM:.05,boardM:.05,haloShare:.09},kinds:{bakery:{ground:`plank`,bg:`#6b4326`,face:`brush`,ink:`#fff3da`,emblem:`wheat`,mark:[`#f1c56b`,`#b57b2c`],frame:`none`,halo:`#ffd9a0`,lamp:`goose`,words:[`BAKERY`,`BREAD`,`ARTISAN`,`FRESH BAKED`,`CAKES`,`DONUTS`,`PASTR`]},deli:{ground:`enamel`,bg:`S`,face:`slab`,ink:`P`,emblem:`salami`,mark:[`#a8362e`,`#f0d3b4`],frame:`P`,halo:``,lamp:`goose`,words:[`DELI`,`SANDWICH`,`SUBS`,`GRAB`]},butcher:{ground:`slate`,bg:`#23211f`,face:`poster`,ink:`#f6efe2`,emblem:`cow`,mark:[`#f6efe2`,`#b3312a`],frame:`#b3312a`,halo:``,lamp:`goose`,words:[`BUTCHER`,`MEAT`,`FRESH MEAT`,`POULTRY`,`BEEF`]},seafood:{ground:`scale`,bg:`#1c4f6e`,face:`wide`,ink:`#f3f8fa`,emblem:`fish`,mark:[`#f3f8fa`,`#e58a5f`],frame:`steel`,halo:`#cfeeff`,lamp:``,words:[`SEAFOOD`,`FISH`,`LIVE`]},cheese:{ground:`wheel`,bg:`#e6b13f`,face:`chalk`,ink:`#4a2a10`,emblem:`cheese`,mark:[`#fff0c0`,`#b8791d`],frame:`none`,halo:``,lamp:``,words:[`CHEESE`,`OLIVES`]},produce:{ground:`whitewash`,bg:`#f1ecdf`,face:`market`,ink:`#2f6b34`,emblem:`carrot`,mark:[`#e27a2a`,`#3f8a3b`],frame:`none`,halo:``,lamp:`goose`,words:[`PRODUCE`,`FRESH PRODUCE`,`SALAD`]},floral:{ground:`paint`,bg:`#f6dfe2`,face:`script`,ink:`#8c2f55`,emblem:`bloom`,mark:[`#d4577f`,`#5f9150`],frame:`#8c2f55`,halo:``,lamp:``,words:[`FLORAL`,`FRESH FLOWERS`,`FRESH CUT`]},hot_food:{ground:`copper`,bg:`#b0693c`,face:`poster`,ink:`#fff4e2`,emblem:`pan`,mark:[`#fff4e2`,`#ffb43a`],frame:`#2a1c14`,halo:`#ffb067`,lamp:``,words:[`HOT FOOD`,`HOT`,`ROTISSERIE`,`SOUP`,`WINGS`]},pizza:{ground:`brick`,bg:`#5b2a22`,face:`neon`,ink:`#ff5a3c`,emblem:`pizza`,mark:[`#ffd25a`,`#ff5a3c`],frame:`#16110f`,halo:`#ff5a3c`,lamp:``,words:[`PIZZA`]},sushi:{ground:`cloth`,bg:`#1d2a44`,face:`chalk`,ink:`#ffffff`,emblem:`maki`,mark:[`#ffffff`,`#e2543c`],frame:`#c39a63`,halo:``,lamp:``,words:[`SUSHI`,`TIDEWAVE`]},coffee:{ground:`chalk`,bg:`#262a28`,face:`chalk`,ink:`#fbf5e6`,emblem:`cup`,mark:[`#fbf5e6`,`#d9a56a`],frame:`#7a5230`,halo:``,lamp:`goose`,words:[`COFFEE`,`CAFE`,`ESPRESSO`]},dairy:{ground:`enamel`,bg:`#f7f8f5`,face:`sign`,ink:`#1f5f9c`,emblem:`milk`,mark:[`#1f5f9c`,`#9fc9e8`],frame:`#1f5f9c`,halo:``,lamp:``,words:[`DAIRY`,`MILK`,`EGGS`,`YOGURT`,`JUICE`]},frozen:{ground:`ice`,bg:`#2b78b4`,face:`wide`,ink:`#ffffff`,emblem:`flake`,mark:[`#ffffff`,`#bfe6ff`],frame:`steel`,halo:`#d8f2ff`,lamp:``,words:[`FROZEN`,`ICE CREAM`,`PIZZA AND`,`VEGETABLES`]},beer_wine:{ground:`barrel`,bg:`#7a4f2c`,face:`roman`,ink:`#f7e8cb`,emblem:`grapes`,mark:[`#8d3a63`,`#8fae57`],frame:`none`,halo:`#ffdca0`,lamp:``,words:[`BEER`,`WINE`,`SPIRITS`]},pharmacy:{ground:`light`,bg:`#fbfdfc`,face:`sign`,ink:`#1b7a5c`,emblem:`mortar`,mark:[`#1b7a5c`,`#8fd0b8`],frame:`steel`,halo:``,lamp:``,words:[`PHARMACY`]}},header:{_comment:`The board on the bulkhead over a department's wall: as high as hM lets the bulkhead, as wide as its words, its letters and emblem cut out and standing proud.`,hM:.9,pxPerM:280,maxShare:.86,maxAspect:7.5,lampEveryM:1.3,lampOutM:.2},menus:{_comment:`Menu boards on the wall under a department's sign (store/menuBoards.ts): what the store carries now and its price at the register, the best sellers of these categories, one line an item. rows a board, wM x hM metres, yM its middle.`,wM:1.9,hM:.86,yM:2.9,gapM:.22,rows:6,pxPerM:300,glow:.4,minWallM:4.5,wall:{_comment:`What hangs beside the boards, outward from them on the left and on the right, each piece only where the wall is long enough (store/counterWall.ts). Everything stands above 2.4 m: the wall under it is the staff's work line.`,shelfYM:2.47,tierM:.44,depthM:.28,hangYM:3.12,clockR:.25,photoHM:.56,gapM:.2,widthM:{shelf:1.5,rail:1.25,rolls:.85,clock:.6,photo:.95},sides:{bakery:[[`shelf`,`photo`,`rail`,`shelf`],[`shelf`,`rail`,`clock`,`shelf`]],deli:[[`shelf`,`rail`,`photo`,`shelf`],[`shelf`,`clock`,`rolls`,`rail`]],butcher:[[`rail`,`shelf`,`rolls`,`shelf`],[`shelf`,`rolls`,`photo`,`rail`]]}},boards:{bakery:[{title:`Bread`,categories:[`artisan_bread`]},{title:`Pastry & Cakes`,categories:[`pastries`,`cakes_pies`]}],deli:[{title:`By the Pound`,categories:[`deli_meats`,`deli_cheese`]},{title:`Ready to Eat`,categories:[`prepared_foods`,`hot_foods`]}],meat:[{title:`Beef & Pork`,categories:[`beef_cuts`,`pork`]},{title:`Fish & Shellfish`,categories:[`seafood`],kind:`seafood`}]}},zones:{produce:`produce`,meat:`butcher`,seafood:`seafood`,deli:`deli`,bakery:`bakery`,dairy:`dairy`,frozen:`frozen`,beer_wine:`beer_wine`,floral:`floral`,hbc:`pharmacy`}},ss=os,cs=os.kinds,ls=.716,us=.686,ds=e=>cs[e]??cs.deli,fs=e=>os.zones[e]??null;function ps(e){let t=e.trim().toUpperCase(),n=null,r=0;for(let[e,i]of Object.entries(cs))for(let a of i.words)t.startsWith(a)&&a.length>r&&(n=e,r=a.length);return n}var ms=(e,t=qe())=>e===`P`?t.primary:e===`A`?t.accent:e===`S`?t.secondary:e===`steel`?`#b9bec3`:e,hs={poster:{font:e=>`900 ${e}px ${Da.poster}`,cap:us,upper:!0,track:.045},sign:{font:e=>`800 ${e}px ${Da.sign}`,cap:us,upper:!0,track:.06},wide:{font:e=>`700 ${e}px ${Da.wide}`,cap:us,upper:!0,track:.16},serif:{font:e=>`bold ${e}px ${Qo}`,cap:ls,upper:!1,track:.02},slab:{font:e=>`900 ${e}px ${Da.sign}`,cap:us,upper:!0,track:.1}},gs={market:{hand:`caps`,weight:.085,nib:.13,jitter:.008},roman:{hand:`caps`,weight:.065,nib:.14,angle:0,serif:.13},brush:{hand:`script`,weight:.075,nib:.1},script:{hand:`script`,weight:.04,nib:.055},chalk:{hand:`caps`,weight:.15,jitter:.012},neon:{hand:`caps`,weight:.13}},_s=(e,t)=>{let n=gs[e];return n&&Fa(t,n.hand)?n:null},vs=(e,t)=>hs[e]?.upper?t.toUpperCase():t;function ys(e,t,n){let r=_s(t,n);if(r)return Ia(n,r.hand)+r.weight+(r.nib??0);let i=hs[t]??hs.serif;e.save(),e.font=i.font(100),$o(e,i.track*100);let a=e.measureText(vs(t,n)).width;return $o(e,0),e.restore(),a/(100*i.cap)}function bs(e,t,n,r,i,a,o,s=!1){let c=ys(e,t,n)*a,l=_s(t,n);if(e.save(),l){let u=r-c/2+(l.weight+(l.nib??0))*a/2,d=i+a/2;t===`neon`&&!s?(e.shadowColor=o,e.shadowBlur=a*.32,La(e,n,l.hand,u,d,a,{color:o,weight:l.weight}),La(e,n,l.hand,u,d,a,{color:o,weight:l.weight}),e.shadowBlur=0,La(e,n,l.hand,u,d,a,{color:`#fff1e6`,weight:l.weight*.42})):La(e,n,l.hand,u,d,a,{color:o,weight:l.weight,nib:l.nib,jitter:l.jitter,angle:l.angle,serif:l.serif,seed:n.length})}else{let l=hs[t]??hs.serif,u=vs(t,n);e.font=l.font(a/l.cap),$o(e,l.track*a/l.cap),e.textAlign=`left`,e.textBaseline=`alphabetic`,e.fillStyle=o;let d=r-c/2,f=i+a/2;t===`slab`&&(e.lineJoin=`miter`,e.lineWidth=a*.07,e.strokeStyle=o,e.strokeText(u,d,f)),e.fillText(u,d,f),t===`slab`&&!s&&a>26&&(e.lineWidth=a*.028,e.strokeStyle=rs(o)>.5?`rgba(0,0,0,0.45)`:`rgba(255,255,255,0.75)`,e.strokeText(u,d,f)),$o(e,0)}e.restore()}var xs=(e,t,n,r,i,a,o=1)=>{e.fillStyle=i;for(let i=0;i<r;i++){let r=Math.sin((i+1)*127.1*o)*43758.5,s=Math.sin((i+1)*311.7*o)*24634.6;e.fillRect((r-Math.floor(r))*t,(s-Math.floor(s))*n,a,a)}};function Ss(e,t,n,r,i,a=n){let o=e.createLinearGradient(0,0,0,n);o.addColorStop(0,ns(i,.08)),o.addColorStop(1,ns(i,-.12)),e.fillStyle=o,e.fillRect(0,0,t,n);let s=a,c=(r,a,o)=>{for(let c=0;c<r;c++){let l=c*n/r;e.fillStyle=ns(i,(c*7%5-2)*.045),e.fillRect(0,l,t,n/r+1),e.strokeStyle=a,e.lineWidth=Math.max(1,s*.006);for(let i=0;i<5;i++){let a=l+(i+.5)/5*n/r;e.globalAlpha=.1+(i*3+c)%4*.05,e.beginPath(),e.moveTo(0,a);for(let n=0;n<=t;n+=s*.25)e.lineTo(n,a+Math.sin(n/s*2.1+i*2+c*1.7)*s*o);e.stroke()}e.globalAlpha=1,e.fillStyle=ts(`#000000`,.4),e.fillRect(0,l+n/r-Math.max(1,s*.012),t,Math.max(1,s*.012)),e.fillStyle=`rgba(255,255,255,0.14)`,e.fillRect(0,l,t,Math.max(1,s*.008))}};switch(r){case`plank`:c(3,`#1d0f06`,.012);break;case`whitewash`:c(4,`#7d6b50`,.01);break;case`enamel`:{let r=e.createLinearGradient(0,0,t*.6,n);r.addColorStop(0,`rgba(255,255,255,0.35)`),r.addColorStop(.35,`rgba(255,255,255,0)`),r.addColorStop(1,`rgba(0,0,0,0.06)`),e.fillStyle=r,e.fillRect(0,0,t,n);break}case`slate`:case`chalk`:e.globalAlpha=.022;for(let r=0;r<26;r++)e.fillStyle=`#ffffff`,e.beginPath(),e.ellipse(r*.7548%1*t,r*.5698%1*n,s*(.3+r%5*.08),s*.07,-.25+r%7*.07,0,7),e.fill();e.globalAlpha=1,xs(e,t,n,Math.min(500,t*n/500),`rgba(255,255,255,0.05)`,Math.max(1,s*.008));break;case`scale`:{let r=s*.22;for(let a=Math.ceil(n/(r*.5))+1;a>=-1;a--)for(let n=-1;n<=t/r+1;n++){let t=(n+(a%2?.5:0))*r,o=a*r*.5;e.fillStyle=ns(i,Math.sin(n*12.9+a*78.2)*.09),e.beginPath(),e.arc(t,o,r*.52,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(255,255,255,0.2)`,e.lineWidth=Math.max(1,r*.05),e.stroke()}break}case`wheel`:{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(255,255,255,0.28)`),r.addColorStop(.5,`rgba(255,255,255,0)`),r.addColorStop(1,`rgba(110,60,0,0.25)`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let r=0;r<t/s*7;r++){let i=r*.618%1*t,a=r*.37%1*n,o=s*(.02+r%4*.012);e.fillStyle=`rgba(140,84,14,0.32)`,e.beginPath(),e.ellipse(i,a,o*1.3,o,.2,0,7),e.fill()}break}case`copper`:for(let r=0;r<n;r+=2)e.fillStyle=`rgba(${r%4?255:40},${r%4?220:20},${r%4?190:10},${.03+(Math.sin(r*7.3)+1)*.035})`,e.fillRect(0,r,t,2);{let r=e.createLinearGradient(0,0,t,0);for(let e=0;e<=6;e++)r.addColorStop(e/6,e%2?`rgba(255,214,176,0.32)`:`rgba(60,24,6,0.18)`);e.fillStyle=r,e.fillRect(0,0,t,n)}break;case`brick`:{let r=s/6,a=r*2.7;for(let o=0;o*r<n;o++)for(let n=-1;n*a<t;n++)e.fillStyle=ns(i,Math.sin(o*41+n*17)*.12),e.fillRect((n+o%2*.5)*a,o*r,a-r*.13,r*.87);break}case`cloth`:{let r=Math.max(3,Math.round(t/(s*1.1)));for(let i=0;i<r;i++){let a=e.createLinearGradient(i*t/r,0,(i+1)*t/r,0);a.addColorStop(0,`rgba(0,0,0,0.35)`),a.addColorStop(.1,`rgba(255,255,255,0.05)`),a.addColorStop(.5,`rgba(255,255,255,0.09)`),a.addColorStop(.92,`rgba(0,0,0,0.03)`),a.addColorStop(1,`rgba(0,0,0,0.4)`),e.fillStyle=a,e.fillRect(i*t/r,0,t/r,n)}e.strokeStyle=`rgba(255,255,255,0.10)`,e.lineWidth=s*.02;for(let r=0;r<t/s*4;r++)for(let t=0;t<2;t++)for(let i=1;i<=3;i++)e.beginPath(),e.arc((r+t*.5)*s*.28,n-t*s*.09+s*.04,s*.05*i,Math.PI,0),e.stroke();break}case`ice`:{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(226,247,255,0.55)`),r.addColorStop(.45,`rgba(255,255,255,0.04)`),r.addColorStop(1,`rgba(6,40,84,0.35)`),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(255,255,255,0.16)`,e.lineWidth=Math.max(1,s*.008);for(let n=0;n<t/s*5;n++){let t=n*s*.21;e.beginPath(),e.moveTo(t,0),e.lineTo(t+s*.16,s*(.12+n%3*.1)),e.lineTo(t+s*.05,s*(.3+n%4*.08)),e.stroke()}break}case`barrel`:{let r=Math.max(6,Math.round(t/(s*.2)));for(let a=0;a<r;a++)e.fillStyle=ns(i,Math.sin(a*9.7)*.11),e.fillRect(a*t/r,0,t/r+1,n),e.fillStyle=`rgba(20,8,0,0.45)`,e.fillRect((a+1)*t/r-s*.008,0,s*.012,n);let a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,`rgba(0,0,0,0.3)`),a.addColorStop(.4,`rgba(255,230,190,0.12)`),a.addColorStop(1,`rgba(0,0,0,0.35)`),e.fillStyle=a,e.fillRect(0,0,t,n);for(let r of[.05,.86])e.fillStyle=`#2c2a28`,e.fillRect(0,r*n,t,n*.09),e.fillStyle=`rgba(255,255,255,0.2)`,e.fillRect(0,r*n,t,n*.015);break}case`light`:{e.fillStyle=ns(i,-.02),e.fillRect(0,0,t,n);let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t*.6);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(1,`rgba(208,226,220,0.7)`),e.fillStyle=r,e.fillRect(0,0,t,n);break}}}function Cs(e,t,n,r,i,a){let o=ds(r),s=ys(e,o.face,i),c=o.face===`brush`||o.face===`script`,l=n*.16,u=n*.35,d=n*.2,f=t-l*2-u*2-d,p=n*(c?.48:a?.4:.46);s*p>f&&(p=f/s,u=Math.min(u,Math.max(n*.24,p*1)));let m=s*p,h=(t-(u*2+d+m))/2,g=h+u*2+d+m/2,_=n*(a?c?.47:.49:.53),v=c&&`gjpqy`.includes(i.slice(-1))?p*1.25:0;return{emblem:{cx:h+u,cy:n/2,r:u},word:{cx:g,cy:_,cap:p,w:m},over:{cx:g,cy:Math.max(n*.15,_-p/2-n*.12),cap:n*.06},sub:{cx:g-v/2,cy:Math.min(n*.845,_+p/2+n*.135),cap:n*.074,room:m*1.02-v}}}function ws(e,t,n,r,i=7.5){let a=ds(t),o=a.face===`brush`||a.face===`script`;return Math.min(i,Math.max(2.6,1.22+ys(e,a.face,n)*(o?.48:r?.4:.46)+.12))}var Ts=(e,t,n,r,i,a,o,s=700)=>{let c=i/us,l=()=>{e.font=`${s} ${c}px ${Da.sign}`,$o(e,c*.16)};l();let u=e.measureText(t).width;u>a&&(c*=a/u,l()),e.textAlign=`center`,e.textBaseline=`alphabetic`,e.fillStyle=o,e.fillText(t,n+c*.08,r+i/2),$o(e,0)};function Es(e,t,n,r,i,a,o=`all`,s=``,c=qe()){let l=ds(r),u=ms(l.bg,c),d=ms(l.ink,c),f=Cs(e,t,n,r,i,a),[p,m]=[ms(l.mark[0],c),ms(l.mark[1],c)];if(o===`all`||o===`ground`){Ss(e,t,n,l.ground,u);let r=ts(d,.92);if(l.halo&&o===`ground`){let t=e.createRadialGradient(0,0,0,0,0,1);t.addColorStop(0,ts(l.halo,.5)),t.addColorStop(.55,ts(l.halo,.2)),t.addColorStop(1,ts(l.halo,0)),e.save(),e.translate(f.word.cx,f.word.cy),e.scale(f.word.w*.62,f.word.cap*1.05),e.fillStyle=t,e.fillRect(-1,-1,2,2),e.restore()}if(l.ground===`enamel`||l.ground===`paint`){e.strokeStyle=ts(ms(l.frame,c),.85),e.lineWidth=n*.012;let r=n*.07;e.strokeRect(r,r,t-r*2,n-r*2),e.lineWidth=n*.005,e.strokeRect(r*1.35,r*1.35,t-r*2.7,n-r*2.7)}Ts(e,c.shortName.toUpperCase(),f.over.cx,f.over.cy,f.over.cap,f.word.w*.9,ts(d,.8));{let t=f.word.w/2;e.font=`700 ${f.over.cap/us}px ${Da.sign}`,$o(e,f.over.cap/us*.16);let r=e.measureText(c.shortName.toUpperCase()).width/2+n*.05;if($o(e,0),e.fillStyle=ts(c.accent,rs(u)>.6?.9:1),t-r>n*.08)for(let i of[-1,1])e.fillRect(i<0?f.over.cx-t:f.over.cx+r,f.over.cy-n*.004,t-r,n*.01)}a&&Ts(e,a.toUpperCase(),f.sub.cx,f.sub.cy,f.sub.cap,f.sub.room,r)}o===`ground`&&!l.halo&&(e.save(),e.shadowColor=`rgba(0,0,0,${rs(u)>.55?.5:.75})`,e.shadowBlur=n*.05,e.shadowOffsetY=n*.045+n*4,e.shadowOffsetX=n*.014,e.translate(0,-n*4),e.beginPath(),e.rect(0,0,t,n*5),e.clip(),Ta(e,l.emblem,f.emblem.cx,f.emblem.cy,f.emblem.r,`#000000`,`#000000`,`#000000`),bs(e,l.face,i,f.word.cx,f.word.cy,f.word.cap,`#000000`,!0),e.restore()),o===`all`?(e.save(),e.shadowColor=`rgba(0,0,0,0.45)`,e.shadowBlur=n*.03,e.shadowOffsetY=n*.02,e.shadowOffsetX=n*.008,Ta(e,l.emblem,f.emblem.cx,f.emblem.cy,f.emblem.r,p,m,u),bs(e,l.face,i,f.word.cx,f.word.cy,f.word.cap,ns(d,-.35),!0),e.restore(),Ta(e,l.emblem,f.emblem.cx,f.emblem.cy,f.emblem.r,p,m,u),bs(e,l.face,i,f.word.cx,f.word.cy,f.word.cap,d)):o===`word`?bs(e,l.face,i,f.word.cx,f.word.cy,f.word.cap,s||d,!!s):o===`emblem`&&Ta(e,l.emblem,f.emblem.cx,f.emblem.cy,f.emblem.r,p,m,u)}function Ds(e,t,n,r,i,a=qe()){let o=ds(r),s=ms(o.bg,a),c=ms(o.ink,a);Ss(e,t,n,o.ground,s,n*1.6);let l=os.strip,u=i.split(`·`).map(e=>e.trim()).filter(e=>e&&!/\d\.\d\d|\$|\d+ FOR/i.test(e)),d=u[0]??i,f=u.slice(1).join(`   ·   `),p=d.toLowerCase().replace(/(^|\s)\S/g,e=>e.toUpperCase()),m=o.face===`neon`?`poster`:o.face,h=m===`brush`||m===`script`,g=n*l.capShare*(h?1.25:1),_=ys(e,m,p),v=n*l.emblemShare,y=n*.32,b=n*l.subShare;e.font=`700 ${b/us}px ${Da.sign}`,$o(e,b/us*.14);let x=f?e.measureText(f.toUpperCase()).width:0;$o(e,0);let S=()=>v*2+y+_*g+(x?y*1.6+x:0),C=1;S()>t*.94&&(C=t*.94/S(),g*=C);let w=(t-(v*2+y+_*g+(x?y*1.6+x*C:0)))/2,T=n*.5;if(Ta(e,o.emblem,w+v,T,v,ms(o.mark[0],a),ms(o.mark[1],a),s),e.save(),e.shadowColor=`rgba(0,0,0,0.4)`,e.shadowBlur=n*.03,e.shadowOffsetY=n*.02,bs(e,m,p,w+v*2+y+_*g/2,T,g,r===`pizza`?`#fff0dc`:c),e.restore(),x){let t=w+v*2+y+_*g;e.fillStyle=ts(ms(`A`,a),.95),e.fillRect(t+y*.75,T-n*.2,Math.max(1,n*.018),n*.4),e.font=`700 ${b*C/us}px ${Da.sign}`,$o(e,b*C/us*.14),e.textAlign=`left`,e.textBaseline=`alphabetic`,e.fillStyle=ts(c,.88),e.fillText(f.toUpperCase(),t+y*1.6,T+b*C/2),$o(e,0)}e.fillStyle=ts(`#000000`,.22),e.fillRect(0,n-Math.max(1,n*.03),t,Math.max(1,n*.03)),e.fillStyle=`rgba(255,255,255,0.22)`,e.fillRect(0,0,t,Math.max(1,n*.022))}var Os=`"Liberation Sans", "DejaVu Sans", Arial, Helvetica, sans-serif`,ks=`"Liberation Serif", "DejaVu Serif", Georgia, serif`,As=`"Liberation Mono", "DejaVu Sans Mono", monospace`;function js(e,t,n,r){let i=Rs(n)<.08;return i&&/^#(8ef0a0|ff3030|ff3b30|9fc9ff)/i.test(r)?`led`:i&&/^#f0ead6/i.test(r)?`chalk`:/^#ffd400|^#f2b705/i.test(n)?`promo`:/^#f7f5ee|^#ffffff|^#f7f3ea/i.test(n)&&t<.5?`paper`:t>=.16?`department`:`band`}function Ms(e,t,n,r){let i=r.logo||(r.style??`band`)===`band`?qe():null;return Go(`sign|${e}|${t.toFixed(3)}|${n.toFixed(3)}|${r.bg}|${r.fg}|${r.style??``}|${r.accent??``}|${r.font??``}|${r.sub??``}|${r.align??``}|${i?`${i.logo}${i.primary}${i.accent}${i.secondary}`:``}`,()=>Ns(e,t,n,r),e=>{e.anisotropy=16})}function Ns(e,t,n,r){let i=r.style??js(e,n,r.bg,r.fg),a=Math.max(.2,t/Math.max(.01,n)),o=Math.max(256,Math.min(Ro.faces.maxPx,Math.round(t*Ro.faces.pxPerM))),s=Math.max(48,Math.min(2048,Math.round(o/a))),c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`),u=e.split(`
`),d=(i===`band`||i===`department`)&&u.length===1?ps(e):null;if(d)return Ds(l,o,s,d,e),c;let f=r.accent??r.fg;if(i===`department`){let e=l.createLinearGradient(0,0,0,s);e.addColorStop(0,Bs(r.bg,.08)),e.addColorStop(1,Vs(r.bg,.12)),l.fillStyle=e,l.fillRect(0,0,o,s),l.strokeStyle=Hs(f,.75),l.lineWidth=Math.max(2,s*.025),l.strokeRect(s*.12,s*.12,o-s*.24,s-s*.24),l.strokeStyle=Hs(f,.35),l.lineWidth=Math.max(1,s*.01),l.strokeRect(s*.18,s*.18,o-s*.36,s-s*.36)}else if(i===`chalk`){l.fillStyle=`#1e1f1c`,l.fillRect(0,0,o,s),l.fillStyle=`#6b4a2a`,l.fillRect(0,0,o,s*.06),l.fillRect(0,s*.94,o,s*.06),l.fillRect(0,0,s*.06/a*a,s),l.fillRect(o-s*.06,0,s*.06,s),l.fillStyle=`#6b4a2a`,l.fillRect(0,0,s*.06,s),l.globalAlpha=.08,l.fillStyle=`#ffffff`;for(let e=0;e<40;e++)l.fillRect(e*97%o,e*53%s,o*.1,2);l.globalAlpha=1}else if(i===`led`){l.fillStyle=`#0b0b0b`,l.fillRect(0,0,o,s),l.fillStyle=`#161616`;for(let e=0;e<s;e+=4)l.fillRect(0,e,o,1)}else if(i===`promo`){l.fillStyle=r.bg,l.fillRect(0,0,o,s),l.fillStyle=`rgba(255,255,255,0.18)`;for(let e=0;e<Math.PI*2;e+=Math.PI/12)l.beginPath(),l.moveTo(o/2,s/2),l.lineTo(o/2+Math.cos(e)*o,s/2+Math.sin(e)*o),l.lineTo(o/2+Math.cos(e+.1)*o,s/2+Math.sin(e+.1)*o),l.closePath(),l.fill()}else if(i===`paper`)l.fillStyle=r.bg,l.fillRect(0,0,o,s),l.fillStyle=Hs(f,1),l.fillRect(0,0,o,Math.max(3,s*.08));else{let e=l.createLinearGradient(0,0,0,s);e.addColorStop(0,Bs(r.bg,.05)),e.addColorStop(1,Vs(r.bg,.08)),l.fillStyle=e,l.fillRect(0,0,o,s),l.fillStyle=Hs(f,.5),l.fillRect(0,s-Math.max(2,s*.06),o,Math.max(2,s*.06))}let p=r.font===`serif`?ks:r.font===`condensed`?Os:i===`chalk`?ks:i===`led`?As:Os,m=i===`chalk`?``:`bold `,h=i===`chalk`&&u.length>1?`italic `:``,g=r.sub?s*.3:0,_=s-g-s*(i===`department`?.26:.2),v=(i===`promo`||i===`chalk`)&&u.length>1?2:1,y=v+(u.length-1),b=Math.floor(_/y*.86),x=Math.min(o*(i===`department`?.78:.9),r.logo?o-s*2.3:o),S=e=>(i===`department`||i===`band`)&&r.font!==`serif`?`${Math.round(e*.08)}px`:`0px`,C=l,w=e=>{l.font=`${h}${m}${e}px ${p}`,`letterSpacing`in C&&(C.letterSpacing=S(e))},T=e=>u.every((t,n)=>(w(n===0?e*v:e),l.measureText(t).width<=x));for(;b>8&&!T(b);)b=Math.floor(b*.94);l.textBaseline=`middle`,l.textAlign=r.align??`center`;let E=r.align===`left`?s*.3:o/2,D=y*b*1.15,O=(s-g)/2-D/2;if(u.forEach((e,t)=>{let n=t===0?b*v:b;w(n),O+=n*1.15/2,(i===`department`||i===`band`||i===`promo`)&&(l.shadowColor=`rgba(0,0,0,0.35)`,l.shadowBlur=n*.12,l.shadowOffsetY=n*.05),l.fillStyle=r.fg,l.fillText(e,E,O),l.shadowColor=`transparent`,l.shadowBlur=0,l.shadowOffsetY=0,i===`chalk`&&t===0&&(l.fillStyle=Hs(r.fg,.6),l.fillRect(o/2-n*2.5,O+n*.62,n*5,Math.max(1,n*.04))),O+=n*1.15/2}),r.sub&&(l.font=`italic ${Math.floor(g*.55)}px ${ks}`,`letterSpacing`in C&&(C.letterSpacing=`1px`),l.fillStyle=Hs(r.fg,.9),l.fillText(r.sub,o/2,s-g*.55)),r.logo){let e=qe();Ye(l,e.logo,s*.55,s/2,s*.22,r.fg),Ye(l,e.logo,o-s*.55,s/2,s*.22,r.fg)}return c}function Ps(e,t,n,r){let i=Ms(e,t,n,r),a=new H(new G(t,n),new z({map:i,emissive:new V(16777215),emissiveMap:i,emissiveIntensity:r.glow??.4,roughness:.6}));return a.castShadow=!1,a.receiveShadow=!1,Fs.add(a.material),a}var Fs=new WeakSet;function Is(e){let t=e.material;!Array.isArray(t)&&Fs.has(t)&&(t.map?.dispose(),t.dispose())}function Ls(e,t,n,r){let i=new Ke,a=r.frame??Vs(r.bg,.5),o=new H(new at(t+n*.3,n+n*.3,.06,2,.02),new z({color:a,roughness:.5,metalness:.2}));o.castShadow=!0,i.add(o);let s=Ps(e,t,n,{...r,style:r.style??`department`});s.position.z=.032,i.add(s);for(let e of[-t/2+n*.15,t/2-n*.15])for(let t of[-n/2,n/2]){let n=new H(new Oe(.02,.02,.012),new z({color:13619924,metalness:1,roughness:.3}));n.position.set(e,t,.04),i.add(n)}if(r.lightBar!==!1){let e=new H(new Oe(t*.9,.04,.04),new z({color:1974049,roughness:.4,metalness:.6}));e.position.set(0,n/2+n*.15+.14,.12),i.add(e);let a=Math.max(2,Math.round(t/1.1));for(let e=0;e<a;e++){let r=-t*.4+e/(a-1)*t*.8,o=new H(new Oe(.02,.02,.26),new z({color:1974049,roughness:.4,metalness:.6}));o.position.set(r,n/2+n*.15+.14,.25),i.add(o);let s=new H(new at(.16,.09,.16,2,.02),new z({color:1974049,roughness:.4,metalness:.6}));s.position.set(r,n/2+n*.15+.1,.36),s.rotation.x=.5,i.add(s);let c=new H(new G(.1,.1),new z({color:16777215,emissive:new V(16773336),emissiveIntensity:4}));c.position.set(r,n/2+n*.15+.06,.34),c.rotation.x=-Math.PI/2+.5,i.add(c)}if(r.wash!==!1){let e=new fe(16773336,3,t*.9,.1);e.position.set(0,n/2+n*.15+.08,.3),e.lookAt(0,0,.03),i.add(e)}}return i}function Rs(e){let t=parseInt(e.replace(`#`,``).padEnd(6,`0`).slice(0,6),16),n=e=>(e/=255,e<=.03928?e/12.92:((e+.055)/1.055)**2.4);return .2126*n(t>>16&255)+.7152*n(t>>8&255)+.0722*n(t&255)}function zs(e,t,n){let r=parseInt(e.replace(`#`,``).padEnd(6,`0`).slice(0,6),16),i=e=>Math.max(0,Math.min(255,Math.round(n?e+(255-e)*t:e*(1-t)))).toString(16).padStart(2,`0`);return`#${i(r>>16&255)}${i(r>>8&255)}${i(r&255)}`}function Bs(e,t){return zs(e,t,!0)}function Vs(e,t){return zs(e,t,!1)}function Hs(e,t){let n=parseInt(e.replace(`#`,``).padEnd(6,`0`).slice(0,6),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${t})`}var Us=new Map;function Ws(e,t,n,r){let i=`${e}|${t}|${n}|${r}`,a=Us.get(i);if(a)return a;let o=document.createElement(`canvas`);o.width=512,o.height=256;let s=o.getContext(`2d`);s.fillStyle=`#c9a26b`,s.fillRect(0,0,512,256);for(let e=0;e<512;e+=6)s.fillStyle=e%12?`rgba(0,0,0,0.05)`:`rgba(255,255,255,0.05)`,s.fillRect(e,0,3,256);s.fillStyle=e,s.fillRect(0,40,512,150),s.fillStyle=t,s.textAlign=`center`,s.textBaseline=`middle`,s.font=`bold 60px "DejaVu Sans", Arial, sans-serif`,s.fillText(n,256,100,480),s.font=`34px "DejaVu Sans", Arial, sans-serif`,s.fillText(r,256,160,480),s.fillStyle=`#3b2a14`,s.font=`18px "DejaVu Sans", Arial, sans-serif`,s.textAlign=`left`,s.fillText(`THIS SIDE UP  ·  DO NOT STACK OVER 5 HIGH`,14,222),s.textAlign=`right`,s.fillText(`LOT ${Math.abs(Js(i))%9e4+1e4}`,498,222),s.beginPath(),s.moveTo(470,30),s.lineTo(484,10),s.lineTo(498,30),s.closePath(),s.fill(),s.fillRect(480,28,8,8);let c=new ze(o);return c.colorSpace=D,c.anisotropy=4,Us.set(i,c),c}var Gs=null;function Ks(e=10133670){if(!Gs){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.clearRect(0,0,256,256),t.strokeStyle=`#ffffff`,t.lineWidth=12,t.lineCap=`square`;for(let e=0;e<=256;e+=64)t.beginPath(),t.moveTo(e,0),t.lineTo(e,256),t.stroke(),t.beginPath(),t.moveTo(0,e),t.lineTo(256,e),t.stroke();Gs=new ze(e),Gs.wrapS=Gs.wrapT=ge,Gs.anisotropy=8}return new z({color:e,map:Gs,alphaMap:Gs,transparent:!0,alphaTest:.25,side:2,metalness:.8,roughness:.45})}var qs=(e,t)=>[e/.2,t/.2];function Js(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t|0}var Ys={label:0,solid:1,body:2,contents:3,cap:4},Xs={inherit:0,metal:1,gloss:2,matte:3},Zs=(e,t=1,n=0)=>({mode:e,rgb:[t,t,t],surf:n}),Qs=(e,t=0)=>({mode:Ys.solid,rgb:[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255],surf:t}),X=Zs(Ys.label),$s=Zs(Ys.body),Z=Zs(Ys.body,.86),ec=Zs(Ys.body,.72),Q=Zs(Ys.contents,1,Xs.gloss),tc=Zs(Ys.contents,.8,Xs.gloss),nc=Zs(Ys.contents,1,Xs.matte),$=Zs(Ys.cap,1,Xs.gloss),rc=Zs(Ys.cap,1,Xs.matte),ic=Zs(Ys.cap,1,Xs.metal),ac=Qs(13225168,Xs.metal),oc=Qs(15132908,Xs.metal),sc=Qs(13214794,Xs.metal),cc=Qs(15987178,Xs.matte),lc=Qs(13214315,Xs.matte),uc=Qs(1908257,Xs.matte),dc=Qs(14477550,Xs.gloss),fc=Qs(13624561,Xs.gloss),pc=Qs(16052710,Xs.matte),mc=(e,t,n)=>e+(t-e)*n,hc=e=>Math.min(1,Math.max(0,e)),gc=class{pos=[];nor=[];uv=[];part=[];xf=null;nm=null;v=new N;under(e,t){let n=this.xf,r=this.nm;this.xf=e,this.nm=new B().getNormalMatrix(e),t(),this.xf=n,this.nm=r}put(e,t,n,r,i){this.xf?(this.v.set(e[0],e[1],e[2]).applyMatrix4(this.xf),this.pos.push(this.v.x,this.v.y,this.v.z),this.v.set(t[0],t[1],t[2]).applyMatrix3(this.nm).normalize(),this.nor.push(this.v.x,this.v.y,this.v.z)):(this.pos.push(e[0],e[1],e[2]),this.nor.push(t[0],t[1],t[2])),this.uv.push(n,r),this.part.push(i.rgb[0],i.rgb[1],i.rgb[2],i.mode+8*i.surf)}tri(e,t,n,r,i=[0,0],a=[0,0],o=[0,0],s,c,l){let u=bc(e,t,n);(u[0]!==0||u[1]!==0||u[2]!==0)&&(this.put(e,s??u,i[0],i[1],r),this.put(t,c??u,a[0],a[1],r),this.put(n,l??u,o[0],o[1],r))}quad(e,t,n,r,i,a=[0,0,1,1]){this.tri(e,t,n,i,[a[0],a[1]],[a[2],a[1]],[a[2],a[3]]),this.tri(e,n,r,i,[a[0],a[1]],[a[2],a[3]],[a[0],a[3]])}box(e,t,n,r,i,a,o){let s=`mode`in o?{all:o}:o,c=(e,t,n,r,i)=>{let a=s[e]===void 0?e===`bottom`?null:s.all??null:s[e];a&&(`part`in a?this.quad(t,n,r,i,a.part,a.uv):this.quad(t,n,r,i,a))};c(`front`,[e,n,a],[t,n,a],[t,r,a],[e,r,a]),c(`back`,[t,n,i],[e,n,i],[e,r,i],[t,r,i]),c(`right`,[t,n,a],[t,n,i],[t,r,i],[t,r,a]),c(`left`,[e,n,i],[e,n,a],[e,r,a],[e,r,i]),c(`top`,[e,r,a],[t,r,a],[t,r,i],[e,r,i]),c(`bottom`,[e,n,i],[t,n,i],[t,n,a],[e,n,a])}skin(e,t){let n=e[0].length,r=t.closed!==!1,i=r?n:n-1,a=new Set(t.hard??[]),o=(t,i)=>e[t][r?(i+n)%n:i],s=[];for(let n=0;n+1<e.length;n++){s.push([]);for(let e=0;e<i;e++){let r=o(n,e),i=o(n,e+1),a=o(n+1,e+1),c=o(n+1,e),l=vc(_c(a,r),_c(c,i));s[n].push(t.flip?[-l[0],-l[1],-l[2]]:l)}}let c=(e,n,o,c)=>{if(t.facet)return yc(s[e][c]);let l=[0,0,0],u=a.has(n)?[e]:[n-1,n].filter(e=>e>=0&&e<s.length);for(let e of u)for(let t of[o-1,o]){let n=r?(t+i)%i:t;n<0||n>=i||(l[0]+=s[e][n][0],l[1]+=s[e][n][1],l[2]+=s[e][n][2])}return l[0]===0&&l[1]===0&&l[2]===0?yc(s[e][c]):yc(l)},l=t.uv??(()=>[0,0]);for(let n=0;n+1<e.length;n++)for(let e=0;e<i;e++){let r=t.pt(n,e),i=o(n,e),a=o(n,e+1),s=o(n+1,e+1),u=o(n+1,e),d=c(n,n,e,e),f=c(n,n,e+1,e),p=c(n,n+1,e+1,e),m=c(n,n+1,e,e),h=l(n,e,0,n,i),g=l(n,e,1,n,a),_=l(n,e,1,n+1,s),v=l(n,e,0,n+1,u);t.flip?(this.tri(i,s,a,r,h,_,g,d,p,f),this.tri(i,u,s,r,h,v,_,d,m,p)):(this.tri(i,a,s,r,h,g,_,d,f,p),this.tri(i,s,u,r,h,_,v,d,p,m))}}fan(e,t,n=!1,r=()=>[.5,.5]){for(let i=1;i+1<e.length;i++){let a=e[0],o=e[n?i+1:i],s=e[n?i:i+1];this.tri(a,o,s,t,r(a),r(o),r(s))}}lathe(e,t,n={}){let r=n.segs??10,i=n.n??2,a=n.sx??1,o=n.sz??1,s=n.cx??0,c=n.cz??0,l=t=>Array.from({length:r},(n,l)=>{let u=l/r*Math.PI*2,d=Math.sin(u),f=Math.cos(u),p=i===2?1:(Math.abs(d)**+i+Math.abs(f)**+i)**(-1/i),m=e[t];return[s+m[0]*a*p*d,m[1],c+(m[2]??m[0])*o*p*f]}),u=e.map((e,t)=>l(t)),d=t.flatMap((t,n)=>t.mode===Ys.label?[e[n][1],e[n+1][1]]:[]),[f,p]=n.labelY??(d.length?[Math.min(...d),Math.max(...d)]:[0,1]),m=n.labelW??2*Math.max(...e.map(e=>e[0]))*a*.92,h=n.back??$s,g=e=>{let t=e/r+.5;return t-Math.floor(t+1e-9)},_=e=>n.wrap===`front`?Math.cos(e/r*Math.PI*2)>.2&&Math.cos((e+1)/r*Math.PI*2)>.2:g(e)+1/r>.200001&&g(e)<.799999;this.skin(u,{hard:n.hard,pt:(e,n)=>t[e].mode===Ys.label?_(n)?X:h:t[e],uv:(e,t,i,a,o)=>[n.wrap===`front`?hc(.5+(o[0]-s)/m):hc((g(t)+i/r-.2)/.6),hc((o[1]-f)/(p-f))]}),n.top&&this.fan(u[u.length-1],n.top,!1,n.topLabel?e=>[hc(e[0]+.5),hc(.5-e[2])]:void 0),n.bottom&&this.fan(u[0],n.bottom,!0)}grid(e,t,n,r,i=(e,t)=>[e,t],a=!1){let o=(r,i)=>n(r/e,i/t),s=(r,i)=>{let o=.001,s=r/e,c=i/t,l=yc(vc(_c(n(Math.min(1,s+o),c),n(Math.max(0,s-o),c)),_c(n(s,Math.min(1,c+o)),n(s,Math.max(0,c-o)))));return a?[-l[0],-l[1],-l[2]]:l};for(let n=0;n<t;n++)for(let c=0;c<e;c++){let l=o(c,n),u=o(c+1,n),d=o(c+1,n+1),f=o(c,n+1),p=s(c,n),m=s(c+1,n),h=s(c+1,n+1),g=s(c,n+1),_=i(c/e,n/t),v=i((c+1)/e,n/t),y=i((c+1)/e,(n+1)/t),b=i(c/e,(n+1)/t);a?(this.tri(l,d,u,r,_,y,v,p,h,m),this.tri(l,f,d,r,_,b,y,p,g,h)):(this.tri(l,u,d,r,_,v,y,p,m,h),this.tri(l,d,f,r,_,y,b,p,h,g))}}build(){let e=new ie;return e.setAttribute(`position`,new x(this.pos,3)),e.setAttribute(`normal`,new x(this.nor,3)),e.setAttribute(`uv`,new x(this.uv,2)),e.setAttribute(`aPart`,new x(this.part,4)),e.computeBoundingBox(),e.computeBoundingSphere(),e}},_c=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],vc=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],yc=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function bc(e,t,n){let r=vc(_c(t,e),_c(n,e)),i=Math.hypot(r[0],r[1],r[2]);return i<1e-12?[0,0,0]:[r[0]/i,r[1]/i,r[2]/i]}function xc(e,t={}){let n=t.y0??0,r=t.y1??1,i=t.seal??.035,a=t.x??.5,o=t.depth??1,s=t.sag??.8,c=n+i*(r-n),l=r-i*(r-n),u=e=>(t,n)=>{let r=Math.max(0,Math.sin(Math.PI*n**+s))**.6,i=Math.max(0,1-Math.abs(2*t-1)**2.2)**.55;return[(t-.5)*2*a*(.93+.07*Math.sin(Math.PI*n)),mc(c,l,n),e*(.004+.49*o*r*i)]};e.grid(t.nx??4,t.ny??6,u(1),X,(e,t)=>[e,(mc(c,l,t)-n)/(r-n)]),e.grid(2,3,u(-1),t.back??Z,void 0,!0);let d=t.sealPart??ec,f=a*.93;for(let[t,i]of[[n,c],[l,r]])e.quad([-f,t,.004],[f,t,.004],[f,i,.004],[-f,i,.004],d),e.quad([f,t,-.004],[-f,t,-.004],[-f,i,-.004],[f,i,-.004],d)}function Sc(e,t=1,n=.06){let r=t*(1-n),i=e=>(t,n)=>[(t-.5)*.96,n*r,e*(.006+.49*Math.max(0,1-Math.abs(2*t-1)**2.4)**.5*(1-n)**.75)];e.grid(4,5,i(1),X,(e,n)=>[e,n*r/t]),e.grid(2,3,i(-1),Z,void 0,!0),e.quad([-.48,r,.006],[.48,r,.006],[.48,t,.006],[-.48,t,.006],ec),e.quad([.48,r,-.006],[-.48,r,-.006],[-.48,t,-.006],[.48,t,-.006],ec)}function Cc(e,t,n,r,i,a,o,s,c=4,l=0){e.grid(c,c,(e,s)=>{let u=Math.max(0,(1-Math.abs(2*e-1)**2.6)*(1-Math.abs(2*s-1)**2.6))**.45,d=l?l*Math.abs(Math.sin(e*c*2.4+.7)*Math.cos(s*c*2.4+.3)):0;return[mc(t,n,e),a+(o-a)*u*(1-l)+(o-a)*d*u,mc(i,r,s)]},s)}function wc(e,t,n,r,i,a,o=8){e.lathe([[r,i],[r,a]],[cc],{segs:o,cx:t,cz:n,sx:1,sz:1,top:cc}),e.lathe([[r*.34,a+.001],[r*.34,a+.002]],[lc],{segs:5,cx:t,cz:n,top:uc})}var Tc=e=>t=>t.lathe([[.42,0],[.5,.04],[.5,.12],[.455,.16],[.5,.2],[.455,.24],[.5,.28],[.5,.56],[.455,.6],[.5,.64],[.44,.76],[.2,.9],[.23,.905],[.23,1]],[e,e,e,e,e,e,X,e,e,e,e,$,$],{segs:8,top:$,hard:[11,12],back:e}),Ec=e=>t=>t.lathe([[.44,0],[.485,.8],[.5,.81],[.5,1]],[X,$,$],{segs:14,n:e,top:$,hard:[1,2]}),Dc={can:e=>e.lathe([[.5,0],[.5,.035],[.475,.04],[.475,.96],[.5,.965],[.5,1],[.445,.985]],[ic,ic,X,ic,ic,ic],{segs:12,hard:[1,2,3,4,5],top:ic}),can_slim:e=>e.lathe([[.37,0],[.47,.035],[.5,.08],[.5,.87],[.43,.95],[.42,1],[.37,.985]],[ac,X,X,X,ac,ac],{hard:[4,5],top:ac,labelY:[.035,.95]}),canister:e=>e.lathe([[.5,0],[.5,.025],[.488,.03],[.488,.895],[.5,.9],[.5,1]],[ac,ac,X,$,$],{segs:12,hard:[1,2,3,4],top:$}),aerosol:e=>e.lathe([[.5,0],[.5,.7],[.44,.77],[.3,.8],[.3,.83],[.36,.83],[.36,1]],[X,ac,ac,ac,$,$],{hard:[1,3,4,5],top:$}),bottle_soda:e=>e.lathe([[.4,0],[.5,.06],[.5,.2],[.45,.27],[.45,.33],[.5,.4],[.5,.66],[.46,.73],[.3,.84],[.15,.905],[.17,.91],[.17,1]],[Q,Q,Q,Q,Q,X,Q,Q,dc,$,$],{top:$,hard:[9,10],back:Q}),bottle_water:Tc(fc),bottle_sport:Tc(Q),bottle_wine:e=>e.lathe([[.04,.07],[.42,0],[.5,.03],[.5,.12],[.5,.5],[.5,.56],[.46,.63],[.26,.74],[.17,.8],[.17,.86],[.19,.862],[.19,1]],[tc,Q,Q,X,Q,Q,Q,Q,Q,$,$],{top:$,hard:[1,9,10],back:Q}),bottle_beer:e=>e.lathe([[.44,0],[.5,.03],[.5,.1],[.5,.42],[.5,.48],[.34,.62],[.2,.72],[.2,.86],[.2,.93],[.23,.935],[.23,1]],[Q,Q,X,Q,Q,Q,$s,Q,ic,ic],{top:ic,hard:[6,7,8,9],back:Q}),bottle_carafe:e=>e.lathe([[.44,0],[.5,.04],[.5,.18],[.44,.23],[.44,.31],[.5,.36],[.5,.72],[.46,.78],[.3,.87],[.3,.9],[.34,.9],[.34,1]],[Q,Q,Q,Q,Q,X,Q,Q,Q,$,$],{n:3,top:$,hard:[9,10],back:Q}),bottle_sauce:e=>e.lathe([[.42,0],[.5,.04],[.5,.14],[.5,.62],[.46,.7],[.26,.84],[.2,.87],[.24,.87],[.24,1]],[Q,Q,X,Q,Q,Q,$,$],{n:2.6,top:$,hard:[6,7],back:Q}),bottle_glass:e=>e.lathe([[.44,0],[.5,.03],[.5,.12],[.5,.52],[.5,.58],[.3,.72],[.17,.8],[.17,.92],[.2,.92],[.2,1]],[Q,Q,X,Q,Q,Q,Q,$,$],{top:$,hard:[7,8],back:Q}),bottle_oval:e=>e.lathe([[.46,0],[.5,.03],[.5,.1],[.5,.7],[.47,.8],[.4,.85],[.42,.85],[.42,1]],[$s,$s,X,$s,$s,$,$],{n:2.4,top:$,hard:[5,6]}),bottle_pump:e=>{e.lathe([[.46,0],[.5,.03],[.5,.08],[.5,.56],[.44,.64],[.2,.68],[.2,.74],[.07,.74],[.07,.86]],[$s,$s,X,$s,$s,$,$,$],{n:2.4,hard:[5,6,7]}),e.box(-.14,.14,.86,.93,-.14,.14,{all:$,bottom:$}),e.box(-.07,.07,.88,.925,.14,.5,{all:$,bottom:$,back:null}),e.box(-.05,.05,.82,.88,.4,.5,$)},bottle_spray:e=>{e.lathe([[.46,0],[.5,.03],[.5,.1],[.48,.5],[.36,.6],[.2,.66],[.2,.72]],[Q,Q,X,Q,Q,$],{n:3,hard:[5],back:Q}),e.box(-.16,.16,.72,.87,-.3,.2,{all:$,bottom:$}),e.box(-.16,.16,.87,1,-.3,.04,$),e.box(-.1,.1,.8,.93,.2,.46,{all:$,bottom:$,back:null}),e.box(-.05,.05,.84,.9,.46,.5,uc),e.under(new I().makeTranslation(0,.72,.3).multiply(new I().makeRotationX(-.5)),()=>e.box(-.06,.06,-.2,0,-.03,.03,{all:$,bottom:$}))},bottle_pill:e=>e.lathe([[.5,0],[.5,.06],[.5,.6],[.46,.68],[.36,.72],[.42,.72],[.42,1]],[cc,X,cc,cc,$,$],{top:$,hard:[4,5],back:cc}),jug_handle:e=>{e.lathe([[.44,0],[.5,.04],[.5,.12],[.5,.5],[.5,.56],[.44,.68],[.3,.8],[.16,.88],[.16,.93],[.19,.93],[.19,1]],[Q,Q,X,Q,Q,Q,Q,Q,$,$],{segs:16,n:4,wrap:`front`,top:$,hard:[8,9],back:Q}),e.box(.3,.42,.52,.84,-.42,-.3,tc),e.box(.1,.42,.78,.86,-.42,-.3,{all:tc,bottom:tc})},jug_detergent:e=>{e.lathe([[.3,0],[.36,.04],[.36,.12],[.36,.6],[.34,.68],[.22,.8],[.16,.84],[.16,.88],[.2,.88],[.2,1]],[$s,$s,X,$s,$s,$s,$s,$,$],{segs:16,n:3,cx:-.14,sz:1.38,wrap:`front`,labelW:.62,top:$,hard:[7,8]}),e.box(.1,.5,.66,.76,-.18,.18,{all:Z,bottom:Z,left:null}),e.box(.38,.5,.26,.66,-.16,.16,Z),e.box(.1,.5,.14,.26,-.2,.2,{all:Z,left:null})},tube:e=>{e.lathe([[.3,0],[.3,.16],[.42,.2]],[$,$s],{segs:8,hard:[1]});let t=e=>Array.from({length:8},(t,n)=>{let r=n/8*Math.PI*2;return[mc(.42,.5,e)*Math.sin(r),mc(.2,.97,e),mc(.42,.03,e**.8)*Math.cos(r)]});e.skin([t(0),t(.5),t(1)],{pt:(e,t)=>t<2||t>5?X:Z,uv:(e,t,n,r,i)=>[hc(i[0]+.5),hc((i[1]-.2)/.77)]}),e.box(-.5,.5,.97,1,-.02,.02,ec)},stick:e=>e.lathe([[.46,0],[.5,.03],[.5,.58],[.47,.6],[.5,.62],[.5,.96],[.44,1]],[$s,X,ec,$,$,$],{n:2.3,top:$,hard:[2,3,4]}),jar:e=>e.lathe([[.5,0],[.5,.12],[.5,.7],[.5,.78],[.44,.85],[.47,.85],[.47,1]],[Q,X,Q,Q,ic,ic],{segs:14,top:ic,hard:[4,5],back:Q}),jar_spice:e=>e.lathe([[.5,0],[.5,.08],[.5,.62],[.5,.7],[.46,.72],[.5,.72],[.5,1]],[Q,X,Q,Q,$,$],{segs:8,top:$,hard:[3,4,5],back:Q}),carton_gable:e=>{let t=.78,n=.93;e.box(-.5,.5,0,t,-.5,.5,{front:{part:X,uv:[0,0,1,.8]},back:{part:X,uv:[0,0,1,.8]},left:Z,right:Z,top:null}),e.quad([-.5,t,.5],[.5,t,.5],[.5,n,0],[-.5,n,0],X,[0,.8,1,1]),e.quad([.5,t,-.5],[-.5,t,-.5],[-.5,n,0],[.5,n,0],X,[0,.8,1,1]),e.tri([.5,t,.5],[.5,t,-.5],[.5,n,0],Z),e.tri([-.5,t,-.5],[-.5,t,.5],[-.5,n,0],Z),e.box(-.5,.5,.92,1,-.012,.012,$s),e.under(new I().makeTranslation(.2,.84,.27).multiply(new I().makeRotationX(Math.atan2(.15,.5))),()=>e.lathe([[.13,0],[.13,.06]],[$],{segs:8,top:$}))},carton_brick:e=>{e.box(-.5,.5,0,.96,-.5,.5,{front:X,back:X,left:Z,right:Z,top:$s}),e.lathe([[.11,.96],[.11,1]],[$],{segs:8,cx:.22,cz:.1,top:$})},carton_egg:e=>{e.box(-.5,.5,0,.5,-.5,.44,{all:Z,front:ec});for(let t=0;t<6;t++)e.box(t/6-.5+.015,(t+1)/6-.5-.015,.05,.46,.44,.5,{all:Z,back:null});let t=.5,n=.5,r=.42;e.quad([-.5,t,n],[.5,t,n],[.5,1,r],[-.5,1,r],X,[0,.7,1,.94]),e.quad([.5,t,-.5],[-.5,t,-.5],[-.5,1,-.42],[.5,1,-.42],Z),e.quad([.5,t,n],[.5,t,-.5],[.5,1,-.42],[.5,1,r],Z),e.quad([-.5,t,-.5],[-.5,t,n],[-.5,1,r],[-.5,1,-.42],Z),e.quad([-.5,1,r],[.5,1,r],[.5,1,-.42],[-.5,1,-.42],X)},box:e=>e.box(-.5,.5,0,1,-.5,.5,{front:X,back:X,left:Z,right:Z,top:$s}),box_window:e=>{let t=-.28,n=.28,r=.16,i=.5,a=.5;e.box(-.5,.5,0,1,-.5,.5,{front:null,back:X,left:Z,right:Z,top:$s});let o=(t,n,r,i,o)=>e.quad([t,r,a],[n,r,a],[n,i,a],[t,i,a],o,[t+.5,r,n+.5,i]);o(-.5,.5,0,r,X),o(-.5,.5,i,1,X),o(-.5,t,r,i,X),o(n,.5,r,i,X),o(t,n,r,i,Q)},box_flat:e=>e.box(-.5,.5,0,1,-.5,.5,{front:{part:X,uv:[0,.7,1,.94]},back:Z,left:Z,right:Z,top:X}),box_tissue:e=>{e.box(-.5,.5,0,.86,-.5,.5,{front:X,back:X,left:Z,right:Z,top:$s});let t=Array.from({length:6},(e,t)=>{let n=t/6*Math.PI*2;return[.26*Math.sin(n),.862,.14*Math.cos(n)]});for(let n=0;n<6;n++)e.tri(t[n],t[(n+1)%6],[.03*(n%2?1:-1),1,0],cc)},carton_handle:e=>{e.box(-.5,.5,0,.94,-.5,.5,{front:X,back:X,left:Z,right:Z,top:{part:X,uv:[0,.7,1,.94]}}),e.box(-.2,.2,.94,1,-.05,.05,ec);for(let t of[-1,1])e.quad([t*.34-.07,.942,.12],[t*.34+.07,.942,.12],[t*.34+.07,.942,-.12],[t*.34-.07,.942,-.12],uc)},carrier_six:e=>{e.box(-.5,.5,0,.45,-.5,.5,{front:{part:X,uv:[0,.3,1,1]},back:{part:X,uv:[0,.3,1,1]},left:Z,right:Z,top:uc}),e.box(-.3,.3,.45,1,-.02,.02,$s),e.quad([-.12,.84,.021],[.12,.84,.021],[.12,.93,.021],[-.12,.93,.021],uc);for(let t=0;t<3;t++)for(let n of[-1,1])e.lathe([[.15,.45],[.14,.56],[.06,.72],[.06,.82],[.075,.82],[.075,.88]],[Q,Q,Q,ic,ic],{segs:6,cx:(t-1)*.33,cz:n*.26,top:ic,hard:[3,4]})},pack_shrink:e=>{e.box(-.5,.5,0,.12,-.5,.5,lc),e.box(-.49,.49,.12,.86,-.49,.49,{front:X,back:dc,left:dc,right:dc,top:dc});for(let t=0;t<4;t++)for(let n=0;n<3;n++)e.lathe([[.07,.86],[.07,1]],[$],{segs:5,cx:(t-1.5)*.24,cz:(n-1)*.3,top:$})},pack_rolls:e=>{for(let t=0;t<3;t++)for(let n of[-.25,.25])wc(e,(t-1)*.333,n,.165,0,.99);e.quad([-.5,.18,.5],[.5,.18,.5],[.5,.82,.5],[-.5,.82,.5],X)},pack_rolls2:e=>{for(let t=0;t<2;t++)for(let n=0;n<3;n++)for(let r of[-.25,.25])wc(e,(n-1)*.333,r,.165,t*.5,t*.5+.49,6);e.quad([-.5,.2,.5],[.5,.2,.5],[.5,.8,.5],[-.5,.8,.5],X)},pack_soft:e=>{e.grid(3,3,(e,t)=>[e-.5,t*.93,.44+.06*Math.sin(Math.PI*e)*Math.sin(Math.PI*t)],X,(e,t)=>[e,t*.93]),e.box(-.5,.5,0,.93,-.5,.44,{front:null,back:Z,left:Z,right:Z,top:$s}),e.box(-.15,.15,.93,1,-.03,.03,ec)},pack_round:e=>e.lathe([[.5,0],[.5,1]],[nc],{segs:12,top:X,topLabel:!0}),bag_pillow:e=>xc(e),bag_standup:e=>Sc(e),bag_coffee:e=>{e.box(-.46,.46,0,.78,-.5,.5,{front:{part:X,uv:[0,0,1,.82]},back:Z,left:Z,right:Z,top:null}),e.quad([-.46,.78,.5],[.46,.78,.5],[.46,.92,.08],[-.46,.92,.08],X,[0,.82,1,1]),e.quad([.46,.78,-.5],[-.46,.78,-.5],[-.46,.92,-.08],[.46,.92,-.08],Z),e.tri([.46,.78,.5],[.46,.78,-.5],[.46,.92,0],ec),e.tri([-.46,.78,-.5],[-.46,.78,.5],[-.46,.92,0],ec),e.box(-.46,.46,.9,1,-.08,.1,Z),e.box(-.5,.5,.925,.965,.1,.115,sc)},bag_sack:e=>{e.grid(3,3,(e,t)=>[(e-.5)*(.94+.06*Math.sin(Math.PI*t)),t*.9,.42+.08*Math.sin(Math.PI*e)*Math.sin(Math.PI*t**.8)],X,(e,t)=>[e,t*.9]),e.box(-.47,.47,0,.9,-.5,.42,{front:null,back:Z,left:Z,right:Z,top:$s}),e.box(-.47,.47,.9,1,-.14,.14,ec)},bag_peg:e=>{xc(e,{y0:0,y1:.8,depth:.9,sag:.7,nx:3,ny:3,seal:.04}),e.box(-.46,.46,.8,1,-.02,.02,$s),e.quad([-.07,.9,.021],[.07,.9,.021],[.07,.95,.021],[-.07,.95,.021],uc)},pouch_spout:e=>{Sc(e,.84,.05),e.lathe([[.1,.84],[.1,.9],[.14,.9],[.14,1]],[$,$,$],{segs:6,top:$,hard:[1,2]})},bag_bread:e=>{let t=[[-.46,0],[-.5,.3],[-.45,.62],[-.27,.86],[0,.94],[.27,.86],[.45,.62],[.5,.3],[.46,0]],n=(e,n=1,r=0)=>t.map(([t,i])=>[t*n,r+i*n,e]),r=n(.5,.94,.02);e.skin([r,n(.42),n(.16),n(-.1),n(-.3),n(-.4,.22,.42),n(-.5,.36,.34)],{closed:!1,hard:[1,4,5],pt:e=>[X,nc,$s,nc,dc,dc][e],uv:(e,t,n,r,i)=>[hc(i[0]+.5),hc(i[1])]}),e.fan(r,X,!0,e=>[hc(e[0]+.5),hc(e[1])]),e.box(-.07,.07,.48,.6,-.43,-.39,rc)},baguette_sleeve:e=>e.lathe([[.44,0],[.5,.05],[.5,.2],[.5,.5],[.5,.62],[.45,.62],[.47,.85],[.36,.95],[.16,1]],[cc,cc,X,cc,cc,nc,nc,nc],{segs:6,top:nc,hard:[4,5],back:cc}),box_bakery:e=>{e.box(-.5,.5,0,.3,-.5,.5,{all:cc,front:{part:X,uv:[0,.7,1,.94]}}),e.lathe([[.4,.3],[.4,.74],[.36,.8]],[nc,rc],{segs:10,top:rc,hard:[1]});for(let t of[-1,1])for(let n of[-1,1])e.box(t*.5-(t>0?.03:0),t*.5+(t>0?0:.03),.3,.94,n*.5-(n>0?.03:0),n*.5+(n>0?0:.03),cc);for(let t of[-1,1])e.box(-.5,.5,.94,1,t*.5-(t>0?.08:0),t*.5+(t>0?0:.08),cc),e.box(t*.5-(t>0?.08:0),t*.5+(t>0?0:.08),.94,1,-.42,.42,cc)},tub:Ec(2),tub_square:Ec(4),cup_yogurt:e=>{e.lathe([[.36,0],[.47,.9],[.5,.92],[.5,.95],[.46,.96]],[X,cc,cc,oc],{top:oc,hard:[1,2,3]}),e.box(-.08,.08,.95,.965,.44,.5,oc)},pint:e=>e.lathe([[.44,0],[.485,.78],[.5,.78],[.5,1]],[X,rc,rc],{top:rc,hard:[1,2]}),tub_lollipop:e=>{e.lathe([[.38,0],[.48,.5],[.5,.5],[.5,.56]],[X,$,$],{top:uc,hard:[1,2]});let t=[14035001,15909198,3055195,8077216,15695130,15228314,3108824];for(let n=0;n<9;n++){let r=n/9*Math.PI*2,i=n%3==0?.08:.3,a=i*Math.sin(r),o=i*Math.cos(r),s=i/.3*.12,c=a+s*Math.sin(r),l=o+s*Math.cos(r),u=.9-n%2*.06,d=.075;e.box(c-.012,c+.012,.5,u,l-.012,l+.012,cc);let f=Qs(t[n%t.length],Xs.gloss),p=[[c+d,u,l],[c,u,l+d],[c-d,u,l],[c,u,l-d]];for(let t=0;t<4;t++)e.tri(p[t],p[(t+3)%4],[c,u+.1,l],f),e.tri(p[(t+3)%4],p[t],[c,u-.1,l],f)}},tray_meat:e=>{e.box(-.5,.5,0,.3,-.5,.5,rc),Cc(e,-.44,.44,-.44,.44,.28,.86,Q,4),e.quad([0,.875,.34],[.4,.875,.34],[.4,.875,-.06],[0,.875,-.06],X)},tray_sushi:e=>{e.box(-.5,.5,0,.22,-.5,.5,{all:uc,front:{part:X,uv:[0,.7,1,.94]}});let t=[15764061,12729147,16052710,3103274,15909198];for(let n=0;n<4;n++)for(let r=0;r<2;r++){let i=(n-1.5)*.23,a=(r-.5)*.4;e.box(i-.09,i+.09,.22,.7,a-.15,a+.15,{all:pc,top:Qs(t[(n+r*2)%t.length],Xs.gloss)})}e.quad([-.5,.98,.5],[.5,.98,.5],[.5,1,.5],[-.5,1,.5],dc)},clamshell:e=>{e.box(-.5,.5,0,.36,-.5,.5,dc),Cc(e,-.46,.46,-.46,.46,.3,.84,Q,4,.35);for(let t of[-1,1])for(let n of[-1,1])e.box(t*.5-(t>0?.025:0),t*.5+(t>0?0:.025),.36,.95,n*.5-(n>0?.025:0),n*.5+(n>0?0:.025),dc);for(let t of[-1,1])e.box(-.5,.5,.95,1,t*.5-(t>0?.05:0),t*.5+(t>0?0:.05),dc),e.box(t*.5-(t>0?.05:0),t*.5+(t>0?0:.05),.95,1,-.45,.45,dc);e.quad([-.3,.97,.22],[.3,.97,.22],[.3,.97,-.22],[-.3,.97,-.22],X)},candy_bar:e=>{e.grid(4,2,(e,t)=>[(e-.5)*.8,.02+t*.96,.25+.25*Math.sin(Math.PI*e)**.5*Math.sin(Math.PI*(.15+.7*t))**.6],X,(e,t)=>[.1+.8*e,t]),e.box(-.4,.4,.02,.98,-.5,.25,{all:Z,front:null});for(let t of[-1,1]){let n=t<0?-.5:.4,r=t<0?-.4:.5;e.quad([n,0,.26],[r,0,.26],[r,1,.26],[n,1,.26],ec),e.quad([r,0,.24],[n,0,.24],[n,1,.24],[r,1,.24],ec)}},gum_pack:e=>e.box(-.5,.5,0,1,-.5,.5,{front:X,back:X,left:Z,right:Z,top:oc}),candy_roll:e=>{let t=(e,t)=>Array.from({length:8},(n,r)=>{let i=r/8*Math.PI*2;return[e,.5+t*Math.cos(i),t*Math.sin(i)]});e.skin([t(-.5,.2),t(-.42,.5),t(.42,.5),t(.5,.2)],{hard:[1,2],pt:(e,t)=>e===1?t<4?X:Z:oc,uv:(e,t,n,r,i)=>[hc(i[0]+.5),hc(i[1])]})},blister_card:e=>{e.box(-.5,.5,0,1,-.5,-.36,{front:X,back:Z,left:Z,right:Z,top:Z}),e.quad([-.08,.9,-.355],[.08,.9,-.355],[.08,.95,-.355],[-.08,.95,-.355],uc);let t=(e,t,n,r)=>[[-e,t,r],[e,t,r],[e,n,r],[-e,n,r]];e.skin([t(.32,.08,.62,-.36),t(.3,.1,.6,.3),t(.22,.16,.54,.5)],{hard:[1],pt:()=>Q}),e.quad([-.22,.16,.5],[.22,.16,.5],[.22,.54,.5],[-.22,.54,.5],Q)}},Oc={box:e=>e.box(-.5,.5,0,1,-.5,.5,{front:X,back:Z,left:Z,right:Z,top:$s}),can:e=>e.lathe([[.5,0],[.5,1]],[X],{segs:6,top:ic}),jar:e=>e.lathe([[.5,0],[.5,.84],[.47,.84],[.47,1]],[Q,ic,ic],{segs:6,top:ic,hard:[1,2]}),bottle:e=>e.lathe([[.5,0],[.5,.66],[.2,.86],[.2,1]],[Q,Q,$],{segs:6,top:$,hard:[2]}),wine:e=>e.lathe([[.5,0],[.5,.58],[.18,.78],[.18,1]],[Q,Q,$],{segs:6,top:$}),jug:e=>e.lathe([[.5,0],[.5,.6],[.18,.88],[.18,1]],[Q,Q,$],{segs:8,n:4,top:$,hard:[2]}),bag:e=>e.box(-.47,.47,0,1,-.4,.4,{front:X,back:Z,left:Z,right:Z,top:ec}),tub:e=>e.lathe([[.44,0],[.5,.82],[.5,1]],[X,$],{segs:6,top:$,hard:[1]})},kc=new Map;function Ac(e){let t=kc.get(e);if(!t){let n=new gc;(Oc[e]??Oc.box)(n),t=n.build(),kc.set(e,t)}return t}Object.keys(Dc);var jc=new Map;function Mc(e){let t=jc.get(e);if(!t){let n=Dc[e];if(!n)throw Error(`unknown package family ${e}`);let r=new gc;n(r),t=r.build(),jc.set(e,t)}return t}var Nc=e=>e in Dc;function Pc(e){return Mc(e).getAttribute(`position`).count/3}var Fc={_comment:`Package shape families (wave 4 pass C, VISUAL_DIRECTION 6.4j). families: every silhouette web/src/game/procgen/packageShapes.ts builds, with the low-poly shape that stands in for it in back rows and at a distance (lite, one of the eight in packaging.json). categories: the family every catalog category shows, with overrides by size and by segment (an entry is a family id, or { family, contents, cap } to set the colour that shows through and the cap colour); a SKU whose packaging.json shape differs from its category family falls back to shapeDefaults for that shape; "loose" is unpackaged product the produce and floral fixtures draw themselves. flat: a box-family package lower than heightShareOfDepth of its depth lies flat with the label on top. caseCm: the package size the non-gondola cases stock a category at. caseStock: what each kind of case holds (fixtures/fixtureKit.ts StockBuilder.caseShelf): weight is how often a brand block is that item, stack how many high it stacks, base keeps it on the bottom deck.`,families:{can:{lite:`can`,note:`Food can: rolled rims top and bottom, a recessed lid, the label wrapped on the body.`},can_slim:{lite:`can`,note:`Beverage and energy can: tapered shoulder and base, printed body, a lid inside its rim.`},canister:{lite:`can`,note:`Composite canister (oats, formula, coffee, nuts): paper wrap, metal base rim, a plastic lid that overhangs.`},aerosol:{lite:`can`,note:`Aerosol (shave gel, spray): printed body, domed metal shoulder, an actuator cap.`},bottle_soda:{lite:`bottle`,note:`2 L and 20 oz soda: footed base, a grip waist, the label band high on the body, shoulder, neck and cap; the liquid shows.`},bottle_water:{lite:`bottle`,note:`Water bottle: clear body with ribs above and below a small label band, a short cap.`},bottle_sport:{lite:`bottle`,note:`Sports drink and iced tea: the ribbed bottle with the drink colour showing.`},bottle_wine:{lite:`wine`,note:`Wine: a punt in the base, straight body, sloped shoulder, long neck under a foil capsule; glass colour by varietal.`},bottle_beer:{lite:`bottle`,note:`Beer longneck: body label, a neck label, a crown cap; amber glass.`},bottle_carafe:{lite:`bottle`,note:`Juice carafe: squared body with a grip waist, a wide neck and cap; the juice shows.`},bottle_sauce:{lite:`bottle`,note:`Squeeze and dressing bottle: oval body tapering to a flip cap; the sauce shows.`},bottle_glass:{lite:`bottle`,note:`Oil, vinegar, soy and hot sauce: tall round glass with a long neck and a small cap.`},bottle_oval:{lite:`bottle`,note:`Shampoo, body wash, dish soap, mouthwash: opaque oval bottle with a flat flip cap.`},bottle_pump:{lite:`bottle`,note:`Pump bottle (lotion, hand soap): oval body, collar, stem and a spout head.`},bottle_spray:{lite:`bottle`,note:`Trigger spray cleaner: tapered body, the sprayer head with its nozzle and trigger.`},bottle_pill:{lite:`jar`,note:`Vitamin and pill bottle: white body, shoulder, a wide child-proof cap.`},jug_handle:{lite:`jug`,note:`Gallon jug (milk, water, bleach): squared body, shoulders, neck and cap, the hollow handle on the back corner.`},jug_detergent:{lite:`jug`,note:`Detergent jug: opaque body with an offset cap and a grip handle beside a hand hole.`},tube:{lite:`bottle`,note:`Tube standing on its cap (sunscreen, creams): round at the cap, flattening to the crimp.`},stick:{lite:`can`,note:`Deodorant stick: oval body, a seam, a tall cap.`},jar:{lite:`jar`,note:`Glass jar: contents above and below a paper label, a shoulder, a lug lid.`},jar_spice:{lite:`jar`,note:`Spice jar: small straight jar with a tall cap.`},carton_gable:{lite:`box`,note:`Gable-top carton (milk, cream, juice): the roof, the sealed fin, a screw cap on the slope.`},carton_brick:{lite:`box`,note:`Aseptic brick (broth, shelf-stable milk): a brick with a small cap on top.`},carton_egg:{lite:`box`,note:`Egg carton: the cell row along the front, a sloped lid with the label on top.`},box:{lite:`box`,note:`Paperboard carton (cereal, crackers, mixes): the label front and back, plain sides.`},box_window:{lite:`box`,note:`Pasta box: the label with a film window that shows the pasta.`},box_flat:{lite:`box`,note:`A box or pack lying flat (cookie trays, candy bars, plates): the label on the top face, the brand band on the edge to the aisle.`},box_tissue:{lite:`box`,note:`Facial tissue box with the tissue standing out of the top.`},carton_handle:{lite:`box`,note:`Fridge pack and case with a handle (12 packs): finger holes and a carry strap on top, the brand band printed there too.`},carrier_six:{lite:`box`,note:`Six-pack carrier: the basket, six bottle necks and a centre handle.`},pack_shrink:{lite:`box`,note:`Shrink-wrapped case (24 pack water): a corrugated tray, printed film, the caps showing on top.`},pack_rolls:{lite:`box`,note:`Paper towel pack: six tall rolls with their cores showing, printed film across the front.`},pack_rolls2:{lite:`box`,note:`Bath tissue pack: rolls two high, printed film across the front.`},pack_soft:{lite:`box`,note:`Soft pack (diapers, wipes, pads, napkins): a bulged printed front and a carry handle.`},pack_round:{lite:`tub`,note:`Round flat pack (tortillas, plates): the label on the top disc.`},bag_pillow:{lite:`bag`,note:`Pillow bag (chips, frozen vegetables, salad, dry beans): crimped seals top and bottom, a belly that sags.`},bag_standup:{lite:`bag`,note:`Stand-up pouch (trail mix, pet treats, frozen shrimp): a gusset base pinched to a top seal.`},bag_coffee:{lite:`bag`,note:`Block-bottom coffee bag: folded top held by a tin tie.`},bag_sack:{lite:`bag`,note:`Paper sack (flour, sugar, charcoal, pet food): a bulged face and a folded, glued top.`},bag_peg:{lite:`bag`,note:`Peg bag (candy, shredded cheese, lunch meat): a header card with a hang hole over a small pillow.`},pouch_spout:{lite:`bag`,note:`Squeeze pouch with a spout cap (baby food).`},bag_bread:{lite:`bag`,note:`Sandwich loaf end-on in its bag: printed end and band, bread through the film, the gathered tail and a twist tie.`},baguette_sleeve:{lite:`bottle`,note:`Baguette in a paper sleeve, the crust standing out of the top.`},box_bakery:{lite:`box`,note:`Boxed cake: a white base, the cake and frosting through the window frame.`},tub:{lite:`tub`,note:`Round tub (spreads, dips, deli salads): tapered body, an overhanging lid.`},tub_square:{lite:`tub`,note:`Squared tub (ice cream 1.5 qt, dishwasher pods).`},cup_yogurt:{lite:`tub`,note:`Yogurt cup: tapered cup, a flange and a foil lid with its pull tab.`},pint:{lite:`tub`,note:`Ice cream pint: paper tub with a deep lid.`},tub_lollipop:{lite:`tub`,note:`Counter tub of lollipops: sticks and heads standing out of the tub.`},tray_meat:{lite:`box`,note:`Case-ready meat: a foam tray, the cut mounded under film, a scale label.`},tray_sushi:{lite:`box`,note:`Sushi tray: black tray, two rows of pieces, the lid lip.`},clamshell:{lite:`box`,note:`Clamshell (berries, salads, pastries): a clear base, the contents mounded, the lid frame with its label.`},candy_bar:{lite:`box`,note:`Candy bar standing on edge: a printed flow wrap between two crimped fin seals.`},gum_pack:{lite:`box`,note:`Gum pack: a slim pack with a foil end.`},candy_roll:{lite:`can`,note:`Roll of mints lying down: printed wrap, twisted foil ends.`},blister_card:{lite:`box`,note:`Blister card on a peg (toothbrushes, razors, batteries, gadgets): the printed card, its hang hole, the bubble.`}},shapeDefaults:{box:`box`,can:`can`,jar:`jar`,bottle:`bottle_sauce`,wine:`bottle_wine`,jug:`jug_handle`,bag:`bag_pillow`,tub:`tub`},flat:{from:[`box`],to:`box_flat`,heightShareOfDepth:.75},categories:{canned_vegetables:{family:`can`},canned_soup:{family:`can`},canned_fruit:{family:`can`},canned_fish:{family:`can`},beans:{family:`can`,sizes:{"1 lb dry bag":`bag_pillow`}},pasta:{family:`box_window`,contents:`#e9c877`,segments:{"Egg Noodles":`bag_pillow`}},pasta_sauce:{family:`jar`},rice_grains:{family:`bag_pillow`,sizes:{"5 lb bag":`bag_sack`}},cereal:{family:`box`},hot_cereal:{family:`canister`},tea_cocoa:{family:`box`},coffee:{family:`bag_coffee`,sizes:{"30 oz":`canister`}},baking:{family:`bag_sack`},spices:{family:`jar_spice`},condiments:{family:`bottle_sauce`,segments:{Ketchup:{family:`bottle_sauce`,contents:`#b3261e`},"Yellow Mustard":{family:`bottle_sauce`,contents:`#e3b505`},"Hot Sauce":{family:`bottle_glass`,contents:`#c0391b`}}},dressing_oil:{family:`bottle_sauce`,segments:{Ranch:{family:`bottle_sauce`,contents:`#f1ecd9`},Italian:{family:`bottle_sauce`,contents:`#d9b54a`},"Balsamic Vinaigrette":{family:`bottle_glass`,contents:`#3a1f1a`},"Extra Virgin Olive Oil":{family:`bottle_glass`,contents:`#8a8a2a`},"Vegetable Oil":{family:`bottle_carafe`,contents:`#e3c24a`}}},pb_jelly:{family:`jar`},soda:{family:`carton_handle`,sizes:{"2 L bottle":`bottle_soda`,"6 pk bottles":{family:`carrier_six`,contents:`#3a2416`}}},water:{family:`pack_shrink`,sizes:{"1 gal":{family:`jug_handle`,contents:`#d4e9f4`},"8 pk 12 oz cans":`carton_handle`}},juice:{family:`bottle_carafe`,contents:`#d98a2b`,sizes:{"8 pk juice boxes":`box`},segments:{"Apple Juice":{family:`bottle_carafe`,contents:`#d9a441`},"Cranberry Cocktail":{family:`bottle_carafe`,contents:`#a3122a`},"Grape Juice":{family:`bottle_carafe`,contents:`#4b1d4f`},"Fruit Punch":{family:`bottle_carafe`,contents:`#d6283b`},Lemonade:{family:`bottle_carafe`,contents:`#f1e08a`}}},sports_energy:{family:`bottle_sport`,contents:`#f28c28`,sizes:{"6 pk 20 oz":`pack_shrink`},segments:{"Energy Drink":`can_slim`,"Sugar Free Energy":`can_slim`,"Sports Drink Lemon-Lime":{family:`bottle_sport`,contents:`#c9e04a`},"Sports Drink Fruit Punch":{family:`bottle_sport`,contents:`#e0334a`}}},salty_snacks:{family:`bag_pillow`},cookies_crackers:{family:`box`,segments:{"Chocolate Chip Cookies":`candy_bar`,"Sandwich Cookies":`candy_bar`}},snack_bars_nuts:{family:`box`,segments:{"Mixed Nuts":`canister`,"Trail Mix":`bag_standup`}},bread:{family:`bag_bread`,contents:`#c98a4b`},tortillas_international:{family:`pack_round`,contents:`#e8d5a8`,segments:{"Soy Sauce":{family:`bottle_glass`,contents:`#2a1a12`}}},baby_food:{family:`pouch_spout`},pet_food:{family:`bag_sack`,segments:{"Cat Litter":`jug_detergent`,"Pet Treats":`bag_standup`}},paper:{family:`pack_rolls`,segments:{"Bath Tissue":`pack_rolls2`,Napkins:`pack_soft`,"Facial Tissue":`box_tissue`}},cleaning:{family:`jug_detergent`,segments:{"Dish Soap":`bottle_oval`,"All Purpose Cleaner":{family:`bottle_spray`,contents:`#6fb7e9`},Bleach:{family:`jug_handle`,contents:`#f2f2ee`},"Dishwasher Pods":`tub_square`}},foil_wraps:{family:`box`},bananas:{family:`loose`},apples_pears:{family:`loose`},citrus:{family:`loose`},vegetables:{family:`loose`},melons_tropical:{family:`loose`},berries_grapes:{family:`clamshell`,contents:`#b3202e`,caseCm:[13,8,11]},salad_greens:{family:`bag_pillow`,contents:`#4f8f3a`,caseCm:[20,26,7]},fresh_cut:{family:`clamshell`,contents:`#e8a13a`,caseCm:[15,8,12]},ground_beef:{family:`tray_meat`,contents:`#a4342b`,cap:`#f2f0ea`,caseCm:[22,5.5,15]},chicken:{family:`tray_meat`,contents:`#e6b9a6`,cap:`#f4e36a`,caseCm:[24,6,17]},beef_cuts:{family:`tray_meat`,contents:`#8f2a25`,cap:`#1c1d20`,caseCm:[22,5,15]},pork:{family:`tray_meat`,contents:`#d98f86`,cap:`#f2f0ea`,caseCm:[22,5,15]},seafood:{family:`tray_meat`,contents:`#e9967a`,cap:`#1c1d20`,caseCm:[20,4.5,14]},bacon_sausage:{family:`box_flat`,caseCm:[26,3,14]},lunch_meat:{family:`bag_peg`,caseCm:[16,18,3]},milk:{family:`jug_handle`,contents:`#f6f4ee`,caseCm:[15,26,15],sizes:{"half gallon":`carton_gable`,quart:`carton_gable`}},eggs:{family:`carton_egg`,caseCm:[30,7.5,11]},cheese:{family:`bag_peg`,caseCm:[17,22,4]},yogurt:{family:`cup_yogurt`,caseCm:[7.2,8.5,7.2]},butter:{family:`box_flat`,caseCm:[12,3.5,12]},cream_creamer:{family:`carton_gable`,caseCm:[7.5,19,7.5]},refrigerated_juice:{family:`bottle_carafe`,contents:`#f28c28`,caseCm:[10,24,10]},cottage_dips:{family:`tub`,caseCm:[11.5,8,11.5]},frozen_meals:{family:`box`,caseCm:[17,22,4.5]},frozen_pizza:{family:`box`,caseCm:[29,29,4.5]},frozen_vegetables:{family:`bag_pillow`,caseCm:[18,25,7]},ice_cream:{family:`pint`,caseCm:[9.5,10.5,9.5],sizes:{"1.5 qt":`tub_square`,"48 oz":`tub_square`}},frozen_breakfast:{family:`box`,caseCm:[18,16,7]},frozen_potatoes_apps:{family:`bag_pillow`,caseCm:[22,30,8]},frozen_protein:{family:`bag_standup`,caseCm:[20,26,8]},deli_meats:{family:`bag_peg`,caseCm:[17,20,3]},deli_cheese:{family:`bag_peg`,caseCm:[15,18,3]},prepared_foods:{family:`clamshell`,contents:`#d9b56a`,caseCm:[18,7,14]},specialty_cheese:{family:`box`,caseCm:[12,5,8]},hummus_dips:{family:`tub`,caseCm:[11.5,6,11.5]},artisan_bread:{family:`baguette_sleeve`,contents:`#b8763a`,caseCm:[8,58,8]},pastries:{family:`clamshell`,contents:`#c98a4b`,caseCm:[20,8,16]},cakes_pies:{family:`box_bakery`,contents:`#6b3f2a`,cap:`#f6eede`,caseCm:[24,13,24]},bakery_cookies:{family:`clamshell`,contents:`#b8763a`,caseCm:[18,7,14]},oral_care:{family:`box`,segments:{Toothbrush:{family:`blister_card`,contents:`#3f8fd8`},Mouthwash:`bottle_oval`,"Dental Floss":{family:`blister_card`,contents:`#f2f2f2`}}},hair_care:{family:`bottle_oval`},body_care:{family:`bottle_oval`,segments:{"Hand Lotion":`bottle_pump`,Sunscreen:`tube`,Deodorant:`stick`}},otc_health:{family:`box`,segments:{Multivitamins:`bottle_pill`}},diapers_wipes:{family:`pack_soft`},feminine_shave:{family:`box`,segments:{Razors:{family:`blister_card`,contents:`#9aa3ad`},"Shave Gel":`aerosol`,Pads:`pack_soft`}},housewares:{family:`box`,segments:{"Kitchen Utensils":{family:`blister_card`,contents:`#2b2d31`},"Dish Sponges":`pack_soft`}},batteries_lighting:{family:`blister_card`,contents:`#c9902a`,segments:{"LED Light Bulbs":`box`}},seasonal_gm:{family:`box`,segments:{"Charcoal Briquets":`bag_sack`}},party_disposable:{family:`pack_soft`,segments:{"Paper Plates":{family:`pack_round`,contents:`#f4f2ec`}}},pet_supplies:{family:`blister_card`,contents:`#d6462e`,segments:{"Pet Bowls":`box`}},domestic_beer:{family:`carton_handle`,caseCm:[27,13,20]},craft_beer:{family:`carrier_six`,contents:`#6b3a12`,caseCm:[19,24,13]},seltzer_cider:{family:`carton_handle`,caseCm:[27,13,20]},wine:{family:`bottle_wine`,contents:`#1f2a1c`,cap:`#3a1a1f`,segments:{Chardonnay:{family:`bottle_wine`,contents:`#b9b46a`,cap:`#c9a44a`},"Pinot Grigio":{family:`bottle_wine`,contents:`#c9c98a`,cap:`#d9dde0`},Rose:{family:`bottle_wine`,contents:`#e4a39a`,cap:`#d9a0a0`}}},bouquets:{family:`loose`},potted_plants:{family:`loose`},floral_arrangements:{family:`loose`},candy_gum:{family:`box_flat`,caseCm:[13,5.5,1.6]},checkout_drinks:{family:`bottle_soda`,contents:`#3a2416`,caseCm:[7,22,7],segments:{"Spring Water 20 oz":`bottle_water`,"Energy Drink 16 oz":`can_slim`,"Iced Tea 20 oz":{family:`bottle_sport`,contents:`#b5651d`}}},magazines:{family:`box`},bulk_foods:{family:`bag_standup`},international_foods:{family:`can`},spice_blends:{family:`jar_spice`},pet_treats:{family:`bag_standup`},seasonal_candy:{family:`bag_peg`},prepared_meals:{family:`clamshell`,contents:`#d9b56a`,caseCm:[20,6,15]},sushi:{family:`tray_sushi`,caseCm:[20,4.5,12]},hot_foods:{family:`clamshell`,contents:`#b8671f`,caseCm:[24,14,22]},olive_antipasto:{family:`tub`,caseCm:[11.5,7,11.5]},coffee_bar_drinks:{family:`tub`,caseCm:[9,12,9]},baby_formula:{family:`canister`},kitchenware:{family:`blister_card`,contents:`#c0392b`},greeting_cards:{family:`box`}},caseStock:{dairy:[{category:`milk`,family:`jug_handle`,cm:[15,26,15],weight:4,base:!0,caps:[`#2e6fd8`,`#c0392b`,`#2e9e5b`,`#f2c14e`]},{category:`milk`,family:`carton_gable`,cm:[9.6,23,9.6],weight:3},{category:`cream_creamer`,weight:2},{category:`refrigerated_juice`,weight:2},{category:`eggs`,weight:2,stack:2,body:[`#cdb48c`,`#eeeae2`,`#d9d2c0`]},{category:`yogurt`,weight:4,stack:2},{category:`cottage_dips`,weight:2,stack:2},{category:`butter`,weight:2,stack:4},{category:`cheese`,weight:3}],deli:[{category:`hummus_dips`,weight:3,stack:2},{category:`olive_antipasto`,weight:2,stack:2},{category:`deli_meats`,weight:3},{category:`deli_cheese`,weight:3},{category:`specialty_cheese`,weight:2,stack:3},{category:`prepared_meals`,weight:2,stack:2}],beverage:[{category:`craft_beer`,weight:3},{category:`domestic_beer`,weight:4,stack:2},{category:`seltzer_cider`,weight:2,stack:2},{category:`checkout_drinks`,family:`bottle_beer`,cm:[6.2,23,6.2],weight:3,contents:`#6b3a12`},{category:`checkout_drinks`,family:`can_slim`,cm:[6.6,12.3,6.6],weight:3,stack:1}],frozen:[{category:`frozen_pizza`,weight:3},{category:`frozen_meals`,weight:4},{category:`frozen_breakfast`,weight:2},{category:`ice_cream`,weight:3,stack:2},{category:`ice_cream`,family:`tub_square`,cm:[17,12,12],weight:2,stack:2},{category:`frozen_vegetables`,weight:3},{category:`frozen_potatoes_apps`,weight:2},{category:`frozen_protein`,weight:2}],produce:[{category:`salad_greens`,weight:4},{category:`berries_grapes`,weight:3,stack:2,contentsAny:[`#b3202e`,`#3b3f8f`,`#6a2a5a`,`#7fb04a`]},{category:`fresh_cut`,weight:3,stack:2,contentsAny:[`#e8a13a`,`#d6455a`,`#7fb04a`,`#f1d04a`]}],meat:[{category:`ground_beef`,weight:5,stack:2},{category:`beef_cuts`,weight:5},{category:`chicken`,weight:5,stack:2},{category:`pork`,weight:4},{category:`bacon_sausage`,weight:1,stack:3,body:[`#1c1d20`,`#7a1f1a`,`#c8961e`]},{category:`lunch_meat`,weight:1,body:[`#f2efe6`,`#1f3f8a`,`#2a6a3a`,`#c8961e`],contents:`#e8a49a`}],checkout:[{category:`candy_gum`,family:`candy_bar`,cm:[13,5.5,1.6],weight:6},{category:`candy_gum`,family:`gum_pack`,cm:[7.5,7.8,1.4],weight:3},{category:`candy_gum`,family:`candy_roll`,cm:[9,2.2,2.2],weight:2,stack:3},{category:`seasonal_candy`,family:`bag_peg`,cm:[11,15,2.5],weight:3}]}},Ic=e=>e===void 0?void 0:typeof e==`string`?{family:e}:e;function Lc(e,t,n,r,i,a,o=void 0,s=Fc){let c=s.categories[e],l=Ic(c?.segments?.[n]),u=Ic(c?.sizes?.[t]),d=l&&u&&u.family!==l.family&&s.families[u.family]?.lite===r&&s.families[l.family]?.lite!==r?{...l,...u}:l??u,f=d?{contents:c?.contents,cap:c?.cap,...d}:c?{family:c.family,contents:c.contents,cap:c.cap}:{family:s.shapeDefaults[r]};return(!(Nc(f.family)&&s.families[f.family]!==void 0)||!d&&r!==(o??s.families[f.family].lite))&&(f={...f,family:s.shapeDefaults[r]}),s.flat.from.includes(f.family)&&i<s.flat.heightShareOfDepth*a&&(f={...f,family:s.flat.to}),f}var Rc=(e,t=Fc)=>t.families[e]?.lite??`box`,zc=new Map;function Bc(e,t=Fc){let n=zc.get(e);return n&&t===Fc||(n=(t.caseStock[e]??t.caseStock.dairy).map(e=>{let n=t.categories[e.category],r=e.cm??n?.caseCm??[12,15,8],i=e.contentsAny??(e.contents?[e.contents]:n?.contents?[n.contents]:[]);return{category:e.category,family:e.family??n?.family??`box`,w:r[0]/100,h:r[1]/100,d:r[2]/100,weight:e.weight??1,stack:e.stack??1,base:!!e.base,contents:i,caps:e.caps??(n?.cap?[n.cap]:[]),body:e.body??[]}}),t===Fc&&zc.set(e,n)),n}var Vc=new Map;function Hc(e,t,n,r){let i=Vc.get(e);if(!i){let t=[];if(Nc(e)){let n=Mc(e),r=n.getAttribute(`position`),i=n.getAttribute(`uv`),a=n.getAttribute(`aPart`);for(let e=0;e+2<r.count;e+=3){if(a&&[0,1,2].some(t=>Math.round(a.getW(e+t))%8!==Ys.label))continue;let n=i.getX(e+1)-i.getX(e),o=i.getY(e+1)-i.getY(e),s=i.getX(e+2)-i.getX(e),c=i.getY(e+2)-i.getY(e),l=n*c-s*o;if(Math.abs(l)<1e-7)continue;let u=[r.getX(e+1)-r.getX(e),r.getY(e+1)-r.getY(e),r.getZ(e+1)-r.getZ(e)],d=[r.getX(e+2)-r.getX(e),r.getY(e+2)-r.getY(e),r.getZ(e+2)-r.getZ(e)];for(let e=0;e<3;e++)t.push((u[e]*c-d[e]*o)/l);for(let e=0;e<3;e++)t.push((d[e]*n-u[e]*s)/l);t.push(Math.abs(l))}}i=Float32Array.from(t),Vc.set(e,i)}let a=0,o=0;for(let e=0;e<i.length;e+=7)a+=i[e+6]*Math.hypot(i[e]*t,i[e+1]*n,i[e+2]*r),o+=i[e+6]*Math.hypot(i[e+3]*t,i[e+4]*n,i[e+5]*r);return a>0&&o>0?a/o:t/Math.max(1e-6,n)}var Uc=new Map;function Wc(e){let t=Uc.get(e);if(t)return t;let n={mode:Ys.body,rgb:[.86,.86,.86]};if(t={lo:0,hi:1,v0:0,v1:1,cap:2,body:n,side:n},Nc(e)){let r=Mc(e),i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=r.getAttribute(`uv`),s=r.getAttribute(`aPart`),c=2,l=-1,u=0,d=1,f=[];for(let e=0;e+2<i.count;e+=3){let t=(t,n)=>i.getComponent(e+t,n)-i.getComponent(e,n),n=t(1,1)*t(2,2)-t(1,2)*t(2,1),r=t(1,2)*t(2,0)-t(1,0)*t(2,2),p=t(1,0)*t(2,1)-t(1,1)*t(2,0),m=Math.round(s.getW(e))%8,h=(a.getZ(e)+a.getZ(e+1)+a.getZ(e+2))/3,g=(a.getY(e)+a.getY(e+1)+a.getY(e+2))/3;if(f.push({y:(i.getY(e)+i.getY(e+1)+i.getY(e+2))/3,nz:h,ny:g,area:Math.hypot(n,r,p)/2,mode:m,rgb:[s.getX(e),s.getY(e),s.getZ(e)]}),m===Ys.label&&h>.35)for(let t=0;t<3;t++){let n=i.getY(e+t);n<c&&(c=n,u=o.getY(e+t)),n>l&&(l=n,d=o.getY(e+t))}}l>c&&(t.lo=c,t.hi=l,t.v0=u,t.v1=d);let p=(e,t)=>{let n=new Map,r=t,i=0;for(let t of f)if(t.mode!==Ys.label&&Math.abs(t.ny)<.9&&e(t)){let e=`${t.mode}|${t.rgb.join()}`,a=(n.get(e)??0)+t.area;n.set(e,a),a>i&&(i=a,r={mode:t.mode,rgb:t.rgb})}return r};for(let e of f)e.mode===Ys.cap&&e.y>t.hi&&(t.cap=Math.min(t.cap,e.y-.02));let m=t.cap;t.side=p(e=>e.y>=t.lo&&e.y<=t.hi,n),t.body=p(e=>(e.y<t.lo||e.y>t.hi)&&e.y<m,t.side)}return Uc.set(e,t),t}var Gc=Gi.brands,Kc=new Map(Ki.categories.map(e=>[e.id,e])),qc=[`band`,`stripes`,`dots`,`burst`,`wave`],Jc=new Set([`can`,`jar`,`bottle`,`wine`,`tub`]);function Yc(e,t=ia.caseLabels.brandsPerItem){let n=Kc.get(e),r=n?Object.keys(n.brandMix):[`national_value`],i=Gc.filter(e=>e.archetype!==`private_label`&&r.includes(e.archetype)).sort((t,n)=>et(t.id+e)-et(n.id+e)).slice(0,Math.max(1,r.includes(`private_label`)?t-1:t)),a=r.includes(`private_label`)?Gc.find(e=>e.id===`store_brand`):void 0;return a&&i.push(a),i.length?i:Gc.slice(0,1)}function Xc(e,t,n,r,i,a){let o=Kc.get(e),s=ia.caseLabels,c=Yc(e),l=c[(a>>>0)%c.length],u=(o?.segments??[e]).map(e=>typeof e==`string`?e:e[0]),d=u[(a>>>8)%Math.max(1,Math.min(s.variantsPerItem,u.length))],f=l.archetype===`private_label`,p=l.archetype.startsWith(`dsd`)?`dsd`:l.archetype,m=t===`box_flat`;return{brand:l.name,product:d,size:o?.sizes[0]?.[0]??``,category:e,primary:l.palette[0],secondary:l.palette[1]??`#ffffff`,pattern:f?`plain`:qc[et(l.id)%qc.length],archetype:p,wrap:Jc.has(Rc(t)),edge:m||void 0,aspect:m?Math.round(n/(r/.24)*100)/100:Math.round(Hc(t,n,r,i)*100)/100}}var Zc=class{px;cell;canvas;ctx;texture;cells=new Map;next=1;cols;rows;constructor(e,t){this.px=e,this.cell=t,this.cols=Math.max(2,Math.floor(e/t)),this.rows=this.cols,this.canvas=document.createElement(`canvas`),this.canvas.width=this.canvas.height=this.cols*t,this.ctx=this.canvas.getContext(`2d`),this.ctx&&(this.ctx.fillStyle=`#ffffff`,this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height)),this.texture=new ze(this.canvas),this.texture.colorSpace=D,this.texture.anisotropy=8,this.texture.flipY=!1,this.texture.name=`case-labels`}get used(){return this.next-1}get capacity(){return this.cols*this.rows-1}rect(e,t){let n=this.cells.get(e);n===void 0&&(this.next>=this.cols*this.rows?n=1+et(e)%this.capacity:(n=this.next++,this.ctx&&Xe(this.ctx,n%this.cols*this.cell,Math.floor(n/this.cols)*this.cell,this.cell,t()),this.texture.needsUpdate=!0),this.cells.set(e,n));let r=this.canvas.width,i=1.5/r;return{u:n%this.cols*this.cell/r+i,v:Math.floor(n/this.cols)*this.cell/r+i,w:this.cell/r-2*i,h:this.cell/r-2*i}}},Qc=null,$c=()=>Qc??=new Zc(ia.caseLabels.pagePx,ia.caseLabels.cellPx);function el(){return $c().texture}function tl(e,t,n,r,i,a){ia.caseLabels;let o=Xc(e,t,n,r,i,a),s=`${e}|${t}|${o.brand}|${o.product}|${o.aspect}`,c=$c().rect(s,()=>o),l=tt(o),u=e=>parseInt(e.replace(`#`,``).padEnd(6,`0`).slice(0,6),16);return{uv:c,body:u(l.body),cap:u(l.cap),spec:o}}function nl(e,t,n,r,i,a,o){let s=Yc(e).length,c=(Kc.get(e)?.segments??[e]).map(e=>typeof e==`string`?e:e[0]),l={...Xc(e,t,n,r,i,a%s),product:c[o%c.length]},u=$c().rect(`${e}|${t}|${l.brand}|${l.product}|${l.aspect}`,()=>l),d=tt(l),f=e=>parseInt(e.replace(`#`,``).padEnd(6,`0`).slice(0,6),16);return{uv:u,body:f(d.body),cap:f(d.cap),spec:l}}var rl={band:.35,gone:.04};function il(){let e=new z({color:16777215,roughness:.6,vertexColors:!0});return e.name=`stockFill`,e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 stockAnchor;
#ifdef USE_INSTANCING
attribute float instanceFill;
#endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
float sfFill = instanceFill;
#else
float sfFill = 1.0;
#endif
float sfK = clamp((sfFill - stockAnchor.w * ${(1-rl.band).toFixed(3)}) / ${rl.band.toFixed(3)}, 0.0, 1.0);
transformed.z = stockAnchor.z + (transformed.z - stockAnchor.z) * sfK;
if (sfK < ${rl.gone.toFixed(3)}) transformed = stockAnchor.xyz;`)},e.customProgramCacheKey=()=>`stockFill`,e}function al(e,t,n,r,i){let a=e.getAttribute(`position`).count,o=new Float32Array(a*4);for(let e=0;e<a;e++)o[e*4]=t,o[e*4+1]=n,o[e*4+2]=r,o[e*4+3]=i;e.setAttribute(`stockAnchor`,new x(o,4))}var ol={_comment:`Version 28, round 1 (VISUAL_DIRECTION 6.5b 'Food reads as food'; code web/src/game/fixtures/foodAtlas.ts, foodShapes.ts, produceFixtures.ts, serviceFixtures.ts). View only: the simulation never reads this file. atlas: the one page the produce and food materials carry (pagePx; cells of cellPx in the top half, price cards of cardPx in cardRows rows at the bottom; insetPx keeps a cell's uv off its neighbour; alphaTest cuts leaves out in the produce material). cells: name -> [column, row, columns, rows] in cells; a name with no painter stays white. produce: how each loose item is drawn: shape (foodShapes.ts), cell, tints (the vertex colours laid over a cell that carries its own hues; absent = the item's own colours over a grey cell), stem (a stem's colour, drawn on pieces nothing lies on). detail: a piece of a pile with hideCover or more pieces lying over it is not drawn, with liteCover or more it is the plain low-poly ball, and only a piece with at most stemMinCover over it carries a stem (cover = pieces within coverRadiusR radii sideways whose centre is more than coverRiseR radii higher). cards: the card stock of each department's price cards (name, price, unit).`,atlas:{pagePx:[2048,2048],cellPx:128,cardPx:[128,78],cardRows:12,insetPx:2,alphaTest:.35},cells:{white:[0,0,1,1],apple:[1,0,1,1],speckle:[2,0,1,1],citrus:[3,0,1,1],peach:[4,0,1,1],potato:[5,0,1,1],onion:[6,0,1,1],tomato:[7,0,1,1],gloss:[8,0,1,1],cucumber:[9,0,1,1],banana:[10,0,1,1],cabbage:[11,0,1,1],floret:[12,0,1,1],rings:[13,0,1,1],radish:[14,0,1,1],stalk:[15,0,1,1],leek:[0,1,1,1],leafLong:[1,1,1,1],leafRuffle:[2,1,1,1],leafRed:[3,1,1,1],leafKale:[4,1,1,1],chardRed:[5,1,1,1],chardGold:[6,1,1,1],leafOval:[7,1,1,1],herb:[8,1,1,1],fern:[9,1,1,1],fillet:[10,1,1,1],shrimp:[11,1,1,1],shell:[12,1,1,1],coldcut:[13,1,1,1],salami:[14,1,1,1],net:[15,1,1,1],ribeye:[0,2,2,2],porkchop:[2,2,2,2],fish:[4,2,4,2],boule:[8,2,2,2],batard:[10,2,2,1],swiss:[12,2,1,1],chunky:[13,2,1,1],slaw:[14,2,1,1],cookie:[10,6,1,1],crumb:[10,3,1,1],muffin:[11,3,1,1],sausage:[12,3,1,1],chicken:[13,3,1,1],trayGround:[0,4,2,1],trayRibeye:[2,4,2,1],trayStrip:[4,4,2,1],traySirloin:[6,4,2,1],trayStew:[8,4,2,1],trayRoast:[10,4,2,1],trayChop:[12,4,2,1],trayRibs:[14,4,2,1],trayTender:[0,5,2,1],trayBreast:[2,5,2,1],trayDrum:[4,5,2,1],trayThigh:[6,5,2,1],trayWings:[8,5,2,1],traySausage:[10,5,2,1],trayTurkey:[12,5,2,1],trayMince:[14,5,2,1],breadSour:[0,6,1,1],breadRye:[1,6,1,1],breadCiabatta:[2,6,1,1],breadChallah:[3,6,1,1],breadSeed:[4,6,1,1],breadBag:[5,6,1,1],croissant:[6,6,1,1],donutPink:[7,6,1,1],donutChoc:[8,6,1,1],donutGlaze:[9,6,1,1],cookieIced:[11,6,1,1],cakeWhite:[12,6,1,1],cakeChoc:[13,6,1,1],cakeBerry:[14,6,1,1],brownie:[15,6,1,1],panMac:[0,7,1,1],panFried:[1,7,1,1],panBeans:[2,7,1,1],panRice:[3,7,1,1],panMash:[4,7,1,1],panRibs:[5,7,1,1],panVeg:[6,7,1,1],panLettuce:[7,7,1,1],panTomato:[8,7,1,1],panCheese:[9,7,1,1],panOlive:[10,7,1,1],casing:[11,7,1,1],crushedIce:[12,7,1,1],parsley:[13,7,1,1],pizzaTop:[14,7,1,1]},fresh_comment:`Loose produce up close (version 28; web/src/game/fixtures/producePieces.ts): body = produceBodies.ts, skin = produceSkins.ts, size = half sizes over the item's radius (x the long axis of a lying fruit), lay = up (stem up, tipped a little) | side (lying) | log (laid side by side) | any, share = how many of ten lie on their side, tints = colours over the skin (absent: the item's own colours). stack: front, back and side = how full the heap stands in layers at the front board, at its peak (added to the pile kind's layers) and at the sides (a share); near and far = the share of a body's sides and rings drawn within nearM metres and beyond.`,stack:{front:1.75,peak:.75,side:.22,settle:22,sink:.05,seen:7,near:.86,far:.44,nearM:4.5},fresh:{"Honeycrisp Apples":{body:`apple`,skin:`appleHoney`,tints:[`#ffffff`,`#f7ecdf`,`#fff2ea`,`#f2e4dc`],stem:`#5a4022`,size:[1,.94,1],lay:`up`,side:2},"Gala Apples":{body:`apple`,skin:`appleGala`,tints:[`#ffffff`,`#f8efe0`,`#fff0e2`],stem:`#5a4022`,size:[.98,.95,.98],lay:`up`,side:2},"Granny Smith":{body:`apple`,skin:`appleGreen`,tints:[`#ffffff`,`#f2f4dc`,`#e9f4e0`],stem:`#5a4022`,size:[1,.93,1],lay:`up`,side:2},"Navel Oranges":{body:`round`,skin:`peelNavel`,tints:[`#f28a1a`,`#ee7d12`,`#f49628`],size:[1,.97,1],lay:`any`},Grapefruit:{body:`round`,skin:`peelNavel`,tints:[`#f2b445`,`#eea04a`,`#f0a858`,`#f4c25e`],size:[1.02,.94,1.02],lay:`any`},Lemons:{body:`lemon`,skin:`peel`,tints:[`#f6d02c`,`#f3c824`,`#f8d845`],size:[1.12,.92,.92],lay:`side`},Limes:{body:`lime`,skin:`peel`,tints:[`#5c982e`,`#4f8c2a`,`#74a63a`],size:[1.1,.95,.95],lay:`side`},"Hass Avocados":{body:`avocado`,skin:`avocado`,tints:[`#ffffff`,`#e6dce0`,`#f2f6e2`],size:[.9,1.22,.9],lay:`side`},"Bartlett Pears":{body:`pear`,skin:`pear`,tints:[`#ffffff`,`#eef2d2`,`#fff2d6`],stem:`#5a4022`,size:[.94,1.24,.94],lay:`side`},Mangoes:{body:`mango`,skin:`mango`,tints:[`#ffffff`,`#fff0e2`,`#eef2da`],size:[1.26,.86,.94],lay:`side`},Peaches:{body:`peach`,skin:`peach`,tints:[`#ffffff`,`#fff0e8`,`#fdeedd`],size:[1,.96,1],lay:`any`},"Vine Tomatoes":{body:`tomato`,skin:`tomato`,tints:[`#ffffff`,`#fff0e6`,`#f6e8e2`],stem:`#4a7a2a`,calyx:!0,size:[1.02,.94,1.02],lay:`up`,side:2},"Bell Peppers":{body:`pepper`,skin:`pepper`,stem:`#4d7f32`,size:[.92,1.12,.92],lay:`up`,side:6},"Russet Potatoes":{body:`potato`,skin:`russetSkin`,tints:[`#ffffff`,`#f0e6da`,`#e6d8c8`],size:[1.42,.8,.92],lay:`side`},"Sweet Potatoes":{body:`sweet`,skin:`smoothRoot`,size:[1.66,.76,.82],lay:`side`},"Red Potatoes":{body:`potato`,skin:`smoothRoot`,size:[1.16,.88,.96],lay:`side`},"Yellow Onions":{body:`onion`,skin:`onionSkin`,tints:[`#d8a04c`,`#cf9340`,`#e0ae5e`],size:[1,.9,1],lay:`any`},"Red Onions":{body:`onion`,skin:`onionSkin`,tints:[`#8a3052`,`#7c2848`,`#983e60`],size:[1,.88,1],lay:`any`},Zucchini:{body:`long`,skin:`zucchini`,tints:[`#ffffff`,`#eef4e2`],size:[3.3,.8,.8],lay:`log`},Cucumbers:{body:`long`,skin:`cucumber`,tints:[`#ffffff`,`#ecf4e2`],size:[3.5,.78,.78],lay:`log`},Bananas:{body:`banana`,skin:`banana`,tints:[`#ffffff`,`#f4ffdc`,`#fff4d4`,`#ffeec4`],size:[1,1,1],lay:`log`}},produce:{"Honeycrisp Apples":{shape:`apple`,cell:`apple`,tints:[`#ffffff`,`#f4ecdc`,`#ffe6dc`,`#fff4d8`],stem:`#5a4022`},"Gala Apples":{shape:`apple`,cell:`apple`,tints:[`#ffe9c8`,`#ffdcb4`,`#fff0d2`],stem:`#5a4022`},"Granny Smith":{shape:`apple`,cell:`speckle`,stem:`#5a4022`},"Navel Oranges":{shape:`round`,cell:`citrus`},Grapefruit:{shape:`round`,cell:`citrus`},Lemons:{shape:`citrus`,cell:`citrus`},Limes:{shape:`citrus`,cell:`citrus`},"Hass Avocados":{shape:`pear`,cell:`speckle`},"Bartlett Pears":{shape:`pear`,cell:`speckle`,stem:`#5a4022`},Mangoes:{shape:`ovoid`,cell:`peach`,tints:[`#ffffff`,`#e6f4c0`,`#ffd8c0`,`#f4e6b0`]},Peaches:{shape:`round`,cell:`peach`,tints:[`#ffffff`,`#ffeede`,`#fff2d4`]},"Vine Tomatoes":{shape:`tomato`,cell:`tomato`,tints:[`#ffffff`,`#ffe8dc`,`#f4dcd0`]},"Bell Peppers":{shape:`pepper`,cell:`gloss`,stem:`#3f7a2a`},"Russet Potatoes":{shape:`tuber`,cell:`potato`},"Sweet Potatoes":{shape:`tuber`,cell:`potato`},"Red Potatoes":{shape:`tuber`,cell:`potato`},"Yellow Onions":{shape:`onion`,cell:`onion`},"Red Onions":{shape:`onion`,cell:`onion`},Zucchini:{shape:`long`,cell:`cucumber`},Cucumbers:{shape:`long`,cell:`cucumber`},Bananas:{shape:`banana`,cell:`banana`,tints:[`#ffffff`,`#f2ffd2`,`#fff4cc`,`#ffeebb`]},"Green Cabbage":{shape:`head`,cell:`cabbage`},"Red Cabbage":{shape:`head`,cell:`cabbage`},"Broccoli Crowns":{shape:`crown`,cell:`floret`},Cauliflower:{shape:`curd`,cell:`floret`}},detail:{stemMinCover:0,hideCover:4,liteCover:2,coverRadiusR:1.35,coverRiseR:.55},cards:{produce:{bg:`#1d2420`,ink:`#f4f1e6`,price:`#ffd84a`,band:`#3f8a4a`},pack:{bg:`#f4f2ea`,ink:`#1c1c1c`,price:`#1c1c1c`,band:`#b3202a`},butcher:{bg:`#fbf9f2`,ink:`#2a1a18`,price:`#b3202a`,band:`#8a1d24`},seafood:{bg:`#f6fafc`,ink:`#12303f`,price:`#0f5a8a`,band:`#1f6a9a`},deli:{bg:`#fbf6ea`,ink:`#3b2a1e`,price:`#8a3a1a`,band:`#5a3a1e`}},budgets_comment:`Triangles a whole fixture may cost (tests/game/foodLooks.test.ts). Each is at or under what the fixture cost before version 28, except the wet wall, which the produce tables pay for, and (cases, version 28) the service cases, of which a store has a handful and which the beer doors and the coffins pay for.`,farBudgets:{produce_table:32e3,orchard_bin:16e3,wet_wall_8ft:42e3},budgets:{produce_table:118e3,orchard_bin:52e3,wet_wall_8ft:13e4,service_case_meat:72e3,service_case_deli:59500,service_case_seafood:15500,checkstand_belt:23e3,coffin_8ft:8e3,multideck_8ft:24500,cooler_door_bay_5:32500,bakery_table:74500,bakery_bread_rack:33e3,pastry_case:88500,cake_case:59500,bread_wall:73e3,hot_bar:37500,soup_bar:7e3,rotisserie_warmer:48e3,pizza_station:5e3,sandwich_station:44500,olive_bar:36500,salad_bar:77500,sushi_kiosk:64e3,cheese_island:17e3,beer_cave:15e3,seafood_tank:7e3}},sl=Math.PI*2,cl=(e,t)=>t[Math.floor(e()*t.length)%t.length],ll=22,ul=15;function dl(e,t,n,r,i,a,o,s=.1,c=9){let l=Array.from({length:c},(e,l)=>{let u=l/c*sl,d=1+(t()-.5)*2*s,f=Math.cos(u)*i*d,p=Math.sin(u)*a*d;return[n+f*Math.cos(o)-p*Math.sin(o),r+f*Math.sin(o)+p*Math.cos(o)]});e.beginPath(),e.moveTo((l[c-1][0]+l[0][0])/2,(l[c-1][1]+l[0][1])/2);for(let t=0;t<c;t++){let n=l[t],r=l[(t+1)%c];e.quadraticCurveTo(n[0],n[1],(n[0]+r[0])/2,(n[1]+r[1])/2)}e.closePath()}function fl(e,t,n,r,i=`rgba(40,8,6,0.55)`){e.save(),e.shadowColor=i,e.shadowBlur=t,e.shadowOffsetY=n,r(),e.restore()}function pl(e,t,n,r,i,a,o,s){fl(e,5,3,()=>{e.fillStyle=s.fat,dl(e,t,n,r,i,a,o,.07),e.fill()}),e.save(),dl(e,t,n+Math.cos(o+1.2)*s.rim*.5,r+Math.sin(o+1.2)*s.rim*.5,i-s.rim,a-s.rim,o,.07);let c=e.createRadialGradient(n-i*.3,r-a*.4,.2,n,r,Math.max(i,a)*1.1);c.addColorStop(0,s.lean[0]),c.addColorStop(1,s.lean[1]),e.fillStyle=c,e.fill(),e.clip();for(let s=0;s<26;s++){e.strokeStyle=cl(t,[`rgba(70,6,10,0.28)`,`rgba(255,150,140,0.16)`]),e.lineWidth=.1+t()*.16;let s=o+.5+t()*.5,c=n+(t()-.5)*i*2,l=r+(t()-.5)*a*2;e.beginPath(),e.moveTo(c,l),e.quadraticCurveTo(c+Math.cos(s),l+Math.sin(s),c+Math.cos(s)*2.4,l+Math.sin(s)*2),e.stroke()}e.strokeStyle=s.fat,e.lineCap=`round`;for(let o=0;o<s.marble;o++){e.globalAlpha=.5+t()*.45,e.lineWidth=.08+t()*.2;let o=t()*sl,s=n+(t()-.5)*i*1.8,c=r+(t()-.5)*a*1.8,l=.5+t()*1.4;e.beginPath(),e.moveTo(s,c),e.bezierCurveTo(s+Math.cos(o)*l*.4,c+Math.sin(o)*l*.2,s+Math.cos(o)*l*.6,c+Math.sin(o+.8)*l*.6,s+Math.cos(o)*l,c+Math.sin(o)*l),e.stroke()}e.restore(),e.globalAlpha=1,s.bone&&(e.fillStyle=`#efe4cf`,dl(e,t,n-Math.cos(o)*i*.86,r-Math.sin(o)*i*.86,a*.2,a*.62,o,.12),e.fill(),e.fillStyle=`rgba(150,60,50,0.6)`,dl(e,t,n-Math.cos(o)*i*.86,r-Math.sin(o)*i*.86,a*.09,a*.4,o,.1),e.fill())}function ml(e,t,n,r,i,a,o,s,c=.5){fl(e,4,2.5,()=>{let c=e.createRadialGradient(n-i*.25,r-a*.35,.1,n,r,Math.max(i,a)*1.05);c.addColorStop(0,s[0]),c.addColorStop(1,s[1]),e.fillStyle=c,dl(e,t,n,r,i,a,o,.08),e.fill()},`rgba(110,50,30,0.5)`),e.save(),e.globalAlpha=c,e.strokeStyle=`rgba(255,255,255,0.75)`,e.lineWidth=.28,e.lineCap=`round`,e.beginPath(),e.ellipse(n,r,i*.62,a*.55,o,Math.PI*1.1,Math.PI*1.5),e.stroke(),e.restore()}var hl=(e,t)=>(n,r,i,a)=>{n.save(),n.scale(r/ll,i/ul),n.fillStyle=e.foam,n.fillRect(0,0,ll,ul);let o=n.createLinearGradient(0,0,0,ul);o.addColorStop(0,`rgba(0,0,0,0.16)`),o.addColorStop(.12,`rgba(255,255,255,0.12)`),o.addColorStop(1,`rgba(0,0,0,0.1)`),n.fillStyle=o,n.fillRect(.7,.7,20.6,13.6),n.save(),n.beginPath(),n.roundRect?.(1.2,1.1,19.6,12.8,1.4),n.roundRect||n.rect(1.2,1.1,19.6,12.8),fl(n,4,1,()=>{n.fillStyle=e.pad,n.fill()},`rgba(0,0,0,0.45)`),n.clip(),t(n,a),n.restore(),n.strokeStyle=`rgba(255,255,255,0.5)`,n.lineWidth=.09;for(let[e,t,r]of[[.6,.6,.1],[21.4,.6,1.7],[.6,14.4,-1.5]])for(let i=0;i<5;i++){let o=r+i*.32,s=1.6+a()*1.8;n.beginPath(),n.moveTo(e,t),n.lineTo(e+Math.cos(o)*s,t+Math.sin(o)*s),n.stroke()}for(let[e,t,r]of[[3.5,1.5,.34],[6.1,.5,.26],[15.5,1.1,.24]]){let i=n.createLinearGradient(e,0,e+t+1,0);i.addColorStop(0,`rgba(255,255,255,0)`),i.addColorStop(.5,`rgba(255,255,255,${r})`),i.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=i,n.beginPath(),n.moveTo(e+2.6,1),n.lineTo(e+t+3.4,1),n.lineTo(e+t+.6,14),n.lineTo(e-.4,14),n.closePath(),n.fill()}let s=14.7,c=9.6,l=6.5;fl(n,2,1,()=>{n.fillStyle=e.sale?`#ffe04a`:`#fdfdfb`,n.fillRect(s,c,l,4.7)},`rgba(0,0,0,0.4)`),n.fillStyle=e.band,n.fillRect(s,c,l,1.2),n.fillStyle=`#ffffff`,n.textBaseline=`middle`,n.textAlign=`left`,n.font=`bold 0.98px "Liberation Sans", Arial, sans-serif`,n.fillText(e.name,15,10.28,5.9),n.fillStyle=`#17191c`,n.font=`bold 1.95px "Liberation Sans", Arial, sans-serif`,n.textAlign=`right`,n.fillText(`$${(4+a()*14).toFixed(2)}`,20.95,11.95,4.2),n.fillStyle=`#4a4d52`,n.fillRect(15,11.15,1.4,.26),n.fillRect(15,11.7,1.7,.26),n.fillRect(15,12.25,1.2,.26),n.fillStyle=`#17191c`;let u=15.1;for(;u<20.7;){let e=.1+a()*.16;n.fillRect(u,13,e,1),u+=e+.1+a()*.16}n.restore()},gl={lean:[`#a8242c`,`#741219`],fat:`#f1dcc2`,rim:.45,marble:26},_l={lean:[`#e0908a`,`#c46a68`],fat:`#f8ead9`,rim:.4,marble:9},vl=[`#f8dfc0`,`#e2b48c`],yl=[`#f9d5ca`,`#e4a698`],bl=(e,t,n)=>(r,i)=>{r.fillStyle=e,r.fillRect(0,0,ll,ul),r.lineCap=`round`;for(let a=0;a<23;a++)for(let o=0;o<9;o++){let s=-1+o*2.6+a%2*1.2+(i()-.5),c=.9+a*.62+(i()-.5)*.4,l=1.6+i()*1.6,u=(i()-.5)*.9;for(let[a,o,d]of[[e,.82,.12],[cl(i,t),.6,0],[n,.13,-.16]])r.strokeStyle=a,r.lineWidth=o,r.globalAlpha=a===n?.55:1,r.beginPath(),r.moveTo(s,c+d),r.quadraticCurveTo(s+l/2,c+d+u,s+l,c+d+u*.4),r.stroke()}r.globalAlpha=1,r.fillStyle=`#f3ddcb`;for(let e=0;e<60;e++)r.globalAlpha=.7,r.fillRect(i()*ll,i()*ul,.14+i()*.2,.12);r.globalAlpha=1},xl=`#9b1c22`,Sl=`#b3575c`,Cl=`#b0761a`,wl=`#24603a`,Tl=`#dcdad2`,El=`#24262a`,Dl=`#e6c94e`,Ol={trayGround:hl({foam:Tl,pad:`#e9d8d2`,band:xl,name:`GROUND CHUCK 80/20`},bl(`#651114`,[`#a82c2c`,`#9a2426`,`#b43a36`,`#8e1f22`],`#dc8a80`)),trayRibeye:hl({foam:El,pad:`#3a3c40`,band:xl,name:`RIBEYE STEAK`},(e,t)=>{pl(e,t,6.7,7.2,5.2,5.6,.2,{...gl,marble:34}),pl(e,t,15.4,6.6,5,5.2,-.3,{...gl,marble:34})}),trayStrip:hl({foam:El,pad:`#3a3c40`,band:xl,name:`NY STRIP STEAK`},(e,t)=>{pl(e,t,10.6,4.4,8.9,2.9,.04,{...gl,rim:.55}),pl(e,t,10.9,10.4,8.9,2.9,-.03,{...gl,rim:.55})}),traySirloin:hl({foam:Tl,pad:`#ead7d2`,band:xl,name:`TOP SIRLOIN`},(e,t)=>pl(e,t,10.4,7.3,9.2,5.7,.05,{...gl,marble:15,lean:[`#9c2028`,`#6c1016`]})),trayStew:hl({foam:Tl,pad:`#e6cfc9`,band:xl,name:`BEEF STEW MEAT`},(e,t)=>{for(let n=0;n<5;n++)for(let r=0;r<7;r++){let i=2.5+r*2.9+n%2*1.3+(t()-.5),a=2.2+n*2.7+(t()-.5);fl(e,3,1.5,()=>{e.fillStyle=cl(t,[`#8e1a21`,`#9c262d`,`#7c1218`,`#942026`]),dl(e,t,i,a,1.65,1.45,t()*3,.16,6),e.fill()}),e.strokeStyle=`rgba(244,222,200,0.75)`,e.lineWidth=.16,e.beginPath(),e.moveTo(i-.9,a+(t()-.5)),e.quadraticCurveTo(i,a-.6,i+.9,a+(t()-.5)),e.stroke(),e.fillStyle=`rgba(255,170,160,0.3)`,dl(e,t,i-.3,a-.5,.9,.4,.2,.2,6),e.fill()}}),trayRoast:hl({foam:Tl,pad:`#ead7d2`,band:xl,name:`CHUCK ROAST`},(e,t)=>{pl(e,t,10.8,7.3,9.6,5.8,0,{...gl,rim:.7,marble:20}),e.strokeStyle=`#f5efe2`,e.lineWidth=.22;for(let t=0;t<5;t++)e.beginPath(),e.moveTo(3+t*3.7,1.6),e.quadraticCurveTo(2.4+t*3.7,7.4,3.1+t*3.7,13.2),e.stroke();e.beginPath(),e.moveTo(1.5,7.2),e.quadraticCurveTo(11,6.4,20.4,7.3),e.stroke()}),trayChop:hl({foam:Tl,pad:`#f3e2dc`,band:Sl,name:`PORK LOIN CHOPS`},(e,t)=>{for(let n=0;n<3;n++)pl(e,t,5.2+n*5.7,7.2+(n%2?.4:-.2),3.9,5.6,.16,{..._l,bone:!0})}),trayRibs:hl({foam:El,pad:`#3a3c40`,band:Sl,name:`PORK SPARE RIBS`},(e,t)=>{pl(e,t,11,7.4,9.9,5.9,0,{..._l,lean:[`#e08c84`,`#bd5f5c`],marble:4});for(let t=0;t<9;t++)e.strokeStyle=`rgba(250,234,218,0.85)`,e.lineWidth=.85,e.beginPath(),e.moveTo(2.8+t*2.05,2.7),e.quadraticCurveTo(2.2+t*2.05,7,3.3+t*2.05,12),e.stroke(),e.strokeStyle=`rgba(140,44,44,0.45)`,e.lineWidth=.3,e.beginPath(),e.moveTo(3.7+t*2.05,2.7),e.quadraticCurveTo(3.1+t*2.05,7,4.2+t*2.05,12),e.stroke()}),trayTender:hl({foam:Tl,pad:`#f3e2dc`,band:Sl,name:`PORK TENDERLOIN`},(e,t)=>{for(let n=0;n<3;n++)pl(e,t,10.8,3.5+n*3.9,9.3,1.85,(n-1)*.03,{..._l,rim:.2,marble:12,lean:[`#eba39a`,`#cc706c`]})}),trayBreast:hl({foam:Dl,pad:`#f7ebdf`,band:Cl,name:`CHICKEN BREAST`},(e,t)=>{for(let[n,r,i]of[[5.2,7.2,1.45],[10.8,6.7,1.65],[16.4,7.3,1.5]])ml(e,t,n,r,5.5,2.9,i,yl,.7),e.strokeStyle=`rgba(255,246,240,0.7)`,e.lineWidth=.3,e.beginPath(),e.moveTo(n-.4,r-3.6),e.quadraticCurveTo(n+.7,r,n-.2,r+3.8),e.stroke()}),trayDrum:hl({foam:Dl,pad:`#f7ebdf`,band:Cl,name:`DRUMSTICKS`},(e,t)=>{for(let n=0;n<5;n++){let r=3.4+n*3.8,i=n%2?-1:1;e.fillStyle=`#f2e6d6`,e.fillRect(r-.45,7.2+i*1.5,.9,i*4),ml(e,t,r,7.2+i*5.2,.95,.7,0,[`#fbf1e4`,`#dfc4a8`],.2),ml(e,t,r,7.2-i*1.6,2.15,4.4,0,vl,.7)}}),trayThigh:hl({foam:Dl,pad:`#f7ebdf`,band:Cl,name:`CHICKEN THIGHS`},(e,t)=>{for(let[n,r]of[[4.9,4.4],[10.9,4.2],[16.9,4.4],[4.7,10.6],[10.8,10.8],[16.8,10.6]]){ml(e,t,n,r,3.1,2.9,t()*3,vl,.6),e.fillStyle=`rgba(196,140,90,0.5)`;for(let i=0;i<14;i++)e.fillRect(n+(t()-.5)*4,r+(t()-.5)*3.8,.15,.15)}}),trayWings:hl({foam:Dl,pad:`#f7ebdf`,band:Cl,name:`PARTY WINGS`},(e,t)=>{for(let n=0;n<3;n++)for(let r=0;r<5;r++)ml(e,t,3.2+r*4+n%2*1.2,3.2+n*4.3,2.5,1.3,(r+n)%2?.7:-.6,vl,.5)}),traySausage:hl({foam:Tl,pad:`#f0ddd4`,band:wl,name:`ITALIAN SAUSAGE`},(e,t)=>{for(let n=0;n<6;n++){let r=2.9+n*3.25;ml(e,t,r,7.2,1.5,5.6,.05,[`#d68a72`,`#a84c3c`],.8),e.fillStyle=`rgba(246,220,200,0.75)`;for(let n=0;n<24;n++)e.fillRect(r-1.1+t()*2.2,2.4+t()*9.6,.24,.18)}}),trayTurkey:hl({foam:Tl,pad:`#f3e2d8`,band:wl,name:`GROUND TURKEY 93/7`},bl(`#b87e70`,[`#e6b1a2`,`#dea292`,`#edbfb0`,`#d99a8a`],`#fff0e6`)),trayMince:hl({foam:El,pad:`#3a3c40`,band:xl,name:`BEEF PATTIES`},(e,t)=>{for(let[n,r]of[[6,4.6],[15.6,4.4],[6.2,10.6],[15.6,10.8]]){fl(e,4,2,()=>{e.fillStyle=`#9d2628`,e.beginPath(),e.ellipse(n,r,4.3,2.95,0,0,sl),e.fill()}),e.save(),e.beginPath(),e.ellipse(n,r,4.2,2.85,0,0,sl),e.clip();for(let i=0;i<130;i++)e.fillStyle=cl(t,[`#c64540`,`#b23033`,`#d9645a`,`#8a1d20`,`#f0c4b2`]),e.fillRect(n-4.4+t()*8.8,r-3+t()*6,.5,.22);e.restore()}})},kl=(e,t,n,r)=>{e.fillStyle=r,e.fillRect(0,0,t,n)},Al=(e,t,n,r,i,a,o,s,c)=>{for(let l=0;l<i;l++){let i=r()*t,l=r()*n,u=(a+r()*(o-a))*t,d=e.createRadialGradient(i,l,0,i,l,u);d.addColorStop(0,s),d.addColorStop(1,`rgba(0,0,0,0)`),e.globalAlpha=c,e.fillStyle=d,e.fillRect(i-u,l-u,2*u,2*u)}e.globalAlpha=1},jl=(e,t,n,r,i,a,o,s,c=1)=>{e.globalAlpha=c;for(let c=0;c<i;c++){e.fillStyle=cl(r,s);let i=a+r()*(o-a);e.fillRect(r()*t,r()*n,i,i*(.5+r()*.8))}e.globalAlpha=1},Ml=(e,t,n,r,i,a,o)=>{let s=e.createRadialGradient(t*.45,n*.42,t*.05,t/2,n/2,t*.62);s.addColorStop(0,i),s.addColorStop(1,a),e.fillStyle=s,e.fillRect(0,0,t,n),Al(e,t,n,r,16,.06,.2,a,.35),jl(e,t,n,r,260,.6,1.6,[`#ffe9c4`,`#5a3010`],.22),o&&(Al(e,t,n,r,Math.round(18*o),.08,.26,`#fff8ea`,.55*Math.min(1,o)),jl(e,t,n,r,Math.round(700*o),.6,1.4,[`#fffaf0`],.5))},Nl=(e,t,n,r=`#f2dcae`,i=`rgba(80,38,10,0.75)`)=>{let a=()=>{e.beginPath(),e.moveTo(t[0][0],t[0][1]);for(let n=1;n<t.length-1;n++){let r=t[n],i=t[n+1];e.quadraticCurveTo(r[0],r[1],(r[0]+i[0])/2,(r[1]+i[1])/2)}let n=t[t.length-1];e.lineTo(n[0],n[1]),e.stroke()};e.lineCap=`round`,e.strokeStyle=i,e.lineWidth=n*1.7,a(),e.strokeStyle=r,e.lineWidth=n,a(),e.strokeStyle=`rgba(255,250,236,0.8)`,e.lineWidth=n*.35,a()},Pl=(e,t,n,r,i)=>{e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,sl),e.fill()},Fl=(e,t,n)=>(r,i,a,o)=>{if(Ml(r,i,a,o,e,`#a8672a`,0),t){r.fillStyle=t,dl(r,o,i/2,a/2,i*.43,i*.43,0,.05,12),r.fill();let e=r.createRadialGradient(i*.36,i*.3,1,i*.4,i*.36,i*.3);e.addColorStop(0,`rgba(255,255,255,0.65)`),e.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=e,r.fillRect(0,0,i,a)}n(r,i,o);let s=r.createRadialGradient(i/2,a/2,i*.05,i/2,a/2,i*.17);s.addColorStop(0,`#4a2a10`),s.addColorStop(.6,`#8a5524`),s.addColorStop(1,`rgba(150,96,44,0)`),r.fillStyle=s,r.fillRect(i*.3,a*.3,i*.4,a*.4)},Il=(e,t,n)=>{let r=[`#e8384f`,`#2f7de1`,`#f7c21c`,`#3aae4a`,`#ffffff`,`#f28a1c`];e.lineCap=`round`,e.lineWidth=t*.02;for(let i=0;i<60;i++){let i=n()*sl,a=t*(.18+n()*.22),o=n()*sl;e.strokeStyle=cl(n,r),e.beginPath(),e.moveTo(t/2+Math.cos(i)*a,t/2+Math.sin(i)*a),e.lineTo(t/2+Math.cos(i)*a+Math.cos(o)*t*.035,t/2+Math.sin(i)*a+Math.sin(o)*t*.035),e.stroke()}},Ll=(e,t,n,r)=>(i,a,o,s)=>{kl(i,a,o,t),Pl(i,a/2,o/2,a*.47,e);for(let e=.1;e<.45;e+=.06)i.strokeStyle=t,i.globalAlpha=.35,i.lineWidth=1,i.beginPath(),i.arc(a/2,o/2,a*e,0,sl),i.stroke();i.globalAlpha=1,r(i,a,s);for(let e=0;e<12;e++){let t=e/12*sl,r=a/2+Math.cos(t)*a*.38,s=o/2+Math.sin(t)*a*.38;fl(i,3,1,()=>Pl(i,r,s,a*.072,n),`rgba(60,20,20,0.5)`),i.strokeStyle=`rgba(0,0,0,0.22)`,i.lineWidth=1.2;for(let e=0;e<3;e++)i.beginPath(),i.arc(r,s,a*.062*(1-e*.3),t+e,t+e+4.2),i.stroke()}},Rl=(e,t,n,r,i,a)=>(o,s,c,l)=>{kl(o,s,c,e);for(let e=0;e<t;e++){let e=l()*s,t=l()*c,a=cl(l,i);fl(o,2.5,1.5,()=>{o.fillStyle=a,dl(o,l,e,t,n*s,r*s,l()*sl,.14,7),o.fill()},`rgba(0,0,0,0.5)`),o.fillStyle=`rgba(255,255,255,0.28)`,dl(o,l,e-n*s*.2,t-r*s*.3,n*s*.4,r*s*.28,.4,.1,6),o.fill()}a?.(o,s,l)};Object.assign(Ol,{breadSour:((e,t,n,r)=>{Ml(e,t,n,r,`#c48f50`,`#7c481d`,.7),e.strokeStyle=`rgba(255,248,232,0.3)`,e.lineWidth=2.4;for(let r=.12;r<.48;r+=.075)e.beginPath(),e.arc(t/2,n/2,t*r,0,sl),e.stroke();Nl(e,[[t*.2,n*.7],[t*.36,n*.36],[t*.8,n*.24]],9)}),breadRye:((e,t,n,r)=>{Ml(e,t,n,r,`#6e4020`,`#3a1f0e`,.16);for(let r=0;r<4;r++)Nl(e,[[t*.24,n*(.2+r*.2)],[t*.5,n*(.16+r*.2)],[t*.76,n*(.2+r*.2)]],4.5,`#b98a58`,`rgba(30,14,6,0.8)`)}),breadCiabatta:((e,t,n,r)=>{Ml(e,t,n,r,`#ecd3a0`,`#c79a5c`,1.4),e.strokeStyle=`rgba(160,112,60,0.45)`;for(let i=0;i<9;i++){e.lineWidth=1+r()*2;let i=r()*n;e.beginPath(),e.moveTo(0,i),e.bezierCurveTo(t*.3,i+(r()-.5)*20,t*.7,i+(r()-.5)*20,t,i+(r()-.5)*12),e.stroke()}}),breadChallah:((e,t,n,r)=>{kl(e,t,n,`#7a3c10`);for(let r=-1;r<7;r++)for(let i of[0,1]){let a=(r+(i?.5:0))*n*.17+8;fl(e,3,1,()=>{let r=e.createLinearGradient(0,a-12,0,a+16);r.addColorStop(0,`#e59c42`),r.addColorStop(.45,`#c26f22`),r.addColorStop(1,`#8a4514`),e.fillStyle=r,e.beginPath(),e.ellipse(t*(i?.68:.32),a,t*.36,n*.1,i?-.55:.55,0,sl),e.fill()}),e.strokeStyle=`rgba(255,226,170,0.7)`,e.lineWidth=2.4,e.beginPath(),e.ellipse(t*(i?.66:.34),a-2,t*.24,n*.045,i?-.55:.55,Math.PI*1.1,Math.PI*1.8),e.stroke()}jl(e,t,n,r,90,1.4,2.6,[`#fff3d6`,`#f6e3b8`],.9)}),breadSeed:((e,t,n,r)=>{Ml(e,t,n,r,`#b67838`,`#744214`,0),jl(e,t,n,r,420,2,3.8,[`#f4e6c4`,`#e9d6a4`,`#3a2a1a`,`#cfae6c`],.95),Nl(e,[[t*.5,n*.08],[t*.47,n*.5],[t*.52,n*.92]],6)}),breadBag:((e,t,n,r)=>{Ml(e,t,n,r,`#dcaa66`,`#b57b3a`,0);for(let[r,i]of[[.2,.5],[.34,.25],[.72,.4]])e.fillStyle=`rgba(255,255,255,${i})`,e.fillRect(r*t,0,t*.05,n);e.fillStyle=`#fdfdfb`,e.fillRect(t*.18,n*.3,t*.64,n*.4),e.fillStyle=`#5a3a1e`,e.fillRect(t*.18,n*.3,t*.64,n*.11),e.fillStyle=`#ffffff`,e.font=`bold 11px "Liberation Sans", Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`BAKERY`,t/2,n*.36),e.fillStyle=`#3a2a1a`,e.font=`bold 12px "Liberation Sans", Arial, sans-serif`,e.fillText(`Country White`,t/2,n*.5,t*.58),e.fillStyle=`#8a8478`,e.fillRect(t*.26,n*.58,t*.48,2.4),e.fillRect(t*.32,n*.63,t*.36,2.4)}),croissant:((e,t,n,r)=>{Ml(e,t,n,r,`#e4a850`,`#a8641f`,0);for(let r=0;r<8;r++){let i=(r+.5)*n/8;e.strokeStyle=`rgba(96,46,10,0.7)`,e.lineWidth=3.4,e.beginPath(),e.moveTo(0,i-6),e.quadraticCurveTo(t/2,i+8,t,i-6),e.stroke(),e.strokeStyle=`rgba(255,224,160,0.75)`,e.lineWidth=2.4,e.beginPath(),e.moveTo(t*.1,i-1),e.quadraticCurveTo(t/2,i+13,t*.9,i-1),e.stroke()}}),donutPink:Fl(`#d99a4c`,`#f2a0bf`,Il),donutChoc:Fl(`#d39246`,`#4a2614`,(e,t,n)=>{e.strokeStyle=`#f7ecd8`,e.lineWidth=3;for(let r=0;r<5;r++)e.beginPath(),e.moveTo(t*.1,t*(.2+r*.15)),e.lineTo(t*.9,t*(.14+r*.15+n()*.02)),e.stroke()}),donutGlaze:Fl(`#dda257`,`rgba(255,246,226,0.62)`,()=>void 0),cookie:((e,t,n,r)=>{Ml(e,t,n,r,`#dcaa64`,`#b0742e`,0);for(let i=0;i<17;i++){let i=r()*sl,a=Math.sqrt(r())*t*.4;fl(e,2,1,()=>{e.fillStyle=cl(r,[`#3a1d0e`,`#4a2814`,`#2c150a`]),dl(e,r,t/2+Math.cos(i)*a,n/2+Math.sin(i)*a,t*.045,t*.038,i,.2,6),e.fill()})}}),cookieIced:((e,t,n,r)=>{Ml(e,t,n,r,`#ecca92`,`#cfa060`,0),Pl(e,t/2,n/2,t*.4,`#fdfbf6`),Il(e,t,r);for(let i=0;i<30;i++){e.fillStyle=cl(r,[`#e8384f`,`#2f7de1`,`#f7c21c`,`#3aae4a`]);let i=r()*sl,a=r()*t*.2;e.fillRect(t/2+Math.cos(i)*a,n/2+Math.sin(i)*a,4,2)}}),cakeWhite:Ll(`#fffdf8`,`#e3dccf`,`#e6507c`,(e,t)=>{e.strokeStyle=`#d3325e`,e.lineWidth=3,e.font=`italic bold 17px "Liberation Serif", serif`,e.fillStyle=`#c22a56`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`Happy`,t/2,t*.43),e.fillText(`Birthday`,t/2,t*.57)}),cakeChoc:Ll(`#5a2f1a`,`#3a1c0e`,`#f7efe0`,(e,t,n)=>{for(let r=0;r<90;r++)e.fillStyle=cl(n,[`#2a1208`,`#7a4426`,`#8f5733`]),e.fillRect(t*.26+n()*t*.48,t*.26+n()*t*.48,7,2.4)}),cakeBerry:Ll(`#fdf6ee`,`#e6d6c6`,`#fffdf8`,(e,t,n)=>{for(let r=0;r<9;r++){let i=r*2.4,a=Math.sqrt(r/9)*t*.24;fl(e,3,1,()=>{e.fillStyle=`#d2222e`,dl(e,n,t/2+Math.cos(i)*a,t/2+Math.sin(i)*a,t*.075,t*.06,i,.08),e.fill()}),e.fillStyle=`#4b8a34`,e.fillRect(t/2+Math.cos(i)*a-3,t/2+Math.sin(i)*a-6,6,3)}}),brownie:((e,t,n,r)=>{Ml(e,t,n,r,`#5a3018`,`#341a0c`,0),jl(e,t,n,r,60,3,7,[`#caa06c`,`#e2c08c`,`#241006`],.9),e.strokeStyle=`rgba(20,8,2,0.7)`;for(let i=0;i<12;i++){e.lineWidth=.8,e.beginPath();let i=r()*t,a=r()*n;e.moveTo(i,a),e.lineTo(i+(r()-.5)*40,a+(r()-.5)*40),e.stroke()}}),panMac:Rl(`#c98a1e`,120,.06,.028,[`#f6c544`,`#f2b52e`,`#fad566`,`#eeaa22`],(e,t,n)=>jl(e,t,t,n,60,1.5,3.5,[`#b8681c`,`#8f4a12`],.7)),panFried:Rl(`#7a4514`,15,.15,.115,[`#c47a2a`,`#b86a1e`,`#d08a36`,`#a85c18`],(e,t,n)=>jl(e,t,t,n,300,1.4,3.6,[`#e8b060`,`#7a420e`,`#f0c47c`],.7)),panBeans:((e,t,n,r)=>{kl(e,t,n,`#22401a`),e.lineCap=`round`;for(let i=0;i<95;i++){let i=r()*sl,a=r()*t,o=r()*n,s=t*(.1+r()*.12);for(let[t,n,c]of[[`#1f3d16`,7.5,1.4],[cl(r,[`#4f8f34`,`#5fa03e`,`#437e2b`]),5.6,0],[`rgba(200,236,150,0.55)`,1.2,-1.3]])e.strokeStyle=t,e.lineWidth=n,e.beginPath(),e.moveTo(a,o+c),e.lineTo(a+Math.cos(i)*s,o+Math.sin(i)*s+c),e.stroke()}}),panRice:Rl(`#d9c9a0`,420,.022,.009,[`#fdf8ea`,`#f6ecd2`,`#fffdf6`,`#efdfb8`],(e,t,n)=>jl(e,t,t,n,46,3,5.5,[`#e8862c`,`#4e9a3a`,`#c8362c`],.95)),panMash:((e,t,n,r)=>{kl(e,t,n,`#f3e6c4`);for(let i=0;i<26;i++){let i=r()*n,a=r()*t;e.strokeStyle=cl(r,[`rgba(206,184,132,0.6)`,`rgba(255,252,240,0.9)`]),e.lineWidth=3+r()*4,e.beginPath(),e.moveTo(a-30,i),e.quadraticCurveTo(a,i-14+r()*8,a+30,i),e.stroke()}Pl(e,t*.55,n*.45,t*.1,`#f7d65a`),jl(e,t,n,r,50,2,4,[`#4e8a34`],.9)}),panRibs:Rl(`#3a1208`,9,.24,.09,[`#8a2c14`,`#7a2410`,`#9c3818`],(e,t,n)=>{jl(e,t,t,n,120,1.5,4,[`#4a1408`,`#c25a2a`],.6)}),panVeg:Rl(`#5a6a2a`,60,.065,.045,[`#e07a22`,`#f0a030`,`#4f8f34`,`#d63a2a`,`#f4e4b0`,`#6fae44`]),panLettuce:Rl(`#2f5a1e`,90,.11,.055,[`#6fb344`,`#8fca5a`,`#4f9434`,`#a9d874`,`#3f7a2a`,`#dcedb0`]),panTomato:Rl(`#7a140e`,56,.062,.058,[`#d8352a`,`#e04a36`,`#c4261e`,`#ea6248`]),panCheese:((e,t,n,r)=>{kl(e,t,n,`#b8761a`),e.lineCap=`round`;for(let i=0;i<240;i++){let i=r()*sl,a=r()*t,o=r()*n,s=t*.09;e.strokeStyle=cl(r,[`#f6b638`,`#fbd070`,`#eea022`,`#fff0c4`]),e.lineWidth=3,e.beginPath(),e.moveTo(a,o),e.quadraticCurveTo(a+Math.cos(i)*s*.5,o+Math.sin(i)*s*.5-4,a+Math.cos(i)*s,o+Math.sin(i)*s),e.stroke()}}),panOlive:Rl(`#2c2c12`,70,.056,.05,[`#7c8a34`,`#8f9a3e`,`#66752a`,`#5a2a44`,`#3c1a30`,`#a3ac52`],(e,t,n)=>{for(let r=0;r<16;r++)Pl(e,n()*t,n()*t,t*.014,`#d8402a`)}),casing:((e,t,n,r)=>{kl(e,t,n,`#e9e9e6`);for(let i=0;i<70;i++)e.fillStyle=r()>.5?`rgba(0,0,0,0.05)`:`rgba(255,255,255,0.35)`,e.fillRect(r()*t,0,1+r()*3,n);for(let r of[0,.5])e.fillStyle=`#ffffff`,e.fillRect(r*t+6,n*.16,t*.4,n*.68),e.fillStyle=`#b3202a`,e.fillRect(r*t+6,n*.16,t*.4,n*.14),e.fillRect(r*t+6,n*.72,t*.4,n*.12),e.save(),e.translate(r*t+6+t*.2,n*.5),e.rotate(-Math.PI/2),e.fillStyle=`#2a1a18`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold 15px "Liberation Serif", serif`,e.fillText(`Hollow Oak`,0,-7,n*.4),e.font=`bold 9px "Liberation Sans", Arial`,e.fillText(`DELI RESERVE`,0,9,n*.4),e.restore()}),crushedIce:((e,t,n,r)=>{kl(e,t,n,`#cfe0ea`);for(let i=0;i<260;i++){let i=r()*t,a=r()*n,o=3+r()*6;e.fillStyle=cl(r,[`#ffffff`,`#f3fafd`,`#e2eff6`,`#b7ccd9`,`#ffffff`]),e.globalAlpha=.85,dl(e,r,i,a,o,o*.7,r()*3,.3,5),e.fill()}e.globalAlpha=1,jl(e,t,n,r,130,1,2.4,[`#ffffff`],.95)}),parsley:((e,t,n,r)=>{kl(e,t,n,`#173a14`);for(let i=0;i<230;i++){let i=r()*t,a=r()*n,o=4+r()*6;e.fillStyle=cl(r,[`#28601f`,`#346f27`,`#1f5019`,`#477f33`]),dl(e,r,i,a,o,o*.8,r()*3,.5,8),e.fill()}jl(e,t,n,r,120,1.4,2.6,[`#6ea24c`],.7)}),pizzaTop:((e,t,n,r)=>{kl(e,t,n,`#c98a44`),Pl(e,t/2,n/2,t*.43,`#c43a1e`),e.save(),e.beginPath(),e.arc(t/2,n/2,t*.425,0,sl),e.clip(),Al(e,t,n,r,40,.06,.16,`#fbe3a0`,.95),Al(e,t,n,r,14,.03,.07,`#d2852e`,.6),e.restore();for(let r=0;r<13;r++){let i=r*2.4,a=Math.sqrt((r+.4)/13)*t*.37;fl(e,3,1,()=>Pl(e,t/2+Math.cos(i)*a,n/2+Math.sin(i)*a,t*.056,`#a8281c`)),Pl(e,t/2+Math.cos(i)*a-1.5,n/2+Math.sin(i)*a-1.5,t*.03,`#c4483a`)}jl(e,t,n,r,40,2,4,[`#4e8a34`],.85)})});var zl=ol,Bl=e=>{let t=(e|0)^625341585;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Vl=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},Hl=(e,t,n,r)=>{e.fillStyle=r,e.fillRect(0,0,t,n)},Ul=(e,t,n,r)=>{let i=e.createLinearGradient(0,0,0,n);for(let[e,t]of r)i.addColorStop(e,t);e.fillStyle=i,e.fillRect(0,0,t,n)};function Wl(e,t,n,r,i,a,o,s,c,l=0,u=1){e.fillStyle=s,e.globalAlpha=c;for(let s=0;s<i;s++){let i=r()*t,s=(l+r()*(u-l))*n,c=a+r()*(o-a);for(let n of[-t,0,t])i+n<-c||i+n>t+c||(e.beginPath(),e.arc(i+n,s,c,0,6.2832),e.fill())}e.globalAlpha=1}function Gl(e,t,n,r,i,a,o,s,c,l=()=>1,u=0,d=1){for(let f=0;f<i;f++){let i=r();if(r()>l(i))continue;let f=i*t,p=u+r()*(d-u)*.5,m=p+(.25+r()*.75)*(d-p);e.strokeStyle=a[Math.floor(r()*a.length)],e.globalAlpha=o+r()*(s-o),e.lineWidth=.6+r()*c,e.lineCap=`round`;let h=(r()-.5)*t*.05;for(let r of[-t,0,t])e.beginPath(),e.moveTo(f+r,p*n),e.quadraticCurveTo(f+r+h,(p+m)/2*n,f+r,m*n),e.stroke()}e.globalAlpha=1}var Kl=(e,t,n,r,i,a,o,s,c)=>{for(let l=0;l<i;l++){let i=r()*t,l=r()*n,u=a+r()*(o-a);for(let n of[-t,0,t]){let t=e.createRadialGradient(i+n,l,0,i+n,l,u);t.addColorStop(0,s),t.addColorStop(1,`rgba(0,0,0,0)`),e.globalAlpha=c,e.fillStyle=t,e.fillRect(i+n-u,l-u,2*u,2*u)}}e.globalAlpha=1},ql={white:(e,t,n)=>Hl(e,t,n,`#ffffff`),apple:(e,t,n,r)=>{Ul(e,t,n,[[0,`#c9c058`],[.2,`#e3c552`],[.7,`#e6c860`],[1,`#d2bd62`]]),Kl(e,t,n,r,44,t*.14,t*.34,`#bf2228`,.62),Gl(e,t,n,r,420,[`#b01c22`,`#c22a28`,`#a0161d`,`#cc3a30`],.08,.26,3.4,e=>.3+.7*(.5+.5*Math.cos(6.2832*(e-.3))),.02,1),Wl(e,t,n,r,110,.4,.8,`#eccf96`,.45,.1,.95),Ul(e,t,n,[[0,`rgba(92,74,30,0.85)`],[.06,`rgba(120,110,40,0.35)`],[.14,`rgba(0,0,0,0)`],[.93,`rgba(0,0,0,0)`],[1,`rgba(70,50,24,0.6)`]])},speckle:(e,t,n,r)=>{Hl(e,t,n,`#f1f1ec`),Kl(e,t,n,r,16,t*.1,t*.3,`#c9c9b8`,.35),Kl(e,t,n,r,8,t*.1,t*.25,`#ffffff`,.5),Wl(e,t,n,r,150,.5,1.2,`#fffdf0`,.8),Wl(e,t,n,r,70,.4,.9,`#8f8a70`,.35),Ul(e,t,n,[[0,`rgba(70,56,30,0.8)`],[.05,`rgba(90,80,50,0.3)`],[.12,`rgba(0,0,0,0)`],[1,`rgba(0,0,0,0)`]])},citrus:(e,t,n,r)=>{Hl(e,t,n,`#f4f4f0`),Kl(e,t,n,r,10,t*.15,t*.3,`#ffffff`,.6),Wl(e,t,n,r,900,.5,1.2,`#8c8c80`,.16),Wl(e,t,n,r,500,.4,.9,`#ffffff`,.5),Ul(e,t,n,[[0,`rgba(60,80,34,0.95)`],[.035,`rgba(70,90,40,0.7)`],[.07,`rgba(0,0,0,0)`],[.95,`rgba(0,0,0,0)`],[1,`rgba(120,100,60,0.45)`]])},peach:(e,t,n,r)=>{Ul(e,t,n,[[0,`#f0b04e`],[.5,`#f4bc5c`],[1,`#eea84a`]]);for(let i=0;i<30;i++){let i=(.3+(r()-.5)*.7+1)%1*t,a=r()*n,o=t*(.1+r()*.22);for(let n of[-t,0,t]){let t=e.createRadialGradient(i+n,a,0,i+n,a,o);t.addColorStop(0,`rgba(196,48,40,0.6)`),t.addColorStop(1,`rgba(196,48,40,0)`),e.fillStyle=t,e.fillRect(i+n-o,a-o,2*o,2*o)}}Wl(e,t,n,r,260,.4,.9,`#fff3d8`,.35),e.strokeStyle=`rgba(120,50,20,0.55)`,e.lineWidth=2,e.beginPath(),e.moveTo(t*.78,0),e.quadraticCurveTo(t*.8,n*.4,t*.78,n*.72),e.stroke(),Ul(e,t,n,[[0,`rgba(80,50,20,0.7)`],[.07,`rgba(0,0,0,0)`],[1,`rgba(0,0,0,0)`]])},potato:(e,t,n,r)=>{Hl(e,t,n,`#efe7d8`),Kl(e,t,n,r,22,t*.08,t*.28,`#b9a888`,.4),Kl(e,t,n,r,10,t*.1,t*.2,`#fffaf0`,.5),Wl(e,t,n,r,320,.4,1,`#7a6a50`,.3);for(let i=0;i<9;i++){let i=r()*t,a=(.1+r()*.8)*n;e.fillStyle=`rgba(70,52,34,0.7)`,e.beginPath(),e.ellipse(i,a,2.6+r()*1.6,1.3+r(),r()*3,0,6.2832),e.fill(),e.strokeStyle=`rgba(255,250,235,0.55)`,e.lineWidth=1,e.beginPath(),e.ellipse(i,a+1.5,4.5,2.4,0,.2,2.9),e.stroke()}},onion:(e,t,n,r)=>{Hl(e,t,n,`#f0ece2`),Gl(e,t,n,r,150,[`#b0a48c`,`#8f8268`],.15,.4,1.1),Gl(e,t,n,r,90,[`#ffffff`],.25,.6,1.6);for(let i=0;i<5;i++){let i=(.25+r()*.6)*n,a=r()*t;e.strokeStyle=`rgba(110,90,60,0.4)`,e.lineWidth=1,e.beginPath(),e.moveTo(a,i),e.bezierCurveTo(a+t*.1,i-4,a+t*.2,i+5,a+t*.32,i),e.stroke()}Ul(e,t,n,[[0,`rgba(120,90,50,0.85)`],[.1,`rgba(150,120,70,0.4)`],[.2,`rgba(0,0,0,0)`],[.9,`rgba(0,0,0,0)`],[1,`rgba(250,245,230,0.8)`]])},tomato:(e,t,n,r)=>{Ul(e,t,n,[[0,`#d9412a`],[.35,`#d62f22`],[1,`#c2241d`]]),Kl(e,t,n,r,8,t*.15,t*.3,`#f0683e`,.4),Kl(e,t,n,r,5,t*.05,t*.1,`#ffd0b0`,.55),e.fillStyle=`#3f7a2a`,e.beginPath(),e.moveTo(0,0);for(let i=0;i<5;i++){let a=i/5*t,o=(i+1)/5*t;e.lineTo(a,n*.05),e.lineTo((a+o)/2+(r()-.5)*4,n*(.19+r()*.05)),e.lineTo(o,n*.05)}e.lineTo(t,0),e.closePath(),e.fill(),e.fillStyle=`#2f5f20`,e.fillRect(0,0,t,n*.035)},gloss:(e,t,n,r)=>{Hl(e,t,n,`#dedede`);for(let i=0;i<3;i++){let a=(i+.5)/3*t+(r()-.5)*6,o=e.createLinearGradient(a-t/6,0,a+t/6,0);o.addColorStop(0,`rgba(120,120,120,0.55)`),o.addColorStop(.35,`rgba(255,255,255,0)`),o.addColorStop(.5,`rgba(255,255,255,0.75)`),o.addColorStop(.65,`rgba(255,255,255,0)`),o.addColorStop(1,`rgba(120,120,120,0.55)`),e.fillStyle=o,e.fillRect(a-t/6,0,t/3,n)}Ul(e,t,n,[[0,`rgba(90,90,90,0.5)`],[.12,`rgba(0,0,0,0)`],[.85,`rgba(0,0,0,0)`],[1,`rgba(60,60,60,0.5)`]])},cucumber:(e,t,n,r)=>{Hl(e,t,n,`#d6d8cc`),Gl(e,t,n,r,70,[`#ffffff`,`#f4f6e4`],.25,.6,1.8),Gl(e,t,n,r,60,[`#5c6450`],.2,.45,2.2),Wl(e,t,n,r,160,.5,1.2,`#f8f8e8`,.5),Ul(e,t,n,[[0,`rgba(250,245,200,0.75)`],[.07,`rgba(0,0,0,0)`],[.93,`rgba(0,0,0,0)`],[1,`rgba(240,235,190,0.7)`]])},banana:(e,t,n,r)=>{Ul(e,t,n,[[0,`#7a8a2e`],[.08,`#c4c23a`],[.2,`#ebca3c`],[.86,`#eecd40`],[.95,`#c9a83a`],[1,`#3a2a16`]]);for(let r=0;r<5;r++){let i=r/5*t,a=e.createLinearGradient(i-5,0,i+5,0);a.addColorStop(0,`rgba(150,120,20,0)`),a.addColorStop(.5,`rgba(150,118,22,0.5)`),a.addColorStop(1,`rgba(150,120,20,0)`),e.fillStyle=a,e.fillRect(i-5,n*.05,10,n*.9),r===0&&e.fillRect(t-5,n*.05,5,n*.9)}Wl(e,t,n,r,46,.5,1.5,`#6a4a1c`,.55,.2,.92),Gl(e,t,n,r,16,[`#8a6a22`],.2,.4,1.2,()=>1,.15,.9)},cabbage:(e,t,n,r)=>{Hl(e,t,n,`#e9ecdc`),Kl(e,t,n,r,10,t*.15,t*.35,`#ffffff`,.55),Kl(e,t,n,r,10,t*.1,t*.3,`#b8c0a0`,.4);for(let i=0;i<7;i++){let a=r()*t,o=n*(.15+r()*.2);e.lineCap=`round`;for(let r of[-t,0,t]){e.strokeStyle=`rgba(255,255,255,0.9)`,e.lineWidth=2.4,e.beginPath(),e.moveTo(a+r,n),e.quadraticCurveTo(a+r+6,n*.6,a+r,o),e.stroke(),e.lineWidth=1;for(let i=1;i<7;i++){let s=i/7,c=n-(n-o)*s;for(let i of[-1,1])e.beginPath(),e.moveTo(a+r+3*Math.sin(s*3),c),e.quadraticCurveTo(a+r+i*t*.06,c-n*.05,a+r+i*t*(.1+.05*(1-s)),c-n*.12),e.stroke()}e.strokeStyle=`rgba(96,110,70,0.45)`,e.lineWidth=1.4,e.beginPath(),e.arc(a+r,n*1.05,n*(.75+i%3*.2/2),Math.PI*1.15,Math.PI*1.85),e.stroke()}}},floret:(e,t,n,r)=>{Hl(e,t,n,`#c9c9c9`),Wl(e,t,n,r,520,1.2,2.6,`#5a5a5a`,.4),Wl(e,t,n,r,700,.8,1.9,`#ffffff`,.55),Wl(e,t,n,r,300,.5,1.2,`#303030`,.35)},rings:(e,t,n,r)=>{Hl(e,t,n,`#f2f0ec`);for(let i=0;i<26;i++){let i=r()*n;e.strokeStyle=`rgba(110,90,70,${.18+r()*.25})`,e.lineWidth=.7+r(),e.beginPath(),e.moveTo(0,i),e.bezierCurveTo(t*.3,i+(r()-.5)*3,t*.7,i+(r()-.5)*3,t,i),e.stroke()}Ul(e,t,n,[[0,`rgba(60,90,30,0.7)`],[.05,`rgba(0,0,0,0)`],[1,`rgba(0,0,0,0)`]]),Gl(e,t,n,r,20,[`#ffffff`],.2,.5,2)},radish:(e,t,n,r)=>{Ul(e,t,n,[[0,`#b81a3a`],[.55,`#d0284a`],[.72,`#e88aa0`],[.82,`#f6eef0`],[1,`#fbf8f4`]]),Kl(e,t,n,r,8,t*.1,t*.2,`#f06a86`,.35),Gl(e,t,n,r,10,[`#e8e0d8`],.3,.6,1,()=>1,.8,1)},stalk:(e,t,n,r)=>{Hl(e,t,n,`#e6e8dc`);for(let r=0;r<9;r++){let i=r/9*t,a=e.createLinearGradient(i,0,i+t/9,0);a.addColorStop(0,`rgba(110,120,90,0.55)`),a.addColorStop(.5,`rgba(255,255,255,0.6)`),a.addColorStop(1,`rgba(110,120,90,0.55)`),e.fillStyle=a,e.fillRect(i,0,t/9+1,n)}Gl(e,t,n,r,40,[`#ffffff`],.15,.4,.9),Ul(e,t,n,[[0,`rgba(255,255,240,0.0)`],[.85,`rgba(255,255,240,0)`],[1,`rgba(255,255,245,0.85)`]])},leek:(e,t,n,r)=>{Ul(e,t,n,[[0,`#2f5a2c`],[.3,`#4f8a3c`],[.5,`#a8c878`],[.64,`#e8eed8`],[.95,`#faf8f0`],[1,`#d8cfb8`]]),Gl(e,t,n,r,80,[`#ffffff`,`#274a24`],.12,.35,1.2)},leafLong:(e,t,n,r)=>Jl(e,t,n,r,{len:.96,wid:.62,tip:.3,frill:.03,n:9,edge:`#4f8f36`,mid:`#86bb52`,base:`#e4edc4`,rib:`#eef3d6`,ribW:.16,veins:9}),leafRuffle:(e,t,n,r)=>Jl(e,t,n,r,{len:.94,wid:.96,tip:.5,frill:.045,n:7,edge:`#5fa238`,mid:`#86c24e`,base:`#d6e8ac`,rib:`#f2f7dc`,ribW:.07,veins:7}),leafRed:(e,t,n,r)=>Jl(e,t,n,r,{len:.94,wid:.96,tip:.5,frill:.085,n:15,edge:`#5c1c30`,mid:`#7a3140`,base:`#b8d078`,rib:`#e6efc4`,ribW:.07,veins:7,innerGreen:`#7fb04a`}),leafKale:(e,t,n,r)=>Jl(e,t,n,r,{len:.96,wid:.78,tip:.42,frill:.11,n:26,edge:`#234a2c`,mid:`#356a3c`,base:`#4f8450`,rib:`#b9d0a0`,ribW:.05,veins:10,crinkle:90}),chardRed:(e,t,n,r)=>Jl(e,t,n,r,{len:.96,wid:.8,tip:.45,frill:.035,n:10,edge:`#2a5f2a`,mid:`#3a7a34`,base:`#3f7f38`,rib:`#c21f3c`,ribW:.1,veins:8,veinColor:`#d2405a`,crinkle:50,stem:.3}),chardGold:(e,t,n,r)=>Jl(e,t,n,r,{len:.96,wid:.8,tip:.45,frill:.035,n:10,edge:`#2a5f2a`,mid:`#3a7a34`,base:`#3f7f38`,rib:`#ecb21e`,ribW:.1,veins:8,veinColor:`#f0cf5a`,crinkle:50,stem:.3}),leafOval:(e,t,n,r)=>Jl(e,t,n,r,{len:.96,wid:.72,tip:.5,frill:.012,n:6,edge:`#bcbcbc`,mid:`#ececec`,base:`#f4f4f4`,rib:`#ffffff`,ribW:.05,veins:8,veinColor:`#ffffff`,stem:.22}),herb:(e,t,n,r)=>{e.clearRect(0,0,t,n),e.fillStyle=`rgba(70,140,50,0.06)`,e.fillRect(0,0,t,n);for(let i=0;i<16;i++){let a=-Math.PI/2+(r()-.5)*1.7,o=n*(.5+r()*.42),s=t/2+Math.cos(a)*o,c=n*.98+Math.sin(a)*o;e.strokeStyle=`#5f9a3a`,e.lineWidth=2.2,e.beginPath(),e.moveTo(t/2,n),e.lineTo(s,c),e.stroke(),e.fillStyle=[`#3f8f32`,`#4fa03c`,`#347a2c`,`#5cae44`][i%4];for(let a=0;a<5;a++){let a=s+(r()-.5)*t*.2,o=c+(r()-.3)*n*.2,l=t*(.05+r()*.035);for(let t=0;t<3;t++)e.beginPath(),e.arc(a+Math.cos(t*2.1+i)*l*.7,o+Math.sin(t*2.1+i)*l*.7,l,0,6.2832),e.fill()}}},fern:(e,t,n,r)=>{e.clearRect(0,0,t,n),e.fillStyle=`rgba(70,140,50,0.06)`,e.fillRect(0,0,t,n),e.lineCap=`round`;for(let i=0;i<7;i++){let a=-Math.PI/2+(i-3)*.22+(r()-.5)*.1,o=n*(.7+r()*.26);e.strokeStyle=`#6aa040`,e.lineWidth=3,e.beginPath(),e.moveTo(t/2,n),e.lineTo(t/2+Math.cos(a)*o,n+Math.sin(a)*o),e.stroke(),e.strokeStyle=[`#3f8a30`,`#4a9a38`,`#357a2a`][i%3],e.lineWidth=5;for(let r=3;r<14;r++){let i=r/14,s=t/2+Math.cos(a)*o*i,c=n+Math.sin(a)*o*i,l=t*.1*(1.2-i);for(let t of[-1,1])e.beginPath(),e.moveTo(s,c),e.lineTo(s+Math.cos(a+t*1)*l,c+Math.sin(a+t*1)*l),e.stroke()}}},fillet:(e,t,n,r)=>{Hl(e,t,n,`#f3ede6`),Kl(e,t,n,r,8,t*.2,t*.4,`#ffffff`,.4),e.lineCap=`round`;for(let i=-2;i<12;i++){let a=i*t/9+(r()-.5)*3;e.strokeStyle=`rgba(255,255,255,0.92)`,e.lineWidth=2.2+r()*1.4,e.beginPath(),e.moveTo(a,0),e.quadraticCurveTo(a+t*.16,n*.5,a,n),e.stroke(),e.strokeStyle=`rgba(150,120,110,0.25)`,e.lineWidth=1,e.beginPath(),e.moveTo(a+t/18,0),e.quadraticCurveTo(a+t/18+t*.16,n*.5,a+t/18,n),e.stroke()}e.strokeStyle=`rgba(255,255,255,0.8)`,e.lineWidth=3,e.beginPath(),e.moveTo(0,n*.5),e.lineTo(t,n*.5),e.stroke()},shrimp:(e,t,n,r)=>{Ul(e,t,n,[[0,`#f6c4b0`],[.7,`#f2a488`],[.88,`#e8603c`],[1,`#d8401f`]]);for(let r=0;r<9;r++){let i=(r+.4)/9*n*.86;e.fillStyle=`rgba(226,92,58,0.7)`,e.fillRect(0,i,t,n*.03),e.fillStyle=`rgba(255,240,232,0.55)`,e.fillRect(0,i+n*.035,t,n*.025)}Wl(e,t,n,r,40,.5,1,`#ffffff`,.4)},shell:(e,t,n)=>{Hl(e,t,n,`#e4e4e4`);for(let r=1;r<16;r++)e.strokeStyle=r%2?`rgba(60,60,70,0.5)`:`rgba(255,255,255,0.7)`,e.lineWidth=2.5,e.beginPath(),e.arc(t/2,n*1.05,r/16*n*1.15,Math.PI,2*Math.PI),e.stroke();for(let r=0;r<9;r++){let i=Math.PI*(1.1+.8*r/8);e.strokeStyle=`rgba(255,255,255,0.35)`,e.lineWidth=1.2,e.beginPath(),e.moveTo(t/2,n*1.05),e.lineTo(t/2+Math.cos(i)*n*1.2,n*1.05+Math.sin(i)*n*1.2),e.stroke()}},coldcut:(e,t,n,r)=>{Hl(e,t,n,`#b9a79c`);let i=e.createRadialGradient(t/2,n/2,t*.1,t/2,n/2,t*.47);i.addColorStop(0,`#f6eeea`),i.addColorStop(.86,`#efe2dc`),i.addColorStop(.93,`#d8c4ba`),i.addColorStop(1,`#a8948a`),e.fillStyle=i,e.beginPath(),e.arc(t/2,n/2,t*.47,0,6.2832),e.fill(),e.save(),e.beginPath(),e.arc(t/2,n/2,t*.43,0,6.2832),e.clip();for(let i=0;i<12;i++){let i=r()*t,a=r()*n;e.strokeStyle=`rgba(255,255,255,0.85)`,e.lineWidth=1+r()*2.4,e.beginPath(),e.moveTo(i,a),e.bezierCurveTo(i+(r()-.5)*40,a+(r()-.5)*40,i+(r()-.5)*50,a+(r()-.5)*50,i+(r()-.5)*60,a+(r()-.5)*60),e.stroke()}for(let i=0;i<14;i++)e.fillStyle=`rgba(150,110,100,${.12+r()*.16})`,e.beginPath(),e.ellipse(r()*t,r()*n,4+r()*10,3+r()*6,r()*3,0,6.2832),e.fill();e.restore()},salami:(e,t,n,r)=>{Hl(e,t,n,`#5a1a20`),e.fillStyle=`#8f2c34`,e.beginPath(),e.arc(t/2,n/2,t*.46,0,6.2832),e.fill(),e.save(),e.beginPath(),e.arc(t/2,n/2,t*.45,0,6.2832),e.clip();for(let i=0;i<150;i++)e.fillStyle=`rgba(250,232,226,${.7+r()*.3})`,e.beginPath(),e.ellipse(r()*t,r()*n,1.2+r()*2.6,1+r()*1.8,r()*3,0,6.2832),e.fill();for(let i=0;i<60;i++)e.fillStyle=`rgba(70,14,22,0.5)`,e.beginPath(),e.arc(r()*t,r()*n,1+r()*2,0,6.2832),e.fill();e.restore()},net:(e,t,n,r)=>{Hl(e,t,n,`#ecebe8`),Kl(e,t,n,r,8,t*.2,t*.4,`#ffffff`,.5),e.strokeStyle=`rgba(90,70,60,0.5)`,e.lineWidth=1.3;let i=t/8;for(let t=-9;t<18;t++)e.beginPath(),e.moveTo(t*i,0),e.lineTo(t*i+n,n),e.stroke(),e.beginPath(),e.moveTo(t*i,0),e.lineTo(t*i-n,n),e.stroke();Ul(e,t,n,[[0,`rgba(60,40,30,0.5)`],[.06,`rgba(0,0,0,0)`],[.94,`rgba(0,0,0,0)`],[1,`rgba(60,40,30,0.5)`]])},ribeye:(e,t,n,r)=>{Hl(e,t,n,`#f2e4cc`);let i=r=>{e.beginPath();for(let i=0;i<=40;i++){let a=i/40*6.2832,o=r*(.43+.035*Math.sin(a*2+.6)+.02*Math.sin(a*5+1.3)),s=t/2+Math.cos(a)*o*t*1.02,c=n/2+Math.sin(a)*o*n*.92;i?e.lineTo(s,c):e.moveTo(s,c)}e.closePath()};i(1);let a=e.createRadialGradient(t*.45,n*.45,t*.05,t/2,n/2,t*.5);a.addColorStop(0,`#b62e34`),a.addColorStop(.7,`#a3232a`),a.addColorStop(1,`#8c1d26`),e.fillStyle=a,e.fill(),e.save(),i(.985),e.clip(),e.lineCap=`round`,Kl(e,t,n,r,14,t*.06,t*.16,`#c84048`,.45),e.strokeStyle=`#f4e6d0`,e.lineWidth=t*.028,e.beginPath(),e.moveTo(t*.08,n*.38),e.bezierCurveTo(t*.3,n*.2,t*.62,n*.24,t*.92,n*.42),e.stroke(),e.fillStyle=`#f4e6d0`,e.beginPath(),e.ellipse(t*.72,n*.3,t*.06,n*.035,.4,0,6.2832),e.fill();for(let i=0;i<90;i++){let i=r()*t,a=r()*n,o=t*(.02+r()*.09),s=r()*6.28;e.strokeStyle=`rgba(250,232,214,${.5+r()*.45})`,e.lineWidth=.8+r()*2.2,e.beginPath(),e.moveTo(i,a),e.quadraticCurveTo(i+Math.cos(s)*o*.5+(r()-.5)*8,a+Math.sin(s)*o*.5+(r()-.5)*8,i+Math.cos(s)*o,a+Math.sin(s)*o),e.stroke()}Wl(e,t,n,r,120,.6,1.6,`#f6e6d4`,.7),e.restore()},porkchop:(e,t,n,r)=>{Hl(e,t,n,`#f4ead6`),e.beginPath(),e.moveTo(t*.1,n*.3),e.bezierCurveTo(t*.2,n*.02,t*.75,n*.02,t*.9,n*.3),e.bezierCurveTo(t*1,n*.6,t*.8,n*.95,t*.5,n*.93),e.bezierCurveTo(t*.2,n*.95,0,n*.62,t*.1,n*.3),e.closePath();let i=e.createRadialGradient(t*.5,n*.5,t*.05,t/2,n/2,t*.5);i.addColorStop(0,`#eeb2aa`),i.addColorStop(1,`#de9690`),e.fillStyle=i,e.fill(),e.save(),e.clip(),Kl(e,t,n,r,10,t*.08,t*.2,`#f6c8c0`,.5);for(let i=0;i<30;i++){let i=r()*t,a=r()*n,o=t*(.03+r()*.08),s=r()*6.28;e.strokeStyle=`rgba(252,238,226,0.75)`,e.lineWidth=1+r()*1.6,e.beginPath(),e.moveTo(i,a),e.lineTo(i+Math.cos(s)*o,a+Math.sin(s)*o),e.stroke()}e.restore(),e.fillStyle=`#efe6d0`,e.strokeStyle=`#b8a888`,e.lineWidth=2,e.beginPath(),e.moveTo(t*.1,n*.26),e.bezierCurveTo(t*.02,n*.45,t*.04,n*.7,t*.2,n*.84),e.lineTo(t*.27,n*.76),e.bezierCurveTo(t*.16,n*.62,t*.14,n*.46,t*.2,n*.3),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#a05a50`,e.beginPath(),e.ellipse(t*.13,n*.5,t*.022,n*.05,.1,0,6.2832),e.fill()},chicken:(e,t,n,r)=>{Hl(e,t,n,`#f1c3b4`),Kl(e,t,n,r,12,t*.1,t*.3,`#f8dccf`,.6),Kl(e,t,n,r,8,t*.1,t*.25,`#d8825a`,.45),Wl(e,t,n,r,120,.6,1.5,`#9a3a1a`,.6),Wl(e,t,n,r,70,.6,1.4,`#3f6a2a`,.7),Gl(e,t,n,r,14,[`#ffffff`],.2,.45,3)},sausage:(e,t,n,r)=>{Hl(e,t,n,`#e9e3e0`),Kl(e,t,n,r,12,t*.1,t*.25,`#ffffff`,.5),Wl(e,t,n,r,260,.8,2,`#ffffff`,.7),Wl(e,t,n,r,200,.6,1.6,`#6a4a44`,.4),Wl(e,t,n,r,40,.6,1.2,`#3f6a2a`,.5),Ul(e,t,n,[[0,`rgba(255,250,240,0.9)`],[.07,`rgba(0,0,0,0)`],[.93,`rgba(0,0,0,0)`],[1,`rgba(255,250,240,0.9)`]])},fish:(e,t,n,r)=>{Hl(e,t,n,`#9aa6aa`),e.fillStyle=`#56666c`,e.beginPath(),e.moveTo(t*.8,n*.5),e.lineTo(t*.985,n*.14),e.quadraticCurveTo(t*.93,n*.5,t*.985,n*.86),e.closePath(),e.fill(),e.beginPath(),e.moveTo(t*.3,n*.2),e.quadraticCurveTo(t*.5,n*.02,t*.68,n*.25),e.closePath(),e.fill(),e.beginPath(),e.moveTo(t*.42,n*.8),e.quadraticCurveTo(t*.52,n*.97,t*.62,n*.78),e.closePath(),e.fill(),e.strokeStyle=`rgba(210,220,224,0.5)`,e.lineWidth=1.2;for(let r=0;r<9;r++)e.beginPath(),e.moveTo(t*.82,n*.5),e.lineTo(t*.98,n*(.16+.68*r/8)),e.stroke();let i=()=>{e.beginPath(),e.moveTo(t*.02,n*.52),e.bezierCurveTo(t*.1,n*.2,t*.45,n*.1,t*.84,n*.44),e.lineTo(t*.84,n*.56),e.bezierCurveTo(t*.5,n*.92,t*.12,n*.86,t*.02,n*.52),e.closePath()};i();let a=e.createLinearGradient(0,n*.14,0,n*.88);a.addColorStop(0,`#2f4a56`),a.addColorStop(.28,`#6f8a94`),a.addColorStop(.5,`#cfd8dc`),a.addColorStop(.75,`#eef2f2`),a.addColorStop(1,`#fbfbf6`),e.fillStyle=a,e.fill(),e.save(),i(),e.clip(),e.strokeStyle=`rgba(40,60,70,0.28)`,e.lineWidth=1;let o=n*.055;for(let r=0;r<18;r++)for(let i=0;i<34;i++){let a=t*.24+i*o*.9+r%2*o*.45,s=n*.14+r*o*.8;e.beginPath(),e.arc(a,s,o*.55,-1.2,1.2),e.stroke()}e.strokeStyle=`rgba(255,255,255,0.5)`,e.lineWidth=n*.02,e.beginPath(),e.moveTo(t*.2,n*.47),e.quadraticCurveTo(t*.5,n*.4,t*.83,n*.5),e.stroke(),Wl(e,t,n,r,60,1,2.2,`#22343c`,.35,.15,.4),e.restore(),e.strokeStyle=`rgba(30,48,56,0.7)`,e.lineWidth=2.2,e.beginPath(),e.arc(t*.1,n*.52,n*.3,-1.05,1.05),e.stroke(),e.fillStyle=`rgba(70,88,96,0.8)`,e.beginPath(),e.moveTo(t*.24,n*.56),e.quadraticCurveTo(t*.34,n*.6,t*.37,n*.72),e.quadraticCurveTo(t*.28,n*.7,t*.24,n*.56),e.fill(),e.fillStyle=`#f2e8b0`,e.beginPath(),e.arc(t*.085,n*.44,n*.062,0,6.2832),e.fill(),e.fillStyle=`#0c0f12`,e.beginPath(),e.arc(t*.085,n*.44,n*.036,0,6.2832),e.fill(),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(t*.08,n*.425,n*.012,0,6.2832),e.fill(),e.strokeStyle=`rgba(20,30,36,0.8)`,e.lineWidth=1.6,e.beginPath(),e.moveTo(t*.022,n*.55),e.lineTo(t*.06,n*.58),e.stroke()},swiss:(e,t,n,r)=>{Hl(e,t,n,`#f4f0dc`),Kl(e,t,n,r,8,t*.2,t*.4,`#ffffff`,.5);for(let i=0;i<12;i++){let i=r()*t,a=r()*n,o=3+r()*9;e.fillStyle=`rgba(150,130,70,0.6)`,e.beginPath(),e.ellipse(i,a,o,o*.85,r()*3,0,6.2832),e.fill(),e.strokeStyle=`rgba(255,255,255,0.8)`,e.lineWidth=1.2,e.beginPath(),e.ellipse(i,a+1,o,o*.85,0,.3,2.8),e.stroke()}},chunky:(e,t,n,r)=>{Hl(e,t,n,`#d9d4c6`);for(let i=0;i<90;i++){let a=r()*t,o=r()*n;e.fillStyle=[`#fbf8ee`,`#f4eeda`,`#ffffff`,`#efe6c8`][i%4],e.strokeStyle=`rgba(120,105,70,0.35)`,e.lineWidth=1,e.beginPath(),e.ellipse(a,o,5+r()*7,4+r()*5,r()*3,0,6.2832),e.fill(),e.stroke()}Wl(e,t,n,r,60,.8,1.8,`#3f7a2a`,.8),Wl(e,t,n,r,40,.8,1.6,`#c8402a`,.7),Wl(e,t,n,r,14,2,3.5,`#f2c23a`,.8)},slaw:(e,t,n,r)=>{Hl(e,t,n,`#e6ead2`),e.lineCap=`round`;for(let i=0;i<520;i++){let i=r()*t,a=r()*n,o=r()*6.28,s=6+r()*16;e.strokeStyle=[`#fbfbf0`,`#eef2d8`,`#d8e6b0`,`#fbfbf0`,`#f08a2a`,`#7a3a78`,`#c8dca0`][Math.floor(r()*7)],e.lineWidth=1+r()*1.6,e.beginPath(),e.moveTo(i,a),e.quadraticCurveTo(i+Math.cos(o+.6)*s*.5,a+Math.sin(o+.6)*s*.5,i+Math.cos(o)*s,a+Math.sin(o)*s),e.stroke()}},boule:(e,t,n,r)=>{let i=e.createRadialGradient(t/2,n/2,t*.05,t/2,n/2,t*.55);i.addColorStop(0,`#c98a44`),i.addColorStop(.6,`#b5722f`),i.addColorStop(1,`#7c4a1f`),e.fillStyle=i,e.fillRect(0,0,t,n),Kl(e,t,n,r,30,t*.04,t*.12,`#8a4f1e`,.4),Wl(e,t,n,r,900,.5,1.6,`#fff8ea`,.42),Kl(e,t,n,r,12,t*.08,t*.22,`#fff4e0`,.38),e.lineCap=`round`;let a=(r,i,a,o)=>{e.strokeStyle=`#6a3c16`,e.lineWidth=t*.06,e.beginPath(),e.moveTo(r*t,i*n),e.quadraticCurveTo((r+a)/2*t+6,(i+o)/2*n-6,a*t,o*n),e.stroke(),e.strokeStyle=`#ecd2a0`,e.lineWidth=t*.036,e.stroke(),e.strokeStyle=`#f8e8c4`,e.lineWidth=t*.012,e.stroke()};a(.3,.26,.3,.74),a(.7,.26,.7,.74),a(.26,.34,.74,.34),a(.26,.68,.74,.68)},batard:(e,t,n,r)=>{Ul(e,t,n,[[0,`#8a5424`],[.3,`#bf8038`],[.5,`#cc9046`],[.7,`#bf8038`],[1,`#8a5424`]]),Kl(e,t,n,r,20,n*.08,n*.2,`#8a4f1e`,.35),Wl(e,t,n,r,500,.5,1.4,`#fff8ea`,.4),e.lineCap=`round`;for(let r=0;r<5;r++){let i=t*(.12+r*.19);e.strokeStyle=`#6a3c16`,e.lineWidth=n*.11,e.beginPath(),e.moveTo(i-t*.05,n*.66),e.quadraticCurveTo(i,n*.45,i+t*.07,n*.34),e.stroke(),e.strokeStyle=`#ecd2a0`,e.lineWidth=n*.07,e.stroke(),e.strokeStyle=`#f8e8c4`,e.lineWidth=n*.025,e.stroke()}},crumb:(e,t,n,r)=>{Hl(e,t,n,`#8a5424`),e.fillStyle=`#f2e2bc`,e.beginPath(),e.ellipse(t/2,n/2,t*.44,n*.44,0,0,6.2832),e.fill(),Wl(e,t,n,r,260,.8,2.6,`#c9ae7a`,.5,.1,.9),Wl(e,t,n,r,160,.5,1.4,`#fffaf0`,.6,.1,.9)},cookie:(e,t,n,r)=>{Hl(e,t,n,`#b97a3a`);let i=e.createRadialGradient(t/2,n/2,t*.1,t/2,n/2,t*.5);i.addColorStop(0,`#d9a25a`),i.addColorStop(.8,`#c88a44`),i.addColorStop(1,`#a86a2c`),e.fillStyle=i,e.fillRect(0,0,t,n),Wl(e,t,n,r,200,.6,1.6,`#8a5a24`,.4);for(let i=0;i<16;i++)e.fillStyle=[`#3a2010`,`#4a2a14`,`#2e180c`][i%3],e.beginPath(),e.ellipse((.12+r()*.76)*t,(.12+r()*.76)*n,4+r()*5,3.5+r()*4,r()*3,0,6.2832),e.fill()},muffin:(e,t,n,r)=>{let i=e.createRadialGradient(t/2,n/2,t*.05,t/2,n/2,t*.55);i.addColorStop(0,`#d8a85c`),i.addColorStop(.7,`#b9782f`),i.addColorStop(1,`#8a5220`),e.fillStyle=i,e.fillRect(0,0,t,n);for(let i=0;i<7;i++){let i=r()*6.28,a=t*(.1+r()*.25);e.strokeStyle=`rgba(248,226,170,0.8)`,e.lineWidth=2+r()*3,e.lineCap=`round`,e.beginPath(),e.moveTo(t/2+Math.cos(i)*a*.2,n/2+Math.sin(i)*a*.2),e.lineTo(t/2+Math.cos(i+.3)*a,n/2+Math.sin(i+.3)*a),e.stroke()}for(let i=0;i<14;i++)e.fillStyle=[`#2c2a5a`,`#3a2f6a`,`#1f1e44`][i%3],e.beginPath(),e.arc((.15+r()*.7)*t,(.15+r()*.7)*n,3+r()*3.5,0,6.2832),e.fill();Wl(e,t,n,r,200,.5,1.3,`#fff4d8`,.5)}};function Jl(e,t,n,r,i){e.clearRect(0,0,t,n),e.globalAlpha=.06,e.fillStyle=i.mid,e.fillRect(0,0,t,n),e.globalAlpha=1;let a=i.stem??.06,o=n*(1-a),s=n*i.len-n*a,c=r()*6,l=e=>{let n=Math.sin(Math.PI*e**(1-i.tip*.9))**.75;return t/2*i.wid*Math.max(0,n)*(1+i.frill*4*Math.sin(e*i.n*6.2832+c)*Math.min(1,e*4))+t*.012},u=()=>{e.beginPath();for(let n=0;n<=90;n++){let r=n/90,i=t/2-l(r),a=o-r*s;n?e.lineTo(i,a):e.moveTo(i,a)}for(let n=90;n>=0;n--){let r=n/90;e.lineTo(t/2+l(r)*(1+.05*Math.sin(r*17+c)),o-r*s)}e.closePath()};u();let d=e.createRadialGradient(t/2,o,t*.04,t/2,o-s*.45,s*.75);if(d.addColorStop(0,i.base),d.addColorStop(.45,i.innerGreen??i.mid),d.addColorStop(.8,i.mid),d.addColorStop(1,i.edge),e.fillStyle=d,e.fill(),e.save(),u(),e.clip(),i.crinkle)for(let a=0;a<i.crinkle;a++){let i=r()*t,o=r()*n,s=3+r()*6;e.fillStyle=a%2?`rgba(0,0,0,0.14)`:`rgba(255,255,255,0.12)`,e.beginPath(),e.ellipse(i,o,s,s*.6,r()*3,0,6.2832),e.fill()}e.strokeStyle=i.edge,e.globalAlpha=.6,e.lineWidth=t*.05,u(),e.stroke(),e.globalAlpha=1,e.lineCap=`round`,e.strokeStyle=i.veinColor??i.rib;for(let n=1;n<=i.veins;n++){let r=n/(i.veins+1),a=o-r*s;for(let n of[-1,1])e.globalAlpha=.75,e.lineWidth=Math.max(1,t*.012*(1.4-r)),e.beginPath(),e.moveTo(t/2,a),e.quadraticCurveTo(t/2+n*l(r)*.5,a-s*.05,t/2+n*l(Math.min(1,r+.1))*.92,a-s*.13),e.stroke()}e.globalAlpha=1,e.restore(),e.fillStyle=i.rib,e.beginPath(),e.moveTo(t/2-t*i.ribW/2,n),e.lineTo(t/2-t*i.ribW/2,o),e.quadraticCurveTo(t/2-t*i.ribW*.2,o-s*.5,t/2,o-s*.93),e.quadraticCurveTo(t/2+t*i.ribW*.2,o-s*.5,t/2+t*i.ribW/2,o),e.lineTo(t/2+t*i.ribW/2,n),e.closePath(),e.fill()}var Yl=`"Liberation Sans", "DejaVu Sans", Arial, sans-serif`;function Xl(e,t,n,r,i){let[a=``,o=``,s=``]=i.split(`|`),c=zl.cards.pack;e.textBaseline=`middle`,e.textAlign=`left`,e.fillStyle=c.band,e.fillRect(0,0,t,n*.24),e.fillStyle=`#ffffff`;let l=Math.round(n*.19);for(e.font=`bold ${l}px ${Yl}`;l>8&&e.measureText(r.toUpperCase()).width>t*.92;)l--,e.font=`bold ${l}px ${Yl}`;e.fillText(r.toUpperCase(),t*.04,n*.13),e.fillStyle=c.ink;for(let i=0,a=t*.05;a<t*.46;i++){let t=1+(i*7+r.length*3)%3;e.fillRect(a,n*.52,t,n*.36),a+=t+1+i*5%2}e.font=`bold ${Math.round(n*.15)}px ${Yl}`,e.fillText(o,t*.05,n*.38),e.textAlign=`right`,e.fillText(s,t*.96,n*.38);let u=Math.round(n*.4);for(e.font=`bold ${u}px ${Yl}`;u>12&&e.measureText(a).width>t*.48;)u--,e.font=`bold ${u}px ${Yl}`;e.fillText(a,t*.96,n*.72)}function Zl(e,t,n,r,i,a){let o=zl.cards[r];if(e.fillStyle=o.bg,e.fillRect(0,0,t,n),r===`pack`){Xl(e,t,n,i,a);return}e.fillStyle=o.band,e.fillRect(0,0,t,n*.09),e.fillRect(0,n*.93,t,n*.07),e.strokeStyle=o.band,e.lineWidth=2,e.strokeRect(3,3,t-6,n-6);let s=/^(.*?)(\s*\/\s*\w+|\s+ea|\s+bunch)?$/.exec(a)??[a,a,``],c=(s[1]??a).trim(),l=(s[2]??``).trim();e.textBaseline=`middle`,e.textAlign=`center`,e.fillStyle=o.ink;let u=Math.round(n*.2);for(e.font=`bold ${u}px ${Yl}`;u>9&&e.measureText(i.toUpperCase()).width>t*.9;)u--,e.font=`bold ${u}px ${Yl}`;e.fillText(i.toUpperCase(),t/2,n*.25),e.fillStyle=o.price;let d=Math.round(n*.46);e.font=`bold ${d}px ${Yl}`;let f=l?t*.2:0;for(;d>12&&e.measureText(c).width>t*.9-f;)d--,e.font=`bold ${d}px ${Yl}`;let p=e.measureText(c).width;e.fillText(c,t/2-f/2,n*.63),l&&(e.fillStyle=o.ink,e.font=`bold ${Math.round(n*.17)}px ${Yl}`,e.textAlign=`left`,e.fillText(l.replace(/^\/\s*/,`/`),t/2-f/2+p/2+4,n*.7))}var Ql=class{canvas;ctx;texture;cards=new Map;painted=!1;W;H;cardCols;cardY0;constructor(){let e=zl.atlas;[this.W,this.H]=e.pagePx,this.canvas=document.createElement(`canvas`),this.canvas.width=this.W,this.canvas.height=this.H,this.ctx=this.canvas.getContext(`2d`),this.cardCols=Math.floor(this.W/e.cardPx[0]),this.cardY0=this.H-e.cardRows*e.cardPx[1],this.texture=new ze(this.canvas),this.texture.colorSpace=D,this.texture.anisotropy=4,this.texture.flipY=!1,this.texture.name=`food-atlas`}paint(){if(this.painted)return;this.painted=!0;let e=this.ctx;if(!e)return;let t=zl.atlas;e.fillStyle=`#ffffff`,e.fillRect(0,0,this.W,this.H);for(let[n,[r,i,a,o]]of Object.entries(zl.cells)){let s=ql[n]??Ol[n];s&&(e.save(),e.translate(r*t.cellPx,i*t.cellPx),e.beginPath(),e.rect(0,0,a*t.cellPx,o*t.cellPx),e.clip(),s(e,a*t.cellPx,o*t.cellPx,Bl(Vl(n))),e.restore(),e.globalAlpha=1)}this.texture.needsUpdate=!0}cell(e){this.paint();let t=zl.atlas,n=zl.cells[e]??zl.cells.white,r=t.insetPx;return{u:(n[0]*t.cellPx+r)/this.W,v:(n[1]*t.cellPx+r)/this.H,w:(n[2]*t.cellPx-2*r)/this.W,h:(n[3]*t.cellPx-2*r)/this.H}}get cardCapacity(){return this.cardCols*zl.atlas.cardRows}get cardsUsed(){return this.cards.size}card(e,t,n){this.paint();let r=zl.atlas,i=`${e}|${t}|${n}`,a=this.cards.get(i);if(a===void 0){if(this.cards.size>=this.cardCapacity)return null;a=this.cards.size,this.cards.set(i,a);let o=this.ctx;o&&(o.save(),o.translate(a%this.cardCols*r.cardPx[0],this.cardY0+Math.floor(a/this.cardCols)*r.cardPx[1]),o.beginPath(),o.rect(0,0,r.cardPx[0],r.cardPx[1]),o.clip(),Zl(o,r.cardPx[0],r.cardPx[1],e,t,n),o.restore(),this.texture.needsUpdate=!0)}let o=a%this.cardCols*r.cardPx[0],s=this.cardY0+Math.floor(a/this.cardCols)*r.cardPx[1];return{u:(o+1)/this.W,v:(s+1)/this.H,w:(r.cardPx[0]-2)/this.W,h:(r.cardPx[1]-2)/this.H}}},$l=null,eu=()=>$l??=new Ql;function tu(){return eu().texture}function nu(e){return eu().cell(e)}function ru(e,t,n){return eu().card(e,t,n)}[...Object.keys(ql),...Object.keys(Ol)];function iu(){let e=eu();return{cells:Object.keys(zl.cells).length,cards:e.cardsUsed,cardCapacity:e.cardCapacity,canvasBytes:e.W*e.H*4,gpuBytes:Math.round(e.W*e.H*4*4/3)}}var au=class{pos=[];nor=[];uv=[];v(e,t,n,r){this.pos.push(e[0],e[1],e[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,r)}tri(e,t,n){for(let r of[e,t,n])this.v(r.p,r.n,r.u,r.v)}tri2(e,t,n){this.tri(e,t,n);let r=e=>({p:e.p,n:[-e.n[0],-e.n[1],-e.n[2]],u:e.u,v:e.v});this.tri(r(e),r(n),r(t))}build(){let e=new ie;return e.setAttribute(`position`,new x(this.pos,3)),e.setAttribute(`normal`,new x(this.nor,3)),e.setAttribute(`uv`,new x(this.uv,2)),e}},ou=(e,t,n)=>{let r=Math.hypot(e,t,n)||1;return[e/r,t/r,n/r]};function su(e,t,n,r=`y`){let i=e.length,a=new au,o=(r,a)=>{let[o,s]=e[r],c=a/t*Math.PI*2,l=r/(i-1),u=o*(n?n(c%(Math.PI*2),l):1),d=e[Math.max(0,r-1)],f=e[Math.min(i-1,r+1)],p=f[0]-d[0],m=f[1]-d[1],h=r===0?ou(0,1,0):r===i-1?ou(0,-1,0):ou(-m*Math.cos(c),p,-m*Math.sin(c)),g=r===0||r===i-1?(a+.5)/t:a/t;return{p:[u*Math.cos(c),s,u*Math.sin(c)],n:h,u:g,v:l}};for(let e=0;e<t;e++){a.tri(o(0,e),o(1,e+1),o(1,e));for(let t=1;t<i-2;t++)a.tri(o(t,e),o(t,e+1),o(t+1,e)),a.tri(o(t,e+1),o(t+1,e+1),o(t+1,e));a.tri(o(i-1,e),o(i-2,e),o(i-2,e+1))}let s=a.build();return r===`x`&&s.rotateZ(-Math.PI/2),s}var cu=(e,t)=>{let n=Math.imul(e+374761393,668265263)^Math.imul(t+1274126177,2246822519);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},lu={apple:{p:[[0,.7],[.62,.93],[1,.32],[.9,-.45],[.46,-.92],[0,-.76]],seg:8},round:{p:[[0,1],[.6,.8],[1,.12],[.85,-.55],[.4,-.92],[0,-1]],seg:8},roundLite:{p:[[0,1],[.8,.6],[.8,-.6],[0,-1]],seg:6},citrus:{p:[[0,1.1],[.5,.85],[.93,.38],[.93,-.38],[.5,-.85],[0,-1.1]],seg:8,axis:`x`},pear:{p:[[0,1],[.34,.86],[.5,.36],[.96,-.36],[.72,-.9],[0,-1]],seg:8},ovoid:{p:[[0,1],[.6,.72],[.95,.05],[.8,-.6],[.35,-.94],[0,-1]],seg:8,axis:`x`},tuber:{p:[[0,1],[.66,.74],[1,.1],[.86,-.56],[0,-1]],seg:7,axis:`x`,lobe:(e,t)=>.86+.28*cu(Math.round(e*7),Math.round(t*9))},tuberB:{p:[[0,1],[.8,.6],[.92,-.1],[.6,-.76],[0,-1]],seg:7,axis:`x`,lobe:(e,t)=>.84+.32*cu(Math.round(e*5)+17,Math.round(t*11))},onion:{p:[[0,1.22],[.13,.96],[.82,.52],[1,-.12],[.6,-.8],[0,-.95]],seg:8},tomato:{p:[[0,.78],[.62,.84],[1,.1],[.8,-.62],[0,-.82]],seg:8,lobe:e=>1+.035*Math.cos(e*4)},pepper:{p:[[0,.72],[.72,.95],[1,.4],[.86,-.5],[.52,-1],[0,-.82]],seg:9,lobe:e=>1+.1*Math.cos(e*3)},long:{p:[[0,1],[.74,.93],[1,.6],[1,-.6],[.74,-.93],[0,-1]],seg:6,axis:`x`},head:{p:[[0,1],[.62,.78],[1,.1],[.86,-.5],[.4,-.9],[0,-.95]],seg:12},floret:{p:[[0,1],[.85,.45],[.9,-.3],[0,-.7]],seg:5},taper:{p:[[0,1],[.92,.94],[1,.5],[.62,-.4],[.16,-.96],[0,-1]],seg:6,axis:`x`},stick:{p:[[0,1],[1,.97],[1,-.97],[0,-1]],seg:5,axis:`x`},link:{p:[[0,1],[.7,.92],[1,.62],[1,-.62],[.7,-.92],[0,-1]],seg:6,axis:`x`},loaf:{p:[[0,1],[.6,.9],[1,.5],[1,-.5],[.6,-.9],[0,-1]],seg:7}},uu=new Map,du=(e,t)=>{let n=uu.get(e);return n||(n=t(),uu.set(e,n)),n};function fu(e){return du(e,()=>{let t=lu[e]??lu.round;return su(t.p,t.seg,t.lobe,t.axis??`y`)})}Object.keys(lu);function pu(e=2,t=.18,n=.3){return du(`leaf|${e}|${t}|${n}`,()=>{let r=new au,i=(r,i)=>{let a=i/e,o=(r-1)*.5;return[o,a*Math.cos(n*a),-Math.sin(n*a)*a+Math.abs(o)*2*t]},a=(r,i)=>{let a=i/e;return ou((r-1)*-.9*t*3,Math.sin(n*a)*.6+.35,Math.cos(n*a))},o=(t,n)=>({p:i(t,n),n:a(t,n),u:t/2,v:1-n/e});for(let t=0;t<e;t++)for(let e=0;e<2;e++)r.tri2(o(e,t),o(e+1,t),o(e,t+1)),r.tri2(o(e+1,t),o(e+1,t+1),o(e,t+1));return r.build()})}function mu(e,t,n,r=.12){return du(`slab|${e}`,()=>{let e=new au,i={p:[0,1+r,0],n:[0,1,0],u:.5,v:.5},a=(e,r,i)=>{let a=e/t*Math.PI*2,o=n(a%(Math.PI*2)),s=Math.cos(a)*o,c=Math.sin(a)*o;return{p:[s,r,c],n:i?ou(s,.15,c):ou(s*.5,1,c*.5),u:i?.03:.5+s*.5,v:i?.03:.5+c*.5}};for(let n=0;n<t;n++)e.tri(i,a(n+1,1,!1),a(n,1,!1)),e.tri(a(n,1,!0),a(n+1,1,!0),a(n,0,!0)),e.tri(a(n+1,1,!0),a(n+1,0,!0),a(n,0,!0));return e.build()})}var hu=()=>mu(`fillet`,8,e=>.98/Math.max(Math.abs(Math.cos(e)),Math.abs(Math.sin(e))*1)*.82,.3);function gu(){return du(`fish`,()=>{let e=new au,t=[[.02,.52],[.1,.3],[.3,.17],[.5,.06],[.68,.22],[.84,.44],[.84,.56],[.62,.8],[.52,.95],[.42,.83],[.25,.82],[.1,.72]],n=(e,t,n)=>({p:[e-.5,n,t-.5],n:ou((e-.45)*.6,1,(t-.5)*1.6),u:e,v:t}),r=n(.42,.5,1);for(let i=0;i<t.length;i++){let a=t[i],o=t[(i+1)%t.length];e.tri(r,n(o[0],o[1],.25),n(a[0],a[1],.25)),e.tri(n(a[0],a[1],.25),n(o[0],o[1],.25),n(a[0]*.96+.02,a[1]*.9+.05,0))}let i=(t,r,i)=>e.tri(n(t[0],t[1],.22),n(r[0],r[1],.2),n(i[0],i[1],.2));return i([.84,.44],[.93,.5],[.985,.14]),i([.84,.44],[.84,.56],[.93,.5]),i([.84,.56],[.985,.86],[.93,.5]),e.build()})}function _u(e=9,t=.55){return du(`dome|${e}|${t}`,()=>{let n=new au,r=[[t*.62,.93],[.9,.56],[1,.16],[.86,0]],i=(t,n)=>{let[i,a]=r[t],o=n/e*Math.PI*2,s=Math.cos(o)*i,c=Math.sin(o)*i;return{p:[s,a,c],n:ou(s*(.4+t*.35),1.1-t*.3,c*(.4+t*.35)),u:.5+s*.48,v:.5+c*.48}},a={p:[0,1,0],n:[0,1,0],u:.5,v:.5};for(let t=0;t<e;t++){n.tri(a,i(0,t+1),i(0,t));for(let e=0;e<r.length-1;e++)n.tri(i(e,t),i(e,t+1),i(e+1,t)),n.tri(i(e,t+1),i(e+1,t+1),i(e+1,t))}return n.build()})}function vu(){return du(`card`,()=>{let e=new au,t=(e,t)=>({p:[e-.5,t-.5,0],n:[0,0,1],u:e,v:1-t});return e.tri(t(0,0),t(1,0),t(1,1)),e.tri(t(0,0),t(1,1),t(0,1)),e.build()})}function yu(e=.55,t=.105){return du(`banana|${e}|${t}`,()=>{let n=new au,r=[0,.14,.5,.86,1],i=[.34,.86,1,.8,.3],a=(n,a)=>{let o=r[n],s=a/5*Math.PI*2+Math.PI/2,c=(o-.5)*e*2,l=i[n]*t,u=Math.sin(c)/(2*Math.sin(e)||1),d=(1-Math.cos(c))/(2*Math.sin(e)||1),f=Math.cos(s),p=Math.sin(s),m=-Math.sin(c)*f,h=Math.cos(c)*f;return{p:[u+m*l,d+h*l,p*l],n:ou(m,h,p),u:a/5,v:o}};for(let e=0;e<5;e++)for(let t=0;t<r.length-1;t++)n.tri(a(t,e),a(t,e+1),a(t+1,e)),n.tri(a(t,e+1),a(t+1,e+1),a(t+1,e));return n.build()})}var bu=(e,t,n)=>{let r=e.model[t];return typeof r==`number`?r:n},xu=(e,t,n)=>{let r=e.model[t];return typeof r==`string`?r:n};function Su(e){let t=(e,t,n=0,r={})=>Object.assign(new z({color:e,roughness:t,metalness:n}),r),n=(e,n)=>{let r=Object.assign(t(16777215,.4),{emissive:new V(e),emissiveIntensity:n});return r.userData.lightOn=n,r},r=(e,t,n=.08,r=.3)=>new ce({color:e,roughness:n,metalness:0,transparent:!0,opacity:t,envMapIntensity:r,specularIntensity:.5,side:2,depthWrite:!1}),i=new V(e),a=Ku(),o=Ks(14211805);o.map.repeat.set(1,1);let s={steelWhite:t(15328733,.45,.08),deck:t(14276303,.5,.05),stainless:t(13619924,.38,.9),stainlessBrushed:t(12172736,.5,.9),blackTrim:t(1776928,.45,.5),interiorWhite:t(13225683,.85),wire:t(10330534,.35,.85),glass:r(5992312,.5),caseGlass:r(new V(lt.glass.caseGlass.color).getHex(),lt.glass.caseGlass.opacity),doorGlass:Object.assign(r(15332086,.16,.06,.12),{specularIntensity:.25}),lidGlass:Object.assign(r(15660279,.12,.05,.1),{specularIntensity:.3}),lidFrost:Object.assign(r(15922936,.55,.45,.1),{specularIntensity:.1}),clearPlastic:r(16054522,.5,.06,.25),acrylicGreen:r(6279306,.55,.1,.2),shrink:r(new V(lt.glass.shrink.color).getHex(),lt.glass.shrink.opacity,.12,.35),stripCurtain:r(14674156,.55,.2,.2),bag:t(16053492,.75,0,{side:2}),wood:t(12753515,.6,0,{map:a}),woodDark:t(8017462,.65,0,{map:a}),palletWood:t(14271386,.85,0,{map:a}),kraft:t(13214315,.9),paper:t(16250350,.9,0,{side:2}),rubber:t(2763822,.9),ledCool:n(14477567,2.4),ledWarm:n(16773852,2),ledMeat:n(16766152,2.4),ledWhite:n(16777215,2.8),brand:t(i.getHex(),.6),brandLight:Object.assign(t(i.getHex(),.5),{emissive:i.clone(),emissiveIntensity:.5}),rackBlue:t(2051994,.5,.3),rackOrange:t(14706203,.5,.3),safetyYellow:t(15906565,.6),panelWhite:t(15855851,.7),caseWhite:t(15330284,.6),caseBlack:t(1842721,.55,.3),caseInterior:t(2764081,.85),caseBackLit:Object.assign(t(14278104,.7),{emissive:new V(16773596),emissiveIntensity:.32,userData:{lightOn:.32}}),deckWhite:t(15264742,.6),laminate:t(15328732,.45),laminateDark:t(3816253,.5),panelGrey:t(4869200,.55),counterTop:t(15131352,.35),bronze:t(5913122,.35,.6),greenLiner:t(2054714,.9),galvanized:t(12172480,.45,.8),honeycomb:t(3816769,.6,.4,{map:Xu()}),wireMesh:o,ice:t(15660794,.45,0,{emissive:new V(lt.ice.emissive),emissiveIntensity:lt.ice.lift}),mirror:t(12174024,.08,1),screen:Object.assign(t(1119256,.3),{emissive:new V(7317724),emissiveIntensity:.6}),tag:qu(t(16777215,.6,0,{map:Yu(`#fffdf6`,`#2d5a3a`)})),tagSale:qu(t(16777215,.6,0,{map:Yu(`#ffd31a`,`#c8202a`)})),stock:new z({color:16777215,roughness:.6,vertexColors:!0,map:el()}),stockFill:il(),produce:new z({color:16777215,roughness:.6,vertexColors:!0,map:tu(),alphaTest:zl.atlas.alphaTest}),food:new z({color:16777215,roughness:.75,vertexColors:!0,map:tu(),alphaTest:zl.atlas.alphaTest})};return st(s),s}function Cu(e){let t=[];for(let n of Object.values(e))n instanceof z&&typeof n.userData.lightOn==`number`&&t.push([n,n.userData.lightOn]);return t}var wu=new WeakMap;function Tu(e){let t=wu.get(e);return t||(t=new Map,wu.set(e,t)),t}function Eu(e,t,n,r,i){let a=`sign|${t}|${n.toFixed(2)}|${r.toFixed(2)}|${i.bg}|${i.fg}|${i.style??``}|${i.glow??.4}|${i.font??``}|${i.sub??``}`,o=Tu(e),s=o.get(a);if(!s){let e=Ms(t,n,r,i);s=new z({map:e,emissive:new V(16777215),emissiveMap:e,emissiveIntensity:i.glow??.4,roughness:.6}),o.set(a,s)}return s}function Du(e,t,n,r,i){let a=`case|${t}|${n}|${r}|${i}`,o=Tu(e),s=o.get(a);return s||(s=new z({map:Ws(t,n,r,i),roughness:.85}),o.set(a,s)),s}function Ou(e,t,n){let r=Tu(e),i=r.get(t);return i||(i=n(),r.set(t,i)),i}function ku(e,t,n=.6,r=0){let i=`flat|${t}|${n}|${r}`,a=Tu(e),o=a.get(i);return o||(o=new z({color:t,roughness:n,metalness:r}),a.set(i,o)),o}function Au(e,t,n,r,i,a,o,s,c=0){let l=new H(new Oe(t,n,r),i);return l.position.set(a,o,s),l.rotation.x=c,e.add(l),l}function ju(e,t,n,r,i,a,o,s,c=.02,l=2){let u=new H(new at(t,n,r,l,Math.min(c,Math.min(t,n,r)/2.01)),i);return u.position.set(a,o,s),e.add(u),u}function Mu(e,t,n,r,i,a,o,s=12,c=t){let l=new H(new re(c,t,n,s,1),r);return l.position.set(i,a,o),e.add(l),l}function Nu(e,t,n,r,i,a,o,s=10){let c=Mu(e,t,n,r,i,a,o,s);return c.rotation.z=Math.PI/2,c}function Pu(e,t,n,r,i,a,o,s=10){let c=Mu(e,t,n,r,i,a,o,s);return c.rotation.x=Math.PI/2,c}function Fu(e,t,n,r,i,a,o,s=0,c=0){let l=new H(new G(t,n),r);return l.position.set(i,a,o),l.rotation.set(s,c,0),e.add(l),l}function Iu(e,t,n,r,i,a,o,s,c,l=0,u=0){return Fu(e,r,i,Eu(t,n,r,i,a),o,s,c,u,l)}function Lu(e,t,n,r,i,a,o,s,c=0,l=0){let u=new G(t,n),d=u.getAttribute(`uv`);for(let e=0;e<d.count;e++)d.setXY(e,d.getX(e)*t/i,d.getY(e)*n/i);let f=new H(u,r);return f.position.set(a,o,s),f.rotation.set(c,l,0),e.add(f),f}var Ru={grocery:[12597547,15105570,15844367,3049153,2600544,9323693,15528177,13849600,1482885,8359053,11549230,2056589],hbc:[6139362,16103345,16777215,10840509,4770224,2388387,16303217],gm:[3426654,15158332,15965202,9807270,2899536,1752220],frozen:[3049153,8765929,16777215,12597547,1789810,16044095,5544391],dairy:[16777215,16251385,6139362,16044095,2651302,14015451,15158332],meat:[11549230,12597547,15118506,11088422,16103345,9579297],produce:[2600544,5422720,12597547,15965202,16044095,8207512,2267476,15105570],deli:[16108455,15046758,16377759,14448179,16640976,12208640],bakery:[13145436,10514495,14727288,9067051,15784360,12157514],floral:[15160448,16044095,16777215,11500229,15495267,5822093],front_end:[12597547,15844367,3049153,7091331,2600544,15105570],beer_wine:[8070172,16044095,1779249,13937677,6561302],backroom:[13214315,12555874,13807740,11569492]},zu=e=>Ru[e]??Ru.grocery,Bu=new Map;function Vu(e=0){let t=Bu.get(e);if(!t){t=new m(1,e),t.index&&(t=t.toNonIndexed());let n=t.getAttribute(`position`),r=new Float32Array(n.count*3),i=new N;for(let e=0;e<n.count;e++)i.fromBufferAttribute(n,e).normalize(),r[e*3]=i.x,r[e*3+1]=i.y,r[e*3+2]=i.z;t.setAttribute(`normal`,new x(r,3)),t.deleteAttribute(`uv`),Bu.set(e,t)}return t}var Hu=new Map;function Uu(e,t){let n=`${e}|${t}`,r=Hu.get(n);return r||(r=new re(1,1,1,e,1,t).toNonIndexed(),r.deleteAttribute(`uv`),Hu.set(n,r)),r}function Wu(e,t){let n=Math.imul(e^2654435769,2246822507)^Math.imul(t+1,3266489909);return n^=n>>>16,n=Math.imul(n,2146121005),n^=n>>>15,n=Math.imul(n,2221713035),n^=n>>>16,(n>>>0)/4294967296}var Gu=class{palette;fill;parts=[];rng;mtx=new I;q=new W;e=new n;fillSeed;constructor(e,t,n=!1){this.palette=t,this.fill=n,this.rng=new nt(e>>>0),this.fillSeed=e>>>0}front=1;get count(){return this.parts.length}colorize(e,t,n=.2){let r=new V(t),i=e.getAttribute(`position`).count,a=new Float32Array(i*3),o=1-n*.75+this.rng.nextDouble()*n;for(let e=0;e<i;e++)a[e*3]=r.r*o,a[e*3+1]=r.g*o,a[e*3+2]=r.b*o;e.setAttribute(`color`,new x(a,3))}block(e,t,n,r,i,a,o,s=0,c=0){if(e<=.002||t<=.002||n<=.001)return;let l=new Oe(e,t,n).toNonIndexed();l.deleteAttribute(`uv`),s||c?(l.translate(0,t/2,0),l.applyMatrix4(this.mtx.makeRotationFromEuler(this.e.set(s,c,0))),l.translate(r,i,a)):l.translate(r,i+t/2,a),this.colorize(l,o??this.pick()),this.fill&&al(l,r,i,a+this.front*n/2,Wu(this.fillSeed,this.parts.length)),this.parts.push(l)}piece(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=.2){let f=e.clone();this.q.setFromEuler(this.e.set(l,c,u)),f.applyMatrix4(this.mtx.compose(new N(t,n,r),this.q,new N(i,a,o))),this.colorize(f,s,d),this.parts.push(f)}shaped(e,t,n,r,i,a,o,s,c,l=0,u=0,d=0,f=.1){let p=this.e.order;this.q.setFromEuler(this.e.set(u,l,d,`XYZ`)),this.e.order=p,this.shapedQ(e,t,new N(n,r,i),this.q,new N(a,o,s),c,f)}shapedQ(e,t,n,r,i,a,o=.1){let s=e.clone();s.applyMatrix4(this.mtx.compose(n,r,i));let c=s.getAttribute(`uv`);if(c)for(let e=0;e<c.count;e++)c.setXY(e,t.u+c.getX(e)*t.w,t.v+c.getY(e)*t.h);this.colorize(s,a,o),this.parts.push(s)}priceCard(e,t,n,r,i,a,o=-.2,s=0,c=1776928){let l=this.e.order,u=t+Math.sin(s)*Math.sin(o)*(a/2),d=n+a/2*Math.cos(o),f=r+Math.cos(s)*Math.sin(o)*(a/2),p=new Oe(i+.006,a+.006,.003).toNonIndexed();p.deleteAttribute(`uv`),p.applyMatrix4(this.mtx.compose(new N(u,d,f),this.q.setFromEuler(this.e.set(o,s,0,`YXZ`)),new N(1,1,1))),this.colorizeFlat(p,c),this.parts.push(p);let m=vu().clone();m.applyMatrix4(this.mtx.compose(new N(u+Math.sin(s)*.0022*Math.cos(o),d-Math.sin(o)*.0022,f+Math.cos(s)*.0022*Math.cos(o)),this.q,new N(i,a,1)));let h=m.getAttribute(`uv`);for(let t=0;t<h.count;t++)e?h.setXY(t,e.u+h.getX(t)*e.w,e.v+h.getY(t)*e.h):h.setXY(t,0,0);this.colorizeFlat(m,16777215),this.parts.push(m),this.e.order=l}colorizeFlat(e,t){let n=new V(t),r=e.getAttribute(`position`).count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i[e*3]=n.r,i[e*3+1]=n.g,i[e*3+2]=n.b;e.setAttribute(`color`,new x(i,3))}blob(e,t,n,r,i,a,o,s=0,c=0,l=0){this.piece(Vu(l),e,t,n,r,i,a,o,s,c)}cylinder(e,t,n,r,i,a,o=0,s=0,c=0,l=8,u=r){let d=u===r?Uu(l,!1):(()=>{let e=new re(u/r,1,1,l,1).toNonIndexed();return e.deleteAttribute(`uv`),e})();this.piece(d,e,t,n,r,i,r,a,s,o,c)}raw={pos:[],nor:[],col:[],uv:[]};nmat=new B;v3=new N;ca=new V;cb=new V;cc=new V;cl=new V;cs=new V;packs=0;printedPacks=0;blockNo=0;pack(e,t,n,r,i,a,o,s={}){let c=s.lite?Ac(Rc(e)):Mc(e),l=c.getAttribute(`position`),u=c.getAttribute(`normal`),d=c.getAttribute(`uv`),f=c.getAttribute(`aPart`);this.q.setFromEuler(this.e.set(s.rx??0,s.yaw??0,0,`YXZ`)),this.mtx.compose(this.v3.set(t,n,r),this.q,new N(i,a,o)),this.nmat.getNormalMatrix(this.mtx);let p=s.vary??.12,m=1-p*.75+this.rng.nextDouble()*p,h=s.a??this.pick();this.ca.set(h).multiplyScalar(m),this.cb.set(s.b??15921126).multiplyScalar(m),this.cc.set(s.c??16052972).multiplyScalar(m),this.cl.set(s.label??h).multiplyScalar(m);let g=this.raw,_=this.v3,v=[];for(let e=0;e<l.count;e++){_.fromBufferAttribute(l,e).applyMatrix4(this.mtx),g.pos.push(_.x,_.y,_.z);let t=_.x,n=_.y,r=_.z;_.fromBufferAttribute(u,e).applyMatrix3(this.nmat).normalize(),g.nor.push(_.x,_.y,_.z);let i=f.getW(e)%8;if(i===Ys.label&&s.printed&&(u.getZ(e)>-.3||u.getY(e)>.5))g.col.push(m,m,m),g.uv.push(s.printed.u+d.getX(e)*s.printed.w,s.printed.v+(1-d.getY(e))*s.printed.h);else if(g.uv.push(0,0),i===Ys.label)g.col.push(this.cl.r,this.cl.g,this.cl.b),s.print&&(u.getZ(e)>-.3||u.getY(e)>.5)&&v.push(t,n,r,_.x,_.y,_.z,d.getX(e),d.getY(e));else{let t=i===Ys.solid?this.cs.setRGB(f.getX(e),f.getY(e),f.getZ(e),D).multiplyScalar(m):i===Ys.body?this.ca:i===Ys.contents?this.cb:this.cc,n=i===Ys.solid?1:f.getX(e)**2.2;g.col.push(t.r*n,t.g*n,t.b*n)}}if(this.packs++,s.printed&&this.printedPacks++,!v.length)return;let y=.2126*this.cl.r+.7152*this.cl.g+.0722*this.cl.b,b=this.cs.set(16118506).multiplyScalar(m).clone(),x=new V(2040358),S=(s.label!==void 0&&s.label!==h?this.ca:s.c===void 0?this.ca.clone().multiplyScalar(.45):this.cc).clone(),C=y>.45,w=C?x:b,T=C?S:b,E=C?b:S,O=this.cl.clone().lerp(C?x:b,C?.1:.82),k=s.b===void 0?S.clone().lerp(this.cl,.35):this.cb.clone(),A=s.c===void 0?S.clone().lerp(b,.4):this.cc.clone(),j=.0012,M=.0022,P=(h>>>3^h>>>11^(s.label??0)>>>5)%3;P===0?(this.decal(v,.06,.68,.94,.9,T,j),this.decal(v,.16,.75,.78,.84,E,M),this.decal(v,.12,.28,.88,.62,O,j),this.decal(v,.3,.33,.7,.57,k,M),this.decal(v,0,.1,1,.18,A,j)):P===1?(this.decal(v,.1,.56,.9,.9,O,j),this.decal(v,.26,.61,.74,.85,k,M),this.decal(v,0,.34,1,.52,T,j),this.decal(v,.14,.39,.86,.47,E,M),this.decal(v,.14,.14,.62,.22,w,j)):(this.decal(v,.06,.1,.36,.9,T,j),this.decal(v,.13,.2,.29,.8,E,M),this.decal(v,.44,.42,.94,.9,O,j),this.decal(v,.54,.5,.84,.82,k,M),this.decal(v,.44,.18,.9,.28,A,j))}decal(e,t,n,r,i,a,o){let s=this.raw;for(let c=0;c<e.length;c+=24){let l=e[c+6],u=e[c+14],d=e[c+22],f=e[c+7],p=e[c+15],m=e[c+23];if(Math.max(l,u,d)<=t||Math.min(l,u,d)>=r||Math.max(f,p,m)<=n||Math.min(f,p,m)>=i)continue;let h=[e.slice(c,c+8),e.slice(c+8,c+16),e.slice(c+16,c+24)];for(let[e,a,o]of[[6,t,!0],[6,r,!1],[7,n,!0],[7,i,!1]]){let t=[];for(let n=0;n<h.length;n++){let r=h[n],i=h[(n+1)%h.length],s=o?r[e]>=a:r[e]<=a,c=o?i[e]>=a:i[e]<=a;if(s&&t.push(r),s!==c){let n=(a-r[e])/(i[e]-r[e]);t.push(r.map((e,t)=>e+(i[t]-e)*n))}}if(h=t,h.length<3)break}for(let e=1;e+1<h.length;e++)for(let t of[h[0],h[e],h[e+1]])s.pos.push(t[0]+t[3]*o,t[1]+t[4]*o,t[2]+t[5]*o),s.nor.push(t[3],t[4],t[5]),s.col.push(a.r,a.g,a.b),s.uv.push(0,0)}}pick(){return this.palette[this.rng.nextInt(this.palette.length)]}shelf(e,t,n,r,i,a,o=.92,s=1){this.front=s;let c=e;for(;c<t-.06;){let e=Math.min(t-c,.12+this.rng.nextDouble()*.28),s=Math.max(.05,r*(.55+this.rng.nextDouble()*.4));this.block(e-.012,s,i*o,c+e/2,n,a),c+=e}}caseShelf(e,t,n,r,i,a,o,s){let c=this.rng,l=o+a/2,u=Bc(e).filter(e=>e.h<=i-.008&&(!e.base||s===0));if(!u.length)return;let d=e=>Math.max(1,Math.min(e.stack,Math.floor((i-.01)/(e.h+.004)))),f=u.map(e=>e.weight*Math.min(1,e.h*d(e)/i)**1.5),p=f.reduce((e,t)=>e+t,0),m=(e,t)=>e.length?parseInt(e[c.nextInt(e.length)].slice(1),16):t,h=t,g=0;for(;h<n-.05&&g<8;){let e=c.nextDouble()*p,t=0;for(;t<u.length-1&&(e-=f[t])>0;)t++;let i=u[t];if(h+i.w>n){g++;continue}let o=i.body.length?m(i.body,0):this.pick(),s=m(i.contents,15921126),_=m(i.caps,16052972),v=Math.max(2,Math.min(3+c.nextInt(5),Math.floor(.75/i.w))),y=Math.max(1,Math.floor((a-.02)/(i.d+.008))),b=d(i),x=i.family.startsWith(`bag_`)?-.1:0,S=i.family.startsWith(`tray_`)||i.family===`clamshell`||i.family===`box_bakery`?16118506:void 0,C=S===void 0&&i.category?tl(i.category,i.family,i.w,i.h,i.d,Math.imul((this.fillSeed+1)*2654435761+this.blockNo++*40503,2246822519)>>>0):null;C&&!i.body.length&&(o=C.body);for(let e=0;e<v&&h+i.w<=n;e++){for(let e=0;e<y;e++)for(let t=0;t<b;t++)this.pack(i.family,h+i.w/2,r+t*(i.h+.004),l-i.d/2-.01-e*(i.d+.008),i.w,i.h,i.d,{a:o,b:s,c:_,label:S,rx:x,print:e===0&&!C,printed:e===0&&C?C.uv:void 0,lite:e>0});h+=i.w+.006}h+=.012}}looseLayer(e,t,n,r,i,a,o,s=.92,c=1){let l=Math.max(1,Math.floor(n/(a*1.9))),u=Math.max(1,Math.floor(r/(a*1.9)));for(let d=0;d<c;d++)for(let c=0;c<l;c++)for(let f=0;f<u;f++){if(d>0&&(c===0||f===0||c===l-1||f===u-1||this.rng.chance(.3)))continue;let p=e+a+(c+(d?.5:0))*(n-2*a)/Math.max(1,l-1)+(this.rng.nextDouble()-.5)*a*.4,m=t+a+(f+(d?.5:0))*(r-2*a)/Math.max(1,u-1)+(this.rng.nextDouble()-.5)*a*.4;if(p>e+n-a*.6||m>t+r-a*.6)continue;let h=a*(.9+this.rng.nextDouble()*.2);this.blob(p,i+a*s+d*a*1.5,m,h,h*s,h,o[this.rng.nextInt(o.length)],this.rng.nextDouble()*6.28)}}build(){if(this.raw.pos.length){let e=new ie;for(e.setAttribute(`position`,new x(this.raw.pos,3)),e.setAttribute(`normal`,new x(this.raw.nor,3)),e.setAttribute(`color`,new x(this.raw.col,3));this.raw.uv.length<this.raw.pos.length/3*2;)this.raw.uv.push(0,0);e.setAttribute(`uv`,new x(this.raw.uv,2)),this.fill&&al(e,0,0,0,0),this.parts.push(e),this.raw.pos.length=this.raw.nor.length=this.raw.col.length=this.raw.uv.length=0}if(!this.parts.length)return null;for(let e of this.parts)e.getAttribute(`uv`)||e.setAttribute(`uv`,new x(new Float32Array(e.getAttribute(`position`).count*2),2));let e=rt(this.parts,!1);for(let e of this.parts)e.dispose();return this.parts.length=0,e}addTo(e,t,n=`Stock`){let r=this.build();if(!r)return;let i=new H(r,t);i.name=n,e.add(i)}};function Ku(){let e=document.createElement(`canvas`);e.width=256,e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#d8d0c4`,t.fillRect(0,0,256,64);let n=7,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);for(let e=0;e<46;e++){t.strokeStyle=e%3?`rgba(80,55,30,0.18)`:`rgba(255,255,255,0.16)`,t.lineWidth=.6+r()*1.6,t.beginPath();let n=r()*64;t.moveTo(0,n),t.bezierCurveTo(80,n+(r()-.5)*6,170,n+(r()-.5)*6,256,n+(r()-.5)*4),t.stroke()}let i=new ze(e);return i.colorSpace=D,i.wrapS=i.wrapT=ge,i.anisotropy=4,i}function qu(e){return e.side=2,e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,q.map_fragment.replace(`vMapUv`,`vec2( gl_FrontFacing ? vMapUv.x : 1.0 - vMapUv.x, vMapUv.y )`))},e}function Ju(e){return Yu(`#fffdf6`,e)}function Yu(e,t){let n=document.createElement(`canvas`);n.width=128,n.height=64,po(n.getContext(`2d`),128,64,e,t);let r=new ze(n);return r.colorSpace=D,r.anisotropy=4,r}function Xu(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#9aa0a6`,t.fillRect(0,0,128,128),t.fillStyle=`#1c1e21`;let n=7*Math.sqrt(3);for(let e=-1;e<128/n+1;e++)for(let r=-1;r<13.19047619047619;r++){let i=r*7*1.5,a=e*n+(r%2?n/2:0);t.beginPath();for(let e=0;e<6;e++){let n=e/6*Math.PI*2,r=i+Math.cos(n)*5.8,o=a+Math.sin(n)*5.8;e?t.lineTo(r,o):t.moveTo(r,o)}t.closePath(),t.fill()}let r=new ze(e);return r.colorSpace=D,r.wrapS=r.wrapT=ge,r.anisotropy=4,r}var Zu={_comment:"Quality tiers of the web renderer (VISUAL_DIRECTION §5.7 and §11; read by web/src/game/lighting/quality.ts, renderer.ts, sky.ts, skyEnvironment.ts, lightingRig.ts and materials.ts). The tier is resolved once at startup: the URL parameter (?q=high) wins, then the stored setting (localStorage key), then `default`. Golden shots are taken at `shots`. Other code asks `quality.tier` or `quality.settings`. weak: a graphics card whose name matches starts at weak.tier unless the player chose a preset (software = the browser draws without a graphics card, and the title screen says so). adaptive (game/lighting/governor.ts; a card built into the main chip, sharedCards, starts at step sharedStart): when frames take longer than slowMs over windowSeconds the picture steps down the list (share of the pixels each way, ambient occlusion, how rarely the shadow map is redrawn), and back up after raiseAfterSeconds under fastMs, at most maxRaises times. frame: sliceMs = the part of a frame that rebuilding the shelves after a change may take; shadeEveryMs = how often the shade under people and carts is painted; dressAfterMs = how long after the last change the signs are hung again. Per tier: pixelRatioCap (device pixel ratio cap); ao (N8AO: enabled, half resolution, samples per pixel, denoise samples and radius in pixels); shadows (sun shadow map size, and how often the map is redrawn when nothing asked for it: every N frames with the camera on the lot or inside the store; a sun or camera move redraws at once); bloom (enabled and the number of blur levels); smaa (off, low, medium, high, ultra); dof (depth of field in follow and photo modes); reflections (env = environment reflection with roughness variation on the polished floor; planar = a mirrored render of the sales floor blended over it, which draws the store twice); clouds (0 = clear gradient sky, 1 = one cloud layer, 2 = two layers with lit edges); stars (night sky stars); environment (the sky reflection map: cube size, the least real seconds between rebuilds, and the sun elevation step in degrees that asks for one); surfaceDetail (world-space micro surface on fixture metals and paint; the shell's own normal and roughness maps stay on at every tier); spill (the storefront's light on the sidewalk at night); grounding (the grounding pass, VISUAL_DIRECTION §5.10 and Data/UI/grounding.json: enabled = the baked contact, aisle shade and light map, daylight at the glass and the outage look, two texture reads a pixel; reflectionSteps = ray steps of the floor and wet-lot reflections, 0 = none; reflectionTaps = blur taps of a reflection; weatherFx = heat shimmer and wet-lot reflections); lights (rows = how many area lights stand for the ceiling rows: each one is worked out for every pixel of every lit surface and written into every shader, so 18 of them kept the game from opening on 2026-12-25; lot = parking-lot lamps that light the ground; both are on all day at intensity 0 when unlit, because a change in the number of lights rebuilds every shader); snowfall (the share of weather_look.json's flakes drawn, and whether the near layer of large flakes is on). grounding.keySteps: how many steps the grounding pass marches toward the store's key light for its soft shadow (VISUAL_DIRECTION §6.4v); it rises with the tier and is never 0, because on low (no ambient occlusion, no bloom) the key shadow and the shade under people are what hold the frame together.",default:`medium`,weak:{tier:`low`,match:`swiftshader|llvmpipe|softpipe|basic render|software|intel.*(hd|uhd) graphics|mali|adreno \\(tm\\) [2-6]|powervr`,software:`swiftshader|llvmpipe|softpipe|basic render|software`,note:`Your browser is drawing without your graphics card, so the game will be slow. Turn on graphics acceleration in the browser's settings (System), then restart the browser.`},frame:{sliceMs:5,shadeEveryMs:33,dressAfterMs:500},adaptive:{sharedCards:`intel|adreno|iris|radeon\\(tm\\)( [0-9]+m)? graphics`,sharedStart:1,slowMs:21,fastMs:17.5,windowSeconds:1.5,settleSeconds:1,raiseAfterSeconds:25,maxRaises:2,steps:[{pixels:1,ao:!0,shadowEvery:1},{pixels:.85,ao:!0,shadowEvery:2},{pixels:.75,ao:!1,shadowEvery:3},{pixels:.6,ao:!1,shadowEvery:5},{pixels:.5,ao:!1,shadowEvery:8}]},shots:`high`,urlParam:`q`,storageKey:`shelflife.quality`,order:[`low`,`medium`,`high`,`ultra`],tiers:{low:{label:`Low`,lights:{rows:1,lot:2},pixelRatioCap:1,ao:{enabled:!1,halfRes:!0,samples:8,denoiseSamples:4,denoiseRadius:8},shadows:{enabled:!0,mapSize:1024,exteriorEveryFrames:4,interiorEveryFrames:20},bloom:{enabled:!1,levels:4},smaa:`low`,dof:!1,reflections:`env`,clouds:0,stars:!1,environment:{size:64,minSeconds:10,stepDeg:10},surfaceDetail:!1,spill:!1,grounding:{enabled:!0,reflectionSteps:0,reflectionTaps:1,weatherFx:!1,keySteps:3,shaftSteps:0},snowfall:{share:.5,near:!1}},medium:{label:`Medium`,lights:{rows:1,lot:4},pixelRatioCap:1.5,ao:{enabled:!0,halfRes:!0,samples:8,denoiseSamples:4,denoiseRadius:10},shadows:{enabled:!0,mapSize:2048,exteriorEveryFrames:2,interiorEveryFrames:12},bloom:{enabled:!0,levels:5},smaa:`medium`,dof:!0,reflections:`env`,clouds:1,stars:!0,environment:{size:128,minSeconds:6,stepDeg:6},surfaceDetail:!0,spill:!0,grounding:{enabled:!0,reflectionSteps:14,reflectionTaps:3,weatherFx:!0,keySteps:5,shaftSteps:8},snowfall:{share:1,near:!0}},high:{label:`High`,lights:{rows:1,lot:6},pixelRatioCap:2,ao:{enabled:!0,halfRes:!0,samples:16,denoiseSamples:8,denoiseRadius:12},shadows:{enabled:!0,mapSize:4096,exteriorEveryFrames:1,interiorEveryFrames:6},bloom:{enabled:!0,levels:7},smaa:`high`,dof:!0,reflections:`env`,clouds:2,stars:!0,environment:{size:256,minSeconds:4,stepDeg:4},surfaceDetail:!0,spill:!0,grounding:{enabled:!0,reflectionSteps:22,reflectionTaps:5,weatherFx:!0,keySteps:7,shaftSteps:14},snowfall:{share:1.6,near:!0}},ultra:{label:`Ultra`,lights:{rows:3,lot:8},pixelRatioCap:2,ao:{enabled:!0,halfRes:!1,samples:16,denoiseSamples:8,denoiseRadius:12},shadows:{enabled:!0,mapSize:4096,exteriorEveryFrames:1,interiorEveryFrames:2},bloom:{enabled:!0,levels:8},smaa:`ultra`,dof:!0,reflections:`planar`,clouds:2,stars:!0,environment:{size:256,minSeconds:2,stepDeg:3},surfaceDetail:!0,spill:!0,grounding:{enabled:!0,reflectionSteps:30,reflectionTaps:7,weatherFx:!0,keySteps:9,shaftSteps:20},snowfall:{share:2,near:!0}}}},Qu=(e,t)=>!!t&&e.order.includes(t)&&t in e.tiers;function $u(e,t,n){let r=null;if(t)for(let n of t.replace(/^\?/,``).split(`&`)){let[t,i=``]=n.split(`=`);t===e.urlParam&&(r=decodeURIComponent(i).toLowerCase())}if(Qu(e,r))return r;let i=n?.toLowerCase();return Qu(e,i)?i:Qu(e,e.default)?e.default:e.order[0]}var ed=null;function td(){if(ed!==null)return ed;ed=``;try{let e=typeof document>`u`?null:document.createElement(`canvas`).getContext(`webgl2`);if(!e)return ed;let t=e.getExtension(`WEBGL_debug_renderer_info`);ed=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)??``),e.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}return ed}function nd(e,t){return t&&new RegExp(e.weak.match,`i`).test(t)?e.weak.tier:e.default}function rd(e=td()){return e&&new RegExp(Zu.adaptive.sharedCards,`i`).test(e)?Zu.adaptive.sharedStart:0}function id(e=td()){return!!e&&new RegExp(Zu.weak.software,`i`).test(e)}var ad=null,od=()=>{try{return typeof localStorage<`u`?localStorage.getItem(Zu.storageKey):null}catch{return null}},sd=()=>typeof location<`u`?location.search:null,cd={get tier(){return ad??=$u({...Zu,default:nd(Zu,td())},sd(),od()),ad},get settings(){return Qe(Zu.tiers[this.tier])},get tiers(){return Zu.order.map(e=>({id:e,label:Zu.tiers[e].label}))},set(e){try{typeof localStorage<`u`&&localStorage.setItem(Zu.storageKey,e)}catch{}},override(e){ad=e}},ld=new Map;function ud(e,t){let n=`${e}|${t}`,r=ld.get(n);if(r)return r;let i=document.createElement(`canvas`);i.width=128,i.height=256;let a=i.getContext(`2d`);a.clearRect(0,0,128,256);let o=new V(t),s=o.clone().lerp(new V(`#ffffff`),.35),c=o.clone().multiplyScalar(.62),l=a.createLinearGradient(0,256,0,0);if(l.addColorStop(0,`#${c.getHexString()}`),l.addColorStop(.45,`#${o.getHexString()}`),l.addColorStop(1,`#${s.getHexString()}`),a.fillStyle=l,a.beginPath(),e===`round`)a.moveTo(64,250),a.bezierCurveTo(0,230,0,60,64,8),a.bezierCurveTo(128,60,128,230,64,250);else if(e===`pointed`)a.moveTo(64,252),a.bezierCurveTo(4,220,10,90,64,4),a.bezierCurveTo(118,90,124,220,64,252);else if(e===`narrow`)a.moveTo(64,252),a.bezierCurveTo(30,220,34,80,64,4),a.bezierCurveTo(94,80,98,220,64,252);else if(e===`heart`)a.moveTo(64,250),a.bezierCurveTo(0,200,0,80,40,40),a.bezierCurveTo(52,28,60,30,64,44),a.bezierCurveTo(68,30,76,28,88,40),a.bezierCurveTo(128,80,128,200,64,250);else{a.moveTo(64,252),a.bezierCurveTo(6,230,0,120,20,60);for(let e=0;e<6;e++){let t=e/6;a.quadraticCurveTo(20+t*88+4,10+e%2*22,20+(t+1/6)*88,20)}a.bezierCurveTo(128,120,122,230,64,252)}a.closePath(),a.fill(),a.globalCompositeOperation=`source-atop`,a.strokeStyle=`rgba(${Math.round(c.r*255)},${Math.round(c.g*255)},${Math.round(c.b*255)},0.35)`,a.lineWidth=1.5;for(let e=-3;e<=3;e++)a.beginPath(),a.moveTo(64,250),a.quadraticCurveTo(64+e*14,150,64+e*16,30),a.stroke();a.globalCompositeOperation=`source-over`;let u=new ze(i);return u.colorSpace=D,u.anisotropy=8,ld.set(n,u),u}function dd(e=`#2f7a3a`){let t=`leaf|${e}`,n=ld.get(t);if(n)return n;let r=document.createElement(`canvas`);r.width=128,r.height=256;let i=r.getContext(`2d`),a=new V(e),o=i.createLinearGradient(0,0,128,0);o.addColorStop(0,`#${a.clone().multiplyScalar(.8).getHexString()}`),o.addColorStop(.5,`#${a.getHexString()}`),o.addColorStop(1,`#${a.clone().lerp(new V(`#cde88a`),.25).getHexString()}`),i.fillStyle=o,i.beginPath(),i.moveTo(64,254),i.bezierCurveTo(-10,180,10,40,64,2),i.bezierCurveTo(118,40,138,180,64,254),i.closePath(),i.fill(),i.globalCompositeOperation=`source-atop`,i.strokeStyle=`rgba(20,60,20,0.45)`,i.lineWidth=2,i.beginPath(),i.moveTo(64,250),i.lineTo(64,10),i.stroke(),i.lineWidth=1;for(let e=1;e<7;e++)i.beginPath(),i.moveTo(64,30+e*30),i.lineTo(16,10+e*30),i.moveTo(64,30+e*30),i.lineTo(112,10+e*30),i.stroke();i.globalCompositeOperation=`source-over`;let s=new ze(r);return s.colorSpace=D,s.anisotropy=8,ld.set(t,s),s}var fd=new Map,pd=e=>{let t=fd.get(e);return t||(t=new z({map:e,alphaTest:.5,side:2,roughness:.85}),fd.set(e,t)),t},md={rose:{shape:`round`,size:.08,rings:[{n:9,len:1,w:.7,tilt:.95},{n:7,len:.85,w:.65,tilt:1.25,lift:.12},{n:5,len:.65,w:.55,tilt:1.5,lift:.22},{n:4,len:.45,w:.45,tilt:1.62,lift:.32}]},daisy:{shape:`narrow`,size:.07,rings:[{n:16,len:1,w:.26,tilt:.2},{n:12,len:.9,w:.24,tilt:.35,lift:.04}],center:{r:.3,color:`#f2c200`}},gerbera:{shape:`narrow`,size:.1,rings:[{n:20,len:1,w:.22,tilt:.15},{n:20,len:.8,w:.2,tilt:.3,lift:.04},{n:16,len:.45,w:.16,tilt:.6,lift:.08}],center:{r:.22,color:`#3a2410`}},tulip:{shape:`pointed`,size:.07,rings:[{n:6,len:1,w:.75,tilt:1.3},{n:3,len:.9,w:.7,tilt:1.45,lift:.08}]},lily:{shape:`pointed`,size:.12,rings:[{n:6,len:1,w:.42,tilt:.55}],center:{r:.08,color:`#8a5a1a`,h:.5}},sunflower:{shape:`narrow`,size:.16,rings:[{n:22,len:1,w:.24,tilt:.1},{n:18,len:.85,w:.22,tilt:.25,lift:.03}],center:{r:.42,color:`#3a2410`}},carnation:{shape:`ruffled`,size:.065,rings:[{n:10,len:1,w:.7,tilt:.9},{n:10,len:.85,w:.65,tilt:1.15,lift:.1},{n:8,len:.65,w:.6,tilt:1.4,lift:.2}]},mum:{shape:`narrow`,size:.07,rings:[{n:14,len:1,w:.3,tilt:.5},{n:14,len:.85,w:.3,tilt:.85,lift:.08},{n:12,len:.6,w:.28,tilt:1.2,lift:.16}]},hydrangea:{shape:`round`,size:.025,rings:[{n:4,len:1,w:.9,tilt:.35}]},babys_breath:{shape:`round`,size:.008,rings:[{n:5,len:1,w:.9,tilt:.5}]},orchid:{shape:`heart`,size:.06,rings:[{n:5,len:1,w:.8,tilt:.25}],center:{r:.2,color:`#a3176b`}}};function hd(e,t,n,r=1){let i=md[e],a=[],o=new G(1,1);o.translate(0,.5,0);let s=i.size*r;for(let e of i.rings)for(let t=0;t<e.n;t++){let r=t/e.n*Math.PI*2+(e.lift??0)*7+n.nextDouble()*.2,i=o.clone();i.scale(s*e.w,s*e.len,1);let c=new I().makeRotationY(r).multiply(new I().makeTranslation(0,(e.lift??0)*s,s*.08)).multiply(new I().makeRotationX(-(Math.PI/2-e.tilt)-(n.nextDouble()-.5)*.2));i.applyMatrix4(c),a.push(i)}return{geo:rt(a),mat:pd(ud(i.shape,t))}}function gd(e,t,n,r=1){let i=new Ke,{geo:a,mat:o}=hd(e,t,n,r),s=new H(a,o);s.castShadow=!0,i.add(s);let c=md[e];if(c.center){let e=new H(new b(c.size*r*c.center.r,10,8),new z({color:new V(c.center.color),roughness:.95}));e.scale.y=c.center.h??.45,e.position.y=c.size*r*.05,i.add(e)}return i}function _d(e,t,n,r){let i=e===`hydrangea`?22:30,a=[];for(let o=0;o<i;o++){let i=n.nextDouble(),o=n.nextDouble(),s=i*Math.PI*2,c=Math.acos(1-o*.8),l=new N(Math.sin(c)*Math.cos(s),Math.cos(c),Math.sin(c)*Math.sin(s)).multiplyScalar(r),{geo:u}=hd(e,t,n,1);u.applyMatrix4(new I().makeTranslation(l.x,l.y,l.z)),a.push(u)}return rt(a)}function vd(e,t,n,r){let i=new Ke,a=e===`hydrangea`?26:40,o=[];for(let i=0;i<a;i++){let i=n.nextDouble(),a=n.nextDouble(),s=i*Math.PI*2,c=Math.acos(1-a*.8),l=new N(Math.sin(c)*Math.cos(s),Math.cos(c),Math.sin(c)*Math.sin(s)).multiplyScalar(r),{geo:u}=hd(e,t,n,1);u.applyMatrix4(new I().makeTranslation(l.x,l.y,l.z)),o.push(u)}let s=new H(rt(o),pd(ud(`round`,t)));return s.castShadow=!0,i.add(s),i}var yd=new z({color:5212725,roughness:.9}),bd=new G(.04,.09);bd.translate(0,.045,0);function xd(e,t){let r=new Ke,i=e.stems??7,a=e.height??.5,o=pd(dd()),s=[],c=[],l=new Map,u=new Map;for(let r=0;r<i;r++){let r=t.nextDouble()*Math.PI*2,i=Math.sqrt(t.nextDouble())*.05,o=a*(.85+t.nextDouble()*.3),d=Math.cos(r)*i,f=Math.sin(r)*i,p=i*1.6,m=new re(.003,.004,o,6);m.translate(0,o/2,0),m.applyMatrix4(new I().makeRotationZ(-Math.cos(r)*p).multiply(new I().makeRotationX(Math.sin(r)*p))),m.translate(d,0,f),c.push(m);for(let e=0;e<2;e++){let t=bd.clone();t.applyMatrix4(new I().makeRotationX(-.9).multiply(new I().makeRotationY(r+e*2.1))),t.translate(d+Math.cos(r)*o*.3*p,o*(.45+e*.2),f+Math.sin(r)*o*.3*p),s.push(t)}let h=new N(d+Math.cos(r)*o*p*.9,o,f+Math.sin(r)*o*p*.9),g=e.colors[Math.floor(t.nextDouble()*e.colors.length)],_=new I().makeRotationFromEuler(new n((t.nextDouble()-.5)*.5+Math.cos(r)*p*2,t.nextDouble()*6.28,(t.nextDouble()-.5)*.5)),v=new I().makeTranslation(h.x,h.y,h.z).multiply(_);if(e.species===`hydrangea`||e.species===`babys_breath`){let n=_d(e.species,g,t,e.species===`hydrangea`?.07:.06);n.applyMatrix4(v),(l.get(g)??l.set(g,[]).get(g)).push(n)}else{let{geo:n}=hd(e.species,g,t,.85+t.nextDouble()*.3);n.applyMatrix4(v),(l.get(g)??l.set(g,[]).get(g)).push(n);let r=md[e.species];if(r.center){let e=new b(r.size*r.center.r,8,6);e.scale(1,r.center.h??.45,1),e.translate(0,r.size*.05,0),e.applyMatrix4(v),(u.get(r.center.color)??u.set(r.center.color,[]).get(r.center.color)).push(e)}}}if(e.filler!==!1&&e.species!==`babys_breath`){let e=_d(`babys_breath`,`#ffffff`,t,.07);e.translate(.03,a*.8,-.03),(l.get(`#ffffff`)??l.set(`#ffffff`,[]).get(`#ffffff`)).push(e)}let d=md[e.species].shape;for(let[t,n]of l){let i=new H(rt(n),pd(ud(e.species===`hydrangea`||e.species===`babys_breath`?`round`:d,t)));i.castShadow=!0,r.add(i)}for(let[e,t]of u)r.add(new H(rt(t),new z({color:new V(e),roughness:.95})));let p=new H(rt(c),yd);p.castShadow=!0,r.add(p);let m=new H(rt(s),o);if(r.add(m),e.sleeve!==!1){let t=new H(new re(.13,.045,a*.95,14,1,!0),new ce({color:16777215,roughness:.12,transparent:!0,opacity:.22,side:2,depthWrite:!1,clearcoat:1}));t.position.y=a*.5,r.add(t);let n=new H(new re(.095,.07,.07,14,1,!0),new z({color:new V(e.sleeveBand??`#f4efe3`),roughness:.8,side:2}));n.position.y=a*.4,r.add(n);let i=new H(new f(.06,.008,6,18),new z({color:new V(e.ribbon??`#b8232a`),roughness:.5}));i.rotation.x=Math.PI/2,i.position.y=a*.32,r.add(i)}return r}function Sd(e,t,n=`#f4efe3`){let r=new Ke,i=new H(new re(.07,.055,.12,16),new z({color:new V(n),roughness:.6}));i.position.y=.06,i.castShadow=!0,r.add(i),r.add(Object.assign(new H(new re(.065,.065,.01,16),new z({color:3877402,roughness:1})),{position:new N(0,.12,0)}));let a=pd(dd(e===`succulent`?`#8fbf8a`:`#2f7a3a`));if(e===`orchid`){for(let e of[-1,1]){let t=new H(new G(.07,.2),a);t.position.set(e*.04,.16,0),t.rotation.set(-1.1,e*.5,0),r.add(t)}for(let e of[-1,1]){let n=new H(new re(.003,.004,.42,6),yd);n.position.set(e*.02,.33,0),n.rotation.z=-e*.35,r.add(n);let i=new H(new re(.003,.003,.4,6),new z({color:9080724,metalness:.6}));i.position.set(e*.03,.32,.01),i.rotation.z=-e*.3,r.add(i);for(let n=0;n<5;n++){let i=gd(`orchid`,[`#ffffff`,`#f3c6e0`,`#c2185b`,`#e8b4ff`][Math.floor(t.nextDouble()*4)],t,.9+n*.05);i.position.set(e*(.06+n*.045),.3+n*.045,.02+n%2*.03),i.rotation.set(1.2,e*.6,0),r.add(i)}}}if(e===`succulent`)for(let e=0;e<3;e++)for(let t=0;t<7+e*2;t++){let n=t/(7+e*2)*Math.PI*2+e*.3,i=new H(new G(.03+e*.012,.05+e*.02),a);i.position.set(Math.cos(n)*(.01+e*.015),.14+e*.008,Math.sin(n)*(.01+e*.015)),i.rotation.set(-.5-e*.35,-n+Math.PI/2,0),r.add(i)}if(e===`kalanchoe`){for(let e=0;e<8;e++){let e=t.nextDouble()*6.28,n=t.nextDouble()*.05,i=new H(new G(.05,.06),a);i.position.set(Math.cos(e)*n,.15,Math.sin(e)*n),i.rotation.set(-.8,e,0),r.add(i)}let e=vd(`hydrangea`,[`#e11d2b`,`#f59e0b`,`#ec4899`,`#f97316`][Math.floor(t.nextDouble()*4)],t,.05);e.position.y=.2,r.add(e)}if(e===`peace_lily`){for(let e=0;e<7;e++){let t=e/7*Math.PI*2,n=new H(new G(.08,.26),a);n.position.set(Math.cos(t)*.03,.2,Math.sin(t)*.03),n.rotation.set(-.7,-t+Math.PI/2,0),r.add(n)}for(let e=0;e<2;e++){let t=new H(new G(.05,.1),pd(ud(`pointed`,`#ffffff`)));t.position.set(.02-e*.05,.36,.02),t.rotation.set(-.3,e,0),r.add(t);let n=new H(new re(.003,.003,.24,6),yd);n.position.set(.02-e*.05,.24,.02),r.add(n)}}return r}function Cd(e,t,n){let r=new Ke,i=new H(new b(.05,10,8),new z({color:2042167,roughness:.4}));return i.position.y=.05,r.add(i),t.forEach((i,a)=>{let o=a/t.length*Math.PI*2,s=Math.cos(o)*.18,c=Math.sin(o)*.18,l=1.4+e.nextDouble()*.3,u=new H(new re(.002,.002,l,4),new z({color:13751771}));u.position.set(s/2,l/2,c/2),u.rotation.z=-s*.5,u.rotation.x=c*.5,r.add(u);let d=new H(new b(.22,18,14),new ce({color:new V(n[a%n.length]),metalness:.9,roughness:.15,clearcoat:1}));d.scale.set(1,1.1,.45),d.position.set(s,l+.1,c),d.rotation.y=o,r.add(d);let f=document.createElement(`canvas`);f.width=256,f.height=128;let p=f.getContext(`2d`);p.clearRect(0,0,256,128),p.fillStyle=`#ffffff`,p.font=`bold 44px "Liberation Sans", Arial, sans-serif`,p.textAlign=`center`,p.textBaseline=`middle`,p.fillText(i,128,64);let m=new ze(f);m.colorSpace=D;let h=new H(new G(.3,.15),new z({map:m,transparent:!0,roughness:.3}));h.position.set(s+Math.sin(o)*0,l+.1,c+.1),h.rotation.y=0,r.add(h)}),r}var wd=[`#a4764a`,`#996c42`,`#ad7f52`],Td=`#26292c`;function Ed(e,t,n,r,i=wd){e.at(t,0,n,()=>{for(let t of[-1,1]){e.bar(`gloss`,[t*.2,.01,.2],[t*.175,.44,.165],.011,Td,6),e.bar(`gloss`,[t*.2,.01,-.23],[t*.175,.45,-.165],.011,Td,6),e.bar(`gloss`,[t*.175,.45,-.165],[t*.17,.84,-.235],.011,Td,6),e.bar(`gloss`,[t*.19,.2,.183],[t*.19,.2,-.199],.007,Td,5);for(let n of[.2,-.23])e.cyl(`paint`,.016,.012,t*.2,.006,n,K.rubber,8)}e.body(`paint`,.4,.022,.4,0,.455,0,i[0],.01),e.body(`paint`,.36,.01,.05,0,.452,.198,i[1],.004,.3);for(let[t,n]of[[.6,-.193],[.7,-.211],[.8,-.229]])e.body(`paint`,.36,.062,.016,0,t,n+.014,i[(t*10|0)%3],.007,-.18)},r)}function Dd(e,t,n,r,i=!1,a=!0,o=wd[0]){e.at(t,0,n,()=>{for(let t=0;t<4;t++){let n=t*Math.PI/2+Math.PI/4,i=r*.72;e.at(0,0,0,()=>{e.prism(`gloss`,[[.02,.02],[i,.012],[i,.03],[.02,.075]],.055,0,Td),e.cyl(`paint`,.022,.014,0,.007,i-.02,K.rubber,8)},n)}e.lathe(`gloss`,[[.055,.05],[.04,.09],[.032,.14],[.032,.66],[.05,.7],[.05,.712]],0,0,0,Td,12);for(let t of[0,Math.PI/2])e.at(0,.715,0,()=>e.body(`gloss`,r*1.2,.012,.035,0,0,0,Td,.003),t);i?(e.body(`paint`,r*2,.03,r*2,0,.737,0,o,.008),e.body(`paint`,r*2+.006,.02,r*2+.006,0,.735,0,ct(o,.55),.004)):(e.cyl(`paint`,r,.03,0,.737,0,o,32),e.cyl(`paint`,r+.004,.02,0,.735,0,ct(o,.55),32)),e.at(.02,.752,-.06,()=>{e.body(`metal`,.11,.012,.07,0,.006,0,K.chrome,.004);for(let t of[-1,1])e.body(`metal`,.1,.075,.003,0,.045,t*.028,K.chrome,.001);e.box(`paint`,.1,.085,.046,0,.05,0,`#f7f4ec`);for(let t of[-1,1])e.cyl(`glass`,.016,.05,t*.08,.025,.01,`#ffffff`,10),e.cyl(`paint`,.0145,.035,t*.08,.02,.01,t<0?`#f8f8f5`:`#3b3632`,10),e.lathe(`metal`,[[.0165,.05],[.0165,.06],[.006,.07]],t*.08,0,.01,K.chrome,10)},.4),a&&(e.at(r*.45,.752,r*.32,()=>Od(e)),e.at(-r*.42,.752,r*.38,()=>{e.lathe(`gloss`,[[0,.004],[.05,.004],[.075,.016],[.072,.019],[.048,.009],[0,.009]],0,0,0,`#f4f1ea`,20),e.ball(`paint`,.03,.01,.022,0,`#c98f4a`,10,.55),e.bar(`metal`,[-.06,.02,.05],[.055,.016,.062],.003,K.chrome,4)}))})}function Od(e,t=`#a8794c`){e.lathe(`paint`,[[.028,0],[.04,.1],[.041,.1]],0,0,0,`#f7f4ec`,14),e.lathe(`paint`,[[.0325,.028],[.0385,.075]],0,0,0,t,14),e.lathe(`gloss`,[[.043,.099],[.043,.106],[.037,.108],[.036,.117],[0,.117]],0,0,0,`#26292c`,14)}function kd(e,t,n,r,i,a=0){e.at(t,n,r,()=>{let t=i.length;e.body(`gloss`,t*.1+.02,.012,.09,0,.006,0,K.charcoal,.004),i.forEach((n,r)=>{let i=(r-(t-1)/2)*.1;for(let t=0;t<2;t++)e.box(`paint`,.084,.18,.004,i,.105,0-t*.006,t?ct(n,.85):n,-.2);e.box(`paint`,.07,.03,.0045,i,.162,-.0115,`#ffffff`,-.2),e.pane(.094,.1,i,.062,.02,-.2),e.box(`paint`,.05,.004,.0046,i,.115,-.0018,`#8a9299`,-.2)})},a)}function Ad(e,t,n,r,i=0){e.at(t,n,r,()=>{e.prism(`gloss`,[[-.09,0],[.09,0],[.09,.02],[-.09,.055]],.19,0,K.charcoal);for(let t=0;t<12;t++)e.box(`paint`,.017,.005,.013,0+t%3*.026,.046-Math.floor(t/3)*.0045,-.02+Math.floor(t/3)*.022,`#dfe3e6`,.19);e.box(`glow`,.075,.002,.03,.026,.0535,-.062,`#9fc9d8`,.19),e.body(`gloss`,.044,.028,.2,-.06,.055,0,K.black,.012,.19),e.hose(`gloss`,[[-.06,.03,.1],[-.1,.006,.12],[-.13,.006,.02],[-.095,.012,-.05]],.004,K.black,12)},i)}function jd(e,t,n,r){e.cyl(`gloss`,.042,.01,t,n+.005,r,K.black,18),e.lathe(`metal`,[[.036,.012],[.035,.022],[.025,.037],[.008,.044],[0,.044]],t,n,r,K.chrome,18),e.cyl(`metal`,.005,.014,t,n+.05,r,K.chrome,8)}function Md(e,t,n,r){let i=-n/2,a=n/2-1.3,o=a+.35,s=1.02,c=t-.6,l=`#c4c6c2`,u=[`#ffffff`,`#5dade2`,`#f0b7b1`,`#a98bc4`,`#7fc8b6`,`#3d7fb0`,`#f2c75c`];e.body(`paint`,t-.16,2.4,.05,0,1.2,i+.035,`#93a0a3`,.004);let d=Math.max(3,Math.floor((t-1.2)/1)),f=(t-1.2)/d,p=-t/2+.12;for(let t=0;t<=d;t++)e.stand(`metal`,.025,2.12,.36,p+t*f,0,i+.25,l,.004);for(let t=0;t<d;t++)for(let n=0;n<6;n++){let a=p+(t+.5)*f,o=.14+n*.335;e.body(`metal`,f-.03,.016,.36,a,o,i+.25,l,.003),e.box(`paint`,f-.04,.03,.003,a,o-.004,i+.4315,ct(r,1.1));let s=i+.34;e.box(`paint`,f-.03,.05,.002,a,o+.302,i+.062,`#5e696c`);let c=a-f/2+.05,d=a+f/2-.05;for(;c<d-.03;){let t=e.rnd();if(t<.3){let t=2+(e.rnd()*3|0),n=u[e.rnd()*u.length|0],r=.09+e.rnd()*.07;for(let i=0;i<t&&c<d-.04;i++)e.cyl(`gloss`,.028,r,c+.028,o+.008+r/2,s,`#dcdad2`,7,.028,!0),e.cyl(`paint`,.0287,r*.5,c+.028,o+.008+r*.42,s,n,7,.0287,!0),e.cyl(`gloss`,.026,.022,c+.028,o+.019+r,s,`#e9ecee`,7),c+=.062}else if(t<.86){let t=.07+e.rnd()*.06,n=.1+e.rnd()*.14,r=u[e.rnd()*u.length|0];e.box(`paint`,t,n,.16,c+t/2,o+.008+n/2,s-.04,[`#dedcd4`,`#d3d8d8`,`#e0d9c8`][e.rnd()*3|0],0,e.rnd(-.05,.05)),e.box(`paint`,t+.002,n*.34,.161,c+t/2,o+.008+n*.62,s-.04,r,0,0),c+=t+.012}else e.body(`gloss`,.12,.1,.2,c+.06,o+.058,s-.02,ct(r,1.35),.008),e.box(`paint`,.07,.03,.002,c+.06,o+.05,s+.0812,`#ffffff`),c+=.135}}e.at(t/2-.62,0,i+.32,()=>{e.stand(`paint`,.62,1.86,.52,0,.05,0,l,.014),e.box(`paint`,.5,1.3,.004,0,1.12,.2605,K.liner);for(let t=0;t<4;t++){e.box(`metal`,.48,.008,.02,0,.62+t*.3,.266,K.zinc);for(let n=0;n<6;n++)e.box(`paint`,.06,.09+n%3*.03,.02,-.19+n*.076,.67+t*.3+n%3*.015,.268,u[(n+t*2)%7])}e.door(.56,1.42,0,1.12,.285,{hinge:1,color:`#c9d0d3`,glass:!0,frame:.045}),e.gauge(.03,-.2,.32,.261),e.label(`VACCINES ONLY`,.3,.07,.04,.32,.2622,`#1d6fb8`,`#ffffff`),e.louvre(.46,.09,0,.13,.262,K.steel,4)}),e.body(`paint`,t-1.9,.04,.5,-.35,.94,-.62,`#cfd6d8`,.01);for(let n of[-1,1])e.stand(`paint`,.5,.92,.44,-.35+n*((t-1.9)/2-.3),0,-.62,`#dfe3e2`,.01);e.at(-.9,.96,-.6,()=>{e.body(`gloss`,.2,.012,.15,0,.006,0,`#3f79b5`,.004);for(let t=0;t<14;t++)e.ball(`gloss`,.006,e.rnd(-.08,.02),.016,e.rnd(-.05,.05),`#ffffff`,6,.6);e.box(`metal`,.012,.004,.14,.05,.018,0,K.chrome,0,.4)});for(let t=0;t<7;t++)e.cyl(`glass`,.017,.055,-.6+t%4*.045,.988,-.56-Math.floor(t/4)*.05,`#ff9a2e`,10),e.cyl(`gloss`,.015,.045,-.6+t%4*.045,.985,-.56-Math.floor(t/4)*.05,`#d9741a`,10),e.cyl(`gloss`,.019,.014,-.6+t%4*.045,1.022,-.56-Math.floor(t/4)*.05,`#ffffff`,10);ot(e,`screen_pos`,.36,.235,.15,.96,-.66,{neck:.16,tilt:-.1,yaw:Math.PI}),e.body(`gloss`,.16,.14,.2,.52,1.03,-.62,K.charcoal,.014);let m=-c/2,h=.9,g=(t,n,i)=>{let s=n-t,c=(t+n)/2,l=Math.max(1,Math.round(s/.8));e.stand(`paint`,s-.04,.1,.56,c,0,a-.02,K.charcoal,.004),e.stand(`paint`,s,i-.14,.66,c,.1,a,`#e4e1d8`,.006),e.body(`paint`,s+.02,.04,.75,c,i-.02,a+.01,`#5b6468`,.012);for(let n=0;n<l;n++)e.body(`paint`,s/l-.05,i-.38,.014,t+(n+.5)*s/l,.1+(i-.38)/2+.03,o-.014,`#f2f0ea`,.005);e.body(`brand`,s,.07,.022,c,i-.12,o-.012,r,.006),e.body(`metal`,s,.1,.01,c,.16,o-.006,K.stainless,.002)};g(m,m+h,.86),g(m+h,c/2,s);let _=[m+h+(c-h)*.27,m+h+(c-h)*.75],v=(c-h)*.42;_.forEach((t,n)=>{for(let n of[-1,1])e.cyl(`metal`,.014,1.02,t+n*v/2,1.53,a-.02,K.stainless,10),e.cyl(`metal`,.032,.01,t+n*v/2,1.025,a-.02,K.stainless,14);for(let n of[0,Math.PI])e.at(t,1.6,a-.02,()=>e.art(`shield`,v-.04,.72,0,0,.003,{mat:`decal`}),n);if(e.body(`metal`,v,.018,.02,t,1.97,a-.02,K.stainless,.004),e.box(`metal`,v-.06,.01,.014,t,1.236,a-.02,K.stainless),e.body(`paint`,v+.06,.26,.06,t,2.15,a-.02,K.charcoal,.01),ot(e,`screen_pos`,.32,.209,t-.16,s,a-.17,{neck:.12,tilt:-.14,yaw:Math.PI}),it(e,t+.24,s,a+.2,.15,.1),e.body(`gloss`,.17,.016,.12,t-.04,1.032,a+.23,K.black,.005,.12),e.box(`glow`,.13,.002,.075,t-.04,1.041,a+.225,`#dfe8ea`,.12),n)for(let n=0;n<3;n++)Nd(e,t+.05+n*.1,s,a-.14,n*.3-.2)}),kd(e,(_[0]+_[1])/2,s,a+.17,[`#7fb7d8`,`#f2c75c`,`#9cc79a`]),e.at(m+h/2,.86,a,()=>{jd(e,.2,0,.18),e.lathe(`gloss`,[[.032,0],[.032,.11],[.012,.135],[.012,.15]],-.24,0,.14,`#bfe3f0`,12),e.body(`gloss`,.055,.014,.018,-.228,.158,.14,K.blue,.004)});for(let t=0;t<2;t++){let n=1.86-t*.42,r=_[1]-.55;e.cylX(`metal`,.01,1.1,r+.55,n,-.36,K.stainless,8);for(let t=0;t<9;t++)Nd(e,r+.08+t*.118,n-.27,-.36,Math.PI/2+e.rnd(-.18,.18))}for(let t of[0,1.1])e.cyl(`metal`,.014,1.2,_[1]-.55+t,1.5,-.36,K.stainless,8);e.stand(`paint`,.045,1.72,1.05,t/2-.2,0,a+.12,`#d9d5ca`,.012),e.body(`brand`,.05,.08,1.05,t/2-.2,1.74,a+.12,r,.01),e.body(`glass`,.012,.5,.84,t/2-.2,2.03,a+.06,`#ffffff`,.003);let y=.54,b=-t/2+.36,x=n/2-.42;e.body(`metal`,4*y,.05,.06,b+4*y/2,.36,x-.02,K.darkSteel,.008);for(let t of[.4,4*y-.4])e.stand(`metal`,.05,.34,.06,b+t,.02,x-.02,K.darkSteel,.006),e.stand(`metal`,.06,.025,.52,b+t,0,x,K.darkSteel,.008);for(let t=0;t<4;t++)e.at(b+(t+.5)*y,0,x,()=>{e.body(`gloss`,.46,.05,.43,0,.42,.02,`#2f6796`,.022,-.05),e.body(`gloss`,.46,.4,.045,0,.66,-.215,`#2f6796`,.02,-.16),e.body(`gloss`,.36,.035,.34,0,.45,.03,`#3a78ab`,.016,-.05),t<3&&(e.bar(`metal`,[y/2,.38,0],[y/2,.6,.02],.012,K.chrome),e.body(`gloss`,.05,.025,.26,y/2,.61,.02,K.black,.01))});return e.at(t/2-.62,0,n/2-.42,()=>{e.stand(`paint`,.92,.05,.62,0,0,-.02,K.enamelGrey,.014),e.stand(`paint`,.34,1.16,.44,.26,.05,-.04,K.enamel,.03),e.body(`paint`,.36,.44,.07,.26,1.2,0,`#2f6796`,.02,-.18),e.art(`screen_bp`,.28,.21,.26,1.22,.041,{mat:`artLit`,rx:-.18}),e.body(`paint`,.3,.05,.46,.26,.8,.06,`#d5dbde`,.016),e.at(.24,.905,.1,()=>{e.add(`paint`,new re(.085,.085,.18,20,1,!0),`#274a6c`,0,0,0,Math.PI/2),e.ring(`gloss`,.082,.009,0,0,.09,K.charcoal,`z`,20),e.ring(`gloss`,.082,.009,0,0,-.09,K.charcoal,`z`,20),e.cylZ(`paint`,.074,.17,0,0,0,K.void,16)}),e.button(.34,.99,.182,K.red,.018),e.button(.18,.99,.182,K.green,.018),e.stand(`metal`,.07,.36,.07,-.22,.05,0,K.darkSteel,.01),e.body(`gloss`,.4,.06,.4,-.22,.45,0,`#2f6796`,.024),e.body(`gloss`,.38,.32,.05,-.22,.72,-.21,`#2f6796`,.022,-.1),e.bar(`metal`,[-.22,.42,-.18],[-.22,.6,-.225],.016,K.darkSteel)}),{counterZ:a,windows:_,signY:2.15}}function Nd(e,t,n,r,i=0){e.at(t,n,r,()=>{e.box(`paint`,.14,.23,.05,0,.115,0,`#f6f3ea`),e.box(`paint`,.135,.035,.012,0,.245,0,`#ece7d8`),e.box(`paint`,.09,.07,.002,0,.13,.0258,`#ffffff`),e.box(`paint`,.09,.015,.0022,0,.158,.0259,`#3d7fb0`),e.box(`metal`,.02,.004,.014,.01,.245,0,K.zinc)},i)}function Pd(e,t,n,r,i){let a=Math.max(3,Math.round((t-.1)/.45)),o=(t-.1)/a,s=Math.floor(a/2),c=r/2;e.stand(`paint`,t-.08,.08,r-.08,0,0,-.02,K.black,.004),e.stand(`paint`,t-.04,n-.08,r-.02,0,.08,-.01,`#c9ced1`,.012);for(let r=0;r<=a;r++)e.body(`paint`,.016,n-.14,.012,-t/2+.05+r*o,.09+(n-.12)/2,c-.006,`#eef0f0`,.003);let l=1;for(let r=0;r<a;r++){let i=-t/2+.05+(r+.5)*o;if(r===s){e.stand(`gloss`,o-.02,n-.12,.05,i,.09,c-.02,K.black,.01),e.at(i,1.3,c+.012,()=>{e.rim(`gloss`,o-.07,.36,0,0,.004,K.charcoal,.014,.012),e.art(`screen_locker`,o-.1,.33,0,0,.0062,{mat:`artLit`})}),e.body(`gloss`,.16,.1,.06,i,.95,c+.02,K.charcoal,.012),e.art(`scan_cross`,.09,.06,i,.95,c+.0508),e.box(`glow`,.12,.006,.004,i,1.006,c+.048,K.ledRed),e.cylZ(`gloss`,.02,.01,i,1.62,c+.008,`#1c2a38`,14),e.ring(`metal`,.02,.003,i,1.62,c+.012,K.chrome,`z`,14);for(let t=0;t<6;t++)e.box(`paint`,.1,.004,.003,i,.74-t*.012,c+.0055,K.void);e.label(`NEED HELP
PRESS HERE`,o-.14,.1,i,.58,c+.0062,`#1e4f7a`,`#ffffff`),e.button(i,.47,c+.005,K.blue,.018,!0);continue}let a=r<s,u=r%2?5:4,d=(n-.17)/u,f=a?`#e6eef2`:`#f3f2ee`;for(let t=0;t<u;t++){let n=.1+(t+.5)*d;e.box(`paint`,o-.022,d-.01,.003,i,n,c-.009,K.void),a&&e.rim(`paint`,o-.028,d-.016,i,n,c-.006,K.rubber,.012,.012),e.body(`paint`,o-.032,d-.02,.022,i,n,c+.003,f,.006),e.rim(`paint`,o-.09,d-.08,i,n,c+.0135,ct(f,.93),.008,.006);for(let t of[-1,1])e.cyl(`metal`,.006,.05,i-o/2+.014,n+t*(d/2-.07),c+.012,K.zinc,6);e.body(`gloss`,.024,.075,.018,i+o/2-.05,n,c+.018,K.charcoal,.006),e.cylZ(`glow`,.006,.006,i+o/2-.05,n+.058,c+.016,l%4?K.ledGreen:K.amber,8),e.label(String(l).padStart(2,`0`),.05,.036,i-o/2+.07,n+d/2-.055,c+.0148,f,`#33424d`),l++}}e.body(`brand`,t-.02,.24,r+.01,0,n+.12,0,i,.014),e.stand(`metal`,.5,.1,.4,-t/2+.5,n+.24,-.06,K.galvanised,.008),e.louvre(.4,.07,-t/2+.5,n+.29,.142,K.steel,3),e.label(`CHILLED`,.26,.05,-t/4-.04,n-.035,c-.0065,`#1d6fb8`,`#ffffff`),e.label(`NO COOLING`,.28,.05,t/4+.04,n-.035,c-.0065,`#8a6a3a`,`#ffffff`),e.louvre(o*s-.1,.05,-t/4-.04,.05,c-.06,K.charcoal,3)}function Fd(e,t,n,r,i){e.stand(`metal`,t+.04,.016,n+.26,0,0,0,K.darkSteel,.005);for(let r of[-1,1])for(let i of[-1,1])e.cyl(`metal`,.011,.01,r*t*.42,.02,i*(n/2+.09),K.zinc,6);e.stand(`brand`,t-.02,.26,n-.02,0,.016,0,i,.012),e.stand(`gloss`,t,r-.3,n,0,.29,0,`#1a1c1f`,.026);for(let i of[-1,1])e.stand(`metal`,.012,r-.36,n*.5,i*(t/2+.002),.32,0,K.stainless,.004);let a=r-.78,o=r-.12-a/2;for(let i of[0,Math.PI])e.at(0,0,0,()=>{e.box(`gloss`,t-.03,a+.06,.004,0,o,n/2+.001,K.black),e.rim(`metal`,t-.05,a+.02,0,o,n/2+.002,`#4a5056`,.005,.006);for(let t=0;t<9;t++)e.cylZ(`paint`,.004,.003,-.06+t*.015,.47,n/2+.001,K.void,6);e.louvre(t*.5,.08,0,.39,n/2+.003,K.charcoal,5),e.cylZ(`gloss`,.008,.004,0,r-.055,n/2+.002,`#263b52`,10),e.box(`paint`,t-.02,.03,.01,0,.27,n/2,K.rubber)},i);return{y:o,w:t-.06,h:a,z:n/2+.0045}}function Id(e,t,n,r,i=`#b32129`){let a=n/2-.04;e.feet(t-.12,n-.14,.05),e.stand(`paint`,t-.02,.17,n-.1,0,.05,0,K.black,.006),e.louvre(t-.12,.1,0,.14,a-.008,K.charcoal,5);for(let a of[-1,1])e.stand(`gloss`,.04,r-.22,n-.06,a*(t/2-.02),.22,-.02,i,.012);e.stand(`gloss`,t,.05,n-.06,0,.2,-.02,i,.01),e.body(`gloss`,t,.24,n-.05,0,r-.12,-.015,i,.02),e.box(`paint`,t-.06,r-.45,.01,0,r/2+.01,-n/2+.04,K.liner),e.box(`gloss`,t-.02,r-.24,.01,0,r/2,-n/2+.028,ct(i,.6));for(let n of[-1,1])e.box(`glow`,.012,r-.52,.012,n*(t/2-.05),r/2+.01,a-.05,`#eaf6ff`);let o=[`#7a1d1a`,`#2a7fc0`,`#e07b1c`,`#3a9a58`,`#e8e2c8`,`#5b2d1a`,`#e3c43a`,`#b7d8ea`],s=(r-.52)/4;for(let r=0;r<4;r++){let i=.27+r*s;e.wire(t-.09,n-.16,0,i,-.03,K.zinc,-Math.PI/2),e.box(`metal`,t-.09,.03,.004,0,i+.004,a-.06,K.enamel);let c=Math.floor((t-.12)/.074);for(let t=0;t<c;t++)for(let n=0;n<2;n++){let l=(t-(c-1)/2)*.074,u=a-.1-n*.08,d=o[(t+r*3)%8],f=Math.min(.235,s-.05);n&&r>2||(e.lathe(`gloss`,[[.031,0],[.032,f*.6],[.028,f*.72],[.013,f*.88],[.013,f*.94]],l,i+.004,u,d,10),n||e.cyl(`paint`,.0328,f*.28,l,i+f*.42,u,t%2?`#f6f4ee`:ct(d,1.6),10,.0328,!0),e.cyl(`gloss`,.014,f*.08,l,i+.004+f*.97,u,t%3?`#ffffff`:`#c3272b`,10))}}e.door(t-.03,r-.5,0,.235+(r-.5)/2,a,{hinge:-1,color:K.charcoal,glass:!0,frame:.035}),e.art(`gauge`,.04,.04,t/2-.06,r-.262,a+.002,{mat:`decal`})}function Ld(e,t,n,r,i,a,o){let s=n-t,c=(t+n)/2;for(let a of[t+.022,n-.022]){e.stand(`paint`,.05,r-.02,.022,a,.01,i-.004,o.frame,.006);for(let t of[-.008,.008])e.box(`paint`,.004,r-.5,.003,a+t,r/2,i+.0065,ct(o.frame,.6))}e.body(`paint`,s,.1,.03,c,.05,i-.02,ct(o.frame,.8),.006);for(let n of a){e.body(`paint`,s-.08,.045,.022,c,n-.005,i-.022,o.frame,.008),e.cylX(`metal`,.005,s-.09,c,n+.062,i-.018,K.brass,8);let r=Math.max(2,Math.round(s/.5));for(let a=0;a<=r;a++)e.cyl(`metal`,.004,.05,t+.05+a*(s-.1)/r,n+.038,i-.018,K.brass,6)}for(let r of o.cradleY){let a=i-.07;e.body(`paint`,s-.09,.03,.018,c,r-.012,a,ct(o.frame,1.25),.004);for(let i=t+o.first-o.pitch/2;i<n-.04;i+=o.pitch)e.at(i,r+.008,a,()=>e.prism(`paint`,[[-.009,0],[.009,0],[.009,.026],[-.009,.026]],.012,0,ct(o.frame,1.25)))}}function Rd(e,t,n,r,i,a){let o=Math.hypot(n,i);e.at(t,0,r+i,()=>{for(let t of[-1,1])e.bar(`paint`,[t*.2,.05,0],[t*.17,n,-i],.018,a,6),e.at(t*.2,.05,0,()=>{e.cylX(`paint`,.05,.022,0,0,0,K.rubber,14),e.body(`metal`,.034,.07,.03,0,.03,0,K.brass,.005)}),e.body(`metal`,.03,.06,.05,t*.17,n,-i+.01,K.brass,.006);let t=Math.floor(o/.28);for(let r=1;r<t;r++){let o=r/t;e.body(`paint`,.36-o*.04,.022,.085,0,.05+o*(n-.05),-i*o,a,.005)}})}function zd(e,t,n,r=.3,i=.86){e.at(t,0,n,()=>{for(let t=0;t<16;t++)e.at(0,0,0,()=>{let n=2*Math.PI*r/16*1.06,a=[`#8b5f38`,`#94683f`,`#7f5531`][t%3];e.prism(`paint`,[[r-.02,.01],[r*1,.01],[r*1.1,i*.3],[r*1.13,i*.5],[r*1.1,i*.7],[r,i],[r-.02,i]],n*1.05,0,a)},t*Math.PI*2/16);e.cyl(`paint`,r*.99,.02,0,i-.02,0,`#a4764a`,28);for(let[t,n]of[[.05,1.035],[.2,1.085],[i-.2,1.085],[i-.05,1.035]])e.cyl(`metal`,r*n+.012,.035,0,t,0,K.darkSteel,28,r*n+.012,!0)})}function Bd(e,t,n,r,i,a,o){e.ring(`metal`,a,.006,t,n+o,r,K.zinc,`y`,14,Math.PI*2,4),e.ring(`metal`,i+(a-i)*.7+.001,.0034,t,n+o*.7,r,K.zinc,`y`,14,Math.PI*2,3);for(let i of[-1,1])e.box(`metal`,.008,.035,.028,t+i*(a+.002),n+o-.03,r,K.zinc);e.at(t,n+o-.03,r,()=>{e.ring(`metal`,a+.008,.0028,0,0,0,K.steel,`z`,10,Math.PI,3),e.cylX(`paint`,.007,.07,0,a+.008,0,`#8a5f38`,6)},0,1.75)}function Vd(e,t,n,r,i){for(let n of r){e.body(`paint`,t-.02,.05,.018,0,n.y,n.z+n.d/2+.006,ct(i,.8),.006),e.body(`metal`,t-.1,.008,n.d-.05,0,n.y+.022,n.z,K.zinc,.003);for(let r=1;r<5;r++)e.box(`paint`,.004,Math.max(.05,n.y-.16),.003,-t/2+r*t/5,(n.y-.1)/2+.1,n.z+n.d/2+.0012,ct(i,.45));for(let r of[-1,1])for(let i of[.3,.7])e.cylZ(`metal`,.006,.004,r*(t/2-.07),.1+(n.y-.1)*i,n.z+n.d/2+.002,K.zinc,6)}for(let r of[-1,1])e.body(`paint`,.05,.03,n-.02,r*(t/2-.025),.905,0,ct(i,.8),.008),e.body(`metal`,.006,.12,.3,r*(t/2-.002),.62,0,K.void,.003)}function Hd(e,t,n,r,i,a,o,s,c){e.at(i,a,o,()=>{for(let t=0;t<3;t++)e.box(`paint`,n-.002,r,.0035,(t-1)*.002,r/2+t%2*.003,-.0065+t*.004-.004,[`#e8e4da`,`#f4f1e8`,`#e2ddd0`][t]);e.art(t,n,r,0,r/2,2e-4,{mat:`art`})},s,-c)}var Ud={_comment:`Store and world set dressing (VISUAL_DIRECTION 6.4x; render data only, read by web/src/game/store/setDressing*.ts, departmentDressing.ts, ceilingServices.ts, procgen/buildingShell.ts, parkingLot.ts and world/siteDressing.ts, mainStreet.ts). Metres. Nothing here is read by the sim: decor never blocks a walk path (floor pieces are flat or stand where shoppers cannot walk; everything else hangs from a wall or the ceiling). Colours: 'accent' and 'paint' are the department's resolved look (finishes.json departmentLooks under the player's zone and store colours), 'primary', 'secondary' and 'brandAccent' the store's brand; a hex is a fixed colour. frieze: the graphic band on a sales wall above the cases, per department run (words in display type between icons from the label heroes, on a ground of the wall's paint, a wood board, the accent or the brand), with a projecting ledge above and below; a run the player painted keeps the player's paint. soffit: the dropped soffit over a service department's wall run with its lettered fascia and pendants. ceilings: fresh departments leave the acoustic tile (an open deck painted dark behind a drop edge at the tile line, wood slat clouds, pendant drops); the store's own ceiling choice (customization) still sets the field. wallItems: corner guards, exit signs, clocks, extinguishers, the team door sign. frontEnd: walk-off mats at the doors, the thank-you band over the way out, queue marks. site: what stands on the walk and the lot, the roof and the rear yard. mainStreet: the row of shops across the street. horizon: the far ridge lines behind the ring. tiers: what each quality tier (Data/UI/quality.json order) draws.`,frieze:{y0:2.3,y1:3.42,minHeightM:.6,clearOverFixtureM:.18,fixtureReachCells:5,minRunM:2.4,panelM:9.2,ledgeM:.05,ledgeOutM:.06,standOffM:.012,departments:{produce:{ground:`wood`,under:`boards`,ink:`paint`,words:[`FRESH PRODUCE`,`Picked every morning`]},meat:{ground:`accent`,under:`tile`,ink:`#f7f3ea`,words:[`THE BUTCHER SHOP`,`Cut fresh in store daily`]},deli:{ground:`accent`,under:`tile`,ink:`#f7f3ea`,words:[`DELICATESSEN`,`Sliced to order`]},bakery:{ground:`wood`,under:`boards`,ink:`paint`,words:[`THE BAKERY`,`Baked here from scratch`]},dairy:{ground:`paint`,under:`tile`,ink:`accent`,words:[`DAIRY`,`Farm fresh, kept cold`]},frozen:{ground:`accent`,under:`tile`,ink:`#f4f8fc`,words:[`FROZEN FOODS`,`Ice cream, meals and vegetables`]},beer_wine:{ground:`accent`,under:`boards`,ink:`#f2e9d8`,words:[`BEER & WINE`,`Cold beer, fine wine`]},floral:{ground:`paint`,under:`panel`,ink:`accent`,words:[`FLORAL`,`Fresh flowers daily`]},hbc:{ground:`paint`,ink:`accent`,words:[`HEALTH & BEAUTY`,`Feel good every day`]},gm:{ground:`paint`,ink:`accent`,words:[`HOME & HOUSEHOLD`,`Everything for the house`]},front_end:{ground:`primary`,ink:`secondary`,words:[`THANK YOU`,`See you again soon`]},grocery:{ground:`primary`,ink:`secondary`,words:[`{NAME}`,`{tagline}`]}}},soffit:{departments:[`meat`,`deli`,`bakery`,`floral`],minRunM:3.6,depthM:1.55,bottomM:2.98,fasciaM:.62,downlightEveryM:1.6,downlightM:.16},ceilings:{departments:{produce:{kind:`open_deck`,clouds:!0,pendants:!0},bakery:{kind:`open_deck`,clouds:!1,pendants:!0},floral:{kind:`open_deck`,clouds:!1,pendants:!0},beer_wine:{kind:`open_deck`,clouds:!0,pendants:!1}},speaker:{gridM:[9.76,8.54],r:.11},minZoneM:3,deckColor:`#23262b`,deckY:4.98,edgeColor:`#2b2e33`,edgeTrimM:.06,ductM:.5,ductColor:`#3a3e45`,ductEveryM:7.5,cloud:{widthM:2.4,lengthM:4.8,gapM:1.4,y:3.86,thickM:.09,wood:`#b98a55`,cableM:.006},pendant:{gridM:3.2,y:3.02,shadeR:.26,shadeH:.24,shade:`#1f2226`,glow:`#ffdca8`,glowLevel:2.4,cordR:.006}},wallItems:{cornerGuard:{heightM:1.22,wingM:.055,thickM:.004},exitSign:{y:3.42,wM:.54,hM:.36,bg:`#0e7a3a`,fg:`#ffffff`},teamDoorSign:{text:`TEAM MEMBERS ONLY`,y:2.52,wM:1.1,hM:.2},clock:{y:3.02,rM:.3,rim:`#1e1f21`,face:`#f7f3ea`},extinguisher:{everyM:24,y:1.05,signY:2.05},board:{wM:1.8,hM:1.15,y:1.6},bumperRail:{y:.32,hM:.1,outM:.035,color:`#3a3d42`}},frontEnd:{mat:{depthM:2.7,overWidthM:.6,color:`#26282c`,edge:`#101113`,ribM:.06},thanks:{y:3.92,hM:.42,maxWidthM:7.5,text:`THANK YOU FOR SHOPPING {name}`,sub:`Come back soon`},welcome:{text:`{tagline}`,sub:`{hours}`},hours:{text:`Open daily 6 AM to 11 PM`},laneLight:{poleM:2.24,boxW:.34,boxH:.38,boxD:.12,faceM:.26,tileK:.72,beaconR:.05,open:`#35c46a`},beltRack:{railM:.05,gumY:.93,gumDepthM:.085,magY:1.13,magW:.21,magH:.275,magGapM:.02,endInsetM:.03}},site:{walk:{planterEveryM:7,bikeRack:!0,trash:!0,doorClearM:5.2},monument:{fromDriveM:9.5,fromStreetM:2.9,address:`1200`,clearOfPathM:4.2},flag:{fromSignM:-3.9,poleM:7.2,wM:1.9,hM:1.15},poleBanners:{y:5.2,wM:.7,hM:1.7,armM:.8,texts:[`FRESH`,`LOCAL`,`SAVE`,`WELCOME`]},roof:{membrane:`#a9aaa6`,seamEveryM:3.05,seamColor:`#8f918d`,parapetInner:`#9c9a92`,walkPad:`#6e7074`,walkPadM:.75,drainEveryM:14,condenserRack:{wM:6.4,dM:2.4,hM:1.5,fans:6},skylights:{everyM:[13,16],sizeM:[1.2,2.4],curbM:.3},screenWall:!0},rear:{leveller:!0,dockSeal:`#17181a`,compactor:{wM:2.3,dM:5.6,hM:2.5,color:`#2f5a3a`},trailerStripes:3,baleStacks:2,employeeStalls:6,bollardColor:`#f2b705`,gasMeter:!0,stripeColor:`#e9e4d0`}},mainStreet:{bayM:[6.2,8.6],floorsM:[3.9,3.3],depthM:15,setbackM:3.4,awningM:1.3,mural:{sizeM:5,centerK:.56,title:`MAIN STREET`,over:`Shop on`,lines:[`HARDWARE · BAKERY · BOOKS`,`Good neighbours since 1908`],ground:`#e6dcc2`,ink:`#2f3a44`,accent:`#8d2a2a`},brick:[`#8a4a3a`,`#a35f47`,`#7b5a4a`,`#b9a58c`,`#6f4d44`,`#94695a`],trim:[`#f2e9d8`,`#2f3a44`,`#1f4d3a`,`#5a1e2e`,`#3a2f24`],shops:[{name:`BOLTENBY HARDWARE`,sub:`Est. 1958`,awning:`#8d2a2a`,kind:`hardware`},{name:`SAVINGS BANK`,sub:`Member of the town since 1921`,awning:null,kind:`bank`},{name:`DOUGHMERE BAKERY`,sub:`Bread · Pies · Coffee`,awning:`#d9a441`,kind:`bakery`},{name:`DINER`,sub:`Breakfast all day`,awning:`#1f4e7a`,kind:`diner`},{name:`LEAFMARROW BOOKS`,sub:`New and used`,awning:`#2d5a3a`,kind:`books`},{name:`PHARMACY`,sub:`Prescriptions · Gifts`,awning:`#f2efe8`,kind:`pharmacy`},{name:`CINEMA`,sub:`Now showing`,awning:null,kind:`cinema`},{name:`FLOWERS`,sub:`Weddings · Wreaths · Pots`,awning:`#9c3d6b`,kind:`florist`}]},horizon:{ridges:[{radiusM:437,heightK:1.5,baseM:9,color:`#74899b`,seed:3},{radiusM:446,heightK:2.3,baseM:17,color:`#93a8ba`,seed:11}],segments:72,skirt:{radiusM:452,bottomM:-4,topM:320,fade:[-.004,.02]}},budget:{draws:40,tris:4e4},tiers:{low:{frieze:!0,ledges:!1,soffits:!0,pendants:!1,clouds:!1,wallItems:!1,siteDetail:0,ridges:1},medium:{frieze:!0,ledges:!0,soffits:!0,pendants:!0,clouds:!0,wallItems:!0,siteDetail:1,ridges:2},high:{frieze:!0,ledges:!0,soffits:!0,pendants:!0,clouds:!0,wallItems:!0,siteDetail:2,ridges:2},ultra:{frieze:!0,ledges:!0,soffits:!0,pendants:!0,clouds:!0,wallItems:!0,siteDetail:2,ridges:2}}},Wd=Ud;function Gd(e){return Wd.tiers[e]??Wd.tiers.high}function Kd(e,t,n=Wd.frieze.fixtureReachCells){let r=[],i=e.fixtures.catalog.departments.map(e=>e.id),a=e.cellM,o=new Set;for(let t of e.doors)for(let n=t.x;n<t.x+t.w;n++)for(let r=t.y;r<t.y+t.h;r++)e.inBounds(n,r)&&o.add(e.idx(n,r));let s=(t,n)=>{let r=e.zone[e.idx(t,n)];return r>=0?i[r]:`grocery`},c=(t,r,i,a)=>{let o=0;for(let s=0;s<n;s++){let n=e.instanceAt(t+i*s,r+a*s);n&&(o=Math.max(o,e.defOf(n).heightM))}return o},l=(n,i,l,u,d,f,p,m)=>{let h=-1,g=``,_=0,v=e=>{if(h<0||e<=h){h=-1;return}let t=(e,t)=>i+u*e+(u===0?p>0?0:1:t),o=(e,t)=>l+d*e+(d===0?m>0?0:1:t);r.push({dept:g,dir:n,ax:t(h,0),ay:o(h,0),bx:t(e-1,1),by:o(e-1,1),nx:p,nz:m,lenM:(e-h)*a,fixtureTopM:_}),h=-1};for(let r=0;r<=f;r++){let a=i+u*r,y=l+d*r,b=r<f&&e.inBounds(a,y),x=a-p,S=y-m,C=b&&e.inBounds(x,S)&&e.wall[e.idx(x,S)]===1&&!o.has(e.idx(x,S))&&!(t?.(a,y,n)??!1),w=C?s(a,y):``;C&&w===g||v(r),C&&(h<0&&(h=r,g=w,_=0),_=Math.max(_,c(a,y,p,m)))}};for(let t of e.areas)t.kind===`sales`&&(l(`n`,t.x,t.y,1,0,t.w,0,1),l(`w`,t.x,t.y,0,1,t.h,1,0),l(`e`,t.x+t.w-1,t.y,0,1,t.h,-1,0),l(`s`,t.x,t.y+t.h-1,1,0,t.w,0,-1));return r}function qd(e,t=Wd.frieze,n=t.y1){if(e.lenM<t.minRunM)return null;let r=Math.min(t.y1,n),i=Math.max(t.y0,e.fixtureTopM+t.clearOverFixtureM);return r-i>=t.minHeightM?{y0:i,y1:r}:null}function Jd(e,t=Wd.soffit){return e.filter(e=>e.dir!==`s`&&t.departments.includes(e.dept)&&e.lenM>=t.minRunM)}var Yd=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y;function Xd(e,t=Wd.ceilings){let n=[],r=Math.ceil(t.minZoneM/e.cellM),i=[];for(let n of e.zones){let a=t.departments[n.department];if(a&&a.kind===`open_deck`)for(let t of e.areas){if(t.kind!==`sales`)continue;let e=Math.max(n.x,t.x),o=Math.max(n.y,t.y),s=Math.min(n.x+n.w,t.x+t.w),c=Math.min(n.y+n.h,t.y+t.h);s-e>=r&&c-o>=r&&i.push({dept:n.department,rect:{x:e,y:o,w:s-e,h:c-o},spec:a})}}i.sort((e,t)=>t.rect.w*t.rect.h-e.rect.w*e.rect.h||e.rect.x-t.rect.x||e.rect.y-t.rect.y);for(let e of i)n.some(t=>Yd(t.rect,e.rect))||n.push(e);return n}function Zd(e,t){let n=[e];for(let e of t){let t=[];for(let r of n){if(!Yd(r,e)){t.push(r);continue}let n=Math.max(r.x,e.x),i=Math.min(r.x+r.w,e.x+e.w),a=Math.max(r.y,e.y),o=Math.min(r.y+r.h,e.y+e.h);a>r.y&&t.push({x:r.x,y:r.y,w:r.w,h:a-r.y}),o<r.y+r.h&&t.push({x:r.x,y:o,w:r.w,h:r.y+r.h-o}),n>r.x&&t.push({x:r.x,y:a,w:n-r.x,h:o-a}),i<r.x+r.w&&t.push({x:i,y:a,w:r.x+r.w-i,h:o-a})}n=t}return n}function Qd(e,t,n,r=Wd.ceilings){let i=[],a=[],o=r.cloud,s=r.pendant,c=.5,l=[...t].sort((e,t)=>e-t),u=[];for(let t=0;t+1<l.length;t++){let n=(l[t]+l[t+1])/2;n-o.widthM/2>=e.x0+c&&n+o.widthM/2<=e.x1-c&&l[t+1]-l[t]>=o.widthM+.5&&u.push(n)}if(!u.length){let t=Math.max(1,Math.floor((e.x1-e.x0-2*c)/s.gridM)),n=(e.x1-e.x0)/t;u=Array.from({length:t},(t,r)=>e.x0+n*(r+.5))}let d=e.z1-e.z0-2*c;if(d<=0)return{clouds:i,pendants:a};if(n.clouds){let t=Math.max(1,Math.floor((d+o.gapM)/(o.lengthM+o.gapM))),n=(d+o.gapM)/t,r=Math.min(o.lengthM,n-o.gapM);if(r>=1.2){for(let a of u)if(a-o.widthM/2>=e.x0+.1&&a+o.widthM/2<=e.x1-.1)for(let s=0;s<t;s++)i.push({x:a,z:e.z0+c+n*s+r/2+(n-o.gapM-r)/2,w:o.widthM,len:r})}}if(n.pendants){let t=Math.max(1,Math.round(d/s.gridM)),n=d/t;for(let r of u)for(let i=0;i<t;i++)a.push({x:r,z:e.z0+c+n*(i+.5)})}return{clouds:i,pendants:a}}function $d(e,t=Wd.frontEnd.mat){let n=e.cellM,r=[];for(let i of e.doors){if(i.kind!==`entrance`&&i.kind!==`exit`)continue;let a=t.overWidthM/n,o=t.depthM/n;if(i.w>=i.h){let t=e.inBounds(i.x,i.y-1)&&e.area[e.idx(i.x,i.y-1)]!==0?-1:1;r.push({doorId:i.id,x:i.x-a/2,y:t<0?i.y-o:i.y+i.h,w:i.w+a,h:o})}else{let t=e.inBounds(i.x-1,i.y)&&e.area[e.idx(i.x-1,i.y)]!==0?-1:1;r.push({doorId:i.id,x:t<0?i.x-o:i.x+i.w,y:i.y-a/2,w:o,h:i.h+a})}}return r}function ef(e){let t=[],n=new Set;for(let t of e.doors)for(let r=t.x;r<t.x+t.w;r++)for(let i=t.y;i<t.y+t.h;i++)e.inBounds(r,i)&&n.add(e.idx(r,i));for(let r=1;r<e.h;r++)for(let i=1;i<e.w;i++){let a=0,o=0,s=0,c=0;for(let[t,l]of[[-1,-1],[0,-1],[-1,0],[0,0]]){let u=e.idx(i+t,r+l);e.wall[u]?(a++,s=t,c=l):(e.area[u]===1||n.has(u))&&o++}a===1&&o===3&&t.push({vx:i,vy:r,dx:s===-1?1:-1,dy:c===-1?1:-1})}return t}function tf(e,t,n=Wd.wallItems){let r=[],i=e.cellM,a=t=>{let n=t.x+t.w/2,r=t.y+t.h/2;for(let[i,a]of[[0,-1],[0,1],[-1,0],[1,0]]){let o=Math.floor(n+i*(t.w/2+.5)),s=Math.floor(r+a*(t.h/2+.5));if(e.inBounds(o,s)&&e.area[e.idx(o,s)]===1&&!e.wall[e.idx(o,s)])return{x:n+i*t.w/2*Math.abs(i),y:r+a*t.h/2*Math.abs(a),nx:i,nz:a}}return null};for(let t of e.doors){let n=a(t);if(!n)continue;let o=(n.nx===0?t.w:t.h)*i;if(t.kind===`entrance`||t.kind===`exit`)r.push({...n,kind:`exit`,widthM:o},{...n,kind:`thanks`,widthM:o});else if(t.kind===`swing`){let i=Math.floor(t.x+t.w/2-n.nx*(t.w/2+.5)),a=Math.floor(t.y+t.h/2-n.nz*(t.h/2+.5));e.inBounds(i,a)&&e.area[e.idx(i,a)]===2&&!e.roomCell[e.idx(i,a)]&&r.push({...n,kind:`clock`,widthM:o},{...n,kind:`team`,widthM:o})}}let o=0;for(let e of t)o<2&&e.dept===`front_end`&&e.dir!==`s`&&e.fixtureTopM<.9&&e.lenM>=n.board.wM+1.2&&(r.push({x:(e.ax+e.bx)/2,y:(e.ay+e.by)/2,nx:e.nx,nz:e.nz,kind:`board`,widthM:n.board.wM}),o++);let s=n.extinguisher.everyM*.5;for(let e of t)if(e.dir!==`s`&&(s+=e.lenM,s>=n.extinguisher.everyM&&e.lenM>=1.2&&e.fixtureTopM<.9)){s=0;let t=Math.min(.6/e.lenM,.5);r.push({x:e.ax+(e.bx-e.ax)*t,y:e.ay+(e.by-e.ay)*t,nx:e.nx,nz:e.nz,kind:`extinguisher`,widthM:.3})}return r}var nf=new Set([`position`,`normal`,`uv`,`color`]),rf=new V,af=new I,of=new W,sf=new n,cf=new N,lf=new N(1,1,1),uf=class{by=new Map;opts=new Map;set(e,t){return this.opts.set(e,{...this.opts.get(e),...t}),this}add(e,t,n,r){let i=e.index?e.toNonIndexed():e;i!==e&&e.dispose();for(let e of Object.keys(i.attributes))nf.has(e)||i.deleteAttribute(e);n&&i.applyMatrix4(n);let a=i.getAttribute(`position`).count;i.getAttribute(`uv`)||i.setAttribute(`uv`,new x(new Float32Array(a*2),2)),i.getAttribute(`normal`)||i.computeVertexNormals();let o=i.getAttribute(`color`);if(r!==void 0||!o){let e=r===void 0?rf.set(16777215):r instanceof V?rf.copy(r):rf.set(r),t=new Float32Array(a*3);for(let n=0;n<a;n++){let r=o?[o.getX(n),o.getY(n),o.getZ(n)]:[1,1,1];t[n*3]=e.r*r[0],t[n*3+1]=e.g*r[1],t[n*3+2]=e.b*r[2]}i.setAttribute(`color`,new x(t,3))}else if(o.itemSize!==3){let e=new Float32Array(a*3);for(let t=0;t<a;t++)e[t*3]=o.getX(t),e[t*3+1]=o.getY(t),e[t*3+2]=o.getZ(t);i.setAttribute(`color`,new x(e,3))}let s=this.by.get(t);return s||(s=[],this.by.set(t,s)),s.push(i),i}box(e,t,n,r,i,a,o,s,c=0,l=0,u=0){this.add(new Oe(t,n,r),e,af.compose(cf.set(i,a,o),of.setFromEuler(sf.set(l,c,u,`YXZ`)),lf),s)}wbox(e,t,n,r,i,a,o,s,c,l=0,u=s){let d=new Oe(t,n,r),f=d.getAttribute(`uv`),p=d.getAttribute(`normal`);for(let e=0;e<f.count;e++){let i=Math.abs(p.getX(e)),a=Math.abs(p.getY(e)),[o,c]=i>.5?[r,n]:a>.5?[t,r]:[t,n];f.setXY(e,f.getX(e)*o/s,f.getY(e)*c/u)}this.add(d,e,af.compose(cf.set(i,a,o),of.setFromEuler(sf.set(0,l,0)),lf),c)}flat(e,t,n,r,i,a,o,s=0,c=0){let l=new G(t,n);if(l.rotateX(-Math.PI/2),s&&l.rotateY(s),l.translate(r,a,i),c>0){let e=l.getAttribute(`uv`),t=l.getAttribute(`position`);for(let n=0;n<e.count;n++)e.setXY(n,t.getX(n)/c,-t.getZ(n)/c)}this.add(l,e,void 0,o)}wall(e,t,n,r,i,a,o,s=0,c){let l=new G(t,n);if(c){let e=l.getAttribute(`uv`);for(let t=0;t<e.count;t++)e.setXY(t,c[0]+e.getX(t)*(c[2]-c[0]),c[1]+e.getY(t)*(c[3]-c[1]))}this.add(l,e,af.compose(cf.set(r,i,a),of.setFromEuler(sf.set(0,s,0)),lf),o)}cyl(e,t,n,r,i,a,o,s,c=10,l=!1){let u=new re(t,n,r,c,1,l);u.translate(i,a+r/2,o),this.add(u,e,void 0,s)}bar(e,t,n,r,i,a,o,s,c,l=6){let u=new N(i-t,a-n,o-r),d=u.length();if(d<1e-4)return;let f=new re(s,s,d,l,1,!0);this.add(f,e,af.compose(cf.set((t+i)/2,(n+a)/2,(r+o)/2),of.setFromUnitVectors(new N(0,1,0),u.normalize()),lf),c)}addObject(e){e.updateMatrixWorld(!0),e.traverse(e=>{e instanceof H&&!Array.isArray(e.material)&&(this.add(e.geometry.clone(),e.material,e.matrixWorld),e.geometry.dispose())})}get materials(){return this.by.size}build(e=new Ke,t={}){for(let[n,r]of this.by){let i=r.length===1?r[0]:rt(r,!1);if(!i)continue;if(r.length>1)for(let e of r)e.dispose();let a={cast:!0,receive:!0,...t,...this.opts.get(n)},o=new H(i,n);o.castShadow=!!a.cast,o.receiveShadow=!!a.receive,a.order!==void 0&&(o.renderOrder=a.order),o.name=a.name??(n.name?`Batch:${n.name}`:`Batch`),e.add(o)}return this.by.clear(),e}},df=Ro.interior,ff=.716,pf=e=>df.departments[e]??df.departments.grocery;function mf(e){let t=Math.min(1,Math.max(0,(df.aisle.showWithinM+df.aisle.dropOverM-e)/df.aisle.dropOverM));return t*t*(3-2*t)}function hf(e,t,n=0){if(Math.hypot(e,t)<.001)return n;let r=Math.atan2(-e,-t)/(Math.PI/2),i=r-n;return i-=Math.round(i/4)*4,Math.abs(i)<.62?n:(Math.round(r)%4+4)%4}function gf(e,t,n=df.aisle.fromFrontM,r=df.aisle.everyM){let i=(e.yFront-e.yBack)*t,a=n/t;if(i<df.aisle.backFromM)return[{y:e.yFront-a,from:e.yBack,to:e.yFront,end:`front`}];let o=Math.max(1,Math.round(i/r)),s=(e.yFront-e.yBack)/o,c=[];c.push({y:e.yFront-a,from:e.yFront-s,to:e.yFront,end:`front`});for(let t=1;t<o;t++)c.push({y:e.yFront-s*t,from:e.yFront-s*(t+.5),to:e.yFront-s*(t-.5),end:`mid`});return c.push({y:e.yBack+a,from:e.yBack,to:e.yBack+s,end:`back`}),c}var _f=()=>document.createElement(`canvas`).getContext(`2d`);function vf(e,t,n,r,i,a,o,s=`#fbf6ea`){e.fillStyle=s,e.beginPath(),e.arc(r,i,a,0,Math.PI*2),e.fill(),e.strokeStyle=o,e.lineWidth=Math.max(2,a*.09),e.beginPath(),e.arc(r,i,a*.9,0,Math.PI*2),e.stroke(),n===`logo`?$e(e,t,r,i,a*.55,o,s):Ze(e,n,r,i,a*.56,o)}var yf=(e,t)=>n=>`bold ${Math.round(n)}px ${e.font===`serif`||t?Qo:Zo}`,bf=e=>rs(e.accent)>.35?ns(e.primary,-.45):`#ffffff`,xf=e=>Sf[e]??e,Sf=Ro.interior.aisle.words,Cf=e=>`850 ${(e*ff/.686).toFixed(1)}px ${Da.poster}`;function wf(e,t,n,r,i,a=qe()){let o=df.aisle,s=bf(a),c=e.createLinearGradient(0,0,0,n);c.addColorStop(0,ns(a.primary,.07)),c.addColorStop(1,ns(a.primary,-.16)),e.fillStyle=c,e.fillRect(0,0,t,n);let l=t*o.numberShare,u=e.createLinearGradient(0,0,0,n);u.addColorStop(0,ns(a.accent,.16)),u.addColorStop(1,ns(a.accent,-.1)),e.fillStyle=u,e.fillRect(0,0,l,n),e.fillStyle=ts(s,.9),e.textAlign=`center`,e.textBaseline=`alphabetic`,e.font=Cf(n*.13),$o(e,n*.045),e.fillText(`AISLE`,l/2+n*.02,n*.2),$o(e,0),e.fillStyle=s;let d=as(e,String(r),n*.92,l*.86,Cf);e.fillText(String(r),l/2,n*.56+d*ff/2),e.fillStyle=ts(`#000000`,.25),e.fillRect(l,0,Math.max(2,n*.012),n);let f=(i.length?i:[`Grocery`]).slice(0,o.maxCategories).map(e=>xf(e).toUpperCase()),p=l+n*.09,m=t-p-n*.07,h=Math.max(3,f.length),g=n*.92/h,_=n/o.hM;e.textAlign=`left`;let v=Math.min(g*.74,o.capMaxM*_/ff),y=Math.max(o.capM*_/ff,Math.min(...f.map(t=>as(e,t,v,m/o.squeeze,Cf,.02,10))));f.forEach((t,r)=>{let i=n*.04+g*(r+(h-f.length)/2);e.font=Cf(y),$o(e,y*.02),e.fillStyle=`#ffffff`,e.save(),e.translate(p,i+g/2+y*ff/2),e.scale(Math.min(1,m/Math.max(1,e.measureText(t).width)),1),e.fillText(t,0,0),e.restore(),r<f.length-1&&(e.fillStyle=`rgba(255,255,255,0.2)`,e.fillRect(p,i+g-1,m,Math.max(1,n*.006)))}),$o(e,0)}function Tf(e,t,n,r,i=qe()){let a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,ns(r.board,.08)),a.addColorStop(1,ns(r.board,-.14)),e.fillStyle=a,e.fillRect(0,0,t,n),e.strokeStyle=ts(r.ink,.6),e.lineWidth=Math.max(2,n*.016),is(e,n*.07,n*.07,t-n*.14,n*.86,n*.06),e.stroke(),vf(e,i,r.icon,n*.52,n/2,n*.33,rs(r.board)>.6?r.accent:ns(r.accent,-.1));let o=n*.98,s=t-o-n*.2;e.textAlign=`center`,e.textBaseline=`alphabetic`,e.fillStyle=r.ink;let c=as(e,r.label,n*(r.sub?.46:.56),s,r.font,.05);e.fillText(r.label,o+s/2+c*.025,n*(r.sub?.56:.66)),r.sub&&(as(e,r.sub,n*.17,s,e=>`italic ${Math.round(e)}px ${Qo}`,.01),e.fillStyle=ts(r.ink,.9),e.fillText(r.sub,o+s/2,n*.8)),$o(e,0),e.fillStyle=i.accent,e.fillRect(n*.14,n*.9,t-n*.28,Math.max(2,n*.018))}function Ef(e,t,n=!1){let r=pf(e),i=r.board===`wood`?`#6f4a2c`:r.board===`enamel`?t:ns(t,-.12);return{icon:r.icon,board:i,ink:rs(i)>.6?ns(t,-.6):r.ink,font:yf(r,n)}}function Df(e,t,n){let r=e.cellM,i=e.areas.filter(e=>e.kind===`sales`),a=Math.min(...i.map(e=>e.x)),o=Math.max(...i.map(e=>e.x+e.w)),s=Math.min(...i.map(e=>e.y)),c=Math.max(...i.map(e=>e.y+e.h)),l=e.zones.filter(e=>e.y>=s&&e.y<c&&e.department===n).sort((e,t)=>t.w*t.h-e.w*e.h)[0];if(!l)return null;let u=[];return l.y===s&&u.push({len:l.w*r,a:t(l.x,l.y),b:t(l.x+l.w,l.y),n:[0,1]}),l.x===a&&u.push({len:l.h*r,a:t(l.x,l.y),b:t(l.x,l.y+l.h),n:[1,0]}),l.x+l.w===o&&u.push({len:l.h*r,a:t(l.x+l.w,l.y),b:t(l.x+l.w,l.y+l.h),n:[-1,0]}),{zone:l,wall:u.sort((e,t)=>t.len-e.len)[0]??null}}function Of(e){let t=e.layout,n=t.cellM,r=qe(),i=new Ke;i.name=`DeptSigns`;let a=new Xo(df.atlasW,df.atlasMaxH,Ro.faces.tierDetail[cd.tier]??1),o=new uf,s=new z({emissive:new V(16777215),emissiveIntensity:df.header.glow,roughness:.85,alphaTest:.5});s.name=`signFaces`;let c=new z({vertexColors:!0,roughness:.6,alphaTest:.5});c.name=`signLetterSides`,c.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
	diffuseColor.rgb = vec3(1.0);`)},c.customProgramCacheKey=()=>`deptSignSide`;let l=new z({vertexColors:!0,roughness:.62});l.name=`signBoards`;let u=new z({vertexColors:!0,roughness:.38,metalness:.8});u.name=`signCables`;let d=new z({vertexColors:!0,emissive:new V(16777215),emissiveIntensity:1.6,roughness:.5});d.name=`signGlow`,d.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
	totalEmissiveRadiance *= vColor.rgb;`)},d.customProgramCacheKey=()=>`deptSignGlow`;let f={headers:0,hanging:0,aisleMarkers:0,plates:0,cells:0,atlasMB:0},p=t.fixtures.catalog.departments.map(e=>e.id),m=_f(),h=[],g=(e,t)=>{let n=e.getAttribute(`uv`),r=[];for(let e=0;e<n.count;e++)r.push([n.getX(e),n.getY(e)]);h.push({geo:e,uv:t,unit:r})},_=(e,t,n,r,i,a,s,c,l,u=o)=>{g(u.add(new G(t,n),e,new I().makeRotationY(s).setPosition(r,i,a),l),c)},v=new uf,y=new Ke;y.name=`HangingBoards`;let b=[],S=(e,t,n,r,i,a)=>{let o=new G(e,t);o.rotateX((df.plateTiltDeg-90)*Math.PI/180),o.translate(n,r,i),o.setAttribute(`plateAt`,new x([n,i,n,i,n,i,n,i],2)),g(o,a),b.push(o),f.plates++},C=(e,t,n,r,i,a,o,s,c)=>{for(let u of[-1,1])e.box(l,t+i*2,i,r+i,a,o+u*(n+i)/2,s,c),e.box(l,i,n,r+i,a+u*(t+i)/2,o,s,c)},w=ss.build,T=new Map,E=(e,t,n,i,o,d,f,p,m,h,g,v,y,b)=>{let x=ds(t),S=`${t}|${n}|${i}|${Math.round(o*100)}`,C=ms(x.ink,r),E=T.get(S),D=T.get(`${S}|m`);E&&D||(T.set(S,E=a.cell(o*f,d*f,(e,a,o)=>Es(e,a,o,t,n,i,`ground`,``,r))),T.set(`${S}|m`,D=a.cell(o*f,d*f,(e,a,o)=>{Es(e,a,o,t,n,i,`emblem`,``,r),Es(e,a,o,t,n,i,`word`,``,r)})));let O=b?0:w.boardM,k=x.frame===`none`?ns(ms(x.bg,r),-.45):x.frame===`steel`?`#a9afb4`:ms(x.frame,r),A=x.frame===`steel`?u:l,j=b?df.hanging.rimM:.03,M=b?df.hanging.thickM:O,N=e=>[p+v[0]*e,h+v[1]*e],[P,ee]=b?[p,h]:N(y+O/2);e.box(l,o,d,M,P,m,ee,ns(ms(x.bg,r),-.4),g);for(let t of[-1,1]){e.box(A,o+j*2,j,M+j,P,m+t*(d+j)/2,ee,k,g);let[n,r]=[P+Math.cos(g)*t*(o+j)/2,ee-Math.sin(g)*t*(o+j)/2];e.box(A,j,d,M+j,n,m,r,k,g)}let te=b?.02:w.letterM,ne=b?2:w.slices,F=ns(C,rs(C)>.5?-.62:-.35);for(let t of b?[1,-1]:[1]){let n=t<0?g+Math.PI:g,r=e=>b?[p+v[0]*t*(df.hanging.thickM/2+e),h+v[1]*t*(df.hanging.thickM/2+e)]:N(y+O+e);{let[t,i]=r(.002);_(s,o,d,t,m,i,n,E,void 0,e)}for(let t=0;t<ne;t++){let[i,a]=r(.004+te*t/ne);_(c,o,d,i,m,a,n,D,F,e)}let[i,a]=r(.005+te);_(s,o,d,i,m,a,n,D,void 0,e)}},D=(e,t,n,r,i,a,s,c)=>{let f=s+ss.header.lampOutM,p=t=>[n+Math.cos(i)*e+a[0]*t,r-Math.sin(i)*e+a[1]*t],[m,h]=p((s+f)/2);o.box(u,.018,.018,f-s,m,t+.035,h,`#2b2d30`,i);let[g,_]=p(f),v=new re(.028,.085,.07,10,1,!0);o.add(v,l,new I().makeTranslation(g,t+.005,_),ns(c,rs(c)>.5?-.5:0));let y=new de(.07,10);y.rotateX(Math.PI/2),o.add(y,d,new I().makeTranslation(g,t-.026,_),df.header.wash)},O=new Set;for(let i of p){let p=e.lookOf(i);if(!p.label||O.has(i))continue;O.add(i);let h=Df(t,e.world,i);if(!h)continue;let g=h.zone,y=h.wall,b=fs(i),x=pf(i),w=p.label.toUpperCase(),T=yf(x,p.serif),{board:k,ink:A}=Ef(i,p.accent,p.serif);if(y&&y.len>=4){let t=df.header,n=e.tileCeiling,i=e.headerDrop,h=t.bulkheadM,g=y.len-.2,v=Math.atan2(y.n[0],y.n[1]),S=(y.a.x+y.b.x)/2,C=(y.a.z+y.b.z)/2,O=e=>[S+y.n[0]*e,C+y.n[1]*e],[j,M]=O(h/2);o.box(l,g,i,h,j,n-i/2,M,new V(p.paint).lerp(new V(16777215),.35),v);let[N,P]=O(h-.02);o.box(l,g,.05,.05,N,n-i-.025,P,p.accent,v);{let[e,t]=O(h*.45),r=new G(g-.1,.06);r.rotateX(Math.PI/2),o.add(r,d,new I().makeRotationY(v).setPosition(e,n-i-.002,t),df.header.wash)}if(b){let e=ss.header,t=p.label,i=p.sub??``,a=ws(m,b,t,i,e.maxAspect),s=Math.min(e.hM,g*e.maxShare/a),c=s*a,l=n-.05-s/2;E(o,b,t,i,c,s,e.pxPerM,j,l,M,v,y.n,h/2,!1),f.headers++;let _=ds(b);if(_.lamp===`goose`){let t=Math.max(2,Math.round(c/e.lampEveryM));for(let e=0;e<t;e++)D(((e+.5)/t-.5)*c,l+s/2,j,M,v,y.n,h/2,ms(_.frame===`none`?`P`:_.frame,r))}else{let[e,t]=O(h+.1);o.box(u,c*.9,.03,.03,e,l+s/2+.03,t,`#2b2d30`,v);let n=new G(c*.88,.024);n.rotateX(Math.PI/2),o.add(n,d,new I().makeRotationY(v).setPosition(e,l+s/2+.013,t),df.header.wash)}}else{let e=t.pxPerM,y=t.letterM*e,b=t.iconM*e,S=.16*e;m.font=T(y/ff),$o(m,y/ff*.06);let C=Math.ceil(m.measureText(w).width),E=Math.ceil(b+S+C+.1*e),D=Math.ceil(b+.04*e),j=a.cell(E,D,(e,t,n)=>{vf(e,r,x.icon,b/2+2,n/2,b/2-2,ns(p.accent,-.1)),e.font=T(y/ff),$o(e,y/ff*.06),e.textAlign=`left`,e.textBaseline=`alphabetic`,e.fillStyle=A,e.fillText(w,b+S,n/2+y/2,t-b-S-4),$o(e,0)}),M=Math.min(1,g*t.maxShare/(E/e+.5)),N=E/e*M,P=D/e*M,ee=n-i/2,te=N+.5*M,ne=Math.min(i-.16,P+.08),[F,re]=O(h+.02);o.box(l,te,ne,.04,F,ee,re,k,v);let[L,ie]=O(h+.043),ae=x.board===`enamel`?`#f4f1ea`:ns(k,.42);for(let e of[-1,1])o.box(l,te+.03,.035,.05,L,ee+e*(ne/2-.0175),ie,ae,v);for(let e=0;e<t.slices;e++){let[n,r]=O(h+.042+t.depthM*e/t.slices);_(c,N,P,n,ee,r,v,j,ns(A,rs(A)>.5?-.74:.35))}let[R,oe]=O(h+.044+t.depthM);_(s,N,P,R,ee,oe,v,j);let[se,ce]=O(h+.075);o.box(u,te*.92,t.barM,t.barM,se,ee+ne/2+t.barM,ce,`#2b2d30`,v);{let e=new G(te*.9,t.barM*.8);e.rotateX(Math.PI/2),o.add(e,d,new I().makeRotationY(v).setPosition(se,ee+ne/2+t.barM/2-.002,ce),df.header.wash)}f.headers++}}let j=df.hanging;if(y&&y.len>=4&&Math.min(g.w,g.h)*n<j.minZoneM)continue;let M=e.world(g.x+g.w/2,g.y+g.h/2),N=Math.min(j.maxW,Math.max(j.minW,Math.min(g.w,g.h)*n*.9)),P=N/j.aspect,ee=p.sub??``;if(b)E(v,b,p.label,ee,N,P,j.pxPerM,M.x,j.y,M.z,0,[0,1],j.thickM/2,!0);else{let e=a.cell(N*j.pxPerM,P*j.pxPerM,(e,t,n)=>Tf(e,t,n,{label:w,sub:ee,icon:x.icon,board:k,ink:A,accent:p.accent,font:T},r)),t=ns(k,rs(k)>.6?-.55:-.45);v.box(l,N,P,j.thickM,M.x,j.y,M.z,t),C(v,N,P,j.thickM,j.rimM,M.x,j.y,M.z,t),_(s,N,P,M.x,j.y,M.z+j.thickM/2+.002,0,e,void 0,v),_(s,N,P,M.x,j.y,M.z-j.thickM/2-.002,Math.PI,e,void 0,v)}let te=j.y+P/2+.03;for(let t of[-N*.4,N*.4])v.box(u,j.cableM,e.tileCeiling-te,j.cableM,M.x+t,te+(e.tileCeiling-te)/2,M.z,`#8a8d90`),v.box(u,.05,.02,.03,M.x+t,te-.01,M.z,`#c9ccce`);if(b){let e=j.plate,t=e.pxPerM,n=e.dM*t,i=n*e.capShare,o=ds(b),s=ms(o.bg,r),c=rs(s)>.55?ns(ms(o.ink,r),rs(ms(o.ink,r))>.4?-.55:0):`#ffffff`,l=Math.min(e.maxW*t,ys(m,`poster`,w)*i+n*1.45);S(l/t,e.dM,M.x,e.y,M.z,a.cell(l,n,(e,t,n)=>{is(e,0,0,t,n,n*.2),e.fillStyle=ns(s,-.45),e.fill(),is(e,n*.06,n*.06,t-n*.12,n*.88,n*.15),e.fillStyle=s,e.fill(),Ta(e,o.emblem,n*.56,n/2,n*.32,ms(o.mark[0],r),ms(o.mark[1],r),s);let a=n*.98,l=t-a-n*.24,u=ys(e,`poster`,w);bs(e,`poster`,w,a+l/2,n/2,Math.min(i,l/u),c)}))}else{let e=j.plate,t=e.pxPerM,n=e.dM*t,i=n*e.capShare;m.font=T(i/ff),$o(m,i/ff*.04);let o=Math.min(e.maxW*t,m.measureText(w).width+n*1.45),s=a.cell(o,n,(e,t,n)=>{is(e,0,0,t,n,n*.2),e.fillStyle=ns(k,-.45),e.fill(),is(e,n*.06,n*.06,t-n*.12,n*.88,n*.15),e.fillStyle=k,e.fill(),e.strokeStyle=ts(A,.75),e.lineWidth=n*.03,is(e,n*.12,n*.12,t-n*.24,n*.76,n*.1),e.stroke(),vf(e,r,x.icon,n*.56,n/2,n*.31,ns(p.accent,-.1));let a=n*.98,o=t-a-n*.3;e.textAlign=`left`,e.textBaseline=`alphabetic`,e.fillStyle=A,e.font=T(i/ff),$o(e,i/ff*.04),e.translate(a,n/2+i/2),e.scale(Math.min(1,o/Math.max(1,e.measureText(w).width)),1),e.fillText(w,0,0),$o(e,0)});S(o/t,e.dM,M.x,e.y,M.z,s)}f.hanging++}let k=[],A=df.aisle,j=A.plate,M=bf(r),ee=new Map,te=(e,t)=>{let n=`${e}|${t.join(`|`)}`,i=ee.get(n);return i||(i=a.cell(A.wM*A.pxPerM,A.hM*A.pxPerM,(n,i,a)=>wf(n,i,a,e,t,r)),ee.set(n,i),i)},ne=e=>{let t=`top|${e}`,n=ee.get(t);return n||(n=a.cell(j.wM*j.pxPerM,j.dM*j.pxPerM,(t,n,i)=>{is(t,0,0,n,i,i*.2),t.fillStyle=ns(r.primary,-.3),t.fill(),is(t,i*.075,i*.075,n-i*.15,i*.85,i*.14),t.fillStyle=r.accent,t.fill(),t.fillStyle=M,t.textAlign=`center`,t.textBaseline=`alphabetic`;let a=as(t,String(e),i*1.12,n*.78,e=>`bold ${Math.round(e)}px ${Zo}`);t.lineJoin=`round`,t.strokeStyle=M,t.lineWidth=a*.05,t.strokeText(String(e),n/2,i/2+a*ff/2),t.fillText(String(e),n/2,i/2+a*ff/2)}),ee.set(t,n),n)},F=ns(r.primary,-.55);for(let t of e.aisles)for(let r of gf(t,n)){let n=e.categoriesOf(t.sides.filter(e=>e.y>=r.from-.5&&e.y<=r.to+.5).flatMap(e=>e.skus)),i=e.world(t.x,r.y),a=A.bottomM+A.hM/2,o=te(t.n,n.length?n:e.categoriesOf(t.sides.flatMap(e=>e.skus))),c=r.end===`front`?v:new uf;c.box(l,A.wM,A.hM,A.thickM,i.x,a,i.z,F),C(c,A.wM,A.hM,A.thickM,A.rimM,i.x,a,i.z,F),_(s,A.wM,A.hM,i.x,a,i.z+A.thickM/2+.002,0,o,void 0,c),_(s,A.wM,A.hM,i.x,a,i.z-A.thickM/2-.002,Math.PI,o,void 0,c),r.end===`front`&&S(j.wM,j.dM,i.x,j.y,i.z,ne(t.n));let d=a+A.hM/2+.025;for(let t of[-A.wM*.4,A.wM*.4])c.box(u,A.cableM,e.tileCeiling-d,A.cableM,i.x+t,d+(e.tileCeiling-d)/2,i.z,`#8a8d90`);c!==v&&k.push({x:i.x,z:i.z,batch:c,group:new Ke}),f.aisleMarkers++}let L=a.build();s.map=L,s.emissiveMap=L,c.map=L;for(let e of h){let t=e.geo.getAttribute(`uv`);for(let n=0;n<t.count;n++){let[r,i]=e.unit[n];t.setXY(n,e.uv[0]+r*(e.uv[2]-e.uv[0]),e.uv[1]+i*(e.uv[3]-e.uv[1]))}}o.build(i,{cast:!1,receive:!1}),v.build(y,{cast:!1,receive:!1}),i.add(y);for(let e of k)e.batch.build(e.group,{cast:!1,receive:!1}),e.group.name=`DeepMarker`,e.group.visible=!1,y.add(e.group);let ie=new N,ae=null;y.traverse(e=>{!ae&&e instanceof H&&e.parent===y&&(ae=e)});let R=(t,n)=>{for(let r of k){let i=mf(Math.hypot(r.x-t,r.z-n));r.group.visible=i>.01,r.group.scale.y=Math.max(.01,i),r.group.position.y=e.tileCeiling*(1-r.group.scale.y)}};if(ae&&k.length){let e=ae;e.frustumCulled=!1,e.onBeforeRender=(t,n,r)=>{e.worldToLocal(r.getWorldPosition(ie)),R(ie.x,ie.z)}}let oe={value:new P(1,0)},se=0,ce=new N,le=new z({color:new V(16777215).multiplyScalar(j.shade),map:L,emissive:new V(16777215),emissiveMap:L,emissiveIntensity:j.glow,roughness:.6,alphaTest:.5});le.name=`signPlates`,le.onBeforeCompile=e=>{e.uniforms.plateTurn=oe,e.vertexShader=`attribute vec2 plateAt;\nuniform vec2 plateTurn;\n${e.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
	{ vec2 q = transformed.xz - plateAt; transformed.xz = plateAt + vec2(q.x * plateTurn.x + q.y * plateTurn.y, q.y * plateTurn.x - q.x * plateTurn.y); }`)},le.customProgramCacheKey=()=>`signPlates`;let ue=null;if(b.length){ue=new H(rt(b,!1),le);for(let e of b)e.dispose();ue.name=`SignPlates`,ue.visible=!1,ue.castShadow=ue.receiveShadow=!1,i.add(ue),ue.onBeforeRender=(e,t,n)=>{n.getWorldDirection(ce),se=hf(ce.x,ce.z,se),oe.value.set(Math.round(Math.cos(se*Math.PI/2)),Math.round(Math.sin(se*Math.PI/2)))}}return f.cells=a.cells,f.atlasMB=a.mb,i.userData.stats=f,{group:i,stats:f,setAbove(e){y.visible=!e,ue&&(ue.visible=e)},dispose(){i.traverse(e=>{e instanceof H&&e.geometry.dispose()}),a.dispose();for(let e of[s,c,l,u,d,le])e.dispose()}}}var kf={_comment:`Default store identity. Player customization overwrites these at runtime (GAME_DESIGN 7.8). Private label products take the store name and logo.`,name:`Oakmont Market`,shortName:`Oakmont`,tagline:`Fresh for the neighborhood`,primary:`#1f4d3a`,secondary:`#f2e9d8`,accent:`#d9a441`,logo:`oak`,privateLabel:{standard:`Oakmont`,premium:`Oakmont Reserve`,value:`Oakmont Everyday`}};export{ku as $,q as $n,is as $t,Hd as A,Y as An,qs as At,cd as B,qi as Bn,ms as Bt,Dd as C,Ya as Cn,Wc as Ct,Id as D,Ta as Dn,Mc as Dt,zd as E,Oa as En,Ys as Et,Ld as F,la as Fn,Ms as Ft,Au as G,Xi as Gn,Qo as Gt,rd as H,Qi as Hn,ds as Ht,hd as I,aa as In,ss as It,Su as J,Vi as Jn,Yo as Jt,Ou as K,Ki as Kn,Ro as Kt,Cd as L,da as Ln,Es as Lt,Rd as M,wa as Mn,Is as Mt,Fd as N,va as Nn,Ps as Nt,kd as O,sa as On,Pc as Ot,Vd as P,ba as Pn,Ls as Pt,Cu as Q,Nt as Qn,ts as Qt,xd as R,fa as Rn,Ss as Rt,Ed as S,Wa as Sn,Bc as St,Ad as T,Fa as Tn,Hc as Tt,Zu as U,Zi as Un,ys as Ut,id as V,na as Vn,fs as Vt,Gu as W,$i as Wn,Zo as Wt,Nu as X,Ii as Xn,Jo as Xt,Mu as Y,Wi as Yn,as as Yt,Pu as Z,ki as Zn,rs as Zt,Jd as _,ao as _n,tu as _t,Tf as a,oo as an,Iu as at,Ud as b,Ja as bn,rl as bt,uf as c,vo as cn,Lu as ct,ef as d,Fo as dn,hu as dt,ns as en,ft as er,bu as et,$d as f,Io as fn,gu as ft,Kd as g,So as gn,iu as gt,Qd as h,Mo as hn,zl as ht,wf as i,$o as in,ju as it,Md as j,ua as jn,Ks as jt,Pd as k,oa as kn,Ws as kt,Wd as l,_o as ln,yu as lt,qd as m,No as mn,pu as mt,Of as n,Ko as nn,Di as nr,Fu as nt,xf as o,Co as on,Eu as ot,Gd as p,Po as pn,fu as pt,Du as q,Gi as qn,Xo as qt,Ef as r,qo as rn,Ju as rt,Df as s,yo as sn,xu as st,kf as t,Go as tn,J as tr,zu as tt,Xd as u,bo as un,_u as ut,Zd as v,io as vn,ru as vt,jd as w,Da as wn,Lc as wt,Bd as x,Xa as xn,nl as xt,tf as y,Ga as yn,nu as yt,Sd as z,ia as zn,bs as zt};