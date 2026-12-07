function nt(c){return c&&c.__esModule&&Object.prototype.hasOwnProperty.call(c,"default")?c.default:c}var I={exports:{}},n={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G;function ot(){if(G)return n;G=1;var c=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),y=Symbol.for("react.fragment"),_=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),x=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),N=Symbol.for("react.suspense"),C=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),S=Symbol.for("react.activity"),g=Symbol.iterator;function j(t){return t===null||typeof t!="object"?null:(t=g&&t[g]||t["@@iterator"],typeof t=="function"?t:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},A=Object.assign,M={};function E(t,e,r){this.props=t,this.context=e,this.refs=M,this.updater=r||T}E.prototype.isReactComponent={},E.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")},E.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function U(){}U.prototype=E.prototype;function H(t,e,r){this.props=t,this.context=e,this.refs=M,this.updater=r||T}var O=H.prototype=new U;O.constructor=H,A(O,E.prototype),O.isPureReactComponent=!0;var z=Array.isArray;function P(){}var i={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function b(t,e,r){var o=r.ref;return{$$typeof:c,type:t,key:e,ref:o!==void 0?o:null,props:r}}function X(t,e){return b(t.type,e,t.props)}function L(t){return typeof t=="object"&&t!==null&&t.$$typeof===c}function Q(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(r){return e[r]})}var W=/\/+/g;function q(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Q(""+t.key):e.toString(36)}function J(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(P,P):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function m(t,e,r,o,u){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"bigint":case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case c:case f:a=!0;break;case R:return a=t._init,m(a(t._payload),e,r,o,u)}}if(a)return u=u(t),a=o===""?"."+q(t,0):o,z(u)?(r="",a!=null&&(r=a.replace(W,"$&/")+"/"),m(u,e,r,"",function(et){return et})):u!=null&&(L(u)&&(u=X(u,r+(u.key==null||t&&t.key===u.key?"":(""+u.key).replace(W,"$&/")+"/")+a)),e.push(u)),1;a=0;var d=o===""?".":o+":";if(z(t))for(var l=0;l<t.length;l++)o=t[l],s=d+q(o,l),a+=m(o,e,r,s,u);else if(l=j(t),typeof l=="function")for(t=l.call(t),l=0;!(o=t.next()).done;)o=o.value,s=d+q(o,l++),a+=m(o,e,r,s,u);else if(s==="object"){if(typeof t.then=="function")return m(J(t),e,r,o,u);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return a}function $(t,e,r){if(t==null)return t;var o=[],u=0;return m(t,o,"","",function(s){return e.call(r,s,u++)}),o}function F(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(r){(t._status===0||t._status===-1)&&(t._status=1,t._result=r)},function(r){(t._status===0||t._status===-1)&&(t._status=2,t._result=r)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var B=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},tt={map:$,forEach:function(t,e,r){$(t,function(){e.apply(this,arguments)},r)},count:function(t){var e=0;return $(t,function(){e++}),e},toArray:function(t){return $(t,function(e){return e})||[]},only:function(t){if(!L(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};return n.Activity=S,n.Children=tt,n.Component=E,n.Fragment=y,n.Profiler=k,n.PureComponent=H,n.StrictMode=_,n.Suspense=N,n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,n.__COMPILER_RUNTIME={__proto__:null,c:function(t){return i.H.useMemoCache(t)}},n.cache=function(t){return function(){return t.apply(null,arguments)}},n.cacheSignal=function(){return null},n.cloneElement=function(t,e,r){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var o=A({},t.props),u=t.key;if(e!=null)for(s in e.key!==void 0&&(u=""+e.key),e)!D.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(o[s]=e[s]);var s=arguments.length-2;if(s===1)o.children=r;else if(1<s){for(var a=Array(s),d=0;d<s;d++)a[d]=arguments[d+2];o.children=a}return b(t.type,u,o)},n.createContext=function(t){return t={$$typeof:x,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:h,_context:t},t},n.createElement=function(t,e,r){var o,u={},s=null;if(e!=null)for(o in e.key!==void 0&&(s=""+e.key),e)D.call(e,o)&&o!=="key"&&o!=="__self"&&o!=="__source"&&(u[o]=e[o]);var a=arguments.length-2;if(a===1)u.children=r;else if(1<a){for(var d=Array(a),l=0;l<a;l++)d[l]=arguments[l+2];u.children=d}if(t&&t.defaultProps)for(o in a=t.defaultProps,a)u[o]===void 0&&(u[o]=a[o]);return b(t,s,u)},n.createRef=function(){return{current:null}},n.forwardRef=function(t){return{$$typeof:w,render:t}},n.isValidElement=L,n.lazy=function(t){return{$$typeof:R,_payload:{_status:-1,_result:t},_init:F}},n.memo=function(t,e){return{$$typeof:C,type:t,compare:e===void 0?null:e}},n.startTransition=function(t){var e=i.T,r={};i.T=r;try{var o=t(),u=i.S;u!==null&&u(r,o),typeof o=="object"&&o!==null&&typeof o.then=="function"&&o.then(P,B)}catch(s){B(s)}finally{e!==null&&r.types!==null&&(e.types=r.types),i.T=e}},n.unstable_useCacheRefresh=function(){return i.H.useCacheRefresh()},n.use=function(t){return i.H.use(t)},n.useActionState=function(t,e,r){return i.H.useActionState(t,e,r)},n.useCallback=function(t,e){return i.H.useCallback(t,e)},n.useContext=function(t){return i.H.useContext(t)},n.useDebugValue=function(){},n.useDeferredValue=function(t,e){return i.H.useDeferredValue(t,e)},n.useEffect=function(t,e){return i.H.useEffect(t,e)},n.useEffectEvent=function(t){return i.H.useEffectEvent(t)},n.useId=function(){return i.H.useId()},n.useImperativeHandle=function(t,e,r){return i.H.useImperativeHandle(t,e,r)},n.useInsertionEffect=function(t,e){return i.H.useInsertionEffect(t,e)},n.useLayoutEffect=function(t,e){return i.H.useLayoutEffect(t,e)},n.useMemo=function(t,e){return i.H.useMemo(t,e)},n.useOptimistic=function(t,e){return i.H.useOptimistic(t,e)},n.useReducer=function(t,e,r){return i.H.useReducer(t,e,r)},n.useRef=function(t){return i.H.useRef(t)},n.useState=function(t){return i.H.useState(t)},n.useSyncExternalStore=function(t,e,r){return i.H.useSyncExternalStore(t,e,r)},n.useTransition=function(){return i.H.useTransition()},n.version="19.2.8",n}var K;function rt(){return K||(K=1,I.exports=ot()),I.exports}var v=rt();const xt=nt(v);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z=(...c)=>c.filter((f,y,_)=>!!f&&f.trim()!==""&&_.indexOf(f)===y).join(" ").trim();/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ut=c=>c.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st=c=>c.replace(/^([A-Z])|[\s-_]+(\w)/g,(f,y,_)=>_?_.toUpperCase():y.toLowerCase());/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=c=>{const f=st(c);return f.charAt(0).toUpperCase()+f.slice(1)};/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Y={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct=c=>{for(const f in c)if(f.startsWith("aria-")||f==="role"||f==="title")return!0;return!1},it=v.createContext({}),at=()=>v.useContext(it),ft=v.forwardRef(({color:c,size:f,strokeWidth:y,absoluteStrokeWidth:_,className:k="",children:h,iconNode:x,...w},N)=>{const{size:C=24,strokeWidth:R=2,absoluteStrokeWidth:S=!1,color:g="currentColor",className:j=""}=at()??{},T=_??S?Number(y??R)*24/Number(f??C):y??R;return v.createElement("svg",{ref:N,...Y,width:f??C??Y.width,height:f??C??Y.height,stroke:c??g,strokeWidth:T,className:Z("lucide",j,k),...!h&&!ct(w)&&{"aria-hidden":"true"},...w},[...x.map(([A,M])=>v.createElement(A,M)),...Array.isArray(h)?h:[h]])});/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=(c,f)=>{const y=v.forwardRef(({className:_,...k},h)=>v.createElement(ft,{ref:h,iconNode:f,className:Z(`lucide-${ut(V(c))}`,`lucide-${c}`,_),...k}));return y.displayName=V(c),y};/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]],Nt=p("arrow-down-right",pt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],St=p("arrow-right",lt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yt=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],jt=p("arrow-up-right",yt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],Ht=p("arrow-up",_t);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt=[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]],Ot=p("book-open",dt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ht=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]],Pt=p("briefcase",ht);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],bt=p("check",vt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Et=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Lt=p("chevron-down",Et);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],qt=p("chevron-up",mt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kt=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],It=p("copy",kt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Yt=p("external-link",Ct);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],Ut=p("file-text",Rt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wt=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],zt=p("graduation-cap",wt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Dt=p("map-pin",gt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tt=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],Wt=p("menu",Tt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const At=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],Bt=p("rotate-cw",At);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mt=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],Gt=p("terminal",Mt);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Kt=p("x",$t);export{jt as A,Pt as B,qt as C,Yt as E,Ut as F,zt as G,Wt as M,Bt as R,Gt as T,Kt as X,v as a,Dt as b,Nt as c,Ot as d,Lt as e,St as f,nt as g,bt as h,It as i,Ht as j,xt as k,rt as r};
