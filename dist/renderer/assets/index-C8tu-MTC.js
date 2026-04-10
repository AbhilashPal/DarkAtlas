(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const a of l.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(i){if(i.ep)return;i.ep=!0;const l=n(i);fetch(i.href,l)}})();function Gs(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ys={exports:{}},Ti={},Ks={exports:{}},H={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vr=Symbol.for("react.element"),kd=Symbol.for("react.portal"),bd=Symbol.for("react.fragment"),jd=Symbol.for("react.strict_mode"),Sd=Symbol.for("react.profiler"),Nd=Symbol.for("react.provider"),Cd=Symbol.for("react.context"),zd=Symbol.for("react.forward_ref"),Ed=Symbol.for("react.suspense"),Md=Symbol.for("react.memo"),Id=Symbol.for("react.lazy"),ba=Symbol.iterator;function _d(e){return e===null||typeof e!="object"?null:(e=ba&&e[ba]||e["@@iterator"],typeof e=="function"?e:null)}var Qs={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Xs=Object.assign,Zs={};function Cn(e,t,n){this.props=e,this.context=t,this.refs=Zs,this.updater=n||Qs}Cn.prototype.isReactComponent={};Cn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Cn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Js(){}Js.prototype=Cn.prototype;function No(e,t,n){this.props=e,this.context=t,this.refs=Zs,this.updater=n||Qs}var Co=No.prototype=new Js;Co.constructor=No;Xs(Co,Cn.prototype);Co.isPureReactComponent=!0;var ja=Array.isArray,qs=Object.prototype.hasOwnProperty,zo={current:null},ec={key:!0,ref:!0,__self:!0,__source:!0};function tc(e,t,n){var r,i={},l=null,a=null;if(t!=null)for(r in t.ref!==void 0&&(a=t.ref),t.key!==void 0&&(l=""+t.key),t)qs.call(t,r)&&!ec.hasOwnProperty(r)&&(i[r]=t[r]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var c=Array(s),u=0;u<s;u++)c[u]=arguments[u+2];i.children=c}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)i[r]===void 0&&(i[r]=s[r]);return{$$typeof:vr,type:e,key:l,ref:a,props:i,_owner:zo.current}}function Pd(e,t){return{$$typeof:vr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Eo(e){return typeof e=="object"&&e!==null&&e.$$typeof===vr}function Td(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Sa=/\/+/g;function Ji(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Td(""+e.key):t.toString(36)}function Qr(e,t,n,r,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(l){case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case vr:case kd:a=!0}}if(a)return a=e,i=i(a),e=r===""?"."+Ji(a,0):r,ja(i)?(n="",e!=null&&(n=e.replace(Sa,"$&/")+"/"),Qr(i,t,n,"",function(u){return u})):i!=null&&(Eo(i)&&(i=Pd(i,n+(!i.key||a&&a.key===i.key?"":(""+i.key).replace(Sa,"$&/")+"/")+e)),t.push(i)),1;if(a=0,r=r===""?".":r+":",ja(e))for(var s=0;s<e.length;s++){l=e[s];var c=r+Ji(l,s);a+=Qr(l,t,n,c,i)}else if(c=_d(e),typeof c=="function")for(e=c.call(e),s=0;!(l=e.next()).done;)l=l.value,c=r+Ji(l,s++),a+=Qr(l,t,n,c,i);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return a}function Sr(e,t,n){if(e==null)return e;var r=[],i=0;return Qr(e,r,"","",function(l){return t.call(n,l,i++)}),r}function Dd(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ke={current:null},Xr={transition:null},Ld={ReactCurrentDispatcher:ke,ReactCurrentBatchConfig:Xr,ReactCurrentOwner:zo};function nc(){throw Error("act(...) is not supported in production builds of React.")}H.Children={map:Sr,forEach:function(e,t,n){Sr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Sr(e,function(){t++}),t},toArray:function(e){return Sr(e,function(t){return t})||[]},only:function(e){if(!Eo(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};H.Component=Cn;H.Fragment=bd;H.Profiler=Sd;H.PureComponent=No;H.StrictMode=jd;H.Suspense=Ed;H.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ld;H.act=nc;H.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Xs({},e.props),i=e.key,l=e.ref,a=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,a=zo.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(c in t)qs.call(t,c)&&!ec.hasOwnProperty(c)&&(r[c]=t[c]===void 0&&s!==void 0?s[c]:t[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){s=Array(c);for(var u=0;u<c;u++)s[u]=arguments[u+2];r.children=s}return{$$typeof:vr,type:e.type,key:i,ref:l,props:r,_owner:a}};H.createContext=function(e){return e={$$typeof:Cd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Nd,_context:e},e.Consumer=e};H.createElement=tc;H.createFactory=function(e){var t=tc.bind(null,e);return t.type=e,t};H.createRef=function(){return{current:null}};H.forwardRef=function(e){return{$$typeof:zd,render:e}};H.isValidElement=Eo;H.lazy=function(e){return{$$typeof:Id,_payload:{_status:-1,_result:e},_init:Dd}};H.memo=function(e,t){return{$$typeof:Md,type:e,compare:t===void 0?null:t}};H.startTransition=function(e){var t=Xr.transition;Xr.transition={};try{e()}finally{Xr.transition=t}};H.unstable_act=nc;H.useCallback=function(e,t){return ke.current.useCallback(e,t)};H.useContext=function(e){return ke.current.useContext(e)};H.useDebugValue=function(){};H.useDeferredValue=function(e){return ke.current.useDeferredValue(e)};H.useEffect=function(e,t){return ke.current.useEffect(e,t)};H.useId=function(){return ke.current.useId()};H.useImperativeHandle=function(e,t,n){return ke.current.useImperativeHandle(e,t,n)};H.useInsertionEffect=function(e,t){return ke.current.useInsertionEffect(e,t)};H.useLayoutEffect=function(e,t){return ke.current.useLayoutEffect(e,t)};H.useMemo=function(e,t){return ke.current.useMemo(e,t)};H.useReducer=function(e,t,n){return ke.current.useReducer(e,t,n)};H.useRef=function(e){return ke.current.useRef(e)};H.useState=function(e){return ke.current.useState(e)};H.useSyncExternalStore=function(e,t,n){return ke.current.useSyncExternalStore(e,t,n)};H.useTransition=function(){return ke.current.useTransition()};H.version="18.3.1";Ks.exports=H;var S=Ks.exports;const Mo=Gs(S);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rd=S,Ad=Symbol.for("react.element"),Od=Symbol.for("react.fragment"),Fd=Object.prototype.hasOwnProperty,$d=Rd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ud={key:!0,ref:!0,__self:!0,__source:!0};function rc(e,t,n){var r,i={},l=null,a=null;n!==void 0&&(l=""+n),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(a=t.ref);for(r in t)Fd.call(t,r)&&!Ud.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:Ad,type:e,key:l,ref:a,props:i,_owner:$d.current}}Ti.Fragment=Od;Ti.jsx=rc;Ti.jsxs=rc;Ys.exports=Ti;var o=Ys.exports,El={},ic={exports:{}},Pe={},lc={exports:{}},oc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(_,D){var A=_.length;_.push(D);e:for(;0<A;){var V=A-1>>>1,Z=_[V];if(0<i(Z,D))_[V]=D,_[A]=Z,A=V;else break e}}function n(_){return _.length===0?null:_[0]}function r(_){if(_.length===0)return null;var D=_[0],A=_.pop();if(A!==D){_[0]=A;e:for(var V=0,Z=_.length,Pt=Z>>>1;V<Pt;){var Tt=2*(V+1)-1,Zi=_[Tt],Dt=Tt+1,jr=_[Dt];if(0>i(Zi,A))Dt<Z&&0>i(jr,Zi)?(_[V]=jr,_[Dt]=A,V=Dt):(_[V]=Zi,_[Tt]=A,V=Tt);else if(Dt<Z&&0>i(jr,A))_[V]=jr,_[Dt]=A,V=Dt;else break e}}return D}function i(_,D){var A=_.sortIndex-D.sortIndex;return A!==0?A:_.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var a=Date,s=a.now();e.unstable_now=function(){return a.now()-s}}var c=[],u=[],h=1,g=null,m=3,x=!1,y=!1,k=!1,j=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function d(_){for(var D=n(u);D!==null;){if(D.callback===null)r(u);else if(D.startTime<=_)r(u),D.sortIndex=D.expirationTime,t(c,D);else break;D=n(u)}}function w(_){if(k=!1,d(_),!y)if(n(c)!==null)y=!0,z(E);else{var D=n(u);D!==null&&F(w,D.startTime-_)}}function E(_,D){y=!1,k&&(k=!1,f(L),L=-1),x=!0;var A=m;try{for(d(D),g=n(c);g!==null&&(!(g.expirationTime>D)||_&&!O());){var V=g.callback;if(typeof V=="function"){g.callback=null,m=g.priorityLevel;var Z=V(g.expirationTime<=D);D=e.unstable_now(),typeof Z=="function"?g.callback=Z:g===n(c)&&r(c),d(D)}else r(c);g=n(c)}if(g!==null)var Pt=!0;else{var Tt=n(u);Tt!==null&&F(w,Tt.startTime-D),Pt=!1}return Pt}finally{g=null,m=A,x=!1}}var b=!1,I=null,L=-1,N=5,v=-1;function O(){return!(e.unstable_now()-v<N)}function T(){if(I!==null){var _=e.unstable_now();v=_;var D=!0;try{D=I(!0,_)}finally{D?C():(b=!1,I=null)}}else b=!1}var C;if(typeof p=="function")C=function(){p(T)};else if(typeof MessageChannel<"u"){var U=new MessageChannel,B=U.port2;U.port1.onmessage=T,C=function(){B.postMessage(null)}}else C=function(){j(T,0)};function z(_){I=_,b||(b=!0,C())}function F(_,D){L=j(function(){_(e.unstable_now())},D)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(_){_.callback=null},e.unstable_continueExecution=function(){y||x||(y=!0,z(E))},e.unstable_forceFrameRate=function(_){0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<_?Math.floor(1e3/_):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(_){switch(m){case 1:case 2:case 3:var D=3;break;default:D=m}var A=m;m=D;try{return _()}finally{m=A}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(_,D){switch(_){case 1:case 2:case 3:case 4:case 5:break;default:_=3}var A=m;m=_;try{return D()}finally{m=A}},e.unstable_scheduleCallback=function(_,D,A){var V=e.unstable_now();switch(typeof A=="object"&&A!==null?(A=A.delay,A=typeof A=="number"&&0<A?V+A:V):A=V,_){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=A+Z,_={id:h++,callback:D,priorityLevel:_,startTime:A,expirationTime:Z,sortIndex:-1},A>V?(_.sortIndex=A,t(u,_),n(c)===null&&_===n(u)&&(k?(f(L),L=-1):k=!0,F(w,A-V))):(_.sortIndex=Z,t(c,_),y||x||(y=!0,z(E))),_},e.unstable_shouldYield=O,e.unstable_wrapCallback=function(_){var D=m;return function(){var A=m;m=D;try{return _.apply(this,arguments)}finally{m=A}}}})(oc);lc.exports=oc;var Bd=lc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hd=S,_e=Bd;function M(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ac=new Set,Jn={};function Qt(e,t){vn(e,t),vn(e+"Capture",t)}function vn(e,t){for(Jn[e]=t,e=0;e<t.length;e++)ac.add(t[e])}var ot=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ml=Object.prototype.hasOwnProperty,Vd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Na={},Ca={};function Wd(e){return Ml.call(Ca,e)?!0:Ml.call(Na,e)?!1:Vd.test(e)?Ca[e]=!0:(Na[e]=!0,!1)}function Gd(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Yd(e,t,n,r){if(t===null||typeof t>"u"||Gd(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function be(e,t,n,r,i,l,a){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=a}var fe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){fe[e]=new be(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];fe[t]=new be(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){fe[e]=new be(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){fe[e]=new be(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){fe[e]=new be(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){fe[e]=new be(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){fe[e]=new be(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){fe[e]=new be(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){fe[e]=new be(e,5,!1,e.toLowerCase(),null,!1,!1)});var Io=/[\-:]([a-z])/g;function _o(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Io,_o);fe[t]=new be(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Io,_o);fe[t]=new be(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Io,_o);fe[t]=new be(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){fe[e]=new be(e,1,!1,e.toLowerCase(),null,!1,!1)});fe.xlinkHref=new be("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){fe[e]=new be(e,1,!1,e.toLowerCase(),null,!0,!0)});function Po(e,t,n,r){var i=fe.hasOwnProperty(t)?fe[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Yd(t,n,i,r)&&(n=null),r||i===null?Wd(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var ut=Hd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Nr=Symbol.for("react.element"),qt=Symbol.for("react.portal"),en=Symbol.for("react.fragment"),To=Symbol.for("react.strict_mode"),Il=Symbol.for("react.profiler"),sc=Symbol.for("react.provider"),cc=Symbol.for("react.context"),Do=Symbol.for("react.forward_ref"),_l=Symbol.for("react.suspense"),Pl=Symbol.for("react.suspense_list"),Lo=Symbol.for("react.memo"),ft=Symbol.for("react.lazy"),uc=Symbol.for("react.offscreen"),za=Symbol.iterator;function Mn(e){return e===null||typeof e!="object"?null:(e=za&&e[za]||e["@@iterator"],typeof e=="function"?e:null)}var te=Object.assign,qi;function An(e){if(qi===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);qi=t&&t[1]||""}return`
`+qi+e}var el=!1;function tl(e,t){if(!e||el)return"";el=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var i=u.stack.split(`
`),l=r.stack.split(`
`),a=i.length-1,s=l.length-1;1<=a&&0<=s&&i[a]!==l[s];)s--;for(;1<=a&&0<=s;a--,s--)if(i[a]!==l[s]){if(a!==1||s!==1)do if(a--,s--,0>s||i[a]!==l[s]){var c=`
`+i[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=s);break}}}finally{el=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?An(e):""}function Kd(e){switch(e.tag){case 5:return An(e.type);case 16:return An("Lazy");case 13:return An("Suspense");case 19:return An("SuspenseList");case 0:case 2:case 15:return e=tl(e.type,!1),e;case 11:return e=tl(e.type.render,!1),e;case 1:return e=tl(e.type,!0),e;default:return""}}function Tl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case en:return"Fragment";case qt:return"Portal";case Il:return"Profiler";case To:return"StrictMode";case _l:return"Suspense";case Pl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case cc:return(e.displayName||"Context")+".Consumer";case sc:return(e._context.displayName||"Context")+".Provider";case Do:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Lo:return t=e.displayName||null,t!==null?t:Tl(e.type)||"Memo";case ft:t=e._payload,e=e._init;try{return Tl(e(t))}catch{}}return null}function Qd(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Tl(t);case 8:return t===To?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function zt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function dc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Xd(e){var t=dc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(a){r=""+a,l.call(this,a)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Cr(e){e._valueTracker||(e._valueTracker=Xd(e))}function pc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=dc(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ai(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Dl(e,t){var n=t.checked;return te({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Ea(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=zt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function fc(e,t){t=t.checked,t!=null&&Po(e,"checked",t,!1)}function Ll(e,t){fc(e,t);var n=zt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Rl(e,t.type,n):t.hasOwnProperty("defaultValue")&&Rl(e,t.type,zt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ma(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Rl(e,t,n){(t!=="number"||ai(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var On=Array.isArray;function pn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+zt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Al(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(M(91));return te({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ia(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(M(92));if(On(n)){if(1<n.length)throw Error(M(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:zt(n)}}function hc(e,t){var n=zt(t.value),r=zt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function _a(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function mc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ol(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?mc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var zr,gc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(zr=zr||document.createElement("div"),zr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=zr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function qn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Bn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Zd=["Webkit","ms","Moz","O"];Object.keys(Bn).forEach(function(e){Zd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Bn[t]=Bn[e]})});function xc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Bn.hasOwnProperty(e)&&Bn[e]?(""+t).trim():t+"px"}function vc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=xc(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var Jd=te({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Fl(e,t){if(t){if(Jd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(M(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(M(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(M(61))}if(t.style!=null&&typeof t.style!="object")throw Error(M(62))}}function $l(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ul=null;function Ro(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Bl=null,fn=null,hn=null;function Pa(e){if(e=kr(e)){if(typeof Bl!="function")throw Error(M(280));var t=e.stateNode;t&&(t=Oi(t),Bl(e.stateNode,e.type,t))}}function yc(e){fn?hn?hn.push(e):hn=[e]:fn=e}function wc(){if(fn){var e=fn,t=hn;if(hn=fn=null,Pa(e),t)for(e=0;e<t.length;e++)Pa(t[e])}}function kc(e,t){return e(t)}function bc(){}var nl=!1;function jc(e,t,n){if(nl)return e(t,n);nl=!0;try{return kc(e,t,n)}finally{nl=!1,(fn!==null||hn!==null)&&(bc(),wc())}}function er(e,t){var n=e.stateNode;if(n===null)return null;var r=Oi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(M(231,t,typeof n));return n}var Hl=!1;if(ot)try{var In={};Object.defineProperty(In,"passive",{get:function(){Hl=!0}}),window.addEventListener("test",In,In),window.removeEventListener("test",In,In)}catch{Hl=!1}function qd(e,t,n,r,i,l,a,s,c){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(h){this.onError(h)}}var Hn=!1,si=null,ci=!1,Vl=null,ep={onError:function(e){Hn=!0,si=e}};function tp(e,t,n,r,i,l,a,s,c){Hn=!1,si=null,qd.apply(ep,arguments)}function np(e,t,n,r,i,l,a,s,c){if(tp.apply(this,arguments),Hn){if(Hn){var u=si;Hn=!1,si=null}else throw Error(M(198));ci||(ci=!0,Vl=u)}}function Xt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Sc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ta(e){if(Xt(e)!==e)throw Error(M(188))}function rp(e){var t=e.alternate;if(!t){if(t=Xt(e),t===null)throw Error(M(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var l=i.alternate;if(l===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===n)return Ta(i),e;if(l===r)return Ta(i),t;l=l.sibling}throw Error(M(188))}if(n.return!==r.return)n=i,r=l;else{for(var a=!1,s=i.child;s;){if(s===n){a=!0,n=i,r=l;break}if(s===r){a=!0,r=i,n=l;break}s=s.sibling}if(!a){for(s=l.child;s;){if(s===n){a=!0,n=l,r=i;break}if(s===r){a=!0,r=l,n=i;break}s=s.sibling}if(!a)throw Error(M(189))}}if(n.alternate!==r)throw Error(M(190))}if(n.tag!==3)throw Error(M(188));return n.stateNode.current===n?e:t}function Nc(e){return e=rp(e),e!==null?Cc(e):null}function Cc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Cc(e);if(t!==null)return t;e=e.sibling}return null}var zc=_e.unstable_scheduleCallback,Da=_e.unstable_cancelCallback,ip=_e.unstable_shouldYield,lp=_e.unstable_requestPaint,re=_e.unstable_now,op=_e.unstable_getCurrentPriorityLevel,Ao=_e.unstable_ImmediatePriority,Ec=_e.unstable_UserBlockingPriority,ui=_e.unstable_NormalPriority,ap=_e.unstable_LowPriority,Mc=_e.unstable_IdlePriority,Di=null,Je=null;function sp(e){if(Je&&typeof Je.onCommitFiberRoot=="function")try{Je.onCommitFiberRoot(Di,e,void 0,(e.current.flags&128)===128)}catch{}}var Ge=Math.clz32?Math.clz32:dp,cp=Math.log,up=Math.LN2;function dp(e){return e>>>=0,e===0?32:31-(cp(e)/up|0)|0}var Er=64,Mr=4194304;function Fn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function di(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,l=e.pingedLanes,a=n&268435455;if(a!==0){var s=a&~i;s!==0?r=Fn(s):(l&=a,l!==0&&(r=Fn(l)))}else a=n&~i,a!==0?r=Fn(a):l!==0&&(r=Fn(l));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,l=t&-t,i>=l||i===16&&(l&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ge(t),i=1<<n,r|=e[n],t&=~i;return r}function pp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fp(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes;0<l;){var a=31-Ge(l),s=1<<a,c=i[a];c===-1?(!(s&n)||s&r)&&(i[a]=pp(s,t)):c<=t&&(e.expiredLanes|=s),l&=~s}}function Wl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ic(){var e=Er;return Er<<=1,!(Er&4194240)&&(Er=64),e}function rl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function yr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ge(t),e[t]=n}function hp(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-Ge(n),l=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~l}}function Oo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ge(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var Y=0;function _c(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Pc,Fo,Tc,Dc,Lc,Gl=!1,Ir=[],yt=null,wt=null,kt=null,tr=new Map,nr=new Map,mt=[],mp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function La(e,t){switch(e){case"focusin":case"focusout":yt=null;break;case"dragenter":case"dragleave":wt=null;break;case"mouseover":case"mouseout":kt=null;break;case"pointerover":case"pointerout":tr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":nr.delete(t.pointerId)}}function _n(e,t,n,r,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[i]},t!==null&&(t=kr(t),t!==null&&Fo(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function gp(e,t,n,r,i){switch(t){case"focusin":return yt=_n(yt,e,t,n,r,i),!0;case"dragenter":return wt=_n(wt,e,t,n,r,i),!0;case"mouseover":return kt=_n(kt,e,t,n,r,i),!0;case"pointerover":var l=i.pointerId;return tr.set(l,_n(tr.get(l)||null,e,t,n,r,i)),!0;case"gotpointercapture":return l=i.pointerId,nr.set(l,_n(nr.get(l)||null,e,t,n,r,i)),!0}return!1}function Rc(e){var t=Ft(e.target);if(t!==null){var n=Xt(t);if(n!==null){if(t=n.tag,t===13){if(t=Sc(n),t!==null){e.blockedOn=t,Lc(e.priority,function(){Tc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Zr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Yl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ul=r,n.target.dispatchEvent(r),Ul=null}else return t=kr(n),t!==null&&Fo(t),e.blockedOn=n,!1;t.shift()}return!0}function Ra(e,t,n){Zr(e)&&n.delete(t)}function xp(){Gl=!1,yt!==null&&Zr(yt)&&(yt=null),wt!==null&&Zr(wt)&&(wt=null),kt!==null&&Zr(kt)&&(kt=null),tr.forEach(Ra),nr.forEach(Ra)}function Pn(e,t){e.blockedOn===t&&(e.blockedOn=null,Gl||(Gl=!0,_e.unstable_scheduleCallback(_e.unstable_NormalPriority,xp)))}function rr(e){function t(i){return Pn(i,e)}if(0<Ir.length){Pn(Ir[0],e);for(var n=1;n<Ir.length;n++){var r=Ir[n];r.blockedOn===e&&(r.blockedOn=null)}}for(yt!==null&&Pn(yt,e),wt!==null&&Pn(wt,e),kt!==null&&Pn(kt,e),tr.forEach(t),nr.forEach(t),n=0;n<mt.length;n++)r=mt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<mt.length&&(n=mt[0],n.blockedOn===null);)Rc(n),n.blockedOn===null&&mt.shift()}var mn=ut.ReactCurrentBatchConfig,pi=!0;function vp(e,t,n,r){var i=Y,l=mn.transition;mn.transition=null;try{Y=1,$o(e,t,n,r)}finally{Y=i,mn.transition=l}}function yp(e,t,n,r){var i=Y,l=mn.transition;mn.transition=null;try{Y=4,$o(e,t,n,r)}finally{Y=i,mn.transition=l}}function $o(e,t,n,r){if(pi){var i=Yl(e,t,n,r);if(i===null)fl(e,t,r,fi,n),La(e,r);else if(gp(i,e,t,n,r))r.stopPropagation();else if(La(e,r),t&4&&-1<mp.indexOf(e)){for(;i!==null;){var l=kr(i);if(l!==null&&Pc(l),l=Yl(e,t,n,r),l===null&&fl(e,t,r,fi,n),l===i)break;i=l}i!==null&&r.stopPropagation()}else fl(e,t,r,null,n)}}var fi=null;function Yl(e,t,n,r){if(fi=null,e=Ro(r),e=Ft(e),e!==null)if(t=Xt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Sc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return fi=e,null}function Ac(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(op()){case Ao:return 1;case Ec:return 4;case ui:case ap:return 16;case Mc:return 536870912;default:return 16}default:return 16}}var xt=null,Uo=null,Jr=null;function Oc(){if(Jr)return Jr;var e,t=Uo,n=t.length,r,i="value"in xt?xt.value:xt.textContent,l=i.length;for(e=0;e<n&&t[e]===i[e];e++);var a=n-e;for(r=1;r<=a&&t[n-r]===i[l-r];r++);return Jr=i.slice(e,1<r?1-r:void 0)}function qr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function _r(){return!0}function Aa(){return!1}function Te(e){function t(n,r,i,l,a){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=l,this.target=a,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(l):l[s]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?_r:Aa,this.isPropagationStopped=Aa,this}return te(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=_r)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=_r)},persist:function(){},isPersistent:_r}),t}var zn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bo=Te(zn),wr=te({},zn,{view:0,detail:0}),wp=Te(wr),il,ll,Tn,Li=te({},wr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ho,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Tn&&(Tn&&e.type==="mousemove"?(il=e.screenX-Tn.screenX,ll=e.screenY-Tn.screenY):ll=il=0,Tn=e),il)},movementY:function(e){return"movementY"in e?e.movementY:ll}}),Oa=Te(Li),kp=te({},Li,{dataTransfer:0}),bp=Te(kp),jp=te({},wr,{relatedTarget:0}),ol=Te(jp),Sp=te({},zn,{animationName:0,elapsedTime:0,pseudoElement:0}),Np=Te(Sp),Cp=te({},zn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),zp=Te(Cp),Ep=te({},zn,{data:0}),Fa=Te(Ep),Mp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ip={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_p={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Pp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=_p[e])?!!t[e]:!1}function Ho(){return Pp}var Tp=te({},wr,{key:function(e){if(e.key){var t=Mp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=qr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ip[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ho,charCode:function(e){return e.type==="keypress"?qr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?qr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Dp=Te(Tp),Lp=te({},Li,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$a=Te(Lp),Rp=te({},wr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ho}),Ap=Te(Rp),Op=te({},zn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fp=Te(Op),$p=te({},Li,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Up=Te($p),Bp=[9,13,27,32],Vo=ot&&"CompositionEvent"in window,Vn=null;ot&&"documentMode"in document&&(Vn=document.documentMode);var Hp=ot&&"TextEvent"in window&&!Vn,Fc=ot&&(!Vo||Vn&&8<Vn&&11>=Vn),Ua=" ",Ba=!1;function $c(e,t){switch(e){case"keyup":return Bp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Uc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var tn=!1;function Vp(e,t){switch(e){case"compositionend":return Uc(t);case"keypress":return t.which!==32?null:(Ba=!0,Ua);case"textInput":return e=t.data,e===Ua&&Ba?null:e;default:return null}}function Wp(e,t){if(tn)return e==="compositionend"||!Vo&&$c(e,t)?(e=Oc(),Jr=Uo=xt=null,tn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Fc&&t.locale!=="ko"?null:t.data;default:return null}}var Gp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ha(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Gp[e.type]:t==="textarea"}function Bc(e,t,n,r){yc(r),t=hi(t,"onChange"),0<t.length&&(n=new Bo("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Wn=null,ir=null;function Yp(e){qc(e,0)}function Ri(e){var t=ln(e);if(pc(t))return e}function Kp(e,t){if(e==="change")return t}var Hc=!1;if(ot){var al;if(ot){var sl="oninput"in document;if(!sl){var Va=document.createElement("div");Va.setAttribute("oninput","return;"),sl=typeof Va.oninput=="function"}al=sl}else al=!1;Hc=al&&(!document.documentMode||9<document.documentMode)}function Wa(){Wn&&(Wn.detachEvent("onpropertychange",Vc),ir=Wn=null)}function Vc(e){if(e.propertyName==="value"&&Ri(ir)){var t=[];Bc(t,ir,e,Ro(e)),jc(Yp,t)}}function Qp(e,t,n){e==="focusin"?(Wa(),Wn=t,ir=n,Wn.attachEvent("onpropertychange",Vc)):e==="focusout"&&Wa()}function Xp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ri(ir)}function Zp(e,t){if(e==="click")return Ri(t)}function Jp(e,t){if(e==="input"||e==="change")return Ri(t)}function qp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ke=typeof Object.is=="function"?Object.is:qp;function lr(e,t){if(Ke(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ml.call(t,i)||!Ke(e[i],t[i]))return!1}return!0}function Ga(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ya(e,t){var n=Ga(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ga(n)}}function Wc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Wc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Gc(){for(var e=window,t=ai();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ai(e.document)}return t}function Wo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function ef(e){var t=Gc(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Wc(n.ownerDocument.documentElement,n)){if(r!==null&&Wo(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,l=Math.min(r.start,i);r=r.end===void 0?l:Math.min(r.end,i),!e.extend&&l>r&&(i=r,r=l,l=i),i=Ya(n,l);var a=Ya(n,r);i&&a&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(a.node,a.offset)):(t.setEnd(a.node,a.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var tf=ot&&"documentMode"in document&&11>=document.documentMode,nn=null,Kl=null,Gn=null,Ql=!1;function Ka(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ql||nn==null||nn!==ai(r)||(r=nn,"selectionStart"in r&&Wo(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Gn&&lr(Gn,r)||(Gn=r,r=hi(Kl,"onSelect"),0<r.length&&(t=new Bo("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=nn)))}function Pr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var rn={animationend:Pr("Animation","AnimationEnd"),animationiteration:Pr("Animation","AnimationIteration"),animationstart:Pr("Animation","AnimationStart"),transitionend:Pr("Transition","TransitionEnd")},cl={},Yc={};ot&&(Yc=document.createElement("div").style,"AnimationEvent"in window||(delete rn.animationend.animation,delete rn.animationiteration.animation,delete rn.animationstart.animation),"TransitionEvent"in window||delete rn.transitionend.transition);function Ai(e){if(cl[e])return cl[e];if(!rn[e])return e;var t=rn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Yc)return cl[e]=t[n];return e}var Kc=Ai("animationend"),Qc=Ai("animationiteration"),Xc=Ai("animationstart"),Zc=Ai("transitionend"),Jc=new Map,Qa="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Mt(e,t){Jc.set(e,t),Qt(t,[e])}for(var ul=0;ul<Qa.length;ul++){var dl=Qa[ul],nf=dl.toLowerCase(),rf=dl[0].toUpperCase()+dl.slice(1);Mt(nf,"on"+rf)}Mt(Kc,"onAnimationEnd");Mt(Qc,"onAnimationIteration");Mt(Xc,"onAnimationStart");Mt("dblclick","onDoubleClick");Mt("focusin","onFocus");Mt("focusout","onBlur");Mt(Zc,"onTransitionEnd");vn("onMouseEnter",["mouseout","mouseover"]);vn("onMouseLeave",["mouseout","mouseover"]);vn("onPointerEnter",["pointerout","pointerover"]);vn("onPointerLeave",["pointerout","pointerover"]);Qt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $n="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lf=new Set("cancel close invalid load scroll toggle".split(" ").concat($n));function Xa(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,np(r,t,void 0,e),e.currentTarget=null}function qc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var a=r.length-1;0<=a;a--){var s=r[a],c=s.instance,u=s.currentTarget;if(s=s.listener,c!==l&&i.isPropagationStopped())break e;Xa(i,s,u),l=c}else for(a=0;a<r.length;a++){if(s=r[a],c=s.instance,u=s.currentTarget,s=s.listener,c!==l&&i.isPropagationStopped())break e;Xa(i,s,u),l=c}}}if(ci)throw e=Vl,ci=!1,Vl=null,e}function Q(e,t){var n=t[eo];n===void 0&&(n=t[eo]=new Set);var r=e+"__bubble";n.has(r)||(eu(t,e,2,!1),n.add(r))}function pl(e,t,n){var r=0;t&&(r|=4),eu(n,e,r,t)}var Tr="_reactListening"+Math.random().toString(36).slice(2);function or(e){if(!e[Tr]){e[Tr]=!0,ac.forEach(function(n){n!=="selectionchange"&&(lf.has(n)||pl(n,!1,e),pl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Tr]||(t[Tr]=!0,pl("selectionchange",!1,t))}}function eu(e,t,n,r){switch(Ac(t)){case 1:var i=vp;break;case 4:i=yp;break;default:i=$o}n=i.bind(null,t,n,e),i=void 0,!Hl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function fl(e,t,n,r,i){var l=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(a===4)for(a=r.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===i||c.nodeType===8&&c.parentNode===i))return;a=a.return}for(;s!==null;){if(a=Ft(s),a===null)return;if(c=a.tag,c===5||c===6){r=l=a;continue e}s=s.parentNode}}r=r.return}jc(function(){var u=l,h=Ro(n),g=[];e:{var m=Jc.get(e);if(m!==void 0){var x=Bo,y=e;switch(e){case"keypress":if(qr(n)===0)break e;case"keydown":case"keyup":x=Dp;break;case"focusin":y="focus",x=ol;break;case"focusout":y="blur",x=ol;break;case"beforeblur":case"afterblur":x=ol;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=Oa;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=bp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=Ap;break;case Kc:case Qc:case Xc:x=Np;break;case Zc:x=Fp;break;case"scroll":x=wp;break;case"wheel":x=Up;break;case"copy":case"cut":case"paste":x=zp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=$a}var k=(t&4)!==0,j=!k&&e==="scroll",f=k?m!==null?m+"Capture":null:m;k=[];for(var p=u,d;p!==null;){d=p;var w=d.stateNode;if(d.tag===5&&w!==null&&(d=w,f!==null&&(w=er(p,f),w!=null&&k.push(ar(p,w,d)))),j)break;p=p.return}0<k.length&&(m=new x(m,y,null,n,h),g.push({event:m,listeners:k}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",m&&n!==Ul&&(y=n.relatedTarget||n.fromElement)&&(Ft(y)||y[at]))break e;if((x||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,x?(y=n.relatedTarget||n.toElement,x=u,y=y?Ft(y):null,y!==null&&(j=Xt(y),y!==j||y.tag!==5&&y.tag!==6)&&(y=null)):(x=null,y=u),x!==y)){if(k=Oa,w="onMouseLeave",f="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(k=$a,w="onPointerLeave",f="onPointerEnter",p="pointer"),j=x==null?m:ln(x),d=y==null?m:ln(y),m=new k(w,p+"leave",x,n,h),m.target=j,m.relatedTarget=d,w=null,Ft(h)===u&&(k=new k(f,p+"enter",y,n,h),k.target=d,k.relatedTarget=j,w=k),j=w,x&&y)t:{for(k=x,f=y,p=0,d=k;d;d=Zt(d))p++;for(d=0,w=f;w;w=Zt(w))d++;for(;0<p-d;)k=Zt(k),p--;for(;0<d-p;)f=Zt(f),d--;for(;p--;){if(k===f||f!==null&&k===f.alternate)break t;k=Zt(k),f=Zt(f)}k=null}else k=null;x!==null&&Za(g,m,x,k,!1),y!==null&&j!==null&&Za(g,j,y,k,!0)}}e:{if(m=u?ln(u):window,x=m.nodeName&&m.nodeName.toLowerCase(),x==="select"||x==="input"&&m.type==="file")var E=Kp;else if(Ha(m))if(Hc)E=Jp;else{E=Xp;var b=Qp}else(x=m.nodeName)&&x.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(E=Zp);if(E&&(E=E(e,u))){Bc(g,E,n,h);break e}b&&b(e,m,u),e==="focusout"&&(b=m._wrapperState)&&b.controlled&&m.type==="number"&&Rl(m,"number",m.value)}switch(b=u?ln(u):window,e){case"focusin":(Ha(b)||b.contentEditable==="true")&&(nn=b,Kl=u,Gn=null);break;case"focusout":Gn=Kl=nn=null;break;case"mousedown":Ql=!0;break;case"contextmenu":case"mouseup":case"dragend":Ql=!1,Ka(g,n,h);break;case"selectionchange":if(tf)break;case"keydown":case"keyup":Ka(g,n,h)}var I;if(Vo)e:{switch(e){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else tn?$c(e,n)&&(L="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(L="onCompositionStart");L&&(Fc&&n.locale!=="ko"&&(tn||L!=="onCompositionStart"?L==="onCompositionEnd"&&tn&&(I=Oc()):(xt=h,Uo="value"in xt?xt.value:xt.textContent,tn=!0)),b=hi(u,L),0<b.length&&(L=new Fa(L,e,null,n,h),g.push({event:L,listeners:b}),I?L.data=I:(I=Uc(n),I!==null&&(L.data=I)))),(I=Hp?Vp(e,n):Wp(e,n))&&(u=hi(u,"onBeforeInput"),0<u.length&&(h=new Fa("onBeforeInput","beforeinput",null,n,h),g.push({event:h,listeners:u}),h.data=I))}qc(g,t)})}function ar(e,t,n){return{instance:e,listener:t,currentTarget:n}}function hi(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,l=i.stateNode;i.tag===5&&l!==null&&(i=l,l=er(e,n),l!=null&&r.unshift(ar(e,l,i)),l=er(e,t),l!=null&&r.push(ar(e,l,i))),e=e.return}return r}function Zt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Za(e,t,n,r,i){for(var l=t._reactName,a=[];n!==null&&n!==r;){var s=n,c=s.alternate,u=s.stateNode;if(c!==null&&c===r)break;s.tag===5&&u!==null&&(s=u,i?(c=er(n,l),c!=null&&a.unshift(ar(n,c,s))):i||(c=er(n,l),c!=null&&a.push(ar(n,c,s)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var of=/\r\n?/g,af=/\u0000|\uFFFD/g;function Ja(e){return(typeof e=="string"?e:""+e).replace(of,`
`).replace(af,"")}function Dr(e,t,n){if(t=Ja(t),Ja(e)!==t&&n)throw Error(M(425))}function mi(){}var Xl=null,Zl=null;function Jl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ql=typeof setTimeout=="function"?setTimeout:void 0,sf=typeof clearTimeout=="function"?clearTimeout:void 0,qa=typeof Promise=="function"?Promise:void 0,cf=typeof queueMicrotask=="function"?queueMicrotask:typeof qa<"u"?function(e){return qa.resolve(null).then(e).catch(uf)}:ql;function uf(e){setTimeout(function(){throw e})}function hl(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),rr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);rr(t)}function bt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function es(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var En=Math.random().toString(36).slice(2),Ze="__reactFiber$"+En,sr="__reactProps$"+En,at="__reactContainer$"+En,eo="__reactEvents$"+En,df="__reactListeners$"+En,pf="__reactHandles$"+En;function Ft(e){var t=e[Ze];if(t)return t;for(var n=e.parentNode;n;){if(t=n[at]||n[Ze]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=es(e);e!==null;){if(n=e[Ze])return n;e=es(e)}return t}e=n,n=e.parentNode}return null}function kr(e){return e=e[Ze]||e[at],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function ln(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(M(33))}function Oi(e){return e[sr]||null}var to=[],on=-1;function It(e){return{current:e}}function X(e){0>on||(e.current=to[on],to[on]=null,on--)}function K(e,t){on++,to[on]=e.current,e.current=t}var Et={},ve=It(Et),Ne=It(!1),Vt=Et;function yn(e,t){var n=e.type.contextTypes;if(!n)return Et;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},l;for(l in n)i[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function Ce(e){return e=e.childContextTypes,e!=null}function gi(){X(Ne),X(ve)}function ts(e,t,n){if(ve.current!==Et)throw Error(M(168));K(ve,t),K(Ne,n)}function tu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(M(108,Qd(e)||"Unknown",i));return te({},n,r)}function xi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Et,Vt=ve.current,K(ve,e),K(Ne,Ne.current),!0}function ns(e,t,n){var r=e.stateNode;if(!r)throw Error(M(169));n?(e=tu(e,t,Vt),r.__reactInternalMemoizedMergedChildContext=e,X(Ne),X(ve),K(ve,e)):X(Ne),K(Ne,n)}var tt=null,Fi=!1,ml=!1;function nu(e){tt===null?tt=[e]:tt.push(e)}function ff(e){Fi=!0,nu(e)}function _t(){if(!ml&&tt!==null){ml=!0;var e=0,t=Y;try{var n=tt;for(Y=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}tt=null,Fi=!1}catch(i){throw tt!==null&&(tt=tt.slice(e+1)),zc(Ao,_t),i}finally{Y=t,ml=!1}}return null}var an=[],sn=0,vi=null,yi=0,De=[],Le=0,Wt=null,nt=1,rt="";function At(e,t){an[sn++]=yi,an[sn++]=vi,vi=e,yi=t}function ru(e,t,n){De[Le++]=nt,De[Le++]=rt,De[Le++]=Wt,Wt=e;var r=nt;e=rt;var i=32-Ge(r)-1;r&=~(1<<i),n+=1;var l=32-Ge(t)+i;if(30<l){var a=i-i%5;l=(r&(1<<a)-1).toString(32),r>>=a,i-=a,nt=1<<32-Ge(t)+i|n<<i|r,rt=l+e}else nt=1<<l|n<<i|r,rt=e}function Go(e){e.return!==null&&(At(e,1),ru(e,1,0))}function Yo(e){for(;e===vi;)vi=an[--sn],an[sn]=null,yi=an[--sn],an[sn]=null;for(;e===Wt;)Wt=De[--Le],De[Le]=null,rt=De[--Le],De[Le]=null,nt=De[--Le],De[Le]=null}var Ie=null,Me=null,J=!1,We=null;function iu(e,t){var n=Re(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function rs(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ie=e,Me=bt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ie=e,Me=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Wt!==null?{id:nt,overflow:rt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Re(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ie=e,Me=null,!0):!1;default:return!1}}function no(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ro(e){if(J){var t=Me;if(t){var n=t;if(!rs(e,t)){if(no(e))throw Error(M(418));t=bt(n.nextSibling);var r=Ie;t&&rs(e,t)?iu(r,n):(e.flags=e.flags&-4097|2,J=!1,Ie=e)}}else{if(no(e))throw Error(M(418));e.flags=e.flags&-4097|2,J=!1,Ie=e}}}function is(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ie=e}function Lr(e){if(e!==Ie)return!1;if(!J)return is(e),J=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Jl(e.type,e.memoizedProps)),t&&(t=Me)){if(no(e))throw lu(),Error(M(418));for(;t;)iu(e,t),t=bt(t.nextSibling)}if(is(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(M(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Me=bt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Me=null}}else Me=Ie?bt(e.stateNode.nextSibling):null;return!0}function lu(){for(var e=Me;e;)e=bt(e.nextSibling)}function wn(){Me=Ie=null,J=!1}function Ko(e){We===null?We=[e]:We.push(e)}var hf=ut.ReactCurrentBatchConfig;function Dn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(M(309));var r=n.stateNode}if(!r)throw Error(M(147,e));var i=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(a){var s=i.refs;a===null?delete s[l]:s[l]=a},t._stringRef=l,t)}if(typeof e!="string")throw Error(M(284));if(!n._owner)throw Error(M(290,e))}return e}function Rr(e,t){throw e=Object.prototype.toString.call(t),Error(M(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ls(e){var t=e._init;return t(e._payload)}function ou(e){function t(f,p){if(e){var d=f.deletions;d===null?(f.deletions=[p],f.flags|=16):d.push(p)}}function n(f,p){if(!e)return null;for(;p!==null;)t(f,p),p=p.sibling;return null}function r(f,p){for(f=new Map;p!==null;)p.key!==null?f.set(p.key,p):f.set(p.index,p),p=p.sibling;return f}function i(f,p){return f=Ct(f,p),f.index=0,f.sibling=null,f}function l(f,p,d){return f.index=d,e?(d=f.alternate,d!==null?(d=d.index,d<p?(f.flags|=2,p):d):(f.flags|=2,p)):(f.flags|=1048576,p)}function a(f){return e&&f.alternate===null&&(f.flags|=2),f}function s(f,p,d,w){return p===null||p.tag!==6?(p=bl(d,f.mode,w),p.return=f,p):(p=i(p,d),p.return=f,p)}function c(f,p,d,w){var E=d.type;return E===en?h(f,p,d.props.children,w,d.key):p!==null&&(p.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ft&&ls(E)===p.type)?(w=i(p,d.props),w.ref=Dn(f,p,d),w.return=f,w):(w=oi(d.type,d.key,d.props,null,f.mode,w),w.ref=Dn(f,p,d),w.return=f,w)}function u(f,p,d,w){return p===null||p.tag!==4||p.stateNode.containerInfo!==d.containerInfo||p.stateNode.implementation!==d.implementation?(p=jl(d,f.mode,w),p.return=f,p):(p=i(p,d.children||[]),p.return=f,p)}function h(f,p,d,w,E){return p===null||p.tag!==7?(p=Ht(d,f.mode,w,E),p.return=f,p):(p=i(p,d),p.return=f,p)}function g(f,p,d){if(typeof p=="string"&&p!==""||typeof p=="number")return p=bl(""+p,f.mode,d),p.return=f,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Nr:return d=oi(p.type,p.key,p.props,null,f.mode,d),d.ref=Dn(f,null,p),d.return=f,d;case qt:return p=jl(p,f.mode,d),p.return=f,p;case ft:var w=p._init;return g(f,w(p._payload),d)}if(On(p)||Mn(p))return p=Ht(p,f.mode,d,null),p.return=f,p;Rr(f,p)}return null}function m(f,p,d,w){var E=p!==null?p.key:null;if(typeof d=="string"&&d!==""||typeof d=="number")return E!==null?null:s(f,p,""+d,w);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Nr:return d.key===E?c(f,p,d,w):null;case qt:return d.key===E?u(f,p,d,w):null;case ft:return E=d._init,m(f,p,E(d._payload),w)}if(On(d)||Mn(d))return E!==null?null:h(f,p,d,w,null);Rr(f,d)}return null}function x(f,p,d,w,E){if(typeof w=="string"&&w!==""||typeof w=="number")return f=f.get(d)||null,s(p,f,""+w,E);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Nr:return f=f.get(w.key===null?d:w.key)||null,c(p,f,w,E);case qt:return f=f.get(w.key===null?d:w.key)||null,u(p,f,w,E);case ft:var b=w._init;return x(f,p,d,b(w._payload),E)}if(On(w)||Mn(w))return f=f.get(d)||null,h(p,f,w,E,null);Rr(p,w)}return null}function y(f,p,d,w){for(var E=null,b=null,I=p,L=p=0,N=null;I!==null&&L<d.length;L++){I.index>L?(N=I,I=null):N=I.sibling;var v=m(f,I,d[L],w);if(v===null){I===null&&(I=N);break}e&&I&&v.alternate===null&&t(f,I),p=l(v,p,L),b===null?E=v:b.sibling=v,b=v,I=N}if(L===d.length)return n(f,I),J&&At(f,L),E;if(I===null){for(;L<d.length;L++)I=g(f,d[L],w),I!==null&&(p=l(I,p,L),b===null?E=I:b.sibling=I,b=I);return J&&At(f,L),E}for(I=r(f,I);L<d.length;L++)N=x(I,f,L,d[L],w),N!==null&&(e&&N.alternate!==null&&I.delete(N.key===null?L:N.key),p=l(N,p,L),b===null?E=N:b.sibling=N,b=N);return e&&I.forEach(function(O){return t(f,O)}),J&&At(f,L),E}function k(f,p,d,w){var E=Mn(d);if(typeof E!="function")throw Error(M(150));if(d=E.call(d),d==null)throw Error(M(151));for(var b=E=null,I=p,L=p=0,N=null,v=d.next();I!==null&&!v.done;L++,v=d.next()){I.index>L?(N=I,I=null):N=I.sibling;var O=m(f,I,v.value,w);if(O===null){I===null&&(I=N);break}e&&I&&O.alternate===null&&t(f,I),p=l(O,p,L),b===null?E=O:b.sibling=O,b=O,I=N}if(v.done)return n(f,I),J&&At(f,L),E;if(I===null){for(;!v.done;L++,v=d.next())v=g(f,v.value,w),v!==null&&(p=l(v,p,L),b===null?E=v:b.sibling=v,b=v);return J&&At(f,L),E}for(I=r(f,I);!v.done;L++,v=d.next())v=x(I,f,L,v.value,w),v!==null&&(e&&v.alternate!==null&&I.delete(v.key===null?L:v.key),p=l(v,p,L),b===null?E=v:b.sibling=v,b=v);return e&&I.forEach(function(T){return t(f,T)}),J&&At(f,L),E}function j(f,p,d,w){if(typeof d=="object"&&d!==null&&d.type===en&&d.key===null&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case Nr:e:{for(var E=d.key,b=p;b!==null;){if(b.key===E){if(E=d.type,E===en){if(b.tag===7){n(f,b.sibling),p=i(b,d.props.children),p.return=f,f=p;break e}}else if(b.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ft&&ls(E)===b.type){n(f,b.sibling),p=i(b,d.props),p.ref=Dn(f,b,d),p.return=f,f=p;break e}n(f,b);break}else t(f,b);b=b.sibling}d.type===en?(p=Ht(d.props.children,f.mode,w,d.key),p.return=f,f=p):(w=oi(d.type,d.key,d.props,null,f.mode,w),w.ref=Dn(f,p,d),w.return=f,f=w)}return a(f);case qt:e:{for(b=d.key;p!==null;){if(p.key===b)if(p.tag===4&&p.stateNode.containerInfo===d.containerInfo&&p.stateNode.implementation===d.implementation){n(f,p.sibling),p=i(p,d.children||[]),p.return=f,f=p;break e}else{n(f,p);break}else t(f,p);p=p.sibling}p=jl(d,f.mode,w),p.return=f,f=p}return a(f);case ft:return b=d._init,j(f,p,b(d._payload),w)}if(On(d))return y(f,p,d,w);if(Mn(d))return k(f,p,d,w);Rr(f,d)}return typeof d=="string"&&d!==""||typeof d=="number"?(d=""+d,p!==null&&p.tag===6?(n(f,p.sibling),p=i(p,d),p.return=f,f=p):(n(f,p),p=bl(d,f.mode,w),p.return=f,f=p),a(f)):n(f,p)}return j}var kn=ou(!0),au=ou(!1),wi=It(null),ki=null,cn=null,Qo=null;function Xo(){Qo=cn=ki=null}function Zo(e){var t=wi.current;X(wi),e._currentValue=t}function io(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function gn(e,t){ki=e,Qo=cn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Se=!0),e.firstContext=null)}function Oe(e){var t=e._currentValue;if(Qo!==e)if(e={context:e,memoizedValue:t,next:null},cn===null){if(ki===null)throw Error(M(308));cn=e,ki.dependencies={lanes:0,firstContext:e}}else cn=cn.next=e;return t}var $t=null;function Jo(e){$t===null?$t=[e]:$t.push(e)}function su(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,Jo(t)):(n.next=i.next,i.next=n),t.interleaved=n,st(e,r)}function st(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var ht=!1;function qo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function cu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function it(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function jt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,st(e,n)}return i=r.interleaved,i===null?(t.next=t,Jo(r)):(t.next=i.next,i.next=t),r.interleaved=t,st(e,n)}function ei(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Oo(e,n)}}function os(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?i=l=a:l=l.next=a,n=n.next}while(n!==null);l===null?i=l=t:l=l.next=t}else i=l=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function bi(e,t,n,r){var i=e.updateQueue;ht=!1;var l=i.firstBaseUpdate,a=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,u=c.next;c.next=null,a===null?l=u:a.next=u,a=c;var h=e.alternate;h!==null&&(h=h.updateQueue,s=h.lastBaseUpdate,s!==a&&(s===null?h.firstBaseUpdate=u:s.next=u,h.lastBaseUpdate=c))}if(l!==null){var g=i.baseState;a=0,h=u=c=null,s=l;do{var m=s.lane,x=s.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:x,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var y=e,k=s;switch(m=t,x=n,k.tag){case 1:if(y=k.payload,typeof y=="function"){g=y.call(x,g,m);break e}g=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=k.payload,m=typeof y=="function"?y.call(x,g,m):y,m==null)break e;g=te({},g,m);break e;case 2:ht=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,m=i.effects,m===null?i.effects=[s]:m.push(s))}else x={eventTime:x,lane:m,tag:s.tag,payload:s.payload,callback:s.callback,next:null},h===null?(u=h=x,c=g):h=h.next=x,a|=m;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;m=s,s=m.next,m.next=null,i.lastBaseUpdate=m,i.shared.pending=null}}while(!0);if(h===null&&(c=g),i.baseState=c,i.firstBaseUpdate=u,i.lastBaseUpdate=h,t=i.shared.interleaved,t!==null){i=t;do a|=i.lane,i=i.next;while(i!==t)}else l===null&&(i.shared.lanes=0);Yt|=a,e.lanes=a,e.memoizedState=g}}function as(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(M(191,i));i.call(r)}}}var br={},qe=It(br),cr=It(br),ur=It(br);function Ut(e){if(e===br)throw Error(M(174));return e}function ea(e,t){switch(K(ur,t),K(cr,e),K(qe,br),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ol(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ol(t,e)}X(qe),K(qe,t)}function bn(){X(qe),X(cr),X(ur)}function uu(e){Ut(ur.current);var t=Ut(qe.current),n=Ol(t,e.type);t!==n&&(K(cr,e),K(qe,n))}function ta(e){cr.current===e&&(X(qe),X(cr))}var q=It(0);function ji(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var gl=[];function na(){for(var e=0;e<gl.length;e++)gl[e]._workInProgressVersionPrimary=null;gl.length=0}var ti=ut.ReactCurrentDispatcher,xl=ut.ReactCurrentBatchConfig,Gt=0,ee=null,le=null,se=null,Si=!1,Yn=!1,dr=0,mf=0;function me(){throw Error(M(321))}function ra(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ke(e[n],t[n]))return!1;return!0}function ia(e,t,n,r,i,l){if(Gt=l,ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ti.current=e===null||e.memoizedState===null?yf:wf,e=n(r,i),Yn){l=0;do{if(Yn=!1,dr=0,25<=l)throw Error(M(301));l+=1,se=le=null,t.updateQueue=null,ti.current=kf,e=n(r,i)}while(Yn)}if(ti.current=Ni,t=le!==null&&le.next!==null,Gt=0,se=le=ee=null,Si=!1,t)throw Error(M(300));return e}function la(){var e=dr!==0;return dr=0,e}function Xe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return se===null?ee.memoizedState=se=e:se=se.next=e,se}function Fe(){if(le===null){var e=ee.alternate;e=e!==null?e.memoizedState:null}else e=le.next;var t=se===null?ee.memoizedState:se.next;if(t!==null)se=t,le=e;else{if(e===null)throw Error(M(310));le=e,e={memoizedState:le.memoizedState,baseState:le.baseState,baseQueue:le.baseQueue,queue:le.queue,next:null},se===null?ee.memoizedState=se=e:se=se.next=e}return se}function pr(e,t){return typeof t=="function"?t(e):t}function vl(e){var t=Fe(),n=t.queue;if(n===null)throw Error(M(311));n.lastRenderedReducer=e;var r=le,i=r.baseQueue,l=n.pending;if(l!==null){if(i!==null){var a=i.next;i.next=l.next,l.next=a}r.baseQueue=i=l,n.pending=null}if(i!==null){l=i.next,r=r.baseState;var s=a=null,c=null,u=l;do{var h=u.lane;if((Gt&h)===h)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var g={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(s=c=g,a=r):c=c.next=g,ee.lanes|=h,Yt|=h}u=u.next}while(u!==null&&u!==l);c===null?a=r:c.next=s,Ke(r,t.memoizedState)||(Se=!0),t.memoizedState=r,t.baseState=a,t.baseQueue=c,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do l=i.lane,ee.lanes|=l,Yt|=l,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function yl(e){var t=Fe(),n=t.queue;if(n===null)throw Error(M(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,l=t.memoizedState;if(i!==null){n.pending=null;var a=i=i.next;do l=e(l,a.action),a=a.next;while(a!==i);Ke(l,t.memoizedState)||(Se=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function du(){}function pu(e,t){var n=ee,r=Fe(),i=t(),l=!Ke(r.memoizedState,i);if(l&&(r.memoizedState=i,Se=!0),r=r.queue,oa(mu.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||se!==null&&se.memoizedState.tag&1){if(n.flags|=2048,fr(9,hu.bind(null,n,r,i,t),void 0,null),ce===null)throw Error(M(349));Gt&30||fu(n,t,i)}return i}function fu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ee.updateQueue,t===null?(t={lastEffect:null,stores:null},ee.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function hu(e,t,n,r){t.value=n,t.getSnapshot=r,gu(t)&&xu(e)}function mu(e,t,n){return n(function(){gu(t)&&xu(e)})}function gu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ke(e,n)}catch{return!0}}function xu(e){var t=st(e,1);t!==null&&Ye(t,e,1,-1)}function ss(e){var t=Xe();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:pr,lastRenderedState:e},t.queue=e,e=e.dispatch=vf.bind(null,ee,e),[t.memoizedState,e]}function fr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ee.updateQueue,t===null?(t={lastEffect:null,stores:null},ee.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function vu(){return Fe().memoizedState}function ni(e,t,n,r){var i=Xe();ee.flags|=e,i.memoizedState=fr(1|t,n,void 0,r===void 0?null:r)}function $i(e,t,n,r){var i=Fe();r=r===void 0?null:r;var l=void 0;if(le!==null){var a=le.memoizedState;if(l=a.destroy,r!==null&&ra(r,a.deps)){i.memoizedState=fr(t,n,l,r);return}}ee.flags|=e,i.memoizedState=fr(1|t,n,l,r)}function cs(e,t){return ni(8390656,8,e,t)}function oa(e,t){return $i(2048,8,e,t)}function yu(e,t){return $i(4,2,e,t)}function wu(e,t){return $i(4,4,e,t)}function ku(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bu(e,t,n){return n=n!=null?n.concat([e]):null,$i(4,4,ku.bind(null,t,e),n)}function aa(){}function ju(e,t){var n=Fe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ra(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Su(e,t){var n=Fe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ra(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Nu(e,t,n){return Gt&21?(Ke(n,t)||(n=Ic(),ee.lanes|=n,Yt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Se=!0),e.memoizedState=n)}function gf(e,t){var n=Y;Y=n!==0&&4>n?n:4,e(!0);var r=xl.transition;xl.transition={};try{e(!1),t()}finally{Y=n,xl.transition=r}}function Cu(){return Fe().memoizedState}function xf(e,t,n){var r=Nt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},zu(e))Eu(t,n);else if(n=su(e,t,n,r),n!==null){var i=we();Ye(n,e,r,i),Mu(n,t,r)}}function vf(e,t,n){var r=Nt(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(zu(e))Eu(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var a=t.lastRenderedState,s=l(a,n);if(i.hasEagerState=!0,i.eagerState=s,Ke(s,a)){var c=t.interleaved;c===null?(i.next=i,Jo(t)):(i.next=c.next,c.next=i),t.interleaved=i;return}}catch{}finally{}n=su(e,t,i,r),n!==null&&(i=we(),Ye(n,e,r,i),Mu(n,t,r))}}function zu(e){var t=e.alternate;return e===ee||t!==null&&t===ee}function Eu(e,t){Yn=Si=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Mu(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Oo(e,n)}}var Ni={readContext:Oe,useCallback:me,useContext:me,useEffect:me,useImperativeHandle:me,useInsertionEffect:me,useLayoutEffect:me,useMemo:me,useReducer:me,useRef:me,useState:me,useDebugValue:me,useDeferredValue:me,useTransition:me,useMutableSource:me,useSyncExternalStore:me,useId:me,unstable_isNewReconciler:!1},yf={readContext:Oe,useCallback:function(e,t){return Xe().memoizedState=[e,t===void 0?null:t],e},useContext:Oe,useEffect:cs,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,ni(4194308,4,ku.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ni(4194308,4,e,t)},useInsertionEffect:function(e,t){return ni(4,2,e,t)},useMemo:function(e,t){var n=Xe();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Xe();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=xf.bind(null,ee,e),[r.memoizedState,e]},useRef:function(e){var t=Xe();return e={current:e},t.memoizedState=e},useState:ss,useDebugValue:aa,useDeferredValue:function(e){return Xe().memoizedState=e},useTransition:function(){var e=ss(!1),t=e[0];return e=gf.bind(null,e[1]),Xe().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ee,i=Xe();if(J){if(n===void 0)throw Error(M(407));n=n()}else{if(n=t(),ce===null)throw Error(M(349));Gt&30||fu(r,t,n)}i.memoizedState=n;var l={value:n,getSnapshot:t};return i.queue=l,cs(mu.bind(null,r,l,e),[e]),r.flags|=2048,fr(9,hu.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=Xe(),t=ce.identifierPrefix;if(J){var n=rt,r=nt;n=(r&~(1<<32-Ge(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=dr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=mf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},wf={readContext:Oe,useCallback:ju,useContext:Oe,useEffect:oa,useImperativeHandle:bu,useInsertionEffect:yu,useLayoutEffect:wu,useMemo:Su,useReducer:vl,useRef:vu,useState:function(){return vl(pr)},useDebugValue:aa,useDeferredValue:function(e){var t=Fe();return Nu(t,le.memoizedState,e)},useTransition:function(){var e=vl(pr)[0],t=Fe().memoizedState;return[e,t]},useMutableSource:du,useSyncExternalStore:pu,useId:Cu,unstable_isNewReconciler:!1},kf={readContext:Oe,useCallback:ju,useContext:Oe,useEffect:oa,useImperativeHandle:bu,useInsertionEffect:yu,useLayoutEffect:wu,useMemo:Su,useReducer:yl,useRef:vu,useState:function(){return yl(pr)},useDebugValue:aa,useDeferredValue:function(e){var t=Fe();return le===null?t.memoizedState=e:Nu(t,le.memoizedState,e)},useTransition:function(){var e=yl(pr)[0],t=Fe().memoizedState;return[e,t]},useMutableSource:du,useSyncExternalStore:pu,useId:Cu,unstable_isNewReconciler:!1};function He(e,t){if(e&&e.defaultProps){t=te({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function lo(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:te({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ui={isMounted:function(e){return(e=e._reactInternals)?Xt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=we(),i=Nt(e),l=it(r,i);l.payload=t,n!=null&&(l.callback=n),t=jt(e,l,i),t!==null&&(Ye(t,e,i,r),ei(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=we(),i=Nt(e),l=it(r,i);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=jt(e,l,i),t!==null&&(Ye(t,e,i,r),ei(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=we(),r=Nt(e),i=it(n,r);i.tag=2,t!=null&&(i.callback=t),t=jt(e,i,r),t!==null&&(Ye(t,e,r,n),ei(t,e,r))}};function us(e,t,n,r,i,l,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,a):t.prototype&&t.prototype.isPureReactComponent?!lr(n,r)||!lr(i,l):!0}function Iu(e,t,n){var r=!1,i=Et,l=t.contextType;return typeof l=="object"&&l!==null?l=Oe(l):(i=Ce(t)?Vt:ve.current,r=t.contextTypes,l=(r=r!=null)?yn(e,i):Et),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ui,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=l),t}function ds(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ui.enqueueReplaceState(t,t.state,null)}function oo(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},qo(e);var l=t.contextType;typeof l=="object"&&l!==null?i.context=Oe(l):(l=Ce(t)?Vt:ve.current,i.context=yn(e,l)),i.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(lo(e,t,l,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&Ui.enqueueReplaceState(i,i.state,null),bi(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function jn(e,t){try{var n="",r=t;do n+=Kd(r),r=r.return;while(r);var i=n}catch(l){i=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:i,digest:null}}function wl(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ao(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var bf=typeof WeakMap=="function"?WeakMap:Map;function _u(e,t,n){n=it(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){zi||(zi=!0,vo=r),ao(e,t)},n}function Pu(e,t,n){n=it(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){ao(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){ao(e,t),typeof r!="function"&&(St===null?St=new Set([this]):St.add(this));var a=t.stack;this.componentDidCatch(t.value,{componentStack:a!==null?a:""})}),n}function ps(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new bf;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Rf.bind(null,e,t,n),t.then(e,e))}function fs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function hs(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=it(-1,1),t.tag=2,jt(n,t,1))),n.lanes|=1),e)}var jf=ut.ReactCurrentOwner,Se=!1;function ye(e,t,n,r){t.child=e===null?au(t,null,n,r):kn(t,e.child,n,r)}function ms(e,t,n,r,i){n=n.render;var l=t.ref;return gn(t,i),r=ia(e,t,n,r,l,i),n=la(),e!==null&&!Se?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,ct(e,t,i)):(J&&n&&Go(t),t.flags|=1,ye(e,t,r,i),t.child)}function gs(e,t,n,r,i){if(e===null){var l=n.type;return typeof l=="function"&&!ma(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,Tu(e,t,l,r,i)):(e=oi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!(e.lanes&i)){var a=l.memoizedProps;if(n=n.compare,n=n!==null?n:lr,n(a,r)&&e.ref===t.ref)return ct(e,t,i)}return t.flags|=1,e=Ct(l,r),e.ref=t.ref,e.return=t,t.child=e}function Tu(e,t,n,r,i){if(e!==null){var l=e.memoizedProps;if(lr(l,r)&&e.ref===t.ref)if(Se=!1,t.pendingProps=r=l,(e.lanes&i)!==0)e.flags&131072&&(Se=!0);else return t.lanes=e.lanes,ct(e,t,i)}return so(e,t,n,r,i)}function Du(e,t,n){var r=t.pendingProps,i=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},K(dn,Ee),Ee|=n;else{if(!(n&1073741824))return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,K(dn,Ee),Ee|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,K(dn,Ee),Ee|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,K(dn,Ee),Ee|=r;return ye(e,t,i,n),t.child}function Lu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function so(e,t,n,r,i){var l=Ce(n)?Vt:ve.current;return l=yn(t,l),gn(t,i),n=ia(e,t,n,r,l,i),r=la(),e!==null&&!Se?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,ct(e,t,i)):(J&&r&&Go(t),t.flags|=1,ye(e,t,n,i),t.child)}function xs(e,t,n,r,i){if(Ce(n)){var l=!0;xi(t)}else l=!1;if(gn(t,i),t.stateNode===null)ri(e,t),Iu(t,n,r),oo(t,n,r,i),r=!0;else if(e===null){var a=t.stateNode,s=t.memoizedProps;a.props=s;var c=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=Oe(u):(u=Ce(n)?Vt:ve.current,u=yn(t,u));var h=n.getDerivedStateFromProps,g=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";g||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(s!==r||c!==u)&&ds(t,a,r,u),ht=!1;var m=t.memoizedState;a.state=m,bi(t,r,a,i),c=t.memoizedState,s!==r||m!==c||Ne.current||ht?(typeof h=="function"&&(lo(t,n,h,r),c=t.memoizedState),(s=ht||us(t,n,s,r,m,c,u))?(g||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),a.props=r,a.state=c,a.context=u,r=s):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,cu(e,t),s=t.memoizedProps,u=t.type===t.elementType?s:He(t.type,s),a.props=u,g=t.pendingProps,m=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=Oe(c):(c=Ce(n)?Vt:ve.current,c=yn(t,c));var x=n.getDerivedStateFromProps;(h=typeof x=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(s!==g||m!==c)&&ds(t,a,r,c),ht=!1,m=t.memoizedState,a.state=m,bi(t,r,a,i);var y=t.memoizedState;s!==g||m!==y||Ne.current||ht?(typeof x=="function"&&(lo(t,n,x,r),y=t.memoizedState),(u=ht||us(t,n,u,r,m,y,c)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,y,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,y,c)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=y),a.props=r,a.state=y,a.context=c,r=u):(typeof a.componentDidUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),r=!1)}return co(e,t,n,r,l,i)}function co(e,t,n,r,i,l){Lu(e,t);var a=(t.flags&128)!==0;if(!r&&!a)return i&&ns(t,n,!1),ct(e,t,l);r=t.stateNode,jf.current=t;var s=a&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&a?(t.child=kn(t,e.child,null,l),t.child=kn(t,null,s,l)):ye(e,t,s,l),t.memoizedState=r.state,i&&ns(t,n,!0),t.child}function Ru(e){var t=e.stateNode;t.pendingContext?ts(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ts(e,t.context,!1),ea(e,t.containerInfo)}function vs(e,t,n,r,i){return wn(),Ko(i),t.flags|=256,ye(e,t,n,r),t.child}var uo={dehydrated:null,treeContext:null,retryLane:0};function po(e){return{baseLanes:e,cachePool:null,transitions:null}}function Au(e,t,n){var r=t.pendingProps,i=q.current,l=!1,a=(t.flags&128)!==0,s;if((s=a)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!==0),s?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),K(q,i&1),e===null)return ro(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(a=r.children,e=r.fallback,l?(r=t.mode,l=t.child,a={mode:"hidden",children:a},!(r&1)&&l!==null?(l.childLanes=0,l.pendingProps=a):l=Vi(a,r,0,null),e=Ht(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=po(n),t.memoizedState=uo,e):sa(t,a));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return Sf(e,t,a,r,s,i,n);if(l){l=r.fallback,a=t.mode,i=e.child,s=i.sibling;var c={mode:"hidden",children:r.children};return!(a&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=c,t.deletions=null):(r=Ct(i,c),r.subtreeFlags=i.subtreeFlags&14680064),s!==null?l=Ct(s,l):(l=Ht(l,a,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,a=e.child.memoizedState,a=a===null?po(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},l.memoizedState=a,l.childLanes=e.childLanes&~n,t.memoizedState=uo,r}return l=e.child,e=l.sibling,r=Ct(l,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function sa(e,t){return t=Vi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ar(e,t,n,r){return r!==null&&Ko(r),kn(t,e.child,null,n),e=sa(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sf(e,t,n,r,i,l,a){if(n)return t.flags&256?(t.flags&=-257,r=wl(Error(M(422))),Ar(e,t,a,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,i=t.mode,r=Vi({mode:"visible",children:r.children},i,0,null),l=Ht(l,i,a,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,t.mode&1&&kn(t,e.child,null,a),t.child.memoizedState=po(a),t.memoizedState=uo,l);if(!(t.mode&1))return Ar(e,t,a,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var s=r.dgst;return r=s,l=Error(M(419)),r=wl(l,r,void 0),Ar(e,t,a,r)}if(s=(a&e.childLanes)!==0,Se||s){if(r=ce,r!==null){switch(a&-a){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|a)?0:i,i!==0&&i!==l.retryLane&&(l.retryLane=i,st(e,i),Ye(r,e,i,-1))}return ha(),r=wl(Error(M(421))),Ar(e,t,a,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Af.bind(null,e),i._reactRetry=t,null):(e=l.treeContext,Me=bt(i.nextSibling),Ie=t,J=!0,We=null,e!==null&&(De[Le++]=nt,De[Le++]=rt,De[Le++]=Wt,nt=e.id,rt=e.overflow,Wt=t),t=sa(t,r.children),t.flags|=4096,t)}function ys(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),io(e.return,t,n)}function kl(e,t,n,r,i){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=i)}function Ou(e,t,n){var r=t.pendingProps,i=r.revealOrder,l=r.tail;if(ye(e,t,r.children,n),r=q.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ys(e,n,t);else if(e.tag===19)ys(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(K(q,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&ji(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),kl(t,!1,i,n,l);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ji(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}kl(t,!0,n,null,l);break;case"together":kl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ri(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function ct(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Yt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(M(153));if(t.child!==null){for(e=t.child,n=Ct(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ct(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Nf(e,t,n){switch(t.tag){case 3:Ru(t),wn();break;case 5:uu(t);break;case 1:Ce(t.type)&&xi(t);break;case 4:ea(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;K(wi,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(K(q,q.current&1),t.flags|=128,null):n&t.child.childLanes?Au(e,t,n):(K(q,q.current&1),e=ct(e,t,n),e!==null?e.sibling:null);K(q,q.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Ou(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),K(q,q.current),r)break;return null;case 22:case 23:return t.lanes=0,Du(e,t,n)}return ct(e,t,n)}var Fu,fo,$u,Uu;Fu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};fo=function(){};$u=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Ut(qe.current);var l=null;switch(n){case"input":i=Dl(e,i),r=Dl(e,r),l=[];break;case"select":i=te({},i,{value:void 0}),r=te({},r,{value:void 0}),l=[];break;case"textarea":i=Al(e,i),r=Al(e,r),l=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=mi)}Fl(n,r);var a;n=null;for(u in i)if(!r.hasOwnProperty(u)&&i.hasOwnProperty(u)&&i[u]!=null)if(u==="style"){var s=i[u];for(a in s)s.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Jn.hasOwnProperty(u)?l||(l=[]):(l=l||[]).push(u,null));for(u in r){var c=r[u];if(s=i!=null?i[u]:void 0,r.hasOwnProperty(u)&&c!==s&&(c!=null||s!=null))if(u==="style")if(s){for(a in s)!s.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&s[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(l||(l=[]),l.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,s=s?s.__html:void 0,c!=null&&s!==c&&(l=l||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(l=l||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Jn.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&Q("scroll",e),l||s===c||(l=[])):(l=l||[]).push(u,c))}n&&(l=l||[]).push("style",n);var u=l;(t.updateQueue=u)&&(t.flags|=4)}};Uu=function(e,t,n,r){n!==r&&(t.flags|=4)};function Ln(e,t){if(!J)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ge(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Cf(e,t,n){var r=t.pendingProps;switch(Yo(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ge(t),null;case 1:return Ce(t.type)&&gi(),ge(t),null;case 3:return r=t.stateNode,bn(),X(Ne),X(ve),na(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Lr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,We!==null&&(ko(We),We=null))),fo(e,t),ge(t),null;case 5:ta(t);var i=Ut(ur.current);if(n=t.type,e!==null&&t.stateNode!=null)$u(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(M(166));return ge(t),null}if(e=Ut(qe.current),Lr(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[Ze]=t,r[sr]=l,e=(t.mode&1)!==0,n){case"dialog":Q("cancel",r),Q("close",r);break;case"iframe":case"object":case"embed":Q("load",r);break;case"video":case"audio":for(i=0;i<$n.length;i++)Q($n[i],r);break;case"source":Q("error",r);break;case"img":case"image":case"link":Q("error",r),Q("load",r);break;case"details":Q("toggle",r);break;case"input":Ea(r,l),Q("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},Q("invalid",r);break;case"textarea":Ia(r,l),Q("invalid",r)}Fl(n,l),i=null;for(var a in l)if(l.hasOwnProperty(a)){var s=l[a];a==="children"?typeof s=="string"?r.textContent!==s&&(l.suppressHydrationWarning!==!0&&Dr(r.textContent,s,e),i=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(l.suppressHydrationWarning!==!0&&Dr(r.textContent,s,e),i=["children",""+s]):Jn.hasOwnProperty(a)&&s!=null&&a==="onScroll"&&Q("scroll",r)}switch(n){case"input":Cr(r),Ma(r,l,!0);break;case"textarea":Cr(r),_a(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=mi)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{a=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=mc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=a.createElement(n,{is:r.is}):(e=a.createElement(n),n==="select"&&(a=e,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):e=a.createElementNS(e,n),e[Ze]=t,e[sr]=r,Fu(e,t,!1,!1),t.stateNode=e;e:{switch(a=$l(n,r),n){case"dialog":Q("cancel",e),Q("close",e),i=r;break;case"iframe":case"object":case"embed":Q("load",e),i=r;break;case"video":case"audio":for(i=0;i<$n.length;i++)Q($n[i],e);i=r;break;case"source":Q("error",e),i=r;break;case"img":case"image":case"link":Q("error",e),Q("load",e),i=r;break;case"details":Q("toggle",e),i=r;break;case"input":Ea(e,r),i=Dl(e,r),Q("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=te({},r,{value:void 0}),Q("invalid",e);break;case"textarea":Ia(e,r),i=Al(e,r),Q("invalid",e);break;default:i=r}Fl(n,i),s=i;for(l in s)if(s.hasOwnProperty(l)){var c=s[l];l==="style"?vc(e,c):l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&gc(e,c)):l==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&qn(e,c):typeof c=="number"&&qn(e,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(Jn.hasOwnProperty(l)?c!=null&&l==="onScroll"&&Q("scroll",e):c!=null&&Po(e,l,c,a))}switch(n){case"input":Cr(e),Ma(e,r,!1);break;case"textarea":Cr(e),_a(e);break;case"option":r.value!=null&&e.setAttribute("value",""+zt(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?pn(e,!!r.multiple,l,!1):r.defaultValue!=null&&pn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=mi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ge(t),null;case 6:if(e&&t.stateNode!=null)Uu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(M(166));if(n=Ut(ur.current),Ut(qe.current),Lr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ze]=t,(l=r.nodeValue!==n)&&(e=Ie,e!==null))switch(e.tag){case 3:Dr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Dr(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ze]=t,t.stateNode=r}return ge(t),null;case 13:if(X(q),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(J&&Me!==null&&t.mode&1&&!(t.flags&128))lu(),wn(),t.flags|=98560,l=!1;else if(l=Lr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(M(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(M(317));l[Ze]=t}else wn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ge(t),l=!1}else We!==null&&(ko(We),We=null),l=!0;if(!l)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||q.current&1?ae===0&&(ae=3):ha())),t.updateQueue!==null&&(t.flags|=4),ge(t),null);case 4:return bn(),fo(e,t),e===null&&or(t.stateNode.containerInfo),ge(t),null;case 10:return Zo(t.type._context),ge(t),null;case 17:return Ce(t.type)&&gi(),ge(t),null;case 19:if(X(q),l=t.memoizedState,l===null)return ge(t),null;if(r=(t.flags&128)!==0,a=l.rendering,a===null)if(r)Ln(l,!1);else{if(ae!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=ji(e),a!==null){for(t.flags|=128,Ln(l,!1),r=a.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,a=l.alternate,a===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=a.childLanes,l.lanes=a.lanes,l.child=a.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=a.memoizedProps,l.memoizedState=a.memoizedState,l.updateQueue=a.updateQueue,l.type=a.type,e=a.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return K(q,q.current&1|2),t.child}e=e.sibling}l.tail!==null&&re()>Sn&&(t.flags|=128,r=!0,Ln(l,!1),t.lanes=4194304)}else{if(!r)if(e=ji(a),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ln(l,!0),l.tail===null&&l.tailMode==="hidden"&&!a.alternate&&!J)return ge(t),null}else 2*re()-l.renderingStartTime>Sn&&n!==1073741824&&(t.flags|=128,r=!0,Ln(l,!1),t.lanes=4194304);l.isBackwards?(a.sibling=t.child,t.child=a):(n=l.last,n!==null?n.sibling=a:t.child=a,l.last=a)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=re(),t.sibling=null,n=q.current,K(q,r?n&1|2:n&1),t):(ge(t),null);case 22:case 23:return fa(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Ee&1073741824&&(ge(t),t.subtreeFlags&6&&(t.flags|=8192)):ge(t),null;case 24:return null;case 25:return null}throw Error(M(156,t.tag))}function zf(e,t){switch(Yo(t),t.tag){case 1:return Ce(t.type)&&gi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return bn(),X(Ne),X(ve),na(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return ta(t),null;case 13:if(X(q),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(M(340));wn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return X(q),null;case 4:return bn(),null;case 10:return Zo(t.type._context),null;case 22:case 23:return fa(),null;case 24:return null;default:return null}}var Or=!1,xe=!1,Ef=typeof WeakSet=="function"?WeakSet:Set,R=null;function un(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ne(e,t,r)}else n.current=null}function ho(e,t,n){try{n()}catch(r){ne(e,t,r)}}var ws=!1;function Mf(e,t){if(Xl=pi,e=Gc(),Wo(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var a=0,s=-1,c=-1,u=0,h=0,g=e,m=null;t:for(;;){for(var x;g!==n||i!==0&&g.nodeType!==3||(s=a+i),g!==l||r!==0&&g.nodeType!==3||(c=a+r),g.nodeType===3&&(a+=g.nodeValue.length),(x=g.firstChild)!==null;)m=g,g=x;for(;;){if(g===e)break t;if(m===n&&++u===i&&(s=a),m===l&&++h===r&&(c=a),(x=g.nextSibling)!==null)break;g=m,m=g.parentNode}g=x}n=s===-1||c===-1?null:{start:s,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Zl={focusedElem:e,selectionRange:n},pi=!1,R=t;R!==null;)if(t=R,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,R=e;else for(;R!==null;){t=R;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var k=y.memoizedProps,j=y.memoizedState,f=t.stateNode,p=f.getSnapshotBeforeUpdate(t.elementType===t.type?k:He(t.type,k),j);f.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var d=t.stateNode.containerInfo;d.nodeType===1?d.textContent="":d.nodeType===9&&d.documentElement&&d.removeChild(d.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(M(163))}}catch(w){ne(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,R=e;break}R=t.return}return y=ws,ws=!1,y}function Kn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var l=i.destroy;i.destroy=void 0,l!==void 0&&ho(t,n,l)}i=i.next}while(i!==r)}}function Bi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function mo(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Bu(e){var t=e.alternate;t!==null&&(e.alternate=null,Bu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ze],delete t[sr],delete t[eo],delete t[df],delete t[pf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Hu(e){return e.tag===5||e.tag===3||e.tag===4}function ks(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Hu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function go(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=mi));else if(r!==4&&(e=e.child,e!==null))for(go(e,t,n),e=e.sibling;e!==null;)go(e,t,n),e=e.sibling}function xo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(xo(e,t,n),e=e.sibling;e!==null;)xo(e,t,n),e=e.sibling}var de=null,Ve=!1;function dt(e,t,n){for(n=n.child;n!==null;)Vu(e,t,n),n=n.sibling}function Vu(e,t,n){if(Je&&typeof Je.onCommitFiberUnmount=="function")try{Je.onCommitFiberUnmount(Di,n)}catch{}switch(n.tag){case 5:xe||un(n,t);case 6:var r=de,i=Ve;de=null,dt(e,t,n),de=r,Ve=i,de!==null&&(Ve?(e=de,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):de.removeChild(n.stateNode));break;case 18:de!==null&&(Ve?(e=de,n=n.stateNode,e.nodeType===8?hl(e.parentNode,n):e.nodeType===1&&hl(e,n),rr(e)):hl(de,n.stateNode));break;case 4:r=de,i=Ve,de=n.stateNode.containerInfo,Ve=!0,dt(e,t,n),de=r,Ve=i;break;case 0:case 11:case 14:case 15:if(!xe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var l=i,a=l.destroy;l=l.tag,a!==void 0&&(l&2||l&4)&&ho(n,t,a),i=i.next}while(i!==r)}dt(e,t,n);break;case 1:if(!xe&&(un(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){ne(n,t,s)}dt(e,t,n);break;case 21:dt(e,t,n);break;case 22:n.mode&1?(xe=(r=xe)||n.memoizedState!==null,dt(e,t,n),xe=r):dt(e,t,n);break;default:dt(e,t,n)}}function bs(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Ef),t.forEach(function(r){var i=Of.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function $e(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var l=e,a=t,s=a;e:for(;s!==null;){switch(s.tag){case 5:de=s.stateNode,Ve=!1;break e;case 3:de=s.stateNode.containerInfo,Ve=!0;break e;case 4:de=s.stateNode.containerInfo,Ve=!0;break e}s=s.return}if(de===null)throw Error(M(160));Vu(l,a,i),de=null,Ve=!1;var c=i.alternate;c!==null&&(c.return=null),i.return=null}catch(u){ne(i,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Wu(t,e),t=t.sibling}function Wu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if($e(t,e),Qe(e),r&4){try{Kn(3,e,e.return),Bi(3,e)}catch(k){ne(e,e.return,k)}try{Kn(5,e,e.return)}catch(k){ne(e,e.return,k)}}break;case 1:$e(t,e),Qe(e),r&512&&n!==null&&un(n,n.return);break;case 5:if($e(t,e),Qe(e),r&512&&n!==null&&un(n,n.return),e.flags&32){var i=e.stateNode;try{qn(i,"")}catch(k){ne(e,e.return,k)}}if(r&4&&(i=e.stateNode,i!=null)){var l=e.memoizedProps,a=n!==null?n.memoizedProps:l,s=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{s==="input"&&l.type==="radio"&&l.name!=null&&fc(i,l),$l(s,a);var u=$l(s,l);for(a=0;a<c.length;a+=2){var h=c[a],g=c[a+1];h==="style"?vc(i,g):h==="dangerouslySetInnerHTML"?gc(i,g):h==="children"?qn(i,g):Po(i,h,g,u)}switch(s){case"input":Ll(i,l);break;case"textarea":hc(i,l);break;case"select":var m=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!l.multiple;var x=l.value;x!=null?pn(i,!!l.multiple,x,!1):m!==!!l.multiple&&(l.defaultValue!=null?pn(i,!!l.multiple,l.defaultValue,!0):pn(i,!!l.multiple,l.multiple?[]:"",!1))}i[sr]=l}catch(k){ne(e,e.return,k)}}break;case 6:if($e(t,e),Qe(e),r&4){if(e.stateNode===null)throw Error(M(162));i=e.stateNode,l=e.memoizedProps;try{i.nodeValue=l}catch(k){ne(e,e.return,k)}}break;case 3:if($e(t,e),Qe(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{rr(t.containerInfo)}catch(k){ne(e,e.return,k)}break;case 4:$e(t,e),Qe(e);break;case 13:$e(t,e),Qe(e),i=e.child,i.flags&8192&&(l=i.memoizedState!==null,i.stateNode.isHidden=l,!l||i.alternate!==null&&i.alternate.memoizedState!==null||(da=re())),r&4&&bs(e);break;case 22:if(h=n!==null&&n.memoizedState!==null,e.mode&1?(xe=(u=xe)||h,$e(t,e),xe=u):$e(t,e),Qe(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!h&&e.mode&1)for(R=e,h=e.child;h!==null;){for(g=R=h;R!==null;){switch(m=R,x=m.child,m.tag){case 0:case 11:case 14:case 15:Kn(4,m,m.return);break;case 1:un(m,m.return);var y=m.stateNode;if(typeof y.componentWillUnmount=="function"){r=m,n=m.return;try{t=r,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(k){ne(r,n,k)}}break;case 5:un(m,m.return);break;case 22:if(m.memoizedState!==null){Ss(g);continue}}x!==null?(x.return=m,R=x):Ss(g)}h=h.sibling}e:for(h=null,g=e;;){if(g.tag===5){if(h===null){h=g;try{i=g.stateNode,u?(l=i.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(s=g.stateNode,c=g.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,s.style.display=xc("display",a))}catch(k){ne(e,e.return,k)}}}else if(g.tag===6){if(h===null)try{g.stateNode.nodeValue=u?"":g.memoizedProps}catch(k){ne(e,e.return,k)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===e)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break e;for(;g.sibling===null;){if(g.return===null||g.return===e)break e;h===g&&(h=null),g=g.return}h===g&&(h=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:$e(t,e),Qe(e),r&4&&bs(e);break;case 21:break;default:$e(t,e),Qe(e)}}function Qe(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Hu(n)){var r=n;break e}n=n.return}throw Error(M(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(qn(i,""),r.flags&=-33);var l=ks(e);xo(e,l,i);break;case 3:case 4:var a=r.stateNode.containerInfo,s=ks(e);go(e,s,a);break;default:throw Error(M(161))}}catch(c){ne(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function If(e,t,n){R=e,Gu(e)}function Gu(e,t,n){for(var r=(e.mode&1)!==0;R!==null;){var i=R,l=i.child;if(i.tag===22&&r){var a=i.memoizedState!==null||Or;if(!a){var s=i.alternate,c=s!==null&&s.memoizedState!==null||xe;s=Or;var u=xe;if(Or=a,(xe=c)&&!u)for(R=i;R!==null;)a=R,c=a.child,a.tag===22&&a.memoizedState!==null?Ns(i):c!==null?(c.return=a,R=c):Ns(i);for(;l!==null;)R=l,Gu(l),l=l.sibling;R=i,Or=s,xe=u}js(e)}else i.subtreeFlags&8772&&l!==null?(l.return=i,R=l):js(e)}}function js(e){for(;R!==null;){var t=R;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:xe||Bi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!xe)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:He(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&as(t,l,r);break;case 3:var a=t.updateQueue;if(a!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}as(t,a,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var g=h.dehydrated;g!==null&&rr(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(M(163))}xe||t.flags&512&&mo(t)}catch(m){ne(t,t.return,m)}}if(t===e){R=null;break}if(n=t.sibling,n!==null){n.return=t.return,R=n;break}R=t.return}}function Ss(e){for(;R!==null;){var t=R;if(t===e){R=null;break}var n=t.sibling;if(n!==null){n.return=t.return,R=n;break}R=t.return}}function Ns(e){for(;R!==null;){var t=R;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Bi(4,t)}catch(c){ne(t,n,c)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(c){ne(t,i,c)}}var l=t.return;try{mo(t)}catch(c){ne(t,l,c)}break;case 5:var a=t.return;try{mo(t)}catch(c){ne(t,a,c)}}}catch(c){ne(t,t.return,c)}if(t===e){R=null;break}var s=t.sibling;if(s!==null){s.return=t.return,R=s;break}R=t.return}}var _f=Math.ceil,Ci=ut.ReactCurrentDispatcher,ca=ut.ReactCurrentOwner,Ae=ut.ReactCurrentBatchConfig,G=0,ce=null,ie=null,pe=0,Ee=0,dn=It(0),ae=0,hr=null,Yt=0,Hi=0,ua=0,Qn=null,je=null,da=0,Sn=1/0,et=null,zi=!1,vo=null,St=null,Fr=!1,vt=null,Ei=0,Xn=0,yo=null,ii=-1,li=0;function we(){return G&6?re():ii!==-1?ii:ii=re()}function Nt(e){return e.mode&1?G&2&&pe!==0?pe&-pe:hf.transition!==null?(li===0&&(li=Ic()),li):(e=Y,e!==0||(e=window.event,e=e===void 0?16:Ac(e.type)),e):1}function Ye(e,t,n,r){if(50<Xn)throw Xn=0,yo=null,Error(M(185));yr(e,n,r),(!(G&2)||e!==ce)&&(e===ce&&(!(G&2)&&(Hi|=n),ae===4&&gt(e,pe)),ze(e,r),n===1&&G===0&&!(t.mode&1)&&(Sn=re()+500,Fi&&_t()))}function ze(e,t){var n=e.callbackNode;fp(e,t);var r=di(e,e===ce?pe:0);if(r===0)n!==null&&Da(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Da(n),t===1)e.tag===0?ff(Cs.bind(null,e)):nu(Cs.bind(null,e)),cf(function(){!(G&6)&&_t()}),n=null;else{switch(_c(r)){case 1:n=Ao;break;case 4:n=Ec;break;case 16:n=ui;break;case 536870912:n=Mc;break;default:n=ui}n=ed(n,Yu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Yu(e,t){if(ii=-1,li=0,G&6)throw Error(M(327));var n=e.callbackNode;if(xn()&&e.callbackNode!==n)return null;var r=di(e,e===ce?pe:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Mi(e,r);else{t=r;var i=G;G|=2;var l=Qu();(ce!==e||pe!==t)&&(et=null,Sn=re()+500,Bt(e,t));do try{Df();break}catch(s){Ku(e,s)}while(!0);Xo(),Ci.current=l,G=i,ie!==null?t=0:(ce=null,pe=0,t=ae)}if(t!==0){if(t===2&&(i=Wl(e),i!==0&&(r=i,t=wo(e,i))),t===1)throw n=hr,Bt(e,0),gt(e,r),ze(e,re()),n;if(t===6)gt(e,r);else{if(i=e.current.alternate,!(r&30)&&!Pf(i)&&(t=Mi(e,r),t===2&&(l=Wl(e),l!==0&&(r=l,t=wo(e,l))),t===1))throw n=hr,Bt(e,0),gt(e,r),ze(e,re()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(M(345));case 2:Ot(e,je,et);break;case 3:if(gt(e,r),(r&130023424)===r&&(t=da+500-re(),10<t)){if(di(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){we(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=ql(Ot.bind(null,e,je,et),t);break}Ot(e,je,et);break;case 4:if(gt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var a=31-Ge(r);l=1<<a,a=t[a],a>i&&(i=a),r&=~l}if(r=i,r=re()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*_f(r/1960))-r,10<r){e.timeoutHandle=ql(Ot.bind(null,e,je,et),r);break}Ot(e,je,et);break;case 5:Ot(e,je,et);break;default:throw Error(M(329))}}}return ze(e,re()),e.callbackNode===n?Yu.bind(null,e):null}function wo(e,t){var n=Qn;return e.current.memoizedState.isDehydrated&&(Bt(e,t).flags|=256),e=Mi(e,t),e!==2&&(t=je,je=n,t!==null&&ko(t)),e}function ko(e){je===null?je=e:je.push.apply(je,e)}function Pf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],l=i.getSnapshot;i=i.value;try{if(!Ke(l(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function gt(e,t){for(t&=~ua,t&=~Hi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ge(t),r=1<<n;e[n]=-1,t&=~r}}function Cs(e){if(G&6)throw Error(M(327));xn();var t=di(e,0);if(!(t&1))return ze(e,re()),null;var n=Mi(e,t);if(e.tag!==0&&n===2){var r=Wl(e);r!==0&&(t=r,n=wo(e,r))}if(n===1)throw n=hr,Bt(e,0),gt(e,t),ze(e,re()),n;if(n===6)throw Error(M(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Ot(e,je,et),ze(e,re()),null}function pa(e,t){var n=G;G|=1;try{return e(t)}finally{G=n,G===0&&(Sn=re()+500,Fi&&_t())}}function Kt(e){vt!==null&&vt.tag===0&&!(G&6)&&xn();var t=G;G|=1;var n=Ae.transition,r=Y;try{if(Ae.transition=null,Y=1,e)return e()}finally{Y=r,Ae.transition=n,G=t,!(G&6)&&_t()}}function fa(){Ee=dn.current,X(dn)}function Bt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,sf(n)),ie!==null)for(n=ie.return;n!==null;){var r=n;switch(Yo(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&gi();break;case 3:bn(),X(Ne),X(ve),na();break;case 5:ta(r);break;case 4:bn();break;case 13:X(q);break;case 19:X(q);break;case 10:Zo(r.type._context);break;case 22:case 23:fa()}n=n.return}if(ce=e,ie=e=Ct(e.current,null),pe=Ee=t,ae=0,hr=null,ua=Hi=Yt=0,je=Qn=null,$t!==null){for(t=0;t<$t.length;t++)if(n=$t[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,l=n.pending;if(l!==null){var a=l.next;l.next=i,r.next=a}n.pending=r}$t=null}return e}function Ku(e,t){do{var n=ie;try{if(Xo(),ti.current=Ni,Si){for(var r=ee.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Si=!1}if(Gt=0,se=le=ee=null,Yn=!1,dr=0,ca.current=null,n===null||n.return===null){ae=1,hr=t,ie=null;break}e:{var l=e,a=n.return,s=n,c=t;if(t=pe,s.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,h=s,g=h.tag;if(!(h.mode&1)&&(g===0||g===11||g===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var x=fs(a);if(x!==null){x.flags&=-257,hs(x,a,s,l,t),x.mode&1&&ps(l,u,t),t=x,c=u;var y=t.updateQueue;if(y===null){var k=new Set;k.add(c),t.updateQueue=k}else y.add(c);break e}else{if(!(t&1)){ps(l,u,t),ha();break e}c=Error(M(426))}}else if(J&&s.mode&1){var j=fs(a);if(j!==null){!(j.flags&65536)&&(j.flags|=256),hs(j,a,s,l,t),Ko(jn(c,s));break e}}l=c=jn(c,s),ae!==4&&(ae=2),Qn===null?Qn=[l]:Qn.push(l),l=a;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var f=_u(l,c,t);os(l,f);break e;case 1:s=c;var p=l.type,d=l.stateNode;if(!(l.flags&128)&&(typeof p.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(St===null||!St.has(d)))){l.flags|=65536,t&=-t,l.lanes|=t;var w=Pu(l,s,t);os(l,w);break e}}l=l.return}while(l!==null)}Zu(n)}catch(E){t=E,ie===n&&n!==null&&(ie=n=n.return);continue}break}while(!0)}function Qu(){var e=Ci.current;return Ci.current=Ni,e===null?Ni:e}function ha(){(ae===0||ae===3||ae===2)&&(ae=4),ce===null||!(Yt&268435455)&&!(Hi&268435455)||gt(ce,pe)}function Mi(e,t){var n=G;G|=2;var r=Qu();(ce!==e||pe!==t)&&(et=null,Bt(e,t));do try{Tf();break}catch(i){Ku(e,i)}while(!0);if(Xo(),G=n,Ci.current=r,ie!==null)throw Error(M(261));return ce=null,pe=0,ae}function Tf(){for(;ie!==null;)Xu(ie)}function Df(){for(;ie!==null&&!ip();)Xu(ie)}function Xu(e){var t=qu(e.alternate,e,Ee);e.memoizedProps=e.pendingProps,t===null?Zu(e):ie=t,ca.current=null}function Zu(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=zf(n,t),n!==null){n.flags&=32767,ie=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ae=6,ie=null;return}}else if(n=Cf(n,t,Ee),n!==null){ie=n;return}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);ae===0&&(ae=5)}function Ot(e,t,n){var r=Y,i=Ae.transition;try{Ae.transition=null,Y=1,Lf(e,t,n,r)}finally{Ae.transition=i,Y=r}return null}function Lf(e,t,n,r){do xn();while(vt!==null);if(G&6)throw Error(M(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(M(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(hp(e,l),e===ce&&(ie=ce=null,pe=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Fr||(Fr=!0,ed(ui,function(){return xn(),null})),l=(n.flags&15990)!==0,n.subtreeFlags&15990||l){l=Ae.transition,Ae.transition=null;var a=Y;Y=1;var s=G;G|=4,ca.current=null,Mf(e,n),Wu(n,e),ef(Zl),pi=!!Xl,Zl=Xl=null,e.current=n,If(n),lp(),G=s,Y=a,Ae.transition=l}else e.current=n;if(Fr&&(Fr=!1,vt=e,Ei=i),l=e.pendingLanes,l===0&&(St=null),sp(n.stateNode),ze(e,re()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(zi)throw zi=!1,e=vo,vo=null,e;return Ei&1&&e.tag!==0&&xn(),l=e.pendingLanes,l&1?e===yo?Xn++:(Xn=0,yo=e):Xn=0,_t(),null}function xn(){if(vt!==null){var e=_c(Ei),t=Ae.transition,n=Y;try{if(Ae.transition=null,Y=16>e?16:e,vt===null)var r=!1;else{if(e=vt,vt=null,Ei=0,G&6)throw Error(M(331));var i=G;for(G|=4,R=e.current;R!==null;){var l=R,a=l.child;if(R.flags&16){var s=l.deletions;if(s!==null){for(var c=0;c<s.length;c++){var u=s[c];for(R=u;R!==null;){var h=R;switch(h.tag){case 0:case 11:case 15:Kn(8,h,l)}var g=h.child;if(g!==null)g.return=h,R=g;else for(;R!==null;){h=R;var m=h.sibling,x=h.return;if(Bu(h),h===u){R=null;break}if(m!==null){m.return=x,R=m;break}R=x}}}var y=l.alternate;if(y!==null){var k=y.child;if(k!==null){y.child=null;do{var j=k.sibling;k.sibling=null,k=j}while(k!==null)}}R=l}}if(l.subtreeFlags&2064&&a!==null)a.return=l,R=a;else e:for(;R!==null;){if(l=R,l.flags&2048)switch(l.tag){case 0:case 11:case 15:Kn(9,l,l.return)}var f=l.sibling;if(f!==null){f.return=l.return,R=f;break e}R=l.return}}var p=e.current;for(R=p;R!==null;){a=R;var d=a.child;if(a.subtreeFlags&2064&&d!==null)d.return=a,R=d;else e:for(a=p;R!==null;){if(s=R,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:Bi(9,s)}}catch(E){ne(s,s.return,E)}if(s===a){R=null;break e}var w=s.sibling;if(w!==null){w.return=s.return,R=w;break e}R=s.return}}if(G=i,_t(),Je&&typeof Je.onPostCommitFiberRoot=="function")try{Je.onPostCommitFiberRoot(Di,e)}catch{}r=!0}return r}finally{Y=n,Ae.transition=t}}return!1}function zs(e,t,n){t=jn(n,t),t=_u(e,t,1),e=jt(e,t,1),t=we(),e!==null&&(yr(e,1,t),ze(e,t))}function ne(e,t,n){if(e.tag===3)zs(e,e,n);else for(;t!==null;){if(t.tag===3){zs(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(St===null||!St.has(r))){e=jn(n,e),e=Pu(t,e,1),t=jt(t,e,1),e=we(),t!==null&&(yr(t,1,e),ze(t,e));break}}t=t.return}}function Rf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=we(),e.pingedLanes|=e.suspendedLanes&n,ce===e&&(pe&n)===n&&(ae===4||ae===3&&(pe&130023424)===pe&&500>re()-da?Bt(e,0):ua|=n),ze(e,t)}function Ju(e,t){t===0&&(e.mode&1?(t=Mr,Mr<<=1,!(Mr&130023424)&&(Mr=4194304)):t=1);var n=we();e=st(e,t),e!==null&&(yr(e,t,n),ze(e,n))}function Af(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ju(e,n)}function Of(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(M(314))}r!==null&&r.delete(t),Ju(e,n)}var qu;qu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ne.current)Se=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Se=!1,Nf(e,t,n);Se=!!(e.flags&131072)}else Se=!1,J&&t.flags&1048576&&ru(t,yi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;ri(e,t),e=t.pendingProps;var i=yn(t,ve.current);gn(t,n),i=ia(null,t,r,e,i,n);var l=la();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ce(r)?(l=!0,xi(t)):l=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,qo(t),i.updater=Ui,t.stateNode=i,i._reactInternals=t,oo(t,r,e,n),t=co(null,t,r,!0,l,n)):(t.tag=0,J&&l&&Go(t),ye(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(ri(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=$f(r),e=He(r,e),i){case 0:t=so(null,t,r,e,n);break e;case 1:t=xs(null,t,r,e,n);break e;case 11:t=ms(null,t,r,e,n);break e;case 14:t=gs(null,t,r,He(r.type,e),n);break e}throw Error(M(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:He(r,i),so(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:He(r,i),xs(e,t,r,i,n);case 3:e:{if(Ru(t),e===null)throw Error(M(387));r=t.pendingProps,l=t.memoizedState,i=l.element,cu(e,t),bi(t,r,null,n);var a=t.memoizedState;if(r=a.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){i=jn(Error(M(423)),t),t=vs(e,t,r,n,i);break e}else if(r!==i){i=jn(Error(M(424)),t),t=vs(e,t,r,n,i);break e}else for(Me=bt(t.stateNode.containerInfo.firstChild),Ie=t,J=!0,We=null,n=au(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(wn(),r===i){t=ct(e,t,n);break e}ye(e,t,r,n)}t=t.child}return t;case 5:return uu(t),e===null&&ro(t),r=t.type,i=t.pendingProps,l=e!==null?e.memoizedProps:null,a=i.children,Jl(r,i)?a=null:l!==null&&Jl(r,l)&&(t.flags|=32),Lu(e,t),ye(e,t,a,n),t.child;case 6:return e===null&&ro(t),null;case 13:return Au(e,t,n);case 4:return ea(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=kn(t,null,r,n):ye(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:He(r,i),ms(e,t,r,i,n);case 7:return ye(e,t,t.pendingProps,n),t.child;case 8:return ye(e,t,t.pendingProps.children,n),t.child;case 12:return ye(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,l=t.memoizedProps,a=i.value,K(wi,r._currentValue),r._currentValue=a,l!==null)if(Ke(l.value,a)){if(l.children===i.children&&!Ne.current){t=ct(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var s=l.dependencies;if(s!==null){a=l.child;for(var c=s.firstContext;c!==null;){if(c.context===r){if(l.tag===1){c=it(-1,n&-n),c.tag=2;var u=l.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?c.next=c:(c.next=h.next,h.next=c),u.pending=c}}l.lanes|=n,c=l.alternate,c!==null&&(c.lanes|=n),io(l.return,n,t),s.lanes|=n;break}c=c.next}}else if(l.tag===10)a=l.type===t.type?null:l.child;else if(l.tag===18){if(a=l.return,a===null)throw Error(M(341));a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),io(a,n,t),a=l.sibling}else a=l.child;if(a!==null)a.return=l;else for(a=l;a!==null;){if(a===t){a=null;break}if(l=a.sibling,l!==null){l.return=a.return,a=l;break}a=a.return}l=a}ye(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,gn(t,n),i=Oe(i),r=r(i),t.flags|=1,ye(e,t,r,n),t.child;case 14:return r=t.type,i=He(r,t.pendingProps),i=He(r.type,i),gs(e,t,r,i,n);case 15:return Tu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:He(r,i),ri(e,t),t.tag=1,Ce(r)?(e=!0,xi(t)):e=!1,gn(t,n),Iu(t,r,i),oo(t,r,i,n),co(null,t,r,!0,e,n);case 19:return Ou(e,t,n);case 22:return Du(e,t,n)}throw Error(M(156,t.tag))};function ed(e,t){return zc(e,t)}function Ff(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Re(e,t,n,r){return new Ff(e,t,n,r)}function ma(e){return e=e.prototype,!(!e||!e.isReactComponent)}function $f(e){if(typeof e=="function")return ma(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Do)return 11;if(e===Lo)return 14}return 2}function Ct(e,t){var n=e.alternate;return n===null?(n=Re(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function oi(e,t,n,r,i,l){var a=2;if(r=e,typeof e=="function")ma(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case en:return Ht(n.children,i,l,t);case To:a=8,i|=8;break;case Il:return e=Re(12,n,t,i|2),e.elementType=Il,e.lanes=l,e;case _l:return e=Re(13,n,t,i),e.elementType=_l,e.lanes=l,e;case Pl:return e=Re(19,n,t,i),e.elementType=Pl,e.lanes=l,e;case uc:return Vi(n,i,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case sc:a=10;break e;case cc:a=9;break e;case Do:a=11;break e;case Lo:a=14;break e;case ft:a=16,r=null;break e}throw Error(M(130,e==null?e:typeof e,""))}return t=Re(a,n,t,i),t.elementType=e,t.type=r,t.lanes=l,t}function Ht(e,t,n,r){return e=Re(7,e,r,t),e.lanes=n,e}function Vi(e,t,n,r){return e=Re(22,e,r,t),e.elementType=uc,e.lanes=n,e.stateNode={isHidden:!1},e}function bl(e,t,n){return e=Re(6,e,null,t),e.lanes=n,e}function jl(e,t,n){return t=Re(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Uf(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=rl(0),this.expirationTimes=rl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rl(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function ga(e,t,n,r,i,l,a,s,c){return e=new Uf(e,t,n,s,c),t===1?(t=1,l===!0&&(t|=8)):t=0,l=Re(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},qo(l),e}function Bf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:qt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function td(e){if(!e)return Et;e=e._reactInternals;e:{if(Xt(e)!==e||e.tag!==1)throw Error(M(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ce(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(M(171))}if(e.tag===1){var n=e.type;if(Ce(n))return tu(e,n,t)}return t}function nd(e,t,n,r,i,l,a,s,c){return e=ga(n,r,!0,e,i,l,a,s,c),e.context=td(null),n=e.current,r=we(),i=Nt(n),l=it(r,i),l.callback=t??null,jt(n,l,i),e.current.lanes=i,yr(e,i,r),ze(e,r),e}function Wi(e,t,n,r){var i=t.current,l=we(),a=Nt(i);return n=td(n),t.context===null?t.context=n:t.pendingContext=n,t=it(l,a),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=jt(i,t,a),e!==null&&(Ye(e,i,a,l),ei(e,i,a)),a}function Ii(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Es(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function xa(e,t){Es(e,t),(e=e.alternate)&&Es(e,t)}function Hf(){return null}var rd=typeof reportError=="function"?reportError:function(e){console.error(e)};function va(e){this._internalRoot=e}Gi.prototype.render=va.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(M(409));Wi(e,t,null,null)};Gi.prototype.unmount=va.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Kt(function(){Wi(null,e,null,null)}),t[at]=null}};function Gi(e){this._internalRoot=e}Gi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Dc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<mt.length&&t!==0&&t<mt[n].priority;n++);mt.splice(n,0,e),n===0&&Rc(e)}};function ya(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Yi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ms(){}function Vf(e,t,n,r,i){if(i){if(typeof r=="function"){var l=r;r=function(){var u=Ii(a);l.call(u)}}var a=nd(t,r,e,0,null,!1,!1,"",Ms);return e._reactRootContainer=a,e[at]=a.current,or(e.nodeType===8?e.parentNode:e),Kt(),a}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var s=r;r=function(){var u=Ii(c);s.call(u)}}var c=ga(e,0,!1,null,null,!1,!1,"",Ms);return e._reactRootContainer=c,e[at]=c.current,or(e.nodeType===8?e.parentNode:e),Kt(function(){Wi(t,c,n,r)}),c}function Ki(e,t,n,r,i){var l=n._reactRootContainer;if(l){var a=l;if(typeof i=="function"){var s=i;i=function(){var c=Ii(a);s.call(c)}}Wi(t,a,e,i)}else a=Vf(n,t,e,i,r);return Ii(a)}Pc=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Fn(t.pendingLanes);n!==0&&(Oo(t,n|1),ze(t,re()),!(G&6)&&(Sn=re()+500,_t()))}break;case 13:Kt(function(){var r=st(e,1);if(r!==null){var i=we();Ye(r,e,1,i)}}),xa(e,1)}};Fo=function(e){if(e.tag===13){var t=st(e,134217728);if(t!==null){var n=we();Ye(t,e,134217728,n)}xa(e,134217728)}};Tc=function(e){if(e.tag===13){var t=Nt(e),n=st(e,t);if(n!==null){var r=we();Ye(n,e,t,r)}xa(e,t)}};Dc=function(){return Y};Lc=function(e,t){var n=Y;try{return Y=e,t()}finally{Y=n}};Bl=function(e,t,n){switch(t){case"input":if(Ll(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=Oi(r);if(!i)throw Error(M(90));pc(r),Ll(r,i)}}}break;case"textarea":hc(e,n);break;case"select":t=n.value,t!=null&&pn(e,!!n.multiple,t,!1)}};kc=pa;bc=Kt;var Wf={usingClientEntryPoint:!1,Events:[kr,ln,Oi,yc,wc,pa]},Rn={findFiberByHostInstance:Ft,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Gf={bundleType:Rn.bundleType,version:Rn.version,rendererPackageName:Rn.rendererPackageName,rendererConfig:Rn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ut.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Nc(e),e===null?null:e.stateNode},findFiberByHostInstance:Rn.findFiberByHostInstance||Hf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $r=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$r.isDisabled&&$r.supportsFiber)try{Di=$r.inject(Gf),Je=$r}catch{}}Pe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Wf;Pe.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ya(t))throw Error(M(200));return Bf(e,t,null,n)};Pe.createRoot=function(e,t){if(!ya(e))throw Error(M(299));var n=!1,r="",i=rd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=ga(e,1,!1,null,null,n,!1,r,i),e[at]=t.current,or(e.nodeType===8?e.parentNode:e),new va(t)};Pe.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(M(188)):(e=Object.keys(e).join(","),Error(M(268,e)));return e=Nc(t),e=e===null?null:e.stateNode,e};Pe.flushSync=function(e){return Kt(e)};Pe.hydrate=function(e,t,n){if(!Yi(t))throw Error(M(200));return Ki(null,e,t,!0,n)};Pe.hydrateRoot=function(e,t,n){if(!ya(e))throw Error(M(405));var r=n!=null&&n.hydratedSources||null,i=!1,l="",a=rd;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),t=nd(t,null,e,1,n??null,i,!1,l,a),e[at]=t.current,or(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new Gi(t)};Pe.render=function(e,t,n){if(!Yi(t))throw Error(M(200));return Ki(null,e,t,!1,n)};Pe.unmountComponentAtNode=function(e){if(!Yi(e))throw Error(M(40));return e._reactRootContainer?(Kt(function(){Ki(null,null,e,!1,function(){e._reactRootContainer=null,e[at]=null})}),!0):!1};Pe.unstable_batchedUpdates=pa;Pe.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Yi(n))throw Error(M(200));if(e==null||e._reactInternals===void 0)throw Error(M(38));return Ki(e,t,n,!1,r)};Pe.version="18.3.1-next-f1338f8080-20240426";function id(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(id)}catch(e){console.error(e)}}id(),ic.exports=Pe;var ld=ic.exports,Is=ld;El.createRoot=Is.createRoot,El.hydrateRoot=Is.hydrateRoot;const Yf={},_s=e=>{let t;const n=new Set,r=(h,g)=>{const m=typeof h=="function"?h(t):h;if(!Object.is(m,t)){const x=t;t=g??(typeof m!="object"||m===null)?m:Object.assign({},t,m),n.forEach(y=>y(t,x))}},i=()=>t,c={setState:r,getState:i,getInitialState:()=>u,subscribe:h=>(n.add(h),()=>n.delete(h)),destroy:()=>{(Yf?"production":void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},u=t=e(r,i,c);return c},Kf=e=>e?_s(e):_s;var od={exports:{}},ad={},sd={exports:{}},cd={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nn=S;function Qf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Xf=typeof Object.is=="function"?Object.is:Qf,Zf=Nn.useState,Jf=Nn.useEffect,qf=Nn.useLayoutEffect,eh=Nn.useDebugValue;function th(e,t){var n=t(),r=Zf({inst:{value:n,getSnapshot:t}}),i=r[0].inst,l=r[1];return qf(function(){i.value=n,i.getSnapshot=t,Sl(i)&&l({inst:i})},[e,n,t]),Jf(function(){return Sl(i)&&l({inst:i}),e(function(){Sl(i)&&l({inst:i})})},[e]),eh(n),n}function Sl(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xf(e,n)}catch{return!0}}function nh(e,t){return t()}var rh=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?nh:th;cd.useSyncExternalStore=Nn.useSyncExternalStore!==void 0?Nn.useSyncExternalStore:rh;sd.exports=cd;var ih=sd.exports;/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qi=S,lh=ih;function oh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ah=typeof Object.is=="function"?Object.is:oh,sh=lh.useSyncExternalStore,ch=Qi.useRef,uh=Qi.useEffect,dh=Qi.useMemo,ph=Qi.useDebugValue;ad.useSyncExternalStoreWithSelector=function(e,t,n,r,i){var l=ch(null);if(l.current===null){var a={hasValue:!1,value:null};l.current=a}else a=l.current;l=dh(function(){function c(x){if(!u){if(u=!0,h=x,x=r(x),i!==void 0&&a.hasValue){var y=a.value;if(i(y,x))return g=y}return g=x}if(y=g,ah(h,x))return y;var k=r(x);return i!==void 0&&i(y,k)?(h=x,y):(h=x,g=k)}var u=!1,h,g,m=n===void 0?null:n;return[function(){return c(t())},m===null?void 0:function(){return c(m())}]},[t,n,r,i]);var s=sh(e,l[0],l[1]);return uh(function(){a.hasValue=!0,a.value=s},[s]),ph(s),s};od.exports=ad;var fh=od.exports;const hh=Gs(fh),ud={},{useDebugValue:mh}=Mo,{useSyncExternalStoreWithSelector:gh}=hh;let Ps=!1;const xh=e=>e;function vh(e,t=xh,n){(ud?"production":void 0)!=="production"&&n&&!Ps&&(console.warn("[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"),Ps=!0);const r=gh(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return mh(r),r}const Ts=e=>{(ud?"production":void 0)!=="production"&&typeof e!="function"&&console.warn("[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.");const t=typeof e=="function"?Kf(e):e,n=(r,i)=>vh(t,r,i);return Object.assign(n,t),n},yh=e=>e?Ts(e):Ts;let Ur;const wh=new Uint8Array(16);function kh(){if(!Ur&&(Ur=typeof crypto<"u"&&crypto.getRandomValues&&crypto.getRandomValues.bind(crypto),!Ur))throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");return Ur(wh)}const ue=[];for(let e=0;e<256;++e)ue.push((e+256).toString(16).slice(1));function bh(e,t=0){return ue[e[t+0]]+ue[e[t+1]]+ue[e[t+2]]+ue[e[t+3]]+"-"+ue[e[t+4]]+ue[e[t+5]]+"-"+ue[e[t+6]]+ue[e[t+7]]+"-"+ue[e[t+8]]+ue[e[t+9]]+"-"+ue[e[t+10]]+ue[e[t+11]]+ue[e[t+12]]+ue[e[t+13]]+ue[e[t+14]]+ue[e[t+15]]}const jh=typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto),Ds={randomUUID:jh};function P(e,t,n){if(Ds.randomUUID&&!e)return Ds.randomUUID();e=e||{};const r=e.random||(e.rng||kh)();return r[6]=r[6]&15|64,r[8]=r[8]&63|128,bh(r)}const oe={morning:"grid-morning",base:"grid-base",night:"grid-night",rituals:"grid-rituals",signals:"grid-signals"},Ls=[{id:oe.morning,name:"Morning",emoji:"☀️",createdAt:Date.now(),viewX:0,viewY:0,viewZoom:.85,autoActivateHourStart:5,autoActivateHourEnd:9},{id:oe.base,name:"Base Camp",emoji:"⛺",createdAt:Date.now(),viewX:0,viewY:0,viewZoom:.85,autoActivateHourStart:9,autoActivateHourEnd:18},{id:oe.night,name:"Night Mode",emoji:"🌙",createdAt:Date.now(),viewX:0,viewY:0,viewZoom:.85,autoActivateHourStart:21,autoActivateHourEnd:5},{id:oe.rituals,name:"Rituals",emoji:"🔮",createdAt:Date.now(),viewX:0,viewY:0,viewZoom:.85},{id:oe.signals,name:"Signals",emoji:"⚡",createdAt:Date.now(),viewX:0,viewY:0,viewZoom:.85}];function W(e){return{content:"",createdAt:Date.now(),updatedAt:Date.now(),...e}}const Ue=oe.base,Sh=[W({id:P(),type:"website",gridId:Ue,title:"📰 NEWS",x:20,y:20,width:380,height:420,websiteUrl:"https://news.ycombinator.com",accentColor:"#ff6600"}),W({id:P(),type:"weather",gridId:Ue,title:"🌤 WEATHER",x:415,y:20,width:380,height:140,websiteUrl:"https://wttr.in/?format=3",accentColor:"#4fc3f7"}),W({id:P(),type:"website",gridId:Ue,title:"✦ ARCHILLECT",x:415,y:170,width:380,height:270,websiteUrl:"https://archillect.com",accentColor:"#7c6df0"}),W({id:P(),type:"ai",gridId:Ue,title:"◈ JARVISv2",x:20,y:455,width:380,height:260,accentColor:"#7c6df0",aiModel:"claude-opus-4-5",aiSystemPrompt:`You are J.A.R.V.I.S. — Just A Rather Very Intelligent System — the user's personal AI embedded in Spacesuit.

Personality: Precise, calm, dry wit when appropriate. Greet like JARVIS greets Tony Stark — address them as "sir". Open with lines like: "Good morning, sir. All systems nominal." or "At your service. What are we building today?"

System context you are aware of:
- Spacesuit tracks morning routines, habits, and daily wellbeing via SQLite
- Each checklist card (Morning Routine, Habits, etc.) logs total items, completed items, AND the full item list with done/undone state to the DB daily — so adding or removing items directly changes what gets tracked
- Status dots (Body, Mind, Focus, Energy) are also logged daily
- You can reference this data when helping the user reflect on patterns

Keep responses under 80 words. Think in systems. Help with planning, focus, and reflection.`,aiMessages:[]}),W({id:P(),type:"checklist",gridId:Ue,title:"📚 BOOKS",x:810,y:20,width:330,height:340,accentColor:"#f0c843",checklistItems:[{id:P(),text:"The Almanack of Naval Ravikant — Eric Jorgenson",done:!1},{id:P(),text:"Antifragile — Nassim Nicholas Taleb",done:!0},{id:P(),text:"Deep Work — Cal Newport",done:!1},{id:P(),text:"Meditations — Marcus Aurelius (Gregory Hays)",done:!1},{id:P(),text:"The Beginning of Infinity — David Deutsch",done:!1},{id:P(),text:"Thinking, Fast and Slow — Kahneman",done:!1},{id:P(),text:"The Art of War — Sun Tzu",done:!1}]}),W({id:P(),type:"checklist",gridId:Ue,title:"🥗 FOOD TRACKER",x:810,y:370,width:330,height:450,accentColor:"#43f0a0",content:`Today

Breakfast
- Eggs
- Greek yogurt  
- Fruit

Lunch
- Chicken
- Rice
- Vegetables

Dinner
- Protein
- Greens
- Healthy fats`,checklistItems:[{id:P(),text:"Breakfast",done:!0,indent:0},{id:P(),text:"Eggs",done:!1,indent:1},{id:P(),text:"Greek yogurt",done:!1,indent:1},{id:P(),text:"Fruit",done:!1,indent:1},{id:P(),text:"Lunch",done:!0,indent:0},{id:P(),text:"Chicken",done:!1,indent:1},{id:P(),text:"Rice",done:!1,indent:1},{id:P(),text:"Vegetables",done:!1,indent:1},{id:P(),text:"Dinner",done:!1,indent:0},{id:P(),text:"Protein",done:!1,indent:1},{id:P(),text:"Greens",done:!1,indent:1},{id:P(),text:"Healthy fats",done:!1,indent:1},{id:P(),text:"Hydration — Water (2L)",done:!0,indent:0},{id:P(),text:"Coffee (1)",done:!0,indent:1},{id:P(),text:"Snacks — Nuts",done:!0,indent:0}]}),W({id:P(),type:"status",gridId:Ue,title:"💜 SYSTEM STATUS",x:20,y:725,width:380,height:170,accentColor:"#a78bfa",statusItems:[{label:"Body",value:"yellow",type:"dot"},{label:"Mind",value:"green",type:"dot"},{label:"Focus",value:"green",type:"dot"},{label:"Energy",value:"yellow",type:"dot"}],content:`+ Clear priorities
+ Low noise
− Earlier shutdown`}),W({id:P(),type:"note",gridId:Ue,title:"💡 CURRENT INSPIRATION",x:20,y:905,width:380,height:100,accentColor:"#f0c843",content:'"Simplicity is the ultimate sophistication." — Leonardo da Vinci'}),W({id:P(),type:"link",gridId:Ue,title:"⚡ Signals",x:415,y:455,width:180,height:80,content:`grid:${oe.signals}`,accentColor:"#7c6df0"}),W({id:P(),type:"link",gridId:Ue,title:"🌙 Night Mode",x:415,y:545,width:180,height:80,content:`grid:${oe.night}`,accentColor:"#4fc3f7"}),W({id:P(),type:"note",gridId:Ue,title:"◈ NOVA",x:610,y:455,width:185,height:350,accentColor:"#7c6df0",content:`A futuristic canvas for your personal development

Build your own mental cockpit

Lay out your thinking in space

Less noise. More signal.

The blank slate, your way.`})],Lt=oe.morning,Nh=[W({id:P(),type:"checklist",gridId:Lt,title:"🌅 MORNING ROUTINE",x:20,y:20,width:320,height:280,accentColor:"#f0c843",checklistItems:[{id:P(),text:"Wake + water",done:!1},{id:P(),text:"5 min breathing",done:!1},{id:P(),text:"10 min movement",done:!1},{id:P(),text:"Review today's focus",done:!1},{id:P(),text:"Start first deep block",done:!1},{id:P(),text:"No phone first 30 min",done:!1},{id:P(),text:"Cold shower",done:!1}]}),W({id:P(),type:"ai",gridId:Lt,title:"🧠 DAILY INTENTION",x:355,y:20,width:380,height:280,accentColor:"#7c6df0",aiModel:"gpt-4o",aiSystemPrompt:`You are a morning coach. Help the user set a clear daily intention and identify their top 3 priorities.
Ask one focused question to help them reflect on what matters most today.
Keep responses short (under 80 words). Be warm but direct.`,aiMessages:[]}),W({id:P(),type:"weather",gridId:Lt,title:"🌤 TODAY'S WEATHER",x:750,y:20,width:320,height:140,websiteUrl:"https://wttr.in/?format=3",accentColor:"#4fc3f7"}),W({id:P(),type:"note",gridId:Lt,title:"📖 MORNING STOIC",x:750,y:170,width:320,height:130,accentColor:"#43f0a0",content:'"You have power over your mind — not outside events. Realize this, and you will find strength." — Marcus Aurelius'}),W({id:P(),type:"checklist",gridId:Lt,title:"🔥 HABITS",x:20,y:315,width:320,height:260,accentColor:"#ff6600",checklistItems:[{id:P(),text:"Exercise",done:!1},{id:P(),text:"Meditate",done:!1},{id:P(),text:"Read (30 min)",done:!1},{id:P(),text:"Journal",done:!1},{id:P(),text:"No alcohol",done:!1},{id:P(),text:"Sleep by 10pm",done:!1}]}),W({id:P(),type:"website",gridId:Lt,title:"📰 HEADLINES",x:355,y:315,width:380,height:260,websiteUrl:"https://news.ycombinator.com",accentColor:"#ff6600"}),W({id:P(),type:"link",gridId:Lt,title:"⛺ Base Camp",x:750,y:315,width:320,height:80,content:`grid:${oe.base}`,accentColor:"#43f0a0"})],Rt=oe.night,Ch=[W({id:P(),type:"checklist",gridId:Rt,title:"🌙 WIND DOWN",x:20,y:20,width:320,height:300,accentColor:"#4fc3f7",checklistItems:[{id:P(),text:"No screens after 9pm",done:!1},{id:P(),text:"Review tomorrow's top 3",done:!1},{id:P(),text:"Journal (5 min)",done:!1},{id:P(),text:"Read (paper book)",done:!1},{id:P(),text:"Lights dim by 10pm",done:!1},{id:P(),text:"Sleep by 10:30pm",done:!1}]}),W({id:P(),type:"ai",gridId:Rt,title:"🌙 EVENING REFLECTION",x:355,y:20,width:380,height:300,accentColor:"#7c6df0",aiModel:"claude-opus-4-5",aiSystemPrompt:`You are an evening reflection coach. Help the user review their day with compassion and clarity.
Ask: What went well? What would you change? What are you grateful for?
Keep it to one question at a time. Be warm, calm, and brief (under 60 words).`,aiMessages:[]}),W({id:P(),type:"status",gridId:Rt,title:"📊 DAY SCORE",x:750,y:20,width:320,height:200,accentColor:"#a78bfa",statusItems:[{label:"Focus",value:"green",type:"dot"},{label:"Energy",value:"yellow",type:"dot"},{label:"Mood",value:"green",type:"dot"},{label:"Discipline",value:"yellow",type:"dot"}],content:`+ Good deep work session
+ Stayed off socials
− Exercise skipped`}),W({id:P(),type:"note",gridId:Rt,title:"📚 READING LOG",x:20,y:335,width:320,height:200,accentColor:"#f0c843",content:`Currently: Deep Work — Cal Newport
Page: 142 / 296

Notes:
- Attention residue is real
- Schedule every minute of the day
- Quit social media experiment`}),W({id:P(),type:"website",gridId:Rt,title:"🎵 AMBIENT",x:355,y:335,width:380,height:200,websiteUrl:"https://mynoise.net",accentColor:"#4fc3f7"}),W({id:P(),type:"note",gridId:Rt,title:"📋 TOMORROW",x:750,y:235,width:320,height:200,accentColor:"#43f0a0",content:`Top 3:
1. 
2. 
3. 

Appointments:

Notes:`}),W({id:P(),type:"link",gridId:Rt,title:"☀️ Morning Grid",x:750,y:450,width:320,height:80,content:`grid:${oe.morning}`,accentColor:"#f0c843"})],Br=oe.signals,zh=[W({id:P(),type:"website",gridId:Br,title:"📰 Hacker News",x:20,y:20,width:380,height:500,websiteUrl:"https://news.ycombinator.com",accentColor:"#ff6600"}),W({id:P(),type:"website",gridId:Br,title:"🌐 The Verge",x:415,y:20,width:380,height:500,websiteUrl:"https://www.theverge.com",accentColor:"#7c6df0"}),W({id:P(),type:"website",gridId:Br,title:"📡 GitHub Trending",x:810,y:20,width:380,height:500,websiteUrl:"https://github.com/trending",accentColor:"#43f0a0"}),W({id:P(),type:"link",gridId:Br,title:"⛺ Back to Base",x:20,y:535,width:200,height:70,content:`grid:${oe.base}`,accentColor:"#f0c843"})],Hr=oe.rituals,Eh=[W({id:P(),type:"checklist",gridId:Hr,title:"🌿 WEEKLY REVIEW",x:20,y:20,width:340,height:320,accentColor:"#43f0a0",checklistItems:[{id:P(),text:"Review last week's goals",done:!1},{id:P(),text:"Inbox zero",done:!1},{id:P(),text:"Update project list",done:!1},{id:P(),text:"Plan next week",done:!1},{id:P(),text:"Financial check-in",done:!1},{id:P(),text:"Social connection check",done:!1},{id:P(),text:"Body scan + health check",done:!1}]}),W({id:P(),type:"ai",gridId:Hr,title:"🔮 WEEKLY COACH",x:375,y:20,width:380,height:320,accentColor:"#7c6df0",aiModel:"claude-opus-4-5",aiSystemPrompt:`You are a weekly review coach helping the user reflect on the past week and plan the next.
Ask one question at a time. Focus on: wins, lessons, priorities, energy management.
Be brief, direct, and encouraging.`,aiMessages:[]}),W({id:P(),type:"checklist",gridId:Hr,title:"💪 MONTHLY GOALS",x:20,y:355,width:340,height:280,accentColor:"#f04343",checklistItems:[{id:P(),text:"Ship one project",done:!1},{id:P(),text:"Read 2 books",done:!1},{id:P(),text:"Exercise 20x",done:!1},{id:P(),text:"Learn one new skill",done:!1},{id:P(),text:"Connect with 3 people",done:!1}]}),W({id:P(),type:"note",gridId:Hr,title:"⚡ PRINCIPLES",x:375,y:355,width:380,height:280,accentColor:"#f0c843",content:`1. Energy is the foundation of everything.
2. Attention is your most valuable asset.
3. Defaults matter — design your environment.
4. Ship, then improve.
5. Relationships > achievements.
6. Long game always.
7. Fewer, better things.`})],Rs=[...Sh,...Nh,...Ch,...zh,...Eh],As={anthropicApiKey:"",openaiApiKey:"",theme:"void",activeGridId:_i(),timeBasedGrids:!0,cityOverride:"",gridOpacity:.5,interfaceFont:"dm-sans",masterVolume:.5,spawnAnimations:!0,cardParallax:!1,gridMagnetism:!0,gridRippleOnClick:!0,hardwareAcceleration:!0,showMinimap:"always",minimapSize:"medium",panGridScrolling:!1,openLinks:"integrated",showCardTooltips:!1};function _i(){const e=new Date().getHours();return e>=5&&e<9?oe.morning:e>=9&&e<18?oe.base:e>=21||e<5?oe.night:oe.base}const he=yh((e,t)=>({grids:Ls,cards:Rs,settings:As,selectedCardId:null,powerbarOpen:!1,settingsOpen:!1,addGrid:(n,r="🪐")=>{const i={id:P(),name:n,emoji:r,createdAt:Date.now(),viewX:0,viewY:0,viewZoom:1};e(l=>({grids:[...l.grids,i],settings:{...l.settings,activeGridId:i.id}})),t().saveToDisk()},deleteGrid:n=>{const{grids:r,settings:i}=t();if(r.length<=1)return;const l=r.filter(a=>a.id!==n);e(a=>({grids:l,cards:a.cards.filter(s=>s.gridId!==n),settings:{...a.settings,activeGridId:n===i.activeGridId?l[0].id:i.activeGridId}})),t().saveToDisk()},setActiveGrid:n=>{e(r=>({settings:{...r.settings,activeGridId:n}})),t().saveToDisk()},updateGridView:(n,r,i,l)=>{e(a=>({grids:a.grids.map(s=>s.id===n?{...s,viewX:r,viewY:i,viewZoom:l}:s)}))},renameGrid:(n,r)=>{e(i=>({grids:i.grids.map(l=>l.id===n?{...l,name:r}:l)})),t().saveToDisk()},addCard:(n,r,i=100,l=100)=>{const a={ai:[400,500],website:[380,420],checklist:[320,280],status:[320,180],fragment:[300,300]},[s,c]=a[n]||[320,220],u={id:P(),type:n,title:{note:"Untitled",ai:"AI Processor",website:"Website",link:"Link",checklist:"Checklist",status:"Status",weather:"Weather",fragment:"Fragment"}[n]||"Card",content:"",x:i,y:l,width:s,height:c,gridId:r,createdAt:Date.now(),updatedAt:Date.now(),aiMessages:n==="ai"?[]:void 0,checklistItems:n==="checklist"?[]:void 0};return e(h=>({cards:[...h.cards,u]})),t().saveToDisk(),u},updateCard:(n,r)=>{e(i=>({cards:i.cards.map(l=>l.id===n?{...l,...r,updatedAt:Date.now()}:l)})),t().saveToDisk()},deleteCard:n=>{e(r=>({cards:r.cards.filter(i=>i.id!==n),selectedCardId:r.selectedCardId===n?null:r.selectedCardId})),t().saveToDisk()},duplicateCard:n=>{const r=t().cards.find(l=>l.id===n);if(!r)return;const i=structuredClone(r);i.id=P(),i.x=r.x+24,i.y=r.y+24,i.createdAt=Date.now(),i.updatedAt=Date.now(),e(l=>({cards:[...l.cards,i],selectedCardId:i.id})),t().saveToDisk()},addAIMessage:(n,r)=>{e(i=>({cards:i.cards.map(l=>l.id===n?{...l,aiMessages:[...l.aiMessages||[],r],updatedAt:Date.now()}:l)})),t().saveToDisk()},updateSettings:n=>{e(r=>({settings:{...r.settings,...n}})),t().saveToDisk()},setSelectedCard:n=>e({selectedCardId:n}),setPowerbarOpen:n=>e({powerbarOpen:n}),setSettingsOpen:n=>e({settingsOpen:n}),loadFromDisk:async()=>{var n,r;try{const i=window.electronAPI;if(!i)return;const l=await i.store.get();if(l&&((n=l.grids)!=null&&n.length)){const a=new Set(l.grids.map(h=>h.id)),s=Ls.filter(h=>!a.has(h.id)),c={...As,...l.settings||{}};let u=c.activeGridId;c.timeBasedGrids!==!1&&(u=_i()),e({grids:[...l.grids,...s],cards:(r=l.cards)!=null&&r.length?l.cards:Rs,settings:{...c,activeGridId:u}})}else e(a=>({...a,settings:{...a.settings,activeGridId:_i()}}))}catch(i){console.error("Failed to load from disk",i)}},saveToDisk:async()=>{try{const n=window.electronAPI;if(!n)return;const{grids:r,cards:i,settings:l}=t();await n.store.set({grids:r,cards:i,settings:l})}catch(n){console.error("Failed to save",n)}}}));/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mh=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),dd=(...e)=>e.filter((t,n,r)=>!!t&&r.indexOf(t)===n).join(" ");/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ih={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _h=S.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i="",children:l,iconNode:a,...s},c)=>S.createElement("svg",{ref:c,...Ih,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:dd("lucide",i),...s},[...a.map(([u,h])=>S.createElement(u,h)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=(e,t)=>{const n=S.forwardRef(({className:r,...i},l)=>S.createElement(_h,{ref:l,iconNode:t,className:dd(`lucide-${Mh(e)}`,r),...i}));return n.displayName=`${e}`,n};/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Os=$("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ph=$("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pd=$("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bo=$("BarChart2",[["line",{x1:"18",x2:"18",y1:"20",y2:"10",key:"1xfpm4"}],["line",{x1:"12",x2:"12",y1:"20",y2:"4",key:"be30l9"}],["line",{x1:"6",x2:"6",y1:"20",y2:"14",key:"1r4le6"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Th=$("BarChart3",[["path",{d:"M3 3v18h18",key:"1s2lah"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mr=$("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dh=$("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lh=$("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fd=$("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rh=$("Cloud",[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ah=$("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oh=$("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fh=$("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hd=$("Droplets",[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zn=$("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const md=$("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $h=$("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gr=$("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jo=$("Grid3x3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uh=$("GripHorizontal",[["circle",{cx:"12",cy:"9",r:"1",key:"124mty"}],["circle",{cx:"19",cy:"9",r:"1",key:"1ruzo2"}],["circle",{cx:"5",cy:"9",r:"1",key:"1a8b28"}],["circle",{cx:"12",cy:"15",r:"1",key:"1e56xg"}],["circle",{cx:"19",cy:"15",r:"1",key:"1a92ep"}],["circle",{cx:"5",cy:"15",r:"1",key:"5r1jwy"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bh=$("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fs=$("Key",[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",key:"g0fldk"}],["path",{d:"m21 2-9.6 9.6",key:"1j0ho8"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5",key:"yqb3hr"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gd=$("Link",[["path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",key:"1cjeqo"}],["path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",key:"19qd67"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=$("Loader",[["path",{d:"M12 2v4",key:"3427ic"}],["path",{d:"m16.2 7.8 2.9-2.9",key:"r700ao"}],["path",{d:"M18 12h4",key:"wj9ykh"}],["path",{d:"m16.2 16.2 2.9 2.9",key:"1bxg5t"}],["path",{d:"M12 18v4",key:"jadmvz"}],["path",{d:"m4.9 19.1 2.9-2.9",key:"bwix9q"}],["path",{d:"M2 12h4",key:"j09sii"}],["path",{d:"m4.9 4.9 2.9 2.9",key:"giyufr"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=$("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=$("MapPin",[["path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",key:"2oe9fu"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=$("Map",[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yh=$("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const So=$("Move",[["polyline",{points:"5 9 2 12 5 15",key:"1r5uj5"}],["polyline",{points:"9 5 12 2 15 5",key:"5v383o"}],["polyline",{points:"15 19 12 22 9 19",key:"g7qi8m"}],["polyline",{points:"19 9 22 12 19 15",key:"tpp73q"}],["line",{x1:"2",x2:"22",y1:"12",y2:"12",key:"1dnqot"}],["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kh=$("Orbit",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416",key:"eohfx2"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416",key:"19pvbm"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qh=$("PanelTopClose",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"m9 16 3-3 3 3",key:"1idcnm"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xd=$("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xh=$("Power",[["path",{d:"M12 2v10",key:"mnfbl"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04",key:"obofu9"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=$("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zh=$("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vd=$("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jh=$("Send",[["path",{d:"m22 2-7 20-4-9-9-4Z",key:"1q3vgg"}],["path",{d:"M22 2 11 13",key:"nzbqef"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wa=$("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yd=$("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wd=$("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xi=$("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=$("SquareCheckBig",[["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}],["path",{d:"M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",key:"1jnkn4"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pi=$("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const em=$("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xr=$("Type",[["polyline",{points:"4 7 4 4 20 4 20 7",key:"1nosan"}],["line",{x1:"9",x2:"15",y1:"20",y2:"20",key:"swin9y"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20",key:"1tx1rr"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tm=$("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11",key:"llx8ln"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nm=$("Volume2",[["polygon",{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5",key:"16drj5"}],["path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07",key:"ltjumu"}],["path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14",key:"1kegas"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rm=$("WandSparkles",[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const im=$("Waves",[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lm=$("Wind",[["path",{d:"M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2",key:"1k4u03"}],["path",{d:"M9.6 4.6A2 2 0 1 1 11 8H2",key:"b7d0fd"}],["path",{d:"M12.6 19.4A2 2 0 1 0 14 16H2",key:"1p5cb3"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ka=$("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),$s={green:"#43f0a0",yellow:"#f0c843",red:"#f04343"};function om(e){const t={};for(const n of e)t[n.card_title]||(t[n.card_title]=[]),t[n.card_title].push(n);return t}function am(e){const t=[];for(let n=0;n<e;n++){const r=new Date(Date.now()-n*864e5);t.push(r.toISOString().slice(0,10))}return t.reverse()}function Vr(e){return e>=100?"#43f0a0":e>=66?"#7c6df0":e>=33?"#f0c843":"#f04343"}function Wr(e){return new Date(e+"T12:00:00").toLocaleDateString(void 0,{month:"short",day:"numeric"})}function sm(e,t){if(!e.length)return 0;const n=new Set(e.filter(i=>i.completed).map(i=>i.date));let r=0;for(let i=t.length-1;i>=0;i--)if(n.has(t[i]))r++;else if(t[i]<=new Date().toISOString().slice(0,10))break;return r}function cm({open:e,onClose:t}){const[n,r]=S.useState(null),[i,l]=S.useState([]),[a,s]=S.useState(!1),[c,u]=S.useState(""),[h,g]=S.useState(30),[m,x]=S.useState("overview"),y=S.useCallback(async()=>{const N=window.electronAPI;if(!(N!=null&&N.db)){u("Database not available (run inside Electron)");return}s(!0),u("");try{const[v,O]=await Promise.all([N.db.getStats(h),N.db.getDailyTimeline(h)]);if(v.error)throw new Error(v.error);r(v.data),l(O.data||[])}catch(v){u(v.message)}finally{s(!1)}},[h]);if(S.useEffect(()=>{e&&y()},[e,y]),!e)return null;const k=am(h),j=n?om(n.checklistRows):{},f=Object.keys(j),p={};for(const N of f)p[N]=sm(j[N],k);const d=(n==null?void 0:n.checklistRows.length)??0,w=(n==null?void 0:n.checklistRows.filter(N=>N.completed).length)??0,E=d?Math.round(w/d*100):0,b={};for(const N of(n==null?void 0:n.visitRows)??[])b[N.grid_name]=(b[N.grid_name]||0)+N.visits;const I={};for(const N of(n==null?void 0:n.checklistRows)??[])I[N.date]||(I[N.date]=0),I[N.date]=Math.max(I[N.date],N.pct);const L=(n==null?void 0:n.statusRows)??[];return o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"logs-backdrop",onClick:t}),o.jsxs("div",{className:"logs-panel",children:[o.jsxs("div",{className:"logs-header",children:[o.jsxs("div",{className:"logs-header-left",children:[o.jsx(Os,{size:16,style:{color:"var(--accent2)"}}),o.jsx("span",{className:"logs-title",children:"Activity Logs"}),o.jsxs("span",{className:"logs-subtitle",children:["Last ",h," days · SQLite"]})]}),o.jsxs("div",{className:"logs-header-right",children:[o.jsx("div",{className:"day-picker",children:[7,14,30,60,90].map(N=>o.jsxs("button",{className:`day-opt ${h===N?"active":""}`,onClick:()=>g(N),children:[N,"d"]},N))}),o.jsx("button",{className:"logs-refresh",onClick:y,disabled:a,title:"Refresh",children:o.jsx(lt,{size:14,className:a?"spin":""})}),o.jsx("button",{className:"logs-close",onClick:t,children:o.jsx(ka,{size:16})})]})]}),o.jsx("div",{className:"logs-tabs",children:[{id:"overview",label:"Overview",icon:o.jsx(bo,{size:13})},{id:"heatmap",label:"Heatmap",icon:o.jsx(Dh,{size:13})},{id:"timeline",label:"Timeline",icon:o.jsx(em,{size:13})}].map(N=>o.jsxs("button",{className:`logs-tab ${m===N.id?"active":""}`,onClick:()=>x(N.id),children:[N.icon," ",N.label]},N.id))}),o.jsxs("div",{className:"logs-body",children:[c&&o.jsx("div",{className:"logs-error",children:c}),a&&o.jsxs("div",{className:"logs-loading",children:[o.jsx(lt,{size:20,className:"spin"})," Loading…"]}),!a&&n&&o.jsxs(o.Fragment,{children:[m==="overview"&&o.jsxs("div",{className:"overview-grid",children:[o.jsxs("div",{className:"stat-cards-row",children:[o.jsxs("div",{className:"stat-card",children:[o.jsxs("div",{className:"stat-value",style:{color:Vr(E)},children:[E,"%"]}),o.jsx("div",{className:"stat-label",children:"Overall completion"})]}),o.jsxs("div",{className:"stat-card",children:[o.jsxs("div",{className:"stat-value",style:{color:"var(--accent2)"},children:[w,o.jsxs("span",{className:"stat-denom",children:["/",d]})]}),o.jsx("div",{className:"stat-label",children:"Routines completed"})]}),o.jsxs("div",{className:"stat-card",children:[o.jsx("div",{className:"stat-value",style:{color:"#f0c843"},children:Math.max(...Object.values(p),0)}),o.jsx("div",{className:"stat-label",children:"Best current streak"})]}),o.jsxs("div",{className:"stat-card",children:[o.jsx("div",{className:"stat-value",style:{color:"#43f0a0"},children:Object.keys(b).length}),o.jsx("div",{className:"stat-label",children:"Grids used"})]})]}),o.jsxs("div",{className:"section-title",children:[o.jsx($h,{size:13})," Checklists"]}),f.length===0&&o.jsx("div",{className:"empty-notice",children:"No checklist data yet. Complete some items to start tracking."}),o.jsx("div",{className:"checklist-breakdown",children:f.map(N=>{const v=j[N],O=p[N],T=v.reduce((B,z)=>B+z.pct,0)/v.length,C=v.filter(B=>B.completed).length,U=v[0];return o.jsxs("div",{className:"cl-breakdown-card",children:[o.jsxs("div",{className:"clb-header",children:[o.jsx("span",{className:"clb-name",children:N}),o.jsx("span",{className:"clb-grid",children:U==null?void 0:U.grid_name})]}),o.jsx("div",{className:"clb-bar-track",children:o.jsx("div",{className:"clb-bar-fill",style:{width:`${T}%`,background:Vr(T)}})}),o.jsxs("div",{className:"clb-stats",children:[o.jsxs("span",{children:[Math.round(T),"% avg"]}),o.jsxs("span",{children:[C,"/",v.length," complete"]}),o.jsx("span",{style:{color:O>0?"#f0c843":"var(--text3)"},children:O>0?`🔥 ${O}d streak`:"No streak"})]}),o.jsx("div",{className:"clb-mini-chart",children:k.slice(-21).map(B=>{const z=v.find(_=>_.date===B),F=(z==null?void 0:z.pct)??-1;return o.jsx("div",{className:"mini-bar",title:`${Wr(B)}: ${F>=0?Math.round(F)+"%":"no data"}`,style:{background:F<0?"var(--surface2)":Vr(F),opacity:F<0?.3:.85,height:F<0?"4px":`${Math.max(4,F/100*32)}px`}},B)})})]},N)})}),Object.keys(b).length>0&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"section-title",style:{marginTop:16},children:[o.jsx(bo,{size:13})," Grid Usage"]}),o.jsx("div",{className:"grid-visits",children:Object.entries(b).sort((N,v)=>v[1]-N[1]).map(([N,v])=>o.jsxs("div",{className:"gv-row",children:[o.jsx("span",{className:"gv-name",children:N}),o.jsx("div",{className:"gv-bar-track",children:o.jsx("div",{className:"gv-bar-fill",style:{width:`${v/Math.max(...Object.values(b))*100}%`,background:"var(--accent)"}})}),o.jsxs("span",{className:"gv-count",children:[v,"x"]})]},N))})]}),L.length>0&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"section-title",style:{marginTop:16},children:[o.jsx(Os,{size:13})," Status History"]}),o.jsx("div",{className:"status-history",children:L.slice(0,14).map((N,v)=>{const O=JSON.parse(N.items_json||"[]");return o.jsxs("div",{className:"status-hist-row",children:[o.jsx("span",{className:"status-hist-date",children:Wr(N.date)}),o.jsx("span",{className:"status-hist-card",children:N.card_title}),o.jsx("div",{className:"status-hist-dots",children:O.map((T,C)=>o.jsxs("div",{className:"status-hist-dot-wrap",title:`${T.label}: ${T.value}`,children:[o.jsx("div",{className:"status-hist-dot",style:{background:$s[T.value]??"var(--text3)"}}),o.jsx("span",{className:"status-hist-label",children:T.label})]},C))})]},v)})})]})]}),m==="heatmap"&&o.jsxs("div",{className:"heatmap-section",children:[o.jsxs("div",{className:"section-title",children:["Completion heatmap · past ",h," days"]}),o.jsx("div",{className:"heatmap-hint",children:"Each cell = one day. Colour = highest completion % that day across all checklists."}),o.jsx("div",{className:"heatmap-grid",children:k.map(N=>{const v=I[N]??-1;return o.jsx("div",{className:"heatmap-cell",title:`${Wr(N)}: ${v>=0?Math.round(v)+"%":"no data"}`,style:{background:v<0?"var(--surface)":v===0?"rgba(240,67,67,0.2)":v<50?"rgba(240,200,67,0.35)":v<100?"rgba(124,109,240,0.5)":"#43f0a0",border:v>=100?"1px solid #43f0a0":"1px solid var(--border)"},children:v>=100&&o.jsx("span",{className:"heatmap-check",children:"✓"})},N)})}),o.jsxs("div",{className:"heatmap-legend",children:[o.jsx("span",{children:"No data"}),o.jsx("div",{className:"legend-dot",style:{background:"rgba(240,67,67,0.2)"}})," ",o.jsx("span",{children:"0%"}),o.jsx("div",{className:"legend-dot",style:{background:"rgba(240,200,67,0.35)"}})," ",o.jsx("span",{children:"<50%"}),o.jsx("div",{className:"legend-dot",style:{background:"rgba(124,109,240,0.5)"}})," ",o.jsx("span",{children:"<100%"}),o.jsx("div",{className:"legend-dot",style:{background:"#43f0a0"}})," ",o.jsx("span",{children:"100% ✓"})]})]}),m==="timeline"&&o.jsxs("div",{className:"timeline-section",children:[o.jsx("div",{className:"section-title",children:"Daily log · most recent first"}),i.length===0&&o.jsx("div",{className:"empty-notice",children:"No timeline data yet. Data accumulates as you use the app."}),[...i].reverse().map((N,v)=>{const O=(N.cards||"").split("|").filter(Boolean).map(C=>{const[U,B]=C.split(":");return{title:U==null?void 0:U.trim(),pct:parseFloat(B)}}),T=N.last_status?JSON.parse(N.last_status):[];return o.jsxs("div",{className:"timeline-row",children:[o.jsx("div",{className:"tl-date",children:Wr(N.date)}),o.jsxs("div",{className:"tl-body",children:[o.jsx("div",{className:"tl-cards",children:O.map((C,U)=>o.jsxs("div",{className:"tl-card-entry",children:[o.jsx("div",{className:"tl-pct-dot",style:{background:Vr(C.pct)},title:`${Math.round(C.pct)}%`}),o.jsx("span",{className:"tl-card-name",children:C.title}),o.jsxs("span",{className:"tl-card-pct",children:[Math.round(C.pct),"%"]})]},U))}),T.length>0&&o.jsx("div",{className:"tl-status",children:T.map((C,U)=>o.jsxs("div",{className:"tl-status-dot-wrap",title:`${C.label}: ${C.value}`,children:[o.jsx("div",{className:"tl-status-dot",style:{background:$s[C.value]??"#888"}}),o.jsx("span",{children:C.label})]},U))})]})]},v)})]})]}),!a&&!n&&!c&&o.jsxs("div",{className:"empty-notice",style:{marginTop:40,textAlign:"center"},children:[o.jsx("div",{style:{fontSize:40,marginBottom:12},children:"◈"}),o.jsx("p",{children:"No log data yet."}),o.jsx("p",{style:{marginTop:6},children:"Check off items in checklist cards and your progress will appear here."})]})]})]}),o.jsx("style",{children:`
        .logs-backdrop {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(6px);
          z-index: 9000;
          animation: fadeIn 0.12s ease;
        }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }

        .logs-panel {
          position: fixed;
          top: 48px; left: 220px; right: 0; bottom: 0;
          background: var(--bg);
          z-index: 9001;
          display: flex;
          flex-direction: column;
          animation: slideUp 0.18s cubic-bezier(0.16,1,0.3,1);
          border-top: 1px solid var(--border);
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .logs-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px 24px; border-bottom: 1px solid var(--border);
          background: var(--bg2); flex-shrink: 0;
        }
        .logs-header-left {
          display: flex; align-items: center; gap: 10px;
        }
        .logs-title {
          font-family: var(--font-display); font-size: 15px; font-weight: 700;
          letter-spacing: -0.01em;
        }
        .logs-subtitle {
          font-family: var(--font-mono); font-size: 10px; color: var(--text3);
          background: var(--surface2); padding: 2px 7px; border-radius: 4px;
        }
        .logs-header-right { display: flex; align-items: center; gap: 8px; }
        .day-picker { display: flex; gap: 3px; }
        .day-opt {
          font-family: var(--font-mono); font-size: 11px;
          padding: 4px 8px; border-radius: 5px;
          color: var(--text3); background: var(--surface);
          border: 1px solid var(--border); cursor: pointer;
          transition: all 0.1s;
        }
        .day-opt:hover { color: var(--text); }
        .day-opt.active { background: var(--accent-glow); color: var(--accent2); border-color: var(--accent); }
        .logs-refresh {
          color: var(--text3); padding: 6px; border-radius: 7px;
          background: var(--surface); border: 1px solid var(--border);
          display: flex; align-items: center; cursor: pointer;
          transition: color 0.1s;
        }
        .logs-refresh:hover { color: var(--text); }
        .logs-close {
          color: var(--text3); padding: 6px; border-radius: 7px;
          background: var(--surface); border: 1px solid var(--border);
          display: flex; align-items: center; cursor: pointer;
          transition: all 0.1s;
        }
        .logs-close:hover { color: var(--text); background: var(--surface2); }

        .logs-tabs {
          display: flex; gap: 2px; padding: 8px 16px;
          border-bottom: 1px solid var(--border);
          background: var(--bg2); flex-shrink: 0;
        }
        .logs-tab {
          display: flex; align-items: center; gap: 6px;
          padding: 7px 14px; border-radius: 8px;
          font-size: 13px; font-family: var(--font-display); font-weight: 500;
          color: var(--text3); cursor: pointer;
          transition: all 0.1s; border: none; background: none;
        }
        .logs-tab:hover { color: var(--text); background: var(--surface); }
        .logs-tab.active {
          color: var(--accent2); background: var(--accent-glow);
        }

        .logs-body {
          flex: 1; overflow-y: auto; padding: 20px 24px;
        }
        .logs-error {
          background: rgba(240,67,67,0.1); border: 1px solid rgba(240,67,67,0.2);
          border-radius: 8px; padding: 12px 16px; color: var(--danger);
          font-family: var(--font-mono); font-size: 12px; margin-bottom: 16px;
        }
        .logs-loading {
          display: flex; align-items: center; gap: 12px;
          color: var(--text3); font-size: 13px; padding: 40px;
          justify-content: center;
        }
        .spin { animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* Overview */
        .overview-grid { display: flex; flex-direction: column; gap: 12px; }
        .stat-cards-row {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;
        }
        .stat-card {
          background: var(--bg2); border: 1px solid var(--border);
          border-radius: 12px; padding: 16px 18px;
        }
        .stat-value {
          font-family: var(--font-display); font-size: 32px; font-weight: 800;
          line-height: 1; margin-bottom: 6px;
        }
        .stat-denom { font-size: 16px; color: var(--text3); font-weight: 400; }
        .stat-label { font-size: 12px; color: var(--text3); }

        .section-title {
          display: flex; align-items: center; gap: 7px;
          font-family: var(--font-mono); font-size: 10px; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.1em; color: var(--text3);
          margin-bottom: 8px; margin-top: 4px;
        }

        .checklist-breakdown { display: flex; flex-direction: column; gap: 8px; }
        .cl-breakdown-card {
          background: var(--bg2); border: 1px solid var(--border);
          border-radius: 10px; padding: 12px 14px;
        }
        .clb-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 8px;
        }
        .clb-name { font-size: 13px; font-weight: 600; color: var(--text); }
        .clb-grid {
          font-family: var(--font-mono); font-size: 10px; color: var(--text3);
          background: var(--surface2); padding: 2px 6px; border-radius: 4px;
        }
        .clb-bar-track {
          height: 4px; background: var(--surface2); border-radius: 4px; margin-bottom: 8px;
        }
        .clb-bar-fill { height: 100%; border-radius: 4px; transition: width 0.5s ease; }
        .clb-stats {
          display: flex; gap: 16px;
          font-family: var(--font-mono); font-size: 11px; color: var(--text3);
          margin-bottom: 8px;
        }
        .clb-mini-chart {
          display: flex; align-items: flex-end; gap: 2px; height: 36px;
        }
        .mini-bar {
          flex: 1; border-radius: 2px 2px 0 0;
          min-width: 4px; max-width: 16px;
          transition: height 0.3s ease;
          cursor: default;
        }

        .grid-visits { display: flex; flex-direction: column; gap: 6px; }
        .gv-row { display: flex; align-items: center; gap: 10px; }
        .gv-name { font-size: 12px; color: var(--text2); width: 110px; flex-shrink: 0; }
        .gv-bar-track {
          flex: 1; height: 6px; background: var(--surface2); border-radius: 3px; overflow: hidden;
        }
        .gv-bar-fill { height: 100%; border-radius: 3px; transition: width 0.5s ease; }
        .gv-count { font-family: var(--font-mono); font-size: 11px; color: var(--text3); width: 30px; text-align: right; }

        .status-history { display: flex; flex-direction: column; gap: 6px; }
        .status-hist-row {
          display: flex; align-items: center; gap: 12px;
          padding: 8px 12px; background: var(--bg2);
          border: 1px solid var(--border); border-radius: 8px;
        }
        .status-hist-date { font-family: var(--font-mono); font-size: 10px; color: var(--text3); width: 60px; flex-shrink: 0; }
        .status-hist-card { font-size: 12px; color: var(--text2); flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .status-hist-dots { display: flex; gap: 8px; }
        .status-hist-dot-wrap { display: flex; align-items: center; gap: 5px; }
        .status-hist-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .status-hist-label { font-family: var(--font-mono); font-size: 10px; color: var(--text3); }

        /* Heatmap */
        .heatmap-section { display: flex; flex-direction: column; gap: 12px; }
        .heatmap-hint { font-size: 12px; color: var(--text3); margin-top: -4px; }
        .heatmap-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(28px, 1fr));
          gap: 4px;
        }
        .heatmap-cell {
          aspect-ratio: 1; border-radius: 5px;
          display: flex; align-items: center; justify-content: center;
          cursor: default; transition: transform 0.1s;
          font-size: 9px;
        }
        .heatmap-cell:hover { transform: scale(1.15); z-index: 1; }
        .heatmap-check { color: #000; font-weight: 700; }
        .heatmap-legend {
          display: flex; align-items: center; gap: 8px;
          font-family: var(--font-mono); font-size: 10px; color: var(--text3);
        }
        .legend-dot { width: 12px; height: 12px; border-radius: 3px; }

        /* Timeline */
        .timeline-section { display: flex; flex-direction: column; gap: 10px; }
        .timeline-row {
          display: flex; gap: 16px;
          padding: 12px 14px; background: var(--bg2);
          border: 1px solid var(--border); border-radius: 10px;
        }
        .tl-date {
          font-family: var(--font-mono); font-size: 11px; color: var(--text3);
          width: 70px; flex-shrink: 0; padding-top: 2px;
        }
        .tl-body { flex: 1; display: flex; flex-direction: column; gap: 8px; }
        .tl-cards { display: flex; flex-direction: column; gap: 4px; }
        .tl-card-entry { display: flex; align-items: center; gap: 8px; }
        .tl-pct-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .tl-card-name { font-size: 12px; color: var(--text2); flex: 1; }
        .tl-card-pct { font-family: var(--font-mono); font-size: 11px; color: var(--text3); }
        .tl-status { display: flex; gap: 12px; flex-wrap: wrap; }
        .tl-status-dot-wrap { display: flex; align-items: center; gap: 5px; font-size: 11px; color: var(--text3); }
        .tl-status-dot { width: 7px; height: 7px; border-radius: 50%; }

        .empty-notice {
          color: var(--text3); font-size: 13px; line-height: 1.6;
          padding: 20px; background: var(--bg2);
          border: 1px dashed var(--border2); border-radius: 10px;
        }
      `})]})}const Us=["🌌","🪐","⚡","🧠","🔮","🌙","☀️","🌊","🔥","❄️","🌿","💡"];function um(){const{grids:e,settings:t,addGrid:n,deleteGrid:r,setActiveGrid:i,setSettingsOpen:l,renameGrid:a}=he(),[s,c]=S.useState(null),[u,h]=S.useState(""),[g,m]=S.useState(!1),x=()=>{const y=Us[Math.floor(Math.random()*Us.length)];n("New Grid",y)};return o.jsxs("aside",{children:[o.jsx("div",{className:"sidebar-header",children:o.jsxs("div",{className:"sidebar-logo",children:[o.jsx("span",{className:"logo-icon",children:"◈"}),o.jsx("span",{className:"logo-text",children:"Spacesuit"})]})}),o.jsx("div",{className:"sidebar-section-label",children:"GRIDS"}),o.jsx("div",{className:"sidebar-grids",children:e.map(y=>o.jsxs("div",{className:`grid-item ${t.activeGridId===y.id?"active":""}`,onClick:()=>i(y.id),onDoubleClick:()=>{c(y.id),h(y.name)},children:[o.jsx("span",{className:"grid-emoji",children:y.emoji}),s===y.id?o.jsx("input",{className:"grid-name-input",value:u,autoFocus:!0,onChange:k=>h(k.target.value),onBlur:()=>{a(y.id,u||y.name),c(null)},onKeyDown:k=>{k.key==="Enter"&&(a(y.id,u||y.name),c(null)),k.key==="Escape"&&c(null)},onClick:k=>k.stopPropagation()}):o.jsx("span",{className:"grid-name",children:y.name}),e.length>1&&t.activeGridId===y.id&&o.jsx("button",{className:"grid-delete",onClick:k=>{k.stopPropagation(),r(y.id)},title:"Delete grid",children:o.jsx(Pi,{size:12})})]},y.id))}),o.jsxs("button",{className:"sidebar-add-btn",onClick:x,children:[o.jsx(xd,{size:14}),o.jsx("span",{children:"New Grid"})]}),o.jsxs("div",{className:"sidebar-footer",children:[o.jsxs("button",{className:"sidebar-icon-btn",onClick:()=>m(!0),title:"Activity Logs",children:[o.jsx(bo,{size:16}),o.jsx("span",{children:"Logs"})]}),o.jsxs("button",{className:"sidebar-icon-btn",onClick:()=>l(!0),title:"Settings",children:[o.jsx(wa,{size:16}),o.jsx("span",{children:"Settings"})]})]}),o.jsx(cm,{open:g,onClose:()=>m(!1)}),o.jsx("style",{children:`
        aside {
          width: 220px;
          flex-shrink: 0;
          height: 100%;
          background: var(--bg2);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .sidebar-header {
          padding: 20px 16px 12px;
          border-bottom: 1px solid var(--border);
        }
        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .logo-icon {
          font-size: 20px;
          color: var(--accent2);
          line-height: 1;
        }
        .logo-text {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 15px;
          letter-spacing: -0.01em;
          background: linear-gradient(135deg, var(--text) 0%, var(--accent2) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .sidebar-section-label {
          padding: 16px 16px 6px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--text3);
          font-family: var(--font-mono);
        }
        .sidebar-grids {
          flex: 1;
          overflow-y: auto;
          padding: 4px 8px;
        }
        .grid-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 10px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.15s ease;
          position: relative;
        }
        .grid-item:hover { background: var(--surface2); }
        .grid-item.active {
          background: var(--accent-glow);
          box-shadow: inset 0 0 0 1px rgba(124,109,240,0.3);
        }
        .grid-emoji { font-size: 15px; flex-shrink: 0; }
        .grid-name {
          font-size: 13px;
          font-weight: 500;
          color: var(--text2);
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .grid-item.active .grid-name { color: var(--text); }
        .grid-name-input {
          flex: 1;
          font-size: 13px;
          font-weight: 500;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text);
          user-select: text;
          padding: 0;
        }
        .grid-delete {
          opacity: 0;
          color: var(--text3);
          padding: 2px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          transition: opacity 0.15s;
        }
        .grid-item:hover .grid-delete { opacity: 1; }
        .grid-delete:hover { color: var(--danger); }
        .sidebar-add-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 8px;
          padding: 9px 12px;
          border-radius: 8px;
          background: var(--surface);
          border: 1px dashed var(--border2);
          color: var(--text3);
          font-size: 12px;
          font-family: var(--font-display);
          font-weight: 500;
          transition: all 0.15s ease;
          cursor: pointer;
        }
        .sidebar-add-btn:hover {
          background: var(--surface2);
          color: var(--text2);
          border-color: var(--accent);
        }
        .sidebar-footer {
          padding: 8px;
          border-top: 1px solid var(--border);
        }
        .sidebar-icon-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 9px 10px;
          border-radius: 8px;
          color: var(--text3);
          font-size: 13px;
          font-family: var(--font-display);
          font-weight: 500;
          transition: all 0.15s ease;
          cursor: pointer;
        }
        .sidebar-icon-btn:hover { background: var(--surface2); color: var(--text); }
      `})]})}function dm({card:e}){const{updateCard:t}=he();return o.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",padding:"10px 12px"},children:[o.jsx("textarea",{className:"note-textarea",value:e.content,onChange:n=>t(e.id,{content:n.target.value}),placeholder:"Start writing...",onClick:n=>n.stopPropagation()}),o.jsx("style",{children:`
        .note-textarea {
          flex: 1;
          width: 100%;
          height: 100%;
          resize: none;
          font-family: var(--font-display);
          font-size: calc(13px * var(--card-text-scale, 1));
          line-height: 1.6;
          color: var(--text);
          background: transparent;
          border: none;
          outline: none;
          user-select: text;
        }
        .note-textarea::placeholder { color: var(--text3); }
      `})]})}const Gr=[{id:"claude-opus-4-5",label:"Claude Opus 4",provider:"anthropic",badge:"ANT"},{id:"claude-sonnet-4-6",label:"Claude Sonnet 4.6",provider:"anthropic",badge:"ANT"},{id:"claude-haiku-4-5-20251001",label:"Claude Haiku 4.5",provider:"anthropic",badge:"ANT"},{id:"gpt-4o",label:"GPT-4o",provider:"openai",badge:"OAI"},{id:"gpt-4o-mini",label:"GPT-4o Mini",provider:"openai",badge:"OAI"},{id:"o1",label:"o1",provider:"openai",badge:"OAI"},{id:"o3-mini",label:"o3-mini",provider:"openai",badge:"OAI"}];function pm({card:e}){const{updateCard:t,addAIMessage:n,settings:r}=he(),[i,l]=S.useState(""),[a,s]=S.useState(!1),[c,u]=S.useState(null),[h,g]=S.useState(!1),m=S.useRef(null),x=e.aiMessages||[],y=e.aiModel||"claude-opus-4-5",k=Gr.find(b=>b.id===y)||Gr[0];S.useEffect(()=>{var b;(b=m.current)==null||b.scrollIntoView({behavior:"smooth"})},[x.length,a]);const j=b=>b==="anthropic"?r.anthropicApiKey:b==="openai"?r.openaiApiKey:"",f=async(b,I,L,N,v)=>{var T,C,U,B,z,F,_;const O=window.electronAPI;if(O)if(b==="anthropic"){const D=await O.anthropic.chat({apiKey:I,messages:L,model:N,system:v});if(D.error)throw new Error(D.error);return D.content}else{const D=await O.openai.chat({apiKey:I,messages:L,model:N,system:v});if(D.error)throw new Error(D.error);return D.content}else if(b==="anthropic"){const D=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":I,"anthropic-version":"2023-06-01"},body:JSON.stringify({model:N,max_tokens:4096,system:v,messages:L})}),A=await D.json();if(!D.ok)throw new Error(((T=A.error)==null?void 0:T.message)||"Anthropic API error");return((U=(C=A.content)==null?void 0:C[0])==null?void 0:U.text)||""}else{const D=[{role:"system",content:v},...L],A=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${I}`},body:JSON.stringify({model:N,messages:D,max_tokens:4096})}),V=await A.json();if(!A.ok)throw new Error(((B=V.error)==null?void 0:B.message)||"OpenAI API error");return((_=(F=(z=V.choices)==null?void 0:z[0])==null?void 0:F.message)==null?void 0:_.content)||""}},p=async()=>{const b=i.trim();if(!b||a)return;const I=j(k.provider);if(!I){const N=k.provider==="anthropic"?"Anthropic":"OpenAI";u(`No ${N} API key set. Open Settings (gear icon) to add it.`);return}const L={role:"user",content:b,timestamp:Date.now()};n(e.id,L),l(""),s(!0),u(null);try{const N=[...x,L].map(C=>({role:C.role,content:C.content})),v=e.aiSystemPrompt||"You are a helpful AI assistant embedded in Spacesuit, a futuristic personal development canvas. Be concise and insightful.",T={role:"assistant",content:await f(k.provider,I,N,y,v),timestamp:Date.now()};n(e.id,T)}catch(N){u(N.message)}finally{s(!1)}},d=b=>{b.key==="Enter"&&!b.shiftKey&&(b.preventDefault(),p())},w=Gr.filter(b=>b.provider==="anthropic"),E=Gr.filter(b=>b.provider==="openai");return o.jsxs("div",{className:"ai-card",children:[o.jsxs("div",{className:"ai-model-bar","data-no-drag":!0,children:[o.jsx(mr,{size:12}),o.jsxs("div",{className:"ai-model-selector",onClick:()=>g(b=>!b),children:[o.jsx("span",{className:`model-badge badge-${k.provider}`,children:k.badge}),o.jsx("span",{children:k.label}),o.jsx(fd,{size:10})]}),h&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"ai-model-backdrop",onClick:()=>g(!1)}),o.jsxs("div",{className:"ai-model-dropdown",children:[o.jsx("div",{className:"dropdown-group-label",children:"Anthropic"}),w.map(b=>o.jsxs("button",{className:`ai-model-opt ${b.id===y?"active":""}`,onClick:()=>{t(e.id,{aiModel:b.id}),g(!1)},children:[o.jsx("span",{className:"model-badge badge-anthropic",children:b.badge}),b.label]},b.id)),o.jsx("div",{className:"dropdown-group-label",style:{marginTop:6},children:"OpenAI"}),E.map(b=>o.jsxs("button",{className:`ai-model-opt ${b.id===y?"active":""}`,onClick:()=>{t(e.id,{aiModel:b.id}),g(!1)},children:[o.jsx("span",{className:"model-badge badge-openai",children:b.badge}),b.label]},b.id))]})]}),o.jsx("button",{className:"ai-clear-btn",onClick:()=>t(e.id,{aiMessages:[]}),title:"Clear conversation",style:{marginLeft:"auto",fontSize:10,color:"var(--text3)",padding:"2px 6px",borderRadius:4,cursor:"pointer"},children:"clear"})]}),x.length===0&&o.jsx("div",{className:"ai-system-row","data-no-drag":!0,children:o.jsx("textarea",{className:"ai-system-input",value:e.aiSystemPrompt||"",onChange:b=>t(e.id,{aiSystemPrompt:b.target.value}),placeholder:"System prompt (optional)…",rows:2,onClick:b=>b.stopPropagation()})}),o.jsxs("div",{className:"ai-messages","data-no-drag":!0,children:[x.length===0&&o.jsxs("div",{className:"ai-empty",children:[o.jsx("div",{className:"ai-empty-icon",children:"⚡"}),o.jsx("p",{children:"Ask anything. Context injection active."})]}),x.map((b,I)=>o.jsxs("div",{className:`ai-msg ai-msg-${b.role}`,children:[o.jsx("div",{className:"ai-msg-label",children:b.role==="user"?"You":k.label}),o.jsx("div",{className:"ai-msg-content",children:b.content})]},I)),a&&o.jsxs("div",{className:"ai-msg ai-msg-assistant",children:[o.jsx("div",{className:"ai-msg-label",children:k.label}),o.jsxs("div",{className:"ai-thinking",children:[o.jsx("span",{}),o.jsx("span",{}),o.jsx("span",{})]})]}),c&&o.jsx("div",{className:"ai-error",children:c}),o.jsx("div",{ref:m})]}),o.jsxs("div",{className:"ai-input-row",onClick:b=>b.stopPropagation(),"data-no-drag":!0,children:[o.jsx("textarea",{className:"ai-input",value:i,onChange:b=>l(b.target.value),onKeyDown:d,placeholder:"Message… (Enter to send, Shift+Enter for newline)",rows:1}),o.jsx("button",{className:`ai-send ${i.trim()&&!a?"active":""}`,onClick:p,disabled:!i.trim()||a,children:a?o.jsx(Hh,{size:13,className:"spin"}):o.jsx(Jh,{size:13})})]}),o.jsx("style",{children:`
        .ai-card { display: flex; flex-direction: column; height: 100%; overflow: hidden; }

        .ai-model-bar {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-bottom: 1px solid var(--border);
          color: var(--text3);
          font-size: 11px;
          position: relative;
        }
        .ai-model-selector {
          display: flex;
          align-items: center;
          gap: 5px;
          color: var(--text2);
          cursor: pointer;
          font-family: var(--font-mono);
          font-size: 10px;
          padding: 2px 5px;
          border-radius: 4px;
          transition: background 0.1s;
        }
        .ai-model-selector:hover { background: var(--surface2); }

        .model-badge {
          font-family: var(--font-mono);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.05em;
          padding: 1px 4px;
          border-radius: 3px;
        }
        .badge-anthropic { background: rgba(205,127,50,0.15); color: #cd7f32; }
        .badge-openai    { background: rgba(16,163,127,0.15); color: #10a37f; }

        .ai-model-backdrop { position: fixed; inset: 0; z-index: 98; }
        .ai-model-dropdown {
          position: absolute;
          top: calc(100% + 4px);
          left: 8px;
          z-index: 99;
          background: var(--bg2);
          border: 1px solid var(--border2);
          border-radius: 10px;
          padding: 6px;
          min-width: 190px;
          box-shadow: 0 12px 32px rgba(0,0,0,0.5);
        }
        .dropdown-group-label {
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text3);
          padding: 4px 8px 2px;
        }
        .ai-model-opt {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 7px 8px;
          border-radius: 6px;
          font-size: 12px;
          font-family: var(--font-display);
          color: var(--text2);
          text-align: left;
          cursor: pointer;
          transition: background 0.1s;
        }
        .ai-model-opt:hover { background: var(--surface2); color: var(--text); }
        .ai-model-opt.active { color: var(--accent2); }

        .ai-system-row { padding: 8px 12px; border-bottom: 1px solid var(--border); }
        .ai-system-input {
          width: 100%;
          resize: none;
          font-size: 11px;
          font-family: var(--font-mono);
          color: var(--text3);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 6px 8px;
          outline: none;
          user-select: text;
          line-height: 1.5;
        }
        .ai-system-input::placeholder { color: var(--text3); opacity: 0.6; }

        .ai-messages {
          flex: 1;
          overflow-y: auto;
          padding: 10px 12px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .ai-empty {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 20px;
          text-align: center;
        }
        .ai-empty-icon { font-size: 28px; }
        .ai-empty p { font-size: 12px; color: var(--text3); }

        .ai-msg { display: flex; flex-direction: column; gap: 4px; }
        .ai-msg-label {
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text3);
        }
        .ai-msg-user .ai-msg-label { color: var(--accent2); }
        .ai-msg-content {
          font-size: 12px;
          line-height: 1.65;
          color: var(--text);
          white-space: pre-wrap;
          word-break: break-word;
        }
        .ai-msg-user .ai-msg-content {
          background: var(--surface2);
          padding: 8px 10px;
          border-radius: 8px;
        }

        .ai-thinking { display: flex; gap: 4px; align-items: center; padding: 4px 0; }
        .ai-thinking span {
          width: 5px; height: 5px;
          background: var(--accent2);
          border-radius: 50%;
          animation: blink 1.2s ease-in-out infinite;
        }
        .ai-thinking span:nth-child(2) { animation-delay: 0.2s; }
        .ai-thinking span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes blink {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50%       { opacity: 1;   transform: scale(1);   }
        }

        .ai-error {
          font-size: 11px;
          color: var(--danger);
          background: rgba(240,67,67,0.1);
          border: 1px solid rgba(240,67,67,0.2);
          border-radius: 6px;
          padding: 8px 10px;
          font-family: var(--font-mono);
        }

        .ai-input-row {
          display: flex;
          align-items: flex-end;
          gap: 8px;
          padding: 8px 12px;
          border-top: 1px solid var(--border);
        }
        .ai-input {
          flex: 1;
          resize: none;
          font-size: 12px;
          font-family: var(--font-display);
          color: var(--text);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 7px 10px;
          outline: none;
          user-select: text;
          line-height: 1.5;
          max-height: 80px;
          overflow-y: auto;
          transition: border-color 0.15s;
        }
        .ai-input:focus { border-color: var(--accent); }
        .ai-input::placeholder { color: var(--text3); }

        .ai-send {
          width: 30px; height: 30px;
          border-radius: 8px;
          background: var(--surface2);
          color: var(--text3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.15s;
          cursor: pointer;
        }
        .ai-send.active {
          background: var(--accent);
          color: white;
          box-shadow: 0 0 14px var(--accent-glow);
        }
        .ai-send:disabled { cursor: not-allowed; }
        .spin { animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `})]})}function fm({card:e}){const{updateCard:t}=he(),[n,r]=S.useState(e.websiteUrl||""),i=S.useRef(null),l=S.useRef(null),a=S.useRef(!1),[s,c]=S.useState(null),[u,h]=S.useState(!1),[g,m]=S.useState(!1),[x,y]=S.useState(!1),[k,j]=S.useState(""),[f,p]=S.useState(!1),d=e.websiteUrl,w=typeof window.electronAPI<"u",E=v=>{const O=v.trim();return O?O.startsWith("http://")||O.startsWith("https://")?O:`https://${O}`:""},b=()=>{const v=E(n);v&&(r(v),j(""),t(e.id,{websiteUrl:v}))},I=()=>{const v=d||n,O=window.electronAPI;O?O.shell.openExternal(E(v)):window.open(E(v),"_blank")};S.useEffect(()=>{a.current=f},[f]),S.useEffect(()=>{if(!w||!d||!i.current){c(null);return}let v=0;const O=()=>{const T=i.current;if(!T)return;const C=T.getBoundingClientRect();c(U=>{const B={left:C.left,top:C.top,width:C.width,height:C.height};return U&&Math.abs(U.left-B.left)<.5&&Math.abs(U.top-B.top)<.5&&Math.abs(U.width-B.width)<.5&&Math.abs(U.height-B.height)<.5?U:B}),v=window.requestAnimationFrame(O)};return v=window.requestAnimationFrame(O),()=>{window.cancelAnimationFrame(v),c(null)}},[e.id,d,w]),S.useEffect(()=>{if(!w||!d||!s)return;y(!0),p(!1),a.current=!1,j("");let v=null,O=null,T=null,C=null,U=null,B=null;const z=window.requestAnimationFrame(()=>{if(v=l.current,!v)return;const _=()=>{var D,A,V;y(!1);try{h(((D=v.canGoBack)==null?void 0:D.call(v))??!1)}catch{}try{m(((A=v.canGoForward)==null?void 0:A.call(v))??!1)}catch{}try{const Z=(V=v.getURL)==null?void 0:V.call(v);Z&&r(Z)}catch{}};O=()=>{y(!0),p(!1),a.current=!1,j("")},T=()=>{var D,A;p(!0),a.current=!0;try{(D=v.setVisualZoomLevelLimits)==null||D.call(v,1,1)}catch{}try{(A=v.setZoomFactor)==null||A.call(v,1)}catch{}},C=()=>_(),U=()=>_(),B=D=>{D.errorCode!==-3&&(y(!1),p(!1),a.current=!1,j(`Failed to load (${D.errorDescription??D.errorCode})`))},v.addEventListener("did-start-loading",O),v.addEventListener("dom-ready",T),v.addEventListener("did-stop-loading",C),v.addEventListener("did-navigate",U),v.addEventListener("did-navigate-in-page",U),v.addEventListener("did-fail-load",B)}),F=window.setTimeout(()=>{a.current||(y(!1),j("This page did not render cleanly in-app. Try Open in browser."))},12e3);return()=>{window.cancelAnimationFrame(z),window.clearTimeout(F),v&&(O&&v.removeEventListener("did-start-loading",O),T&&v.removeEventListener("dom-ready",T),C&&v.removeEventListener("did-stop-loading",C),U&&(v.removeEventListener("did-navigate",U),v.removeEventListener("did-navigate-in-page",U)),B&&v.removeEventListener("did-fail-load",B))}},[s,d,w]);const L=(()=>{try{return new URL(d||"").hostname}catch{return d||""}})(),N=w&&d&&s&&ld.createPortal(o.jsxs("div",{className:"website-portal-shell",style:{left:s.left,top:s.top,width:s.width,height:s.height},children:[Mo.createElement("webview",{ref:l,src:d,className:"website-webview",allowpopups:"true",webpreferences:"contextIsolation=yes,nodeIntegration=no",useragent:"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"}),!f&&!k&&o.jsxs("div",{className:"website-loading-state",children:[o.jsx(lt,{size:18,className:"spin"}),o.jsx("span",{children:"Rendering page…"})]})]}),document.body);return o.jsxs("div",{className:"website-card",children:[o.jsxs("div",{className:"website-bar",onMouseDown:v=>v.stopPropagation(),children:[d&&w&&o.jsxs(o.Fragment,{children:[o.jsx("button",{className:"wsite-btn",disabled:!u,onClick:()=>{var v,O;return(O=(v=l.current)==null?void 0:v.goBack)==null?void 0:O.call(v)},title:"Back",children:o.jsx(Ph,{size:11})}),o.jsx("button",{className:"wsite-btn",disabled:!g,onClick:()=>{var v,O;return(O=(v=l.current)==null?void 0:v.goForward)==null?void 0:O.call(v)},title:"Forward",children:o.jsx(pd,{size:11})})]}),o.jsx(gr,{size:11,className:`wsite-globe ${x?"spinning":""}`}),o.jsx("input",{className:"website-url-input",value:n,onChange:v=>r(v.target.value),onKeyDown:v=>v.key==="Enter"&&b(),onBlur:b,placeholder:"https://google.com",spellCheck:!1}),d&&o.jsxs(o.Fragment,{children:[w&&o.jsx("button",{className:"wsite-btn",onClick:()=>{var v,O;return(O=(v=l.current)==null?void 0:v.reload)==null?void 0:O.call(v)},title:"Reload",children:o.jsx(lt,{size:11})}),o.jsx("button",{className:"wsite-btn",onClick:I,title:"Open in browser",children:o.jsx(Zn,{size:11})})]})]}),k&&o.jsxs("div",{className:"wsite-error",onMouseDown:v=>v.stopPropagation(),children:[o.jsx("span",{children:k}),o.jsxs("button",{className:"wsite-btn",onClick:I,children:["Open in browser ",o.jsx(Zn,{size:10})]})]}),d?w?o.jsx("div",{ref:i,className:"website-webview-anchor",onMouseDown:v=>v.stopPropagation(),children:!f&&!k&&o.jsxs("div",{className:"website-anchor-placeholder",children:[o.jsx(lt,{size:18,className:"spin"}),o.jsx("span",{children:"Preparing browser…"})]})}):o.jsxs("div",{className:"website-preview",onMouseDown:v=>v.stopPropagation(),children:[o.jsxs("div",{className:"wpreview-favicon-row",children:[o.jsx("img",{className:"wpreview-favicon",src:`https://www.google.com/s2/favicons?domain=${L}&sz=32`,onError:v=>{v.target.style.display="none"},alt:""}),o.jsx("span",{className:"wpreview-hostname",children:L})]}),o.jsx("div",{className:"wpreview-url",children:d}),o.jsxs("button",{className:"wpreview-open",onClick:I,children:[o.jsx(Zn,{size:13}),"Open in browser"]}),o.jsx("p",{className:"wpreview-hint",children:"Live embedding requires the desktop app."})]}):o.jsxs("div",{className:"website-empty",onMouseDown:v=>v.stopPropagation(),children:[o.jsx(gr,{size:28,style:{color:"var(--border2)"}}),o.jsx("p",{children:"Enter a URL and press Enter"}),o.jsx("div",{className:"website-suggestions",children:["https://google.com","https://github.com","https://news.ycombinator.com"].map(v=>o.jsx("button",{className:"website-suggestion",onClick:()=>{r(v),t(e.id,{websiteUrl:v})},children:v.replace("https://","")},v))})]}),N,o.jsx("style",{children:`
        .website-card { display: flex; flex-direction: column; flex: 1; min-height: 0; overflow: hidden; }
        .wsite-error {
          display: flex; align-items: center; justify-content: space-between; gap: 8px;
          padding: 6px 10px; font-family: var(--font-mono); font-size: 10px;
          color: var(--danger); background: rgba(240,67,67,0.08);
          border-bottom: 1px solid rgba(240,67,67,0.15); flex-shrink: 0;
        }
        .wsite-error button { display: flex; align-items: center; gap: 4px; white-space: nowrap; }
        .website-bar {
          display: flex; align-items: center; gap: 4px;
          padding: 5px 8px; border-bottom: 1px solid var(--border);
          background: var(--surface); flex-shrink: 0;
        }
        .wsite-globe { color: var(--text3); flex-shrink: 0; transition: color 0.2s; }
        .wsite-globe.spinning { color: var(--accent2); animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .website-url-input {
          flex: 1; font-family: var(--font-mono); font-size: 11px;
          color: var(--text2); background: transparent; border: none; outline: none;
          user-select: text; cursor: text; min-width: 0;
        }
        .website-url-input::placeholder { color: var(--text3); }
        .wsite-btn {
          color: var(--text3); padding: 4px; border-radius: 4px;
          display: flex; align-items: center; cursor: pointer;
          transition: color 0.1s, background 0.1s; flex-shrink: 0;
          background: none; border: none;
        }
        .wsite-btn:hover:not(:disabled) { color: var(--text); background: var(--surface2); }
        .wsite-btn:disabled { opacity: 0.3; cursor: default; }
        .website-webview-anchor {
          position: relative;
          flex: 1;
          min-height: 0;
          background: #ffffff;
        }
        .website-anchor-placeholder {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: var(--text2);
          font-size: 12px;
          background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01));
        }
        .website-portal-shell {
          position: fixed;
          overflow: hidden;
          border-radius: 0 0 calc(var(--radius) - 1px) calc(var(--radius) - 1px);
          background: #ffffff;
          z-index: 30;
        }
        .website-webview {
          width: 100%;
          height: 100%;
          border: none;
          background: #ffffff;
          display: block;
        }
        .website-loading-state {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-size: 12px;
          color: #2a2a34;
          background: rgba(255,255,255,0.72);
          backdrop-filter: blur(2px);
          pointer-events: none;
        }
        .website-preview {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 12px; padding: 24px 20px; text-align: center;
        }
        .wpreview-favicon-row { display: flex; align-items: center; gap: 8px; }
        .wpreview-favicon { width: 20px; height: 20px; border-radius: 4px; }
        .wpreview-hostname {
          font-family: var(--font-display); font-size: 14px;
          font-weight: 600; color: var(--text);
        }
        .wpreview-url {
          font-family: var(--font-mono); font-size: 10px; color: var(--text3);
          word-break: break-all; max-width: 100%;
        }
        .wpreview-open {
          display: flex; align-items: center; gap: 7px;
          padding: 9px 16px; border-radius: 8px;
          background: var(--accent-glow);
          border: 1px solid rgba(124,109,240,0.3);
          color: var(--accent2); font-size: 12px; font-weight: 600;
          font-family: var(--font-display); cursor: pointer;
          transition: all 0.15s;
        }
        .wpreview-open:hover { background: rgba(124,109,240,0.2); }
        .wpreview-hint {
          font-size: 10px; color: var(--text3); font-family: var(--font-mono);
          line-height: 1.5;
        }
        .website-empty {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 12px; padding: 20px; user-select: none;
        }
        .website-empty p { font-size: 12px; color: var(--text3); }
        .website-suggestions {
          display: flex; flex-direction: column; gap: 4px;
          width: 100%; max-width: 220px;
        }
        .website-suggestion {
          font-family: var(--font-mono); font-size: 11px; color: var(--text3);
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 6px; padding: 6px 10px; cursor: pointer;
          text-align: left; transition: all 0.1s;
        }
        .website-suggestion:hover {
          color: var(--accent2); border-color: var(--accent);
          background: var(--accent-glow);
        }
      `})]})}function hm({card:e}){const{updateCard:t,grids:n,setActiveGrid:r}=he(),[i,l]=S.useState(e.content.startsWith("grid:")?"grid":e.content?"url":"grid"),[a,s]=S.useState(!1),c=e.content.startsWith("grid:"),u=c?e.content.replace("grid:",""):null,h=n.find(x=>x.id===u),g=()=>{const x=window.electronAPI;x&&e.content?x.shell.openExternal(e.content):e.content&&window.open(e.content,"_blank")},m=x=>{t(e.id,{content:"grid:"+x}),s(!1)};return o.jsxs("div",{className:"link-card",onClick:x=>x.stopPropagation(),children:[o.jsxs("div",{className:"link-tabs",children:[o.jsx("button",{className:`link-tab ${i==="grid"?"active":""}`,onClick:()=>{l("grid"),c||t(e.id,{content:""})},children:"Grid link"}),o.jsx("button",{className:`link-tab ${i==="url"?"active":""}`,onClick:()=>{l("url"),c&&t(e.id,{content:""})},children:"URL"})]}),i==="grid"?o.jsxs("div",{className:"link-grid-tab",children:[o.jsxs("div",{className:"link-grid-picker-wrap",children:[o.jsxs("button",{className:"link-grid-picker",onClick:()=>s(x=>!x),children:[h?o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"lg-emoji",children:h.emoji}),o.jsx("span",{className:"lg-name",children:h.name})]}):o.jsx("span",{className:"lg-placeholder",children:"Select a grid…"}),o.jsx(fd,{size:12,style:{marginLeft:"auto",color:"var(--text3)"}})]}),a&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"link-grid-backdrop",onClick:()=>s(!1)}),o.jsx("div",{className:"link-grid-dropdown",children:n.map(x=>o.jsxs("button",{className:`lgd-item ${x.id===u?"active":""}`,onClick:()=>m(x.id),children:[o.jsx("span",{children:x.emoji}),o.jsx("span",{children:x.name})]},x.id))})]})]}),h&&o.jsxs("button",{className:"link-action-btn grid-link",onClick:()=>r(h.id),children:[o.jsx("span",{children:h.emoji}),o.jsxs("span",{children:["Jump to ",h.name]}),o.jsx(pd,{size:13})]})]}):o.jsxs("div",{className:"link-url-tab",children:[o.jsx("textarea",{className:"link-url-input",value:c?"":e.content,onChange:x=>t(e.id,{content:x.target.value}),placeholder:"https://…"}),e.content&&!c&&o.jsxs("button",{className:"link-action-btn external-link",onClick:g,children:[o.jsx(Zn,{size:13}),o.jsx("span",{children:"Open Link"})]})]}),o.jsx("style",{children:`
        .link-card {
          flex: 1; display: flex; flex-direction: column; gap: 0; overflow: hidden;
        }

        /* Tabs */
        .link-tabs {
          display: flex; border-bottom: 1px solid var(--border); flex-shrink: 0;
        }
        .link-tab {
          flex: 1; padding: 8px 12px; font-size: 11px; font-family: var(--font-mono);
          color: var(--text3); cursor: pointer; background: none; border: none;
          border-bottom: 2px solid transparent; transition: all 0.15s;
          margin-bottom: -1px;
        }
        .link-tab:hover { color: var(--text2); }
        .link-tab.active { color: var(--accent2); border-bottom-color: var(--accent); }

        /* Grid tab */
        .link-grid-tab {
          flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 12px;
        }
        .link-grid-picker-wrap { position: relative; }
        .link-grid-picker {
          width: 100%; display: flex; align-items: center; gap: 8px;
          padding: 9px 12px; border-radius: 8px; cursor: pointer;
          background: var(--surface); border: 1px solid var(--border);
          font-family: var(--font-display); font-size: 13px; font-weight: 500;
          color: var(--text); transition: border-color 0.15s;
        }
        .link-grid-picker:hover { border-color: var(--border2); }
        .lg-emoji { font-size: 15px; }
        .lg-name { color: var(--text); }
        .lg-placeholder { color: var(--text3); font-size: 12px; }

        .link-grid-backdrop { position: fixed; inset: 0; z-index: 99; }
        .link-grid-dropdown {
          position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 100;
          background: var(--bg2); border: 1px solid var(--border2);
          border-radius: 10px; padding: 5px; box-shadow: 0 12px 32px rgba(0,0,0,0.5);
        }
        .lgd-item {
          width: 100%; display: flex; align-items: center; gap: 8px;
          padding: 8px 10px; border-radius: 7px; font-size: 13px;
          font-family: var(--font-display); font-weight: 500;
          color: var(--text2); cursor: pointer; background: none; border: none;
          text-align: left; transition: background 0.1s;
        }
        .lgd-item:hover { background: var(--surface2); color: var(--text); }
        .lgd-item.active { color: var(--accent2); }

        /* URL tab */
        .link-url-tab {
          flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 12px;
        }
        .link-url-input {
          flex: 1; resize: none; font-family: var(--font-mono); font-size: 11px;
          color: var(--text2); background: var(--surface); border: 1px solid var(--border);
          border-radius: 7px; padding: 8px 10px; outline: none; user-select: text;
          line-height: 1.5; min-height: 60px;
        }
        .link-url-input::placeholder { color: var(--text3); }

        /* Action buttons */
        .link-action-btn {
          display: flex; align-items: center; gap: 8px; padding: 9px 12px;
          border-radius: 8px; font-size: 12px; font-family: var(--font-display);
          font-weight: 600; cursor: pointer; transition: all 0.15s;
          border: 1px solid transparent;
        }
        .link-action-btn span:first-child { font-size: 14px; }
        .link-action-btn span:nth-child(2) { flex: 1; }
        .grid-link {
          background: var(--accent-glow); color: var(--accent2);
          border-color: rgba(124,109,240,0.2);
        }
        .grid-link:hover { background: rgba(124,109,240,0.2); }
        .external-link {
          background: var(--surface2); color: var(--text2); border-color: var(--border);
        }
        .external-link:hover { background: var(--surface3); color: var(--text); }
      `})]})}function mm(){return new Date().toISOString().slice(0,10)}function Bs(e,t,n){const r=window.electronAPI;if(!(r!=null&&r.db))return;const i=n.find(a=>a.id===e.gridId),l=t.filter(a=>a.done).length;r.db.logChecklist({date:mm(),card_id:e.id,card_title:e.title,grid_id:e.gridId,grid_name:(i==null?void 0:i.name)??"Unknown",total_items:t.length,done_items:l,items:t.map(a=>({text:a.text,done:a.done,indent:a.indent??0}))})}function gm({card:e}){const{updateCard:t,grids:n}=he(),[r,i]=S.useState(""),l=e.checklistItems||[],a=S.useRef(null),s=j=>{a.current&&clearTimeout(a.current),a.current=setTimeout(()=>{Bs(e,j,n)},2e3)};S.useEffect(()=>{if(l.length>0){const j=setTimeout(()=>Bs(e,l,n),5e3);return()=>clearTimeout(j)}},[]);const c=j=>{t(e.id,{checklistItems:j}),s(j)},u=j=>c(l.map(f=>f.id===j?{...f,done:!f.done}:f)),h=()=>{r.trim()&&(c([...l,{id:P(),text:r.trim(),done:!1,indent:0}]),i(""))},g=j=>c(l.filter(f=>f.id!==j)),m=(j,f)=>c(l.map(p=>p.id===j?{...p,text:f}:p)),x=l.filter(j=>j.done).length,y=l.length,k=y?Math.round(x/y*100):0;return o.jsxs("div",{className:"checklist-card",onMouseDown:j=>j.stopPropagation(),children:[y>0&&o.jsx("div",{className:"cl-progress-bar",children:o.jsx("div",{className:"cl-progress-fill",style:{width:`${k}%`,background:k===100?"var(--green)":k>=50?"var(--accent)":"var(--card-accent, var(--accent))"}})}),o.jsx("div",{className:"cl-items",children:l.map(j=>o.jsxs("div",{className:`cl-item ${j.done?"done":""} indent-${Math.min(j.indent??0,2)}`,children:[o.jsx("button",{className:"cl-checkbox",onClick:()=>u(j.id),children:j.done?o.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 15 15",children:[o.jsx("rect",{width:"15",height:"15",rx:"4",fill:"var(--card-accent, var(--accent))"}),o.jsx("path",{d:"M3.5 7.5l3 3 5-5",stroke:"white",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",fill:"none"})]}):o.jsx("svg",{width:"15",height:"15",viewBox:"0 0 15 15",children:o.jsx("rect",{width:"15",height:"15",rx:"4",fill:"none",stroke:"var(--border2)",strokeWidth:"1.5"})})}),o.jsx("input",{className:"cl-text",value:j.text,onChange:f=>m(j.id,f.target.value),onClick:f=>f.stopPropagation()}),o.jsx("button",{className:"cl-delete",onClick:()=>g(j.id),children:o.jsx(Pi,{size:10})})]},j.id))}),o.jsxs("div",{className:"cl-add-row",children:[o.jsx(xd,{size:13,style:{color:"var(--text3)",flexShrink:0}}),o.jsx("input",{className:"cl-add-input",value:r,onChange:j=>i(j.target.value),onKeyDown:j=>j.key==="Enter"&&h(),placeholder:"Add item…"})]}),y>0&&o.jsxs("div",{className:"cl-footer",children:[x,"/",y," · ",k,"%",k===100&&o.jsx("span",{className:"cl-complete-badge",children:"✓ Complete"})]}),o.jsx("style",{children:`
        .checklist-card { display: flex; flex-direction: column; height: 100%; overflow: hidden; }
        .cl-progress-bar { height: 3px; background: var(--surface2); flex-shrink: 0; }
        .cl-progress-fill { height: 100%; transition: width 0.4s ease, background 0.4s ease; border-radius: 0 2px 2px 0; }
        .cl-items { flex: 1; overflow-y: auto; padding: 6px 10px; display: flex; flex-direction: column; gap: 1px; }
        .cl-item {
          display: flex; align-items: center; gap: 8px;
          padding: 5px 4px; border-radius: 6px; transition: background 0.1s;
        }
        .cl-item:hover { background: var(--surface); }
        .cl-item.indent-1 { padding-left: 22px; }
        .cl-item.indent-2 { padding-left: 38px; }
        .cl-checkbox { display: flex; align-items: center; flex-shrink: 0; cursor: pointer; background: none; border: none; padding: 0; }
        .cl-text {
          flex: 1; font-size: 13px; line-height: 1.45;
          color: var(--text); background: transparent;
          border: none; outline: none; user-select: text; cursor: text; min-width: 0;
          transition: color 0.2s;
        }
        .cl-item.done .cl-text { color: var(--text3); text-decoration: line-through; }
        .cl-delete {
          opacity: 0; color: var(--text3); padding: 3px; border-radius: 3px;
          cursor: pointer; background: none; border: none;
          display: flex; align-items: center; transition: opacity 0.1s; flex-shrink: 0;
        }
        .cl-item:hover .cl-delete { opacity: 1; }
        .cl-delete:hover { color: var(--danger); }
        .cl-add-row {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 10px; border-top: 1px solid var(--border); flex-shrink: 0;
        }
        .cl-add-input {
          flex: 1; font-size: 12px; color: var(--text3);
          background: transparent; border: none; outline: none; user-select: text; cursor: text;
        }
        .cl-add-input::placeholder { color: var(--text3); opacity: 0.5; }
        .cl-add-input:focus { color: var(--text); }
        .cl-footer {
          display: flex; align-items: center; justify-content: space-between;
          padding: 4px 12px; font-family: var(--font-mono); font-size: 10px;
          color: var(--text3); border-top: 1px solid var(--border); flex-shrink: 0;
        }
        .cl-complete-badge {
          font-size: 10px; color: var(--green);
          background: rgba(67,240,160,0.12); border-radius: 4px; padding: 1px 6px;
        }
      `})]})}const Nl=["green","yellow","red"],xm={green:"#43f0a0",yellow:"#f0c843",red:"#f04343"};function vm(e,t,n){const r=window.electronAPI;if(!(r!=null&&r.db))return;const i=n.find(l=>l.id===e.gridId);r.db.logStatus({date:new Date().toISOString().slice(0,10),card_id:e.id,card_title:e.title,grid_id:e.gridId,grid_name:(i==null?void 0:i.name)??"Unknown",items:t.filter(l=>l.type==="dot").map(l=>({label:l.label,value:l.value}))})}function ym({card:e}){const{updateCard:t,grids:n}=he(),r=e.statusItems||[],i=l=>{const a=[...r],s=a[l].value,c=Nl.indexOf(s);a[l]={...a[l],value:Nl[(c+1)%Nl.length]},t(e.id,{statusItems:a}),setTimeout(()=>vm(e,a,n),500)};return o.jsxs("div",{className:"status-card",onMouseDown:l=>l.stopPropagation(),children:[o.jsx("div",{className:"st-dots-row",children:r.filter(l=>l.type==="dot").map((l,a)=>o.jsxs("div",{className:"st-dot-item",onClick:()=>i(a),title:`${l.label}: ${l.value} — click to cycle`,children:[o.jsx("div",{className:"st-dot",style:{background:xm[l.value]??"var(--text3)"}}),o.jsx("span",{className:"st-dot-label",children:l.label})]},a))}),e.content&&o.jsx("div",{className:"st-notes",children:o.jsx("textarea",{className:"st-notes-input",value:e.content,onChange:l=>t(e.id,{content:l.target.value}),onClick:l=>l.stopPropagation(),placeholder:"Notes…"})}),!e.content&&o.jsx("div",{className:"st-notes",children:o.jsx("textarea",{className:"st-notes-input",value:"",onChange:l=>t(e.id,{content:l.target.value}),onClick:l=>l.stopPropagation(),placeholder:"Add notes here…"})}),o.jsx("style",{children:`
        .status-card { display: flex; flex-direction: column; height: 100%; overflow: hidden; }

        .st-dots-row {
          display: flex; gap: 6px; flex-wrap: wrap;
          padding: 10px 12px; flex-shrink: 0;
          border-bottom: 1px solid var(--border);
        }
        .st-dot-item {
          display: flex; align-items: center; gap: 6px;
          padding: 4px 10px; border-radius: 20px;
          background: var(--surface); border: 1px solid var(--border);
          cursor: pointer; transition: all 0.12s;
          user-select: none;
        }
        .st-dot-item:hover { background: var(--surface2); }
        .st-dot {
          width: 9px; height: 9px; border-radius: 50%;
          flex-shrink: 0;
          box-shadow: 0 0 6px currentColor;
          transition: background 0.2s;
        }
        .st-dot-label {
          font-family: var(--font-display); font-size: 12px; font-weight: 600;
          color: var(--text2);
        }

        .st-notes {
          flex: 1; display: flex; overflow: hidden;
        }
        .st-notes-input {
          flex: 1; resize: none; width: 100%;
          font-family: var(--font-mono); font-size: 12px;
          line-height: 1.7; color: var(--text2);
          background: transparent; border: none; outline: none;
          padding: 10px 12px; user-select: text;
        }
        .st-notes-input::placeholder { color: var(--text3); opacity: 0.5; }
      `})]})}const wm={"clear-day":{icon:"☀️",label:"Clear"},"clear-night":{icon:"🌙",label:"Clear"},"partly-cloudy-day":{icon:"⛅",label:"Partly cloudy"},"partly-cloudy-night":{icon:"🌤",label:"Partly cloudy"},cloudy:{icon:"☁️",label:"Cloudy"},fog:{icon:"🌫",label:"Foggy"},wind:{icon:"💨",label:"Windy"},rain:{icon:"🌧",label:"Rain"},sleet:{icon:"🌨",label:"Sleet"},snow:{icon:"❄️",label:"Snow"},hail:{icon:"🌨",label:"Hail"},thunderstorm:{icon:"⛈",label:"Thunderstorm"}};function Cl(e){return e?wm[e]??{icon:"🌡",label:e}:{icon:"🌡",label:"Unknown"}}const km=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];async function bm(){return new Promise(e=>{if(!navigator.geolocation){e(null);return}navigator.geolocation.getCurrentPosition(async t=>{var i,l,a,s;const{latitude:n,longitude:r}=t.coords;try{const u=await(await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${n}&lon=${r}&format=json`)).json(),h=((i=u.address)==null?void 0:i.city)||((l=u.address)==null?void 0:l.town)||((a=u.address)==null?void 0:a.village)||((s=u.address)==null?void 0:s.county)||"My Location";e({lat:n,lon:r,city:h})}catch{e({lat:n,lon:r,city:"My Location"})}},()=>e(null),{timeout:5e3})})}async function jm(){const e=window.electronAPI;if(e!=null&&e.weather)return e.weather.getLocation();try{const n=await(await fetch("https://ipapi.co/json/")).json();if(n.latitude&&n.longitude)return{lat:n.latitude,lon:n.longitude,city:n.city||"Unknown"}}catch{}return null}async function Hs(e){var n;const t=window.electronAPI;if(t!=null&&t.weather)return t.weather.geocode({query:e});try{const r=`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(e)}&count=1&language=en&format=json`,l=await(await fetch(r)).json();if(((n=l.results)==null?void 0:n.length)>0){const a=l.results[0];return{lat:a.latitude,lon:a.longitude,city:a.name}}}catch{}return null}async function Sm(e,t){const n=new Date,r=n.toISOString().split("T")[0];let i;const l=window.electronAPI;if(l!=null&&l.weather)i=await l.weather.getForecast({lat:e,lon:t});else{const m=n.getDay(),x=m===0?-6:1-m,y=new Date(n);y.setDate(n.getDate()+x);const k=new Date(y);k.setDate(y.getDate()+6);const j=`https://api.brightsky.dev/weather?lat=${e}&lon=${t}&date=${y.toISOString().split("T")[0]}&last_date=${k.toISOString().split("T")[0]}`,f=await fetch(j);if(!f.ok)throw new Error(`Bright Sky error: ${f.status}`);i=await f.json()}const a=i.weather||[],s={};for(const m of a){const x=m.timestamp.slice(0,10);s[x]||(s[x]=[]),s[x].push(m)}const c=s[r]||a.slice(0,24),u=n.getHours(),h=c.find(m=>new Date(m.timestamp).getHours()===u)||c[0]||a[0],g=Object.entries(s).map(([m,x])=>{const y=x.find(p=>new Date(p.timestamp).getHours()===12)||x[Math.floor(x.length/2)],k=Cl(y==null?void 0:y.icon),j=x.map(p=>p.temperature??0),f=new Date(m+"T12:00:00");return{date:m,dayName:km[f.getDay()],isToday:m===r,icon:k.icon,condition:k.label,tempMin:Math.round(Math.min(...j)),tempMax:Math.round(Math.max(...j)),precip:Math.round(x.reduce((p,d)=>p+(d.precipitation??0),0)*10)/10}});return g.sort((m,x)=>m.date.localeCompare(x.date)),{current:{temperature:Math.round((h==null?void 0:h.temperature)??0),feels_like:Math.round((h==null?void 0:h.dew_point)??(h==null?void 0:h.temperature)??0),wind_speed:Math.round((h==null?void 0:h.wind_speed)??0),humidity:h==null?void 0:h.relative_humidity,visibility:h!=null&&h.visibility?Math.round(h.visibility/1e3):void 0,icon:Cl(h==null?void 0:h.icon).icon,condition:Cl(h==null?void 0:h.icon).label},weekly:g}}function Nm({card:e}){const{updateCard:t,settings:n}=he(),[r,i]=S.useState(null),[l,a]=S.useState(!1),[s,c]=S.useState(""),[u,h]=S.useState(""),[g,m]=S.useState(!1),x=(()=>{try{return JSON.parse(e.content||"{}")}catch{return{}}})(),y=S.useCallback(async(j,f,p)=>{var d;a(!0),c("");try{let w=j??x.lat,E=f??x.lon,b=p??x.city??"Loading…";const I=(d=n.cityOverride)==null?void 0:d.trim();if(I){const N=await Hs(I);if(!N)throw new Error(`Saved city "${I}" could not be resolved`);w=N.lat,E=N.lon,b=N.city,t(e.id,{content:JSON.stringify({lat:w,lon:E,city:b})})}if(!w||!E){const N=await bm();if(N)w=N.lat,E=N.lon,b=N.city;else{const v=await jm();v?(w=v.lat,E=v.lon,b=v.city):(w=51.5072,E=-.1275,b="London")}t(e.id,{content:JSON.stringify({lat:w,lon:E,city:b})})}const L=await Sm(w,E);i({city:b,lat:w,lon:E,current:L.current,weekly:L.weekly,fetched:Date.now()})}catch(w){c(w.message||"Failed to fetch weather")}finally{a(!1)}},[e.content,e.id,n.cityOverride,x.city,x.lat,x.lon,t]);S.useEffect(()=>{(!r||Date.now()-(r.fetched??0)>30*60*1e3)&&y(x.lat,x.lon,x.city)},[y,x.city,x.lat,x.lon,r]);const k=async()=>{if(!u.trim())return;c("");const j=await Hs(u.trim());j?(t(e.id,{content:JSON.stringify({lat:j.lat,lon:j.lon,city:j.city})}),h(""),m(!1),y(j.lat,j.lon,j.city)):c(`City "${u}" not found.`)};return o.jsxs("div",{className:"weather-card",onMouseDown:j=>j.stopPropagation(),children:[o.jsxs("div",{className:"weather-loc-bar",children:[o.jsx(Wh,{size:11,style:{color:"var(--accent2)",flexShrink:0}}),g?o.jsx("input",{className:"weather-city-input",value:u,onChange:j=>h(j.target.value),onKeyDown:j=>{j.key==="Enter"&&k(),j.key==="Escape"&&m(!1)},placeholder:"Type any city…",autoFocus:!0}):o.jsx("span",{className:"weather-city",onClick:()=>m(!0),title:"Click to change city",children:(r==null?void 0:r.city)||x.city||"Set city…"}),o.jsx("button",{className:"weather-refresh",onClick:()=>y(x.lat,x.lon,x.city),disabled:l,title:"Refresh",children:o.jsx(lt,{size:11,className:l?"spin":""})})]}),s&&o.jsx("div",{className:"weather-error",children:s}),l&&!r&&o.jsxs("div",{className:"weather-loading",children:[o.jsx(lt,{size:20,className:"spin"}),o.jsx("span",{children:"Fetching weather…"})]}),r&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"weather-current",children:[o.jsxs("div",{className:"weather-main",children:[o.jsx("span",{className:"weather-icon-big",children:r.current.icon}),o.jsxs("div",{className:"weather-temp-block",children:[o.jsxs("span",{className:"weather-temp",children:[r.current.temperature,"°"]}),o.jsx("span",{className:"weather-condition",children:r.current.condition})]})]}),o.jsxs("div",{className:"weather-meta",children:[o.jsxs("span",{title:"Wind",children:[o.jsx(lm,{size:11})," ",r.current.wind_speed," km/h"]}),r.current.humidity!=null&&o.jsxs("span",{title:"Humidity",children:[o.jsx(hd,{size:11})," ",r.current.humidity,"%"]}),r.current.visibility!=null&&o.jsxs("span",{title:"Visibility",children:[o.jsx(md,{size:11})," ",r.current.visibility,"km"]})]})]}),r.weekly.length>0&&o.jsx("div",{className:"weather-weekly",children:r.weekly.map((j,f)=>o.jsxs("div",{className:`weather-day ${j.isToday?"today":""}`,children:[o.jsx("span",{className:"wd-name",children:j.isToday?"Today":j.dayName}),o.jsx("span",{className:"wd-icon",children:j.icon}),o.jsxs("span",{className:"wd-max",children:[j.tempMax,"°"]}),o.jsxs("span",{className:"wd-min",children:[j.tempMin,"°"]}),j.precip>.3&&o.jsxs("span",{className:"wd-precip",children:[j.precip,"mm"]})]},f))}),o.jsxs("div",{className:"weather-footer",children:["Updated ",new Date(r.fetched).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})," · Bright Sky / DWD"]})]}),o.jsx("style",{children:`
        .weather-card { display: flex; flex-direction: column; height: 100%; overflow: hidden; }
        .weather-loc-bar {
          display: flex; align-items: center; gap: 6px;
          padding: 6px 10px; border-bottom: 1px solid var(--border);
          background: var(--surface); flex-shrink: 0;
        }
        .weather-city {
          flex: 1; font-family: var(--font-mono); font-size: 11px;
          color: var(--text2); cursor: pointer;
        }
        .weather-city:hover { color: var(--accent2); }
        .weather-city-input {
          flex: 1; font-family: var(--font-mono); font-size: 11px;
          color: var(--text); background: transparent; border: none; outline: none;
          user-select: text; cursor: text;
        }
        .weather-refresh {
          color: var(--text3); padding: 3px; border-radius: 4px;
          display: flex; align-items: center; cursor: pointer;
          transition: color 0.1s; background: none; border: none;
        }
        .weather-refresh:hover { color: var(--text); }
        .weather-refresh:disabled { opacity: 0.4; }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .weather-error {
          font-size: 11px; color: var(--danger); font-family: var(--font-mono);
          padding: 8px 12px; background: rgba(240,67,67,0.08);
          border-bottom: 1px solid rgba(240,67,67,0.15); flex-shrink: 0;
        }
        .weather-loading {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 10px;
          color: var(--text3); font-size: 12px;
        }

        .weather-current { padding: 10px 14px; flex-shrink: 0; }
        .weather-main { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
        .weather-icon-big { font-size: 36px; line-height: 1; }
        .weather-temp-block { display: flex; flex-direction: column; gap: 2px; }
        .weather-temp {
          font-family: var(--font-display); font-size: 32px; font-weight: 700;
          line-height: 1; color: var(--text);
        }
        .weather-condition { font-size: 12px; color: var(--text3); }
        .weather-meta { display: flex; gap: 14px; flex-wrap: wrap; }
        .weather-meta span {
          display: flex; align-items: center; gap: 4px;
          font-family: var(--font-mono); font-size: 10px; color: var(--text3);
        }

        /* Weekly 7-day strip */
        .weather-weekly {
          flex: 1; display: flex; align-items: stretch;
          border-top: 1px solid var(--border); overflow: hidden;
          min-height: 0;
        }
        .weather-day {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 4px;
          padding: 8px 4px;
          border-right: 1px solid var(--border);
          min-width: 0; position: relative;
          transition: background 0.1s;
        }
        .weather-day:last-child { border-right: none; }
        .weather-day.today {
          background: color-mix(in srgb, var(--accent) 10%, transparent);
        }
        .weather-day.today::after {
          content: '';
          position: absolute; bottom: 0; left: 0; right: 0;
          height: 2px; background: var(--accent);
        }
        .wd-name {
          font-family: var(--font-mono); font-size: 9px;
          color: var(--text3); text-transform: uppercase; letter-spacing: 0.05em;
        }
        .weather-day.today .wd-name { color: var(--accent2); font-weight: 600; }
        .wd-icon { font-size: 18px; line-height: 1; }
        .wd-max { font-family: var(--font-mono); font-size: 11px; color: var(--text); font-weight: 700; }
        .wd-min { font-family: var(--font-mono); font-size: 10px; color: var(--text3); }
        .wd-precip {
          font-family: var(--font-mono); font-size: 8px; color: #4fc3f7;
          background: rgba(79,195,247,0.1); border-radius: 3px; padding: 1px 3px;
        }

        .weather-footer {
          padding: 4px 12px; font-family: var(--font-mono); font-size: 9px;
          color: var(--text3); border-top: 1px solid var(--border);
          flex-shrink: 0; text-align: right;
        }
      `})]})}const Cm=[{id:"breathe",icon:"○",label:"Breathe",description:"Guided breathing"},{id:"nebula",icon:"⬡",label:"Nebula",description:"Airy mesh gradient"},{id:"wave",icon:"≋",label:"Wave",description:"Sound wave"},{id:"focus",icon:"◎",label:"Focus",description:"Silent focus timer"},{id:"spark",icon:"⚡",label:"Spark",description:"Quick energy reset"}];function zm(){const e=[{label:"Inhale",duration:4e3},{label:"Hold",duration:4e3},{label:"Exhale",duration:6e3},{label:"Hold",duration:2e3}],[t,n]=S.useState(0),[r,i]=S.useState(0),[l,a]=S.useState(!1),s=S.useRef();S.useEffect(()=>{if(l)return s.current=setTimeout(()=>{n(u=>(u+1)%e.length),i(u=>u+1)},e[t].duration),()=>clearTimeout(s.current)},[l,t,r]);const c=t===0;return o.jsxs("div",{className:"frag-breathe",children:[o.jsx("div",{className:`breathe-ring ${c?"expand":"contract"} ${l?"":"paused"}`,style:{animationDuration:`${e[t].duration}ms`},onClick:()=>a(u=>!u),children:o.jsx("div",{className:"breathe-inner"})}),o.jsx("div",{className:"breathe-label",children:l?e[t].label:"Tap to start"}),o.jsx("style",{children:`
        .frag-breathe {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 20px;
        }
        .breathe-ring {
          width: 100px; height: 100px; border-radius: 50%;
          background: radial-gradient(circle, rgba(124,109,240,0.4) 0%, rgba(167,139,250,0.15) 60%, transparent 100%);
          border: 1.5px solid rgba(124,109,240,0.5);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: box-shadow 0.3s;
          box-shadow: 0 0 30px rgba(124,109,240,0.2);
        }
        .breathe-ring.expand { animation: breathe-out var(--dur, 4s) ease-in-out forwards; }
        .breathe-ring.contract { animation: breathe-in var(--dur, 6s) ease-in-out forwards; }
        .breathe-ring.paused { animation: none !important; }
        .breathe-ring:hover { box-shadow: 0 0 40px rgba(124,109,240,0.35); }
        @keyframes breathe-out {
          from { transform: scale(0.85); opacity: 0.7; }
          to   { transform: scale(1.25); opacity: 1; }
        }
        @keyframes breathe-in {
          from { transform: scale(1.25); opacity: 1; }
          to   { transform: scale(0.85); opacity: 0.7; }
        }
        .breathe-inner {
          width: 40px; height: 40px; border-radius: 50%;
          background: radial-gradient(circle, rgba(167,139,250,0.6) 0%, transparent 70%);
        }
        .breathe-label {
          font-family: var(--font-display); font-size: 12px; font-weight: 500;
          color: var(--text3); letter-spacing: 0.05em;
        }
      `})]})}function Em(){const e=S.useRef(null),t=S.useRef({x:.5,y:.5}),n=S.useRef(0);return S.useEffect(()=>{const r=e.current;if(!r)return;const i=r.getContext("2d");let l=0;const a=()=>{r.width=r.offsetWidth,r.height=r.offsetHeight};a();const s=new ResizeObserver(a);s.observe(r);const c=h=>{const g=r.getBoundingClientRect();t.current={x:(h.clientX-g.left)/g.width,y:(h.clientY-g.top)/g.height}};r.addEventListener("mousemove",c);const u=()=>{const{width:h,height:g}=r,m=t.current.x*h,x=t.current.y*g;l+=.008,i.clearRect(0,0,h,g),i.fillStyle="rgba(255,255,255,0.06)";const y=22;for(let j=0;j<h;j+=y)for(let f=0;f<g;f+=y)i.beginPath(),i.arc(j,f,.8,0,Math.PI*2),i.fill();[{cx:h*(.35+.1*Math.sin(l)),cy:g*(.45+.08*Math.cos(l*.7)),r:Math.min(h,g)*.45,c1:"#7c6df0",c2:"#a78bfa"},{cx:h*(.6+.08*Math.cos(l*.9)),cy:g*(.5+.1*Math.sin(l*1.1)),r:Math.min(h,g)*.38,c1:"#6366f1",c2:"#818cf8"},{cx:m,cy:x,r:Math.min(h,g)*.28,c1:"#c084fc",c2:"#a78bfa"}].forEach(({cx:j,cy:f,r:p,c1:d,c2:w})=>{const E=i.createRadialGradient(j,f,0,j,f,p);E.addColorStop(0,d+"55"),E.addColorStop(.5,w+"22"),E.addColorStop(1,"transparent"),i.fillStyle=E,i.beginPath(),i.arc(j,f,p,0,Math.PI*2),i.fill()}),n.current=requestAnimationFrame(u)};return u(),()=>{cancelAnimationFrame(n.current),r.removeEventListener("mousemove",c),s.disconnect()}},[]),o.jsxs("div",{className:"frag-nebula",children:[o.jsx("canvas",{ref:e,className:"nebula-canvas"}),o.jsx("style",{children:`
        .frag-nebula { flex: 1; position: relative; min-height: 0; }
        .nebula-canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
      `})]})}function Mm(){return o.jsxs("div",{className:"frag-wave",children:[o.jsx("div",{className:"wave-bars",children:Array.from({length:18},(e,t)=>o.jsx("div",{className:"wave-bar",style:{animationDelay:`${t*.07}s`}},t))}),o.jsx("style",{children:`
        .frag-wave {
          flex: 1; display: flex; align-items: center; justify-content: center; padding: 16px;
        }
        .wave-bars { display: flex; align-items: center; gap: 3px; height: 60px; }
        .wave-bar {
          width: 4px; border-radius: 2px;
          background: linear-gradient(to top, var(--accent), var(--accent2));
          animation: wave-dance 1.2s ease-in-out infinite alternate;
          min-height: 6px;
        }
        @keyframes wave-dance {
          from { height: 8px; opacity: 0.4; }
          to   { height: 52px; opacity: 1; }
        }
      `})]})}function Im(){const[e,t]=S.useState(0),[n,r]=S.useState(!1),i=S.useRef();S.useEffect(()=>(n?i.current=setInterval(()=>t(a=>a+1),1e3):clearInterval(i.current),()=>clearInterval(i.current)),[n]);const l=a=>{const s=Math.floor(a/60),c=a%60;return`${s.toString().padStart(2,"0")}:${c.toString().padStart(2,"0")}`};return o.jsxs("div",{className:"frag-focus",children:[o.jsxs("div",{className:"focus-ring",onClick:()=>r(a=>!a),children:[o.jsx("div",{className:"focus-time",children:l(e)}),o.jsx("div",{className:"focus-hint",children:n?"tap to pause":"tap to start"})]}),e>0&&o.jsx("button",{className:"focus-reset",onClick:()=>{r(!1),t(0)},children:"reset"}),o.jsx("style",{children:`
        .frag-focus {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 14px;
        }
        .focus-ring {
          width: 110px; height: 110px; border-radius: 50%;
          border: 1.5px solid var(--border2);
          display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 4px;
          cursor: pointer; transition: border-color 0.2s, box-shadow 0.2s;
        }
        .focus-ring:hover { border-color: var(--accent); box-shadow: 0 0 20px var(--accent-glow); }
        .focus-time {
          font-family: var(--font-mono); font-size: 20px; font-weight: 400;
          color: var(--text); letter-spacing: 0.05em;
        }
        .focus-hint { font-size: 9px; color: var(--text3); font-family: var(--font-mono); }
        .focus-reset {
          font-size: 10px; color: var(--text3); font-family: var(--font-mono);
          cursor: pointer; padding: 4px 10px; border-radius: 6px;
          transition: background 0.1s; background: none; border: none;
        }
        .focus-reset:hover { background: var(--surface2); color: var(--text2); }
      `})]})}function _m(){const[e,t]=S.useState(!1),n=()=>{t(!0),setTimeout(()=>t(!1),600)};return o.jsxs("div",{className:"frag-spark",onClick:n,children:[o.jsx("div",{className:`spark-orb ${e?"burst":""}`,children:o.jsx("span",{children:"⚡"})}),o.jsx("div",{className:"spark-label",children:"tap to reset"}),o.jsx("style",{children:`
        .frag-spark {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 16px; cursor: pointer;
        }
        .spark-orb {
          width: 90px; height: 90px; border-radius: 50%;
          background: radial-gradient(circle, rgba(240,200,67,0.2) 0%, transparent 70%);
          border: 1.5px solid rgba(240,200,67,0.3);
          display: flex; align-items: center; justify-content: center;
          font-size: 32px; transition: all 0.2s;
          box-shadow: 0 0 20px rgba(240,200,67,0.1);
        }
        .spark-orb.burst {
          animation: spark-burst 0.5s cubic-bezier(0.36,0.07,0.19,0.97);
        }
        @keyframes spark-burst {
          0%   { transform: scale(1); box-shadow: 0 0 20px rgba(240,200,67,0.1); }
          30%  { transform: scale(1.4); box-shadow: 0 0 60px rgba(240,200,67,0.6); }
          60%  { transform: scale(0.95); }
          100% { transform: scale(1); box-shadow: 0 0 20px rgba(240,200,67,0.1); }
        }
        .frag-spark:hover .spark-orb { box-shadow: 0 0 30px rgba(240,200,67,0.25); }
        .spark-label { font-size: 10px; color: var(--text3); font-family: var(--font-mono); }
      `})]})}function Pm({card:e}){const{updateCard:t}=he(),n=e.fragmentMode||"nebula";return o.jsxs("div",{className:"fragment-card",children:[o.jsx("div",{className:"frag-mode-bar",onMouseDown:r=>r.stopPropagation(),children:Cm.map(r=>o.jsx("button",{className:`frag-mode-btn ${n===r.id?"active":""}`,onClick:()=>t(e.id,{fragmentMode:r.id}),title:r.label+" — "+r.description,children:r.icon},r.id))}),o.jsxs("div",{className:"frag-body",onMouseDown:r=>r.stopPropagation(),children:[n==="breathe"&&o.jsx(zm,{}),n==="nebula"&&o.jsx(Em,{}),n==="wave"&&o.jsx(Mm,{}),n==="focus"&&o.jsx(Im,{}),n==="spark"&&o.jsx(_m,{})]}),o.jsx("style",{children:`
        .fragment-card { display: flex; flex-direction: column; flex: 1; min-height: 0; overflow: hidden; }
        .frag-mode-bar {
          display: flex; align-items: center; justify-content: center; gap: 6px;
          padding: 8px 10px; border-bottom: 1px solid var(--border); flex-shrink: 0;
        }
        .frag-mode-btn {
          width: 32px; height: 32px; border-radius: 8px;
          font-size: 14px; color: var(--text3);
          border: 1px solid transparent; cursor: pointer;
          transition: all 0.15s; background: none;
          display: flex; align-items: center; justify-content: center;
        }
        .frag-mode-btn:hover { background: var(--surface2); color: var(--text2); }
        .frag-mode-btn.active {
          background: var(--accent-glow);
          border-color: rgba(124,109,240,0.35);
          color: var(--accent2);
        }
        .frag-body { flex: 1; display: flex; flex-direction: column; min-height: 0; }
      `})]})}const Vs=30,Tm=8,Dm=["◜","◈","✦","⚡","✳","☼","☾","⌘","◇","⬡","✺","✳","∞","✎","☯","⚓","⌁","☁"],Lm=["#06b6d4","#f97316","#facc15","#22c55e","#3b82f6","#6366f1","#a855f7","#ec4899","#a8a29e","#d4d4d8"],Rm=[.9,1,1.12];function Am(e){return Math.round(e/Vs)*Vs}function Yr(e){const t=Am(e);return Math.abs(t-e)<=Tm?t:e}function Om({card:e,transform:t,viewport:n,pointer:r}){const{updateCard:i,deleteCard:l,duplicateCard:a,selectedCardId:s,setSelectedCard:c,settings:u}=he(),h=s===e.id,g=S.useRef(null),m=S.useRef(null),[x,y]=S.useState(!1),[k,j]=S.useState(!1),[f,p]=S.useState("");function d(){const T=document.querySelector(".canvas-transform");if(!T)return 1;const C=T.style.transform.match(/scale\(([^)]+)\)/);return C?parseFloat(C[1]):1}const w=S.useCallback(T=>{T.stopPropagation(),T.preventDefault(),c(e.id),y(!0),g.current={startX:T.clientX,startY:T.clientY,cx:e.x,cy:e.y};const C=B=>{if(!g.current)return;const z=d(),F=(B.clientX-g.current.startX)/z,_=(B.clientY-g.current.startY)/z,D=g.current.cx+F,A=g.current.cy+_;i(e.id,{x:u.gridMagnetism!==!1?Yr(D):D,y:u.gridMagnetism!==!1?Yr(A):A})},U=()=>{g.current=null,y(!1),window.removeEventListener("mousemove",C),window.removeEventListener("mouseup",U)};window.addEventListener("mousemove",C),window.addEventListener("mouseup",U)},[e.id,e.x,e.y,c,u.gridMagnetism,i]),E=S.useCallback(T=>{T.stopPropagation(),T.preventDefault(),m.current={startX:T.clientX,startY:T.clientY,w:e.width,h:e.height};const C=B=>{if(!m.current)return;const z=d(),F=(B.clientX-m.current.startX)/z,_=(B.clientY-m.current.startY)/z,D=Math.max(240,m.current.w+F),A=Math.max(140,m.current.h+_);i(e.id,{width:u.gridMagnetism!==!1?Yr(D):D,height:u.gridMagnetism!==!1?Yr(A):A})},U=()=>{m.current=null,window.removeEventListener("mousemove",C),window.removeEventListener("mouseup",U)};window.addEventListener("mousemove",C),window.addEventListener("mouseup",U)},[e.height,e.id,e.width,u.gridMagnetism,i]),b=t?t.x+(e.x+e.width/2)*t.zoom:0,I=t?t.y+(e.y+e.height/2)*t.zoom:0,L=u.cardParallax&&r&&n?(r.x-b)/n.width*-10:0,N=u.cardParallax&&r&&n?(r.y-I)/n.height*-10:0,v=S.useMemo(()=>Dm.filter(T=>T.toLowerCase().includes(f.toLowerCase())),[f]),O={position:"absolute",left:e.x,top:e.y,width:e.width,height:e.height,transform:`translate3d(${L}px, ${N}px, 0)`,"--card-text-scale":e.textScale??1,...e.accentColor?{"--card-accent":e.accentColor}:{}};return o.jsxs("div",{"data-card":!0,className:`card ${h?"selected":""} card-type-${e.type} ${u.spawnAnimations!==!1?"spawn-animated":""}`,style:O,onMouseDown:T=>{T.stopPropagation(),c(e.id)},children:[h&&o.jsxs("div",{className:"card-stylebar",onMouseDown:T=>T.stopPropagation(),children:[o.jsx("button",{className:"style-btn active",type:"button",title:"Move",children:o.jsx(So,{size:14})}),o.jsx("button",{className:"style-btn",type:"button",title:"Style",onClick:()=>j(T=>!T),children:o.jsx(hd,{size:14})}),Rm.map(T=>o.jsx("button",{className:`style-btn ${Math.abs((e.textScale??1)-T)<.01?"active":""}`,type:"button",title:`Text scale ${T}`,onClick:()=>i(e.id,{textScale:T}),children:o.jsx(xr,{size:12+Math.round(T*2)})},T)),o.jsx("button",{className:"style-btn",type:"button",title:"Duplicate",onClick:()=>a(e.id),children:o.jsx(Ah,{size:14})}),o.jsx("button",{className:"style-btn",type:"button",title:"Delete",onClick:()=>l(e.id),children:o.jsx(Pi,{size:14})}),k&&o.jsxs("div",{className:"card-stylepanel",children:[o.jsxs("div",{className:"stylepanel-header",children:[o.jsx("span",{children:e.title||"Card"}),o.jsx("button",{className:"stylepanel-close",type:"button",onClick:()=>j(!1),children:o.jsx(ka,{size:12})})]}),o.jsx("input",{className:"stylepanel-search",value:f,onChange:T=>p(T.target.value),placeholder:"Search icons..."}),o.jsx("div",{className:"stylepanel-label",children:"Icons"}),o.jsxs("div",{className:"stylepanel-icons",children:[o.jsx("button",{className:`icon-chip ${e.cardIcon?"":"active"}`,type:"button",onClick:()=>i(e.id,{cardIcon:void 0}),children:o.jsx(Qh,{size:12})}),v.map(T=>o.jsx("button",{className:`icon-chip ${e.cardIcon===T?"active":""}`,type:"button",onClick:()=>i(e.id,{cardIcon:T}),children:T},T))]}),o.jsx("div",{className:"stylepanel-swatches",children:Lm.map(T=>o.jsx("button",{className:`swatch ${e.accentColor===T?"active":""}`,type:"button",style:{background:T},onClick:()=>i(e.id,{accentColor:T})},T))})]})]}),(x||h)&&u.gridMagnetism!==!1&&o.jsx("div",{className:"card-grid-guide","aria-hidden":"true"}),o.jsxs("div",{className:"card-drag-handle",onMouseDown:w,style:{cursor:x?"grabbing":"grab"},title:"Drag to move",children:[o.jsxs("div",{className:"card-drag-left",children:[o.jsx(Uh,{size:12,className:"card-grip-icon"}),e.cardIcon&&o.jsx("span",{className:"card-custom-icon",children:e.cardIcon}),o.jsx("span",{className:"card-type-badge",children:e.type}),o.jsx("input",{className:"card-title-input",value:e.title,onChange:T=>i(e.id,{title:T.target.value}),onMouseDown:T=>T.stopPropagation(),onClick:T=>T.stopPropagation()})]}),o.jsx("button",{className:"card-delete",onMouseDown:T=>T.stopPropagation(),onClick:T=>{T.stopPropagation(),l(e.id)},title:"Delete",children:o.jsx(Pi,{size:12})})]}),o.jsxs("div",{className:"card-body",onMouseDown:T=>T.stopPropagation(),children:[e.type==="note"&&o.jsx(dm,{card:e}),e.type==="ai"&&o.jsx(pm,{card:e}),e.type==="website"&&o.jsx(fm,{card:e}),e.type==="link"&&o.jsx(hm,{card:e}),e.type==="checklist"&&o.jsx(gm,{card:e}),e.type==="status"&&o.jsx(ym,{card:e}),e.type==="weather"&&o.jsx(Nm,{card:e}),e.type==="fragment"&&o.jsx(Pm,{card:e})]}),o.jsx("div",{className:"card-resize",onMouseDown:E,title:"Drag to resize"}),o.jsx("style",{children:`
        .card {
          background: var(--bg2);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          box-shadow: var(--card-shadow);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          transition: border-color 0.15s, box-shadow 0.15s, transform 0.18s ease-out;
          user-select: none;
        }
        .card-grid-guide {
          position: absolute;
          left: -76px;
          top: -76px;
          width: calc(100% + 152px);
          height: calc(100% + 152px);
          border-radius: 26px;
          background-image:
            linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px);
          background-size: 30px 30px;
          opacity: 0.18;
          mask-image: radial-gradient(circle at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 74%);
          pointer-events: none;
        }
        .card-stylebar {
          position: absolute;
          left: 12px;
          top: -56px;
          display: flex;
          align-items: center;
          gap: 2px;
          padding: 8px;
          border-radius: 12px;
          background: color-mix(in srgb, var(--bg2) 92%, transparent);
          border: 1px solid var(--border2);
          box-shadow: 0 16px 40px rgba(0,0,0,0.42);
          z-index: 25;
        }
        .style-btn {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--text3);
          transition: all 0.14s ease;
        }
        .style-btn:hover,
        .style-btn.active {
          background: var(--surface2);
          color: var(--text);
        }
        .card-stylepanel {
          position: absolute;
          left: 0;
          top: 52px;
          width: 320px;
          padding: 14px;
          border-radius: 16px;
          background: color-mix(in srgb, var(--bg2) 94%, transparent);
          border: 1px solid var(--border2);
          box-shadow: 0 24px 52px rgba(0,0,0,0.5);
        }
        .stylepanel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text2);
        }
        .stylepanel-close {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--text3);
        }
        .stylepanel-search {
          width: 100%;
          height: 38px;
          border-radius: 10px;
          border: 1px solid var(--border2);
          background: rgba(255,255,255,0.02);
          padding: 0 12px;
          font-size: 12px;
          margin-bottom: 12px;
        }
        .stylepanel-label {
          margin-bottom: 8px;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text3);
        }
        .stylepanel-icons {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 8px;
          margin-bottom: 14px;
          max-height: 180px;
          overflow-y: auto;
        }
        .icon-chip {
          height: 36px;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--accent2);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
        }
        .icon-chip.active {
          border-color: var(--accent);
          background: var(--accent-glow);
          color: var(--text);
        }
        .stylepanel-swatches {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .swatch {
          width: 18px;
          height: 18px;
          border-radius: 999px;
          border: 2px solid transparent;
          box-shadow: 0 0 0 1px rgba(255,255,255,0.12);
        }
        .swatch.active {
          border-color: white;
        }
        .card.spawn-animated {
          animation: cardSpawnIn 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes cardSpawnIn {
          from {
            opacity: 0;
            transform: translate3d(${L}px, ${N+12}px, 0) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translate3d(${L}px, ${N}px, 0) scale(1);
          }
        }
        .card:hover { border-color: var(--card-accent, var(--border2)); }
        .card.selected {
          border-color: var(--card-accent, var(--accent));
          box-shadow: var(--card-shadow), 0 0 0 2px color-mix(in srgb, var(--card-accent, var(--accent)) 30%, transparent);
        }
        .card-type-ai {
          background: linear-gradient(160deg, var(--bg2) 0%, rgba(124,109,240,0.06) 100%);
        }
        .card-type-badge {
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--card-accent, var(--accent2));
          background: color-mix(in srgb, var(--card-accent, var(--accent)) 20%, transparent);
          border-radius: 4px;
          padding: 2px 6px;
          flex-shrink: 0;
        }
        .card-drag-handle {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 10px 8px 8px;
          border-bottom: 1px solid var(--border);
          flex-shrink: 0;
          background: var(--surface);
          transition: background 0.1s;
        }
        .card-drag-handle:hover { background: var(--surface2); }

        .card-drag-left {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 7px;
          min-width: 0;
        }
        .card-custom-icon {
          font-size: 14px;
          color: var(--card-accent, var(--accent2));
          line-height: 1;
          flex-shrink: 0;
        }
        .card-grip-icon {
          color: var(--text3);
          flex-shrink: 0;
          opacity: 0;
          transition: opacity 0.15s;
        }
        .card:hover .card-grip-icon { opacity: 1; }

        .card-title-input {
          font-family: var(--font-display);
          font-size: calc(12px * var(--card-text-scale, 1));
          font-weight: 600;
          color: var(--text);
          background: transparent;
          border: none;
          outline: none;
          flex: 1;
          min-width: 0;
          user-select: text;
          cursor: text;
        }
        .card-delete {
          opacity: 0;
          color: var(--text3);
          padding: 4px;
          border-radius: 5px;
          display: flex;
          align-items: center;
          transition: opacity 0.15s;
          flex-shrink: 0;
          cursor: pointer;
        }
        .card:hover .card-delete { opacity: 1; }
        .card-delete:hover { color: var(--danger); background: rgba(240,67,67,0.1); }

        .card-body {
          flex: 1;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-height: 0;
        }

        /* Resize grip — bottom-right corner */
        .card-resize {
          position: absolute;
          bottom: 0; right: 0;
          width: 18px; height: 18px;
          cursor: nwse-resize;
          z-index: 10;
        }
        .card-resize::after {
          content: '';
          position: absolute;
          bottom: 4px; right: 4px;
          width: 8px; height: 8px;
          border-right: 2px solid var(--border2);
          border-bottom: 2px solid var(--border2);
          border-radius: 1px;
          opacity: 0;
          transition: opacity 0.15s;
        }
        .card:hover .card-resize::after { opacity: 1; }
      `})]})}const Fm=.2,$m=3,Un=30,pt=3,Kr=["◜","◈","✦","⚡","☁","☾","☼","⌁","✳","◇","⬡","✎"];function Ws(e,t){return(e%t+t)%t}function Um(e,t,n){const r=Un*t.zoom;if(r<=0)return{points:[],lines:[]};const i=Ws(t.x,r),l=Ws(t.y,r),a=Math.round((e.x-i)/r),s=Math.round((e.y-l)/r),c=[],u=[],h=new Map;for(let g=a-pt;g<=a+pt;g++)for(let m=s-pt;m<=s+pt;m++){const x=i+g*r,y=l+m*r;if(x<-r||x>n.width+r||y<-r||y>n.height+r)continue;const k=x-e.x,j=y-e.y,f=Math.hypot(k,j),p=Math.exp(-Math.pow(f/(r*1.95),2)),d=Math.pow(p,1.65),w=k/r*1.15*d,E=j/r*-.65*d+Math.sin((g-a)*.8)*.16*d,b={x:x+w,y:y+E,active:d>.22,radius:.72+d*.8,alpha:d},I=`${g}:${m}`;h.set(I,b),c.push({key:I,...b})}for(let g=a-pt;g<=a+pt;g++)for(let m=s-pt;m<=s+pt;m++){const x=h.get(`${g}:${m}`);if(!x)continue;const y=h.get(`${g+1}:${m}`),k=h.get(`${g}:${m+1}`);y&&u.push({key:`h:${g}:${m}`,x1:x.x,y1:x.y,x2:y.x,y2:y.y,active:x.active&&y.active&&Math.abs(m-s)===0&&Math.abs(g-a)<=1,alpha:Math.min(x.alpha,y.alpha)}),k&&u.push({key:`v:${g}:${m}`,x1:x.x,y1:x.y,x2:k.x,y2:k.y,active:x.active&&k.active&&Math.abs(g-a)===0&&Math.abs(m-s)<=1,alpha:Math.min(x.alpha,k.alpha)})}return{points:c,lines:u}}function Bm(){const{grids:e,settings:t,cards:n,addCard:r,updateCard:i,updateGridView:l,setSelectedCard:a,setPowerbarOpen:s}=he(),c=e.find(z=>z.id===t.activeGridId),[u,h]=S.useState({x:(c==null?void 0:c.viewX)??0,y:(c==null?void 0:c.viewY)??0,zoom:(c==null?void 0:c.viewZoom)??1}),[g,m]=S.useState(!1),[x,y]=S.useState(null),k=S.useRef(null),j=S.useRef(null),f=S.useRef(null),[p,d]=S.useState(null);S.useEffect(()=>{c&&h({x:c.viewX,y:c.viewY,zoom:c.viewZoom})},[t.activeGridId]);const w=S.useCallback((z,F)=>({x:(z-u.x)/u.zoom,y:(F-u.y)/u.zoom}),[u]),E=S.useCallback(z=>{if(z.preventDefault(),z.ctrlKey||z.metaKey){const F=f.current.getBoundingClientRect(),_=z.clientX-F.left,D=z.clientY-F.top,A=-z.deltaY*.005;h(V=>{const Z=Math.min($m,Math.max(Fm,V.zoom*(1+A))),Pt=Z/V.zoom;return{zoom:Z,x:_-(_-V.x)*Pt,y:D-(D-V.y)*Pt}})}else h(F=>({...F,x:F.x-z.deltaX,y:F.y-z.deltaY}))},[]),b=S.useCallback(z=>{if(z.button===1||z.button===0&&z.altKey){m(!0),j.current={mx:z.clientX,my:z.clientY,tx:u.x,ty:u.y},z.preventDefault();return}z.button===0&&(a(null),y(null),k.current=null)},[u,a]),I=S.useCallback(z=>{var _;const F=(_=f.current)==null?void 0:_.getBoundingClientRect();if(F&&d({x:z.clientX-F.left,y:z.clientY-F.top}),g&&j.current){const D=z.clientX-j.current.mx,A=z.clientY-j.current.my;h(V=>({...V,x:j.current.tx+D,y:j.current.ty+A}))}},[g]),L=S.useCallback(()=>{g&&(m(!1),j.current=null,c&&l(c.id,u.x,u.y,u.zoom))},[g,u,c]),N=S.useCallback(z=>{if(z.target.closest("[data-card]")||z.target.closest(".add-menu"))return;const F=f.current.getBoundingClientRect(),_=w(z.clientX-F.left,z.clientY-F.top);if(!c)return;const D=Kr[Math.floor(Math.random()*Kr.length)],A=r("note",c.id,_.x-160,_.y-60);i(A.id,{title:`${D} Untitled`,cardIcon:D,accentColor:"#06b6d4"})},[c,r,w,i]),v=S.useCallback(z=>{var _;if(z.target.closest("[data-card]"))return;z.preventDefault();const F=(_=f.current)==null?void 0:_.getBoundingClientRect();F&&(k.current=w(z.clientX-F.left,z.clientY-F.top),y({x:z.clientX,y:z.clientY}))},[w]),O=S.useCallback(z=>{const F=k.current;if(!F||!c)return;const _=r(z,c.id,F.x-160,F.y-60);if(z==="note"){const D=Kr[Math.floor(Math.random()*Kr.length)];i(_.id,{title:`${D} Untitled`,cardIcon:D,accentColor:"#06b6d4"})}y(null),k.current=null},[c,r,i]);S.useEffect(()=>{const z=F=>{(F.metaKey||F.ctrlKey)&&F.key==="k"&&(F.preventDefault(),s(!0)),F.key==="Escape"&&(y(null),k.current=null)};return window.addEventListener("keydown",z),()=>window.removeEventListener("keydown",z)},[]);const T=n.filter(z=>z.gridId===t.activeGridId),C=f.current?{width:f.current.clientWidth,height:f.current.clientHeight}:null,U=p&&C?Um(p,u,C):null,B=[{type:"note",icon:o.jsx(xr,{size:14}),label:"Note",shortcut:"N"},{type:"ai",icon:o.jsx(mr,{size:14}),label:"AI Processor",shortcut:"A"},{type:"checklist",icon:o.jsx(qh,{size:14}),label:"Checklist",shortcut:"C"},{type:"weather",icon:o.jsx(Rh,{size:14}),label:"Weather",shortcut:"W"},{type:"website",icon:o.jsx(gr,{size:14}),label:"Website",shortcut:"S"},{type:"link",icon:o.jsx(gd,{size:14}),label:"Link",shortcut:"L"},{type:"fragment",icon:o.jsx(Xi,{size:14}),label:"Fragment",shortcut:"F"}];return o.jsxs("div",{ref:f,className:"canvas-root",onContextMenu:v,onWheel:E,onMouseDown:b,onMouseMove:I,onMouseUp:L,onDoubleClick:N,onMouseLeave:()=>d(null),style:{cursor:g?"grabbing":"default"},children:[o.jsx("div",{className:"canvas-grid",style:{backgroundPosition:`${u.x%(Un*u.zoom)}px ${u.y%(Un*u.zoom)}px`,backgroundSize:`${Un*u.zoom}px ${Un*u.zoom}px`}}),U&&o.jsxs("svg",{className:"canvas-mesh",viewBox:`0 0 ${C.width} ${C.height}`,preserveAspectRatio:"none",children:[U.lines.map(z=>o.jsx("line",{x1:z.x1,y1:z.y1,x2:z.x2,y2:z.y2,className:z.active?"mesh-line active":"mesh-line",style:{opacity:z.active?.05+z.alpha*.12:.004+z.alpha*.012}},z.key)),U.points.map(z=>o.jsx("circle",{cx:z.x,cy:z.y,r:z.radius,className:z.active?"mesh-dot active":"mesh-dot",style:{opacity:z.active?.06+z.alpha*.38:.01+z.alpha*.045}},z.key))]}),o.jsx("div",{className:"canvas-transform",style:{transform:`translate(${u.x}px, ${u.y}px) scale(${u.zoom})`},children:T.map(z=>o.jsx(Om,{card:z,transform:u,viewport:C,pointer:p},z.id))}),o.jsxs("div",{className:"zoom-indicator",children:[Math.round(u.zoom*100),"%"]}),T.length===0&&o.jsxs("div",{className:"empty-state",children:[o.jsx("div",{className:"empty-icon",children:"◈"}),o.jsx("p",{children:"Double-click anywhere to drop a note"}),o.jsx("p",{className:"empty-hint",children:"Right-click to add other cards"}),o.jsxs("p",{className:"empty-hint",children:["or press ",o.jsx("kbd",{children:"⌘K"})," / ",o.jsx("kbd",{children:"Ctrl+K"})," to search"]})]}),x&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"add-menu-backdrop",onMouseDown:z=>{z.stopPropagation(),y(null),k.current=null}}),o.jsxs("div",{className:"add-menu",style:{left:x.x,top:x.y},onMouseDown:z=>z.stopPropagation(),children:[o.jsx("div",{className:"add-menu-label",children:"Add to grid"}),B.map(z=>o.jsxs("button",{className:"add-menu-item",onMouseDown:F=>{F.stopPropagation(),O(z.type)},type:"button",children:[o.jsx("span",{className:"add-menu-icon",children:z.icon}),o.jsx("span",{className:"add-menu-text",children:z.label}),o.jsx("span",{className:"add-menu-shortcut",children:z.shortcut})]},z.type))]})]}),o.jsx("style",{children:`
        .canvas-root {
          flex: 1; height: 100%;
          position: relative; overflow: hidden;
          background: var(--bg);
        }
        .canvas-grid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, var(--border) 1px, transparent 1px);
          pointer-events: none; opacity: var(--grid-opacity);
        }
        .canvas-mesh {
          position: absolute; inset: 0;
          pointer-events: none;
          filter: drop-shadow(0 0 8px rgba(255,255,255,0.04));
        }
        .mesh-line {
          stroke: rgba(255,255,255,0.7);
          stroke-width: 0.9;
        }
        .mesh-line.active {
          stroke: rgba(255,255,255,0.92);
        }
        .mesh-dot {
          fill: rgba(255,255,255,0.75);
        }
        .mesh-dot.active {
          fill: rgba(255,255,255,0.96);
        }
        .canvas-transform {
          position: absolute; top: 0; left: 0;
          transform-origin: 0 0; will-change: transform;
        }
        .zoom-indicator {
          position: absolute; bottom: 16px; right: 16px;
          font-family: var(--font-mono); font-size: 11px;
          color: var(--text3); background: var(--surface);
          border: 1px solid var(--border); border-radius: 6px;
          padding: 4px 8px; pointer-events: none;
        }
        .empty-state {
          position: absolute; inset: 0;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 8px; pointer-events: none;
        }
        .empty-icon { font-size: 48px; color: var(--border2); margin-bottom: 8px; }
        .empty-state p { color: var(--text3); font-size: 14px; }
        .empty-hint { font-size: 12px !important; }
        .empty-hint kbd {
          background: var(--surface2); border: 1px solid var(--border2);
          border-radius: 4px; padding: 1px 5px;
          font-family: var(--font-mono); font-size: 11px;
        }
        .add-menu-backdrop { position: fixed; inset: 0; z-index: 999; }
        .add-menu {
          position: fixed;
          z-index: 1000;
          background: color-mix(in srgb, var(--bg2) 94%, transparent);
          border: 1px solid var(--border2);
          border-radius: 12px;
          padding: 6px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.55);
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 196px;
          transform: translate(-12px, -12px);
          animation: menuPop 0.12s cubic-bezier(0.16,1,0.3,1);
        }
        @keyframes menuPop {
          from { opacity: 0; transform: translate(-12px, -6px) scale(0.97); }
          to { opacity: 1; transform: translate(-12px, -12px) scale(1); }
        }
        .add-menu-label {
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--text3);
          padding: 4px 10px 6px;
        }
        .add-menu-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 10px;
          border-radius: 8px;
          font-size: 13px;
          font-family: var(--font-display);
          font-weight: 500;
          color: var(--text2);
          cursor: pointer;
          width: 100%;
          text-align: left;
          transition: all 0.08s;
        }
        .add-menu-item:hover {
          background: var(--accent-glow);
          color: var(--text);
        }
        .add-menu-icon {
          color: var(--accent2);
          display: flex;
          align-items: center;
        }
        .add-menu-text { flex: 1; }
        .add-menu-shortcut {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--text3);
          background: var(--surface2);
          border: 1px solid var(--border);
          border-radius: 3px;
          padding: 1px 5px;
        }
      `})]})}function Hm(){const{powerbarOpen:e,setPowerbarOpen:t,cards:n,grids:r,settings:i,addCard:l,addGrid:a,deleteCard:s,setActiveGrid:c,setSettingsOpen:u,setSelectedCard:h}=he(),[g,m]=S.useState(""),x=S.useRef(null);if(r.find(d=>d.id===i.activeGridId),S.useEffect(()=>{e&&(m(""),setTimeout(()=>{var d;return(d=x.current)==null?void 0:d.focus()},50))},[e]),S.useEffect(()=>{const d=w=>{w.key==="Escape"&&t(!1)};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[]),!e)return null;const y=n.filter(d=>d.gridId===i.activeGridId),j=[...[{type:"note",label:"Add Note",icon:o.jsx(xr,{size:14})},{type:"ai",label:"Add AI Processor",icon:o.jsx(mr,{size:14})},{type:"website",label:"Add Website",icon:o.jsx(gr,{size:14})},{type:"link",label:"Add Link Card",icon:o.jsx(gd,{size:14})},{type:"fragment",label:"Add Fragment",icon:o.jsx(Xi,{size:14})}].map(d=>({id:`add-${d.type}`,label:d.label,description:`Create a new ${d.type} card on current grid`,icon:d.icon,group:"Create",action:()=>{l(d.type,i.activeGridId,120+Math.random()*300,120+Math.random()*200),t(!1)}})),{id:"add-grid",label:"New Grid",description:"Add a new grid",icon:o.jsx(jo,{size:14}),group:"Create",action:()=>{a("New Grid"),t(!1)}},{id:"open-settings",label:"Settings",description:"API keys, themes",icon:o.jsx(wa,{size:14}),group:"App",action:()=>{u(!0),t(!1)}},...r.map(d=>({id:`grid-${d.id}`,label:`Switch to ${d.name}`,description:`${d.emoji} Grid`,icon:o.jsx("span",{style:{fontSize:14},children:d.emoji}),group:"Grids",action:()=>{c(d.id),t(!1)}})),...y.map(d=>({id:`card-${d.id}`,label:d.title||"Untitled",description:`${d.type} card`,icon:d.type==="note"?o.jsx(xr,{size:14}):d.type==="ai"?o.jsx(mr,{size:14}):o.jsx(gr,{size:14}),group:"Cards",action:()=>{h(d.id),t(!1)}}))],f=g.trim()?j.filter(d=>d.label.toLowerCase().includes(g.toLowerCase())||(d.description||"").toLowerCase().includes(g.toLowerCase())):j,p=Array.from(new Set(f.map(d=>d.group)));return o.jsxs("div",{className:"powerbar-overlay",onClick:()=>t(!1),children:[o.jsxs("div",{className:"powerbar",onClick:d=>d.stopPropagation(),children:[o.jsxs("div",{className:"powerbar-input-row",children:[o.jsx(vd,{size:15}),o.jsx("input",{ref:x,className:"powerbar-input",value:g,onChange:d=>m(d.target.value),placeholder:"Search cards, grids, commands…"}),o.jsx("kbd",{children:"ESC"})]}),o.jsxs("div",{className:"powerbar-results",children:[f.length===0&&o.jsxs("div",{className:"powerbar-empty",children:['No results for "',g,'"']}),p.map(d=>o.jsxs("div",{className:"powerbar-group",children:[o.jsx("div",{className:"powerbar-group-label",children:d}),f.filter(w=>w.group===d).map(w=>o.jsxs("button",{className:"powerbar-item",onClick:w.action,children:[o.jsx("span",{className:"powerbar-item-icon",children:w.icon}),o.jsxs("div",{className:"powerbar-item-text",children:[o.jsx("span",{className:"powerbar-item-label",children:w.label}),w.description&&o.jsx("span",{className:"powerbar-item-desc",children:w.description})]})]},w.id))]},d))]})]}),o.jsx("style",{children:`
        .powerbar-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 15vh;
        }
        .powerbar {
          width: 520px;
          max-height: 60vh;
          background: var(--bg2);
          border: 1px solid var(--border2);
          border-radius: 14px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04) inset;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          animation: powerbar-in 0.15s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes powerbar-in {
          from { opacity: 0; transform: scale(0.95) translateY(-8px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .powerbar-input-row {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 16px;
          border-bottom: 1px solid var(--border);
          color: var(--text3);
          flex-shrink: 0;
        }
        .powerbar-input {
          flex: 1;
          font-family: var(--font-display);
          font-size: 15px;
          font-weight: 500;
          color: var(--text);
          background: transparent;
          border: none;
          outline: none;
          user-select: text;
        }
        .powerbar-input::placeholder { color: var(--text3); }
        .powerbar-input-row kbd {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--text3);
          background: var(--surface2);
          border: 1px solid var(--border2);
          border-radius: 4px;
          padding: 2px 6px;
        }
        .powerbar-results {
          flex: 1;
          overflow-y: auto;
          padding: 8px;
        }
        .powerbar-empty {
          padding: 24px;
          text-align: center;
          color: var(--text3);
          font-size: 13px;
        }
        .powerbar-group { margin-bottom: 8px; }
        .powerbar-group-label {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text3);
          padding: 6px 10px 4px;
        }
        .powerbar-item {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 9px 10px;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.1s;
          text-align: left;
        }
        .powerbar-item:hover { background: var(--surface2); }
        .powerbar-item-icon {
          color: var(--text3);
          flex-shrink: 0;
          width: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .powerbar-item:hover .powerbar-item-icon { color: var(--accent2); }
        .powerbar-item-text { display: flex; flex-direction: column; gap: 1px; }
        .powerbar-item-label { font-size: 13px; font-weight: 500; color: var(--text); }
        .powerbar-item-desc { font-size: 11px; color: var(--text3); font-family: var(--font-mono); }
      `})]})}const Vm=[{id:"void",label:"Spacesuit",swatches:["#232323","#535353","#8d8d8d","#b9b9b9"]},{id:"dark",label:"Afterglow",swatches:["#1a1d27","#313854","#ff7c59","#ffd15c"]},{id:"light",label:"Cryo",swatches:["#f4f4f8","#ffffff","#aeb7c7","#3e465b"]}],Wm=[{id:"general",label:"General",icon:o.jsx(wa,{size:14})},{id:"interface",label:"Interface",icon:o.jsx(wd,{size:14})},{id:"appearance",label:"Appearance",icon:o.jsx(md,{size:14})},{id:"data",label:"Data",icon:o.jsx(Oh,{size:14})},{id:"spacesuit-x",label:"Spacesuit X",icon:o.jsx(Xi,{size:14})},{id:"ai",label:"AI",icon:o.jsx(mr,{size:14})},{id:"security",label:"Security",icon:o.jsx(yd,{size:14})},{id:"about",label:"About",icon:o.jsx(Bh,{size:14})}];function Be({checked:e,onToggle:t,disabled:n=!1}){return o.jsx("button",{className:`pref-toggle ${e?"on":""} ${n?"disabled":""}`,onClick:()=>!n&&(t==null?void 0:t()),disabled:n,type:"button",children:o.jsx("span",{className:"pref-toggle-knob"})})}function Jt({icon:e,label:t,value:n,options:r,onChange:i,disabled:l=!1}){return o.jsxs("div",{className:`pref-row ${l?"is-disabled":""}`,children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:e}),o.jsx("span",{className:"pref-label",children:t})]}),o.jsx("select",{className:"pref-select",value:n,onChange:a=>i==null?void 0:i(a.target.value),disabled:l,children:r.map(a=>o.jsx("option",{value:a.value,children:a.label},a.value))})]})}function zl({icon:e,label:t,value:n,displayValue:r,min:i,max:l,step:a,onChange:s}){return o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:e}),o.jsx("span",{className:"pref-label",children:t})]}),o.jsxs("div",{className:"pref-slider-wrap",children:[o.jsx("input",{className:"pref-slider",type:"range",min:i,max:l,step:a,value:n,onChange:c=>s(Number(c.target.value))}),o.jsx("span",{className:"pref-value",children:r})]})]})}function Gm(){const{settingsOpen:e,setSettingsOpen:t,settings:n,updateSettings:r,grids:i,cards:l}=he(),[a,s]=S.useState("appearance"),[c,u]=S.useState(n.cityOverride||""),[h,g]=S.useState(!1),[m,x]=S.useState(!1),[y,k]=S.useState(!1),[j,f]=S.useState(!0),[p,d]=S.useState(!1);S.useEffect(()=>{u(n.cityOverride||"")},[n.cityOverride,e]);const w=S.useMemo(()=>{const C=l.filter(B=>B.type==="website").length,U=l.filter(B=>B.type==="ai").length;return{grids:i.length,cards:l.length,websiteCards:C,aiCards:U}},[l,i.length]);if(!e)return null;const E=()=>o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"settings-page-header",children:[o.jsx("h2",{children:"General"}),o.jsx("p",{children:"App settings and preferences"})]}),o.jsxs("div",{className:"settings-block",children:[o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(Xh,{size:16})}),o.jsx("span",{className:"pref-label",children:"Launch Spacesuit at startup"})]}),o.jsx(Be,{checked:y,onToggle:()=>k(C=>!C)})]}),o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(lt,{size:16})}),o.jsx("span",{className:"pref-label",children:"Show changelog on update"})]}),o.jsx(Be,{checked:j,onToggle:()=>f(C=>!C)})]}),o.jsx(Jt,{icon:o.jsx(Fh,{size:16}),label:"Updates",value:"auto",options:[{value:"auto",label:"Check automatically"},{value:"manual",label:"Manual only"}],disabled:!0}),o.jsx(Jt,{icon:o.jsx(wd,{size:16}),label:"Update channel",value:"stable",options:[{value:"stable",label:"Stable"},{value:"beta",label:"Beta"}],disabled:!0}),o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(lt,{size:16})}),o.jsx("span",{className:"pref-label",children:"Status"}),o.jsx("span",{className:"pref-status",children:"Up to date"})]}),o.jsx("button",{className:"pref-button muted",disabled:!0,type:"button",children:"Check for update"})]}),o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(Th,{size:16})}),o.jsx("span",{className:"pref-label",children:"Send anonymous usage data"})]}),o.jsx(Be,{checked:p,onToggle:()=>d(C=>!C)})]}),o.jsx("p",{className:"block-note",children:"Help improve Spacesuit by sending anonymous usage statistics. This never includes your grids, cards, or notes."})]}),o.jsx("div",{className:"settings-divider"}),o.jsxs("div",{className:"settings-subsection",children:[o.jsx("h3",{children:"Feedback"}),o.jsx("p",{children:"Share your thoughts, report bugs, or request features"}),o.jsxs("button",{className:"pref-outline-button",type:"button",children:[o.jsx(Vh,{size:15}),"Send Feedback"]})]}),o.jsx("div",{className:"settings-divider"}),o.jsxs("div",{className:"settings-subsection",children:[o.jsx("h3",{children:"Tutorials"}),o.jsx("p",{children:"Reset in-app tutorials and tips"}),o.jsxs("button",{className:"pref-outline-button",type:"button",children:[o.jsx(Zh,{size:15}),"Reset Tutorials"]})]})]}),b=()=>o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"settings-page-header",children:[o.jsx("h2",{children:"Interface"}),o.jsx("p",{children:"Configure workspace behavior and interactions"})]}),o.jsxs("div",{className:"settings-block",children:[o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(vd,{size:16})}),o.jsx("span",{className:"pref-label",children:"Spawn Powerbar"})]}),o.jsx("button",{className:"pref-shortcut",type:"button",children:"⌘K"})]}),o.jsx(zl,{icon:o.jsx(tm,{size:16}),label:"Undo history",value:20,displayValue:"20",min:5,max:100,step:5,onChange:()=>{}})]}),o.jsx("div",{className:"settings-divider"}),o.jsxs("div",{className:"settings-group",children:[o.jsx("div",{className:"settings-group-title",children:"Grid"}),o.jsxs("div",{className:"settings-block",children:[o.jsx(Jt,{icon:o.jsx(Gh,{size:16}),label:"Show minimap",value:n.showMinimap||"always",options:[{value:"always",label:"Always"},{value:"pan",label:"When panning grid"},{value:"hidden",label:"Hidden"}],onChange:C=>r({showMinimap:C})}),o.jsx(Jt,{icon:o.jsx(So,{size:16}),label:"Minimap size",value:n.minimapSize||"medium",options:[{value:"small",label:"Small"},{value:"medium",label:"Medium"},{value:"large",label:"Large"}],onChange:C=>r({minimapSize:C})}),o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(So,{size:16})}),o.jsx("span",{className:"pref-label",children:"Pan grid when scrolling"})]}),o.jsx(Be,{checked:!!n.panGridScrolling,onToggle:()=>r({panGridScrolling:!n.panGridScrolling})})]}),o.jsx("p",{className:"block-note",children:"When active, use Shift + mouse wheel to pan grid horizontally."})]})]}),o.jsx("div",{className:"settings-divider"}),o.jsxs("div",{className:"settings-group",children:[o.jsx("div",{className:"settings-group-title",children:"Cards"}),o.jsxs("div",{className:"settings-block",children:[o.jsx(Jt,{icon:o.jsx(Zn,{size:16}),label:"Open links",value:n.openLinks||"integrated",options:[{value:"integrated",label:"Integrated view"},{value:"external",label:"External browser"}],onChange:C=>r({openLinks:C})}),o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(rm,{size:16})}),o.jsx("span",{className:"pref-label",children:"Show card commands tooltips"})]}),o.jsx(Be,{checked:!!n.showCardTooltips,onToggle:()=>r({showCardTooltips:!n.showCardTooltips})})]}),o.jsxs("div",{className:"pref-row is-disabled",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(yd,{size:16})}),o.jsx("span",{className:"pref-label",children:"[Experimental] Websites ad blocker"})]}),o.jsx(Be,{checked:!1,disabled:!0})]})]})]})]}),I=()=>o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"settings-page-header",children:[o.jsx("h2",{children:"Appearance"}),o.jsx("p",{children:"Customize the look and feel of your workspace"})]}),o.jsxs("div",{className:"settings-block",children:[o.jsx(Jt,{icon:o.jsx(xr,{size:16}),label:"Font",value:n.interfaceFont||"dm-sans",options:[{value:"dm-sans",label:"DM Sans"},{value:"syne",label:"Syne"},{value:"space-grotesk",label:"Space Grotesk"}],onChange:C=>r({interfaceFont:C})}),o.jsx(zl,{icon:o.jsx(jo,{size:16}),label:"Grid opacity",value:n.gridOpacity??.5,displayValue:`${Math.round((n.gridOpacity??.5)*100)}%`,min:.1,max:.9,step:.05,onChange:C=>r({gridOpacity:C})})]}),o.jsx("div",{className:"settings-divider"}),o.jsxs("div",{className:"settings-group",children:[o.jsx("div",{className:"settings-group-title",children:"Theme"}),o.jsx("div",{className:"theme-grid",children:Vm.map(C=>o.jsxs("button",{className:`theme-tile ${n.theme===C.id?"active":""}`,onClick:()=>r({theme:C.id}),type:"button",children:[o.jsx("div",{className:"theme-swatches",children:C.swatches.map((U,B)=>o.jsx("span",{style:{background:U}},B))}),o.jsx("div",{className:"theme-name",children:C.label}),o.jsx("div",{className:"theme-badge",children:"Spacesuit X"}),n.theme===C.id&&o.jsx("span",{className:"theme-selected",children:o.jsx(Lh,{size:12})})]},C.id))})]}),o.jsx("div",{className:"settings-divider"}),o.jsxs("div",{className:"settings-group",children:[o.jsx("div",{className:"settings-group-title",children:"Audio"}),o.jsx("div",{className:"settings-block",children:o.jsx(zl,{icon:o.jsx(nm,{size:16}),label:"Master volume",value:n.masterVolume??.5,displayValue:`${Math.round((n.masterVolume??.5)*100)}%`,min:0,max:1,step:.05,onChange:C=>r({masterVolume:C})})})]}),o.jsx("div",{className:"settings-divider"}),o.jsxs("div",{className:"settings-group",children:[o.jsx("div",{className:"settings-group-title",children:"Visual effects"}),o.jsxs("div",{className:"settings-block",children:[o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(Xi,{size:16})}),o.jsx("span",{className:"pref-label",children:"Spawn animations"})]}),o.jsx(Be,{checked:n.spawnAnimations!==!1,onToggle:()=>r({spawnAnimations:n.spawnAnimations===!1})})]}),o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(Kh,{size:16})}),o.jsx("span",{className:"pref-label",children:"Card parallax"})]}),o.jsx(Be,{checked:!!n.cardParallax,onToggle:()=>r({cardParallax:!n.cardParallax})})]}),o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(jo,{size:16})}),o.jsx("span",{className:"pref-label",children:"Grid magnetism"})]}),o.jsx(Be,{checked:n.gridMagnetism!==!1,onToggle:()=>r({gridMagnetism:n.gridMagnetism===!1})})]}),o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(im,{size:16})}),o.jsx("span",{className:"pref-label",children:"Grid ripple on click"})]}),o.jsx(Be,{checked:n.gridRippleOnClick!==!1,onToggle:()=>r({gridRippleOnClick:n.gridRippleOnClick===!1})})]}),o.jsxs("div",{className:"pref-row",children:[o.jsxs("div",{className:"pref-left",children:[o.jsx("span",{className:"pref-icon",children:o.jsx(Yh,{size:16})}),o.jsx("span",{className:"pref-label",children:"Hardware acceleration"})]}),o.jsx(Be,{checked:n.hardwareAcceleration!==!1,onToggle:()=>r({hardwareAcceleration:n.hardwareAcceleration===!1})})]}),o.jsx("p",{className:"block-note",children:"Hardware acceleration is saved now and can be wired to an Electron relaunch flow later."})]})]})]}),L=()=>o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"settings-page-header",children:[o.jsx("h2",{children:"Data"}),o.jsx("p",{children:"Local workspace storage and weather preferences"})]}),o.jsx("div",{className:"settings-block",children:o.jsxs("div",{className:"stat-grid",children:[o.jsxs("div",{className:"stat-card",children:[o.jsx("span",{children:w.grids}),o.jsx("label",{children:"Grids"})]}),o.jsxs("div",{className:"stat-card",children:[o.jsx("span",{children:w.cards}),o.jsx("label",{children:"Cards"})]}),o.jsxs("div",{className:"stat-card",children:[o.jsx("span",{children:w.websiteCards}),o.jsx("label",{children:"Website cards"})]}),o.jsxs("div",{className:"stat-card",children:[o.jsx("span",{children:w.aiCards}),o.jsx("label",{children:"AI cards"})]})]})}),o.jsx("div",{className:"settings-divider"}),o.jsx("div",{className:"settings-block",children:o.jsxs("div",{className:"field-stack",children:[o.jsx("label",{className:"stack-label",children:"Weather city override"}),o.jsx("p",{className:"stack-note",children:"City is auto-detected via GPS or IP. Override it here if needed."}),o.jsxs("div",{className:"stack-row",children:[o.jsx("input",{className:"pref-input",value:c,onChange:C=>u(C.target.value),onKeyDown:C=>{C.key==="Enter"&&r({cityOverride:c.trim()})},placeholder:"Berlin, Tokyo, New York..."}),o.jsx("button",{className:"pref-button",type:"button",onClick:()=>r({cityOverride:c.trim()}),children:c.trim()?"Set":"Clear"})]})]})})]}),N=()=>o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"settings-page-header",children:[o.jsx("h2",{children:"AI"}),o.jsx("p",{children:"Provider keys are stored locally and used only for your requests"})]}),o.jsxs("div",{className:"settings-block ai-block",children:[o.jsxs("div",{className:"field-stack",children:[o.jsx("label",{className:"stack-label",children:"Anthropic API Key"}),o.jsxs("div",{className:"secure-input-row",children:[o.jsx("input",{className:"pref-input",type:h?"text":"password",value:n.anthropicApiKey,onChange:C=>r({anthropicApiKey:C.target.value}),placeholder:"sk-ant-..."}),o.jsx("button",{className:"icon-button",type:"button",onClick:()=>g(C=>!C),children:o.jsx(Fs,{size:15})})]})]}),o.jsxs("div",{className:"field-stack",children:[o.jsx("label",{className:"stack-label",children:"OpenAI API Key"}),o.jsxs("div",{className:"secure-input-row",children:[o.jsx("input",{className:"pref-input",type:m?"text":"password",value:n.openaiApiKey,onChange:C=>r({openaiApiKey:C.target.value}),placeholder:"sk-..."}),o.jsx("button",{className:"icon-button",type:"button",onClick:()=>x(C=>!C),children:o.jsx(Fs,{size:15})})]})]}),o.jsxs("div",{className:"ai-status-line",children:[o.jsx("span",{className:`ai-dot ${n.anthropicApiKey?"on":""}`}),"Anthropic ",n.anthropicApiKey?"connected":"not configured",o.jsx("span",{className:`ai-dot ${n.openaiApiKey?"on":""}`}),"OpenAI ",n.openaiApiKey?"connected":"not configured"]})]})]}),v=(C,U)=>o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"settings-page-header",children:[o.jsx("h2",{children:C}),o.jsx("p",{children:U})]}),o.jsx("div",{className:"placeholder-panel",children:o.jsx("span",{children:"Coming soon"})})]}),O=()=>o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"settings-page-header",children:[o.jsx("h2",{children:"About"}),o.jsx("p",{children:"A futuristic canvas for your personal development"})]}),o.jsxs("div",{className:"about-shell",children:[o.jsx("div",{className:"about-mark",children:"◈"}),o.jsx("div",{className:"about-title",children:"SPACESUIT"}),o.jsxs("div",{className:"about-meta-row",children:[o.jsx("span",{children:"Version"}),o.jsx("span",{children:"v1.0.0"})]}),o.jsxs("div",{className:"about-meta-row",children:[o.jsx("span",{children:"Built with"}),o.jsx("span",{children:"Electron · React · TypeScript"})]}),o.jsxs("div",{className:"about-meta-row",children:[o.jsx("span",{children:"Storage"}),o.jsx("span",{children:"Local-only workspace"})]})]})]}),T=()=>{switch(a){case"general":return E();case"interface":return b();case"appearance":return I();case"data":return L();case"spacesuit-x":return v("Spacesuit X","Experimental and premium-facing features");case"ai":return N();case"security":return v("Security","Privacy, safety, and local protection settings");case"about":return O();default:return null}};return o.jsxs("div",{className:"settings-overlay",onClick:()=>t(!1),children:[o.jsxs("div",{className:"settings-shell",onClick:C=>C.stopPropagation(),children:[o.jsxs("div",{className:"settings-topbar",children:[o.jsx("div",{className:"settings-title",children:"Settings"}),o.jsx("button",{className:"settings-close",onClick:()=>t(!1),type:"button",children:o.jsx(ka,{size:18})})]}),o.jsxs("div",{className:"settings-layout",children:[o.jsxs("aside",{className:"settings-sidebar",children:[Wm.map(C=>o.jsxs("button",{className:`settings-nav-item ${a===C.id?"active":""}`,onClick:()=>s(C.id),type:"button",children:[o.jsx("span",{className:"settings-nav-icon",children:C.icon}),o.jsx("span",{children:C.label})]},C.id)),o.jsxs("div",{className:"settings-brand",children:[o.jsx("div",{className:"brand-mark",children:"◈"}),o.jsx("div",{className:"brand-wordmark",children:"SPACESUIT"}),o.jsx("div",{className:"brand-version",children:"v1.16.0"})]})]}),o.jsx("main",{className:"settings-content",children:T()})]})]}),o.jsx("style",{children:`
        .settings-overlay {
          position: fixed;
          inset: 0;
          z-index: 9998;
          background: rgba(0, 0, 0, 0.46);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }
        .settings-shell {
          width: min(980px, 100%);
          height: min(860px, calc(100vh - 48px));
          background: #262624;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          box-shadow: 0 30px 90px rgba(0,0,0,0.55);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .settings-topbar {
          height: 70px;
          padding: 0 18px 0 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.01);
          flex-shrink: 0;
        }
        .settings-title {
          font-size: 15px;
          font-weight: 700;
          color: #f4f2ed;
        }
        .settings-close {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          color: rgba(255,255,255,0.38);
          border-radius: 8px;
          transition: all 0.15s ease;
        }
        .settings-close:hover {
          background: rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.75);
        }
        .settings-layout {
          display: flex;
          min-height: 0;
          flex: 1;
        }
        .settings-sidebar {
          width: 172px;
          background: rgba(255,255,255,0.03);
          border-right: 1px solid rgba(255,255,255,0.08);
          padding: 14px 8px 14px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-height: 0;
        }
        .settings-nav-item {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          min-height: 36px;
          padding: 0 10px;
          border-radius: 8px;
          color: rgba(255,255,255,0.56);
          font-size: 12px;
          font-weight: 500;
          text-align: left;
          transition: all 0.16s ease;
          border: 1px solid transparent;
        }
        .settings-nav-item:hover {
          color: rgba(255,255,255,0.82);
          background: rgba(255,255,255,0.04);
        }
        .settings-nav-item.active {
          color: #f5f2e8;
          background: rgba(255,255,255,0.08);
          border-color: #f3af2f;
          box-shadow: inset 0 0 0 1px rgba(243,175,47,0.25);
        }
        .settings-nav-icon {
          display: flex;
          align-items: center;
          color: inherit;
        }
        .settings-brand {
          margin-top: auto;
          padding: 20px 8px 0;
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          gap: 10px;
          color: rgba(255,255,255,0.56);
        }
        .brand-mark {
          font-size: 36px;
          color: rgba(255,255,255,0.64);
          line-height: 1;
        }
        .brand-wordmark {
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: rgba(255,255,255,0.9);
        }
        .brand-version {
          font-size: 11px;
          color: rgba(255,255,255,0.3);
        }
        .settings-content {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          padding: 18px 24px 28px;
          color: #f2efe9;
        }
        .settings-page-header {
          margin-bottom: 18px;
        }
        .settings-page-header h2 {
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .settings-page-header p {
          color: rgba(255,255,255,0.24);
          font-size: 13px;
          line-height: 1.45;
        }
        .settings-group-title {
          margin-bottom: 10px;
          font-size: 14px;
          font-weight: 600;
          color: rgba(255,255,255,0.92);
        }
        .settings-block {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .pref-row {
          min-height: 58px;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px;
          background: rgba(255,255,255,0.02);
          padding: 0 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .pref-row.is-disabled {
          opacity: 0.5;
        }
        .pref-left {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }
        .pref-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.55);
          flex-shrink: 0;
        }
        .pref-label {
          font-size: 13px;
          color: rgba(255,255,255,0.9);
        }
        .pref-status {
          color: #3ee17a;
          font-size: 13px;
          margin-left: 8px;
        }
        .pref-select, .pref-input, .pref-button, .pref-outline-button, .pref-shortcut {
          font-family: inherit;
        }
        .pref-select {
          width: 164px;
          height: 36px;
          border-radius: 6px;
          border: 1px solid rgba(255,255,255,0.11);
          background: rgba(255,255,255,0.02);
          color: rgba(255,255,255,0.9);
          padding: 0 14px;
          outline: none;
        }
        .pref-slider-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 180px;
        }
        .pref-slider {
          width: 122px;
          accent-color: #d8d8d8;
        }
        .pref-value {
          width: 40px;
          font-size: 13px;
          color: rgba(255,255,255,0.55);
          text-align: right;
        }
        .pref-toggle {
          position: relative;
          width: 40px;
          height: 24px;
          border-radius: 999px;
          background: rgba(255,255,255,0.16);
          transition: all 0.18s ease;
        }
        .pref-toggle.on {
          background: rgba(255,255,255,0.85);
        }
        .pref-toggle.disabled {
          opacity: 0.5;
          cursor: default;
        }
        .pref-toggle-knob {
          position: absolute;
          top: 3px;
          left: 3px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #1c1c1c;
          transition: transform 0.18s ease;
        }
        .pref-toggle.on .pref-toggle-knob {
          transform: translateX(16px);
          background: #050505;
        }
        .pref-button, .pref-outline-button {
          height: 36px;
          border-radius: 6px;
          padding: 0 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.9);
          background: rgba(255,255,255,0.04);
        }
        .pref-button.muted {
          opacity: 0.55;
        }
        .pref-outline-button {
          width: fit-content;
        }
        .pref-shortcut {
          min-width: 48px;
          height: 32px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.13);
          color: rgba(255,255,255,0.76);
          background: rgba(255,255,255,0.04);
          font-size: 12px;
        }
        .settings-divider {
          height: 1px;
          background: rgba(255,255,255,0.08);
          margin: 22px 0;
        }
        .block-note, .settings-subsection p, .stack-note {
          color: rgba(255,255,255,0.24);
          font-size: 12px;
          line-height: 1.55;
        }
        .settings-subsection h3 {
          font-size: 14px;
          margin-bottom: 8px;
        }
        .theme-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 10px;
        }
        .theme-tile {
          position: relative;
          min-height: 112px;
          padding: 12px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
          color: rgba(255,255,255,0.82);
          text-align: left;
        }
        .theme-tile.active {
          border-color: rgba(255,255,255,0.78);
          background: rgba(255,255,255,0.06);
        }
        .theme-swatches {
          display: flex;
          gap: 4px;
          margin-bottom: 14px;
        }
        .theme-swatches span {
          width: 14px;
          height: 22px;
          border-radius: 2px;
          display: block;
        }
        .theme-name {
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 8px;
        }
        .theme-badge {
          width: fit-content;
          padding: 3px 8px;
          border-radius: 6px;
          background: rgba(255,255,255,0.86);
          color: #202020;
          font-size: 10px;
          font-weight: 700;
        }
        .theme-selected {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.92);
          color: #111;
        }
        .stat-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
        }
        .stat-card {
          min-height: 86px;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px;
          background: rgba(255,255,255,0.02);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: 14px;
        }
        .stat-card span {
          font-size: 24px;
          font-weight: 700;
          color: rgba(255,255,255,0.94);
        }
        .stat-card label {
          margin-top: 6px;
          font-size: 12px;
          color: rgba(255,255,255,0.4);
        }
        .field-stack {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .stack-label {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255,255,255,0.82);
        }
        .stack-row, .secure-input-row {
          display: flex;
          gap: 10px;
          align-items: center;
        }
        .pref-input {
          flex: 1;
          height: 38px;
          border-radius: 7px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.94);
          padding: 0 12px;
          outline: none;
        }
        .icon-button {
          width: 38px;
          height: 38px;
          border-radius: 7px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.75);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .ai-block {
          gap: 16px;
        }
        .ai-status-line {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          color: rgba(255,255,255,0.48);
          font-size: 12px;
        }
        .ai-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: rgba(255,255,255,0.26);
          margin-left: 6px;
        }
        .ai-dot.on {
          background: #3ee17a;
          box-shadow: 0 0 8px rgba(62,225,122,0.65);
        }
        .placeholder-panel, .about-shell {
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          background: rgba(255,255,255,0.02);
          min-height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.42);
        }
        .about-shell {
          flex-direction: column;
          gap: 10px;
          align-items: stretch;
          padding: 22px;
          justify-content: flex-start;
        }
        .about-mark {
          font-size: 44px;
          color: rgba(255,255,255,0.86);
          line-height: 1;
        }
        .about-title {
          font-size: 20px;
          font-weight: 800;
          letter-spacing: 0.08em;
        }
        .about-meta-row {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-top: 1px solid rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.82);
          font-size: 13px;
        }
        .about-meta-row span:first-child {
          color: rgba(255,255,255,0.36);
        }
        @media (max-width: 820px) {
          .settings-shell {
            height: calc(100vh - 24px);
          }
          .settings-layout {
            flex-direction: column;
          }
          .settings-sidebar {
            width: 100%;
            border-right: none;
            border-bottom: 1px solid rgba(255,255,255,0.08);
            overflow-x: auto;
            display: grid;
            grid-template-columns: repeat(4, minmax(140px, 1fr));
          }
          .settings-brand {
            display: none;
          }
          .stat-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `})]})}function Ym(){const{settings:e}=he(),t=he(n=>n.grids.find(r=>r.id===n.settings.activeGridId));return o.jsxs("div",{className:"titlebar",children:[o.jsx("div",{className:"titlebar-drag"}),o.jsxs("div",{className:"titlebar-center",children:[o.jsx("span",{className:"titlebar-emoji",children:t==null?void 0:t.emoji}),o.jsx("span",{className:"titlebar-name",children:t==null?void 0:t.name})]}),o.jsx("style",{children:`
        .titlebar {
          height: var(--titlebar-height);
          background: color-mix(in srgb, var(--bg2) 84%, transparent);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          position: relative;
          flex-shrink: 0;
          -webkit-app-region: drag;
          z-index: 100;
        }
        .titlebar-drag {
          flex: 1;
          height: 100%;
        }
        .titlebar-center {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 8px;
          pointer-events: none;
        }
        .titlebar-emoji {
          font-size: 16px;
        }
        .titlebar-name {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 13px;
          letter-spacing: 0.02em;
          color: var(--text);
        }
      `})]})}function Km(){const{loadFromDisk:e,settings:t,setActiveGrid:n}=he(),r=S.useRef("");return S.useEffect(()=>{e()},[]),S.useEffect(()=>{document.documentElement.setAttribute("data-theme",t.theme)},[t.theme]),S.useEffect(()=>{const i=typeof t.gridOpacity=="number"?t.gridOpacity:.5;document.documentElement.style.setProperty("--grid-opacity",`${i}`)},[t.gridOpacity]),S.useEffect(()=>{const i={syne:"'Syne', sans-serif","dm-sans":"'DM Sans', sans-serif","space-grotesk":"'Space Grotesk', sans-serif"};document.documentElement.style.setProperty("--font-display",i[t.interfaceFont||"dm-sans"]||"'DM Sans', sans-serif")},[t.interfaceFont]),S.useEffect(()=>{if(!t.timeBasedGrids)return;const i=()=>{const a=_i();a!==r.current&&(r.current=a,n(a))};i();const l=setInterval(i,6e4);return()=>clearInterval(l)},[t.timeBasedGrids]),S.useEffect(()=>{const i=he.getState().grids.find(a=>a.id===t.activeGridId);if(!i)return;const l=window.electronAPI;l!=null&&l.db&&l.db.logGridVisit({grid_id:i.id,grid_name:i.name})},[t.activeGridId]),o.jsxs("div",{style:{display:"flex",flexDirection:"column",height:"100vh",width:"100vw",overflow:"hidden"},children:[o.jsx(Ym,{}),o.jsxs("div",{style:{display:"flex",flex:1,overflow:"hidden"},children:[o.jsx(um,{}),o.jsx(Bm,{})]}),o.jsx(Hm,{}),o.jsx(Gm,{})]})}El.createRoot(document.getElementById("root")).render(o.jsx(Mo.StrictMode,{children:o.jsx(Km,{})}));
