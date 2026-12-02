(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var _h={exports:{}},ml={};var pv;function jM(){if(pv)return ml;pv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return ml.Fragment=e,ml.jsx=i,ml.jsxs=i,ml}var mv;function JM(){return mv||(mv=1,_h.exports=jM()),_h.exports}var W=JM(),vh={exports:{}},ge={};var gv;function $M(){if(gv)return ge;gv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),E=Symbol.iterator;function R(C){return C===null||typeof C!="object"?null:(C=E&&C[E]||C["@@iterator"],typeof C=="function"?C:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,M={};function D(C,j,yt){this.props=C,this.context=j,this.refs=M,this.updater=yt||N}D.prototype.isReactComponent={},D.prototype.setState=function(C,j){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,j,"setState")},D.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function z(){}z.prototype=D.prototype;function L(C,j,yt){this.props=C,this.context=j,this.refs=M,this.updater=yt||N}var O=L.prototype=new z;O.constructor=L,x(O,D.prototype),O.isPureReactComponent=!0;var I=Array.isArray;function y(){}var w={H:null,A:null,T:null,S:null},$=Object.prototype.hasOwnProperty;function H(C,j,yt){var ot=yt.ref;return{$$typeof:o,type:C,key:j,ref:ot!==void 0?ot:null,props:yt}}function q(C,j){return H(C.type,j,C.props)}function J(C){return typeof C=="object"&&C!==null&&C.$$typeof===o}function ft(C){var j={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(yt){return j[yt]})}var X=/\/+/g;function st(C,j){return typeof C=="object"&&C!==null&&C.key!=null?ft(""+C.key):j.toString(36)}function Y(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(y,y):(C.status="pending",C.then(function(j){C.status==="pending"&&(C.status="fulfilled",C.value=j)},function(j){C.status==="pending"&&(C.status="rejected",C.reason=j)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function k(C,j,yt,ot,mt){var Rt=typeof C;(Rt==="undefined"||Rt==="boolean")&&(C=null);var Qt=!1;if(C===null)Qt=!0;else switch(Rt){case"bigint":case"string":case"number":Qt=!0;break;case"object":switch(C.$$typeof){case o:case e:Qt=!0;break;case S:return Qt=C._init,k(Qt(C._payload),j,yt,ot,mt)}}if(Qt)return mt=mt(C),Qt=ot===""?"."+st(C,0):ot,I(mt)?(yt="",Qt!=null&&(yt=Qt.replace(X,"$&/")+"/"),k(mt,j,yt,"",function(xe){return xe})):mt!=null&&(J(mt)&&(mt=q(mt,yt+(mt.key==null||C&&C.key===mt.key?"":(""+mt.key).replace(X,"$&/")+"/")+Qt)),j.push(mt)),1;Qt=0;var bt=ot===""?".":ot+":";if(I(C))for(var Vt=0;Vt<C.length;Vt++)ot=C[Vt],Rt=bt+st(ot,Vt),Qt+=k(ot,j,yt,Rt,mt);else if(Vt=R(C),typeof Vt=="function")for(C=Vt.call(C),Vt=0;!(ot=C.next()).done;)ot=ot.value,Rt=bt+st(ot,Vt++),Qt+=k(ot,j,yt,Rt,mt);else if(Rt==="object"){if(typeof C.then=="function")return k(Y(C),j,yt,ot,mt);throw j=String(C),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return Qt}function ut(C,j,yt){if(C==null)return C;var ot=[],mt=0;return k(C,ot,"","",function(Rt){return j.call(yt,Rt,mt++)}),ot}function tt(C){if(C._status===-1){var j=C._result,yt=j();yt.then(function(ot){(C._status===0||C._status===-1)&&(C._status=1,C._result=ot,yt.status===void 0&&(yt.status="fulfilled",yt.value=ot))},function(ot){(C._status===0||C._status===-1)&&(C._status=2,C._result=ot,yt.status===void 0&&(yt.status="rejected",yt.reason=ot))}),C._status===-1&&(C._status=0,C._result=yt)}if(C._status===1)return C._result.default;throw C._result}var ct=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function At(C){var j=w.T,yt={};yt.types=j!==null?j.types:null,w.T=yt;try{var ot=C(),mt=w.S;mt!==null&&mt(yt,ot),typeof ot=="object"&&ot!==null&&typeof ot.then=="function"&&ot.then(y,ct)}catch(Rt){ct(Rt)}finally{j!==null&&yt.types!==null&&(j.types=yt.types),w.T=j}}function Wt(C){var j=w.T;if(j!==null){var yt=j.types;yt===null?j.types=[C]:yt.indexOf(C)===-1&&yt.push(C)}else At(Wt.bind(null,C))}var se={map:ut,forEach:function(C,j,yt){ut(C,function(){j.apply(this,arguments)},yt)},count:function(C){var j=0;return ut(C,function(){j++}),j},toArray:function(C){return ut(C,function(j){return j})||[]},only:function(C){if(!J(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return ge.Activity=_,ge.Children=se,ge.Component=D,ge.Fragment=i,ge.Profiler=u,ge.PureComponent=L,ge.StrictMode=s,ge.Suspense=g,ge.ViewTransition=v,ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,ge.__COMPILER_RUNTIME={__proto__:null,c:function(C){return w.H.useMemoCache(C)}},ge.addTransitionType=Wt,ge.cache=function(C){return function(){return C.apply(null,arguments)}},ge.cacheSignal=function(){return null},ge.cloneElement=function(C,j,yt){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var ot=x({},C.props),mt=C.key;if(j!=null)for(Rt in j.key!==void 0&&(mt=""+j.key),j)!$.call(j,Rt)||Rt==="key"||Rt==="__self"||Rt==="__source"||Rt==="ref"&&j.ref===void 0||(ot[Rt]=j[Rt]);var Rt=arguments.length-2;if(Rt===1)ot.children=yt;else if(1<Rt){for(var Qt=Array(Rt),bt=0;bt<Rt;bt++)Qt[bt]=arguments[bt+2];ot.children=Qt}return H(C.type,mt,ot)},ge.createContext=function(C){return C={$$typeof:d,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},ge.createElement=function(C,j,yt){var ot,mt={},Rt=null;if(j!=null)for(ot in j.key!==void 0&&(Rt=""+j.key),j)$.call(j,ot)&&ot!=="key"&&ot!=="__self"&&ot!=="__source"&&(mt[ot]=j[ot]);var Qt=arguments.length-2;if(Qt===1)mt.children=yt;else if(1<Qt){for(var bt=Array(Qt),Vt=0;Vt<Qt;Vt++)bt[Vt]=arguments[Vt+2];mt.children=bt}if(C&&C.defaultProps)for(ot in Qt=C.defaultProps,Qt)mt[ot]===void 0&&(mt[ot]=Qt[ot]);return H(C,Rt,mt)},ge.createRef=function(){return{current:null}},ge.forwardRef=function(C){return{$$typeof:h,render:C}},ge.isValidElement=J,ge.lazy=function(C){return{$$typeof:S,_payload:{_status:-1,_result:C},_init:tt}},ge.memo=function(C,j){return{$$typeof:m,type:C,compare:j===void 0?null:j}},ge.startTransition=At,ge.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},ge.use=function(C){return w.H.use(C)},ge.useActionState=function(C,j,yt){return w.H.useActionState(C,j,yt)},ge.useCallback=function(C,j){return w.H.useCallback(C,j)},ge.useContext=function(C){return w.H.useContext(C)},ge.useDebugValue=function(){},ge.useDeferredValue=function(C,j){return w.H.useDeferredValue(C,j)},ge.useEffect=function(C,j){return w.H.useEffect(C,j)},ge.useEffectEvent=function(C){return w.H.useEffectEvent(C)},ge.useId=function(){return w.H.useId()},ge.useImperativeHandle=function(C,j,yt){return w.H.useImperativeHandle(C,j,yt)},ge.useInsertionEffect=function(C,j){return w.H.useInsertionEffect(C,j)},ge.useLayoutEffect=function(C,j){return w.H.useLayoutEffect(C,j)},ge.useMemo=function(C,j){return w.H.useMemo(C,j)},ge.useOptimistic=function(C,j){return w.H.useOptimistic(C,j)},ge.useReducer=function(C,j,yt){return w.H.useReducer(C,j,yt)},ge.useRef=function(C){return w.H.useRef(C)},ge.useState=function(C){return w.H.useState(C)},ge.useSyncExternalStore=function(C,j,yt){return w.H.useSyncExternalStore(C,j,yt)},ge.useTransition=function(){return w.H.useTransition()},ge.version="19.3.1",ge}var _v;function Wp(){return _v||(_v=1,vh.exports=$M()),vh.exports}var fe=Wp(),Sh={exports:{}},gl={},xh={exports:{}},yh={};var vv;function tE(){return vv||(vv=1,(function(o){function e(Y,k){var ut=Y.length;Y.push(k);t:for(;0<ut;){var tt=ut-1>>>1,ct=Y[tt];if(0<u(ct,k))Y[tt]=k,Y[ut]=ct,ut=tt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var k=Y[0],ut=Y.pop();if(ut!==k){Y[0]=ut;t:for(var tt=0,ct=Y.length,At=ct>>>1;tt<At;){var Wt=2*(tt+1)-1,se=Y[Wt],C=Wt+1,j=Y[C];if(0>u(se,ut))C<ct&&0>u(j,se)?(Y[tt]=j,Y[C]=ut,tt=C):(Y[tt]=se,Y[Wt]=ut,tt=Wt);else if(C<ct&&0>u(j,ut))Y[tt]=j,Y[C]=ut,tt=C;else break t}}return k}function u(Y,k){var ut=Y.sortIndex-k.sortIndex;return ut!==0?ut:Y.id-k.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],m=[],S=1,_=null,v=3,E=!1,R=!1,N=!1,x=!1,M=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function L(Y){for(var k=i(m);k!==null;){if(k.callback===null)s(m);else if(k.startTime<=Y)s(m),k.sortIndex=k.expirationTime,e(g,k);else break;k=i(m)}}function O(Y){if(N=!1,L(Y),!R)if(i(g)!==null)R=!0,I||(I=!0,J());else{var k=i(m);k!==null&&st(O,k.startTime-Y)}}var I=!1,y=-1,w=5,$=-1;function H(){return x?!0:!(o.unstable_now()-$<w)}function q(){if(x=!1,I){var Y=o.unstable_now();$=Y;var k=!0;try{t:{R=!1,N&&(N=!1,D(y),y=-1),E=!0;var ut=v;try{e:{for(L(Y),_=i(g);_!==null&&!(_.expirationTime>Y&&H());){var tt=_.callback;if(typeof tt=="function"){_.callback=null,v=_.priorityLevel;var ct=tt(_.expirationTime<=Y);if(Y=o.unstable_now(),typeof ct=="function"){_.callback=ct,L(Y),k=!0;break e}_===i(g)&&s(g),L(Y)}else s(g);_=i(g)}if(_!==null)k=!0;else{var At=i(m);At!==null&&st(O,At.startTime-Y),k=!1}}break t}finally{_=null,v=ut,E=!1}k=void 0}}finally{k?J():I=!1}}}var J;if(typeof z=="function")J=function(){z(q)};else if(typeof MessageChannel<"u"){var ft=new MessageChannel,X=ft.port2;ft.port1.onmessage=q,J=function(){X.postMessage(null)}}else J=function(){M(q,0)};function st(Y,k){y=M(function(){Y(o.unstable_now())},k)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(Y){switch(v){case 1:case 2:case 3:var k=3;break;default:k=v}var ut=v;v=k;try{return Y()}finally{v=ut}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(Y,k){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var ut=v;v=Y;try{return k()}finally{v=ut}},o.unstable_scheduleCallback=function(Y,k,ut){var tt=o.unstable_now();switch(typeof ut=="object"&&ut!==null?(ut=ut.delay,ut=typeof ut=="number"&&0<ut?tt+ut:tt):ut=tt,Y){case 1:var ct=-1;break;case 2:ct=250;break;case 5:ct=1073741823;break;case 4:ct=1e4;break;default:ct=5e3}return ct=ut+ct,Y={id:S++,callback:k,priorityLevel:Y,startTime:ut,expirationTime:ct,sortIndex:-1},ut>tt?(Y.sortIndex=ut,e(m,Y),i(g)===null&&Y===i(m)&&(N?(D(y),y=-1):N=!0,st(O,ut-tt))):(Y.sortIndex=ct,e(g,Y),R||E||(R=!0,I||(I=!0,J()))),Y},o.unstable_shouldYield=H,o.unstable_wrapCallback=function(Y){var k=v;return function(){var ut=v;v=k;try{return Y.apply(this,arguments)}finally{v=ut}}}})(yh)),yh}var Sv;function eE(){return Sv||(Sv=1,xh.exports=tE()),xh.exports}var Mh={exports:{}},zn={};var xv;function nE(){if(xv)return zn;xv=1;var o=Wp();function e(S){var _="https://react.dev/errors/"+S;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+S+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(S,_,v){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:E==null?null:E===d?d:""+E,children:S,containerInfo:_,implementation:v}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(S,_){if(S==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,zn.browser=function(S){return{$$typeof:f,_reason:S}},zn.createPortal=function(S,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(S,_,null,v)},zn.flushSync=function(S){var _=g.T,v=s.p;try{if(g.T=null,s.p=2,S)return S()}finally{g.T=_,s.p=v,s.d.f()}},zn.preconnect=function(S,_){typeof S=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(S,_))},zn.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},zn.preinit=function(S,_){if(typeof S=="string"&&_&&typeof _.as=="string"){var v=_.as,E=m(v,_.crossOrigin),R=typeof _.integrity=="string"?_.integrity:void 0,N=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?s.d.S(S,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:E,integrity:R,fetchPriority:N}):v==="script"&&s.d.X(S,{crossOrigin:E,integrity:R,fetchPriority:N,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},zn.preinitModule=function(S,_){if(typeof S=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=m(_.as,_.crossOrigin);s.d.M(S,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(S)},zn.preload=function(S,_){if(typeof S=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,E=m(v,_.crossOrigin);s.d.L(S,v,{crossOrigin:E,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},zn.preloadModule=function(S,_){if(typeof S=="string")if(_){var v=m(_.as,_.crossOrigin);s.d.m(S,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(S)},zn.requestFormReset=function(S){s.d.r(S)},zn.unstable_batchedUpdates=function(S,_){return S(_)},zn.useFormState=function(S,_,v){return g.H.useFormState(S,_,v)},zn.useFormStatus=function(){return g.H.useHostTransitionStatus()},zn.version="19.3.1",zn}var yv;function iE(){if(yv)return Mh.exports;yv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Mh.exports=nE(),Mh.exports}var Mv;function aE(){if(Mv)return gl;Mv=1;var o=eE(),e=Wp(),i=iE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){a=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return g(l),t;if(c===r)return g(l),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=l,r=c;else{for(var p=!1,b=l.child;b;){if(b===a){p=!0,a=l,r=c;break}if(b===r){p=!0,r=l,a=c;break}b=b.sibling}if(!p){for(b=c.child;b;){if(b===a){p=!0,a=c,r=l;break}if(b===r){p=!0,r=c,a=l;break}b=b.sibling}if(!p)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function S(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=S(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,r,l,c))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function R(t){var n=[null,null],a=v(t);return a===null||N(n,t,a.child,{foundSelf:!1}),n}function N(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&N(t,n,a.child,r))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,D=null;function z(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function L(t,n,a){return t===a?(D=t,!1):t===n?(D!==null&&(M=t),!0):!1}function O(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,n,a){for(var r=0,l=t;l;l=a(l))r++;l=0;for(var c=n;c;c=a(c))l++;for(;0<r-l;)t=a(t),r--;for(;0<l-r;)n=a(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var y=Object.assign,w=Symbol.for("react.element"),$=Symbol.for("react.transitional.element"),H=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),ft=Symbol.for("react.profiler"),X=Symbol.for("react.consumer"),st=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),ut=Symbol.for("react.suspense_list"),tt=Symbol.for("react.memo"),ct=Symbol.for("react.lazy"),At=Symbol.for("react.activity"),Wt=Symbol.for("react.legacy_hidden"),se=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),yt=Symbol.iterator;function ot(t){return t===null||typeof t!="object"?null:(t=yt&&t[yt]||t["@@iterator"],typeof t=="function"?t:null)}var mt=Symbol.for("react.client.reference");function Rt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case q:return"Fragment";case ft:return"Profiler";case J:return"StrictMode";case k:return"Suspense";case ut:return"SuspenseList";case At:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case H:return"Portal";case st:return t.displayName||"Context";case X:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case tt:return n=t.displayName||null,n!==null?n:Rt(t.type)||"Memo";case ct:n=t._payload,t=t._init;try{return Rt(t(n))}catch{}}return null}var Qt=Array.isArray,bt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Vt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xe={pending:!1,data:null,method:null,action:null},ve=[],$e=-1;function Be(t){return{current:t}}function Le(t){0>$e||(t.current=ve[$e],ve[$e]=null,$e--)}function ue(t,n){$e++,ve[$e]=t.current,t.current=n}var sn=Be(null),_t=Be(null),xt=Be(null),Kt=Be(null);function te(t,n){switch(ue(xt,n),ue(_t,t),ue(sn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?E_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=E_(n),t=T_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Le(sn),ue(sn,t)}function P(){Le(sn),Le(_t),Le(xt)}function ie(t){var n=t.memoizedState;n!==null&&(Ks._currentValue=n.memoizedState,ue(Kt,t)),n=sn.current;var a=T_(n,t.type);n!==a&&(ue(_t,t),ue(sn,a))}function ce(t){_t.current===t&&(Le(sn),Le(_t)),Kt.current===t&&(Le(Kt),Ks._currentValue=xe)}var Lt,wt;function me(t){if(Lt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Lt=n&&n[1]||"",wt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Lt+t+wt}var Ut=!1;function Yt(t,n){if(!t||Ut)return"";Ut=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Et=function(){throw Error()};if(Object.defineProperty(Et.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Et,[])}catch(Xt){var Z=Xt}Reflect.construct(t,[],Et)}else{try{Et.call()}catch(Xt){Z=Xt}Et=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Et=!0,new t}finally{Et&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(Xt){Z=Xt}(Et=t())&&typeof Et.catch=="function"&&Et.catch(function(){})}}catch(Xt){if(Xt&&Z&&typeof Xt.stack=="string")return[Xt.stack,Z.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),p=c[0],b=c[1];if(p&&b){var F=p.split(`
`),Q=b.split(`
`);for(l=r=0;r<F.length&&!F[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Q.length&&!Q[l].includes("DetermineComponentFrameRoot");)l++;if(r===F.length||l===Q.length)for(r=F.length-1,l=Q.length-1;1<=r&&0<=l&&F[r]!==Q[l];)l--;for(;1<=r&&0<=l;r--,l--)if(F[r]!==Q[l]){if(r!==1||l!==1)do if(r--,l--,0>l||F[r]!==Q[l]){var lt=`
`+F[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=l);break}}}finally{Ut=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?me(a):""}function U(t,n){switch(t.tag){case 26:case 27:case 5:return me(t.type);case 16:return me("Lazy");case 13:return t.child!==n&&n!==null?me("Suspense Fallback"):me("Suspense");case 19:return me("SuspenseList");case 0:case 15:return Yt(t.type,!1);case 11:return Yt(t.type.render,!1);case 1:return Yt(t.type,!0);case 31:return me("Activity");case 30:return me("ViewTransition");default:return""}}function T(t){try{var n="",a=null;do n+=U(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var nt=Object.prototype.hasOwnProperty,Nt=o.unstable_scheduleCallback,Tt=o.unstable_cancelCallback,It=o.unstable_shouldYield,Ht=o.unstable_requestPaint,pt=o.unstable_now,St=o.unstable_getCurrentPriorityLevel,Ft=o.unstable_ImmediatePriority,B=o.unstable_UserBlockingPriority,vt=o.unstable_NormalPriority,gt=o.unstable_LowPriority,zt=o.unstable_IdlePriority,Dt=o.log,Bt=o.unstable_setDisableYieldValue,re=null,le=null;function Ct(t){if(typeof Dt=="function"&&Bt(t),le&&typeof le.setStrictMode=="function")try{le.setStrictMode(re,t)}catch{}}var Jt=Math.clz32?Math.clz32:Ve,ye=Math.log,qt=Math.LN2;function Ve(t){return t>>>=0,t===0?32:31-(ye(t)/qt|0)|0}var on=256,ui=262144,wr=4194304;function Pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ls(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,p=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~c,r!==0?l=Pi(r):(p&=b,p!==0?l=Pi(p):a||(a=b&~t,a!==0&&(l=Pi(a))))):(b=r&~c,b!==0?l=Pi(b):p!==0?l=Pi(p):a||(a=r&~t,a!==0&&(l=Pi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Va(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Mo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Jt(a),l=1<<r;n|=t[r],a&=~l}return n}function ga(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function us(){var t=wr;return wr<<=1,(wr&62914560)===0&&(wr=4194304),t}function cs(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ka(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function fs(t,n,a,r,l,c){var p=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,F=t.expirationTimes,Q=t.hiddenUpdates;for(a=p&~a;0<a;){var lt=31-Jt(a),Et=1<<lt;b[lt]=0,F[lt]=-1;var Z=Q[lt];if(Z!==null)for(Q[lt]=null,lt=0;lt<Z.length;lt++){var rt=Z[lt];rt!==null&&(rt.lane&=-536870913)}a&=~Et}r!==0&&Eo(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(p&~n))}function Eo(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Jt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function To(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Jt(a),l=1<<r;l&n|t[r]&n&&(t[r]|=n),a&=~l}}function Xa(t,n){var a=n&-n;return a=(a&42)!==0?1:bo(a),(a&(t.suspendedLanes|n))!==0?0:a}function bo(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ds(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ao(){var t=Vt.p;return t!==0?t:(t=window.event,t===void 0?32:ov(t.type))}function Pl(t,n){var a=Vt.p;try{return Vt.p=t,n()}finally{Vt.p=a}}var Ii=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Ii,Un="__reactProps$"+Ii,A="__reactContainer$"+Ii,G="__reactEvents$"+Ii,dt="__reactListeners$"+Ii,it="__reactHandles$"+Ii,at="__reactResources$"+Ii,Ot="__reactMarker$"+Ii,jt="__reactLoad$"+Ii;function Pt(t){delete t[Mn],delete t[Un],delete t[dt],delete t[it]}function kt(t){var n;if(n=t[Mn])return n;for(var a=t.parentNode;a;){if(n=a[A]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=G_(t);t!==null;){if(a=t[Mn])return a;t=G_(t)}return n}t=a,a=t.parentNode}return null}function ee(t){if(t=t[Mn]||t[A]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function de(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Me(t){var n=t[at];return n||(n=t[at]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Gt(t){t[Ot]=!0}function Re(t){t[jt]=void 0}var ln=new Set,Ye={};function Oe(t,n){un(t,n),un(t+"Capture",n)}function un(t,n){for(Ye[t]=n,t=0;t<n.length;t++)ln.add(n[t])}var ne=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},Fe={};function _a(t){return nt.call(Fe,t)?!0:nt.call(Rn,t)?!1:ne.test(t)?Fe[t]=!0:(Rn[t]=!0,!1)}var pe=!1;function Nr(){var t=pe;return pe=!1,t}function ci(t,n,a){if(_a(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function yi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function Ee(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ke(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function an(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(p){a=""+p,c.call(this,p)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function fn(t){if(!t._valueTracker){var n=jn(t)?"checked":"value";t._valueTracker=an(t,n,""+t[n])}}function Mi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=jn(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Il=/[\n"\\]/g;function Ei(t){return t.replace(Il,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Yc(t,n,a,r,l,c,p,b){t.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.type=p:t.removeAttribute("type"),n!=null?p==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ke(n)):t.value!==""+ke(n)&&(t.value=""+ke(n)):p!=="submit"&&p!=="reset"||t.removeAttribute("value"),n!=null?p==="number"&&t.value==n?Zc(t,ke(t.value)):Zc(t,ke(n)):a!=null?Zc(t,ke(a)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ke(b):t.removeAttribute("name")}function dm(t,n,a,r,l,c,p,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){fn(t);return}a=a!=null?""+ke(a):"",n=n!=null?""+ke(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(t.name=p),fn(t)}function Zc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function hs(t,n,a,r){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ke(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function hm(t,n,a){if(n!=null&&(n=""+ke(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ke(a):""}function pm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Qt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ke(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),fn(t)}function ps(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Sx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function mm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Sx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function gm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",pe=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&a[l]!==r&&(mm(t,l,r),pe=!0)}else for(var c in n)n.hasOwnProperty(c)&&mm(t,c,n[c])}function Kc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fl(t){return yx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ki(){}var Qc=null;function jc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ms=null,gs=null;function _m(t){var n=ee(t);if(n&&(t=n.stateNode)){var a=t[Un]||null;t:switch(t=n.stateNode,n.type){case"input":if(Yc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ei(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var l=r[Un]||null;if(!l)throw Error(s(90));Yc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Mi(r)}break t;case"textarea":hm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&hs(t,!!a.multiple,n,!1)}}}var Jc=!1;function vm(t,n,a){if(Jc)return t(n,a);Jc=!0;try{var r=t(n);return r}finally{if(Jc=!1,(ms!==null||gs!==null)&&(Fu(),ms&&(n=ms,t=gs,gs=ms=null,_m(n),t)))for(n=0;n<t.length;n++)_m(t[n])}}function Ro(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Un]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$c=!1;if(va)try{var Co={};Object.defineProperty(Co,"passive",{get:function(){$c=!0}}),window.addEventListener("test",Co,Co),window.removeEventListener("test",Co,Co)}catch{$c=!1}var Wa=null,tf=null,zl=null;function Sm(){if(zl)return zl;var t,n=tf,a=n.length,r,l="value"in Wa?Wa.value:Wa.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var p=a-t;for(r=1;r<=p&&n[a-r]===l[c-r];r++);return zl=l.slice(t,1<r?1-r:void 0)}function Bl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function xm(){return!1}function Wn(t){function n(a,r,l,c,p){this._reactName=a,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=p,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Hl:xm,this.isPropagationStopped=xm,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=Wn(qa),wo=y({},qa,{view:0,detail:0}),Mx=Wn(wo),ef,nf,No,Vl=y({},wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==No&&(No&&t.type==="mousemove"?(ef=t.screenX-No.screenX,nf=t.screenY-No.screenY):nf=ef=0,No=t),ef)},movementY:function(t){return"movementY"in t?t.movementY:nf}}),ym=Wn(Vl),Ex=y({},Vl,{dataTransfer:0}),Tx=Wn(Ex),bx=y({},wo,{relatedTarget:0}),af=Wn(bx),Ax=y({},qa,{animationName:0,elapsedTime:0,pseudoElement:0}),Rx=Wn(Ax),Cx=y({},qa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),wx=Wn(Cx),Nx=y({},qa,{data:0}),Mm=Wn(Nx),Dx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ux={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ox(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Lx[t])?!!n[t]:!1}function rf(){return Ox}var Px=y({},wo,{key:function(t){if(t.key){var n=Dx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Bl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ux[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rf,charCode:function(t){return t.type==="keypress"?Bl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ix=Wn(Px),Fx=y({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Em=Wn(Fx),zx=y({},qa,{submitter:0}),Bx=Wn(zx),Hx=y({},wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rf}),Gx=Wn(Hx),Vx=y({},qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),kx=Wn(Vx),Xx=y({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Wx=Wn(Xx),qx=y({},qa,{newState:0,oldState:0,source:0}),Yx=Wn(qx),Zx=[9,13,27,32],sf=va&&"CompositionEvent"in window,Do=null;va&&"documentMode"in document&&(Do=document.documentMode);var Kx=va&&"TextEvent"in window&&!Do,Tm=va&&(!sf||Do&&8<Do&&11>=Do),bm=" ",Am=!1;function Rm(t,n){switch(t){case"keyup":return Zx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var _s=!1;function Qx(t,n){switch(t){case"compositionend":return Cm(n);case"keypress":return n.which!==32?null:(Am=!0,bm);case"textInput":return t=n.data,t===bm&&Am?null:t;default:return null}}function jx(t,n){if(_s)return t==="compositionend"||!sf&&Rm(t,n)?(t=Sm(),zl=tf=Wa=null,_s=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Tm&&n.locale!=="ko"?null:n.data;default:return null}}var Jx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Jx[t.type]:n==="textarea"}function Nm(t,n,a,r){ms?gs?gs.push(r):gs=[r]:ms=r,n=ku(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Uo=null,Lo=null;function $x(t){__(t,0)}function kl(t){var n=de(t);if(Mi(n))return t}function Dm(t,n){if(t==="change")return n}var Um=!1;if(va){var of;if(va){var lf="oninput"in document;if(!lf){var Lm=document.createElement("div");Lm.setAttribute("oninput","return;"),lf=typeof Lm.oninput=="function"}of=lf}else of=!1;Um=of&&(!document.documentMode||9<document.documentMode)}function Om(){Uo&&(Uo.detachEvent("onpropertychange",Pm),Lo=Uo=null)}function Pm(t){if(t.propertyName==="value"&&kl(Lo)){var n=[];Nm(n,Lo,t,jc(t)),vm($x,n)}}function ty(t,n,a){t==="focusin"?(Om(),Uo=n,Lo=a,Uo.attachEvent("onpropertychange",Pm)):t==="focusout"&&Om()}function ey(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(Lo)}function ny(t,n){if(t==="click")return kl(n)}function iy(t,n){if(t==="input"||t==="change")return kl(n)}function ay(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var fi=typeof Object.is=="function"?Object.is:ay;function Oo(t,n){if(fi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var l=a[r];if(!nt.call(n,l)||!fi(t[l],n[l]))return!1}return!0}function uf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Fm(t,n){var a=Im(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Im(a)}}function zm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?zm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=uf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=uf(t.document)}return n}function cf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var ry=va&&"documentMode"in document&&11>=document.documentMode,vs=null,ff=null,Po=null,df=!1;function Hm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;df||vs==null||vs!==uf(r)||(r=vs,"selectionStart"in r&&cf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Po&&Oo(Po,r)||(Po=r,r=ku(ff,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=vs)))}function Dr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ss={animationend:Dr("Animation","AnimationEnd"),animationiteration:Dr("Animation","AnimationIteration"),animationstart:Dr("Animation","AnimationStart"),transitionrun:Dr("Transition","TransitionRun"),transitionstart:Dr("Transition","TransitionStart"),transitioncancel:Dr("Transition","TransitionCancel"),transitionend:Dr("Transition","TransitionEnd")},hf={},Gm={};va&&(Gm=document.createElement("div").style,"AnimationEvent"in window||(delete Ss.animationend.animation,delete Ss.animationiteration.animation,delete Ss.animationstart.animation),"TransitionEvent"in window||delete Ss.transitionend.transition);function Ur(t){if(hf[t])return hf[t];if(!Ss[t])return t;var n=Ss[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Gm)return hf[t]=n[a];return t}var Vm=Ur("animationend"),km=Ur("animationiteration"),Xm=Ur("animationstart"),sy=Ur("transitionrun"),oy=Ur("transitionstart"),ly=Ur("transitioncancel"),Wm=Ur("transitionend"),qm=new Map,pf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");pf.push("scrollEnd");function Fi(t,n){qm.set(t,n),Oe(n,[t])}var uy=0;function Sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Gi.identifierPrefix;var a=uy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Ym(t){if(t==null||typeof t=="string")return t;var n=null,a=Bs;if(a!==null)for(var r=0;r<a.length;r++){var l=t[a[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function xa(t,n){return t=Ym(t),n=Ym(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ti=[],xs=0,mf=0;function Wl(){for(var t=xs,n=mf=xs=0;n<t;){var a=Ti[n];Ti[n++]=null;var r=Ti[n];Ti[n++]=null;var l=Ti[n];Ti[n++]=null;var c=Ti[n];if(Ti[n++]=null,r!==null&&l!==null){var p=r.pending;p===null?l.next=l:(l.next=p.next,p.next=l),r.pending=l}c!==0&&Zm(a,l,c)}}function ql(t,n,a,r){Ti[xs++]=t,Ti[xs++]=n,Ti[xs++]=a,Ti[xs++]=r,mf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function gf(t,n,a,r){return ql(t,n,a,r),Yl(t)}function Lr(t,n){return ql(t,null,null,n),Yl(t)}function Zm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Jt(a),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=a|536870912),c):null}function Yl(t){if(50<il)throw il=0,Iu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ys={};function cy(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,n,a,r){return new cy(t,n,a,r)}function _f(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ya(t,n){var a=t.alternate;return a===null?(a=Jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Km(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Zl(t,n,a,r,l,c){var p=0;if(r=t,typeof r=="function")_f(r)&&(p=1);else if(typeof r=="string")p=zM(t,a,sn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case At:return t=Jn(31,a,n,l),t.elementType=At,t.lanes=c,t;case q:return Or(a.children,l,c,n);case J:p=8,l|=24;break;case ft:return t=Jn(12,a,n,l|2),t.elementType=ft,t.lanes=c,t;case k:return t=Jn(13,a,n,l),t.elementType=k,t.lanes=c,t;case ut:return t=Jn(19,a,n,l),t.elementType=ut,t.lanes=c,t;case Wt:case C:return t=l|32,t=Jn(30,a,n,t),t.elementType=C,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case st:p=10;break t;case X:p=9;break t;case Y:p=11;break t;case tt:p=14;break t;case ct:p=16,r=null;break t}p=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Jn(p,a,n,l),n.elementType=t,n.type=r,n.lanes=c,n}function Or(t,n,a,r){return t=Jn(7,t,r,n),t.lanes=a,t}function vf(t,n,a){return t=Jn(6,t,null,n),t.lanes=a,t}function Qm(t){var n=Jn(18,null,null,0);return n.stateNode=t,n}function Sf(t,n,a){return n=Jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var jm=new WeakMap;function bi(t,n){if(typeof t=="object"&&t!==null){var a=jm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:T(n)},jm.set(t,n),n)}return{value:t,source:n,stack:T(n)}}var Ms=[],Es=0,Kl=null,Io=0,Ai=[],Ri=0,Ya=null,Qi=1,ji="";function Ma(t,n){Ms[Es++]=Io,Ms[Es++]=Kl,Kl=t,Io=n}function Jm(t,n,a){Ai[Ri++]=Qi,Ai[Ri++]=ji,Ai[Ri++]=Ya,Ya=t;var r=Qi;t=ji;var l=32-Jt(r)-1;r&=~(1<<l),a+=1;var c=32-Jt(n)+l;if(30<c){var p=l-l%5;c=(r&(1<<p)-1).toString(32),r>>=p,l-=p,Qi=1<<32-Jt(n)+l|a<<l|r,ji=c+t}else Qi=1<<c|a<<l|r,ji=t}function Ql(t){t.return!==null&&(Ma(t,1),Jm(t,1,0))}function xf(t){for(;t===Kl;)Kl=Ms[--Es],Ms[Es]=null,Io=Ms[--Es],Ms[Es]=null;for(;t===Ya;)Ya=Ai[--Ri],Ai[Ri]=null,ji=Ai[--Ri],Ai[Ri]=null,Qi=Ai[--Ri],Ai[Ri]=null}function $m(t,n){Ai[Ri++]=Qi,Ai[Ri++]=ji,Ai[Ri++]=Ya,Qi=n.id,ji=n.overflow,Ya=t}var Cn=null,en=null,Ce=!1,Za=null,Ci=!1,yf=Error(s(519));function Ka(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fo(bi(n,t)),yf}function tg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Mn]=t,n[Un]=r,a){case"dialog":Ne("cancel",n),Ne("close",n);break;case"iframe":case"object":case"embed":Ne("load",n);break;case"video":case"audio":for(a=0;a<rl.length;a++)Ne(rl[a],n);break;case"source":Ne("error",n);break;case"img":case"image":case"link":Ne("error",n),Ne("load",n);break;case"details":Ne("toggle",n);break;case"input":Ne("invalid",n),dm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ne("invalid",n);break;case"textarea":Ne("invalid",n),pm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||y_(n.textContent,a)?(r.popover!=null&&(Ne("beforetoggle",n),Ne("toggle",n)),r.onScroll!=null&&Ne("scroll",n),r.onScrollEnd!=null&&Ne("scrollend",n),r.onClick!=null&&(n.onclick=Ki),n=!0):n=!1,n||Ka(t,!0)}function jl(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:Cn=Cn.return}}function Ts(t){if(t!==Cn)return!1;if(!Ce)return jl(t),Ce=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||jd(t.type,t.memoizedProps)),a=!a),a&&en&&Ka(t),jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=H_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=H_(t)}else n===27?(n=en,fr(t.type)?(t=sh,sh=null,en=t):en=n):en=Cn?Ni(t.stateNode.nextSibling):null;return!0}function Pr(){en=Cn=null,Ce=!1}function Mf(){var t=Za;return t!==null&&(ei===null?ei=t:ei.push.apply(ei,t),Za=null),t}function Fo(t){Za===null?Za=[t]:Za.push(t)}var Ef=Be(null),Ir=null,Ea=null;function Qa(t,n,a){ue(Ef,n._currentValue),n._currentValue=a}function Ta(t){t._currentValue=Ef.current,Le(Ef)}function Jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Tf(t,n,a,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var p=l.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=l;for(var F=0;F<n.length;F++)if(b.context===n[F]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),Jl(c.return,a,t),r||(p=null);break t}c=b.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(s(341));p.lanes|=a,c=p.alternate,c!==null&&(c.lanes|=a),Jl(p,a,t),p=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,p=l.alternate,p!==null&&(p.lanes|=a),Jl(l.return,a,t),p=l.child,p=p!==null?p.sibling:null):p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===t){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function Fr(t,n,a,r){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(s(387));if(p=p.memoizedProps,p!==null){var b=l.type;fi(l.pendingProps.value,p.value)||(t!==null?t.push(b):t=[b])}}else if(l===Kt.current){if(p=l.alternate,p===null)throw Error(s(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ks):t=[Ks])}l=l.return}return t!==null&&Tf(n,t,a,r),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!fi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function zr(t){Ir=t,Ea=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return eg(Ir,t)}function tu(t,n){return Ir===null&&zr(t),eg(t,n)}function eg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ea===null){if(t===null)throw Error(s(308));Ea=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ea=Ea.next=n;return a}var fy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},dy=o.unstable_scheduleCallback,hy=o.unstable_NormalPriority,_n={$$typeof:st,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bf(){return{controller:new fy,data:new Map,refCount:0}}function zo(t){t.refCount--,t.refCount===0&&dy(hy,function(){t.controller.abort()})}function ng(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Bo=null;function py(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ho=null,Af=0,Br=0,bs=null;function my(t,n){if(Ho===null){var a=Ho=[];Af=0,Br=Vd(),bs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Af++,n.then(ig,ig),n}function ig(){if(--Af===0&&(Bo=null,Ho!==null)){bs!==null&&(bs.status="fulfilled");var t=Ho;Ho=null,Br=0,bs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function gy(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),r}var ag=bt.S;bt.S=function(t,n){if(Q0=pt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&my(t,n),Bo!==null)for(var a=ks;a!==null;)ng(a,Bo),a=a.next;if(a=t.types,a!==null){for(var r=ks;r!==null;)ng(r,a),r=r.next;if(Br!==0){r=Bo,r===null&&(r=Bo=[]);for(var l=0;l<a.length;l++){var c=a[l];r.indexOf(c)===-1&&r.push(c)}}}ag!==null&&ag(t,n)};var Hr=Be(null);function Rf(){var t=Hr.current;return t!==null?t:tn.pooledCache}function eu(t,n){n===null?ue(Hr,Hr.current):ue(Hr,n.pool)}function rg(){var t=Rf();return t===null?null:{parent:_n._currentValue,pool:t}}var As=Error(s(460)),Cf=Error(s(474)),nu=Error(s(542)),iu={then:function(){}};function sg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function og(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ki,Ki),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ug(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ki,Ki);else{if(t=tn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ug(t),t}throw Vr=n,As}}function Gr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Vr=a,As):a}}var Vr=null;function lg(){if(Vr===null)throw Error(s(459));var t=Vr;return Vr=null,t}function ug(t){if(t===As||t===nu)throw Error(s(483))}var Rs=null,Go=0;function au(t){var n=Go;return Go+=1,Rs===null&&(Rs=[]),og(Rs,t,n)}function ja(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ru(t,n){throw n.$$typeof===w?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function cg(t){function n(K,V){if(t){var et=K.deletions;et===null?(K.deletions=[V],K.flags|=16):et.push(V)}}function a(K,V){if(!t)return null;for(;V!==null;)n(K,V),V=V.sibling;return null}function r(K){for(var V=new Map;K!==null;)K.key===null?V.set(K.index,K):V.set(K.key,K),K=K.sibling;return V}function l(K,V){return K=ya(K,V),K.index=0,K.sibling=null,K}function c(K,V,et){return K.index=et,t?(et=K.alternate,et!==null?(et=et.index,et<V?(K.flags|=2,V):et):(K.flags|=134217730,V)):(K.flags|=1048576,V)}function p(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function b(K,V,et,Mt){return V===null||V.tag!==6?(V=vf(et,K.mode,Mt),V.return=K,V):(V=l(V,et),V.return=K,V)}function F(K,V,et,Mt){var $t=et.type;return $t===q?(K=lt(K,V,et.props.children,Mt,et.key),ja(K,et),K):V!==null&&(V.elementType===$t||typeof $t=="object"&&$t!==null&&$t.$$typeof===ct&&Gr($t)===V.type)?(V=l(V,et.props),ja(V,et),V.return=K,V):(V=Zl(et.type,et.key,et.props,null,K.mode,Mt),ja(V,et),V.return=K,V)}function Q(K,V,et,Mt){return V===null||V.tag!==4||V.stateNode.containerInfo!==et.containerInfo||V.stateNode.implementation!==et.implementation?(V=Sf(et,K.mode,Mt),V.return=K,V):(V=l(V,et.children||[]),V.return=K,V)}function lt(K,V,et,Mt,$t){return V===null||V.tag!==7?(V=Or(et,K.mode,Mt,$t),V.return=K,V):(V=l(V,et),V.return=K,V)}function Et(K,V,et){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=vf(""+V,K.mode,et),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case $:return et=Zl(V.type,V.key,V.props,null,K.mode,et),ja(et,V),et.return=K,et;case H:return V=Sf(V,K.mode,et),V.return=K,V;case ct:return V=Gr(V),Et(K,V,et)}if(Qt(V)||ot(V))return V=Or(V,K.mode,et,null),V.return=K,V;if(typeof V.then=="function")return Et(K,au(V),et);if(V.$$typeof===st)return Et(K,tu(K,V),et);ru(K,V)}return null}function Z(K,V,et,Mt){var $t=V!==null?V.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return $t!==null?null:b(K,V,""+et,Mt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case $:return et.key===$t?F(K,V,et,Mt):null;case H:return et.key===$t?Q(K,V,et,Mt):null;case ct:return et=Gr(et),Z(K,V,et,Mt)}if(Qt(et)||ot(et))return $t!==null?null:lt(K,V,et,Mt,null);if(typeof et.then=="function")return Z(K,V,au(et),Mt);if(et.$$typeof===st)return Z(K,V,tu(K,et),Mt);ru(K,et)}return null}function rt(K,V,et,Mt,$t){if(typeof Mt=="string"&&Mt!==""||typeof Mt=="number"||typeof Mt=="bigint")return K=K.get(et)||null,b(V,K,""+Mt,$t);if(typeof Mt=="object"&&Mt!==null){switch(Mt.$$typeof){case $:return K=K.get(Mt.key===null?et:Mt.key)||null,F(V,K,Mt,$t);case H:return K=K.get(Mt.key===null?et:Mt.key)||null,Q(V,K,Mt,$t);case ct:return Mt=Gr(Mt),rt(K,V,et,Mt,$t)}if(Qt(Mt)||ot(Mt))return K=K.get(et)||null,lt(V,K,Mt,$t,null);if(typeof Mt.then=="function")return rt(K,V,et,au(Mt),$t);if(Mt.$$typeof===st)return rt(K,V,et,tu(V,Mt),$t);ru(V,Mt)}return null}function Xt(K,V,et,Mt){for(var $t=null,Ue=null,oe=V,he=V=0,xn=null;oe!==null&&he<et.length;he++){oe.index>he?(xn=oe,oe=null):xn=oe.sibling;var ze=Z(K,oe,et[he],Mt);if(ze===null){oe===null&&(oe=xn);break}t&&oe&&ze.alternate===null&&n(K,oe),V=c(ze,V,he),Ue===null?$t=ze:Ue.sibling=ze,Ue=ze,oe=xn}if(he===et.length)return a(K,oe),Ce&&Ma(K,he),$t;if(oe===null){for(;he<et.length;he++)oe=Et(K,et[he],Mt),oe!==null&&(V=c(oe,V,he),Ue===null?$t=oe:Ue.sibling=oe,Ue=oe);return Ce&&Ma(K,he),$t}for(oe=r(oe);he<et.length;he++)xn=rt(oe,K,he,et[he],Mt),xn!==null&&(t&&(ze=xn.alternate,ze!==null&&oe.delete(ze.key===null?he:ze.key)),V=c(xn,V,he),Ue===null?$t=xn:Ue.sibling=xn,Ue=xn);return t&&oe.forEach(function(gr){return n(K,gr)}),Ce&&Ma(K,he),$t}function ae(K,V,et,Mt){if(et==null)throw Error(s(151));for(var $t=null,Ue=null,oe=V,he=V=0,xn=null,ze=et.next();oe!==null&&!ze.done;he++,ze=et.next()){oe.index>he?(xn=oe,oe=null):xn=oe.sibling;var gr=Z(K,oe,ze.value,Mt);if(gr===null){oe===null&&(oe=xn);break}t&&oe&&gr.alternate===null&&n(K,oe),V=c(gr,V,he),Ue===null?$t=gr:Ue.sibling=gr,Ue=gr,oe=xn}if(ze.done)return a(K,oe),Ce&&Ma(K,he),$t;if(oe===null){for(;!ze.done;he++,ze=et.next())ze=Et(K,ze.value,Mt),ze!==null&&(V=c(ze,V,he),Ue===null?$t=ze:Ue.sibling=ze,Ue=ze);return Ce&&Ma(K,he),$t}for(oe=r(oe);!ze.done;he++,ze=et.next())ze=rt(oe,K,he,ze.value,Mt),ze!==null&&(t&&(xn=ze.alternate,xn!==null&&oe.delete(xn.key===null?he:xn.key)),V=c(ze,V,he),Ue===null?$t=ze:Ue.sibling=ze,Ue=ze);return t&&oe.forEach(function(QM){return n(K,QM)}),Ce&&Ma(K,he),$t}function be(K,V,et,Mt){if(typeof et=="object"&&et!==null&&et.type===q&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case $:t:{for(var $t=et.key;V!==null;){if(V.key===$t){if($t=et.type,$t===q){if(V.tag===7){a(K,V.sibling),Mt=l(V,et.props.children),ja(Mt,et),Mt.return=K,K=Mt;break t}}else if(V.elementType===$t||typeof $t=="object"&&$t!==null&&$t.$$typeof===ct&&Gr($t)===V.type){a(K,V.sibling),Mt=l(V,et.props),ja(Mt,et),Mt.return=K,K=Mt;break t}a(K,V);break}else n(K,V);V=V.sibling}et.type===q?(Mt=Or(et.props.children,K.mode,Mt,et.key),ja(Mt,et),Mt.return=K,K=Mt):(Mt=Zl(et.type,et.key,et.props,null,K.mode,Mt),ja(Mt,et),Mt.return=K,K=Mt)}return p(K);case H:t:{for($t=et.key;V!==null;){if(V.key===$t)if(V.tag===4&&V.stateNode.containerInfo===et.containerInfo&&V.stateNode.implementation===et.implementation){a(K,V.sibling),Mt=l(V,et.children||[]),Mt.return=K,K=Mt;break t}else{a(K,V);break}else n(K,V);V=V.sibling}Mt=Sf(et,K.mode,Mt),Mt.return=K,K=Mt}return p(K);case ct:return et=Gr(et),be(K,V,et,Mt)}if(Qt(et))return Xt(K,V,et,Mt);if(ot(et)){if($t=ot(et),typeof $t!="function")throw Error(s(150));return et=$t.call(et),ae(K,V,et,Mt)}if(typeof et.then=="function")return be(K,V,au(et),Mt);if(et.$$typeof===st)return be(K,V,tu(K,et),Mt);ru(K,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,V!==null&&V.tag===6?(a(K,V.sibling),Mt=l(V,et),Mt.return=K,K=Mt):(a(K,V),Mt=vf(et,K.mode,Mt),Mt.return=K,K=Mt),p(K)):a(K,V)}return function(K,V,et,Mt){try{Go=0;var $t=be(K,V,et,Mt);return Rs=null,$t}catch(oe){if(oe===As||oe===nu)throw oe;var Ue=Jn(29,oe,null,K.mode);return Ue.lanes=Mt,Ue.return=K,Ue}}}var kr=cg(!0),fg=cg(!1),Ja=!1;function wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Nf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function $a(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function tr(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Xe&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Yl(t),Zm(t,null,a),n}return ql(t,r,n,a),Yl(t)}function Vo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,To(t,a)}}function Df(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var p={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=p:c=c.next=p,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Uf=!1;function ko(){if(Uf){var t=bs;if(t!==null)throw t}}function Xo(t,n,a,r){Uf=!1;var l=t.updateQueue;Ja=!1;var c=l.firstBaseUpdate,p=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var F=b,Q=F.next;F.next=null,p===null?c=Q:p.next=Q,p=F;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,b=lt.lastBaseUpdate,b!==p&&(b===null?lt.firstBaseUpdate=Q:b.next=Q,lt.lastBaseUpdate=F))}if(c!==null){var Et=l.baseState;p=0,lt=Q=F=null,b=c;do{var Z=b.lane&-536870913,rt=Z!==b.lane;if(rt?(De&Z)===Z:(r&Z)===Z){Z!==0&&Z===Br&&(Uf=!0),lt!==null&&(lt=lt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Xt=t,ae=b;Z=n;var be=a;switch(ae.tag){case 1:if(Xt=ae.payload,typeof Xt=="function"){Et=Xt.call(be,Et,Z);break t}Et=Xt;break t;case 3:Xt.flags=Xt.flags&-65537|128;case 0:if(Xt=ae.payload,Z=typeof Xt=="function"?Xt.call(be,Et,Z):Xt,Z==null)break t;Et=y({},Et,Z);break t;case 2:Ja=!0}}Z=b.callback,Z!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=l.callbacks,rt===null?l.callbacks=[Z]:rt.push(Z))}else rt={lane:Z,tag:b.tag,payload:b.payload,callback:b.callback,next:null},lt===null?(Q=lt=rt,F=Et):lt=lt.next=rt,p|=Z;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;rt=b,b=rt.next,rt.next=null,l.lastBaseUpdate=rt,l.shared.pending=null}}while(!0);lt===null&&(F=Et),l.baseState=F,l.firstBaseUpdate=Q,l.lastBaseUpdate=lt,c===null&&(l.shared.lanes=0),or|=p,t.lanes=p,t.memoizedState=Et}}function dg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function hg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)dg(a[t],n)}var er=Be(null),su=Be(0);function pg(t,n){t=wa,ue(su,t),ue(er,n),wa=t|n.baseLanes}function Lf(){ue(su,wa),ue(er,er.current)}function Of(){wa=su.current,Le(er),Le(su)}var On=Be(null),Gn=null;function nr(t){var n=t.alternate;ue(Pn,Pn.current&1),ue(On,t),Gn===null&&(n===null||er.current!==null||n.memoizedState!==null)&&(Gn=t)}function Pf(t){ue(Pn,Pn.current),ue(On,t),Gn===null&&(Gn=t)}function mg(t){t.tag===22?(ue(Pn,Pn.current),ue(On,t),Gn===null&&(Gn=t)):ir()}function ir(){ue(Pn,Pn.current),ue(On,On.current)}function di(t){Le(On),Gn===t&&(Gn=null),Le(Pn)}var Pn=Be(0);function Wo(t,n){ue(On,On.current),ue(Pn,n)}function If(t){Le(Pn),Le(On),Gn===t&&(Gn=null)}function ou(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ah(a)||rh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,Te=null,Je=null,vn=null,lu=!1,Cs=!1,Xr=!1,uu=0,qo=0,ws=null,_y=0;function dn(){throw Error(s(321))}function Ff(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!fi(t[a],n[a]))return!1;return!0}function zf(t,n,a,r,l,c){return ba=c,Te=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=t===null||t.memoizedState===null?Jg:$g,Xr=!1,c=a(r,l),Xr=!1,Cs&&(c=_g(n,a,r,l)),gg(t),c}function gg(t){bt.H=gu;var n=Je!==null&&Je.next!==null;if(ba=0,vn=Je=Te=null,lu=!1,qo=0,ws=null,n)throw Error(s(300));t===null||Sn||(t=t.dependencies,t!==null&&$l(t)&&(Sn=!0))}function _g(t,n,a,r){Te=t;var l=0;do{if(Cs&&(ws=null),qo=0,Cs=!1,25<=l)throw Error(s(301));if(l+=1,vn=Je=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}bt.H=by,c=n(a,r)}while(Cs);return c}function vy(){var t=bt.H,n=t.useState()[0];return n=typeof n.then=="function"?Yo(n):n,t=t.useState()[0],(Je!==null?Je.memoizedState:null)!==t&&(Te.flags|=1024),n}function Bf(){var t=uu!==0;return uu=0,t}function Hf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Gf(t){if(lu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lu=!1}ba=0,vn=Je=Te=null,Cs=!1,qo=uu=0,ws=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?Te.memoizedState=vn=t:vn=vn.next=t,vn}function gn(){if(Je===null){var t=Te.alternate;t=t!==null?t.memoizedState:null}else t=Je.next;var n=vn===null?Te.memoizedState:vn.next;if(n!==null)vn=n,Je=t;else{if(t===null)throw Te.alternate===null?Error(s(467)):Error(s(310));Je=t,t={memoizedState:Je.memoizedState,baseState:Je.baseState,baseQueue:Je.baseQueue,queue:Je.queue,next:null},vn===null?Te.memoizedState=vn=t:vn=vn.next=t}return vn}function cu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yo(t){var n=qo;return qo+=1,ws===null&&(ws=[]),t=og(ws,t,n),n=Te,(vn===null?n.memoizedState:vn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?Jg:$g),t}function fu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Yo(t);if(t.$$typeof===j)return;if(t.$$typeof===st)return Ln(t)}throw Error(s(438,String(t)))}function Vf(t){var n=null,a=Te.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=Te.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cu(),Te.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=se;return n.index++,a}function Aa(t,n){return typeof n=="function"?n(t):n}function du(t){var n=gn();return kf(n,Je,t)}function kf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var p=l.next;l.next=c.next,c.next=p}n.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var b=p=null,F=null,Q=n,lt=!1;do{var Et=Q.lane&-536870913;if(Et!==Q.lane?(De&Et)===Et:(ba&Et)===Et){var Z=Q.revertLane;if(Z===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),Et===Br&&(lt=!0);else if((ba&Z)===Z){Q=Q.next,Z===Br&&(lt=!0);continue}else Et={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},F===null?(b=F=Et,p=c):F=F.next=Et,Te.lanes|=Z,or|=Z;Et=Q.action,Xr&&a(c,Et),c=Q.hasEagerState?Q.eagerState:a(c,Et)}else Z={lane:Et,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},F===null?(b=F=Z,p=c):F=F.next=Z,Te.lanes|=Et,or|=Et;Q=Q.next}while(Q!==null&&Q!==n);if(F===null?p=c:F.next=b,!fi(c,t.memoizedState)&&(Sn=!0,lt&&(a=bs,a!==null)))throw a;t.memoizedState=c,t.baseState=p,t.baseQueue=F,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Xf(t){var n=gn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var p=l=l.next;do c=t(c,p.action),p=p.next;while(p!==l);fi(c,n.memoizedState)||(Sn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function vg(t,n,a){var r=Te,l=gn(),c=Ce;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var p=!fi((Je||l).memoizedState,a);if(p&&(l.memoizedState=a,Sn=!0),l=l.queue,Yf(yg.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||p||vn!==null&&(vn.memoizedState.tag&1)!==0,Ns(t?9:8,{destroy:void 0},xg.bind(null,r,l,a,n),null),t){if(r.flags|=2048,tn===null)throw Error(s(349));c||(ba&127)!==0||Sg(r,n,a)}return a}function Sg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=Te.updateQueue,n===null?(n=cu(),Te.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function xg(t,n,a,r){n.value=a,n.getSnapshot=r,Mg(n)&&Eg(t)}function yg(t,n,a){return a(function(){Mg(n)&&Eg(t)})}function Mg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!fi(t,a)}catch{return!0}}function Eg(t){var n=Lr(t,2);n!==null&&ni(n,t,2)}function Wf(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Xr){Ct(!0);try{a()}finally{Ct(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},n}function Tg(t,n,a,r){return t.baseState=a,kf(t,Je,typeof r=="function"?r:Aa)}function Sy(t,n,a,r,l){if(mu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){c.listeners.push(p)}};bt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,bg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function bg(t,n){var a=n.action,r=n.payload,l=t.state;if(n.isTransition){var c=bt.T,p={};p.types=c!==null?c.types:null,bt.T=p;try{var b=a(l,r),F=bt.S;F!==null&&F(p,b),Ag(t,n,b)}catch(Q){qf(t,n,Q)}finally{c!==null&&p.types!==null&&(c.types=p.types),bt.T=c}}else try{c=a(l,r),Ag(t,n,c)}catch(Q){qf(t,n,Q)}}function Ag(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Rg(t,n,r)},function(r){return qf(t,n,r)}):Rg(t,n,a)}function Rg(t,n,a){n.status="fulfilled",n.value=a,Cg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,bg(t,a)))}function qf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Cg(n),n=n.next;while(n!==r)}t.action=null}function Cg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function wg(t,n){return n}function Ng(t,n){if(Ce){var a=tn.formState;if(a!==null){t:{var r=Te;if(Ce){if(en){e:{for(var l=en,c=Ci;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ni(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){en=Ni(l.nextSibling),r=l.data==="F!";break t}}Ka(r)}r=!1}r&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wg,lastRenderedState:n},a.queue=r,a=Kg.bind(null,Te,r),r.dispatch=a,r=Wf(!1),c=Jf.bind(null,Te,!1,r.queue),r=qn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,a=Sy.bind(null,Te,l,c,a),l.dispatch=a,r.memoizedState=t,[n,a,!1]}function Dg(t){var n=gn();return Ug(n,Je,t)}function Ug(t,n,a){if(n=kf(t,n,wg)[0],t=du(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Yo(n)}catch(p){throw p===As?nu:p}else r=n;n=gn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(Te.flags|=2048,Ns(9,{destroy:void 0},xy.bind(null,l,a),null)),[r,c,t]}function xy(t,n){t.action=n}function Lg(t){var n=gn(),a=Je;if(a!==null)return Ug(n,a,t);gn(),n=n.memoizedState,a=gn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Ns(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=Te.updateQueue,n===null&&(n=cu(),Te.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Og(){return gn().memoizedState}function hu(t,n,a,r){var l=qn();Te.flags|=t,l.memoizedState=Ns(1|n,{destroy:void 0},a,r===void 0?null:r)}function pu(t,n,a,r){var l=gn();r=r===void 0?null:r;var c=l.memoizedState.inst;Je!==null&&r!==null&&Ff(r,Je.memoizedState.deps)?l.memoizedState=Ns(n,c,a,r):(Te.flags|=t,l.memoizedState=Ns(1|n,c,a,r))}function Pg(t,n){hu(8390656,8,t,n)}function Yf(t,n){pu(2048,8,t,n)}function yy(t){Te.flags|=4;var n=Te.updateQueue;if(n===null)n=cu(),Te.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Ig(t){var n=gn().memoizedState;return yy({ref:n,nextImpl:t}),function(){if((Xe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Fg(t,n){return pu(4,2,t,n)}function zg(t,n){return pu(4,4,t,n)}function Bg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Hg(t,n,a){a=a!=null?a.concat([t]):null,pu(4,4,Bg.bind(null,n,t),a)}function Zf(){}function Gg(t,n){var a=gn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Ff(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Vg(t,n){var a=gn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Ff(n,r[1]))return r[0];if(r=t(),Xr){Ct(!0);try{t()}finally{Ct(!1)}}return a.memoizedState=[r,n],r}function Kf(t,n,a){return a===void 0||(ba&1073741824)!==0&&(De&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=J0(),Te.lanes|=t,or|=t,a)}function kg(t,n,a,r){return fi(a,n)?a:er.current!==null?(t=Kf(t,a,r),fi(t,n)||(Sn=!0),t):(ba&106)===0||(ba&1073741824)!==0&&(De&261930)===0?(Sn=!0,t.memoizedState=a):(t=J0(),Te.lanes|=t,or|=t,n)}function Xg(t,n,a,r,l){var c=Vt.p;Vt.p=c!==0&&8>c?c:8;var p=bt.T,b={};b.types=p!==null?p.types:null,bt.T=b,Jf(t,!1,n,a);try{var F=l(),Q=bt.S;if(Q!==null&&Q(b,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var lt=gy(F,r);Zo(t,n,lt,gi(t))}else Zo(t,n,r,gi(t))}catch(Et){Zo(t,n,{then:function(){},status:"rejected",reason:Et},gi())}finally{Vt.p=c,p!==null&&b.types!==null&&(p.types=b.types),bt.T=p}}function My(){}function Qf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var l=Wg(t).queue;Xg(t,l,n,xe,a===null?My:function(){return qg(t),a(r)})}function Wg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:xe,baseState:xe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:xe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function qg(t){var n=Wg(t);n.next===null&&(n=t.alternate.memoizedState),Zo(t,n.next.queue,{},gi())}function jf(){return Ln(Ks)}function Yg(){return gn().memoizedState}function Zg(){return gn().memoizedState}function Ey(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=gi();t=$a(a);var r=tr(n,t,a);r!==null&&(ni(r,n,a),Vo(r,n,a)),n={cache:bf()},t.payload=n;return}n=n.return}}function Ty(t,n,a){var r=gi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mu(t)?Qg(n,a):(a=gf(t,n,a,r),a!==null&&(ni(a,t,r),jg(a,n,r)))}function Kg(t,n,a){var r=gi();Zo(t,n,a,r)}function Zo(t,n,a,r){var l={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mu(t))Qg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var p=n.lastRenderedState,b=c(p,a);if(l.hasEagerState=!0,l.eagerState=b,fi(b,p))return ql(t,n,l,0),tn===null&&Wl(),!1}catch{}if(a=gf(t,n,l,r),a!==null)return ni(a,t,r),jg(a,n,r),!0}return!1}function Jf(t,n,a,r){if(r={lane:2,revertLane:Vd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mu(t)){if(n)throw Error(s(479))}else n=gf(t,a,r,2),n!==null&&ni(n,t,2)}function mu(t){var n=t.alternate;return t===Te||n!==null&&n===Te}function Qg(t,n){Cs=lu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function jg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,To(t,a)}}var gu={readContext:Ln,use:fu,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useLayoutEffect:dn,useInsertionEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useSyncExternalStore:dn,useId:dn,useHostTransitionStatus:dn,useFormState:dn,useActionState:dn,useOptimistic:dn,useMemoCache:dn,useCacheRefresh:dn,useEffectEvent:dn},Jg={readContext:Ln,use:fu,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:Ln,useEffect:Pg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,hu(4194308,4,Bg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return hu(4194308,4,t,n)},useInsertionEffect:function(t,n){hu(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var r=t();if(Xr){Ct(!0);try{t()}finally{Ct(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=qn();if(a!==void 0){var l=a(n);if(Xr){Ct(!0);try{a(n)}finally{Ct(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=Ty.bind(null,Te,t),[r.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=Wf(t);var n=t.queue,a=Kg.bind(null,Te,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Zf,useDeferredValue:function(t,n){var a=qn();return Kf(a,t,n)},useTransition:function(){var t=Wf(!1);return t=Xg.bind(null,Te,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=Te,l=qn();if(Ce){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),tn===null)throw Error(s(349));(De&127)!==0||Sg(r,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,Pg(yg.bind(null,r,c,t),[t]),r.flags|=2048,Ns(9,{destroy:void 0},xg.bind(null,r,c,a,n),null),a},useId:function(){var t=qn(),n=tn.identifierPrefix;if(Ce){var a=ji,r=Qi;a=(r&~(1<<32-Jt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=uu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=_y++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:jf,useFormState:Ng,useActionState:Ng,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Jf.bind(null,Te,!0,a),a.dispatch=n,[t,n]},useMemoCache:Vf,useCacheRefresh:function(){return qn().memoizedState=Ey.bind(null,Te)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((Xe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},$g={readContext:Ln,use:fu,useCallback:Gg,useContext:Ln,useEffect:Yf,useImperativeHandle:Hg,useInsertionEffect:Fg,useLayoutEffect:zg,useMemo:Vg,useReducer:du,useRef:Og,useState:function(){return du(Aa)},useDebugValue:Zf,useDeferredValue:function(t,n){var a=gn();return kg(a,Je.memoizedState,t,n)},useTransition:function(){var t=du(Aa)[0],n=gn().memoizedState;return[typeof t=="boolean"?t:Yo(t),n]},useSyncExternalStore:vg,useId:Yg,useHostTransitionStatus:jf,useFormState:Dg,useActionState:Dg,useOptimistic:function(t,n){var a=gn();return Tg(a,Je,t,n)},useMemoCache:Vf,useCacheRefresh:Zg,useEffectEvent:Ig},by={readContext:Ln,use:fu,useCallback:Gg,useContext:Ln,useEffect:Yf,useImperativeHandle:Hg,useInsertionEffect:Fg,useLayoutEffect:zg,useMemo:Vg,useReducer:Xf,useRef:Og,useState:function(){return Xf(Aa)},useDebugValue:Zf,useDeferredValue:function(t,n){var a=gn();return Je===null?Kf(a,t,n):kg(a,Je.memoizedState,t,n)},useTransition:function(){var t=Xf(Aa)[0],n=gn().memoizedState;return[typeof t=="boolean"?t:Yo(t),n]},useSyncExternalStore:vg,useId:Yg,useHostTransitionStatus:jf,useFormState:Lg,useActionState:Lg,useOptimistic:function(t,n){var a=gn();return Je!==null?Tg(a,Je,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Vf,useCacheRefresh:Zg,useEffectEvent:Ig};function $f(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:y({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var td={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=gi(),l=$a(r);l.payload=n,a!=null&&(l.callback=a),n=tr(t,l,r),n!==null&&(ni(n,t,r),Vo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=gi(),l=$a(r);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=tr(t,l,r),n!==null&&(ni(n,t,r),Vo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=gi(),r=$a(a);r.tag=2,n!=null&&(r.callback=n),n=tr(t,r,a),n!==null&&(ni(n,t,a),Vo(n,t,a))}};function t0(t,n,a,r,l,c,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,p):n.prototype&&n.prototype.isPureReactComponent?!Oo(a,r)||!Oo(l,c):!0}function e0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&td.enqueueReplaceState(n,n.state,null)}function Wr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=y({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function n0(t){Xl(t)}function i0(t){console.error(t)}function a0(t){Xl(t)}function _u(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function r0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function ed(t,n,a){return a=$a(a),a.tag=3,a.payload={element:null},a.callback=function(){_u(t,n)},a}function s0(t){return t=$a(t),t.tag=3,t}function o0(t,n,a,r){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){r0(n,a,r)}}var p=a.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(t.callback=function(){r0(n,a,r),typeof l!="function"&&(lr===null?lr=new Set([this]):lr.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function Ay(t,n,a,r,l){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Fr(n,a,l,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?zu():a.alternate===null&&hn===0&&(hn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,r===iu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Bd(t,r,l)),!1;case 22:return a.flags|=65536,r===iu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Bd(t,r,l)),!1}throw Error(s(435,a.tag))}return Bd(t,r,l),zu(),!1}if(Ce)return n=On.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==yf&&(t=Error(s(422),{cause:r}),Fo(bi(t,a)))):(r!==yf&&(n=Error(s(423),{cause:r}),Fo(bi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=bi(r,a),l=ed(t.stateNode,r,l),Df(t,l),hn!==4&&(hn=2)),!1;var c=Error(s(520),{cause:r});if(c=bi(c,a),nl===null?nl=[c]:nl.push(c),hn!==4&&(hn=2),n===null)return!0;r=bi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=ed(a.stateNode,r,t),Df(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(lr===null||!lr.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=s0(l),o0(l,t,a,r),Df(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var nd=Error(s(461)),Sn=!1;function En(t,n,a,r){n.child=t===null?fg(n,null,a,r):kr(n,t.child,a,r)}function l0(t,n,a,r,l){a=a.render;var c=n.ref;if("ref"in r){var p={};for(var b in r)b!=="ref"&&(p[b]=r[b])}else p=r;return zr(n),r=zf(t,n,a,p,c,l),b=Bf(),t!==null&&!Sn?(Hf(t,n,l),Ra(t,n,l)):(Ce&&b&&Ql(n),n.flags|=1,En(t,n,r,l),n.child)}function u0(t,n,a,r,l){if(t===null){var c=a.type;return typeof c=="function"&&!_f(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,c0(t,n,c,r,l)):(t=Zl(a.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!cd(t,l)){var p=c.memoizedProps;if(a=a.compare,a=a!==null?a:Oo,a(p,r)&&t.ref===n.ref)return Ra(t,n,l)}return n.flags|=1,t=ya(c,r),t.ref=n.ref,t.return=n,n.child=t}function c0(t,n,a,r,l){if(t!==null){var c=t.memoizedProps;if(Oo(c,r)&&t.ref===n.ref)if(Sn=!1,n.pendingProps=r=c,cd(t,l))(t.flags&131072)!==0&&(Sn=!0);else return n.lanes=t.lanes,Ra(t,n,l)}return id(t,n,a,r,l)}function f0(t,n,a,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,n.child=null;return d0(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&eu(n,c!==null?c.cachePool:null),c!==null?pg(n,c):Lf(),mg(n);else return r=n.lanes=536870912,d0(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(eu(n,c.cachePool),pg(n,c),ir(),n.memoizedState=null):(t!==null&&eu(n,null),Lf(),ir());return En(t,n,l,a),n.child}function Ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function d0(t,n,a,r,l){var c=Rf();return c=c===null?null:{parent:_n._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&eu(n,null),Lf(),mg(n),t!==null&&Fr(t,n,r,!0),n.childLanes=l,null}function vu(t,n){return n=Su({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function h0(t,n,a){return kr(n,t.child,null,a),t=vu(n,n.pendingProps),t.flags|=2,di(n),n.memoizedState=null,t}function Ry(t,n,a){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ce){if(r.mode==="hidden")return t=vu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ko(null,t);if(Pf(n),(t=en)?(t=B_(t,Ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ya!==null?{id:Qi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},a=Qm(t),a.return=n,n.child=a,Cn=n,en=null)):t=null,t===null)throw Ka(n);return n.lanes=536870912,null}return vu(n,r)}var c=t.memoizedState;if(c!==null){var p=c.dehydrated;if(Pf(n),l)if(n.flags&256)n.flags&=-257,n=h0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Sn||Fr(t,n,a,!1),l=(a&t.childLanes)!==0,Sn||l){if(er.current===null){if(r=tn,r!==null&&(p=Xa(r,a),p!==0&&p!==c.retryLane))throw c.retryLane=p,Lr(t,p),ni(r,t,p),nd;zu()}n=h0(t,n,a)}else t=c.treeContext,en=Ni(p.nextSibling),Cn=n,Ce=!0,Za=null,Ci=!1,t!==null&&$m(n,t),n=vu(n,r),n.flags|=134221824;return n}return t=ya(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ds(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function id(t,n,a,r,l){return zr(n),a=zf(t,n,a,r,void 0,l),r=Bf(),t!==null&&!Sn?(Hf(t,n,l),Ra(t,n,l)):(Ce&&r&&Ql(n),n.flags|=1,En(t,n,a,l),n.child)}function p0(t,n,a,r,l,c){return zr(n),n.updateQueue=null,a=_g(n,r,a,l),gg(t),r=Bf(),t!==null&&!Sn?(Hf(t,n,c),Ra(t,n,c)):(Ce&&r&&Ql(n),n.flags|=1,En(t,n,a,c),n.child)}function m0(t,n,a,r,l){if(zr(n),n.stateNode===null){var c=ys,p=a.contextType;typeof p=="object"&&p!==null&&(c=Ln(p)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=td,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},wf(n),p=a.contextType,c.context=typeof p=="object"&&p!==null?Ln(p):ys,c.state=n.memoizedState,p=a.getDerivedStateFromProps,typeof p=="function"&&($f(n,a,p,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(p=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),p!==c.state&&td.enqueueReplaceState(c,c.state,null),Xo(n,r,c,l),ko(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,F=Wr(a,b);c.props=F;var Q=c.context,lt=a.contextType;p=ys,typeof lt=="object"&&lt!==null&&(p=Ln(lt));var Et=a.getDerivedStateFromProps;lt=typeof Et=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,lt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||Q!==p)&&e0(n,c,r,p),Ja=!1;var Z=n.memoizedState;c.state=Z,Xo(n,r,c,l),ko(),Q=n.memoizedState,b||Z!==Q||Ja?(typeof Et=="function"&&($f(n,a,Et,r),Q=n.memoizedState),(F=Ja||t0(n,a,F,r,Z,Q,p))?(lt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),c.props=r,c.state=Q,c.context=p,r=F):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Nf(t,n),p=n.memoizedProps,lt=Wr(a,p),c.props=lt,Et=n.pendingProps,Z=c.context,Q=a.contextType,F=ys,typeof Q=="object"&&Q!==null&&(F=Ln(Q)),b=a.getDerivedStateFromProps,(Q=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==Et||Z!==F)&&e0(n,c,r,F),Ja=!1,Z=n.memoizedState,c.state=Z,Xo(n,r,c,l),ko();var rt=n.memoizedState;p!==Et||Z!==rt||Ja||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof b=="function"&&($f(n,a,b,r),rt=n.memoizedState),(lt=Ja||t0(n,a,lt,r,Z,rt,F)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,rt,F),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,rt,F)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=rt),c.props=r,c.state=rt,c.context=F,r=lt):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Ds(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=kr(n,t.child,null,l),n.child=kr(n,null,a,l)):En(t,n,a,l),n.memoizedState=c.state,t=n.child):t=Ra(t,n,l),t}function g0(t,n,a,r){return Pr(),n.flags|=256,En(t,n,a,r),n.child}var ad={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function rd(t){return{baseLanes:t,cachePool:rg()}}function sd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=mi),t}function _0(t,n,a){var r=n.pendingProps,l=!1,c=(n.flags&128)!==0,p;if((p=c)||(p=t!==null&&t.memoizedState===null?!1:(Pn.current&2)!==0),p&&(l=!0,n.flags&=-129),p=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ce){if(l?nr(n):ir(),(t=en)?(t=B_(t,Ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ya!==null?{id:Qi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},a=Qm(t),a.return=n,n.child=a,Cn=n,en=null)):t=null,t===null)throw Ka(n);return rh(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,l?(ir(),l=n.mode,c=Su({mode:"hidden",children:c},l),r=Or(r,l,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=rd(a),r.childLanes=sd(t,p,a),n.memoizedState=ad,Ko(null,r)):(nr(n),od(n,c))}var b=t.memoizedState;if(b!==null){var F=b.dehydrated;if(F!==null)return Cy(t,n,c,p,r,F,b,a)}return l?(ir(),l=r.fallback,c=n.mode,b=t.child,F=b.sibling,r=ya(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,F!==null?l=ya(F,l):(l=Or(l,c,a,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Ko(null,r),r=n.child,l=t.child.memoizedState,l===null?l=rd(a):(c=l.cachePool,c!==null?(b=_n._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=rg(),l={baseLanes:l.baseLanes|a,cachePool:c}),r.memoizedState=l,r.childLanes=sd(t,p,a),n.memoizedState=ad,Ko(t.child,r)):(nr(n),a=t.child,t=a.sibling,a=ya(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(p=n.deletions,p===null?(n.deletions=[t],n.flags|=16):p.push(t)),n.child=a,n.memoizedState=null,a)}function od(t,n){return n=Su({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Su(t,n){return t=Jn(22,t,null,n),t.lanes=0,t}function xu(t,n,a){return kr(n,t.child,null,a),t=od(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Cy(t,n,a,r,l,c,p,b){if(a)return n.flags&256?(nr(n),n.flags&=-257,xu(t,n,b)):n.memoizedState!==null?(ir(),n.child=t.child,n.flags|=128,null):(ir(),c=l.fallback,p=n.mode,l=Su({mode:"visible",children:l.children},p),c=Or(c,p,b,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,kr(n,t.child,null,b),l=n.child,l.memoizedState=rd(b),l.childLanes=sd(t,r,b),n.memoizedState=ad,Ko(null,l));if(nr(n),rh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var F=r.dgst;return r=F,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Fo({value:l,source:null,stack:null})),xu(t,n,b)}if(Sn||Fr(t,n,b,!1),r=(b&t.childLanes)!==0,Sn||r){if(er.current!==null)return xu(t,n,b);if(r=tn,r!==null&&(l=Xa(r,b),l!==0&&l!==p.retryLane))throw p.retryLane=l,Lr(t,l),ni(r,t,l),nd;return ah(c)||zu(),xu(t,n,b)}return ah(c)?(n.flags|=192,n.child=t.child,null):(t=p.treeContext,en=Ni(c.nextSibling),Cn=n,Ce=!0,Za=null,Ci=!1,t!==null&&$m(n,t),n=od(n,l.children),n.flags|=134221824,n)}function v0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Jl(t.return,n,a)}function S0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ou(a)===null&&(n=t),t=t.sibling}return n}function yu(t,n,a,r,l,c){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:l,treeForkCount:c}:(p.isBackwards=n,p.rendering=null,p.renderingStartTime=0,p.last=r,p.tail=a,p.tailMode=l,p.treeForkCount=c)}function ld(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ud(t,n,a){var r=n.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var p=Pn.current;if(n.flags&128)return Wo(n,p),null;var b=(p&2)!==0;if(b?(p=p&1|2,n.flags|=128):p&=1,Wo(n,p),l==="backwards"&&t!==null?(ld(t),En(t,n,r,a),ld(t)):En(t,n,r,a),r=Ce?Io:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&v0(t,a,n);else if(t.tag===19)v0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=S0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,ld(n)),yu(n,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&ou(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}yu(n,!0,a,null,c,r);break;case"together":yu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=S0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),yu(n,!1,l,a,c,r)}return n.child}function x0(t,n,a){var r=n.pendingProps;return Qa(n,n.type,r.value),En(t,n,r.children,a),n.child}function Ra(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),or|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Fr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ya(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ya(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function cd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function wy(t,n,a){switch(n.tag){case 3:te(n,n.stateNode.containerInfo),Qa(n,_n,t.memoizedState.cache),Pr();break;case 27:case 5:ie(n);break;case 4:te(n,n.stateNode.containerInfo);break;case 10:Qa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Pf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return nr(n),n.flags|=128,null;r=Fr(t,n,a,!1);var l=n.child.childLanes;return r||(a&l)!==0?_0(t,n,a):(nr(n),t=Ra(t,n,a),t!==null?t.sibling:null)}nr(n);break;case 19:if(n.flags&128)return ud(t,n,a);if(l=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Fr(t,n,a,!1),r=(a&n.childLanes)!==0),l){if(r)return ud(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Wo(n,Pn.current),r)break;return null;case 22:return n.lanes=0,f0(t,n,a,n.pendingProps);case 24:Qa(n,_n,t.memoizedState.cache)}return Ra(t,n,a)}function y0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Sn=!0;else{if(!cd(t,a)&&(n.flags&128)===0)return Sn=!1,wy(t,n,a);Sn=(t.flags&131072)!==0}else Sn=!1,Ce&&(n.flags&1048576)!==0&&Jm(n,Io,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Gr(n.elementType),n.type=t,typeof t=="function")_f(t)?(r=Wr(t,r),n.tag=1,n=m0(null,n,t,r,a)):(n.tag=0,n=id(null,n,t,r,a));else{if(t!=null){var l=t.$$typeof;if(l===Y){n.tag=11,n=l0(null,n,t,r,a);break t}else if(l===tt){n.tag=14,n=u0(null,n,t,r,a);break t}else if(l===st){n.tag=10,n.type=t,n=x0(null,n,a);break t}}throw n=Rt(t)||t,Error(s(306,n,""))}}return n;case 0:return id(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,l=Wr(r,n.pendingProps),m0(t,n,r,l,a);case 3:t:{if(te(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;l=c.element,Nf(t,n),Xo(n,r,null,a);var p=n.memoizedState;if(r=p.cache,Qa(n,_n,r),r!==c.cache&&Tf(n,[_n],a,!0),ko(),r=p.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:p.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=g0(t,n,r,a);break t}else if(r!==l){l=bi(Error(s(424)),n),Fo(l),n=g0(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,en=Ni(t.firstChild),Cn=n,Ce=!0,Za=null,Ci=!0,a=fg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Pr(),r===l){n=Ra(t,n,a);break t}En(t,n,r,a)}n=n.child}return n;case 26:return Ds(t,n),t===null?(a=q_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ce||(n.stateNode=b_(n.type,n.pendingProps,xt.current,n)):n.memoizedState=q_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ie(n),t===null&&Ce&&(r=n.stateNode=V_(n.type,n.pendingProps,xt.current),Cn=n,Ci=!0,l=en,fr(n.type)?(sh=l,en=Ni(r.firstChild)):en=l),En(t,n,n.pendingProps.children,a),Ds(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ce&&((l=r=en)&&(r=EM(r,n.type,n.pendingProps,Ci),r!==null?(n.stateNode=r,Cn=n,en=Ni(r.firstChild),Ci=!1,l=!0):l=!1),l||Ka(n)),ie(n),l=n.type,c=n.pendingProps,p=t!==null?t.memoizedProps:null,r=c.children,jd(l,c)?r=null:p!==null&&jd(l,p)&&(n.flags|=32),n.memoizedState!==null&&(l=zf(t,n,vy,null,null,a),Ks._currentValue=l),Ds(t,n),En(t,n,r,a),n.child;case 6:return t===null&&Ce&&((t=a=en)&&(a=TM(a,n.pendingProps,Ci),a!==null?(n.stateNode=a,Cn=n,en=null,t=!0):t=!1),t||Ka(n)),null;case 13:return _0(t,n,a);case 4:return te(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=kr(n,null,r,a):En(t,n,r,a),n.child;case 11:return l0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Ds(t,n),En(t,n,r,a),n.child;case 8:return En(t,n,n.pendingProps.children,a),n.child;case 12:return En(t,n,n.pendingProps.children,a),n.child;case 10:return x0(t,n,a);case 9:return l=n.type._context,r=n.pendingProps.children,zr(n),l=Ln(l),r=r(l),n.flags|=1,En(t,n,r,a),n.child;case 14:return u0(t,n,n.type,n.pendingProps,a);case 15:return c0(t,n,n.type,n.pendingProps,a);case 19:return ud(t,n,a);case 31:return Ry(t,n,a);case 22:return f0(t,n,a,n.pendingProps);case 24:return zr(n),r=Ln(_n),t===null?(l=Rf(),l===null&&(l=tn,c=bf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:r,cache:l},wf(n),Qa(n,_n,l)):((t.lanes&a)!==0&&(Nf(t,n),Xo(n,null,null,a),ko()),l=t.memoizedState,c=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Qa(n,_n,r)):(r=c.cache,Qa(n,_n,r),r!==l.cache&&Tf(n,[_n],a,!0))),En(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Ce&&Ql(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Ds(t,n),En(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ca(t){t.flags|=4}function fd(t,n,a,r,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Q_(n,r):Q_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(n_())t.flags|=8192;else throw Vr=iu,Cf}else t.flags&=-16777217}function M0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!j_(n))if(n_())t.flags|=8192;else throw Vr=iu,Cf}function Mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?us():536870912,t.lanes|=n,Is|=n)}function Qo(t,n){if(!Ce)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function nn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Ny(t,n,a){var r=n.pendingProps;switch(xf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(n),null;case 1:return nn(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ta(_n),P(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ts(n)?Ca(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Mf())),nn(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(Ca(n),c!==null?(nn(n),M0(n,c)):(nn(n),fd(n,l,null,r,a))):c?c!==t.memoizedState?(Ca(n),nn(n),M0(n,c)):(nn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ca(n),nn(n),fd(n,l,t,r,a)),null;case 27:if(ce(n),a=xt.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return nn(n),n.subtreeFlags&=-33554433,null}t=sn.current,Ts(n)?tg(n):(t=V_(l,r,a),n.stateNode=t,Ca(n))}return nn(n),n.subtreeFlags&=-33554433,null;case 5:if(ce(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return nn(n),n.subtreeFlags&=-33554433,null}if(c=sn.current,Ts(n))tg(n);else{var p=ol(xt.current);switch(c){case 1:c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=p.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?p.createElement("select",{is:r.is}):p.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?p.createElement(l,{is:r.is}):p.createElement(l)}}c[Mn]=n,c[Un]=r;t:for(p=n.child;p!==null;){if(p.tag===5||p.tag===6)c.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break t;for(;p.sibling===null;){if(p.return===null||p.return===n)break t;p=p.return}p.sibling.return=p.return,p=p.sibling}n.stateNode=c;t:switch(Fn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ca(n)}}return nn(n),n.subtreeFlags&=-33554433,fd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=xt.current,Ts(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,l=Cn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Mn]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||y_(t.nodeValue,a)),t||Ka(n,!0)}else t=ol(t).createTextNode(r),t[Mn]=n,n.stateNode=t}return nn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Ts(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Mn]=n}else Pr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),t=!1}else a=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(di(n),n):(di(n),null);if((n.flags&128)!==0)throw Error(s(558))}return nn(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Ts(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Mn]=n}else Pr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),l=!1}else l=Mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(di(n),n):(di(n),null)}return di(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Mu(n,n.updateQueue),nn(n),null);case 4:return P(),t===null&&qd(n.stateNode.containerInfo),n.flags|=67108864,nn(n),null;case 10:return Ta(n.type),nn(n),null;case 19:if(If(n),r=n.memoizedState,r===null)return nn(n),null;if(l=(n.flags&128)!==0,c=r.rendering,c===null)if(l)Qo(r,!1);else{if(hn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=ou(t),c!==null){for(n.flags|=128,Qo(r,!1),t=c.updateQueue,n.updateQueue=t,Mu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Km(a,t),a=a.sibling;return Wo(n,Pn.current&1|2),Ce&&Ma(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&pt()>Ou&&(n.flags|=128,l=!0,Qo(r,!1),n.lanes=4194304)}else{if(!l)if(t=ou(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,Mu(n,t),Qo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Ce)return nn(n),null}else 2*pt()-r.renderingStartTime>Ou&&a!==536870912&&(n.flags|=128,l=!0,Qo(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=pt(),t.sibling=null,c=Pn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Ce?Wo(n,c):(a=c,ue(On,n),ue(Pn,a),Gn===null&&(Gn=n)),Ce&&Ma(n,r.treeForkCount),t}return nn(n),null;case 22:case 23:return di(n),Of(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(nn(n),n.subtreeFlags&6&&(n.flags|=8192)):nn(n),a=n.updateQueue,a!==null&&Mu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Le(Hr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ta(_n),nn(n),null;case 25:return null;case 30:return n.flags|=33554432,nn(n),null}throw Error(s(156,n.tag))}function Dy(t,n){switch(xf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ta(_n),P(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ce(n),null;case 31:if(n.memoizedState!==null){if(di(n),n.alternate===null)throw Error(s(340));Pr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(di(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Pr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return If(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return P(),null;case 10:return Ta(n.type),null;case 22:case 23:return di(n),Of(),t!==null&&Le(Hr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ta(_n),null;case 25:return null;default:return null}}function E0(t,n){switch(xf(n),n.tag){case 3:Ta(_n),P();break;case 26:case 27:case 5:ce(n);break;case 4:P();break;case 31:n.memoizedState!==null&&di(n);break;case 13:di(n);break;case 19:If(n);break;case 10:Ta(n.type);break;case 22:case 23:di(n),Of(),t!==null&&Le(Hr);break;case 24:Ta(_n)}}function jo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&t)===t){r=void 0;var c=a.create,p=a.inst;r=c(),p.destroy=r}a=a.next}while(a!==l)}}catch(b){Ke(n,n.return,b)}}function ar(t,n,a){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var p=r.inst,b=p.destroy;if(b!==void 0){p.destroy=void 0,l=n;var F=a,Q=b;try{Q()}catch(lt){Ke(l,F,lt)}}}r=r.next}while(r!==c)}}catch(lt){Ke(n,n.return,lt)}}function T0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{hg(n,a)}catch(r){Ke(t,t.return,r)}}}function b0(t,n,a){a.props=Wr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ke(t,n,r)}}function Ji(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=Sa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=U_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var p=new _i(t);_(t.child,!1,yM,p,void 0,void 0),t.stateNode=p}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Ke(t,n,b)}}function In(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(l){Ke(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ke(t,n,l)}else a.current=null}function Eu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)z_(t.stateNode,n[a])}function A0(t){for(var n=t.return;n!==null&&(hd(n)&&z_(t.stateNode,n.stateNode),!dd(n));)n=n.return}function Jo(t){for(var n=t.return;n!==null&&(hd(n)&&MM(t.stateNode,n.stateNode),!dd(n));)n=n.return}function dd(t){return t.tag===5||t.tag===3||t.tag===27}function hd(t){return t&&t.tag===7&&t.stateNode!==null}function pd(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(l){Ke(t,t.return,l)}}function md(t,n,a){try{var r=t.stateNode;iM(r,t.type,a,n),r[Un]=n}catch(l){Ke(t,t.return,l)}}function R0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&fr(t.type)||t.tag===4}function gd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||R0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&fr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _d(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ki)),Eu(t,r),pe=!0;else if(l!==4&&(l===27&&(Eu(t,r),r=null,fr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(_d(t,n,a,r),t=t.sibling;t!==null;)_d(t,n,a,r),t=t.sibling}function Tu(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),Eu(t,r),pe=!0;else if(l!==4&&(l===27&&(Eu(t,r),r=null,fr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Tu(t,n,a,r),t=t.sibling;t!==null;)Tu(t,n,a,r),t=t.sibling}function C0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Fn(n,r,a),n[Mn]=t,n[Un]=a}catch(c){Ke(t,t.return,c)}}var bu=!1,hi=null;function w0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(bu=!0)}var $i=null;function N0(){var t=$i;return $i=null,t}var $n=0;function Us(t,n,a,r,l){return $n=0,D0(t.child,n,a,r,l)}function D0(t,n,a,r,l){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(r!==null){var b=th(p);r.push(b),b.view&&(c=!0)}else c||th(p).view&&(c=!0);bu=!0,N_(p,$n===0?n:n+"_"+$n,a),$n++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||D0(t.child,n,a,r,l)&&(c=!0));t=t.sibling}return c}function ta(t,n){for(;t!==null;)t.tag===5?D_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ta(t.child,n)),t=t.sibling}function Au(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Au(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=xa(n.default,n.share),n!=="none"&&(Us(t,a,n,null,!1)||ta(t.child,!1))}t=t.sibling}}function vd(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,l=Sa(r,a),c=xa(r.default,a.paired?r.share:r.enter);c!=="none"?Us(t,l,c,null,!1)?(Au(t),a.paired||n||Hs(t,r.onEnter)):ta(t.child,!1):Au(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)vd(t,n),t=t.sibling;else Au(t)}function Sd(t){if(hi!==null&&hi.size!==0){var n=hi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var c=xa(a.default,a.share);if(c!=="none"&&(Us(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Hs(t,a.onShare)):ta(t.child,!1)),n.delete(r),n.size===0)break}}}Sd(t)}t=t.sibling}}}function xd(t){if(t.tag===30){var n=t.memoizedProps,a=Sa(n,t.stateNode),r=hi!==null?hi.get(a):void 0,l=xa(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(Us(t,a,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,hi.delete(a),Hs(t,n.onShare)):Hs(t,n.onExit):ta(t.child,!1)),hi!==null&&Sd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xd(t),t=t.sibling;else hi!==null&&Sd(t)}function U0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Sa(n,t.stateNode);n=xa(n.default,n.update),t.flags&=-5,n!=="none"&&Us(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&U0(t);t=t.sibling}}function yd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ta(t.child,!1))}yd(t)}t=t.sibling}}function Ru(t){if(t.tag===30)t.stateNode.paired=null,ta(t.child,!1),yd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ru(t),t=t.sibling;else yd(t)}function L0(t){for(t=t.child;t!==null;)t.tag===30?ta(t.child,!1):(t.subtreeFlags&33554432)!==0&&L0(t),t=t.sibling}function Md(t,n,a,r,l,c,p){for(var b=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(c!==null&&$n<c.length){var Q=c[$n],lt=th(F);(Q.view||lt.view)&&(b=!0);var Et;if(Et=(t.flags&4)===0)if(lt.clip)Et=!0;else{Et=Q.rect;var Z=lt.rect;Et=Et.y!==Z.y||Et.x!==Z.x||Et.height!==Z.height||Et.width!==Z.width}Et&&(t.flags|=4),lt.abs?lt=!Q.abs:(Q=Q.rect,lt=lt.rect,lt=Q.height!==lt.height||Q.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&N_(F,$n===0?a:a+"_"+$n,l),b&&(t.flags&4)!==0||($i===null&&($i=[]),$i.push(F,$n===0?r:r+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&p?t.flags|=n.flags&32:Md(t,n.child,a,r,l,c,p)&&(b=!0));n=n.sibling}return b}function O0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,l=Sa(a,r),c=xa(a.default,a.update),p;p=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;$n=0,l=Md(r,b,l,l,c,p,!1),(t.flags&4)!==0&&l&&Hs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&O0(t);t=t.sibling}}var wn=!1,We=!1,ea=!1,Ed=!1,P0=typeof WeakSet=="function"?WeakSet:Set,Nn=null,na=!1,$o=!1,Cu=!1,Td=!1;function Uy(t,n,a){if(t=t.containerInfo,Kd=Qs,t=Bm(t),cf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{r.nodeType,p.nodeType}catch{r=null;break t}var b=0,F=-1,Q=-1,lt=0,Et=0,Z=t,rt=null;e:for(;;){for(var Xt;Z!==r||c!==0&&Z.nodeType!==3||(F=b+c),Z!==p||l!==0&&Z.nodeType!==3||(Q=b+l),Z.nodeType===3&&(b+=Z.nodeValue.length),(Xt=Z.firstChild)!==null;)rt=Z,Z=Xt;for(;;){if(Z===t)break e;if(rt===r&&++lt===c&&(F=b),rt===p&&++Et===l&&(Q=b),(Xt=Z.nextSibling)!==null)break;Z=rt,rt=Z.parentNode}Z=Xt}r=F===-1||Q===-1?null:{start:F,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(Qd={focusedElem:t,selectionRange:r},Qs=!1,a=(a&335544064)===a,Nn=n,n=a?9270:1024;Nn!==null;){if(t=Nn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&xd(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&w0(t),wu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&xd(r),wu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&w0(t),wu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Nn=r):(a&&U0(t),wu(a))}}hi=null}function wu(t){for(;Nn!==null;){var n=Nn,a=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){a=void 0,l=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var p=Wr(n.type,l);a=c.getSnapshotBeforeUpdate(p,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ke(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)ih(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ih(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=Sa(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=xa(l.default,l.update),l!=="none"&&Us(r,a,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Nn=r;break}Nn=n.return}}function I0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ia(t,a),r&4&&jo(5,a);break;case 1:if(ia(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(p){Ke(a,a.return,p)}else{var l=Wr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(p){Ke(a,a.return,p)}}r&64&&T0(a),r&512&&Ji(a,a.return);break;case 3:if(ia(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{hg(t,n)}catch(p){Ke(a,a.return,p)}}break;case 27:n===null&&r&4&&C0(a);case 26:case 5:ia(t,a),n===null&&r&4&&pd(a),r&512&&Ji(a,a.return);break;case 12:ia(t,a);break;case 31:ia(t,a),r&4&&H0(t,a);break;case 13:ia(t,a),r&4&&G0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Xy.bind(null,a),bM(t,a))));break;case 22:if(r=a.memoizedState!==null||wn,!r){var c=n!==null&&n.memoizedState!==null||We;n=wn,l=We,wn=r,(We=c)&&!l?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Hi(t,a,r)):ia(t,a),wn=n,We=l}break;case 30:ia(t,a),r&512&&Ji(a,a.return);break;case 7:r&512&&Ji(a,a.return);default:ia(t,a)}}function bd(t,n){for(t=t.child;t!==null;)F0(t,n),t=t.sibling}function F0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,p=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(F){Ke(t,t.return,F)}Ad(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,pe=!0}catch(F){Ke(t,t.return,F)}break;case 18:try{var b=t.stateNode;n?w_(b,!0):w_(t.stateNode,!1)}catch(F){Ke(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&bd(t,n);break;default:bd(t,n)}}function Ad(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:F0(a,r);break t;case 22:a.memoizedState===null&&Ad(a,r);break t;default:Ad(a,r)}}t=t.sibling}}function z0(t){var n=t.alternate;n!==null&&(t.alternate=null,z0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Pt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var rn=null,ti=!1;function zi(t,n,a){for(a=a.child;a!==null;)B0(t,n,a),a=a.sibling}function B0(t,n,a){if(le&&typeof le.onCommitFiberUnmount=="function")try{le.onCommitFiberUnmount(re,a)}catch{}switch(a.tag){case 26:We||In(a,n),zi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!We&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:We||In(a,n),Jo(a);var r=rn,l=ti;fr(a.type)&&(rn=a.stateNode,ti=!1),zi(t,n,a),k_(a.stateNode,a.type,a.memoizedProps),rn=r,ti=l;break;case 5:We||In(a,n),Jo(a);case 6:if(a.tag===6&&Jo(a),r=rn,l=ti,rn=null,zi(t,n,a),rn=r,ti=l,rn!==null)if(ti)try{(rn.nodeType===9?rn.body:rn.nodeName==="HTML"?rn.ownerDocument.body:rn).removeChild(a.stateNode),pe=!0}catch(c){Ke(a,n,c)}else try{rn.removeChild(a.stateNode),pe=!0}catch(c){Ke(a,n,c)}break;case 18:rn!==null&&(ti?(t=rn,C_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),js(t)):C_(rn,a.stateNode));break;case 4:r=rn,l=ti,rn=a.stateNode.containerInfo,ti=!0,zi(t,n,a),rn=r,ti=l;break;case 0:case 11:case 14:case 15:ar(2,a,n),We||ar(4,a,n),zi(t,n,a);break;case 1:We||(In(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&b0(a,n,r)),zi(t,n,a);break;case 21:zi(t,n,a);break;case 22:We=(r=We)||a.memoizedState!==null,zi(t,n,a),We=r;break;case 30:In(a,n),zi(t,n,a);break;case 7:We||In(a,n),zi(t,n,a);break;default:zi(t,n,a)}}function H0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{js(t)}catch(a){Ke(n,n.return,a)}}}function G0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{js(t)}catch(a){Ke(n,n.return,a)}}function Ly(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new P0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new P0),n;default:throw Error(s(435,t.tag))}}function Nu(t,n){var a=Ly(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var l=Wy.bind(null,t,r);r.then(l,l)}})}function Yn(t,n,a){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],p=t,b=n,F=b;t:for(;F!==null;){switch(F.tag){case 27:if(fr(F.type)){rn=F.stateNode,ti=!1;break t}break;case 5:rn=F.stateNode,ti=!1;break t;case 3:case 4:rn=F.stateNode.containerInfo,ti=!0;break t}F=F.return}if(rn===null)throw Error(s(160));B0(p,b,c),rn=null,ti=!1,p=c.alternate,p!==null&&(p.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)V0(n,t,a),n=n.sibling}var Bi=null;function V0(t,n,a){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var p=r[c];p.ref.impl=p.nextImpl}Yn(n,t,a),Zn(t),l&4&&(ar(3,t,t.return),jo(3,t),ar(5,t,t.return));break;case 1:Yn(n,t,a),Zn(t),l&512&&(We||r===null||In(r,r.return)),l&64&&wn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Bi,Yn(n,t,a),Zn(t),l&512&&(We||r===null||In(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(wn)t.stateNode=b_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Ot]||r[Mn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Fn(r,n,a),r[Mn]=t,Gt(r),n=r;break t;case"link":if(c=K_("link","href",l).get(n+(a.href||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(p,1);break e}}r=l.createElement(n),Fn(r,n,a),l.head.appendChild(r);break;case"meta":if(c=K_("meta","content",l).get(n+(a.content||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(p,1);break e}}r=l.createElement(n),Fn(r,n,a),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Mn]=t,Gt(r),n=r}t.stateNode=n}else wn||ch(c,t.type,t.stateNode);else t.stateNode=Z_(c,a,t.memoizedProps);else l!==a?(l===null?(n=r.stateNode,n===null||We||n.parentNode.removeChild(n)):l.count--,a===null?wn||ch(c,t.type,t.stateNode):Z_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&md(t,t.memoizedProps,r.memoizedProps);break;case 27:Yn(n,t,a),Zn(t),l&512&&(We||r===null||In(r,r.return)),r!==null&&l&4&&md(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ea,ea=!1,Yn(n,t,a),ea=c,Zn(t),l&512&&(We||r===null||In(r,r.return)),t.flags&32){n=t.stateNode;try{ps(n,""),pe=!0}catch(lt){Ke(t,t.return,lt)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,md(t,n,r!==null?r.memoizedProps:n)),l&1024&&(Ed=!0);break;case 6:if(Yn(n,t,a),Zn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,pe=!0}catch(lt){Ke(t,t.return,lt)}}break;case 3:if(pe=!1,Wu=null,c=Bi,Bi=ll(n.containerInfo),Yn(n,t,a),Bi=c,Zn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{js(n.containerInfo)}catch(lt){Ke(t,t.return,lt)}Ed&&(Ed=!1,k0(t)),pe=!1;break;case 4:l=ea,ea=wn,r=Nr(),c=Bi,Bi=ll(t.stateNode.containerInfo),Yn(n,t,a),Zn(t),Bi=c,pe&&$o&&(Cu=!0),pe=r,ea=l;break;case 12:Yn(n,t,a),Zn(t);break;case 31:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nu(t,n)));break;case 13:Yn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Lu=pt()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nu(t,n)));break;case 22:c=t.memoizedState!==null,p=r!==null&&r.memoizedState!==null;var b=wn,F=We,Q=ea;wn=b||c,ea=Q||c,We=F||p,Yn(n,t,a),We=F,ea=Q,wn=b,Zn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||p||wn||We||(n=p||We,a=wn,r=We,wn=c||wn,We=n,rr(t,2),wn=a,We=r),!c&&ea||bd(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Nu(t,a))));break;case 19:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Nu(t,n)));break;case 30:l&512&&(We||r===null||In(r,r.return)),l=Nr(),c=$o,p=(a&335544064)===a,b=t.memoizedProps,$o=p&&xa(b.default,b.update)!=="none",Yn(n,t,a),Zn(t),p&&r!==null&&pe&&(t.flags|=4),$o=c,pe=l;break;case 21:break;case 7:l&512&&(We||r===null||In(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Yn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(R0(r)){a=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(hd(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(dd(l))break;l=l.return}var p=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,F=gd(t);Tu(t,F,b,p);break;case 5:var Q=a.stateNode;a.flags&32&&(ps(Q,""),a.flags&=-33);var lt=gd(t);Tu(t,lt,Q,p);break;case 3:case 4:var Et=a.stateNode.containerInfo,Z=gd(t);_d(t,Z,Et,p);break;default:throw Error(s(161))}}catch(rt){Ke(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function k0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;k0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Qs=!0,n.reset(),Qs=!1),t=t.sibling}}function Ls(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)X0(n,t),n=n.sibling;else O0(n)}function X0(t,n){var a=t.alternate;if(a===null)vd(t,!1);else switch(t.tag){case 3:if(Td=na=!1,N0(),Ls(n,t),!na&&!Cu){if(t=$i,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var l=t[r+1];D_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Td=!0}$i=null;break;case 5:Ls(n,t);break;case 4:r=na,na=!1,Ls(n,t),na&&(Cu=!0),na=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?vd(t,!1):Ls(n,t));break;case 30:r=na,l=N0(),na=!1,Ls(n,t),na&&(t.flags|=4);var c=t.memoizedProps,p=t.stateNode;n=Sa(c,p),p=Sa(a.memoizedProps,p);var b=xa(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,$n=0,n=Md(t,a,n,p,b,c,!0),$n!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Hs(t,t.memoizedProps.onUpdate),$i=l):l!==null&&(l.push.apply(l,$i),$i=l),na=(t.flags&32)!==0?!0:r;break;default:Ls(n,t)}}function ia(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)I0(t,n.alternate,n),n=n.sibling}function rr(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ar(4,a,a.return),rr(a,r);break;case 1:In(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&b0(a,a.return,l),rr(a,r);break;case 27:(r&2)!==0&&k_(a.stateNode,a.type,a.memoizedProps);case 5:In(a,a.return),a.tag!==5&&a.tag!==27||Jo(a),rr(a,r);break;case 6:Jo(a);break;case 26:In(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||We||l.parentNode.removeChild(l),rr(a,r);break;case 22:a.memoizedState===null&&rr(a,r);break;case 30:In(a,a.return),rr(a,r);break;case 7:In(a,a.return);default:rr(a,r)}t=t.sibling}}function Hi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,l=t,c=n,p=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Hi(l,c,a),jo(4,c);break;case 1:if(Hi(l,c,a),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(lt){Ke(r,r.return,lt)}if(r=c,l=r.updateQueue,l!==null){var F=r.stateNode;try{var Q=l.shared.hiddenCallbacks;if(Q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Q.length;l++)dg(Q[l],F)}catch(lt){Ke(r,r.return,lt)}}b&&p&64&&T0(c),Ji(c,c.return);break;case 27:(a&2)!==0&&C0(c);case 5:c.tag!==5&&c.tag!==27||A0(c),Hi(l,c,a),b&&r===null&&p&4&&pd(c),Ji(c,c.return);break;case 6:A0(c);break;case 26:F=c.stateNode,c.memoizedState!==null||F===null||wn||ch(ll(F.ownerDocument),c.type,F),Hi(l,c,a),b&&r===null&&p&4&&pd(c),Ji(c,c.return);break;case 12:Hi(l,c,a);break;case 31:Hi(l,c,a),b&&p&4&&H0(l,c);break;case 13:Hi(l,c,a),b&&p&4&&G0(l,c);break;case 22:c.memoizedState===null&&Hi(l,c,a),Ji(c,c.return);break;case 30:Hi(l,c,a),Ji(c,c.return);break;case 7:Ji(c,c.return);default:Hi(l,c,a)}n=n.sibling}}function Rd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&zo(a))}function Cd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&zo(t))}function wi(t,n,a,r){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)W0(t,n,a,r),n=n.sibling;else l&&L0(n)}function W0(t,n,a,r){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ru(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:wi(t,n,a,r),c&2048&&jo(9,n);break;case 1:wi(t,n,a,r);break;case 3:wi(t,n,a,r),l&&Td&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&zo(c)));break;case 12:if(c&2048){wi(t,n,a,r),c=n.stateNode;try{var p=n.memoizedProps,b=p.id,F=p.onPostCommit;typeof F=="function"&&F(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){Ke(n,n.return,Q)}}else wi(t,n,a,r);break;case 31:wi(t,n,a,r);break;case 13:wi(t,n,a,r);break;case 23:break;case 22:p=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&Ru(b),p._visibility&2?wi(t,n,a,r):tl(t,n)):(l&&b!==null&&b.memoizedState!==null&&Ru(n),p._visibility&2?wi(t,n,a,r):(p._visibility|=2,Os(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Rd(b,n);break;case 24:wi(t,n,a,r),c&2048&&Cd(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(ta(c.child,!0),ta(n.child,!0))),wi(t,n,a,r);break;default:wi(t,n,a,r)}}function Os(t,n,a,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,p=n,b=a,F=r,Q=p.flags;switch(p.tag){case 0:case 11:case 15:Os(c,p,b,F,l),jo(8,p);break;case 23:break;case 22:var lt=p.stateNode;p.memoizedState!==null?lt._visibility&2?Os(c,p,b,F,l):tl(c,p):(lt._visibility|=2,Os(c,p,b,F,l)),l&&Q&2048&&Rd(p.alternate,p);break;case 24:Os(c,p,b,F,l),l&&Q&2048&&Cd(p.alternate,p);break;default:Os(c,p,b,F,l)}n=n.sibling}}function tl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,l=r.flags;switch(r.tag){case 22:tl(a,r),l&2048&&Rd(r.alternate,r);break;case 24:tl(a,r),l&2048&&Cd(r.alternate,r);break;default:tl(a,r)}n=n.sibling}}var qr=8192;function Yr(t,n,a){if(t.subtreeFlags&qr)for(t=t.child;t!==null;)q0(t,n,a),t=t.sibling}function q0(t,n,a){switch(t.tag){case 26:Yr(t,n,a),t.flags&qr&&(t.memoizedState!==null?BM(a,Bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&$_(a,t)));break;case 5:Yr(t,n,a),t.flags&qr&&(t=t.stateNode,(n&335544128)===n&&$_(a,t));break;case 3:case 4:var r=Bi;Bi=ll(t.stateNode.containerInfo),Yr(t,n,a),Bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=qr,qr=16777216,Yr(t,n,a),qr=r):Yr(t,n,a));break;case 30:if((t.flags&qr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,hi===null&&(hi=new Map),hi.set(r,l)}Yr(t,n,a);break;default:Yr(t,n,a)}}function Y0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function el(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Nn=r,K0(r,t)}Y0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Z0(t),t=t.sibling}function Z0(t){switch(t.tag){case 0:case 11:case 15:el(t),t.flags&2048&&ar(9,t,t.return);break;case 3:el(t);break;case 12:el(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Du(t)):el(t);break;default:el(t)}}function Du(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Nn=r,K0(r,t)}Y0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ar(8,n,n.return),Du(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Du(n));break;default:Du(n)}t=t.sibling}}function K0(t,n){for(;Nn!==null;){var a=Nn;switch(a.tag){case 0:case 11:case 15:ar(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:zo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Nn=r;else t:for(a=t;Nn!==null;){r=Nn;var l=r.sibling,c=r.return;if(z0(r),r===a){Nn=null;break t}if(l!==null){l.return=c,Nn=l;break t}Nn=c}}}var Oy={getCacheForType:function(t){var n=Ln(_n),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Ln(_n).controller.signal}},Py=typeof WeakMap=="function"?WeakMap:Map,Xe=0,tn=null,we=null,De=0,Ze=0,pi=null,sr=!1,Ps=!1,wd=!1,wa=0,hn=0,or=0,Zr=0,Uu=0,mi=0,Is=0,nl=null,ei=null,Nd=!1,Lu=0,Q0=0,Ou=1/0,Pu=null,lr=null,cn=0,Gi=null,Kr=null,aa=0,Dd=0,Ud=null,j0=null,Fs=null,zs=null,Bs=null,il=0,Iu=null;function gi(){return(Xe&2)!==0&&De!==0?De&-De:bt.T!==null?Vd():Ao()}function J0(){if(mi===0)if((De&536870912)===0||Ce){var t=ui;ui<<=1,(ui&3932160)===0&&(ui=262144),mi=t}else mi=536870912;return t=On.current,t!==null&&(t.flags|=32),mi}function Hs(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=U_(Sa(t.memoizedProps,a))),zs===null&&(zs=[]),zs.push(n.bind(null,r))}}function ni(t,n,a){(t===tn&&(Ze===2||Ze===9)||t.cancelPendingCommit!==null)&&(Gs(t,0),ur(t,De,mi,!1)),ka(t,a),((Xe&2)===0||t!==tn)&&(t===tn&&((Xe&2)===0&&(Zr|=a),hn===4&&ur(t,De,mi,!1)),ra(t))}function $0(t,n,a){if((Xe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Va(t,n),l=r?zy(t,n):Od(t,n,!0),c=r;do{if(l===0){Ps&&!r&&ur(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!Iy(a)){l=Od(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var p=0;else p=t.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){n=p;t:{var b=t;l=nl;var F=b.current.memoizedState.isDehydrated;if(F&&(Gs(b,p).flags|=256),p=Od(b,p,!1),p!==2&&p!==6){if(wd&&!F){b.errorRecoveryDisabledLanes|=c,Zr|=c,l=4;break t}c=ei,ei=l,c!==null&&(ei===null?ei=c:ei.push.apply(ei,c))}l=p}if(c=!1,l!==2)continue}}if(l===1){Gs(t,0),ur(t,n,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ur(r,n,mi,!sr);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=Lu+300-pt(),10<l)){if(ur(r,n,mi,!sr),ls(r,0,!0)!==0)break t;aa=n,r.timeoutHandle=$d(t_.bind(null,r,a,ei,Pu,Nd,n,mi,Zr,Is,sr,c,"Throttled",-0,0),l);break t}t_(r,a,ei,Pu,Nd,n,mi,Zr,Is,sr,c,null,-0,0)}}break}while(!0);ra(t)}function t_(t,n,a,r,l,c,p,b,F,Q,lt,Et,Z,rt){t.timeoutHandle=-1;var Xt=n.subtreeFlags,ae=(c&335544064)===c;if(Et=null,(ae||Xt&8192||(Xt&16785408)===16785408)&&(Et={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ki},hi=null,q0(n,c,Et),ae&&(Xt=Et,ae=t.containerInfo,ae=(ae.nodeType===9?ae:ae.ownerDocument).__reactViewTransition,ae!=null&&(Xt.count++,Xt.waitingForViewTransition=!0,Xt=fl.bind(Xt),ae.finished.then(Xt,Xt))),Xt=(c&62914560)===c?Lu-pt():(c&4194048)===c?Q0-pt():0,Xt=HM(Et,Xt),Xt!==null)){aa=c,t.cancelPendingCommit=Xt(l_.bind(null,t,n,c,a,r,l,p,b,F,Q,lt,Et,null,Z,rt)),ur(t,c,p,!Q);return}l_(t,n,c,a,r,l,p,b,F,Q,lt,Et)}function Iy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var l=a[r],c=l.getSnapshot;l=l.value;try{if(!fi(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ur(t,n,a,r){n=Mo(t,n),n&=~Uu,n&=~Zr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var c=31-Jt(l),p=1<<c;r[c]=-1,l&=~p}a!==0&&Eo(t,a,n)}function Fu(){return(Xe&6)===0?(al(0),!1):!0}function Ld(){if(we!==null){if(Ze===0)var t=we.return;else t=we,Ea=Ir=null,Gf(t),Rs=null,Go=0,t=we;for(;t!==null;)E0(t.alternate,t),t=t.return;we=null}}function Gs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,sM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),aa=0,Ld(),tn=t,we=a=ya(t.current,null),De=n,Ze=0,pi=null,sr=!1,Ps=Va(t,n),wd=!1,Is=mi=Uu=Zr=or=hn=0,ei=nl=null,Nd=!1,wa=Mo(t,n),Wl(),a}function e_(t,n){Te=null,bt.H=gu,n===As||n===nu?(n=lg(),Ze=3):n===Cf?(n=lg(),Ze=4):Ze=n===nd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,pi=n,we===null&&(hn=1,_u(t,bi(n,t.current)))}function n_(){var t=On.current;return t===null?!0:(De&4194048)===De?Gn===null:(De&62914560)===De||(De&536870912)!==0?t===Gn:!1}function i_(){var t=bt.H;return bt.H=gu,t===null?gu:t}function a_(){var t=bt.A;return bt.A=Oy,t}function zu(){hn=4,sr||(De&4194048)!==De&&On.current!==null||(Ps=!0),(or&134217727)===0&&(Zr&134217727)===0||tn===null||ur(tn,De,mi,!1)}function Od(t,n,a){var r=Xe;Xe|=2;var l=i_(),c=a_();(tn!==t||De!==n)&&(Pu=null,Gs(t,n)),n=!1;var p=hn;t:do try{if(Ze!==0&&we!==null){var b=we,F=pi;switch(Ze){case 8:Ld(),p=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(n=!0);var Q=Ze;if(Ze=0,pi=null,Vs(t,b,F,Q),a&&Ps){p=0;break t}break;default:Q=Ze,Ze=0,pi=null,Vs(t,b,F,Q)}}Fy(),p=hn;break}catch(lt){e_(t,lt)}while(!0);return n&&t.shellSuspendCounter++,Ea=Ir=null,Xe=r,bt.H=l,bt.A=c,we===null&&(tn=null,De=0,Wl()),p}function Fy(){for(;we!==null;)r_(we)}function zy(t,n){var a=Xe;Xe|=2;var r=i_(),l=a_();tn!==t||De!==n?(Pu=null,Ou=pt()+500,Gs(t,n)):Ps=Va(t,n);t:do try{if(Ze!==0&&we!==null){n=we;var c=pi;e:switch(Ze){case 1:Ze=0,pi=null,Vs(t,n,c,1);break;case 2:case 9:if(sg(c)){Ze=0,pi=null,s_(n);break}n=function(){Ze!==2&&Ze!==9||tn!==t||(Ze=7),ra(t)},c.then(n,n);break t;case 3:Ze=7;break t;case 4:Ze=5;break t;case 7:sg(c)?(Ze=0,pi=null,s_(n)):(Ze=0,pi=null,Vs(t,n,c,7));break;case 5:var p=null;switch(we.tag){case 26:p=we.memoizedState;case 5:case 27:var b=we;if(p?j_(p):b.stateNode.complete){Ze=0,pi=null;var F=b.sibling;if(F!==null)we=F;else{var Q=b.return;Q!==null?(we=Q,Bu(Q)):we=null}break e}}Ze=0,pi=null,Vs(t,n,c,5);break;case 6:Ze=0,pi=null,Vs(t,n,c,6);break;case 8:Ld(),hn=6;break t;default:throw Error(s(462))}}By();break}catch(lt){e_(t,lt)}while(!0);return Ea=Ir=null,bt.H=r,bt.A=l,Xe=a,we!==null?0:(tn=null,De=0,Wl(),hn)}function By(){for(;we!==null&&!It();)r_(we)}function r_(t){var n=y0(t.alternate,t,wa);t.memoizedProps=t.pendingProps,n===null?Bu(t):we=n}function s_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=p0(a,n,n.pendingProps,n.type,void 0,De);break;case 11:n=p0(a,n,n.pendingProps,n.type.render,n.ref,De);break;case 5:Gf(n);var r=n;r===Cn&&(Ce?(jl(r),r.tag===5&&r.stateNode!=null&&(en=r.stateNode)):(jl(r),Ce=!0));default:E0(a,n),n=we=Km(n,wa),n=y0(a,n,wa)}t.memoizedProps=t.pendingProps,n===null?Bu(t):we=n}function Vs(t,n,a,r){Ea=Ir=null,Gf(n),Rs=null,Go=0;var l=n.return;try{if(Ay(t,l,n,a,De)){hn=1,_u(t,bi(a,t.current)),we=null;return}}catch(c){if(l!==null)throw we=l,c;hn=1,_u(t,bi(a,t.current)),we=null;return}n.flags&32768?(Ce||r===1?t=!0:Ps||(De&536870912)!==0?t=!1:(sr=t=!0,(r===2||r===9||r===3||r===6)&&(r=On.current,r!==null&&r.tag===13&&(r.flags|=16384))),o_(n,t)):Bu(n)}function Bu(t){var n=t;do{if((n.flags&32768)!==0){o_(n,sr);return}t=n.return;var a=Ny(n.alternate,n,wa);if(a!==null){we=a;return}if(n=n.sibling,n!==null){we=n;return}we=n=t}while(n!==null);hn===0&&(hn=5)}function o_(t,n){do{var a=Dy(t.alternate,t);if(a!==null){a.flags&=32767,we=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){we=t;return}we=t=a}while(t!==null);hn=6,we=null}function l_(t,n,a,r,l,c,p,b,F,Q,lt,Et){t.cancelPendingCommit=null;do Hu();while(cn!==0);if((Xe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===tn&&(we=tn=null,De=0),Kr=n,Gi=t,aa=a,Ud=l,j0=r,Hy(t,n,a,p,b,F,Et)}}function Hy(t,n,a,r,l,c,p){var b=n.lanes|n.childLanes;if(Dd=b,b|=mf,fs(t,a,b,r,l,c),zs=null,(a&335544064)===a?(Bs=py(t),r=10262):(Bs=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,qy(vt,function(){return zd(),null})):(t.callbackNode=null,t.callbackPriority=0),bu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null,l=Vt.p,Vt.p=2,c=Xe,Xe|=4;try{Uy(t,n,a)}finally{Xe=c,Vt.p=l,bt.T=r}}cn=1,bu?Fs=dM(p,t.containerInfo,Bs,Pd,Id,Vy,Fd,zd,Gy):(Pd(),Id(),Fd())}function Gy(t){if(cn!==0){var n=Gi.onRecoverableError;n(t,{componentStack:null})}}function Vy(){cn===3&&(cn=0,X0(Kr,Gi),cn=4)}function Pd(){if(cn===1){cn=0;var t=Gi,n=Kr,a=aa,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null;var l=Vt.p;Vt.p=2;var c=Xe;Xe|=4;try{$o=Cu=!1,V0(n,t,a),a=Qd;var p=Bm(t.containerInfo),b=a.focusedElem,F=a.selectionRange;if(p!==b&&b&&b.ownerDocument&&zm(b.ownerDocument.documentElement,b)){if(F!==null&&cf(b)){var Q=F.start,lt=F.end;if(lt===void 0&&(lt=Q),"selectionStart"in b)b.selectionStart=Q,b.selectionEnd=Math.min(lt,b.value.length);else{var Et=b.ownerDocument||document,Z=Et&&Et.defaultView||window;if(Z.getSelection){var rt=Z.getSelection(),Xt=b.textContent.length,ae=Math.min(F.start,Xt),be=F.end===void 0?ae:Math.min(F.end,Xt);!rt.extend&&ae>be&&(p=be,be=ae,ae=p);var K=Fm(b,ae),V=Fm(b,be);if(K&&V&&(rt.rangeCount!==1||rt.anchorNode!==K.node||rt.anchorOffset!==K.offset||rt.focusNode!==V.node||rt.focusOffset!==V.offset)){var et=Et.createRange();et.setStart(K.node,K.offset),rt.removeAllRanges(),ae>be?(rt.addRange(et),rt.extend(V.node,V.offset)):(et.setEnd(V.node,V.offset),rt.addRange(et))}}}}for(Et=[],rt=b;rt=rt.parentNode;)rt.nodeType===1&&Et.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<Et.length;b++){var Mt=Et[b];Mt.element.scrollLeft=Mt.left,Mt.element.scrollTop=Mt.top}}Qs=!!Kd,Qd=Kd=null}finally{Xe=c,Vt.p=l,bt.T=r}}t.current=n,cn=2}}function Id(){if(cn===2){cn=0;var t=Gi,n=Kr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var r=Vt.p;Vt.p=2;var l=Xe;Xe|=4;try{I0(t,n.alternate,n)}finally{Xe=l,Vt.p=r,bt.T=a}}cn=3}}function Fd(){if(cn===4||cn===3){cn=0;var t=Fs;Fs=null,Ht();var n=Gi,a=Kr,r=aa,l=j0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?cn=5:(cn=0,Kr=Gi=null,u_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(lr=null),ds(r),a=a.stateNode,le&&typeof le.onCommitFiberRoot=="function")try{le.onCommitFiberRoot(re,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=bt.T,c=Vt.p,Vt.p=2,bt.T=null;try{for(var p=n.onRecoverableError,b=0;b<l.length;b++){var F=l[b];p(F.value,{componentStack:F.stack})}}finally{bt.T=a,Vt.p=c}}if(l=zs,p=Bs,Bs=null,l!==null&&(zs=null,p===null&&(p=[]),t!==null))for(F=0;F<l.length;F++)a=(0,l[F])(p),a!==void 0&&t.finished.finally(a);(aa&3)!==0&&Hu(),ra(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Iu?il++:(il=0,Iu=n):(il=0,Iu=null),al(0)}}function u_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,zo(n)))}function Hu(){return Fs!==null&&(Fs.skipTransition(),Fs=null),Pd(),Id(),Fd(),zd()}function zd(){if(cn!==5)return!1;var t=Gi,n=Dd;Dd=0;var a=ds(aa),r=bt.T,l=Vt.p;try{Vt.p=32>a?32:a,bt.T=null,a=Ud,Ud=null;var c=Gi,p=aa;if(cn=0,Kr=Gi=null,aa=0,(Xe&6)!==0)throw Error(s(331));var b=Xe;if(Xe|=4,Z0(c.current),W0(c,c.current,p,a),Xe=b,al(0,!1),le&&typeof le.onPostCommitFiberRoot=="function")try{le.onPostCommitFiberRoot(re,c)}catch{}return!0}finally{Vt.p=l,bt.T=r,u_(t,n)}}function c_(t,n,a){n=bi(a,n),n=ed(t.stateNode,n,2),t=tr(t,n,2),t!==null&&(ka(t,2),ra(t))}function Ke(t,n,a){if(t.tag===3)c_(t,t,a);else for(;n!==null;){if(n.tag===3){c_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(lr===null||!lr.has(r))){t=bi(a,t),a=s0(2),r=tr(n,a,2),r!==null&&(o0(a,r,n,t),ka(r,2),ra(r));break}}n=n.return}}function Bd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Py;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(a)||(wd=!0,l.add(a),t=ky.bind(null,t,n,a),n.then(t,t))}function ky(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,tn===t&&(De&a)===a&&((hn===4||hn===3&&(De&62914560)===De&&300>pt()-Lu)&&(Xe&2)===0?Gs(t,0):Uu|=a,Is===De&&(Is=0)),ra(t)}function f_(t,n){n===0&&(n=us()),t=Lr(t,n),t!==null&&(ka(t,n),ra(t))}function Xy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),f_(t,a)}function Wy(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),f_(t,a)}function qy(t,n){return Nt(t,n)}var ks=null,Xs=null,Hd=!1,Gu=!1,Gd=!1,cr=0;function ra(t){t!==Xs&&t.next===null&&(Xs===null?ks=Xs=t:Xs=Xs.next=t),Gu=!0,Hd||(Hd=!0,Zy())}function al(t,n){if(!Gd&&Gu){Gd=!0;do for(var a=!1,r=ks;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var p=r.suspendedLanes,b=r.pingedLanes;c=(1<<31-Jt(42|t)+1)-1,c&=l&~(p&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,m_(r,c))}else c=De,c=ls(r,r===tn?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Va(r,c)||(a=!0,m_(r,c));r=r.next}while(a);Gd=!1}}function Yy(){d_()}function d_(){Gu=Hd=!1;var t=0;cr!==0&&rM()&&(t=cr);for(var n=pt(),a=null,r=ks;r!==null;){var l=r.next,c=h_(r,n);c===0?(r.next=null,a===null?ks=l:a.next=l,l===null&&(Xs=a)):(a=r,(t!==0||(c&3)!==0)&&(Gu=!0)),r=l}cn!==0&&cn!==5||al(t),cr!==0&&(cr=0)}function h_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var p=31-Jt(c),b=1<<p,F=l[p];F===-1?((b&a)===0||(b&r)!==0)&&(l[p]=ga(b,n)):F<=n&&(t.expiredLanes|=b),c&=~b}if(n=tn,a=De,a=ls(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ze===2||Ze===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Tt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Va(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Tt(r),ds(a)){case 2:case 8:a=B;break;case 32:a=vt;break;case 268435456:a=zt;break;default:a=vt}return r=p_.bind(null,t),a=Nt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Tt(r),t.callbackPriority=2,t.callbackNode=null,2}function p_(t,n){if(cn!==0&&cn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hu()&&t.callbackNode!==a)return null;var r=De;return r=ls(t,t===tn?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:($0(t,r,n),h_(t,pt()),t.callbackNode!=null&&t.callbackNode===a?p_.bind(null,t):null)}function m_(t,n){if(Hu())return null;$0(t,n,!0)}function Zy(){oM(function(){(Xe&6)!==0?Nt(Ft,Yy):d_()})}function Vd(){if(cr===0){var t=Br;t===0&&(t=on,on<<=1,(on&261888)===0&&(on=256)),cr=t}return cr}function g_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Fl(t)}function Ky(t,n,a,r,l){if(n==="submit"&&a&&a.stateNode===l){var c=g_((l[Un]||null).action),p=r.submitter;p&&(n=(n=p[Un]||null)?g_(n.formAction):p.getAttribute("formAction"),n!==null&&(c=n,p=null));var b=new Gl("action","action",null,r,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(cr!==0){var F=new FormData(l,p);Qf(a,{pending:!0,data:F,method:l.method,action:c},null,F)}}else typeof c=="function"&&(b.preventDefault(),F=new FormData(l,p),Qf(a,{pending:!0,data:F,method:l.method,action:c},c,F))},currentTarget:l}]})}}for(var kd=0;kd<pf.length;kd++){var Xd=pf[kd],Qy=Xd.toLowerCase(),jy=Xd[0].toUpperCase()+Xd.slice(1);Fi(Qy,"on"+jy)}Fi(Vm,"onAnimationEnd"),Fi(km,"onAnimationIteration"),Fi(Xm,"onAnimationStart"),Fi("dblclick","onDoubleClick"),Fi("focusin","onFocus"),Fi("focusout","onBlur"),Fi(sy,"onTransitionRun"),Fi(oy,"onTransitionStart"),Fi(ly,"onTransitionCancel"),Fi(Wm,"onTransitionEnd"),un("onMouseEnter",["mouseout","mouseover"]),un("onMouseLeave",["mouseout","mouseover"]),un("onPointerEnter",["pointerout","pointerover"]),un("onPointerLeave",["pointerout","pointerover"]),Oe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Oe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Oe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Oe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Oe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Oe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Jy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rl));function __(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],l=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var p=r.length-1;0<=p;p--){var b=r[p],F=b.instance,Q=b.currentTarget;if(b=b.listener,F!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=Q;try{c(l)}catch(lt){Xl(lt)}l.currentTarget=null,c=F}else for(p=0;p<r.length;p++){if(b=r[p],F=b.instance,Q=b.currentTarget,b=b.listener,F!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=Q;try{c(l)}catch(lt){Xl(lt)}l.currentTarget=null,c=F}}}}function Ne(t,n){var a=n[G];a===void 0&&(a=n[G]=new Set);var r=t+"__bubble";a.has(r)||(v_(n,t,2,!1),a.add(r))}function Wd(t,n,a){var r=0;n&&(r|=4),v_(a,t,r,n)}var Vu="_reactListening"+Math.random().toString(36).slice(2);function qd(t){if(!t[Vu]){t[Vu]=!0,ln.forEach(function(a){a!=="selectionchange"&&(Jy.has(a)||Wd(a,!1,t),Wd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vu]||(n[Vu]=!0,Wd("selectionchange",!1,n))}}function v_(t,n,a,r){switch(ov(n)){case 2:var l=XM;break;case 8:l=WM;break;default:l=dh}a=l.bind(null,n,a,t),l=void 0,!$c||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Yd(t,n,a,r,l){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var p=r.tag;if(p===3||p===4){var b=r.stateNode.containerInfo;if(b===l)break;if(p===4)for(p=r.return;p!==null;){var F=p.tag;if((F===3||F===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;b!==null;){if(p=kt(b),p===null)return;if(F=p.tag,F===5||F===6||F===26||F===27){r=c=p;continue t}b=b.parentNode}}r=r.return}vm(function(){var Q=c,lt=jc(a),Et=[];t:{var Z=qm.get(t);if(Z!==void 0){var rt=Gl,Xt=t;switch(t){case"keypress":if(Bl(a)===0)break t;case"keydown":case"keyup":rt=Ix;break;case"focusin":Xt="focus",rt=af;break;case"focusout":Xt="blur",rt=af;break;case"beforeblur":case"afterblur":rt=af;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=Tx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=Gx;break;case Vm:case km:case Xm:rt=Rx;break;case Wm:rt=kx;break;case"scroll":case"scrollend":rt=Mx;break;case"wheel":rt=Wx;break;case"copy":case"cut":case"paste":rt=wx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=Em;break;case"submit":rt=Bx;break;case"toggle":case"beforetoggle":rt=Yx}var ae=(n&4)!==0,be=!ae&&(t==="scroll"||t==="scrollend"),K=ae?Z!==null?Z+"Capture":null:Z;ae=[];for(var V=Q,et;V!==null;){var Mt=V;if(et=Mt.stateNode,Mt=Mt.tag,Mt!==5&&Mt!==26&&Mt!==27||et===null||K===null||(Mt=Ro(V,K),Mt!=null&&ae.push(sl(V,Mt,et))),be)break;V=V.return}0<ae.length&&(Z=new rt(Z,Xt,null,a,lt),Et.push({event:Z,listeners:ae}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",rt&&a!==Qc&&(Xt=a.relatedTarget||a.fromElement)&&(kt(Xt)||Xt[A]))break t;(Z||rt)&&(Xt=lt.window===lt?lt:(rt=lt.ownerDocument)?rt.defaultView||rt.parentWindow:window,Z?(rt=a.relatedTarget||a.toElement,Z=Q,rt=rt?kt(rt):null,rt!==null&&(be=f(rt),ae=rt.tag,rt!==be||ae!==5&&ae!==27&&ae!==6)&&(rt=null)):(Z=null,rt=Q),Z!==rt&&(ae=ym,Mt="onMouseLeave",K="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(ae=Em,Mt="onPointerLeave",K="onPointerEnter",V="pointer"),be=Z==null?Xt:de(Z),et=rt==null?Xt:de(rt),Xt=new ae(Mt,V+"leave",Z,a,lt),Xt.target=be,Xt.relatedTarget=et,Mt=null,kt(lt)===Q&&(ae=new ae(K,V+"enter",rt,a,lt),ae.target=et,ae.relatedTarget=be,Mt=ae),be=Mt,ae=Z&&rt?I(Z,rt,$y):null,Z!==null&&S_(Et,Xt,Z,ae,!1),rt!==null&&be!==null&&S_(Et,be,rt,ae,!0)))}t:{if(Z=Q?de(Q):window,rt=Z.nodeName&&Z.nodeName.toLowerCase(),rt==="select"||rt==="input"&&Z.type==="file")var $t=Dm;else if(wm(Z))if(Um)$t=iy;else{$t=ey;var Ue=ty}else rt=Z.nodeName,!rt||rt.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?Q&&Kc(Q.elementType)&&($t=Dm):$t=ny;if($t&&($t=$t(t,Q))){Nm(Et,$t,a,lt);break t}Ue&&Ue(t,Z,Q)}switch(Ue=Q?de(Q):window,t){case"focusin":(wm(Ue)||Ue.contentEditable==="true")&&(vs=Ue,ff=Q,Po=null);break;case"focusout":Po=ff=vs=null;break;case"mousedown":df=!0;break;case"contextmenu":case"mouseup":case"dragend":df=!1,Hm(Et,a,lt);break;case"selectionchange":if(ry)break;case"keydown":case"keyup":Hm(Et,a,lt)}var oe;if(sf)t:{switch(t){case"compositionstart":var he="onCompositionStart";break t;case"compositionend":he="onCompositionEnd";break t;case"compositionupdate":he="onCompositionUpdate";break t}he=void 0}else _s?Rm(t,a)&&(he="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(he="onCompositionStart");he&&(Tm&&a.locale!=="ko"&&(_s||he!=="onCompositionStart"?he==="onCompositionEnd"&&_s&&(oe=Sm()):(Wa=lt,tf="value"in Wa?Wa.value:Wa.textContent,_s=!0)),Ue=ku(Q,he),0<Ue.length&&(he=new Mm(he,t,null,a,lt),Et.push({event:he,listeners:Ue}),oe?he.data=oe:(oe=Cm(a),oe!==null&&(he.data=oe)))),(oe=Kx?Qx(t,a):jx(t,a))&&(he=ku(Q,"onBeforeInput"),0<he.length&&(Ue=new Mm("onBeforeInput","beforeinput",null,a,lt),Et.push({event:Ue,listeners:he}),Ue.data=oe)),Ky(Et,t,Q,a,lt)}__(Et,n)})}function sl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ku(t,n){for(var a=n+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Ro(t,a),l!=null&&r.unshift(sl(t,l,c)),l=Ro(t,n),l!=null&&r.push(sl(t,l,c))),t.tag===3)return r;t=t.return}return[]}function $y(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function S_(t,n,a,r,l){for(var c=n._reactName,p=[];a!==null&&a!==r;){var b=a,F=b.alternate,Q=b.stateNode;if(b=b.tag,F!==null&&F===r)break;b!==5&&b!==26&&b!==27||Q===null||(F=Q,l?(Q=Ro(a,c),Q!=null&&p.unshift(sl(a,Q,F))):l||(Q=Ro(a,c),Q!=null&&p.push(sl(a,Q,F)))),a=a.return}p.length!==0&&t.push({event:n,listeners:p})}var tM=/\r\n?/g,eM=/\u0000|\uFFFD/g;function x_(t){return(typeof t=="string"?t:""+t).replace(tM,`
`).replace(eM,"")}function y_(t,n){return n=x_(n),x_(t)===n}function Qe(t,n,a,r,l,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ps(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ps(t,""+r);else return;break;case"className":yi(t,"class",r);break;case"tabIndex":yi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":yi(t,a,r);break;case"style":gm(t,r,c);return;case"data":if(n!=="object"){yi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Fl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Qe(t,n,"name",l.name,l,null),Qe(t,n,"formEncType",l.formEncType,l,null),Qe(t,n,"formMethod",l.formMethod,l,null),Qe(t,n,"formTarget",l.formTarget,l,null)):(Qe(t,n,"encType",l.encType,l,null),Qe(t,n,"method",l.method,l,null),Qe(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Fl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ki);return;case"onScroll":r!=null&&Ne("scroll",t);return;case"onScrollEnd":r!=null&&Ne("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Fl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ne("beforetoggle",t),Ne("toggle",t),ci(t,"popover",r);break;case"xlinkActuate":Ee(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ee(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ee(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ee(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ee(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ee(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ee(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ee(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ee(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ci(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=xx.get(a)||a,ci(t,a,r);else return}pe=!0}function Zd(t,n,a,r,l,c){switch(a){case"style":gm(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ps(t,r);else if(typeof r=="number"||typeof r=="bigint")ps(t,""+r);else return;break;case"onScroll":r!=null&&Ne("scroll",t);return;case"onScrollEnd":r!=null&&Ne("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ki);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ye.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Un]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,l);break t}pe=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):ci(t,a,r)}return}pe=!0}function Fn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ne("error",t),Ne("load",t);var r=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var p=a[c];if(p!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qe(t,n,c,p,a,null)}}l&&Qe(t,n,"srcSet",a.srcSet,a,null),r&&Qe(t,n,"src",a.src,a,null);return;case"input":Ne("invalid",t);var b=c=p=l=null,F=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":l=lt;break;case"type":p=lt;break;case"checked":F=lt;break;case"defaultChecked":Q=lt;break;case"value":c=lt;break;case"defaultValue":b=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Qe(t,n,r,lt,a,null)}}dm(t,c,b,F,Q,p,l,!1);return;case"select":Ne("invalid",t),r=p=c=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":c=b;break;case"defaultValue":p=b;break;case"multiple":r=b;default:Qe(t,n,l,b,a,null)}n=c,a=p,t.multiple=!!r,n!=null?hs(t,!!r,n,!1):a!=null&&hs(t,!!r,a,!0);return;case"textarea":Ne("invalid",t),c=l=r=null;for(p in a)if(a.hasOwnProperty(p)&&(b=a[p],b!=null))switch(p){case"value":r=b;break;case"defaultValue":l=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Qe(t,n,p,b,a,null)}pm(t,r,l,c);return;case"option":for(F in a)a.hasOwnProperty(F)&&(r=a[F],r!=null)&&(F==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Qe(t,n,F,r,a,null));return;case"dialog":Ne("beforetoggle",t),Ne("toggle",t),Ne("cancel",t),Ne("close",t);break;case"iframe":case"object":Ne("load",t);break;case"video":case"audio":for(r=0;r<rl.length;r++)Ne(rl[r],t);break;case"image":Ne("error",t),Ne("load",t);break;case"details":Ne("toggle",t);break;case"embed":case"source":case"link":Ne("error",t),Ne("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qe(t,n,Q,r,a,null)}return;default:if(Kc(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&Zd(t,n,lt,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Qe(t,n,b,r,a,null))}var nM={};function iM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,p=null,b=null,F=null,Q=null,lt=null;for(rt in a){var Et=a[rt];if(a.hasOwnProperty(rt)&&Et!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":F=Et;default:r.hasOwnProperty(rt)||Qe(t,n,rt,null,r,Et)}}for(var Z in r){var rt=r[Z];if(Et=a[Z],r.hasOwnProperty(Z)&&(rt!=null||Et!=null))switch(Z){case"type":rt!==Et&&(pe=!0),c=rt;break;case"name":rt!==Et&&(pe=!0),l=rt;break;case"checked":rt!==Et&&(pe=!0),Q=rt;break;case"defaultChecked":rt!==Et&&(pe=!0),lt=rt;break;case"value":rt!==Et&&(pe=!0),p=rt;break;case"defaultValue":rt!==Et&&(pe=!0),b=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==Et&&Qe(t,n,Z,rt,r,Et)}}Yc(t,p,b,F,Q,lt,c,l);return;case"select":rt=p=b=Z=null;for(c in a)if(F=a[c],a.hasOwnProperty(c)&&F!=null)switch(c){case"value":break;case"multiple":rt=F;default:r.hasOwnProperty(c)||Qe(t,n,c,null,r,F)}for(l in r)if(c=r[l],F=a[l],r.hasOwnProperty(l)&&(c!=null||F!=null))switch(l){case"value":c!==F&&(pe=!0),Z=c;break;case"defaultValue":c!==F&&(pe=!0),b=c;break;case"multiple":c!==F&&(pe=!0),p=c;default:c!==F&&Qe(t,n,l,c,r,F)}n=b,a=p,r=rt,Z!=null?hs(t,!!a,Z,!1):!!r!=!!a&&(n!=null?hs(t,!!a,n,!0):hs(t,!!a,a?[]:"",!1));return;case"textarea":rt=Z=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Qe(t,n,b,null,r,l)}for(p in r)if(l=r[p],c=a[p],r.hasOwnProperty(p)&&(l!=null||c!=null))switch(p){case"value":l!==c&&(pe=!0),Z=l;break;case"defaultValue":l!==c&&(pe=!0),rt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Qe(t,n,p,l,r,c)}hm(t,Z,rt);return;case"option":for(var Xt in a)Z=a[Xt],a.hasOwnProperty(Xt)&&Z!=null&&!r.hasOwnProperty(Xt)&&(Xt==="selected"?t.selected=!1:Qe(t,n,Xt,null,r,Z));for(F in r)Z=r[F],rt=a[F],r.hasOwnProperty(F)&&Z!==rt&&(Z!=null||rt!=null)&&(F==="selected"?(Z!==rt&&(pe=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):Qe(t,n,F,Z,r,rt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ae in a)Z=a[ae],a.hasOwnProperty(ae)&&Z!=null&&!r.hasOwnProperty(ae)&&Qe(t,n,ae,null,r,Z);for(Q in r)if(Z=r[Q],rt=a[Q],r.hasOwnProperty(Q)&&Z!==rt&&(Z!=null||rt!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,n));break;default:Qe(t,n,Q,Z,r,rt)}return;default:if(Kc(n)){for(var be in a)Z=a[be],a.hasOwnProperty(be)&&Z!==void 0&&!r.hasOwnProperty(be)&&Zd(t,n,be,void 0,r,Z);for(lt in r)Z=r[lt],rt=a[lt],!r.hasOwnProperty(lt)||Z===rt||Z===void 0&&rt===void 0||Zd(t,n,lt,Z,r,rt);return}}for(var K in a)Z=a[K],a.hasOwnProperty(K)&&Z!=null&&!r.hasOwnProperty(K)&&Qe(t,n,K,null,r,Z);for(Et in r)Z=r[Et],rt=a[Et],!r.hasOwnProperty(Et)||Z===rt||Z==null&&rt==null||Qe(t,n,Et,Z,r,rt)}function M_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function aM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var l=a[r],c=l.transferSize,p=l.initiatorType,b=l.duration;if(c&&b&&M_(p)){for(p=0,b=l.responseEnd,r+=1;r<a.length;r++){var F=a[r],Q=F.startTime;if(Q>b)break;var lt=F.transferSize,Et=F.initiatorType;lt&&M_(Et)&&(F=F.responseEnd,p+=lt*(F<b?1:(b-Q)/(F-Q)))}if(--r,n+=8*(c+p)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Kd=null,Qd=null;function ol(t){return t.nodeType===9?t:t.ownerDocument}function E_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function T_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function b_(t,n,a,r){return a=ol(a).createElement(t),a[Mn]=r,a[Un]=n,Fn(a,t,n),Gt(a),a}function jd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Jd=null;function rM(){var t=window.event;return t&&t.type==="popstate"?t===Jd?!1:(Jd=t,!0):(Jd=null,!1)}var $d=typeof setTimeout=="function"?setTimeout:void 0,sM=typeof clearTimeout=="function"?clearTimeout:void 0,A_=typeof Promise=="function"?Promise:void 0,R_=typeof requestAnimationFrame=="function"?requestAnimationFrame:$d,oM=typeof queueMicrotask=="function"?queueMicrotask:typeof A_<"u"?function(t){return A_.resolve(null).then(t).catch(lM)}:$d;function lM(t){setTimeout(function(){throw t})}function fr(t){return t==="head"}function C_(t,n){var a=n,r=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(l),js(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")oh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,oh(a);for(var c=a.firstChild;c;){var p=c.nextSibling,b=c.nodeName;c[Ot]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=p}}else a==="body"&&oh(t.ownerDocument.body);a=l}while(a);js(n)}function w_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function N_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function D_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function uM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function th(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return uM(n,a,t)}function cM(t){return t.documentElement.clientHeight}function fM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function dM(t,n,a,r,l,c,p,b,F){var Q=n.nodeType===9?n:n.ownerDocument;try{var lt=Q.startViewTransition({update:function(){var Z=Q.defaultView,rt=Z.navigation&&Z.navigation.transition,Xt=Q.fonts.status;r();var ae=[];if(Xt==="loaded"&&(cM(Q),Q.fonts.status==="loading"&&ae.push(Q.fonts.ready)),Xt=ae.length,t!==null)for(var be=t.suspenseyImages,K=0,V=0;V<be.length;V++){var et=be[V];if(!et.complete){var Mt=et.getBoundingClientRect();if(0<Mt.bottom&&0<Mt.right&&Mt.top<Z.innerHeight&&Mt.left<Z.innerWidth){if(K+=J_(et),K>qu){ae.length=Xt;break}et=new Promise(fM.bind(et)),ae.push(et)}}}if(0<ae.length)return Z=Promise.race([Promise.all(ae),new Promise(function($t){return setTimeout($t,500)})]).then(l,l),(rt?Promise.allSettled([rt.finished,Z]):Z).then(c,c);if(l(),rt)return rt.finished.then(c,c);c()},types:a});Q.__reactViewTransition=lt;var Et=[];return lt.ready.then(function(){for(var Z=Q.documentElement.getAnimations({subtree:!0}),rt=0;rt<Z.length;rt++){var Xt=Z[rt],ae=Xt.effect,be=ae.pseudoElement;if(be!=null&&be.startsWith("::view-transition")){Et.push(Xt),Xt=ae.getKeyframes();for(var K=be=void 0,V=!0,et=0;et<Xt.length;et++){var Mt=Xt[et],$t=Mt.width;if(be===void 0)be=$t;else if(be!==$t){V=!1;break}if($t=Mt.height,K===void 0)K=$t;else if(K!==$t){V=!1;break}delete Mt.width,delete Mt.height,Mt.transform==="none"&&delete Mt.transform}V&&be!==void 0&&K!==void 0&&(ae.setKeyframes(Xt),V=getComputedStyle(ae.target,ae.pseudoElement),V.width!==be||V.height!==K)&&(V=Xt[0],V.width=be,V.height=K,V=Xt[Xt.length-1],V.width=be,V.height=K,ae.setKeyframes(Xt))}}p()},function(Z){Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&F(Z)}finally{r(),l(),p()}}),lt.finished.finally(function(){for(var Z=0;Z<Et.length;Z++)Et[Z].cancel();Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null),b()}),lt}catch{return r(),l(),p(),null}}function Qr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Qr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Qr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[l])}return r},Qr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function U_(t){return{name:t,group:new Qr("group",t),imagePair:new Qr("image-pair",t),old:new Qr("old",t),new:new Qr("new",t)}}function _i(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}_i.prototype.addEventListener=function(t,n,a){var r=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(O_(c,t,n,a)===-1){var p=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(F){p.removeEventListener(t,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),r!==null&&(l=p.removeEventListener.bind(p,t,n,a),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ws(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),_(this._fragmentFiber.child,!1,hM,t,b,r)}this._eventListeners=c}};function hM(t,n,a,r){return x(t).addEventListener(n,a,r),!1}_i.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=O_(r,t,n,a),n!==-1)){var l=r[n];a=l.attachedListener;var c=l.cleanup;l=Ws(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,pM,t,a,l),r.splice(n,1),c!==null&&c()}};function pM(t,n,a,r){return x(t).removeEventListener(n,a,r),!1}function Ws(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function L_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function O_(t,n,a,r){if(t.length===0)return-1;r=L_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&L_(c.optionsOrUseCapture)===r)return l}return-1}_i.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];r.addEventListener(c.type,c.attachedListener,Ws(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],r.removeEventListener(c.type,c.attachedListener,Ws(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},_i.prototype.focus=function(t){_(this._fragmentFiber.child,!0,P_,t,void 0,void 0)};function P_(t,n){return t.tag===6?!1:(t=x(t),AM(t,n))}_i.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,eh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!P_(n[a],t);a--);};function eh(t,n){return n.push(t),!1}_i.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=x(t),t=ol(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,mM,t,void 0,void 0))};function mM(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}_i.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,gM,t,void 0,void 0)};function gM(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}_i.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,_M,t,void 0,void 0);for(var a=n=0;a<Vi.length;a++){var r=Vi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Vi[n++]=r}Vi.length=n}};function _M(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var Vi=[],nh=!1;function vM(t,n,a){Vi.push({fragmentInstance:t,observer:n,instance:a}),nh||(nh=!0,RM(function(){nh=!1;var r=Vi;Vi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}_i.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,SM,t,void 0,void 0),t};function SM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}_i.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},_i.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,eh,a,void 0,void 0);var r=x(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=r=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=R(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),l=x(a[a.length-1]);var c=E(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var p=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),F=p&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&c&&p&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&l===t||F||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:p,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||xM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function xM(t,n,a,r,l){var c=kt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=v(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=I(a,c,O),n===null?n=!1:(_(n,!0,z,c,a),c=M,M=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=I(r,c,O),n===null?n=!1:(_(n,!0,L,c,r),c=M,D=M=null,n=c!==null)),n):!1}function I_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}_i.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];_(this._fragmentFiber.child,!1,eh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=R(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=x(r),I_(t,a);return}if(r=x(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var l=n[r];l.tag===6?(l=x(l),I_(l,a)):x(l).scrollIntoView(t),r+=a?-1:1}};function yM(t,n){return t=x(t),F_(t,n),!1}function F_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function z_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.addEventListener(l.type,l.attachedListener,Ws(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var p=0,b=0;b<Vi.length;b++){var F=Vi[b];(F.fragmentInstance!==n||F.observer!==c||F.instance!==t)&&(Vi[p++]=F)}Vi.length=p,c.observe(t)}),F_(t,n))}function MM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.removeEventListener(l.type,l.attachedListener,Ws(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?vM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ih(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ih(a),Pt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function EM(t,n,a,r){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ot])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ni(t.nextSibling),t===null)break}return null}function TM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ni(t.nextSibling),t===null))return null;return t}function B_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ni(t.nextSibling),t===null))return null;return t}function ah(t){return t.data==="$?"||t.data==="$~"}function rh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function bM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ni(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var sh=null;function H_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ni(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function G_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function AM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function RM(t){R_(function(){R_(function(n){return t(n)})})}function V_(t,n,a){switch(n=ol(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function k_(t,n,a){for(var r in a){var l=a[r];a.hasOwnProperty(r)&&l!=null&&Qe(t,n,r,null,nM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ki&&(t.onclick=null),Pt(t)}function oh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Pt(t)}var Di=new Map,X_=new Set;function ll(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Na=Vt.d;Vt.d={f:CM,r:wM,D:NM,C:DM,L:UM,m:LM,X:PM,S:OM,M:IM};function CM(){var t=Na.f(),n=Fu();return t||n}function wM(t){var n=ee(t);n!==null&&n.tag===5&&n.type==="form"?qg(n):Na.r(t)}var qs=typeof document>"u"?null:document;function W_(t,n,a){var r=qs;if(r&&typeof n=="string"&&n){var l=Ei(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),X_.has(l)||(X_.add(l),t={rel:t,crossOrigin:a,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Fn(n,"link",t),Gt(n),r.head.appendChild(n)))}}function NM(t){Na.D(t),W_("dns-prefetch",t,null)}function DM(t,n){Na.C(t,n),W_("preconnect",t,n)}function UM(t,n,a){Na.L(t,n,a);var r=qs;if(r&&t&&n){var l='link[rel="preload"][as="'+Ei(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Ei(a.imageSizes)+'"]')):l+='[href="'+Ei(t)+'"]';var c=l;switch(n){case"style":c=Ys(t);break;case"script":c=Zs(t)}if(!(Di.has(c)||(t=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Di.set(c,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(ul(c))||n==="script"&&r.querySelector(cl(c))))){var p=r.createElement("link");Fn(p,"link",t),n==="style"&&(p[jt]=!0,p.onload=p.onerror=function(){Re(p)}),Gt(p),r.head.appendChild(p)}}}function LM(t,n){Na.m(t,n);var a=qs;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+Ei(r)+'"][href="'+Ei(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Zs(t)}if(!Di.has(c)&&(t=y({rel:"modulepreload",href:t},n),Di.set(c,t),a.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(cl(c)))return}r=a.createElement("link"),Fn(r,"link",t),Gt(r),a.head.appendChild(r)}}}function OM(t,n,a){Na.S(t,n,a);var r=qs;if(r&&t){var l=Me(r).hoistableStyles,c=Ys(t);n=n||"default";var p=l.get(c);if(!p){var b={loading:0,preload:null};if(p=r.querySelector(ul(c)))b.loading=5;else{t=y({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Di.get(c))&&lh(t,a);var F=p=r.createElement("link");Gt(F),Fn(F,"link",t),F._p=new Promise(function(Q,lt){F.onload=Q,F.onerror=lt}),F.addEventListener("load",function(){b.loading|=1}),F.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Xu(p,n,r)}p={type:"stylesheet",instance:p,count:1,state:b},l.set(c,p)}}}function PM(t,n){Na.X(t,n);var a=qs;if(a&&t){var r=Me(a).hoistableScripts,l=Zs(t),c=r.get(l);c||(c=a.querySelector(cl(l)),c||(t=y({src:t,async:!0},n),(n=Di.get(l))&&uh(t,n),c=a.createElement("script"),Gt(c),Fn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function IM(t,n){Na.M(t,n);var a=qs;if(a&&t){var r=Me(a).hoistableScripts,l=Zs(t),c=r.get(l);c||(c=a.querySelector(cl(l)),c||(t=y({src:t,async:!0,type:"module"},n),(n=Di.get(l))&&uh(t,n),c=a.createElement("script"),Gt(c),Fn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function q_(t,n,a,r){var l=(l=xt.current)?ll(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ys(a.href),n=Me(l).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ys(a.href);var c=Me(l).hoistableStyles,p=c.get(t);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,p),(c=l.querySelector(ul(t)))?c._p||(p.instance=c,p.state.loading=5):(c=Di.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(t,c)),FM(l,t,c,p.state))),n&&r===null)throw Error(s(528,""));return p}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Zs(a),n=Me(l).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ys(t){return'href="'+Ei(t)+'"'}function ul(t){return'link[rel="stylesheet"]['+t+"]"}function Y_(t){return y({},t,{"data-precedence":t.precedence,precedence:null})}function FM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[jt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[jt]=!0,n.onload=n.onerror=Re.bind(null,n),Fn(n,"link",a),Gt(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Zs(t){return'[src="'+Ei(t)+'"]'}function cl(t){return"script[async]"+t}function Z_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Ei(a.href)+'"]');if(r)return n.instance=r,Gt(r),r;var l=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Gt(r),Fn(r,"style",l),Xu(r,a.precedence,t),n.instance=r;case"stylesheet":l=Ys(a.href);var c=t.querySelector(ul(l));if(c)return n.state.loading|=4,n.instance=c,Gt(c),c;r=Y_(a),(l=Di.get(l))&&lh(r,l),c=(t.ownerDocument||t).createElement("link"),Gt(c);var p=c;return p._p=new Promise(function(b,F){p.onload=b,p.onerror=F}),Fn(c,"link",r),n.state.loading|=4,Xu(c,a.precedence,t),n.instance=c;case"script":return c=Zs(a.src),(l=t.querySelector(cl(c)))?(n.instance=l,Gt(l),l):(r=a,(l=Di.get(c))&&(r=y({},a),uh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Gt(l),Fn(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Xu(r,a.precedence,t));return n.instance}function Xu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,p=0;p<r.length;p++){var b=r[p];if(b.dataset.precedence===n)c=b;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function lh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function uh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Wu=null;function K_(t,n,a){if(Wu===null){var r=new Map,l=Wu=new Map;l.set(a,r)}else l=Wu,r=l.get(a),r||(r=new Map,l.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ot]||c[Mn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var p=c.getAttribute(n)||"";p=t+p;var b=r.get(p);b?b.push(c):r.set(p,[c])}}return r}function ch(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function zM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Q_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function j_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function J_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=J_(n),t.suspenseyImages.push(n)),t=GM.bind(t),n.decode().then(t,t))}function BM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Ys(r.href),c=n.querySelector(ul(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=fl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Gt(c);return}c=n.ownerDocument||n,r=Y_(r),(l=Di.get(l))&&lh(r,l),c=c.createElement("link"),Gt(c);var p=c;p._p=new Promise(function(b,F){p.onload=b,p.onerror=F}),Fn(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=fl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qu=0;function HM(t,n){return t.stylesheets&&t.count===0&&Zu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Zu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&qu===0&&(qu=62500*aM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Zu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>qu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function tv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Zu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function fl(){this.count--,tv(this)}function GM(){this.imgCount--,tv(this)}var Yu=null;function Zu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yu=new Map,n.forEach(VM,t),Yu=null,fl.call(t))}function VM(t,n){if(!(n.state.loading&4)){var a=Yu.get(t);if(a)var r=a.get(null);else{a=new Map,Yu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var p=l[c];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(a.set(p.dataset.precedence,p),r=p)}r&&a.set(null,r)}l=n.instance,p=l.getAttribute("data-precedence"),c=a.get(p)||r,c===r&&a.set(null,l),a.set(p,l),this.count++,r=fl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Ks={$$typeof:st,Provider:null,Consumer:null,_currentValue:xe,_currentValue2:xe,_threadCount:0};function kM(t,n,a,r,l,c,p,b,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=cs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=cs(0),this.hiddenUpdates=cs(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function ev(t,n,a,r,l,c,p,b,F,Q,lt,Et){return t=new kM(t,n,a,p,F,Q,lt,Et,b),n=1,c===!0&&(n|=24),c=Jn(3,null,null,n),t.current=c,c.stateNode=t,n=bf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},wf(c),t}function nv(t){return t?(t=ys,t):ys}function iv(t,n,a,r,l,c){l=nv(l),r.context===null?r.context=l:r.pendingContext=l,r=$a(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=tr(t,r,n),a!==null&&(ni(a,t,n),Vo(a,t,n))}function av(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function fh(t,n){av(t,n),(t=t.alternate)&&av(t,n)}function rv(t){if(t.tag===13||t.tag===31){var n=Lr(t,67108864);n!==null&&ni(n,t,67108864),fh(t,67108864)}}function sv(t){if(t.tag===13||t.tag===31){var n=gi();n=bo(n);var a=Lr(t,n);a!==null&&ni(a,t,n),fh(t,n)}}var Qs=!0;function XM(t,n,a,r){var l=bt.T;bt.T=null;var c=Vt.p;try{Vt.p=2,dh(t,n,a,r)}finally{Vt.p=c,bt.T=l}}function WM(t,n,a,r){var l=bt.T;bt.T=null;var c=Vt.p;try{Vt.p=8,dh(t,n,a,r)}finally{Vt.p=c,bt.T=l}}function dh(t,n,a,r){if(Qs){var l=hh(r);if(l===null)Yd(t,n,r,Ku,a),lv(t,r);else if(YM(l,t,n,a,r))r.stopPropagation();else if(lv(t,r),n&4&&-1<qM.indexOf(t)){for(;l!==null;){var c=ee(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var p=Pi(c.pendingLanes);if(p!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;p;){var F=1<<31-Jt(p);b.entanglements[1]|=F,p&=~F}ra(c),(Xe&6)===0&&(Ou=pt()+500,al(0))}}break;case 31:case 13:b=Lr(c,2),b!==null&&ni(b,c,2),Fu(),fh(c,2)}if(c=hh(r),c===null&&Yd(t,n,r,Ku,a),c===l)break;l=c}l!==null&&r.stopPropagation()}else Yd(t,n,r,null,a)}}function hh(t){return t=jc(t),ph(t)}var Ku=null;function ph(t){if(Ku=null,t=kt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Ku=t,null}function ov(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(St()){case Ft:return 2;case B:return 8;case vt:case gt:return 32;case zt:return 268435456;default:return 32}default:return 32}}var mh=!1,dr=null,hr=null,pr=null,dl=new Map,hl=new Map,mr=[],qM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function lv(t,n){switch(t){case"focusin":case"focusout":dr=null;break;case"dragenter":case"dragleave":hr=null;break;case"mouseover":case"mouseout":pr=null;break;case"pointerover":case"pointerout":dl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":hl.delete(n.pointerId)}}function pl(t,n,a,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},n!==null&&(n=ee(n),n!==null&&rv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function YM(t,n,a,r,l){switch(n){case"focusin":return dr=pl(dr,t,n,a,r,l),!0;case"dragenter":return hr=pl(hr,t,n,a,r,l),!0;case"mouseover":return pr=pl(pr,t,n,a,r,l),!0;case"pointerover":var c=l.pointerId;return dl.set(c,pl(dl.get(c)||null,t,n,a,r,l)),!0;case"gotpointercapture":return c=l.pointerId,hl.set(c,pl(hl.get(c)||null,t,n,a,r,l)),!0}return!1}function uv(t){var n=kt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Pl(t.priority,function(){sv(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Pl(t.priority,function(){sv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Qu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=hh(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Qc=r,a.target.dispatchEvent(r),Qc=null}else return n=ee(a),n!==null&&rv(n),t.blockedOn=a,!1;n.shift()}return!0}function cv(t,n,a){Qu(t)&&a.delete(n)}function ZM(){mh=!1,dr!==null&&Qu(dr)&&(dr=null),hr!==null&&Qu(hr)&&(hr=null),pr!==null&&Qu(pr)&&(pr=null),dl.forEach(cv),hl.forEach(cv)}function ju(t,n){t.blockedOn===n&&(t.blockedOn=null,mh||(mh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ZM)))}var Ju=null;function fv(t){Ju!==t&&(Ju=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Ju===t&&(Ju=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(ph(r||a)===null)continue;break}var c=ee(a);c!==null&&(t.splice(n,3),n-=3,Qf(c,{pending:!0,data:l,method:a.method,action:r},r,l))}}))}function js(t){function n(F){return ju(F,t)}dr!==null&&ju(dr,t),hr!==null&&ju(hr,t),pr!==null&&ju(pr,t),dl.forEach(n),hl.forEach(n);for(var a=0;a<mr.length;a++){var r=mr[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<mr.length&&(a=mr[0],a.blockedOn===null);)uv(a),a.blockedOn===null&&mr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var l=a[r],c=a[r+1],p=l[Un]||null;if(typeof c=="function")p||fv(a);else if(p){var b=null;if(c&&c.hasAttribute("formAction")){if(l=c,p=c[Un]||null)b=p.formAction;else if(ph(l)!==null)continue}else b=p.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),fv(a)}}}function dv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(p){return l=p})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function gh(t){this._internalRoot=t}$u.prototype.render=gh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=gi();iv(a,r,t,n,null,null)},$u.prototype.unmount=gh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;iv(t.current,2,null,t,null,null),Fu(),n[A]=null}};function $u(t){this._internalRoot=t}$u.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ao();t={blockedOn:null,target:t,priority:n};for(var a=0;a<mr.length&&n!==0&&n<mr[a].priority;a++);mr.splice(a,0,t),a===0&&uv(t)}};var hv=e.version;if(hv!=="19.3.1")throw Error(s(527,hv,"19.3.1"));Vt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?S(t):null,t=t===null?null:t.stateNode,t};var KM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tc.isDisabled&&tc.supportsFiber)try{re=tc.inject(KM),le=tc}catch{}}return gl.createRoot=function(t,n){if(!u(t))throw Error(s(299));var a=!1,r="",l=n0,c=i0,p=a0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(p=n.onRecoverableError)),n=ev(t,1,!1,null,null,a,r,null,l,c,p,dv),t[A]=n.current,qd(t),new gh(n)},gl.hydrateRoot=function(t,n,a){if(!u(t))throw Error(s(299));var r=!1,l="",c=n0,p=i0,b=a0,F=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(p=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=ev(t,1,!0,n,a??null,r,l,F,c,p,b,dv),n.context=nv(null),a=n.current,r=gi(),r=bo(r),l=$a(r),l.callback=null,tr(a,l,r),a=r,n.current.lanes=a,ka(n,a),ra(n),t[A]=n.current,qd(t),new $u(n)},gl.version="19.3.1",gl}var Ev;function rE(){if(Ev)return Sh.exports;Ev=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Sh.exports=aE(),Sh.exports}var sE=rE();const Tv=[{id:"works",title:"Works"},{id:"about",title:"About"},{id:"practice",title:"Practice"},{id:"contact",title:"Contact"}],ua="ankit_998877@yahoo.com",bl=[{name:"OSS audits",dest:{page:"practice",caseId:"audits"},kind:"card",kicker:"Clearance",title:"OSS audits",body:"Composition analysis, license identification, and a ship, fix, or escalate call. Protex, Hub, and FOSSology, used on the actual tree.",chips:["Protex","Hub","FOSSology"]},{name:"Remediation",dest:{page:"practice",caseId:"remediation"},kind:"card",kicker:"Conflicts",title:"Remediation",body:"Copyleft conflicts, missing notices, and version upgrades — fixed with as little churn to the roadmap as the license allows.",chips:["GPL","MIT","Apache-2.0"]},{name:"Python & SBOM",dest:{page:"practice",caseId:"python"},kind:"card",kicker:"Automation",title:"Python & SBOM",body:"Scan parsers, SBOM generators, and short dashboards that take a review from days down to hours.",chips:["Python","SBOM","Scripting"]},{name:"AI-assisted review",dest:{page:"practice",caseId:"ai"},kind:"card",kicker:"Human in the loop",title:"AI-assisted review",body:"Models triage findings, draft notices, and explain risk in plain language. A person still makes the call.",chips:["Triage","Drafting","QA"]},{name:"Ankit Sharma",dest:{page:"about",focus:0},kind:"portrait"},{name:"Web development",dest:{page:"practice",caseId:"web"},kind:"card",kicker:"Interfaces",title:"Web development",body:"Clean, responsive interfaces for reports and internal tools. Accessible, fast, and ready for a real release.",chips:["HTML","CSS","JS"]},{name:"FOSS training",dest:{page:"practice",caseId:"training"},kind:"card",kicker:"Enablement",title:"FOSS training",body:"Guardrails developers actually follow: contribution rules, approval flows, and office hours instead of a policy binder.",chips:["Policy","Training"]},{name:"Scan to ship",dest:{page:"practice",caseId:"method"},kind:"steps"},{name:"Off the desk",dest:{page:"about",focus:3},kind:"life"}],$h=["Profile","About","In numbers","Experience"],Tc=[{when:"2014 — 2016",company:"Lyra Infosystems",title:"Solutions Consultant",body:"Learned the compliance craft end to end: scanning, triage, and client-facing remediation guidance.",mark:"L"},{when:"2016 — 2019",company:"Siemens",title:"License Management Risk Specialist",body:"Owned license-risk reviews for large product lines and turned ambiguous findings into shippable decisions.",mark:"S"},{when:"2019 — 2021",company:"Edgeverve",title:"Member, IP Professional",body:"Bridged IP policy and engineering delivery — process, training, and pre-release clearance.",mark:"E"},{when:"2021 — Now",company:"Amdocs",title:"Sr. Technology Specialist",body:"Leading OSS compliance at scale, plus Python automation and AI-assisted review workflows.",mark:"A",current:!0}],qp=[{n:"01",title:"Scan",body:"Inventory everything. Assume nothing."},{n:"02",title:"Triage",body:"Separate noise from real license risk."},{n:"03",title:"Remediate",body:"Fix with code, upgrades, or notices."},{n:"04",title:"Ship",body:"Document, automate, and train the team."}],TS=[{title:"Novel reading",body:"Exploring worlds through words — a steady source of focus and empathy."},{title:"Table tennis & cricket",body:"Fast reflexes at the table, patience at the crease."},{title:"Blogging",body:"Compliance notes, Python tips, and AI notes in the plain version."}],oE=[{name:"OSS compliance",value:"90"},{name:"Python",value:"75"},{name:"Vibe coding",value:"75"},{name:"Artificial intelligence",value:"70"},{name:"Web development",value:"70"}],Qn=[{id:"audits",n:"01",title:"OSS audits & clearance",small:"Inventory to sign-off",lede:"A full picture of third-party code, and a decision a release can use.",intro:"Composition analysis, license identification, and risk sign-off using Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology. The output is a ship, fix, or escalate call for each finding — not an 80-page PDF.",facts:[{dt:"Where",dd:"Product trees",small:"Before a release leaves"},{dt:"Tools",dd:"Protex, Hub, FOSSology",small:"Code Centre as well"},{dt:"Result",dd:"A clearance a release can hold",small:"Ship, fix, or escalate"}],points:["Full inventory of third-party code. Nothing is assumed to be first-party.","License identification and obligation mapping: attribution, source disclosure, restrictions.","Conflict triage, then one decision per finding."],chips:["Protex","Hub","FOSSology","Code Centre"],close:"The best audit is the one engineering can act on the same week."},{id:"remediation",n:"02",title:"License remediation",small:"Fix the finding",lede:"Copyleft, attribution, and upgrades — with as little roadmap churn as the license allows.",intro:"A finding that only names a problem stops a release. Remediation proposes the upgrade, the patch, or the notice, and stays until the tree actually matches it.",facts:[{dt:"Typical conflicts",dd:"Copyleft and notice gaps",small:"GPL, MIT, Apache-2.0"},{dt:"Preference",dd:"Upgrade or patch",small:"Not a waiver essay"},{dt:"Leaves behind",dd:"A short playbook",small:"So the next scan is quieter"}],points:["Copyleft conflicts resolved against what the product actually distributes.","Attribution and notice gaps closed in the artifact, not only in a spreadsheet.","Version upgrades chosen to clear the license with minimal churn."],chips:["GPL","MIT","Apache-2.0"],close:"Fix it in the tree. The document should describe a fix that already landed."},{id:"python",n:"03",title:"Python automation",small:"Less manual review",lede:"Parsers, SBOMs, and small tools so compliance stops being a hand craft.",intro:"Scan output is only useful if someone can read it before the release train moves. Python utilities turn that output into an SBOM, a notice file, or a page a developer will actually open.",facts:[{dt:"Built with",dd:"Python",small:"Small and maintainable"},{dt:"Outputs",dd:"SBOM and notices",small:"Plus a short dashboard"},{dt:"Effect",dd:"Days become hours",small:"On a repeat review"}],points:["Scan parsers that drop the noise before a person reads the list.","SBOM and notice generators tied to the build, not to a one-off spreadsheet.","Lightweight reporting pages for the people who have to ship."],chips:["Python","SBOM","Scripting"],close:"Automation stays behind when the review ends. The next release should not start from zero."},{id:"ai",n:"04",title:"AI-assisted review",small:"Still a human sign-off",lede:"Use the model for triage and drafting. Keep the decision with a person.",intro:"AI is good at a first pass: grouping findings, drafting a notice, explaining a license in plain language. It is not the reviewer of record. Every call that changes a release is checked.",facts:[{dt:"Used for",dd:"Triage and drafts",small:"Not the final call"},{dt:"Checked by",dd:"A person",small:"Before it reaches the tree"},{dt:"Tone",dd:"Plain language",small:"Engineers can read it"}],points:["Cluster noisy scanner output so the real conflicts surface first.","Draft notices and explanations a developer does not have to translate.","QA the draft against the license text before it is treated as advice."],chips:["Triage","Drafting","QA"],close:"The model drafts. The reviewer signs."},{id:"web",n:"05",title:"Web development",small:"Tools people open",lede:"Interfaces for reports and internal tools — fast, responsive, and accessible.",intro:"Compliance work dies in inboxes. A small, clear interface — a report, a tracker, a notice page — is often the difference between a finding that gets fixed and one that gets forwarded.",facts:[{dt:"Scope",dd:"Reports and tools",small:"Not a marketing site by default"},{dt:"Stack",dd:"HTML, CSS, JS",small:"Whatever the team will maintain"},{dt:"Bar",dd:"Production-ready",small:"Accessible and fast"}],points:["Pages that explain a scan without making the reader learn the scanner.","Responsive layouts, because reviews happen on whatever screen is nearby.","No framework the team cannot carry after the engagement."],chips:["HTML","CSS","JS"],close:"If the report is unpleasant to open, the review is not finished."},{id:"training",n:"06",title:"FOSS training & policy",small:"Rules people follow",lede:"Contribution rules, approval flows, and office hours — written for engineers.",intro:"Policy that only legal can read does not change a pull request. Training here is short, specific, and backed by a person who will answer the awkward case.",facts:[{dt:"Form",dd:"Office hours",small:"Plus a short written rule"},{dt:"Covers",dd:"Contribution and approval",small:"Before code is merged"},{dt:"Test",dd:"Developers follow it",small:"Without a translator"}],points:["Contribution rules that say what to do with an inbound license, not only what to fear.","An approval flow small enough to survive a release week.","Office hours for the case the document did not name."],chips:["Policy","Enablement"],close:"A guardrail nobody follows is just a PDF."},{id:"method",n:"07",title:"Scan to ship",small:"How a review runs",lede:"Four moves. The same ones, whether the tree is familiar or not.",intro:"Engagements are practical and audit-ready. The sequence does not change when the scanner does: know what is in the tree, decide what is actually risk, fix that, then leave the team able to do it again.",facts:[{dt:"01",dd:"Scan",small:"Inventory everything"},{dt:"02",dd:"Triage",small:"Drop the noise"},{dt:"03",dd:"Remediate",small:"Code, upgrade, or notice"},{dt:"04",dd:"Ship",small:"Document, automate, train"}],points:qp.map(o=>`${o.n} ${o.title}. ${o.body}`),chips:["Scan","Triage","Remediate","Ship"],close:"When the review ends, the next one should start further along."}],bS=[{q:"What does an OSS compliance review actually cover?",a:"Full inventory of third-party code, license identification, obligation mapping (attribution, source disclosure, restrictions), conflict triage, and a clear ship, fix, or escalate decision for each finding."},{q:"How do you work with engineering teams?",a:"Async-first and developer-friendly: a shared tracker, minimal meetings, and fixes proposed as upgrades or patches — not just a list of problems. Automation and short playbooks stay behind when the review ends."},{q:"Can you help with Python or internal tooling?",a:"Yes. Small, maintainable Python utilities — scan parsers, SBOM and notice generators, and lightweight reporting pages — so compliance work stops being manual."}],lE=["OSS audit","Remediation","Python tooling","Team training","Web tool","Something else"],bv=["10:00","11:30","14:00","16:30"];function Li(){return typeof window>"u"?!1:window.matchMedia("(pointer: coarse)").matches||window.innerWidth/window.innerHeight<.9}function _l(o){return(o==="works"||o==="about")&&Li()?0:-1}function Av(o){const e=o.replace(/^#/,"").trim();if(!e)return null;const[i,s]=e.split("/");if(i!=="works"&&i!=="about"&&i!=="practice"&&i!=="contact")return null;const u=i==="practice"&&s&&Qn.some(f=>f.id===s)?s:void 0;return{page:i,caseId:u}}function uE(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date)}function cE(o,e){const[i,s,u]=o.split("-").map(Number),f=new Date(Date.UTC(i,s-1,u+e,6,0,0));return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(f)}function bc(o,e){const[i,s,u]=o.split("-").map(Number),f=new Date(Date.UTC(i,s-1,u,6,0,0));return new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",...e}).format(f)}function fE(o){const e=uE(),i=[];for(let s=1;i.length<o&&s<24;s++){const u=cE(e,s),f=bc(u,{weekday:"short"});f==="Sat"||f==="Sun"||i.push(u)}return i}const Yp="187",dE=0,Rv=1,hE=2,Ac=1,pE=2,El=3,ns=0,si=1,Ia=2,ho=0,Al=1,Cv=2,wv=3,Nv=4,mE=5,fo=100,gE=101,_E=102,vE=103,SE=104,xE=200,yE=201,ME=202,EE=203,AS=204,RS=205,TE=206,bE=207,AE=208,RE=209,CE=210,wE=211,NE=212,DE=213,UE=214,tp=0,ep=1,np=2,Rl=3,ip=4,ap=5,rp=6,sp=7,CS=0,LE=1,OE=2,za=0,wS=1,NS=2,DS=3,US=4,LS=5,OS=6,PS=7,IS=300,mo=301,Cl=302,Eh=303,Th=304,op=1e3,Fa=1001,lp=1002,Bn=1003,PE=1004,ec=1005,ri=1006,bh=1007,Tr=1008,Oi=1009,FS=1010,zS=1011,wl=1012,Zp=1013,pa=1014,ca=1015,ma=1016,Kp=1017,Qp=1018,go=1020,BS=35902,HS=35899,GS=1021,VS=1022,fa=1023,Ar=1026,br=1027,kS=1028,jp=1029,is=1030,Jp=1031,$p=1033,Rc=33776,Cc=33777,wc=33778,Nc=33779,up=35840,cp=35841,fp=35842,dp=35843,hp=36196,pp=37492,mp=37496,gp=37488,_p=37489,Lc=37490,vp=37491,Sp=37808,xp=37809,yp=37810,Mp=37811,Ep=37812,Tp=37813,bp=37814,Ap=37815,Rp=37816,Cp=37817,wp=37818,Np=37819,Dp=37820,Up=37821,Lp=36492,Op=36494,Pp=36495,Ip=36283,Fp=36284,Oc=36285,zp=36286,IE=3200,Dv=0,FE=1,Er="",ii="srgb",Pc="srgb-linear",Ic="linear",je="srgb",Ah=7680,zE=519,BE=512,HE=513,GE=514,XS=515,VE=516,kE=517,WS=518,qS=519,XE=35044,Uv="300 es",Zi=2e3,Fc=2001;function WE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function zc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function qE(){const o=zc("canvas");return o.style.display="block",o}const Lv={};function Ov(...o){const e="THREE."+o.shift();console.log(e,...o)}function YS(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function _e(...o){o=YS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function He(...o){o=YS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function Dc(...o){const e=o.join(" ");e in Lv||(Lv[e]=!0,_e(...o))}function YE(o,e,i){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const ZE={[tp]:tp,[np]:rp,[ip]:ip,[Rl]:ap,[ep]:ep,[rp]:np,[sp]:sp,[ap]:Rl};class ss{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const u=s[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=Math.PI/180,Bp=180/Math.PI;function Nl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]).toLowerCase()}function Ie(o,e,i){return Math.max(e,Math.min(i,o))}function KE(o,e){return(o%e+e)%e}function Ch(o,e,i){return(1-i)*o+i*e}function QE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function tm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jE(o,e){if(e.constructor===Float32Array)return o;const i=tm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function JE(o,e){if(e.constructor===Float32Array)return o;const i=tm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const lm=class lm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6],this.y=u[1]*i+u[4]*s+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ie(this.x,e.x,i.x),this.y=Ie(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ie(this.x,e,i),this.y=Ie(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ie(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ie(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),u=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*u+e.x,this.y=f*u+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lm.prototype.isVector2=!0;let Ge=lm;class xo{constructor(e=0,i=0,s=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=u}static slerpFlat(e,i,s,u,f,d,h){let g=s[u+0],m=s[u+1],S=s[u+2],_=s[u+3],v=f[d+0],E=f[d+1],R=f[d+2],N=f[d+3];if(_!==N||g!==v||m!==E||S!==R){let x=g*v+m*E+S*R+_*N;x<0&&(v=-v,E=-E,R=-R,N=-N,x=-x);let M=1-h;if(x<.9995){const D=Math.acos(x),z=Math.sin(D);M=Math.sin(M*D)/z,h=Math.sin(h*D)/z,g=g*M+v*h,m=m*M+E*h,S=S*M+R*h,_=_*M+N*h}else{g=g*M+v*h,m=m*M+E*h,S=S*M+R*h,_=_*M+N*h;const D=1/Math.sqrt(g*g+m*m+S*S+_*_);g*=D,m*=D,S*=D,_*=D}}e[i]=g,e[i+1]=m,e[i+2]=S,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,u,f,d){const h=s[u],g=s[u+1],m=s[u+2],S=s[u+3],_=f[d],v=f[d+1],E=f[d+2],R=f[d+3];return e[i]=h*R+S*_+g*E-m*v,e[i+1]=g*R+S*v+m*_-h*E,e[i+2]=m*R+S*E+h*v-g*_,e[i+3]=S*R-h*_-g*v-m*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,u){return this._x=e,this._y=i,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,u=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,m=h(s/2),S=h(u/2),_=h(f/2),v=g(s/2),E=g(u/2),R=g(f/2);switch(d){case"XYZ":this._x=v*S*_+m*E*R,this._y=m*E*_-v*S*R,this._z=m*S*R+v*E*_,this._w=m*S*_-v*E*R;break;case"YXZ":this._x=v*S*_+m*E*R,this._y=m*E*_-v*S*R,this._z=m*S*R-v*E*_,this._w=m*S*_+v*E*R;break;case"ZXY":this._x=v*S*_-m*E*R,this._y=m*E*_+v*S*R,this._z=m*S*R+v*E*_,this._w=m*S*_-v*E*R;break;case"ZYX":this._x=v*S*_-m*E*R,this._y=m*E*_+v*S*R,this._z=m*S*R-v*E*_,this._w=m*S*_+v*E*R;break;case"YZX":this._x=v*S*_+m*E*R,this._y=m*E*_+v*S*R,this._z=m*S*R-v*E*_,this._w=m*S*_-v*E*R;break;case"XZY":this._x=v*S*_-m*E*R,this._y=m*E*_-v*S*R,this._z=m*S*R+v*E*_,this._w=m*S*_+v*E*R;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,u=Math.sin(s);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],u=i[4],f=i[8],d=i[1],h=i[5],g=i[9],m=i[2],S=i[6],_=i[10],v=s+h+_;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(S-g)*E,this._y=(f-m)*E,this._z=(d-u)*E}else if(s>h&&s>_){const E=2*Math.sqrt(1+s-h-_);this._w=(S-g)/E,this._x=.25*E,this._y=(u+d)/E,this._z=(f+m)/E}else if(h>_){const E=2*Math.sqrt(1+h-s-_);this._w=(f-m)/E,this._x=(u+d)/E,this._y=.25*E,this._z=(g+S)/E}else{const E=2*Math.sqrt(1+_-s-h);this._w=(d-u)/E,this._x=(f+m)/E,this._y=(g+S)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ie(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const u=Math.min(1,i/s);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,u=e._y,f=e._z,d=e._w,h=i._x,g=i._y,m=i._z,S=i._w;return this._x=s*S+d*h+u*m-f*g,this._y=u*S+d*g+f*h-s*m,this._z=f*S+d*m+s*g-u*h,this._w=d*S-s*h-u*g-f*m,this._onChangeCallback(),this}slerp(e,i){let s=e._x,u=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,u=-u,f=-f,d=-d,h=-h);let g=1-i;if(h<.9995){const m=Math.acos(h),S=Math.sin(m);g=Math.sin(g*m)/S,i=Math.sin(i*m)/S,this._x=this._x*g+s*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this._onChangeCallback()}else this._x=this._x*g+s*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const um=class um{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Pv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Pv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*u,this.y=f[1]*i+f[4]*s+f[7]*u,this.z=f[2]*i+f[5]*s+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,u=this.z,f=e.x,d=e.y,h=e.z,g=e.w,m=2*(d*u-h*s),S=2*(h*i-f*u),_=2*(f*s-d*i);return this.x=i+g*m+d*_-h*S,this.y=s+g*S+h*m-f*_,this.z=u+g*_+f*S-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*u,this.y=f[1]*i+f[5]*s+f[9]*u,this.z=f[2]*i+f[6]*s+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ie(this.x,e.x,i.x),this.y=Ie(this.y,e.y,i.y),this.z=Ie(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ie(this.x,e,i),this.y=Ie(this.y,e,i),this.z=Ie(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ie(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,u=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=u*g-f*h,this.y=f*d-s*g,this.z=s*h-u*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ie(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,u=this.z-e.z;return i*i+s*s+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const u=Math.sin(i)*e;return this.x=u*Math.sin(s),this.y=Math.cos(i)*e,this.z=u*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};um.prototype.isVector3=!0;let ht=um;const wh=new ht,Pv=new xo,cm=class cm{constructor(e,i,s,u,f,d,h,g,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,d,h,g,m)}set(e,i,s,u,f,d,h,g,m){const S=this.elements;return S[0]=e,S[1]=u,S[2]=h,S[3]=i,S[4]=f,S[5]=g,S[6]=s,S[7]=d,S[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,d=s[0],h=s[3],g=s[6],m=s[1],S=s[4],_=s[7],v=s[2],E=s[5],R=s[8],N=u[0],x=u[3],M=u[6],D=u[1],z=u[4],L=u[7],O=u[2],I=u[5],y=u[8];return f[0]=d*N+h*D+g*O,f[3]=d*x+h*z+g*I,f[6]=d*M+h*L+g*y,f[1]=m*N+S*D+_*O,f[4]=m*x+S*z+_*I,f[7]=m*M+S*L+_*y,f[2]=v*N+E*D+R*O,f[5]=v*x+E*z+R*I,f[8]=v*M+E*L+R*y,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],S=e[8];return i*d*S-i*h*m-s*f*S+s*h*g+u*f*m-u*d*g}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],S=e[8],_=S*d-h*m,v=h*g-S*f,E=m*f-d*g,R=i*_+s*v+u*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/R;return e[0]=_*N,e[1]=(u*m-S*s)*N,e[2]=(h*s-u*d)*N,e[3]=v*N,e[4]=(S*i-u*g)*N,e[5]=(u*f-h*i)*N,e[6]=E*N,e[7]=(s*g-m*i)*N,e[8]=(d*i-s*f)*N,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,u,f,d,h){const g=Math.cos(f),m=Math.sin(f);return this.set(s*g,s*m,-s*(g*d+m*h)+d+e,-u*m,u*g,-u*(-m*d+g*h)+h+i,0,0,1),this}scale(e,i){return Dc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(e,i)),this}rotate(e){return Dc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-e)),this}translate(e,i){return Dc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<9;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cm.prototype.isMatrix3=!0;let Se=cm;const Nh=new Se,Iv=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fv=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $E(){const o={enabled:!0,workingColorSpace:Pc,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===je&&(u.r=Ba(u.r),u.g=Ba(u.g),u.b=Ba(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===je&&(u.r=po(u.r),u.g=po(u.g),u.b=po(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Er?Ic:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Pc]:{primaries:e,whitePoint:s,transfer:Ic,toXYZ:Iv,fromXYZ:Fv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:s,transfer:je,toXYZ:Iv,fromXYZ:Fv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),o}const Pe=$E();function Ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function po(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Js;class tT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Js===void 0&&(Js=zc("canvas")),Js.width=e.width,Js.height=e.height;const u=Js.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),s=Js}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=zc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const u=s.getImageData(0,0,e.width,e.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Ba(f[d]/255)*255;return s.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ba(i[s]/255)*255):i[s]=Ba(i[s]);return{data:i,width:e.width,height:e.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eT=0;class em{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eT++}),this.uuid=Nl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(Dh(u[d].image)):f.push(Dh(u[d]))}else f=Dh(u);s.url=f}return i||(e.images[this.uuid]=s),s}}function Dh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?tT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}let nT=0;const Uh=new ht;class Xn extends ss{constructor(e=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,s=Fa,u=Fa,f=ri,d=Tr,h=fa,g=Oi,m=Xn.DEFAULT_ANISOTROPY,S=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=Nl(),this.name="",this.source=new em(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=g,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){_e(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){_e(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==IS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case op:e.x=e.x-Math.floor(e.x);break;case Fa:e.x=e.x<0?0:1;break;case lp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case op:e.y=e.y-Math.floor(e.y);break;case Fa:e.y=e.y<0?0:1;break;case lp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=IS;Xn.DEFAULT_ANISOTROPY=1;const fm=class fm{constructor(e=0,i=0,s=0,u=1){this.x=e,this.y=i,this.z=s,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,u){return this.x=e,this.y=i,this.z=s,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*u+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,u,f;const g=e.elements,m=g[0],S=g[4],_=g[8],v=g[1],E=g[5],R=g[9],N=g[2],x=g[6],M=g[10];if(Math.abs(S-v)<.01&&Math.abs(_-N)<.01&&Math.abs(R-x)<.01){if(Math.abs(S+v)<.1&&Math.abs(_+N)<.1&&Math.abs(R+x)<.1&&Math.abs(m+E+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(m+1)/2,L=(E+1)/2,O=(M+1)/2,I=(S+v)/4,y=(_+N)/4,w=(R+x)/4;return z>L&&z>O?z<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(z),u=I/s,f=y/s):L>O?L<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(L),s=I/u,f=w/u):O<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(O),s=y/f,u=w/f),this.set(s,u,f,i),this}let D=Math.sqrt((x-R)*(x-R)+(_-N)*(_-N)+(v-S)*(v-S));return Math.abs(D)<.001&&(D=1),this.x=(x-R)/D,this.y=(_-N)/D,this.z=(v-S)/D,this.w=Math.acos((m+E+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ie(this.x,e.x,i.x),this.y=Ie(this.y,e.y,i.y),this.z=Ie(this.z,e.z,i.z),this.w=Ie(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ie(this.x,e,i),this.y=Ie(this.y,e,i),this.z=Ie(this.z,e,i),this.w=Ie(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ie(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fm.prototype.isVector4=!0;let pn=fm;class iT extends ss{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new pn(0,0,e,i),this.scissorTest=!1,this.viewport=new pn(0,0,e,i),this.textures=[];const u=s.count;for(let f=0;f<u;f++)this.textures[f]=new Xn({width:e,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=s,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new em(u)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ha extends iT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class ZS extends Xn{constructor(e=null,i=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class aT extends Xn{constructor(e=null,i=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const kc=class kc{constructor(e,i,s,u,f,d,h,g,m,S,_,v,E,R,N,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,d,h,g,m,S,_,v,E,R,N,x)}set(e,i,s,u,f,d,h,g,m,S,_,v,E,R,N,x){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=u,M[1]=f,M[5]=d,M[9]=h,M[13]=g,M[2]=m,M[6]=S,M[10]=_,M[14]=v,M[3]=E,M[7]=R,M[11]=N,M[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kc().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,u=1/$s.setFromMatrixColumn(e,0).length(),f=1/$s.setFromMatrixColumn(e,1).length(),d=1/$s.setFromMatrixColumn(e,2).length();return i[0]=s[0]*u,i[1]=s[1]*u,i[2]=s[2]*u,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,u=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(u),m=Math.sin(u),S=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const v=d*S,E=d*_,R=h*S,N=h*_;i[0]=g*S,i[4]=-g*_,i[8]=m,i[1]=E+R*m,i[5]=v-N*m,i[9]=-h*g,i[2]=N-v*m,i[6]=R+E*m,i[10]=d*g}else if(e.order==="YXZ"){const v=g*S,E=g*_,R=m*S,N=m*_;i[0]=v+N*h,i[4]=R*h-E,i[8]=d*m,i[1]=d*_,i[5]=d*S,i[9]=-h,i[2]=E*h-R,i[6]=N+v*h,i[10]=d*g}else if(e.order==="ZXY"){const v=g*S,E=g*_,R=m*S,N=m*_;i[0]=v-N*h,i[4]=-d*_,i[8]=R+E*h,i[1]=E+R*h,i[5]=d*S,i[9]=N-v*h,i[2]=-d*m,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const v=d*S,E=d*_,R=h*S,N=h*_;i[0]=g*S,i[4]=R*m-E,i[8]=v*m+N,i[1]=g*_,i[5]=N*m+v,i[9]=E*m-R,i[2]=-m,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const v=d*g,E=d*m,R=h*g,N=h*m;i[0]=g*S,i[4]=N-v*_,i[8]=R*_+E,i[1]=_,i[5]=d*S,i[9]=-h*S,i[2]=-m*S,i[6]=E*_+R,i[10]=v-N*_}else if(e.order==="XZY"){const v=d*g,E=d*m,R=h*g,N=h*m;i[0]=g*S,i[4]=-_,i[8]=m*S,i[1]=v*_+N,i[5]=d*S,i[9]=E*_-R,i[2]=R*_-E,i[6]=h*S,i[10]=N*_+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rT,e,sT)}lookAt(e,i,s){const u=this.elements;return vi.subVectors(e,i),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),_r.crossVectors(s,vi),_r.lengthSq()===0&&(Math.abs(s.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),_r.crossVectors(s,vi)),_r.normalize(),nc.crossVectors(vi,_r),u[0]=_r.x,u[4]=nc.x,u[8]=vi.x,u[1]=_r.y,u[5]=nc.y,u[9]=vi.y,u[2]=_r.z,u[6]=nc.z,u[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,d=s[0],h=s[4],g=s[8],m=s[12],S=s[1],_=s[5],v=s[9],E=s[13],R=s[2],N=s[6],x=s[10],M=s[14],D=s[3],z=s[7],L=s[11],O=s[15],I=u[0],y=u[4],w=u[8],$=u[12],H=u[1],q=u[5],J=u[9],ft=u[13],X=u[2],st=u[6],Y=u[10],k=u[14],ut=u[3],tt=u[7],ct=u[11],At=u[15];return f[0]=d*I+h*H+g*X+m*ut,f[4]=d*y+h*q+g*st+m*tt,f[8]=d*w+h*J+g*Y+m*ct,f[12]=d*$+h*ft+g*k+m*At,f[1]=S*I+_*H+v*X+E*ut,f[5]=S*y+_*q+v*st+E*tt,f[9]=S*w+_*J+v*Y+E*ct,f[13]=S*$+_*ft+v*k+E*At,f[2]=R*I+N*H+x*X+M*ut,f[6]=R*y+N*q+x*st+M*tt,f[10]=R*w+N*J+x*Y+M*ct,f[14]=R*$+N*ft+x*k+M*At,f[3]=D*I+z*H+L*X+O*ut,f[7]=D*y+z*q+L*st+O*tt,f[11]=D*w+z*J+L*Y+O*ct,f[15]=D*$+z*ft+L*k+O*At,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],u=e[8],f=e[12],d=e[1],h=e[5],g=e[9],m=e[13],S=e[2],_=e[6],v=e[10],E=e[14],R=e[3],N=e[7],x=e[11],M=e[15],D=g*E-m*v,z=h*E-m*_,L=h*v-g*_,O=d*E-m*S,I=d*v-g*S,y=d*_-h*S;return i*(N*D-x*z+M*L)-s*(R*D-x*O+M*I)+u*(R*z-N*O+M*y)-f*(R*L-N*I+x*y)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],u=e[8],f=e[1],d=e[5],h=e[9],g=e[2],m=e[6],S=e[10];return i*(d*S-h*m)-s*(f*S-h*g)+u*(f*m-d*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],S=e[8],_=e[9],v=e[10],E=e[11],R=e[12],N=e[13],x=e[14],M=e[15],D=i*h-s*d,z=i*g-u*d,L=i*m-f*d,O=s*g-u*h,I=s*m-f*h,y=u*m-f*g,w=S*N-_*R,$=S*x-v*R,H=S*M-E*R,q=_*x-v*N,J=_*M-E*N,ft=v*M-E*x,X=D*ft-z*J+L*q+O*H-I*$+y*w;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const st=1/X;return e[0]=(h*ft-g*J+m*q)*st,e[1]=(u*J-s*ft-f*q)*st,e[2]=(N*y-x*I+M*O)*st,e[3]=(v*I-_*y-E*O)*st,e[4]=(g*H-d*ft-m*$)*st,e[5]=(i*ft-u*H+f*$)*st,e[6]=(x*L-R*y-M*z)*st,e[7]=(S*y-v*L+E*z)*st,e[8]=(d*J-h*H+m*w)*st,e[9]=(s*H-i*J-f*w)*st,e[10]=(R*I-N*L+M*D)*st,e[11]=(_*L-S*I-E*D)*st,e[12]=(h*$-d*q-g*w)*st,e[13]=(i*q-s*$+u*w)*st,e[14]=(N*z-R*O-x*D)*st,e[15]=(S*O-_*z+v*D)*st,this}scale(e){const i=this.elements,s=e.x,u=e.y,f=e.z;return i[0]*=s,i[4]*=u,i[8]*=f,i[1]*=s,i[5]*=u,i[9]*=f,i[2]*=s,i[6]*=u,i[10]*=f,i[3]*=s,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,u))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),u=Math.sin(i),f=1-s,d=e.x,h=e.y,g=e.z,m=f*d,S=f*h;return this.set(m*d+s,m*h-u*g,m*g+u*h,0,m*h+u*g,S*h+s,S*g-u*d,0,m*g-u*h,S*g+u*d,f*g*g+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,u,f,d){return this.set(1,s,f,0,e,1,d,0,i,u,1,0,0,0,0,1),this}compose(e,i,s){const u=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,m=f+f,S=d+d,_=h+h,v=f*m,E=f*S,R=f*_,N=d*S,x=d*_,M=h*_,D=g*m,z=g*S,L=g*_,O=s.x,I=s.y,y=s.z;return u[0]=(1-(N+M))*O,u[1]=(E+L)*O,u[2]=(R-z)*O,u[3]=0,u[4]=(E-L)*I,u[5]=(1-(v+M))*I,u[6]=(x+D)*I,u[7]=0,u[8]=(R+z)*y,u[9]=(x-D)*y,u[10]=(1-(v+N))*y,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,s){const u=this.elements;e.x=u[12],e.y=u[13],e.z=u[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let d=$s.set(u[0],u[1],u[2]).length();const h=$s.set(u[4],u[5],u[6]).length(),g=$s.set(u[8],u[9],u[10]).length();f<0&&(d=-d),ki.copy(this);const m=1/d,S=1/h,_=1/g;return ki.elements[0]*=m,ki.elements[1]*=m,ki.elements[2]*=m,ki.elements[4]*=S,ki.elements[5]*=S,ki.elements[6]*=S,ki.elements[8]*=_,ki.elements[9]*=_,ki.elements[10]*=_,i.setFromRotationMatrix(ki),s.x=d,s.y=h,s.z=g,this}makePerspective(e,i,s,u,f,d,h=Zi,g=!1){const m=this.elements,S=2*f/(i-e),_=2*f/(s-u),v=(i+e)/(i-e),E=(s+u)/(s-u);let R,N;if(g)R=f/(d-f),N=d*f/(d-f);else if(h===Zi)R=-(d+f)/(d-f),N=-2*d*f/(d-f);else if(h===Fc)R=-d/(d-f),N=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=S,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=_,m[9]=E,m[13]=0,m[2]=0,m[6]=0,m[10]=R,m[14]=N,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,u,f,d,h=Zi,g=!1){const m=this.elements,S=2/(i-e),_=2/(s-u),v=-(i+e)/(i-e),E=-(s+u)/(s-u);let R,N;if(g)R=1/(d-f),N=d/(d-f);else if(h===Zi)R=-2/(d-f),N=-(d+f)/(d-f);else if(h===Fc)R=-1/(d-f),N=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=S,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=_,m[9]=0,m[13]=E,m[2]=0,m[6]=0,m[10]=R,m[14]=N,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<16;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};kc.prototype.isMatrix4=!0;let mn=kc;const $s=new ht,ki=new mn,rT=new ht(0,0,0),sT=new ht(1,1,1),_r=new ht,nc=new ht,vi=new ht,zv=new mn,Bv=new xo;class as{constructor(e=0,i=0,s=0,u=as.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,u=this._order){return this._x=e,this._y=i,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const u=e.elements,f=u[0],d=u[4],h=u[8],g=u[1],m=u[5],S=u[9],_=u[2],v=u[6],E=u[10];switch(i){case"XYZ":this._y=Math.asin(Ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,E),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ie(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ie(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-S,m),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-S,E),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return zv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Bv.setFromEuler(this),this.setFromQuaternion(Bv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}as.DEFAULT_ORDER="XYZ";class nm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let oT=0;const Hv=new ht,to=new xo,Da=new mn,ic=new ht,vl=new ht,lT=new ht,uT=new xo,Gv=new ht(1,0,0),Vv=new ht(0,1,0),kv=new ht(0,0,1),Xv={type:"added"},cT={type:"removed"},eo={type:"childadded",child:null},Lh={type:"childremoved",child:null};class xi extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=Nl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xi.DEFAULT_UP.clone();const e=new ht,i=new as,s=new xo,u=new ht(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new mn},normalMatrix:{value:new Se}}),this.matrix=new mn,this.matrixWorld=new mn,this.matrixAutoUpdate=xi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return to.setFromAxisAngle(e,i),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,i){return to.setFromAxisAngle(e,i),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(Gv,e)}rotateY(e){return this.rotateOnAxis(Vv,e)}rotateZ(e){return this.rotateOnAxis(kv,e)}translateOnAxis(e,i){return Hv.copy(e).applyQuaternion(this.quaternion),this.position.add(Hv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Gv,e)}translateY(e){return this.translateOnAxis(Vv,e)}translateZ(e){return this.translateOnAxis(kv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Da.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?ic.copy(e):ic.set(e,i,s);const u=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Da.lookAt(vl,ic,this.up):Da.lookAt(ic,vl,this.up),this.quaternion.setFromRotationMatrix(Da),u&&(Da.extractRotation(u.matrixWorld),to.setFromRotationMatrix(Da),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xv),eo.child=e,this.dispatchEvent(eo),eo.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(cT),Lh.child=e,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Da.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Da.multiply(e.parent.matrixWorld)),e.applyMatrix4(Da),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xv),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,e,lT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,uT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,u=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*u,f[13]+=s-f[1]*i-f[5]*s-f[9]*u,f[14]+=u-f[2]*i-f[6]*s-f[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const u=this.parent;if(e===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let m=0,S=g.length;m<S;m++){const _=g[m];f(e.shapes,_)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,m=this.material.length;g<m;g++)h.push(f(e.materials,this.material[g]));u.material=h}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];u.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),m=d(e.textures),S=d(e.images),_=d(e.shapes),v=d(e.skeletons),E=d(e.animations),R=d(e.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),m.length>0&&(s.textures=m),S.length>0&&(s.images=S),_.length>0&&(s.shapes=_),v.length>0&&(s.skeletons=v),E.length>0&&(s.animations=E),R.length>0&&(s.nodes=R)}return s.object=u,s;function d(h){const g=[];for(const m in h){const S=h[m];delete S.metadata,g.push(S)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const u=e.children[s];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xi.DEFAULT_UP=new ht(0,1,0);xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ac extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fT={type:"move"};class Oh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ac,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ac,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ht,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ht),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ac,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ht,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ht,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let u=null,f=null,d=null;const h=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const N of e.hand.values()){const x=i.getJointPose(N,s),M=this._getHandJoint(m,N);x!==null&&(M.matrix.fromArray(x.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=x.radius),M.visible=x!==null}const S=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],v=S.position.distanceTo(_.position),E=.02,R=.005;m.inputState.pinching&&v>E+R?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=E-R&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1,g.eventsEnabled&&g.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(u=i.getPose(e.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(fT)))}return h!==null&&(h.visible=u!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new ac;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const KS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},rc={h:0,s:0,l:0};function Ph(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class qe{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,u=Pe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Pe.colorSpaceToWorking(this,u),this}setHSL(e,i,s,u=Pe.workingColorSpace){if(e=KE(e,1),i=Ie(i,0,1),s=Ie(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Ph(d,f,e+1/3),this.g=Ph(d,f,e),this.b=Ph(d,f,e-1/3)}return Pe.colorSpaceToWorking(this,u),this}setStyle(e,i=ii){function s(f){f!==void 0&&parseFloat(f)<1&&_e("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:_e("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);_e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ii){const s=KS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):_e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return Pe.workingToColorSpace(kn.copy(this),e),Math.round(Ie(kn.r*255,0,255))*65536+Math.round(Ie(kn.g*255,0,255))*256+Math.round(Ie(kn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Pe.workingColorSpace){Pe.workingToColorSpace(kn.copy(this),i);const s=kn.r,u=kn.g,f=kn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let g,m;const S=(h+d)/2;if(h===d)g=0,m=0;else{const _=d-h;switch(m=S<=.5?_/(d+h):_/(2-d-h),d){case s:g=(u-f)/_+(u<f?6:0);break;case u:g=(f-s)/_+2;break;case f:g=(s-u)/_+4;break}g/=6}return e.h=g,e.s=m,e.l=S,e}getRGB(e,i=Pe.workingColorSpace){return Pe.workingToColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=ii){Pe.workingToColorSpace(kn.copy(this),e);const i=kn.r,s=kn.g,u=kn.b;return e!==ii?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(e,i,s){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+i,vr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(vr),e.getHSL(rc);const s=Ch(vr.h,rc.h,i),u=Ch(vr.s,rc.s,i),f=Ch(vr.l,rc.l,i);return this.setHSL(s,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*u,this.g=f[1]*i+f[4]*s+f[7]*u,this.b=f[2]*i+f[5]*s+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new qe;qe.NAMES=KS;let dT=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}};const Xi=new ht,Ua=new ht,Ih=new ht,La=new ht,no=new ht,io=new ht,Wv=new ht,Fh=new ht,zh=new ht,Bh=new ht,Hh=new pn,Gh=new pn,Vh=new pn;class Yi{constructor(e=new ht,i=new ht,s=new ht){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,u){u.subVectors(s,i),Xi.subVectors(e,i),u.cross(Xi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,s,u,f){Xi.subVectors(u,i),Ua.subVectors(s,i),Ih.subVectors(e,i);const d=Xi.dot(Xi),h=Xi.dot(Ua),g=Xi.dot(Ih),m=Ua.dot(Ua),S=Ua.dot(Ih),_=d*m-h*h;if(_===0)return f.set(0,0,0),null;const v=1/_,E=(m*g-h*S)*v,R=(d*S-h*g)*v;return f.set(1-E-R,R,E)}static containsPoint(e,i,s,u){return this.getBarycoord(e,i,s,u,La)===null?!1:La.x>=0&&La.y>=0&&La.x+La.y<=1}static getInterpolation(e,i,s,u,f,d,h,g){return this.getBarycoord(e,i,s,u,La)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,La.x),g.addScaledVector(d,La.y),g.addScaledVector(h,La.z),g)}static getInterpolatedAttribute(e,i,s,u,f,d){return Hh.setScalar(0),Gh.setScalar(0),Vh.setScalar(0),Hh.fromBufferAttribute(e,i),Gh.fromBufferAttribute(e,s),Vh.fromBufferAttribute(e,u),d.setScalar(0),d.addScaledVector(Hh,f.x),d.addScaledVector(Gh,f.y),d.addScaledVector(Vh,f.z),d}static isFrontFacing(e,i,s,u){return Xi.subVectors(s,i),Ua.subVectors(e,i),Xi.cross(Ua).dot(u)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,u){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,s,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),Ua.subVectors(this.a,this.b),Xi.cross(Ua).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Yi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,u,f){return Yi.getInterpolation(e,this.a,this.b,this.c,i,s,u,f)}containsPoint(e){return Yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,u=this.b,f=this.c;let d,h;no.subVectors(u,s),io.subVectors(f,s),Fh.subVectors(e,s);const g=no.dot(Fh),m=io.dot(Fh);if(g<=0&&m<=0)return i.copy(s);zh.subVectors(e,u);const S=no.dot(zh),_=io.dot(zh);if(S>=0&&_<=S)return i.copy(u);const v=g*_-S*m;if(v<=0&&g>=0&&S<=0&&g-S>0)return d=g/(g-S),i.copy(s).addScaledVector(no,d);Bh.subVectors(e,f);const E=no.dot(Bh),R=io.dot(Bh);if(R>=0&&E<=R)return i.copy(f);const N=E*m-g*R;if(N<=0&&m>=0&&R<=0)return h=m/(m-R),i.copy(s).addScaledVector(io,h);const x=S*R-E*_;if(x<=0&&_-S>=0&&E-R>=0)return Wv.subVectors(f,u),h=(_-S)/(_-S+(E-R)),i.copy(u).addScaledVector(Wv,h);const M=1/(x+N+v);return d=N*M,h=v*M,i.copy(s).addScaledVector(no,d).addScaledVector(io,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Dl{constructor(e=new ht(1/0,1/0,1/0),i=new ht(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Wi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Wi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Wi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Wi):Wi.fromBufferAttribute(f,d),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),sc.copy(s.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}const u=e.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),oc.subVectors(this.max,Sl),ao.subVectors(e.a,Sl),ro.subVectors(e.b,Sl),so.subVectors(e.c,Sl),Sr.subVectors(ro,ao),xr.subVectors(so,ro),jr.subVectors(ao,so);let i=[0,-Sr.z,Sr.y,0,-xr.z,xr.y,0,-jr.z,jr.y,Sr.z,0,-Sr.x,xr.z,0,-xr.x,jr.z,0,-jr.x,-Sr.y,Sr.x,0,-xr.y,xr.x,0,-jr.y,jr.x,0];return!kh(i,ao,ro,so,oc)||(i=[1,0,0,0,1,0,0,0,1],!kh(i,ao,ro,so,oc))?!1:(lc.crossVectors(Sr,xr),i=[lc.x,lc.y,lc.z],kh(i,ao,ro,so,oc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oa=[new ht,new ht,new ht,new ht,new ht,new ht,new ht,new ht],Wi=new ht,sc=new Dl,ao=new ht,ro=new ht,so=new ht,Sr=new ht,xr=new ht,jr=new ht,Sl=new ht,oc=new ht,lc=new ht,Jr=new ht;function kh(o,e,i,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Jr.fromArray(o,f);const h=u.x*Math.abs(Jr.x)+u.y*Math.abs(Jr.y)+u.z*Math.abs(Jr.z),g=e.dot(Jr),m=i.dot(Jr),S=s.dot(Jr);if(Math.max(-Math.max(g,m,S),Math.min(g,m,S))>h)return!1}return!0}const yn=new ht,uc=new Ge;let hT=0;class es extends ss{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=XE,this.updateRanges=[],this.gpuType=ca,this.version=0,this._normalizationScale=e!==void 0?tm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[s+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)uc.fromBufferAttribute(this,i),uc.applyMatrix3(e),this.setXY(i,uc.x,uc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix3(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix4(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyNormalMatrix(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.transformDirection(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this}setXYZW(e,i,s,u,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),u=this._normalize(u),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):jE(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):JE(e,this.array)}}class QS extends es{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class jS extends es{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Ha extends es{constructor(e,i,s){super(new Float32Array(e),i,s)}}const pT=new Dl,xl=new ht,Xh=new ht;class im{constructor(e=new ht,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):pT.setFromPoints(e).getCenter(s);let u=0;for(let f=0,d=e.length;f<d;f++)u=Math.max(u,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xl.subVectors(e,this.center);const i=xl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),u=(s-this.radius)*.5;this.center.addScaledVector(xl,u/s),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xl.copy(e.center).add(Xh)),this.expandByPoint(xl.copy(e.center).sub(Xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let mT=0;const Ui=new mn,Wh=new xi,oo=new ht,Si=new Dl,yl=new Dl,Dn=new ht;class os extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mT++}),this.uuid=Nl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(WE(e)?jS:QS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new Se().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,i,s){return Ui.makeTranslation(e,i,s),this.applyMatrix4(Ui),this}scale(e,i,s){return Ui.makeScale(e,i,s),this.applyMatrix4(Ui),this}lookAt(e){return Wh.lookAt(e),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let u=0,f=e.length;u<f;u++){const d=e[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Ha(s,3))}else{const s=Math.min(e.length,i.count);for(let u=0;u<s;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ht(-1/0,-1/0,-1/0),new ht(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,u=i.length;s<u;s++){const f=i[s];Si.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new im);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ht,1/0);return}if(e){const s=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];yl.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(Si.min,yl.min),Si.expandByPoint(Dn),Dn.addVectors(Si.max,yl.max),Si.expandByPoint(Dn)):(Si.expandByPoint(yl.min),Si.expandByPoint(yl.max))}Si.getCenter(s);let u=0;for(let f=0,d=e.count;f<d;f++)Dn.fromBufferAttribute(e,f),u=Math.max(u,s.distanceToSquared(Dn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let m=0,S=h.count;m<S;m++)Dn.fromBufferAttribute(h,m),g&&(oo.fromBufferAttribute(e,m),Dn.add(oo)),u=Math.max(u,s.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,u=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new es(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],g=[],m=new Uint8Array(s.count);for(let $=0;$<s.count;$++)h[$]=new ht,g[$]=new ht;const S=new ht,_=new ht,v=new ht,E=new Ge,R=new Ge,N=new Ge,x=new ht,M=new ht;function D($,H,q){m[$]=m[H]=m[q]=1,S.fromBufferAttribute(s,$),_.fromBufferAttribute(s,H),v.fromBufferAttribute(s,q),E.fromBufferAttribute(f,$),R.fromBufferAttribute(f,H),N.fromBufferAttribute(f,q),_.sub(S),v.sub(S),R.sub(E),N.sub(E);const J=1/(R.x*N.y-N.x*R.y);isFinite(J)&&(x.copy(_).multiplyScalar(N.y).addScaledVector(v,-R.y).multiplyScalar(J),M.copy(v).multiplyScalar(R.x).addScaledVector(_,-N.x).multiplyScalar(J),h[$].add(x),h[H].add(x),h[q].add(x),g[$].add(M),g[H].add(M),g[q].add(M))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let $=0,H=z.length;$<H;++$){const q=z[$],J=q.start,ft=q.count;for(let X=J,st=J+ft;X<st;X+=3)D(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const L=new ht,O=new ht,I=new ht,y=new ht;function w($){I.fromBufferAttribute(u,$),y.copy(I);const H=h[$];L.copy(H),L.sub(I.multiplyScalar(I.dot(H))).normalize(),O.crossVectors(y,H);const J=O.dot(g[$])<0?-1:1;d.setXYZW($,L.x,L.y,L.z,J)}for(let $=0,H=s.count;$<H;++$)m[$]&&w($);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new es(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,E=s.count;v<E;v++)s.setXYZ(v,0,0,0);const u=new ht,f=new ht,d=new ht,h=new ht,g=new ht,m=new ht,S=new ht,_=new ht;if(e)for(let v=0,E=e.count;v<E;v+=3){const R=e.getX(v+0),N=e.getX(v+1),x=e.getX(v+2);u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),d.fromBufferAttribute(i,x),S.subVectors(d,f),_.subVectors(u,f),S.cross(_),h.fromBufferAttribute(s,R),g.fromBufferAttribute(s,N),m.fromBufferAttribute(s,x),h.add(S),g.add(S),m.add(S),s.setXYZ(R,h.x,h.y,h.z),s.setXYZ(N,g.x,g.y,g.z),s.setXYZ(x,m.x,m.y,m.z)}else for(let v=0,E=i.count;v<E;v+=3)u.fromBufferAttribute(i,v+0),f.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),S.subVectors(d,f),_.subVectors(u,f),S.cross(_),s.setXYZ(v+0,S.x,S.y,S.z),s.setXYZ(v+1,S.x,S.y,S.z),s.setXYZ(v+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Dn.fromBufferAttribute(e,i),Dn.normalize(),e.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(h,g){const m=h.array,S=h.itemSize,_=h.normalized,v=new m.constructor(g.length*S);let E=0,R=0;for(let N=0,x=g.length;N<x;N++){h.isInterleavedBufferAttribute?E=g[N]*h.data.stride+h.offset:E=g[N]*S;for(let M=0;M<S;M++)v[R++]=m[E++]}return new es(v,S,_)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new os,s=this.index.array,u=this.attributes;for(const h in u){const g=u[h],m=e(g,s);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const g=[],m=f[h];for(let S=0,_=m.length;S<_;S++){const v=m[S],E=e(v,s);g.push(E)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const m=s[g];e.data.attributes[g]=m.toJSON(e.data)}const u={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],S=[];for(let _=0,v=m.length;_<v;_++){const E=m[_];S.push(E.toJSON(e.data))}S.length>0&&(u[g]=S,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const u=e.attributes;for(const m in u){const S=u[m];this.setAttribute(m,S.clone(i))}const f=e.morphAttributes;for(const m in f){const S=[],_=f[m];for(let v=0,E=_.length;v<E;v++)S.push(_[v].clone(i));this.morphAttributes[m]=S}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,S=d.length;m<S;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qh=new ht,gT=new ht,_T=new Se;class Mr{constructor(e=new ht(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,u){return this.normal.set(e,i,s),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const u=qh.subVectors(s,i).cross(gT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const u=e.delta(qh),f=this.normal.dot(u);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/f;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(u,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||_T.getNormalMatrix(e),u=this.coplanarPoint(qh).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vT=0;class Xc extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vT++}),this.uuid=Nl(),this.name="",this.type="Material",this.blending=Al,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=AS,this.blendDst=RS,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Rl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ah,this.stencilZFail=Ah,this.stencilZPass=Ah,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){_e(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){_e(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector2&&s&&s.isVector2||u&&u.isEuler&&s&&s.isEuler||u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=u(e.textures),d=u(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Mr().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Ge().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const u=i.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Pa=new ht,Yh=new ht,cc=new ht,fc=new ht;class JS{constructor(e=new ht,i=new ht(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Pa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Pa.copy(this.origin).addScaledVector(this.direction,i),Pa.distanceToSquared(e))}distanceSqToSegment(e,i,s,u){Yh.copy(e).add(i).multiplyScalar(.5),cc.copy(i).sub(e).normalize(),fc.copy(this.origin).sub(Yh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(cc),h=fc.dot(this.direction),g=-fc.dot(cc),m=fc.lengthSq(),S=Math.abs(1-d*d);let _,v,E,R;if(S>0)if(_=d*g-h,v=d*h-g,R=f*S,_>=0)if(v>=-R)if(v<=R){const N=1/S;_*=N,v*=N,E=_*(_+d*v+2*h)+v*(d*_+v+2*g)+m}else v=f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*g)+m;else v=-f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*g)+m;else v<=-R?(_=Math.max(0,-(-d*f+h)),v=_>0?-f:Math.min(Math.max(-f,-g),f),E=-_*_+v*(v+2*g)+m):v<=R?(_=0,v=Math.min(Math.max(-f,-g),f),E=v*(v+2*g)+m):(_=Math.max(0,-(d*f+h)),v=_>0?f:Math.min(Math.max(-f,-g),f),E=-_*_+v*(v+2*g)+m);else v=d>0?-f:f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*g)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),u&&u.copy(Yh).addScaledVector(cc,v),E}intersectSphere(e,i){if(e.radius<0)return null;Pa.subVectors(e.center,this.origin);const s=Pa.dot(this.direction),u=Pa.dot(Pa)-s*s,f=e.radius*e.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,u,f,d,h,g;const m=1/this.direction.x,S=1/this.direction.y,_=1/this.direction.z,v=this.origin;return m>=0?(s=(e.min.x-v.x)*m,u=(e.max.x-v.x)*m):(s=(e.max.x-v.x)*m,u=(e.min.x-v.x)*m),S>=0?(f=(e.min.y-v.y)*S,d=(e.max.y-v.y)*S):(f=(e.max.y-v.y)*S,d=(e.min.y-v.y)*S),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),_>=0?(h=(e.min.z-v.z)*_,g=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,g=(e.min.z-v.z)*_),s>g||h>u)||((h>s||s!==s)&&(s=h),(g<u||u!==u)&&(u=g),u<0)?null:this.at(s>=0?s:u,i)}intersectsBox(e){return this.intersectBox(e,Pa)!==null}intersectTriangle(e,i,s,u,f){const d=this.origin,h=this.direction,g=h.x,m=h.y,S=h.z,_=e.x-d.x,v=e.y-d.y,E=e.z-d.z,R=i.x-d.x,N=i.y-d.y,x=i.z-d.z,M=s.x-d.x,D=s.y-d.y,z=s.z-d.z,L=Math.abs(g),O=Math.abs(m),I=Math.abs(S);let y,w,$,H,q,J,ft,X,st,Y,k,ut;if(L>=O&&L>=I?($=g,J=_,st=R,ut=M,g>=0?(y=m,w=S,H=v,q=E,ft=N,X=x,Y=D,k=z):(y=S,w=m,H=E,q=v,ft=x,X=N,Y=z,k=D)):O>=I?($=m,J=v,st=N,ut=D,m>=0?(y=S,w=g,H=E,q=_,ft=x,X=R,Y=z,k=M):(y=g,w=S,H=_,q=E,ft=R,X=x,Y=M,k=z)):($=S,J=E,st=x,ut=z,S>=0?(y=g,w=m,H=_,q=v,ft=R,X=N,Y=M,k=D):(y=m,w=g,H=v,q=_,ft=N,X=R,Y=D,k=M)),$===0)return null;const tt=y/$,ct=w/$,At=1/$,Wt=H-tt*J,se=q-ct*J,C=ft-tt*st,j=X-ct*st,yt=Y-tt*ut,ot=k-ct*ut,mt=yt*j-ot*C,Rt=Wt*ot-se*yt,Qt=C*se-j*Wt;if(u){if(mt<0||Rt<0||Qt<0)return null}else if((mt<0||Rt<0||Qt<0)&&(mt>0||Rt>0||Qt>0))return null;const bt=mt+Rt+Qt;if(bt===0)return null;const Vt=At*(mt*J+Rt*st+Qt*ut);return(bt>0?Vt<0:Vt>0)?null:this.at(Vt/bt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $S extends Xc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=CS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qv=new mn,$r=new JS,dc=new im,Yv=new ht,hc=new ht,pc=new ht,mc=new ht,Zh=new ht,gc=new ht,Zv=new ht,_c=new ht;class Rr extends xi{constructor(e=new os,i=new $S){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(u,e);const h=this.morphTargetInfluences;if(f&&h){gc.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const S=h[g],_=f[g];S!==0&&(Zh.fromBufferAttribute(_,e),d?gc.addScaledVector(Zh,S):gc.addScaledVector(Zh.sub(i),S))}i.add(gc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),dc.copy(s.boundingSphere),dc.applyMatrix4(f),$r.copy(e.ray).recast(e.near),!(dc.containsPoint($r.origin)===!1&&($r.intersectSphere(dc,Yv)===null||$r.origin.distanceToSquared(Yv)>(e.far-e.near)**2))&&(qv.copy(f).invert(),$r.copy(e.ray).applyMatrix4(qv),!(s.boundingBox!==null&&$r.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,$r)))}_computeIntersections(e,i,s){let u;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,m=f.attributes.uv,S=f.attributes.uv1,_=f.attributes.normal,v=f.groups,E=f.drawRange;if(h!==null)if(Array.isArray(d))for(let R=0,N=v.length;R<N;R++){const x=v[R],M=d[x.materialIndex],D=Math.max(x.start,E.start),z=Math.min(h.count,Math.min(x.start+x.count,E.start+E.count));for(let L=D,O=z;L<O;L+=3){const I=h.getX(L),y=h.getX(L+1),w=h.getX(L+2);u=vc(this,M,e,s,m,S,_,I,y,w),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=x.materialIndex,i.push(u))}}else{const R=Math.max(0,E.start),N=Math.min(h.count,E.start+E.count);for(let x=R,M=N;x<M;x+=3){const D=h.getX(x),z=h.getX(x+1),L=h.getX(x+2);u=vc(this,d,e,s,m,S,_,D,z,L),u&&(u.faceIndex=Math.floor(x/3),i.push(u))}}else if(g!==void 0)if(Array.isArray(d))for(let R=0,N=v.length;R<N;R++){const x=v[R],M=d[x.materialIndex],D=Math.max(x.start,E.start),z=Math.min(g.count,Math.min(x.start+x.count,E.start+E.count));for(let L=D,O=z;L<O;L+=3){const I=L,y=L+1,w=L+2;u=vc(this,M,e,s,m,S,_,I,y,w),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=x.materialIndex,i.push(u))}}else{const R=Math.max(0,E.start),N=Math.min(g.count,E.start+E.count);for(let x=R,M=N;x<M;x+=3){const D=x,z=x+1,L=x+2;u=vc(this,d,e,s,m,S,_,D,z,L),u&&(u.faceIndex=Math.floor(x/3),i.push(u))}}}}function ST(o,e,i,s,u,f,d,h){let g;if(e.side===si?g=s.intersectTriangle(d,f,u,!0,h):g=s.intersectTriangle(u,f,d,e.side===ns,h),g===null)return null;_c.copy(h),_c.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(_c);return m<i.near||m>i.far?null:{distance:m,point:_c.clone(),object:o}}function vc(o,e,i,s,u,f,d,h,g,m){o.getVertexPosition(h,hc),o.getVertexPosition(g,pc),o.getVertexPosition(m,mc);const S=ST(o,e,i,s,hc,pc,mc,Zv);if(S){const _=new ht;Yi.getBarycoord(Zv,hc,pc,mc,_),u&&(S.uv=Yi.getInterpolatedAttribute(u,h,g,m,_,new Ge)),f&&(S.uv1=Yi.getInterpolatedAttribute(f,h,g,m,_,new Ge)),d&&(S.normal=Yi.getInterpolatedAttribute(d,h,g,m,_,new ht),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const v={a:h,b:g,c:m,normal:new ht,materialIndex:0};Yi.getNormal(hc,pc,mc,v.normal),S.face=v,S.barycoord=_}return S}class xT extends Xn{constructor(e=null,i=1,s=1,u,f,d,h,g,m=Bn,S=Bn,_,v){super(null,d,h,g,m,S,u,f,_,v),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ts=new im,yT=new Ge(.5,.5),Sc=new ht;class Bc{constructor(e=new Mr,i=new Mr,s=new Mr,u=new Mr,f=new Mr,d=new Mr){this.planes=[e,i,s,u,f,d]}set(e,i,s,u,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Zi,s=!1){const u=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],m=f[3],S=f[4],_=f[5],v=f[6],E=f[7],R=f[8],N=f[9],x=f[10],M=f[11],D=f[12],z=f[13],L=f[14],O=f[15];if(u[0].setComponents(m-d,E-S,M-R,O-D).normalize(),u[1].setComponents(m+d,E+S,M+R,O+D).normalize(),u[2].setComponents(m+h,E+_,M+N,O+z).normalize(),u[3].setComponents(m-h,E-_,M-N,O-z).normalize(),s)u[4].setComponents(g,v,x,L).normalize(),u[5].setComponents(m-g,E-v,M-x,O-L).normalize();else if(u[4].setComponents(m-g,E-v,M-x,O-L).normalize(),i===Zi)u[5].setComponents(m+g,E+v,M+x,O+L).normalize();else if(i===Fc)u[5].setComponents(g,v,x,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ts.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const i=yT.distanceTo(e.center);return ts.radius=.7071067811865476+i,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const i=this.planes,s=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const u=i[s];if(Sc.x=u.normal.x>0?e.max.x:e.min.x,Sc.y=u.normal.y>0?e.max.y:e.min.y,Sc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Kv=new mn;class am{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let u=0;u<i.length;u++){const f=i[u];Kv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[u]===void 0&&(s[u]=new Bc),s[u].setFromProjectionMatrix(Kv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let u=0;u<e._count;u++)i[u]===void 0&&(i[u]=new Bc),i[u].copy(s[u]);return this._count=e._count,this}clone(){return new am().copy(this)}}class tx extends Xn{constructor(e=[],i=mo,s,u,f,d,h,g,m,S){super(e,i,s,u,f,d,h,g,m,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class MT extends Xn{constructor(e,i,s,u,f,d,h,g,m){super(e,i,s,u,f,d,h,g,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _o extends Xn{constructor(e,i,s=pa,u,f,d,h=Bn,g=Bn,m,S=Ar,_=1){if(S!==Ar&&S!==br)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:_};super(v,u,f,d,h,g,S,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new em(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class ex extends _o{constructor(e,i=pa,s=mo,u,f,d=Bn,h=Bn,g,m=Ar){const S={width:e,height:e,depth:1},_=[S,S,S,S,S,S];super(e,e,i,s,u,f,d,h,g,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nx extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ul extends os{constructor(e=1,i=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const g=[],m=[],S=[],_=[];let v=0,E=0;R("z","y","x",-1,-1,s,i,e,d,f,0),R("z","y","x",1,-1,s,i,-e,d,f,1),R("x","z","y",1,1,e,s,i,u,d,2),R("x","z","y",1,-1,e,s,-i,u,d,3),R("x","y","z",1,-1,e,i,s,u,f,4),R("x","y","z",-1,-1,e,i,-s,u,f,5),this.setIndex(g),this.setAttribute("position",new Ha(m,3)),this.setAttribute("normal",new Ha(S,3)),this.setAttribute("uv",new Ha(_,2));function R(N,x,M,D,z,L,O,I,y,w,$){const H=L/y,q=O/w,J=L/2,ft=O/2,X=I/2,st=y+1,Y=w+1;let k=0,ut=0;const tt=new ht;for(let ct=0;ct<Y;ct++){const At=ct*q-ft;for(let Wt=0;Wt<st;Wt++){const se=Wt*H-J;tt[N]=se*D,tt[x]=At*z,tt[M]=X,m.push(tt.x,tt.y,tt.z),tt[N]=0,tt[x]=0,tt[M]=I>0?1:-1,S.push(tt.x,tt.y,tt.z),_.push(Wt/y),_.push(1-ct/w),k+=1}}for(let ct=0;ct<w;ct++)for(let At=0;At<y;At++){const Wt=v+At+st*ct,se=v+At+st*(ct+1),C=v+(At+1)+st*(ct+1),j=v+(At+1)+st*ct;g.push(Wt,se,j),g.push(se,C,j),ut+=6}h.addGroup(E,ut,$),E+=ut,v+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ll extends os{constructor(e=1,i=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:u};const f=e/2,d=i/2,h=Math.floor(s),g=Math.floor(u),m=h+1,S=g+1,_=e/h,v=i/g,E=[],R=[],N=[],x=[];for(let M=0;M<S;M++){const D=M*v-d;for(let z=0;z<m;z++){const L=z*_-f;R.push(L,-D,0),N.push(0,0,1),x.push(z/h),x.push(1-M/g)}}for(let M=0;M<g;M++)for(let D=0;D<h;D++){const z=D+m*M,L=D+m*(M+1),O=D+1+m*(M+1),I=D+1+m*M;E.push(z,L,I),E.push(L,O,I)}this.setIndex(E),this.setAttribute("position",new Ha(R,3)),this.setAttribute("normal",new Ha(N,3)),this.setAttribute("uv",new Ha(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ll(e.width,e.height,e.widthSegments,e.heightSegments)}}function vo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const u=o[i][s];if(Qv(u))u.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=u.clone();else if(Array.isArray(u))if(Qv(u[0])){const f=[];for(let d=0,h=u.length;d<h;d++)f[d]=u[d].clone();e[i][s]=f}else e[i][s]=u.slice();else e[i][s]=u}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const s=vo(o[i]);for(const u in s)e[u]=s[u]}return e}function Qv(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function ET(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function ix(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pe.workingColorSpace}const TT={clone:vo,merge:Kn};var bT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rs extends Xc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bT,this.fragmentShader=AT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=ET(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?i.uniforms[u]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[u]={type:"m4",value:d.toArray()}:i.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const u=e.uniforms[s];switch(this.uniforms[s]={},u.type){case"t":this.uniforms[s].value=i[u.value]||null;break;case"c":this.uniforms[s].value=new qe().setHex(u.value);break;case"v2":this.uniforms[s].value=new Ge().fromArray(u.value);break;case"v3":this.uniforms[s].value=new ht().fromArray(u.value);break;case"v4":this.uniforms[s].value=new pn().fromArray(u.value);break;case"m3":this.uniforms[s].value=new Se().fromArray(u.value);break;case"m4":this.uniforms[s].value=new mn().fromArray(u.value);break;default:this.uniforms[s].value=u.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class RT extends rs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class CT extends Xc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=IE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wT extends Xc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const xc=new ht,yc=new xo,sa=new ht;class ax extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mn,this.projectionMatrix=new mn,this.projectionMatrixInverse=new mn,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xc,yc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,yc,sa.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(xc,yc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,yc,sa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yr=new ht,jv=new Ge,Jv=new Ge;class qi extends ax{constructor(e=50,i=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Bp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bp*2*Math.atan(Math.tan(Rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,i){return this.getViewBounds(e,jv,Jv),i.subVectors(Jv,jv)}setViewOffset(e,i,s,u,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Rh*.5*this.fov)/this.zoom,s=2*i,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/g,i-=d.offsetY*s/m,u*=d.width/g,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class NT extends ax{constructor(e=-1,i=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=u+i,g=u-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=S*this.view.offsetY,g=h-S*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const lo=-90,uo=1;class Hp extends xi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new qi(lo,uo,e,i);u.layers=this.layers,this.add(u);const f=new qi(lo,uo,e,i);f.layers=this.layers,this.add(f);const d=new qi(lo,uo,e,i);d.layers=this.layers,this.add(d);const h=new qi(lo,uo,e,i);h.layers=this.layers,this.add(h);const g=new qi(lo,uo,e,i);g.layers=this.layers,this.add(g);const m=new qi(lo,uo,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,u,f,d,h,g]=i;for(const m of i)this.remove(m);if(e===Zi)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Fc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,m,S]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),R=e.xr.enabled;e.xr.enabled=!1;const N=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(s,0,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(s,1,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),e.setRenderTarget(s,4,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),s.texture.mipmapsAutoUpdate=N,e.setRenderTarget(s,5,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,S),e.setRenderTarget(_,v,E),e.xr.enabled=R,s.texture.needsPMREMUpdate=!0}}class DT extends qi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const $v=new mn;class UT{constructor(e,i,s=0,u=1/0){this.ray=new JS(e,i),this.near=s,this.far=u,this.camera=null,this.layers=new nm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):He("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return $v.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($v),this}intersectObject(e,i=!0,s=[]){return Gp(e,this,s,i),s.sort(tS),s}intersectObjects(e,i=!0,s=[]){for(let u=0,f=e.length;u<f;u++)Gp(e[u],this,s,i);return s.sort(tS),s}}function tS(o,e){return o.distance-e.distance}function Gp(o,e,i,s){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&s===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)Gp(f[d],e,i,!0)}}function eS(o,e,i,s){const u=LT(s);switch(i){case GS:return o*e;case kS:return o*e/u.components*u.byteLength;case jp:return o*e/u.components*u.byteLength;case is:return o*e*2/u.components*u.byteLength;case Jp:return o*e*2/u.components*u.byteLength;case VS:return o*e*3/u.components*u.byteLength;case fa:return o*e*4/u.components*u.byteLength;case $p:return o*e*4/u.components*u.byteLength;case Rc:case Cc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case wc:case Nc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case cp:case dp:return Math.max(o,16)*Math.max(e,8)/4;case up:case fp:return Math.max(o,8)*Math.max(e,8)/2;case hp:case pp:case gp:case _p:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case mp:case Lc:case vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case yp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Tp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Up:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Lp:case Op:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ip:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Oc:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function LT(o){switch(o){case Oi:case FS:return{byteLength:1,components:1};case wl:case zS:case ma:return{byteLength:2,components:1};case Kp:case Qp:return{byteLength:2,components:4};case pa:case Zp:case ca:return{byteLength:4,components:1};case BS:case HS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yp}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yp);function rx(){let o=null,e=!1,i=null,s=null;function u(f,d){s=o.requestAnimationFrame(u),i(f,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(u),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function OT(o){const e=new WeakMap;function i(h,g){const m=h.array,S=h.usage,_=m.byteLength,v=o.createBuffer();o.bindBuffer(g,v),o.bufferData(g,m,S),h.onUploadCallback();let E;if(m instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=o.SHORT;else if(m instanceof Uint32Array)E=o.UNSIGNED_INT;else if(m instanceof Int32Array)E=o.INT;else if(m instanceof Int8Array)E=o.BYTE;else if(m instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,g,m){const S=g.array,_=g.updateRanges;if(o.bindBuffer(m,h),_.length===0)o.bufferSubData(m,0,S);else{_.sort((E,R)=>E.start-R.start);let v=0;for(let E=1;E<_.length;E++){const R=_[v],N=_[E];N.start<=R.start+R.count+1?R.count=Math.max(R.count,N.start+N.count-R.start):(++v,_[v]=N)}_.length=v+1;for(let E=0,R=_.length;E<R;E++){const N=_[E];o.bufferSubData(m,N.start*S.BYTES_PER_ELEMENT,S,N.start,N.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=e.get(h);(!S||S.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,g),m.version=h.version}}return{get:u,remove:f,update:d}}var PT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IT=`#ifdef USE_ALPHAHASH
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
#endif`,FT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GT=`#ifdef USE_AOMAP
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
#endif`,VT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kT=`#ifdef USE_BATCHING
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
#endif`,XT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZT=`#ifdef USE_IRIDESCENCE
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
#endif`,KT=`#ifdef USE_BUMPMAP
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
#endif`,QT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$T=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ab=`#define PI 3.141592653589793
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
} // validated`,rb=`vec3 transformedNormal = objectNormal;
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
#endif`,sb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ob=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ub=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cb="gl_FragColor = linearToOutputTexel( gl_FragColor );",fb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,db=`#ifdef USE_ENVMAP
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
#endif`,hb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pb=`#ifdef USE_ENVMAP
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
#endif`,mb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gb=`#ifdef USE_ENVMAP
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
#endif`,_b=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yb=`#ifdef USE_GRADIENTMAP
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
}`,Mb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ab=`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,Rb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Db=`PhysicalMaterial material;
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
#endif`,Ub=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Lb=`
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ob=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,Pb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ib=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,Fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xb=`#if defined( USE_POINTS_UV )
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
#endif`,Wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qb=`#ifdef USE_MORPHTARGETS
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
#endif`,jb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$b=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iA=`#ifdef USE_NORMALMAP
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
#endif`,aA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_A=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,SA=`float getShadowMask() {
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
}`,xA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yA=`#ifdef USE_SKINNING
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
#endif`,MA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,EA=`#ifdef USE_SKINNING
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
#endif`,TA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CA=`#ifdef USE_TRANSMISSION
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
#endif`,wA=`#ifdef USE_TRANSMISSION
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
#endif`,NA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const OA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PA=`uniform sampler2D t2D;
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
}`,IA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HA=`#include <common>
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
}`,GA=`#if DEPTH_PACKING == 3200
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
}`,VA=`#define DISTANCE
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
}`,kA=`#define DISTANCE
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
}`,XA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qA=`uniform float scale;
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
}`,YA=`uniform vec3 diffuse;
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
}`,ZA=`#include <common>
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
}`,KA=`uniform vec3 diffuse;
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
}`,QA=`#define LAMBERT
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
}`,jA=`#define LAMBERT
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
}`,JA=`#define MATCAP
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
}`,$A=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,e1=`#define NORMAL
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
}`,n1=`#define PHONG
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
}`,i1=`#define PHONG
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
}`,a1=`#define STANDARD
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
}`,r1=`#define STANDARD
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
}`,s1=`#define TOON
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
}`,o1=`#define TOON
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
}`,l1=`uniform float size;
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
}`,u1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:PT,alphahash_pars_fragment:IT,alphamap_fragment:FT,alphamap_pars_fragment:zT,alphatest_fragment:BT,alphatest_pars_fragment:HT,aomap_fragment:GT,aomap_pars_fragment:VT,batching_pars_vertex:kT,batching_vertex:XT,begin_vertex:WT,beginnormal_vertex:qT,bsdfs:YT,iridescence_fragment:ZT,bumpmap_pars_fragment:KT,clipping_planes_fragment:QT,clipping_planes_pars_fragment:jT,clipping_planes_pars_vertex:JT,clipping_planes_vertex:$T,color_fragment:tb,color_pars_fragment:eb,color_pars_vertex:nb,color_vertex:ib,common:ab,defaultnormal_vertex:rb,displacementmap_pars_vertex:sb,displacementmap_vertex:ob,emissivemap_fragment:lb,emissivemap_pars_fragment:ub,colorspace_fragment:cb,colorspace_pars_fragment:fb,envmap_fragment:db,envmap_common_pars_fragment:hb,envmap_pars_fragment:pb,envmap_pars_vertex:mb,envmap_physical_pars_fragment:Ab,envmap_vertex:gb,fog_vertex:_b,fog_pars_vertex:vb,fog_fragment:Sb,fog_pars_fragment:xb,gradientmap_pars_fragment:yb,lightmap_pars_fragment:Mb,lights_lambert_fragment:Eb,lights_lambert_pars_fragment:Tb,lights_pars_begin:bb,lights_toon_fragment:Rb,lights_toon_pars_fragment:Cb,lights_phong_fragment:wb,lights_phong_pars_fragment:Nb,lights_physical_fragment:Db,lights_physical_pars_fragment:Ub,lights_fragment_begin:Lb,lights_fragment_maps:Ob,lights_fragment_end:Pb,lightprobes_pars_fragment:Ib,logdepthbuf_fragment:Fb,logdepthbuf_pars_fragment:zb,logdepthbuf_pars_vertex:Bb,logdepthbuf_vertex:Hb,map_fragment:Gb,map_pars_fragment:Vb,map_particle_fragment:kb,map_particle_pars_fragment:Xb,metalnessmap_fragment:Wb,metalnessmap_pars_fragment:qb,morphinstance_vertex:Yb,morphcolor_vertex:Zb,morphnormal_vertex:Kb,morphtarget_pars_vertex:Qb,morphtarget_vertex:jb,normal_fragment_begin:Jb,normal_fragment_maps:$b,normal_pars_fragment:tA,normal_pars_vertex:eA,normal_vertex:nA,normalmap_pars_fragment:iA,clearcoat_normal_fragment_begin:aA,clearcoat_normal_fragment_maps:rA,clearcoat_pars_fragment:sA,iridescence_pars_fragment:oA,opaque_fragment:lA,packing:uA,premultiplied_alpha_fragment:cA,project_vertex:fA,dithering_fragment:dA,dithering_pars_fragment:hA,roughnessmap_fragment:pA,roughnessmap_pars_fragment:mA,shadowmap_pars_fragment:gA,shadowmap_pars_vertex:_A,shadowmap_vertex:vA,shadowmask_pars_fragment:SA,skinbase_vertex:xA,skinning_pars_vertex:yA,skinning_vertex:MA,skinnormal_vertex:EA,specularmap_fragment:TA,specularmap_pars_fragment:bA,tonemapping_fragment:AA,tonemapping_pars_fragment:RA,transmission_fragment:CA,transmission_pars_fragment:wA,uv_pars_fragment:NA,uv_pars_vertex:DA,uv_vertex:UA,worldpos_vertex:LA,background_vert:OA,background_frag:PA,backgroundCube_vert:IA,backgroundCube_frag:FA,cube_vert:zA,cube_frag:BA,depth_vert:HA,depth_frag:GA,distance_vert:VA,distance_frag:kA,equirect_vert:XA,equirect_frag:WA,linedashed_vert:qA,linedashed_frag:YA,meshbasic_vert:ZA,meshbasic_frag:KA,meshlambert_vert:QA,meshlambert_frag:jA,meshmatcap_vert:JA,meshmatcap_frag:$A,meshnormal_vert:t1,meshnormal_frag:e1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:a1,meshphysical_frag:r1,meshtoon_vert:s1,meshtoon_frag:o1,points_vert:l1,points_frag:u1,shadow_vert:c1,shadow_frag:f1,sprite_vert:d1,sprite_frag:h1},Zt={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},la={basic:{uniforms:Kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Kn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Kn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Kn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Kn([Zt.points,Zt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Kn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Kn([Zt.common,Zt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Kn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Kn([Zt.sprite,Zt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:Kn([Zt.common,Zt.displacementmap,{referencePosition:{value:new ht},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:Kn([Zt.lights,Zt.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};la.physical={uniforms:Kn([la.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};const Mc={r:0,b:0,g:0},p1=new mn,sx=new Se;sx.set(-1,0,0,0,1,0,0,0,1);function m1(o,e,i,s,u,f){const d=new qe(0);let h=u===!0?0:1,g,m,S=null,_=0,v=null;function E(D){let z=D.isScene===!0?D.background:null;if(z&&z.isTexture){const L=D.backgroundBlurriness>0;z=e.get(z,L)}return z}function R(D){let z=!1;const L=E(D);L===null?x(d,h):L&&L.isColor&&(x(L,1),z=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,f):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||z)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function N(D,z){const L=E(z);L&&L.isCubeTexture?(m===void 0&&(m=new Rr(new Ul(1,1,1),new rs({name:"BackgroundCubeMaterial",uniforms:vo(la.backgroundCube.uniforms),vertexShader:la.backgroundCube.vertexShader,fragmentShader:la.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(O,I,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=L,m.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(z.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(sx),m.material.toneMapped=Pe.getTransfer(L.colorSpace)!==je,(S!==L||_!==L.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,S=L,_=L.version,v=o.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):L&&L.isTexture&&(g===void 0&&(g=new Rr(new Ll(2,2),new rs({name:"BackgroundMaterial",uniforms:vo(la.background.uniforms),vertexShader:la.background.vertexShader,fragmentShader:la.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(g)),g.material.uniforms.t2D.value=L,g.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,g.material.toneMapped=Pe.getTransfer(L.colorSpace)!==je,L.matrixAutoUpdate===!0&&L.updateMatrix(),g.material.uniforms.uvTransform.value.copy(L.matrix),(S!==L||_!==L.version||v!==o.toneMapping)&&(g.material.needsUpdate=!0,S=L,_=L.version,v=o.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null))}function x(D,z){D.getRGB(Mc,ix(o)),i.buffers.color.setClear(Mc.r,Mc.g,Mc.b,z,f)}function M(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,z=1){d.set(D),h=z,x(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,x(d,h)},render:R,addToRenderList:N,dispose:M}}function g1(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=v(null);let f=u,d=!1;function h(q,J,ft,X,st){let Y=!1;const k=_(q,X,ft,J);f!==k&&(f=k,m(f.object)),Y=E(q,X,ft,st),Y&&R(q,X,ft,st),st!==null&&e.update(st,o.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,L(q,J,ft,X),st!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(st).buffer))}function g(){return o.createVertexArray()}function m(q){return o.bindVertexArray(q)}function S(q){return o.deleteVertexArray(q)}function _(q,J,ft,X){const st=X.wireframe===!0;let Y=s[J.id];Y===void 0&&(Y={},s[J.id]=Y);const k=q.isInstancedMesh===!0?q.id:0;let ut=Y[k];ut===void 0&&(ut={},Y[k]=ut);let tt=ut[ft.id];tt===void 0&&(tt={},ut[ft.id]=tt);let ct=tt[st];return ct===void 0&&(ct=v(g()),tt[st]=ct),ct}function v(q){const J=[],ft=[],X=[];for(let st=0;st<i;st++)J[st]=0,ft[st]=0,X[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ft,attributeDivisors:X,object:q,attributes:{},index:null}}function E(q,J,ft,X){const st=f.attributes,Y=J.attributes;let k=0;const ut=ft.getAttributes();for(const tt in ut)if(ut[tt].location>=0){const At=st[tt];let Wt=Y[tt];if(Wt===void 0&&(tt==="instanceMatrix"&&q.instanceMatrix&&(Wt=q.instanceMatrix),tt==="instanceColor"&&q.instanceColor&&(Wt=q.instanceColor)),At===void 0||At.attribute!==Wt||Wt&&At.data!==Wt.data)return!0;k++}return f.attributesNum!==k||f.index!==X}function R(q,J,ft,X){const st={},Y=J.attributes;let k=0;const ut=ft.getAttributes();for(const tt in ut)if(ut[tt].location>=0){let At=Y[tt];At===void 0&&(tt==="instanceMatrix"&&q.instanceMatrix&&(At=q.instanceMatrix),tt==="instanceColor"&&q.instanceColor&&(At=q.instanceColor));const Wt={};Wt.attribute=At,At&&At.data&&(Wt.data=At.data),st[tt]=Wt,k++}f.attributes=st,f.attributesNum=k,f.index=X}function N(){const q=f.newAttributes;for(let J=0,ft=q.length;J<ft;J++)q[J]=0}function x(q){M(q,0)}function M(q,J){const ft=f.newAttributes,X=f.enabledAttributes,st=f.attributeDivisors;ft[q]=1,X[q]===0&&(o.enableVertexAttribArray(q),X[q]=1),st[q]!==J&&(o.vertexAttribDivisor(q,J),st[q]=J)}function D(){const q=f.newAttributes,J=f.enabledAttributes;for(let ft=0,X=J.length;ft<X;ft++)J[ft]!==q[ft]&&(o.disableVertexAttribArray(ft),J[ft]=0)}function z(q,J,ft,X,st,Y,k){k===!0?o.vertexAttribIPointer(q,J,ft,st,Y):o.vertexAttribPointer(q,J,ft,X,st,Y)}function L(q,J,ft,X){N();const st=X.attributes,Y=ft.getAttributes(),k=J.defaultAttributeValues;for(const ut in Y){const tt=Y[ut];if(tt.location>=0){let ct=st[ut];if(ct===void 0&&(ut==="instanceMatrix"&&q.instanceMatrix&&(ct=q.instanceMatrix),ut==="instanceColor"&&q.instanceColor&&(ct=q.instanceColor)),ct!==void 0){const At=ct.normalized,Wt=ct.itemSize,se=e.get(ct);if(se===void 0)continue;const C=se.buffer,j=se.type,yt=se.bytesPerElement,ot=j===o.INT||j===o.UNSIGNED_INT||ct.gpuType===Zp;if(ct.isInterleavedBufferAttribute){const mt=ct.data,Rt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Qt=ct.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let bt=0;bt<tt.locationSize;bt++)M(tt.location+bt,mt.meshPerAttribute);q.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let bt=0;bt<tt.locationSize;bt++)x(tt.location+bt);o.bindBuffer(o.ARRAY_BUFFER,C);for(let bt=0;bt<tt.locationSize;bt++)z(tt.location+bt,Wt/tt.locationSize,j,At,Rt*yt,(Qt+Wt/tt.locationSize*bt)*yt,ot)}else{if(ct.isInstancedBufferAttribute){for(let mt=0;mt<tt.locationSize;mt++)M(tt.location+mt,ct.meshPerAttribute);q.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let mt=0;mt<tt.locationSize;mt++)x(tt.location+mt);o.bindBuffer(o.ARRAY_BUFFER,C);for(let mt=0;mt<tt.locationSize;mt++)z(tt.location+mt,Wt/tt.locationSize,j,At,Wt*yt,Wt/tt.locationSize*mt*yt,ot)}}else if(k!==void 0){const At=k[ut];if(At!==void 0)switch(At.length){case 2:o.vertexAttrib2fv(tt.location,At);break;case 3:o.vertexAttrib3fv(tt.location,At);break;case 4:o.vertexAttrib4fv(tt.location,At);break;default:o.vertexAttrib1fv(tt.location,At)}}}}D()}function O(){$();for(const q in s){const J=s[q];for(const ft in J){const X=J[ft];for(const st in X){const Y=X[st];for(const k in Y)S(Y[k].object),delete Y[k];delete X[st]}}delete s[q]}}function I(q){if(s[q.id]===void 0)return;const J=s[q.id];for(const ft in J){const X=J[ft];for(const st in X){const Y=X[st];for(const k in Y)S(Y[k].object),delete Y[k];delete X[st]}}delete s[q.id]}function y(q){for(const J in s){const ft=s[J];for(const X in ft){const st=ft[X];if(st[q.id]===void 0)continue;const Y=st[q.id];for(const k in Y)S(Y[k].object),delete Y[k];delete st[q.id]}}}function w(q){for(const J in s){const ft=s[J],X=q.isInstancedMesh===!0?q.id:0,st=ft[X];if(st!==void 0){for(const Y in st){const k=st[Y];for(const ut in k)S(k[ut].object),delete k[ut];delete st[Y]}delete ft[X],Object.keys(ft).length===0&&delete s[J]}}}function $(){H(),d=!0,f!==u&&(f=u,m(f.object))}function H(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:$,resetDefaultState:H,dispose:O,releaseStatesOfGeometry:I,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:N,enableAttribute:x,disableUnusedAttributes:D}}function _1(o,e,i){let s;function u(g){s=g}function f(g,m){o.drawArrays(s,g,m),i.update(m,s,1)}function d(g,m,S){S!==0&&(o.drawArraysInstanced(s,g,m,S),i.update(m,s,S))}function h(g,m,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,m,0,S);let v=0;for(let E=0;E<S;E++)v+=m[E];i.update(v,s,1)}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function v1(o,e,i,s){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(y){return!(y!==fa&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(y){const w=y===ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Oi&&y!==ca&&!w&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function g(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const S=g(m);S!==m&&(_e("WebGLRenderer:",m,"not supported, using",S,"instead."),m=S);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),O=o.getParameter(o.MAX_SAMPLES),I=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:E,maxVertexTextures:R,maxTextureSize:N,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:D,maxVaryings:z,maxFragmentUniforms:L,maxSamples:O,samples:I}}function S1(o){const e=this;let i=null,s=0,u=!1,f=!1;const d=new Mr,h=new Se,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const E=_.length!==0||v||s!==0||u;return u=v,s=_.length,E},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,v){i=S(_,v,0)},this.setState=function(_,v,E){const R=_.clippingPlanes,N=_.clipIntersection,x=_.clipShadows,M=o.get(_);if(!u||R===null||R.length===0||f&&!x)f?S(null):m();else{const D=f?0:s,z=D*4;let L=M.clippingState||null;g.value=L,L=S(R,v,z,E);for(let O=0;O!==z;++O)L[O]=i[O];M.clippingState=L,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=D}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function S(_,v,E,R){const N=_!==null?_.length:0;let x=null;if(N!==0){if(x=g.value,R!==!0||x===null){const M=E+N*4,D=v.matrixWorldInverse;h.getNormalMatrix(D),(x===null||x.length<M)&&(x=new Float32Array(M));for(let z=0,L=E;z!==N;++z,L+=4)d.copy(_[z]).applyMatrix4(D,h),d.normal.toArray(x,L),x[L+3]=d.constant}g.value=x,g.needsUpdate=!0}return e.numPlanes=N,e.numIntersection=0,x}}class rm extends ha{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},u=[s,s,s,s,s,s];this.texture=new tx(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Ul(5,5,5),f=new rs({name:"CubemapFromEquirect",uniforms:vo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:si,blending:ho});f.uniforms.tEquirect.value=i;const d=new Rr(u,f),h=i.minFilter;return i.minFilter===Tr&&(i.minFilter=ri),new Hp(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,u=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,u);e.setRenderTarget(f)}}const nS=256,x1=3,y1=20,ox=256,lx=16,M1=3,E1=new ht,T1=new qe;class Hc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hp(1,10,null),this._boxMesh=new Rr(new Ul(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,u=100,f={}){const{size:d=256,position:h=E1}=f,g=this._renderer;this._setSize(d);const m=this._allocateTarget(),S=this._getSourceTarget(!0);i>0&&(S.texture.mipmapsAutoUpdate=!1);const _=g.autoClear,v=g.autoClearColor,E=g.autoClearDepth,R=g.autoClearStencil,N=e.background;g.autoClear=!0,g.autoClearColor=!0,g.autoClearDepth=!0,g.autoClearStencil=!0,N===null&&(e.background=g.getClearColor(T1));const x=new Hp(s,u,S);return x.position.copy(h),x.update(g,e),g.autoClear=_,g.autoClearColor=v,g.autoClearDepth=E,g.autoClearStencil=R,e.background=N,i>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=aS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(nS,QE(e))}_fromTexture(e,i){e.mapping===mo||e.mapping===Cl?this._setSize(e.image.length===0?nS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=iS(e,!1,!1),s=Math.log2(e)-x1;for(let u=0;u<=s;u++)i.texture.mipmaps.push({width:e>>u,height:e>>u});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=iS(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const u=this._boxMesh,f=this._cubeCamera;u.material=s,f.renderTarget=e,f.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),f.update(this._renderer,u),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===mo||e.mapping===Cl?(this._cubemapMaterial===null&&(this._cubemapMaterial=rS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=aS()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b1(),this._integrationMaterial=A1());const i=this._cubeSize,s=e.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/lx);for(let d=0;d<=s;d++){const h=Hc.lodToRoughness(d,s);if(d>s-M1)f.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const g=h>0?Math.log2(i)+.5*Math.log2(6/(ox*Math.pow(h,4)))+.5:0;u.roughness.value=h,u.lodBias.value=g,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=R1());const s=this._blurMaterial,u=s.uniforms,f=this._sourceTarget;u.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,u.envMap.value=f.texture,this._renderCube(e,0,s),u.envMap.value=e.texture,this._renderCube(f,0,s)}}function iS(o,e,i){return new rm(o,{minFilter:Tr,generateMipmaps:e,type:ma,colorSpace:Pc,depthBuffer:i})}function Ol(o,e,i){return new rs({name:o,uniforms:e,vertexShader:Ae.cube_vert,fragmentShader:i,side:si,blending:ho,depthTest:!1,depthWrite:!1})}function b1(){return Ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ox}u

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
	`)}function A1(){return Ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lx}},`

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
	`)}function R1(){return Ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y1}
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
	`)}function aS(){return Ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rS(){return Ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function C1(o){let e=new WeakMap,i=new WeakMap,s=null;function u(v,E=!1){return v==null?null:E?d(v):f(v)}function f(v){if(v&&v.isTexture){const E=v.mapping;if(E===Eh||E===Th)if(e.has(v)){const R=e.get(v).texture;return h(R,v.mapping)}else{const R=v.image;if(R&&R.height>0){const N=new rm(R.height);return N.fromEquirectangularTexture(o,v),e.set(v,N),v.addEventListener("dispose",m),h(N.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const E=v.mapping,R=E===Eh||E===Th,N=E===mo||E===Cl;if(R||N){let x=i.get(v);const M=x!==void 0?x.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==M)return s===null&&(s=new Hc(o)),x=R?s.fromEquirectangular(v,x):s.fromCubemap(v,x),x.texture.pmremVersion=v.pmremVersion,i.set(v,x),x.texture;if(x!==void 0)return x.texture;{const D=v.image;return R&&D&&D.height>0||N&&D&&g(D)?(s===null&&(s=new Hc(o)),x=R?s.fromEquirectangular(v):s.fromCubemap(v),x.texture.pmremVersion=v.pmremVersion,i.set(v,x),v.addEventListener("dispose",S),x.texture):null}}}return v}function h(v,E){return E===Eh?v.mapping=mo:E===Th&&(v.mapping=Cl),v}function g(v){let E=0;const R=6;for(let N=0;N<R;N++)v[N]!==void 0&&E++;return E===R}function m(v){const E=v.target;E.removeEventListener("dispose",m);const R=e.get(E);R!==void 0&&(e.delete(E),R.dispose())}function S(v){const E=v.target;E.removeEventListener("dispose",S);const R=i.get(E);R!==void 0&&(i.delete(E),R.dispose())}function _(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:u,dispose:_}}function w1(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const u=o.getExtension(s);return e[s]=u,u}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const u=i(s);return u===null&&Dc("WebGLRenderer: "+s+" extension not supported."),u}}}function N1(o,e,i,s){const u={},f=new WeakMap,d=new FinalizationRegistry(R=>delete u[R]);function h(R){g(R.target)}function g(R){R.index!==null&&e.remove(R.index);for(const x in R.attributes)e.remove(R.attributes[x]);R.removeEventListener("dispose",h),delete u[R.id],d.unregister(R);const N=f.get(R);N&&(e.remove(N),f.delete(R)),s.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,i.memory.geometries--}function m(R,N){return u[N.id]!==void 0||(N.addEventListener("dispose",h),u[N.id]=new WeakRef(N),d.register(N,N.id,N),i.memory.geometries++),N}function S(R){const N=R.attributes;for(const x in N)e.update(N[x],o.ARRAY_BUFFER)}function _(R){const N=R.index,x=R.attributes.position;let M=0;if(x===void 0)return;const D=N!==null?N.array.length:x.array.length/3-1,z=x.count>=65535?jS:QS,L=new z(Math.ceil(D/3)*6,1),O=L.array;if(N!==null){const y=N.array;M=N.version;for(let w=0,$=0;w<D;w+=3){const H=y[w+0],q=y[w+1],J=y[w+2];O[$++]=H,O[$++]=q,O[$++]=q,O[$++]=J,O[$++]=J,O[$++]=H}}else{M=x.version;for(let y=0,w=0;y<D;y+=3){const $=y+0,H=y+1,q=y+2;O[w++]=$,O[w++]=H,O[w++]=H,O[w++]=q,O[w++]=q,O[w++]=$}}L.version=M;const I=f.get(R);I&&e.remove(I),f.set(R,L)}function v(R){const N=f.get(R);if(N){const x=R.index;x!==null&&N.version<x.version&&_(R)}else _(R);return f.get(R)}function E(){for(const R in u){const N=u[R].deref();N!==void 0&&g(N)}}return{get:m,update:S,getWireframeAttribute:v,dispose:E}}function D1(o,e,i){let s;function u(_){s=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function g(_,v){o.drawElements(s,v,f,_*d),i.update(v,s,1)}function m(_,v,E){E!==0&&(o.drawElementsInstanced(s,v,f,_*d,E),i.update(v,s,E))}function S(_,v,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,f,_,0,E);let N=0;for(let x=0;x<E;x++)N+=v[x];i.update(N,s,1)}this.setMode=u,this.setIndex=h,this.render=g,this.renderInstances=m,this.renderMultiDraw=S}function U1(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:He("WebGLInfo: Unknown draw mode:",d);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:s}}function L1(o,e,i){const s=new WeakMap,u=new pn;function f(d,h,g){const m=d.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=S!==void 0?S.length:0;let v=s.get(h);if(v===void 0||v.count!==_){let H=function(){w.dispose(),s.delete(h),h.removeEventListener("dispose",H)};var E=H;v!==void 0&&v.texture.dispose();const R=h.morphAttributes.position!==void 0,N=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],z=h.morphAttributes.color||[];let L=0;R===!0&&(L=1),N===!0&&(L=2),x===!0&&(L=3);let O=h.attributes.position.count*L,I=1;O>e.maxTextureSize&&(I=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const y=new Float32Array(O*I*4*_),w=new ZS(y,O,I,_);w.type=ca,w.needsUpdate=!0;const $=L*4;for(let q=0;q<_;q++){const J=M[q],ft=D[q],X=z[q],st=O*I*4*q;for(let Y=0;Y<J.count;Y++){const k=Y*$;R===!0&&(u.fromBufferAttribute(J,Y),y[st+k+0]=u.x,y[st+k+1]=u.y,y[st+k+2]=u.z,y[st+k+3]=0),N===!0&&(u.fromBufferAttribute(ft,Y),y[st+k+4]=u.x,y[st+k+5]=u.y,y[st+k+6]=u.z,y[st+k+7]=0),x===!0&&(u.fromBufferAttribute(X,Y),y[st+k+8]=u.x,y[st+k+9]=u.y,y[st+k+10]=u.z,y[st+k+11]=X.itemSize===4?u.w:1)}}v={count:_,texture:w,size:new Ge(O,I)},s.set(h,v),h.addEventListener("dispose",H)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let R=0;for(let x=0;x<m.length;x++)R+=m[x];const N=h.morphTargetsRelative?1:1-R;g.getUniforms().setValue(o,"morphTargetBaseInfluence",N),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function O1(o,e,i,s,u){let f=new WeakMap;function d(m){const S=u.render.frame,_=m.geometry,v=e.get(m,_);if(f.get(v)!==S&&(e.update(v),f.set(v,S)),m.isInstancedMesh&&(m.hasEventListener("dispose",g)===!1&&m.addEventListener("dispose",g),f.get(m)!==S&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),f.set(m,S))),m.isSkinnedMesh){const E=m.skeleton;f.get(E)!==S&&(E.update(),f.set(E,S))}return v}function h(){f=new WeakMap}function g(m){const S=m.target;S.removeEventListener("dispose",g),s.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:d,dispose:h}}const P1={[wS]:"LINEAR_TONE_MAPPING",[NS]:"REINHARD_TONE_MAPPING",[DS]:"CINEON_TONE_MAPPING",[US]:"ACES_FILMIC_TONE_MAPPING",[OS]:"AGX_TONE_MAPPING",[PS]:"NEUTRAL_TONE_MAPPING",[LS]:"CUSTOM_TONE_MAPPING"};function I1(o,e,i,s,u,f){const d=new ha(e,i,{type:o,depthBuffer:u,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,g=null,m=null;const S=new os;S.setAttribute("position",new Ha([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new Ha([0,2,0,0,2,0],2));const _=new RT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Rr(S,_),E=new NT(-1,1,1,-1,0,1);let R=null,N=null,x=!1,M,D=null,z=[],L=!1;this.setSize=function(O,I){d.setSize(O,I),h!==null&&h.setSize(O,I),g!==null&&g.setSize(O,I);for(let y=0;y<z.length;y++){const w=z[y];w.setSize&&w.setSize(O,I)}},this.setEffects=function(O){z=O,L=z.length>0&&z[0].isRenderPass===!0;const I=d.width,y=d.height;z.length>0&&h===null&&(h=new ha(I,y,{type:ma,depthBuffer:!1,stencilBuffer:!1}),g=new ha(I,y,{type:ma,depthBuffer:!1,stencilBuffer:!1}));const w=u===!0&&z.some($=>$.needsDepthTexture===!0);w!==(d.depthTexture!==null)&&(w===!0&&m===null&&(m=new _o(I,y),f===!0&&(m.format=br,m.type=go)),d.dispose(),d.depthTexture=w?m:null,d.resolveDepthBuffer=w,d.storeMultisampledDepthBuffer=w);for(let $=0;$<z.length;$++){const H=z[$];H.setSize&&H.setSize(I,y),w&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(m)}},this.begin=function(O,I){if(x||O.toneMapping===za&&z.length===0)return!1;if(D=I,I!==null){const y=I.width,w=I.height;(d.width!==y||d.height!==w)&&this.setSize(y,w)}return L===!1&&O.setRenderTarget(d),M=O.toneMapping,O.toneMapping=za,!0},this.hasRenderPass=function(){return L},this.end=function(O,I){O.toneMapping=M,x=!0;let y=d,w=h;for(let $=0;$<z.length;$++){const H=z[$];H.enabled!==!1&&(H.render(O,w,y,I),H.needsSwap!==!1&&(y=w,w=w===h?g:h))}if(R!==O.outputColorSpace||N!==O.toneMapping){R=O.outputColorSpace,N=O.toneMapping,_.defines={},Pe.getTransfer(R)===je&&(_.defines.SRGB_TRANSFER="");const $=P1[N];$&&(_.defines[$]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=y.texture,O.setRenderTarget(D),O.render(v,E),D=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),g!==null&&g.dispose(),S.dispose(),_.dispose()}}const ux=new Xn,cx=new _o(1,1),fx=new ex(1),dx=new ZS,hx=new aT,px=new tx,sS=[],oS=[],lS=new Float32Array(16),uS=new Float32Array(9),cS=new Float32Array(4);function yo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const u=e*i;let f=sS[u];if(f===void 0&&(f=new Float32Array(u),sS[u]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function bn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function An(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Wc(o,e){let i=oS[e];i===void 0&&(i=new Int32Array(e),oS[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function F1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function z1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2fv(this.addr,e),An(i,e)}}function B1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(bn(i,e))return;o.uniform3fv(this.addr,e),An(i,e)}}function H1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4fv(this.addr,e),An(i,e)}}function G1(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(bn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),An(i,e)}else{if(bn(i,s))return;cS.set(s),o.uniformMatrix2fv(this.addr,!1,cS),An(i,s)}}function V1(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(bn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),An(i,e)}else{if(bn(i,s))return;uS.set(s),o.uniformMatrix3fv(this.addr,!1,uS),An(i,s)}}function k1(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(bn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),An(i,e)}else{if(bn(i,s))return;lS.set(s),o.uniformMatrix4fv(this.addr,!1,lS),An(i,s)}}function X1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function W1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2iv(this.addr,e),An(i,e)}}function q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3iv(this.addr,e),An(i,e)}}function Y1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4iv(this.addr,e),An(i,e)}}function Z1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function K1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2uiv(this.addr,e),An(i,e)}}function Q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3uiv(this.addr,e),An(i,e)}}function j1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4uiv(this.addr,e),An(i,e)}}function qc(o){return o.version===0&&(o.compareFunction=qS,o.needsUpdate=!0),o}function J1(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?f=qc(cx):f=ux,i.setTexture2D(e||f,u)}function $1(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture3D(e||hx,u)}function tR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=qc(fx):f=px,i.setTextureCube(e||f,u)}function eR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture2DArray(e||dx,u)}function nR(o){switch(o){case 5126:return F1;case 35664:return z1;case 35665:return B1;case 35666:return H1;case 35674:return G1;case 35675:return V1;case 35676:return k1;case 5124:case 35670:return X1;case 35667:case 35671:return W1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return K1;case 36295:return Q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return tR;case 36289:case 36303:case 36311:case 36292:return eR}}function iR(o,e){o.uniform1fv(this.addr,e)}function aR(o,e){const i=yo(e,this.size,2);o.uniform2fv(this.addr,i)}function rR(o,e){const i=yo(e,this.size,3);o.uniform3fv(this.addr,i)}function sR(o,e){const i=yo(e,this.size,4);o.uniform4fv(this.addr,i)}function oR(o,e){const i=yo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function lR(o,e){const i=yo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function uR(o,e){const i=yo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function cR(o,e){o.uniform1iv(this.addr,e)}function fR(o,e){o.uniform2iv(this.addr,e)}function dR(o,e){o.uniform3iv(this.addr,e)}function hR(o,e){o.uniform4iv(this.addr,e)}function pR(o,e){o.uniform1uiv(this.addr,e)}function mR(o,e){o.uniform2uiv(this.addr,e)}function gR(o,e){o.uniform3uiv(this.addr,e)}function _R(o,e){o.uniform4uiv(this.addr,e)}function vR(o,e,i){const s=this.cache,u=e.length,f=Wc(i,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=qc(cx):d=ux;for(let h=0;h!==u;++h)i.setTexture2D(e[h]||d,f[h])}function SR(o,e,i){const s=this.cache,u=e.length,f=Wc(i,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)i.setTexture3D(e[d]||hx,f[d])}function xR(o,e,i){const s=this.cache,u=e.length,f=Wc(i,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=qc(fx):d=px;for(let h=0;h!==u;++h)i.setTextureCube(e[h]||d,f[h])}function yR(o,e,i){const s=this.cache,u=e.length,f=Wc(i,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)i.setTexture2DArray(e[d]||dx,f[d])}function MR(o){switch(o){case 5126:return iR;case 35664:return aR;case 35665:return rR;case 35666:return sR;case 35674:return oR;case 35675:return lR;case 35676:return uR;case 5124:case 35670:return cR;case 35667:case 35671:return fR;case 35668:case 35672:return dR;case 35669:case 35673:return hR;case 5125:return pR;case 36294:return mR;case 36295:return gR;case 36296:return _R;case 35678:case 36198:case 36298:case 36306:case 35682:return vR;case 35679:case 36299:case 36307:return SR;case 35680:case 36300:case 36308:case 36293:return xR;case 36289:case 36303:case 36311:case 36292:return yR}}class ER{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=nR(i.type)}}class TR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=MR(i.type)}}class bR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(e,i[h.id],s)}}}const Kh=/(\w+)(\])?(\[|\.)?/g;function fS(o,e){o.seq.push(e),o.map[e.id]=e}function AR(o,e,i){const s=o.name,u=s.length;for(Kh.lastIndex=0;;){const f=Kh.exec(s),d=Kh.lastIndex;let h=f[1];const g=f[2]==="]",m=f[3];if(g&&(h=h|0),m===void 0||m==="["&&d+2===u){fS(i,m===void 0?new ER(h,o,e):new TR(h,o,e));break}else{let _=i.map[h];_===void 0&&(_=new bR(h),fS(i,_)),i=_}}}class Uc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=e.getActiveUniform(i,d),g=e.getUniformLocation(i,h.name);AR(h,g,this)}const u=[],f=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?u.push(d):f.push(d);u.length>0&&(this.seq=u.concat(f))}setValue(e,i,s,u){const f=this.map[i];f!==void 0&&f.setValue(e,s,u)}setOptional(e,i,s){const u=i[s];u!==void 0&&this.setValue(e,s,u)}static upload(e,i,s,u){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,u)}}static seqWithValue(e,i){const s=[];for(let u=0,f=e.length;u!==f;++u){const d=e[u];d.id in i&&s.push(d)}return s}}function dS(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const RR=37297;let CR=0;function wR(o,e){const i=o.split(`
`),s=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const hS=new Se;function NR(o){Pe._getMatrix(hS,Pe.workingColorSpace,o);const e=`mat3( ${hS.elements.map(i=>i.toFixed(4))} )`;switch(Pe.getTransfer(o)){case Ic:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function pS(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+wR(o.getShaderSource(e),h)}else return f}function DR(o,e){const i=NR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const UR={[wS]:"Linear",[NS]:"Reinhard",[DS]:"Cineon",[US]:"ACESFilmic",[OS]:"AgX",[PS]:"Neutral",[LS]:"Custom"};function LR(o,e){const i=UR[e];return i===void 0?(_e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ec=new ht;function OR(){Pe.getLuminanceCoefficients(Ec);const o=Ec.x.toFixed(4),e=Ec.y.toFixed(4),i=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tl).join(`
`)}function IR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function FR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(e,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function Tl(o){return o!==""}function mS(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gS(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vp(o){return o.replace(zR,BR)}function BR(o,e){const i=Ae[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vp(i)}const HR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _S(o){return o.replace(HR,GR)}function GR(o,e,i,s){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function vS(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const VR={[Ac]:"SHADOWMAP_TYPE_PCF",[El]:"SHADOWMAP_TYPE_VSM"};function kR(o){return VR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const XR={[Cl]:"ENVMAP_MODE_REFRACTION"};function WR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":XR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qR={[CS]:"ENVMAP_BLENDING_MULTIPLY",[LE]:"ENVMAP_BLENDING_MIX",[OE]:"ENVMAP_BLENDING_ADD"};function YR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":qR[o.combine]||"ENVMAP_BLENDING_NONE"}function ZR(o,e,i,s){const u=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=kR(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=WR(i),_=YR(i),v=PR(i),E=IR(f),R=u.createProgram();let N,x,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(N=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Tl).join(`
`),N.length>0&&(N+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Tl).join(`
`),x.length>0&&(x+=`
`)):(N=[vS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tl).join(`
`),x=[vS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+S:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==za?"#define TONE_MAPPING":"",i.toneMapping!==za?Ae.tonemapping_pars_fragment:"",i.toneMapping!==za?LR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,DR("linearToOutputTexel",i.outputColorSpace),OR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Tl).join(`
`)),d=Vp(d),d=mS(d,i),d=gS(d,i),h=Vp(h),h=mS(h,i),h=gS(h,i),d=_S(d),h=_S(h),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,N=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,x=["#define varying in",i.glslVersion===Uv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Uv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const D=M+N+d,z=M+x+h,L=dS(u,u.VERTEX_SHADER,D),O=dS(u,u.FRAGMENT_SHADER,z);u.attachShader(R,L),u.attachShader(R,O),i.index0AttributeName!==void 0?u.bindAttribLocation(R,0,i.index0AttributeName):i.hasPositionAttribute===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function I(H){if(o.debug.checkShaderErrors){const q=u.getProgramInfoLog(R)||"",J=u.getShaderInfoLog(L)||"",ft=u.getShaderInfoLog(O)||"",X=q.trim(),st=J.trim(),Y=ft.trim();let k=!0,ut=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,L,O);else{const tt=pS(u,L,"vertex"),ct=pS(u,O,"fragment");He("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+X+`
`+tt+`
`+ct)}else X!==""?_e("WebGLProgram: Program Info Log:",X):(st===""||Y==="")&&(ut=!1);ut&&(H.diagnostics={runnable:k,programLog:X,vertexShader:{log:st,prefix:N},fragmentShader:{log:Y,prefix:x}})}u.deleteShader(L),u.deleteShader(O),y=new Uc(u,R),w=FR(u,R)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let $=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=u.getProgramParameter(R,RR)),$},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=CR++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=L,this.fragmentShader=O,this}let KR=0;class QR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const u=this._getShaderCacheForMaterial(e);return u.has(i)===!1&&(u.add(i),i.usedTimes++),u.has(s)===!1&&(u.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new jR(e),i.set(e,s)),s}}class jR{constructor(e){this.id=KR++,this.code=e,this.usedTimes=0}}function JR(o){return o===is||o===Lc||o===Oc}function $R(o,e,i,s,u,f){const d=new nm,h=new QR,g=new Set,m=[],S=new Map,_=s.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(y){return g.add(y),y===0?"uv":`uv${y}`}function R(y,w,$,H,q,J){const ft=H.fog,X=q.geometry,st=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?H.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||st,Y),ut=v[y.type];let tt=s.precision;y.precision!==null&&(tt=s.getMaxPrecision(y.precision),tt!==y.precision&&_e("WebGLProgram.getParameters:",y.precision,"not supported, using",tt,"instead."));const ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,At=ct!==void 0?ct.length:0;let Wt=0;X.morphAttributes.position!==void 0&&(Wt=1),X.morphAttributes.normal!==void 0&&(Wt=2),X.morphAttributes.color!==void 0&&(Wt=3);let se,C,j,yt;if(ut){const qt=la[ut];se=qt.vertexShader,C=qt.fragmentShader}else{se=y.vertexShader,C=y.fragmentShader;const qt=h.getVertexShaderStage(y),Ve=h.getFragmentShaderStage(y);h.update(y,qt,Ve),j=qt.id,yt=Ve.id}const ot=o.getRenderTarget(),mt=o.state.buffers.depth.getReversed(),Rt=q.isInstancedMesh===!0,Qt=q.isBatchedMesh===!0,bt=!!y.map,Vt=!!y.matcap,xe=!!k,ve=xe&&k.isPMREMTexture===!0,$e=!!y.aoMap,Be=!!y.lightMap,Le=!!y.bumpMap&&y.wireframe===!1,ue=!!y.normalMap,sn=!!y.displacementMap,_t=!!y.emissiveMap,xt=!!y.metalnessMap,Kt=!!y.roughnessMap,te=y.anisotropy>0,P=y.clearcoat>0,ie=y.diffuseRoughness>0,ce=y.dispersion>0,Lt=y.retroreflectivity>0,wt=y.iridescence>0,me=y.sheen>0,Ut=y.transmission>0,Yt=te&&!!y.anisotropyMap,U=P&&!!y.clearcoatMap,T=P&&!!y.clearcoatNormalMap,nt=P&&!!y.clearcoatRoughnessMap,Nt=ie&&!!y.diffuseRoughnessMap,Tt=wt&&!!y.iridescenceMap,It=wt&&!!y.iridescenceThicknessMap,Ht=me&&!!y.sheenColorMap,pt=me&&!!y.sheenRoughnessMap,St=!!y.specularMap,Ft=!!y.specularColorMap,B=!!y.specularIntensityMap,vt=Ut&&!!y.transmissionMap,gt=Ut&&!!y.thicknessMap,zt=!!y.gradientMap,Dt=!!y.alphaMap,Bt=y.alphaTest>0,re=!!y.alphaHash,le=!!y.extensions;let Ct=za;y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ct=o.toneMapping);const Jt=ve?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ye={shaderID:ut,shaderType:y.type,shaderName:y.name,vertexShader:se,fragmentShader:C,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:yt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:tt,batching:Qt,batchingColor:Qt&&q._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&q.instanceColor!==null,instancingMorph:Rt&&q.morphTexture!==null,outputColorSpace:ot===null?o.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:bt,matcap:Vt,envMap:xe,envMapMode:xe&&k.mapping,envMapPMREM:ve,envMapMaxLod:ve?Jt.length-1:null,envMapSize:ve?Jt[0].width:null,aoMap:$e,lightMap:Be,bumpMap:Le,normalMap:ue,displacementMap:sn,emissiveMap:_t,normalMapObjectSpace:ue&&y.normalMapType===FE,normalMapTangentSpace:ue&&y.normalMapType===Dv,packedNormalMap:ue&&y.normalMapType===Dv&&JR(y.normalMap.format),metalnessMap:xt,roughnessMap:Kt,anisotropy:te,anisotropyMap:Yt,clearcoat:P,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:nt,diffuseRoughness:ie,diffuseRoughnessMap:Nt,dispersion:ce,retroreflection:Lt,iridescence:wt,iridescenceMap:Tt,iridescenceThicknessMap:It,sheen:me,sheenColorMap:Ht,sheenRoughnessMap:pt,specularMap:St,specularColorMap:Ft,specularIntensityMap:B,transmission:Ut,transmissionMap:vt,thicknessMap:gt,gradientMap:zt,opaque:y.transparent===!1&&y.blending===Al&&y.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Bt,alphaHash:re,combine:y.combine,mapUv:bt&&E(y.map.channel),aoMapUv:$e&&E(y.aoMap.channel),lightMapUv:Be&&E(y.lightMap.channel),bumpMapUv:Le&&E(y.bumpMap.channel),normalMapUv:ue&&E(y.normalMap.channel),displacementMapUv:sn&&E(y.displacementMap.channel),emissiveMapUv:_t&&E(y.emissiveMap.channel),metalnessMapUv:xt&&E(y.metalnessMap.channel),roughnessMapUv:Kt&&E(y.roughnessMap.channel),anisotropyMapUv:Yt&&E(y.anisotropyMap.channel),clearcoatMapUv:U&&E(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&E(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&E(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Nt&&E(y.diffuseRoughnessMap.channel),iridescenceMapUv:Tt&&E(y.iridescenceMap.channel),iridescenceThicknessMapUv:It&&E(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&E(y.sheenColorMap.channel),sheenRoughnessMapUv:pt&&E(y.sheenRoughnessMap.channel),specularMapUv:St&&E(y.specularMap.channel),specularColorMapUv:Ft&&E(y.specularColorMap.channel),specularIntensityMapUv:B&&E(y.specularIntensityMap.channel),transmissionMapUv:vt&&E(y.transmissionMap.channel),thicknessMapUv:gt&&E(y.thicknessMap.channel),alphaMapUv:Dt&&E(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ue||te),vertexNormals:!!X.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!X.attributes.uv&&(bt||Dt),fog:!!ft,useFog:y.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||X.attributes.normal===void 0&&ue===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:mt,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Wt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:J.filter(qt=>qt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&$.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ct,decodeVideoTexture:bt&&y.map.isVideoTexture===!0&&Pe.getTransfer(y.map.colorSpace)===je,decodeVideoTextureEmissive:_t&&y.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(y.emissiveMap.colorSpace)===je,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ia,flipSided:y.side===si,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:le&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&y.extensions.multiDraw===!0||Qt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ye.vertexUv1s=g.has(1),ye.vertexUv2s=g.has(2),ye.vertexUv3s=g.has(3),g.clear(),ye}function N(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const $ in y.defines)w.push($),w.push(y.defines[$]);return y.isRawShaderMaterial===!1&&(x(w,y),M(w,y),w.push(o.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function x(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){d.disableAll(),w.instancing&&d.enable(0),w.instancingColor&&d.enable(1),w.instancingMorph&&d.enable(2),w.matcap&&d.enable(3),w.envMap&&d.enable(4),w.normalMapObjectSpace&&d.enable(5),w.normalMapTangentSpace&&d.enable(6),w.clearcoat&&d.enable(7),w.iridescence&&d.enable(8),w.alphaTest&&d.enable(9),w.vertexColors&&d.enable(10),w.vertexAlphas&&d.enable(11),w.vertexUv1s&&d.enable(12),w.vertexUv2s&&d.enable(13),w.vertexUv3s&&d.enable(14),w.vertexTangents&&d.enable(15),w.anisotropy&&d.enable(16),w.alphaHash&&d.enable(17),w.batching&&d.enable(18),w.dispersion&&d.enable(19),w.retroreflection&&d.enable(24),w.diffuseRoughness&&d.enable(25),w.batchingColor&&d.enable(20),w.gradientMap&&d.enable(21),w.packedNormalMap&&d.enable(22),w.vertexNormals&&d.enable(23),y.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),w.numLightProbeGrids>0&&d.enable(22),w.hasPositionAttribute&&d.enable(23),y.push(d.mask)}function D(y){const w=v[y.type];let $;if(w){const H=la[w];$=TT.clone(H.uniforms)}else $=y.uniforms;return $}function z(y,w){let $=S.get(w);return $!==void 0?++$.usedTimes:($=new ZR(o,w,y,u),m.push($),S.set(w,$)),$}function L(y){if(--y.usedTimes===0){const w=m.indexOf(y);m[w]=m[m.length-1],m.pop(),S.delete(y.cacheKey),y.destroy()}}function O(y){h.remove(y)}function I(){h.dispose()}return{getParameters:R,getProgramCacheKey:N,getUniforms:D,acquireProgram:z,releaseProgram:L,releaseShaderCache:O,programs:m,dispose:I}}function tC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:u,dispose:f}}function eC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function SS(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function xS(){const o=[];let e=0;const i=[],s=[],u=[];function f(){e=0,i.length=0,s.length=0,u.length=0}function d(v){let E=0;return v.isInstancedMesh&&(E+=2),v.isSkinnedMesh&&(E+=1),E}function h(v,E,R,N,x,M){let D=o[e];return D===void 0?(D={id:v.id,object:v,geometry:E,material:R,materialVariant:d(v),groupOrder:N,renderOrder:v.renderOrder,z:x,group:M},o[e]=D):(D.id=v.id,D.object=v,D.geometry=E,D.material=R,D.materialVariant=d(v),D.groupOrder=N,D.renderOrder=v.renderOrder,D.z=x,D.group=M),e++,D}function g(v,E,R,N,x,M,D){D.reversedDepth===!0&&(x=-x);const z=h(v,E,R,N,x,M);R.transmission>0?s.push(z):R.transparent===!0?u.push(z):i.push(z)}function m(v,E,R,N,x,M){const D=h(v,E,R,N,x,M);R.transmission>0?s.unshift(D):R.transparent===!0?u.unshift(D):i.unshift(D)}function S(v,E){i.length>1&&i.sort(v||eC),s.length>1&&s.sort(E||SS),u.length>1&&u.sort(E||SS)}function _(){for(let v=e,E=o.length;v<E;v++){const R=o[v];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:i,transmissive:s,transparent:u,init:f,push:g,unshift:m,finish:_,sort:S}}function nC(){let o=new WeakMap;function e(s,u){const f=o.get(s);let d;return f===void 0?(d=new xS,o.set(s,[d])):u>=f.length?(d=new xS,f.push(d)):d=f[u],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function iC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new ht,color:new qe};break;case"SpotLight":i={position:new ht,direction:new ht,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ht,color:new qe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ht,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":i={color:new qe,position:new ht,halfWidth:new ht,halfHeight:new ht};break}return o[e.id]=i,i}}}function aC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let rC=0;function sC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function oC(o){const e=new iC,i=aC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ht);const u=new ht,f=new mn,d=new mn;function h(m){let S=0,_=0,v=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let E=0,R=0,N=0,x=0,M=0,D=0,z=0,L=0,O=0,I=0,y=0,w=0,$=0,H=0;m.sort(sC);for(let J=0,ft=m.length;J<ft;J++){const X=m[J],st=X.color,Y=X.intensity,k=X.distance;let ut=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===is?ut=X.shadow.map.texture:ut=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)S+=st.r*Y,_+=st.g*Y,v+=st.b*Y;else if(X.isLightProbe){for(let tt=0;tt<9;tt++)s.probe[tt].addScaledVector(X.sh.coefficients[tt],Y);H++}else if(X.isSunLight){const tt=e.get(X);if(tt.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const ct=X.shadow,At=i.get(X);At.shadowIntensity=ct.intensity,At.shadowBias=ct.bias,At.shadowNormalBias=ct.normalBias,At.shadowRadius=ct.radius,At.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),s.sunShadow[R]=At,s.sunShadowMap[R]=ut;const Wt=ct.getViewportCount();for(let se=0;se<Wt;se++)s.sunShadowMatrix[N+se]=ct.getMatrix(se),s.sunShadowCascade[N+se]=ct._cascadeData[se];N+=Wt,R++}s.sun[E]=tt,E++}else if(X.isDirectionalLight){const tt=e.get(X);if(tt.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const ct=X.shadow,At=i.get(X);At.shadowIntensity=ct.intensity,At.shadowBias=ct.bias,At.shadowNormalBias=ct.normalBias,At.shadowRadius=ct.radius,At.shadowMapSize=ct.mapSize,s.directionalShadow[x]=At,s.directionalShadowMap[x]=ut,s.directionalShadowMatrix[x]=X.shadow.matrix,O++}s.directional[x]=tt,x++}else if(X.isSpotLight){const tt=e.get(X);tt.position.setFromMatrixPosition(X.matrixWorld),tt.color.copy(st).multiplyScalar(Y),tt.distance=k,tt.coneCos=Math.cos(X.angle),tt.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),tt.decay=X.decay,s.spot[D]=tt;const ct=X.shadow;if(X.map&&(s.spotLightMap[w]=X.map,w++,ct.updateMatrices(X),X.castShadow&&$++),s.spotLightMatrix[D]=ct.matrix,X.castShadow){const At=i.get(X);At.shadowIntensity=ct.intensity,At.shadowBias=ct.bias,At.shadowNormalBias=ct.normalBias,At.shadowRadius=ct.radius,At.shadowMapSize=ct.mapSize,s.spotShadow[D]=At,s.spotShadowMap[D]=ut,y++}D++}else if(X.isRectAreaLight){const tt=e.get(X);tt.color.copy(st).multiplyScalar(Y),tt.halfWidth.set(X.width*.5,0,0),tt.halfHeight.set(0,X.height*.5,0),s.rectArea[z]=tt,z++}else if(X.isPointLight){const tt=e.get(X);if(tt.color.copy(X.color).multiplyScalar(X.intensity),tt.distance=X.distance,tt.decay=X.decay,X.castShadow){const ct=X.shadow,At=i.get(X);At.shadowIntensity=ct.intensity,At.shadowBias=ct.bias,At.shadowNormalBias=ct.normalBias,At.shadowRadius=ct.radius,At.shadowMapSize=ct.mapSize,At.shadowCameraNear=ct.camera.near,At.shadowCameraFar=ct.camera.far,s.pointShadow[M]=At,s.pointShadowMap[M]=ut,s.pointShadowMatrix[M]=X.shadow.matrix,I++}s.point[M]=tt,M++}else if(X.isHemisphereLight){const tt=e.get(X);tt.skyColor.copy(X.color).multiplyScalar(Y),tt.groundColor.copy(X.groundColor).multiplyScalar(Y),s.hemi[L]=tt,L++}}z>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Zt.LTC_FLOAT_1,s.rectAreaLTC2=Zt.LTC_FLOAT_2):(s.rectAreaLTC1=Zt.LTC_HALF_1,s.rectAreaLTC2=Zt.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=_,s.ambient[2]=v;const q=s.hash;(q.sunLength!==E||q.directionalLength!==x||q.pointLength!==M||q.spotLength!==D||q.rectAreaLength!==z||q.hemiLength!==L||q.numSunShadows!==R||q.numDirectionalShadows!==O||q.numPointShadows!==I||q.numSpotShadows!==y||q.numSpotMaps!==w||q.numLightProbes!==H)&&(s.sun.length=E,s.directional.length=x,s.spot.length=D,s.rectArea.length=z,s.point.length=M,s.hemi.length=L,s.sunShadow.length=R,s.sunShadowMap.length=R,s.sunShadowMatrix.length=N,s.sunShadowCascade.length=N,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.directionalShadowMatrix.length=O,s.pointShadow.length=I,s.pointShadowMap.length=I,s.pointShadowMatrix.length=I,s.spotShadow.length=y,s.spotShadowMap.length=y,s.spotLightMatrix.length=y+w-$,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=$,s.numLightProbes=H,q.sunLength=E,q.directionalLength=x,q.pointLength=M,q.spotLength=D,q.rectAreaLength=z,q.hemiLength=L,q.numSunShadows=R,q.numDirectionalShadows=O,q.numPointShadows=I,q.numSpotShadows=y,q.numSpotMaps=w,q.numLightProbes=H,s.version=rC++)}function g(m,S){let _=0,v=0,E=0,R=0,N=0,x=0;const M=S.matrixWorldInverse;for(let D=0,z=m.length;D<z;D++){const L=m[D];if(L.isSunLight){const O=s.sun[_];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(M),_++}else if(L.isDirectionalLight){const O=s.directional[v];O.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(u),O.direction.transformDirection(M),v++}else if(L.isSpotLight){const O=s.spot[R];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(M),O.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(u),O.direction.transformDirection(M),R++}else if(L.isRectAreaLight){const O=s.rectArea[N];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(M),d.identity(),f.copy(L.matrixWorld),f.premultiply(M),d.extractRotation(f),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),O.halfWidth.applyMatrix4(d),O.halfHeight.applyMatrix4(d),N++}else if(L.isPointLight){const O=s.point[E];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(M),E++}else if(L.isHemisphereLight){const O=s.hemi[x];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(M),x++}}}return{setup:h,setupView:g,state:s}}function yS(o){const e=new oC(o),i=[],s=[],u=[];function f(_){S.camera=_,i.length=0,s.length=0,u.length=0}function d(_){_.isLightProbeGrid?u.push(_):i.push(_)}function h(_){s.push(_)}function g(){e.setup(i),u.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function m(_){e.setupView(i,_)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:u,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:S,setupLights:g,setupLightsView:m,pushLight:d,pushShadow:h}}function lC(o){let e=new WeakMap;function i(u,f=0){const d=e.get(u);let h;return d===void 0?(h=new yS(o),e.set(u,[h])):f>=d.length?(h=new yS(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const uC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cC=`uniform sampler2D shadow_pass;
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
}`,fC=[new ht(1,0,0),new ht(-1,0,0),new ht(0,1,0),new ht(0,-1,0),new ht(0,0,1),new ht(0,0,-1)],dC=[new ht(0,-1,0),new ht(0,-1,0),new ht(0,0,1),new ht(0,0,-1),new ht(0,-1,0),new ht(0,-1,0)],MS=new mn,Ml=new ht,Qh=new ht;function hC(o,e,i){let s=new Bc;const u=new Ge,f=new Ge,d=new pn,h=new CT,g=new wT,m={},S=i.maxTextureSize,_={[ns]:si,[si]:ns,[Ia]:Ia},v=new rs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:uC,fragmentShader:cC}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const R=new os;R.setAttribute("position",new es(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new Rr(R,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ac;let M=this.type;this.render=function(I,y,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;this.type===pE&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ac);const $=o.getRenderTarget(),H=o.getActiveCubeFace(),q=o.getActiveMipmapLevel(),J=o.state;J.setBlending(ho),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const ft=M!==this.type;ft&&y.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(st=>st.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,st=I.length;X<st;X++){const Y=I[X],k=Y.shadow;if(k===void 0){_e("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;u.copy(k.mapSize);const ut=k.getFrameExtents();u.multiply(ut),f.copy(k.mapSize),(u.x>S||u.y>S)&&(u.x>S&&(f.x=Math.floor(S/ut.x),u.x=f.x*ut.x,k.mapSize.x=f.x),u.y>S&&(f.y=Math.floor(S/ut.y),u.y=f.y*ut.y,k.mapSize.y=f.y));const tt=o.state.buffers.depth.getReversed();if(k.camera._reversedDepth=tt,k.map===null||ft===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===El){if(Y.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ha(u.x,u.y,{format:is,type:ma,minFilter:ri,magFilter:ri,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new _o(u.x,u.y,ca),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=Ar,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Bn,k.map.depthTexture.magFilter=Bn}else Y.isPointLight?(k.map=new rm(u.x),k.map.depthTexture=new ex(u.x,pa)):(k.map=new ha(u.x,u.y),k.map.depthTexture=new _o(u.x,u.y,pa)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=Ar,this.type===Ac?(k.map.depthTexture.compareFunction=tt?WS:XS,k.map.depthTexture.minFilter=ri,k.map.depthTexture.magFilter=ri):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Bn,k.map.depthTexture.magFilter=Bn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==u.x||k.map.height!==u.y)&&k.map.setSize(u.x,u.y);const ct=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,w);const At=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let Wt=0;Wt<ct;Wt++){const se=k.getCamera(Wt);if(Y.isPointLight){const C=k.camera,j=k.matrix,yt=Y.distance||C.far;yt!==C.far&&(C.far=yt,C.updateProjectionMatrix()),Ml.setFromMatrixPosition(Y.matrixWorld),C.position.copy(Ml),Qh.copy(C.position),Qh.add(fC[Wt]),C.up.copy(dC[Wt]),C.lookAt(Qh),C.updateMatrixWorld(),j.makeTranslation(-Ml.x,-Ml.y,-Ml.z),MS.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),k._frustum.setFromProjectionMatrix(MS,C.coordinateSystem,C.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)o.setRenderTarget(k.map,Wt),o.clear();else{Wt===0&&(o.setRenderTarget(k.map),o.clear());const C=k.getViewport(Wt);d.set(f.x*C.x,f.y*C.y,f.x*C.z,f.y*C.w),J.viewport(d)}s=k.getFrustum(Wt),L(y,w,se,Y,At,this.type)}k.isPointLightShadow!==!0&&this.type===El&&D(k,w),k.needsUpdate=!1}M=this.type,x.needsUpdate=!1,o.setRenderTarget($,H,q)};function D(I,y){const w=e.update(N);v.defines.VSM_SAMPLES!==I.blurSamples&&(v.defines.VSM_SAMPLES=I.blurSamples,E.defines.VSM_SAMPLES=I.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),I.mapPass===null?I.mapPass=new ha(u.x,u.y,{format:is,type:ma}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),v.uniforms.shadow_pass.value=I.map.depthTexture,v.uniforms.resolution.value.set(I.map.width,I.map.height),v.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(y,null,w,v,N,null),E.uniforms.shadow_pass.value=I.mapPass.texture,E.uniforms.resolution.value.set(I.map.width,I.map.height),E.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(y,null,w,E,N,null)}function z(I,y,w,$){let H=null;const q=w.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(q!==void 0)H=q;else if(H=w.isPointLight===!0?g:h,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const J=H.uuid,ft=y.uuid;let X=m[J];X===void 0&&(X={},m[J]=X);let st=X[ft];st===void 0&&(st=H.clone(),X[ft]=st,y.addEventListener("dispose",O)),H=st}if(H.visible=y.visible,H.wireframe=y.wireframe,$===El?H.side=y.shadowSide!==null?y.shadowSide:y.side:H.side=y.shadowSide!==null?y.shadowSide:_[y.side],H.alphaMap=y.alphaMap,H.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,H.map=y.map,H.clipShadows=y.clipShadows,H.clippingPlanes=y.clippingPlanes,H.clipIntersection=y.clipIntersection,H.displacementMap=y.displacementMap,H.displacementScale=y.displacementScale,H.displacementBias=y.displacementBias,H.wireframeLinewidth=y.wireframeLinewidth,H.linewidth=y.linewidth,w.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const J=o.properties.get(H);J.light=w}return H}function L(I,y,w,$,H,q){if(I.visible===!1)return;if(I.layers.test(H)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&q===El)&&(!I.frustumCulled||I.intersectsFrustum(s))){I.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,I.matrixWorld);const X=e.update(I),st=I.material;if(Array.isArray(st)){const Y=X.groups;for(let k=0,ut=Y.length;k<ut;k++){const tt=Y[k],ct=st[tt.materialIndex];if(ct&&ct.visible){const At=z(I,ct,$,q);I.onBeforeShadow(o,I,y,w,X,At,tt),o.renderBufferDirect(w,null,X,At,I,tt),I.onAfterShadow(o,I,y,w,X,At,tt)}}}else if(st.visible){const Y=z(I,st,$,q);I.onBeforeShadow(o,I,y,w,X,Y,null),o.renderBufferDirect(w,null,X,Y,I,null),I.onAfterShadow(o,I,y,w,X,Y,null)}}const ft=I.children;for(let X=0,st=ft.length;X<st;X++)L(ft[X],y,w,$,H,q)}function O(I){I.target.removeEventListener("dispose",O);for(const w in m){const $=m[w],H=I.target.uuid;H in $&&($[H].dispose(),delete $[H])}}}function pC(o,e){function i(){let B=!1;const vt=new pn;let gt=null;const zt=new pn(0,0,0,0);return{setMask:function(Dt){gt!==Dt&&!B&&(o.colorMask(Dt,Dt,Dt,Dt),gt=Dt)},setLocked:function(Dt){B=Dt},setClear:function(Dt,Bt,re,le,Ct){Ct===!0&&(Dt*=le,Bt*=le,re*=le),vt.set(Dt,Bt,re,le),zt.equals(vt)===!1&&(o.clearColor(Dt,Bt,re,le),zt.copy(vt))},reset:function(){B=!1,gt=null,zt.set(-1,0,0,0)}}}function s(){let B=!1,vt=!1,gt=null,zt=null,Dt=null;return{setReversed:function(Bt){if(vt!==Bt){const re=e.get("EXT_clip_control");Bt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),vt=Bt;const le=Dt;Dt=null,this.setClear(le)}},getReversed:function(){return vt},setTest:function(Bt){Bt?mt(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(Bt){gt!==Bt&&!B&&(o.depthMask(Bt),gt=Bt)},setFunc:function(Bt){if(vt&&(Bt=ZE[Bt]),zt!==Bt){switch(Bt){case tp:o.depthFunc(o.NEVER);break;case ep:o.depthFunc(o.ALWAYS);break;case np:o.depthFunc(o.LESS);break;case Rl:o.depthFunc(o.LEQUAL);break;case ip:o.depthFunc(o.EQUAL);break;case ap:o.depthFunc(o.GEQUAL);break;case rp:o.depthFunc(o.GREATER);break;case sp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}zt=Bt}},setLocked:function(Bt){B=Bt},setClear:function(Bt){Dt!==Bt&&(Dt=Bt,vt&&(Bt=1-Bt),o.clearDepth(Bt))},reset:function(){B=!1,gt=null,zt=null,Dt=null,vt=!1}}}function u(){let B=!1,vt=null,gt=null,zt=null,Dt=null,Bt=null,re=null,le=null,Ct=null;return{setTest:function(Jt){B||(Jt?mt(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(Jt){vt!==Jt&&!B&&(o.stencilMask(Jt),vt=Jt)},setFunc:function(Jt,ye,qt){(gt!==Jt||zt!==ye||Dt!==qt)&&(o.stencilFunc(Jt,ye,qt),gt=Jt,zt=ye,Dt=qt)},setOp:function(Jt,ye,qt){(Bt!==Jt||re!==ye||le!==qt)&&(o.stencilOp(Jt,ye,qt),Bt=Jt,re=ye,le=qt)},setLocked:function(Jt){B=Jt},setClear:function(Jt){Ct!==Jt&&(o.clearStencil(Jt),Ct=Jt)},reset:function(){B=!1,vt=null,gt=null,zt=null,Dt=null,Bt=null,re=null,le=null,Ct=null}}}const f=new i,d=new s,h=new u;let g={};const m=new WeakMap;let S={},_={},v={},E=new WeakMap,R=[],N=null,x=!1,M=null,D=null,z=null,L=null,O=null,I=null,y=null,w=new qe(0,0,0),$=0,H=!1,q=null,J=null,ft=null,X=null,st=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ut=0;const tt=o.getParameter(o.VERSION);tt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(tt)[1]),k=ut>=1):tt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),k=ut>=2);let ct=null,At={};const Wt=o.getParameter(o.SCISSOR_BOX),se=o.getParameter(o.VIEWPORT),C=new pn().fromArray(Wt),j=new pn().fromArray(se);function yt(B,vt,gt,zt){const Dt=new Uint8Array(4),Bt=o.createTexture();o.bindTexture(B,Bt),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let re=0;re<gt;re++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(vt,0,o.RGBA,1,1,zt,0,o.RGBA,o.UNSIGNED_BYTE,Dt):o.texImage2D(vt+re,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Dt);return Bt}const ot={};ot[o.TEXTURE_2D]=yt(o.TEXTURE_2D,o.TEXTURE_2D,1),ot[o.TEXTURE_CUBE_MAP]=yt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[o.TEXTURE_2D_ARRAY]=yt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ot[o.TEXTURE_3D]=yt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),mt(o.DEPTH_TEST),d.setFunc(Rl),Le(!1),ue(Rv),mt(o.CULL_FACE),$e(ho);function mt(B){S[B]!==!0&&(o.enable(B),S[B]=!0)}function Rt(B){S[B]!==!1&&(o.disable(B),S[B]=!1)}function Qt(B,vt){return v[B]!==vt?(o.bindFramebuffer(B,vt),v[B]=vt,B===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=vt),B===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=vt),!0):!1}function bt(B,vt){let gt=R,zt=!1;if(B){gt=E.get(vt),gt===void 0&&(gt=[],E.set(vt,gt));const Dt=B.textures;if(gt.length!==Dt.length||gt[0]!==o.COLOR_ATTACHMENT0){for(let Bt=0,re=Dt.length;Bt<re;Bt++)gt[Bt]=o.COLOR_ATTACHMENT0+Bt;gt.length=Dt.length,zt=!0}}else gt[0]!==o.BACK&&(gt[0]=o.BACK,zt=!0);zt&&o.drawBuffers(gt)}function Vt(B){return N!==B?(o.useProgram(B),N=B,!0):!1}const xe={[fo]:o.FUNC_ADD,[gE]:o.FUNC_SUBTRACT,[_E]:o.FUNC_REVERSE_SUBTRACT};xe[vE]=o.MIN,xe[SE]=o.MAX;const ve={[xE]:o.ZERO,[yE]:o.ONE,[ME]:o.SRC_COLOR,[AS]:o.SRC_ALPHA,[CE]:o.SRC_ALPHA_SATURATE,[AE]:o.DST_COLOR,[TE]:o.DST_ALPHA,[EE]:o.ONE_MINUS_SRC_COLOR,[RS]:o.ONE_MINUS_SRC_ALPHA,[RE]:o.ONE_MINUS_DST_COLOR,[bE]:o.ONE_MINUS_DST_ALPHA,[wE]:o.CONSTANT_COLOR,[NE]:o.ONE_MINUS_CONSTANT_COLOR,[DE]:o.CONSTANT_ALPHA,[UE]:o.ONE_MINUS_CONSTANT_ALPHA};function $e(B,vt,gt,zt,Dt,Bt,re,le,Ct,Jt){if(B===ho){x===!0&&(Rt(o.BLEND),x=!1);return}if(x===!1&&(mt(o.BLEND),x=!0),B!==mE){if(B!==M||Jt!==H){if((D!==fo||O!==fo)&&(o.blendEquation(o.FUNC_ADD),D=fo,O=fo),Jt)switch(B){case Al:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cv:o.blendFunc(o.ONE,o.ONE);break;case wv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Nv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:He("WebGLState: Invalid blending: ",B);break}else switch(B){case Al:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case wv:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nv:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",B);break}z=null,L=null,I=null,y=null,w.set(0,0,0),$=0,M=B,H=Jt}return}Dt=Dt||vt,Bt=Bt||gt,re=re||zt,(vt!==D||Dt!==O)&&(o.blendEquationSeparate(xe[vt],xe[Dt]),D=vt,O=Dt),(gt!==z||zt!==L||Bt!==I||re!==y)&&(o.blendFuncSeparate(ve[gt],ve[zt],ve[Bt],ve[re]),z=gt,L=zt,I=Bt,y=re),(le.equals(w)===!1||Ct!==$)&&(o.blendColor(le.r,le.g,le.b,Ct),w.copy(le),$=Ct),M=B,H=!1}function Be(B,vt){B.side===Ia?Rt(o.CULL_FACE):mt(o.CULL_FACE);let gt=B.side===si;vt&&(gt=!gt),Le(gt),B.blending===Al&&B.transparent===!1?$e(ho):$e(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),d.setFunc(B.depthFunc),d.setTest(B.depthTest),d.setMask(B.depthWrite),f.setMask(B.colorWrite);const zt=B.stencilWrite;h.setTest(zt),zt&&(h.setMask(B.stencilWriteMask),h.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),h.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),_t(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?mt(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Le(B){q!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),q=B)}function ue(B){B!==dE?(mt(o.CULL_FACE),B!==J&&(B===Rv?o.cullFace(o.BACK):B===hE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),J=B}function sn(B){B!==ft&&(k&&o.lineWidth(B),ft=B)}function _t(B,vt,gt){B?(mt(o.POLYGON_OFFSET_FILL),(X!==vt||st!==gt)&&(X=vt,st=gt,d.getReversed()&&(vt=-vt,gt=-gt),o.polygonOffset(vt,gt))):Rt(o.POLYGON_OFFSET_FILL)}function xt(B){B?mt(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function Kt(B){B===void 0&&(B=o.TEXTURE0+Y-1),ct!==B&&(o.activeTexture(B),ct=B)}function te(B,vt,gt){gt===void 0&&(ct===null?gt=o.TEXTURE0+Y-1:gt=ct);let zt=At[gt];zt===void 0&&(zt={type:void 0,texture:void 0},At[gt]=zt),(zt.type!==B||zt.texture!==vt)&&(ct!==gt&&(o.activeTexture(gt),ct=gt),o.bindTexture(B,vt||ot[B]),zt.type=B,zt.texture=vt)}function P(){const B=At[ct];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ie(){try{o.compressedTexImage2D(...arguments)}catch(B){He("WebGLState:",B)}}function ce(){try{o.compressedTexImage3D(...arguments)}catch(B){He("WebGLState:",B)}}function Lt(){try{o.texSubImage2D(...arguments)}catch(B){He("WebGLState:",B)}}function wt(){try{o.texSubImage3D(...arguments)}catch(B){He("WebGLState:",B)}}function me(){try{o.compressedTexSubImage2D(...arguments)}catch(B){He("WebGLState:",B)}}function Ut(){try{o.compressedTexSubImage3D(...arguments)}catch(B){He("WebGLState:",B)}}function Yt(){try{o.texStorage2D(...arguments)}catch(B){He("WebGLState:",B)}}function U(){try{o.texStorage3D(...arguments)}catch(B){He("WebGLState:",B)}}function T(){try{o.texImage2D(...arguments)}catch(B){He("WebGLState:",B)}}function nt(){try{o.texImage3D(...arguments)}catch(B){He("WebGLState:",B)}}function Nt(B){return _[B]!==void 0?_[B]:o.getParameter(B)}function Tt(B,vt){_[B]!==vt&&(o.pixelStorei(B,vt),_[B]=vt)}function It(B){C.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),C.copy(B))}function Ht(B){j.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),j.copy(B))}function pt(B,vt){let gt=m.get(vt);gt===void 0&&(gt=new WeakMap,m.set(vt,gt));let zt=gt.get(B);zt===void 0&&(zt=o.getUniformBlockIndex(vt,B.name),o.uniformBlockBinding(vt,zt,zt),gt.set(B,zt))}function St(B,vt,gt){const Dt=m.get(vt).get(B);g[Dt]!==gt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Dt,gt),g[Dt]=gt)}function Ft(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},_={},ct=null,At={},v={},g={},E=new WeakMap,R=[],N=null,x=!1,M=null,D=null,z=null,L=null,O=null,I=null,y=null,w=new qe(0,0,0),$=0,H=!1,q=null,J=null,ft=null,X=null,st=null,C.set(0,0,o.canvas.width,o.canvas.height),j.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:mt,disable:Rt,bindFramebuffer:Qt,drawBuffers:bt,useProgram:Vt,setBlending:$e,setMaterial:Be,setFlipSided:Le,setCullFace:ue,setLineWidth:sn,setPolygonOffset:_t,setScissorTest:xt,activeTexture:Kt,bindTexture:te,unbindTexture:P,compressedTexImage2D:ie,compressedTexImage3D:ce,texImage2D:T,texImage3D:nt,pixelStorei:Tt,getParameter:Nt,updateUBOMapping:pt,uniformBlockBinding:St,texStorage2D:Yt,texStorage3D:U,texSubImage2D:Lt,texSubImage3D:wt,compressedTexSubImage2D:me,compressedTexSubImage3D:Ut,scissor:It,viewport:Ht,reset:Ft}}function mC(o,e,i,s,u,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ge,S=new WeakMap,_=new Set;let v;const E=new WeakMap,R=new Set,N=new FinalizationRegistry(U=>R.delete(U));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(U,T){return x?new OffscreenCanvas(U,T):zc("canvas")}function D(U,T,nt){let Nt=1;const Tt=Yt(U);if((Tt.width>nt||Tt.height>nt)&&(Nt=nt/Math.max(Tt.width,Tt.height)),Nt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const It=Math.floor(Nt*Tt.width),Ht=Math.floor(Nt*Tt.height);v===void 0&&(v=M(It,Ht));const pt=T?M(It,Ht):v;return pt.width=It,pt.height=Ht,pt.getContext("2d").drawImage(U,0,0,It,Ht),_e("WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+It+"x"+Ht+")."),pt}else return"data"in U&&_e("WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),U;return U}function z(U){return U.generateMipmaps}function L(U){o.generateMipmap(U)}function O(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function I(U,T,nt,Nt,Tt,It=!1){if(U!==null){if(o[U]!==void 0)return o[U];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ht;Nt&&(Ht=e.get("EXT_texture_norm16"),Ht||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=T;if(T===o.RED&&(nt===o.FLOAT&&(pt=o.R32F),nt===o.HALF_FLOAT&&(pt=o.R16F),nt===o.UNSIGNED_BYTE&&(pt=o.R8),nt===o.UNSIGNED_SHORT&&Ht&&(pt=Ht.R16_EXT),nt===o.SHORT&&Ht&&(pt=Ht.R16_SNORM_EXT)),T===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.R8UI),nt===o.UNSIGNED_SHORT&&(pt=o.R16UI),nt===o.UNSIGNED_INT&&(pt=o.R32UI),nt===o.BYTE&&(pt=o.R8I),nt===o.SHORT&&(pt=o.R16I),nt===o.INT&&(pt=o.R32I)),T===o.RG&&(nt===o.FLOAT&&(pt=o.RG32F),nt===o.HALF_FLOAT&&(pt=o.RG16F),nt===o.UNSIGNED_BYTE&&(pt=o.RG8),nt===o.UNSIGNED_SHORT&&Ht&&(pt=Ht.RG16_EXT),nt===o.SHORT&&Ht&&(pt=Ht.RG16_SNORM_EXT)),T===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(pt=o.RG16UI),nt===o.UNSIGNED_INT&&(pt=o.RG32UI),nt===o.BYTE&&(pt=o.RG8I),nt===o.SHORT&&(pt=o.RG16I),nt===o.INT&&(pt=o.RG32I)),T===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),nt===o.UNSIGNED_INT&&(pt=o.RGB32UI),nt===o.BYTE&&(pt=o.RGB8I),nt===o.SHORT&&(pt=o.RGB16I),nt===o.INT&&(pt=o.RGB32I)),T===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(pt=o.RGBA32UI),nt===o.BYTE&&(pt=o.RGBA8I),nt===o.SHORT&&(pt=o.RGBA16I),nt===o.INT&&(pt=o.RGBA32I)),T===o.RGB&&(nt===o.UNSIGNED_SHORT&&Ht&&(pt=Ht.RGB16_EXT),nt===o.SHORT&&Ht&&(pt=Ht.RGB16_SNORM_EXT),nt===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),nt===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),T===o.RGBA){const St=It?Ic:Pe.getTransfer(Tt);nt===o.FLOAT&&(pt=o.RGBA32F),nt===o.HALF_FLOAT&&(pt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(pt=St===je?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT&&Ht&&(pt=Ht.RGBA16_EXT),nt===o.SHORT&&Ht&&(pt=Ht.RGBA16_SNORM_EXT),nt===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function y(U,T){let nt;return U?T===null||T===pa||T===go?nt=o.DEPTH24_STENCIL8:T===ca?nt=o.DEPTH32F_STENCIL8:T===wl&&(nt=o.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===pa||T===go?nt=o.DEPTH_COMPONENT24:T===ca?nt=o.DEPTH_COMPONENT32F:T===wl&&(nt=o.DEPTH_COMPONENT16),nt}function w(U,T){return z(U)===!0||U.isFramebufferTexture&&U.minFilter!==Bn&&U.minFilter!==ri?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function $(U){const T=new WeakRef(U);s.get(U).__ref=T,R.add(T),N.register(U,T,T)}function H(U){const T=s.get(U).__ref;T!==void 0&&(R.delete(T),N.unregister(T))}function q(U){ft(U.target)}function J(U){X(U.target)}function ft(U){U.removeEventListener("dispose",q),H(U),Y(U),U.isVideoTexture&&S.delete(U),U.isHTMLTexture&&_.delete(U)}function X(U){U.removeEventListener("dispose",J),H(U),ut(U)}function st(){for(const U of R){const T=U.deref();T!==void 0&&(T.isRenderTarget===!0?X(T):ft(T))}R.clear(),_.clear()}function Y(U){const T=s.get(U);if(T.__webglInit===void 0)return;const nt=U.source,Nt=E.get(nt);if(Nt){const Tt=Nt[T.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&k(U),Object.keys(Nt).length===0&&E.delete(nt)}s.remove(U)}function k(U){const T=s.get(U);o.deleteTexture(T.__webglTexture);const nt=U.source,Nt=E.get(nt);delete Nt[T.__cacheKey],d.memory.textures--}function ut(U){const T=s.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();const nt=U.depthTexture;if(nt&&nt.renderTarget===U&&ft(nt),U.isWebGLCubeRenderTarget)for(let Tt=0;Tt<6;Tt++){if(Array.isArray(T.__webglFramebuffer[Tt]))for(let It=0;It<T.__webglFramebuffer[Tt].length;It++)o.deleteFramebuffer(T.__webglFramebuffer[Tt][It]);else o.deleteFramebuffer(T.__webglFramebuffer[Tt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[Tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let Tt=0;Tt<T.__webglFramebuffer.length;Tt++)o.deleteFramebuffer(T.__webglFramebuffer[Tt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Tt=0;Tt<T.__webglColorRenderbuffer.length;Tt++)T.__webglColorRenderbuffer[Tt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[Tt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Nt=U.textures;for(let Tt=0,It=Nt.length;Tt<It;Tt++){const Ht=s.get(Nt[Tt]);Ht.__webglTexture&&(o.deleteTexture(Ht.__webglTexture),d.memory.textures--),s.remove(Nt[Tt])}s.remove(U)}let tt=0;function ct(){tt=0}function At(){return tt}function Wt(U){tt=U}function se(){const U=tt;return U>=u.maxTextures&&_e("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+u.maxTextures),tt+=1,U}function C(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function j(U,T){const nt=s.get(U);if(U.isVideoTexture&&me(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&nt.__version!==U.version){const Nt=U.image;if(Nt===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(Nt.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(nt,U,T);return}}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+T)}function yt(U,T){const nt=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){Be(nt,U,T);return}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+T)}function ot(U,T){const nt=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){Be(nt,U,T);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+T)}function mt(U,T){const nt=s.get(U);if(U.version>0&&nt.__version!==U.version){Le(nt,U,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+T)}const Rt={[op]:o.REPEAT,[Fa]:o.CLAMP_TO_EDGE,[lp]:o.MIRRORED_REPEAT},Qt={[Bn]:o.NEAREST,[PE]:o.NEAREST_MIPMAP_NEAREST,[ec]:o.NEAREST_MIPMAP_LINEAR,[ri]:o.LINEAR,[bh]:o.LINEAR_MIPMAP_NEAREST,[Tr]:o.LINEAR_MIPMAP_LINEAR},bt={[BE]:o.NEVER,[qS]:o.ALWAYS,[HE]:o.LESS,[XS]:o.LEQUAL,[GE]:o.EQUAL,[WS]:o.GEQUAL,[VE]:o.GREATER,[kE]:o.NOTEQUAL};function Vt(U,T){if(T.type===ca&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ri||T.magFilter===bh||T.magFilter===ec||T.magFilter===Tr||T.minFilter===ri||T.minFilter===bh||T.minFilter===ec||T.minFilter===Tr)&&_e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,Rt[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,Rt[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,Rt[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,Qt[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,Qt[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,bt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Bn||T.minFilter!==ec&&T.minFilter!==Tr||T.type===ca&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function xe(U,T){let nt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",q),$(T));const Nt=T.source;let Tt=E.get(Nt);Tt===void 0&&(Tt={},E.set(Nt,Tt));const It=C(T);if(It!==U.__cacheKey){Tt[It]===void 0&&(Tt[It]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,nt=!0),Tt[It].usedTimes++;const Ht=Tt[U.__cacheKey];Ht!==void 0&&(Tt[U.__cacheKey].usedTimes--,Ht.usedTimes===0&&k(T)),U.__cacheKey=It,U.__webglTexture=Tt[It].texture}return nt}function ve(U,T,nt){return Math.floor(Math.floor(U/nt)/T)}function $e(U,T,nt,Nt){const It=U.updateRanges;if(It.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,nt,Nt,T.data);else{It.sort((B,vt)=>B.start-vt.start);let Ht=0;for(let B=1;B<It.length;B++){const vt=It[Ht],gt=It[B],zt=vt.start+vt.count,Dt=ve(gt.start,T.width,4),Bt=ve(vt.start,T.width,4);gt.start<=zt+1&&Dt===Bt&&ve(gt.start+gt.count-1,T.width,4)===Dt?vt.count=Math.max(vt.count,gt.start+gt.count-vt.start):(++Ht,It[Ht]=gt)}It.length=Ht+1;const pt=i.getParameter(o.UNPACK_ROW_LENGTH),St=i.getParameter(o.UNPACK_SKIP_PIXELS),Ft=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let B=0,vt=It.length;B<vt;B++){const gt=It[B],zt=Math.floor(gt.start/4),Dt=Math.ceil(gt.count/4),Bt=zt%T.width,re=Math.floor(zt/T.width),le=Dt,Ct=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(o.UNPACK_SKIP_ROWS,re),i.texSubImage2D(o.TEXTURE_2D,0,Bt,re,le,Ct,nt,Nt,T.data)}U.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,pt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,St),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ft)}}function Be(U,T,nt){let Nt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Nt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Nt=o.TEXTURE_3D);const Tt=xe(U,T),It=T.source;i.bindTexture(Nt,U.__webglTexture,o.TEXTURE0+nt);const Ht=s.get(It);if(It.version!==Ht.__version||Tt===!0){if(i.activeTexture(o.TEXTURE0+nt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Ct=Pe.getPrimaries(Pe.workingColorSpace),Jt=T.colorSpace===Er?null:Pe.getPrimaries(T.colorSpace),ye=T.colorSpace===Er||Ct===Jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let St=D(T.image,!1,u.maxTextureSize);St=Ut(T,St);const Ft=f.convert(T.format,T.colorSpace),B=f.convert(T.type);let vt=I(T.internalFormat,Ft,B,T.normalized,T.colorSpace,T.isVideoTexture);Vt(Nt,T);let gt;const zt=T.mipmaps,Dt=T.isVideoTexture!==!0,Bt=Ht.__version===void 0||Tt===!0,re=It.dataReady,le=w(T,St);if(T.isDepthTexture)vt=y(T.format===br,T.type),Bt&&(Dt?i.texStorage2D(o.TEXTURE_2D,1,vt,St.width,St.height):i.texImage2D(o.TEXTURE_2D,0,vt,St.width,St.height,0,Ft,B,null));else if(T.isDataTexture)if(zt.length>0){Dt&&Bt&&i.texStorage2D(o.TEXTURE_2D,le,vt,zt[0].width,zt[0].height);for(let Ct=0,Jt=zt.length;Ct<Jt;Ct++)gt=zt[Ct],Dt?re&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,gt.width,gt.height,Ft,B,gt.data):i.texImage2D(o.TEXTURE_2D,Ct,vt,gt.width,gt.height,0,Ft,B,gt.data);T.generateMipmaps=!1}else Dt?(Bt&&i.texStorage2D(o.TEXTURE_2D,le,vt,St.width,St.height),re&&$e(T,St,Ft,B)):i.texImage2D(o.TEXTURE_2D,0,vt,St.width,St.height,0,Ft,B,St.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Dt&&Bt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,le,vt,zt[0].width,zt[0].height,St.depth);for(let Ct=0,Jt=zt.length;Ct<Jt;Ct++)if(gt=zt[Ct],T.format!==fa)if(Ft!==null)if(Dt){if(re)if(T.layerUpdates.size>0){const ye=eS(gt.width,gt.height,T.format,T.type);for(const qt of T.layerUpdates){const Ve=gt.data.subarray(qt*ye/gt.data.BYTES_PER_ELEMENT,(qt+1)*ye/gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,qt,gt.width,gt.height,1,Ft,Ve)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,gt.width,gt.height,St.depth,Ft,gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ct,vt,gt.width,gt.height,St.depth,0,gt.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?re&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,gt.width,gt.height,St.depth,Ft,B,gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ct,vt,gt.width,gt.height,St.depth,0,Ft,B,gt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Dt&&Bt&&i.texStorage2D(o.TEXTURE_2D,le,vt,zt[0].width,zt[0].height);for(let Ct=0,Jt=zt.length;Ct<Jt;Ct++)gt=zt[Ct],T.format!==fa?Ft!==null?Dt?re&&i.compressedTexSubImage2D(o.TEXTURE_2D,Ct,0,0,gt.width,gt.height,Ft,gt.data):i.compressedTexImage2D(o.TEXTURE_2D,Ct,vt,gt.width,gt.height,0,gt.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?re&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,gt.width,gt.height,Ft,B,gt.data):i.texImage2D(o.TEXTURE_2D,Ct,vt,gt.width,gt.height,0,Ft,B,gt.data)}else if(T.isDataArrayTexture)if(Dt){if(Bt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,le,vt,St.width,St.height,St.depth),re)if(T.layerUpdates.size>0){const Ct=eS(St.width,St.height,T.format,T.type);for(const Jt of T.layerUpdates){const ye=St.data.subarray(Jt*Ct/St.data.BYTES_PER_ELEMENT,(Jt+1)*Ct/St.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Jt,St.width,St.height,1,Ft,B,ye)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ft,B,St.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,vt,St.width,St.height,St.depth,0,Ft,B,St.data);else if(T.isData3DTexture)Dt?(Bt&&i.texStorage3D(o.TEXTURE_3D,le,vt,St.width,St.height,St.depth),re&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ft,B,St.data)):i.texImage3D(o.TEXTURE_3D,0,vt,St.width,St.height,St.depth,0,Ft,B,St.data);else if(T.isFramebufferTexture){if(Bt)if(Dt)i.texStorage2D(o.TEXTURE_2D,le,vt,St.width,St.height);else{let Ct=St.width,Jt=St.height;for(let ye=0;ye<le;ye++)i.texImage2D(o.TEXTURE_2D,ye,vt,Ct,Jt,0,Ft,B,null),Ct>>=1,Jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const Ct=o.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),St.parentNode!==Ct){Ct.appendChild(St),_.add(T),Ct.onpaint=Jt=>{const ye=Jt.changedElements;for(const qt of _)ye.includes(qt.image)&&(qt.needsUpdate=!0)},Ct.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,St);else{const ye=o.RGBA,qt=o.RGBA,Ve=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ye,qt,Ve,St)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Dt&&Bt){const Ct=Yt(zt[0]);i.texStorage2D(o.TEXTURE_2D,le,vt,Ct.width,Ct.height)}for(let Ct=0,Jt=zt.length;Ct<Jt;Ct++)gt=zt[Ct],Dt?re&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,Ft,B,gt):i.texImage2D(o.TEXTURE_2D,Ct,vt,Ft,B,gt);T.generateMipmaps=!1}else if(Dt){if(Bt){const Ct=Yt(St);i.texStorage2D(o.TEXTURE_2D,le,vt,Ct.width,Ct.height)}re&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ft,B,St)}else i.texImage2D(o.TEXTURE_2D,0,vt,Ft,B,St);z(T)&&T.mipmapsAutoUpdate===!0&&L(Nt),Ht.__version=It.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Le(U,T,nt){if(T.image.length!==6)return;const Nt=xe(U,T),Tt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+nt);const It=s.get(Tt);if(Tt.version!==It.__version||Nt===!0){i.activeTexture(o.TEXTURE0+nt);const Ht=Pe.getPrimaries(Pe.workingColorSpace),pt=T.colorSpace===Er?null:Pe.getPrimaries(T.colorSpace),St=T.colorSpace===Er||Ht===pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Ft=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let qt=0;qt<6;qt++)!Ft&&!B?vt[qt]=D(T.image[qt],!0,u.maxCubemapSize):vt[qt]=B?T.image[qt].image:T.image[qt],vt[qt]=Ut(T,vt[qt]);const gt=vt[0],zt=f.convert(T.format,T.colorSpace),Dt=f.convert(T.type);let Bt=I(T.internalFormat,zt,Dt,T.normalized,T.colorSpace);const re=T.isVideoTexture!==!0,le=It.__version===void 0||Nt===!0,Ct=Tt.dataReady;let Jt=w(T,gt);Vt(o.TEXTURE_CUBE_MAP,T);let ye;if(T.isDepthTexture){if(Bt=y(T.format===br,T.type),le)if(re)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Bt,gt.width,gt.height);else for(let qt=0;qt<6;qt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Bt,gt.width,gt.height,0,zt,Dt,null)}else if(Ft){re&&le&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Jt,Bt,gt.width,gt.height);for(let qt=0;qt<6;qt++){ye=vt[qt].mipmaps;for(let Ve=0;Ve<ye.length;Ve++){const on=ye[Ve];T.format!==fa?zt!==null?re?Ct&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Ve,0,0,on.width,on.height,zt,on.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Ve,Bt,on.width,on.height,0,on.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Ve,0,0,on.width,on.height,zt,Dt,on.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Ve,Bt,on.width,on.height,0,zt,Dt,on.data)}}}else{if(ye=T.mipmaps,re&&le){ye.length>0&&Jt++;const qt=Yt(vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Jt,Bt,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(B){re?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,vt[qt].width,vt[qt].height,zt,Dt,vt[qt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Bt,vt[qt].width,vt[qt].height,0,zt,Dt,vt[qt].data);for(let Ve=0;Ve<ye.length;Ve++){const ui=ye[Ve].image[qt].image;re?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Ve+1,0,0,ui.width,ui.height,zt,Dt,ui.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Ve+1,Bt,ui.width,ui.height,0,zt,Dt,ui.data)}}else{re?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,zt,Dt,vt[qt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Bt,zt,Dt,vt[qt]);for(let Ve=0;Ve<ye.length;Ve++){const on=ye[Ve];re?Ct&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Ve+1,0,0,zt,Dt,on.image[qt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Ve+1,Bt,zt,Dt,on.image[qt])}}}z(T)&&T.mipmapsAutoUpdate===!0&&L(o.TEXTURE_CUBE_MAP),It.__version=Tt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ue(U,T,nt,Nt,Tt,It){const Ht=f.convert(nt.format,nt.colorSpace),pt=f.convert(nt.type),St=I(nt.internalFormat,Ht,pt,nt.normalized,nt.colorSpace),Ft=s.get(T),B=s.get(nt);if(B.__renderTarget=T,!Ft.__hasExternalTextures){const vt=Math.max(1,T.width>>It),gt=Math.max(1,T.height>>It);Tt===o.TEXTURE_3D||Tt===o.TEXTURE_2D_ARRAY?i.texImage3D(Tt,It,St,vt,gt,T.depth,0,Ht,pt,null):i.texImage2D(Tt,It,St,vt,gt,0,Ht,pt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),wt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Nt,Tt,B.__webglTexture,0,Lt(T)):(Tt===o.TEXTURE_2D||Tt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Nt,Tt,B.__webglTexture,It),i.bindFramebuffer(o.FRAMEBUFFER,null)}function sn(U,T,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const Nt=T.depthTexture,Tt=Nt&&Nt.isDepthTexture?Nt.type:null,It=y(T.stencilBuffer,Tt),Ht=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;wt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt(T),It,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt(T),It,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,It,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ht,o.RENDERBUFFER,U)}else{const Nt=T.textures;for(let Tt=0;Tt<Nt.length;Tt++){const It=Nt[Tt],Ht=f.convert(It.format,It.colorSpace),pt=f.convert(It.type),St=I(It.internalFormat,Ht,pt,It.normalized,It.colorSpace);wt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt(T),St,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt(T),St,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,St,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function _t(U,T,nt){const Nt=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Tt=s.get(T.depthTexture);Tt.__renderTarget=T;const It=Nt?T.depthTexture.image[0]:T.depthTexture.image;(!Tt.__webglTexture||It.width!==T.width||It.height!==T.height)&&(It.width=T.width,It.height=T.height,T.depthTexture.needsUpdate=!0),Nt?mt(T.depthTexture,0):j(T.depthTexture,0);const Ht=Tt.__webglTexture,pt=Lt(T),St=Nt?o.TEXTURE_CUBE_MAP_POSITIVE_X+nt:o.TEXTURE_2D,Ft=T.depthTexture.format===br?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ar)wt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ft,St,Ht,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,Ft,St,Ht,0);else if(T.depthTexture.format===br)wt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ft,St,Ht,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,Ft,St,Ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(U){const T=s.get(U),nt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const Nt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Nt){const Tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Nt.removeEventListener("dispose",Tt)};Nt.addEventListener("dispose",Tt),T.__depthDisposeCallback=Tt}T.__boundDepthTexture=Nt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if(nt)for(let Nt=0;Nt<6;Nt++)_t(T.__webglFramebuffer[Nt],U,Nt);else U.texture.mipmaps.length>0?_t(T.__webglFramebuffer[0],U,0):_t(T.__webglFramebuffer,U,0);else if(nt){T.__webglDepthbuffer=[];for(let Nt=0;Nt<6;Nt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[Nt]),T.__webglDepthbuffer[Nt]===void 0)T.__webglDepthbuffer[Nt]=o.createRenderbuffer(),sn(T.__webglDepthbuffer[Nt],U,!1);else{const Tt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer[Nt];o.bindRenderbuffer(o.RENDERBUFFER,It),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,It)}}else if(U.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),sn(T.__webglDepthbuffer,U,!1);else{const Tt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,It),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,It)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Kt(U,T,nt){const Nt=s.get(U);T!==void 0&&ue(Nt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&xt(U)}function te(U){const T=U.texture,nt=s.get(U),Nt=s.get(T);U.addEventListener("dispose",J),$(U);const Tt=U.textures,It=U.isWebGLCubeRenderTarget===!0,Ht=Tt.length>1;if(Ht||(Nt.__webglTexture===void 0&&(Nt.__webglTexture=o.createTexture()),Nt.__version=T.version,d.memory.textures++),It){nt.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(T.mipmaps.length>0){nt.__webglFramebuffer[pt]=[];for(let St=0;St<T.mipmaps.length;St++)nt.__webglFramebuffer[pt][St]=o.createFramebuffer()}else nt.__webglFramebuffer[pt]=o.createFramebuffer()}else{if(T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let pt=0;pt<T.mipmaps.length;pt++)nt.__webglFramebuffer[pt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(Ht)for(let pt=0,St=Tt.length;pt<St;pt++){const Ft=s.get(Tt[pt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=o.createTexture(),d.memory.textures++)}if(U.samples>0&&wt(U)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let pt=0;pt<Tt.length;pt++){const St=Tt[pt];nt.__webglColorRenderbuffer[pt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[pt]);const Ft=f.convert(St.format,St.colorSpace),B=f.convert(St.type),vt=I(St.internalFormat,Ft,B,St.normalized,St.colorSpace,U.isXRRenderTarget===!0),gt=Lt(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,gt,vt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+pt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[pt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),sn(nt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(It){i.bindTexture(o.TEXTURE_CUBE_MAP,Nt.__webglTexture),Vt(o.TEXTURE_CUBE_MAP,T);for(let pt=0;pt<6;pt++)if(T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)ue(nt.__webglFramebuffer[pt][St],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pt,St);else ue(nt.__webglFramebuffer[pt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);z(T)?L(o.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Ht){for(let pt=0,St=Tt.length;pt<St;pt++){const Ft=Tt[pt],B=s.get(Ft);let vt=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(vt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(vt,B.__webglTexture),Vt(vt,Ft),ue(nt.__webglFramebuffer,U,Ft,o.COLOR_ATTACHMENT0+pt,vt,0),z(Ft)&&L(vt)}i.unbindTexture()}else{let pt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(pt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(pt,Nt.__webglTexture),Vt(pt,T),T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)ue(nt.__webglFramebuffer[St],U,T,o.COLOR_ATTACHMENT0,pt,St);else ue(nt.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,pt,0);z(T)?L(pt):T.mipmaps.length>0&&o.texParameteri(pt,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}U.depthBuffer&&xt(U)}function P(U){const T=U.textures;for(let nt=0,Nt=T.length;nt<Nt;nt++){const Tt=T[nt];if(z(Tt)&&Tt.mipmapsAutoUpdate===!0){const It=O(U),Ht=s.get(Tt).__webglTexture;i.bindTexture(It,Ht),L(It),i.unbindTexture()}}}const ie=[];function ce(U){if(U.samples>0){if(wt(U)===!1){const T=U.textures,nt=U.width,Nt=U.height;let Tt=o.COLOR_BUFFER_BIT;const It=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ht=s.get(U),pt=T.length>1;if(pt)for(let Ft=0;Ft<T.length;Ft++)i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Ft=0;Ft<T.length;Ft++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Tt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Tt|=o.STENCIL_BUFFER_BIT)),pt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ht.__webglColorRenderbuffer[Ft]);const B=s.get(T[Ft]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,B,0)}o.blitFramebuffer(0,0,nt,Nt,0,0,nt,Nt,Tt,o.NEAREST),g===!0&&(ie.length=0,ie.push(o.COLOR_ATTACHMENT0+Ft),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ie.push(It),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ie))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),pt)for(let Ft=0;Ft<T.length;Ft++){i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,Ht.__webglColorRenderbuffer[Ft]);const B=s.get(T[Ft]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,B,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&g){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Lt(U){return Math.min(u.maxSamples,U.samples)}function wt(U){const T=s.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function me(U){const T=d.render.frame;S.get(U)!==T&&(S.set(U,T),U.update())}function Ut(U,T){const nt=U.colorSpace,Nt=U.format,Tt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||nt!==Pc&&nt!==Er&&(Pe.getTransfer(nt)===je?(Nt!==fa||Tt!==Oi)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",nt)),T}function Yt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=se,this.resetTextureUnits=ct,this.getTextureUnits=At,this.setTextureUnits=Wt,this.setTexture2D=j,this.setTexture2DArray=yt,this.setTexture3D=ot,this.setTextureCube=mt,this.rebindTextures=Kt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=wt,this.dispose=st}function gC(o,e){function i(s,u=Er){let f;const d=Pe.getTransfer(u);if(s===Oi)return o.UNSIGNED_BYTE;if(s===Kp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Qp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===BS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===HS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===FS)return o.BYTE;if(s===zS)return o.SHORT;if(s===wl)return o.UNSIGNED_SHORT;if(s===Zp)return o.INT;if(s===pa)return o.UNSIGNED_INT;if(s===ca)return o.FLOAT;if(s===ma)return o.HALF_FLOAT;if(s===GS)return o.ALPHA;if(s===VS)return o.RGB;if(s===fa)return o.RGBA;if(s===Ar)return o.DEPTH_COMPONENT;if(s===br)return o.DEPTH_STENCIL;if(s===kS)return o.RED;if(s===jp)return o.RED_INTEGER;if(s===is)return o.RG;if(s===Jp)return o.RG_INTEGER;if(s===$p)return o.RGBA_INTEGER;if(s===Rc||s===Cc||s===wc||s===Nc)if(d===je)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Rc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Cc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===wc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Rc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Cc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===wc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Nc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===up||s===cp||s===fp||s===dp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===up)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===cp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===fp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===dp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===hp||s===pp||s===mp||s===gp||s===_p||s===Lc||s===vp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===hp||s===pp)return d===je?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===mp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===gp)return f.COMPRESSED_R11_EAC;if(s===_p)return f.COMPRESSED_SIGNED_R11_EAC;if(s===Lc)return f.COMPRESSED_RG11_EAC;if(s===vp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Sp||s===xp||s===yp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Np||s===Dp||s===Up)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Sp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===xp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===yp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Mp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Ep)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Tp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===bp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ap)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Rp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Cp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===wp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Np)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Dp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Up)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Lp||s===Op||s===Pp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Lp)return d===je?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Op)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Pp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ip||s===Fp||s===Oc||s===zp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Ip)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Fp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Oc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===zp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===go?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const _C=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vC=`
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

}`;class SC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new nx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new rs({vertexShader:_C,fragmentShader:vC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Rr(new Ll(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xC extends ss{constructor(e,i){super();const s=this;let u=null,f=1,d=null,h="local-floor",g=1,m=null,S=null,_=null,v=null,E=null,R=null;const N=typeof XRWebGLBinding<"u",x=new SC,M={},D=i.getContextAttributes();let z=null,L=null;const O=[],I=[],y=new Ge;let w=null,$=null;const H=new qi;H.viewport=new pn;const q=new qi;q.viewport=new pn;const J=[H,q],ft=new DT;let X=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let j=O[C];return j===void 0&&(j=new Oh,O[C]=j),j.getTargetRaySpace()},this.getControllerGrip=function(C){let j=O[C];return j===void 0&&(j=new Oh,O[C]=j),j.getGripSpace()},this.getHand=function(C){let j=O[C];return j===void 0&&(j=new Oh,O[C]=j),j.getHandSpace()};function Y(C){const j=I.indexOf(C.inputSource);if(j===-1)return;const yt=O[j];yt!==void 0&&(yt.update(C.inputSource,C.frame,m||d),yt.dispatchEvent({type:C.type,data:C.inputSource}))}function k(){u.removeEventListener("select",Y),u.removeEventListener("selectstart",Y),u.removeEventListener("selectend",Y),u.removeEventListener("squeeze",Y),u.removeEventListener("squeezestart",Y),u.removeEventListener("squeezeend",Y),u.removeEventListener("end",k),u.removeEventListener("inputsourceschange",ut);for(let C=0;C<O.length;C++){const j=I[C];j!==null&&(I[C]=null,O[C].disconnect(j))}X=null,st=null,x.reset();for(const C in M)delete M[C];if(e.setRenderTarget(z),E=null,v=null,_=null,u=null,L=null,se.stop(),s.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),$!==null){const C=$.camera;C.fov=$.fov,C.zoom=$.zoom,C.updateProjectionMatrix(),$=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){f=C,s.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){h=C,s.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(C){m=C},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return _===null&&N&&(_=new XRWebGLBinding(u,i)),_},this.getFrame=function(){return R},this.getSession=function(){return u},this.setSession=async function(C){if(u=C,u!==null){if(z=e.getRenderTarget(),u.addEventListener("select",Y),u.addEventListener("selectstart",Y),u.addEventListener("selectend",Y),u.addEventListener("squeeze",Y),u.addEventListener("squeezestart",Y),u.addEventListener("squeezeend",Y),u.addEventListener("end",k),u.addEventListener("inputsourceschange",ut),D.xrCompatible!==!0&&await i.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,ot=null,mt=null;D.depth&&(mt=D.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,yt=D.stencil?br:Ar,ot=D.stencil?go:pa);const Rt={colorFormat:i.RGBA8,depthFormat:mt,scaleFactor:f};_=this.getBinding(),v=_.createProjectionLayer(Rt),u.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new ha(v.textureWidth,v.textureHeight,{format:fa,type:Oi,depthTexture:new _o(v.textureWidth,v.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const yt={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(u,i,yt),u.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new ha(E.framebufferWidth,E.framebufferHeight,{format:fa,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(g),m=null,d=await u.requestReferenceSpace(h),se.setContext(u),se.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ut(C){for(let j=0;j<C.removed.length;j++){const yt=C.removed[j],ot=I.indexOf(yt);ot>=0&&(I[ot]=null,O[ot].disconnect(yt))}for(let j=0;j<C.added.length;j++){const yt=C.added[j];let ot=I.indexOf(yt);if(ot===-1){for(let Rt=0;Rt<O.length;Rt++)if(Rt>=I.length){I.push(yt),ot=Rt;break}else if(I[Rt]===null){I[Rt]=yt,ot=Rt;break}if(ot===-1)break}const mt=O[ot];mt&&mt.connect(yt)}}function tt(C,j){j===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(j.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(u===null)return;let j=C.near,yt=C.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),ft.near=q.near=H.near=j,ft.far=q.far=H.far=yt,(X!==ft.near||st!==ft.far)&&(u.updateRenderState({depthNear:ft.near,depthFar:ft.far}),X=ft.near,st=ft.far),ft.layers.mask=C.layers.mask|6,H.layers.mask=ft.layers.mask&-5,q.layers.mask=ft.layers.mask&-3;const ot=C.parent,mt=ft.cameras;tt(ft,ot);for(let Rt=0;Rt<mt.length;Rt++)tt(mt[Rt],ot);ft.projectionMatrix.copy(H.projectionMatrix),ft.projectionMatrixInverse.copy(H.projectionMatrixInverse),$===null&&C.isPerspectiveCamera&&($={camera:C,fov:C.fov,zoom:C.zoom}),ct(C,ft,ot)};function ct(C,j,yt){yt===null?C.matrix.copy(j.matrixWorld):(C.matrix.copy(yt.matrixWorld),C.matrix.invert(),C.matrix.multiply(j.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(j.projectionMatrix),C.projectionMatrixInverse.copy(j.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Bp*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return ft},this.getFoveation=function(){if(!(v===null&&E===null))return g},this.setFoveation=function(C){g=C,v!==null&&(v.fixedFoveation=C),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=C)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ft)},this.getCameraTexture=function(C){return M[C]};let At=null;function Wt(C,j){if(S=j.getViewerPose(m||d),R=j,S!==null){const yt=S.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let ot=!1;yt.length!==ft.cameras.length&&(ft.cameras.length=0,ot=!0);for(let bt=0;bt<yt.length;bt++){const Vt=yt[bt];let xe=null;if(E!==null)xe=E.getViewport(Vt);else{const $e=_.getViewSubImage(v,Vt);xe=$e.viewport,bt===0&&(e.setRenderTargetTextures(L,$e.colorTexture,$e.depthStencilTexture),e.setRenderTarget(L))}let ve=J[bt];ve===void 0&&(ve=new qi,ve.layers.enable(bt),ve.viewport=new pn,J[bt]=ve),ve.matrix.fromArray(Vt.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Vt.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(xe.x,xe.y,xe.width,xe.height),bt===0&&(ft.matrix.copy(ve.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale)),ot===!0&&ft.cameras.push(ve)}const mt=u.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&N){_=s.getBinding();const bt=_.getDepthInformation(yt[0]);bt&&bt.isValid&&bt.texture&&x.init(bt,u.renderState)}if(mt&&mt.includes("camera-access")&&N){e.state.unbindTexture(),_=s.getBinding();for(let bt=0;bt<yt.length;bt++){const Vt=yt[bt].camera;if(Vt){let xe=M[Vt];xe||(xe=new nx,M[Vt]=xe);const ve=_.getCameraImage(Vt);xe.sourceTexture=ve}}}}for(let yt=0;yt<O.length;yt++){const ot=I[yt],mt=O[yt];ot!==null&&mt!==void 0&&mt.update(ot,j,m||d)}At&&At(C,j),j.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:j}),R=null}const se=new rx;se.setAnimationLoop(Wt),this.setAnimationLoop=function(C){At=C},this.dispose=function(){}}}const yC=new mn,mx=new Se;mx.set(-1,0,0,0,1,0,0,0,1);function MC(o,e){function i(x,M){x.matrixAutoUpdate===!0&&x.updateMatrix(),M.value.copy(x.matrix)}function s(x,M){M.color.getRGB(x.fogColor.value,ix(o)),M.isFog?(x.fogNear.value=M.near,x.fogFar.value=M.far):M.isFogExp2&&(x.fogDensity.value=M.density)}function u(x,M,D,z,L){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?f(x,M):M.isMeshLambertMaterial?(f(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(f(x,M),_(x,M)):M.isMeshPhongMaterial?(f(x,M),S(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(f(x,M),v(x,M),M.isMeshPhysicalMaterial&&E(x,M,L)):M.isMeshMatcapMaterial?(f(x,M),R(x,M)):M.isMeshDepthMaterial?f(x,M):M.isMeshDistanceMaterial?(f(x,M),N(x,M)):M.isMeshNormalMaterial?f(x,M):M.isLineBasicMaterial?(d(x,M),M.isLineDashedMaterial&&h(x,M)):M.isPointsMaterial?g(x,M,D,z):M.isSpriteMaterial?m(x,M):M.isShadowMaterial?(x.color.value.copy(M.color),x.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function f(x,M){x.opacity.value=M.opacity,M.color&&x.diffuse.value.copy(M.color),M.emissive&&x.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.bumpMap&&(x.bumpMap.value=M.bumpMap,i(M.bumpMap,x.bumpMapTransform),x.bumpScale.value=M.bumpScale,M.side===si&&(x.bumpScale.value*=-1)),M.normalMap&&(x.normalMap.value=M.normalMap,i(M.normalMap,x.normalMapTransform),x.normalScale.value.copy(M.normalScale),M.side===si&&x.normalScale.value.negate()),M.displacementMap&&(x.displacementMap.value=M.displacementMap,i(M.displacementMap,x.displacementMapTransform),x.displacementScale.value=M.displacementScale,x.displacementBias.value=M.displacementBias),M.emissiveMap&&(x.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,x.emissiveMapTransform)),M.specularMap&&(x.specularMap.value=M.specularMap,i(M.specularMap,x.specularMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest);const D=e.get(M),z=D.envMap,L=D.envMapRotation;z&&(x.envMap.value=z,x.envMapRotation.value.setFromMatrix4(yC.makeRotationFromEuler(L)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(mx),x.reflectivity.value=M.reflectivity,x.ior.value=M.ior,x.refractionRatio.value=M.refractionRatio),M.lightMap&&(x.lightMap.value=M.lightMap,x.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,x.lightMapTransform)),M.aoMap&&(x.aoMap.value=M.aoMap,x.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,x.aoMapTransform))}function d(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform))}function h(x,M){x.dashSize.value=M.dashSize,x.totalSize.value=M.dashSize+M.gapSize,x.scale.value=M.scale}function g(x,M,D,z){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.size.value=M.size*D,x.scale.value=z*.5,M.map&&(x.map.value=M.map,i(M.map,x.uvTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function m(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.rotation.value=M.rotation,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function S(x,M){x.specular.value.copy(M.specular),x.shininess.value=Math.max(M.shininess,1e-4)}function _(x,M){M.gradientMap&&(x.gradientMap.value=M.gradientMap)}function v(x,M){x.metalness.value=M.metalness,M.metalnessMap&&(x.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,x.metalnessMapTransform)),x.roughness.value=M.roughness,M.roughnessMap&&(x.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,x.roughnessMapTransform)),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)}function E(x,M,D){x.ior.value=M.ior,M.diffuseRoughness>0&&(x.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),M.sheen>0&&(x.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),x.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(x.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,x.sheenColorMapTransform)),M.sheenRoughnessMap&&(x.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,x.sheenRoughnessMapTransform))),M.clearcoat>0&&(x.clearcoat.value=M.clearcoat,x.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(x.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,x.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(x.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===si&&x.clearcoatNormalScale.value.negate())),M.dispersion>0&&(x.dispersion.value=M.dispersion),M.retroreflectivity>0&&(x.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(x.iridescence.value=M.iridescence,x.iridescenceIOR.value=M.iridescenceIOR,x.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(x.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,x.iridescenceMapTransform)),M.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),M.transmission>0&&(x.transmission.value=M.transmission,x.transmissionSamplerMap.value=D.texture,x.transmissionSamplerSize.value.set(D.width,D.height),M.transmissionMap&&(x.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,x.transmissionMapTransform)),x.thickness.value=M.thickness,M.thicknessMap&&(x.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=M.attenuationDistance,x.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(x.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(x.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=M.specularIntensity,x.specularColor.value.copy(M.specularColor),M.specularColorMap&&(x.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,x.specularColorMapTransform)),M.specularIntensityMap&&(x.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,x.specularIntensityMapTransform))}function R(x,M){M.matcap&&(x.matcap.value=M.matcap)}function N(x,M){const D=e.get(M).light;x.referencePosition.value.setFromMatrixPosition(D.matrixWorld),x.nearDistance.value=D.shadow.camera.near,x.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function EC(o,e,i,s){let u={},f={};function d(D,z){const L=z.program;s.uniformBlockBinding(D,L,u[D.id])}function h(D,z){let L=u[D.id];L===void 0&&(R(D),L=g(D),u[D.id]=L,D.addEventListener("dispose",x));const O=z.program;s.updateUBOMapping(D,O);const I=e.render.frame;f[D.id]!==I&&(m(D),f[D.id]=I)}function g(D){const z=o.createBuffer(),L=D.__size,O=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,z),o.bufferData(o.UNIFORM_BUFFER,L,O),o.bindBuffer(o.UNIFORM_BUFFER,null),z}function m(D){const z=u[D.id],L=D.uniforms,O=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let I=0,y=L.length;I<y;I++){const w=L[I];if(Array.isArray(w))for(let $=0,H=w.length;$<H;$++)S(w[$],I,$,O);else S(w,I,0,O)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(D,z,L,O){if(v(D,z,L,O)===!0){const I=D.__offset,y=D.value;if(Array.isArray(y)){let w=0;for(let $=0;$<y.length;$++){const H=y[$],q=N(H,!0);_(H,D.__data,w),w+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else _(y,D.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,I,D.__data)}}function _(D,z,L){typeof D=="number"||typeof D=="boolean"?z[L]=D:D.isMatrix3?(z[L]=D.elements[0],z[L+1]=D.elements[1],z[L+2]=D.elements[2],z[L+3]=0,z[L+4]=D.elements[3],z[L+5]=D.elements[4],z[L+6]=D.elements[5],z[L+7]=0,z[L+8]=D.elements[6],z[L+9]=D.elements[7],z[L+10]=D.elements[8],z[L+11]=0):ArrayBuffer.isView(D)?z.set(D.subarray(0,z.length-L),L):D.toArray(z,L)}function v(D,z,L,O){const I=D.value,y=z+"_"+L;if(Array.isArray(I)){O[y]===void 0&&(O[y]=[]);const w=O[y];let $=!1;for(let H=0;H<I.length;H++)E(I[H],w,H)===!0&&($=!0);return $}return E(I,O,y)}function E(D,z,L){if(z[L]===void 0)return typeof D=="number"||typeof D=="boolean"?z[L]=D:ArrayBuffer.isView(D)?z[L]=D.slice():z[L]=D.clone(),!0;{const O=z[L];if(typeof D=="number"||typeof D=="boolean"){if(O!==D)return z[L]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(O.equals(D)===!1)return O.copy(D),!0}}return!1}function R(D){const z=D.uniforms;let L=0;const O=16;for(let y=0,w=z.length;y<w;y++){const $=Array.isArray(z[y])?z[y]:[z[y]];for(let H=0,q=$.length;H<q;H++){const J=$[H],ft=Array.isArray(J.value)?J.value:[J.value],X=Array.isArray(z[y])||Array.isArray(J.value);let st=L;for(let k=0,ut=ft.length;k<ut;k++){const tt=ft[k],ct=N(tt,X),At=L%O,Wt=At%ct.boundary,se=At+Wt;L+=Wt,se!==0&&O-se<ct.storage&&(L+=O-se),k===0&&(st=L),L+=ct.storage}const Y=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new Y((L-st)/Float32Array.BYTES_PER_ELEMENT),J.__offset=st}}const I=L%O;return I>0&&(L+=O-I),D.__size=L,D.__cache={},this}function N(D,z){const L={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(L.boundary=4,L.storage=4):D.isVector2?(L.boundary=8,L.storage=8):D.isVector3||D.isColor?(L.boundary=16,L.storage=12):D.isVector4?(L.boundary=16,L.storage=16):D.isMatrix3?(L.boundary=16,L.storage=48):D.isMatrix4?(L.boundary=16,L.storage=64):D.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(L.boundary=16,L.storage=D.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",D),z===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function x(D){const z=D.target;z.removeEventListener("dispose",x),o.deleteBuffer(u[z.id]),delete u[z.id],delete f[z.id]}function M(){for(const D in u)o.deleteBuffer(u[D]);u={},f={}}return{bind:d,update:h,dispose:M}}const TC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let oa=null;function bC(){return oa===null&&(oa=new xT(TC,16,16,is,ma),oa.name="DFG_LUT",oa.minFilter=ri,oa.magFilter=ri,oa.wrapS=Fa,oa.wrapT=Fa,oa.generateMipmaps=!1,oa.needsUpdate=!0),oa}class AC{constructor(e={}){const{canvas:i=qE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:E=Oi}=e;this.isWebGLRenderer=!0;let R;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=s.getContextAttributes().alpha}else R=d;const N=E,x=new Set([$p,Jp,jp]),M=new Set([Oi,pa,wl,go,Kp,Qp]),D=new Uint32Array(4),z=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let O=null,I=null;const y=[],w=[];let $=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=za,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let q=!1,J=null,ft=null,X=null,st=null;this._outputColorSpace=ii;let Y=0,k=0,ut=null,tt=-1,ct=null;const At=new pn,Wt=new pn;let se=null;const C=new qe(0);let j=0,yt=i.width,ot=i.height,mt=1,Rt=null,Qt=null;const bt=new pn(0,0,yt,ot),Vt=new pn(0,0,yt,ot);let xe=!1;const ve=new Bc,$e=new am;let Be=!1,Le=!1;const ue=new mn,sn=new ht,_t=new pn,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function te(){return ut===null?mt:1}let P=s;function ie(A,G){return i.getContext(A,G)}let ce,Lt,wt,me,Ut,Yt,U,T,nt,Nt,Tt,It,Ht,pt,St,Ft,B,vt,gt,zt,Dt,Bt,re;try{const A={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:S,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Yp}`),i.addEventListener("webglcontextlost",Jt,!1),i.addEventListener("webglcontextrestored",ye,!1),i.addEventListener("webglcontextcreationerror",qt,!1),P===null){const G="webgl2";if(P=ie(G,A),P===null)throw ie(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(A){throw i.removeEventListener("webglcontextlost",Jt,!1),i.removeEventListener("webglcontextrestored",ye,!1),i.removeEventListener("webglcontextcreationerror",qt,!1),He("WebGLRenderer: "+A.message),A}function le(){ce=new w1(P),ce.init(),Dt=new gC(P,ce),Lt=new v1(P,ce,e,Dt),wt=new pC(P,ce),Lt.reversedDepthBuffer&&v&&wt.buffers.depth.setReversed(!0),ft=P.createFramebuffer(),X=P.createFramebuffer(),st=P.createFramebuffer(),me=new U1(P),Ut=new tC,Yt=new mC(P,ce,wt,Ut,Lt,Dt,me),U=new C1(H),T=new OT(P),Bt=new g1(P,T),nt=new N1(P,T,me,Bt),Nt=new O1(P,nt,T,Bt,me),vt=new L1(P,Lt,Yt),St=new S1(Ut),Tt=new $R(H,U,ce,Lt,Bt,St),It=new MC(H,Ut),Ht=new nC,pt=new lC(ce),B=new m1(H,U,wt,Nt,R,g),Ft=new hC(H,Nt,Lt),re=new EC(P,me,Lt,wt),gt=new _1(P,ce,me),zt=new D1(P,ce,me),me.programs=Tt.programs,H.capabilities=Lt,H.extensions=ce,H.properties=Ut,H.renderLists=Ht,H.shadowMap=Ft,H.state=wt,H.info=me}N!==Oi&&($=new I1(N,i.width,i.height,h,u,f));const Ct=new xC(H,P);this.xr=Ct,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(A){A!==void 0&&(mt=A,this.setSize(yt,ot,!1))},this.getSize=function(A){return A.set(yt,ot)},this.setSize=function(A,G,dt=!0){if(Ct.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=A,ot=G,i.width=Math.floor(A*mt),i.height=Math.floor(G*mt),dt===!0&&(i.style.width=A+"px",i.style.height=G+"px"),$!==null&&$.setSize(i.width,i.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(yt*mt,ot*mt).floor()},this.setDrawingBufferSize=function(A,G,dt){yt=A,ot=G,mt=dt,i.width=Math.floor(A*dt),i.height=Math.floor(G*dt),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(N===Oi){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(At)},this.getViewport=function(A){return A.copy(bt)},this.setViewport=function(A,G,dt,it){A.isVector4?bt.set(A.x,A.y,A.z,A.w):bt.set(A,G,dt,it),wt.viewport(At.copy(bt).multiplyScalar(te()).round())},this.getScissor=function(A){return A.copy(Vt)},this.setScissor=function(A,G,dt,it){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,G,dt,it),wt.scissor(Wt.copy(Vt).multiplyScalar(te()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(A){wt.setScissorTest(xe=A)},this.setOpaqueSort=function(A){Rt=A},this.setTransparentSort=function(A){Qt=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,dt=!0){let it=0;if(A){let at=!1;if(ut!==null){const Ot=ut.texture.format;at=x.has(Ot)}if(at){const Ot=ut.texture.type,jt=M.has(Ot),Pt=B.getClearColor(),kt=B.getClearAlpha(),ee=Pt.r,de=Pt.g,Me=Pt.b;jt?(D[0]=ee,D[1]=de,D[2]=Me,D[3]=kt,P.clearBufferuiv(P.COLOR,0,D)):(z[0]=ee,z[1]=de,z[2]=Me,z[3]=kt,P.clearBufferiv(P.COLOR,0,z))}else it|=P.COLOR_BUFFER_BIT}G&&(it|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(it|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&P.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),J=A},this.dispose=function(){i.removeEventListener("webglcontextlost",Jt,!1),i.removeEventListener("webglcontextrestored",ye,!1),i.removeEventListener("webglcontextcreationerror",qt,!1),B.dispose(),Ht.dispose(),pt.dispose(),Yt.dispose(),Ut.dispose(),U.dispose(),Nt.dispose(),nt.dispose(),Bt.dispose(),re.dispose(),Tt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Va),Ct.removeEventListener("sessionend",Mo),ga.stop()};function Jt(A){A.preventDefault(),Ov("WebGLRenderer: Context Lost."),q=!0}function ye(){Ov("WebGLRenderer: Context Restored."),q=!1;const A=me.autoReset,G=Ft.enabled,dt=Ft.autoUpdate,it=Ft.needsUpdate,at=Ft.type;le(),me.autoReset=A,Ft.enabled=G,Ft.autoUpdate=dt,Ft.needsUpdate=it,Ft.type=at}function qt(A){He("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ve(A){const G=A.target;G.removeEventListener("dispose",Ve),on(G)}function on(A){ui(A),Ut.remove(A)}function ui(A){const G=Ut.get(A).programs;G!==void 0&&(G.forEach(function(dt){Tt.releaseProgram(dt)}),A.isShaderMaterial&&Tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,dt,it,at,Ot){G===null&&(G=xt);const jt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Pt=Pl(A,G,dt,it,at);wt.setMaterial(it,jt);let kt=dt.index,ee=1;if(it.wireframe===!0){if(kt=nt.getWireframeAttribute(dt),kt===void 0)return;ee=2}const de=dt.drawRange,Me=dt.attributes.position;let Gt=de.start*ee,Re=(de.start+de.count)*ee;Ot!==null&&(Gt=Math.max(Gt,Ot.start*ee),Re=Math.min(Re,(Ot.start+Ot.count)*ee)),kt!==null?(Gt=Math.max(Gt,0),Re=Math.min(Re,kt.count)):Me!=null&&(Gt=Math.max(Gt,0),Re=Math.min(Re,Me.count));const ln=Re-Gt;if(ln<0||ln===1/0)return;Bt.setup(at,it,Pt,dt,kt);let Ye,Oe=gt;if(kt!==null&&(Ye=T.get(kt),Oe=zt,Oe.setIndex(Ye)),at.isMesh)it.wireframe===!0?(wt.setLineWidth(it.wireframeLinewidth*te()),Oe.setMode(P.LINES)):Oe.setMode(P.TRIANGLES);else if(at.isLine){let un=it.linewidth;un===void 0&&(un=1),wt.setLineWidth(un*te()),at.isLineSegments?Oe.setMode(P.LINES):at.isLineLoop?Oe.setMode(P.LINE_LOOP):Oe.setMode(P.LINE_STRIP)}else at.isPoints?Oe.setMode(P.POINTS):at.isSprite&&Oe.setMode(P.TRIANGLES);if(at.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Oe.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const un=at._multiDrawStarts,ne=at._multiDrawCounts,Rn=at._multiDrawCount,Fe=kt?T.get(kt).bytesPerElement:1,_a=Ut.get(it).currentProgram.getUniforms();for(let pe=0;pe<Rn;pe++)_a.setValue(P,"_gl_DrawID",pe),Oe.render(un[pe]/Fe,ne[pe])}else if(at.isInstancedMesh)Oe.renderInstances(Gt,ln,at.count);else if(dt.isInstancedBufferGeometry){const un=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,ne=Math.min(dt.instanceCount,un);Oe.renderInstances(Gt,ln,ne)}else Oe.render(Gt,ln)};function wr(A,G,dt,it){J!==null&&A.isNodeMaterial&&J.setObject(it,A),Be===!0&&St.setState(A,dt,!1),A.transparent===!0&&A.side===Ia&&A.forceSinglePass===!1?(A.side=si,A.needsUpdate=!0,Xa(A,G,it),A.side=ns,A.needsUpdate=!0,Xa(A,G,it),A.side=Ia):Xa(A,G,it)}this.compile=function(A,G,dt=null){dt===null&&(dt=A),J!==null&&J.renderStart(A,G,dt),I=pt.get(dt),I.init(G),w.push(I),dt.traverseVisible(function(at){at.isLight&&at.layers.test(G.layers)&&(I.pushLight(at),at.castShadow&&I.pushShadow(at))}),A!==dt&&A.traverseVisible(function(at){at.isLight&&at.layers.test(G.layers)&&(I.pushLight(at),at.castShadow&&I.pushShadow(at))}),I.setupLights(),J!==null&&J.updateLights(I.state.lightsArray),Le=this.localClippingEnabled,Be=St.init(this.clippingPlanes,Le),Be===!0&&St.setGlobalState(this.clippingPlanes,G),J!==null&&Ft.render(I.state.shadowsArray,dt,G);const it=new Set;return A.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const Ot=at.material;if(Ot)if(Array.isArray(Ot))for(let jt=0;jt<Ot.length;jt++){const Pt=Ot[jt];wr(Pt,dt,G,at),it.add(Pt)}else wr(Ot,dt,G,at),it.add(Ot)}),I=w.pop(),J!==null&&J.renderEnd(),it},this.compileAsync=function(A,G,dt=null){const it=this.compile(A,G,dt);return new Promise(at=>{function Ot(){if(it.forEach(function(jt){const kt=Ut.get(jt).currentProgram;(kt===void 0||kt.isReady())&&it.delete(jt)}),it.size===0){at(A);return}setTimeout(Ot,10)}ce.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Pi=null;function ls(A){Pi&&Pi(A)}function Va(){ga.stop()}function Mo(){ga.start()}const ga=new rx;ga.setAnimationLoop(ls),typeof self<"u"&&ga.setContext(self),this.setAnimationLoop=function(A){Pi=A,Ct.setAnimationLoop(A),A===null?ga.stop():ga.start()},Ct.addEventListener("sessionstart",Va),Ct.addEventListener("sessionend",Mo),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;J!==null&&J.renderStart(A,G);const dt=Ct.enabled===!0&&Ct.isPresenting===!0,it=$!==null&&(ut===null||dt)&&$.begin(H,ut);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(G),G=Ct.getCamera()),A.isScene===!0&&A.onBeforeRender(H,A,G,ut),I=pt.get(A,w.length),I.init(G),I.state.textureUnits=Yt.getTextureUnits(),w.push(I),ue.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?$e.setFromArrayCamera(G):ve.setFromProjectionMatrix(ue,Zi,G.reversedDepth),Le=this.localClippingEnabled,Be=St.init(this.clippingPlanes,Le),O=Ht.get(A,y.length),O.init(),y.push(O),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){const jt=H.xr.getDepthSensingMesh();jt!==null&&us(jt,G,-1/0,H.sortObjects)}us(A,G,0,H.sortObjects),O.finish(),J!==null&&J.updateLights(I.state.lightsArray),H.sortObjects===!0&&O.sort(Rt,Qt),Kt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Kt&&B.addToRenderList(O,A),this.info.autoReset===!0&&this.info.reset(),Be===!0&&St.beginShadows();const at=I.state.shadowsArray;if(Ft.render(at,A,G),Be===!0&&St.endShadows(),(it&&$.hasRenderPass())===!1){const jt=O.opaque,Pt=O.transmissive;if(I.setupLights(),G.isArrayCamera){const kt=G.cameras;if(Pt.length>0)for(let ee=0,de=kt.length;ee<de;ee++){const Me=kt[ee];ka(jt,Pt,A,Me)}Kt&&B.render(A);for(let ee=0,de=kt.length;ee<de;ee++){const Me=kt[ee];cs(O,A,Me,Me.viewport)}}else Pt.length>0&&ka(jt,Pt,A,G),Kt&&B.render(A),cs(O,A,G)}ut!==null&&k===0&&(Yt.updateMultisampleRenderTarget(ut),Yt.updateRenderTargetMipmap(ut)),it&&$.end(H),A.isScene===!0&&A.onAfterRender(H,A,G),Bt.resetDefaultState(),tt=-1,ct=null,w.pop(),w.length>0?(I=w[w.length-1],Yt.setTextureUnits(I.state.textureUnits),Be===!0&&St.setGlobalState(H.clippingPlanes,I.state.camera)):I=null,y.pop(),y.length>0?O=y[y.length-1]:O=null,J!==null&&J.renderEnd()};function us(A,G,dt,it){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)dt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)I.pushLight(A),A.castShadow&&I.pushShadow(A);else if(A.isSprite){const jt=G.isArrayCamera?$e:ve;if(!A.frustumCulled||A.intersectsFrustum(jt)){it&&_t.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ue);const Pt=Nt.update(A),kt=A.material;kt.visible&&O.push(A,Pt,kt,dt,_t.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){const jt=G.isArrayCamera?$e:ve;if(!A.frustumCulled||A.intersectsFrustum(jt)){const Pt=Nt.update(A),kt=A.material;if(it&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),_t.copy(A.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),_t.copy(Pt.boundingSphere.center)),_t.applyMatrix4(A.matrixWorld).applyMatrix4(ue)),Array.isArray(kt)){const ee=Pt.groups;for(let de=0,Me=ee.length;de<Me;de++){const Gt=ee[de],Re=kt[Gt.materialIndex];Re&&Re.visible&&O.push(A,Pt,Re,dt,_t.z,Gt,G)}}else kt.visible&&O.push(A,Pt,kt,dt,_t.z,null,G)}}}const Ot=A.children;for(let jt=0,Pt=Ot.length;jt<Pt;jt++)us(Ot[jt],G,dt,it)}function cs(A,G,dt,it){const{opaque:at,transmissive:Ot,transparent:jt}=A;I.setupLightsView(dt),Be===!0&&St.setGlobalState(H.clippingPlanes,dt),it&&wt.viewport(At.copy(it)),at.length>0&&fs(at,G,dt),Ot.length>0&&fs(Ot,G,dt),jt.length>0&&fs(jt,G,dt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ka(A,G,dt,it){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[it.id]===void 0){const Gt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[it.id]=new ha(1,1,{generateMipmaps:!0,type:Gt?ma:Oi,minFilter:Tr,samples:Math.max(4,Lt.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}const Ot=I.state.transmissionRenderTarget[it.id],jt=it.viewport||At;Ot.setSize(jt.z*H.transmissionResolutionScale,jt.w*H.transmissionResolutionScale);const Pt=H.getRenderTarget(),kt=H.getActiveCubeFace(),ee=H.getActiveMipmapLevel();H.setRenderTarget(Ot),H.getClearColor(C),j=H.getClearAlpha(),j<1&&H.setClearColor(16777215,.5),H.clear(),Kt&&B.render(dt);const de=H.toneMapping;H.toneMapping=za;const Me=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),I.setupLightsView(it),Be===!0&&St.setGlobalState(H.clippingPlanes,it),fs(A,dt,it),Yt.updateMultisampleRenderTarget(Ot),Yt.updateRenderTargetMipmap(Ot),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Re=0,ln=G.length;Re<ln;Re++){const Ye=G[Re],{object:Oe,geometry:un,material:ne,group:Rn}=Ye;if(ne.side===Ia&&Oe.layers.test(it.layers)){const Fe=ne.side;ne.side=si,ne.needsUpdate=!0,Eo(Oe,dt,it,un,ne,Rn),ne.side=Fe,ne.needsUpdate=!0,Gt=!0}}Gt===!0&&(Yt.updateMultisampleRenderTarget(Ot),Yt.updateRenderTargetMipmap(Ot))}H.setRenderTarget(Pt,kt,ee),H.setClearColor(C,j),Me!==void 0&&(it.viewport=Me),H.toneMapping=de}function fs(A,G,dt){const it=G.isScene===!0?G.overrideMaterial:null;for(let at=0,Ot=A.length;at<Ot;at++){const jt=A[at],{object:Pt,geometry:kt,group:ee}=jt;let de=jt.material;de.allowOverride===!0&&it!==null&&(de=it),Pt.layers.test(dt.layers)&&Eo(Pt,G,dt,kt,de,ee)}}function Eo(A,G,dt,it,at,Ot){J!==null&&at.isNodeMaterial&&J.setObject(A,at),A.onBeforeRender(H,G,dt,it,at,Ot),A.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),at.onBeforeRender(H,G,dt,it,A,Ot),at.transparent===!0&&at.side===Ia&&at.forceSinglePass===!1?(at.side=si,at.needsUpdate=!0,H.renderBufferDirect(dt,G,it,at,A,Ot),at.side=ns,at.needsUpdate=!0,H.renderBufferDirect(dt,G,it,at,A,Ot),at.side=Ia):H.renderBufferDirect(dt,G,it,at,A,Ot),A.onAfterRender(H,G,dt,it,at,Ot)}function To(A){let G=0;for(const dt of A)dt.texture!==null&&G++;return G}function Xa(A,G,dt){G.isScene!==!0&&(G=xt);const it=Ut.get(A),at=I.state.lights,Ot=I.state.shadowsArray,jt=at.state.version,Pt=Tt.getParameters(A,at.state,Ot,G,dt,I.state.lightProbeGridArray),kt=Tt.getProgramCacheKey(Pt);let ee=it.programs;it.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,it.fog=G.fog;const de=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;it.envMap=U.get(A.envMap||it.environment,de),it.envMapRotation=it.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,ee===void 0&&(A.addEventListener("dispose",Ve),ee=new Map,it.programs=ee,it.programVariants=new Map);let Me=ee.get(kt);if(Me!==void 0){if(it.currentProgram===Me&&it.lightsStateVersion===jt)return Ao(A,Pt),Me}else Pt.uniforms=Tt.getUniforms(A),J!==null&&A.isNodeMaterial&&J.build(A,dt,Pt),A.onBeforeCompile(Pt,H),Me=Tt.acquireProgram(Pt,kt),ee.set(kt,Me),it.uniforms=Pt.uniforms;const Gt=it.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Gt.clippingPlanes=St.uniform),Ao(A,Pt),it.needsLights=Mn(A),it.lightsStateVersion=jt,it.needsLights&&(Gt.ambientLightColor.value=at.state.ambient,Gt.lightProbe.value=at.state.probe,Gt.sunLights.value=at.state.sun,Gt.sunLightShadows.value=at.state.sunShadow,Gt.directionalLights.value=at.state.directional,Gt.directionalLightShadows.value=at.state.directionalShadow,Gt.spotLights.value=at.state.spot,Gt.spotLightShadows.value=at.state.spotShadow,Gt.rectAreaLights.value=at.state.rectArea,Gt.ltc_1.value=at.state.rectAreaLTC1,Gt.ltc_2.value=at.state.rectAreaLTC2,Gt.pointLights.value=at.state.point,Gt.pointLightShadows.value=at.state.pointShadow,Gt.hemisphereLights.value=at.state.hemi,Gt.sunShadowMatrix.value=at.state.sunShadowMatrix,Gt.sunShadowCascade.value=at.state.sunShadowCascade,Gt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Gt.spotLightMatrix.value=at.state.spotLightMatrix,Gt.spotLightMap.value=at.state.spotLightMap,Gt.pointShadowMatrix.value=at.state.pointShadowMatrix),it.numLightProbeGrids=To(I.state.lightProbeGridArray),it.currentProgram=Me,it.uniformsList=null,Me}function bo(A,G,dt,it,at){const Ot=Ut.get(A),jt=Ot.currentProgram.id+","+it+","+at;let Pt=Ot.programVariants.get(jt);return Pt===void 0?(Pt=Xa(A,G,dt),Ot.programVariants.set(jt,Pt)):(Ot.currentProgram=Pt,Ot.uniformsList=null,Ot.outputColorSpace=it,Ot.toneMapping=at),Pt}function ds(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Uc.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Ao(A,G){const dt=Ut.get(A);dt.outputColorSpace=G.outputColorSpace,dt.batching=G.batching,dt.batchingColor=G.batchingColor,dt.instancing=G.instancing,dt.instancingColor=G.instancingColor,dt.instancingMorph=G.instancingMorph,dt.skinning=G.skinning,dt.morphTargets=G.morphTargets,dt.morphNormals=G.morphNormals,dt.morphColors=G.morphColors,dt.morphTargetsCount=G.morphTargetsCount,dt.numClippingPlanes=G.numClippingPlanes,dt.numIntersection=G.numClipIntersection,dt.vertexAlphas=G.vertexAlphas,dt.vertexTangents=G.vertexTangents,dt.toneMapping=G.toneMapping}function Pl(A,G,dt,it,at){G.isScene!==!0&&(G=xt),Yt.resetTextureUnits();const Ot=G.fog,jt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?G.environment:null,Pt=ut===null?H.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Pe.workingColorSpace,kt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,ee=U.get(it.envMap||jt,kt),de=it.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,Me=!!dt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Gt=!!dt.morphAttributes.position,Re=!!dt.morphAttributes.normal,ln=!!dt.morphAttributes.color;let Ye=za;it.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ye=H.toneMapping);const Oe=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,un=Oe!==void 0?Oe.length:0,ne=Ut.get(it),Rn=I.state.lights;if(Be===!0&&(Le===!0||A!==ct)){const an=A===ct&&it.id===tt;St.setState(it,A,an)}let Fe=!1,_a=!1;it.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==Rn.state.version||at.isBatchedMesh&&ne.batching===!1||!at.isBatchedMesh&&ne.batching===!0||at.isBatchedMesh&&ne.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&ne.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&ne.instancing===!1||!at.isInstancedMesh&&ne.instancing===!0||at.isSkinnedMesh&&ne.skinning===!1||!at.isSkinnedMesh&&ne.skinning===!0||at.isInstancedMesh&&ne.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&ne.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&ne.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&ne.instancingMorph===!1&&at.morphTexture!==null||ne.envMap!==ee||it.fog===!0&&ne.fog!==Ot||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==St.numPlanes||ne.numIntersection!==St.numIntersection)||ne.vertexAlphas!==de||ne.vertexTangents!==Me||ne.morphTargets!==Gt||ne.morphNormals!==Re||ne.morphColors!==ln||ne.morphTargetsCount!==un||ne.numLightProbeGrids!==To(I.state.lightProbeGridArray)?Fe=!0:(ne.outputColorSpace!==Pt||ne.toneMapping!==Ye)&&(_a=!0):(Fe=!0,ne.__version=it.version);let pe=ne.currentProgram;(Fe===!0||_a===!0)&&(pe=_a===!0?bo(it,G,at,Pt,Ye):Xa(it,G,at),J&&it.isNodeMaterial&&J.onUpdateProgram(it,pe,ne));let Nr=!1,ci=!1,yi=!1;const Ee=pe.getUniforms(),ke=ne.uniforms;if(wt.useProgram(pe.program)&&(Nr=!0,ci=!0,yi=!0),it.id!==tt&&(tt=it.id,ci=!0),Nr||ct!==A){wt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ee.setValue(P,"projectionMatrix",A.projectionMatrix),Ee.setValue(P,"viewMatrix",A.matrixWorldInverse);const fn=Ee.map.cameraPosition;fn!==void 0&&fn.setValue(P,sn.setFromMatrixPosition(A.matrixWorld)),Lt.logarithmicDepthBuffer&&Ee.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ee.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),ct!==A&&(ct=A,ci=!0,yi=!0)}if(ne.needsLights&&(Rn.state.sunShadowMap.length>0&&Ee.setValue(P,"sunShadowMap",Rn.state.sunShadowMap,Yt),Rn.state.directionalShadowMap.length>0&&Ee.setValue(P,"directionalShadowMap",Rn.state.directionalShadowMap,Yt),Rn.state.spotShadowMap.length>0&&Ee.setValue(P,"spotShadowMap",Rn.state.spotShadowMap,Yt),Rn.state.pointShadowMap.length>0&&Ee.setValue(P,"pointShadowMap",Rn.state.pointShadowMap,Yt)),at.isSkinnedMesh){Ee.setOptional(P,at,"bindMatrix"),Ee.setOptional(P,at,"bindMatrixInverse");const an=at.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ee.setValue(P,"boneTexture",an.boneTexture,Yt))}at.isBatchedMesh&&(Ee.setOptional(P,at,"batchingTexture"),Ee.setValue(P,"batchingTexture",at._matricesTexture,Yt),Ee.setOptional(P,at,"batchingIdTexture"),Ee.setValue(P,"batchingIdTexture",at._indirectTexture,Yt),Ee.setOptional(P,at,"batchingColorTexture"),at._colorsTexture!==null&&Ee.setValue(P,"batchingColorTexture",at._colorsTexture,Yt));const jn=dt.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&vt.update(at,dt,pe),(ci||ne.receiveShadow!==at.receiveShadow)&&(ne.receiveShadow=at.receiveShadow,Ee.setValue(P,"receiveShadow",at.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&G.environment!==null&&(ke.envMapIntensity.value=G.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=bC()),ci){if(Ee.setValue(P,"toneMappingExposure",H.toneMappingExposure),ne.needsLights&&Ii(ke,yi),Ot&&it.fog===!0&&It.refreshFogUniforms(ke,Ot),It.refreshMaterialUniforms(ke,it,mt,ot,I.state.transmissionRenderTarget[A.id]),ne.needsLights&&ne.numLightProbeGrids>0){const an=L;let fn=0;for(const Mi of I.state.lightProbeGridArray)Mi.texture!==null&&(an.textures[fn]=Mi.texture,an.min[fn]=Mi.boundingBox.min,an.max[fn]=Mi.boundingBox.max,an.resolution[fn]=Mi.resolution,fn++);for(const Mi in an)an[Mi].length=fn;ke.probesSH.value=an.textures,ke.probesMin.value=an.min,ke.probesMax.value=an.max,ke.probesResolution.value=an.resolution}Uc.upload(P,ds(ne),ke,Yt)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Uc.upload(P,ds(ne),ke,Yt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ee.setValue(P,"center",at.center),Ee.setValue(P,"modelViewMatrix",at.modelViewMatrix),Ee.setValue(P,"normalMatrix",at.normalMatrix),Ee.setValue(P,"modelMatrix",at.matrixWorld),it.uniformsGroups!==void 0){const an=it.uniformsGroups;for(let fn=0,Mi=an.length;fn<Mi;fn++){const Il=an[fn];re.update(Il,pe),re.bind(Il,pe)}}return pe}function Ii(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Mn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(A,G,dt){const it=Ut.get(A);it.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Ut.get(A.texture).__webglTexture=G,Ut.get(A.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:dt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const dt=Ut.get(A);dt.__webglFramebuffer=G,dt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,dt=0){ut=A,Y=G,k=dt;let it=null,at=!1,Ot=!1;if(A){const Pt=Ut.get(A);if(Pt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(P.FRAMEBUFFER,Pt.__webglFramebuffer),At.copy(A.viewport),Wt.copy(A.scissor),se=A.scissorTest,wt.viewport(At),wt.scissor(Wt),wt.setScissorTest(se),tt=-1;return}else if(Pt.__webglFramebuffer===void 0)Yt.setupRenderTarget(A);else if(Pt.__hasExternalTextures)Yt.rebindTextures(A,Ut.get(A.texture).__webglTexture,Ut.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const de=A.depthTexture;if(Pt.__boundDepthTexture!==de){if(de!==null&&Ut.has(de)&&(A.width!==de.image.width||A.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(A)}}const kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ot=!0);const ee=Ut.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ee[G])?it=ee[G][dt]:it=ee[G],at=!0):A.samples>0&&Yt.useMultisampledRTT(A)===!1?it=Ut.get(A).__webglMultisampledFramebuffer:Array.isArray(ee)?it=ee[dt]:it=ee,At.copy(A.viewport),Wt.copy(A.scissor),se=A.scissorTest}else At.copy(bt).multiplyScalar(mt).floor(),Wt.copy(Vt).multiplyScalar(mt).floor(),se=xe;if(dt!==0&&(it=ft),wt.bindFramebuffer(P.FRAMEBUFFER,it)&&wt.drawBuffers(A,it),wt.viewport(At),wt.scissor(Wt),wt.setScissorTest(se),at){const Pt=Ut.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pt.__webglTexture,dt)}else if(Ot){const Pt=G;for(let kt=0;kt<A.textures.length;kt++){const ee=Ut.get(A.textures[kt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+kt,ee.__webglTexture,dt,Pt)}}else if(A!==null&&dt!==0){const Pt=Ut.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pt.__webglTexture,dt)}tt=-1};function Un(A){const G=Ut.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=Lt.textureFormatReadable(A.format),G.__typeReadable=Lt.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,dt,it,at,Ot,jt,Pt=0){if(!(A&&A.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&jt!==void 0&&(kt=kt[jt],Array.isArray(kt)&&(kt=kt[0])),kt){wt.bindFramebuffer(P.FRAMEBUFFER,kt);try{const ee=A.textures[Pt],de=ee.format,Me=ee.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pt);const Gt=Un(ee);if(Gt.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-it&&dt>=0&&dt<=A.height-at&&P.readPixels(G,dt,it,at,Dt.convert(de),Dt.convert(Me),Ot)}finally{const ee=ut!==null?Ut.get(ut).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(A,G,dt,it,at,Ot,jt,Pt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&jt!==void 0&&(kt=kt[jt],Array.isArray(kt)&&(kt=kt[0])),kt)if(G>=0&&G<=A.width-it&&dt>=0&&dt<=A.height-at){wt.bindFramebuffer(P.FRAMEBUFFER,kt);const ee=A.textures[Pt],de=ee.format,Me=ee.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pt);const Gt=Un(ee);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Re=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Re),P.bufferData(P.PIXEL_PACK_BUFFER,Ot.byteLength,P.STREAM_READ),P.readPixels(G,dt,it,at,Dt.convert(de),Dt.convert(Me),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const ln=ut!==null?Ut.get(ut).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,ln);const Ye=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await YE(P,Ye,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Re),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ot),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Re),P.deleteSync(Ye),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,dt=0){const it=Math.pow(2,-dt),at=Math.floor(A.image.width*it),Ot=Math.floor(A.image.height*it),jt=G!==null?G.x:0,Pt=G!==null?G.y:0;Yt.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,dt,0,0,jt,Pt,at,Ot),wt.unbindTexture()},this.copyTextureToTexture=function(A,G,dt=null,it=null,at=0,Ot=0){let jt,Pt,kt,ee,de,Me,Gt,Re,ln;const Ye=A.isCompressedTexture?A.mipmaps[Ot]:A.image;if(dt!==null)jt=dt.max.x-dt.min.x,Pt=dt.max.y-dt.min.y,kt=dt.isBox3?dt.max.z-dt.min.z:1,ee=dt.min.x,de=dt.min.y,Me=dt.isBox3?dt.min.z:0;else{const Ee=Math.pow(2,-at);jt=Math.floor(Ye.width*Ee),Pt=Math.floor(Ye.height*Ee),A.isDataArrayTexture?kt=Ye.depth:A.isData3DTexture?kt=Math.floor(Ye.depth*Ee):kt=1,ee=0,de=0,Me=0}it!==null?(Gt=it.x,Re=it.y,ln=it.z):(Gt=0,Re=0,ln=0);const Oe=Dt.convert(G.format),un=Dt.convert(G.type);let ne;G.isData3DTexture?(Yt.setTexture3D(G,0),ne=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Yt.setTexture2DArray(G,0),ne=P.TEXTURE_2D_ARRAY):(Yt.setTexture2D(G,0),ne=P.TEXTURE_2D),wt.activeTexture(P.TEXTURE0),wt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),wt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),wt.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);const Rn=wt.getParameter(P.UNPACK_ROW_LENGTH),Fe=wt.getParameter(P.UNPACK_IMAGE_HEIGHT),_a=wt.getParameter(P.UNPACK_SKIP_PIXELS),pe=wt.getParameter(P.UNPACK_SKIP_ROWS),Nr=wt.getParameter(P.UNPACK_SKIP_IMAGES);wt.pixelStorei(P.UNPACK_ROW_LENGTH,Ye.width),wt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ye.height),wt.pixelStorei(P.UNPACK_SKIP_PIXELS,ee),wt.pixelStorei(P.UNPACK_SKIP_ROWS,de),wt.pixelStorei(P.UNPACK_SKIP_IMAGES,Me);const ci=A.isDataArrayTexture||A.isData3DTexture,yi=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const Ee=Ut.get(A),ke=Ut.get(G),jn=Ut.get(Ee.__renderTarget),an=Ut.get(ke.__renderTarget);wt.bindFramebuffer(P.READ_FRAMEBUFFER,jn.__webglFramebuffer),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let fn=0;fn<kt;fn++)ci&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.get(A).__webglTexture,at,Me+fn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.get(G).__webglTexture,Ot,ln+fn)),P.blitFramebuffer(ee,de,ee+jt,de+Pt,Gt,Re,Gt+jt,Re+Pt,P.DEPTH_BUFFER_BIT,P.NEAREST);wt.bindFramebuffer(P.READ_FRAMEBUFFER,null),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(at!==0||A.isRenderTargetTexture||Ut.has(A)){const Ee=Ut.get(A),ke=Ut.get(G);wt.bindFramebuffer(P.READ_FRAMEBUFFER,X),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,st);for(let jn=0;jn<kt;jn++)ci?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.__webglTexture,at,Me+jn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ee.__webglTexture,at),yi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ke.__webglTexture,Ot,ln+jn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ke.__webglTexture,Ot),at!==0?P.blitFramebuffer(ee,de,ee+jt,de+Pt,Gt,Re,Gt+jt,Re+Pt,P.COLOR_BUFFER_BIT,P.NEAREST):yi?P.copyTexSubImage3D(ne,Ot,Gt,Re,ln+jn,ee,de,jt,Pt):P.copyTexSubImage2D(ne,Ot,Gt,Re,ee,de,jt,Pt);wt.bindFramebuffer(P.READ_FRAMEBUFFER,null),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else yi?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(ne,Ot,Gt,Re,ln,jt,Pt,kt,Oe,un,Ye.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(ne,Ot,Gt,Re,ln,jt,Pt,kt,Oe,Ye.data):P.texSubImage3D(ne,Ot,Gt,Re,ln,jt,Pt,kt,Oe,un,Ye):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ot,Gt,Re,jt,Pt,Oe,un,Ye.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ot,Gt,Re,Ye.width,Ye.height,Oe,Ye.data):P.texSubImage2D(P.TEXTURE_2D,Ot,Gt,Re,jt,Pt,Oe,un,Ye);wt.pixelStorei(P.UNPACK_ROW_LENGTH,Rn),wt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Fe),wt.pixelStorei(P.UNPACK_SKIP_PIXELS,_a),wt.pixelStorei(P.UNPACK_SKIP_ROWS,pe),wt.pixelStorei(P.UNPACK_SKIP_IMAGES,Nr),Ot===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&P.generateMipmap(ne),wt.unbindTexture()},this.initRenderTarget=function(A){Ut.get(A).__webglFramebuffer===void 0&&Yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Yt.setTextureCube(A,0):A.isData3DTexture?Yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Yt.setTexture2DArray(A,0):Yt.setTexture2D(A,0),wt.unbindTexture()},this.resetState=function(){Y=0,k=0,ut=null,wt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Pe._getUnpackColorSpace()}}const oi='"Inter Tight", Inter, "Helvetica Neue", Arial, sans-serif',Hn='Inter, "Helvetica Neue", Arial, sans-serif',li="#0B0B0B",Ga="#8A8A8A",Cr="#E2E2E2",gx="#F5F5F5",Gc="#0D99FF",_x="#F4EFE6",So=1800,kp=1125,ai=1500,Vc=1700;function Tn(o,e){try{o.letterSpacing=e}catch{}}function da(o,e,i,s,u,f){const d=e.split(" ");let h="";for(const g of d){const m=h?`${h} ${g}`:g;o.measureText(m).width>u&&h?(o.fillText(h,i,s),s+=f,h=g):h=m}return h&&(o.fillText(h,i,s),s+=f),s}function sm(o,e,i,s,u,f){o.beginPath(),o.moveTo(e+f,i),o.arcTo(e+s,i,e+s,i+u,f),o.arcTo(e+s,i+u,e,i+u,f),o.arcTo(e,i+u,e,i,f),o.arcTo(e,i,e+s,i,f),o.closePath()}function RC(o,e,i,s,u,f,d=.45){const h=e.width/e.height,g=u/f;let m,S,_,v;h>g?(S=f,m=f*h,_=i-(m-u)/2,v=s):(m=u,S=u/h,_=i,v=s-(S-f)*d),o.drawImage(e,_,v,m,S)}function vx(o,e,i,s,u){o.font=`500 34px ${Hn}`,Tn(o,"-0.3px");let f=i,d=s;for(const h of e){const g=o.measureText(h).width+56;f+g>u&&f>i&&(f=i,d+=78),sm(o,f,d,g,64,16),o.fillStyle=gx,o.fill(),o.strokeStyle=Cr,o.lineWidth=2,o.stroke(),o.fillStyle=li,o.fillText(h,f+28,d+44),f+=g+14}}function om(o,e){const i=document.createElement("canvas");i.width=o,i.height=e;const s=i.getContext("2d");if(!s)throw new Error("2d canvas unavailable");return s.fillStyle="#FFFFFF",s.fillRect(0,0,o,e),s.textAlign="left",s.textBaseline="alphabetic",{canvas:i,g:s}}function CC(o,e,i){if(o.kind==="portrait")return UC(i);const{canvas:s,g:u}=om(So,kp);return u.strokeStyle=Cr,u.lineWidth=2,u.strokeRect(1,1,So-2,kp-2),o.kind==="steps"?NC(u):o.kind==="life"?DC(u):wC(u,o,e),s}function wC(o,e,i){o.fillStyle=Gc,o.font=`500 28px ${Hn}`,Tn(o,"0.4px"),o.fillText(String(i+1).padStart(2,"0"),96,88),o.fillStyle=Ga,o.font=`500 32px ${Hn}`,Tn(o,"0.2px"),o.fillText(e.kicker??"",96,250),o.fillStyle=li,o.font=`600 92px ${oi}`,Tn(o,"-1.2px"),da(o,e.title??e.name,96,370,So-192,100),o.fillStyle="#3A3A3A",o.font=`400 36px ${Hn}`,Tn(o,"-0.2px"),da(o,e.body??"",96,560,1080,52),e.chips?.length&&vx(o,e.chips,96,kp-150,So-96)}function NC(o){o.fillStyle=Ga,o.font=`500 32px ${Hn}`,o.fillText("The review",96,120),o.fillStyle=li,o.font=`600 84px ${oi}`,Tn(o,"-1px"),o.fillText("Scan to ship",96,230),qp.forEach((i,s)=>{const u=340+s*180;o.fillStyle=Cr,o.fillRect(96,u,So-192,2),o.fillStyle=Gc,o.font=`600 36px ${oi}`,Tn(o,"0.6px"),o.fillText(i.n,96,u+96),o.fillStyle=li,o.font=`600 48px ${oi}`,o.fillText(i.title,216,u+96),o.fillStyle=Ga,o.font=`400 34px ${Hn}`,o.fillText(i.body,616,u+92)})}function DC(o){o.fillStyle=Ga,o.font=`500 32px ${Hn}`,o.fillText("Between releases",96,120),o.fillStyle=li,o.font=`600 84px ${oi}`,Tn(o,"-1px"),o.fillText("Off the desk",96,230),o.fillStyle="#3A3A3A",o.font=`400 34px ${Hn}`,da(o,"Depth where the work needs it. The rest of the week is not a status report.",96,310,1200,48),TS.forEach((i,s)=>{const u=So/3,f=80+s*u;o.fillStyle=Cr,o.fillRect(f,460,u-48,2),o.fillStyle=li,o.font=`600 40px ${oi}`,Tn(o,"-0.3px"),da(o,i.title,f,540,u-70,50),o.fillStyle=Ga,o.font=`400 30px ${Hn}`,Tn(o,"0px"),da(o,i.body,f,680,u-70,44)})}function UC(o){const e=o?.naturalWidth||1367,i=o?.naturalHeight||1150,{canvas:s,g:u}=om(e,i);return u.fillStyle=_x,u.fillRect(0,0,e,i),o?u.drawImage(o,0,0,e,i):(u.fillStyle=li,u.font=`600 120px ${oi}`,u.fillText("Ankit Sharma",80,i/2)),s}function LC(o,e){const{canvas:i,g:s}=om(ai,Vc);return s.strokeStyle=Cr,s.lineWidth=2,s.strokeRect(1,1,ai-2,Vc-2),o===0?OC(s,e):o===1?PC(s):o===2?IC(s):FC(s),i}function OC(o,e){const s=ai-144,u=1040;o.save(),sm(o,72,72,s,u,28),o.clip(),o.fillStyle=_x,o.fillRect(72,72,s,u),e&&RC(o,e,72,72,s,u,.42),o.restore(),o.fillStyle=li,o.font=`600 78px ${oi}`,Tn(o,"0.4px"),o.fillText("Hi, I'm Ankit.",72,1288),o.fillStyle=Ga,o.font=`500 34px ${Hn}`,Tn(o,"-0.2px"),o.textAlign="right",o.fillText("Sr. Technology Specialist",ai-72,1360),o.fillText("Pune, India",ai-72,1412),o.textAlign="left"}function PC(o){o.fillStyle=li,o.font=`600 64px ${oi}`,Tn(o,"-0.6px");let i=da(o,"He lives between the lawyers and the engineers.",90,180,ai-180,76);o.fillStyle="#3A3A3A",o.font=`400 34px ${Hn}`,Tn(o,"-0.15px"),i=da(o,"Ankit Sharma is a Sr. Technology Specialist at Amdocs in Pune. For more than a decade he has practiced open-source compliance — Protex, Hub, Code Centre, and FOSSology — turning license risk into something a release can ship.",90,i+36,ai-180,50),i=da(o,"He is a Python developer and an intermediate web developer, comfortable with AI-assisted review. Most compliance work stalls between the two sides of a release. He stays in the middle.",90,i+16,ai-180,50),o.fillStyle=li,o.font=`500 40px ${oi}`,Tn(o,"-0.3px"),i=da(o,"“The best compliance review is the one developers don’t dread.”",90,i+48,ai-180-20,54),o.fillStyle=Ga,o.font=`500 28px ${Hn}`,Tn(o,"0.4px"),o.fillText("Depth",90,i+36),vx(o,oE.map(s=>`${s.name} ${s.value}`),90,i+56,ai-90)}function IC(o){[["10+","years in OSS compliance"],["4","companies, each deeper in"],["48h","to answer a release question"]].forEach((s,u)=>{const f=80+u*520;u&&(o.fillStyle=Cr,o.fillRect(90,f,ai-180,2)),o.fillStyle=li,o.font=`600 220px ${oi}`,Tn(o,"-4px"),o.fillText(s[0],90,f+300),o.fillStyle=Ga,o.font=`500 36px ${Hn}`,Tn(o,"-0.2px"),o.textAlign="right";const d=s[1],h=520;o.font=`500 36px ${Hn}`,o.measureText(d).width>h&&(o.font=`500 30px ${Hn}`),o.fillText(d,ai-90,f+300),o.textAlign="left"})}function FC(o){const s=(Vc-144-Tc.length*340)/(Tc.length-1);Tc.forEach((u,f)=>{const d=72+f*(340+s);if(f&&(o.fillStyle=Cr,o.fillRect(72,d-s/2,ai-144,2)),u.current){o.strokeStyle=Gc,o.lineWidth=4,o.strokeRect(90,d+18,96,96),o.fillStyle=li,o.font=`600 64px ${oi}`,o.textAlign="center",o.fillText(u.mark,72+132/2,d+132/2+22),o.textAlign="left";const m=[[90,d+18],[186,d+18],[90,d+132-18],[186,d+132-18]];for(const[S,_]of m)o.fillStyle="#FFFFFF",o.fillRect(S-7,_-7,14,14),o.strokeStyle=Gc,o.lineWidth=3,o.strokeRect(S-7,_-7,14,14)}else sm(o,72,d,132,132,28),o.fillStyle=gx,o.fill(),o.lineWidth=2,o.strokeStyle=Cr,o.stroke(),o.fillStyle=li,o.font=`600 60px ${oi}`,o.textAlign="center",o.fillText(u.mark,72+132/2,d+132/2+22),o.textAlign="left";const h=240;o.fillStyle=li,o.font=`600 42px ${oi}`,Tn(o,"-0.4px"),o.fillText(u.title,h,d+52),o.fillStyle=Ga,o.font=`500 28px ${Hn}`;const g=u.current?`${u.company} · ${u.when} · Current`:`${u.company} · ${u.when}`;o.fillText(g,h,d+96),o.fillStyle="#2A2A2A",o.font=`400 30px ${Hn}`,da(o,u.body,h,d+156,ai-72-h,42)})}const co=1.62,jh=7.6,Jh=.9,zC=2.5;function BC(o,e,i,s,u){const f=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let d;try{d=new AC({canvas:o,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return u.current.onFail(),{dispose(){}}}d.outputColorSpace=ii,d.setClearColor(16119285);const h=new dT,g=new qi(52,1,.3,220);g.rotation.order="YXZ";const m=[];let S=!0,_=0,v={yaw:0,pitch:0},E="",R=!1;const N={x:0,y:co,z:8,yaw:0,pitch:0};let x=-1,M=!1,D=0,z=0,L=0,O=0,I=0;const y=new UT,w=new Ge,$=i.querySelector("#sel-hover"),H=i.querySelector("#sel-box"),q=[0,1,2,3].map(()=>{const _t=document.createElement("div");return _t.className="hd",_t.hidden=!0,e.appendChild(_t),_t}),J=document.createElement("button");J.type="button",J.className="go",J.innerHTML='<span class="go-in">Open <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 8 L8 2 M3.5 2 H8 V6.5"/></svg></span>',J.hidden=!0,e.appendChild(J);const ft=[];function X(_t){for(;ft.length<_t;){const xt=document.createElement("button");xt.type="button",xt.className="fl";const Kt=ft.length;xt.addEventListener("click",te=>{te.stopPropagation();const ie=j()[Kt];if(!ie)return;s.current.focus===ie.index&&(s.current.page==="works"?ie.group==="work":ie.group==="about")?u.current.onOpen(ie.group,ie.index):u.current.onFrame(ie.group,ie.index)}),e.appendChild(xt),ft.push(xt)}}J.addEventListener("click",_t=>{_t.stopPropagation();const xt=yt();xt&&u.current.onOpen(xt.group,xt.index)});function st(_t){const xt=new MT(_t);return xt.colorSpace=ii,xt.anisotropy=d.capabilities.getMaxAnisotropy(),xt.needsUpdate=!0,xt}function Y(_t,xt,Kt,te,P){const ie=_t.width/_t.height,ce=P,Lt=P*ie,wt=st(_t),me=new Rr(new Ll(Lt,ce),new $S({map:wt}));me.userData.frame=m.length,h.add(me);const Ut={mesh:me,texture:wt,group:xt,index:Kt,w:Lt,h:ce,name:te,anchor:{x:0,y:0,z:0,rot:0}};return m.push(Ut),Ut}function k(){const _t=Li(),xt=m.filter(Ut=>Ut.group==="work"),Kt=m.filter(Ut=>Ut.group==="about");if(_t){let Ut=0;for(const Yt of xt)ut(Yt,{x:Ut+Yt.w/2,y:1.55,z:-8,rot:0}),Ut+=Yt.w+Jh;Ut=80;for(const Yt of Kt)ut(Yt,{x:Ut+Yt.w/2,y:1.85,z:-8,rot:0}),Ut+=Yt.w+.45;return}const te=Math.floor((xt.length-1)/2);let P=-3.2;for(let Ut=0;Ut<te;Ut++){const Yt=xt[Ut];P-=Yt.w/2,ut(Yt,{x:-jh,y:1.55,z:P,rot:Math.PI/2}),P-=Yt.w/2+Jh}const ie=P;P=-3.2;for(let Ut=xt.length-1;Ut>te;Ut--){const Yt=xt[Ut];P-=Yt.w/2,ut(Yt,{x:jh,y:1.55,z:P,rot:-Math.PI/2}),P-=Yt.w/2+Jh}const Lt=Math.min(ie,P)-2.4,wt=xt[te];ut(wt,{x:0,y:1.68,z:Lt,rot:0});const me=3.55;Kt.forEach((Ut,Yt)=>{ut(Ut,{x:80+(Yt-1.5)*me,y:1.9,z:0,rot:0})})}function ut(_t,xt){_t.anchor=xt,_t.mesh.position.set(xt.x,xt.y,xt.z),_t.mesh.rotation.set(0,xt.rot,0)}function tt(_t,xt,Kt,te=1.62){const P=Math.tan(g.fov*Math.PI/360),ie=g.aspect||1,ce=xt/2*te/P,Lt=ie<.9?1.12:1.2,wt=_t/2*Lt/(P*ie);return Math.min(Kt,Math.max(ce,wt))}function ct(_t,xt,Kt){const te=Li(),P=m.filter(Lt=>Lt.group==="work"),ie=m.filter(Lt=>Lt.group==="about");if(!Kt){const Lt=ct("works",te?0:-1,!0),wt=Lt.look[0]-Lt.pos[0],me=Lt.look[2]-Lt.pos[2],Ut=Math.hypot(wt,me)||1;return{pos:[Lt.pos[0]-wt/Ut*3.2,Lt.pos[1],Lt.pos[2]-me/Ut*3.2],look:Lt.look}}if(_t==="about"&&ie.length){if(!te&&xt<0){const me=ie[ie.length-1].anchor.x-ie[0].anchor.x+ie[0].w,Ut=tt(me,ie[0].h,14,1.28),Yt=(ie[0].anchor.x+ie[ie.length-1].anchor.x)/2;return{pos:[Yt,co,Ut],look:[Yt,1.85,0]}}const Lt=ie[Math.max(0,Math.min(ie.length-1,xt))]??ie[0],wt=tt(Lt.w,Lt.h,12,1.38);return{pos:[Lt.anchor.x,co,Lt.anchor.z+wt],look:[Lt.anchor.x,Lt.anchor.y-.05,Lt.anchor.z]}}if(_t==="works"&&P.length){if(!te&&xt<0){const U=P[Math.floor((P.length-1)/2)].anchor.z;return{pos:[0,co,4.2],look:[0,1.7,U]}}const Lt=P[Math.max(0,Math.min(P.length-1,xt))]??P[0],wt=Math.sin(Lt.anchor.rot),me=Math.cos(Lt.anchor.rot),Ut=te||Lt.anchor.rot===0?16:jh-1.35,Yt=tt(Lt.w,Lt.h,Ut,Lt.group==="work"&&Lt.anchor.rot===0?1.35:1.55);return{pos:[Lt.anchor.x+wt*Yt,co,Lt.anchor.z+me*Yt],look:[Lt.anchor.x,Lt.anchor.y-.08,Lt.anchor.z]}}const ce=_t==="practice"?160:_t==="contact"?220:0;return{pos:[ce,co,6],look:[ce,1.7,0]}}function At(_t,xt){const Kt=xt[0]-_t[0],te=xt[1]-_t[1],P=xt[2]-_t[2];return{yaw:Math.atan2(-Kt,-P),pitch:Math.atan2(te,Math.hypot(Kt,P))}}function Wt(){const _t=s.current,xt=ct(_t.page,_t.focus,_t.entered),Kt=At(xt.pos,xt.look);return{x:xt.pos[0],y:xt.pos[1],z:xt.pos[2],yaw:Kt.yaw+v.yaw,pitch:Kt.pitch+v.pitch}}function se(_t){const xt=`${s.current.page}|${s.current.focus}|${s.current.entered}|${Li()?1:0}`,Kt=E!==""&&E.split("|")[0]!==xt.split("|")[0];xt!==E&&(v={yaw:0,pitch:0},E=xt);const te=Wt(),ie=f||!R||Kt?1:1-Math.exp(-4.6*_t);N.x+=(te.x-N.x)*ie,N.y+=(te.y-N.y)*ie,N.z+=(te.z-N.z)*ie,N.yaw+=(te.yaw-N.yaw)*ie,N.pitch+=(te.pitch-N.pitch)*ie,R=!0,g.position.set(N.x,N.y,N.z),g.rotation.set(N.pitch,N.yaw,0)}function C(){const _t=o.clientWidth||window.innerWidth,xt=o.clientHeight||window.innerHeight;!_t||!xt||(d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.setSize(_t,xt,!1),g.aspect=_t/xt,g.updateProjectionMatrix(),k())}function j(){const _t=s.current.page;return _t==="works"?m.filter(xt=>xt.group==="work"):_t==="about"?m.filter(xt=>xt.group==="about"):[]}function yt(){const _t=s.current.page,xt=s.current.focus;return xt<0?null:_t==="works"?m.find(Kt=>Kt.group==="work"&&Kt.index===xt)??null:_t==="about"?m.find(Kt=>Kt.group==="about"&&Kt.index===xt)??null:null}function ot(_t){_t.mesh.updateWorldMatrix(!0,!1);const xt=_t.w/2,Kt=_t.h/2,te=[new ht(-xt,Kt,0),new ht(xt,Kt,0),new ht(xt,-Kt,0),new ht(-xt,-Kt,0)],P=o.clientWidth,ie=o.clientHeight;return te.map(ce=>{ce.applyMatrix4(_t.mesh.matrixWorld);const Lt=ce.project(g);return{x:(Lt.x*.5+.5)*P,y:(-Lt.y*.5+.5)*ie,z:Lt.z}})}function mt(_t){const xt=new ht(Math.sin(_t.anchor.rot),0,Math.cos(_t.anchor.rot)),Kt=new ht(g.position.x-_t.anchor.x,0,g.position.z-_t.anchor.z);return xt.dot(Kt)>.15}function Rt(){const _t=j(),xt=s.current.entered&&(s.current.page==="works"||s.current.page==="about");X(_t.length),ft.forEach((P,ie)=>{if(!xt||ie>=_t.length){P.hidden=!0;return}const ce=_t[ie];if(!mt(ce)){P.hidden=!0;return}const Lt=ot(ce);if(Lt.some(Yt=>Yt.z>1)){P.hidden=!0;return}const wt=Math.atan2(Lt[1].y-Lt[0].y,Lt[1].x-Lt[0].x),me=Math.hypot(Lt[1].x-Lt[0].x,Lt[1].y-Lt[0].y);if(me<28){P.hidden=!0;return}const Ut=s.current.focus===ce.index;if(me<96&&!Ut&&x!==ie){P.hidden=!0;return}P.hidden=!1,P.textContent=ce.name,P.classList.toggle("on",Ut),P.style.maxWidth=`${Math.max(72,me)}px`,P.style.transform=`translate(${Lt[0].x}px, ${Lt[0].y}px) rotate(${wt}rad) translateY(-120%)`});const Kt=xt?yt():null,te=xt&&x>=0?_t[x]??null:null;if(Qt(H,Kt),Qt($,te&&te!==Kt?te:null),Kt&&mt(Kt)){const P=ot(Kt);q.forEach((wt,me)=>{wt.hidden=!1,wt.style.transform=`translate(${P[me].x}px, ${P[me].y}px) translate(-50%, -50%)`});const ie=(P[3].x+P[2].x)/2,ce=(P[3].y+P[2].y)/2,Lt=Math.atan2(P[2].y-P[3].y,P[2].x-P[3].x);J.hidden=Kt.group!=="work",J.style.transform=`translate(${ie}px, ${ce}px) rotate(${Lt}rad) translate(-50%, 12px)`}else q.forEach(P=>{P.hidden=!0}),J.hidden=!0}function Qt(_t,xt){if(!_t)return;if(!xt||!mt(xt)){_t.setAttribute("points","");return}const Kt=ot(xt);if(Kt.some(te=>te.z>1)){_t.setAttribute("points","");return}_t.setAttribute("points",Kt.map(te=>`${te.x.toFixed(1)},${te.y.toFixed(1)}`).join(" "))}function bt(_t,xt){const Kt=o.getBoundingClientRect();w.x=(_t-Kt.left)/Kt.width*2-1,w.y=-((xt-Kt.top)/Kt.height)*2+1,y.setFromCamera(w,g);const te=y.intersectObjects(j().map(ie=>ie.mesh));if(!te.length)return null;const P=te[0].object.userData.frame;return m[P]??null}function Vt(_t){s.current.entered&&(s.current.page==="practice"||s.current.page==="contact"||(M=!0,D=0,O=0,z=_t.clientX,L=_t.clientY,o.setPointerCapture?.(_t.pointerId)))}function xe(_t){if(!M){const te=s.current.entered?bt(_t.clientX,_t.clientY):null,P=j();x=te?P.indexOf(te):-1,o.classList.toggle("pointing",x>=0);return}const xt=_t.clientX-z,Kt=_t.clientY-L;z=_t.clientX,L=_t.clientY,D+=Math.abs(xt)+Math.abs(Kt),O+=xt,!(D<6)&&(Li()||(v.yaw-=xt*.0024,v.pitch-=Kt*.0018,v.yaw=Math.max(-.55,Math.min(.55,v.yaw)),v.pitch=Math.max(-.35,Math.min(.35,v.pitch))))}function ve(_t){if(M){if(M=!1,D<8){const xt=bt(_t.clientX,_t.clientY);if(!xt)return;s.current.focus===xt.index&&(s.current.page==="works"&&xt.group==="work"||s.current.page==="about"&&xt.group==="about")?u.current.onOpen(xt.group,xt.index):u.current.onFrame(xt.group,xt.index);return}Li()&&Math.abs(O)>36&&u.current.onStep(O<0?1:-1)}}function $e(_t){const xt=s.current.page;if(!s.current.entered||xt==="practice"||xt==="contact"||_t.target?.closest?.(".panel, .note"))return;_t.preventDefault(),I+=_t.deltaY;const Kt=Math.abs(_t.deltaY)>40?40:80;if(Math.abs(I)<Kt)return;const te=I>0?1:-1;I=0,u.current.onStep(te)}function Be(){C()}let Le=performance.now();function ue(_t){if(!S)return;const xt=Math.min(.05,(_t-Le)/1e3);Le=_t,se(xt),d.render(h,g),Rt(),_=requestAnimationFrame(ue)}o.addEventListener("pointerdown",Vt),o.addEventListener("pointermove",xe),window.addEventListener("pointerup",ve),window.addEventListener("wheel",$e,{passive:!1}),window.addEventListener("resize",Be);function sn(_t){console.error(_t),u.current.onFail()}return(async()=>{try{const _t=await HC();if(await Promise.race([document.fonts.ready,new Promise(te=>window.setTimeout(te,2200))]),!S)return;bl.forEach((te,P)=>{Y(CC(te,P,_t),"work",P,te.name,te.kind==="portrait"?3.15:zC)}),$h.forEach((te,P)=>{const ie=LC(P,_t),ce=3.2*(ie.height/Vc);Y(ie,"about",P,te,ce)}),C();const xt=ct("works",Li()?0:-1,!1),Kt=At(xt.pos,xt.look);N.x=xt.pos[0],N.y=xt.pos[1],N.z=xt.pos[2],N.yaw=Kt.yaw,N.pitch=Kt.pitch,E=`works|${Li()?0:-1}|false|${Li()?1:0}`,_=requestAnimationFrame(ue)}catch(_t){sn(_t)}})(),{dispose(){S=!1,cancelAnimationFrame(_),o.removeEventListener("pointerdown",Vt),o.removeEventListener("pointermove",xe),window.removeEventListener("pointerup",ve),window.removeEventListener("wheel",$e),window.removeEventListener("resize",Be);for(const _t of m)_t.texture.dispose(),_t.mesh.geometry.dispose(),_t.mesh.material.dispose();d.dispose(),e.replaceChildren()}}}function HC(){return new Promise(o=>{const e=new Image;e.onload=()=>o(e),e.onerror=()=>o(null),e.src="/portrait.jpg"})}const Xp=W.jsx("svg",{viewBox:"0 0 18 20","aria-hidden":"true",children:W.jsx("path",{d:"M1.2 1.1 1.2 15.6 5.4 12.2 8.5 19.1 11.2 17.8 8.1 11.1 14.6 11.1 Z"})});function GC(){const o=Av(window.location.hash),e=fe.useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches),[i,s]=fe.useState(o?.page??"works"),[u,f]=fe.useState(()=>_l(o?.page??"works")),[d,h]=fe.useState(!!o||e.current),[g,m]=fe.useState(!o&&!e.current),[S,_]=fe.useState(!1),[v,E]=fe.useState(!1),[R,N]=fe.useState(!1),[x,M]=fe.useState(!1),[D,z]=fe.useState(o?.caseId??Qn[0].id),[L,O]=fe.useState(Li),[I,y]=fe.useState(""),[w,$]=fe.useState(!1),H=fe.useRef({page:i,focus:u,entered:d});H.current={page:i,focus:u,entered:d};const q=fe.useRef(i);q.current=i;const J=fe.useRef(R);J.current=R;const ft=fe.useRef(D);ft.current=D;const X=fe.useRef(null),st=fe.useRef(null),Y=fe.useRef(null),k=fe.useRef(null),ut=fe.useRef(0),tt=fe.useRef({onFrame:()=>{},onOpen:()=>{},onStep:()=>{},onFail:()=>{}}),ct=fe.useRef({enter:()=>{},go:(ot,mt)=>{},step:ot=>{}});function At(){H.current.entered||(_(!0),window.setTimeout(()=>{m(!1),h(!0)},e.current?0:420))}function Wt(ot,mt){window.clearTimeout(ut.current),N(!1);const Rt=mt??_l(ot),Qt=()=>{s(ot),f(Rt);const bt=ot==="practice"?`#practice/${ft.current}`:`#${ot}`;history.replaceState(null,"",bt)};if(ot===q.current){f(Rt);return}if(e.current){Qt();return}E(!0),ut.current=window.setTimeout(()=>{Qt(),requestAnimationFrame(()=>requestAnimationFrame(()=>E(!1)))},200)}function se(ot){N(!1);const mt=q.current;if(mt==="practice"){z(Qt=>{const bt=Qn.findIndex(ve=>ve.id===Qt),Vt=Math.max(0,Math.min(Qn.length-1,bt+ot)),xe=Qn[Vt].id;return history.replaceState(null,"",`#practice/${xe}`),xe});return}if(mt!=="works"&&mt!=="about")return;const Rt=mt==="works"?bl.length:$h.length;f(Qt=>{const bt=Li()?0:-1;return mt==="works"&&ot>0&&Qt===Rt-1?bt:Math.max(bt,Math.min(Rt-1,Qt+ot))})}ct.current={enter:At,go:Wt,step:se},tt.current.onFrame=(ot,mt)=>f(mt),tt.current.onOpen=(ot,mt)=>{if(ot!=="work")return;const Rt=bl[mt]?.dest;Rt&&(Rt.caseId&&(ft.current=Rt.caseId,z(Rt.caseId)),Wt(Rt.page,Rt.focus))},tt.current.onStep=ot=>se(ot),tt.current.onFail=()=>{M(!0),h(!0),m(!1)},fe.useEffect(()=>{const ot=X.current,mt=st.current,Rt=Y.current;if(!ot||!mt||!Rt||x)return;const Qt=BC(ot,mt,Rt,H,tt);return()=>Qt.dispose()},[x]),fe.useEffect(()=>{const ot=()=>{const mt=Av(window.location.hash);mt&&(s(mt.page),h(!0),m(!1),mt.caseId&&z(mt.caseId),f(_l(mt.page)))};return window.addEventListener("hashchange",ot),()=>window.removeEventListener("hashchange",ot)},[]),fe.useEffect(()=>{const ot=Rt=>{const Qt=Rt.target?.tagName;if(!(Qt==="INPUT"||Qt==="TEXTAREA"||Qt==="SELECT")){if(!H.current.entered){(Rt.key==="Enter"||Rt.key===" ")&&(Rt.preventDefault(),ct.current.enter());return}if(Rt.key==="Escape"){if(J.current){C();return}H.current.page==="practice"||H.current.page==="contact"?ct.current.go("works"):f(_l(H.current.page));return}(Rt.key==="ArrowRight"||Rt.key==="ArrowDown")&&ct.current.step(1),(Rt.key==="ArrowLeft"||Rt.key==="ArrowUp")&&ct.current.step(-1)}},mt=()=>O(Li());return window.addEventListener("keydown",ot),window.addEventListener("resize",mt),()=>{window.removeEventListener("keydown",ot),window.removeEventListener("resize",mt)}},[]),fe.useEffect(()=>{if(!d||i!=="works"||x||sessionStorage.getItem("ankit-gallery-note")==="1")return;const ot=window.setTimeout(()=>N(!0),650);return()=>window.clearTimeout(ot)},[d,i,x]),fe.useEffect(()=>{document.body.classList.toggle("fine",window.matchMedia("(pointer: fine)").matches&&!x),document.body.classList.toggle("fallback",x);const ot=Qt=>{k.current?.style.setProperty("--x",`${Qt.clientX}px`),k.current?.style.setProperty("--y",`${Qt.clientY}px`),$(!0)},mt=()=>k.current?.classList.add("click"),Rt=()=>k.current?.classList.remove("click");return window.addEventListener("pointermove",ot),window.addEventListener("pointerdown",mt),window.addEventListener("pointerup",Rt),()=>{document.body.classList.remove("fine","fallback"),window.removeEventListener("pointermove",ot),window.removeEventListener("pointerdown",mt),window.removeEventListener("pointerup",Rt)}},[x]),fe.useEffect(()=>{d&&y(i==="works"?u<0?"Overview of the work":bl[u]?.name??"Works":i==="about"?u<0?"About":$h[u]??"About":i==="practice"?Qn.find(ot=>ot.id===D)?.title??"Practice":"Contact")},[d,i,u,D]);function C(){N(!1),sessionStorage.setItem("ankit-gallery-note","1")}const j=Tv.find(ot=>ot.id===i)?.title??"Works",yt=Qn.find(ot=>ot.id===D)??Qn[0];return W.jsxs("div",{className:x?"gallery failed":"gallery",children:[W.jsx("canvas",{ref:X,className:"scene","aria-hidden":x}),W.jsxs("svg",{ref:Y,className:"sel","aria-hidden":"true",children:[W.jsx("polygon",{id:"sel-hover",points:""}),W.jsx("polygon",{id:"sel-box",points:""})]}),W.jsx("div",{ref:st,className:"labels"}),W.jsx("div",{className:v?"veil on":"veil","aria-hidden":"true"}),W.jsxs("button",{className:"brand",type:"button",onClick:()=>Wt("works",_l("works")),children:["Ankit Sharma ",W.jsxs("span",{children:["/ ",j]})]}),W.jsxs("a",{className:d&&(i==="about"||i==="contact")?"mail on":"mail",href:`mailto:${ua}`,children:[W.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[W.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),W.jsx("path",{d:"m4 7 8 6 8-6"})]}),W.jsx("span",{className:"sr",children:"Email Ankit Sharma"})]}),W.jsx("p",{className:"sr","aria-live":"polite",children:I}),W.jsx(qC,{}),x?W.jsx(WC,{}):null,W.jsx(kC,{open:d&&i==="practice"&&!x,studyId:yt.id,onPick:ot=>{z(ot),history.replaceState(null,"",`#practice/${ot}`)}}),W.jsx(XC,{open:d&&i==="contact"&&!x}),W.jsxs("aside",{className:R?"note on":"note","aria-label":"How this works",children:[W.jsx("span",{className:"env-back","aria-hidden":"true"}),W.jsx("div",{className:"slot",children:W.jsxs("div",{className:"letter",children:[W.jsx("h2",{children:"How this works"}),L?W.jsxs("p",{children:[W.jsx("b",{children:"Drag"})," left or right to move from frame to frame. ",W.jsx("b",{children:"Tap"})," a frame to bring it forward."]}):W.jsxs(W.Fragment,{children:[W.jsxs("p",{children:[W.jsx("b",{children:"Scroll"})," or use the ",W.jsx("b",{children:"arrow keys"})," to walk from frame to frame."]}),W.jsxs("p",{children:[W.jsx("b",{children:"Click"})," a frame to step up to it. ",W.jsx("b",{children:"Drag"})," to look around, ",W.jsx("b",{children:"Esc"})," to step back."]})]}),W.jsxs("p",{children:[W.jsx("b",{children:"Open"})," under a frame reads that piece of the practice."]}),W.jsxs("div",{className:"sign",children:[W.jsxs("div",{children:["Ankit Sharma",W.jsx("span",{children:"Sr. Technology Specialist"})]}),W.jsx("span",{className:"mark","aria-hidden":"true",children:"A"})]})]})}),W.jsx("div",{className:"env-front",children:W.jsx("button",{className:"note-ok",type:"button",onClick:C,children:"Got it"})})]}),W.jsx("nav",{className:"dock","aria-label":"Sections",children:W.jsxs("div",{className:"bar",children:[Tv.map(ot=>W.jsx("button",{className:"tab",type:"button","aria-current":i===ot.id?"page":void 0,onClick:()=>Wt(ot.id),children:ot.title},ot.id)),W.jsx("span",{className:"sep","aria-hidden":"true"}),W.jsx("button",{className:"help",type:"button","aria-label":"How this works",onClick:()=>N(ot=>!ot),children:"?"})]})}),g?W.jsx(VC,{leaving:S,onEnter:At}):null,d&&!x?W.jsxs("div",{ref:k,className:w?"cur you on":"cur you","aria-hidden":"true",children:[Xp,W.jsx("b",{children:"You"})]}):null]})}function VC({onEnter:o,leaving:e}){const[i,s]=fe.useState({w:0,h:0,show:!1}),[u,f]=fe.useState(""),[d,h]=fe.useState(""),[g,m]=fe.useState("name"),[S,_]=fe.useState({x:24,y:36}),[v,E]=fe.useState({x:0,y:0,on:!1}),[R,N]=fe.useState(!1),x=fe.useRef([]);fe.useEffect(()=>{const D=window.matchMedia("(prefers-reduced-motion: reduce)").matches,z=Math.min(window.innerWidth*.78,920),L=Math.min(Math.max(220,window.innerHeight*.38),380),O=(window.innerWidth-z)/2,I=(window.innerHeight-L)/2-8,y=(q,J)=>{x.current.push(window.setTimeout(J,q))};if(D){s({w:z,h:L,show:!0}),f("Ankit Sharma"),h("Sr. Technology Specialist"),m("none"),_({x:window.innerWidth*.62,y:window.innerHeight*.58});return}_({x:O,y:I}),y(240,()=>s({w:0,h:0,show:!0}));const w=performance.now()+320;let $=0;const H=q=>{const J=Math.min(1,(q-w)/680),ft=1-(1-J)**3;s({w:z*ft,h:L*ft,show:!0}),_({x:O+z*ft,y:I+L*ft}),J<1&&($=requestAnimationFrame(H))};return y(320,()=>{$=requestAnimationFrame(H)}),y(1120,()=>{m("name"),ES("Ankit Sharma",38,f,x.current,()=>{m("role"),ES("Sr. Technology Specialist",26,h,x.current,()=>{m("none"),N(!0),_({x:window.innerWidth/2,y:window.innerHeight/2}),y(180,()=>N(!1))})})}),()=>{cancelAnimationFrame($),x.current.forEach(q=>window.clearTimeout(q))}},[]);const M=`${Math.round(i.w)} × ${Math.round(i.h)}`;return W.jsxs("div",{className:e?"intro out":"intro",onClick:o,onPointerMove:D=>E({x:D.clientX,y:D.clientY,on:!0}),children:[W.jsxs("div",{className:i.show?"iframe show":"iframe",style:{width:i.w,height:i.h},"aria-hidden":"true",children:[W.jsx("span",{className:"flabel",children:"Ankit Sharma"}),W.jsx("i",{className:"hd-abs tl"}),W.jsx("i",{className:"hd-abs tr"}),W.jsx("i",{className:"hd-abs bl"}),W.jsx("i",{className:"hd-abs br"}),W.jsxs("div",{className:"itext",children:[W.jsxs("strong",{children:[u,g==="name"?W.jsx("i",{className:"caret"}):null]}),W.jsxs("em",{children:[d,g==="role"?W.jsx("i",{className:"caret"}):null]})]}),i.show?W.jsx("span",{className:"isize",children:M}):null]}),W.jsxs("div",{className:R?"cur ankit click":"cur ankit on",style:{"--x":`${S.x}px`,"--y":`${S.y}px`},children:[Xp,W.jsx("b",{children:"Ankit"})]}),W.jsxs("div",{className:v.on?"cur you on":"cur you",style:{"--x":`${v.x||window.innerWidth*.72}px`,"--y":`${v.y||window.innerHeight*.7}px`},children:[Xp,W.jsx("b",{children:"You"})]}),W.jsx("button",{className:"skip",type:"button",onClick:D=>{D.stopPropagation(),o()},children:"Skip"})]})}function ES(o,e,i,s,u){let f=0;const d=()=>{f+=1,i(o.slice(0,f)),f<o.length?s.push(window.setTimeout(d,e)):u()};s.push(window.setTimeout(d,e))}function kC({open:o,studyId:e,onPick:i}){const s=Qn.find(d=>d.id===e)??Qn[0],u=Qn.findIndex(d=>d.id===s.id),f=Qn[u+1];return W.jsxs("section",{className:o?"panel on":"panel","aria-label":"Practice",hidden:!o,children:[W.jsx("span",{className:"flabel",children:"Practice"}),W.jsx("i",{className:"hd-abs tl"}),W.jsx("i",{className:"hd-abs tr"}),W.jsx("i",{className:"hd-abs bl"}),W.jsx("i",{className:"hd-abs br"}),W.jsxs("div",{className:"cs",children:[W.jsxs("aside",{className:"idx",children:[W.jsxs("div",{className:"idx-head",children:[W.jsx("h2",{children:"Practice"}),W.jsx("p",{children:"Work you can put on a release checklist."})]}),W.jsx("ul",{className:"list",children:Qn.map(d=>W.jsx("li",{children:W.jsxs("button",{className:"it",type:"button","aria-current":d.id===s.id,onClick:()=>i(d.id),children:[W.jsx("span",{className:"n",children:d.n}),W.jsxs("span",{children:[W.jsx("b",{children:d.title}),W.jsx("small",{children:d.small})]})]})},d.id))})]}),W.jsx("div",{className:"view",children:W.jsxs("article",{className:"case",children:[W.jsxs("div",{className:"eyebrow",children:["Case ",s.n," ",W.jsx("i",{children:s.small})]}),W.jsx("h1",{children:s.title}),W.jsx("p",{className:"lede",children:s.lede}),W.jsx("p",{className:"intro-copy",children:s.intro}),W.jsx("dl",{className:"facts",children:s.facts.map(d=>W.jsxs("div",{children:[W.jsx("dt",{children:d.dt}),W.jsxs("dd",{children:[d.dd,d.small?W.jsx("small",{children:d.small}):null]})]},d.dt))}),W.jsxs("section",{className:"blk",children:[W.jsx("h3",{children:"The work"}),W.jsxs("div",{children:[W.jsx("ul",{className:"pts",children:s.points.map(d=>W.jsx("li",{children:d},d))}),W.jsx("div",{className:"chips",children:s.chips.map(d=>W.jsx("span",{className:"chip",children:d},d))})]})]}),W.jsxs("div",{className:"close-row",children:[W.jsx("p",{children:s.close}),f?W.jsxs("button",{className:"btn",type:"button",onClick:()=>i(f.id),children:["Next · ",f.title]}):W.jsx("a",{className:"btn dark",href:`mailto:${ua}`,children:"Email Ankit"})]}),W.jsx("div",{className:"faq",children:bS.map(d=>W.jsxs("details",{children:[W.jsx("summary",{children:d.q}),W.jsx("p",{children:d.a})]},d.q))})]})})]})]})}function XC({open:o}){const[e,i]=fe.useState("time"),s=fe.useRef(fE(8)).current,[u,f]=fe.useState(s[0]??""),[d,h]=fe.useState(bv[0]),[g,m]=fe.useState(""),[S,_]=fe.useState(""),[v,E]=fe.useState(""),[R,N]=fe.useState(""),[x,M]=fe.useState(""),D=fe.useRef(null);fe.useEffect(()=>{const O=D.current;if(!O||!o)return;const I=O.querySelector(`[data-v="${e}"]`),y=O.querySelector(".seg-thumb");!I||!y||(y.style.width=`${I.offsetWidth}px`,y.style.transform=`translateX(${I.offsetLeft}px)`)},[e,o]);function z(){const I=`Hello Ankit,

I would like to talk on ${u?`${bc(u,{weekday:"long",day:"numeric",month:"long"})} at ${d} IST`:d}.

Nothing is booked until this email is sent.
`;window.location.href=`mailto:${ua}?subject=${encodeURIComponent("A time to talk")}&body=${encodeURIComponent(I)}`}function L(O){if(O.preventDefault(),!g.trim()){M("Add your name.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(S)){M("Add an email like name@site.com.");return}if(!v){M("Pick what you need.");return}M("");const I=`Name: ${g.trim()}
Email: ${S.trim()}
Need: ${v}

${R.trim()}`;window.location.href=`mailto:${ua}?subject=${encodeURIComponent(`Note from ${g.trim()}`)}&body=${encodeURIComponent(I)}`}return W.jsxs("section",{className:o?"panel on":"panel","aria-label":"Contact",hidden:!o,children:[W.jsx("span",{className:"flabel",children:"Contact"}),W.jsx("i",{className:"hd-abs tl"}),W.jsx("i",{className:"hd-abs tr"}),W.jsx("i",{className:"hd-abs bl"}),W.jsx("i",{className:"hd-abs br"}),W.jsxs("div",{className:"c-scroll",children:[W.jsxs("div",{className:"c-head",children:[W.jsxs("div",{children:[W.jsx("h2",{children:"Have a release to clear?"}),W.jsx("p",{children:"Consultations, pre-release clearance, or a Python sprint. Suggest a time, or send a note."})]}),W.jsx("a",{className:"mail-inline",href:`mailto:${ua}`,children:ua})]}),W.jsx("div",{className:"mode",children:W.jsxs("div",{className:"seg",ref:D,role:"tablist","aria-label":"How to get in touch",children:[W.jsx("span",{className:"seg-thumb","aria-hidden":"true"}),W.jsx("button",{type:"button",role:"tab","data-v":"time","aria-selected":e==="time",onClick:()=>i("time"),children:"Suggest a time"}),W.jsx("button",{type:"button",role:"tab","data-v":"note","aria-selected":e==="note",onClick:()=>i("note"),children:"Send a note"})]})}),e==="time"?W.jsxs("div",{className:"time-pane",children:[W.jsx("div",{className:"days",children:s.map(O=>W.jsxs("button",{className:"day",type:"button","aria-pressed":O===u,onClick:()=>f(O),children:[bc(O,{weekday:"short"}),W.jsx("small",{children:bc(O,{day:"numeric",month:"short"})})]},O))}),W.jsx("h3",{children:"Time, India Standard Time"}),W.jsx("div",{className:"times",children:bv.map(O=>W.jsx("button",{className:"time",type:"button","aria-pressed":O===d,onClick:()=>h(O),children:O},O))}),W.jsx("button",{className:"send",type:"button",onClick:z,children:"Email this time"}),W.jsxs("p",{className:"hint",children:["This opens your email to ",ua,". Nothing is held on a calendar until you send it. Replies usually land within 48 hours."]})]}):W.jsxs("form",{className:"note-pane",onSubmit:L,children:[W.jsxs("div",{className:"fields",children:[W.jsxs("div",{className:"field",children:[W.jsx("label",{htmlFor:"note-name",children:"Your name"}),W.jsx("input",{id:"note-name",value:g,onChange:O=>m(O.target.value),autoComplete:"name",maxLength:80})]}),W.jsxs("div",{className:"field",children:[W.jsx("label",{htmlFor:"note-email",children:"Your email"}),W.jsx("input",{id:"note-email",value:S,onChange:O=>_(O.target.value),autoComplete:"email",inputMode:"email",maxLength:120})]}),W.jsxs("div",{children:[W.jsx("span",{className:"legend",children:"What do you need"}),W.jsx("div",{className:"needs",style:{marginTop:8},children:lE.map(O=>W.jsx("button",{className:"need",type:"button","aria-pressed":v===O,onClick:()=>E(O),children:O},O))})]}),W.jsxs("div",{className:"field",children:[W.jsx("label",{htmlFor:"note-body",children:"About the release"}),W.jsx("textarea",{id:"note-body",value:R,onChange:O=>N(O.target.value),maxLength:800,placeholder:"What is shipping, and what is in the way"})]})]}),x?W.jsx("p",{className:"err",children:x}):null,W.jsx("button",{className:"send",type:"submit",children:"Send note"}),W.jsx("p",{className:"hint",children:"The note opens in your email app, addressed to Ankit. Pune, India."})]})]})]})}function WC(){return W.jsxs("main",{className:"fallback",children:[W.jsx("img",{className:"hero-img",src:"/portrait.jpg",alt:"Illustrated portrait of Ankit Sharma"}),W.jsx("h1",{children:"Ankit Sharma"}),W.jsx("p",{className:"role",children:"Sr. Technology Specialist · OSS compliance · Pune"}),W.jsx("p",{children:"This browser could not start the 3D gallery. The same work is here as a page."}),W.jsxs("section",{children:[W.jsx("h2",{children:"About"}),W.jsx("p",{children:"Ankit Sharma is a Sr. Technology Specialist at Amdocs, based in Pune. For more than a decade he has practiced open-source compliance — Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology — turning license risk into something a release can ship."}),W.jsx("p",{children:"“The best compliance review is the one developers don’t dread.”"})]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Experience"}),Tc.map(o=>W.jsxs("article",{children:[W.jsx("h3",{children:o.title}),W.jsxs("p",{className:"quiet",children:[o.company," · ",o.when]}),W.jsx("p",{children:o.body})]},o.company))]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Practice"}),Qn.map(o=>W.jsxs("article",{children:[W.jsx("h3",{children:o.title}),W.jsx("p",{children:o.intro})]},o.id)),W.jsx("ol",{children:qp.map(o=>W.jsxs("li",{children:[W.jsxs("b",{children:[o.title,"."]})," ",o.body]},o.n))})]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Off the desk"}),TS.map(o=>W.jsxs("article",{children:[W.jsx("h3",{children:o.title}),W.jsx("p",{children:o.body})]},o.title))]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Contact"}),W.jsx("p",{children:W.jsx("a",{href:`mailto:${ua}`,children:ua})}),W.jsx("p",{className:"quiet",children:"Pune, India · replies within 48 hours"})]})]})}function qC(){return W.jsxs("div",{className:"sr",children:[W.jsx("h1",{children:"Ankit Sharma, Sr. Technology Specialist"}),W.jsxs("p",{children:["Open-source compliance, Python, and AI-assisted review. Pune, India. ",ua,"."]}),bl.map(o=>W.jsxs("p",{children:[o.name,". ",o.body]},o.name)),Qn.map(o=>W.jsxs("p",{children:[o.title,". ",o.intro]},o.id)),bS.map(o=>W.jsxs("p",{children:[o.q," ",o.a]},o.q))]})}function YC(){return W.jsx(GC,{})}sE.createRoot(document.getElementById("root")).render(W.jsx(fe.StrictMode,{children:W.jsx(YC,{})}));
