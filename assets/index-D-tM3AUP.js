(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var vh={exports:{}},gl={};var pv;function jM(){if(pv)return gl;pv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:d,ref:u!==void 0?u:null,props:f}}return gl.Fragment=e,gl.jsx=i,gl.jsxs=i,gl}var mv;function JM(){return mv||(mv=1,vh.exports=jM()),vh.exports}var X=JM(),xh={exports:{}},he={};var gv;function $M(){if(gv)return he;gv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),T=Symbol.iterator;function R(w){return w===null||typeof w!="object"?null:(w=T&&w[T]||w["@@iterator"],typeof w=="function"?w:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,E={};function D(w,J,Mt){this.props=w,this.context=J,this.refs=E,this.updater=Mt||U}D.prototype.isReactComponent={},D.prototype.setState=function(w,J){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,J,"setState")},D.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function F(){}F.prototype=D.prototype;function L(w,J,Mt){this.props=w,this.context=J,this.refs=E,this.updater=Mt||U}var O=L.prototype=new F;O.constructor=L,S(O,D.prototype),O.isPureReactComponent=!0;var P=Array.isArray;function M(){}var N={H:null,A:null,T:null,S:null},tt=Object.prototype.hasOwnProperty;function k(w,J,Mt){var wt=Mt.ref;return{$$typeof:o,type:w,key:J,ref:wt!==void 0?wt:null,props:Mt}}function Y(w,J){return k(w.type,J,w.props)}function $(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function lt(w){var J={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(Mt){return J[Mt]})}var H=/\/+/g;function et(w,J){return typeof w=="object"&&w!==null&&w.key!=null?lt(""+w.key):J.toString(36)}function W(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(M,M):(w.status="pending",w.then(function(J){w.status==="pending"&&(w.status="fulfilled",w.value=J)},function(J){w.status==="pending"&&(w.status="rejected",w.reason=J)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function B(w,J,Mt,wt,Ct){var Vt=typeof w;(Vt==="undefined"||Vt==="boolean")&&(w=null);var Ut=!1;if(w===null)Ut=!0;else switch(Vt){case"bigint":case"string":case"number":Ut=!0;break;case"object":switch(w.$$typeof){case o:case e:Ut=!0;break;case x:return Ut=w._init,B(Ut(w._payload),J,Mt,wt,Ct)}}if(Ut)return Ct=Ct(w),Ut=wt===""?"."+et(w,0):wt,P(Ct)?(Mt="",Ut!=null&&(Mt=Ut.replace(H,"$&/")+"/"),B(Ct,J,Mt,"",function(re){return re})):Ct!=null&&($(Ct)&&(Ct=Y(Ct,Mt+(Ct.key==null||w&&w.key===Ct.key?"":(""+Ct.key).replace(H,"$&/")+"/")+Ut)),J.push(Ct)),1;Ut=0;var mt=wt===""?".":wt+":";if(P(w))for(var Nt=0;Nt<w.length;Nt++)wt=w[Nt],Vt=mt+et(wt,Nt),Ut+=B(wt,J,Mt,Vt,Ct);else if(Nt=R(w),typeof Nt=="function")for(w=Nt.call(w),Nt=0;!(wt=w.next()).done;)wt=wt.value,Vt=mt+et(wt,Nt++),Ut+=B(wt,J,Mt,Vt,Ct);else if(Vt==="object"){if(typeof w.then=="function")return B(W(w),J,Mt,wt,Ct);throw J=String(w),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return Ut}function dt(w,J,Mt){if(w==null)return w;var wt=[],Ct=0;return B(w,wt,"","",function(Vt){return J.call(Mt,Vt,Ct++)}),wt}function nt(w){if(w._status===-1){var J=w._result,Mt=J();Mt.then(function(wt){(w._status===0||w._status===-1)&&(w._status=1,w._result=wt,Mt.status===void 0&&(Mt.status="fulfilled",Mt.value=wt))},function(wt){(w._status===0||w._status===-1)&&(w._status=2,w._result=wt,Mt.status===void 0&&(Mt.status="rejected",Mt.reason=wt))}),w._status===-1&&(w._status=0,w._result=Mt)}if(w._status===1)return w._result.default;throw w._result}var ut=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function At(w){var J=N.T,Mt={};Mt.types=J!==null?J.types:null,N.T=Mt;try{var wt=w(),Ct=N.S;Ct!==null&&Ct(Mt,wt),typeof wt=="object"&&wt!==null&&typeof wt.then=="function"&&wt.then(M,ut)}catch(Vt){ut(Vt)}finally{J!==null&&Mt.types!==null&&(J.types=Mt.types),N.T=J}}function kt(w){var J=N.T;if(J!==null){var Mt=J.types;Mt===null?J.types=[w]:Mt.indexOf(w)===-1&&Mt.push(w)}else At(kt.bind(null,w))}var ie={map:dt,forEach:function(w,J,Mt){dt(w,function(){J.apply(this,arguments)},Mt)},count:function(w){var J=0;return dt(w,function(){J++}),J},toArray:function(w){return dt(w,function(J){return J})||[]},only:function(w){if(!$(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return he.Activity=_,he.Children=ie,he.Component=D,he.Fragment=i,he.Profiler=u,he.PureComponent=L,he.StrictMode=r,he.Suspense=g,he.ViewTransition=v,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,he.__COMPILER_RUNTIME={__proto__:null,c:function(w){return N.H.useMemoCache(w)}},he.addTransitionType=kt,he.cache=function(w){return function(){return w.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(w,J,Mt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var wt=S({},w.props),Ct=w.key;if(J!=null)for(Vt in J.key!==void 0&&(Ct=""+J.key),J)!tt.call(J,Vt)||Vt==="key"||Vt==="__self"||Vt==="__source"||Vt==="ref"&&J.ref===void 0||(wt[Vt]=J[Vt]);var Vt=arguments.length-2;if(Vt===1)wt.children=Mt;else if(1<Vt){for(var Ut=Array(Vt),mt=0;mt<Vt;mt++)Ut[mt]=arguments[mt+2];wt.children=Ut}return k(w.type,Ct,wt)},he.createContext=function(w){return w={$$typeof:d,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},he.createElement=function(w,J,Mt){var wt,Ct={},Vt=null;if(J!=null)for(wt in J.key!==void 0&&(Vt=""+J.key),J)tt.call(J,wt)&&wt!=="key"&&wt!=="__self"&&wt!=="__source"&&(Ct[wt]=J[wt]);var Ut=arguments.length-2;if(Ut===1)Ct.children=Mt;else if(1<Ut){for(var mt=Array(Ut),Nt=0;Nt<Ut;Nt++)mt[Nt]=arguments[Nt+2];Ct.children=mt}if(w&&w.defaultProps)for(wt in Ut=w.defaultProps,Ut)Ct[wt]===void 0&&(Ct[wt]=Ut[wt]);return k(w,Vt,Ct)},he.createRef=function(){return{current:null}},he.forwardRef=function(w){return{$$typeof:h,render:w}},he.isValidElement=$,he.lazy=function(w){return{$$typeof:x,_payload:{_status:-1,_result:w},_init:nt}},he.memo=function(w,J){return{$$typeof:m,type:w,compare:J===void 0?null:J}},he.startTransition=At,he.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},he.use=function(w){return N.H.use(w)},he.useActionState=function(w,J,Mt){return N.H.useActionState(w,J,Mt)},he.useCallback=function(w,J){return N.H.useCallback(w,J)},he.useContext=function(w){return N.H.useContext(w)},he.useDebugValue=function(){},he.useDeferredValue=function(w,J){return N.H.useDeferredValue(w,J)},he.useEffect=function(w,J){return N.H.useEffect(w,J)},he.useEffectEvent=function(w){return N.H.useEffectEvent(w)},he.useId=function(){return N.H.useId()},he.useImperativeHandle=function(w,J,Mt){return N.H.useImperativeHandle(w,J,Mt)},he.useInsertionEffect=function(w,J){return N.H.useInsertionEffect(w,J)},he.useLayoutEffect=function(w,J){return N.H.useLayoutEffect(w,J)},he.useMemo=function(w,J){return N.H.useMemo(w,J)},he.useOptimistic=function(w,J){return N.H.useOptimistic(w,J)},he.useReducer=function(w,J,Mt){return N.H.useReducer(w,J,Mt)},he.useRef=function(w){return N.H.useRef(w)},he.useState=function(w){return N.H.useState(w)},he.useSyncExternalStore=function(w,J,Mt){return N.H.useSyncExternalStore(w,J,Mt)},he.useTransition=function(){return N.H.useTransition()},he.version="19.3.1",he}var _v;function qp(){return _v||(_v=1,xh.exports=$M()),xh.exports}var oe=qp(),Sh={exports:{}},_l={},yh={exports:{}},Mh={};var vv;function tE(){return vv||(vv=1,(function(o){function e(W,B){var dt=W.length;W.push(B);t:for(;0<dt;){var nt=dt-1>>>1,ut=W[nt];if(0<u(ut,B))W[nt]=B,W[dt]=ut,dt=nt;else break t}}function i(W){return W.length===0?null:W[0]}function r(W){if(W.length===0)return null;var B=W[0],dt=W.pop();if(dt!==B){W[0]=dt;t:for(var nt=0,ut=W.length,At=ut>>>1;nt<At;){var kt=2*(nt+1)-1,ie=W[kt],w=kt+1,J=W[w];if(0>u(ie,dt))w<ut&&0>u(J,ie)?(W[nt]=J,W[w]=dt,nt=w):(W[nt]=ie,W[kt]=dt,nt=kt);else if(w<ut&&0>u(J,dt))W[nt]=J,W[w]=dt,nt=w;else break t}}return B}function u(W,B){var dt=W.sortIndex-B.sortIndex;return dt!==0?dt:W.id-B.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],m=[],x=1,_=null,v=3,T=!1,R=!1,U=!1,S=!1,E=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;function L(W){for(var B=i(m);B!==null;){if(B.callback===null)r(m);else if(B.startTime<=W)r(m),B.sortIndex=B.expirationTime,e(g,B);else break;B=i(m)}}function O(W){if(U=!1,L(W),!R)if(i(g)!==null)R=!0,P||(P=!0,$());else{var B=i(m);B!==null&&et(O,B.startTime-W)}}var P=!1,M=-1,N=5,tt=-1;function k(){return S?!0:!(o.unstable_now()-tt<N)}function Y(){if(S=!1,P){var W=o.unstable_now();tt=W;var B=!0;try{t:{R=!1,U&&(U=!1,D(M),M=-1),T=!0;var dt=v;try{e:{for(L(W),_=i(g);_!==null&&!(_.expirationTime>W&&k());){var nt=_.callback;if(typeof nt=="function"){_.callback=null,v=_.priorityLevel;var ut=nt(_.expirationTime<=W);if(W=o.unstable_now(),typeof ut=="function"){_.callback=ut,L(W),B=!0;break e}_===i(g)&&r(g),L(W)}else r(g);_=i(g)}if(_!==null)B=!0;else{var At=i(m);At!==null&&et(O,At.startTime-W),B=!1}}break t}finally{_=null,v=dt,T=!1}B=void 0}}finally{B?$():P=!1}}}var $;if(typeof F=="function")$=function(){F(Y)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,H=lt.port2;lt.port1.onmessage=Y,$=function(){H.postMessage(null)}}else $=function(){E(Y,0)};function et(W,B){M=E(function(){W(o.unstable_now())},B)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(W){switch(v){case 1:case 2:case 3:var B=3;break;default:B=v}var dt=v;v=B;try{return W()}finally{v=dt}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(W,B){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var dt=v;v=W;try{return B()}finally{v=dt}},o.unstable_scheduleCallback=function(W,B,dt){var nt=o.unstable_now();switch(typeof dt=="object"&&dt!==null?(dt=dt.delay,dt=typeof dt=="number"&&0<dt?nt+dt:nt):dt=nt,W){case 1:var ut=-1;break;case 2:ut=250;break;case 5:ut=1073741823;break;case 4:ut=1e4;break;default:ut=5e3}return ut=dt+ut,W={id:x++,callback:B,priorityLevel:W,startTime:dt,expirationTime:ut,sortIndex:-1},dt>nt?(W.sortIndex=dt,e(m,W),i(g)===null&&W===i(m)&&(U?(D(M),M=-1):U=!0,et(O,dt-nt))):(W.sortIndex=ut,e(g,W),R||T||(R=!0,P||(P=!0,$()))),W},o.unstable_shouldYield=k,o.unstable_wrapCallback=function(W){var B=v;return function(){var dt=v;v=B;try{return W.apply(this,arguments)}finally{v=dt}}}})(Mh)),Mh}var xv;function eE(){return xv||(xv=1,yh.exports=tE()),yh.exports}var Eh={exports:{}},Bn={};var Sv;function nE(){if(Sv)return Bn;Sv=1;var o=qp();function e(x){var _="https://react.dev/errors/"+x;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+x+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(x,_,v){var T=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:T==null?null:T===d?d:""+T,children:x,containerInfo:_,implementation:v}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(x,_){if(x==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Bn.browser=function(x){return{$$typeof:f,_reason:x}},Bn.createPortal=function(x,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(x,_,null,v)},Bn.flushSync=function(x){var _=g.T,v=r.p;try{if(g.T=null,r.p=2,x)return x()}finally{g.T=_,r.p=v,r.d.f()}},Bn.preconnect=function(x,_){typeof x=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,r.d.C(x,_))},Bn.prefetchDNS=function(x){typeof x=="string"&&r.d.D(x)},Bn.preinit=function(x,_){if(typeof x=="string"&&_&&typeof _.as=="string"){var v=_.as,T=m(v,_.crossOrigin),R=typeof _.integrity=="string"?_.integrity:void 0,U=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?r.d.S(x,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:T,integrity:R,fetchPriority:U}):v==="script"&&r.d.X(x,{crossOrigin:T,integrity:R,fetchPriority:U,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Bn.preinitModule=function(x,_){if(typeof x=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=m(_.as,_.crossOrigin);r.d.M(x,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&r.d.M(x)},Bn.preload=function(x,_){if(typeof x=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,T=m(v,_.crossOrigin);r.d.L(x,v,{crossOrigin:T,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Bn.preloadModule=function(x,_){if(typeof x=="string")if(_){var v=m(_.as,_.crossOrigin);r.d.m(x,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else r.d.m(x)},Bn.requestFormReset=function(x){r.d.r(x)},Bn.unstable_batchedUpdates=function(x,_){return x(_)},Bn.useFormState=function(x,_,v){return g.H.useFormState(x,_,v)},Bn.useFormStatus=function(){return g.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var yv;function iE(){if(yv)return Eh.exports;yv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Eh.exports=nE(),Eh.exports}var Mv;function aE(){if(Mv)return _l;Mv=1;var o=eE(),e=qp(),i=iE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return g(l),t;if(c===s)return g(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var p=!1,b=l.child;b;){if(b===a){p=!0,a=l,s=c;break}if(b===s){p=!0,s=l,a=c;break}b=b.sibling}if(!p){for(b=c.child;b;){if(b===a){p=!0,a=c,s=l;break}if(b===s){p=!0,s=c,a=l;break}b=b.sibling}if(!p)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function T(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function R(t){var n=[null,null],a=v(t);return a===null||U(n,t,a.child,{foundSelf:!1}),n}function U(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&U(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var E=null,D=null;function F(t,n,a){return t===a?!0:t===n?(E=t,!0):!1}function L(t,n,a){return t===a?(D=t,!1):t===n?(D!==null&&(E=t),!0):!1}function O(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var M=Object.assign,N=Symbol.for("react.element"),tt=Symbol.for("react.transitional.element"),k=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),et=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),dt=Symbol.for("react.suspense_list"),nt=Symbol.for("react.memo"),ut=Symbol.for("react.lazy"),At=Symbol.for("react.activity"),kt=Symbol.for("react.legacy_hidden"),ie=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),Mt=Symbol.iterator;function wt(t){return t===null||typeof t!="object"?null:(t=Mt&&t[Mt]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Symbol.for("react.client.reference");function Vt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ct?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Y:return"Fragment";case lt:return"Profiler";case $:return"StrictMode";case B:return"Suspense";case dt:return"SuspenseList";case At:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case k:return"Portal";case et:return t.displayName||"Context";case H:return(t._context.displayName||"Context")+".Consumer";case W:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case nt:return n=t.displayName||null,n!==null?n:Vt(t.type)||"Memo";case ut:n=t._payload,t=t._init;try{return Vt(t(n))}catch{}}return null}var Ut=Array.isArray,mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Nt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},ue=[],Ye=-1;function Re(t){return{current:t}}function Te(t){0>Ye||(t.current=ue[Ye],ue[Ye]=null,Ye--)}function le(t,n){Ye++,ue[Ye]=t.current,t.current=n}var tn=Re(null),Ke=Re(null),en=Re(null),pn=Re(null);function mn(t,n){switch(le(en,n),le(Ke,t),le(tn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?E_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=E_(n),t=T_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Te(tn),le(tn,t)}function q(){Te(tn),Te(Ke),Te(en)}function An(t){var n=t.memoizedState;n!==null&&(Qs._currentValue=n.memoizedState,le(pn,t)),n=tn.current;var a=T_(n,t.type);n!==a&&(le(Ke,t),le(tn,a))}function gt(t){Ke.current===t&&(Te(tn),Te(Ke)),pn.current===t&&(Te(pn),Qs._currentValue=re)}var xt,ht;function Wt(t){if(xt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);xt=n&&n[1]||"",ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+xt+t+ht}var bt=!1;function Dt(t,n){if(!t||bt)return"";bt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var Tt=function(){throw Error()};if(Object.defineProperty(Tt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Tt,[])}catch(Yt){var Z=Yt}Reflect.construct(t,[],Tt)}else{try{Tt.call()}catch(Yt){Z=Yt}Tt=!1;try{var st=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Tt=!0,new t}finally{Tt&&(st!==void 0?Object.defineProperty(t.prototype,"props",st):delete t.prototype.props)}}}else{try{throw Error()}catch(Yt){Z=Yt}(Tt=t())&&typeof Tt.catch=="function"&&Tt.catch(function(){})}}catch(Yt){if(Yt&&Z&&typeof Yt.stack=="string")return[Yt.stack,Z.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),p=c[0],b=c[1];if(p&&b){var I=p.split(`
`),j=b.split(`
`);for(l=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;if(s===I.length||l===j.length)for(s=I.length-1,l=j.length-1;1<=s&&0<=l&&I[s]!==j[l];)l--;for(;1<=s&&0<=l;s--,l--)if(I[s]!==j[l]){if(s!==1||l!==1)do if(s--,l--,0>l||I[s]!==j[l]){var ot=`
`+I[s].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=s&&0<=l);break}}}finally{bt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Wt(a):""}function C(t,n){switch(t.tag){case 26:case 27:case 5:return Wt(t.type);case 16:return Wt("Lazy");case 13:return t.child!==n&&n!==null?Wt("Suspense Fallback"):Wt("Suspense");case 19:return Wt("SuspenseList");case 0:case 15:return Dt(t.type,!1);case 11:return Dt(t.type.render,!1);case 1:return Dt(t.type,!0);case 31:return Wt("Activity");case 30:return Wt("ViewTransition");default:return""}}function y(t){try{var n="",a=null;do n+=C(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var K=Object.prototype.hasOwnProperty,Rt=o.unstable_scheduleCallback,vt=o.unstable_cancelCallback,Ot=o.unstable_shouldYield,Gt=o.unstable_requestPaint,pt=o.unstable_now,St=o.unstable_getCurrentPriorityLevel,zt=o.unstable_ImmediatePriority,z=o.unstable_UserBlockingPriority,yt=o.unstable_NormalPriority,_t=o.unstable_LowPriority,Bt=o.unstable_IdlePriority,Pt=o.log,Ht=o.unstable_setDisableYieldValue,ne=null,se=null;function Lt(t){if(typeof Pt=="function"&&Ht(t),se&&typeof se.setStrictMode=="function")try{se.setStrictMode(ne,t)}catch{}}var jt=Math.clz32?Math.clz32:Fe,ge=Math.log,Zt=Math.LN2;function Fe(t){return t>>>=0,t===0?32:31-(ge(t)/Zt|0)|0}var an=256,li=262144,Nr=4194304;function Oi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function us(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,p=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~c,s!==0?l=Oi(s):(p&=b,p!==0?l=Oi(p):a||(a=b&~t,a!==0&&(l=Oi(a))))):(b=s&~c,b!==0?l=Oi(b):p!==0?l=Oi(p):a||(a=s&~t,a!==0&&(l=Oi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function ka(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Eo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-jt(a),l=1<<s;n|=t[s],a&=~l}return n}function ga(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cs(){var t=Nr;return Nr<<=1,(Nr&62914560)===0&&(Nr=4194304),t}function fs(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Xa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ds(t,n,a,s,l,c){var p=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,j=t.hiddenUpdates;for(a=p&~a;0<a;){var ot=31-jt(a),Tt=1<<ot;b[ot]=0,I[ot]=-1;var Z=j[ot];if(Z!==null)for(j[ot]=null,ot=0;ot<Z.length;ot++){var st=Z[ot];st!==null&&(st.lane&=-536870913)}a&=~Tt}s!==0&&To(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(p&~n))}function To(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-jt(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function bo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-jt(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function Wa(t,n){var a=n&-n;return a=(a&42)!==0?1:Ao(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ao(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function hs(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ro(){var t=Nt.p;return t!==0?t:(t=window.event,t===void 0?32:ov(t.type))}function Il(t,n){var a=Nt.p;try{return Nt.p=t,n()}finally{Nt.p=a}}var Pi=Math.random().toString(36).slice(2),yn="__reactFiber$"+Pi,Ln="__reactProps$"+Pi,A="__reactContainer$"+Pi,G="__reactEvents$"+Pi,ct="__reactListeners$"+Pi,at="__reactHandles$"+Pi,rt="__reactResources$"+Pi,It="__reactMarker$"+Pi,Qt="__reactLoad$"+Pi;function Ft(t){delete t[yn],delete t[Ln],delete t[ct],delete t[at]}function qt(t){var n;if(n=t[yn])return n;for(var a=t.parentNode;a;){if(n=a[A]||a[yn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=G_(t);t!==null;){if(a=t[yn])return a;t=G_(t)}return n}t=a,a=t.parentNode}return null}function $t(t){if(t=t[yn]||t[A]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ce(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function _e(t){var n=t[rt];return n||(n=t[rt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Xt(t){t[It]=!0}function Me(t){t[Qt]=void 0}var rn=new Set,Ve={};function Ne(t,n){sn(t,n),sn(t+"Capture",n)}function sn(t,n){for(Ve[t]=n,t=0;t<n.length;t++)rn.add(n[t])}var te=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},Le={};function _a(t){return K.call(Le,t)?!0:K.call(Rn,t)?!1:te.test(t)?Le[t]=!0:(Rn[t]=!0,!1)}var de=!1;function Dr(){var t=de;return de=!1,t}function ui(t,n,a){if(_a(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function yi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ve(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ze(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $e(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(p){a=""+p,c.call(this,p)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function ln(t){if(!t._valueTracker){var n=jn(t)?"checked":"value";t._valueTracker=$e(t,n,""+t[n])}}function Mi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=jn(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Fl=/[\n"\\]/g;function Ei(t){return t.replace(Fl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Zc(t,n,a,s,l,c,p,b){t.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.type=p:t.removeAttribute("type"),n!=null?p==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ze(n)):t.value!==""+ze(n)&&(t.value=""+ze(n)):p!=="submit"&&p!=="reset"||t.removeAttribute("value"),n!=null?p==="number"&&t.value==n?Kc(t,ze(t.value)):Kc(t,ze(n)):a!=null?Kc(t,ze(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ze(b):t.removeAttribute("name")}function dm(t,n,a,s,l,c,p,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){ln(t);return}a=a!=null?""+ze(a):"",n=n!=null?""+ze(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(t.name=p),ln(t)}function Kc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ps(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ze(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function hm(t,n,a){if(n!=null&&(n=""+ze(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ze(a):""}function pm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Ut(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ze(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),ln(t)}function ms(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var xS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function mm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||xS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function gm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",de=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(mm(t,l,s),de=!0)}else for(var c in n)n.hasOwnProperty(c)&&mm(t,c,n[c])}function Qc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var SS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zl(t){return yS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Qi(){}var jc=null;function Jc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var gs=null,_s=null;function _m(t){var n=$t(t);if(n&&(t=n.stateNode)){var a=t[Ln]||null;t:switch(t=n.stateNode,n.type){case"input":if(Zc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ei(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Ln]||null;if(!l)throw Error(r(90));Zc(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Mi(s)}break t;case"textarea":hm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ps(t,!!a.multiple,n,!1)}}}var $c=!1;function vm(t,n,a){if($c)return t(n,a);$c=!0;try{var s=t(n);return s}finally{if($c=!1,(gs!==null||_s!==null)&&(zu(),gs&&(n=gs,t=_s,_s=gs=null,_m(n),t)))for(n=0;n<t.length;n++)_m(t[n])}}function Co(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ln]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tf=!1;if(va)try{var wo={};Object.defineProperty(wo,"passive",{get:function(){tf=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{tf=!1}var qa=null,ef=null,Bl=null;function xm(){if(Bl)return Bl;var t,n=ef,a=n.length,s,l="value"in qa?qa.value:qa.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var p=a-t;for(s=1;s<=p&&n[a-s]===l[c-s];s++);return Bl=l.slice(t,1<s?1-s:void 0)}function Hl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Gl(){return!0}function Sm(){return!1}function Wn(t){function n(a,s,l,c,p){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=p,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Gl:Sm,this.isPropagationStopped=Sm,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),n}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vl=Wn(Ya),No=M({},Ya,{view:0,detail:0}),MS=Wn(No),nf,af,Do,kl=M({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(nf=t.screenX-Do.screenX,af=t.screenY-Do.screenY):af=nf=0,Do=t),nf)},movementY:function(t){return"movementY"in t?t.movementY:af}}),ym=Wn(kl),ES=M({},kl,{dataTransfer:0}),TS=Wn(ES),bS=M({},No,{relatedTarget:0}),rf=Wn(bS),AS=M({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),RS=Wn(AS),CS=M({},Ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),wS=Wn(CS),NS=M({},Ya,{data:0}),Mm=Wn(NS),DS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},US={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},LS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function OS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=LS[t])?!!n[t]:!1}function sf(){return OS}var PS=M({},No,{key:function(t){if(t.key){var n=DS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?US[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sf,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),IS=Wn(PS),FS=M({},kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Em=Wn(FS),zS=M({},Ya,{submitter:0}),BS=Wn(zS),HS=M({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sf}),GS=Wn(HS),VS=M({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),kS=Wn(VS),XS=M({},kl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),WS=Wn(XS),qS=M({},Ya,{newState:0,oldState:0,source:0}),YS=Wn(qS),ZS=[9,13,27,32],of=va&&"CompositionEvent"in window,Uo=null;va&&"documentMode"in document&&(Uo=document.documentMode);var KS=va&&"TextEvent"in window&&!Uo,Tm=va&&(!of||Uo&&8<Uo&&11>=Uo),bm=" ",Am=!1;function Rm(t,n){switch(t){case"keyup":return ZS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var vs=!1;function QS(t,n){switch(t){case"compositionend":return Cm(n);case"keypress":return n.which!==32?null:(Am=!0,bm);case"textInput":return t=n.data,t===bm&&Am?null:t;default:return null}}function jS(t,n){if(vs)return t==="compositionend"||!of&&Rm(t,n)?(t=xm(),Bl=ef=qa=null,vs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Tm&&n.locale!=="ko"?null:n.data;default:return null}}var JS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!JS[t.type]:n==="textarea"}function Nm(t,n,a,s){gs?_s?_s.push(s):_s=[s]:gs=s,n=Xu(n,"onChange"),0<n.length&&(a=new Vl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Lo=null,Oo=null;function $S(t){__(t,0)}function Xl(t){var n=ce(t);if(Mi(n))return t}function Dm(t,n){if(t==="change")return n}var Um=!1;if(va){var lf;if(va){var uf="oninput"in document;if(!uf){var Lm=document.createElement("div");Lm.setAttribute("oninput","return;"),uf=typeof Lm.oninput=="function"}lf=uf}else lf=!1;Um=lf&&(!document.documentMode||9<document.documentMode)}function Om(){Lo&&(Lo.detachEvent("onpropertychange",Pm),Oo=Lo=null)}function Pm(t){if(t.propertyName==="value"&&Xl(Oo)){var n=[];Nm(n,Oo,t,Jc(t)),vm($S,n)}}function ty(t,n,a){t==="focusin"?(Om(),Lo=n,Oo=a,Lo.attachEvent("onpropertychange",Pm)):t==="focusout"&&Om()}function ey(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xl(Oo)}function ny(t,n){if(t==="click")return Xl(n)}function iy(t,n){if(t==="input"||t==="change")return Xl(n)}function ay(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ci=typeof Object.is=="function"?Object.is:ay;function Po(t,n){if(ci(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!K.call(n,l)||!ci(t[l],n[l]))return!1}return!0}function cf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Fm(t,n){var a=Im(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Im(a)}}function zm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?zm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=cf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=cf(t.document)}return n}function ff(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var ry=va&&"documentMode"in document&&11>=document.documentMode,xs=null,df=null,Io=null,hf=!1;function Hm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hf||xs==null||xs!==cf(s)||(s=xs,"selectionStart"in s&&ff(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Io&&Po(Io,s)||(Io=s,s=Xu(df,"onSelect"),0<s.length&&(n=new Vl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=xs)))}function Ur(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ss={animationend:Ur("Animation","AnimationEnd"),animationiteration:Ur("Animation","AnimationIteration"),animationstart:Ur("Animation","AnimationStart"),transitionrun:Ur("Transition","TransitionRun"),transitionstart:Ur("Transition","TransitionStart"),transitioncancel:Ur("Transition","TransitionCancel"),transitionend:Ur("Transition","TransitionEnd")},pf={},Gm={};va&&(Gm=document.createElement("div").style,"AnimationEvent"in window||(delete Ss.animationend.animation,delete Ss.animationiteration.animation,delete Ss.animationstart.animation),"TransitionEvent"in window||delete Ss.transitionend.transition);function Lr(t){if(pf[t])return pf[t];if(!Ss[t])return t;var n=Ss[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Gm)return pf[t]=n[a];return t}var Vm=Lr("animationend"),km=Lr("animationiteration"),Xm=Lr("animationstart"),sy=Lr("transitionrun"),oy=Lr("transitionstart"),ly=Lr("transitioncancel"),Wm=Lr("transitionend"),qm=new Map,mf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mf.push("scrollEnd");function Ii(t,n){qm.set(t,n),Ne(n,[t])}var uy=0;function xa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Hi.identifierPrefix;var a=uy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Ym(t){if(t==null||typeof t=="string")return t;var n=null,a=Hs;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function Sa(t,n){return t=Ym(t),n=Ym(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Wl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ti=[],ys=0,gf=0;function ql(){for(var t=ys,n=gf=ys=0;n<t;){var a=Ti[n];Ti[n++]=null;var s=Ti[n];Ti[n++]=null;var l=Ti[n];Ti[n++]=null;var c=Ti[n];if(Ti[n++]=null,s!==null&&l!==null){var p=s.pending;p===null?l.next=l:(l.next=p.next,p.next=l),s.pending=l}c!==0&&Zm(a,l,c)}}function Yl(t,n,a,s){Ti[ys++]=t,Ti[ys++]=n,Ti[ys++]=a,Ti[ys++]=s,gf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function _f(t,n,a,s){return Yl(t,n,a,s),Zl(t)}function Or(t,n){return Yl(t,null,null,n),Zl(t)}function Zm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-jt(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function Zl(t){if(50<al)throw al=0,Fu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ms={};function cy(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,n,a,s){return new cy(t,n,a,s)}function vf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ya(t,n){var a=t.alternate;return a===null?(a=Jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Km(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Kl(t,n,a,s,l,c){var p=0;if(s=t,typeof s=="function")vf(s)&&(p=1);else if(typeof s=="string")p=zM(t,a,tn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case At:return t=Jn(31,a,n,l),t.elementType=At,t.lanes=c,t;case Y:return Pr(a.children,l,c,n);case $:p=8,l|=24;break;case lt:return t=Jn(12,a,n,l|2),t.elementType=lt,t.lanes=c,t;case B:return t=Jn(13,a,n,l),t.elementType=B,t.lanes=c,t;case dt:return t=Jn(19,a,n,l),t.elementType=dt,t.lanes=c,t;case kt:case w:return t=l|32,t=Jn(30,a,n,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case et:p=10;break t;case H:p=9;break t;case W:p=11;break t;case nt:p=14;break t;case ut:p=16,s=null;break t}p=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Jn(p,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function Pr(t,n,a,s){return t=Jn(7,t,s,n),t.lanes=a,t}function xf(t,n,a){return t=Jn(6,t,null,n),t.lanes=a,t}function Qm(t){var n=Jn(18,null,null,0);return n.stateNode=t,n}function Sf(t,n,a){return n=Jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var jm=new WeakMap;function bi(t,n){if(typeof t=="object"&&t!==null){var a=jm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:y(n)},jm.set(t,n),n)}return{value:t,source:n,stack:y(n)}}var Es=[],Ts=0,Ql=null,Fo=0,Ai=[],Ri=0,Za=null,ji=1,Ji="";function Ma(t,n){Es[Ts++]=Fo,Es[Ts++]=Ql,Ql=t,Fo=n}function Jm(t,n,a){Ai[Ri++]=ji,Ai[Ri++]=Ji,Ai[Ri++]=Za,Za=t;var s=ji;t=Ji;var l=32-jt(s)-1;s&=~(1<<l),a+=1;var c=32-jt(n)+l;if(30<c){var p=l-l%5;c=(s&(1<<p)-1).toString(32),s>>=p,l-=p,ji=1<<32-jt(n)+l|a<<l|s,Ji=c+t}else ji=1<<c|a<<l|s,Ji=t}function jl(t){t.return!==null&&(Ma(t,1),Jm(t,1,0))}function yf(t){for(;t===Ql;)Ql=Es[--Ts],Es[Ts]=null,Fo=Es[--Ts],Es[Ts]=null;for(;t===Za;)Za=Ai[--Ri],Ai[Ri]=null,Ji=Ai[--Ri],Ai[Ri]=null,ji=Ai[--Ri],Ai[Ri]=null}function $m(t,n){Ai[Ri++]=ji,Ai[Ri++]=Ji,Ai[Ri++]=Za,ji=n.id,Ji=n.overflow,Za=t}var Cn=null,je=null,Ee=!1,Ka=null,Ci=!1,Mf=Error(r(519));function Qa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zo(bi(n,t)),Mf}function tg(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[yn]=t,n[Ln]=s,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<sl.length;a++)Ae(sl[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),dm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),pm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||y_(n.textContent,a)?(s.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),s.onScroll!=null&&Ae("scroll",n),s.onScrollEnd!=null&&Ae("scrollend",n),s.onClick!=null&&(n.onclick=Qi),n=!0):n=!1,n||Qa(t,!0)}function Jl(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:Cn=Cn.return}}function bs(t){if(t!==Cn)return!1;if(!Ee)return Jl(t),Ee=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Jd(t.type,t.memoizedProps)),a=!a),a&&je&&Qa(t),Jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));je=H_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));je=H_(t)}else n===27?(n=je,dr(t.type)?(t=oh,oh=null,je=t):je=n):je=Cn?Ni(t.stateNode.nextSibling):null;return!0}function Ir(){je=Cn=null,Ee=!1}function Ef(){var t=Ka;return t!==null&&(ei===null?ei=t:ei.push.apply(ei,t),Ka=null),t}function zo(t){Ka===null?Ka=[t]:Ka.push(t)}var Tf=Re(null),Fr=null,Ea=null;function ja(t,n,a){le(Tf,n._currentValue),n._currentValue=a}function Ta(t){t._currentValue=Tf.current,Te(Tf)}function $l(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function bf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var p=l.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=l;for(var I=0;I<n.length;I++)if(b.context===n[I]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),$l(c.return,a,t),s||(p=null);break t}c=b.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(r(341));p.lanes|=a,c=p.alternate,c!==null&&(c.lanes|=a),$l(p,a,t),p=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,p=l.alternate,p!==null&&(p.lanes|=a),$l(l.return,a,t),p=l.child,p=p!==null?p.sibling:null):p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===t){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function zr(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(r(387));if(p=p.memoizedProps,p!==null){var b=l.type;ci(l.pendingProps.value,p.value)||(t!==null?t.push(b):t=[b])}}else if(l===pn.current){if(p=l.alternate,p===null)throw Error(r(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Qs):t=[Qs])}l=l.return}return t!==null&&bf(n,t,a,s),n.flags|=262144,t!==null}function tu(t){for(t=t.firstContext;t!==null;){if(!ci(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Br(t){Fr=t,Ea=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function On(t){return eg(Fr,t)}function eu(t,n){return Fr===null&&Br(t),eg(t,n)}function eg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ea===null){if(t===null)throw Error(r(308));Ea=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ea=Ea.next=n;return a}var fy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},dy=o.unstable_scheduleCallback,hy=o.unstable_NormalPriority,gn={$$typeof:et,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Af(){return{controller:new fy,data:new Map,refCount:0}}function Bo(t){t.refCount--,t.refCount===0&&dy(hy,function(){t.controller.abort()})}function ng(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Ho=null;function py(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Go=null,Rf=0,Hr=0,As=null;function my(t,n){if(Go===null){var a=Go=[];Rf=0,Hr=kd(),As={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Rf++,n.then(ig,ig),n}function ig(){if(--Rf===0&&(Ho=null,Go!==null)){As!==null&&(As.status="fulfilled");var t=Go;Go=null,Hr=0,As=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function gy(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var ag=mt.S;mt.S=function(t,n){if(Q0=pt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&my(t,n),Ho!==null)for(var a=Xs;a!==null;)ng(a,Ho),a=a.next;if(a=t.types,a!==null){for(var s=Xs;s!==null;)ng(s,a),s=s.next;if(Hr!==0){s=Ho,s===null&&(s=Ho=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}ag!==null&&ag(t,n)};var Gr=Re(null);function Cf(){var t=Gr.current;return t!==null?t:Qe.pooledCache}function nu(t,n){n===null?le(Gr,Gr.current):le(Gr,n.pool)}function rg(){var t=Cf();return t===null?null:{parent:gn._currentValue,pool:t}}var Rs=Error(r(460)),wf=Error(r(474)),iu=Error(r(542)),au={then:function(){}};function sg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function og(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Qi,Qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ug(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Qi,Qi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ug(t),t}throw kr=n,Rs}}function Vr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(kr=a,Rs):a}}var kr=null;function lg(){if(kr===null)throw Error(r(459));var t=kr;return kr=null,t}function ug(t){if(t===Rs||t===iu)throw Error(r(483))}var Cs=null,Vo=0;function ru(t){var n=Vo;return Vo+=1,Cs===null&&(Cs=[]),og(Cs,t,n)}function Ja(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function su(t,n){throw n.$$typeof===N?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function cg(t){function n(Q,V){if(t){var it=Q.deletions;it===null?(Q.deletions=[V],Q.flags|=16):it.push(V)}}function a(Q,V){if(!t)return null;for(;V!==null;)n(Q,V),V=V.sibling;return null}function s(Q){for(var V=new Map;Q!==null;)Q.key===null?V.set(Q.index,Q):V.set(Q.key,Q),Q=Q.sibling;return V}function l(Q,V){return Q=ya(Q,V),Q.index=0,Q.sibling=null,Q}function c(Q,V,it){return Q.index=it,t?(it=Q.alternate,it!==null?(it=it.index,it<V?(Q.flags|=2,V):it):(Q.flags|=134217730,V)):(Q.flags|=1048576,V)}function p(Q){return t&&Q.alternate===null&&(Q.flags|=134217730),Q}function b(Q,V,it,Et){return V===null||V.tag!==6?(V=xf(it,Q.mode,Et),V.return=Q,V):(V=l(V,it),V.return=Q,V)}function I(Q,V,it,Et){var Jt=it.type;return Jt===Y?(Q=ot(Q,V,it.props.children,Et,it.key),Ja(Q,it),Q):V!==null&&(V.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===ut&&Vr(Jt)===V.type)?(V=l(V,it.props),Ja(V,it),V.return=Q,V):(V=Kl(it.type,it.key,it.props,null,Q.mode,Et),Ja(V,it),V.return=Q,V)}function j(Q,V,it,Et){return V===null||V.tag!==4||V.stateNode.containerInfo!==it.containerInfo||V.stateNode.implementation!==it.implementation?(V=Sf(it,Q.mode,Et),V.return=Q,V):(V=l(V,it.children||[]),V.return=Q,V)}function ot(Q,V,it,Et,Jt){return V===null||V.tag!==7?(V=Pr(it,Q.mode,Et,Jt),V.return=Q,V):(V=l(V,it),V.return=Q,V)}function Tt(Q,V,it){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=xf(""+V,Q.mode,it),V.return=Q,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case tt:return it=Kl(V.type,V.key,V.props,null,Q.mode,it),Ja(it,V),it.return=Q,it;case k:return V=Sf(V,Q.mode,it),V.return=Q,V;case ut:return V=Vr(V),Tt(Q,V,it)}if(Ut(V)||wt(V))return V=Pr(V,Q.mode,it,null),V.return=Q,V;if(typeof V.then=="function")return Tt(Q,ru(V),it);if(V.$$typeof===et)return Tt(Q,eu(Q,V),it);su(Q,V)}return null}function Z(Q,V,it,Et){var Jt=V!==null?V.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return Jt!==null?null:b(Q,V,""+it,Et);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case tt:return it.key===Jt?I(Q,V,it,Et):null;case k:return it.key===Jt?j(Q,V,it,Et):null;case ut:return it=Vr(it),Z(Q,V,it,Et)}if(Ut(it)||wt(it))return Jt!==null?null:ot(Q,V,it,Et,null);if(typeof it.then=="function")return Z(Q,V,ru(it),Et);if(it.$$typeof===et)return Z(Q,V,eu(Q,it),Et);su(Q,it)}return null}function st(Q,V,it,Et,Jt){if(typeof Et=="string"&&Et!==""||typeof Et=="number"||typeof Et=="bigint")return Q=Q.get(it)||null,b(V,Q,""+Et,Jt);if(typeof Et=="object"&&Et!==null){switch(Et.$$typeof){case tt:return Q=Q.get(Et.key===null?it:Et.key)||null,I(V,Q,Et,Jt);case k:return Q=Q.get(Et.key===null?it:Et.key)||null,j(V,Q,Et,Jt);case ut:return Et=Vr(Et),st(Q,V,it,Et,Jt)}if(Ut(Et)||wt(Et))return Q=Q.get(it)||null,ot(V,Q,Et,Jt,null);if(typeof Et.then=="function")return st(Q,V,it,ru(Et),Jt);if(Et.$$typeof===et)return st(Q,V,it,eu(V,Et),Jt);su(V,Et)}return null}function Yt(Q,V,it,Et){for(var Jt=null,we=null,ae=V,fe=V=0,xn=null;ae!==null&&fe<it.length;fe++){ae.index>fe?(xn=ae,ae=null):xn=ae.sibling;var Oe=Z(Q,ae,it[fe],Et);if(Oe===null){ae===null&&(ae=xn);break}t&&ae&&Oe.alternate===null&&n(Q,ae),V=c(Oe,V,fe),we===null?Jt=Oe:we.sibling=Oe,we=Oe,ae=xn}if(fe===it.length)return a(Q,ae),Ee&&Ma(Q,fe),Jt;if(ae===null){for(;fe<it.length;fe++)ae=Tt(Q,it[fe],Et),ae!==null&&(V=c(ae,V,fe),we===null?Jt=ae:we.sibling=ae,we=ae);return Ee&&Ma(Q,fe),Jt}for(ae=s(ae);fe<it.length;fe++)xn=st(ae,Q,fe,it[fe],Et),xn!==null&&(t&&(Oe=xn.alternate,Oe!==null&&ae.delete(Oe.key===null?fe:Oe.key)),V=c(xn,V,fe),we===null?Jt=xn:we.sibling=xn,we=xn);return t&&ae.forEach(function(_r){return n(Q,_r)}),Ee&&Ma(Q,fe),Jt}function ee(Q,V,it,Et){if(it==null)throw Error(r(151));for(var Jt=null,we=null,ae=V,fe=V=0,xn=null,Oe=it.next();ae!==null&&!Oe.done;fe++,Oe=it.next()){ae.index>fe?(xn=ae,ae=null):xn=ae.sibling;var _r=Z(Q,ae,Oe.value,Et);if(_r===null){ae===null&&(ae=xn);break}t&&ae&&_r.alternate===null&&n(Q,ae),V=c(_r,V,fe),we===null?Jt=_r:we.sibling=_r,we=_r,ae=xn}if(Oe.done)return a(Q,ae),Ee&&Ma(Q,fe),Jt;if(ae===null){for(;!Oe.done;fe++,Oe=it.next())Oe=Tt(Q,Oe.value,Et),Oe!==null&&(V=c(Oe,V,fe),we===null?Jt=Oe:we.sibling=Oe,we=Oe);return Ee&&Ma(Q,fe),Jt}for(ae=s(ae);!Oe.done;fe++,Oe=it.next())Oe=st(ae,Q,fe,Oe.value,Et),Oe!==null&&(t&&(xn=Oe.alternate,xn!==null&&ae.delete(xn.key===null?fe:xn.key)),V=c(Oe,V,fe),we===null?Jt=Oe:we.sibling=Oe,we=Oe);return t&&ae.forEach(function(QM){return n(Q,QM)}),Ee&&Ma(Q,fe),Jt}function Se(Q,V,it,Et){if(typeof it=="object"&&it!==null&&it.type===Y&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case tt:t:{for(var Jt=it.key;V!==null;){if(V.key===Jt){if(Jt=it.type,Jt===Y){if(V.tag===7){a(Q,V.sibling),Et=l(V,it.props.children),Ja(Et,it),Et.return=Q,Q=Et;break t}}else if(V.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===ut&&Vr(Jt)===V.type){a(Q,V.sibling),Et=l(V,it.props),Ja(Et,it),Et.return=Q,Q=Et;break t}a(Q,V);break}else n(Q,V);V=V.sibling}it.type===Y?(Et=Pr(it.props.children,Q.mode,Et,it.key),Ja(Et,it),Et.return=Q,Q=Et):(Et=Kl(it.type,it.key,it.props,null,Q.mode,Et),Ja(Et,it),Et.return=Q,Q=Et)}return p(Q);case k:t:{for(Jt=it.key;V!==null;){if(V.key===Jt)if(V.tag===4&&V.stateNode.containerInfo===it.containerInfo&&V.stateNode.implementation===it.implementation){a(Q,V.sibling),Et=l(V,it.children||[]),Et.return=Q,Q=Et;break t}else{a(Q,V);break}else n(Q,V);V=V.sibling}Et=Sf(it,Q.mode,Et),Et.return=Q,Q=Et}return p(Q);case ut:return it=Vr(it),Se(Q,V,it,Et)}if(Ut(it))return Yt(Q,V,it,Et);if(wt(it)){if(Jt=wt(it),typeof Jt!="function")throw Error(r(150));return it=Jt.call(it),ee(Q,V,it,Et)}if(typeof it.then=="function")return Se(Q,V,ru(it),Et);if(it.$$typeof===et)return Se(Q,V,eu(Q,it),Et);su(Q,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,V!==null&&V.tag===6?(a(Q,V.sibling),Et=l(V,it),Et.return=Q,Q=Et):(a(Q,V),Et=xf(it,Q.mode,Et),Et.return=Q,Q=Et),p(Q)):a(Q,V)}return function(Q,V,it,Et){try{Vo=0;var Jt=Se(Q,V,it,Et);return Cs=null,Jt}catch(ae){if(ae===Rs||ae===iu)throw ae;var we=Jn(29,ae,null,Q.mode);return we.lanes=Et,we.return=Q,we}}}var Xr=cg(!0),fg=cg(!1),$a=!1;function Nf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function tr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function er(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Be&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Zl(t),Zm(t,null,a),n}return Yl(t,s,n,a),Zl(t)}function ko(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,bo(t,a)}}function Uf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var p={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=p:c=c.next=p,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Lf=!1;function Xo(){if(Lf){var t=As;if(t!==null)throw t}}function Wo(t,n,a,s){Lf=!1;var l=t.updateQueue;$a=!1;var c=l.firstBaseUpdate,p=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var I=b,j=I.next;I.next=null,p===null?c=j:p.next=j,p=I;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,b=ot.lastBaseUpdate,b!==p&&(b===null?ot.firstBaseUpdate=j:b.next=j,ot.lastBaseUpdate=I))}if(c!==null){var Tt=l.baseState;p=0,ot=j=I=null,b=c;do{var Z=b.lane&-536870913,st=Z!==b.lane;if(st?(Ce&Z)===Z:(s&Z)===Z){Z!==0&&Z===Hr&&(Lf=!0),ot!==null&&(ot=ot.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Yt=t,ee=b;Z=n;var Se=a;switch(ee.tag){case 1:if(Yt=ee.payload,typeof Yt=="function"){Tt=Yt.call(Se,Tt,Z);break t}Tt=Yt;break t;case 3:Yt.flags=Yt.flags&-65537|128;case 0:if(Yt=ee.payload,Z=typeof Yt=="function"?Yt.call(Se,Tt,Z):Yt,Z==null)break t;Tt=M({},Tt,Z);break t;case 2:$a=!0}}Z=b.callback,Z!==null&&(t.flags|=64,st&&(t.flags|=8192),st=l.callbacks,st===null?l.callbacks=[Z]:st.push(Z))}else st={lane:Z,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ot===null?(j=ot=st,I=Tt):ot=ot.next=st,p|=Z;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;st=b,b=st.next,st.next=null,l.lastBaseUpdate=st,l.shared.pending=null}}while(!0);ot===null&&(I=Tt),l.baseState=I,l.firstBaseUpdate=j,l.lastBaseUpdate=ot,c===null&&(l.shared.lanes=0),lr|=p,t.lanes=p,t.memoizedState=Tt}}function dg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function hg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)dg(a[t],n)}var nr=Re(null),ou=Re(0);function pg(t,n){t=wa,le(ou,t),le(nr,n),wa=t|n.baseLanes}function Of(){le(ou,wa),le(nr,nr.current)}function Pf(){wa=ou.current,Te(nr),Te(ou)}var Pn=Re(null),Gn=null;function ir(t){var n=t.alternate;le(In,In.current&1),le(Pn,t),Gn===null&&(n===null||nr.current!==null||n.memoizedState!==null)&&(Gn=t)}function If(t){le(In,In.current),le(Pn,t),Gn===null&&(Gn=t)}function mg(t){t.tag===22?(le(In,In.current),le(Pn,t),Gn===null&&(Gn=t)):ar()}function ar(){le(In,In.current),le(Pn,Pn.current)}function fi(t){Te(Pn),Gn===t&&(Gn=null),Te(In)}var In=Re(0);function qo(t,n){le(Pn,Pn.current),le(In,n)}function Ff(t){Te(In),Te(Pn),Gn===t&&(Gn=null)}function lu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||rh(a)||sh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,xe=null,Ze=null,_n=null,uu=!1,ws=!1,Wr=!1,cu=0,Yo=0,Ns=null,_y=0;function un(){throw Error(r(321))}function zf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ci(t[a],n[a]))return!1;return!0}function Bf(t,n,a,s,l,c){return ba=c,xe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,mt.H=t===null||t.memoizedState===null?Jg:$g,Wr=!1,c=a(s,l),Wr=!1,ws&&(c=_g(n,a,s,l)),gg(t),c}function gg(t){mt.H=_u;var n=Ze!==null&&Ze.next!==null;if(ba=0,_n=Ze=xe=null,uu=!1,Yo=0,Ns=null,n)throw Error(r(300));t===null||vn||(t=t.dependencies,t!==null&&tu(t)&&(vn=!0))}function _g(t,n,a,s){xe=t;var l=0;do{if(ws&&(Ns=null),Yo=0,ws=!1,25<=l)throw Error(r(301));if(l+=1,_n=Ze=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}mt.H=by,c=n(a,s)}while(ws);return c}function vy(){var t=mt.H,n=t.useState()[0];return n=typeof n.then=="function"?Zo(n):n,t=t.useState()[0],(Ze!==null?Ze.memoizedState:null)!==t&&(xe.flags|=1024),n}function Hf(){var t=cu!==0;return cu=0,t}function Gf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Vf(t){if(uu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}uu=!1}ba=0,_n=Ze=xe=null,ws=!1,Yo=cu=0,Ns=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?xe.memoizedState=_n=t:_n=_n.next=t,_n}function hn(){if(Ze===null){var t=xe.alternate;t=t!==null?t.memoizedState:null}else t=Ze.next;var n=_n===null?xe.memoizedState:_n.next;if(n!==null)_n=n,Ze=t;else{if(t===null)throw xe.alternate===null?Error(r(467)):Error(r(310));Ze=t,t={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},_n===null?xe.memoizedState=_n=t:_n=_n.next=t}return _n}function fu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zo(t){var n=Yo;return Yo+=1,Ns===null&&(Ns=[]),t=og(Ns,t,n),n=xe,(_n===null?n.memoizedState:_n.next)===null&&(n=n.alternate,mt.H=n===null||n.memoizedState===null?Jg:$g),t}function du(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Zo(t);if(t.$$typeof===J)return;if(t.$$typeof===et)return On(t)}throw Error(r(438,String(t)))}function kf(t){var n=null,a=xe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=xe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=fu(),xe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ie;return n.index++,a}function Aa(t,n){return typeof n=="function"?n(t):n}function hu(t){var n=hn();return Xf(n,Ze,t)}function Xf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var p=l.next;l.next=c.next,c.next=p}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var b=p=null,I=null,j=n,ot=!1;do{var Tt=j.lane&-536870913;if(Tt!==j.lane?(Ce&Tt)===Tt:(ba&Tt)===Tt){var Z=j.revertLane;if(Z===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),Tt===Hr&&(ot=!0);else if((ba&Z)===Z){j=j.next,Z===Hr&&(ot=!0);continue}else Tt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(b=I=Tt,p=c):I=I.next=Tt,xe.lanes|=Z,lr|=Z;Tt=j.action,Wr&&a(c,Tt),c=j.hasEagerState?j.eagerState:a(c,Tt)}else Z={lane:Tt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(b=I=Z,p=c):I=I.next=Z,xe.lanes|=Tt,lr|=Tt;j=j.next}while(j!==null&&j!==n);if(I===null?p=c:I.next=b,!ci(c,t.memoizedState)&&(vn=!0,ot&&(a=As,a!==null)))throw a;t.memoizedState=c,t.baseState=p,t.baseQueue=I,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Wf(t){var n=hn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var p=l=l.next;do c=t(c,p.action),p=p.next;while(p!==l);ci(c,n.memoizedState)||(vn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function vg(t,n,a){var s=xe,l=hn(),c=Ee;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var p=!ci((Ze||l).memoizedState,a);if(p&&(l.memoizedState=a,vn=!0),l=l.queue,Zf(yg.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||p||_n!==null&&(_n.memoizedState.tag&1)!==0,Ds(t?9:8,{destroy:void 0},Sg.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Qe===null)throw Error(r(349));c||(ba&127)!==0||xg(s,n,a)}return a}function xg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=xe.updateQueue,n===null?(n=fu(),xe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Sg(t,n,a,s){n.value=a,n.getSnapshot=s,Mg(n)&&Eg(t)}function yg(t,n,a){return a(function(){Mg(n)&&Eg(t)})}function Mg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ci(t,a)}catch{return!0}}function Eg(t){var n=Or(t,2);n!==null&&ni(n,t,2)}function qf(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Wr){Lt(!0);try{a()}finally{Lt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},n}function Tg(t,n,a,s){return t.baseState=a,Xf(t,Ze,typeof s=="function"?s:Aa)}function xy(t,n,a,s,l){if(gu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){c.listeners.push(p)}};mt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,bg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function bg(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=mt.T,p={};p.types=c!==null?c.types:null,mt.T=p;try{var b=a(l,s),I=mt.S;I!==null&&I(p,b),Ag(t,n,b)}catch(j){Yf(t,n,j)}finally{c!==null&&p.types!==null&&(c.types=p.types),mt.T=c}}else try{c=a(l,s),Ag(t,n,c)}catch(j){Yf(t,n,j)}}function Ag(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Rg(t,n,s)},function(s){return Yf(t,n,s)}):Rg(t,n,a)}function Rg(t,n,a){n.status="fulfilled",n.value=a,Cg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,bg(t,a)))}function Yf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Cg(n),n=n.next;while(n!==s)}t.action=null}function Cg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function wg(t,n){return n}function Ng(t,n){if(Ee){var a=Qe.formState;if(a!==null){t:{var s=xe;if(Ee){if(je){e:{for(var l=je,c=Ci;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ni(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){je=Ni(l.nextSibling),s=l.data==="F!";break t}}Qa(s)}s=!1}s&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wg,lastRenderedState:n},a.queue=s,a=Kg.bind(null,xe,s),s.dispatch=a,s=qf(!1),c=$f.bind(null,xe,!1,s.queue),s=qn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=xy.bind(null,xe,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function Dg(t){var n=hn();return Ug(n,Ze,t)}function Ug(t,n,a){if(n=Xf(t,n,wg)[0],t=hu(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Zo(n)}catch(p){throw p===Rs?iu:p}else s=n;n=hn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(xe.flags|=2048,Ds(9,{destroy:void 0},Sy.bind(null,l,a),null)),[s,c,t]}function Sy(t,n){t.action=n}function Lg(t){var n=hn(),a=Ze;if(a!==null)return Ug(n,a,t);hn(),n=n.memoizedState,a=hn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Ds(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=xe.updateQueue,n===null&&(n=fu(),xe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Og(){return hn().memoizedState}function pu(t,n,a,s){var l=qn();xe.flags|=t,l.memoizedState=Ds(1|n,{destroy:void 0},a,s===void 0?null:s)}function mu(t,n,a,s){var l=hn();s=s===void 0?null:s;var c=l.memoizedState.inst;Ze!==null&&s!==null&&zf(s,Ze.memoizedState.deps)?l.memoizedState=Ds(n,c,a,s):(xe.flags|=t,l.memoizedState=Ds(1|n,c,a,s))}function Pg(t,n){pu(8390656,8,t,n)}function Zf(t,n){mu(2048,8,t,n)}function yy(t){xe.flags|=4;var n=xe.updateQueue;if(n===null)n=fu(),xe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Ig(t){var n=hn().memoizedState;return yy({ref:n,nextImpl:t}),function(){if((Be&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Fg(t,n){return mu(4,2,t,n)}function zg(t,n){return mu(4,4,t,n)}function Bg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Hg(t,n,a){a=a!=null?a.concat([t]):null,mu(4,4,Bg.bind(null,n,t),a)}function Kf(){}function Gg(t,n){var a=hn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&zf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Vg(t,n){var a=hn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&zf(n,s[1]))return s[0];if(s=t(),Wr){Lt(!0);try{t()}finally{Lt(!1)}}return a.memoizedState=[s,n],s}function Qf(t,n,a){return a===void 0||(ba&1073741824)!==0&&(Ce&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=J0(),xe.lanes|=t,lr|=t,a)}function kg(t,n,a,s){return ci(a,n)?a:nr.current!==null?(t=Qf(t,a,s),ci(t,n)||(vn=!0),t):(ba&106)===0||(ba&1073741824)!==0&&(Ce&261930)===0?(vn=!0,t.memoizedState=a):(t=J0(),xe.lanes|=t,lr|=t,n)}function Xg(t,n,a,s,l){var c=Nt.p;Nt.p=c!==0&&8>c?c:8;var p=mt.T,b={};b.types=p!==null?p.types:null,mt.T=b,$f(t,!1,n,a);try{var I=l(),j=mt.S;if(j!==null&&j(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ot=gy(I,s);Ko(t,n,ot,mi(t))}else Ko(t,n,s,mi(t))}catch(Tt){Ko(t,n,{then:function(){},status:"rejected",reason:Tt},mi())}finally{Nt.p=c,p!==null&&b.types!==null&&(p.types=b.types),mt.T=p}}function My(){}function jf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=Wg(t).queue;Xg(t,l,n,re,a===null?My:function(){return qg(t),a(s)})}function Wg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function qg(t){var n=Wg(t);n.next===null&&(n=t.alternate.memoizedState),Ko(t,n.next.queue,{},mi())}function Jf(){return On(Qs)}function Yg(){return hn().memoizedState}function Zg(){return hn().memoizedState}function Ey(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();t=tr(a);var s=er(n,t,a);s!==null&&(ni(s,n,a),ko(s,n,a)),n={cache:Af()},t.payload=n;return}n=n.return}}function Ty(t,n,a){var s=mi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gu(t)?Qg(n,a):(a=_f(t,n,a,s),a!==null&&(ni(a,t,s),jg(a,n,s)))}function Kg(t,n,a){var s=mi();Ko(t,n,a,s)}function Ko(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gu(t))Qg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var p=n.lastRenderedState,b=c(p,a);if(l.hasEagerState=!0,l.eagerState=b,ci(b,p))return Yl(t,n,l,0),Qe===null&&ql(),!1}catch{}if(a=_f(t,n,l,s),a!==null)return ni(a,t,s),jg(a,n,s),!0}return!1}function $f(t,n,a,s){if(s={lane:2,revertLane:kd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},gu(t)){if(n)throw Error(r(479))}else n=_f(t,a,s,2),n!==null&&ni(n,t,2)}function gu(t){var n=t.alternate;return t===xe||n!==null&&n===xe}function Qg(t,n){ws=uu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function jg(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,bo(t,a)}}var _u={readContext:On,use:du,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},Jg={readContext:On,use:du,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:On,useEffect:Pg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,pu(4194308,4,Bg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return pu(4194308,4,t,n)},useInsertionEffect:function(t,n){pu(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var s=t();if(Wr){Lt(!0);try{t()}finally{Lt(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=qn();if(a!==void 0){var l=a(n);if(Wr){Lt(!0);try{a(n)}finally{Lt(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=Ty.bind(null,xe,t),[s.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=qf(t);var n=t.queue,a=Kg.bind(null,xe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Kf,useDeferredValue:function(t,n){var a=qn();return Qf(a,t,n)},useTransition:function(){var t=qf(!1);return t=Xg.bind(null,xe,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=xe,l=qn();if(Ee){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Qe===null)throw Error(r(349));(Ce&127)!==0||xg(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,Pg(yg.bind(null,s,c,t),[t]),s.flags|=2048,Ds(9,{destroy:void 0},Sg.bind(null,s,c,a,n),null),a},useId:function(){var t=qn(),n=Qe.identifierPrefix;if(Ee){var a=Ji,s=ji;a=(s&~(1<<32-jt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=_y++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Jf,useFormState:Ng,useActionState:Ng,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=$f.bind(null,xe,!0,a),a.dispatch=n,[t,n]},useMemoCache:kf,useCacheRefresh:function(){return qn().memoizedState=Ey.bind(null,xe)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((Be&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},$g={readContext:On,use:du,useCallback:Gg,useContext:On,useEffect:Zf,useImperativeHandle:Hg,useInsertionEffect:Fg,useLayoutEffect:zg,useMemo:Vg,useReducer:hu,useRef:Og,useState:function(){return hu(Aa)},useDebugValue:Kf,useDeferredValue:function(t,n){var a=hn();return kg(a,Ze.memoizedState,t,n)},useTransition:function(){var t=hu(Aa)[0],n=hn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:vg,useId:Yg,useHostTransitionStatus:Jf,useFormState:Dg,useActionState:Dg,useOptimistic:function(t,n){var a=hn();return Tg(a,Ze,t,n)},useMemoCache:kf,useCacheRefresh:Zg,useEffectEvent:Ig},by={readContext:On,use:du,useCallback:Gg,useContext:On,useEffect:Zf,useImperativeHandle:Hg,useInsertionEffect:Fg,useLayoutEffect:zg,useMemo:Vg,useReducer:Wf,useRef:Og,useState:function(){return Wf(Aa)},useDebugValue:Kf,useDeferredValue:function(t,n){var a=hn();return Ze===null?Qf(a,t,n):kg(a,Ze.memoizedState,t,n)},useTransition:function(){var t=Wf(Aa)[0],n=hn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:vg,useId:Yg,useHostTransitionStatus:Jf,useFormState:Lg,useActionState:Lg,useOptimistic:function(t,n){var a=hn();return Ze!==null?Tg(a,Ze,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:kf,useCacheRefresh:Zg,useEffectEvent:Ig};function td(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:M({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ed={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=mi(),l=tr(s);l.payload=n,a!=null&&(l.callback=a),n=er(t,l,s),n!==null&&(ni(n,t,s),ko(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=mi(),l=tr(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=er(t,l,s),n!==null&&(ni(n,t,s),ko(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=mi(),s=tr(a);s.tag=2,n!=null&&(s.callback=n),n=er(t,s,a),n!==null&&(ni(n,t,a),ko(n,t,a))}};function t0(t,n,a,s,l,c,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,p):n.prototype&&n.prototype.isPureReactComponent?!Po(a,s)||!Po(l,c):!0}function e0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&ed.enqueueReplaceState(n,n.state,null)}function qr(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=M({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function n0(t){Wl(t)}function i0(t){console.error(t)}function a0(t){Wl(t)}function vu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function r0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function nd(t,n,a){return a=tr(a),a.tag=3,a.payload={element:null},a.callback=function(){vu(t,n)},a}function s0(t){return t=tr(t),t.tag=3,t}function o0(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){r0(n,a,s)}}var p=a.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(t.callback=function(){r0(n,a,s),typeof l!="function"&&(ur===null?ur=new Set([this]):ur.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function Ay(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&zr(n,a,l,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?Bu():a.alternate===null&&cn===0&&(cn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===au?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Hd(t,s,l)),!1;case 22:return a.flags|=65536,s===au?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Hd(t,s,l)),!1}throw Error(r(435,a.tag))}return Hd(t,s,l),Bu(),!1}if(Ee)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==Mf&&(t=Error(r(422),{cause:s}),zo(bi(t,a)))):(s!==Mf&&(n=Error(r(423),{cause:s}),zo(bi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=bi(s,a),l=nd(t.stateNode,s,l),Uf(t,l),cn!==4&&(cn=2)),!1;var c=Error(r(520),{cause:s});if(c=bi(c,a),il===null?il=[c]:il.push(c),cn!==4&&(cn=2),n===null)return!0;s=bi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=nd(a.stateNode,s,t),Uf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ur===null||!ur.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=s0(l),o0(l,t,a,s),Uf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var id=Error(r(461)),vn=!1;function Mn(t,n,a,s){n.child=t===null?fg(n,null,a,s):Xr(n,t.child,a,s)}function l0(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var p={};for(var b in s)b!=="ref"&&(p[b]=s[b])}else p=s;return Br(n),s=Bf(t,n,a,p,c,l),b=Hf(),t!==null&&!vn?(Gf(t,n,l),Ra(t,n,l)):(Ee&&b&&jl(n),n.flags|=1,Mn(t,n,s,l),n.child)}function u0(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!vf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,c0(t,n,c,s,l)):(t=Kl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!fd(t,l)){var p=c.memoizedProps;if(a=a.compare,a=a!==null?a:Po,a(p,s)&&t.ref===n.ref)return Ra(t,n,l)}return n.flags|=1,t=ya(c,s),t.ref=n.ref,t.return=n,n.child=t}function c0(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(Po(c,s)&&t.ref===n.ref)if(vn=!1,n.pendingProps=s=c,fd(t,l))(t.flags&131072)!==0&&(vn=!0);else return n.lanes=t.lanes,Ra(t,n,l)}return ad(t,n,a,s,l)}function f0(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return d0(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&nu(n,c!==null?c.cachePool:null),c!==null?pg(n,c):Of(),mg(n);else return s=n.lanes=536870912,d0(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(nu(n,c.cachePool),pg(n,c),ar(),n.memoizedState=null):(t!==null&&nu(n,null),Of(),ar());return Mn(t,n,l,a),n.child}function Qo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function d0(t,n,a,s,l){var c=Cf();return c=c===null?null:{parent:gn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&nu(n,null),Of(),mg(n),t!==null&&zr(t,n,s,!0),n.childLanes=l,null}function xu(t,n){return n=Su({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function h0(t,n,a){return Xr(n,t.child,null,a),t=xu(n,n.pendingProps),t.flags|=2,fi(n),n.memoizedState=null,t}function Ry(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ee){if(s.mode==="hidden")return t=xu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Qo(null,t);if(If(n),(t=je)?(t=B_(t,Ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ji,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=Qm(t),a.return=n,n.child=a,Cn=n,je=null)):t=null,t===null)throw Qa(n);return n.lanes=536870912,null}return xu(n,s)}var c=t.memoizedState;if(c!==null){var p=c.dehydrated;if(If(n),l)if(n.flags&256)n.flags&=-257,n=h0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(vn||zr(t,n,a,!1),l=(a&t.childLanes)!==0,vn||l){if(nr.current===null){if(s=Qe,s!==null&&(p=Wa(s,a),p!==0&&p!==c.retryLane))throw c.retryLane=p,Or(t,p),ni(s,t,p),id;Bu()}n=h0(t,n,a)}else t=c.treeContext,je=Ni(p.nextSibling),Cn=n,Ee=!0,Ka=null,Ci=!1,t!==null&&$m(n,t),n=xu(n,s),n.flags|=134221824;return n}return t=ya(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Us(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ad(t,n,a,s,l){return Br(n),a=Bf(t,n,a,s,void 0,l),s=Hf(),t!==null&&!vn?(Gf(t,n,l),Ra(t,n,l)):(Ee&&s&&jl(n),n.flags|=1,Mn(t,n,a,l),n.child)}function p0(t,n,a,s,l,c){return Br(n),n.updateQueue=null,a=_g(n,s,a,l),gg(t),s=Hf(),t!==null&&!vn?(Gf(t,n,c),Ra(t,n,c)):(Ee&&s&&jl(n),n.flags|=1,Mn(t,n,a,c),n.child)}function m0(t,n,a,s,l){if(Br(n),n.stateNode===null){var c=Ms,p=a.contextType;typeof p=="object"&&p!==null&&(c=On(p)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=ed,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},Nf(n),p=a.contextType,c.context=typeof p=="object"&&p!==null?On(p):Ms,c.state=n.memoizedState,p=a.getDerivedStateFromProps,typeof p=="function"&&(td(n,a,p,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(p=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),p!==c.state&&ed.enqueueReplaceState(c,c.state,null),Wo(n,s,c,l),Xo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,I=qr(a,b);c.props=I;var j=c.context,ot=a.contextType;p=Ms,typeof ot=="object"&&ot!==null&&(p=On(ot));var Tt=a.getDerivedStateFromProps;ot=typeof Tt=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,ot||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||j!==p)&&e0(n,c,s,p),$a=!1;var Z=n.memoizedState;c.state=Z,Wo(n,s,c,l),Xo(),j=n.memoizedState,b||Z!==j||$a?(typeof Tt=="function"&&(td(n,a,Tt,s),j=n.memoizedState),(I=$a||t0(n,a,I,s,Z,j,p))?(ot||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=j),c.props=s,c.state=j,c.context=p,s=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Df(t,n),p=n.memoizedProps,ot=qr(a,p),c.props=ot,Tt=n.pendingProps,Z=c.context,j=a.contextType,I=Ms,typeof j=="object"&&j!==null&&(I=On(j)),b=a.getDerivedStateFromProps,(j=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==Tt||Z!==I)&&e0(n,c,s,I),$a=!1,Z=n.memoizedState,c.state=Z,Wo(n,s,c,l),Xo();var st=n.memoizedState;p!==Tt||Z!==st||$a||t!==null&&t.dependencies!==null&&tu(t.dependencies)?(typeof b=="function"&&(td(n,a,b,s),st=n.memoizedState),(ot=$a||t0(n,a,ot,s,Z,st,I)||t!==null&&t.dependencies!==null&&tu(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,st,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,st,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=st),c.props=s,c.state=st,c.context=I,s=ot):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,Us(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Xr(n,t.child,null,l),n.child=Xr(n,null,a,l)):Mn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=Ra(t,n,l),t}function g0(t,n,a,s){return Ir(),n.flags|=256,Mn(t,n,a,s),n.child}var rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sd(t){return{baseLanes:t,cachePool:rg()}}function od(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=pi),t}function _0(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,p;if((p=c)||(p=t!==null&&t.memoizedState===null?!1:(In.current&2)!==0),p&&(l=!0,n.flags&=-129),p=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ee){if(l?ir(n):ar(),(t=je)?(t=B_(t,Ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ji,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=Qm(t),a.return=n,n.child=a,Cn=n,je=null)):t=null,t===null)throw Qa(n);return sh(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(ar(),l=n.mode,c=Su({mode:"hidden",children:c},l),s=Pr(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=sd(a),s.childLanes=od(t,p,a),n.memoizedState=rd,Qo(null,s)):(ir(n),ld(n,c))}var b=t.memoizedState;if(b!==null){var I=b.dehydrated;if(I!==null)return Cy(t,n,c,p,s,I,b,a)}return l?(ar(),l=s.fallback,c=n.mode,b=t.child,I=b.sibling,s=ya(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,I!==null?l=ya(I,l):(l=Pr(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Qo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=sd(a):(c=l.cachePool,c!==null?(b=gn._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=rg(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=od(t,p,a),n.memoizedState=rd,Qo(t.child,s)):(ir(n),a=t.child,t=a.sibling,a=ya(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(p=n.deletions,p===null?(n.deletions=[t],n.flags|=16):p.push(t)),n.child=a,n.memoizedState=null,a)}function ld(t,n){return n=Su({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Su(t,n){return t=Jn(22,t,null,n),t.lanes=0,t}function yu(t,n,a){return Xr(n,t.child,null,a),t=ld(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Cy(t,n,a,s,l,c,p,b){if(a)return n.flags&256?(ir(n),n.flags&=-257,yu(t,n,b)):n.memoizedState!==null?(ar(),n.child=t.child,n.flags|=128,null):(ar(),c=l.fallback,p=n.mode,l=Su({mode:"visible",children:l.children},p),c=Pr(c,p,b,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Xr(n,t.child,null,b),l=n.child,l.memoizedState=sd(b),l.childLanes=od(t,s,b),n.memoizedState=rd,Qo(null,l));if(ir(n),sh(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,zo({value:l,source:null,stack:null})),yu(t,n,b)}if(vn||zr(t,n,b,!1),s=(b&t.childLanes)!==0,vn||s){if(nr.current!==null)return yu(t,n,b);if(s=Qe,s!==null&&(l=Wa(s,b),l!==0&&l!==p.retryLane))throw p.retryLane=l,Or(t,l),ni(s,t,l),id;return rh(c)||Bu(),yu(t,n,b)}return rh(c)?(n.flags|=192,n.child=t.child,null):(t=p.treeContext,je=Ni(c.nextSibling),Cn=n,Ee=!0,Ka=null,Ci=!1,t!==null&&$m(n,t),n=ld(n,l.children),n.flags|=134221824,n)}function v0(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),$l(t.return,n,a)}function x0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&lu(a)===null&&(n=t),t=t.sibling}return n}function Mu(t,n,a,s,l,c){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(p.isBackwards=n,p.rendering=null,p.renderingStartTime=0,p.last=s,p.tail=a,p.tailMode=l,p.treeForkCount=c)}function ud(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function cd(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var p=In.current;if(n.flags&128)return qo(n,p),null;var b=(p&2)!==0;if(b?(p=p&1|2,n.flags|=128):p&=1,qo(n,p),l==="backwards"&&t!==null?(ud(t),Mn(t,n,s,a),ud(t)):Mn(t,n,s,a),s=Ee?Fo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&v0(t,a,n);else if(t.tag===19)v0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=x0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,ud(n)),Mu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&lu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Mu(n,!0,a,null,c,s);break;case"together":Mu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=x0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),Mu(n,!1,l,a,c,s)}return n.child}function S0(t,n,a){var s=n.pendingProps;return ja(n,n.type,s.value),Mn(t,n,s.children,a),n.child}function Ra(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),lr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(zr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ya(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ya(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function fd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&tu(t)))}function wy(t,n,a){switch(n.tag){case 3:mn(n,n.stateNode.containerInfo),ja(n,gn,t.memoizedState.cache),Ir();break;case 27:case 5:An(n);break;case 4:mn(n,n.stateNode.containerInfo);break;case 10:ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,If(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return ir(n),n.flags|=128,null;s=zr(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?_0(t,n,a):(ir(n),t=Ra(t,n,a),t!==null?t.sibling:null)}ir(n);break;case 19:if(n.flags&128)return cd(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(zr(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return cd(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),qo(n,In.current),s)break;return null;case 22:return n.lanes=0,f0(t,n,a,n.pendingProps);case 24:ja(n,gn,t.memoizedState.cache)}return Ra(t,n,a)}function y0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)vn=!0;else{if(!fd(t,a)&&(n.flags&128)===0)return vn=!1,wy(t,n,a);vn=(t.flags&131072)!==0}else vn=!1,Ee&&(n.flags&1048576)!==0&&Jm(n,Fo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Vr(n.elementType),n.type=t,typeof t=="function")vf(t)?(s=qr(t,s),n.tag=1,n=m0(null,n,t,s,a)):(n.tag=0,n=ad(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===W){n.tag=11,n=l0(null,n,t,s,a);break t}else if(l===nt){n.tag=14,n=u0(null,n,t,s,a);break t}else if(l===et){n.tag=10,n.type=t,n=S0(null,n,a);break t}}throw n=Vt(t)||t,Error(r(306,n,""))}}return n;case 0:return ad(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=qr(s,n.pendingProps),m0(t,n,s,l,a);case 3:t:{if(mn(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,Df(t,n),Wo(n,s,null,a);var p=n.memoizedState;if(s=p.cache,ja(n,gn,s),s!==c.cache&&bf(n,[gn],a,!0),Xo(),s=p.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:p.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=g0(t,n,s,a);break t}else if(s!==l){l=bi(Error(r(424)),n),zo(l),n=g0(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,je=Ni(t.firstChild),Cn=n,Ee=!0,Ka=null,Ci=!0,a=fg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ir(),s===l){n=Ra(t,n,a);break t}Mn(t,n,s,a)}n=n.child}return n;case 26:return Us(t,n),t===null?(a=q_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ee||(n.stateNode=b_(n.type,n.pendingProps,en.current,n)):n.memoizedState=q_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return An(n),t===null&&Ee&&(s=n.stateNode=V_(n.type,n.pendingProps,en.current),Cn=n,Ci=!0,l=je,dr(n.type)?(oh=l,je=Ni(s.firstChild)):je=l),Mn(t,n,n.pendingProps.children,a),Us(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ee&&((l=s=je)&&(s=EM(s,n.type,n.pendingProps,Ci),s!==null?(n.stateNode=s,Cn=n,je=Ni(s.firstChild),Ci=!1,l=!0):l=!1),l||Qa(n)),An(n),l=n.type,c=n.pendingProps,p=t!==null?t.memoizedProps:null,s=c.children,Jd(l,c)?s=null:p!==null&&Jd(l,p)&&(n.flags|=32),n.memoizedState!==null&&(l=Bf(t,n,vy,null,null,a),Qs._currentValue=l),Us(t,n),Mn(t,n,s,a),n.child;case 6:return t===null&&Ee&&((t=a=je)&&(a=TM(a,n.pendingProps,Ci),a!==null?(n.stateNode=a,Cn=n,je=null,t=!0):t=!1),t||Qa(n)),null;case 13:return _0(t,n,a);case 4:return mn(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Xr(n,null,s,a):Mn(t,n,s,a),n.child;case 11:return l0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Us(t,n),Mn(t,n,s,a),n.child;case 8:return Mn(t,n,n.pendingProps.children,a),n.child;case 12:return Mn(t,n,n.pendingProps.children,a),n.child;case 10:return S0(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Br(n),l=On(l),s=s(l),n.flags|=1,Mn(t,n,s,a),n.child;case 14:return u0(t,n,n.type,n.pendingProps,a);case 15:return c0(t,n,n.type,n.pendingProps,a);case 19:return cd(t,n,a);case 31:return Ry(t,n,a);case 22:return f0(t,n,a,n.pendingProps);case 24:return Br(n),s=On(gn),t===null?(l=Cf(),l===null&&(l=Qe,c=Af(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},Nf(n),ja(n,gn,l)):((t.lanes&a)!==0&&(Df(t,n),Wo(n,null,null,a),Xo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),ja(n,gn,s)):(s=c.cache,ja(n,gn,s),s!==l.cache&&bf(n,[gn],a,!0))),Mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Ee&&jl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Us(t,n),Mn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ca(t){t.flags|=4}function dd(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Q_(n,s):Q_(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(n_())t.flags|=8192;else throw kr=au,wf}else t.flags&=-16777217}function M0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!j_(n))if(n_())t.flags|=8192;else throw kr=au,wf}function Eu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?cs():536870912,t.lanes|=n,Fs|=n)}function jo(t,n){if(!Ee)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function Ny(t,n,a){var s=n.pendingProps;switch(yf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Ta(gn),q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(bs(n)?Ca(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ef())),Je(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(Ca(n),c!==null?(Je(n),M0(n,c)):(Je(n),dd(n,l,null,s,a))):c?c!==t.memoizedState?(Ca(n),Je(n),M0(n,c)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Ca(n),Je(n),dd(n,l,t,s,a)),null;case 27:if(gt(n),a=en.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ca(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}t=tn.current,bs(n)?tg(n):(t=V_(l,s,a),n.stateNode=t,Ca(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ca(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}if(c=tn.current,bs(n))tg(n);else{var p=ll(en.current);switch(c){case 1:c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=p.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?p.createElement("select",{is:s.is}):p.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?p.createElement(l,{is:s.is}):p.createElement(l)}}c[yn]=n,c[Ln]=s;t:for(p=n.child;p!==null;){if(p.tag===5||p.tag===6)c.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break t;for(;p.sibling===null;){if(p.return===null||p.return===n)break t;p=p.return}p.sibling.return=p.return,p=p.sibling}n.stateNode=c;t:switch(zn(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Ca(n)}}return Je(n),n.subtreeFlags&=-33554433,dd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Ca(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=en.current,bs(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Cn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[yn]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||y_(t.nodeValue,a)),t||Qa(n,!0)}else t=ll(t).createTextNode(s),t[yn]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=bs(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[yn]=n}else Ir(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=Ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=bs(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[yn]=n}else Ir(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),l=!1}else l=Ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Eu(n,n.updateQueue),Je(n),null);case 4:return q(),t===null&&Yd(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return Ta(n.type),Je(n),null;case 19:if(Ff(n),s=n.memoizedState,s===null)return Je(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)jo(s,!1);else{if(cn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=lu(t),c!==null){for(n.flags|=128,jo(s,!1),t=c.updateQueue,n.updateQueue=t,Eu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Km(a,t),a=a.sibling;return qo(n,In.current&1|2),Ee&&Ma(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&pt()>Pu&&(n.flags|=128,l=!0,jo(s,!1),n.lanes=4194304)}else{if(!l)if(t=lu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,Eu(n,t),jo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!Ee)return Je(n),null}else 2*pt()-s.renderingStartTime>Pu&&a!==536870912&&(n.flags|=128,l=!0,jo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=pt(),t.sibling=null,c=In.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Ee?qo(n,c):(a=c,le(Pn,n),le(In,a),Gn===null&&(Gn=n)),Ee&&Ma(n,s.treeForkCount),t}return Je(n),null;case 22:case 23:return fi(n),Pf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Eu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Te(Gr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ta(gn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(r(156,n.tag))}function Dy(t,n){switch(yf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ta(gn),q(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(r(340));Ir()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(fi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ir()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Ff(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return q(),null;case 10:return Ta(n.type),null;case 22:case 23:return fi(n),Pf(),t!==null&&Te(Gr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ta(gn),null;case 25:return null;default:return null}}function E0(t,n){switch(yf(n),n.tag){case 3:Ta(gn),q();break;case 26:case 27:case 5:gt(n);break;case 4:q();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:Ff(n);break;case 10:Ta(n.type);break;case 22:case 23:fi(n),Pf(),t!==null&&Te(Gr);break;case 24:Ta(gn)}}function Jo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,p=a.inst;s=c(),p.destroy=s}a=a.next}while(a!==l)}}catch(b){Xe(n,n.return,b)}}function rr(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var p=s.inst,b=p.destroy;if(b!==void 0){p.destroy=void 0,l=n;var I=a,j=b;try{j()}catch(ot){Xe(l,I,ot)}}}s=s.next}while(s!==c)}}catch(ot){Xe(n,n.return,ot)}}function T0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{hg(n,a)}catch(s){Xe(t,t.return,s)}}}function b0(t,n,a){a.props=qr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Xe(t,n,s)}}function $i(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=xa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=U_(c)),s=l.ref;break;case 7:if(t.stateNode===null){var p=new gi(t);_(t.child,!1,yM,p,void 0,void 0),t.stateNode=p}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){Xe(t,n,b)}}function Fn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Xe(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Xe(t,n,l)}else a.current=null}function Tu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)z_(t.stateNode,n[a])}function A0(t){for(var n=t.return;n!==null&&(pd(n)&&z_(t.stateNode,n.stateNode),!hd(n));)n=n.return}function $o(t){for(var n=t.return;n!==null&&(pd(n)&&MM(t.stateNode,n.stateNode),!hd(n));)n=n.return}function hd(t){return t.tag===5||t.tag===3||t.tag===27}function pd(t){return t&&t.tag===7&&t.stateNode!==null}function md(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Xe(t,t.return,l)}}function gd(t,n,a){try{var s=t.stateNode;iM(s,t.type,a,n),s[Ln]=n}catch(l){Xe(t,t.return,l)}}function R0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&dr(t.type)||t.tag===4}function _d(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||R0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&dr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vd(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Qi)),Tu(t,s),de=!0;else if(l!==4&&(l===27&&(Tu(t,s),s=null,dr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(vd(t,n,a,s),t=t.sibling;t!==null;)vd(t,n,a,s),t=t.sibling}function bu(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),Tu(t,s),de=!0;else if(l!==4&&(l===27&&(Tu(t,s),s=null,dr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(bu(t,n,a,s),t=t.sibling;t!==null;)bu(t,n,a,s),t=t.sibling}function C0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);zn(n,s,a),n[yn]=t,n[Ln]=a}catch(c){Xe(t,t.return,c)}}var Au=!1,di=null;function w0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Au=!0)}var ta=null;function N0(){var t=ta;return ta=null,t}var $n=0;function Ls(t,n,a,s,l){return $n=0,D0(t.child,n,a,s,l)}function D0(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(s!==null){var b=eh(p);s.push(b),b.view&&(c=!0)}else c||eh(p).view&&(c=!0);Au=!0,N_(p,$n===0?n:n+"_"+$n,a),$n++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||D0(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function ea(t,n){for(;t!==null;)t.tag===5?D_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ea(t.child,n)),t=t.sibling}function Ru(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ru(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=Sa(n.default,n.share),n!=="none"&&(Ls(t,a,n,null,!1)||ea(t.child,!1))}t=t.sibling}}function xd(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=xa(s,a),c=Sa(s.default,a.paired?s.share:s.enter);c!=="none"?Ls(t,l,c,null,!1)?(Ru(t),a.paired||n||Gs(t,s.onEnter)):ea(t.child,!1):Ru(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xd(t,n),t=t.sibling;else Ru(t)}function Sd(t){if(di!==null&&di.size!==0){var n=di;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=Sa(a.default,a.share);if(c!=="none"&&(Ls(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Gs(t,a.onShare)):ea(t.child,!1)),n.delete(s),n.size===0)break}}}Sd(t)}t=t.sibling}}}function yd(t){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode),s=di!==null?di.get(a):void 0,l=Sa(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(Ls(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,di.delete(a),Gs(t,n.onShare)):Gs(t,n.onExit):ea(t.child,!1)),di!==null&&Sd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yd(t),t=t.sibling;else di!==null&&Sd(t)}function U0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode);n=Sa(n.default,n.update),t.flags&=-5,n!=="none"&&Ls(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&U0(t);t=t.sibling}}function Md(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ea(t.child,!1))}Md(t)}t=t.sibling}}function Cu(t){if(t.tag===30)t.stateNode.paired=null,ea(t.child,!1),Md(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cu(t),t=t.sibling;else Md(t)}function L0(t){for(t=t.child;t!==null;)t.tag===30?ea(t.child,!1):(t.subtreeFlags&33554432)!==0&&L0(t),t=t.sibling}function Ed(t,n,a,s,l,c,p){for(var b=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&$n<c.length){var j=c[$n],ot=eh(I);(j.view||ot.view)&&(b=!0);var Tt;if(Tt=(t.flags&4)===0)if(ot.clip)Tt=!0;else{Tt=j.rect;var Z=ot.rect;Tt=Tt.y!==Z.y||Tt.x!==Z.x||Tt.height!==Z.height||Tt.width!==Z.width}Tt&&(t.flags|=4),ot.abs?ot=!j.abs:(j=j.rect,ot=ot.rect,ot=j.height!==ot.height||j.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&N_(I,$n===0?a:a+"_"+$n,l),b&&(t.flags&4)!==0||(ta===null&&(ta=[]),ta.push(I,$n===0?s:s+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&p?t.flags|=n.flags&32:Ed(t,n.child,a,s,l,c,p)&&(b=!0));n=n.sibling}return b}function O0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=xa(a,s),c=Sa(a.default,a.update),p;p=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;$n=0,l=Ed(s,b,l,l,c,p,!1),(t.flags&4)!==0&&l&&Gs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&O0(t);t=t.sibling}}var wn=!1,He=!1,na=!1,Td=!1,P0=typeof WeakSet=="function"?WeakSet:Set,Nn=null,ia=!1,tl=!1,wu=!1,bd=!1;function Uy(t,n,a){if(t=t.containerInfo,Qd=js,t=Bm(t),ff(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{s.nodeType,p.nodeType}catch{s=null;break t}var b=0,I=-1,j=-1,ot=0,Tt=0,Z=t,st=null;e:for(;;){for(var Yt;Z!==s||c!==0&&Z.nodeType!==3||(I=b+c),Z!==p||l!==0&&Z.nodeType!==3||(j=b+l),Z.nodeType===3&&(b+=Z.nodeValue.length),(Yt=Z.firstChild)!==null;)st=Z,Z=Yt;for(;;){if(Z===t)break e;if(st===s&&++ot===c&&(I=b),st===p&&++Tt===l&&(j=b),(Yt=Z.nextSibling)!==null)break;Z=st,st=Z.parentNode}Z=Yt}s=I===-1||j===-1?null:{start:I,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(jd={focusedElem:t,selectionRange:s},js=!1,a=(a&335544064)===a,Nn=n,n=a?9270:1024;Nn!==null;){if(t=Nn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&yd(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&w0(t),Nu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&yd(s),Nu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&w0(t),Nu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Nn=s):(a&&U0(t),Nu(a))}}di=null}function Nu(t){for(;Nn!==null;){var n=Nn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var p=qr(n.type,l);a=c.getSnapshotBeforeUpdate(p,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){Xe(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)ah(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":ah(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=xa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=Sa(l.default,l.update),l!=="none"&&Ls(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Nn=s;break}Nn=n.return}}function I0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:aa(t,a),s&4&&Jo(5,a);break;case 1:if(aa(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(p){Xe(a,a.return,p)}else{var l=qr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(p){Xe(a,a.return,p)}}s&64&&T0(a),s&512&&$i(a,a.return);break;case 3:if(aa(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{hg(t,n)}catch(p){Xe(a,a.return,p)}}break;case 27:n===null&&s&4&&C0(a);case 26:case 5:aa(t,a),n===null&&s&4&&md(a),s&512&&$i(a,a.return);break;case 12:aa(t,a);break;case 31:aa(t,a),s&4&&H0(t,a);break;case 13:aa(t,a),s&4&&G0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Xy.bind(null,a),bM(t,a))));break;case 22:if(s=a.memoizedState!==null||wn,!s){var c=n!==null&&n.memoizedState!==null||He;n=wn,l=He,wn=s,(He=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Bi(t,a,s)):aa(t,a),wn=n,He=l}break;case 30:aa(t,a),s&512&&$i(a,a.return);break;case 7:s&512&&$i(a,a.return);default:aa(t,a)}}function Ad(t,n){for(t=t.child;t!==null;)F0(t,n),t=t.sibling}function F0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,p=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(I){Xe(t,t.return,I)}Rd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,de=!0}catch(I){Xe(t,t.return,I)}break;case 18:try{var b=t.stateNode;n?w_(b,!0):w_(t.stateNode,!1)}catch(I){Xe(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Ad(t,n);break;default:Ad(t,n)}}function Rd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:F0(a,s);break t;case 22:a.memoizedState===null&&Rd(a,s);break t;default:Rd(a,s)}}t=t.sibling}}function z0(t){var n=t.alternate;n!==null&&(t.alternate=null,z0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ft(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var nn=null,ti=!1;function Fi(t,n,a){for(a=a.child;a!==null;)B0(t,n,a),a=a.sibling}function B0(t,n,a){if(se&&typeof se.onCommitFiberUnmount=="function")try{se.onCommitFiberUnmount(ne,a)}catch{}switch(a.tag){case 26:He||Fn(a,n),Fi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!He&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:He||Fn(a,n),$o(a);var s=nn,l=ti;dr(a.type)&&(nn=a.stateNode,ti=!1),Fi(t,n,a),k_(a.stateNode,a.type,a.memoizedProps),nn=s,ti=l;break;case 5:He||Fn(a,n),$o(a);case 6:if(a.tag===6&&$o(a),s=nn,l=ti,nn=null,Fi(t,n,a),nn=s,ti=l,nn!==null)if(ti)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),de=!0}catch(c){Xe(a,n,c)}else try{nn.removeChild(a.stateNode),de=!0}catch(c){Xe(a,n,c)}break;case 18:nn!==null&&(ti?(t=nn,C_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Js(t)):C_(nn,a.stateNode));break;case 4:s=nn,l=ti,nn=a.stateNode.containerInfo,ti=!0,Fi(t,n,a),nn=s,ti=l;break;case 0:case 11:case 14:case 15:rr(2,a,n),He||rr(4,a,n),Fi(t,n,a);break;case 1:He||(Fn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&b0(a,n,s)),Fi(t,n,a);break;case 21:Fi(t,n,a);break;case 22:He=(s=He)||a.memoizedState!==null,Fi(t,n,a),He=s;break;case 30:Fn(a,n),Fi(t,n,a);break;case 7:He||Fn(a,n),Fi(t,n,a);break;default:Fi(t,n,a)}}function H0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Js(t)}catch(a){Xe(n,n.return,a)}}}function G0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Js(t)}catch(a){Xe(n,n.return,a)}}function Ly(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new P0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new P0),n;default:throw Error(r(435,t.tag))}}function Du(t,n){var a=Ly(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=Wy.bind(null,t,s);s.then(l,l)}})}function Yn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],p=t,b=n,I=b;t:for(;I!==null;){switch(I.tag){case 27:if(dr(I.type)){nn=I.stateNode,ti=!1;break t}break;case 5:nn=I.stateNode,ti=!1;break t;case 3:case 4:nn=I.stateNode.containerInfo,ti=!0;break t}I=I.return}if(nn===null)throw Error(r(160));B0(p,b,c),nn=null,ti=!1,p=c.alternate,p!==null&&(p.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)V0(n,t,a),n=n.sibling}var zi=null;function V0(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var p=s[c];p.ref.impl=p.nextImpl}Yn(n,t,a),Zn(t),l&4&&(rr(3,t,t.return),Jo(3,t),rr(5,t,t.return));break;case 1:Yn(n,t,a),Zn(t),l&512&&(He||s===null||Fn(s,s.return)),l&64&&wn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=zi,Yn(n,t,a),Zn(t),l&512&&(He||s===null||Fn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(wn)t.stateNode=b_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[It]||s[yn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),zn(s,n,a),s[yn]=t,Xt(s),n=s;break t;case"link":if(c=K_("link","href",l).get(n+(a.href||""))){for(p=0;p<c.length;p++)if(s=c[p],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(p,1);break e}}s=l.createElement(n),zn(s,n,a),l.head.appendChild(s);break;case"meta":if(c=K_("meta","content",l).get(n+(a.content||""))){for(p=0;p<c.length;p++)if(s=c[p],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(p,1);break e}}s=l.createElement(n),zn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[yn]=t,Xt(s),n=s}t.stateNode=n}else wn||fh(c,t.type,t.stateNode);else t.stateNode=Z_(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||He||n.parentNode.removeChild(n)):l.count--,a===null?wn||fh(c,t.type,t.stateNode):Z_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&gd(t,t.memoizedProps,s.memoizedProps);break;case 27:Yn(n,t,a),Zn(t),l&512&&(He||s===null||Fn(s,s.return)),s!==null&&l&4&&gd(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=na,na=!1,Yn(n,t,a),na=c,Zn(t),l&512&&(He||s===null||Fn(s,s.return)),t.flags&32){n=t.stateNode;try{ms(n,""),de=!0}catch(ot){Xe(t,t.return,ot)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,gd(t,n,s!==null?s.memoizedProps:n)),l&1024&&(Td=!0);break;case 6:if(Yn(n,t,a),Zn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,de=!0}catch(ot){Xe(t,t.return,ot)}}break;case 3:if(de=!1,qu=null,c=zi,zi=ul(n.containerInfo),Yn(n,t,a),zi=c,Zn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Js(n.containerInfo)}catch(ot){Xe(t,t.return,ot)}Td&&(Td=!1,k0(t)),de=!1;break;case 4:l=na,na=wn,s=Dr(),c=zi,zi=ul(t.stateNode.containerInfo),Yn(n,t,a),Zn(t),zi=c,de&&tl&&(wu=!0),de=s,na=l;break;case 12:Yn(n,t,a),Zn(t);break;case 31:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 13:Yn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Ou=pt()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 22:c=t.memoizedState!==null,p=s!==null&&s.memoizedState!==null;var b=wn,I=He,j=na;wn=b||c,na=j||c,He=I||p,Yn(n,t,a),He=I,na=j,wn=b,Zn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||p||wn||He||(n=p||He,a=wn,s=He,wn=c||wn,He=n,sr(t,2),wn=a,He=s),!c&&na||Ad(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Du(t,a))));break;case 19:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 30:l&512&&(He||s===null||Fn(s,s.return)),l=Dr(),c=tl,p=(a&335544064)===a,b=t.memoizedProps,tl=p&&Sa(b.default,b.update)!=="none",Yn(n,t,a),Zn(t),p&&s!==null&&de&&(t.flags|=4),tl=c,de=l;break;case 21:break;case 7:l&512&&(He||s===null||Fn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Yn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(R0(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(pd(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(hd(l))break;l=l.return}var p=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,I=_d(t);bu(t,I,b,p);break;case 5:var j=a.stateNode;a.flags&32&&(ms(j,""),a.flags&=-33);var ot=_d(t);bu(t,ot,j,p);break;case 3:case 4:var Tt=a.stateNode.containerInfo,Z=_d(t);vd(t,Z,Tt,p);break;default:throw Error(r(161))}}catch(st){Xe(t,t.return,st)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function k0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;k0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,js=!0,n.reset(),js=!1),t=t.sibling}}function Os(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)X0(n,t),n=n.sibling;else O0(n)}function X0(t,n){var a=t.alternate;if(a===null)xd(t,!1);else switch(t.tag){case 3:if(bd=ia=!1,N0(),Os(n,t),!ia&&!wu){if(t=ta,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];D_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),bd=!0}ta=null;break;case 5:Os(n,t);break;case 4:s=ia,ia=!1,Os(n,t),ia&&(wu=!0),ia=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?xd(t,!1):Os(n,t));break;case 30:s=ia,l=N0(),ia=!1,Os(n,t),ia&&(t.flags|=4);var c=t.memoizedProps,p=t.stateNode;n=xa(c,p),p=xa(a.memoizedProps,p);var b=Sa(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,$n=0,n=Ed(t,a,n,p,b,c,!0),$n!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Gs(t,t.memoizedProps.onUpdate),ta=l):l!==null&&(l.push.apply(l,ta),ta=l),ia=(t.flags&32)!==0?!0:s;break;default:Os(n,t)}}function aa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)I0(t,n.alternate,n),n=n.sibling}function sr(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:rr(4,a,a.return),sr(a,s);break;case 1:Fn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&b0(a,a.return,l),sr(a,s);break;case 27:(s&2)!==0&&k_(a.stateNode,a.type,a.memoizedProps);case 5:Fn(a,a.return),a.tag!==5&&a.tag!==27||$o(a),sr(a,s);break;case 6:$o(a);break;case 26:Fn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||He||l.parentNode.removeChild(l),sr(a,s);break;case 22:a.memoizedState===null&&sr(a,s);break;case 30:Fn(a,a.return),sr(a,s);break;case 7:Fn(a,a.return);default:sr(a,s)}t=t.sibling}}function Bi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,p=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Bi(l,c,a),Jo(4,c);break;case 1:if(Bi(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ot){Xe(s,s.return,ot)}if(s=c,l=s.updateQueue,l!==null){var I=s.stateNode;try{var j=l.shared.hiddenCallbacks;if(j!==null)for(l.shared.hiddenCallbacks=null,l=0;l<j.length;l++)dg(j[l],I)}catch(ot){Xe(s,s.return,ot)}}b&&p&64&&T0(c),$i(c,c.return);break;case 27:(a&2)!==0&&C0(c);case 5:c.tag!==5&&c.tag!==27||A0(c),Bi(l,c,a),b&&s===null&&p&4&&md(c),$i(c,c.return);break;case 6:A0(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||wn||fh(ul(I.ownerDocument),c.type,I),Bi(l,c,a),b&&s===null&&p&4&&md(c),$i(c,c.return);break;case 12:Bi(l,c,a);break;case 31:Bi(l,c,a),b&&p&4&&H0(l,c);break;case 13:Bi(l,c,a),b&&p&4&&G0(l,c);break;case 22:c.memoizedState===null&&Bi(l,c,a),$i(c,c.return);break;case 30:Bi(l,c,a),$i(c,c.return);break;case 7:$i(c,c.return);default:Bi(l,c,a)}n=n.sibling}}function Cd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Bo(a))}function wd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Bo(t))}function wi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)W0(t,n,a,s),n=n.sibling;else l&&L0(n)}function W0(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Cu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:wi(t,n,a,s),c&2048&&Jo(9,n);break;case 1:wi(t,n,a,s);break;case 3:wi(t,n,a,s),l&&bd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Bo(c)));break;case 12:if(c&2048){wi(t,n,a,s),c=n.stateNode;try{var p=n.memoizedProps,b=p.id,I=p.onPostCommit;typeof I=="function"&&I(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){Xe(n,n.return,j)}}else wi(t,n,a,s);break;case 31:wi(t,n,a,s);break;case 13:wi(t,n,a,s);break;case 23:break;case 22:p=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&Cu(b),p._visibility&2?wi(t,n,a,s):el(t,n)):(l&&b!==null&&b.memoizedState!==null&&Cu(n),p._visibility&2?wi(t,n,a,s):(p._visibility|=2,Ps(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Cd(b,n);break;case 24:wi(t,n,a,s),c&2048&&wd(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(ea(c.child,!0),ea(n.child,!0))),wi(t,n,a,s);break;default:wi(t,n,a,s)}}function Ps(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,p=n,b=a,I=s,j=p.flags;switch(p.tag){case 0:case 11:case 15:Ps(c,p,b,I,l),Jo(8,p);break;case 23:break;case 22:var ot=p.stateNode;p.memoizedState!==null?ot._visibility&2?Ps(c,p,b,I,l):el(c,p):(ot._visibility|=2,Ps(c,p,b,I,l)),l&&j&2048&&Cd(p.alternate,p);break;case 24:Ps(c,p,b,I,l),l&&j&2048&&wd(p.alternate,p);break;default:Ps(c,p,b,I,l)}n=n.sibling}}function el(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:el(a,s),l&2048&&Cd(s.alternate,s);break;case 24:el(a,s),l&2048&&wd(s.alternate,s);break;default:el(a,s)}n=n.sibling}}var Yr=8192;function Zr(t,n,a){if(t.subtreeFlags&Yr)for(t=t.child;t!==null;)q0(t,n,a),t=t.sibling}function q0(t,n,a){switch(t.tag){case 26:Zr(t,n,a),t.flags&Yr&&(t.memoizedState!==null?BM(a,zi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&$_(a,t)));break;case 5:Zr(t,n,a),t.flags&Yr&&(t=t.stateNode,(n&335544128)===n&&$_(a,t));break;case 3:case 4:var s=zi;zi=ul(t.stateNode.containerInfo),Zr(t,n,a),zi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Yr,Yr=16777216,Zr(t,n,a),Yr=s):Zr(t,n,a));break;case 30:if((t.flags&Yr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,di===null&&(di=new Map),di.set(s,l)}Zr(t,n,a);break;default:Zr(t,n,a)}}function Y0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function nl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Nn=s,K0(s,t)}Y0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Z0(t),t=t.sibling}function Z0(t){switch(t.tag){case 0:case 11:case 15:nl(t),t.flags&2048&&rr(9,t,t.return);break;case 3:nl(t);break;case 12:nl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uu(t)):nl(t);break;default:nl(t)}}function Uu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Nn=s,K0(s,t)}Y0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:rr(8,n,n.return),Uu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uu(n));break;default:Uu(n)}t=t.sibling}}function K0(t,n){for(;Nn!==null;){var a=Nn;switch(a.tag){case 0:case 11:case 15:rr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Bo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Nn=s;else t:for(a=t;Nn!==null;){s=Nn;var l=s.sibling,c=s.return;if(z0(s),s===a){Nn=null;break t}if(l!==null){l.return=c,Nn=l;break t}Nn=c}}}var Oy={getCacheForType:function(t){var n=On(gn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return On(gn).controller.signal}},Py=typeof WeakMap=="function"?WeakMap:Map,Be=0,Qe=null,be=null,Ce=0,ke=0,hi=null,or=!1,Is=!1,Nd=!1,wa=0,cn=0,lr=0,Kr=0,Lu=0,pi=0,Fs=0,il=null,ei=null,Dd=!1,Ou=0,Q0=0,Pu=1/0,Iu=null,ur=null,on=0,Hi=null,Qr=null,ra=0,Ud=0,Ld=null,j0=null,zs=null,Bs=null,Hs=null,al=0,Fu=null;function mi(){return(Be&2)!==0&&Ce!==0?Ce&-Ce:mt.T!==null?kd():Ro()}function J0(){if(pi===0)if((Ce&536870912)===0||Ee){var t=li;li<<=1,(li&3932160)===0&&(li=262144),pi=t}else pi=536870912;return t=Pn.current,t!==null&&(t.flags|=32),pi}function Gs(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=U_(xa(t.memoizedProps,a))),Bs===null&&(Bs=[]),Bs.push(n.bind(null,s))}}function ni(t,n,a){(t===Qe&&(ke===2||ke===9)||t.cancelPendingCommit!==null)&&(Vs(t,0),cr(t,Ce,pi,!1)),Xa(t,a),((Be&2)===0||t!==Qe)&&(t===Qe&&((Be&2)===0&&(Kr|=a),cn===4&&cr(t,Ce,pi,!1)),sa(t))}function $0(t,n,a){if((Be&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||ka(t,n),l=s?zy(t,n):Pd(t,n,!0),c=s;do{if(l===0){Is&&!s&&cr(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!Iy(a)){l=Pd(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var p=0;else p=t.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){n=p;t:{var b=t;l=il;var I=b.current.memoizedState.isDehydrated;if(I&&(Vs(b,p).flags|=256),p=Pd(b,p,!1),p!==2&&p!==6){if(Nd&&!I){b.errorRecoveryDisabledLanes|=c,Kr|=c,l=4;break t}c=ei,ei=l,c!==null&&(ei===null?ei=c:ei.push.apply(ei,c))}l=p}if(c=!1,l!==2)continue}}if(l===1){Vs(t,0),cr(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:cr(s,n,pi,!or);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Ou+300-pt(),10<l)){if(cr(s,n,pi,!or),us(s,0,!0)!==0)break t;ra=n,s.timeoutHandle=th(t_.bind(null,s,a,ei,Iu,Dd,n,pi,Kr,Fs,or,c,"Throttled",-0,0),l);break t}t_(s,a,ei,Iu,Dd,n,pi,Kr,Fs,or,c,null,-0,0)}}break}while(!0);sa(t)}function t_(t,n,a,s,l,c,p,b,I,j,ot,Tt,Z,st){t.timeoutHandle=-1;var Yt=n.subtreeFlags,ee=(c&335544064)===c;if(Tt=null,(ee||Yt&8192||(Yt&16785408)===16785408)&&(Tt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qi},di=null,q0(n,c,Tt),ee&&(Yt=Tt,ee=t.containerInfo,ee=(ee.nodeType===9?ee:ee.ownerDocument).__reactViewTransition,ee!=null&&(Yt.count++,Yt.waitingForViewTransition=!0,Yt=dl.bind(Yt),ee.finished.then(Yt,Yt))),Yt=(c&62914560)===c?Ou-pt():(c&4194048)===c?Q0-pt():0,Yt=HM(Tt,Yt),Yt!==null)){ra=c,t.cancelPendingCommit=Yt(l_.bind(null,t,n,c,a,s,l,p,b,I,j,ot,Tt,null,Z,st)),cr(t,c,p,!j);return}l_(t,n,c,a,s,l,p,b,I,j,ot,Tt)}function Iy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!ci(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function cr(t,n,a,s){n=Eo(t,n),n&=~Lu,n&=~Kr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-jt(l),p=1<<c;s[c]=-1,l&=~p}a!==0&&To(t,a,n)}function zu(){return(Be&6)===0?(rl(0),!1):!0}function Od(){if(be!==null){if(ke===0)var t=be.return;else t=be,Ea=Fr=null,Vf(t),Cs=null,Vo=0,t=be;for(;t!==null;)E0(t.alternate,t),t=t.return;be=null}}function Vs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,sM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ra=0,Od(),Qe=t,be=a=ya(t.current,null),Ce=n,ke=0,hi=null,or=!1,Is=ka(t,n),Nd=!1,Fs=pi=Lu=Kr=lr=cn=0,ei=il=null,Dd=!1,wa=Eo(t,n),ql(),a}function e_(t,n){xe=null,mt.H=_u,n===Rs||n===iu?(n=lg(),ke=3):n===wf?(n=lg(),ke=4):ke=n===id?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,hi=n,be===null&&(cn=1,vu(t,bi(n,t.current)))}function n_(){var t=Pn.current;return t===null?!0:(Ce&4194048)===Ce?Gn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?t===Gn:!1}function i_(){var t=mt.H;return mt.H=_u,t===null?_u:t}function a_(){var t=mt.A;return mt.A=Oy,t}function Bu(){cn=4,or||(Ce&4194048)!==Ce&&Pn.current!==null||(Is=!0),(lr&134217727)===0&&(Kr&134217727)===0||Qe===null||cr(Qe,Ce,pi,!1)}function Pd(t,n,a){var s=Be;Be|=2;var l=i_(),c=a_();(Qe!==t||Ce!==n)&&(Iu=null,Vs(t,n)),n=!1;var p=cn;t:do try{if(ke!==0&&be!==null){var b=be,I=hi;switch(ke){case 8:Od(),p=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var j=ke;if(ke=0,hi=null,ks(t,b,I,j),a&&Is){p=0;break t}break;default:j=ke,ke=0,hi=null,ks(t,b,I,j)}}Fy(),p=cn;break}catch(ot){e_(t,ot)}while(!0);return n&&t.shellSuspendCounter++,Ea=Fr=null,Be=s,mt.H=l,mt.A=c,be===null&&(Qe=null,Ce=0,ql()),p}function Fy(){for(;be!==null;)r_(be)}function zy(t,n){var a=Be;Be|=2;var s=i_(),l=a_();Qe!==t||Ce!==n?(Iu=null,Pu=pt()+500,Vs(t,n)):Is=ka(t,n);t:do try{if(ke!==0&&be!==null){n=be;var c=hi;e:switch(ke){case 1:ke=0,hi=null,ks(t,n,c,1);break;case 2:case 9:if(sg(c)){ke=0,hi=null,s_(n);break}n=function(){ke!==2&&ke!==9||Qe!==t||(ke=7),sa(t)},c.then(n,n);break t;case 3:ke=7;break t;case 4:ke=5;break t;case 7:sg(c)?(ke=0,hi=null,s_(n)):(ke=0,hi=null,ks(t,n,c,7));break;case 5:var p=null;switch(be.tag){case 26:p=be.memoizedState;case 5:case 27:var b=be;if(p?j_(p):b.stateNode.complete){ke=0,hi=null;var I=b.sibling;if(I!==null)be=I;else{var j=b.return;j!==null?(be=j,Hu(j)):be=null}break e}}ke=0,hi=null,ks(t,n,c,5);break;case 6:ke=0,hi=null,ks(t,n,c,6);break;case 8:Od(),cn=6;break t;default:throw Error(r(462))}}By();break}catch(ot){e_(t,ot)}while(!0);return Ea=Fr=null,mt.H=s,mt.A=l,Be=a,be!==null?0:(Qe=null,Ce=0,ql(),cn)}function By(){for(;be!==null&&!Ot();)r_(be)}function r_(t){var n=y0(t.alternate,t,wa);t.memoizedProps=t.pendingProps,n===null?Hu(t):be=n}function s_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=p0(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=p0(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:Vf(n);var s=n;s===Cn&&(Ee?(Jl(s),s.tag===5&&s.stateNode!=null&&(je=s.stateNode)):(Jl(s),Ee=!0));default:E0(a,n),n=be=Km(n,wa),n=y0(a,n,wa)}t.memoizedProps=t.pendingProps,n===null?Hu(t):be=n}function ks(t,n,a,s){Ea=Fr=null,Vf(n),Cs=null,Vo=0;var l=n.return;try{if(Ay(t,l,n,a,Ce)){cn=1,vu(t,bi(a,t.current)),be=null;return}}catch(c){if(l!==null)throw be=l,c;cn=1,vu(t,bi(a,t.current)),be=null;return}n.flags&32768?(Ee||s===1?t=!0:Is||(Ce&536870912)!==0?t=!1:(or=t=!0,(s===2||s===9||s===3||s===6)&&(s=Pn.current,s!==null&&s.tag===13&&(s.flags|=16384))),o_(n,t)):Hu(n)}function Hu(t){var n=t;do{if((n.flags&32768)!==0){o_(n,or);return}t=n.return;var a=Ny(n.alternate,n,wa);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);cn===0&&(cn=5)}function o_(t,n){do{var a=Dy(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);cn=6,be=null}function l_(t,n,a,s,l,c,p,b,I,j,ot,Tt){t.cancelPendingCommit=null;do Gu();while(on!==0);if((Be&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Qe&&(be=Qe=null,Ce=0),Qr=n,Hi=t,ra=a,Ld=l,j0=s,Hy(t,n,a,p,b,I,Tt)}}function Hy(t,n,a,s,l,c,p){var b=n.lanes|n.childLanes;if(Ud=b,b|=gf,ds(t,a,b,s,l,c),Bs=null,(a&335544064)===a?(Hs=py(t),s=10262):(Hs=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,qy(yt,function(){return Bd(),null})):(t.callbackNode=null,t.callbackPriority=0),Au=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=mt.T,mt.T=null,l=Nt.p,Nt.p=2,c=Be,Be|=4;try{Uy(t,n,a)}finally{Be=c,Nt.p=l,mt.T=s}}on=1,Au?zs=dM(p,t.containerInfo,Hs,Id,Fd,Vy,zd,Bd,Gy):(Id(),Fd(),zd())}function Gy(t){if(on!==0){var n=Hi.onRecoverableError;n(t,{componentStack:null})}}function Vy(){on===3&&(on=0,X0(Qr,Hi),on=4)}function Id(){if(on===1){on=0;var t=Hi,n=Qr,a=ra,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=mt.T,mt.T=null;var l=Nt.p;Nt.p=2;var c=Be;Be|=4;try{tl=wu=!1,V0(n,t,a),a=jd;var p=Bm(t.containerInfo),b=a.focusedElem,I=a.selectionRange;if(p!==b&&b&&b.ownerDocument&&zm(b.ownerDocument.documentElement,b)){if(I!==null&&ff(b)){var j=I.start,ot=I.end;if(ot===void 0&&(ot=j),"selectionStart"in b)b.selectionStart=j,b.selectionEnd=Math.min(ot,b.value.length);else{var Tt=b.ownerDocument||document,Z=Tt&&Tt.defaultView||window;if(Z.getSelection){var st=Z.getSelection(),Yt=b.textContent.length,ee=Math.min(I.start,Yt),Se=I.end===void 0?ee:Math.min(I.end,Yt);!st.extend&&ee>Se&&(p=Se,Se=ee,ee=p);var Q=Fm(b,ee),V=Fm(b,Se);if(Q&&V&&(st.rangeCount!==1||st.anchorNode!==Q.node||st.anchorOffset!==Q.offset||st.focusNode!==V.node||st.focusOffset!==V.offset)){var it=Tt.createRange();it.setStart(Q.node,Q.offset),st.removeAllRanges(),ee>Se?(st.addRange(it),st.extend(V.node,V.offset)):(it.setEnd(V.node,V.offset),st.addRange(it))}}}}for(Tt=[],st=b;st=st.parentNode;)st.nodeType===1&&Tt.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<Tt.length;b++){var Et=Tt[b];Et.element.scrollLeft=Et.left,Et.element.scrollTop=Et.top}}js=!!Qd,jd=Qd=null}finally{Be=c,Nt.p=l,mt.T=s}}t.current=n,on=2}}function Fd(){if(on===2){on=0;var t=Hi,n=Qr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=mt.T,mt.T=null;var s=Nt.p;Nt.p=2;var l=Be;Be|=4;try{I0(t,n.alternate,n)}finally{Be=l,Nt.p=s,mt.T=a}}on=3}}function zd(){if(on===4||on===3){on=0;var t=zs;zs=null,Gt();var n=Hi,a=Qr,s=ra,l=j0,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?on=5:(on=0,Qr=Hi=null,u_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(ur=null),hs(s),a=a.stateNode,se&&typeof se.onCommitFiberRoot=="function")try{se.onCommitFiberRoot(ne,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=mt.T,c=Nt.p,Nt.p=2,mt.T=null;try{for(var p=n.onRecoverableError,b=0;b<l.length;b++){var I=l[b];p(I.value,{componentStack:I.stack})}}finally{mt.T=a,Nt.p=c}}if(l=Bs,p=Hs,Hs=null,l!==null&&(Bs=null,p===null&&(p=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(p),a!==void 0&&t.finished.finally(a);(ra&3)!==0&&Gu(),sa(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Fu?al++:(al=0,Fu=n):(al=0,Fu=null),rl(0)}}function u_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Bo(n)))}function Gu(){return zs!==null&&(zs.skipTransition(),zs=null),Id(),Fd(),zd(),Bd()}function Bd(){if(on!==5)return!1;var t=Hi,n=Ud;Ud=0;var a=hs(ra),s=mt.T,l=Nt.p;try{Nt.p=32>a?32:a,mt.T=null,a=Ld,Ld=null;var c=Hi,p=ra;if(on=0,Qr=Hi=null,ra=0,(Be&6)!==0)throw Error(r(331));var b=Be;if(Be|=4,Z0(c.current),W0(c,c.current,p,a),Be=b,rl(0,!1),se&&typeof se.onPostCommitFiberRoot=="function")try{se.onPostCommitFiberRoot(ne,c)}catch{}return!0}finally{Nt.p=l,mt.T=s,u_(t,n)}}function c_(t,n,a){n=bi(a,n),n=nd(t.stateNode,n,2),t=er(t,n,2),t!==null&&(Xa(t,2),sa(t))}function Xe(t,n,a){if(t.tag===3)c_(t,t,a);else for(;n!==null;){if(n.tag===3){c_(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ur===null||!ur.has(s))){t=bi(a,t),a=s0(2),s=er(n,a,2),s!==null&&(o0(a,s,n,t),Xa(s,2),sa(s));break}}n=n.return}}function Hd(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new Py;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(Nd=!0,l.add(a),t=ky.bind(null,t,n,a),n.then(t,t))}function ky(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(Ce&a)===a&&((cn===4||cn===3&&(Ce&62914560)===Ce&&300>pt()-Ou)&&(Be&2)===0?Vs(t,0):Lu|=a,Fs===Ce&&(Fs=0)),sa(t)}function f_(t,n){n===0&&(n=cs()),t=Or(t,n),t!==null&&(Xa(t,n),sa(t))}function Xy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),f_(t,a)}function Wy(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),f_(t,a)}function qy(t,n){return Rt(t,n)}var Xs=null,Ws=null,Gd=!1,Vu=!1,Vd=!1,fr=0;function sa(t){t!==Ws&&t.next===null&&(Ws===null?Xs=Ws=t:Ws=Ws.next=t),Vu=!0,Gd||(Gd=!0,Zy())}function rl(t,n){if(!Vd&&Vu){Vd=!0;do for(var a=!1,s=Xs;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var p=s.suspendedLanes,b=s.pingedLanes;c=(1<<31-jt(42|t)+1)-1,c&=l&~(p&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,m_(s,c))}else c=Ce,c=us(s,s===Qe?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||ka(s,c)||(a=!0,m_(s,c));s=s.next}while(a);Vd=!1}}function Yy(){d_()}function d_(){Vu=Gd=!1;var t=0;fr!==0&&rM()&&(t=fr);for(var n=pt(),a=null,s=Xs;s!==null;){var l=s.next,c=h_(s,n);c===0?(s.next=null,a===null?Xs=l:a.next=l,l===null&&(Ws=a)):(a=s,(t!==0||(c&3)!==0)&&(Vu=!0)),s=l}on!==0&&on!==5||rl(t),fr!==0&&(fr=0)}function h_(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var p=31-jt(c),b=1<<p,I=l[p];I===-1?((b&a)===0||(b&s)!==0)&&(l[p]=ga(b,n)):I<=n&&(t.expiredLanes|=b),c&=~b}if(n=Qe,a=Ce,a=us(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(ke===2||ke===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&vt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ka(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&vt(s),hs(a)){case 2:case 8:a=z;break;case 32:a=yt;break;case 268435456:a=Bt;break;default:a=yt}return s=p_.bind(null,t),a=Rt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&vt(s),t.callbackPriority=2,t.callbackNode=null,2}function p_(t,n){if(on!==0&&on!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Gu()&&t.callbackNode!==a)return null;var s=Ce;return s=us(t,t===Qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:($0(t,s,n),h_(t,pt()),t.callbackNode!=null&&t.callbackNode===a?p_.bind(null,t):null)}function m_(t,n){if(Gu())return null;$0(t,n,!0)}function Zy(){oM(function(){(Be&6)!==0?Rt(zt,Yy):d_()})}function kd(){if(fr===0){var t=Hr;t===0&&(t=an,an<<=1,(an&261888)===0&&(an=256)),fr=t}return fr}function g_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:zl(t)}function Ky(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=g_((l[Ln]||null).action),p=s.submitter;p&&(n=(n=p[Ln]||null)?g_(n.formAction):p.getAttribute("formAction"),n!==null&&(c=n,p=null));var b=new Vl("action","action",null,s,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(fr!==0){var I=new FormData(l,p);jf(a,{pending:!0,data:I,method:l.method,action:c},null,I)}}else typeof c=="function"&&(b.preventDefault(),I=new FormData(l,p),jf(a,{pending:!0,data:I,method:l.method,action:c},c,I))},currentTarget:l}]})}}for(var Xd=0;Xd<mf.length;Xd++){var Wd=mf[Xd],Qy=Wd.toLowerCase(),jy=Wd[0].toUpperCase()+Wd.slice(1);Ii(Qy,"on"+jy)}Ii(Vm,"onAnimationEnd"),Ii(km,"onAnimationIteration"),Ii(Xm,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(sy,"onTransitionRun"),Ii(oy,"onTransitionStart"),Ii(ly,"onTransitionCancel"),Ii(Wm,"onTransitionEnd"),sn("onMouseEnter",["mouseout","mouseover"]),sn("onMouseLeave",["mouseout","mouseover"]),sn("onPointerEnter",["pointerout","pointerover"]),sn("onPointerLeave",["pointerout","pointerover"]),Ne("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ne("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ne("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ne("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ne("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ne("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Jy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function __(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var p=s.length-1;0<=p;p--){var b=s[p],I=b.instance,j=b.currentTarget;if(b=b.listener,I!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=j;try{c(l)}catch(ot){Wl(ot)}l.currentTarget=null,c=I}else for(p=0;p<s.length;p++){if(b=s[p],I=b.instance,j=b.currentTarget,b=b.listener,I!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=j;try{c(l)}catch(ot){Wl(ot)}l.currentTarget=null,c=I}}}}function Ae(t,n){var a=n[G];a===void 0&&(a=n[G]=new Set);var s=t+"__bubble";a.has(s)||(v_(n,t,2,!1),a.add(s))}function qd(t,n,a){var s=0;n&&(s|=4),v_(a,t,s,n)}var ku="_reactListening"+Math.random().toString(36).slice(2);function Yd(t){if(!t[ku]){t[ku]=!0,rn.forEach(function(a){a!=="selectionchange"&&(Jy.has(a)||qd(a,!1,t),qd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ku]||(n[ku]=!0,qd("selectionchange",!1,n))}}function v_(t,n,a,s){switch(ov(n)){case 2:var l=XM;break;case 8:l=WM;break;default:l=hh}a=l.bind(null,n,a,t),l=void 0,!tf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Zd(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var p=s.tag;if(p===3||p===4){var b=s.stateNode.containerInfo;if(b===l)break;if(p===4)for(p=s.return;p!==null;){var I=p.tag;if((I===3||I===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;b!==null;){if(p=qt(b),p===null)return;if(I=p.tag,I===5||I===6||I===26||I===27){s=c=p;continue t}b=b.parentNode}}s=s.return}vm(function(){var j=c,ot=Jc(a),Tt=[];t:{var Z=qm.get(t);if(Z!==void 0){var st=Vl,Yt=t;switch(t){case"keypress":if(Hl(a)===0)break t;case"keydown":case"keyup":st=IS;break;case"focusin":Yt="focus",st=rf;break;case"focusout":Yt="blur",st=rf;break;case"beforeblur":case"afterblur":st=rf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=TS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=GS;break;case Vm:case km:case Xm:st=RS;break;case Wm:st=kS;break;case"scroll":case"scrollend":st=MS;break;case"wheel":st=WS;break;case"copy":case"cut":case"paste":st=wS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=Em;break;case"submit":st=BS;break;case"toggle":case"beforetoggle":st=YS}var ee=(n&4)!==0,Se=!ee&&(t==="scroll"||t==="scrollend"),Q=ee?Z!==null?Z+"Capture":null:Z;ee=[];for(var V=j,it;V!==null;){var Et=V;if(it=Et.stateNode,Et=Et.tag,Et!==5&&Et!==26&&Et!==27||it===null||Q===null||(Et=Co(V,Q),Et!=null&&ee.push(ol(V,Et,it))),Se)break;V=V.return}0<ee.length&&(Z=new st(Z,Yt,null,a,ot),Tt.push({event:Z,listeners:ee}))}}if((n&7)===0){t:{if(st=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",st&&a!==jc&&(Yt=a.relatedTarget||a.fromElement)&&(qt(Yt)||Yt[A]))break t;(Z||st)&&(Yt=ot.window===ot?ot:(st=ot.ownerDocument)?st.defaultView||st.parentWindow:window,Z?(st=a.relatedTarget||a.toElement,Z=j,st=st?qt(st):null,st!==null&&(Se=f(st),ee=st.tag,st!==Se||ee!==5&&ee!==27&&ee!==6)&&(st=null)):(Z=null,st=j),Z!==st&&(ee=ym,Et="onMouseLeave",Q="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(ee=Em,Et="onPointerLeave",Q="onPointerEnter",V="pointer"),Se=Z==null?Yt:ce(Z),it=st==null?Yt:ce(st),Yt=new ee(Et,V+"leave",Z,a,ot),Yt.target=Se,Yt.relatedTarget=it,Et=null,qt(ot)===j&&(ee=new ee(Q,V+"enter",st,a,ot),ee.target=it,ee.relatedTarget=Se,Et=ee),Se=Et,ee=Z&&st?P(Z,st,$y):null,Z!==null&&x_(Tt,Yt,Z,ee,!1),st!==null&&Se!==null&&x_(Tt,Se,st,ee,!0)))}t:{if(Z=j?ce(j):window,st=Z.nodeName&&Z.nodeName.toLowerCase(),st==="select"||st==="input"&&Z.type==="file")var Jt=Dm;else if(wm(Z))if(Um)Jt=iy;else{Jt=ey;var we=ty}else st=Z.nodeName,!st||st.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?j&&Qc(j.elementType)&&(Jt=Dm):Jt=ny;if(Jt&&(Jt=Jt(t,j))){Nm(Tt,Jt,a,ot);break t}we&&we(t,Z,j)}switch(we=j?ce(j):window,t){case"focusin":(wm(we)||we.contentEditable==="true")&&(xs=we,df=j,Io=null);break;case"focusout":Io=df=xs=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,Hm(Tt,a,ot);break;case"selectionchange":if(ry)break;case"keydown":case"keyup":Hm(Tt,a,ot)}var ae;if(of)t:{switch(t){case"compositionstart":var fe="onCompositionStart";break t;case"compositionend":fe="onCompositionEnd";break t;case"compositionupdate":fe="onCompositionUpdate";break t}fe=void 0}else vs?Rm(t,a)&&(fe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(fe="onCompositionStart");fe&&(Tm&&a.locale!=="ko"&&(vs||fe!=="onCompositionStart"?fe==="onCompositionEnd"&&vs&&(ae=xm()):(qa=ot,ef="value"in qa?qa.value:qa.textContent,vs=!0)),we=Xu(j,fe),0<we.length&&(fe=new Mm(fe,t,null,a,ot),Tt.push({event:fe,listeners:we}),ae?fe.data=ae:(ae=Cm(a),ae!==null&&(fe.data=ae)))),(ae=KS?QS(t,a):jS(t,a))&&(fe=Xu(j,"onBeforeInput"),0<fe.length&&(we=new Mm("onBeforeInput","beforeinput",null,a,ot),Tt.push({event:we,listeners:fe}),we.data=ae)),Ky(Tt,t,j,a,ot)}__(Tt,n)})}function ol(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Xu(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Co(t,a),l!=null&&s.unshift(ol(t,l,c)),l=Co(t,n),l!=null&&s.push(ol(t,l,c))),t.tag===3)return s;t=t.return}return[]}function $y(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function x_(t,n,a,s,l){for(var c=n._reactName,p=[];a!==null&&a!==s;){var b=a,I=b.alternate,j=b.stateNode;if(b=b.tag,I!==null&&I===s)break;b!==5&&b!==26&&b!==27||j===null||(I=j,l?(j=Co(a,c),j!=null&&p.unshift(ol(a,j,I))):l||(j=Co(a,c),j!=null&&p.push(ol(a,j,I)))),a=a.return}p.length!==0&&t.push({event:n,listeners:p})}var tM=/\r\n?/g,eM=/\u0000|\uFFFD/g;function S_(t){return(typeof t=="string"?t:""+t).replace(tM,`
`).replace(eM,"")}function y_(t,n){return n=S_(n),S_(t)===n}function We(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||ms(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&ms(t,""+s);else return;break;case"className":yi(t,"class",s);break;case"tabIndex":yi(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":yi(t,a,s);break;case"style":gm(t,s,c);return;case"data":if(n!=="object"){yi(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&We(t,n,"name",l.name,l,null),We(t,n,"formEncType",l.formEncType,l,null),We(t,n,"formMethod",l.formMethod,l,null),We(t,n,"formTarget",l.formTarget,l,null)):(We(t,n,"encType",l.encType,l,null),We(t,n,"method",l.method,l,null),We(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Qi);return;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=zl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),ui(t,"popover",s);break;case"xlinkActuate":ve(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ve(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ve(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ve(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ve(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ve(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ve(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ve(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ve(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ui(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=SS.get(a)||a,ui(t,a,s);else return}de=!0}function Kd(t,n,a,s,l,c){switch(a){case"style":gm(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")ms(t,s);else if(typeof s=="number"||typeof s=="bigint")ms(t,""+s);else return;break;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Ln]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}de=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):ui(t,a,s)}return}de=!0}function zn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var p=a[c];if(p!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:We(t,n,c,p,a,null)}}l&&We(t,n,"srcSet",a.srcSet,a,null),s&&We(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var b=c=p=l=null,I=null,j=null;for(s in a)if(a.hasOwnProperty(s)){var ot=a[s];if(ot!=null)switch(s){case"name":l=ot;break;case"type":p=ot;break;case"checked":I=ot;break;case"defaultChecked":j=ot;break;case"value":c=ot;break;case"defaultValue":b=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(r(137,n));break;default:We(t,n,s,ot,a,null)}}dm(t,c,b,I,j,p,l,!1);return;case"select":Ae("invalid",t),s=p=c=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":c=b;break;case"defaultValue":p=b;break;case"multiple":s=b;default:We(t,n,l,b,a,null)}n=c,a=p,t.multiple=!!s,n!=null?ps(t,!!s,n,!1):a!=null&&ps(t,!!s,a,!0);return;case"textarea":Ae("invalid",t),c=l=s=null;for(p in a)if(a.hasOwnProperty(p)&&(b=a[p],b!=null))switch(p){case"value":s=b;break;case"defaultValue":l=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:We(t,n,p,b,a,null)}pm(t,s,l,c);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":We(t,n,I,s,a,null));return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(s=0;s<sl.length;s++)Ae(sl[s],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(s=a[j],s!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:We(t,n,j,s,a,null)}return;default:if(Qc(n)){for(ot in a)a.hasOwnProperty(ot)&&(s=a[ot],s!==void 0&&Kd(t,n,ot,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&We(t,n,b,s,a,null))}var nM={};function iM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,p=null,b=null,I=null,j=null,ot=null;for(st in a){var Tt=a[st];if(a.hasOwnProperty(st)&&Tt!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":I=Tt;default:s.hasOwnProperty(st)||We(t,n,st,null,s,Tt)}}for(var Z in s){var st=s[Z];if(Tt=a[Z],s.hasOwnProperty(Z)&&(st!=null||Tt!=null))switch(Z){case"type":st!==Tt&&(de=!0),c=st;break;case"name":st!==Tt&&(de=!0),l=st;break;case"checked":st!==Tt&&(de=!0),j=st;break;case"defaultChecked":st!==Tt&&(de=!0),ot=st;break;case"value":st!==Tt&&(de=!0),p=st;break;case"defaultValue":st!==Tt&&(de=!0),b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:st!==Tt&&We(t,n,Z,st,s,Tt)}}Zc(t,p,b,I,j,ot,c,l);return;case"select":st=p=b=Z=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":st=I;default:s.hasOwnProperty(c)||We(t,n,c,null,s,I)}for(l in s)if(c=s[l],I=a[l],s.hasOwnProperty(l)&&(c!=null||I!=null))switch(l){case"value":c!==I&&(de=!0),Z=c;break;case"defaultValue":c!==I&&(de=!0),b=c;break;case"multiple":c!==I&&(de=!0),p=c;default:c!==I&&We(t,n,l,c,s,I)}n=b,a=p,s=st,Z!=null?ps(t,!!a,Z,!1):!!s!=!!a&&(n!=null?ps(t,!!a,n,!0):ps(t,!!a,a?[]:"",!1));return;case"textarea":st=Z=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:We(t,n,b,null,s,l)}for(p in s)if(l=s[p],c=a[p],s.hasOwnProperty(p)&&(l!=null||c!=null))switch(p){case"value":l!==c&&(de=!0),Z=l;break;case"defaultValue":l!==c&&(de=!0),st=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&We(t,n,p,l,s,c)}hm(t,Z,st);return;case"option":for(var Yt in a)Z=a[Yt],a.hasOwnProperty(Yt)&&Z!=null&&!s.hasOwnProperty(Yt)&&(Yt==="selected"?t.selected=!1:We(t,n,Yt,null,s,Z));for(I in s)Z=s[I],st=a[I],s.hasOwnProperty(I)&&Z!==st&&(Z!=null||st!=null)&&(I==="selected"?(Z!==st&&(de=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):We(t,n,I,Z,s,st));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ee in a)Z=a[ee],a.hasOwnProperty(ee)&&Z!=null&&!s.hasOwnProperty(ee)&&We(t,n,ee,null,s,Z);for(j in s)if(Z=s[j],st=a[j],s.hasOwnProperty(j)&&Z!==st&&(Z!=null||st!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(r(137,n));break;default:We(t,n,j,Z,s,st)}return;default:if(Qc(n)){for(var Se in a)Z=a[Se],a.hasOwnProperty(Se)&&Z!==void 0&&!s.hasOwnProperty(Se)&&Kd(t,n,Se,void 0,s,Z);for(ot in s)Z=s[ot],st=a[ot],!s.hasOwnProperty(ot)||Z===st||Z===void 0&&st===void 0||Kd(t,n,ot,Z,s,st);return}}for(var Q in a)Z=a[Q],a.hasOwnProperty(Q)&&Z!=null&&!s.hasOwnProperty(Q)&&We(t,n,Q,null,s,Z);for(Tt in s)Z=s[Tt],st=a[Tt],!s.hasOwnProperty(Tt)||Z===st||Z==null&&st==null||We(t,n,Tt,Z,s,st)}function M_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function aM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,p=l.initiatorType,b=l.duration;if(c&&b&&M_(p)){for(p=0,b=l.responseEnd,s+=1;s<a.length;s++){var I=a[s],j=I.startTime;if(j>b)break;var ot=I.transferSize,Tt=I.initiatorType;ot&&M_(Tt)&&(I=I.responseEnd,p+=ot*(I<b?1:(b-j)/(I-j)))}if(--s,n+=8*(c+p)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Qd=null,jd=null;function ll(t){return t.nodeType===9?t:t.ownerDocument}function E_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function T_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function b_(t,n,a,s){return a=ll(a).createElement(t),a[yn]=s,a[Ln]=n,zn(a,t,n),Xt(a),a}function Jd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $d=null;function rM(){var t=window.event;return t&&t.type==="popstate"?t===$d?!1:($d=t,!0):($d=null,!1)}var th=typeof setTimeout=="function"?setTimeout:void 0,sM=typeof clearTimeout=="function"?clearTimeout:void 0,A_=typeof Promise=="function"?Promise:void 0,R_=typeof requestAnimationFrame=="function"?requestAnimationFrame:th,oM=typeof queueMicrotask=="function"?queueMicrotask:typeof A_<"u"?function(t){return A_.resolve(null).then(t).catch(lM)}:th;function lM(t){setTimeout(function(){throw t})}function dr(t){return t==="head"}function C_(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Js(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")lh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,lh(a);for(var c=a.firstChild;c;){var p=c.nextSibling,b=c.nodeName;c[It]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=p}}else a==="body"&&lh(t.ownerDocument.body);a=l}while(a);Js(n)}function w_(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function N_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function D_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function uM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function eh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return uM(n,a,t)}function cM(t){return t.documentElement.clientHeight}function fM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function dM(t,n,a,s,l,c,p,b,I){var j=n.nodeType===9?n:n.ownerDocument;try{var ot=j.startViewTransition({update:function(){var Z=j.defaultView,st=Z.navigation&&Z.navigation.transition,Yt=j.fonts.status;s();var ee=[];if(Yt==="loaded"&&(cM(j),j.fonts.status==="loading"&&ee.push(j.fonts.ready)),Yt=ee.length,t!==null)for(var Se=t.suspenseyImages,Q=0,V=0;V<Se.length;V++){var it=Se[V];if(!it.complete){var Et=it.getBoundingClientRect();if(0<Et.bottom&&0<Et.right&&Et.top<Z.innerHeight&&Et.left<Z.innerWidth){if(Q+=J_(it),Q>Yu){ee.length=Yt;break}it=new Promise(fM.bind(it)),ee.push(it)}}}if(0<ee.length)return Z=Promise.race([Promise.all(ee),new Promise(function(Jt){return setTimeout(Jt,500)})]).then(l,l),(st?Promise.allSettled([st.finished,Z]):Z).then(c,c);if(l(),st)return st.finished.then(c,c);c()},types:a});j.__reactViewTransition=ot;var Tt=[];return ot.ready.then(function(){for(var Z=j.documentElement.getAnimations({subtree:!0}),st=0;st<Z.length;st++){var Yt=Z[st],ee=Yt.effect,Se=ee.pseudoElement;if(Se!=null&&Se.startsWith("::view-transition")){Tt.push(Yt),Yt=ee.getKeyframes();for(var Q=Se=void 0,V=!0,it=0;it<Yt.length;it++){var Et=Yt[it],Jt=Et.width;if(Se===void 0)Se=Jt;else if(Se!==Jt){V=!1;break}if(Jt=Et.height,Q===void 0)Q=Jt;else if(Q!==Jt){V=!1;break}delete Et.width,delete Et.height,Et.transform==="none"&&delete Et.transform}V&&Se!==void 0&&Q!==void 0&&(ee.setKeyframes(Yt),V=getComputedStyle(ee.target,ee.pseudoElement),V.width!==Se||V.height!==Q)&&(V=Yt[0],V.width=Se,V.height=Q,V=Yt[Yt.length-1],V.width=Se,V.height=Q,ee.setKeyframes(Yt))}}p()},function(Z){j.__reactViewTransition===ot&&(j.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&I(Z)}finally{s(),l(),p()}}),ot.finished.finally(function(){for(var Z=0;Z<Tt.length;Z++)Tt[Z].cancel();j.__reactViewTransition===ot&&(j.__reactViewTransition=null),b()}),ot}catch{return s(),l(),p(),null}}function jr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}jr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:M({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},jr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},jr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function U_(t){return{name:t,group:new jr("group",t),imagePair:new jr("image-pair",t),old:new jr("old",t),new:new jr("new",t)}}function gi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(O_(c,t,n,a)===-1){var p=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(I){p.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(l=p.removeEventListener.bind(p,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=qs(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),_(this._fragmentFiber.child,!1,hM,t,b,s)}this._eventListeners=c}};function hM(t,n,a,s){return S(t).addEventListener(n,a,s),!1}gi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=O_(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=qs(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,pM,t,a,l),s.splice(n,1),c!==null&&c()}};function pM(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function qs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function L_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function O_(t,n,a,s){if(t.length===0)return-1;s=L_(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&L_(c.optionsOrUseCapture)===s)return l}return-1}gi.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,qs(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,qs(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},gi.prototype.focus=function(t){_(this._fragmentFiber.child,!0,P_,t,void 0,void 0)};function P_(t,n){return t.tag===6?!1:(t=S(t),AM(t,n))}gi.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,nh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!P_(n[a],t);a--);};function nh(t,n){return n.push(t),!1}gi.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=S(t),t=ll(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,mM,t,void 0,void 0))};function mM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,gM,t,void 0,void 0)};function gM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}gi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,_M,t,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var s=Gi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Gi[n++]=s}Gi.length=n}};function _M(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Gi=[],ih=!1;function vM(t,n,a){Gi.push({fragmentInstance:t,observer:n,instance:a}),ih||(ih=!0,RM(function(){ih=!1;var s=Gi;Gi=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}gi.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,xM,t,void 0,void 0),t};function xM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}gi.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},gi.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,nh,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,T(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=R(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),l=S(a[a.length-1]);var c=T(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var p=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),I=p&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&c&&p&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||I||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:p,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||SM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function SM(t,n,a,s,l){var c=qt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=v(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=P(a,c,O),n===null?n=!1:(_(n,!0,F,c,a),c=E,E=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=P(s,c,O),n===null?n=!1:(_(n,!0,L,c,s),c=E,D=E=null,n=c!==null)),n):!1}function I_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];_(this._fragmentFiber.child,!1,nh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=R(this._fragmentFiber);if(s=a?s[1]||s[0]||v(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),I_(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=S(l),I_(l,a)):S(l).scrollIntoView(t),s+=a?-1:1}};function yM(t,n){return t=S(t),F_(t,n),!1}function F_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function z_(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,qs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var p=0,b=0;b<Gi.length;b++){var I=Gi[b];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(Gi[p++]=I)}Gi.length=p,c.observe(t)}),F_(t,n))}function MM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,qs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?vM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ah(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ah(a),Ft(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function EM(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[It])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ni(t.nextSibling),t===null)break}return null}function TM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ni(t.nextSibling),t===null))return null;return t}function B_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ni(t.nextSibling),t===null))return null;return t}function rh(t){return t.data==="$?"||t.data==="$~"}function sh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function bM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Ni(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var oh=null;function H_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ni(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function G_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function AM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function RM(t){R_(function(){R_(function(n){return t(n)})})}function V_(t,n,a){switch(n=ll(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function k_(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&We(t,n,s,null,nM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Qi&&(t.onclick=null),Ft(t)}function lh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ft(t)}var Di=new Map,X_=new Set;function ul(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Na=Nt.d;Nt.d={f:CM,r:wM,D:NM,C:DM,L:UM,m:LM,X:PM,S:OM,M:IM};function CM(){var t=Na.f(),n=zu();return t||n}function wM(t){var n=$t(t);n!==null&&n.tag===5&&n.type==="form"?qg(n):Na.r(t)}var Ys=typeof document>"u"?null:document;function W_(t,n,a){var s=Ys;if(s&&typeof n=="string"&&n){var l=Ei(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),X_.has(l)||(X_.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),zn(n,"link",t),Xt(n),s.head.appendChild(n)))}}function NM(t){Na.D(t),W_("dns-prefetch",t,null)}function DM(t,n){Na.C(t,n),W_("preconnect",t,n)}function UM(t,n,a){Na.L(t,n,a);var s=Ys;if(s&&t&&n){var l='link[rel="preload"][as="'+Ei(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Ei(a.imageSizes)+'"]')):l+='[href="'+Ei(t)+'"]';var c=l;switch(n){case"style":c=Zs(t);break;case"script":c=Ks(t)}if(!(Di.has(c)||(t=M({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Di.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(cl(c))||n==="script"&&s.querySelector(fl(c))))){var p=s.createElement("link");zn(p,"link",t),n==="style"&&(p[Qt]=!0,p.onload=p.onerror=function(){Me(p)}),Xt(p),s.head.appendChild(p)}}}function LM(t,n){Na.m(t,n);var a=Ys;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+Ei(s)+'"][href="'+Ei(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ks(t)}if(!Di.has(c)&&(t=M({rel:"modulepreload",href:t},n),Di.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fl(c)))return}s=a.createElement("link"),zn(s,"link",t),Xt(s),a.head.appendChild(s)}}}function OM(t,n,a){Na.S(t,n,a);var s=Ys;if(s&&t){var l=_e(s).hoistableStyles,c=Zs(t);n=n||"default";var p=l.get(c);if(!p){var b={loading:0,preload:null};if(p=s.querySelector(cl(c)))b.loading=5;else{t=M({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Di.get(c))&&uh(t,a);var I=p=s.createElement("link");Xt(I),zn(I,"link",t),I._p=new Promise(function(j,ot){I.onload=j,I.onerror=ot}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Wu(p,n,s)}p={type:"stylesheet",instance:p,count:1,state:b},l.set(c,p)}}}function PM(t,n){Na.X(t,n);var a=Ys;if(a&&t){var s=_e(a).hoistableScripts,l=Ks(t),c=s.get(l);c||(c=a.querySelector(fl(l)),c||(t=M({src:t,async:!0},n),(n=Di.get(l))&&ch(t,n),c=a.createElement("script"),Xt(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function IM(t,n){Na.M(t,n);var a=Ys;if(a&&t){var s=_e(a).hoistableScripts,l=Ks(t),c=s.get(l);c||(c=a.querySelector(fl(l)),c||(t=M({src:t,async:!0,type:"module"},n),(n=Di.get(l))&&ch(t,n),c=a.createElement("script"),Xt(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function q_(t,n,a,s){var l=(l=en.current)?ul(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Zs(a.href),n=_e(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Zs(a.href);var c=_e(l).hoistableStyles,p=c.get(t);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,p),(c=l.querySelector(cl(t)))?c._p||(p.instance=c,p.state.loading=5):(c=Di.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(t,c)),FM(l,t,c,p.state))),n&&s===null)throw Error(r(528,""));return p}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ks(a),n=_e(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Zs(t){return'href="'+Ei(t)+'"'}function cl(t){return'link[rel="stylesheet"]['+t+"]"}function Y_(t){return M({},t,{"data-precedence":t.precedence,precedence:null})}function FM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Qt]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Qt]=!0,n.onload=n.onerror=Me.bind(null,n),zn(n,"link",a),Xt(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Ks(t){return'[src="'+Ei(t)+'"]'}function fl(t){return"script[async]"+t}function Z_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+Ei(a.href)+'"]');if(s)return n.instance=s,Xt(s),s;var l=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Xt(s),zn(s,"style",l),Wu(s,a.precedence,t),n.instance=s;case"stylesheet":l=Zs(a.href);var c=t.querySelector(cl(l));if(c)return n.state.loading|=4,n.instance=c,Xt(c),c;s=Y_(a),(l=Di.get(l))&&uh(s,l),c=(t.ownerDocument||t).createElement("link"),Xt(c);var p=c;return p._p=new Promise(function(b,I){p.onload=b,p.onerror=I}),zn(c,"link",s),n.state.loading|=4,Wu(c,a.precedence,t),n.instance=c;case"script":return c=Ks(a.src),(l=t.querySelector(fl(c)))?(n.instance=l,Xt(l),l):(s=a,(l=Di.get(c))&&(s=M({},a),ch(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Xt(l),zn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Wu(s,a.precedence,t));return n.instance}function Wu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,p=0;p<s.length;p++){var b=s[p];if(b.dataset.precedence===n)c=b;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function uh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ch(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var qu=null;function K_(t,n,a){if(qu===null){var s=new Map,l=qu=new Map;l.set(a,s)}else l=qu,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[It]||c[yn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var p=c.getAttribute(n)||"";p=t+p;var b=s.get(p);b?b.push(c):s.set(p,[c])}}return s}function fh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function zM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Q_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function j_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function J_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=J_(n),t.suspenseyImages.push(n)),t=GM.bind(t),n.decode().then(t,t))}function BM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Zs(s.href),c=n.querySelector(cl(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=dl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Xt(c);return}c=n.ownerDocument||n,s=Y_(s),(l=Di.get(l))&&uh(s,l),c=c.createElement("link"),Xt(c);var p=c;p._p=new Promise(function(b,I){p.onload=b,p.onerror=I}),zn(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=dl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Yu=0;function HM(t,n){return t.stylesheets&&t.count===0&&Ku(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Yu===0&&(Yu=62500*aM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Yu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function tv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ku(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function dl(){this.count--,tv(this)}function GM(){this.imgCount--,tv(this)}var Zu=null;function Ku(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Zu=new Map,n.forEach(VM,t),Zu=null,dl.call(t))}function VM(t,n){if(!(n.state.loading&4)){var a=Zu.get(t);if(a)var s=a.get(null);else{a=new Map,Zu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var p=l[c];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(a.set(p.dataset.precedence,p),s=p)}s&&a.set(null,s)}l=n.instance,p=l.getAttribute("data-precedence"),c=a.get(p)||s,c===s&&a.set(null,l),a.set(p,l),this.count++,s=dl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Qs={$$typeof:et,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function kM(t,n,a,s,l,c,p,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fs(0),this.hiddenUpdates=fs(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function ev(t,n,a,s,l,c,p,b,I,j,ot,Tt){return t=new kM(t,n,a,p,I,j,ot,Tt,b),n=1,c===!0&&(n|=24),c=Jn(3,null,null,n),t.current=c,c.stateNode=t,n=Af(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},Nf(c),t}function nv(t){return t?(t=Ms,t):Ms}function iv(t,n,a,s,l,c){l=nv(l),s.context===null?s.context=l:s.pendingContext=l,s=tr(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=er(t,s,n),a!==null&&(ni(a,t,n),ko(a,t,n))}function av(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function dh(t,n){av(t,n),(t=t.alternate)&&av(t,n)}function rv(t){if(t.tag===13||t.tag===31){var n=Or(t,67108864);n!==null&&ni(n,t,67108864),dh(t,67108864)}}function sv(t){if(t.tag===13||t.tag===31){var n=mi();n=Ao(n);var a=Or(t,n);a!==null&&ni(a,t,n),dh(t,n)}}var js=!0;function XM(t,n,a,s){var l=mt.T;mt.T=null;var c=Nt.p;try{Nt.p=2,hh(t,n,a,s)}finally{Nt.p=c,mt.T=l}}function WM(t,n,a,s){var l=mt.T;mt.T=null;var c=Nt.p;try{Nt.p=8,hh(t,n,a,s)}finally{Nt.p=c,mt.T=l}}function hh(t,n,a,s){if(js){var l=ph(s);if(l===null)Zd(t,n,s,Qu,a),lv(t,s);else if(YM(l,t,n,a,s))s.stopPropagation();else if(lv(t,s),n&4&&-1<qM.indexOf(t)){for(;l!==null;){var c=$t(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var p=Oi(c.pendingLanes);if(p!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;p;){var I=1<<31-jt(p);b.entanglements[1]|=I,p&=~I}sa(c),(Be&6)===0&&(Pu=pt()+500,rl(0))}}break;case 31:case 13:b=Or(c,2),b!==null&&ni(b,c,2),zu(),dh(c,2)}if(c=ph(s),c===null&&Zd(t,n,s,Qu,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else Zd(t,n,s,null,a)}}function ph(t){return t=Jc(t),mh(t)}var Qu=null;function mh(t){if(Qu=null,t=qt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Qu=t,null}function ov(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(St()){case zt:return 2;case z:return 8;case yt:case _t:return 32;case Bt:return 268435456;default:return 32}default:return 32}}var gh=!1,hr=null,pr=null,mr=null,hl=new Map,pl=new Map,gr=[],qM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function lv(t,n){switch(t){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":pr=null;break;case"mouseover":case"mouseout":mr=null;break;case"pointerover":case"pointerout":hl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(n.pointerId)}}function ml(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=$t(n),n!==null&&rv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function YM(t,n,a,s,l){switch(n){case"focusin":return hr=ml(hr,t,n,a,s,l),!0;case"dragenter":return pr=ml(pr,t,n,a,s,l),!0;case"mouseover":return mr=ml(mr,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return hl.set(c,ml(hl.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,pl.set(c,ml(pl.get(c)||null,t,n,a,s,l)),!0}return!1}function uv(t){var n=qt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Il(t.priority,function(){sv(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Il(t.priority,function(){sv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ju(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ph(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);jc=s,a.target.dispatchEvent(s),jc=null}else return n=$t(a),n!==null&&rv(n),t.blockedOn=a,!1;n.shift()}return!0}function cv(t,n,a){ju(t)&&a.delete(n)}function ZM(){gh=!1,hr!==null&&ju(hr)&&(hr=null),pr!==null&&ju(pr)&&(pr=null),mr!==null&&ju(mr)&&(mr=null),hl.forEach(cv),pl.forEach(cv)}function Ju(t,n){t.blockedOn===n&&(t.blockedOn=null,gh||(gh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ZM)))}var $u=null;function fv(t){$u!==t&&($u=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){$u===t&&($u=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(mh(s||a)===null)continue;break}var c=$t(a);c!==null&&(t.splice(n,3),n-=3,jf(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Js(t){function n(I){return Ju(I,t)}hr!==null&&Ju(hr,t),pr!==null&&Ju(pr,t),mr!==null&&Ju(mr,t),hl.forEach(n),pl.forEach(n);for(var a=0;a<gr.length;a++){var s=gr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<gr.length&&(a=gr[0],a.blockedOn===null);)uv(a),a.blockedOn===null&&gr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],p=l[Ln]||null;if(typeof c=="function")p||fv(a);else if(p){var b=null;if(c&&c.hasAttribute("formAction")){if(l=c,p=c[Ln]||null)b=p.formAction;else if(mh(l)!==null)continue}else b=p.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),fv(a)}}}function dv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(p){return l=p})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function _h(t){this._internalRoot=t}tc.prototype.render=_h.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=mi();iv(a,s,t,n,null,null)},tc.prototype.unmount=_h.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;iv(t.current,2,null,t,null,null),zu(),n[A]=null}};function tc(t){this._internalRoot=t}tc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ro();t={blockedOn:null,target:t,priority:n};for(var a=0;a<gr.length&&n!==0&&n<gr[a].priority;a++);gr.splice(a,0,t),a===0&&uv(t)}};var hv=e.version;if(hv!=="19.3.1")throw Error(r(527,hv,"19.3.1"));Nt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var KM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ec=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ec.isDisabled&&ec.supportsFiber)try{ne=ec.inject(KM),se=ec}catch{}}return _l.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=n0,c=i0,p=a0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(p=n.onRecoverableError)),n=ev(t,1,!1,null,null,a,s,null,l,c,p,dv),t[A]=n.current,Yd(t),new _h(n)},_l.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=n0,p=i0,b=a0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(p=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=ev(t,1,!0,n,a??null,s,l,I,c,p,b,dv),n.context=nv(null),a=n.current,s=mi(),s=Ao(s),l=tr(s),l.callback=null,er(a,l,s),a=s,n.current.lanes=a,Xa(n,a),sa(n),t[A]=n.current,Yd(t),new tc(n)},_l.version="19.3.1",_l}var Ev;function rE(){if(Ev)return Sh.exports;Ev=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Sh.exports=aE(),Sh.exports}var sE=rE();const Tv=[{id:"about",title:"About"},{id:"works",title:"Works"},{id:"practice",title:"Practice"},{id:"contact",title:"Contact"}],Ga="Technology Expert - AI FOSS Professional",ca="ankit_998877@yahoo.com",Al=[{name:"OSS audits",dest:{page:"practice",caseId:"audits"},kind:"card",kicker:"Clearance",title:"OSS audits",body:"Composition analysis, license identification, and a ship, fix, or escalate call. Protex, Hub, and FOSSology, used on the actual tree.",chips:["Protex","Hub","FOSSology"]},{name:"Remediation",dest:{page:"practice",caseId:"remediation"},kind:"card",kicker:"Conflicts",title:"Remediation",body:"Copyleft conflicts, missing notices, and version upgrades — fixed with as little churn to the roadmap as the license allows.",chips:["GPL","MIT","Apache-2.0"]},{name:"Python & SBOM",dest:{page:"practice",caseId:"python"},kind:"card",kicker:"Automation",title:"Python & SBOM",body:"Scan parsers, SBOM generators, and short dashboards that take a review from days down to hours.",chips:["Python","SBOM","Scripting"]},{name:"AI-assisted review",dest:{page:"practice",caseId:"ai"},kind:"card",kicker:"Human in the loop",title:"AI-assisted review",body:"Models triage findings, draft notices, and explain risk in plain language. A person still makes the call.",chips:["Triage","Drafting","QA"]},{name:"Web development",dest:{page:"practice",caseId:"web"},kind:"card",kicker:"Interfaces",title:"Web development",body:"Clean, responsive interfaces for reports and internal tools. Accessible, fast, and ready for a real release.",chips:["HTML","CSS","JS"]},{name:"FOSS training",dest:{page:"practice",caseId:"training"},kind:"card",kicker:"Enablement",title:"FOSS training",body:"Guardrails developers actually follow: contribution rules, approval flows, and office hours instead of a policy binder.",chips:["Policy","Training"]},{name:"Scan to ship",dest:{page:"practice",caseId:"method"},kind:"steps"},{name:"Off the desk",dest:{page:"about",focus:3},kind:"life"}],tp=["Profile","About","In numbers","Experience"],bc=[{when:"2014 — 2016",company:"Lyra Infosystems",title:"Solutions Consultant",body:"Learned the compliance craft end to end: scanning, triage, and client-facing remediation guidance.",mark:"L"},{when:"2016 — 2019",company:"Siemens",title:"License Management Risk Specialist",body:"Owned license-risk reviews for large product lines and turned ambiguous findings into shippable decisions.",mark:"S"},{when:"2019 — 2021",company:"Edgeverve",title:"Member, IP Professional",body:"Bridged IP policy and engineering delivery — process, training, and pre-release clearance.",mark:"E"},{when:"2021 — Now",company:"Amdocs",title:Ga,body:"Leading OSS compliance at scale, plus Python automation and AI-assisted review workflows.",mark:"A",current:!0}],Yp=[{n:"01",title:"Scan",body:"Inventory everything. Assume nothing."},{n:"02",title:"Triage",body:"Separate noise from real license risk."},{n:"03",title:"Remediate",body:"Fix with code, upgrades, or notices."},{n:"04",title:"Ship",body:"Document, automate, and train the team."}],Tx=[{title:"Novel reading",body:"Exploring worlds through words — a steady source of focus and empathy."},{title:"Table tennis & cricket",body:"Fast reflexes at the table, patience at the crease."},{title:"Blogging",body:"Compliance notes, Python tips, and AI notes in the plain version."}],oE=[{name:"OSS compliance",value:"90"},{name:"Python",value:"75"},{name:"Vibe coding",value:"75"},{name:"Artificial intelligence",value:"70"},{name:"Web development",value:"70"}],Qn=[{id:"audits",n:"01",title:"OSS audits & clearance",small:"Inventory to sign-off",lede:"A full picture of third-party code, and a decision a release can use.",intro:"Composition analysis, license identification, and risk sign-off using Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology. The output is a ship, fix, or escalate call for each finding — not an 80-page PDF.",facts:[{dt:"Where",dd:"Product trees",small:"Before a release leaves"},{dt:"Tools",dd:"Protex, Hub, FOSSology",small:"Code Centre as well"},{dt:"Result",dd:"A clearance a release can hold",small:"Ship, fix, or escalate"}],points:["Full inventory of third-party code. Nothing is assumed to be first-party.","License identification and obligation mapping: attribution, source disclosure, restrictions.","Conflict triage, then one decision per finding."],chips:["Protex","Hub","FOSSology","Code Centre"],close:"The best audit is the one engineering can act on the same week."},{id:"remediation",n:"02",title:"License remediation",small:"Fix the finding",lede:"Copyleft, attribution, and upgrades — with as little roadmap churn as the license allows.",intro:"A finding that only names a problem stops a release. Remediation proposes the upgrade, the patch, or the notice, and stays until the tree actually matches it.",facts:[{dt:"Typical conflicts",dd:"Copyleft and notice gaps",small:"GPL, MIT, Apache-2.0"},{dt:"Preference",dd:"Upgrade or patch",small:"Not a waiver essay"},{dt:"Leaves behind",dd:"A short playbook",small:"So the next scan is quieter"}],points:["Copyleft conflicts resolved against what the product actually distributes.","Attribution and notice gaps closed in the artifact, not only in a spreadsheet.","Version upgrades chosen to clear the license with minimal churn."],chips:["GPL","MIT","Apache-2.0"],close:"Fix it in the tree. The document should describe a fix that already landed."},{id:"python",n:"03",title:"Python automation",small:"Less manual review",lede:"Parsers, SBOMs, and small tools so compliance stops being a hand craft.",intro:"Scan output is only useful if someone can read it before the release train moves. Python utilities turn that output into an SBOM, a notice file, or a page a developer will actually open.",facts:[{dt:"Built with",dd:"Python",small:"Small and maintainable"},{dt:"Outputs",dd:"SBOM and notices",small:"Plus a short dashboard"},{dt:"Effect",dd:"Days become hours",small:"On a repeat review"}],points:["Scan parsers that drop the noise before a person reads the list.","SBOM and notice generators tied to the build, not to a one-off spreadsheet.","Lightweight reporting pages for the people who have to ship."],chips:["Python","SBOM","Scripting"],close:"Automation stays behind when the review ends. The next release should not start from zero."},{id:"ai",n:"04",title:"AI-assisted review",small:"Still a human sign-off",lede:"Use the model for triage and drafting. Keep the decision with a person.",intro:"AI is good at a first pass: grouping findings, drafting a notice, explaining a license in plain language. It is not the reviewer of record. Every call that changes a release is checked.",facts:[{dt:"Used for",dd:"Triage and drafts",small:"Not the final call"},{dt:"Checked by",dd:"A person",small:"Before it reaches the tree"},{dt:"Tone",dd:"Plain language",small:"Engineers can read it"}],points:["Cluster noisy scanner output so the real conflicts surface first.","Draft notices and explanations a developer does not have to translate.","QA the draft against the license text before it is treated as advice."],chips:["Triage","Drafting","QA"],close:"The model drafts. The reviewer signs."},{id:"web",n:"05",title:"Web development",small:"Tools people open",lede:"Interfaces for reports and internal tools — fast, responsive, and accessible.",intro:"Compliance work dies in inboxes. A small, clear interface — a report, a tracker, a notice page — is often the difference between a finding that gets fixed and one that gets forwarded.",facts:[{dt:"Scope",dd:"Reports and tools",small:"Not a marketing site by default"},{dt:"Stack",dd:"HTML, CSS, JS",small:"Whatever the team will maintain"},{dt:"Bar",dd:"Production-ready",small:"Accessible and fast"}],points:["Pages that explain a scan without making the reader learn the scanner.","Responsive layouts, because reviews happen on whatever screen is nearby.","No framework the team cannot carry after the engagement."],chips:["HTML","CSS","JS"],close:"If the report is unpleasant to open, the review is not finished."},{id:"training",n:"06",title:"FOSS training & policy",small:"Rules people follow",lede:"Contribution rules, approval flows, and office hours — written for engineers.",intro:"Policy that only legal can read does not change a pull request. Training here is short, specific, and backed by a person who will answer the awkward case.",facts:[{dt:"Form",dd:"Office hours",small:"Plus a short written rule"},{dt:"Covers",dd:"Contribution and approval",small:"Before code is merged"},{dt:"Test",dd:"Developers follow it",small:"Without a translator"}],points:["Contribution rules that say what to do with an inbound license, not only what to fear.","An approval flow small enough to survive a release week.","Office hours for the case the document did not name."],chips:["Policy","Enablement"],close:"A guardrail nobody follows is just a PDF."},{id:"method",n:"07",title:"Scan to ship",small:"How a review runs",lede:"Four moves. The same ones, whether the tree is familiar or not.",intro:"Engagements are practical and audit-ready. The sequence does not change when the scanner does: know what is in the tree, decide what is actually risk, fix that, then leave the team able to do it again.",facts:[{dt:"01",dd:"Scan",small:"Inventory everything"},{dt:"02",dd:"Triage",small:"Drop the noise"},{dt:"03",dd:"Remediate",small:"Code, upgrade, or notice"},{dt:"04",dd:"Ship",small:"Document, automate, train"}],points:Yp.map(o=>`${o.n} ${o.title}. ${o.body}`),chips:["Scan","Triage","Remediate","Ship"],close:"When the review ends, the next one should start further along."}],bx=[{q:"What does an OSS compliance review actually cover?",a:"Full inventory of third-party code, license identification, obligation mapping (attribution, source disclosure, restrictions), conflict triage, and a clear ship, fix, or escalate decision for each finding."},{q:"How do you work with engineering teams?",a:"Async-first and developer-friendly: a shared tracker, minimal meetings, and fixes proposed as upgrades or patches — not just a list of problems. Automation and short playbooks stay behind when the review ends."},{q:"Can you help with Python or internal tooling?",a:"Yes. Small, maintainable Python utilities — scan parsers, SBOM and notice generators, and lightweight reporting pages — so compliance work stops being manual."}],lE=["OSS audit","Remediation","Python tooling","Team training","Web tool","Something else"],bv=["10:00","11:30","14:00","16:30"];function Wi(){return typeof window>"u"?!1:window.matchMedia("(pointer: coarse)").matches||window.innerWidth/window.innerHeight<.9}function vl(o){return(o==="works"||o==="about")&&Wi()?0:-1}function Av(o){const e=o.replace(/^#/,"").trim();if(!e)return null;const[i,r]=e.split("/");if(i!=="works"&&i!=="about"&&i!=="practice"&&i!=="contact")return null;const u=i==="practice"&&r&&Qn.some(f=>f.id===r)?r:void 0;return{page:i,caseId:u}}function uE(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date)}function cE(o,e){const[i,r,u]=o.split("-").map(Number),f=new Date(Date.UTC(i,r-1,u+e,6,0,0));return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(f)}function Ac(o,e){const[i,r,u]=o.split("-").map(Number),f=new Date(Date.UTC(i,r-1,u,6,0,0));return new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",...e}).format(f)}function fE(o){const e=uE(),i=[];for(let r=1;i.length<o&&r<24;r++){const u=cE(e,r),f=Ac(u,{weekday:"short"});f==="Sat"||f==="Sun"||i.push(u)}return i}const Zp="187",dE=0,Rv=1,hE=2,Rc=1,pE=2,Tl=3,is=0,oi=1,Ia=2,po=0,Rl=1,Cv=2,wv=3,Nv=4,mE=5,ho=100,gE=101,_E=102,vE=103,xE=104,SE=200,yE=201,ME=202,EE=203,Ax=204,Rx=205,TE=206,bE=207,AE=208,RE=209,CE=210,wE=211,NE=212,DE=213,UE=214,ep=0,np=1,ip=2,Cl=3,ap=4,rp=5,sp=6,op=7,Cx=0,LE=1,OE=2,za=0,wx=1,Nx=2,Dx=3,Ux=4,Lx=5,Ox=6,Px=7,Ix=300,go=301,wl=302,Th=303,bh=304,lp=1e3,Fa=1001,up=1002,Hn=1003,PE=1004,nc=1005,ri=1006,Ah=1007,br=1008,Li=1009,Fx=1010,zx=1011,Nl=1012,Kp=1013,pa=1014,fa=1015,ma=1016,Qp=1017,jp=1018,_o=1020,Bx=35902,Hx=35899,Gx=1021,Vx=1022,da=1023,Rr=1026,Ar=1027,kx=1028,Jp=1029,as=1030,$p=1031,tm=1033,Cc=33776,wc=33777,Nc=33778,Dc=33779,cp=35840,fp=35841,dp=35842,hp=35843,pp=36196,mp=37492,gp=37496,_p=37488,vp=37489,Oc=37490,xp=37491,Sp=37808,yp=37809,Mp=37810,Ep=37811,Tp=37812,bp=37813,Ap=37814,Rp=37815,Cp=37816,wp=37817,Np=37818,Dp=37819,Up=37820,Lp=37821,Op=36492,Pp=36494,Ip=36495,Fp=36283,zp=36284,Pc=36285,Bp=36286,IE=3200,Dv=0,FE=1,Tr="",ii="srgb",Ic="srgb-linear",Fc="linear",qe="srgb",Rh=7680,zE=519,BE=512,HE=513,GE=514,Xx=515,VE=516,kE=517,Wx=518,qx=519,XE=35044,Uv="300 es",Zi=2e3,zc=2001;function WE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Bc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function qE(){const o=Bc("canvas");return o.style.display="block",o}const Lv={};function Ov(...o){const e="THREE."+o.shift();console.log(e,...o)}function Yx(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function pe(...o){o=Yx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Pe(...o){o=Yx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function Uc(...o){const e=o.join(" ");e in Lv||(Lv[e]=!0,pe(...o))}function YE(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const ZE={[ep]:ep,[ip]:sp,[ap]:ap,[Cl]:rp,[np]:np,[sp]:ip,[op]:op,[rp]:Cl};class os{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ch=Math.PI/180,Hp=180/Math.PI;function Dl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[r&255]+Vn[r>>8&255]+Vn[r>>16&255]+Vn[r>>24&255]).toLowerCase()}function Ue(o,e,i){return Math.max(e,Math.min(i,o))}function KE(o,e){return(o%e+e)%e}function wh(o,e,i){return(1-i)*o+i*e}function QE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function em(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jE(o,e){if(e.constructor===Float32Array)return o;const i=em(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function JE(o,e){if(e.constructor===Float32Array)return o;const i=em(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const lm=class lm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ue(this.x,e.x,i.x),this.y=Ue(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ue(this.x,e,i),this.y=Ue(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ue(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ue(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*r-d*u+e.x,this.y=f*u+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lm.prototype.isVector2=!0;let Ie=lm;class yo{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,d,h){let g=r[u+0],m=r[u+1],x=r[u+2],_=r[u+3],v=f[d+0],T=f[d+1],R=f[d+2],U=f[d+3];if(_!==U||g!==v||m!==T||x!==R){let S=g*v+m*T+x*R+_*U;S<0&&(v=-v,T=-T,R=-R,U=-U,S=-S);let E=1-h;if(S<.9995){const D=Math.acos(S),F=Math.sin(D);E=Math.sin(E*D)/F,h=Math.sin(h*D)/F,g=g*E+v*h,m=m*E+T*h,x=x*E+R*h,_=_*E+U*h}else{g=g*E+v*h,m=m*E+T*h,x=x*E+R*h,_=_*E+U*h;const D=1/Math.sqrt(g*g+m*m+x*x+_*_);g*=D,m*=D,x*=D,_*=D}}e[i]=g,e[i+1]=m,e[i+2]=x,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,u,f,d){const h=r[u],g=r[u+1],m=r[u+2],x=r[u+3],_=f[d],v=f[d+1],T=f[d+2],R=f[d+3];return e[i]=h*R+x*_+g*T-m*v,e[i+1]=g*R+x*v+m*_-h*T,e[i+2]=m*R+x*T+h*v-g*_,e[i+3]=x*R-h*_-g*v-m*T,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,m=h(r/2),x=h(u/2),_=h(f/2),v=g(r/2),T=g(u/2),R=g(f/2);switch(d){case"XYZ":this._x=v*x*_+m*T*R,this._y=m*T*_-v*x*R,this._z=m*x*R+v*T*_,this._w=m*x*_-v*T*R;break;case"YXZ":this._x=v*x*_+m*T*R,this._y=m*T*_-v*x*R,this._z=m*x*R-v*T*_,this._w=m*x*_+v*T*R;break;case"ZXY":this._x=v*x*_-m*T*R,this._y=m*T*_+v*x*R,this._z=m*x*R+v*T*_,this._w=m*x*_-v*T*R;break;case"ZYX":this._x=v*x*_-m*T*R,this._y=m*T*_+v*x*R,this._z=m*x*R-v*T*_,this._w=m*x*_+v*T*R;break;case"YZX":this._x=v*x*_+m*T*R,this._y=m*T*_+v*x*R,this._z=m*x*R-v*T*_,this._w=m*x*_-v*T*R;break;case"XZY":this._x=v*x*_-m*T*R,this._y=m*T*_-v*x*R,this._z=m*x*R+v*T*_,this._w=m*x*_+v*T*R;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],d=i[1],h=i[5],g=i[9],m=i[2],x=i[6],_=i[10],v=r+h+_;if(v>0){const T=.5/Math.sqrt(v+1);this._w=.25/T,this._x=(x-g)*T,this._y=(f-m)*T,this._z=(d-u)*T}else if(r>h&&r>_){const T=2*Math.sqrt(1+r-h-_);this._w=(x-g)/T,this._x=.25*T,this._y=(u+d)/T,this._z=(f+m)/T}else if(h>_){const T=2*Math.sqrt(1+h-r-_);this._w=(f-m)/T,this._x=(u+d)/T,this._y=.25*T,this._z=(g+x)/T}else{const T=2*Math.sqrt(1+_-r-h);this._w=(d-u)/T,this._x=(f+m)/T,this._y=(g+x)/T,this._z=.25*T}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ue(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,d=e._w,h=i._x,g=i._y,m=i._z,x=i._w;return this._x=r*x+d*h+u*m-f*g,this._y=u*x+d*g+f*h-r*m,this._z=f*x+d*m+r*g-u*h,this._w=d*x-r*h-u*g-f*m,this._onChangeCallback(),this}slerp(e,i){let r=e._x,u=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(r=-r,u=-u,f=-f,d=-d,h=-h);let g=1-i;if(h<.9995){const m=Math.acos(h),x=Math.sin(m);g=Math.sin(g*m)/x,i=Math.sin(i*m)/x,this._x=this._x*g+r*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this._onChangeCallback()}else this._x=this._x*g+r*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const um=class um{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Pv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Pv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,d=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,d=e.y,h=e.z,g=e.w,m=2*(d*u-h*r),x=2*(h*i-f*u),_=2*(f*r-d*i);return this.x=i+g*m+d*_-h*x,this.y=r+g*x+h*m-f*_,this.z=u+g*_+f*x-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ue(this.x,e.x,i.x),this.y=Ue(this.y,e.y,i.y),this.z=Ue(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ue(this.x,e,i),this.y=Ue(this.y,e,i),this.z=Ue(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ue(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=u*g-f*h,this.y=f*d-r*g,this.z=r*h-u*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Nh.copy(this).projectOnVector(e),this.sub(Nh)}reflect(e){return this.sub(Nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ue(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};um.prototype.isVector3=!0;let ft=um;const Nh=new ft,Pv=new yo,cm=class cm{constructor(e,i,r,u,f,d,h,g,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,d,h,g,m)}set(e,i,r,u,f,d,h,g,m){const x=this.elements;return x[0]=e,x[1]=u,x[2]=h,x[3]=i,x[4]=f,x[5]=g,x[6]=r,x[7]=d,x[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,d=r[0],h=r[3],g=r[6],m=r[1],x=r[4],_=r[7],v=r[2],T=r[5],R=r[8],U=u[0],S=u[3],E=u[6],D=u[1],F=u[4],L=u[7],O=u[2],P=u[5],M=u[8];return f[0]=d*U+h*D+g*O,f[3]=d*S+h*F+g*P,f[6]=d*E+h*L+g*M,f[1]=m*U+x*D+_*O,f[4]=m*S+x*F+_*P,f[7]=m*E+x*L+_*M,f[2]=v*U+T*D+R*O,f[5]=v*S+T*F+R*P,f[8]=v*E+T*L+R*M,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],x=e[8];return i*d*x-i*h*m-r*f*x+r*h*g+u*f*m-u*d*g}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],x=e[8],_=x*d-h*m,v=h*g-x*f,T=m*f-d*g,R=i*_+r*v+u*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);const U=1/R;return e[0]=_*U,e[1]=(u*m-x*r)*U,e[2]=(h*r-u*d)*U,e[3]=v*U,e[4]=(x*i-u*g)*U,e[5]=(u*f-h*i)*U,e[6]=T*U,e[7]=(r*g-m*i)*U,e[8]=(d*i-r*f)*U,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,d,h){const g=Math.cos(f),m=Math.sin(f);return this.set(r*g,r*m,-r*(g*d+m*h)+d+e,-u*m,u*g,-u*(-m*d+g*h)+h+i,0,0,1),this}scale(e,i){return Uc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(e,i)),this}rotate(e){return Uc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-e)),this}translate(e,i){return Uc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cm.prototype.isMatrix3=!0;let me=cm;const Dh=new me,Iv=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fv=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $E(){const o={enabled:!0,workingColorSpace:Ic,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===qe&&(u.r=Ba(u.r),u.g=Ba(u.g),u.b=Ba(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qe&&(u.r=mo(u.r),u.g=mo(u.g),u.b=mo(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Tr?Fc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Ic]:{primaries:e,whitePoint:r,transfer:Fc,toXYZ:Iv,fromXYZ:Fv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:r,transfer:qe,toXYZ:Iv,fromXYZ:Fv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),o}const De=$E();function Ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let $s;class tT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{$s===void 0&&($s=Bc("canvas")),$s.width=e.width,$s.height=e.height;const u=$s.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=$s}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Ba(f[d]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ba(i[r]/255)*255):i[r]=Ba(i[r]);return{data:i,width:e.width,height:e.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eT=0;class nm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eT++}),this.uuid=Dl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(Uh(u[d].image)):f.push(Uh(u[d]))}else f=Uh(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function Uh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?tT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}let nT=0;const Lh=new ft;class Xn extends os{constructor(e=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,r=Fa,u=Fa,f=ri,d=br,h=da,g=Li,m=Xn.DEFAULT_ANISOTROPY,x=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=Dl(),this.name="",this.source=new nm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=g,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){pe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){pe(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ix)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lp:e.x=e.x-Math.floor(e.x);break;case Fa:e.x=e.x<0?0:1;break;case up:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lp:e.y=e.y-Math.floor(e.y);break;case Fa:e.y=e.y<0?0:1;break;case up:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Ix;Xn.DEFAULT_ANISOTROPY=1;const fm=class fm{constructor(e=0,i=0,r=0,u=1){this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*u+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*u+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*u+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*u+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const g=e.elements,m=g[0],x=g[4],_=g[8],v=g[1],T=g[5],R=g[9],U=g[2],S=g[6],E=g[10];if(Math.abs(x-v)<.01&&Math.abs(_-U)<.01&&Math.abs(R-S)<.01){if(Math.abs(x+v)<.1&&Math.abs(_+U)<.1&&Math.abs(R+S)<.1&&Math.abs(m+T+E-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const F=(m+1)/2,L=(T+1)/2,O=(E+1)/2,P=(x+v)/4,M=(_+U)/4,N=(R+S)/4;return F>L&&F>O?F<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(F),u=P/r,f=M/r):L>O?L<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(L),r=P/u,f=N/u):O<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(O),r=M/f,u=N/f),this.set(r,u,f,i),this}let D=Math.sqrt((S-R)*(S-R)+(_-U)*(_-U)+(v-x)*(v-x));return Math.abs(D)<.001&&(D=1),this.x=(S-R)/D,this.y=(_-U)/D,this.z=(v-x)/D,this.w=Math.acos((m+T+E-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ue(this.x,e.x,i.x),this.y=Ue(this.y,e.y,i.y),this.z=Ue(this.z,e.z,i.z),this.w=Ue(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ue(this.x,e,i),this.y=Ue(this.y,e,i),this.z=Ue(this.z,e,i),this.w=Ue(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ue(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fm.prototype.isVector4=!0;let fn=fm;class iT extends os{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new fn(0,0,e,i),this.scissorTest=!1,this.viewport=new fn(0,0,e,i),this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=new Xn({width:e,height:i,depth:r.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new nm(u)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ha extends iT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Zx extends Xn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class aT extends Xn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Xc=class Xc{constructor(e,i,r,u,f,d,h,g,m,x,_,v,T,R,U,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,d,h,g,m,x,_,v,T,R,U,S)}set(e,i,r,u,f,d,h,g,m,x,_,v,T,R,U,S){const E=this.elements;return E[0]=e,E[4]=i,E[8]=r,E[12]=u,E[1]=f,E[5]=d,E[9]=h,E[13]=g,E[2]=m,E[6]=x,E[10]=_,E[14]=v,E[3]=T,E[7]=R,E[11]=U,E[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,r=e.elements,u=1/to.setFromMatrixColumn(e,0).length(),f=1/to.setFromMatrixColumn(e,1).length(),d=1/to.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,d=Math.cos(r),h=Math.sin(r),g=Math.cos(u),m=Math.sin(u),x=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const v=d*x,T=d*_,R=h*x,U=h*_;i[0]=g*x,i[4]=-g*_,i[8]=m,i[1]=T+R*m,i[5]=v-U*m,i[9]=-h*g,i[2]=U-v*m,i[6]=R+T*m,i[10]=d*g}else if(e.order==="YXZ"){const v=g*x,T=g*_,R=m*x,U=m*_;i[0]=v+U*h,i[4]=R*h-T,i[8]=d*m,i[1]=d*_,i[5]=d*x,i[9]=-h,i[2]=T*h-R,i[6]=U+v*h,i[10]=d*g}else if(e.order==="ZXY"){const v=g*x,T=g*_,R=m*x,U=m*_;i[0]=v-U*h,i[4]=-d*_,i[8]=R+T*h,i[1]=T+R*h,i[5]=d*x,i[9]=U-v*h,i[2]=-d*m,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const v=d*x,T=d*_,R=h*x,U=h*_;i[0]=g*x,i[4]=R*m-T,i[8]=v*m+U,i[1]=g*_,i[5]=U*m+v,i[9]=T*m-R,i[2]=-m,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const v=d*g,T=d*m,R=h*g,U=h*m;i[0]=g*x,i[4]=U-v*_,i[8]=R*_+T,i[1]=_,i[5]=d*x,i[9]=-h*x,i[2]=-m*x,i[6]=T*_+R,i[10]=v-U*_}else if(e.order==="XZY"){const v=d*g,T=d*m,R=h*g,U=h*m;i[0]=g*x,i[4]=-_,i[8]=m*x,i[1]=v*_+U,i[5]=d*x,i[9]=T*_-R,i[2]=R*_-T,i[6]=h*x,i[10]=U*_+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rT,e,sT)}lookAt(e,i,r){const u=this.elements;return _i.subVectors(e,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),vr.crossVectors(r,_i),vr.lengthSq()===0&&(Math.abs(r.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),vr.crossVectors(r,_i)),vr.normalize(),ic.crossVectors(_i,vr),u[0]=vr.x,u[4]=ic.x,u[8]=_i.x,u[1]=vr.y,u[5]=ic.y,u[9]=_i.y,u[2]=vr.z,u[6]=ic.z,u[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,d=r[0],h=r[4],g=r[8],m=r[12],x=r[1],_=r[5],v=r[9],T=r[13],R=r[2],U=r[6],S=r[10],E=r[14],D=r[3],F=r[7],L=r[11],O=r[15],P=u[0],M=u[4],N=u[8],tt=u[12],k=u[1],Y=u[5],$=u[9],lt=u[13],H=u[2],et=u[6],W=u[10],B=u[14],dt=u[3],nt=u[7],ut=u[11],At=u[15];return f[0]=d*P+h*k+g*H+m*dt,f[4]=d*M+h*Y+g*et+m*nt,f[8]=d*N+h*$+g*W+m*ut,f[12]=d*tt+h*lt+g*B+m*At,f[1]=x*P+_*k+v*H+T*dt,f[5]=x*M+_*Y+v*et+T*nt,f[9]=x*N+_*$+v*W+T*ut,f[13]=x*tt+_*lt+v*B+T*At,f[2]=R*P+U*k+S*H+E*dt,f[6]=R*M+U*Y+S*et+E*nt,f[10]=R*N+U*$+S*W+E*ut,f[14]=R*tt+U*lt+S*B+E*At,f[3]=D*P+F*k+L*H+O*dt,f[7]=D*M+F*Y+L*et+O*nt,f[11]=D*N+F*$+L*W+O*ut,f[15]=D*tt+F*lt+L*B+O*At,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],d=e[1],h=e[5],g=e[9],m=e[13],x=e[2],_=e[6],v=e[10],T=e[14],R=e[3],U=e[7],S=e[11],E=e[15],D=g*T-m*v,F=h*T-m*_,L=h*v-g*_,O=d*T-m*x,P=d*v-g*x,M=d*_-h*x;return i*(U*D-S*F+E*L)-r*(R*D-S*O+E*P)+u*(R*F-U*O+E*M)-f*(R*L-U*P+S*M)}determinantAffine(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[1],d=e[5],h=e[9],g=e[2],m=e[6],x=e[10];return i*(d*x-h*m)-r*(f*x-h*g)+u*(f*m-d*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],x=e[8],_=e[9],v=e[10],T=e[11],R=e[12],U=e[13],S=e[14],E=e[15],D=i*h-r*d,F=i*g-u*d,L=i*m-f*d,O=r*g-u*h,P=r*m-f*h,M=u*m-f*g,N=x*U-_*R,tt=x*S-v*R,k=x*E-T*R,Y=_*S-v*U,$=_*E-T*U,lt=v*E-T*S,H=D*lt-F*$+L*Y+O*k-P*tt+M*N;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const et=1/H;return e[0]=(h*lt-g*$+m*Y)*et,e[1]=(u*$-r*lt-f*Y)*et,e[2]=(U*M-S*P+E*O)*et,e[3]=(v*P-_*M-T*O)*et,e[4]=(g*k-d*lt-m*tt)*et,e[5]=(i*lt-u*k+f*tt)*et,e[6]=(S*L-R*M-E*F)*et,e[7]=(x*M-v*L+T*F)*et,e[8]=(d*$-h*k+m*N)*et,e[9]=(r*k-i*$-f*N)*et,e[10]=(R*P-U*L+E*D)*et,e[11]=(_*L-x*P-T*D)*et,e[12]=(h*tt-d*Y-g*N)*et,e[13]=(i*Y-r*tt+u*N)*et,e[14]=(U*F-R*O-S*D)*et,e[15]=(x*O-_*F+v*D)*et,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,d=e.x,h=e.y,g=e.z,m=f*d,x=f*h;return this.set(m*d+r,m*h-u*g,m*g+u*h,0,m*h+u*g,x*h+r,x*g-u*d,0,m*g-u*h,x*g+u*d,f*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,d){return this.set(1,r,f,0,e,1,d,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,m=f+f,x=d+d,_=h+h,v=f*m,T=f*x,R=f*_,U=d*x,S=d*_,E=h*_,D=g*m,F=g*x,L=g*_,O=r.x,P=r.y,M=r.z;return u[0]=(1-(U+E))*O,u[1]=(T+L)*O,u[2]=(R-F)*O,u[3]=0,u[4]=(T-L)*P,u[5]=(1-(v+E))*P,u[6]=(S+D)*P,u[7]=0,u[8]=(R+F)*M,u[9]=(S-D)*M,u[10]=(1-(v+U))*M,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;e.x=u[12],e.y=u[13],e.z=u[14];const f=this.determinantAffine();if(f===0)return r.set(1,1,1),i.identity(),this;let d=to.set(u[0],u[1],u[2]).length();const h=to.set(u[4],u[5],u[6]).length(),g=to.set(u[8],u[9],u[10]).length();f<0&&(d=-d),Vi.copy(this);const m=1/d,x=1/h,_=1/g;return Vi.elements[0]*=m,Vi.elements[1]*=m,Vi.elements[2]*=m,Vi.elements[4]*=x,Vi.elements[5]*=x,Vi.elements[6]*=x,Vi.elements[8]*=_,Vi.elements[9]*=_,Vi.elements[10]*=_,i.setFromRotationMatrix(Vi),r.x=d,r.y=h,r.z=g,this}makePerspective(e,i,r,u,f,d,h=Zi,g=!1){const m=this.elements,x=2*f/(i-e),_=2*f/(r-u),v=(i+e)/(i-e),T=(r+u)/(r-u);let R,U;if(g)R=f/(d-f),U=d*f/(d-f);else if(h===Zi)R=-(d+f)/(d-f),U=-2*d*f/(d-f);else if(h===zc)R=-d/(d-f),U=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=x,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=_,m[9]=T,m[13]=0,m[2]=0,m[6]=0,m[10]=R,m[14]=U,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,u,f,d,h=Zi,g=!1){const m=this.elements,x=2/(i-e),_=2/(r-u),v=-(i+e)/(i-e),T=-(r+u)/(r-u);let R,U;if(g)R=1/(d-f),U=d/(d-f);else if(h===Zi)R=-2/(d-f),U=-(d+f)/(d-f);else if(h===zc)R=-1/(d-f),U=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=x,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=_,m[9]=0,m[13]=T,m[2]=0,m[6]=0,m[10]=R,m[14]=U,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};Xc.prototype.isMatrix4=!0;let dn=Xc;const to=new ft,Vi=new dn,rT=new ft(0,0,0),sT=new ft(1,1,1),vr=new ft,ic=new ft,_i=new ft,zv=new dn,Bv=new yo;class rs{constructor(e=0,i=0,r=0,u=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],d=u[4],h=u[8],g=u[1],m=u[5],x=u[9],_=u[2],v=u[6],T=u[10];switch(i){case"XYZ":this._y=Math.asin(Ue(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,T),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(h,T),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,T),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ue(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,T),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ue(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-x,m),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(h,T));break;case"XZY":this._z=Math.asin(-Ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-x,T),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return zv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Bv.setFromEuler(this),this.setFromQuaternion(Bv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class im{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let oT=0;const Hv=new ft,eo=new yo,Da=new dn,ac=new ft,xl=new ft,lT=new ft,uT=new yo,Gv=new ft(1,0,0),Vv=new ft(0,1,0),kv=new ft(0,0,1),Xv={type:"added"},cT={type:"removed"},no={type:"childadded",child:null},Oh={type:"childremoved",child:null};class xi extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=Dl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xi.DEFAULT_UP.clone();const e=new ft,i=new rs,r=new yo,u=new ft(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new dn},normalMatrix:{value:new me}}),this.matrix=new dn,this.matrixWorld=new dn,this.matrixAutoUpdate=xi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new im,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(Gv,e)}rotateY(e){return this.rotateOnAxis(Vv,e)}rotateZ(e){return this.rotateOnAxis(kv,e)}translateOnAxis(e,i){return Hv.copy(e).applyQuaternion(this.quaternion),this.position.add(Hv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Gv,e)}translateY(e){return this.translateOnAxis(Vv,e)}translateZ(e){return this.translateOnAxis(kv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Da.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ac.copy(e):ac.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Da.lookAt(xl,ac,this.up):Da.lookAt(ac,xl,this.up),this.quaternion.setFromRotationMatrix(Da),u&&(Da.extractRotation(u.matrixWorld),eo.setFromRotationMatrix(Da),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xv),no.child=e,this.dispatchEvent(no),no.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(cT),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Da.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Da.multiply(e.parent.matrixWorld)),e.applyMatrix4(Da),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xv),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,e,lT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,uT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,u=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*r-f[8]*u,f[13]+=r-f[1]*i-f[5]*r-f[9]*u,f[14]+=u-f[2]*i-f[6]*r-f[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){const u=this.parent;if(e===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,r)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let m=0,x=g.length;m<x;m++){const _=g[m];f(e.shapes,_)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,m=this.material.length;g<m;g++)h.push(f(e.materials,this.material[g]));u.material=h}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];u.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),m=d(e.textures),x=d(e.images),_=d(e.shapes),v=d(e.skeletons),T=d(e.animations),R=d(e.nodes);h.length>0&&(r.geometries=h),g.length>0&&(r.materials=g),m.length>0&&(r.textures=m),x.length>0&&(r.images=x),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),T.length>0&&(r.animations=T),R.length>0&&(r.nodes=R)}return r.object=u,r;function d(h){const g=[];for(const m in h){const x=h[m];delete x.metadata,g.push(x)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xi.DEFAULT_UP=new ft(0,1,0);xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rc extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fT={type:"move"};class Ph{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ft,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ft),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ft,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ft,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,d=null;const h=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const U of e.hand.values()){const S=i.getJointPose(U,r),E=this._getHandJoint(m,U);S!==null&&(E.matrix.fromArray(S.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=S.radius),E.visible=S!==null}const x=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],v=x.position.distanceTo(_.position),T=.02,R=.005;m.inputState.pinching&&v>T+R?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=T-R&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1,g.eventsEnabled&&g.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(fT)))}return h!==null&&(h.visible=u!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new rc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const Kx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},sc={h:0,s:0,l:0};function Ih(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ge{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,De.colorSpaceToWorking(this,i),this}setRGB(e,i,r,u=De.workingColorSpace){return this.r=e,this.g=i,this.b=r,De.colorSpaceToWorking(this,u),this}setHSL(e,i,r,u=De.workingColorSpace){if(e=KE(e,1),i=Ue(i,0,1),r=Ue(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=Ih(d,f,e+1/3),this.g=Ih(d,f,e),this.b=Ih(d,f,e-1/3)}return De.colorSpaceToWorking(this,u),this}setStyle(e,i=ii){function r(f){f!==void 0&&parseFloat(f)<1&&pe("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:pe("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ii){const r=Kx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return De.workingToColorSpace(kn.copy(this),e),Math.round(Ue(kn.r*255,0,255))*65536+Math.round(Ue(kn.g*255,0,255))*256+Math.round(Ue(kn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=De.workingColorSpace){De.workingToColorSpace(kn.copy(this),i);const r=kn.r,u=kn.g,f=kn.b,d=Math.max(r,u,f),h=Math.min(r,u,f);let g,m;const x=(h+d)/2;if(h===d)g=0,m=0;else{const _=d-h;switch(m=x<=.5?_/(d+h):_/(2-d-h),d){case r:g=(u-f)/_+(u<f?6:0);break;case u:g=(f-r)/_+2;break;case f:g=(r-u)/_+4;break}g/=6}return e.h=g,e.s=m,e.l=x,e}getRGB(e,i=De.workingColorSpace){return De.workingToColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=ii){De.workingToColorSpace(kn.copy(this),e);const i=kn.r,r=kn.g,u=kn.b;return e!==ii?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+i,xr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(xr),e.getHSL(sc);const r=wh(xr.h,sc.h,i),u=wh(xr.s,sc.s,i),f=wh(xr.l,sc.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Ge;Ge.NAMES=Kx;let dT=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}};const ki=new ft,Ua=new ft,Fh=new ft,La=new ft,io=new ft,ao=new ft,Wv=new ft,zh=new ft,Bh=new ft,Hh=new ft,Gh=new fn,Vh=new fn,kh=new fn;class Yi{constructor(e=new ft,i=new ft,r=new ft){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),ki.subVectors(e,i),u.cross(ki);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){ki.subVectors(u,i),Ua.subVectors(r,i),Fh.subVectors(e,i);const d=ki.dot(ki),h=ki.dot(Ua),g=ki.dot(Fh),m=Ua.dot(Ua),x=Ua.dot(Fh),_=d*m-h*h;if(_===0)return f.set(0,0,0),null;const v=1/_,T=(m*g-h*x)*v,R=(d*x-h*g)*v;return f.set(1-T-R,R,T)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,La)===null?!1:La.x>=0&&La.y>=0&&La.x+La.y<=1}static getInterpolation(e,i,r,u,f,d,h,g){return this.getBarycoord(e,i,r,u,La)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,La.x),g.addScaledVector(d,La.y),g.addScaledVector(h,La.z),g)}static getInterpolatedAttribute(e,i,r,u,f,d){return Gh.setScalar(0),Vh.setScalar(0),kh.setScalar(0),Gh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,r),kh.fromBufferAttribute(e,u),d.setScalar(0),d.addScaledVector(Gh,f.x),d.addScaledVector(Vh,f.y),d.addScaledVector(kh,f.z),d}static isFrontFacing(e,i,r,u){return ki.subVectors(r,i),Ua.subVectors(e,i),ki.cross(Ua).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),Ua.subVectors(this.a,this.b),ki.cross(Ua).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Yi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return Yi.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return Yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let d,h;io.subVectors(u,r),ao.subVectors(f,r),zh.subVectors(e,r);const g=io.dot(zh),m=ao.dot(zh);if(g<=0&&m<=0)return i.copy(r);Bh.subVectors(e,u);const x=io.dot(Bh),_=ao.dot(Bh);if(x>=0&&_<=x)return i.copy(u);const v=g*_-x*m;if(v<=0&&g>=0&&x<=0&&g-x>0)return d=g/(g-x),i.copy(r).addScaledVector(io,d);Hh.subVectors(e,f);const T=io.dot(Hh),R=ao.dot(Hh);if(R>=0&&T<=R)return i.copy(f);const U=T*m-g*R;if(U<=0&&m>=0&&R<=0)return h=m/(m-R),i.copy(r).addScaledVector(ao,h);const S=x*R-T*_;if(S<=0&&_-x>=0&&T-R>=0)return Wv.subVectors(f,u),h=(_-x)/(_-x+(T-R)),i.copy(u).addScaledVector(Wv,h);const E=1/(S+U+v);return d=U*E,h=v*E,i.copy(r).addScaledVector(io,d).addScaledVector(ao,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ul{constructor(e=new ft(1/0,1/0,1/0),i=new ft(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Xi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Xi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Xi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Xi):Xi.fromBufferAttribute(f,d),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),oc.copy(r.boundingBox)),oc.applyMatrix4(e.matrixWorld),this.union(oc)}const u=e.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),lc.subVectors(this.max,Sl),ro.subVectors(e.a,Sl),so.subVectors(e.b,Sl),oo.subVectors(e.c,Sl),Sr.subVectors(so,ro),yr.subVectors(oo,so),Jr.subVectors(ro,oo);let i=[0,-Sr.z,Sr.y,0,-yr.z,yr.y,0,-Jr.z,Jr.y,Sr.z,0,-Sr.x,yr.z,0,-yr.x,Jr.z,0,-Jr.x,-Sr.y,Sr.x,0,-yr.y,yr.x,0,-Jr.y,Jr.x,0];return!Xh(i,ro,so,oo,lc)||(i=[1,0,0,0,1,0,0,0,1],!Xh(i,ro,so,oo,lc))?!1:(uc.crossVectors(Sr,yr),i=[uc.x,uc.y,uc.z],Xh(i,ro,so,oo,lc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oa=[new ft,new ft,new ft,new ft,new ft,new ft,new ft,new ft],Xi=new ft,oc=new Ul,ro=new ft,so=new ft,oo=new ft,Sr=new ft,yr=new ft,Jr=new ft,Sl=new ft,lc=new ft,uc=new ft,$r=new ft;function Xh(o,e,i,r,u){for(let f=0,d=o.length-3;f<=d;f+=3){$r.fromArray(o,f);const h=u.x*Math.abs($r.x)+u.y*Math.abs($r.y)+u.z*Math.abs($r.z),g=e.dot($r),m=i.dot($r),x=r.dot($r);if(Math.max(-Math.max(g,m,x),Math.min(g,m,x))>h)return!1}return!0}const Sn=new ft,cc=new Ie;let hT=0;class ns extends os{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=XE,this.updateRanges=[],this.gpuType=fa,this.version=0,this._normalizationScale=e!==void 0?em(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)cc.fromBufferAttribute(this,i),cc.applyMatrix3(e),this.setXY(i,cc.x,cc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,i,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):jE(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):JE(e,this.array)}}class Qx extends ns{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class jx extends ns{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ha extends ns{constructor(e,i,r){super(new Float32Array(e),i,r)}}const pT=new Ul,yl=new ft,Wh=new ft;class am{constructor(e=new ft,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):pT.setFromPoints(e).getCenter(r);let u=0;for(let f=0,d=e.length;f<d;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yl.subVectors(e,this.center);const i=yl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(yl,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yl.copy(e.center).add(Wh)),this.expandByPoint(yl.copy(e.center).sub(Wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let mT=0;const Ui=new dn,qh=new xi,lo=new ft,vi=new Ul,Ml=new Ul,Dn=new ft;class ls extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mT++}),this.uuid=Dl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(WE(e)?jx:Qx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new me().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,i,r){return Ui.makeTranslation(e,i,r),this.applyMatrix4(Ui),this}scale(e,i,r){return Ui.makeScale(e,i,r),this.applyMatrix4(Ui),this}lookAt(e){return qh.lookAt(e),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const d=e[u];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Ha(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ul);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ft(-1/0,-1/0,-1/0),new ft(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];vi.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new am);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ft,1/0);return}if(e){const r=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];Ml.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(vi.min,Ml.min),vi.expandByPoint(Dn),Dn.addVectors(vi.max,Ml.max),vi.expandByPoint(Dn)):(vi.expandByPoint(Ml.min),vi.expandByPoint(Ml.max))}vi.getCenter(r);let u=0;for(let f=0,d=e.count;f<d;f++)Dn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(Dn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let m=0,x=h.count;m<x;m++)Dn.fromBufferAttribute(h,m),g&&(lo.fromBufferAttribute(e,m),Dn.add(lo)),u=Math.max(u,r.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new ns(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const h=[],g=[],m=new Uint8Array(r.count);for(let tt=0;tt<r.count;tt++)h[tt]=new ft,g[tt]=new ft;const x=new ft,_=new ft,v=new ft,T=new Ie,R=new Ie,U=new Ie,S=new ft,E=new ft;function D(tt,k,Y){m[tt]=m[k]=m[Y]=1,x.fromBufferAttribute(r,tt),_.fromBufferAttribute(r,k),v.fromBufferAttribute(r,Y),T.fromBufferAttribute(f,tt),R.fromBufferAttribute(f,k),U.fromBufferAttribute(f,Y),_.sub(x),v.sub(x),R.sub(T),U.sub(T);const $=1/(R.x*U.y-U.x*R.y);isFinite($)&&(S.copy(_).multiplyScalar(U.y).addScaledVector(v,-R.y).multiplyScalar($),E.copy(v).multiplyScalar(R.x).addScaledVector(_,-U.x).multiplyScalar($),h[tt].add(S),h[k].add(S),h[Y].add(S),g[tt].add(E),g[k].add(E),g[Y].add(E))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let tt=0,k=F.length;tt<k;++tt){const Y=F[tt],$=Y.start,lt=Y.count;for(let H=$,et=$+lt;H<et;H+=3)D(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const L=new ft,O=new ft,P=new ft,M=new ft;function N(tt){P.fromBufferAttribute(u,tt),M.copy(P);const k=h[tt];L.copy(k),L.sub(P.multiplyScalar(P.dot(k))).normalize(),O.crossVectors(M,k);const $=O.dot(g[tt])<0?-1:1;d.setXYZW(tt,L.x,L.y,L.z,$)}for(let tt=0,k=r.count;tt<k;++tt)m[tt]&&N(tt);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new ns(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let v=0,T=r.count;v<T;v++)r.setXYZ(v,0,0,0);const u=new ft,f=new ft,d=new ft,h=new ft,g=new ft,m=new ft,x=new ft,_=new ft;if(e)for(let v=0,T=e.count;v<T;v+=3){const R=e.getX(v+0),U=e.getX(v+1),S=e.getX(v+2);u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,U),d.fromBufferAttribute(i,S),x.subVectors(d,f),_.subVectors(u,f),x.cross(_),h.fromBufferAttribute(r,R),g.fromBufferAttribute(r,U),m.fromBufferAttribute(r,S),h.add(x),g.add(x),m.add(x),r.setXYZ(R,h.x,h.y,h.z),r.setXYZ(U,g.x,g.y,g.z),r.setXYZ(S,m.x,m.y,m.z)}else for(let v=0,T=i.count;v<T;v+=3)u.fromBufferAttribute(i,v+0),f.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),x.subVectors(d,f),_.subVectors(u,f),x.cross(_),r.setXYZ(v+0,x.x,x.y,x.z),r.setXYZ(v+1,x.x,x.y,x.z),r.setXYZ(v+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Dn.fromBufferAttribute(e,i),Dn.normalize(),e.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(h,g){const m=h.array,x=h.itemSize,_=h.normalized,v=new m.constructor(g.length*x);let T=0,R=0;for(let U=0,S=g.length;U<S;U++){h.isInterleavedBufferAttribute?T=g[U]*h.data.stride+h.offset:T=g[U]*x;for(let E=0;E<x;E++)v[R++]=m[T++]}return new ns(v,x,_)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ls,r=this.index.array,u=this.attributes;for(const h in u){const g=u[h],m=e(g,r);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const g=[],m=f[h];for(let x=0,_=m.length;x<_;x++){const v=m[x],T=e(v,r);g.push(T)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const m=r[g];e.data.attributes[g]=m.toJSON(e.data)}const u={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],x=[];for(let _=0,v=m.length;_<v;_++){const T=m[_];x.push(T.toJSON(e.data))}x.length>0&&(u[g]=x,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const m in u){const x=u[m];this.setAttribute(m,x.clone(i))}const f=e.morphAttributes;for(const m in f){const x=[],_=f[m];for(let v=0,T=_.length;v<T;v++)x.push(_[v].clone(i));this.morphAttributes[m]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,x=d.length;m<x;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yh=new ft,gT=new ft,_T=new me;class Er{constructor(e=new ft(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=Yh.subVectors(r,i).cross(gT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const u=e.delta(Yh),f=this.normal.dot(u);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/f;return r===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(u,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||_T.getNormalMatrix(e),u=this.coplanarPoint(Yh).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vT=0;class Wc extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vT++}),this.uuid=Dl(),this.name="",this.type="Material",this.blending=Rl,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ax,this.blendDst=Rx,this.blendEquation=ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Cl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rh,this.stencilZFail=Rh,this.stencilZPass=Rh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){pe(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){pe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector2&&r&&r.isVector2||u&&u.isEuler&&r&&r.isEuler||u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=u(e.textures),d=u(e.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Er().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ie().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Pa=new ft,Zh=new ft,fc=new ft,dc=new ft;class Jx{constructor(e=new ft,i=new ft(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Pa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Pa.copy(this.origin).addScaledVector(this.direction,i),Pa.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){Zh.copy(e).add(i).multiplyScalar(.5),fc.copy(i).sub(e).normalize(),dc.copy(this.origin).sub(Zh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(fc),h=dc.dot(this.direction),g=-dc.dot(fc),m=dc.lengthSq(),x=Math.abs(1-d*d);let _,v,T,R;if(x>0)if(_=d*g-h,v=d*h-g,R=f*x,_>=0)if(v>=-R)if(v<=R){const U=1/x;_*=U,v*=U,T=_*(_+d*v+2*h)+v*(d*_+v+2*g)+m}else v=f,_=Math.max(0,-(d*v+h)),T=-_*_+v*(v+2*g)+m;else v=-f,_=Math.max(0,-(d*v+h)),T=-_*_+v*(v+2*g)+m;else v<=-R?(_=Math.max(0,-(-d*f+h)),v=_>0?-f:Math.min(Math.max(-f,-g),f),T=-_*_+v*(v+2*g)+m):v<=R?(_=0,v=Math.min(Math.max(-f,-g),f),T=v*(v+2*g)+m):(_=Math.max(0,-(d*f+h)),v=_>0?f:Math.min(Math.max(-f,-g),f),T=-_*_+v*(v+2*g)+m);else v=d>0?-f:f,_=Math.max(0,-(d*v+h)),T=-_*_+v*(v+2*g)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,_),u&&u.copy(Zh).addScaledVector(fc,v),T}intersectSphere(e,i){if(e.radius<0)return null;Pa.subVectors(e.center,this.origin);const r=Pa.dot(this.direction),u=Pa.dot(Pa)-r*r,f=e.radius*e.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=r-d,g=r+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,d,h,g;const m=1/this.direction.x,x=1/this.direction.y,_=1/this.direction.z,v=this.origin;return m>=0?(r=(e.min.x-v.x)*m,u=(e.max.x-v.x)*m):(r=(e.max.x-v.x)*m,u=(e.min.x-v.x)*m),x>=0?(f=(e.min.y-v.y)*x,d=(e.max.y-v.y)*x):(f=(e.max.y-v.y)*x,d=(e.min.y-v.y)*x),r>d||f>u||((f>r||isNaN(r))&&(r=f),(d<u||isNaN(u))&&(u=d),_>=0?(h=(e.min.z-v.z)*_,g=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,g=(e.min.z-v.z)*_),r>g||h>u)||((h>r||r!==r)&&(r=h),(g<u||u!==u)&&(u=g),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,Pa)!==null}intersectTriangle(e,i,r,u,f){const d=this.origin,h=this.direction,g=h.x,m=h.y,x=h.z,_=e.x-d.x,v=e.y-d.y,T=e.z-d.z,R=i.x-d.x,U=i.y-d.y,S=i.z-d.z,E=r.x-d.x,D=r.y-d.y,F=r.z-d.z,L=Math.abs(g),O=Math.abs(m),P=Math.abs(x);let M,N,tt,k,Y,$,lt,H,et,W,B,dt;if(L>=O&&L>=P?(tt=g,$=_,et=R,dt=E,g>=0?(M=m,N=x,k=v,Y=T,lt=U,H=S,W=D,B=F):(M=x,N=m,k=T,Y=v,lt=S,H=U,W=F,B=D)):O>=P?(tt=m,$=v,et=U,dt=D,m>=0?(M=x,N=g,k=T,Y=_,lt=S,H=R,W=F,B=E):(M=g,N=x,k=_,Y=T,lt=R,H=S,W=E,B=F)):(tt=x,$=T,et=S,dt=F,x>=0?(M=g,N=m,k=_,Y=v,lt=R,H=U,W=E,B=D):(M=m,N=g,k=v,Y=_,lt=U,H=R,W=D,B=E)),tt===0)return null;const nt=M/tt,ut=N/tt,At=1/tt,kt=k-nt*$,ie=Y-ut*$,w=lt-nt*et,J=H-ut*et,Mt=W-nt*dt,wt=B-ut*dt,Ct=Mt*J-wt*w,Vt=kt*wt-ie*Mt,Ut=w*ie-J*kt;if(u){if(Ct<0||Vt<0||Ut<0)return null}else if((Ct<0||Vt<0||Ut<0)&&(Ct>0||Vt>0||Ut>0))return null;const mt=Ct+Vt+Ut;if(mt===0)return null;const Nt=At*(Ct*$+Vt*et+Ut*dt);return(mt>0?Nt<0:Nt>0)?null:this.at(Nt/mt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $x extends Wc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Cx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qv=new dn,ts=new Jx,hc=new am,Yv=new ft,pc=new ft,mc=new ft,gc=new ft,Kh=new ft,_c=new ft,Zv=new ft,vc=new ft;class Cr extends xi{constructor(e=new ls,i=new $x){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const h=this.morphTargetInfluences;if(f&&h){_c.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const x=h[g],_=f[g];x!==0&&(Kh.fromBufferAttribute(_,e),d?_c.addScaledVector(Kh,x):_c.addScaledVector(Kh.sub(i),x))}i.add(_c)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),hc.copy(r.boundingSphere),hc.applyMatrix4(f),ts.copy(e.ray).recast(e.near),!(hc.containsPoint(ts.origin)===!1&&(ts.intersectSphere(hc,Yv)===null||ts.origin.distanceToSquared(Yv)>(e.far-e.near)**2))&&(qv.copy(f).invert(),ts.copy(e.ray).applyMatrix4(qv),!(r.boundingBox!==null&&ts.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,ts)))}_computeIntersections(e,i,r){let u;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,m=f.attributes.uv,x=f.attributes.uv1,_=f.attributes.normal,v=f.groups,T=f.drawRange;if(h!==null)if(Array.isArray(d))for(let R=0,U=v.length;R<U;R++){const S=v[R],E=d[S.materialIndex],D=Math.max(S.start,T.start),F=Math.min(h.count,Math.min(S.start+S.count,T.start+T.count));for(let L=D,O=F;L<O;L+=3){const P=h.getX(L),M=h.getX(L+1),N=h.getX(L+2);u=xc(this,E,e,r,m,x,_,P,M,N),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=S.materialIndex,i.push(u))}}else{const R=Math.max(0,T.start),U=Math.min(h.count,T.start+T.count);for(let S=R,E=U;S<E;S+=3){const D=h.getX(S),F=h.getX(S+1),L=h.getX(S+2);u=xc(this,d,e,r,m,x,_,D,F,L),u&&(u.faceIndex=Math.floor(S/3),i.push(u))}}else if(g!==void 0)if(Array.isArray(d))for(let R=0,U=v.length;R<U;R++){const S=v[R],E=d[S.materialIndex],D=Math.max(S.start,T.start),F=Math.min(g.count,Math.min(S.start+S.count,T.start+T.count));for(let L=D,O=F;L<O;L+=3){const P=L,M=L+1,N=L+2;u=xc(this,E,e,r,m,x,_,P,M,N),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=S.materialIndex,i.push(u))}}else{const R=Math.max(0,T.start),U=Math.min(g.count,T.start+T.count);for(let S=R,E=U;S<E;S+=3){const D=S,F=S+1,L=S+2;u=xc(this,d,e,r,m,x,_,D,F,L),u&&(u.faceIndex=Math.floor(S/3),i.push(u))}}}}function xT(o,e,i,r,u,f,d,h){let g;if(e.side===oi?g=r.intersectTriangle(d,f,u,!0,h):g=r.intersectTriangle(u,f,d,e.side===is,h),g===null)return null;vc.copy(h),vc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(vc);return m<i.near||m>i.far?null:{distance:m,point:vc.clone(),object:o}}function xc(o,e,i,r,u,f,d,h,g,m){o.getVertexPosition(h,pc),o.getVertexPosition(g,mc),o.getVertexPosition(m,gc);const x=xT(o,e,i,r,pc,mc,gc,Zv);if(x){const _=new ft;Yi.getBarycoord(Zv,pc,mc,gc,_),u&&(x.uv=Yi.getInterpolatedAttribute(u,h,g,m,_,new Ie)),f&&(x.uv1=Yi.getInterpolatedAttribute(f,h,g,m,_,new Ie)),d&&(x.normal=Yi.getInterpolatedAttribute(d,h,g,m,_,new ft),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const v={a:h,b:g,c:m,normal:new ft,materialIndex:0};Yi.getNormal(pc,mc,gc,v.normal),x.face=v,x.barycoord=_}return x}class ST extends Xn{constructor(e=null,i=1,r=1,u,f,d,h,g,m=Hn,x=Hn,_,v){super(null,d,h,g,m,x,u,f,_,v),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new am,yT=new Ie(.5,.5),Sc=new ft;class Hc{constructor(e=new Er,i=new Er,r=new Er,u=new Er,f=new Er,d=new Er){this.planes=[e,i,r,u,f,d]}set(e,i,r,u,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Zi,r=!1){const u=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],m=f[3],x=f[4],_=f[5],v=f[6],T=f[7],R=f[8],U=f[9],S=f[10],E=f[11],D=f[12],F=f[13],L=f[14],O=f[15];if(u[0].setComponents(m-d,T-x,E-R,O-D).normalize(),u[1].setComponents(m+d,T+x,E+R,O+D).normalize(),u[2].setComponents(m+h,T+_,E+U,O+F).normalize(),u[3].setComponents(m-h,T-_,E-U,O-F).normalize(),r)u[4].setComponents(g,v,S,L).normalize(),u[5].setComponents(m-g,T-v,E-S,O-L).normalize();else if(u[4].setComponents(m-g,T-v,E-S,O-L).normalize(),i===Zi)u[5].setComponents(m+g,T+v,E+S,O+L).normalize();else if(i===zc)u[5].setComponents(g,v,S,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),es.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const i=yT.distanceTo(e.center);return es.radius=.7071067811865476+i,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(Sc.x=u.normal.x>0?e.max.x:e.min.x,Sc.y=u.normal.y>0?e.max.y:e.min.y,Sc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Kv=new dn;class rm{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,r=this._frustums;for(let u=0;u<i.length;u++){const f=i[u];Kv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r[u]===void 0&&(r[u]=new Hc),r[u].setFromProjectionMatrix(Kv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,r=e._frustums;for(let u=0;u<e._count;u++)i[u]===void 0&&(i[u]=new Hc),i[u].copy(r[u]);return this._count=e._count,this}clone(){return new rm().copy(this)}}class tS extends Xn{constructor(e=[],i=go,r,u,f,d,h,g,m,x){super(e,i,r,u,f,d,h,g,m,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class MT extends Xn{constructor(e,i,r,u,f,d,h,g,m){super(e,i,r,u,f,d,h,g,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vo extends Xn{constructor(e,i,r=pa,u,f,d,h=Hn,g=Hn,m,x=Rr,_=1){if(x!==Rr&&x!==Ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:_};super(v,u,f,d,h,g,x,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class eS extends vo{constructor(e,i=pa,r=go,u,f,d=Hn,h=Hn,g,m=Rr){const x={width:e,height:e,depth:1},_=[x,x,x,x,x,x];super(e,e,i,r,u,f,d,h,g,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nS extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ll extends ls{constructor(e=1,i=1,r=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const g=[],m=[],x=[],_=[];let v=0,T=0;R("z","y","x",-1,-1,r,i,e,d,f,0),R("z","y","x",1,-1,r,i,-e,d,f,1),R("x","z","y",1,1,e,r,i,u,d,2),R("x","z","y",1,-1,e,r,-i,u,d,3),R("x","y","z",1,-1,e,i,r,u,f,4),R("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(g),this.setAttribute("position",new Ha(m,3)),this.setAttribute("normal",new Ha(x,3)),this.setAttribute("uv",new Ha(_,2));function R(U,S,E,D,F,L,O,P,M,N,tt){const k=L/M,Y=O/N,$=L/2,lt=O/2,H=P/2,et=M+1,W=N+1;let B=0,dt=0;const nt=new ft;for(let ut=0;ut<W;ut++){const At=ut*Y-lt;for(let kt=0;kt<et;kt++){const ie=kt*k-$;nt[U]=ie*D,nt[S]=At*F,nt[E]=H,m.push(nt.x,nt.y,nt.z),nt[U]=0,nt[S]=0,nt[E]=P>0?1:-1,x.push(nt.x,nt.y,nt.z),_.push(kt/M),_.push(1-ut/N),B+=1}}for(let ut=0;ut<N;ut++)for(let At=0;At<M;At++){const kt=v+At+et*ut,ie=v+At+et*(ut+1),w=v+(At+1)+et*(ut+1),J=v+(At+1)+et*ut;g.push(kt,ie,J),g.push(ie,w,J),dt+=6}h.addGroup(T,dt,tt),T+=dt,v+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ll(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ol extends ls{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,d=i/2,h=Math.floor(r),g=Math.floor(u),m=h+1,x=g+1,_=e/h,v=i/g,T=[],R=[],U=[],S=[];for(let E=0;E<x;E++){const D=E*v-d;for(let F=0;F<m;F++){const L=F*_-f;R.push(L,-D,0),U.push(0,0,1),S.push(F/h),S.push(1-E/g)}}for(let E=0;E<g;E++)for(let D=0;D<h;D++){const F=D+m*E,L=D+m*(E+1),O=D+1+m*(E+1),P=D+1+m*E;T.push(F,L,P),T.push(L,O,P)}this.setIndex(T),this.setAttribute("position",new Ha(R,3)),this.setAttribute("normal",new Ha(U,3)),this.setAttribute("uv",new Ha(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ol(e.width,e.height,e.widthSegments,e.heightSegments)}}function xo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];if(Qv(u))u.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone();else if(Array.isArray(u))if(Qv(u[0])){const f=[];for(let d=0,h=u.length;d<h;d++)f[d]=u[d].clone();e[i][r]=f}else e[i][r]=u.slice();else e[i][r]=u}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const r=xo(o[i]);for(const u in r)e[u]=r[u]}return e}function Qv(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function ET(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function iS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:De.workingColorSpace}const TT={clone:xo,merge:Kn};var bT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ss extends Wc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bT,this.fragmentShader=AT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=ET(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?i.uniforms[u]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[u]={type:"m4",value:d.toArray()}:i.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const r in e.uniforms){const u=e.uniforms[r];switch(this.uniforms[r]={},u.type){case"t":this.uniforms[r].value=i[u.value]||null;break;case"c":this.uniforms[r].value=new Ge().setHex(u.value);break;case"v2":this.uniforms[r].value=new Ie().fromArray(u.value);break;case"v3":this.uniforms[r].value=new ft().fromArray(u.value);break;case"v4":this.uniforms[r].value=new fn().fromArray(u.value);break;case"m3":this.uniforms[r].value=new me().fromArray(u.value);break;case"m4":this.uniforms[r].value=new dn().fromArray(u.value);break;default:this.uniforms[r].value=u.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class RT extends ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class CT extends Wc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=IE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wT extends Wc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yc=new ft,Mc=new yo,oa=new ft;class aS extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dn,this.projectionMatrix=new dn,this.projectionMatrixInverse=new dn,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yc,Mc,oa),oa.x===1&&oa.y===1&&oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,oa.set(1,1,1)).invert()}updateWorldMatrix(e,i,r=!1){super.updateWorldMatrix(e,i,r),this.matrixWorld.decompose(yc,Mc,oa),oa.x===1&&oa.y===1&&oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,oa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new ft,jv=new Ie,Jv=new Ie;class qi extends aS{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Hp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ch*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hp*2*Math.atan(Math.tan(Ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,i){return this.getViewBounds(e,jv,Jv),i.subVectors(Jv,jv)}setViewOffset(e,i,r,u,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ch*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/g,i-=d.offsetY*r/m,u*=d.width/g,r*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class NT extends aS{constructor(e=-1,i=1,r=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,d=r+e,h=u+i,g=u-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=x*this.view.offsetY,g=h-x*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const uo=-90,co=1;class Gp extends xi{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new qi(uo,co,e,i);u.layers=this.layers,this.add(u);const f=new qi(uo,co,e,i);f.layers=this.layers,this.add(f);const d=new qi(uo,co,e,i);d.layers=this.layers,this.add(d);const h=new qi(uo,co,e,i);h.layers=this.layers,this.add(h);const g=new qi(uo,co,e,i);g.layers=this.layers,this.add(g);const m=new qi(uo,co,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,d,h,g]=i;for(const m of i)this.remove(m);if(e===Zi)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===zc)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,m,x]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),R=e.xr.enabled;e.xr.enabled=!1;const U=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(r,0,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,1,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(r,2,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(r,3,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),e.setRenderTarget(r,4,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),r.texture.mipmapsAutoUpdate=U,e.setRenderTarget(r,5,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,x),e.setRenderTarget(_,v,T),e.xr.enabled=R,r.texture.needsPMREMUpdate=!0}}class DT extends qi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const $v=new dn;class UT{constructor(e,i,r=0,u=1/0){this.ray=new Jx(e,i),this.near=r,this.far=u,this.camera=null,this.layers=new im,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Pe("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return $v.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($v),this}intersectObject(e,i=!0,r=[]){return Vp(e,this,r,i),r.sort(tx),r}intersectObjects(e,i=!0,r=[]){for(let u=0,f=e.length;u<f;u++)Vp(e[u],this,r,i);return r.sort(tx),r}}function tx(o,e){return o.distance-e.distance}function Vp(o,e,i,r){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&r===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)Vp(f[d],e,i,!0)}}function ex(o,e,i,r){const u=LT(r);switch(i){case Gx:return o*e;case kx:return o*e/u.components*u.byteLength;case Jp:return o*e/u.components*u.byteLength;case as:return o*e*2/u.components*u.byteLength;case $p:return o*e*2/u.components*u.byteLength;case Vx:return o*e*3/u.components*u.byteLength;case da:return o*e*4/u.components*u.byteLength;case tm:return o*e*4/u.components*u.byteLength;case Cc:case wc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Nc:case Dc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:case hp:return Math.max(o,16)*Math.max(e,8)/4;case cp:case dp:return Math.max(o,8)*Math.max(e,8)/2;case pp:case mp:case _p:case vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gp:case Oc:case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case yp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Up:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Op:case Pp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Fp:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Pc:case Bp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function LT(o){switch(o){case Li:case Fx:return{byteLength:1,components:1};case Nl:case zx:case ma:return{byteLength:2,components:1};case Qp:case jp:return{byteLength:2,components:4};case pa:case Kp:case fa:return{byteLength:4,components:1};case Bx:case Hx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zp}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zp);function rS(){let o=null,e=!1,i=null,r=null;function u(f,d){r=o.requestAnimationFrame(u),i(f,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function OT(o){const e=new WeakMap;function i(h,g){const m=h.array,x=h.usage,_=m.byteLength,v=o.createBuffer();o.bindBuffer(g,v),o.bufferData(g,m,x),h.onUploadCallback();let T;if(m instanceof Float32Array)T=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)T=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?T=o.HALF_FLOAT:T=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)T=o.SHORT;else if(m instanceof Uint32Array)T=o.UNSIGNED_INT;else if(m instanceof Int32Array)T=o.INT;else if(m instanceof Int8Array)T=o.BYTE;else if(m instanceof Uint8Array)T=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)T=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:T,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,g,m){const x=g.array,_=g.updateRanges;if(o.bindBuffer(m,h),_.length===0)o.bufferSubData(m,0,x);else{_.sort((T,R)=>T.start-R.start);let v=0;for(let T=1;T<_.length;T++){const R=_[v],U=_[T];U.start<=R.start+R.count+1?R.count=Math.max(R.count,U.start+U.count-R.start):(++v,_[v]=U)}_.length=v+1;for(let T=0,R=_.length;T<R;T++){const U=_[T];o.bufferSubData(m,U.start*x.BYTES_PER_ELEMENT,x,U.start,U.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=e.get(h);(!x||x.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,h,g),m.version=h.version}}return{get:u,remove:f,update:d}}var PT=`#ifdef USE_ALPHAHASH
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
#endif`,xb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sb=`#ifdef USE_FOG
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
#endif`,xA=`float getShadowMask() {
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
}`,SA=`#ifdef USE_SKINNING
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
}`,ye={alphahash_fragment:PT,alphahash_pars_fragment:IT,alphamap_fragment:FT,alphamap_pars_fragment:zT,alphatest_fragment:BT,alphatest_pars_fragment:HT,aomap_fragment:GT,aomap_pars_fragment:VT,batching_pars_vertex:kT,batching_vertex:XT,begin_vertex:WT,beginnormal_vertex:qT,bsdfs:YT,iridescence_fragment:ZT,bumpmap_pars_fragment:KT,clipping_planes_fragment:QT,clipping_planes_pars_fragment:jT,clipping_planes_pars_vertex:JT,clipping_planes_vertex:$T,color_fragment:tb,color_pars_fragment:eb,color_pars_vertex:nb,color_vertex:ib,common:ab,defaultnormal_vertex:rb,displacementmap_pars_vertex:sb,displacementmap_vertex:ob,emissivemap_fragment:lb,emissivemap_pars_fragment:ub,colorspace_fragment:cb,colorspace_pars_fragment:fb,envmap_fragment:db,envmap_common_pars_fragment:hb,envmap_pars_fragment:pb,envmap_pars_vertex:mb,envmap_physical_pars_fragment:Ab,envmap_vertex:gb,fog_vertex:_b,fog_pars_vertex:vb,fog_fragment:xb,fog_pars_fragment:Sb,gradientmap_pars_fragment:yb,lightmap_pars_fragment:Mb,lights_lambert_fragment:Eb,lights_lambert_pars_fragment:Tb,lights_pars_begin:bb,lights_toon_fragment:Rb,lights_toon_pars_fragment:Cb,lights_phong_fragment:wb,lights_phong_pars_fragment:Nb,lights_physical_fragment:Db,lights_physical_pars_fragment:Ub,lights_fragment_begin:Lb,lights_fragment_maps:Ob,lights_fragment_end:Pb,lightprobes_pars_fragment:Ib,logdepthbuf_fragment:Fb,logdepthbuf_pars_fragment:zb,logdepthbuf_pars_vertex:Bb,logdepthbuf_vertex:Hb,map_fragment:Gb,map_pars_fragment:Vb,map_particle_fragment:kb,map_particle_pars_fragment:Xb,metalnessmap_fragment:Wb,metalnessmap_pars_fragment:qb,morphinstance_vertex:Yb,morphcolor_vertex:Zb,morphnormal_vertex:Kb,morphtarget_pars_vertex:Qb,morphtarget_vertex:jb,normal_fragment_begin:Jb,normal_fragment_maps:$b,normal_pars_fragment:tA,normal_pars_vertex:eA,normal_vertex:nA,normalmap_pars_fragment:iA,clearcoat_normal_fragment_begin:aA,clearcoat_normal_fragment_maps:rA,clearcoat_pars_fragment:sA,iridescence_pars_fragment:oA,opaque_fragment:lA,packing:uA,premultiplied_alpha_fragment:cA,project_vertex:fA,dithering_fragment:dA,dithering_pars_fragment:hA,roughnessmap_fragment:pA,roughnessmap_pars_fragment:mA,shadowmap_pars_fragment:gA,shadowmap_pars_vertex:_A,shadowmap_vertex:vA,shadowmask_pars_fragment:xA,skinbase_vertex:SA,skinning_pars_vertex:yA,skinning_vertex:MA,skinnormal_vertex:EA,specularmap_fragment:TA,specularmap_pars_fragment:bA,tonemapping_fragment:AA,tonemapping_pars_fragment:RA,transmission_fragment:CA,transmission_pars_fragment:wA,uv_pars_fragment:NA,uv_pars_vertex:DA,uv_vertex:UA,worldpos_vertex:LA,background_vert:OA,background_frag:PA,backgroundCube_vert:IA,backgroundCube_frag:FA,cube_vert:zA,cube_frag:BA,depth_vert:HA,depth_frag:GA,distance_vert:VA,distance_frag:kA,equirect_vert:XA,equirect_frag:WA,linedashed_vert:qA,linedashed_frag:YA,meshbasic_vert:ZA,meshbasic_frag:KA,meshlambert_vert:QA,meshlambert_frag:jA,meshmatcap_vert:JA,meshmatcap_frag:$A,meshnormal_vert:t1,meshnormal_frag:e1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:a1,meshphysical_frag:r1,meshtoon_vert:s1,meshtoon_frag:o1,points_vert:l1,points_frag:u1,shadow_vert:c1,shadow_frag:f1,sprite_vert:d1,sprite_frag:h1},Kt={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},ua={basic:{uniforms:Kn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Kn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Kn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Kn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Kn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Kn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Kn([Kt.points,Kt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Kn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Kn([Kt.common,Kt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Kn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Kn([Kt.sprite,Kt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Kn([Kt.common,Kt.displacementmap,{referencePosition:{value:new ft},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Kn([Kt.lights,Kt.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};ua.physical={uniforms:Kn([ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const Ec={r:0,b:0,g:0},p1=new dn,sS=new me;sS.set(-1,0,0,0,1,0,0,0,1);function m1(o,e,i,r,u,f){const d=new Ge(0);let h=u===!0?0:1,g,m,x=null,_=0,v=null;function T(D){let F=D.isScene===!0?D.background:null;if(F&&F.isTexture){const L=D.backgroundBlurriness>0;F=e.get(F,L)}return F}function R(D){let F=!1;const L=T(D);L===null?S(d,h):L&&L.isColor&&(S(L,1),F=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,f):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||F)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function U(D,F){const L=T(F);L&&L.isCubeTexture?(m===void 0&&(m=new Cr(new Ll(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:xo(ua.backgroundCube.uniforms),vertexShader:ua.backgroundCube.vertexShader,fragmentShader:ua.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(O,P,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),m.material.uniforms.envMap.value=L,m.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(F.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(sS),m.material.toneMapped=De.getTransfer(L.colorSpace)!==qe,(x!==L||_!==L.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,x=L,_=L.version,v=o.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):L&&L.isTexture&&(g===void 0&&(g=new Cr(new Ol(2,2),new ss({name:"BackgroundMaterial",uniforms:xo(ua.background.uniforms),vertexShader:ua.background.vertexShader,fragmentShader:ua.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(g)),g.material.uniforms.t2D.value=L,g.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,g.material.toneMapped=De.getTransfer(L.colorSpace)!==qe,L.matrixAutoUpdate===!0&&L.updateMatrix(),g.material.uniforms.uvTransform.value.copy(L.matrix),(x!==L||_!==L.version||v!==o.toneMapping)&&(g.material.needsUpdate=!0,x=L,_=L.version,v=o.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null))}function S(D,F){D.getRGB(Ec,iS(o)),i.buffers.color.setClear(Ec.r,Ec.g,Ec.b,F,f)}function E(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,F=1){d.set(D),h=F,S(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,S(d,h)},render:R,addToRenderList:U,dispose:E}}function g1(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=v(null);let f=u,d=!1;function h(Y,$,lt,H,et){let W=!1;const B=_(Y,H,lt,$);f!==B&&(f=B,m(f.object)),W=T(Y,H,lt,et),W&&R(Y,H,lt,et),et!==null&&e.update(et,o.ELEMENT_ARRAY_BUFFER),(W||d)&&(d=!1,L(Y,$,lt,H),et!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(et).buffer))}function g(){return o.createVertexArray()}function m(Y){return o.bindVertexArray(Y)}function x(Y){return o.deleteVertexArray(Y)}function _(Y,$,lt,H){const et=H.wireframe===!0;let W=r[$.id];W===void 0&&(W={},r[$.id]=W);const B=Y.isInstancedMesh===!0?Y.id:0;let dt=W[B];dt===void 0&&(dt={},W[B]=dt);let nt=dt[lt.id];nt===void 0&&(nt={},dt[lt.id]=nt);let ut=nt[et];return ut===void 0&&(ut=v(g()),nt[et]=ut),ut}function v(Y){const $=[],lt=[],H=[];for(let et=0;et<i;et++)$[et]=0,lt[et]=0,H[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:lt,attributeDivisors:H,object:Y,attributes:{},index:null}}function T(Y,$,lt,H){const et=f.attributes,W=$.attributes;let B=0;const dt=lt.getAttributes();for(const nt in dt)if(dt[nt].location>=0){const At=et[nt];let kt=W[nt];if(kt===void 0&&(nt==="instanceMatrix"&&Y.instanceMatrix&&(kt=Y.instanceMatrix),nt==="instanceColor"&&Y.instanceColor&&(kt=Y.instanceColor)),At===void 0||At.attribute!==kt||kt&&At.data!==kt.data)return!0;B++}return f.attributesNum!==B||f.index!==H}function R(Y,$,lt,H){const et={},W=$.attributes;let B=0;const dt=lt.getAttributes();for(const nt in dt)if(dt[nt].location>=0){let At=W[nt];At===void 0&&(nt==="instanceMatrix"&&Y.instanceMatrix&&(At=Y.instanceMatrix),nt==="instanceColor"&&Y.instanceColor&&(At=Y.instanceColor));const kt={};kt.attribute=At,At&&At.data&&(kt.data=At.data),et[nt]=kt,B++}f.attributes=et,f.attributesNum=B,f.index=H}function U(){const Y=f.newAttributes;for(let $=0,lt=Y.length;$<lt;$++)Y[$]=0}function S(Y){E(Y,0)}function E(Y,$){const lt=f.newAttributes,H=f.enabledAttributes,et=f.attributeDivisors;lt[Y]=1,H[Y]===0&&(o.enableVertexAttribArray(Y),H[Y]=1),et[Y]!==$&&(o.vertexAttribDivisor(Y,$),et[Y]=$)}function D(){const Y=f.newAttributes,$=f.enabledAttributes;for(let lt=0,H=$.length;lt<H;lt++)$[lt]!==Y[lt]&&(o.disableVertexAttribArray(lt),$[lt]=0)}function F(Y,$,lt,H,et,W,B){B===!0?o.vertexAttribIPointer(Y,$,lt,et,W):o.vertexAttribPointer(Y,$,lt,H,et,W)}function L(Y,$,lt,H){U();const et=H.attributes,W=lt.getAttributes(),B=$.defaultAttributeValues;for(const dt in W){const nt=W[dt];if(nt.location>=0){let ut=et[dt];if(ut===void 0&&(dt==="instanceMatrix"&&Y.instanceMatrix&&(ut=Y.instanceMatrix),dt==="instanceColor"&&Y.instanceColor&&(ut=Y.instanceColor)),ut!==void 0){const At=ut.normalized,kt=ut.itemSize,ie=e.get(ut);if(ie===void 0)continue;const w=ie.buffer,J=ie.type,Mt=ie.bytesPerElement,wt=J===o.INT||J===o.UNSIGNED_INT||ut.gpuType===Kp;if(ut.isInterleavedBufferAttribute){const Ct=ut.data,Vt=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,Ut=ut.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let mt=0;mt<nt.locationSize;mt++)E(nt.location+mt,Ct.meshPerAttribute);Y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let mt=0;mt<nt.locationSize;mt++)S(nt.location+mt);o.bindBuffer(o.ARRAY_BUFFER,w);for(let mt=0;mt<nt.locationSize;mt++)F(nt.location+mt,kt/nt.locationSize,J,At,Vt*Mt,(Ut+kt/nt.locationSize*mt)*Mt,wt)}else{if(ut.isInstancedBufferAttribute){for(let Ct=0;Ct<nt.locationSize;Ct++)E(nt.location+Ct,ut.meshPerAttribute);Y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ct=0;Ct<nt.locationSize;Ct++)S(nt.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,w);for(let Ct=0;Ct<nt.locationSize;Ct++)F(nt.location+Ct,kt/nt.locationSize,J,At,kt*Mt,kt/nt.locationSize*Ct*Mt,wt)}}else if(B!==void 0){const At=B[dt];if(At!==void 0)switch(At.length){case 2:o.vertexAttrib2fv(nt.location,At);break;case 3:o.vertexAttrib3fv(nt.location,At);break;case 4:o.vertexAttrib4fv(nt.location,At);break;default:o.vertexAttrib1fv(nt.location,At)}}}}D()}function O(){tt();for(const Y in r){const $=r[Y];for(const lt in $){const H=$[lt];for(const et in H){const W=H[et];for(const B in W)x(W[B].object),delete W[B];delete H[et]}}delete r[Y]}}function P(Y){if(r[Y.id]===void 0)return;const $=r[Y.id];for(const lt in $){const H=$[lt];for(const et in H){const W=H[et];for(const B in W)x(W[B].object),delete W[B];delete H[et]}}delete r[Y.id]}function M(Y){for(const $ in r){const lt=r[$];for(const H in lt){const et=lt[H];if(et[Y.id]===void 0)continue;const W=et[Y.id];for(const B in W)x(W[B].object),delete W[B];delete et[Y.id]}}}function N(Y){for(const $ in r){const lt=r[$],H=Y.isInstancedMesh===!0?Y.id:0,et=lt[H];if(et!==void 0){for(const W in et){const B=et[W];for(const dt in B)x(B[dt].object),delete B[dt];delete et[W]}delete lt[H],Object.keys(lt).length===0&&delete r[$]}}}function tt(){k(),d=!0,f!==u&&(f=u,m(f.object))}function k(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:tt,resetDefaultState:k,dispose:O,releaseStatesOfGeometry:P,releaseStatesOfObject:N,releaseStatesOfProgram:M,initAttributes:U,enableAttribute:S,disableUnusedAttributes:D}}function _1(o,e,i){let r;function u(g){r=g}function f(g,m){o.drawArrays(r,g,m),i.update(m,r,1)}function d(g,m,x){x!==0&&(o.drawArraysInstanced(r,g,m,x),i.update(m,r,x))}function h(g,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,m,0,x);let v=0;for(let T=0;T<x;T++)v+=m[T];i.update(v,r,1)}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function v1(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(M){return!(M!==da&&r.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){const N=M===ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Li&&M!==fa&&!N&&r.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function g(M){if(M==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const x=g(m);x!==m&&(pe("WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const T=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),F=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),O=o.getParameter(o.MAX_SAMPLES),P=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:T,maxVertexTextures:R,maxTextureSize:U,maxCubemapSize:S,maxAttributes:E,maxVertexUniforms:D,maxVaryings:F,maxFragmentUniforms:L,maxSamples:O,samples:P}}function x1(o){const e=this;let i=null,r=0,u=!1,f=!1;const d=new Er,h=new me,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const T=_.length!==0||v||r!==0||u;return u=v,r=_.length,T},this.beginShadows=function(){f=!0,x(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,v){i=x(_,v,0)},this.setState=function(_,v,T){const R=_.clippingPlanes,U=_.clipIntersection,S=_.clipShadows,E=o.get(_);if(!u||R===null||R.length===0||f&&!S)f?x(null):m();else{const D=f?0:r,F=D*4;let L=E.clippingState||null;g.value=L,L=x(R,v,F,T);for(let O=0;O!==F;++O)L[O]=i[O];E.clippingState=L,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=D}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(_,v,T,R){const U=_!==null?_.length:0;let S=null;if(U!==0){if(S=g.value,R!==!0||S===null){const E=T+U*4,D=v.matrixWorldInverse;h.getNormalMatrix(D),(S===null||S.length<E)&&(S=new Float32Array(E));for(let F=0,L=T;F!==U;++F,L+=4)d.copy(_[F]).applyMatrix4(D,h),d.normal.toArray(S,L),S[L+3]=d.constant}g.value=S,g.needsUpdate=!0}return e.numPlanes=U,e.numIntersection=0,S}}class sm extends ha{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new tS(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Ll(5,5,5),f=new ss({name:"CubemapFromEquirect",uniforms:xo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:oi,blending:po});f.uniforms.tEquirect.value=i;const d=new Cr(u,f),h=i.minFilter;return i.minFilter===br&&(i.minFilter=ri),new Gp(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,u);e.setRenderTarget(f)}}const nx=256,S1=3,y1=20,oS=256,lS=16,M1=3,E1=new ft,T1=new Ge;class Gc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gp(1,10,null),this._boxMesh=new Cr(new Ll(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,r=.1,u=100,f={}){const{size:d=256,position:h=E1}=f,g=this._renderer;this._setSize(d);const m=this._allocateTarget(),x=this._getSourceTarget(!0);i>0&&(x.texture.mipmapsAutoUpdate=!1);const _=g.autoClear,v=g.autoClearColor,T=g.autoClearDepth,R=g.autoClearStencil,U=e.background;g.autoClear=!0,g.autoClearColor=!0,g.autoClearDepth=!0,g.autoClearStencil=!0,U===null&&(e.background=g.getClearColor(T1));const S=new Gp(r,u,x);return S.position.copy(h),S.update(g,e),g.autoClear=_,g.autoClearColor=v,g.autoClearDepth=T,g.autoClearStencil=R,e.background=U,i>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ax(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(nx,QE(e))}_fromTexture(e,i){e.mapping===go||e.mapping===wl?this._setSize(e.image.length===0?nx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,i=ix(e,!1,!1),r=Math.log2(e)-S1;for(let u=0;u<=r;u++)i.texture.mipmaps.push({width:e>>u,height:e>>u});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=ix(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,r){const u=this._boxMesh,f=this._cubeCamera;u.material=r,f.renderTarget=e,f.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),f.update(this._renderer,u),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===go||e.mapping===wl?(this._cubemapMaterial===null&&(this._cubemapMaterial=rx()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ax()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b1(),this._integrationMaterial=A1());const i=this._cubeSize,r=e.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/lS);for(let d=0;d<=r;d++){const h=Gc.lodToRoughness(d,r);if(d>r-M1)f.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const g=h>0?Math.log2(i)+.5*Math.log2(6/(oS*Math.pow(h,4)))+.5:0;u.roughness.value=h,u.lodBias.value=g,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=R1());const r=this._blurMaterial,u=r.uniforms,f=this._sourceTarget;u.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,u.envMap.value=f.texture,this._renderCube(e,0,r),u.envMap.value=e.texture,this._renderCube(f,0,r)}}function ix(o,e,i){return new sm(o,{minFilter:br,generateMipmaps:e,type:ma,colorSpace:Ic,depthBuffer:i})}function Pl(o,e,i){return new ss({name:o,uniforms:e,vertexShader:ye.cube_vert,fragmentShader:i,side:oi,blending:po,depthTest:!1,depthWrite:!1})}function b1(){return Pl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${oS}u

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
	`)}function A1(){return Pl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lS}},`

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
	`)}function R1(){return Pl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function ax(){return Pl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rx(){return Pl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function C1(o){let e=new WeakMap,i=new WeakMap,r=null;function u(v,T=!1){return v==null?null:T?d(v):f(v)}function f(v){if(v&&v.isTexture){const T=v.mapping;if(T===Th||T===bh)if(e.has(v)){const R=e.get(v).texture;return h(R,v.mapping)}else{const R=v.image;if(R&&R.height>0){const U=new sm(R.height);return U.fromEquirectangularTexture(o,v),e.set(v,U),v.addEventListener("dispose",m),h(U.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const T=v.mapping,R=T===Th||T===bh,U=T===go||T===wl;if(R||U){let S=i.get(v);const E=S!==void 0?S.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==E)return r===null&&(r=new Gc(o)),S=R?r.fromEquirectangular(v,S):r.fromCubemap(v,S),S.texture.pmremVersion=v.pmremVersion,i.set(v,S),S.texture;if(S!==void 0)return S.texture;{const D=v.image;return R&&D&&D.height>0||U&&D&&g(D)?(r===null&&(r=new Gc(o)),S=R?r.fromEquirectangular(v):r.fromCubemap(v),S.texture.pmremVersion=v.pmremVersion,i.set(v,S),v.addEventListener("dispose",x),S.texture):null}}}return v}function h(v,T){return T===Th?v.mapping=go:T===bh&&(v.mapping=wl),v}function g(v){let T=0;const R=6;for(let U=0;U<R;U++)v[U]!==void 0&&T++;return T===R}function m(v){const T=v.target;T.removeEventListener("dispose",m);const R=e.get(T);R!==void 0&&(e.delete(T),R.dispose())}function x(v){const T=v.target;T.removeEventListener("dispose",x);const R=i.get(T);R!==void 0&&(i.delete(T),R.dispose())}function _(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:u,dispose:_}}function w1(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const u=o.getExtension(r);return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&Uc("WebGLRenderer: "+r+" extension not supported."),u}}}function N1(o,e,i,r){const u={},f=new WeakMap,d=new FinalizationRegistry(R=>delete u[R]);function h(R){g(R.target)}function g(R){R.index!==null&&e.remove(R.index);for(const S in R.attributes)e.remove(R.attributes[S]);R.removeEventListener("dispose",h),delete u[R.id],d.unregister(R);const U=f.get(R);U&&(e.remove(U),f.delete(R)),r.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,i.memory.geometries--}function m(R,U){return u[U.id]!==void 0||(U.addEventListener("dispose",h),u[U.id]=new WeakRef(U),d.register(U,U.id,U),i.memory.geometries++),U}function x(R){const U=R.attributes;for(const S in U)e.update(U[S],o.ARRAY_BUFFER)}function _(R){const U=R.index,S=R.attributes.position;let E=0;if(S===void 0)return;const D=U!==null?U.array.length:S.array.length/3-1,F=S.count>=65535?jx:Qx,L=new F(Math.ceil(D/3)*6,1),O=L.array;if(U!==null){const M=U.array;E=U.version;for(let N=0,tt=0;N<D;N+=3){const k=M[N+0],Y=M[N+1],$=M[N+2];O[tt++]=k,O[tt++]=Y,O[tt++]=Y,O[tt++]=$,O[tt++]=$,O[tt++]=k}}else{E=S.version;for(let M=0,N=0;M<D;M+=3){const tt=M+0,k=M+1,Y=M+2;O[N++]=tt,O[N++]=k,O[N++]=k,O[N++]=Y,O[N++]=Y,O[N++]=tt}}L.version=E;const P=f.get(R);P&&e.remove(P),f.set(R,L)}function v(R){const U=f.get(R);if(U){const S=R.index;S!==null&&U.version<S.version&&_(R)}else _(R);return f.get(R)}function T(){for(const R in u){const U=u[R].deref();U!==void 0&&g(U)}}return{get:m,update:x,getWireframeAttribute:v,dispose:T}}function D1(o,e,i){let r;function u(_){r=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function g(_,v){o.drawElements(r,v,f,_*d),i.update(v,r,1)}function m(_,v,T){T!==0&&(o.drawElementsInstanced(r,v,f,_*d,T),i.update(v,r,T))}function x(_,v,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,f,_,0,T);let U=0;for(let S=0;S<T;S++)U+=v[S];i.update(U,r,1)}this.setMode=u,this.setIndex=h,this.render=g,this.renderInstances=m,this.renderMultiDraw=x}function U1(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:Pe("WebGLInfo: Unknown draw mode:",d);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function L1(o,e,i){const r=new WeakMap,u=new fn;function f(d,h,g){const m=d.morphTargetInfluences,x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=x!==void 0?x.length:0;let v=r.get(h);if(v===void 0||v.count!==_){let k=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",k)};var T=k;v!==void 0&&v.texture.dispose();const R=h.morphAttributes.position!==void 0,U=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],F=h.morphAttributes.color||[];let L=0;R===!0&&(L=1),U===!0&&(L=2),S===!0&&(L=3);let O=h.attributes.position.count*L,P=1;O>e.maxTextureSize&&(P=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const M=new Float32Array(O*P*4*_),N=new Zx(M,O,P,_);N.type=fa,N.needsUpdate=!0;const tt=L*4;for(let Y=0;Y<_;Y++){const $=E[Y],lt=D[Y],H=F[Y],et=O*P*4*Y;for(let W=0;W<$.count;W++){const B=W*tt;R===!0&&(u.fromBufferAttribute($,W),M[et+B+0]=u.x,M[et+B+1]=u.y,M[et+B+2]=u.z,M[et+B+3]=0),U===!0&&(u.fromBufferAttribute(lt,W),M[et+B+4]=u.x,M[et+B+5]=u.y,M[et+B+6]=u.z,M[et+B+7]=0),S===!0&&(u.fromBufferAttribute(H,W),M[et+B+8]=u.x,M[et+B+9]=u.y,M[et+B+10]=u.z,M[et+B+11]=H.itemSize===4?u.w:1)}}v={count:_,texture:N,size:new Ie(O,P)},r.set(h,v),h.addEventListener("dispose",k)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let R=0;for(let S=0;S<m.length;S++)R+=m[S];const U=h.morphTargetsRelative?1:1-R;g.getUniforms().setValue(o,"morphTargetBaseInfluence",U),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function O1(o,e,i,r,u){let f=new WeakMap;function d(m){const x=u.render.frame,_=m.geometry,v=e.get(m,_);if(f.get(v)!==x&&(e.update(v),f.set(v,x)),m.isInstancedMesh&&(m.hasEventListener("dispose",g)===!1&&m.addEventListener("dispose",g),f.get(m)!==x&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),f.set(m,x))),m.isSkinnedMesh){const T=m.skeleton;f.get(T)!==x&&(T.update(),f.set(T,x))}return v}function h(){f=new WeakMap}function g(m){const x=m.target;x.removeEventListener("dispose",g),r.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:d,dispose:h}}const P1={[wx]:"LINEAR_TONE_MAPPING",[Nx]:"REINHARD_TONE_MAPPING",[Dx]:"CINEON_TONE_MAPPING",[Ux]:"ACES_FILMIC_TONE_MAPPING",[Ox]:"AGX_TONE_MAPPING",[Px]:"NEUTRAL_TONE_MAPPING",[Lx]:"CUSTOM_TONE_MAPPING"};function I1(o,e,i,r,u,f){const d=new ha(e,i,{type:o,depthBuffer:u,stencilBuffer:f,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,g=null,m=null;const x=new ls;x.setAttribute("position",new Ha([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new Ha([0,2,0,0,2,0],2));const _=new RT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Cr(x,_),T=new NT(-1,1,1,-1,0,1);let R=null,U=null,S=!1,E,D=null,F=[],L=!1;this.setSize=function(O,P){d.setSize(O,P),h!==null&&h.setSize(O,P),g!==null&&g.setSize(O,P);for(let M=0;M<F.length;M++){const N=F[M];N.setSize&&N.setSize(O,P)}},this.setEffects=function(O){F=O,L=F.length>0&&F[0].isRenderPass===!0;const P=d.width,M=d.height;F.length>0&&h===null&&(h=new ha(P,M,{type:ma,depthBuffer:!1,stencilBuffer:!1}),g=new ha(P,M,{type:ma,depthBuffer:!1,stencilBuffer:!1}));const N=u===!0&&F.some(tt=>tt.needsDepthTexture===!0);N!==(d.depthTexture!==null)&&(N===!0&&m===null&&(m=new vo(P,M),f===!0&&(m.format=Ar,m.type=_o)),d.dispose(),d.depthTexture=N?m:null,d.resolveDepthBuffer=N,d.storeMultisampledDepthBuffer=N);for(let tt=0;tt<F.length;tt++){const k=F[tt];k.setSize&&k.setSize(P,M),N&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(m)}},this.begin=function(O,P){if(S||O.toneMapping===za&&F.length===0)return!1;if(D=P,P!==null){const M=P.width,N=P.height;(d.width!==M||d.height!==N)&&this.setSize(M,N)}return L===!1&&O.setRenderTarget(d),E=O.toneMapping,O.toneMapping=za,!0},this.hasRenderPass=function(){return L},this.end=function(O,P){O.toneMapping=E,S=!0;let M=d,N=h;for(let tt=0;tt<F.length;tt++){const k=F[tt];k.enabled!==!1&&(k.render(O,N,M,P),k.needsSwap!==!1&&(M=N,N=N===h?g:h))}if(R!==O.outputColorSpace||U!==O.toneMapping){R=O.outputColorSpace,U=O.toneMapping,_.defines={},De.getTransfer(R)===qe&&(_.defines.SRGB_TRANSFER="");const tt=P1[U];tt&&(_.defines[tt]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=M.texture,O.setRenderTarget(D),O.render(v,T),D=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),g!==null&&g.dispose(),x.dispose(),_.dispose()}}const uS=new Xn,cS=new vo(1,1),fS=new eS(1),dS=new Zx,hS=new aT,pS=new tS,sx=[],ox=[],lx=new Float32Array(16),ux=new Float32Array(9),cx=new Float32Array(4);function Mo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=sx[u];if(f===void 0&&(f=new Float32Array(u),sx[u]=f),e!==0){r.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function Tn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function bn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function qc(o,e){let i=ox[e];i===void 0&&(i=new Int32Array(e),ox[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function F1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function z1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2fv(this.addr,e),bn(i,e)}}function B1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Tn(i,e))return;o.uniform3fv(this.addr,e),bn(i,e)}}function H1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4fv(this.addr,e),bn(i,e)}}function G1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Tn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),bn(i,e)}else{if(Tn(i,r))return;cx.set(r),o.uniformMatrix2fv(this.addr,!1,cx),bn(i,r)}}function V1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Tn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),bn(i,e)}else{if(Tn(i,r))return;ux.set(r),o.uniformMatrix3fv(this.addr,!1,ux),bn(i,r)}}function k1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Tn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),bn(i,e)}else{if(Tn(i,r))return;lx.set(r),o.uniformMatrix4fv(this.addr,!1,lx),bn(i,r)}}function X1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function W1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2iv(this.addr,e),bn(i,e)}}function q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Tn(i,e))return;o.uniform3iv(this.addr,e),bn(i,e)}}function Y1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4iv(this.addr,e),bn(i,e)}}function Z1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function K1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2uiv(this.addr,e),bn(i,e)}}function Q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Tn(i,e))return;o.uniform3uiv(this.addr,e),bn(i,e)}}function j1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4uiv(this.addr,e),bn(i,e)}}function Yc(o){return o.version===0&&(o.compareFunction=qx,o.needsUpdate=!0),o}function J1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?f=Yc(cS):f=uS,i.setTexture2D(e||f,u)}function $1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||hS,u)}function tR(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Yc(fS):f=pS,i.setTextureCube(e||f,u)}function eR(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||dS,u)}function nR(o){switch(o){case 5126:return F1;case 35664:return z1;case 35665:return B1;case 35666:return H1;case 35674:return G1;case 35675:return V1;case 35676:return k1;case 5124:case 35670:return X1;case 35667:case 35671:return W1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return K1;case 36295:return Q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return tR;case 36289:case 36303:case 36311:case 36292:return eR}}function iR(o,e){o.uniform1fv(this.addr,e)}function aR(o,e){const i=Mo(e,this.size,2);o.uniform2fv(this.addr,i)}function rR(o,e){const i=Mo(e,this.size,3);o.uniform3fv(this.addr,i)}function sR(o,e){const i=Mo(e,this.size,4);o.uniform4fv(this.addr,i)}function oR(o,e){const i=Mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function lR(o,e){const i=Mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function uR(o,e){const i=Mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function cR(o,e){o.uniform1iv(this.addr,e)}function fR(o,e){o.uniform2iv(this.addr,e)}function dR(o,e){o.uniform3iv(this.addr,e)}function hR(o,e){o.uniform4iv(this.addr,e)}function pR(o,e){o.uniform1uiv(this.addr,e)}function mR(o,e){o.uniform2uiv(this.addr,e)}function gR(o,e){o.uniform3uiv(this.addr,e)}function _R(o,e){o.uniform4uiv(this.addr,e)}function vR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);Tn(r,f)||(o.uniform1iv(this.addr,f),bn(r,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Yc(cS):d=uS;for(let h=0;h!==u;++h)i.setTexture2D(e[h]||d,f[h])}function xR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);Tn(r,f)||(o.uniform1iv(this.addr,f),bn(r,f));for(let d=0;d!==u;++d)i.setTexture3D(e[d]||hS,f[d])}function SR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);Tn(r,f)||(o.uniform1iv(this.addr,f),bn(r,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Yc(fS):d=pS;for(let h=0;h!==u;++h)i.setTextureCube(e[h]||d,f[h])}function yR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);Tn(r,f)||(o.uniform1iv(this.addr,f),bn(r,f));for(let d=0;d!==u;++d)i.setTexture2DArray(e[d]||dS,f[d])}function MR(o){switch(o){case 5126:return iR;case 35664:return aR;case 35665:return rR;case 35666:return sR;case 35674:return oR;case 35675:return lR;case 35676:return uR;case 5124:case 35670:return cR;case 35667:case 35671:return fR;case 35668:case 35672:return dR;case 35669:case 35673:return hR;case 5125:return pR;case 36294:return mR;case 36295:return gR;case 36296:return _R;case 35678:case 36198:case 36298:case 36306:case 35682:return vR;case 35679:case 36299:case 36307:return xR;case 35680:case 36300:case 36308:case 36293:return SR;case 36289:case 36303:case 36311:case 36292:return yR}}class ER{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=nR(i.type)}}class TR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=MR(i.type)}}class bR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(e,i[h.id],r)}}}const Qh=/(\w+)(\])?(\[|\.)?/g;function fx(o,e){o.seq.push(e),o.map[e.id]=e}function AR(o,e,i){const r=o.name,u=r.length;for(Qh.lastIndex=0;;){const f=Qh.exec(r),d=Qh.lastIndex;let h=f[1];const g=f[2]==="]",m=f[3];if(g&&(h=h|0),m===void 0||m==="["&&d+2===u){fx(i,m===void 0?new ER(h,o,e):new TR(h,o,e));break}else{let _=i.map[h];_===void 0&&(_=new bR(h),fx(i,_)),i=_}}}class Lc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const h=e.getActiveUniform(i,d),g=e.getUniformLocation(i,h.name);AR(h,g,this)}const u=[],f=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?u.push(d):f.push(d);u.length>0&&(this.seq=u.concat(f))}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=r[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const d=e[u];d.id in i&&r.push(d)}return r}}function dx(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const RR=37297;let CR=0;function wR(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=u;d<f;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const hx=new me;function NR(o){De._getMatrix(hx,De.workingColorSpace,o);const e=`mat3( ${hx.elements.map(i=>i.toFixed(4))} )`;switch(De.getTransfer(o)){case Fc:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function px(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+wR(o.getShaderSource(e),h)}else return f}function DR(o,e){const i=NR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const UR={[wx]:"Linear",[Nx]:"Reinhard",[Dx]:"Cineon",[Ux]:"ACESFilmic",[Ox]:"AgX",[Px]:"Neutral",[Lx]:"Custom"};function LR(o,e){const i=UR[e];return i===void 0?(pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Tc=new ft;function OR(){De.getLuminanceCoefficients(Tc);const o=Tc.x.toFixed(4),e=Tc.y.toFixed(4),i=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function IR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function FR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function bl(o){return o!==""}function mx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zR=/^[ \t]*#include +<([\w\d./]+)>/gm;function kp(o){return o.replace(zR,BR)}function BR(o,e){const i=ye[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kp(i)}const HR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(o){return o.replace(HR,GR)}function GR(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function vx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const VR={[Rc]:"SHADOWMAP_TYPE_PCF",[Tl]:"SHADOWMAP_TYPE_VSM"};function kR(o){return VR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const XR={[wl]:"ENVMAP_MODE_REFRACTION"};function WR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":XR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qR={[Cx]:"ENVMAP_BLENDING_MULTIPLY",[LE]:"ENVMAP_BLENDING_MIX",[OE]:"ENVMAP_BLENDING_ADD"};function YR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":qR[o.combine]||"ENVMAP_BLENDING_NONE"}function ZR(o,e,i,r){const u=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=kR(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=WR(i),_=YR(i),v=PR(i),T=IR(f),R=u.createProgram();let U,S,E=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(U=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(bl).join(`
`),U.length>0&&(U+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(bl).join(`
`),S.length>0&&(S+=`
`)):(U=[vx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),S=[vx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+x:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==za?"#define TONE_MAPPING":"",i.toneMapping!==za?ye.tonemapping_pars_fragment:"",i.toneMapping!==za?LR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,DR("linearToOutputTexel",i.outputColorSpace),OR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(bl).join(`
`)),d=kp(d),d=mx(d,i),d=gx(d,i),h=kp(h),h=mx(h,i),h=gx(h,i),d=_x(d),h=_x(h),i.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,U=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,S=["#define varying in",i.glslVersion===Uv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Uv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const D=E+U+d,F=E+S+h,L=dx(u,u.VERTEX_SHADER,D),O=dx(u,u.FRAGMENT_SHADER,F);u.attachShader(R,L),u.attachShader(R,O),i.index0AttributeName!==void 0?u.bindAttribLocation(R,0,i.index0AttributeName):i.hasPositionAttribute===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function P(k){if(o.debug.checkShaderErrors){const Y=u.getProgramInfoLog(R)||"",$=u.getShaderInfoLog(L)||"",lt=u.getShaderInfoLog(O)||"",H=Y.trim(),et=$.trim(),W=lt.trim();let B=!0,dt=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(B=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,L,O);else{const nt=px(u,L,"vertex"),ut=px(u,O,"fragment");Pe("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+H+`
`+nt+`
`+ut)}else H!==""?pe("WebGLProgram: Program Info Log:",H):(et===""||W==="")&&(dt=!1);dt&&(k.diagnostics={runnable:B,programLog:H,vertexShader:{log:et,prefix:U},fragmentShader:{log:W,prefix:S}})}u.deleteShader(L),u.deleteShader(O),M=new Lc(u,R),N=FR(u,R)}let M;this.getUniforms=function(){return M===void 0&&P(this),M};let N;this.getAttributes=function(){return N===void 0&&P(this),N};let tt=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return tt===!1&&(tt=u.getProgramParameter(R,RR)),tt},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=CR++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=L,this.fragmentShader=O,this}let KR=0;class QR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,r){const u=this._getShaderCacheForMaterial(e);return u.has(i)===!1&&(u.add(i),i.usedTimes++),u.has(r)===!1&&(u.add(r),r.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new jR(e),i.set(e,r)),r}}class jR{constructor(e){this.id=KR++,this.code=e,this.usedTimes=0}}function JR(o){return o===as||o===Oc||o===Pc}function $R(o,e,i,r,u,f){const d=new im,h=new QR,g=new Set,m=[],x=new Map,_=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(M){return g.add(M),M===0?"uv":`uv${M}`}function R(M,N,tt,k,Y,$){const lt=k.fog,H=Y.geometry,et=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,B=e.get(M.envMap||et,W),dt=v[M.type];let nt=r.precision;M.precision!==null&&(nt=r.getMaxPrecision(M.precision),nt!==M.precision&&pe("WebGLProgram.getParameters:",M.precision,"not supported, using",nt,"instead."));const ut=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,At=ut!==void 0?ut.length:0;let kt=0;H.morphAttributes.position!==void 0&&(kt=1),H.morphAttributes.normal!==void 0&&(kt=2),H.morphAttributes.color!==void 0&&(kt=3);let ie,w,J,Mt;if(dt){const Zt=ua[dt];ie=Zt.vertexShader,w=Zt.fragmentShader}else{ie=M.vertexShader,w=M.fragmentShader;const Zt=h.getVertexShaderStage(M),Fe=h.getFragmentShaderStage(M);h.update(M,Zt,Fe),J=Zt.id,Mt=Fe.id}const wt=o.getRenderTarget(),Ct=o.state.buffers.depth.getReversed(),Vt=Y.isInstancedMesh===!0,Ut=Y.isBatchedMesh===!0,mt=!!M.map,Nt=!!M.matcap,re=!!B,ue=re&&B.isPMREMTexture===!0,Ye=!!M.aoMap,Re=!!M.lightMap,Te=!!M.bumpMap&&M.wireframe===!1,le=!!M.normalMap,tn=!!M.displacementMap,Ke=!!M.emissiveMap,en=!!M.metalnessMap,pn=!!M.roughnessMap,mn=M.anisotropy>0,q=M.clearcoat>0,An=M.diffuseRoughness>0,gt=M.dispersion>0,xt=M.retroreflectivity>0,ht=M.iridescence>0,Wt=M.sheen>0,bt=M.transmission>0,Dt=mn&&!!M.anisotropyMap,C=q&&!!M.clearcoatMap,y=q&&!!M.clearcoatNormalMap,K=q&&!!M.clearcoatRoughnessMap,Rt=An&&!!M.diffuseRoughnessMap,vt=ht&&!!M.iridescenceMap,Ot=ht&&!!M.iridescenceThicknessMap,Gt=Wt&&!!M.sheenColorMap,pt=Wt&&!!M.sheenRoughnessMap,St=!!M.specularMap,zt=!!M.specularColorMap,z=!!M.specularIntensityMap,yt=bt&&!!M.transmissionMap,_t=bt&&!!M.thicknessMap,Bt=!!M.gradientMap,Pt=!!M.alphaMap,Ht=M.alphaTest>0,ne=!!M.alphaHash,se=!!M.extensions;let Lt=za;M.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(Lt=o.toneMapping);const jt=ue?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ge={shaderID:dt,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:w,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:Mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:nt,batching:Ut,batchingColor:Ut&&Y._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&Y.instanceColor!==null,instancingMorph:Vt&&Y.morphTexture!==null,outputColorSpace:wt===null?o.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:mt,matcap:Nt,envMap:re,envMapMode:re&&B.mapping,envMapPMREM:ue,envMapMaxLod:ue?jt.length-1:null,envMapSize:ue?jt[0].width:null,aoMap:Ye,lightMap:Re,bumpMap:Te,normalMap:le,displacementMap:tn,emissiveMap:Ke,normalMapObjectSpace:le&&M.normalMapType===FE,normalMapTangentSpace:le&&M.normalMapType===Dv,packedNormalMap:le&&M.normalMapType===Dv&&JR(M.normalMap.format),metalnessMap:en,roughnessMap:pn,anisotropy:mn,anisotropyMap:Dt,clearcoat:q,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:K,diffuseRoughness:An,diffuseRoughnessMap:Rt,dispersion:gt,retroreflection:xt,iridescence:ht,iridescenceMap:vt,iridescenceThicknessMap:Ot,sheen:Wt,sheenColorMap:Gt,sheenRoughnessMap:pt,specularMap:St,specularColorMap:zt,specularIntensityMap:z,transmission:bt,transmissionMap:yt,thicknessMap:_t,gradientMap:Bt,opaque:M.transparent===!1&&M.blending===Rl&&M.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Ht,alphaHash:ne,combine:M.combine,mapUv:mt&&T(M.map.channel),aoMapUv:Ye&&T(M.aoMap.channel),lightMapUv:Re&&T(M.lightMap.channel),bumpMapUv:Te&&T(M.bumpMap.channel),normalMapUv:le&&T(M.normalMap.channel),displacementMapUv:tn&&T(M.displacementMap.channel),emissiveMapUv:Ke&&T(M.emissiveMap.channel),metalnessMapUv:en&&T(M.metalnessMap.channel),roughnessMapUv:pn&&T(M.roughnessMap.channel),anisotropyMapUv:Dt&&T(M.anisotropyMap.channel),clearcoatMapUv:C&&T(M.clearcoatMap.channel),clearcoatNormalMapUv:y&&T(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&T(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&T(M.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&T(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&T(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&T(M.sheenColorMap.channel),sheenRoughnessMapUv:pt&&T(M.sheenRoughnessMap.channel),specularMapUv:St&&T(M.specularMap.channel),specularColorMapUv:zt&&T(M.specularColorMap.channel),specularIntensityMapUv:z&&T(M.specularIntensityMap.channel),transmissionMapUv:yt&&T(M.transmissionMap.channel),thicknessMapUv:_t&&T(M.thicknessMap.channel),alphaMapUv:Pt&&T(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(le||mn),vertexNormals:!!H.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!H.attributes.uv&&(mt||Pt),fog:!!lt,useFog:M.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||H.attributes.normal===void 0&&le===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Ct,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:kt,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:$.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&tt.length>0,shadowMapType:o.shadowMap.type,toneMapping:Lt,decodeVideoTexture:mt&&M.map.isVideoTexture===!0&&De.getTransfer(M.map.colorSpace)===qe,decodeVideoTextureEmissive:Ke&&M.emissiveMap.isVideoTexture===!0&&De.getTransfer(M.emissiveMap.colorSpace)===qe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ia,flipSided:M.side===oi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:se&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&M.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ge.vertexUv1s=g.has(1),ge.vertexUv2s=g.has(2),ge.vertexUv3s=g.has(3),g.clear(),ge}function U(M){const N=[];if(M.shaderID?N.push(M.shaderID):(N.push(M.customVertexShaderID),N.push(M.customFragmentShaderID)),M.defines!==void 0)for(const tt in M.defines)N.push(tt),N.push(M.defines[tt]);return M.isRawShaderMaterial===!1&&(S(N,M),E(N,M),N.push(o.outputColorSpace)),N.push(M.customProgramCacheKey),N.join()}function S(M,N){M.push(N.precision),M.push(N.outputColorSpace),M.push(N.envMapMode),M.push(N.envMapPMREM),M.push(N.envMapMaxLod),M.push(N.envMapSize),M.push(N.mapUv),M.push(N.alphaMapUv),M.push(N.lightMapUv),M.push(N.aoMapUv),M.push(N.bumpMapUv),M.push(N.normalMapUv),M.push(N.displacementMapUv),M.push(N.emissiveMapUv),M.push(N.metalnessMapUv),M.push(N.roughnessMapUv),M.push(N.anisotropyMapUv),M.push(N.clearcoatMapUv),M.push(N.clearcoatNormalMapUv),M.push(N.clearcoatRoughnessMapUv),M.push(N.diffuseRoughnessMapUv),M.push(N.iridescenceMapUv),M.push(N.iridescenceThicknessMapUv),M.push(N.sheenColorMapUv),M.push(N.sheenRoughnessMapUv),M.push(N.specularMapUv),M.push(N.specularColorMapUv),M.push(N.specularIntensityMapUv),M.push(N.transmissionMapUv),M.push(N.thicknessMapUv),M.push(N.combine),M.push(N.fogExp2),M.push(N.sizeAttenuation),M.push(N.morphTargetsCount),M.push(N.numSunLights),M.push(N.numDirLights),M.push(N.numPointLights),M.push(N.numSpotLights),M.push(N.numSpotLightMaps),M.push(N.numHemiLights),M.push(N.numRectAreaLights),M.push(N.numSunLightShadows),M.push(N.numDirLightShadows),M.push(N.numPointLightShadows),M.push(N.numSpotLightShadows),M.push(N.numSpotLightShadowsWithMaps),M.push(N.numLightProbes),M.push(N.numLightProbeGrids),M.push(N.shadowMapType),M.push(N.toneMapping),M.push(N.numClippingPlanes),M.push(N.numClipIntersection),M.push(N.depthPacking)}function E(M,N){d.disableAll(),N.instancing&&d.enable(0),N.instancingColor&&d.enable(1),N.instancingMorph&&d.enable(2),N.matcap&&d.enable(3),N.envMap&&d.enable(4),N.normalMapObjectSpace&&d.enable(5),N.normalMapTangentSpace&&d.enable(6),N.clearcoat&&d.enable(7),N.iridescence&&d.enable(8),N.alphaTest&&d.enable(9),N.vertexColors&&d.enable(10),N.vertexAlphas&&d.enable(11),N.vertexUv1s&&d.enable(12),N.vertexUv2s&&d.enable(13),N.vertexUv3s&&d.enable(14),N.vertexTangents&&d.enable(15),N.anisotropy&&d.enable(16),N.alphaHash&&d.enable(17),N.batching&&d.enable(18),N.dispersion&&d.enable(19),N.retroreflection&&d.enable(24),N.diffuseRoughness&&d.enable(25),N.batchingColor&&d.enable(20),N.gradientMap&&d.enable(21),N.packedNormalMap&&d.enable(22),N.vertexNormals&&d.enable(23),M.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reversedDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),N.numLightProbeGrids>0&&d.enable(22),N.hasPositionAttribute&&d.enable(23),M.push(d.mask)}function D(M){const N=v[M.type];let tt;if(N){const k=ua[N];tt=TT.clone(k.uniforms)}else tt=M.uniforms;return tt}function F(M,N){let tt=x.get(N);return tt!==void 0?++tt.usedTimes:(tt=new ZR(o,N,M,u),m.push(tt),x.set(N,tt)),tt}function L(M){if(--M.usedTimes===0){const N=m.indexOf(M);m[N]=m[m.length-1],m.pop(),x.delete(M.cacheKey),M.destroy()}}function O(M){h.remove(M)}function P(){h.dispose()}return{getParameters:R,getProgramCacheKey:U,getUniforms:D,acquireProgram:F,releaseProgram:L,releaseShaderCache:O,programs:m,dispose:P}}function tC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function u(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function eC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function xx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Sx(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function d(v){let T=0;return v.isInstancedMesh&&(T+=2),v.isSkinnedMesh&&(T+=1),T}function h(v,T,R,U,S,E){let D=o[e];return D===void 0?(D={id:v.id,object:v,geometry:T,material:R,materialVariant:d(v),groupOrder:U,renderOrder:v.renderOrder,z:S,group:E},o[e]=D):(D.id=v.id,D.object=v,D.geometry=T,D.material=R,D.materialVariant=d(v),D.groupOrder=U,D.renderOrder=v.renderOrder,D.z=S,D.group=E),e++,D}function g(v,T,R,U,S,E,D){D.reversedDepth===!0&&(S=-S);const F=h(v,T,R,U,S,E);R.transmission>0?r.push(F):R.transparent===!0?u.push(F):i.push(F)}function m(v,T,R,U,S,E){const D=h(v,T,R,U,S,E);R.transmission>0?r.unshift(D):R.transparent===!0?u.unshift(D):i.unshift(D)}function x(v,T){i.length>1&&i.sort(v||eC),r.length>1&&r.sort(T||xx),u.length>1&&u.sort(T||xx)}function _(){for(let v=e,T=o.length;v<T;v++){const R=o[v];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:g,unshift:m,finish:_,sort:x}}function nC(){let o=new WeakMap;function e(r,u){const f=o.get(r);let d;return f===void 0?(d=new Sx,o.set(r,[d])):u>=f.length?(d=new Sx,f.push(d)):d=f[u],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function iC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new ft,color:new Ge};break;case"SpotLight":i={position:new ft,direction:new ft,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ft,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ft,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":i={color:new Ge,position:new ft,halfWidth:new ft,halfHeight:new ft};break}return o[e.id]=i,i}}}function aC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let rC=0;function sC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function oC(o){const e=new iC,i=aC(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new ft);const u=new ft,f=new dn,d=new dn;function h(m){let x=0,_=0,v=0;for(let $=0;$<9;$++)r.probe[$].set(0,0,0);let T=0,R=0,U=0,S=0,E=0,D=0,F=0,L=0,O=0,P=0,M=0,N=0,tt=0,k=0;m.sort(sC);for(let $=0,lt=m.length;$<lt;$++){const H=m[$],et=H.color,W=H.intensity,B=H.distance;let dt=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===as?dt=H.shadow.map.texture:dt=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)x+=et.r*W,_+=et.g*W,v+=et.b*W;else if(H.isLightProbe){for(let nt=0;nt<9;nt++)r.probe[nt].addScaledVector(H.sh.coefficients[nt],W);k++}else if(H.isSunLight){const nt=e.get(H);if(nt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const ut=H.shadow,At=i.get(H);At.shadowIntensity=ut.intensity,At.shadowBias=ut.bias,At.shadowNormalBias=ut.normalBias,At.shadowRadius=ut.radius,At.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),r.sunShadow[R]=At,r.sunShadowMap[R]=dt;const kt=ut.getViewportCount();for(let ie=0;ie<kt;ie++)r.sunShadowMatrix[U+ie]=ut.getMatrix(ie),r.sunShadowCascade[U+ie]=ut._cascadeData[ie];U+=kt,R++}r.sun[T]=nt,T++}else if(H.isDirectionalLight){const nt=e.get(H);if(nt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const ut=H.shadow,At=i.get(H);At.shadowIntensity=ut.intensity,At.shadowBias=ut.bias,At.shadowNormalBias=ut.normalBias,At.shadowRadius=ut.radius,At.shadowMapSize=ut.mapSize,r.directionalShadow[S]=At,r.directionalShadowMap[S]=dt,r.directionalShadowMatrix[S]=H.shadow.matrix,O++}r.directional[S]=nt,S++}else if(H.isSpotLight){const nt=e.get(H);nt.position.setFromMatrixPosition(H.matrixWorld),nt.color.copy(et).multiplyScalar(W),nt.distance=B,nt.coneCos=Math.cos(H.angle),nt.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),nt.decay=H.decay,r.spot[D]=nt;const ut=H.shadow;if(H.map&&(r.spotLightMap[N]=H.map,N++,ut.updateMatrices(H),H.castShadow&&tt++),r.spotLightMatrix[D]=ut.matrix,H.castShadow){const At=i.get(H);At.shadowIntensity=ut.intensity,At.shadowBias=ut.bias,At.shadowNormalBias=ut.normalBias,At.shadowRadius=ut.radius,At.shadowMapSize=ut.mapSize,r.spotShadow[D]=At,r.spotShadowMap[D]=dt,M++}D++}else if(H.isRectAreaLight){const nt=e.get(H);nt.color.copy(et).multiplyScalar(W),nt.halfWidth.set(H.width*.5,0,0),nt.halfHeight.set(0,H.height*.5,0),r.rectArea[F]=nt,F++}else if(H.isPointLight){const nt=e.get(H);if(nt.color.copy(H.color).multiplyScalar(H.intensity),nt.distance=H.distance,nt.decay=H.decay,H.castShadow){const ut=H.shadow,At=i.get(H);At.shadowIntensity=ut.intensity,At.shadowBias=ut.bias,At.shadowNormalBias=ut.normalBias,At.shadowRadius=ut.radius,At.shadowMapSize=ut.mapSize,At.shadowCameraNear=ut.camera.near,At.shadowCameraFar=ut.camera.far,r.pointShadow[E]=At,r.pointShadowMap[E]=dt,r.pointShadowMatrix[E]=H.shadow.matrix,P++}r.point[E]=nt,E++}else if(H.isHemisphereLight){const nt=e.get(H);nt.skyColor.copy(H.color).multiplyScalar(W),nt.groundColor.copy(H.groundColor).multiplyScalar(W),r.hemi[L]=nt,L++}}F>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Kt.LTC_FLOAT_1,r.rectAreaLTC2=Kt.LTC_FLOAT_2):(r.rectAreaLTC1=Kt.LTC_HALF_1,r.rectAreaLTC2=Kt.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=_,r.ambient[2]=v;const Y=r.hash;(Y.sunLength!==T||Y.directionalLength!==S||Y.pointLength!==E||Y.spotLength!==D||Y.rectAreaLength!==F||Y.hemiLength!==L||Y.numSunShadows!==R||Y.numDirectionalShadows!==O||Y.numPointShadows!==P||Y.numSpotShadows!==M||Y.numSpotMaps!==N||Y.numLightProbes!==k)&&(r.sun.length=T,r.directional.length=S,r.spot.length=D,r.rectArea.length=F,r.point.length=E,r.hemi.length=L,r.sunShadow.length=R,r.sunShadowMap.length=R,r.sunShadowMatrix.length=U,r.sunShadowCascade.length=U,r.directionalShadow.length=O,r.directionalShadowMap.length=O,r.directionalShadowMatrix.length=O,r.pointShadow.length=P,r.pointShadowMap.length=P,r.pointShadowMatrix.length=P,r.spotShadow.length=M,r.spotShadowMap.length=M,r.spotLightMatrix.length=M+N-tt,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=tt,r.numLightProbes=k,Y.sunLength=T,Y.directionalLength=S,Y.pointLength=E,Y.spotLength=D,Y.rectAreaLength=F,Y.hemiLength=L,Y.numSunShadows=R,Y.numDirectionalShadows=O,Y.numPointShadows=P,Y.numSpotShadows=M,Y.numSpotMaps=N,Y.numLightProbes=k,r.version=rC++)}function g(m,x){let _=0,v=0,T=0,R=0,U=0,S=0;const E=x.matrixWorldInverse;for(let D=0,F=m.length;D<F;D++){const L=m[D];if(L.isSunLight){const O=r.sun[_];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(E),_++}else if(L.isDirectionalLight){const O=r.directional[v];O.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(u),O.direction.transformDirection(E),v++}else if(L.isSpotLight){const O=r.spot[R];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(E),O.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(u),O.direction.transformDirection(E),R++}else if(L.isRectAreaLight){const O=r.rectArea[U];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(E),d.identity(),f.copy(L.matrixWorld),f.premultiply(E),d.extractRotation(f),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),O.halfWidth.applyMatrix4(d),O.halfHeight.applyMatrix4(d),U++}else if(L.isPointLight){const O=r.point[T];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(E),T++}else if(L.isHemisphereLight){const O=r.hemi[S];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(E),S++}}}return{setup:h,setupView:g,state:r}}function yx(o){const e=new oC(o),i=[],r=[],u=[];function f(_){x.camera=_,i.length=0,r.length=0,u.length=0}function d(_){_.isLightProbeGrid?u.push(_):i.push(_)}function h(_){r.push(_)}function g(){e.setup(i),u.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function m(_){e.setupView(i,_)}const x={lightsArray:i,shadowsArray:r,lightProbeGridArray:u,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:x,setupLights:g,setupLightsView:m,pushLight:d,pushShadow:h}}function lC(o){let e=new WeakMap;function i(u,f=0){const d=e.get(u);let h;return d===void 0?(h=new yx(o),e.set(u,[h])):f>=d.length?(h=new yx(o),d.push(h)):h=d[f],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const uC=`void main() {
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
}`,fC=[new ft(1,0,0),new ft(-1,0,0),new ft(0,1,0),new ft(0,-1,0),new ft(0,0,1),new ft(0,0,-1)],dC=[new ft(0,-1,0),new ft(0,-1,0),new ft(0,0,1),new ft(0,0,-1),new ft(0,-1,0),new ft(0,-1,0)],Mx=new dn,El=new ft,jh=new ft;function hC(o,e,i){let r=new Hc;const u=new Ie,f=new Ie,d=new fn,h=new CT,g=new wT,m={},x=i.maxTextureSize,_={[is]:oi,[oi]:is,[Ia]:Ia},v=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:uC,fragmentShader:cC}),T=v.clone();T.defines.HORIZONTAL_PASS=1;const R=new ls;R.setAttribute("position",new ns(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const U=new Cr(R,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let E=this.type;this.render=function(P,M,N){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||P.length===0)return;this.type===pE&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rc);const tt=o.getRenderTarget(),k=o.getActiveCubeFace(),Y=o.getActiveMipmapLevel(),$=o.state;$.setBlending(po),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const lt=E!==this.type;lt&&M.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(et=>et.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,et=P.length;H<et;H++){const W=P[H],B=W.shadow;if(B===void 0){pe("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;u.copy(B.mapSize);const dt=B.getFrameExtents();u.multiply(dt),f.copy(B.mapSize),(u.x>x||u.y>x)&&(u.x>x&&(f.x=Math.floor(x/dt.x),u.x=f.x*dt.x,B.mapSize.x=f.x),u.y>x&&(f.y=Math.floor(x/dt.y),u.y=f.y*dt.y,B.mapSize.y=f.y));const nt=o.state.buffers.depth.getReversed();if(B.camera._reversedDepth=nt,B.map===null||lt===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Tl){if(W.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ha(u.x,u.y,{format:as,type:ma,minFilter:ri,magFilter:ri,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new vo(u.x,u.y,fa),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=Rr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Hn,B.map.depthTexture.magFilter=Hn}else W.isPointLight?(B.map=new sm(u.x),B.map.depthTexture=new eS(u.x,pa)):(B.map=new ha(u.x,u.y),B.map.depthTexture=new vo(u.x,u.y,pa)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=Rr,this.type===Rc?(B.map.depthTexture.compareFunction=nt?Wx:Xx,B.map.depthTexture.minFilter=ri,B.map.depthTexture.magFilter=ri):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Hn,B.map.depthTexture.magFilter=Hn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==u.x||B.map.height!==u.y)&&B.map.setSize(u.x,u.y);const ut=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,N);const At=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:N.layers;for(let kt=0;kt<ut;kt++){const ie=B.getCamera(kt);if(W.isPointLight){const w=B.camera,J=B.matrix,Mt=W.distance||w.far;Mt!==w.far&&(w.far=Mt,w.updateProjectionMatrix()),El.setFromMatrixPosition(W.matrixWorld),w.position.copy(El),jh.copy(w.position),jh.add(fC[kt]),w.up.copy(dC[kt]),w.lookAt(jh),w.updateMatrixWorld(),J.makeTranslation(-El.x,-El.y,-El.z),Mx.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Mx,w.coordinateSystem,w.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)o.setRenderTarget(B.map,kt),o.clear();else{kt===0&&(o.setRenderTarget(B.map),o.clear());const w=B.getViewport(kt);d.set(f.x*w.x,f.y*w.y,f.x*w.z,f.y*w.w),$.viewport(d)}r=B.getFrustum(kt),L(M,N,ie,W,At,this.type)}B.isPointLightShadow!==!0&&this.type===Tl&&D(B,N),B.needsUpdate=!1}E=this.type,S.needsUpdate=!1,o.setRenderTarget(tt,k,Y)};function D(P,M){const N=e.update(U);v.defines.VSM_SAMPLES!==P.blurSamples&&(v.defines.VSM_SAMPLES=P.blurSamples,T.defines.VSM_SAMPLES=P.blurSamples,v.needsUpdate=!0,T.needsUpdate=!0),P.mapPass===null?P.mapPass=new ha(u.x,u.y,{format:as,type:ma}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),v.uniforms.shadow_pass.value=P.map.depthTexture,v.uniforms.resolution.value.set(P.map.width,P.map.height),v.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(M,null,N,v,U,null),T.uniforms.shadow_pass.value=P.mapPass.texture,T.uniforms.resolution.value.set(P.map.width,P.map.height),T.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(M,null,N,T,U,null)}function F(P,M,N,tt){let k=null;const Y=N.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(Y!==void 0)k=Y;else if(k=N.isPointLight===!0?g:h,o.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const $=k.uuid,lt=M.uuid;let H=m[$];H===void 0&&(H={},m[$]=H);let et=H[lt];et===void 0&&(et=k.clone(),H[lt]=et,M.addEventListener("dispose",O)),k=et}if(k.visible=M.visible,k.wireframe=M.wireframe,tt===Tl?k.side=M.shadowSide!==null?M.shadowSide:M.side:k.side=M.shadowSide!==null?M.shadowSide:_[M.side],k.alphaMap=M.alphaMap,k.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,k.map=M.map,k.clipShadows=M.clipShadows,k.clippingPlanes=M.clippingPlanes,k.clipIntersection=M.clipIntersection,k.displacementMap=M.displacementMap,k.displacementScale=M.displacementScale,k.displacementBias=M.displacementBias,k.wireframeLinewidth=M.wireframeLinewidth,k.linewidth=M.linewidth,N.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const $=o.properties.get(k);$.light=N}return k}function L(P,M,N,tt,k,Y){if(P.visible===!1)return;if(P.layers.test(k)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&Y===Tl)&&(!P.frustumCulled||P.intersectsFrustum(r))){P.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,P.matrixWorld);const H=e.update(P),et=P.material;if(Array.isArray(et)){const W=H.groups;for(let B=0,dt=W.length;B<dt;B++){const nt=W[B],ut=et[nt.materialIndex];if(ut&&ut.visible){const At=F(P,ut,tt,Y);P.onBeforeShadow(o,P,M,N,H,At,nt),o.renderBufferDirect(N,null,H,At,P,nt),P.onAfterShadow(o,P,M,N,H,At,nt)}}}else if(et.visible){const W=F(P,et,tt,Y);P.onBeforeShadow(o,P,M,N,H,W,null),o.renderBufferDirect(N,null,H,W,P,null),P.onAfterShadow(o,P,M,N,H,W,null)}}const lt=P.children;for(let H=0,et=lt.length;H<et;H++)L(lt[H],M,N,tt,k,Y)}function O(P){P.target.removeEventListener("dispose",O);for(const N in m){const tt=m[N],k=P.target.uuid;k in tt&&(tt[k].dispose(),delete tt[k])}}}function pC(o,e){function i(){let z=!1;const yt=new fn;let _t=null;const Bt=new fn(0,0,0,0);return{setMask:function(Pt){_t!==Pt&&!z&&(o.colorMask(Pt,Pt,Pt,Pt),_t=Pt)},setLocked:function(Pt){z=Pt},setClear:function(Pt,Ht,ne,se,Lt){Lt===!0&&(Pt*=se,Ht*=se,ne*=se),yt.set(Pt,Ht,ne,se),Bt.equals(yt)===!1&&(o.clearColor(Pt,Ht,ne,se),Bt.copy(yt))},reset:function(){z=!1,_t=null,Bt.set(-1,0,0,0)}}}function r(){let z=!1,yt=!1,_t=null,Bt=null,Pt=null;return{setReversed:function(Ht){if(yt!==Ht){const ne=e.get("EXT_clip_control");Ht?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),yt=Ht;const se=Pt;Pt=null,this.setClear(se)}},getReversed:function(){return yt},setTest:function(Ht){Ht?Ct(o.DEPTH_TEST):Vt(o.DEPTH_TEST)},setMask:function(Ht){_t!==Ht&&!z&&(o.depthMask(Ht),_t=Ht)},setFunc:function(Ht){if(yt&&(Ht=ZE[Ht]),Bt!==Ht){switch(Ht){case ep:o.depthFunc(o.NEVER);break;case np:o.depthFunc(o.ALWAYS);break;case ip:o.depthFunc(o.LESS);break;case Cl:o.depthFunc(o.LEQUAL);break;case ap:o.depthFunc(o.EQUAL);break;case rp:o.depthFunc(o.GEQUAL);break;case sp:o.depthFunc(o.GREATER);break;case op:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Bt=Ht}},setLocked:function(Ht){z=Ht},setClear:function(Ht){Pt!==Ht&&(Pt=Ht,yt&&(Ht=1-Ht),o.clearDepth(Ht))},reset:function(){z=!1,_t=null,Bt=null,Pt=null,yt=!1}}}function u(){let z=!1,yt=null,_t=null,Bt=null,Pt=null,Ht=null,ne=null,se=null,Lt=null;return{setTest:function(jt){z||(jt?Ct(o.STENCIL_TEST):Vt(o.STENCIL_TEST))},setMask:function(jt){yt!==jt&&!z&&(o.stencilMask(jt),yt=jt)},setFunc:function(jt,ge,Zt){(_t!==jt||Bt!==ge||Pt!==Zt)&&(o.stencilFunc(jt,ge,Zt),_t=jt,Bt=ge,Pt=Zt)},setOp:function(jt,ge,Zt){(Ht!==jt||ne!==ge||se!==Zt)&&(o.stencilOp(jt,ge,Zt),Ht=jt,ne=ge,se=Zt)},setLocked:function(jt){z=jt},setClear:function(jt){Lt!==jt&&(o.clearStencil(jt),Lt=jt)},reset:function(){z=!1,yt=null,_t=null,Bt=null,Pt=null,Ht=null,ne=null,se=null,Lt=null}}}const f=new i,d=new r,h=new u;let g={};const m=new WeakMap;let x={},_={},v={},T=new WeakMap,R=[],U=null,S=!1,E=null,D=null,F=null,L=null,O=null,P=null,M=null,N=new Ge(0,0,0),tt=0,k=!1,Y=null,$=null,lt=null,H=null,et=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,dt=0;const nt=o.getParameter(o.VERSION);nt.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),B=dt>=1):nt.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),B=dt>=2);let ut=null,At={};const kt=o.getParameter(o.SCISSOR_BOX),ie=o.getParameter(o.VIEWPORT),w=new fn().fromArray(kt),J=new fn().fromArray(ie);function Mt(z,yt,_t,Bt){const Pt=new Uint8Array(4),Ht=o.createTexture();o.bindTexture(z,Ht),o.texParameteri(z,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(z,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ne=0;ne<_t;ne++)z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY?o.texImage3D(yt,0,o.RGBA,1,1,Bt,0,o.RGBA,o.UNSIGNED_BYTE,Pt):o.texImage2D(yt+ne,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Pt);return Ht}const wt={};wt[o.TEXTURE_2D]=Mt(o.TEXTURE_2D,o.TEXTURE_2D,1),wt[o.TEXTURE_CUBE_MAP]=Mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[o.TEXTURE_2D_ARRAY]=Mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),wt[o.TEXTURE_3D]=Mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Ct(o.DEPTH_TEST),d.setFunc(Cl),Te(!1),le(Rv),Ct(o.CULL_FACE),Ye(po);function Ct(z){x[z]!==!0&&(o.enable(z),x[z]=!0)}function Vt(z){x[z]!==!1&&(o.disable(z),x[z]=!1)}function Ut(z,yt){return v[z]!==yt?(o.bindFramebuffer(z,yt),v[z]=yt,z===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=yt),z===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=yt),!0):!1}function mt(z,yt){let _t=R,Bt=!1;if(z){_t=T.get(yt),_t===void 0&&(_t=[],T.set(yt,_t));const Pt=z.textures;if(_t.length!==Pt.length||_t[0]!==o.COLOR_ATTACHMENT0){for(let Ht=0,ne=Pt.length;Ht<ne;Ht++)_t[Ht]=o.COLOR_ATTACHMENT0+Ht;_t.length=Pt.length,Bt=!0}}else _t[0]!==o.BACK&&(_t[0]=o.BACK,Bt=!0);Bt&&o.drawBuffers(_t)}function Nt(z){return U!==z?(o.useProgram(z),U=z,!0):!1}const re={[ho]:o.FUNC_ADD,[gE]:o.FUNC_SUBTRACT,[_E]:o.FUNC_REVERSE_SUBTRACT};re[vE]=o.MIN,re[xE]=o.MAX;const ue={[SE]:o.ZERO,[yE]:o.ONE,[ME]:o.SRC_COLOR,[Ax]:o.SRC_ALPHA,[CE]:o.SRC_ALPHA_SATURATE,[AE]:o.DST_COLOR,[TE]:o.DST_ALPHA,[EE]:o.ONE_MINUS_SRC_COLOR,[Rx]:o.ONE_MINUS_SRC_ALPHA,[RE]:o.ONE_MINUS_DST_COLOR,[bE]:o.ONE_MINUS_DST_ALPHA,[wE]:o.CONSTANT_COLOR,[NE]:o.ONE_MINUS_CONSTANT_COLOR,[DE]:o.CONSTANT_ALPHA,[UE]:o.ONE_MINUS_CONSTANT_ALPHA};function Ye(z,yt,_t,Bt,Pt,Ht,ne,se,Lt,jt){if(z===po){S===!0&&(Vt(o.BLEND),S=!1);return}if(S===!1&&(Ct(o.BLEND),S=!0),z!==mE){if(z!==E||jt!==k){if((D!==ho||O!==ho)&&(o.blendEquation(o.FUNC_ADD),D=ho,O=ho),jt)switch(z){case Rl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cv:o.blendFunc(o.ONE,o.ONE);break;case wv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Nv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Pe("WebGLState: Invalid blending: ",z);break}else switch(z){case Rl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case wv:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nv:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",z);break}F=null,L=null,P=null,M=null,N.set(0,0,0),tt=0,E=z,k=jt}return}Pt=Pt||yt,Ht=Ht||_t,ne=ne||Bt,(yt!==D||Pt!==O)&&(o.blendEquationSeparate(re[yt],re[Pt]),D=yt,O=Pt),(_t!==F||Bt!==L||Ht!==P||ne!==M)&&(o.blendFuncSeparate(ue[_t],ue[Bt],ue[Ht],ue[ne]),F=_t,L=Bt,P=Ht,M=ne),(se.equals(N)===!1||Lt!==tt)&&(o.blendColor(se.r,se.g,se.b,Lt),N.copy(se),tt=Lt),E=z,k=!1}function Re(z,yt){z.side===Ia?Vt(o.CULL_FACE):Ct(o.CULL_FACE);let _t=z.side===oi;yt&&(_t=!_t),Te(_t),z.blending===Rl&&z.transparent===!1?Ye(po):Ye(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),d.setFunc(z.depthFunc),d.setTest(z.depthTest),d.setMask(z.depthWrite),f.setMask(z.colorWrite);const Bt=z.stencilWrite;h.setTest(Bt),Bt&&(h.setMask(z.stencilWriteMask),h.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),h.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ke(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Ct(o.SAMPLE_ALPHA_TO_COVERAGE):Vt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Te(z){Y!==z&&(z?o.frontFace(o.CW):o.frontFace(o.CCW),Y=z)}function le(z){z!==dE?(Ct(o.CULL_FACE),z!==$&&(z===Rv?o.cullFace(o.BACK):z===hE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Vt(o.CULL_FACE),$=z}function tn(z){z!==lt&&(B&&o.lineWidth(z),lt=z)}function Ke(z,yt,_t){z?(Ct(o.POLYGON_OFFSET_FILL),(H!==yt||et!==_t)&&(H=yt,et=_t,d.getReversed()&&(yt=-yt,_t=-_t),o.polygonOffset(yt,_t))):Vt(o.POLYGON_OFFSET_FILL)}function en(z){z?Ct(o.SCISSOR_TEST):Vt(o.SCISSOR_TEST)}function pn(z){z===void 0&&(z=o.TEXTURE0+W-1),ut!==z&&(o.activeTexture(z),ut=z)}function mn(z,yt,_t){_t===void 0&&(ut===null?_t=o.TEXTURE0+W-1:_t=ut);let Bt=At[_t];Bt===void 0&&(Bt={type:void 0,texture:void 0},At[_t]=Bt),(Bt.type!==z||Bt.texture!==yt)&&(ut!==_t&&(o.activeTexture(_t),ut=_t),o.bindTexture(z,yt||wt[z]),Bt.type=z,Bt.texture=yt)}function q(){const z=At[ut];z!==void 0&&z.type!==void 0&&(o.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function An(){try{o.compressedTexImage2D(...arguments)}catch(z){Pe("WebGLState:",z)}}function gt(){try{o.compressedTexImage3D(...arguments)}catch(z){Pe("WebGLState:",z)}}function xt(){try{o.texSubImage2D(...arguments)}catch(z){Pe("WebGLState:",z)}}function ht(){try{o.texSubImage3D(...arguments)}catch(z){Pe("WebGLState:",z)}}function Wt(){try{o.compressedTexSubImage2D(...arguments)}catch(z){Pe("WebGLState:",z)}}function bt(){try{o.compressedTexSubImage3D(...arguments)}catch(z){Pe("WebGLState:",z)}}function Dt(){try{o.texStorage2D(...arguments)}catch(z){Pe("WebGLState:",z)}}function C(){try{o.texStorage3D(...arguments)}catch(z){Pe("WebGLState:",z)}}function y(){try{o.texImage2D(...arguments)}catch(z){Pe("WebGLState:",z)}}function K(){try{o.texImage3D(...arguments)}catch(z){Pe("WebGLState:",z)}}function Rt(z){return _[z]!==void 0?_[z]:o.getParameter(z)}function vt(z,yt){_[z]!==yt&&(o.pixelStorei(z,yt),_[z]=yt)}function Ot(z){w.equals(z)===!1&&(o.scissor(z.x,z.y,z.z,z.w),w.copy(z))}function Gt(z){J.equals(z)===!1&&(o.viewport(z.x,z.y,z.z,z.w),J.copy(z))}function pt(z,yt){let _t=m.get(yt);_t===void 0&&(_t=new WeakMap,m.set(yt,_t));let Bt=_t.get(z);Bt===void 0&&(Bt=o.getUniformBlockIndex(yt,z.name),o.uniformBlockBinding(yt,Bt,Bt),_t.set(z,Bt))}function St(z,yt,_t){const Pt=m.get(yt).get(z);g[Pt]!==_t&&(o.bindBufferBase(o.UNIFORM_BUFFER,Pt,_t),g[Pt]=_t)}function zt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),x={},_={},ut=null,At={},v={},g={},T=new WeakMap,R=[],U=null,S=!1,E=null,D=null,F=null,L=null,O=null,P=null,M=null,N=new Ge(0,0,0),tt=0,k=!1,Y=null,$=null,lt=null,H=null,et=null,w.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:Ct,disable:Vt,bindFramebuffer:Ut,drawBuffers:mt,useProgram:Nt,setBlending:Ye,setMaterial:Re,setFlipSided:Te,setCullFace:le,setLineWidth:tn,setPolygonOffset:Ke,setScissorTest:en,activeTexture:pn,bindTexture:mn,unbindTexture:q,compressedTexImage2D:An,compressedTexImage3D:gt,texImage2D:y,texImage3D:K,pixelStorei:vt,getParameter:Rt,updateUBOMapping:pt,uniformBlockBinding:St,texStorage2D:Dt,texStorage3D:C,texSubImage2D:xt,texSubImage3D:ht,compressedTexSubImage2D:Wt,compressedTexSubImage3D:bt,scissor:Ot,viewport:Gt,reset:zt}}function mC(o,e,i,r,u,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ie,x=new WeakMap,_=new Set;let v;const T=new WeakMap,R=new Set,U=new FinalizationRegistry(C=>R.delete(C));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(C,y){return S?new OffscreenCanvas(C,y):Bc("canvas")}function D(C,y,K){let Rt=1;const vt=Dt(C);if((vt.width>K||vt.height>K)&&(Rt=K/Math.max(vt.width,vt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Ot=Math.floor(Rt*vt.width),Gt=Math.floor(Rt*vt.height);v===void 0&&(v=E(Ot,Gt));const pt=y?E(Ot,Gt):v;return pt.width=Ot,pt.height=Gt,pt.getContext("2d").drawImage(C,0,0,Ot,Gt),pe("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Ot+"x"+Gt+")."),pt}else return"data"in C&&pe("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),C;return C}function F(C){return C.generateMipmaps}function L(C){o.generateMipmap(C)}function O(C){return C.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?o.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(C,y,K,Rt,vt,Ot=!1){if(C!==null){if(o[C]!==void 0)return o[C];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Gt;Rt&&(Gt=e.get("EXT_texture_norm16"),Gt||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=y;if(y===o.RED&&(K===o.FLOAT&&(pt=o.R32F),K===o.HALF_FLOAT&&(pt=o.R16F),K===o.UNSIGNED_BYTE&&(pt=o.R8),K===o.UNSIGNED_SHORT&&Gt&&(pt=Gt.R16_EXT),K===o.SHORT&&Gt&&(pt=Gt.R16_SNORM_EXT)),y===o.RED_INTEGER&&(K===o.UNSIGNED_BYTE&&(pt=o.R8UI),K===o.UNSIGNED_SHORT&&(pt=o.R16UI),K===o.UNSIGNED_INT&&(pt=o.R32UI),K===o.BYTE&&(pt=o.R8I),K===o.SHORT&&(pt=o.R16I),K===o.INT&&(pt=o.R32I)),y===o.RG&&(K===o.FLOAT&&(pt=o.RG32F),K===o.HALF_FLOAT&&(pt=o.RG16F),K===o.UNSIGNED_BYTE&&(pt=o.RG8),K===o.UNSIGNED_SHORT&&Gt&&(pt=Gt.RG16_EXT),K===o.SHORT&&Gt&&(pt=Gt.RG16_SNORM_EXT)),y===o.RG_INTEGER&&(K===o.UNSIGNED_BYTE&&(pt=o.RG8UI),K===o.UNSIGNED_SHORT&&(pt=o.RG16UI),K===o.UNSIGNED_INT&&(pt=o.RG32UI),K===o.BYTE&&(pt=o.RG8I),K===o.SHORT&&(pt=o.RG16I),K===o.INT&&(pt=o.RG32I)),y===o.RGB_INTEGER&&(K===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),K===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),K===o.UNSIGNED_INT&&(pt=o.RGB32UI),K===o.BYTE&&(pt=o.RGB8I),K===o.SHORT&&(pt=o.RGB16I),K===o.INT&&(pt=o.RGB32I)),y===o.RGBA_INTEGER&&(K===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),K===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),K===o.UNSIGNED_INT&&(pt=o.RGBA32UI),K===o.BYTE&&(pt=o.RGBA8I),K===o.SHORT&&(pt=o.RGBA16I),K===o.INT&&(pt=o.RGBA32I)),y===o.RGB&&(K===o.UNSIGNED_SHORT&&Gt&&(pt=Gt.RGB16_EXT),K===o.SHORT&&Gt&&(pt=Gt.RGB16_SNORM_EXT),K===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),K===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),y===o.RGBA){const St=Ot?Fc:De.getTransfer(vt);K===o.FLOAT&&(pt=o.RGBA32F),K===o.HALF_FLOAT&&(pt=o.RGBA16F),K===o.UNSIGNED_BYTE&&(pt=St===qe?o.SRGB8_ALPHA8:o.RGBA8),K===o.UNSIGNED_SHORT&&Gt&&(pt=Gt.RGBA16_EXT),K===o.SHORT&&Gt&&(pt=Gt.RGBA16_SNORM_EXT),K===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),K===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function M(C,y){let K;return C?y===null||y===pa||y===_o?K=o.DEPTH24_STENCIL8:y===fa?K=o.DEPTH32F_STENCIL8:y===Nl&&(K=o.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===pa||y===_o?K=o.DEPTH_COMPONENT24:y===fa?K=o.DEPTH_COMPONENT32F:y===Nl&&(K=o.DEPTH_COMPONENT16),K}function N(C,y){return F(C)===!0||C.isFramebufferTexture&&C.minFilter!==Hn&&C.minFilter!==ri?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function tt(C){const y=new WeakRef(C);r.get(C).__ref=y,R.add(y),U.register(C,y,y)}function k(C){const y=r.get(C).__ref;y!==void 0&&(R.delete(y),U.unregister(y))}function Y(C){lt(C.target)}function $(C){H(C.target)}function lt(C){C.removeEventListener("dispose",Y),k(C),W(C),C.isVideoTexture&&x.delete(C),C.isHTMLTexture&&_.delete(C)}function H(C){C.removeEventListener("dispose",$),k(C),dt(C)}function et(){for(const C of R){const y=C.deref();y!==void 0&&(y.isRenderTarget===!0?H(y):lt(y))}R.clear(),_.clear()}function W(C){const y=r.get(C);if(y.__webglInit===void 0)return;const K=C.source,Rt=T.get(K);if(Rt){const vt=Rt[y.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&B(C),Object.keys(Rt).length===0&&T.delete(K)}r.remove(C)}function B(C){const y=r.get(C);o.deleteTexture(y.__webglTexture);const K=C.source,Rt=T.get(K);delete Rt[y.__cacheKey],d.memory.textures--}function dt(C){const y=r.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();const K=C.depthTexture;if(K&&K.renderTarget===C&&lt(K),C.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(y.__webglFramebuffer[vt]))for(let Ot=0;Ot<y.__webglFramebuffer[vt].length;Ot++)o.deleteFramebuffer(y.__webglFramebuffer[vt][Ot]);else o.deleteFramebuffer(y.__webglFramebuffer[vt]);y.__webglDepthbuffer&&o.deleteRenderbuffer(y.__webglDepthbuffer[vt])}else{if(Array.isArray(y.__webglFramebuffer))for(let vt=0;vt<y.__webglFramebuffer.length;vt++)o.deleteFramebuffer(y.__webglFramebuffer[vt]);else o.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&o.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&o.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let vt=0;vt<y.__webglColorRenderbuffer.length;vt++)y.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(y.__webglColorRenderbuffer[vt]);y.__webglDepthRenderbuffer&&o.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const Rt=C.textures;for(let vt=0,Ot=Rt.length;vt<Ot;vt++){const Gt=r.get(Rt[vt]);Gt.__webglTexture&&(o.deleteTexture(Gt.__webglTexture),d.memory.textures--),r.remove(Rt[vt])}r.remove(C)}let nt=0;function ut(){nt=0}function At(){return nt}function kt(C){nt=C}function ie(){const C=nt;return C>=u.maxTextures&&pe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+u.maxTextures),nt+=1,C}function w(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function J(C,y){const K=r.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&K.__version!==C.version){const Rt=C.image;if(Rt===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(K,C,y);return}}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,K.__webglTexture,o.TEXTURE0+y)}function Mt(C,y){const K=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){Re(K,C,y);return}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,K.__webglTexture,o.TEXTURE0+y)}function wt(C,y){const K=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){Re(K,C,y);return}i.bindTexture(o.TEXTURE_3D,K.__webglTexture,o.TEXTURE0+y)}function Ct(C,y){const K=r.get(C);if(C.version>0&&K.__version!==C.version){Te(K,C,y);return}i.bindTexture(o.TEXTURE_CUBE_MAP,K.__webglTexture,o.TEXTURE0+y)}const Vt={[lp]:o.REPEAT,[Fa]:o.CLAMP_TO_EDGE,[up]:o.MIRRORED_REPEAT},Ut={[Hn]:o.NEAREST,[PE]:o.NEAREST_MIPMAP_NEAREST,[nc]:o.NEAREST_MIPMAP_LINEAR,[ri]:o.LINEAR,[Ah]:o.LINEAR_MIPMAP_NEAREST,[br]:o.LINEAR_MIPMAP_LINEAR},mt={[BE]:o.NEVER,[qx]:o.ALWAYS,[HE]:o.LESS,[Xx]:o.LEQUAL,[GE]:o.EQUAL,[Wx]:o.GEQUAL,[VE]:o.GREATER,[kE]:o.NOTEQUAL};function Nt(C,y){if(y.type===fa&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===ri||y.magFilter===Ah||y.magFilter===nc||y.magFilter===br||y.minFilter===ri||y.minFilter===Ah||y.minFilter===nc||y.minFilter===br)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(C,o.TEXTURE_WRAP_S,Vt[y.wrapS]),o.texParameteri(C,o.TEXTURE_WRAP_T,Vt[y.wrapT]),(C===o.TEXTURE_3D||C===o.TEXTURE_2D_ARRAY)&&o.texParameteri(C,o.TEXTURE_WRAP_R,Vt[y.wrapR]),o.texParameteri(C,o.TEXTURE_MAG_FILTER,Ut[y.magFilter]),o.texParameteri(C,o.TEXTURE_MIN_FILTER,Ut[y.minFilter]),y.compareFunction&&(o.texParameteri(C,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(C,o.TEXTURE_COMPARE_FUNC,mt[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Hn||y.minFilter!==nc&&y.minFilter!==br||y.type===fa&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||r.get(y).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");o.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,u.getMaxAnisotropy())),r.get(y).__currentAnisotropy=y.anisotropy}}}function re(C,y){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",Y),tt(y));const Rt=y.source;let vt=T.get(Rt);vt===void 0&&(vt={},T.set(Rt,vt));const Ot=w(y);if(Ot!==C.__cacheKey){vt[Ot]===void 0&&(vt[Ot]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,K=!0),vt[Ot].usedTimes++;const Gt=vt[C.__cacheKey];Gt!==void 0&&(vt[C.__cacheKey].usedTimes--,Gt.usedTimes===0&&B(y)),C.__cacheKey=Ot,C.__webglTexture=vt[Ot].texture}return K}function ue(C,y,K){return Math.floor(Math.floor(C/K)/y)}function Ye(C,y,K,Rt){const Ot=C.updateRanges;if(Ot.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,y.width,y.height,K,Rt,y.data);else{Ot.sort((z,yt)=>z.start-yt.start);let Gt=0;for(let z=1;z<Ot.length;z++){const yt=Ot[Gt],_t=Ot[z],Bt=yt.start+yt.count,Pt=ue(_t.start,y.width,4),Ht=ue(yt.start,y.width,4);_t.start<=Bt+1&&Pt===Ht&&ue(_t.start+_t.count-1,y.width,4)===Pt?yt.count=Math.max(yt.count,_t.start+_t.count-yt.start):(++Gt,Ot[Gt]=_t)}Ot.length=Gt+1;const pt=i.getParameter(o.UNPACK_ROW_LENGTH),St=i.getParameter(o.UNPACK_SKIP_PIXELS),zt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,y.width);for(let z=0,yt=Ot.length;z<yt;z++){const _t=Ot[z],Bt=Math.floor(_t.start/4),Pt=Math.ceil(_t.count/4),Ht=Bt%y.width,ne=Math.floor(Bt/y.width),se=Pt,Lt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(o.UNPACK_SKIP_ROWS,ne),i.texSubImage2D(o.TEXTURE_2D,0,Ht,ne,se,Lt,K,Rt,y.data)}C.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,pt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,St),i.pixelStorei(o.UNPACK_SKIP_ROWS,zt)}}function Re(C,y,K){let Rt=o.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Rt=o.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Rt=o.TEXTURE_3D);const vt=re(C,y),Ot=y.source;i.bindTexture(Rt,C.__webglTexture,o.TEXTURE0+K);const Gt=r.get(Ot);if(Ot.version!==Gt.__version||vt===!0){if(i.activeTexture(o.TEXTURE0+K),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const Lt=De.getPrimaries(De.workingColorSpace),jt=y.colorSpace===Tr?null:De.getPrimaries(y.colorSpace),ge=y.colorSpace===Tr||Lt===jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}i.pixelStorei(o.UNPACK_ALIGNMENT,y.unpackAlignment);let St=D(y.image,!1,u.maxTextureSize);St=bt(y,St);const zt=f.convert(y.format,y.colorSpace),z=f.convert(y.type);let yt=P(y.internalFormat,zt,z,y.normalized,y.colorSpace,y.isVideoTexture);Nt(Rt,y);let _t;const Bt=y.mipmaps,Pt=y.isVideoTexture!==!0,Ht=Gt.__version===void 0||vt===!0,ne=Ot.dataReady,se=N(y,St);if(y.isDepthTexture)yt=M(y.format===Ar,y.type),Ht&&(Pt?i.texStorage2D(o.TEXTURE_2D,1,yt,St.width,St.height):i.texImage2D(o.TEXTURE_2D,0,yt,St.width,St.height,0,zt,z,null));else if(y.isDataTexture)if(Bt.length>0){Pt&&Ht&&i.texStorage2D(o.TEXTURE_2D,se,yt,Bt[0].width,Bt[0].height);for(let Lt=0,jt=Bt.length;Lt<jt;Lt++)_t=Bt[Lt],Pt?ne&&i.texSubImage2D(o.TEXTURE_2D,Lt,0,0,_t.width,_t.height,zt,z,_t.data):i.texImage2D(o.TEXTURE_2D,Lt,yt,_t.width,_t.height,0,zt,z,_t.data);y.generateMipmaps=!1}else Pt?(Ht&&i.texStorage2D(o.TEXTURE_2D,se,yt,St.width,St.height),ne&&Ye(y,St,zt,z)):i.texImage2D(o.TEXTURE_2D,0,yt,St.width,St.height,0,zt,z,St.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Pt&&Ht&&i.texStorage3D(o.TEXTURE_2D_ARRAY,se,yt,Bt[0].width,Bt[0].height,St.depth);for(let Lt=0,jt=Bt.length;Lt<jt;Lt++)if(_t=Bt[Lt],y.format!==da)if(zt!==null)if(Pt){if(ne)if(y.layerUpdates.size>0){const ge=ex(_t.width,_t.height,y.format,y.type);for(const Zt of y.layerUpdates){const Fe=_t.data.subarray(Zt*ge/_t.data.BYTES_PER_ELEMENT,(Zt+1)*ge/_t.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Lt,0,0,Zt,_t.width,_t.height,1,zt,Fe)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Lt,0,0,0,_t.width,_t.height,St.depth,zt,_t.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Lt,yt,_t.width,_t.height,St.depth,0,_t.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?ne&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Lt,0,0,0,_t.width,_t.height,St.depth,zt,z,_t.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Lt,yt,_t.width,_t.height,St.depth,0,zt,z,_t.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Pt&&Ht&&i.texStorage2D(o.TEXTURE_2D,se,yt,Bt[0].width,Bt[0].height);for(let Lt=0,jt=Bt.length;Lt<jt;Lt++)_t=Bt[Lt],y.format!==da?zt!==null?Pt?ne&&i.compressedTexSubImage2D(o.TEXTURE_2D,Lt,0,0,_t.width,_t.height,zt,_t.data):i.compressedTexImage2D(o.TEXTURE_2D,Lt,yt,_t.width,_t.height,0,_t.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?ne&&i.texSubImage2D(o.TEXTURE_2D,Lt,0,0,_t.width,_t.height,zt,z,_t.data):i.texImage2D(o.TEXTURE_2D,Lt,yt,_t.width,_t.height,0,zt,z,_t.data)}else if(y.isDataArrayTexture)if(Pt){if(Ht&&i.texStorage3D(o.TEXTURE_2D_ARRAY,se,yt,St.width,St.height,St.depth),ne)if(y.layerUpdates.size>0){const Lt=ex(St.width,St.height,y.format,y.type);for(const jt of y.layerUpdates){const ge=St.data.subarray(jt*Lt/St.data.BYTES_PER_ELEMENT,(jt+1)*Lt/St.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,jt,St.width,St.height,1,zt,z,ge)}y.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,zt,z,St.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,yt,St.width,St.height,St.depth,0,zt,z,St.data);else if(y.isData3DTexture)Pt?(Ht&&i.texStorage3D(o.TEXTURE_3D,se,yt,St.width,St.height,St.depth),ne&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,zt,z,St.data)):i.texImage3D(o.TEXTURE_3D,0,yt,St.width,St.height,St.depth,0,zt,z,St.data);else if(y.isFramebufferTexture){if(Ht)if(Pt)i.texStorage2D(o.TEXTURE_2D,se,yt,St.width,St.height);else{let Lt=St.width,jt=St.height;for(let ge=0;ge<se;ge++)i.texImage2D(o.TEXTURE_2D,ge,yt,Lt,jt,0,zt,z,null),Lt>>=1,jt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in o){const Lt=o.canvas;if(Lt.hasAttribute("layoutsubtree")||Lt.setAttribute("layoutsubtree","true"),St.parentNode!==Lt){Lt.appendChild(St),_.add(y),Lt.onpaint=jt=>{const ge=jt.changedElements;for(const Zt of _)ge.includes(Zt.image)&&(Zt.needsUpdate=!0)},Lt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,St);else{const ge=o.RGBA,Zt=o.RGBA,Fe=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ge,Zt,Fe,St)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(Pt&&Ht){const Lt=Dt(Bt[0]);i.texStorage2D(o.TEXTURE_2D,se,yt,Lt.width,Lt.height)}for(let Lt=0,jt=Bt.length;Lt<jt;Lt++)_t=Bt[Lt],Pt?ne&&i.texSubImage2D(o.TEXTURE_2D,Lt,0,0,zt,z,_t):i.texImage2D(o.TEXTURE_2D,Lt,yt,zt,z,_t);y.generateMipmaps=!1}else if(Pt){if(Ht){const Lt=Dt(St);i.texStorage2D(o.TEXTURE_2D,se,yt,Lt.width,Lt.height)}ne&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,zt,z,St)}else i.texImage2D(o.TEXTURE_2D,0,yt,zt,z,St);F(y)&&y.mipmapsAutoUpdate===!0&&L(Rt),Gt.__version=Ot.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Te(C,y,K){if(y.image.length!==6)return;const Rt=re(C,y),vt=y.source;i.bindTexture(o.TEXTURE_CUBE_MAP,C.__webglTexture,o.TEXTURE0+K);const Ot=r.get(vt);if(vt.version!==Ot.__version||Rt===!0){i.activeTexture(o.TEXTURE0+K);const Gt=De.getPrimaries(De.workingColorSpace),pt=y.colorSpace===Tr?null:De.getPrimaries(y.colorSpace),St=y.colorSpace===Tr||Gt===pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const zt=y.isCompressedTexture||y.image[0].isCompressedTexture,z=y.image[0]&&y.image[0].isDataTexture,yt=[];for(let Zt=0;Zt<6;Zt++)!zt&&!z?yt[Zt]=D(y.image[Zt],!0,u.maxCubemapSize):yt[Zt]=z?y.image[Zt].image:y.image[Zt],yt[Zt]=bt(y,yt[Zt]);const _t=yt[0],Bt=f.convert(y.format,y.colorSpace),Pt=f.convert(y.type);let Ht=P(y.internalFormat,Bt,Pt,y.normalized,y.colorSpace);const ne=y.isVideoTexture!==!0,se=Ot.__version===void 0||Rt===!0,Lt=vt.dataReady;let jt=N(y,_t);Nt(o.TEXTURE_CUBE_MAP,y);let ge;if(y.isDepthTexture){if(Ht=M(y.format===Ar,y.type),se)if(ne)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ht,_t.width,_t.height);else for(let Zt=0;Zt<6;Zt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ht,_t.width,_t.height,0,Bt,Pt,null)}else if(zt){ne&&se&&i.texStorage2D(o.TEXTURE_CUBE_MAP,jt,Ht,_t.width,_t.height);for(let Zt=0;Zt<6;Zt++){ge=yt[Zt].mipmaps;for(let Fe=0;Fe<ge.length;Fe++){const an=ge[Fe];y.format!==da?Bt!==null?ne?Lt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Fe,0,0,an.width,an.height,Bt,an.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Fe,Ht,an.width,an.height,0,an.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Fe,0,0,an.width,an.height,Bt,Pt,an.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Fe,Ht,an.width,an.height,0,Bt,Pt,an.data)}}}else{if(ge=y.mipmaps,ne&&se){ge.length>0&&jt++;const Zt=Dt(yt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,jt,Ht,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(z){ne?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,yt[Zt].width,yt[Zt].height,Bt,Pt,yt[Zt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ht,yt[Zt].width,yt[Zt].height,0,Bt,Pt,yt[Zt].data);for(let Fe=0;Fe<ge.length;Fe++){const li=ge[Fe].image[Zt].image;ne?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Fe+1,0,0,li.width,li.height,Bt,Pt,li.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Fe+1,Ht,li.width,li.height,0,Bt,Pt,li.data)}}else{ne?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Bt,Pt,yt[Zt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ht,Bt,Pt,yt[Zt]);for(let Fe=0;Fe<ge.length;Fe++){const an=ge[Fe];ne?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Fe+1,0,0,Bt,Pt,an.image[Zt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Fe+1,Ht,Bt,Pt,an.image[Zt])}}}F(y)&&y.mipmapsAutoUpdate===!0&&L(o.TEXTURE_CUBE_MAP),Ot.__version=vt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function le(C,y,K,Rt,vt,Ot){const Gt=f.convert(K.format,K.colorSpace),pt=f.convert(K.type),St=P(K.internalFormat,Gt,pt,K.normalized,K.colorSpace),zt=r.get(y),z=r.get(K);if(z.__renderTarget=y,!zt.__hasExternalTextures){const yt=Math.max(1,y.width>>Ot),_t=Math.max(1,y.height>>Ot);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?i.texImage3D(vt,Ot,St,yt,_t,y.depth,0,Gt,pt,null):i.texImage2D(vt,Ot,St,yt,_t,0,Gt,pt,null)}i.bindFramebuffer(o.FRAMEBUFFER,C),ht(y)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Rt,vt,z.__webglTexture,0,xt(y)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Rt,vt,z.__webglTexture,Ot),i.bindFramebuffer(o.FRAMEBUFFER,null)}function tn(C,y,K){if(o.bindRenderbuffer(o.RENDERBUFFER,C),y.depthBuffer){const Rt=y.depthTexture,vt=Rt&&Rt.isDepthTexture?Rt.type:null,Ot=M(y.stencilBuffer,vt),Gt=y.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;ht(y)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,xt(y),Ot,y.width,y.height):K?o.renderbufferStorageMultisample(o.RENDERBUFFER,xt(y),Ot,y.width,y.height):o.renderbufferStorage(o.RENDERBUFFER,Ot,y.width,y.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Gt,o.RENDERBUFFER,C)}else{const Rt=y.textures;for(let vt=0;vt<Rt.length;vt++){const Ot=Rt[vt],Gt=f.convert(Ot.format,Ot.colorSpace),pt=f.convert(Ot.type),St=P(Ot.internalFormat,Gt,pt,Ot.normalized,Ot.colorSpace);ht(y)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,xt(y),St,y.width,y.height):K?o.renderbufferStorageMultisample(o.RENDERBUFFER,xt(y),St,y.width,y.height):o.renderbufferStorage(o.RENDERBUFFER,St,y.width,y.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ke(C,y,K){const Rt=y.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const vt=r.get(y.depthTexture);vt.__renderTarget=y;const Ot=Rt?y.depthTexture.image[0]:y.depthTexture.image;(!vt.__webglTexture||Ot.width!==y.width||Ot.height!==y.height)&&(Ot.width=y.width,Ot.height=y.height,y.depthTexture.needsUpdate=!0),Rt?Ct(y.depthTexture,0):J(y.depthTexture,0);const Gt=vt.__webglTexture,pt=xt(y),St=Rt?o.TEXTURE_CUBE_MAP_POSITIVE_X+K:o.TEXTURE_2D,zt=y.depthTexture.format===Ar?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(y.depthTexture.format===Rr)ht(y)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,zt,St,Gt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,zt,St,Gt,0);else if(y.depthTexture.format===Ar)ht(y)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,zt,St,Gt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,zt,St,Gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(C){const y=r.get(C),K=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const Rt=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Rt){const vt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Rt.removeEventListener("dispose",vt)};Rt.addEventListener("dispose",vt),y.__depthDisposeCallback=vt}y.__boundDepthTexture=Rt}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(K)for(let Rt=0;Rt<6;Rt++)Ke(y.__webglFramebuffer[Rt],C,Rt);else C.texture.mipmaps.length>0?Ke(y.__webglFramebuffer[0],C,0):Ke(y.__webglFramebuffer,C,0);else if(K){y.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(i.bindFramebuffer(o.FRAMEBUFFER,y.__webglFramebuffer[Rt]),y.__webglDepthbuffer[Rt]===void 0)y.__webglDepthbuffer[Rt]=o.createRenderbuffer(),tn(y.__webglDepthbuffer[Rt],C,!1);else{const vt=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=y.__webglDepthbuffer[Rt];o.bindRenderbuffer(o.RENDERBUFFER,Ot),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,Ot)}}else if(C.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,y.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=o.createRenderbuffer(),tn(y.__webglDepthbuffer,C,!1);else{const vt=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=y.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ot),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,Ot)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function pn(C,y,K){const Rt=r.get(C);y!==void 0&&le(Rt.__webglFramebuffer,C,C.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),K!==void 0&&en(C)}function mn(C){const y=C.texture,K=r.get(C),Rt=r.get(y);C.addEventListener("dispose",$),tt(C);const vt=C.textures,Ot=C.isWebGLCubeRenderTarget===!0,Gt=vt.length>1;if(Gt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=o.createTexture()),Rt.__version=y.version,d.memory.textures++),Ot){K.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps.length>0){K.__webglFramebuffer[pt]=[];for(let St=0;St<y.mipmaps.length;St++)K.__webglFramebuffer[pt][St]=o.createFramebuffer()}else K.__webglFramebuffer[pt]=o.createFramebuffer()}else{if(y.mipmaps.length>0){K.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)K.__webglFramebuffer[pt]=o.createFramebuffer()}else K.__webglFramebuffer=o.createFramebuffer();if(Gt)for(let pt=0,St=vt.length;pt<St;pt++){const zt=r.get(vt[pt]);zt.__webglTexture===void 0&&(zt.__webglTexture=o.createTexture(),d.memory.textures++)}if(C.samples>0&&ht(C)===!1){K.__webglMultisampledFramebuffer=o.createFramebuffer(),K.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let pt=0;pt<vt.length;pt++){const St=vt[pt];K.__webglColorRenderbuffer[pt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,K.__webglColorRenderbuffer[pt]);const zt=f.convert(St.format,St.colorSpace),z=f.convert(St.type),yt=P(St.internalFormat,zt,z,St.normalized,St.colorSpace,C.isXRRenderTarget===!0),_t=xt(C);o.renderbufferStorageMultisample(o.RENDERBUFFER,_t,yt,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+pt,o.RENDERBUFFER,K.__webglColorRenderbuffer[pt])}o.bindRenderbuffer(o.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=o.createRenderbuffer(),tn(K.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ot){i.bindTexture(o.TEXTURE_CUBE_MAP,Rt.__webglTexture),Nt(o.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)le(K.__webglFramebuffer[pt][St],C,y,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pt,St);else le(K.__webglFramebuffer[pt],C,y,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);F(y)?L(o.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),i.unbindTexture()}else if(Gt){for(let pt=0,St=vt.length;pt<St;pt++){const zt=vt[pt],z=r.get(zt);let yt=o.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(yt=C.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(yt,z.__webglTexture),Nt(yt,zt),le(K.__webglFramebuffer,C,zt,o.COLOR_ATTACHMENT0+pt,yt,0),F(zt)&&L(yt)}i.unbindTexture()}else{let pt=o.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(pt,Rt.__webglTexture),Nt(pt,y),y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)le(K.__webglFramebuffer[St],C,y,o.COLOR_ATTACHMENT0,pt,St);else le(K.__webglFramebuffer,C,y,o.COLOR_ATTACHMENT0,pt,0);F(y)?L(pt):y.mipmaps.length>0&&o.texParameteri(pt,o.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),i.unbindTexture()}C.depthBuffer&&en(C)}function q(C){const y=C.textures;for(let K=0,Rt=y.length;K<Rt;K++){const vt=y[K];if(F(vt)&&vt.mipmapsAutoUpdate===!0){const Ot=O(C),Gt=r.get(vt).__webglTexture;i.bindTexture(Ot,Gt),L(Ot),i.unbindTexture()}}}const An=[];function gt(C){if(C.samples>0){if(ht(C)===!1){const y=C.textures,K=C.width,Rt=C.height;let vt=o.COLOR_BUFFER_BIT;const Ot=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Gt=r.get(C),pt=y.length>1;if(pt)for(let zt=0;zt<y.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let zt=0;zt<y.length;zt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),pt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[zt]);const z=r.get(y[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,z,0)}o.blitFramebuffer(0,0,K,Rt,0,0,K,Rt,vt,o.NEAREST),g===!0&&(An.length=0,An.push(o.COLOR_ATTACHMENT0+zt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&An.push(Ot),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,An))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),pt)for(let zt=0;zt<y.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[zt]);const z=r.get(y[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,z,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&g){const y=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[y])}}}function xt(C){return Math.min(u.maxSamples,C.samples)}function ht(C){const y=r.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Wt(C){const y=d.render.frame;x.get(C)!==y&&(x.set(C,y),C.update())}function bt(C,y){const K=C.colorSpace,Rt=C.format,vt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==Ic&&K!==Tr&&(De.getTransfer(K)===qe?(Rt!==da||vt!==Li)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",K)),y}function Dt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(m.width=C.naturalWidth||C.width,m.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(m.width=C.displayWidth,m.height=C.displayHeight):(m.width=C.width,m.height=C.height),m}this.allocateTextureUnit=ie,this.resetTextureUnits=ut,this.getTextureUnits=At,this.setTextureUnits=kt,this.setTexture2D=J,this.setTexture2DArray=Mt,this.setTexture3D=wt,this.setTextureCube=Ct,this.rebindTextures=pn,this.setupRenderTarget=mn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ht,this.dispose=et}function gC(o,e){function i(r,u=Tr){let f;const d=De.getTransfer(u);if(r===Li)return o.UNSIGNED_BYTE;if(r===Qp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===jp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Bx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Hx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Fx)return o.BYTE;if(r===zx)return o.SHORT;if(r===Nl)return o.UNSIGNED_SHORT;if(r===Kp)return o.INT;if(r===pa)return o.UNSIGNED_INT;if(r===fa)return o.FLOAT;if(r===ma)return o.HALF_FLOAT;if(r===Gx)return o.ALPHA;if(r===Vx)return o.RGB;if(r===da)return o.RGBA;if(r===Rr)return o.DEPTH_COMPONENT;if(r===Ar)return o.DEPTH_STENCIL;if(r===kx)return o.RED;if(r===Jp)return o.RED_INTEGER;if(r===as)return o.RG;if(r===$p)return o.RG_INTEGER;if(r===tm)return o.RGBA_INTEGER;if(r===Cc||r===wc||r===Nc||r===Dc)if(d===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Cc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===wc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Dc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Cc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===wc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Nc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Dc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===cp||r===fp||r===dp||r===hp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===cp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===dp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pp||r===mp||r===gp||r===_p||r===vp||r===Oc||r===xp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===pp||r===mp)return d===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===gp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(r===_p)return f.COMPRESSED_R11_EAC;if(r===vp)return f.COMPRESSED_SIGNED_R11_EAC;if(r===Oc)return f.COMPRESSED_RG11_EAC;if(r===xp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Sp||r===yp||r===Mp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Np||r===Dp||r===Up||r===Lp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===Sp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===yp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Mp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ep)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Tp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ap)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Rp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Cp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Np)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Dp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Up)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Lp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Op||r===Pp||r===Ip)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Op)return d===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Pp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ip)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Fp||r===zp||r===Pc||r===Bp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Fp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===zp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Pc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Bp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_o?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const _C=`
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

}`;class xC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new nS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ss({vertexShader:_C,fragmentShader:vC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Cr(new Ol(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SC extends os{constructor(e,i){super();const r=this;let u=null,f=1,d=null,h="local-floor",g=1,m=null,x=null,_=null,v=null,T=null,R=null;const U=typeof XRWebGLBinding<"u",S=new xC,E={},D=i.getContextAttributes();let F=null,L=null;const O=[],P=[],M=new Ie;let N=null,tt=null;const k=new qi;k.viewport=new fn;const Y=new qi;Y.viewport=new fn;const $=[k,Y],lt=new DT;let H=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let J=O[w];return J===void 0&&(J=new Ph,O[w]=J),J.getTargetRaySpace()},this.getControllerGrip=function(w){let J=O[w];return J===void 0&&(J=new Ph,O[w]=J),J.getGripSpace()},this.getHand=function(w){let J=O[w];return J===void 0&&(J=new Ph,O[w]=J),J.getHandSpace()};function W(w){const J=P.indexOf(w.inputSource);if(J===-1)return;const Mt=O[J];Mt!==void 0&&(Mt.update(w.inputSource,w.frame,m||d),Mt.dispatchEvent({type:w.type,data:w.inputSource}))}function B(){u.removeEventListener("select",W),u.removeEventListener("selectstart",W),u.removeEventListener("selectend",W),u.removeEventListener("squeeze",W),u.removeEventListener("squeezestart",W),u.removeEventListener("squeezeend",W),u.removeEventListener("end",B),u.removeEventListener("inputsourceschange",dt);for(let w=0;w<O.length;w++){const J=P[w];J!==null&&(P[w]=null,O[w].disconnect(J))}H=null,et=null,S.reset();for(const w in E)delete E[w];if(e.setRenderTarget(F),T=null,v=null,_=null,u=null,L=null,ie.stop(),r.isPresenting=!1,e.setPixelRatio(N),e.setSize(M.width,M.height,!1),tt!==null){const w=tt.camera;w.fov=tt.fov,w.zoom=tt.zoom,w.updateProjectionMatrix(),tt=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,r.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){h=w,r.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(w){m=w},this.getBaseLayer=function(){return v!==null?v:T},this.getBinding=function(){return _===null&&U&&(_=new XRWebGLBinding(u,i)),_},this.getFrame=function(){return R},this.getSession=function(){return u},this.setSession=async function(w){if(u=w,u!==null){if(F=e.getRenderTarget(),u.addEventListener("select",W),u.addEventListener("selectstart",W),u.addEventListener("selectend",W),u.addEventListener("squeeze",W),u.addEventListener("squeezestart",W),u.addEventListener("squeezeend",W),u.addEventListener("end",B),u.addEventListener("inputsourceschange",dt),D.xrCompatible!==!0&&await i.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(M),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,wt=null,Ct=null;D.depth&&(Ct=D.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=D.stencil?Ar:Rr,wt=D.stencil?_o:pa);const Vt={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:f};_=this.getBinding(),v=_.createProjectionLayer(Vt),u.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new ha(v.textureWidth,v.textureHeight,{format:da,type:Li,depthTexture:new vo(v.textureWidth,v.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Mt={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:f};T=new XRWebGLLayer(u,i,Mt),u.updateRenderState({baseLayer:T}),e.setPixelRatio(1),e.setSize(T.framebufferWidth,T.framebufferHeight,!1),L=new ha(T.framebufferWidth,T.framebufferHeight,{format:da,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:T.ignoreDepthValues===!1,resolveStencilBuffer:T.ignoreDepthValues===!1,storeMultisampledDepthBuffer:T.ignoreDepthValues===!1,storeMultisampledStencilBuffer:T.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(g),m=null,d=await u.requestReferenceSpace(h),ie.setContext(u),ie.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function dt(w){for(let J=0;J<w.removed.length;J++){const Mt=w.removed[J],wt=P.indexOf(Mt);wt>=0&&(P[wt]=null,O[wt].disconnect(Mt))}for(let J=0;J<w.added.length;J++){const Mt=w.added[J];let wt=P.indexOf(Mt);if(wt===-1){for(let Vt=0;Vt<O.length;Vt++)if(Vt>=P.length){P.push(Mt),wt=Vt;break}else if(P[Vt]===null){P[Vt]=Mt,wt=Vt;break}if(wt===-1)break}const Ct=O[wt];Ct&&Ct.connect(Mt)}}function nt(w,J){J===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(J.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(u===null)return;let J=w.near,Mt=w.far;S.texture!==null&&(S.depthNear>0&&(J=S.depthNear),S.depthFar>0&&(Mt=S.depthFar)),lt.near=Y.near=k.near=J,lt.far=Y.far=k.far=Mt,(H!==lt.near||et!==lt.far)&&(u.updateRenderState({depthNear:lt.near,depthFar:lt.far}),H=lt.near,et=lt.far),lt.layers.mask=w.layers.mask|6,k.layers.mask=lt.layers.mask&-5,Y.layers.mask=lt.layers.mask&-3;const wt=w.parent,Ct=lt.cameras;nt(lt,wt);for(let Vt=0;Vt<Ct.length;Vt++)nt(Ct[Vt],wt);lt.projectionMatrix.copy(k.projectionMatrix),lt.projectionMatrixInverse.copy(k.projectionMatrixInverse),tt===null&&w.isPerspectiveCamera&&(tt={camera:w,fov:w.fov,zoom:w.zoom}),ut(w,lt,wt)};function ut(w,J,Mt){Mt===null?w.matrix.copy(J.matrixWorld):(w.matrix.copy(Mt.matrixWorld),w.matrix.invert(),w.matrix.multiply(J.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(J.projectionMatrix),w.projectionMatrixInverse.copy(J.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Hp*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(v===null&&T===null))return g},this.setFoveation=function(w){g=w,v!==null&&(v.fixedFoveation=w),T!==null&&T.fixedFoveation!==void 0&&(T.fixedFoveation=w)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(lt)},this.getCameraTexture=function(w){return E[w]};let At=null;function kt(w,J){if(x=J.getViewerPose(m||d),R=J,x!==null){const Mt=x.views;T!==null&&(e.setRenderTargetFramebuffer(L,T.framebuffer),e.setRenderTarget(L));let wt=!1;Mt.length!==lt.cameras.length&&(lt.cameras.length=0,wt=!0);for(let mt=0;mt<Mt.length;mt++){const Nt=Mt[mt];let re=null;if(T!==null)re=T.getViewport(Nt);else{const Ye=_.getViewSubImage(v,Nt);re=Ye.viewport,mt===0&&(e.setRenderTargetTextures(L,Ye.colorTexture,Ye.depthStencilTexture),e.setRenderTarget(L))}let ue=$[mt];ue===void 0&&(ue=new qi,ue.layers.enable(mt),ue.viewport=new fn,$[mt]=ue),ue.matrix.fromArray(Nt.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Nt.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(re.x,re.y,re.width,re.height),mt===0&&(lt.matrix.copy(ue.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),wt===!0&&lt.cameras.push(ue)}const Ct=u.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&U){_=r.getBinding();const mt=_.getDepthInformation(Mt[0]);mt&&mt.isValid&&mt.texture&&S.init(mt,u.renderState)}if(Ct&&Ct.includes("camera-access")&&U){e.state.unbindTexture(),_=r.getBinding();for(let mt=0;mt<Mt.length;mt++){const Nt=Mt[mt].camera;if(Nt){let re=E[Nt];re||(re=new nS,E[Nt]=re);const ue=_.getCameraImage(Nt);re.sourceTexture=ue}}}}for(let Mt=0;Mt<O.length;Mt++){const wt=P[Mt],Ct=O[Mt];wt!==null&&Ct!==void 0&&Ct.update(wt,J,m||d)}At&&At(w,J),J.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:J}),R=null}const ie=new rS;ie.setAnimationLoop(kt),this.setAnimationLoop=function(w){At=w},this.dispose=function(){}}}const yC=new dn,mS=new me;mS.set(-1,0,0,0,1,0,0,0,1);function MC(o,e){function i(S,E){S.matrixAutoUpdate===!0&&S.updateMatrix(),E.value.copy(S.matrix)}function r(S,E){E.color.getRGB(S.fogColor.value,iS(o)),E.isFog?(S.fogNear.value=E.near,S.fogFar.value=E.far):E.isFogExp2&&(S.fogDensity.value=E.density)}function u(S,E,D,F,L){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?f(S,E):E.isMeshLambertMaterial?(f(S,E),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(f(S,E),_(S,E)):E.isMeshPhongMaterial?(f(S,E),x(S,E),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(f(S,E),v(S,E),E.isMeshPhysicalMaterial&&T(S,E,L)):E.isMeshMatcapMaterial?(f(S,E),R(S,E)):E.isMeshDepthMaterial?f(S,E):E.isMeshDistanceMaterial?(f(S,E),U(S,E)):E.isMeshNormalMaterial?f(S,E):E.isLineBasicMaterial?(d(S,E),E.isLineDashedMaterial&&h(S,E)):E.isPointsMaterial?g(S,E,D,F):E.isSpriteMaterial?m(S,E):E.isShadowMaterial?(S.color.value.copy(E.color),S.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function f(S,E){S.opacity.value=E.opacity,E.color&&S.diffuse.value.copy(E.color),E.emissive&&S.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(S.map.value=E.map,i(E.map,S.mapTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,i(E.alphaMap,S.alphaMapTransform)),E.bumpMap&&(S.bumpMap.value=E.bumpMap,i(E.bumpMap,S.bumpMapTransform),S.bumpScale.value=E.bumpScale,E.side===oi&&(S.bumpScale.value*=-1)),E.normalMap&&(S.normalMap.value=E.normalMap,i(E.normalMap,S.normalMapTransform),S.normalScale.value.copy(E.normalScale),E.side===oi&&S.normalScale.value.negate()),E.displacementMap&&(S.displacementMap.value=E.displacementMap,i(E.displacementMap,S.displacementMapTransform),S.displacementScale.value=E.displacementScale,S.displacementBias.value=E.displacementBias),E.emissiveMap&&(S.emissiveMap.value=E.emissiveMap,i(E.emissiveMap,S.emissiveMapTransform)),E.specularMap&&(S.specularMap.value=E.specularMap,i(E.specularMap,S.specularMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest);const D=e.get(E),F=D.envMap,L=D.envMapRotation;F&&(S.envMap.value=F,S.envMapRotation.value.setFromMatrix4(yC.makeRotationFromEuler(L)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(mS),S.reflectivity.value=E.reflectivity,S.ior.value=E.ior,S.refractionRatio.value=E.refractionRatio),E.lightMap&&(S.lightMap.value=E.lightMap,S.lightMapIntensity.value=E.lightMapIntensity,i(E.lightMap,S.lightMapTransform)),E.aoMap&&(S.aoMap.value=E.aoMap,S.aoMapIntensity.value=E.aoMapIntensity,i(E.aoMap,S.aoMapTransform))}function d(S,E){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,E.map&&(S.map.value=E.map,i(E.map,S.mapTransform))}function h(S,E){S.dashSize.value=E.dashSize,S.totalSize.value=E.dashSize+E.gapSize,S.scale.value=E.scale}function g(S,E,D,F){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,S.size.value=E.size*D,S.scale.value=F*.5,E.map&&(S.map.value=E.map,i(E.map,S.uvTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,i(E.alphaMap,S.alphaMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest)}function m(S,E){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,S.rotation.value=E.rotation,E.map&&(S.map.value=E.map,i(E.map,S.mapTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,i(E.alphaMap,S.alphaMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest)}function x(S,E){S.specular.value.copy(E.specular),S.shininess.value=Math.max(E.shininess,1e-4)}function _(S,E){E.gradientMap&&(S.gradientMap.value=E.gradientMap)}function v(S,E){S.metalness.value=E.metalness,E.metalnessMap&&(S.metalnessMap.value=E.metalnessMap,i(E.metalnessMap,S.metalnessMapTransform)),S.roughness.value=E.roughness,E.roughnessMap&&(S.roughnessMap.value=E.roughnessMap,i(E.roughnessMap,S.roughnessMapTransform)),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)}function T(S,E,D){S.ior.value=E.ior,E.diffuseRoughness>0&&(S.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=E.diffuseRoughnessMap,i(E.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),E.sheen>0&&(S.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),S.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(S.sheenColorMap.value=E.sheenColorMap,i(E.sheenColorMap,S.sheenColorMapTransform)),E.sheenRoughnessMap&&(S.sheenRoughnessMap.value=E.sheenRoughnessMap,i(E.sheenRoughnessMap,S.sheenRoughnessMapTransform))),E.clearcoat>0&&(S.clearcoat.value=E.clearcoat,S.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(S.clearcoatMap.value=E.clearcoatMap,i(E.clearcoatMap,S.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,i(E.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(S.clearcoatNormalMap.value=E.clearcoatNormalMap,i(E.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===oi&&S.clearcoatNormalScale.value.negate())),E.dispersion>0&&(S.dispersion.value=E.dispersion),E.retroreflectivity>0&&(S.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(S.iridescence.value=E.iridescence,S.iridescenceIOR.value=E.iridescenceIOR,S.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(S.iridescenceMap.value=E.iridescenceMap,i(E.iridescenceMap,S.iridescenceMapTransform)),E.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=E.iridescenceThicknessMap,i(E.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),E.transmission>0&&(S.transmission.value=E.transmission,S.transmissionSamplerMap.value=D.texture,S.transmissionSamplerSize.value.set(D.width,D.height),E.transmissionMap&&(S.transmissionMap.value=E.transmissionMap,i(E.transmissionMap,S.transmissionMapTransform)),S.thickness.value=E.thickness,E.thicknessMap&&(S.thicknessMap.value=E.thicknessMap,i(E.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=E.attenuationDistance,S.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(S.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(S.anisotropyMap.value=E.anisotropyMap,i(E.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=E.specularIntensity,S.specularColor.value.copy(E.specularColor),E.specularColorMap&&(S.specularColorMap.value=E.specularColorMap,i(E.specularColorMap,S.specularColorMapTransform)),E.specularIntensityMap&&(S.specularIntensityMap.value=E.specularIntensityMap,i(E.specularIntensityMap,S.specularIntensityMapTransform))}function R(S,E){E.matcap&&(S.matcap.value=E.matcap)}function U(S,E){const D=e.get(E).light;S.referencePosition.value.setFromMatrixPosition(D.matrixWorld),S.nearDistance.value=D.shadow.camera.near,S.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function EC(o,e,i,r){let u={},f={};function d(D,F){const L=F.program;r.uniformBlockBinding(D,L,u[D.id])}function h(D,F){let L=u[D.id];L===void 0&&(R(D),L=g(D),u[D.id]=L,D.addEventListener("dispose",S));const O=F.program;r.updateUBOMapping(D,O);const P=e.render.frame;f[D.id]!==P&&(m(D),f[D.id]=P)}function g(D){const F=o.createBuffer(),L=D.__size,O=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,F),o.bufferData(o.UNIFORM_BUFFER,L,O),o.bindBuffer(o.UNIFORM_BUFFER,null),F}function m(D){const F=u[D.id],L=D.uniforms,O=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,F);for(let P=0,M=L.length;P<M;P++){const N=L[P];if(Array.isArray(N))for(let tt=0,k=N.length;tt<k;tt++)x(N[tt],P,tt,O);else x(N,P,0,O)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(D,F,L,O){if(v(D,F,L,O)===!0){const P=D.__offset,M=D.value;if(Array.isArray(M)){let N=0;for(let tt=0;tt<M.length;tt++){const k=M[tt],Y=U(k,!0);_(k,D.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else _(M,D.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,P,D.__data)}}function _(D,F,L){typeof D=="number"||typeof D=="boolean"?F[L]=D:D.isMatrix3?(F[L]=D.elements[0],F[L+1]=D.elements[1],F[L+2]=D.elements[2],F[L+3]=0,F[L+4]=D.elements[3],F[L+5]=D.elements[4],F[L+6]=D.elements[5],F[L+7]=0,F[L+8]=D.elements[6],F[L+9]=D.elements[7],F[L+10]=D.elements[8],F[L+11]=0):ArrayBuffer.isView(D)?F.set(D.subarray(0,F.length-L),L):D.toArray(F,L)}function v(D,F,L,O){const P=D.value,M=F+"_"+L;if(Array.isArray(P)){O[M]===void 0&&(O[M]=[]);const N=O[M];let tt=!1;for(let k=0;k<P.length;k++)T(P[k],N,k)===!0&&(tt=!0);return tt}return T(P,O,M)}function T(D,F,L){if(F[L]===void 0)return typeof D=="number"||typeof D=="boolean"?F[L]=D:ArrayBuffer.isView(D)?F[L]=D.slice():F[L]=D.clone(),!0;{const O=F[L];if(typeof D=="number"||typeof D=="boolean"){if(O!==D)return F[L]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(O.equals(D)===!1)return O.copy(D),!0}}return!1}function R(D){const F=D.uniforms;let L=0;const O=16;for(let M=0,N=F.length;M<N;M++){const tt=Array.isArray(F[M])?F[M]:[F[M]];for(let k=0,Y=tt.length;k<Y;k++){const $=tt[k],lt=Array.isArray($.value)?$.value:[$.value],H=Array.isArray(F[M])||Array.isArray($.value);let et=L;for(let B=0,dt=lt.length;B<dt;B++){const nt=lt[B],ut=U(nt,H),At=L%O,kt=At%ut.boundary,ie=At+kt;L+=kt,ie!==0&&O-ie<ut.storage&&(L+=O-ie),B===0&&(et=L),L+=ut.storage}const W=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new W((L-et)/Float32Array.BYTES_PER_ELEMENT),$.__offset=et}}const P=L%O;return P>0&&(L+=O-P),D.__size=L,D.__cache={},this}function U(D,F){const L={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(L.boundary=4,L.storage=4):D.isVector2?(L.boundary=8,L.storage=8):D.isVector3||D.isColor?(L.boundary=16,L.storage=12):D.isVector4?(L.boundary=16,L.storage=16):D.isMatrix3?(L.boundary=16,L.storage=48):D.isMatrix4?(L.boundary=16,L.storage=64):D.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(L.boundary=16,L.storage=D.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",D),F===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function S(D){const F=D.target;F.removeEventListener("dispose",S),o.deleteBuffer(u[F.id]),delete u[F.id],delete f[F.id]}function E(){for(const D in u)o.deleteBuffer(u[D]);u={},f={}}return{bind:d,update:h,dispose:E}}const TC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let la=null;function bC(){return la===null&&(la=new ST(TC,16,16,as,ma),la.name="DFG_LUT",la.minFilter=ri,la.magFilter=ri,la.wrapS=Fa,la.wrapT=Fa,la.generateMipmaps=!1,la.needsUpdate=!0),la}class AC{constructor(e={}){const{canvas:i=qE(),context:r=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:T=Li}=e;this.isWebGLRenderer=!0;let R;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=r.getContextAttributes().alpha}else R=d;const U=T,S=new Set([tm,$p,Jp]),E=new Set([Li,pa,Nl,_o,Qp,jp]),D=new Uint32Array(4),F=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let O=null,P=null;const M=[],N=[];let tt=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=za,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let Y=!1,$=null,lt=null,H=null,et=null;this._outputColorSpace=ii;let W=0,B=0,dt=null,nt=-1,ut=null;const At=new fn,kt=new fn;let ie=null;const w=new Ge(0);let J=0,Mt=i.width,wt=i.height,Ct=1,Vt=null,Ut=null;const mt=new fn(0,0,Mt,wt),Nt=new fn(0,0,Mt,wt);let re=!1;const ue=new Hc,Ye=new rm;let Re=!1,Te=!1;const le=new dn,tn=new ft,Ke=new fn,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pn=!1;function mn(){return dt===null?Ct:1}let q=r;function An(A,G){return i.getContext(A,G)}let gt,xt,ht,Wt,bt,Dt,C,y,K,Rt,vt,Ot,Gt,pt,St,zt,z,yt,_t,Bt,Pt,Ht,ne;try{const A={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Zp}`),i.addEventListener("webglcontextlost",jt,!1),i.addEventListener("webglcontextrestored",ge,!1),i.addEventListener("webglcontextcreationerror",Zt,!1),q===null){const G="webgl2";if(q=An(G,A),q===null)throw An(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(A){throw i.removeEventListener("webglcontextlost",jt,!1),i.removeEventListener("webglcontextrestored",ge,!1),i.removeEventListener("webglcontextcreationerror",Zt,!1),Pe("WebGLRenderer: "+A.message),A}function se(){gt=new w1(q),gt.init(),Pt=new gC(q,gt),xt=new v1(q,gt,e,Pt),ht=new pC(q,gt),xt.reversedDepthBuffer&&v&&ht.buffers.depth.setReversed(!0),lt=q.createFramebuffer(),H=q.createFramebuffer(),et=q.createFramebuffer(),Wt=new U1(q),bt=new tC,Dt=new mC(q,gt,ht,bt,xt,Pt,Wt),C=new C1(k),y=new OT(q),Ht=new g1(q,y),K=new N1(q,y,Wt,Ht),Rt=new O1(q,K,y,Ht,Wt),yt=new L1(q,xt,Dt),St=new x1(bt),vt=new $R(k,C,gt,xt,Ht,St),Ot=new MC(k,bt),Gt=new nC,pt=new lC(gt),z=new m1(k,C,ht,Rt,R,g),zt=new hC(k,Rt,xt),ne=new EC(q,Wt,xt,ht),_t=new _1(q,gt,Wt),Bt=new D1(q,gt,Wt),Wt.programs=vt.programs,k.capabilities=xt,k.extensions=gt,k.properties=bt,k.renderLists=Gt,k.shadowMap=zt,k.state=ht,k.info=Wt}U!==Li&&(tt=new I1(U,i.width,i.height,h,u,f));const Lt=new SC(k,q);this.xr=Lt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const A=gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(A){A!==void 0&&(Ct=A,this.setSize(Mt,wt,!1))},this.getSize=function(A){return A.set(Mt,wt)},this.setSize=function(A,G,ct=!0){if(Lt.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=A,wt=G,i.width=Math.floor(A*Ct),i.height=Math.floor(G*Ct),ct===!0&&(i.style.width=A+"px",i.style.height=G+"px"),tt!==null&&tt.setSize(i.width,i.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Mt*Ct,wt*Ct).floor()},this.setDrawingBufferSize=function(A,G,ct){Mt=A,wt=G,Ct=ct,i.width=Math.floor(A*ct),i.height=Math.floor(G*ct),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(U===Li){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}tt.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(At)},this.getViewport=function(A){return A.copy(mt)},this.setViewport=function(A,G,ct,at){A.isVector4?mt.set(A.x,A.y,A.z,A.w):mt.set(A,G,ct,at),ht.viewport(At.copy(mt).multiplyScalar(mn()).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,G,ct,at){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,G,ct,at),ht.scissor(kt.copy(Nt).multiplyScalar(mn()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(A){ht.setScissorTest(re=A)},this.setOpaqueSort=function(A){Vt=A},this.setTransparentSort=function(A){Ut=A},this.getClearColor=function(A){return A.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ct=!0){let at=0;if(A){let rt=!1;if(dt!==null){const It=dt.texture.format;rt=S.has(It)}if(rt){const It=dt.texture.type,Qt=E.has(It),Ft=z.getClearColor(),qt=z.getClearAlpha(),$t=Ft.r,ce=Ft.g,_e=Ft.b;Qt?(D[0]=$t,D[1]=ce,D[2]=_e,D[3]=qt,q.clearBufferuiv(q.COLOR,0,D)):(F[0]=$t,F[1]=ce,F[2]=_e,F[3]=qt,q.clearBufferiv(q.COLOR,0,F))}else at|=q.COLOR_BUFFER_BIT}G&&(at|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(at|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&q.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),$=A},this.dispose=function(){i.removeEventListener("webglcontextlost",jt,!1),i.removeEventListener("webglcontextrestored",ge,!1),i.removeEventListener("webglcontextcreationerror",Zt,!1),z.dispose(),Gt.dispose(),pt.dispose(),Dt.dispose(),bt.dispose(),C.dispose(),Rt.dispose(),K.dispose(),Ht.dispose(),ne.dispose(),vt.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",ka),Lt.removeEventListener("sessionend",Eo),ga.stop()};function jt(A){A.preventDefault(),Ov("WebGLRenderer: Context Lost."),Y=!0}function ge(){Ov("WebGLRenderer: Context Restored."),Y=!1;const A=Wt.autoReset,G=zt.enabled,ct=zt.autoUpdate,at=zt.needsUpdate,rt=zt.type;se(),Wt.autoReset=A,zt.enabled=G,zt.autoUpdate=ct,zt.needsUpdate=at,zt.type=rt}function Zt(A){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Fe(A){const G=A.target;G.removeEventListener("dispose",Fe),an(G)}function an(A){li(A),bt.remove(A)}function li(A){const G=bt.get(A).programs;G!==void 0&&(G.forEach(function(ct){vt.releaseProgram(ct)}),A.isShaderMaterial&&vt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ct,at,rt,It){G===null&&(G=en);const Qt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ft=Il(A,G,ct,at,rt);ht.setMaterial(at,Qt);let qt=ct.index,$t=1;if(at.wireframe===!0){if(qt=K.getWireframeAttribute(ct),qt===void 0)return;$t=2}const ce=ct.drawRange,_e=ct.attributes.position;let Xt=ce.start*$t,Me=(ce.start+ce.count)*$t;It!==null&&(Xt=Math.max(Xt,It.start*$t),Me=Math.min(Me,(It.start+It.count)*$t)),qt!==null?(Xt=Math.max(Xt,0),Me=Math.min(Me,qt.count)):_e!=null&&(Xt=Math.max(Xt,0),Me=Math.min(Me,_e.count));const rn=Me-Xt;if(rn<0||rn===1/0)return;Ht.setup(rt,at,Ft,ct,qt);let Ve,Ne=_t;if(qt!==null&&(Ve=y.get(qt),Ne=Bt,Ne.setIndex(Ve)),rt.isMesh)at.wireframe===!0?(ht.setLineWidth(at.wireframeLinewidth*mn()),Ne.setMode(q.LINES)):Ne.setMode(q.TRIANGLES);else if(rt.isLine){let sn=at.linewidth;sn===void 0&&(sn=1),ht.setLineWidth(sn*mn()),rt.isLineSegments?Ne.setMode(q.LINES):rt.isLineLoop?Ne.setMode(q.LINE_LOOP):Ne.setMode(q.LINE_STRIP)}else rt.isPoints?Ne.setMode(q.POINTS):rt.isSprite&&Ne.setMode(q.TRIANGLES);if(rt.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const sn=rt._multiDrawStarts,te=rt._multiDrawCounts,Rn=rt._multiDrawCount,Le=qt?y.get(qt).bytesPerElement:1,_a=bt.get(at).currentProgram.getUniforms();for(let de=0;de<Rn;de++)_a.setValue(q,"_gl_DrawID",de),Ne.render(sn[de]/Le,te[de])}else if(rt.isInstancedMesh)Ne.renderInstances(Xt,rn,rt.count);else if(ct.isInstancedBufferGeometry){const sn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,te=Math.min(ct.instanceCount,sn);Ne.renderInstances(Xt,rn,te)}else Ne.render(Xt,rn)};function Nr(A,G,ct,at){$!==null&&A.isNodeMaterial&&$.setObject(at,A),Re===!0&&St.setState(A,ct,!1),A.transparent===!0&&A.side===Ia&&A.forceSinglePass===!1?(A.side=oi,A.needsUpdate=!0,Wa(A,G,at),A.side=is,A.needsUpdate=!0,Wa(A,G,at),A.side=Ia):Wa(A,G,at)}this.compile=function(A,G,ct=null){ct===null&&(ct=A),$!==null&&$.renderStart(A,G,ct),P=pt.get(ct),P.init(G),N.push(P),ct.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),A!==ct&&A.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),P.setupLights(),$!==null&&$.updateLights(P.state.lightsArray),Te=this.localClippingEnabled,Re=St.init(this.clippingPlanes,Te),Re===!0&&St.setGlobalState(this.clippingPlanes,G),$!==null&&zt.render(P.state.shadowsArray,ct,G);const at=new Set;return A.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const It=rt.material;if(It)if(Array.isArray(It))for(let Qt=0;Qt<It.length;Qt++){const Ft=It[Qt];Nr(Ft,ct,G,rt),at.add(Ft)}else Nr(It,ct,G,rt),at.add(It)}),P=N.pop(),$!==null&&$.renderEnd(),at},this.compileAsync=function(A,G,ct=null){const at=this.compile(A,G,ct);return new Promise(rt=>{function It(){if(at.forEach(function(Qt){const qt=bt.get(Qt).currentProgram;(qt===void 0||qt.isReady())&&at.delete(Qt)}),at.size===0){rt(A);return}setTimeout(It,10)}gt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Oi=null;function us(A){Oi&&Oi(A)}function ka(){ga.stop()}function Eo(){ga.start()}const ga=new rS;ga.setAnimationLoop(us),typeof self<"u"&&ga.setContext(self),this.setAnimationLoop=function(A){Oi=A,Lt.setAnimationLoop(A),A===null?ga.stop():ga.start()},Lt.addEventListener("sessionstart",ka),Lt.addEventListener("sessionend",Eo),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;$!==null&&$.renderStart(A,G);const ct=Lt.enabled===!0&&Lt.isPresenting===!0,at=tt!==null&&(dt===null||ct)&&tt.begin(k,dt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(tt===null||tt.isCompositing()===!1)&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(G),G=Lt.getCamera()),A.isScene===!0&&A.onBeforeRender(k,A,G,dt),P=pt.get(A,N.length),P.init(G),P.state.textureUnits=Dt.getTextureUnits(),N.push(P),le.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Ye.setFromArrayCamera(G):ue.setFromProjectionMatrix(le,Zi,G.reversedDepth),Te=this.localClippingEnabled,Re=St.init(this.clippingPlanes,Te),O=Gt.get(A,M.length),O.init(),M.push(O),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){const Qt=k.xr.getDepthSensingMesh();Qt!==null&&cs(Qt,G,-1/0,k.sortObjects)}cs(A,G,0,k.sortObjects),O.finish(),$!==null&&$.updateLights(P.state.lightsArray),k.sortObjects===!0&&O.sort(Vt,Ut),pn=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,pn&&z.addToRenderList(O,A),this.info.autoReset===!0&&this.info.reset(),Re===!0&&St.beginShadows();const rt=P.state.shadowsArray;if(zt.render(rt,A,G),Re===!0&&St.endShadows(),(at&&tt.hasRenderPass())===!1){const Qt=O.opaque,Ft=O.transmissive;if(P.setupLights(),G.isArrayCamera){const qt=G.cameras;if(Ft.length>0)for(let $t=0,ce=qt.length;$t<ce;$t++){const _e=qt[$t];Xa(Qt,Ft,A,_e)}pn&&z.render(A);for(let $t=0,ce=qt.length;$t<ce;$t++){const _e=qt[$t];fs(O,A,_e,_e.viewport)}}else Ft.length>0&&Xa(Qt,Ft,A,G),pn&&z.render(A),fs(O,A,G)}dt!==null&&B===0&&(Dt.updateMultisampleRenderTarget(dt),Dt.updateRenderTargetMipmap(dt)),at&&tt.end(k),A.isScene===!0&&A.onAfterRender(k,A,G),Ht.resetDefaultState(),nt=-1,ut=null,N.pop(),N.length>0?(P=N[N.length-1],Dt.setTextureUnits(P.state.textureUnits),Re===!0&&St.setGlobalState(k.clippingPlanes,P.state.camera)):P=null,M.pop(),M.length>0?O=M[M.length-1]:O=null,$!==null&&$.renderEnd()};function cs(A,G,ct,at){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ct=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)P.pushLight(A),A.castShadow&&P.pushShadow(A);else if(A.isSprite){const Qt=G.isArrayCamera?Ye:ue;if(!A.frustumCulled||A.intersectsFrustum(Qt)){at&&Ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(le);const Ft=Rt.update(A),qt=A.material;qt.visible&&O.push(A,Ft,qt,ct,Ke.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){const Qt=G.isArrayCamera?Ye:ue;if(!A.frustumCulled||A.intersectsFrustum(Qt)){const Ft=Rt.update(A),qt=A.material;if(at&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ke.copy(A.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Ke.copy(Ft.boundingSphere.center)),Ke.applyMatrix4(A.matrixWorld).applyMatrix4(le)),Array.isArray(qt)){const $t=Ft.groups;for(let ce=0,_e=$t.length;ce<_e;ce++){const Xt=$t[ce],Me=qt[Xt.materialIndex];Me&&Me.visible&&O.push(A,Ft,Me,ct,Ke.z,Xt,G)}}else qt.visible&&O.push(A,Ft,qt,ct,Ke.z,null,G)}}}const It=A.children;for(let Qt=0,Ft=It.length;Qt<Ft;Qt++)cs(It[Qt],G,ct,at)}function fs(A,G,ct,at){const{opaque:rt,transmissive:It,transparent:Qt}=A;P.setupLightsView(ct),Re===!0&&St.setGlobalState(k.clippingPlanes,ct),at&&ht.viewport(At.copy(at)),rt.length>0&&ds(rt,G,ct),It.length>0&&ds(It,G,ct),Qt.length>0&&ds(Qt,G,ct),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Xa(A,G,ct,at){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[at.id]===void 0){const Xt=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[at.id]=new ha(1,1,{generateMipmaps:!0,type:Xt?ma:Li,minFilter:br,samples:Math.max(4,xt.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}const It=P.state.transmissionRenderTarget[at.id],Qt=at.viewport||At;It.setSize(Qt.z*k.transmissionResolutionScale,Qt.w*k.transmissionResolutionScale);const Ft=k.getRenderTarget(),qt=k.getActiveCubeFace(),$t=k.getActiveMipmapLevel();k.setRenderTarget(It),k.getClearColor(w),J=k.getClearAlpha(),J<1&&k.setClearColor(16777215,.5),k.clear(),pn&&z.render(ct);const ce=k.toneMapping;k.toneMapping=za;const _e=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),P.setupLightsView(at),Re===!0&&St.setGlobalState(k.clippingPlanes,at),ds(A,ct,at),Dt.updateMultisampleRenderTarget(It),Dt.updateRenderTargetMipmap(It),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Me=0,rn=G.length;Me<rn;Me++){const Ve=G[Me],{object:Ne,geometry:sn,material:te,group:Rn}=Ve;if(te.side===Ia&&Ne.layers.test(at.layers)){const Le=te.side;te.side=oi,te.needsUpdate=!0,To(Ne,ct,at,sn,te,Rn),te.side=Le,te.needsUpdate=!0,Xt=!0}}Xt===!0&&(Dt.updateMultisampleRenderTarget(It),Dt.updateRenderTargetMipmap(It))}k.setRenderTarget(Ft,qt,$t),k.setClearColor(w,J),_e!==void 0&&(at.viewport=_e),k.toneMapping=ce}function ds(A,G,ct){const at=G.isScene===!0?G.overrideMaterial:null;for(let rt=0,It=A.length;rt<It;rt++){const Qt=A[rt],{object:Ft,geometry:qt,group:$t}=Qt;let ce=Qt.material;ce.allowOverride===!0&&at!==null&&(ce=at),Ft.layers.test(ct.layers)&&To(Ft,G,ct,qt,ce,$t)}}function To(A,G,ct,at,rt,It){$!==null&&rt.isNodeMaterial&&$.setObject(A,rt),A.onBeforeRender(k,G,ct,at,rt,It),A.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),rt.onBeforeRender(k,G,ct,at,A,It),rt.transparent===!0&&rt.side===Ia&&rt.forceSinglePass===!1?(rt.side=oi,rt.needsUpdate=!0,k.renderBufferDirect(ct,G,at,rt,A,It),rt.side=is,rt.needsUpdate=!0,k.renderBufferDirect(ct,G,at,rt,A,It),rt.side=Ia):k.renderBufferDirect(ct,G,at,rt,A,It),A.onAfterRender(k,G,ct,at,rt,It)}function bo(A){let G=0;for(const ct of A)ct.texture!==null&&G++;return G}function Wa(A,G,ct){G.isScene!==!0&&(G=en);const at=bt.get(A),rt=P.state.lights,It=P.state.shadowsArray,Qt=rt.state.version,Ft=vt.getParameters(A,rt.state,It,G,ct,P.state.lightProbeGridArray),qt=vt.getProgramCacheKey(Ft);let $t=at.programs;at.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,at.fog=G.fog;const ce=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;at.envMap=C.get(A.envMap||at.environment,ce),at.envMapRotation=at.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",Fe),$t=new Map,at.programs=$t,at.programVariants=new Map);let _e=$t.get(qt);if(_e!==void 0){if(at.currentProgram===_e&&at.lightsStateVersion===Qt)return Ro(A,Ft),_e}else Ft.uniforms=vt.getUniforms(A),$!==null&&A.isNodeMaterial&&$.build(A,ct,Ft),A.onBeforeCompile(Ft,k),_e=vt.acquireProgram(Ft,qt),$t.set(qt,_e),at.uniforms=Ft.uniforms;const Xt=at.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xt.clippingPlanes=St.uniform),Ro(A,Ft),at.needsLights=yn(A),at.lightsStateVersion=Qt,at.needsLights&&(Xt.ambientLightColor.value=rt.state.ambient,Xt.lightProbe.value=rt.state.probe,Xt.sunLights.value=rt.state.sun,Xt.sunLightShadows.value=rt.state.sunShadow,Xt.directionalLights.value=rt.state.directional,Xt.directionalLightShadows.value=rt.state.directionalShadow,Xt.spotLights.value=rt.state.spot,Xt.spotLightShadows.value=rt.state.spotShadow,Xt.rectAreaLights.value=rt.state.rectArea,Xt.ltc_1.value=rt.state.rectAreaLTC1,Xt.ltc_2.value=rt.state.rectAreaLTC2,Xt.pointLights.value=rt.state.point,Xt.pointLightShadows.value=rt.state.pointShadow,Xt.hemisphereLights.value=rt.state.hemi,Xt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Xt.sunShadowCascade.value=rt.state.sunShadowCascade,Xt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=rt.state.spotLightMatrix,Xt.spotLightMap.value=rt.state.spotLightMap,Xt.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.numLightProbeGrids=bo(P.state.lightProbeGridArray),at.currentProgram=_e,at.uniformsList=null,_e}function Ao(A,G,ct,at,rt){const It=bt.get(A),Qt=It.currentProgram.id+","+at+","+rt;let Ft=It.programVariants.get(Qt);return Ft===void 0?(Ft=Wa(A,G,ct),It.programVariants.set(Qt,Ft)):(It.currentProgram=Ft,It.uniformsList=null,It.outputColorSpace=at,It.toneMapping=rt),Ft}function hs(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Lc.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Ro(A,G){const ct=bt.get(A);ct.outputColorSpace=G.outputColorSpace,ct.batching=G.batching,ct.batchingColor=G.batchingColor,ct.instancing=G.instancing,ct.instancingColor=G.instancingColor,ct.instancingMorph=G.instancingMorph,ct.skinning=G.skinning,ct.morphTargets=G.morphTargets,ct.morphNormals=G.morphNormals,ct.morphColors=G.morphColors,ct.morphTargetsCount=G.morphTargetsCount,ct.numClippingPlanes=G.numClippingPlanes,ct.numIntersection=G.numClipIntersection,ct.vertexAlphas=G.vertexAlphas,ct.vertexTangents=G.vertexTangents,ct.toneMapping=G.toneMapping}function Il(A,G,ct,at,rt){G.isScene!==!0&&(G=en),Dt.resetTextureUnits();const It=G.fog,Qt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?G.environment:null,Ft=dt===null?k.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:De.workingColorSpace,qt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,$t=C.get(at.envMap||Qt,qt),ce=at.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,_e=!!ct.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Xt=!!ct.morphAttributes.position,Me=!!ct.morphAttributes.normal,rn=!!ct.morphAttributes.color;let Ve=za;at.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ve=k.toneMapping);const Ne=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,sn=Ne!==void 0?Ne.length:0,te=bt.get(at),Rn=P.state.lights;if(Re===!0&&(Te===!0||A!==ut)){const $e=A===ut&&at.id===nt;St.setState(at,A,$e)}let Le=!1,_a=!1;at.version===te.__version?te.needsLights&&te.lightsStateVersion!==Rn.state.version||rt.isBatchedMesh&&te.batching===!1||!rt.isBatchedMesh&&te.batching===!0||rt.isBatchedMesh&&te.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&te.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&te.instancing===!1||!rt.isInstancedMesh&&te.instancing===!0||rt.isSkinnedMesh&&te.skinning===!1||!rt.isSkinnedMesh&&te.skinning===!0||rt.isInstancedMesh&&te.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&te.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&te.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&te.instancingMorph===!1&&rt.morphTexture!==null||te.envMap!==$t||at.fog===!0&&te.fog!==It||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==St.numPlanes||te.numIntersection!==St.numIntersection)||te.vertexAlphas!==ce||te.vertexTangents!==_e||te.morphTargets!==Xt||te.morphNormals!==Me||te.morphColors!==rn||te.morphTargetsCount!==sn||te.numLightProbeGrids!==bo(P.state.lightProbeGridArray)?Le=!0:(te.outputColorSpace!==Ft||te.toneMapping!==Ve)&&(_a=!0):(Le=!0,te.__version=at.version);let de=te.currentProgram;(Le===!0||_a===!0)&&(de=_a===!0?Ao(at,G,rt,Ft,Ve):Wa(at,G,rt),$&&at.isNodeMaterial&&$.onUpdateProgram(at,de,te));let Dr=!1,ui=!1,yi=!1;const ve=de.getUniforms(),ze=te.uniforms;if(ht.useProgram(de.program)&&(Dr=!0,ui=!0,yi=!0),at.id!==nt&&(nt=at.id,ui=!0),Dr||ut!==A){ht.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ve.setValue(q,"projectionMatrix",A.projectionMatrix),ve.setValue(q,"viewMatrix",A.matrixWorldInverse);const ln=ve.map.cameraPosition;ln!==void 0&&ln.setValue(q,tn.setFromMatrixPosition(A.matrixWorld)),xt.logarithmicDepthBuffer&&ve.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ve.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),ut!==A&&(ut=A,ui=!0,yi=!0)}if(te.needsLights&&(Rn.state.sunShadowMap.length>0&&ve.setValue(q,"sunShadowMap",Rn.state.sunShadowMap,Dt),Rn.state.directionalShadowMap.length>0&&ve.setValue(q,"directionalShadowMap",Rn.state.directionalShadowMap,Dt),Rn.state.spotShadowMap.length>0&&ve.setValue(q,"spotShadowMap",Rn.state.spotShadowMap,Dt),Rn.state.pointShadowMap.length>0&&ve.setValue(q,"pointShadowMap",Rn.state.pointShadowMap,Dt)),rt.isSkinnedMesh){ve.setOptional(q,rt,"bindMatrix"),ve.setOptional(q,rt,"bindMatrixInverse");const $e=rt.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),ve.setValue(q,"boneTexture",$e.boneTexture,Dt))}rt.isBatchedMesh&&(ve.setOptional(q,rt,"batchingTexture"),ve.setValue(q,"batchingTexture",rt._matricesTexture,Dt),ve.setOptional(q,rt,"batchingIdTexture"),ve.setValue(q,"batchingIdTexture",rt._indirectTexture,Dt),ve.setOptional(q,rt,"batchingColorTexture"),rt._colorsTexture!==null&&ve.setValue(q,"batchingColorTexture",rt._colorsTexture,Dt));const jn=ct.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&yt.update(rt,ct,de),(ui||te.receiveShadow!==rt.receiveShadow)&&(te.receiveShadow=rt.receiveShadow,ve.setValue(q,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&G.environment!==null&&(ze.envMapIntensity.value=G.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=bC()),ui){if(ve.setValue(q,"toneMappingExposure",k.toneMappingExposure),te.needsLights&&Pi(ze,yi),It&&at.fog===!0&&Ot.refreshFogUniforms(ze,It),Ot.refreshMaterialUniforms(ze,at,Ct,wt,P.state.transmissionRenderTarget[A.id]),te.needsLights&&te.numLightProbeGrids>0){const $e=L;let ln=0;for(const Mi of P.state.lightProbeGridArray)Mi.texture!==null&&($e.textures[ln]=Mi.texture,$e.min[ln]=Mi.boundingBox.min,$e.max[ln]=Mi.boundingBox.max,$e.resolution[ln]=Mi.resolution,ln++);for(const Mi in $e)$e[Mi].length=ln;ze.probesSH.value=$e.textures,ze.probesMin.value=$e.min,ze.probesMax.value=$e.max,ze.probesResolution.value=$e.resolution}Lc.upload(q,hs(te),ze,Dt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Lc.upload(q,hs(te),ze,Dt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ve.setValue(q,"center",rt.center),ve.setValue(q,"modelViewMatrix",rt.modelViewMatrix),ve.setValue(q,"normalMatrix",rt.normalMatrix),ve.setValue(q,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){const $e=at.uniformsGroups;for(let ln=0,Mi=$e.length;ln<Mi;ln++){const Fl=$e[ln];ne.update(Fl,de),ne.bind(Fl,de)}}return de}function Pi(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function yn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(A,G,ct){const at=bt.get(A);at.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),bt.get(A.texture).__webglTexture=G,bt.get(A.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ct,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const ct=bt.get(A);ct.__webglFramebuffer=G,ct.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ct=0){dt=A,W=G,B=ct;let at=null,rt=!1,It=!1;if(A){const Ft=bt.get(A);if(Ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(q.FRAMEBUFFER,Ft.__webglFramebuffer),At.copy(A.viewport),kt.copy(A.scissor),ie=A.scissorTest,ht.viewport(At),ht.scissor(kt),ht.setScissorTest(ie),nt=-1;return}else if(Ft.__webglFramebuffer===void 0)Dt.setupRenderTarget(A);else if(Ft.__hasExternalTextures)Dt.rebindTextures(A,bt.get(A.texture).__webglTexture,bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ce=A.depthTexture;if(Ft.__boundDepthTexture!==ce){if(ce!==null&&bt.has(ce)&&(A.width!==ce.image.width||A.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(A)}}const qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(It=!0);const $t=bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[G])?at=$t[G][ct]:at=$t[G],rt=!0):A.samples>0&&Dt.useMultisampledRTT(A)===!1?at=bt.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?at=$t[ct]:at=$t,At.copy(A.viewport),kt.copy(A.scissor),ie=A.scissorTest}else At.copy(mt).multiplyScalar(Ct).floor(),kt.copy(Nt).multiplyScalar(Ct).floor(),ie=re;if(ct!==0&&(at=lt),ht.bindFramebuffer(q.FRAMEBUFFER,at)&&ht.drawBuffers(A,at),ht.viewport(At),ht.scissor(kt),ht.setScissorTest(ie),rt){const Ft=bt.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ft.__webglTexture,ct)}else if(It){const Ft=G;for(let qt=0;qt<A.textures.length;qt++){const $t=bt.get(A.textures[qt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+qt,$t.__webglTexture,ct,Ft)}}else if(A!==null&&ct!==0){const Ft=bt.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ft.__webglTexture,ct)}nt=-1};function Ln(A){const G=bt.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=xt.textureFormatReadable(A.format),G.__typeReadable=xt.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ct,at,rt,It,Qt,Ft=0){if(!(A&&A.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qt!==void 0&&(qt=qt[Qt],Array.isArray(qt)&&(qt=qt[0])),qt){ht.bindFramebuffer(q.FRAMEBUFFER,qt);try{const $t=A.textures[Ft],ce=$t.format,_e=$t.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ft);const Xt=Ln($t);if(Xt.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-at&&ct>=0&&ct<=A.height-rt&&q.readPixels(G,ct,at,rt,Pt.convert(ce),Pt.convert(_e),It)}finally{const $t=dt!==null?bt.get(dt).__webglFramebuffer:null;ht.bindFramebuffer(q.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(A,G,ct,at,rt,It,Qt,Ft=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qt!==void 0&&(qt=qt[Qt],Array.isArray(qt)&&(qt=qt[0])),qt)if(G>=0&&G<=A.width-at&&ct>=0&&ct<=A.height-rt){ht.bindFramebuffer(q.FRAMEBUFFER,qt);const $t=A.textures[Ft],ce=$t.format,_e=$t.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ft);const Xt=Ln($t);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Me),q.bufferData(q.PIXEL_PACK_BUFFER,It.byteLength,q.STREAM_READ),q.readPixels(G,ct,at,rt,Pt.convert(ce),Pt.convert(_e),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const rn=dt!==null?bt.get(dt).__webglFramebuffer:null;ht.bindFramebuffer(q.FRAMEBUFFER,rn);const Ve=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await YE(q,Ve,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Me),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,It),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Me),q.deleteSync(Ve),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ct=0){const at=Math.pow(2,-ct),rt=Math.floor(A.image.width*at),It=Math.floor(A.image.height*at),Qt=G!==null?G.x:0,Ft=G!==null?G.y:0;Dt.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,ct,0,0,Qt,Ft,rt,It),ht.unbindTexture()},this.copyTextureToTexture=function(A,G,ct=null,at=null,rt=0,It=0){let Qt,Ft,qt,$t,ce,_e,Xt,Me,rn;const Ve=A.isCompressedTexture?A.mipmaps[It]:A.image;if(ct!==null)Qt=ct.max.x-ct.min.x,Ft=ct.max.y-ct.min.y,qt=ct.isBox3?ct.max.z-ct.min.z:1,$t=ct.min.x,ce=ct.min.y,_e=ct.isBox3?ct.min.z:0;else{const ve=Math.pow(2,-rt);Qt=Math.floor(Ve.width*ve),Ft=Math.floor(Ve.height*ve),A.isDataArrayTexture?qt=Ve.depth:A.isData3DTexture?qt=Math.floor(Ve.depth*ve):qt=1,$t=0,ce=0,_e=0}at!==null?(Xt=at.x,Me=at.y,rn=at.z):(Xt=0,Me=0,rn=0);const Ne=Pt.convert(G.format),sn=Pt.convert(G.type);let te;G.isData3DTexture?(Dt.setTexture3D(G,0),te=q.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Dt.setTexture2DArray(G,0),te=q.TEXTURE_2D_ARRAY):(Dt.setTexture2D(G,0),te=q.TEXTURE_2D),ht.activeTexture(q.TEXTURE0),ht.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,G.flipY),ht.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ht.pixelStorei(q.UNPACK_ALIGNMENT,G.unpackAlignment);const Rn=ht.getParameter(q.UNPACK_ROW_LENGTH),Le=ht.getParameter(q.UNPACK_IMAGE_HEIGHT),_a=ht.getParameter(q.UNPACK_SKIP_PIXELS),de=ht.getParameter(q.UNPACK_SKIP_ROWS),Dr=ht.getParameter(q.UNPACK_SKIP_IMAGES);ht.pixelStorei(q.UNPACK_ROW_LENGTH,Ve.width),ht.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ve.height),ht.pixelStorei(q.UNPACK_SKIP_PIXELS,$t),ht.pixelStorei(q.UNPACK_SKIP_ROWS,ce),ht.pixelStorei(q.UNPACK_SKIP_IMAGES,_e);const ui=A.isDataArrayTexture||A.isData3DTexture,yi=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const ve=bt.get(A),ze=bt.get(G),jn=bt.get(ve.__renderTarget),$e=bt.get(ze.__renderTarget);ht.bindFramebuffer(q.READ_FRAMEBUFFER,jn.__webglFramebuffer),ht.bindFramebuffer(q.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let ln=0;ln<qt;ln++)ui&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,bt.get(A).__webglTexture,rt,_e+ln),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,bt.get(G).__webglTexture,It,rn+ln)),q.blitFramebuffer($t,ce,$t+Qt,ce+Ft,Xt,Me,Xt+Qt,Me+Ft,q.DEPTH_BUFFER_BIT,q.NEAREST);ht.bindFramebuffer(q.READ_FRAMEBUFFER,null),ht.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(rt!==0||A.isRenderTargetTexture||bt.has(A)){const ve=bt.get(A),ze=bt.get(G);ht.bindFramebuffer(q.READ_FRAMEBUFFER,H),ht.bindFramebuffer(q.DRAW_FRAMEBUFFER,et);for(let jn=0;jn<qt;jn++)ui?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ve.__webglTexture,rt,_e+jn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ve.__webglTexture,rt),yi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ze.__webglTexture,It,rn+jn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ze.__webglTexture,It),rt!==0?q.blitFramebuffer($t,ce,$t+Qt,ce+Ft,Xt,Me,Xt+Qt,Me+Ft,q.COLOR_BUFFER_BIT,q.NEAREST):yi?q.copyTexSubImage3D(te,It,Xt,Me,rn+jn,$t,ce,Qt,Ft):q.copyTexSubImage2D(te,It,Xt,Me,$t,ce,Qt,Ft);ht.bindFramebuffer(q.READ_FRAMEBUFFER,null),ht.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else yi?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(te,It,Xt,Me,rn,Qt,Ft,qt,Ne,sn,Ve.data):G.isCompressedArrayTexture?q.compressedTexSubImage3D(te,It,Xt,Me,rn,Qt,Ft,qt,Ne,Ve.data):q.texSubImage3D(te,It,Xt,Me,rn,Qt,Ft,qt,Ne,sn,Ve):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,It,Xt,Me,Qt,Ft,Ne,sn,Ve.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,It,Xt,Me,Ve.width,Ve.height,Ne,Ve.data):q.texSubImage2D(q.TEXTURE_2D,It,Xt,Me,Qt,Ft,Ne,sn,Ve);ht.pixelStorei(q.UNPACK_ROW_LENGTH,Rn),ht.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Le),ht.pixelStorei(q.UNPACK_SKIP_PIXELS,_a),ht.pixelStorei(q.UNPACK_SKIP_ROWS,de),ht.pixelStorei(q.UNPACK_SKIP_IMAGES,Dr),It===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&q.generateMipmap(te),ht.unbindTexture()},this.initRenderTarget=function(A){bt.get(A).__webglFramebuffer===void 0&&Dt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Dt.setTextureCube(A,0):A.isData3DTexture?Dt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Dt.setTexture2DArray(A,0):Dt.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){W=0,B=0,dt=null,ht.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=De._getDrawingBufferColorSpace(e),i.unpackColorSpace=De._getUnpackColorSpace()}}const si='"Inter Tight", Inter, "Helvetica Neue", Arial, sans-serif',Un='Inter, "Helvetica Neue", Arial, sans-serif',Si="#0B0B0B",Va="#8A8A8A",wr="#E2E2E2",gS="#F5F5F5",Vc="#0D99FF",RC="#F4EFE6",So=1800,Xp=1125,ai=1500,kc=1700;function En(o,e){try{o.letterSpacing=e}catch{}}function Ki(o,e,i,r,u,f){const d=e.split(" ");let h="";for(const g of d){const m=h?`${h} ${g}`:g;o.measureText(m).width>u&&h?(o.fillText(h,i,r),r+=f,h=g):h=m}return h&&(o.fillText(h,i,r),r+=f),r}function om(o,e,i,r,u,f){o.beginPath(),o.moveTo(e+f,i),o.arcTo(e+r,i,e+r,i+u,f),o.arcTo(e+r,i+u,e,i+u,f),o.arcTo(e,i+u,e,i,f),o.arcTo(e,i,e+r,i,f),o.closePath()}function CC(o,e,i,r,u,f,d=.45){const h=e.width/e.height,g=u/f;let m,x,_,v;h>g?(x=f,m=f*h,_=i-(m-u)/2,v=r):(m=u,x=u/h,_=i,v=r-(x-f)*d),o.drawImage(e,_,v,m,x)}function _S(o,e,i,r,u){o.font=`500 34px ${Un}`,En(o,"-0.3px");let f=i,d=r;for(const h of e){const g=o.measureText(h).width+56;f+g>u&&f>i&&(f=i,d+=78),om(o,f,d,g,64,16),o.fillStyle=gS,o.fill(),o.strokeStyle=wr,o.lineWidth=2,o.stroke(),o.fillStyle=Si,o.fillText(h,f+28,d+44),f+=g+14}}function vS(o,e){const i=document.createElement("canvas");i.width=o,i.height=e;const r=i.getContext("2d");if(!r)throw new Error("2d canvas unavailable");return r.fillStyle="#FFFFFF",r.fillRect(0,0,o,e),r.textAlign="left",r.textBaseline="alphabetic",{canvas:i,g:r}}function wC(o,e){const{canvas:i,g:r}=vS(So,Xp);return r.strokeStyle=wr,r.lineWidth=2,r.strokeRect(1,1,So-2,Xp-2),o.kind==="steps"?DC(r):o.kind==="life"?UC(r):NC(r,o,e),i}function NC(o,e,i){o.fillStyle=Vc,o.font=`500 28px ${Un}`,En(o,"0.4px"),o.fillText(String(i+1).padStart(2,"0"),96,88),o.fillStyle=Va,o.font=`500 32px ${Un}`,En(o,"0.2px"),o.fillText(e.kicker??"",96,250),o.fillStyle=Si,o.font=`600 92px ${si}`,En(o,"-1.2px"),Ki(o,e.title??e.name,96,370,So-192,100),o.fillStyle="#3A3A3A",o.font=`400 36px ${Un}`,En(o,"-0.2px"),Ki(o,e.body??"",96,560,1080,52),e.chips?.length&&_S(o,e.chips,96,Xp-150,So-96)}function DC(o){o.fillStyle=Va,o.font=`500 32px ${Un}`,o.fillText("The review",96,120),o.fillStyle=Si,o.font=`600 84px ${si}`,En(o,"-1px"),o.fillText("Scan to ship",96,230),Yp.forEach((i,r)=>{const u=340+r*180;o.fillStyle=wr,o.fillRect(96,u,So-192,2),o.fillStyle=Vc,o.font=`600 36px ${si}`,En(o,"0.6px"),o.fillText(i.n,96,u+96),o.fillStyle=Si,o.font=`600 48px ${si}`,o.fillText(i.title,216,u+96),o.fillStyle=Va,o.font=`400 34px ${Un}`,o.fillText(i.body,616,u+92)})}function UC(o){o.fillStyle=Va,o.font=`500 32px ${Un}`,o.fillText("Between releases",96,120),o.fillStyle=Si,o.font=`600 84px ${si}`,En(o,"-1px"),o.fillText("Off the desk",96,230),o.fillStyle="#3A3A3A",o.font=`400 34px ${Un}`,Ki(o,"Depth where the work needs it. The rest of the week is not a status report.",96,310,1200,48),Tx.forEach((i,r)=>{const u=So/3,f=80+r*u;o.fillStyle=wr,o.fillRect(f,460,u-48,2),o.fillStyle=Si,o.font=`600 40px ${si}`,En(o,"-0.3px"),Ki(o,i.title,f,540,u-70,50),o.fillStyle=Va,o.font=`400 30px ${Un}`,En(o,"0px"),Ki(o,i.body,f,680,u-70,44)})}function LC(o,e){const{canvas:i,g:r}=vS(ai,kc);return r.strokeStyle=wr,r.lineWidth=2,r.strokeRect(1,1,ai-2,kc-2),o===0?OC(r,e):o===1?PC(r):o===2?IC(r):FC(r),i}function OC(o,e){const r=ai-144,u=1040;o.save(),om(o,72,72,r,u,28),o.clip(),o.fillStyle=RC,o.fillRect(72,72,r,u),e&&CC(o,e,72,72,r,u,.42),o.restore(),o.fillStyle=Si,o.font=`600 72px ${si}`,En(o,"-0.4px"),o.fillText("Hi, I'm Ankit.",72,1240),o.fillStyle=Va,o.font=`500 40px ${Un}`,En(o,"-0.2px");const f=Ki(o,Ga,72,1320,ai-144,52);o.font=`500 34px ${Un}`,o.fillText("Pune, India",72,f+8)}function PC(o){o.fillStyle=Si,o.font=`600 64px ${si}`,En(o,"-0.6px");let i=Ki(o,"He lives between the lawyers and the engineers.",90,180,ai-180,76);o.fillStyle="#3A3A3A",o.font=`400 34px ${Un}`,En(o,"-0.15px"),i=Ki(o,`Ankit Sharma is a ${Ga} at Amdocs in Pune. For more than a decade he has practiced open-source compliance — Protex, Hub, Code Centre, and FOSSology — turning license risk into something a release can ship.`,90,i+36,ai-180,50),i=Ki(o,"He is a Python developer and an intermediate web developer, comfortable with AI-assisted review. Most compliance work stalls between the two sides of a release. He stays in the middle.",90,i+16,ai-180,50),o.fillStyle=Si,o.font=`500 40px ${si}`,En(o,"-0.3px"),i=Ki(o,"“The best compliance review is the one developers don’t dread.”",90,i+48,ai-180-20,54),o.fillStyle=Va,o.font=`500 28px ${Un}`,En(o,"0.4px"),o.fillText("Depth",90,i+36),_S(o,oE.map(r=>`${r.name} ${r.value}`),90,i+56,ai-90)}function IC(o){[["10+","years in OSS compliance"],["4","companies, each deeper in"],["48h","to answer a release question"]].forEach((r,u)=>{const f=80+u*520;u&&(o.fillStyle=wr,o.fillRect(90,f,ai-180,2)),o.fillStyle=Si,o.font=`600 220px ${si}`,En(o,"-4px"),o.fillText(r[0],90,f+300),o.fillStyle=Va,o.font=`500 36px ${Un}`,En(o,"-0.2px"),o.textAlign="right";const d=r[1],h=520;o.font=`500 36px ${Un}`,o.measureText(d).width>h&&(o.font=`500 30px ${Un}`),o.fillText(d,ai-90,f+300),o.textAlign="left"})}function FC(o){const r=(kc-144-bc.length*340)/(bc.length-1);bc.forEach((u,f)=>{const d=72+f*(340+r);if(f&&(o.fillStyle=wr,o.fillRect(72,d-r/2,ai-144,2)),u.current){o.strokeStyle=Vc,o.lineWidth=4,o.strokeRect(90,d+18,96,96),o.fillStyle=Si,o.font=`600 64px ${si}`,o.textAlign="center",o.fillText(u.mark,72+132/2,d+132/2+22),o.textAlign="left";const x=[[90,d+18],[186,d+18],[90,d+132-18],[186,d+132-18]];for(const[_,v]of x)o.fillStyle="#FFFFFF",o.fillRect(_-7,v-7,14,14),o.strokeStyle=Vc,o.lineWidth=3,o.strokeRect(_-7,v-7,14,14)}else om(o,72,d,132,132,28),o.fillStyle=gS,o.fill(),o.lineWidth=2,o.strokeStyle=wr,o.stroke(),o.fillStyle=Si,o.font=`600 60px ${si}`,o.textAlign="center",o.fillText(u.mark,72+132/2,d+132/2+22),o.textAlign="left";const h=240;o.fillStyle=Si;const g=ai-72-h;o.font=`600 42px ${si}`,En(o,"-0.4px"),o.measureText(u.title).width>g&&(o.font=`600 32px ${si}`),o.fillText(u.title,h,d+52),o.fillStyle=Va,o.font=`500 28px ${Un}`;const m=u.current?`${u.company} · ${u.when} · Current`:`${u.company} · ${u.when}`;o.fillText(m,h,d+96),o.fillStyle="#2A2A2A",o.font=`400 30px ${Un}`,Ki(o,u.body,h,d+156,ai-72-h,42)})}const fo=1.62,Jh=7.6,$h=.9,zC=2.5;function BC(o,e,i,r,u){const f=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let d;try{d=new AC({canvas:o,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return u.current.onFail(),{dispose(){}}}d.outputColorSpace=ii,d.setClearColor(document.documentElement.dataset.theme==="dark"?1315860:16119285);const h=new MutationObserver(()=>{d.setClearColor(document.documentElement.dataset.theme==="dark"?1315860:16119285)});h.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]});const g=new dT,m=new qi(52,1,.3,220);m.rotation.order="YXZ";const x=[];let _=!0,v=0,T={yaw:0,pitch:0},R="",U=!1;const S={x:0,y:fo,z:8,yaw:0,pitch:0};let E=-1,D=!1,F=0,L=0,O=0,P=0,M=0;const N=new UT,tt=new Ie,k=i.querySelector("#sel-hover"),Y=i.querySelector("#sel-box"),$=[0,1,2,3].map(()=>{const gt=document.createElement("div");return gt.className="hd",gt.hidden=!0,e.appendChild(gt),gt}),lt=document.createElement("button");lt.type="button",lt.className="go",lt.innerHTML='<span class="go-in">Open <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 8 L8 2 M3.5 2 H8 V6.5"/></svg></span>',lt.hidden=!0,e.appendChild(lt);const H=[];let et=!1;const W=new ft,B=document.createElement("div");B.className="way",B.hidden=!0,B.setAttribute("aria-hidden","true"),B.innerHTML='<div class="way-chip"><div class="way-track"><svg class="way-head way-head-l" viewBox="0 0 10 10" aria-hidden="true"><path d="M7 1.2 L2.2 5 L7 8.8"/></svg><svg class="way-head way-head-r" viewBox="0 0 10 10" aria-hidden="true"><path d="M3 1.2 L7.8 5 L3 8.8"/></svg><svg class="way-arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M2.2 1.2 L7.8 5 L2.2 8.8"/></svg></div><span class="way-label">Drag to look</span></div>',e.appendChild(B);function dt(gt){for(;H.length<gt;){const xt=document.createElement("button");xt.type="button",xt.className="fl";const ht=H.length;xt.addEventListener("click",Wt=>{Wt.stopPropagation();const Dt=Vt()[ht];if(!Dt)return;r.current.focus===Dt.index&&(r.current.page==="works"?Dt.group==="work":Dt.group==="about")?u.current.onOpen(Dt.group,Dt.index):u.current.onFrame(Dt.group,Dt.index)}),e.appendChild(xt),H.push(xt)}}lt.addEventListener("click",gt=>{gt.stopPropagation();const xt=Ut();xt&&u.current.onOpen(xt.group,xt.index)});function nt(gt){const xt=new MT(gt);return xt.colorSpace=ii,xt.anisotropy=d.capabilities.getMaxAnisotropy(),xt.needsUpdate=!0,xt}function ut(gt,xt,ht,Wt,bt){const Dt=gt.width/gt.height,C=bt,y=bt*Dt,K=nt(gt),Rt=new Cr(new Ol(y,C),new $x({map:K}));Rt.userData.frame=x.length,g.add(Rt);const vt={mesh:Rt,texture:K,group:xt,index:ht,w:y,h:C,name:Wt,anchor:{x:0,y:0,z:0,rot:0}};return x.push(vt),vt}function At(){const gt=Wi(),xt=x.filter(C=>C.group==="work"),ht=x.filter(C=>C.group==="about");if(gt){let C=0;for(const y of xt)kt(y,{x:C+y.w/2,y:1.55,z:-8,rot:0}),C+=y.w+$h;C=80;for(const y of ht)kt(y,{x:C+y.w/2,y:1.85,z:-8,rot:0}),C+=y.w+.45;return}const Wt=Math.ceil(xt.length/2);let bt=-3.2;for(let C=0;C<Wt;C++){const y=xt[C];bt-=y.w/2,kt(y,{x:-Jh,y:1.55,z:bt,rot:Math.PI/2}),bt-=y.w/2+$h}bt=-3.2;for(let C=xt.length-1;C>=Wt;C--){const y=xt[C];bt-=y.w/2,kt(y,{x:Jh,y:1.55,z:bt,rot:-Math.PI/2}),bt-=y.w/2+$h}const Dt=3.55;ht.forEach((C,y)=>{kt(C,{x:80+(y-1.5)*Dt,y:1.9,z:0,rot:0})})}function kt(gt,xt){gt.anchor=xt,gt.mesh.position.set(xt.x,xt.y,xt.z),gt.mesh.rotation.set(0,xt.rot,0)}function ie(gt,xt,ht,Wt=1.62){const bt=Math.tan(m.fov*Math.PI/360),Dt=m.aspect||1,C=xt/2*Wt/bt,y=Dt<.9?1.34:1.2,K=gt/2*y/(bt*Dt);return Math.min(ht,Math.max(C,K))}function w(gt,xt,ht){const Wt=Wi(),bt=x.filter(y=>y.group==="work"),Dt=x.filter(y=>y.group==="about");if(!ht){const y=w(gt,xt,!0),K=y.look[0]-y.pos[0],Rt=y.look[2]-y.pos[2],vt=Math.hypot(K,Rt)||1;return{pos:[y.pos[0]-K/vt*3.2,y.pos[1],y.pos[2]-Rt/vt*3.2],look:y.look}}if(gt==="about"&&Dt.length){if(!Wt&&xt<0){const Rt=Dt[Dt.length-1].anchor.x-Dt[0].anchor.x+Dt[0].w,vt=ie(Rt,Dt[0].h,14,1.28),Ot=(Dt[0].anchor.x+Dt[Dt.length-1].anchor.x)/2;return{pos:[Ot,fo,vt],look:[Ot,1.85,0]}}const y=Dt[Math.max(0,Math.min(Dt.length-1,xt))]??Dt[0],K=ie(y.w,y.h,12,1.38);return{pos:[y.anchor.x,fo,y.anchor.z+K],look:[y.anchor.x,y.anchor.y-.05,y.anchor.z]}}if(gt==="works"&&bt.length){if(!Wt&&xt<0){const Gt=bt.reduce((pt,St)=>Math.min(pt,St.anchor.z),0);return{pos:[0,fo,4.2],look:[0,1.7,Gt]}}const y=bt[Math.max(0,Math.min(bt.length-1,xt))]??bt[0],K=Math.sin(y.anchor.rot),Rt=Math.cos(y.anchor.rot),vt=Wt||y.anchor.rot===0?16:Jh-1.35,Ot=ie(y.w,y.h,vt,y.group==="work"&&y.anchor.rot===0?1.35:1.55);return{pos:[y.anchor.x+K*Ot,fo,y.anchor.z+Rt*Ot],look:[y.anchor.x,y.anchor.y-.08,y.anchor.z]}}const C=gt==="practice"?160:gt==="contact"?220:0;return{pos:[C,fo,6],look:[C,1.7,0]}}function J(gt,xt){const ht=xt[0]-gt[0],Wt=xt[1]-gt[1],bt=xt[2]-gt[2];return{yaw:Math.atan2(-ht,-bt),pitch:Math.atan2(Wt,Math.hypot(ht,bt))}}function Mt(){const gt=r.current,xt=w(gt.page,gt.focus,gt.entered),ht=J(xt.pos,xt.look);return{x:xt.pos[0],y:xt.pos[1],z:xt.pos[2],yaw:ht.yaw+T.yaw,pitch:ht.pitch+T.pitch}}function wt(gt){const xt=`${r.current.page}|${r.current.focus}|${r.current.entered}|${Wi()?1:0}`,ht=R!==""&&R.split("|")[0]!==xt.split("|")[0];if(xt!==R){const C=R.split("|")[0];xt.split("|")[0]==="works"&&C!=="works"&&(et=!1),T={yaw:0,pitch:0},R=xt}const Wt=Mt(),Dt=f||!U||ht?1:1-Math.exp(-4.6*gt);S.x+=(Wt.x-S.x)*Dt,S.y+=(Wt.y-S.y)*Dt,S.z+=(Wt.z-S.z)*Dt,S.yaw+=(Wt.yaw-S.yaw)*Dt,S.pitch+=(Wt.pitch-S.pitch)*Dt,U=!0,m.position.set(S.x,S.y,S.z),m.rotation.set(S.pitch,S.yaw,0)}function Ct(){const gt=o.clientWidth||window.innerWidth,xt=o.clientHeight||window.innerHeight;!gt||!xt||(d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.setSize(gt,xt,!1),m.aspect=gt/xt,m.updateProjectionMatrix(),At())}function Vt(){const gt=r.current.page;return gt==="works"?x.filter(xt=>xt.group==="work"):gt==="about"?x.filter(xt=>xt.group==="about"):[]}function Ut(){const gt=r.current.page,xt=r.current.focus;return xt<0?null:gt==="works"?x.find(ht=>ht.group==="work"&&ht.index===xt)??null:gt==="about"?x.find(ht=>ht.group==="about"&&ht.index===xt)??null:null}function mt(gt){gt.mesh.updateWorldMatrix(!0,!1);const xt=gt.w/2,ht=gt.h/2,Wt=[new ft(-xt,ht,0),new ft(xt,ht,0),new ft(xt,-ht,0),new ft(-xt,-ht,0)],bt=o.clientWidth,Dt=o.clientHeight;return Wt.map(C=>{C.applyMatrix4(gt.mesh.matrixWorld);const y=C.project(m);return{x:(y.x*.5+.5)*bt,y:(-y.y*.5+.5)*Dt,z:y.z}})}function Nt(gt){const xt=new ft(Math.sin(gt.anchor.rot),0,Math.cos(gt.anchor.rot)),ht=new ft(m.position.x-gt.anchor.x,0,m.position.z-gt.anchor.z);return xt.dot(ht)>.15}function re(){const gt=Vt(),xt=r.current.entered&&(r.current.page==="works"||r.current.page==="about");dt(gt.length),H.forEach((bt,Dt)=>{if(!xt||Dt>=gt.length){bt.hidden=!0;return}const C=gt[Dt];if(!Nt(C)){bt.hidden=!0;return}const y=mt(C);if(y.some(Ot=>Ot.z>1)){bt.hidden=!0;return}const K=Math.atan2(y[1].y-y[0].y,y[1].x-y[0].x),Rt=Math.hypot(y[1].x-y[0].x,y[1].y-y[0].y);if(Rt<28){bt.hidden=!0;return}const vt=r.current.focus===C.index;if(Rt<96&&!vt&&E!==Dt){bt.hidden=!0;return}bt.hidden=!1,bt.textContent=C.name,bt.classList.toggle("on",vt),bt.style.maxWidth=`${Math.max(72,Rt)}px`,bt.style.transform=`translate(${y[0].x}px, ${y[0].y}px) rotate(${K}rad) translateY(-120%)`});const ht=xt?Ut():null,Wt=xt&&E>=0?gt[E]??null:null;if(Re(Y,ht),Re(k,Wt&&Wt!==ht?Wt:null),ht&&Nt(ht)){const bt=mt(ht);$.forEach((K,Rt)=>{K.hidden=!1,K.style.transform=`translate(${bt[Rt].x}px, ${bt[Rt].y}px) translate(-50%, -50%)`});const Dt=(bt[3].x+bt[2].x)/2,C=(bt[3].y+bt[2].y)/2,y=Math.atan2(bt[2].y-bt[3].y,bt[2].x-bt[3].x);lt.hidden=ht.group!=="work",lt.style.transform=`translate(${Dt}px, ${C}px) rotate(${y}rad) translate(-50%, 12px)`}else $.forEach(bt=>{bt.hidden=!0}),lt.hidden=!0;Ye()}function ue(gt,xt,ht){W.set(gt,xt,ht),W.project(m);const Wt=o.clientWidth,bt=o.clientHeight;return{x:(W.x*.5+.5)*Wt,y:(-W.y*.5+.5)*bt,z:W.z}}function Ye(){const gt=x.filter(K=>K.group==="work");if(!(r.current.entered&&r.current.page==="works"&&r.current.focus<0&&!Wi()&&!et&&!D&&gt.length>=2)){B.hidden=!0;return}const ht=gt[0].anchor.y,Wt=(gt[0].anchor.z+gt[1].anchor.z)/2,bt=ue(0,ht,Wt),Dt=ue(-1.35,ht,Wt),C=ue(1.35,ht,Wt),y=Math.hypot(C.x-Dt.x,C.y-Dt.y);if(bt.z>1||y<88||y>460){B.hidden=!0;return}B.hidden=!1,B.style.width=`${Math.round(y)}px`,B.style.transform=`translate(${bt.x}px, ${bt.y}px) translate(-50%, -50%)`}function Re(gt,xt){if(!gt)return;if(!xt||!Nt(xt)){gt.setAttribute("points","");return}const ht=mt(xt);if(ht.some(Wt=>Wt.z>1)){gt.setAttribute("points","");return}gt.setAttribute("points",ht.map(Wt=>`${Wt.x.toFixed(1)},${Wt.y.toFixed(1)}`).join(" "))}function Te(gt,xt){const ht=o.getBoundingClientRect();tt.x=(gt-ht.left)/ht.width*2-1,tt.y=-((xt-ht.top)/ht.height)*2+1,N.setFromCamera(tt,m);const Wt=N.intersectObjects(Vt().map(Dt=>Dt.mesh));if(!Wt.length)return null;const bt=Wt[0].object.userData.frame;return x[bt]??null}function le(gt){r.current.entered&&(r.current.page==="practice"||r.current.page==="contact"||(D=!0,F=0,P=0,L=gt.clientX,O=gt.clientY,o.setPointerCapture?.(gt.pointerId)))}function tn(gt){if(!D){const Dt=r.current.entered?Te(gt.clientX,gt.clientY):null,C=Vt();E=Dt?C.indexOf(Dt):-1,o.classList.toggle("pointing",E>=0);return}const xt=gt.clientX-L,ht=gt.clientY-O;if(L=gt.clientX,O=gt.clientY,F+=Math.abs(xt)+Math.abs(ht),P+=xt,F<6||Wi())return;const Wt=r.current.page==="works"&&r.current.focus<0;T.yaw-=xt*(Wt?.0032:.0024),T.pitch-=ht*.0018;const bt=Wt?.92:.55;T.yaw=Math.max(-bt,Math.min(bt,T.yaw)),T.pitch=Math.max(-.35,Math.min(.35,T.pitch)),Wt&&F>28&&(et=!0)}function Ke(gt){if(D){if(D=!1,F<8){const xt=Te(gt.clientX,gt.clientY);if(!xt)return;r.current.focus===xt.index&&(r.current.page==="works"&&xt.group==="work"||r.current.page==="about"&&xt.group==="about")?u.current.onOpen(xt.group,xt.index):u.current.onFrame(xt.group,xt.index);return}Wi()&&Math.abs(P)>36&&u.current.onStep(P<0?1:-1)}}function en(gt){const xt=r.current.page;if(!r.current.entered||xt==="practice"||xt==="contact"||gt.target?.closest?.(".panel, .note"))return;gt.preventDefault(),M+=gt.deltaY;const ht=Math.abs(gt.deltaY)>40?40:80;if(Math.abs(M)<ht)return;const Wt=M>0?1:-1;M=0,u.current.onStep(Wt)}function pn(){Ct()}let mn=performance.now();function q(gt){if(!_)return;const xt=Math.min(.05,(gt-mn)/1e3);mn=gt,wt(xt),d.render(g,m),re(),v=requestAnimationFrame(q)}o.addEventListener("pointerdown",le),o.addEventListener("pointermove",tn),window.addEventListener("pointerup",Ke),window.addEventListener("wheel",en,{passive:!1}),window.addEventListener("resize",pn);function An(gt){console.error(gt),u.current.onFail()}return(async()=>{try{const gt=await HC();if(await Promise.race([document.fonts.ready,new Promise(Dt=>window.setTimeout(Dt,2200))]),!_)return;Al.forEach((Dt,C)=>{ut(wC(Dt,C),"work",C,Dt.name,zC)}),tp.forEach((Dt,C)=>{const y=LC(C,gt),K=3.2*(y.height/kc);ut(y,"about",C,Dt,K)}),Ct();const xt=r.current.page,ht=r.current.focus,Wt=w(xt,ht,!1),bt=J(Wt.pos,Wt.look);S.x=Wt.pos[0],S.y=Wt.pos[1],S.z=Wt.pos[2],S.yaw=bt.yaw,S.pitch=bt.pitch,R=`${xt}|${ht}|false|${Wi()?1:0}`,v=requestAnimationFrame(q)}catch(gt){An(gt)}})(),{dispose(){_=!1,cancelAnimationFrame(v),o.removeEventListener("pointerdown",le),o.removeEventListener("pointermove",tn),window.removeEventListener("pointerup",Ke),window.removeEventListener("wheel",en),window.removeEventListener("resize",pn),h.disconnect(),B.remove();for(const gt of x)gt.texture.dispose(),gt.mesh.geometry.dispose(),gt.mesh.material.dispose();d.dispose(),e.replaceChildren()}}}function HC(){return new Promise(o=>{const e=new Image;e.onload=()=>o(e),e.onerror=()=>o(null),e.src="/portrait.jpg"})}const Wp=X.jsx("svg",{viewBox:"0 0 18 20","aria-hidden":"true",children:X.jsx("path",{d:"M1.2 1.1 1.2 15.6 5.4 12.2 8.5 19.1 11.2 17.8 8.1 11.1 14.6 11.1 Z"})});function GC(){const o=Av(window.location.hash),e=oe.useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches),[i,r]=oe.useState(o?.page??"about"),[u,f]=oe.useState(()=>vl(o?.page??"about")),[d,h]=oe.useState(!!o||e.current),[g,m]=oe.useState(!o&&!e.current),[x,_]=oe.useState(!1),[v,T]=oe.useState(!1),[R,U]=oe.useState(!1),[S,E]=oe.useState(!1),[D,F]=oe.useState(o?.caseId??Qn[0].id),[L,O]=oe.useState(Wi),[P,M]=oe.useState(""),[N,tt]=oe.useState(!1),[k,Y]=oe.useState(()=>document.documentElement.dataset.theme==="dark"?"dark":"light"),$=oe.useRef({page:i,focus:u,entered:d});$.current={page:i,focus:u,entered:d};const lt=oe.useRef(i);lt.current=i;const H=oe.useRef(R);H.current=R;const et=oe.useRef(D);et.current=D;const W=oe.useRef(null),B=oe.useRef(null),dt=oe.useRef(null),nt=oe.useRef(null),ut=oe.useRef(0),At=oe.useRef({onFrame:()=>{},onOpen:()=>{},onStep:()=>{},onFail:()=>{}}),kt=oe.useRef({enter:()=>{},go:(Ut,mt)=>{},step:Ut=>{}});function ie(){$.current.entered||(_(!0),window.setTimeout(()=>{m(!1),h(!0)},e.current?0:420))}function w(Ut,mt){window.clearTimeout(ut.current),U(!1);const Nt=mt??vl(Ut),re=()=>{r(Ut),f(Nt);const ue=Ut==="practice"?`#practice/${et.current}`:`#${Ut}`;history.replaceState(null,"",ue)};if(Ut===lt.current){f(Nt);return}if(e.current){re();return}T(!0),ut.current=window.setTimeout(()=>{re(),requestAnimationFrame(()=>requestAnimationFrame(()=>T(!1)))},200)}function J(Ut){U(!1);const mt=lt.current;if(mt==="practice"){F(re=>{const ue=Qn.findIndex(Te=>Te.id===re),Ye=Math.max(0,Math.min(Qn.length-1,ue+Ut)),Re=Qn[Ye].id;return history.replaceState(null,"",`#practice/${Re}`),Re});return}if(mt!=="works"&&mt!=="about")return;const Nt=mt==="works"?Al.length:tp.length;f(re=>{const ue=Wi()?0:-1;return mt==="works"&&Ut>0&&re===Nt-1?ue:Math.max(ue,Math.min(Nt-1,re+Ut))})}kt.current={enter:ie,go:w,step:J},At.current.onFrame=(Ut,mt)=>f(mt),At.current.onOpen=(Ut,mt)=>{if(Ut!=="work")return;const Nt=Al[mt]?.dest;Nt&&(Nt.caseId&&(et.current=Nt.caseId,F(Nt.caseId)),w(Nt.page,Nt.focus))},At.current.onStep=Ut=>J(Ut),At.current.onFail=()=>{E(!0),h(!0),m(!1)},oe.useEffect(()=>{const Ut=W.current,mt=B.current,Nt=dt.current;if(!Ut||!mt||!Nt||S)return;const re=BC(Ut,mt,Nt,$,At);return()=>re.dispose()},[S]),oe.useEffect(()=>{const Ut=()=>{const mt=Av(window.location.hash);mt&&(r(mt.page),h(!0),m(!1),mt.caseId&&F(mt.caseId),f(vl(mt.page)))};return window.addEventListener("hashchange",Ut),()=>window.removeEventListener("hashchange",Ut)},[]),oe.useEffect(()=>{const Ut=Nt=>{const re=Nt.target?.tagName;if(!(re==="INPUT"||re==="TEXTAREA"||re==="SELECT")){if(!$.current.entered){(Nt.key==="Enter"||Nt.key===" ")&&(Nt.preventDefault(),kt.current.enter());return}if(Nt.key==="Escape"){if(H.current){Mt();return}$.current.page==="practice"||$.current.page==="contact"?kt.current.go("about"):f(vl($.current.page));return}(Nt.key==="ArrowRight"||Nt.key==="ArrowDown")&&kt.current.step(1),(Nt.key==="ArrowLeft"||Nt.key==="ArrowUp")&&kt.current.step(-1)}},mt=()=>O(Wi());return window.addEventListener("keydown",Ut),window.addEventListener("resize",mt),()=>{window.removeEventListener("keydown",Ut),window.removeEventListener("resize",mt)}},[]),oe.useEffect(()=>{document.body.classList.toggle("fine",window.matchMedia("(pointer: fine)").matches&&!S),document.body.classList.toggle("fallback",S);const Ut=re=>{nt.current?.style.setProperty("--x",`${re.clientX}px`),nt.current?.style.setProperty("--y",`${re.clientY}px`),tt(!0)},mt=()=>nt.current?.classList.add("click"),Nt=()=>nt.current?.classList.remove("click");return window.addEventListener("pointermove",Ut),window.addEventListener("pointerdown",mt),window.addEventListener("pointerup",Nt),()=>{document.body.classList.remove("fine","fallback"),window.removeEventListener("pointermove",Ut),window.removeEventListener("pointerdown",mt),window.removeEventListener("pointerup",Nt)}},[S]),oe.useEffect(()=>{d&&M(i==="works"?u<0?"Overview of the work":Al[u]?.name??"Works":i==="about"?u<0?"About":tp[u]??"About":i==="practice"?Qn.find(Ut=>Ut.id===D)?.title??"Practice":"Contact")},[d,i,u,D]);function Mt(){U(!1)}function wt(Ut){document.documentElement.dataset.theme=Ut,document.documentElement.style.colorScheme=Ut,document.querySelector('meta[name="theme-color"]')?.setAttribute("content",Ut==="dark"?"#141414":"#F5F5F5");try{localStorage.setItem("ankit-theme",Ut)}catch{}Y(Ut)}const Ct=Tv.find(Ut=>Ut.id===i)?.title??"About",Vt=Qn.find(Ut=>Ut.id===D)??Qn[0];return X.jsxs("div",{className:S?"gallery failed":"gallery",children:[X.jsx("canvas",{ref:W,className:"scene","aria-hidden":S}),X.jsxs("svg",{ref:dt,className:"sel","aria-hidden":"true",children:[X.jsx("polygon",{id:"sel-hover",points:""}),X.jsx("polygon",{id:"sel-box",points:""})]}),X.jsx("div",{ref:B,className:"labels"}),X.jsx("div",{className:v?"veil on":"veil","aria-hidden":"true"}),X.jsxs("button",{className:"brand",type:"button",onClick:()=>w("about",vl("about")),children:["Ankit Sharma ",X.jsxs("span",{children:["/ ",Ct]})]}),X.jsxs("a",{className:d&&(i==="about"||i==="contact")?"mail on":"mail",href:`mailto:${ca}`,children:[X.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[X.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),X.jsx("path",{d:"m4 7 8 6 8-6"})]}),X.jsx("span",{className:"sr",children:"Email Ankit Sharma"})]}),X.jsx("p",{className:"sr","aria-live":"polite",children:P}),X.jsx(qC,{}),S?X.jsx(WC,{}):null,X.jsx(kC,{open:d&&i==="practice"&&!S,studyId:Vt.id,onPick:Ut=>{F(Ut),history.replaceState(null,"",`#practice/${Ut}`)}}),X.jsx(XC,{open:d&&i==="contact"&&!S}),X.jsxs("aside",{className:R?"note on":"note","aria-label":"How this works",children:[X.jsx("span",{className:"env-back","aria-hidden":"true"}),X.jsx("div",{className:"slot",children:X.jsxs("div",{className:"letter",children:[X.jsx("h2",{children:"How this works"}),L?X.jsxs("p",{children:[X.jsx("b",{children:"Drag"})," left or right to move from frame to frame. ",X.jsx("b",{children:"Tap"})," a frame to bring it forward."]}):X.jsxs(X.Fragment,{children:[X.jsxs("p",{children:[X.jsx("b",{children:"Scroll"})," or use the ",X.jsx("b",{children:"arrow keys"})," to walk from frame to frame."]}),X.jsxs("p",{children:[X.jsx("b",{children:"Click"})," a frame to step up to it. ",X.jsx("b",{children:"Drag"})," left or right to look along both walls, ",X.jsx("b",{children:"Esc"})," to step back."]})]}),X.jsxs("p",{children:[X.jsx("b",{children:"Open"})," under a frame reads that piece of the practice."]}),X.jsxs("div",{className:"sign",children:[X.jsxs("div",{children:["Ankit Sharma",X.jsx("span",{children:Ga})]}),X.jsx("span",{className:"mark","aria-hidden":"true",children:"A"})]})]})}),X.jsx("div",{className:"env-front",children:X.jsx("button",{className:"note-ok",type:"button",onClick:Mt,children:"Got it"})})]}),X.jsx("nav",{className:"dock","aria-label":"Sections",children:X.jsxs("div",{className:"bar",children:[Tv.map(Ut=>X.jsx("button",{className:"tab",type:"button","aria-current":i===Ut.id?"page":void 0,onClick:()=>w(Ut.id),children:Ut.title},Ut.id)),X.jsx("span",{className:"sep","aria-hidden":"true"}),X.jsx("button",{className:"help",type:"button","aria-label":"How this works",onClick:()=>U(Ut=>!Ut),children:"?"}),X.jsx("button",{className:"help theme",type:"button","aria-pressed":k==="dark","aria-label":k==="dark"?"Switch to light mode":"Switch to dark mode",onClick:()=>wt(k==="dark"?"light":"dark"),children:k==="dark"?"Light":"Dark"})]})}),g?X.jsx(VC,{leaving:x,onEnter:ie}):null,d&&!S?X.jsxs("div",{ref:nt,className:N?"cur you on":"cur you","aria-hidden":"true",children:[Wp,X.jsx("b",{children:"You"})]}):null]})}function VC({onEnter:o,leaving:e}){const[i,r]=oe.useState({w:0,h:0,show:!1}),[u,f]=oe.useState(""),[d,h]=oe.useState(""),[g,m]=oe.useState("name"),[x,_]=oe.useState({x:24,y:36}),[v,T]=oe.useState({x:0,y:0,on:!1}),[R,U]=oe.useState(!1),[S,E]=oe.useState(5),D=oe.useRef([]),F=oe.useRef(o);F.current=o,oe.useEffect(()=>{let O=5;const P=window.setInterval(()=>{if(O-=1,O<=0){window.clearInterval(P),F.current();return}E(O)},1e3);return()=>window.clearInterval(P)},[]),oe.useEffect(()=>{const O=window.matchMedia("(prefers-reduced-motion: reduce)").matches,P=Math.min(window.innerWidth*.78,920),M=Math.min(Math.max(220,window.innerHeight*.38),380),N=(window.innerWidth-P)/2,tt=(window.innerHeight-M)/2-8,k=(H,et)=>{D.current.push(window.setTimeout(et,H))};if(O){r({w:P,h:M,show:!0}),f("Ankit Sharma"),h(Ga),m("none"),_({x:window.innerWidth*.62,y:window.innerHeight*.58});return}_({x:N,y:tt}),k(240,()=>r({w:0,h:0,show:!0}));const Y=performance.now()+320;let $=0;const lt=H=>{const et=Math.min(1,(H-Y)/680),W=1-(1-et)**3;r({w:P*W,h:M*W,show:!0}),_({x:N+P*W,y:tt+M*W}),et<1&&($=requestAnimationFrame(lt))};return k(320,()=>{$=requestAnimationFrame(lt)}),k(1120,()=>{m("name"),Ex("Ankit Sharma",38,f,D.current,()=>{m("role"),Ex(Ga,26,h,D.current,()=>{m("none"),U(!0),_({x:window.innerWidth/2,y:window.innerHeight/2}),k(180,()=>U(!1))})})}),()=>{cancelAnimationFrame($),D.current.forEach(H=>window.clearTimeout(H))}},[]);const L=`${Math.round(i.w)} × ${Math.round(i.h)}`;return X.jsxs("div",{className:e?"intro out":"intro",onClick:o,onPointerMove:O=>T({x:O.clientX,y:O.clientY,on:!0}),children:[X.jsxs("div",{className:i.show?"iframe show":"iframe",style:{width:i.w,height:i.h},"aria-hidden":"true",children:[X.jsx("span",{className:"flabel",children:"Ankit Sharma"}),X.jsx("i",{className:"hd-abs tl"}),X.jsx("i",{className:"hd-abs tr"}),X.jsx("i",{className:"hd-abs bl"}),X.jsx("i",{className:"hd-abs br"}),X.jsxs("div",{className:"itext",children:[X.jsxs("strong",{children:[u,g==="name"?X.jsx("i",{className:"caret"}):null]}),X.jsxs("em",{children:[d,g==="role"?X.jsx("i",{className:"caret"}):null]})]}),i.show?X.jsx("span",{className:"isize",children:L}):null]}),X.jsxs("div",{className:R?"cur ankit click":"cur ankit on",style:{"--x":`${x.x}px`,"--y":`${x.y}px`},children:[Wp,X.jsx("b",{children:"Ankit"})]}),X.jsxs("div",{className:v.on?"cur you on":"cur you",style:{"--x":`${v.x||window.innerWidth*.72}px`,"--y":`${v.y||window.innerHeight*.7}px`},children:[Wp,X.jsx("b",{children:"You"})]}),X.jsx("button",{className:"skip",type:"button","aria-label":`About opens in ${S} seconds`,onClick:O=>{O.stopPropagation(),o()},children:S})]})}function Ex(o,e,i,r,u){let f=0;const d=()=>{f+=1,i(o.slice(0,f)),f<o.length?r.push(window.setTimeout(d,e)):u()};r.push(window.setTimeout(d,e))}function kC({open:o,studyId:e,onPick:i}){const r=Qn.find(d=>d.id===e)??Qn[0],u=Qn.findIndex(d=>d.id===r.id),f=Qn[u+1];return X.jsxs("section",{className:o?"panel on":"panel","aria-label":"Practice",hidden:!o,children:[X.jsx("span",{className:"flabel",children:"Practice"}),X.jsx("i",{className:"hd-abs tl"}),X.jsx("i",{className:"hd-abs tr"}),X.jsx("i",{className:"hd-abs bl"}),X.jsx("i",{className:"hd-abs br"}),X.jsxs("div",{className:"cs",children:[X.jsxs("aside",{className:"idx",children:[X.jsxs("div",{className:"idx-head",children:[X.jsx("h2",{children:"Practice"}),X.jsx("p",{children:"Work you can put on a release checklist."})]}),X.jsx("ul",{className:"list",children:Qn.map(d=>X.jsx("li",{children:X.jsxs("button",{className:"it",type:"button","aria-current":d.id===r.id,onClick:()=>i(d.id),children:[X.jsx("span",{className:"n",children:d.n}),X.jsxs("span",{children:[X.jsx("b",{children:d.title}),X.jsx("small",{children:d.small})]})]})},d.id))})]}),X.jsx("div",{className:"view",children:X.jsxs("article",{className:"case",children:[X.jsxs("div",{className:"eyebrow",children:["Case ",r.n," ",X.jsx("i",{children:r.small})]}),X.jsx("h1",{children:r.title}),X.jsx("p",{className:"lede",children:r.lede}),X.jsx("p",{className:"intro-copy",children:r.intro}),X.jsx("dl",{className:"facts",children:r.facts.map(d=>X.jsxs("div",{children:[X.jsx("dt",{children:d.dt}),X.jsxs("dd",{children:[d.dd,d.small?X.jsx("small",{children:d.small}):null]})]},d.dt))}),X.jsxs("section",{className:"blk",children:[X.jsx("h3",{children:"The work"}),X.jsxs("div",{children:[X.jsx("ul",{className:"pts",children:r.points.map(d=>X.jsx("li",{children:d},d))}),X.jsx("div",{className:"chips",children:r.chips.map(d=>X.jsx("span",{className:"chip",children:d},d))})]})]}),X.jsxs("div",{className:"close-row",children:[X.jsx("p",{children:r.close}),f?X.jsxs("button",{className:"btn",type:"button",onClick:()=>i(f.id),children:["Next · ",f.title]}):X.jsx("a",{className:"btn dark",href:`mailto:${ca}`,children:"Email Ankit"})]}),X.jsx("div",{className:"faq",children:bx.map(d=>X.jsxs("details",{children:[X.jsx("summary",{children:d.q}),X.jsx("p",{children:d.a})]},d.q))})]})})]})]})}function XC({open:o}){const[e,i]=oe.useState("time"),r=oe.useRef(fE(8)).current,[u,f]=oe.useState(r[0]??""),[d,h]=oe.useState(bv[0]),[g,m]=oe.useState(""),[x,_]=oe.useState(""),[v,T]=oe.useState(""),[R,U]=oe.useState(""),[S,E]=oe.useState(""),D=oe.useRef(null);oe.useEffect(()=>{const O=D.current;if(!O||!o)return;const P=O.querySelector(`[data-v="${e}"]`),M=O.querySelector(".seg-thumb");!P||!M||(M.style.width=`${P.offsetWidth}px`,M.style.transform=`translateX(${P.offsetLeft}px)`)},[e,o]);function F(){const P=`Hello Ankit,

I would like to talk on ${u?`${Ac(u,{weekday:"long",day:"numeric",month:"long"})} at ${d} IST`:d}.

Nothing is booked until this email is sent.
`;window.location.href=`mailto:${ca}?subject=${encodeURIComponent("A time to talk")}&body=${encodeURIComponent(P)}`}function L(O){if(O.preventDefault(),!g.trim()){E("Add your name.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)){E("Add an email like name@site.com.");return}if(!v){E("Pick what you need.");return}E("");const P=`Name: ${g.trim()}
Email: ${x.trim()}
Need: ${v}

${R.trim()}`;window.location.href=`mailto:${ca}?subject=${encodeURIComponent(`Note from ${g.trim()}`)}&body=${encodeURIComponent(P)}`}return X.jsxs("section",{className:o?"panel on":"panel","aria-label":"Contact",hidden:!o,children:[X.jsx("span",{className:"flabel",children:"Contact"}),X.jsx("i",{className:"hd-abs tl"}),X.jsx("i",{className:"hd-abs tr"}),X.jsx("i",{className:"hd-abs bl"}),X.jsx("i",{className:"hd-abs br"}),X.jsxs("div",{className:"c-scroll",children:[X.jsxs("div",{className:"c-head",children:[X.jsxs("div",{children:[X.jsx("h2",{children:"Have a release to clear?"}),X.jsx("p",{children:"Consultations, pre-release clearance, or a Python sprint. Suggest a time, or send a note."})]}),X.jsx("a",{className:"mail-inline",href:`mailto:${ca}`,children:ca})]}),X.jsx("div",{className:"mode",children:X.jsxs("div",{className:"seg",ref:D,role:"tablist","aria-label":"How to get in touch",children:[X.jsx("span",{className:"seg-thumb","aria-hidden":"true"}),X.jsx("button",{type:"button",role:"tab","data-v":"time","aria-selected":e==="time",onClick:()=>i("time"),children:"Suggest a time"}),X.jsx("button",{type:"button",role:"tab","data-v":"note","aria-selected":e==="note",onClick:()=>i("note"),children:"Send a note"})]})}),e==="time"?X.jsxs("div",{className:"time-pane",children:[X.jsx("div",{className:"days",children:r.map(O=>X.jsxs("button",{className:"day",type:"button","aria-pressed":O===u,onClick:()=>f(O),children:[Ac(O,{weekday:"short"}),X.jsx("small",{children:Ac(O,{day:"numeric",month:"short"})})]},O))}),X.jsx("h3",{children:"Time, India Standard Time"}),X.jsx("div",{className:"times",children:bv.map(O=>X.jsx("button",{className:"time",type:"button","aria-pressed":O===d,onClick:()=>h(O),children:O},O))}),X.jsx("button",{className:"send",type:"button",onClick:F,children:"Email this time"}),X.jsxs("p",{className:"hint",children:["This opens your email to ",ca,". Nothing is held on a calendar until you send it. Replies usually land within 48 hours."]})]}):X.jsxs("form",{className:"note-pane",onSubmit:L,children:[X.jsxs("div",{className:"fields",children:[X.jsxs("div",{className:"field",children:[X.jsx("label",{htmlFor:"note-name",children:"Your name"}),X.jsx("input",{id:"note-name",value:g,onChange:O=>m(O.target.value),autoComplete:"name",maxLength:80})]}),X.jsxs("div",{className:"field",children:[X.jsx("label",{htmlFor:"note-email",children:"Your email"}),X.jsx("input",{id:"note-email",value:x,onChange:O=>_(O.target.value),autoComplete:"email",inputMode:"email",maxLength:120})]}),X.jsxs("div",{children:[X.jsx("span",{className:"legend",children:"What do you need"}),X.jsx("div",{className:"needs",style:{marginTop:8},children:lE.map(O=>X.jsx("button",{className:"need",type:"button","aria-pressed":v===O,onClick:()=>T(O),children:O},O))})]}),X.jsxs("div",{className:"field",children:[X.jsx("label",{htmlFor:"note-body",children:"About the release"}),X.jsx("textarea",{id:"note-body",value:R,onChange:O=>U(O.target.value),maxLength:800,placeholder:"What is shipping, and what is in the way"})]})]}),S?X.jsx("p",{className:"err",children:S}):null,X.jsx("button",{className:"send",type:"submit",children:"Send note"}),X.jsx("p",{className:"hint",children:"The note opens in your email app, addressed to Ankit. Pune, India."})]})]})]})}function WC(){return X.jsxs("main",{className:"fallback",children:[X.jsx("img",{className:"hero-img",src:"/portrait.jpg",alt:"Illustrated portrait of Ankit Sharma"}),X.jsx("h1",{children:"Ankit Sharma"}),X.jsxs("p",{className:"role",children:[Ga," · OSS compliance · Pune"]}),X.jsx("p",{children:"This browser could not start the 3D gallery. The same work is here as a page."}),X.jsxs("section",{children:[X.jsx("h2",{children:"About"}),X.jsxs("p",{children:["Ankit Sharma is a ",Ga," at Amdocs, based in Pune. For more than a decade he has practiced open-source compliance — Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology — turning license risk into something a release can ship."]}),X.jsx("p",{children:"“The best compliance review is the one developers don’t dread.”"})]}),X.jsxs("section",{children:[X.jsx("h2",{children:"Experience"}),bc.map(o=>X.jsxs("article",{children:[X.jsx("h3",{children:o.title}),X.jsxs("p",{className:"quiet",children:[o.company," · ",o.when]}),X.jsx("p",{children:o.body})]},o.company))]}),X.jsxs("section",{children:[X.jsx("h2",{children:"Practice"}),Qn.map(o=>X.jsxs("article",{children:[X.jsx("h3",{children:o.title}),X.jsx("p",{children:o.intro})]},o.id)),X.jsx("ol",{children:Yp.map(o=>X.jsxs("li",{children:[X.jsxs("b",{children:[o.title,"."]})," ",o.body]},o.n))})]}),X.jsxs("section",{children:[X.jsx("h2",{children:"Off the desk"}),Tx.map(o=>X.jsxs("article",{children:[X.jsx("h3",{children:o.title}),X.jsx("p",{children:o.body})]},o.title))]}),X.jsxs("section",{children:[X.jsx("h2",{children:"Contact"}),X.jsx("p",{children:X.jsx("a",{href:`mailto:${ca}`,children:ca})}),X.jsx("p",{className:"quiet",children:"Pune, India · replies within 48 hours"})]})]})}function qC(){return X.jsxs("div",{className:"sr",children:[X.jsxs("h1",{children:["Ankit Sharma, ",Ga]}),X.jsxs("p",{children:["Open-source compliance, Python, and AI-assisted review. Pune, India. ",ca,"."]}),Al.map(o=>X.jsxs("p",{children:[o.name,". ",o.body]},o.name)),Qn.map(o=>X.jsxs("p",{children:[o.title,". ",o.intro]},o.id)),bx.map(o=>X.jsxs("p",{children:[o.q," ",o.a]},o.q))]})}function YC(){return X.jsx(GC,{})}sE.createRoot(document.getElementById("root")).render(X.jsx(oe.StrictMode,{children:X.jsx(YC,{})}));
