(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var vh={exports:{}},gl={};var dv;function jM(){if(dv)return gl;dv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:d,ref:u!==void 0?u:null,props:f}}return gl.Fragment=e,gl.jsx=i,gl.jsxs=i,gl}var hv;function JM(){return hv||(hv=1,vh.exports=jM()),vh.exports}var q=JM(),xh={exports:{}},ce={};var pv;function $M(){if(pv)return ce;pv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),T=Symbol.iterator;function C(w){return w===null||typeof w!="object"?null:(w=T&&w[T]||w["@@iterator"],typeof w=="function"?w:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,E={};function D(w,tt,Mt){this.props=w,this.context=tt,this.refs=E,this.updater=Mt||U}D.prototype.isReactComponent={},D.prototype.setState=function(w,tt){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,tt,"setState")},D.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function H(){}H.prototype=D.prototype;function L(w,tt,Mt){this.props=w,this.context=tt,this.refs=E,this.updater=Mt||U}var O=L.prototype=new H;O.constructor=L,y(O,D.prototype),O.isPureReactComponent=!0;var I=Array.isArray;function M(){}var N={H:null,A:null,T:null,S:null},it=Object.prototype.hasOwnProperty;function X(w,tt,Mt){var Rt=Mt.ref;return{$$typeof:o,type:w,key:tt,ref:Rt!==void 0?Rt:null,props:Mt}}function Q(w,tt){return X(w.type,tt,w.props)}function nt(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function ht(w){var tt={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(Mt){return tt[Mt]})}var G=/\/+/g;function at(w,tt){return typeof w=="object"&&w!==null&&w.key!=null?ht(""+w.key):tt.toString(36)}function Y(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(M,M):(w.status="pending",w.then(function(tt){w.status==="pending"&&(w.status="fulfilled",w.value=tt)},function(tt){w.status==="pending"&&(w.status="rejected",w.reason=tt)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function W(w,tt,Mt,Rt,Ct){var Ht=typeof w;(Ht==="undefined"||Ht==="boolean")&&(w=null);var Nt=!1;if(w===null)Nt=!0;else switch(Ht){case"bigint":case"string":case"number":Nt=!0;break;case"object":switch(w.$$typeof){case o:case e:Nt=!0;break;case S:return Nt=w._init,W(Nt(w._payload),tt,Mt,Rt,Ct)}}if(Nt)return Ct=Ct(w),Nt=Rt===""?"."+at(w,0):Rt,I(Ct)?(Mt="",Nt!=null&&(Mt=Nt.replace(G,"$&/")+"/"),W(Ct,tt,Mt,"",function(Jt){return Jt})):Ct!=null&&(nt(Ct)&&(Ct=Q(Ct,Mt+(Ct.key==null||w&&w.key===Ct.key?"":(""+Ct.key).replace(G,"$&/")+"/")+Nt)),tt.push(Ct)),1;Nt=0;var St=Rt===""?".":Rt+":";if(I(w))for(var wt=0;wt<w.length;wt++)Rt=w[wt],Ht=St+at(Rt,wt),Nt+=W(Rt,tt,Mt,Ht,Ct);else if(wt=C(w),typeof wt=="function")for(w=wt.call(w),wt=0;!(Rt=w.next()).done;)Rt=Rt.value,Ht=St+at(Rt,wt++),Nt+=W(Rt,tt,Mt,Ht,Ct);else if(Ht==="object"){if(typeof w.then=="function")return W(Y(w),tt,Mt,Rt,Ct);throw tt=String(w),Error("Objects are not valid as a React child (found: "+(tt==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":tt)+"). If you meant to render a collection of children, use an array instead.")}return Nt}function gt(w,tt,Mt){if(w==null)return w;var Rt=[],Ct=0;return W(w,Rt,"","",function(Ht){return tt.call(Mt,Ht,Ct++)}),Rt}function et(w){if(w._status===-1){var tt=w._result,Mt=tt();Mt.then(function(Rt){(w._status===0||w._status===-1)&&(w._status=1,w._result=Rt,Mt.status===void 0&&(Mt.status="fulfilled",Mt.value=Rt))},function(Rt){(w._status===0||w._status===-1)&&(w._status=2,w._result=Rt,Mt.status===void 0&&(Mt.status="rejected",Mt.reason=Rt))}),w._status===-1&&(w._status=0,w._result=Mt)}if(w._status===1)return w._result.default;throw w._result}var _t=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var tt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(tt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function bt(w){var tt=N.T,Mt={};Mt.types=tt!==null?tt.types:null,N.T=Mt;try{var Rt=w(),Ct=N.S;Ct!==null&&Ct(Mt,Rt),typeof Rt=="object"&&Rt!==null&&typeof Rt.then=="function"&&Rt.then(M,_t)}catch(Ht){_t(Ht)}finally{tt!==null&&Mt.types!==null&&(tt.types=Mt.types),N.T=tt}}function Vt(w){var tt=N.T;if(tt!==null){var Mt=tt.types;Mt===null?tt.types=[w]:Mt.indexOf(w)===-1&&Mt.push(w)}else bt(Vt.bind(null,w))}var te={map:gt,forEach:function(w,tt,Mt){gt(w,function(){tt.apply(this,arguments)},Mt)},count:function(w){var tt=0;return gt(w,function(){tt++}),tt},toArray:function(w){return gt(w,function(tt){return tt})||[]},only:function(w){if(!nt(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ce.Activity=_,ce.Children=te,ce.Component=D,ce.Fragment=i,ce.Profiler=u,ce.PureComponent=L,ce.StrictMode=r,ce.Suspense=g,ce.ViewTransition=x,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,ce.__COMPILER_RUNTIME={__proto__:null,c:function(w){return N.H.useMemoCache(w)}},ce.addTransitionType=Vt,ce.cache=function(w){return function(){return w.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(w,tt,Mt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var Rt=y({},w.props),Ct=w.key;if(tt!=null)for(Ht in tt.key!==void 0&&(Ct=""+tt.key),tt)!it.call(tt,Ht)||Ht==="key"||Ht==="__self"||Ht==="__source"||Ht==="ref"&&tt.ref===void 0||(Rt[Ht]=tt[Ht]);var Ht=arguments.length-2;if(Ht===1)Rt.children=Mt;else if(1<Ht){for(var Nt=Array(Ht),St=0;St<Ht;St++)Nt[St]=arguments[St+2];Rt.children=Nt}return X(w.type,Ct,Rt)},ce.createContext=function(w){return w={$$typeof:d,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},ce.createElement=function(w,tt,Mt){var Rt,Ct={},Ht=null;if(tt!=null)for(Rt in tt.key!==void 0&&(Ht=""+tt.key),tt)it.call(tt,Rt)&&Rt!=="key"&&Rt!=="__self"&&Rt!=="__source"&&(Ct[Rt]=tt[Rt]);var Nt=arguments.length-2;if(Nt===1)Ct.children=Mt;else if(1<Nt){for(var St=Array(Nt),wt=0;wt<Nt;wt++)St[wt]=arguments[wt+2];Ct.children=St}if(w&&w.defaultProps)for(Rt in Nt=w.defaultProps,Nt)Ct[Rt]===void 0&&(Ct[Rt]=Nt[Rt]);return X(w,Ht,Ct)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(w){return{$$typeof:h,render:w}},ce.isValidElement=nt,ce.lazy=function(w){return{$$typeof:S,_payload:{_status:-1,_result:w},_init:et}},ce.memo=function(w,tt){return{$$typeof:p,type:w,compare:tt===void 0?null:tt}},ce.startTransition=bt,ce.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},ce.use=function(w){return N.H.use(w)},ce.useActionState=function(w,tt,Mt){return N.H.useActionState(w,tt,Mt)},ce.useCallback=function(w,tt){return N.H.useCallback(w,tt)},ce.useContext=function(w){return N.H.useContext(w)},ce.useDebugValue=function(){},ce.useDeferredValue=function(w,tt){return N.H.useDeferredValue(w,tt)},ce.useEffect=function(w,tt){return N.H.useEffect(w,tt)},ce.useEffectEvent=function(w){return N.H.useEffectEvent(w)},ce.useId=function(){return N.H.useId()},ce.useImperativeHandle=function(w,tt,Mt){return N.H.useImperativeHandle(w,tt,Mt)},ce.useInsertionEffect=function(w,tt){return N.H.useInsertionEffect(w,tt)},ce.useLayoutEffect=function(w,tt){return N.H.useLayoutEffect(w,tt)},ce.useMemo=function(w,tt){return N.H.useMemo(w,tt)},ce.useOptimistic=function(w,tt){return N.H.useOptimistic(w,tt)},ce.useReducer=function(w,tt,Mt){return N.H.useReducer(w,tt,Mt)},ce.useRef=function(w){return N.H.useRef(w)},ce.useState=function(w){return N.H.useState(w)},ce.useSyncExternalStore=function(w,tt,Mt){return N.H.useSyncExternalStore(w,tt,Mt)},ce.useTransition=function(){return N.H.useTransition()},ce.version="19.3.1",ce}var mv;function Xp(){return mv||(mv=1,xh.exports=$M()),xh.exports}var ie=Xp(),Sh={exports:{}},_l={},yh={exports:{}},Mh={};var gv;function tE(){return gv||(gv=1,(function(o){function e(Y,W){var gt=Y.length;Y.push(W);t:for(;0<gt;){var et=gt-1>>>1,_t=Y[et];if(0<u(_t,W))Y[et]=W,Y[gt]=_t,gt=et;else break t}}function i(Y){return Y.length===0?null:Y[0]}function r(Y){if(Y.length===0)return null;var W=Y[0],gt=Y.pop();if(gt!==W){Y[0]=gt;t:for(var et=0,_t=Y.length,bt=_t>>>1;et<bt;){var Vt=2*(et+1)-1,te=Y[Vt],w=Vt+1,tt=Y[w];if(0>u(te,gt))w<_t&&0>u(tt,te)?(Y[et]=tt,Y[w]=gt,et=w):(Y[et]=te,Y[Vt]=gt,et=Vt);else if(w<_t&&0>u(tt,gt))Y[et]=tt,Y[w]=gt,et=w;else break t}}return W}function u(Y,W){var gt=Y.sortIndex-W.sortIndex;return gt!==0?gt:Y.id-W.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],p=[],S=1,_=null,x=3,T=!1,C=!1,U=!1,y=!1,E=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,H=typeof setImmediate<"u"?setImmediate:null;function L(Y){for(var W=i(p);W!==null;){if(W.callback===null)r(p);else if(W.startTime<=Y)r(p),W.sortIndex=W.expirationTime,e(g,W);else break;W=i(p)}}function O(Y){if(U=!1,L(Y),!C)if(i(g)!==null)C=!0,I||(I=!0,nt());else{var W=i(p);W!==null&&at(O,W.startTime-Y)}}var I=!1,M=-1,N=5,it=-1;function X(){return y?!0:!(o.unstable_now()-it<N)}function Q(){if(y=!1,I){var Y=o.unstable_now();it=Y;var W=!0;try{t:{C=!1,U&&(U=!1,D(M),M=-1),T=!0;var gt=x;try{e:{for(L(Y),_=i(g);_!==null&&!(_.expirationTime>Y&&X());){var et=_.callback;if(typeof et=="function"){_.callback=null,x=_.priorityLevel;var _t=et(_.expirationTime<=Y);if(Y=o.unstable_now(),typeof _t=="function"){_.callback=_t,L(Y),W=!0;break e}_===i(g)&&r(g),L(Y)}else r(g);_=i(g)}if(_!==null)W=!0;else{var bt=i(p);bt!==null&&at(O,bt.startTime-Y),W=!1}}break t}finally{_=null,x=gt,T=!1}W=void 0}}finally{W?nt():I=!1}}}var nt;if(typeof H=="function")nt=function(){H(Q)};else if(typeof MessageChannel<"u"){var ht=new MessageChannel,G=ht.port2;ht.port1.onmessage=Q,nt=function(){G.postMessage(null)}}else nt=function(){E(Q,0)};function at(Y,W){M=E(function(){Y(o.unstable_now())},W)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(Y){switch(x){case 1:case 2:case 3:var W=3;break;default:W=x}var gt=x;x=W;try{return Y()}finally{x=gt}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Y,W){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var gt=x;x=Y;try{return W()}finally{x=gt}},o.unstable_scheduleCallback=function(Y,W,gt){var et=o.unstable_now();switch(typeof gt=="object"&&gt!==null?(gt=gt.delay,gt=typeof gt=="number"&&0<gt?et+gt:et):gt=et,Y){case 1:var _t=-1;break;case 2:_t=250;break;case 5:_t=1073741823;break;case 4:_t=1e4;break;default:_t=5e3}return _t=gt+_t,Y={id:S++,callback:W,priorityLevel:Y,startTime:gt,expirationTime:_t,sortIndex:-1},gt>et?(Y.sortIndex=gt,e(p,Y),i(g)===null&&Y===i(p)&&(U?(D(M),M=-1):U=!0,at(O,gt-et))):(Y.sortIndex=_t,e(g,Y),C||T||(C=!0,I||(I=!0,nt()))),Y},o.unstable_shouldYield=X,o.unstable_wrapCallback=function(Y){var W=x;return function(){var gt=x;x=W;try{return Y.apply(this,arguments)}finally{x=gt}}}})(Mh)),Mh}var _v;function eE(){return _v||(_v=1,yh.exports=tE()),yh.exports}var Eh={exports:{}},Bn={};var vv;function nE(){if(vv)return Bn;vv=1;var o=Xp();function e(S){var _="https://react.dev/errors/"+S;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)_+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+S+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(S,_,x){var T=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:T==null?null:T===d?d:""+T,children:S,containerInfo:_,implementation:x}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(S,_){if(S==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Bn.browser=function(S){return{$$typeof:f,_reason:S}},Bn.createPortal=function(S,_){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(S,_,null,x)},Bn.flushSync=function(S){var _=g.T,x=r.p;try{if(g.T=null,r.p=2,S)return S()}finally{g.T=_,r.p=x,r.d.f()}},Bn.preconnect=function(S,_){typeof S=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,r.d.C(S,_))},Bn.prefetchDNS=function(S){typeof S=="string"&&r.d.D(S)},Bn.preinit=function(S,_){if(typeof S=="string"&&_&&typeof _.as=="string"){var x=_.as,T=p(x,_.crossOrigin),C=typeof _.integrity=="string"?_.integrity:void 0,U=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;x==="style"?r.d.S(S,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:T,integrity:C,fetchPriority:U}):x==="script"&&r.d.X(S,{crossOrigin:T,integrity:C,fetchPriority:U,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Bn.preinitModule=function(S,_){if(typeof S=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var x=p(_.as,_.crossOrigin);r.d.M(S,{crossOrigin:x,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&r.d.M(S)},Bn.preload=function(S,_){if(typeof S=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var x=_.as,T=p(x,_.crossOrigin);r.d.L(S,x,{crossOrigin:T,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Bn.preloadModule=function(S,_){if(typeof S=="string")if(_){var x=p(_.as,_.crossOrigin);r.d.m(S,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:x,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else r.d.m(S)},Bn.requestFormReset=function(S){r.d.r(S)},Bn.unstable_batchedUpdates=function(S,_){return S(_)},Bn.useFormState=function(S,_,x){return g.H.useFormState(S,_,x)},Bn.useFormStatus=function(){return g.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var xv;function iE(){if(xv)return Eh.exports;xv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Eh.exports=nE(),Eh.exports}var Sv;function aE(){if(Sv)return _l;Sv=1;var o=eE(),e=Xp(),i=iE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return g(l),t;if(c===s)return g(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var m=!1,A=l.child;A;){if(A===a){m=!0,a=l,s=c;break}if(A===s){m=!0,s=l,a=c;break}A=A.sibling}if(!m){for(A=c.child;A;){if(A===a){m=!0,a=c,s=l;break}if(A===s){m=!0,s=c,a=l;break}A=A.sibling}if(!m)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function S(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=S(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function T(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function C(t){var n=[null,null],a=x(t);return a===null||U(n,t,a.child,{foundSelf:!1}),n}function U(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&U(t,n,a.child,s))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var E=null,D=null;function H(t,n,a){return t===a?!0:t===n?(E=t,!0):!1}function L(t,n,a){return t===a?(D=t,!1):t===n?(D!==null&&(E=t),!0):!1}function O(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var M=Object.assign,N=Symbol.for("react.element"),it=Symbol.for("react.transitional.element"),X=Symbol.for("react.portal"),Q=Symbol.for("react.fragment"),nt=Symbol.for("react.strict_mode"),ht=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),at=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),gt=Symbol.for("react.suspense_list"),et=Symbol.for("react.memo"),_t=Symbol.for("react.lazy"),bt=Symbol.for("react.activity"),Vt=Symbol.for("react.legacy_hidden"),te=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),tt=Symbol.for("react.recoverable"),Mt=Symbol.iterator;function Rt(t){return t===null||typeof t!="object"?null:(t=Mt&&t[Mt]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Symbol.for("react.client.reference");function Ht(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ct?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Q:return"Fragment";case ht:return"Profiler";case nt:return"StrictMode";case W:return"Suspense";case gt:return"SuspenseList";case bt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case X:return"Portal";case at:return t.displayName||"Context";case G:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case et:return n=t.displayName||null,n!==null?n:Ht(t.type)||"Memo";case _t:n=t._payload,t=t._init;try{return Ht(t(n))}catch{}}return null}var Nt=Array.isArray,St=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Jt={pending:!1,data:null,method:null,action:null},ae=[],Ye=-1;function ye(t){return{current:t}}function Me(t){0>Ye||(t.current=ae[Ye],ae[Ye]=null,Ye--)}function re(t,n){Ye++,ae[Ye]=t.current,t.current=n}var en=ye(null),Ze=ye(null),nn=ye(null),pn=ye(null);function mn(t,n){switch(re(nn,n),re(Ze,t),re(en,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?y_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=y_(n),t=M_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Me(en),re(en,t)}function Z(){Me(en),Me(Ze),Me(nn)}function yn(t){var n=t.memoizedState;n!==null&&(Qs._currentValue=n.memoizedState,re(pn,t)),n=en.current;var a=M_(n,t.type);n!==a&&(re(Ze,t),re(en,a))}function Ue(t){Ze.current===t&&(Me(en),Me(Ze)),pn.current===t&&(Me(pn),Qs._currentValue=Jt)}var Pe,Ft;function Ie(t){if(Pe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Pe=n&&n[1]||"",Ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Pe+t+Ft}var $t=!1;function se(t,n){if(!t||$t)return"";$t=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var Tt=function(){throw Error()};if(Object.defineProperty(Tt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Tt,[])}catch(Gt){var j=Gt}Reflect.construct(t,[],Tt)}else{try{Tt.call()}catch(Gt){j=Gt}Tt=!1;try{var lt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Tt=!0,new t}finally{Tt&&(lt!==void 0?Object.defineProperty(t.prototype,"props",lt):delete t.prototype.props)}}}else{try{throw Error()}catch(Gt){j=Gt}(Tt=t())&&typeof Tt.catch=="function"&&Tt.catch(function(){})}}catch(Gt){if(Gt&&j&&typeof Gt.stack=="string")return[Gt.stack,j.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),m=c[0],A=c[1];if(m&&A){var F=m.split(`
`),$=A.split(`
`);for(l=s=0;s<F.length&&!F[s].includes("DetermineComponentFrameRoot");)s++;for(;l<$.length&&!$[l].includes("DetermineComponentFrameRoot");)l++;if(s===F.length||l===$.length)for(s=F.length-1,l=$.length-1;1<=s&&0<=l&&F[s]!==$[l];)l--;for(;1<=s&&0<=l;s--,l--)if(F[s]!==$[l]){if(s!==1||l!==1)do if(s--,l--,0>l||F[s]!==$[l]){var ft=`
`+F[s].replace(" at new "," at ");return t.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",t.displayName)),ft}while(1<=s&&0<=l);break}}}finally{$t=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ie(a):""}function b(t,n){switch(t.tag){case 26:case 27:case 5:return Ie(t.type);case 16:return Ie("Lazy");case 13:return t.child!==n&&n!==null?Ie("Suspense Fallback"):Ie("Suspense");case 19:return Ie("SuspenseList");case 0:case 15:return se(t.type,!1);case 11:return se(t.type.render,!1);case 1:return se(t.type,!0);case 31:return Ie("Activity");case 30:return Ie("ViewTransition");default:return""}}function v(t){try{var n="",a=null;do n+=b(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var z=Object.prototype.hasOwnProperty,ct=o.unstable_scheduleCallback,K=o.unstable_cancelCallback,dt=o.unstable_shouldYield,yt=o.unstable_requestPaint,B=o.unstable_now,ut=o.unstable_getCurrentPriorityLevel,At=o.unstable_ImmediatePriority,P=o.unstable_UserBlockingPriority,vt=o.unstable_NormalPriority,xt=o.unstable_LowPriority,Lt=o.unstable_IdlePriority,Ut=o.log,It=o.unstable_setDisableYieldValue,jt=null,ne=null;function Dt(t){if(typeof Ut=="function"&&It(t),ne&&typeof ne.setStrictMode=="function")try{ne.setStrictMode(jt,t)}catch{}}var qt=Math.clz32?Math.clz32:Fe,he=Math.log,kt=Math.LN2;function Fe(t){return t>>>=0,t===0?32:31-(he(t)/kt|0)|0}var an=256,li=262144,Nr=4194304;function Oi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function us(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var A=s&134217727;return A!==0?(s=A&~c,s!==0?l=Oi(s):(m&=A,m!==0?l=Oi(m):a||(a=A&~t,a!==0&&(l=Oi(a))))):(A=s&~c,A!==0?l=Oi(A):m!==0?l=Oi(m):a||(a=s&~t,a!==0&&(l=Oi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function ka(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Eo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-qt(a),l=1<<s;n|=t[s],a&=~l}return n}function ga(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cs(){var t=Nr;return Nr<<=1,(Nr&62914560)===0&&(Nr=4194304),t}function fs(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Xa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ds(t,n,a,s,l,c){var m=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,F=t.expirationTimes,$=t.hiddenUpdates;for(a=m&~a;0<a;){var ft=31-qt(a),Tt=1<<ft;A[ft]=0,F[ft]=-1;var j=$[ft];if(j!==null)for($[ft]=null,ft=0;ft<j.length;ft++){var lt=j[ft];lt!==null&&(lt.lane&=-536870913)}a&=~Tt}s!==0&&To(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~n))}function To(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-qt(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function bo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-qt(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function Wa(t,n){var a=n&-n;return a=(a&42)!==0?1:Ao(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ao(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function hs(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ro(){var t=wt.p;return t!==0?t:(t=window.event,t===void 0?32:rv(t.type))}function Il(t,n){var a=wt.p;try{return wt.p=t,n()}finally{wt.p=a}}var Pi=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Pi,Ln="__reactProps$"+Pi,R="__reactContainer$"+Pi,V="__reactEvents$"+Pi,pt="__reactListeners$"+Pi,st="__reactHandles$"+Pi,ot="__reactResources$"+Pi,Ot="__reactMarker$"+Pi,Wt="__reactLoad$"+Pi;function Pt(t){delete t[Mn],delete t[Ln],delete t[pt],delete t[st]}function Bt(t){var n;if(n=t[Mn])return n;for(var a=t.parentNode;a;){if(n=a[R]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=B_(t);t!==null;){if(a=t[Mn])return a;t=B_(t)}return n}t=a,a=t.parentNode}return null}function Zt(t){if(t=t[Mn]||t[R]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function oe(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function pe(t){var n=t[ot];return n||(n=t[ot]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function zt(t){t[Ot]=!0}function xe(t){t[Wt]=void 0}var rn=new Set,Ve={};function Re(t,n){sn(t,n),sn(t+"Capture",n)}function sn(t,n){for(Ve[t]=n,t=0;t<n.length;t++)rn.add(n[t])}var Kt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},Ne={};function _a(t){return z.call(Ne,t)?!0:z.call(Rn,t)?!1:Kt.test(t)?Ne[t]=!0:(Rn[t]=!0,!1)}var ue=!1;function Dr(){var t=ue;return ue=!1,t}function ui(t,n,a){if(_a(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function yi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function me(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ze(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $e(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(m){a=""+m,c.call(this,m)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function ln(t){if(!t._valueTracker){var n=jn(t)?"checked":"value";t._valueTracker=$e(t,n,""+t[n])}}function Mi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=jn(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Fl=/[\n"\\]/g;function Ei(t){return t.replace(Fl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Zc(t,n,a,s,l,c,m,A){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ze(n)):t.value!==""+ze(n)&&(t.value=""+ze(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?Kc(t,ze(t.value)):Kc(t,ze(n)):a!=null?Kc(t,ze(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+ze(A):t.removeAttribute("name")}function cm(t,n,a,s,l,c,m,A){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){ln(t);return}a=a!=null?""+ze(a):"",n=n!=null?""+ze(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=A?t.checked:!!s,t.defaultChecked=!!s,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),ln(t)}function Kc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ps(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ze(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function fm(t,n,a){if(n!=null&&(n=""+ze(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ze(a):""}function dm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Nt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ze(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),ln(t)}function ms(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var xS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function hm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||xS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function pm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ue=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(hm(t,l,s),ue=!0)}else for(var c in n)n.hasOwnProperty(c)&&hm(t,c,n[c])}function Qc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var SS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zl(t){return yS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Qi(){}var jc=null;function Jc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var gs=null,_s=null;function mm(t){var n=Zt(t);if(n&&(t=n.stateNode)){var a=t[Ln]||null;t:switch(t=n.stateNode,n.type){case"input":if(Zc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ei(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Ln]||null;if(!l)throw Error(r(90));Zc(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Mi(s)}break t;case"textarea":fm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ps(t,!!a.multiple,n,!1)}}}var $c=!1;function gm(t,n,a){if($c)return t(n,a);$c=!0;try{var s=t(n);return s}finally{if($c=!1,(gs!==null||_s!==null)&&(zu(),gs&&(n=gs,t=_s,_s=gs=null,mm(n),t)))for(n=0;n<t.length;n++)mm(t[n])}}function Co(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ln]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tf=!1;if(va)try{var wo={};Object.defineProperty(wo,"passive",{get:function(){tf=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{tf=!1}var qa=null,ef=null,Bl=null;function _m(){if(Bl)return Bl;var t,n=ef,a=n.length,s,l="value"in qa?qa.value:qa.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var m=a-t;for(s=1;s<=m&&n[a-s]===l[c-s];s++);return Bl=l.slice(t,1<s?1-s:void 0)}function Hl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Gl(){return!0}function vm(){return!1}function Wn(t){function n(a,s,l,c,m){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(c):c[A]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Gl:vm,this.isPropagationStopped=vm,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),n}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vl=Wn(Ya),No=M({},Ya,{view:0,detail:0}),MS=Wn(No),nf,af,Do,kl=M({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(nf=t.screenX-Do.screenX,af=t.screenY-Do.screenY):af=nf=0,Do=t),nf)},movementY:function(t){return"movementY"in t?t.movementY:af}}),xm=Wn(kl),ES=M({},kl,{dataTransfer:0}),TS=Wn(ES),bS=M({},No,{relatedTarget:0}),rf=Wn(bS),AS=M({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),RS=Wn(AS),CS=M({},Ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),wS=Wn(CS),NS=M({},Ya,{data:0}),Sm=Wn(NS),DS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},US={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},LS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function OS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=LS[t])?!!n[t]:!1}function sf(){return OS}var PS=M({},No,{key:function(t){if(t.key){var n=DS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?US[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sf,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),IS=Wn(PS),FS=M({},kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ym=Wn(FS),zS=M({},Ya,{submitter:0}),BS=Wn(zS),HS=M({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sf}),GS=Wn(HS),VS=M({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),kS=Wn(VS),XS=M({},kl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),WS=Wn(XS),qS=M({},Ya,{newState:0,oldState:0,source:0}),YS=Wn(qS),ZS=[9,13,27,32],of=va&&"CompositionEvent"in window,Uo=null;va&&"documentMode"in document&&(Uo=document.documentMode);var KS=va&&"TextEvent"in window&&!Uo,Mm=va&&(!of||Uo&&8<Uo&&11>=Uo),Em=" ",Tm=!1;function bm(t,n){switch(t){case"keyup":return ZS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Am(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var vs=!1;function QS(t,n){switch(t){case"compositionend":return Am(n);case"keypress":return n.which!==32?null:(Tm=!0,Em);case"textInput":return t=n.data,t===Em&&Tm?null:t;default:return null}}function jS(t,n){if(vs)return t==="compositionend"||!of&&bm(t,n)?(t=_m(),Bl=ef=qa=null,vs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Mm&&n.locale!=="ko"?null:n.data;default:return null}}var JS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!JS[t.type]:n==="textarea"}function Cm(t,n,a,s){gs?_s?_s.push(s):_s=[s]:gs=s,n=Xu(n,"onChange"),0<n.length&&(a=new Vl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Lo=null,Oo=null;function $S(t){m_(t,0)}function Xl(t){var n=oe(t);if(Mi(n))return t}function wm(t,n){if(t==="change")return n}var Nm=!1;if(va){var lf;if(va){var uf="oninput"in document;if(!uf){var Dm=document.createElement("div");Dm.setAttribute("oninput","return;"),uf=typeof Dm.oninput=="function"}lf=uf}else lf=!1;Nm=lf&&(!document.documentMode||9<document.documentMode)}function Um(){Lo&&(Lo.detachEvent("onpropertychange",Lm),Oo=Lo=null)}function Lm(t){if(t.propertyName==="value"&&Xl(Oo)){var n=[];Cm(n,Oo,t,Jc(t)),gm($S,n)}}function ty(t,n,a){t==="focusin"?(Um(),Lo=n,Oo=a,Lo.attachEvent("onpropertychange",Lm)):t==="focusout"&&Um()}function ey(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xl(Oo)}function ny(t,n){if(t==="click")return Xl(n)}function iy(t,n){if(t==="input"||t==="change")return Xl(n)}function ay(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ci=typeof Object.is=="function"?Object.is:ay;function Po(t,n){if(ci(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!z.call(n,l)||!ci(t[l],n[l]))return!1}return!0}function cf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Om(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Pm(t,n){var a=Om(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Om(a)}}function Im(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Im(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Fm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=cf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=cf(t.document)}return n}function ff(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var ry=va&&"documentMode"in document&&11>=document.documentMode,xs=null,df=null,Io=null,hf=!1;function zm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hf||xs==null||xs!==cf(s)||(s=xs,"selectionStart"in s&&ff(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Io&&Po(Io,s)||(Io=s,s=Xu(df,"onSelect"),0<s.length&&(n=new Vl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=xs)))}function Ur(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ss={animationend:Ur("Animation","AnimationEnd"),animationiteration:Ur("Animation","AnimationIteration"),animationstart:Ur("Animation","AnimationStart"),transitionrun:Ur("Transition","TransitionRun"),transitionstart:Ur("Transition","TransitionStart"),transitioncancel:Ur("Transition","TransitionCancel"),transitionend:Ur("Transition","TransitionEnd")},pf={},Bm={};va&&(Bm=document.createElement("div").style,"AnimationEvent"in window||(delete Ss.animationend.animation,delete Ss.animationiteration.animation,delete Ss.animationstart.animation),"TransitionEvent"in window||delete Ss.transitionend.transition);function Lr(t){if(pf[t])return pf[t];if(!Ss[t])return t;var n=Ss[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Bm)return pf[t]=n[a];return t}var Hm=Lr("animationend"),Gm=Lr("animationiteration"),Vm=Lr("animationstart"),sy=Lr("transitionrun"),oy=Lr("transitionstart"),ly=Lr("transitioncancel"),km=Lr("transitionend"),Xm=new Map,mf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mf.push("scrollEnd");function Ii(t,n){Xm.set(t,n),Re(n,[t])}var uy=0;function xa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Hi.identifierPrefix;var a=uy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Wm(t){if(t==null||typeof t=="string")return t;var n=null,a=Hs;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function Sa(t,n){return t=Wm(t),n=Wm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Wl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ti=[],ys=0,gf=0;function ql(){for(var t=ys,n=gf=ys=0;n<t;){var a=Ti[n];Ti[n++]=null;var s=Ti[n];Ti[n++]=null;var l=Ti[n];Ti[n++]=null;var c=Ti[n];if(Ti[n++]=null,s!==null&&l!==null){var m=s.pending;m===null?l.next=l:(l.next=m.next,m.next=l),s.pending=l}c!==0&&qm(a,l,c)}}function Yl(t,n,a,s){Ti[ys++]=t,Ti[ys++]=n,Ti[ys++]=a,Ti[ys++]=s,gf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function _f(t,n,a,s){return Yl(t,n,a,s),Zl(t)}function Or(t,n){return Yl(t,null,null,n),Zl(t)}function qm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-qt(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function Zl(t){if(50<al)throw al=0,Fu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ms={};function cy(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,n,a,s){return new cy(t,n,a,s)}function vf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ya(t,n){var a=t.alternate;return a===null?(a=Jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Ym(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Kl(t,n,a,s,l,c){var m=0;if(s=t,typeof s=="function")vf(s)&&(m=1);else if(typeof s=="string")m=zM(t,a,en.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case bt:return t=Jn(31,a,n,l),t.elementType=bt,t.lanes=c,t;case Q:return Pr(a.children,l,c,n);case nt:m=8,l|=24;break;case ht:return t=Jn(12,a,n,l|2),t.elementType=ht,t.lanes=c,t;case W:return t=Jn(13,a,n,l),t.elementType=W,t.lanes=c,t;case gt:return t=Jn(19,a,n,l),t.elementType=gt,t.lanes=c,t;case Vt:case w:return t=l|32,t=Jn(30,a,n,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case at:m=10;break t;case G:m=9;break t;case Y:m=11;break t;case et:m=14;break t;case _t:m=16,s=null;break t}m=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Jn(m,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function Pr(t,n,a,s){return t=Jn(7,t,s,n),t.lanes=a,t}function xf(t,n,a){return t=Jn(6,t,null,n),t.lanes=a,t}function Zm(t){var n=Jn(18,null,null,0);return n.stateNode=t,n}function Sf(t,n,a){return n=Jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Km=new WeakMap;function bi(t,n){if(typeof t=="object"&&t!==null){var a=Km.get(t);return a!==void 0?a:(n={value:t,source:n,stack:v(n)},Km.set(t,n),n)}return{value:t,source:n,stack:v(n)}}var Es=[],Ts=0,Ql=null,Fo=0,Ai=[],Ri=0,Za=null,ji=1,Ji="";function Ma(t,n){Es[Ts++]=Fo,Es[Ts++]=Ql,Ql=t,Fo=n}function Qm(t,n,a){Ai[Ri++]=ji,Ai[Ri++]=Ji,Ai[Ri++]=Za,Za=t;var s=ji;t=Ji;var l=32-qt(s)-1;s&=~(1<<l),a+=1;var c=32-qt(n)+l;if(30<c){var m=l-l%5;c=(s&(1<<m)-1).toString(32),s>>=m,l-=m,ji=1<<32-qt(n)+l|a<<l|s,Ji=c+t}else ji=1<<c|a<<l|s,Ji=t}function jl(t){t.return!==null&&(Ma(t,1),Qm(t,1,0))}function yf(t){for(;t===Ql;)Ql=Es[--Ts],Es[Ts]=null,Fo=Es[--Ts],Es[Ts]=null;for(;t===Za;)Za=Ai[--Ri],Ai[Ri]=null,Ji=Ai[--Ri],Ai[Ri]=null,ji=Ai[--Ri],Ai[Ri]=null}function jm(t,n){Ai[Ri++]=ji,Ai[Ri++]=Ji,Ai[Ri++]=Za,ji=n.id,Ji=n.overflow,Za=t}var Cn=null,je=null,Se=!1,Ka=null,Ci=!1,Mf=Error(r(519));function Qa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zo(bi(n,t)),Mf}function Jm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Mn]=t,n[Ln]=s,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<sl.length;a++)Te(sl[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),cm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),dm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||x_(n.textContent,a)?(s.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),s.onScroll!=null&&Te("scroll",n),s.onScrollEnd!=null&&Te("scrollend",n),s.onClick!=null&&(n.onclick=Qi),n=!0):n=!1,n||Qa(t,!0)}function Jl(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:Cn=Cn.return}}function bs(t){if(t!==Cn)return!1;if(!Se)return Jl(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Jd(t.type,t.memoizedProps)),a=!a),a&&je&&Qa(t),Jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));je=z_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));je=z_(t)}else n===27?(n=je,dr(t.type)?(t=oh,oh=null,je=t):je=n):je=Cn?Ni(t.stateNode.nextSibling):null;return!0}function Ir(){je=Cn=null,Se=!1}function Ef(){var t=Ka;return t!==null&&(ei===null?ei=t:ei.push.apply(ei,t),Ka=null),t}function zo(t){Ka===null?Ka=[t]:Ka.push(t)}var Tf=ye(null),Fr=null,Ea=null;function ja(t,n,a){re(Tf,n._currentValue),n._currentValue=a}function Ta(t){t._currentValue=Tf.current,Me(Tf)}function $l(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function bf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var A=c;c=l;for(var F=0;F<n.length;F++)if(A.context===n[F]){c.lanes|=a,A=c.alternate,A!==null&&(A.lanes|=a),$l(c.return,a,t),s||(m=null);break t}c=A.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(r(341));m.lanes|=a,c=m.alternate,c!==null&&(c.lanes|=a),$l(m,a,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,m=l.alternate,m!==null&&(m.lanes|=a),$l(l.return,a,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function zr(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(r(387));if(m=m.memoizedProps,m!==null){var A=l.type;ci(l.pendingProps.value,m.value)||(t!==null?t.push(A):t=[A])}}else if(l===pn.current){if(m=l.alternate,m===null)throw Error(r(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Qs):t=[Qs])}l=l.return}return t!==null&&bf(n,t,a,s),n.flags|=262144,t!==null}function tu(t){for(t=t.firstContext;t!==null;){if(!ci(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Br(t){Fr=t,Ea=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function On(t){return $m(Fr,t)}function eu(t,n){return Fr===null&&Br(t),$m(t,n)}function $m(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ea===null){if(t===null)throw Error(r(308));Ea=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ea=Ea.next=n;return a}var fy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},dy=o.unstable_scheduleCallback,hy=o.unstable_NormalPriority,gn={$$typeof:at,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Af(){return{controller:new fy,data:new Map,refCount:0}}function Bo(t){t.refCount--,t.refCount===0&&dy(hy,function(){t.controller.abort()})}function tg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Ho=null;function py(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Go=null,Rf=0,Hr=0,As=null;function my(t,n){if(Go===null){var a=Go=[];Rf=0,Hr=kd(),As={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Rf++,n.then(eg,eg),n}function eg(){if(--Rf===0&&(Ho=null,Go!==null)){As!==null&&(As.status="fulfilled");var t=Go;Go=null,Hr=0,As=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function gy(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var ng=St.S;St.S=function(t,n){if(Z0=B(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&my(t,n),Ho!==null)for(var a=Xs;a!==null;)tg(a,Ho),a=a.next;if(a=t.types,a!==null){for(var s=Xs;s!==null;)tg(s,a),s=s.next;if(Hr!==0){s=Ho,s===null&&(s=Ho=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}ng!==null&&ng(t,n)};var Gr=ye(null);function Cf(){var t=Gr.current;return t!==null?t:Qe.pooledCache}function nu(t,n){n===null?re(Gr,Gr.current):re(Gr,n.pool)}function ig(){var t=Cf();return t===null?null:{parent:gn._currentValue,pool:t}}var Rs=Error(r(460)),wf=Error(r(474)),iu=Error(r(542)),au={then:function(){}};function ag(t){return t=t.status,t==="fulfilled"||t==="rejected"}function rg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Qi,Qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,og(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Qi,Qi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,og(t),t}throw kr=n,Rs}}function Vr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(kr=a,Rs):a}}var kr=null;function sg(){if(kr===null)throw Error(r(459));var t=kr;return kr=null,t}function og(t){if(t===Rs||t===iu)throw Error(r(483))}var Cs=null,Vo=0;function ru(t){var n=Vo;return Vo+=1,Cs===null&&(Cs=[]),rg(Cs,t,n)}function Ja(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function su(t,n){throw n.$$typeof===N?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function lg(t){function n(J,k){if(t){var rt=J.deletions;rt===null?(J.deletions=[k],J.flags|=16):rt.push(k)}}function a(J,k){if(!t)return null;for(;k!==null;)n(J,k),k=k.sibling;return null}function s(J){for(var k=new Map;J!==null;)J.key===null?k.set(J.index,J):k.set(J.key,J),J=J.sibling;return k}function l(J,k){return J=ya(J,k),J.index=0,J.sibling=null,J}function c(J,k,rt){return J.index=rt,t?(rt=J.alternate,rt!==null?(rt=rt.index,rt<k?(J.flags|=2,k):rt):(J.flags|=134217730,k)):(J.flags|=1048576,k)}function m(J){return t&&J.alternate===null&&(J.flags|=134217730),J}function A(J,k,rt,Et){return k===null||k.tag!==6?(k=xf(rt,J.mode,Et),k.return=J,k):(k=l(k,rt),k.return=J,k)}function F(J,k,rt,Et){var Yt=rt.type;return Yt===Q?(J=ft(J,k,rt.props.children,Et,rt.key),Ja(J,rt),J):k!==null&&(k.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===_t&&Vr(Yt)===k.type)?(k=l(k,rt.props),Ja(k,rt),k.return=J,k):(k=Kl(rt.type,rt.key,rt.props,null,J.mode,Et),Ja(k,rt),k.return=J,k)}function $(J,k,rt,Et){return k===null||k.tag!==4||k.stateNode.containerInfo!==rt.containerInfo||k.stateNode.implementation!==rt.implementation?(k=Sf(rt,J.mode,Et),k.return=J,k):(k=l(k,rt.children||[]),k.return=J,k)}function ft(J,k,rt,Et,Yt){return k===null||k.tag!==7?(k=Pr(rt,J.mode,Et,Yt),k.return=J,k):(k=l(k,rt),k.return=J,k)}function Tt(J,k,rt){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=xf(""+k,J.mode,rt),k.return=J,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case it:return rt=Kl(k.type,k.key,k.props,null,J.mode,rt),Ja(rt,k),rt.return=J,rt;case X:return k=Sf(k,J.mode,rt),k.return=J,k;case _t:return k=Vr(k),Tt(J,k,rt)}if(Nt(k)||Rt(k))return k=Pr(k,J.mode,rt,null),k.return=J,k;if(typeof k.then=="function")return Tt(J,ru(k),rt);if(k.$$typeof===at)return Tt(J,eu(J,k),rt);su(J,k)}return null}function j(J,k,rt,Et){var Yt=k!==null?k.key:null;if(typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint")return Yt!==null?null:A(J,k,""+rt,Et);if(typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case it:return rt.key===Yt?F(J,k,rt,Et):null;case X:return rt.key===Yt?$(J,k,rt,Et):null;case _t:return rt=Vr(rt),j(J,k,rt,Et)}if(Nt(rt)||Rt(rt))return Yt!==null?null:ft(J,k,rt,Et,null);if(typeof rt.then=="function")return j(J,k,ru(rt),Et);if(rt.$$typeof===at)return j(J,k,eu(J,rt),Et);su(J,rt)}return null}function lt(J,k,rt,Et,Yt){if(typeof Et=="string"&&Et!==""||typeof Et=="number"||typeof Et=="bigint")return J=J.get(rt)||null,A(k,J,""+Et,Yt);if(typeof Et=="object"&&Et!==null){switch(Et.$$typeof){case it:return J=J.get(Et.key===null?rt:Et.key)||null,F(k,J,Et,Yt);case X:return J=J.get(Et.key===null?rt:Et.key)||null,$(k,J,Et,Yt);case _t:return Et=Vr(Et),lt(J,k,rt,Et,Yt)}if(Nt(Et)||Rt(Et))return J=J.get(rt)||null,ft(k,J,Et,Yt,null);if(typeof Et.then=="function")return lt(J,k,rt,ru(Et),Yt);if(Et.$$typeof===at)return lt(J,k,rt,eu(k,Et),Yt);su(k,Et)}return null}function Gt(J,k,rt,Et){for(var Yt=null,Ae=null,ee=k,le=k=0,xn=null;ee!==null&&le<rt.length;le++){ee.index>le?(xn=ee,ee=null):xn=ee.sibling;var De=j(J,ee,rt[le],Et);if(De===null){ee===null&&(ee=xn);break}t&&ee&&De.alternate===null&&n(J,ee),k=c(De,k,le),Ae===null?Yt=De:Ae.sibling=De,Ae=De,ee=xn}if(le===rt.length)return a(J,ee),Se&&Ma(J,le),Yt;if(ee===null){for(;le<rt.length;le++)ee=Tt(J,rt[le],Et),ee!==null&&(k=c(ee,k,le),Ae===null?Yt=ee:Ae.sibling=ee,Ae=ee);return Se&&Ma(J,le),Yt}for(ee=s(ee);le<rt.length;le++)xn=lt(ee,J,le,rt[le],Et),xn!==null&&(t&&(De=xn.alternate,De!==null&&ee.delete(De.key===null?le:De.key)),k=c(xn,k,le),Ae===null?Yt=xn:Ae.sibling=xn,Ae=xn);return t&&ee.forEach(function(_r){return n(J,_r)}),Se&&Ma(J,le),Yt}function Qt(J,k,rt,Et){if(rt==null)throw Error(r(151));for(var Yt=null,Ae=null,ee=k,le=k=0,xn=null,De=rt.next();ee!==null&&!De.done;le++,De=rt.next()){ee.index>le?(xn=ee,ee=null):xn=ee.sibling;var _r=j(J,ee,De.value,Et);if(_r===null){ee===null&&(ee=xn);break}t&&ee&&_r.alternate===null&&n(J,ee),k=c(_r,k,le),Ae===null?Yt=_r:Ae.sibling=_r,Ae=_r,ee=xn}if(De.done)return a(J,ee),Se&&Ma(J,le),Yt;if(ee===null){for(;!De.done;le++,De=rt.next())De=Tt(J,De.value,Et),De!==null&&(k=c(De,k,le),Ae===null?Yt=De:Ae.sibling=De,Ae=De);return Se&&Ma(J,le),Yt}for(ee=s(ee);!De.done;le++,De=rt.next())De=lt(ee,J,le,De.value,Et),De!==null&&(t&&(xn=De.alternate,xn!==null&&ee.delete(xn.key===null?le:xn.key)),k=c(De,k,le),Ae===null?Yt=De:Ae.sibling=De,Ae=De);return t&&ee.forEach(function(QM){return n(J,QM)}),Se&&Ma(J,le),Yt}function _e(J,k,rt,Et){if(typeof rt=="object"&&rt!==null&&rt.type===Q&&rt.key===null&&rt.props.ref===void 0&&(rt=rt.props.children),typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case it:t:{for(var Yt=rt.key;k!==null;){if(k.key===Yt){if(Yt=rt.type,Yt===Q){if(k.tag===7){a(J,k.sibling),Et=l(k,rt.props.children),Ja(Et,rt),Et.return=J,J=Et;break t}}else if(k.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===_t&&Vr(Yt)===k.type){a(J,k.sibling),Et=l(k,rt.props),Ja(Et,rt),Et.return=J,J=Et;break t}a(J,k);break}else n(J,k);k=k.sibling}rt.type===Q?(Et=Pr(rt.props.children,J.mode,Et,rt.key),Ja(Et,rt),Et.return=J,J=Et):(Et=Kl(rt.type,rt.key,rt.props,null,J.mode,Et),Ja(Et,rt),Et.return=J,J=Et)}return m(J);case X:t:{for(Yt=rt.key;k!==null;){if(k.key===Yt)if(k.tag===4&&k.stateNode.containerInfo===rt.containerInfo&&k.stateNode.implementation===rt.implementation){a(J,k.sibling),Et=l(k,rt.children||[]),Et.return=J,J=Et;break t}else{a(J,k);break}else n(J,k);k=k.sibling}Et=Sf(rt,J.mode,Et),Et.return=J,J=Et}return m(J);case _t:return rt=Vr(rt),_e(J,k,rt,Et)}if(Nt(rt))return Gt(J,k,rt,Et);if(Rt(rt)){if(Yt=Rt(rt),typeof Yt!="function")throw Error(r(150));return rt=Yt.call(rt),Qt(J,k,rt,Et)}if(typeof rt.then=="function")return _e(J,k,ru(rt),Et);if(rt.$$typeof===at)return _e(J,k,eu(J,rt),Et);su(J,rt)}return typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint"?(rt=""+rt,k!==null&&k.tag===6?(a(J,k.sibling),Et=l(k,rt),Et.return=J,J=Et):(a(J,k),Et=xf(rt,J.mode,Et),Et.return=J,J=Et),m(J)):a(J,k)}return function(J,k,rt,Et){try{Vo=0;var Yt=_e(J,k,rt,Et);return Cs=null,Yt}catch(ee){if(ee===Rs||ee===iu)throw ee;var Ae=Jn(29,ee,null,J.mode);return Ae.lanes=Et,Ae.return=J,Ae}}}var Xr=lg(!0),ug=lg(!1),$a=!1;function Nf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function tr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function er(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Be&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Zl(t),qm(t,null,a),n}return Yl(t,s,n,a),Zl(t)}function ko(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,bo(t,a)}}function Uf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var m={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Lf=!1;function Xo(){if(Lf){var t=As;if(t!==null)throw t}}function Wo(t,n,a,s){Lf=!1;var l=t.updateQueue;$a=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,A=l.shared.pending;if(A!==null){l.shared.pending=null;var F=A,$=F.next;F.next=null,m===null?c=$:m.next=$,m=F;var ft=t.alternate;ft!==null&&(ft=ft.updateQueue,A=ft.lastBaseUpdate,A!==m&&(A===null?ft.firstBaseUpdate=$:A.next=$,ft.lastBaseUpdate=F))}if(c!==null){var Tt=l.baseState;m=0,ft=$=F=null,A=c;do{var j=A.lane&-536870913,lt=j!==A.lane;if(lt?(be&j)===j:(s&j)===j){j!==0&&j===Hr&&(Lf=!0),ft!==null&&(ft=ft.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Gt=t,Qt=A;j=n;var _e=a;switch(Qt.tag){case 1:if(Gt=Qt.payload,typeof Gt=="function"){Tt=Gt.call(_e,Tt,j);break t}Tt=Gt;break t;case 3:Gt.flags=Gt.flags&-65537|128;case 0:if(Gt=Qt.payload,j=typeof Gt=="function"?Gt.call(_e,Tt,j):Gt,j==null)break t;Tt=M({},Tt,j);break t;case 2:$a=!0}}j=A.callback,j!==null&&(t.flags|=64,lt&&(t.flags|=8192),lt=l.callbacks,lt===null?l.callbacks=[j]:lt.push(j))}else lt={lane:j,tag:A.tag,payload:A.payload,callback:A.callback,next:null},ft===null?($=ft=lt,F=Tt):ft=ft.next=lt,m|=j;if(A=A.next,A===null){if(A=l.shared.pending,A===null)break;lt=A,A=lt.next,lt.next=null,l.lastBaseUpdate=lt,l.shared.pending=null}}while(!0);ft===null&&(F=Tt),l.baseState=F,l.firstBaseUpdate=$,l.lastBaseUpdate=ft,c===null&&(l.shared.lanes=0),lr|=m,t.lanes=m,t.memoizedState=Tt}}function cg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function fg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)cg(a[t],n)}var nr=ye(null),ou=ye(0);function dg(t,n){t=wa,re(ou,t),re(nr,n),wa=t|n.baseLanes}function Of(){re(ou,wa),re(nr,nr.current)}function Pf(){wa=ou.current,Me(nr),Me(ou)}var Pn=ye(null),Gn=null;function ir(t){var n=t.alternate;re(In,In.current&1),re(Pn,t),Gn===null&&(n===null||nr.current!==null||n.memoizedState!==null)&&(Gn=t)}function If(t){re(In,In.current),re(Pn,t),Gn===null&&(Gn=t)}function hg(t){t.tag===22?(re(In,In.current),re(Pn,t),Gn===null&&(Gn=t)):ar()}function ar(){re(In,In.current),re(Pn,Pn.current)}function fi(t){Me(Pn),Gn===t&&(Gn=null),Me(In)}var In=ye(0);function qo(t,n){re(Pn,Pn.current),re(In,n)}function Ff(t){Me(In),Me(Pn),Gn===t&&(Gn=null)}function lu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||rh(a)||sh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,ge=null,Ke=null,_n=null,uu=!1,ws=!1,Wr=!1,cu=0,Yo=0,Ns=null,_y=0;function un(){throw Error(r(321))}function zf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ci(t[a],n[a]))return!1;return!0}function Bf(t,n,a,s,l,c){return ba=c,ge=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,St.H=t===null||t.memoizedState===null?Qg:jg,Wr=!1,c=a(s,l),Wr=!1,ws&&(c=mg(n,a,s,l)),pg(t),c}function pg(t){St.H=_u;var n=Ke!==null&&Ke.next!==null;if(ba=0,_n=Ke=ge=null,uu=!1,Yo=0,Ns=null,n)throw Error(r(300));t===null||vn||(t=t.dependencies,t!==null&&tu(t)&&(vn=!0))}function mg(t,n,a,s){ge=t;var l=0;do{if(ws&&(Ns=null),Yo=0,ws=!1,25<=l)throw Error(r(301));if(l+=1,_n=Ke=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}St.H=by,c=n(a,s)}while(ws);return c}function vy(){var t=St.H,n=t.useState()[0];return n=typeof n.then=="function"?Zo(n):n,t=t.useState()[0],(Ke!==null?Ke.memoizedState:null)!==t&&(ge.flags|=1024),n}function Hf(){var t=cu!==0;return cu=0,t}function Gf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Vf(t){if(uu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}uu=!1}ba=0,_n=Ke=ge=null,ws=!1,Yo=cu=0,Ns=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?ge.memoizedState=_n=t:_n=_n.next=t,_n}function hn(){if(Ke===null){var t=ge.alternate;t=t!==null?t.memoizedState:null}else t=Ke.next;var n=_n===null?ge.memoizedState:_n.next;if(n!==null)_n=n,Ke=t;else{if(t===null)throw ge.alternate===null?Error(r(467)):Error(r(310));Ke=t,t={memoizedState:Ke.memoizedState,baseState:Ke.baseState,baseQueue:Ke.baseQueue,queue:Ke.queue,next:null},_n===null?ge.memoizedState=_n=t:_n=_n.next=t}return _n}function fu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zo(t){var n=Yo;return Yo+=1,Ns===null&&(Ns=[]),t=rg(Ns,t,n),n=ge,(_n===null?n.memoizedState:_n.next)===null&&(n=n.alternate,St.H=n===null||n.memoizedState===null?Qg:jg),t}function du(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Zo(t);if(t.$$typeof===tt)return;if(t.$$typeof===at)return On(t)}throw Error(r(438,String(t)))}function kf(t){var n=null,a=ge.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ge.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=fu(),ge.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=te;return n.index++,a}function Aa(t,n){return typeof n=="function"?n(t):n}function hu(t){var n=hn();return Xf(n,Ke,t)}function Xf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var A=m=null,F=null,$=n,ft=!1;do{var Tt=$.lane&-536870913;if(Tt!==$.lane?(be&Tt)===Tt:(ba&Tt)===Tt){var j=$.revertLane;if(j===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),Tt===Hr&&(ft=!0);else if((ba&j)===j){$=$.next,j===Hr&&(ft=!0);continue}else Tt={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},F===null?(A=F=Tt,m=c):F=F.next=Tt,ge.lanes|=j,lr|=j;Tt=$.action,Wr&&a(c,Tt),c=$.hasEagerState?$.eagerState:a(c,Tt)}else j={lane:Tt,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},F===null?(A=F=j,m=c):F=F.next=j,ge.lanes|=Tt,lr|=Tt;$=$.next}while($!==null&&$!==n);if(F===null?m=c:F.next=A,!ci(c,t.memoizedState)&&(vn=!0,ft&&(a=As,a!==null)))throw a;t.memoizedState=c,t.baseState=m,t.baseQueue=F,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Wf(t){var n=hn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);ci(c,n.memoizedState)||(vn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function gg(t,n,a){var s=ge,l=hn(),c=Se;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var m=!ci((Ke||l).memoizedState,a);if(m&&(l.memoizedState=a,vn=!0),l=l.queue,Zf(xg.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||m||_n!==null&&(_n.memoizedState.tag&1)!==0,Ds(t?9:8,{destroy:void 0},vg.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Qe===null)throw Error(r(349));c||(ba&127)!==0||_g(s,n,a)}return a}function _g(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ge.updateQueue,n===null?(n=fu(),ge.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function vg(t,n,a,s){n.value=a,n.getSnapshot=s,Sg(n)&&yg(t)}function xg(t,n,a){return a(function(){Sg(n)&&yg(t)})}function Sg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ci(t,a)}catch{return!0}}function yg(t){var n=Or(t,2);n!==null&&ni(n,t,2)}function qf(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Wr){Dt(!0);try{a()}finally{Dt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},n}function Mg(t,n,a,s){return t.baseState=a,Xf(t,Ke,typeof s=="function"?s:Aa)}function xy(t,n,a,s,l){if(gu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};St.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,Eg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Eg(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=St.T,m={};m.types=c!==null?c.types:null,St.T=m;try{var A=a(l,s),F=St.S;F!==null&&F(m,A),Tg(t,n,A)}catch($){Yf(t,n,$)}finally{c!==null&&m.types!==null&&(c.types=m.types),St.T=c}}else try{c=a(l,s),Tg(t,n,c)}catch($){Yf(t,n,$)}}function Tg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){bg(t,n,s)},function(s){return Yf(t,n,s)}):bg(t,n,a)}function bg(t,n,a){n.status="fulfilled",n.value=a,Ag(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Eg(t,a)))}function Yf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Ag(n),n=n.next;while(n!==s)}t.action=null}function Ag(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Rg(t,n){return n}function Cg(t,n){if(Se){var a=Qe.formState;if(a!==null){t:{var s=ge;if(Se){if(je){e:{for(var l=je,c=Ci;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ni(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){je=Ni(l.nextSibling),s=l.data==="F!";break t}}Qa(s)}s=!1}s&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rg,lastRenderedState:n},a.queue=s,a=Yg.bind(null,ge,s),s.dispatch=a,s=qf(!1),c=$f.bind(null,ge,!1,s.queue),s=qn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=xy.bind(null,ge,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function wg(t){var n=hn();return Ng(n,Ke,t)}function Ng(t,n,a){if(n=Xf(t,n,Rg)[0],t=hu(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Zo(n)}catch(m){throw m===Rs?iu:m}else s=n;n=hn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(ge.flags|=2048,Ds(9,{destroy:void 0},Sy.bind(null,l,a),null)),[s,c,t]}function Sy(t,n){t.action=n}function Dg(t){var n=hn(),a=Ke;if(a!==null)return Ng(n,a,t);hn(),n=n.memoizedState,a=hn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Ds(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ge.updateQueue,n===null&&(n=fu(),ge.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Ug(){return hn().memoizedState}function pu(t,n,a,s){var l=qn();ge.flags|=t,l.memoizedState=Ds(1|n,{destroy:void 0},a,s===void 0?null:s)}function mu(t,n,a,s){var l=hn();s=s===void 0?null:s;var c=l.memoizedState.inst;Ke!==null&&s!==null&&zf(s,Ke.memoizedState.deps)?l.memoizedState=Ds(n,c,a,s):(ge.flags|=t,l.memoizedState=Ds(1|n,c,a,s))}function Lg(t,n){pu(8390656,8,t,n)}function Zf(t,n){mu(2048,8,t,n)}function yy(t){ge.flags|=4;var n=ge.updateQueue;if(n===null)n=fu(),ge.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Og(t){var n=hn().memoizedState;return yy({ref:n,nextImpl:t}),function(){if((Be&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Pg(t,n){return mu(4,2,t,n)}function Ig(t,n){return mu(4,4,t,n)}function Fg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function zg(t,n,a){a=a!=null?a.concat([t]):null,mu(4,4,Fg.bind(null,n,t),a)}function Kf(){}function Bg(t,n){var a=hn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&zf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Hg(t,n){var a=hn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&zf(n,s[1]))return s[0];if(s=t(),Wr){Dt(!0);try{t()}finally{Dt(!1)}}return a.memoizedState=[s,n],s}function Qf(t,n,a){return a===void 0||(ba&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Q0(),ge.lanes|=t,lr|=t,a)}function Gg(t,n,a,s){return ci(a,n)?a:nr.current!==null?(t=Qf(t,a,s),ci(t,n)||(vn=!0),t):(ba&106)===0||(ba&1073741824)!==0&&(be&261930)===0?(vn=!0,t.memoizedState=a):(t=Q0(),ge.lanes|=t,lr|=t,n)}function Vg(t,n,a,s,l){var c=wt.p;wt.p=c!==0&&8>c?c:8;var m=St.T,A={};A.types=m!==null?m.types:null,St.T=A,$f(t,!1,n,a);try{var F=l(),$=St.S;if($!==null&&$(A,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ft=gy(F,s);Ko(t,n,ft,mi(t))}else Ko(t,n,s,mi(t))}catch(Tt){Ko(t,n,{then:function(){},status:"rejected",reason:Tt},mi())}finally{wt.p=c,m!==null&&A.types!==null&&(m.types=A.types),St.T=m}}function My(){}function jf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=kg(t).queue;Vg(t,l,n,Jt,a===null?My:function(){return Xg(t),a(s)})}function kg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Jt,baseState:Jt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:Jt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Xg(t){var n=kg(t);n.next===null&&(n=t.alternate.memoizedState),Ko(t,n.next.queue,{},mi())}function Jf(){return On(Qs)}function Wg(){return hn().memoizedState}function qg(){return hn().memoizedState}function Ey(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();t=tr(a);var s=er(n,t,a);s!==null&&(ni(s,n,a),ko(s,n,a)),n={cache:Af()},t.payload=n;return}n=n.return}}function Ty(t,n,a){var s=mi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gu(t)?Zg(n,a):(a=_f(t,n,a,s),a!==null&&(ni(a,t,s),Kg(a,n,s)))}function Yg(t,n,a){var s=mi();Ko(t,n,a,s)}function Ko(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gu(t))Zg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var m=n.lastRenderedState,A=c(m,a);if(l.hasEagerState=!0,l.eagerState=A,ci(A,m))return Yl(t,n,l,0),Qe===null&&ql(),!1}catch{}if(a=_f(t,n,l,s),a!==null)return ni(a,t,s),Kg(a,n,s),!0}return!1}function $f(t,n,a,s){if(s={lane:2,revertLane:kd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},gu(t)){if(n)throw Error(r(479))}else n=_f(t,a,s,2),n!==null&&ni(n,t,2)}function gu(t){var n=t.alternate;return t===ge||n!==null&&n===ge}function Zg(t,n){ws=uu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Kg(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,bo(t,a)}}var _u={readContext:On,use:du,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},Qg={readContext:On,use:du,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:On,useEffect:Lg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,pu(4194308,4,Fg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return pu(4194308,4,t,n)},useInsertionEffect:function(t,n){pu(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var s=t();if(Wr){Dt(!0);try{t()}finally{Dt(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=qn();if(a!==void 0){var l=a(n);if(Wr){Dt(!0);try{a(n)}finally{Dt(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=Ty.bind(null,ge,t),[s.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=qf(t);var n=t.queue,a=Yg.bind(null,ge,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Kf,useDeferredValue:function(t,n){var a=qn();return Qf(a,t,n)},useTransition:function(){var t=qf(!1);return t=Vg.bind(null,ge,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ge,l=qn();if(Se){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Qe===null)throw Error(r(349));(be&127)!==0||_g(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,Lg(xg.bind(null,s,c,t),[t]),s.flags|=2048,Ds(9,{destroy:void 0},vg.bind(null,s,c,a,n),null),a},useId:function(){var t=qn(),n=Qe.identifierPrefix;if(Se){var a=Ji,s=ji;a=(s&~(1<<32-qt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=_y++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Jf,useFormState:Cg,useActionState:Cg,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=$f.bind(null,ge,!0,a),a.dispatch=n,[t,n]},useMemoCache:kf,useCacheRefresh:function(){return qn().memoizedState=Ey.bind(null,ge)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((Be&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},jg={readContext:On,use:du,useCallback:Bg,useContext:On,useEffect:Zf,useImperativeHandle:zg,useInsertionEffect:Pg,useLayoutEffect:Ig,useMemo:Hg,useReducer:hu,useRef:Ug,useState:function(){return hu(Aa)},useDebugValue:Kf,useDeferredValue:function(t,n){var a=hn();return Gg(a,Ke.memoizedState,t,n)},useTransition:function(){var t=hu(Aa)[0],n=hn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:gg,useId:Wg,useHostTransitionStatus:Jf,useFormState:wg,useActionState:wg,useOptimistic:function(t,n){var a=hn();return Mg(a,Ke,t,n)},useMemoCache:kf,useCacheRefresh:qg,useEffectEvent:Og},by={readContext:On,use:du,useCallback:Bg,useContext:On,useEffect:Zf,useImperativeHandle:zg,useInsertionEffect:Pg,useLayoutEffect:Ig,useMemo:Hg,useReducer:Wf,useRef:Ug,useState:function(){return Wf(Aa)},useDebugValue:Kf,useDeferredValue:function(t,n){var a=hn();return Ke===null?Qf(a,t,n):Gg(a,Ke.memoizedState,t,n)},useTransition:function(){var t=Wf(Aa)[0],n=hn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:gg,useId:Wg,useHostTransitionStatus:Jf,useFormState:Dg,useActionState:Dg,useOptimistic:function(t,n){var a=hn();return Ke!==null?Mg(a,Ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:kf,useCacheRefresh:qg,useEffectEvent:Og};function td(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:M({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ed={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=mi(),l=tr(s);l.payload=n,a!=null&&(l.callback=a),n=er(t,l,s),n!==null&&(ni(n,t,s),ko(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=mi(),l=tr(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=er(t,l,s),n!==null&&(ni(n,t,s),ko(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=mi(),s=tr(a);s.tag=2,n!=null&&(s.callback=n),n=er(t,s,a),n!==null&&(ni(n,t,a),ko(n,t,a))}};function Jg(t,n,a,s,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,m):n.prototype&&n.prototype.isPureReactComponent?!Po(a,s)||!Po(l,c):!0}function $g(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&ed.enqueueReplaceState(n,n.state,null)}function qr(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=M({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function t0(t){Wl(t)}function e0(t){console.error(t)}function n0(t){Wl(t)}function vu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function i0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function nd(t,n,a){return a=tr(a),a.tag=3,a.payload={element:null},a.callback=function(){vu(t,n)},a}function a0(t){return t=tr(t),t.tag=3,t}function r0(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){i0(n,a,s)}}var m=a.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){i0(n,a,s),typeof l!="function"&&(ur===null?ur=new Set([this]):ur.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})})}function Ay(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&zr(n,a,l,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?Bu():a.alternate===null&&cn===0&&(cn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===au?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Hd(t,s,l)),!1;case 22:return a.flags|=65536,s===au?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Hd(t,s,l)),!1}throw Error(r(435,a.tag))}return Hd(t,s,l),Bu(),!1}if(Se)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==Mf&&(t=Error(r(422),{cause:s}),zo(bi(t,a)))):(s!==Mf&&(n=Error(r(423),{cause:s}),zo(bi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=bi(s,a),l=nd(t.stateNode,s,l),Uf(t,l),cn!==4&&(cn=2)),!1;var c=Error(r(520),{cause:s});if(c=bi(c,a),il===null?il=[c]:il.push(c),cn!==4&&(cn=2),n===null)return!0;s=bi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=nd(a.stateNode,s,t),Uf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ur===null||!ur.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=a0(l),r0(l,t,a,s),Uf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var id=Error(r(461)),vn=!1;function En(t,n,a,s){n.child=t===null?ug(n,null,a,s):Xr(n,t.child,a,s)}function s0(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var m={};for(var A in s)A!=="ref"&&(m[A]=s[A])}else m=s;return Br(n),s=Bf(t,n,a,m,c,l),A=Hf(),t!==null&&!vn?(Gf(t,n,l),Ra(t,n,l)):(Se&&A&&jl(n),n.flags|=1,En(t,n,s,l),n.child)}function o0(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!vf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,l0(t,n,c,s,l)):(t=Kl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!fd(t,l)){var m=c.memoizedProps;if(a=a.compare,a=a!==null?a:Po,a(m,s)&&t.ref===n.ref)return Ra(t,n,l)}return n.flags|=1,t=ya(c,s),t.ref=n.ref,t.return=n,n.child=t}function l0(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(Po(c,s)&&t.ref===n.ref)if(vn=!1,n.pendingProps=s=c,fd(t,l))(t.flags&131072)!==0&&(vn=!0);else return n.lanes=t.lanes,Ra(t,n,l)}return ad(t,n,a,s,l)}function u0(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return c0(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&nu(n,c!==null?c.cachePool:null),c!==null?dg(n,c):Of(),hg(n);else return s=n.lanes=536870912,c0(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(nu(n,c.cachePool),dg(n,c),ar(),n.memoizedState=null):(t!==null&&nu(n,null),Of(),ar());return En(t,n,l,a),n.child}function Qo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function c0(t,n,a,s,l){var c=Cf();return c=c===null?null:{parent:gn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&nu(n,null),Of(),hg(n),t!==null&&zr(t,n,s,!0),n.childLanes=l,null}function xu(t,n){return n=Su({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function f0(t,n,a){return Xr(n,t.child,null,a),t=xu(n,n.pendingProps),t.flags|=2,fi(n),n.memoizedState=null,t}function Ry(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(s.mode==="hidden")return t=xu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Qo(null,t);if(If(n),(t=je)?(t=F_(t,Ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ji,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,Cn=n,je=null)):t=null,t===null)throw Qa(n);return n.lanes=536870912,null}return xu(n,s)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(If(n),l)if(n.flags&256)n.flags&=-257,n=f0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(vn||zr(t,n,a,!1),l=(a&t.childLanes)!==0,vn||l){if(nr.current===null){if(s=Qe,s!==null&&(m=Wa(s,a),m!==0&&m!==c.retryLane))throw c.retryLane=m,Or(t,m),ni(s,t,m),id;Bu()}n=f0(t,n,a)}else t=c.treeContext,je=Ni(m.nextSibling),Cn=n,Se=!0,Ka=null,Ci=!1,t!==null&&jm(n,t),n=xu(n,s),n.flags|=134221824;return n}return t=ya(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Us(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ad(t,n,a,s,l){return Br(n),a=Bf(t,n,a,s,void 0,l),s=Hf(),t!==null&&!vn?(Gf(t,n,l),Ra(t,n,l)):(Se&&s&&jl(n),n.flags|=1,En(t,n,a,l),n.child)}function d0(t,n,a,s,l,c){return Br(n),n.updateQueue=null,a=mg(n,s,a,l),pg(t),s=Hf(),t!==null&&!vn?(Gf(t,n,c),Ra(t,n,c)):(Se&&s&&jl(n),n.flags|=1,En(t,n,a,c),n.child)}function h0(t,n,a,s,l){if(Br(n),n.stateNode===null){var c=Ms,m=a.contextType;typeof m=="object"&&m!==null&&(c=On(m)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=ed,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},Nf(n),m=a.contextType,c.context=typeof m=="object"&&m!==null?On(m):Ms,c.state=n.memoizedState,m=a.getDerivedStateFromProps,typeof m=="function"&&(td(n,a,m,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&ed.enqueueReplaceState(c,c.state,null),Wo(n,s,c,l),Xo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var A=n.memoizedProps,F=qr(a,A);c.props=F;var $=c.context,ft=a.contextType;m=Ms,typeof ft=="object"&&ft!==null&&(m=On(ft));var Tt=a.getDerivedStateFromProps;ft=typeof Tt=="function"||typeof c.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,ft||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(A||$!==m)&&$g(n,c,s,m),$a=!1;var j=n.memoizedState;c.state=j,Wo(n,s,c,l),Xo(),$=n.memoizedState,A||j!==$||$a?(typeof Tt=="function"&&(td(n,a,Tt,s),$=n.memoizedState),(F=$a||Jg(n,a,F,s,j,$,m))?(ft||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=$),c.props=s,c.state=$,c.context=m,s=F):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Df(t,n),m=n.memoizedProps,ft=qr(a,m),c.props=ft,Tt=n.pendingProps,j=c.context,$=a.contextType,F=Ms,typeof $=="object"&&$!==null&&(F=On($)),A=a.getDerivedStateFromProps,($=typeof A=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==Tt||j!==F)&&$g(n,c,s,F),$a=!1,j=n.memoizedState,c.state=j,Wo(n,s,c,l),Xo();var lt=n.memoizedState;m!==Tt||j!==lt||$a||t!==null&&t.dependencies!==null&&tu(t.dependencies)?(typeof A=="function"&&(td(n,a,A,s),lt=n.memoizedState),(ft=$a||Jg(n,a,ft,s,j,lt,F)||t!==null&&t.dependencies!==null&&tu(t.dependencies))?($||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,lt,F),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,lt,F)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=lt),c.props=s,c.state=lt,c.context=F,s=ft):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,Us(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Xr(n,t.child,null,l),n.child=Xr(n,null,a,l)):En(t,n,a,l),n.memoizedState=c.state,t=n.child):t=Ra(t,n,l),t}function p0(t,n,a,s){return Ir(),n.flags|=256,En(t,n,a,s),n.child}var rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sd(t){return{baseLanes:t,cachePool:ig()}}function od(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=pi),t}function m0(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(In.current&2)!==0),m&&(l=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(l?ir(n):ar(),(t=je)?(t=F_(t,Ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ji,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,Cn=n,je=null)):t=null,t===null)throw Qa(n);return sh(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(ar(),l=n.mode,c=Su({mode:"hidden",children:c},l),s=Pr(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=sd(a),s.childLanes=od(t,m,a),n.memoizedState=rd,Qo(null,s)):(ir(n),ld(n,c))}var A=t.memoizedState;if(A!==null){var F=A.dehydrated;if(F!==null)return Cy(t,n,c,m,s,F,A,a)}return l?(ar(),l=s.fallback,c=n.mode,A=t.child,F=A.sibling,s=ya(A,{mode:"hidden",children:s.children}),s.subtreeFlags=A.subtreeFlags&1206910976,F!==null?l=ya(F,l):(l=Pr(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Qo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=sd(a):(c=l.cachePool,c!==null?(A=gn._currentValue,c=c.parent!==A?{parent:A,pool:A}:c):c=ig(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=od(t,m,a),n.memoizedState=rd,Qo(t.child,s)):(ir(n),a=t.child,t=a.sibling,a=ya(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=a,n.memoizedState=null,a)}function ld(t,n){return n=Su({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Su(t,n){return t=Jn(22,t,null,n),t.lanes=0,t}function yu(t,n,a){return Xr(n,t.child,null,a),t=ld(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Cy(t,n,a,s,l,c,m,A){if(a)return n.flags&256?(ir(n),n.flags&=-257,yu(t,n,A)):n.memoizedState!==null?(ar(),n.child=t.child,n.flags|=128,null):(ar(),c=l.fallback,m=n.mode,l=Su({mode:"visible",children:l.children},m),c=Pr(c,m,A,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Xr(n,t.child,null,A),l=n.child,l.memoizedState=sd(A),l.childLanes=od(t,s,A),n.memoizedState=rd,Qo(null,l));if(ir(n),sh(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var F=s.dgst;return s=F,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,zo({value:l,source:null,stack:null})),yu(t,n,A)}if(vn||zr(t,n,A,!1),s=(A&t.childLanes)!==0,vn||s){if(nr.current!==null)return yu(t,n,A);if(s=Qe,s!==null&&(l=Wa(s,A),l!==0&&l!==m.retryLane))throw m.retryLane=l,Or(t,l),ni(s,t,l),id;return rh(c)||Bu(),yu(t,n,A)}return rh(c)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,je=Ni(c.nextSibling),Cn=n,Se=!0,Ka=null,Ci=!1,t!==null&&jm(n,t),n=ld(n,l.children),n.flags|=134221824,n)}function g0(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),$l(t.return,n,a)}function _0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&lu(a)===null&&(n=t),t=t.sibling}return n}function Mu(t,n,a,s,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=s,m.tail=a,m.tailMode=l,m.treeForkCount=c)}function ud(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function cd(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var m=In.current;if(n.flags&128)return qo(n,m),null;var A=(m&2)!==0;if(A?(m=m&1|2,n.flags|=128):m&=1,qo(n,m),l==="backwards"&&t!==null?(ud(t),En(t,n,s,a),ud(t)):En(t,n,s,a),s=Se?Fo:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&g0(t,a,n);else if(t.tag===19)g0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=_0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,ud(n)),Mu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&lu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Mu(n,!0,a,null,c,s);break;case"together":Mu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=_0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),Mu(n,!1,l,a,c,s)}return n.child}function v0(t,n,a){var s=n.pendingProps;return ja(n,n.type,s.value),En(t,n,s.children,a),n.child}function Ra(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),lr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(zr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ya(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ya(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function fd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&tu(t)))}function wy(t,n,a){switch(n.tag){case 3:mn(n,n.stateNode.containerInfo),ja(n,gn,t.memoizedState.cache),Ir();break;case 27:case 5:yn(n);break;case 4:mn(n,n.stateNode.containerInfo);break;case 10:ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,If(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return ir(n),n.flags|=128,null;s=zr(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?m0(t,n,a):(ir(n),t=Ra(t,n,a),t!==null?t.sibling:null)}ir(n);break;case 19:if(n.flags&128)return cd(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(zr(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return cd(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),qo(n,In.current),s)break;return null;case 22:return n.lanes=0,u0(t,n,a,n.pendingProps);case 24:ja(n,gn,t.memoizedState.cache)}return Ra(t,n,a)}function x0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)vn=!0;else{if(!fd(t,a)&&(n.flags&128)===0)return vn=!1,wy(t,n,a);vn=(t.flags&131072)!==0}else vn=!1,Se&&(n.flags&1048576)!==0&&Qm(n,Fo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Vr(n.elementType),n.type=t,typeof t=="function")vf(t)?(s=qr(t,s),n.tag=1,n=h0(null,n,t,s,a)):(n.tag=0,n=ad(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===Y){n.tag=11,n=s0(null,n,t,s,a);break t}else if(l===et){n.tag=14,n=o0(null,n,t,s,a);break t}else if(l===at){n.tag=10,n.type=t,n=v0(null,n,a);break t}}throw n=Ht(t)||t,Error(r(306,n,""))}}return n;case 0:return ad(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=qr(s,n.pendingProps),h0(t,n,s,l,a);case 3:t:{if(mn(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,Df(t,n),Wo(n,s,null,a);var m=n.memoizedState;if(s=m.cache,ja(n,gn,s),s!==c.cache&&bf(n,[gn],a,!0),Xo(),s=m.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=p0(t,n,s,a);break t}else if(s!==l){l=bi(Error(r(424)),n),zo(l),n=p0(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,je=Ni(t.firstChild),Cn=n,Se=!0,Ka=null,Ci=!0,a=ug(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ir(),s===l){n=Ra(t,n,a);break t}En(t,n,s,a)}n=n.child}return n;case 26:return Us(t,n),t===null?(a=X_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=E_(n.type,n.pendingProps,nn.current,n)):n.memoizedState=X_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return yn(n),t===null&&Se&&(s=n.stateNode=H_(n.type,n.pendingProps,nn.current),Cn=n,Ci=!0,l=je,dr(n.type)?(oh=l,je=Ni(s.firstChild)):je=l),En(t,n,n.pendingProps.children,a),Us(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((l=s=je)&&(s=EM(s,n.type,n.pendingProps,Ci),s!==null?(n.stateNode=s,Cn=n,je=Ni(s.firstChild),Ci=!1,l=!0):l=!1),l||Qa(n)),yn(n),l=n.type,c=n.pendingProps,m=t!==null?t.memoizedProps:null,s=c.children,Jd(l,c)?s=null:m!==null&&Jd(l,m)&&(n.flags|=32),n.memoizedState!==null&&(l=Bf(t,n,vy,null,null,a),Qs._currentValue=l),Us(t,n),En(t,n,s,a),n.child;case 6:return t===null&&Se&&((t=a=je)&&(a=TM(a,n.pendingProps,Ci),a!==null?(n.stateNode=a,Cn=n,je=null,t=!0):t=!1),t||Qa(n)),null;case 13:return m0(t,n,a);case 4:return mn(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Xr(n,null,s,a):En(t,n,s,a),n.child;case 11:return s0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Us(t,n),En(t,n,s,a),n.child;case 8:return En(t,n,n.pendingProps.children,a),n.child;case 12:return En(t,n,n.pendingProps.children,a),n.child;case 10:return v0(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Br(n),l=On(l),s=s(l),n.flags|=1,En(t,n,s,a),n.child;case 14:return o0(t,n,n.type,n.pendingProps,a);case 15:return l0(t,n,n.type,n.pendingProps,a);case 19:return cd(t,n,a);case 31:return Ry(t,n,a);case 22:return u0(t,n,a,n.pendingProps);case 24:return Br(n),s=On(gn),t===null?(l=Cf(),l===null&&(l=Qe,c=Af(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},Nf(n),ja(n,gn,l)):((t.lanes&a)!==0&&(Df(t,n),Wo(n,null,null,a),Xo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),ja(n,gn,s)):(s=c.cache,ja(n,gn,s),s!==l.cache&&bf(n,[gn],a,!0))),En(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&jl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Us(t,n),En(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ca(t){t.flags|=4}function dd(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Z_(n,s):Z_(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(t_())t.flags|=8192;else throw kr=au,wf}else t.flags&=-16777217}function S0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!K_(n))if(t_())t.flags|=8192;else throw kr=au,wf}function Eu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?cs():536870912,t.lanes|=n,Fs|=n)}function jo(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function Ny(t,n,a){var s=n.pendingProps;switch(yf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Ta(gn),Z(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(bs(n)?Ca(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ef())),Je(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(Ca(n),c!==null?(Je(n),S0(n,c)):(Je(n),dd(n,l,null,s,a))):c?c!==t.memoizedState?(Ca(n),Je(n),S0(n,c)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Ca(n),Je(n),dd(n,l,t,s,a)),null;case 27:if(Ue(n),a=nn.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ca(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}t=en.current,bs(n)?Jm(n):(t=H_(l,s,a),n.stateNode=t,Ca(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(Ue(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ca(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}if(c=en.current,bs(n))Jm(n);else{var m=ll(nn.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?m.createElement("select",{is:s.is}):m.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?m.createElement(l,{is:s.is}):m.createElement(l)}}c[Mn]=n,c[Ln]=s;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=c;t:switch(zn(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Ca(n)}}return Je(n),n.subtreeFlags&=-33554433,dd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Ca(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=nn.current,bs(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Cn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Mn]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||x_(t.nodeValue,a)),t||Qa(n,!0)}else t=ll(t).createTextNode(s),t[Mn]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=bs(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Mn]=n}else Ir(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=Ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=bs(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Mn]=n}else Ir(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),l=!1}else l=Ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Eu(n,n.updateQueue),Je(n),null);case 4:return Z(),t===null&&Yd(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return Ta(n.type),Je(n),null;case 19:if(Ff(n),s=n.memoizedState,s===null)return Je(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)jo(s,!1);else{if(cn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=lu(t),c!==null){for(n.flags|=128,jo(s,!1),t=c.updateQueue,n.updateQueue=t,Eu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Ym(a,t),a=a.sibling;return qo(n,In.current&1|2),Se&&Ma(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&B()>Pu&&(n.flags|=128,l=!0,jo(s,!1),n.lanes=4194304)}else{if(!l)if(t=lu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,Eu(n,t),jo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!Se)return Je(n),null}else 2*B()-s.renderingStartTime>Pu&&a!==536870912&&(n.flags|=128,l=!0,jo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=B(),t.sibling=null,c=In.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Se?qo(n,c):(a=c,re(Pn,n),re(In,a),Gn===null&&(Gn=n)),Se&&Ma(n,s.treeForkCount),t}return Je(n),null;case 22:case 23:return fi(n),Pf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Eu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Me(Gr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ta(gn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(r(156,n.tag))}function Dy(t,n){switch(yf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ta(gn),Z(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Ue(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(r(340));Ir()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(fi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ir()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Ff(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return Z(),null;case 10:return Ta(n.type),null;case 22:case 23:return fi(n),Pf(),t!==null&&Me(Gr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ta(gn),null;case 25:return null;default:return null}}function y0(t,n){switch(yf(n),n.tag){case 3:Ta(gn),Z();break;case 26:case 27:case 5:Ue(n);break;case 4:Z();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:Ff(n);break;case 10:Ta(n.type);break;case 22:case 23:fi(n),Pf(),t!==null&&Me(Gr);break;case 24:Ta(gn)}}function Jo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,m=a.inst;s=c(),m.destroy=s}a=a.next}while(a!==l)}}catch(A){Xe(n,n.return,A)}}function rr(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var m=s.inst,A=m.destroy;if(A!==void 0){m.destroy=void 0,l=n;var F=a,$=A;try{$()}catch(ft){Xe(l,F,ft)}}}s=s.next}while(s!==c)}}catch(ft){Xe(n,n.return,ft)}}function M0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{fg(n,a)}catch(s){Xe(t,t.return,s)}}}function E0(t,n,a){a.props=qr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Xe(t,n,s)}}function $i(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=xa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=N_(c)),s=l.ref;break;case 7:if(t.stateNode===null){var m=new gi(t);_(t.child,!1,yM,m,void 0,void 0),t.stateNode=m}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(A){Xe(t,n,A)}}function Fn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Xe(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Xe(t,n,l)}else a.current=null}function Tu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)I_(t.stateNode,n[a])}function T0(t){for(var n=t.return;n!==null&&(pd(n)&&I_(t.stateNode,n.stateNode),!hd(n));)n=n.return}function $o(t){for(var n=t.return;n!==null&&(pd(n)&&MM(t.stateNode,n.stateNode),!hd(n));)n=n.return}function hd(t){return t.tag===5||t.tag===3||t.tag===27}function pd(t){return t&&t.tag===7&&t.stateNode!==null}function md(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Xe(t,t.return,l)}}function gd(t,n,a){try{var s=t.stateNode;iM(s,t.type,a,n),s[Ln]=n}catch(l){Xe(t,t.return,l)}}function b0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&dr(t.type)||t.tag===4}function _d(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||b0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&dr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vd(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Qi)),Tu(t,s),ue=!0;else if(l!==4&&(l===27&&(Tu(t,s),s=null,dr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(vd(t,n,a,s),t=t.sibling;t!==null;)vd(t,n,a,s),t=t.sibling}function bu(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),Tu(t,s),ue=!0;else if(l!==4&&(l===27&&(Tu(t,s),s=null,dr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(bu(t,n,a,s),t=t.sibling;t!==null;)bu(t,n,a,s),t=t.sibling}function A0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);zn(n,s,a),n[Mn]=t,n[Ln]=a}catch(c){Xe(t,t.return,c)}}var Au=!1,di=null;function R0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Au=!0)}var ta=null;function C0(){var t=ta;return ta=null,t}var $n=0;function Ls(t,n,a,s,l){return $n=0,w0(t.child,n,a,s,l)}function w0(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(s!==null){var A=eh(m);s.push(A),A.view&&(c=!0)}else c||eh(m).view&&(c=!0);Au=!0,C_(m,$n===0?n:n+"_"+$n,a),$n++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||w0(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function ea(t,n){for(;t!==null;)t.tag===5?w_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ea(t.child,n)),t=t.sibling}function Ru(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ru(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=Sa(n.default,n.share),n!=="none"&&(Ls(t,a,n,null,!1)||ea(t.child,!1))}t=t.sibling}}function xd(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=xa(s,a),c=Sa(s.default,a.paired?s.share:s.enter);c!=="none"?Ls(t,l,c,null,!1)?(Ru(t),a.paired||n||Gs(t,s.onEnter)):ea(t.child,!1):Ru(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xd(t,n),t=t.sibling;else Ru(t)}function Sd(t){if(di!==null&&di.size!==0){var n=di;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=Sa(a.default,a.share);if(c!=="none"&&(Ls(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Gs(t,a.onShare)):ea(t.child,!1)),n.delete(s),n.size===0)break}}}Sd(t)}t=t.sibling}}}function yd(t){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode),s=di!==null?di.get(a):void 0,l=Sa(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(Ls(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,di.delete(a),Gs(t,n.onShare)):Gs(t,n.onExit):ea(t.child,!1)),di!==null&&Sd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yd(t),t=t.sibling;else di!==null&&Sd(t)}function N0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode);n=Sa(n.default,n.update),t.flags&=-5,n!=="none"&&Ls(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&N0(t);t=t.sibling}}function Md(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ea(t.child,!1))}Md(t)}t=t.sibling}}function Cu(t){if(t.tag===30)t.stateNode.paired=null,ea(t.child,!1),Md(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cu(t),t=t.sibling;else Md(t)}function D0(t){for(t=t.child;t!==null;)t.tag===30?ea(t.child,!1):(t.subtreeFlags&33554432)!==0&&D0(t),t=t.sibling}function Ed(t,n,a,s,l,c,m){for(var A=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(c!==null&&$n<c.length){var $=c[$n],ft=eh(F);($.view||ft.view)&&(A=!0);var Tt;if(Tt=(t.flags&4)===0)if(ft.clip)Tt=!0;else{Tt=$.rect;var j=ft.rect;Tt=Tt.y!==j.y||Tt.x!==j.x||Tt.height!==j.height||Tt.width!==j.width}Tt&&(t.flags|=4),ft.abs?ft=!$.abs:($=$.rect,ft=ft.rect,ft=$.height!==ft.height||$.width!==ft.width),ft&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&C_(F,$n===0?a:a+"_"+$n,l),A&&(t.flags&4)!==0||(ta===null&&(ta=[]),ta.push(F,$n===0?s:s+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:Ed(t,n.child,a,s,l,c,m)&&(A=!0));n=n.sibling}return A}function U0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=xa(a,s),c=Sa(a.default,a.update),m;m=t.memoizedState,t.memoizedState=null,s=t;var A=t.child;$n=0,l=Ed(s,A,l,l,c,m,!1),(t.flags&4)!==0&&l&&Gs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&U0(t);t=t.sibling}}var wn=!1,He=!1,na=!1,Td=!1,L0=typeof WeakSet=="function"?WeakSet:Set,Nn=null,ia=!1,tl=!1,wu=!1,bd=!1;function Uy(t,n,a){if(t=t.containerInfo,Qd=js,t=Fm(t),ff(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break t}var A=0,F=-1,$=-1,ft=0,Tt=0,j=t,lt=null;e:for(;;){for(var Gt;j!==s||c!==0&&j.nodeType!==3||(F=A+c),j!==m||l!==0&&j.nodeType!==3||($=A+l),j.nodeType===3&&(A+=j.nodeValue.length),(Gt=j.firstChild)!==null;)lt=j,j=Gt;for(;;){if(j===t)break e;if(lt===s&&++ft===c&&(F=A),lt===m&&++Tt===l&&($=A),(Gt=j.nextSibling)!==null)break;j=lt,lt=j.parentNode}j=Gt}s=F===-1||$===-1?null:{start:F,end:$}}else s=null}s=s||{start:0,end:0}}else s=null;for(jd={focusedElem:t,selectionRange:s},js=!1,a=(a&335544064)===a,Nn=n,n=a?9270:1024;Nn!==null;){if(t=Nn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&yd(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&R0(t),Nu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&yd(s),Nu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&R0(t),Nu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Nn=s):(a&&N0(t),Nu(a))}}di=null}function Nu(t){for(;Nn!==null;){var n=Nn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var m=qr(n.type,l);a=c.getSnapshotBeforeUpdate(m,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(A){Xe(n,n.return,A)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)ah(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":ah(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=xa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=Sa(l.default,l.update),l!=="none"&&Ls(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Nn=s;break}Nn=n.return}}function O0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:aa(t,a),s&4&&Jo(5,a);break;case 1:if(aa(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(m){Xe(a,a.return,m)}else{var l=qr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){Xe(a,a.return,m)}}s&64&&M0(a),s&512&&$i(a,a.return);break;case 3:if(aa(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{fg(t,n)}catch(m){Xe(a,a.return,m)}}break;case 27:n===null&&s&4&&A0(a);case 26:case 5:aa(t,a),n===null&&s&4&&md(a),s&512&&$i(a,a.return);break;case 12:aa(t,a);break;case 31:aa(t,a),s&4&&z0(t,a);break;case 13:aa(t,a),s&4&&B0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Xy.bind(null,a),bM(t,a))));break;case 22:if(s=a.memoizedState!==null||wn,!s){var c=n!==null&&n.memoizedState!==null||He;n=wn,l=He,wn=s,(He=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Bi(t,a,s)):aa(t,a),wn=n,He=l}break;case 30:aa(t,a),s&512&&$i(a,a.return);break;case 7:s&512&&$i(a,a.return);default:aa(t,a)}}function Ad(t,n){for(t=t.child;t!==null;)P0(t,n),t=t.sibling}function P0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(F){Xe(t,t.return,F)}Rd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ue=!0}catch(F){Xe(t,t.return,F)}break;case 18:try{var A=t.stateNode;n?R_(A,!0):R_(t.stateNode,!1)}catch(F){Xe(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&Ad(t,n);break;default:Ad(t,n)}}function Rd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:P0(a,s);break t;case 22:a.memoizedState===null&&Rd(a,s);break t;default:Rd(a,s)}}t=t.sibling}}function I0(t){var n=t.alternate;n!==null&&(t.alternate=null,I0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Pt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,ti=!1;function Fi(t,n,a){for(a=a.child;a!==null;)F0(t,n,a),a=a.sibling}function F0(t,n,a){if(ne&&typeof ne.onCommitFiberUnmount=="function")try{ne.onCommitFiberUnmount(jt,a)}catch{}switch(a.tag){case 26:He||Fn(a,n),Fi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!He&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:He||Fn(a,n),$o(a);var s=tn,l=ti;dr(a.type)&&(tn=a.stateNode,ti=!1),Fi(t,n,a),G_(a.stateNode,a.type,a.memoizedProps),tn=s,ti=l;break;case 5:He||Fn(a,n),$o(a);case 6:if(a.tag===6&&$o(a),s=tn,l=ti,tn=null,Fi(t,n,a),tn=s,ti=l,tn!==null)if(ti)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),ue=!0}catch(c){Xe(a,n,c)}else try{tn.removeChild(a.stateNode),ue=!0}catch(c){Xe(a,n,c)}break;case 18:tn!==null&&(ti?(t=tn,A_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Js(t)):A_(tn,a.stateNode));break;case 4:s=tn,l=ti,tn=a.stateNode.containerInfo,ti=!0,Fi(t,n,a),tn=s,ti=l;break;case 0:case 11:case 14:case 15:rr(2,a,n),He||rr(4,a,n),Fi(t,n,a);break;case 1:He||(Fn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&E0(a,n,s)),Fi(t,n,a);break;case 21:Fi(t,n,a);break;case 22:He=(s=He)||a.memoizedState!==null,Fi(t,n,a),He=s;break;case 30:Fn(a,n),Fi(t,n,a);break;case 7:He||Fn(a,n),Fi(t,n,a);break;default:Fi(t,n,a)}}function z0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Js(t)}catch(a){Xe(n,n.return,a)}}}function B0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Js(t)}catch(a){Xe(n,n.return,a)}}function Ly(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new L0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new L0),n;default:throw Error(r(435,t.tag))}}function Du(t,n){var a=Ly(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=Wy.bind(null,t,s);s.then(l,l)}})}function Yn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],m=t,A=n,F=A;t:for(;F!==null;){switch(F.tag){case 27:if(dr(F.type)){tn=F.stateNode,ti=!1;break t}break;case 5:tn=F.stateNode,ti=!1;break t;case 3:case 4:tn=F.stateNode.containerInfo,ti=!0;break t}F=F.return}if(tn===null)throw Error(r(160));F0(m,A,c),tn=null,ti=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)H0(n,t,a),n=n.sibling}var zi=null;function H0(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var m=s[c];m.ref.impl=m.nextImpl}Yn(n,t,a),Zn(t),l&4&&(rr(3,t,t.return),Jo(3,t),rr(5,t,t.return));break;case 1:Yn(n,t,a),Zn(t),l&512&&(He||s===null||Fn(s,s.return)),l&64&&wn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=zi,Yn(n,t,a),Zn(t),l&512&&(He||s===null||Fn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(wn)t.stateNode=E_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ot]||s[Mn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),zn(s,n,a),s[Mn]=t,zt(s),n=s;break t;case"link":if(c=Y_("link","href",l).get(n+(a.href||""))){for(m=0;m<c.length;m++)if(s=c[m],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(m,1);break e}}s=l.createElement(n),zn(s,n,a),l.head.appendChild(s);break;case"meta":if(c=Y_("meta","content",l).get(n+(a.content||""))){for(m=0;m<c.length;m++)if(s=c[m],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(m,1);break e}}s=l.createElement(n),zn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Mn]=t,zt(s),n=s}t.stateNode=n}else wn||fh(c,t.type,t.stateNode);else t.stateNode=q_(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||He||n.parentNode.removeChild(n)):l.count--,a===null?wn||fh(c,t.type,t.stateNode):q_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&gd(t,t.memoizedProps,s.memoizedProps);break;case 27:Yn(n,t,a),Zn(t),l&512&&(He||s===null||Fn(s,s.return)),s!==null&&l&4&&gd(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=na,na=!1,Yn(n,t,a),na=c,Zn(t),l&512&&(He||s===null||Fn(s,s.return)),t.flags&32){n=t.stateNode;try{ms(n,""),ue=!0}catch(ft){Xe(t,t.return,ft)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,gd(t,n,s!==null?s.memoizedProps:n)),l&1024&&(Td=!0);break;case 6:if(Yn(n,t,a),Zn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ue=!0}catch(ft){Xe(t,t.return,ft)}}break;case 3:if(ue=!1,qu=null,c=zi,zi=ul(n.containerInfo),Yn(n,t,a),zi=c,Zn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Js(n.containerInfo)}catch(ft){Xe(t,t.return,ft)}Td&&(Td=!1,G0(t)),ue=!1;break;case 4:l=na,na=wn,s=Dr(),c=zi,zi=ul(t.stateNode.containerInfo),Yn(n,t,a),Zn(t),zi=c,ue&&tl&&(wu=!0),ue=s,na=l;break;case 12:Yn(n,t,a),Zn(t);break;case 31:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 13:Yn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Ou=B()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 22:c=t.memoizedState!==null,m=s!==null&&s.memoizedState!==null;var A=wn,F=He,$=na;wn=A||c,na=$||c,He=F||m,Yn(n,t,a),He=F,na=$,wn=A,Zn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||m||wn||He||(n=m||He,a=wn,s=He,wn=c||wn,He=n,sr(t,2),wn=a,He=s),!c&&na||Ad(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Du(t,a))));break;case 19:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 30:l&512&&(He||s===null||Fn(s,s.return)),l=Dr(),c=tl,m=(a&335544064)===a,A=t.memoizedProps,tl=m&&Sa(A.default,A.update)!=="none",Yn(n,t,a),Zn(t),m&&s!==null&&ue&&(t.flags|=4),tl=c,ue=l;break;case 21:break;case 7:l&512&&(He||s===null||Fn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Yn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(b0(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(pd(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(hd(l))break;l=l.return}var m=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var A=a.stateNode,F=_d(t);bu(t,F,A,m);break;case 5:var $=a.stateNode;a.flags&32&&(ms($,""),a.flags&=-33);var ft=_d(t);bu(t,ft,$,m);break;case 3:case 4:var Tt=a.stateNode.containerInfo,j=_d(t);vd(t,j,Tt,m);break;default:throw Error(r(161))}}catch(lt){Xe(t,t.return,lt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function G0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;G0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,js=!0,n.reset(),js=!1),t=t.sibling}}function Os(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)V0(n,t),n=n.sibling;else U0(n)}function V0(t,n){var a=t.alternate;if(a===null)xd(t,!1);else switch(t.tag){case 3:if(bd=ia=!1,C0(),Os(n,t),!ia&&!wu){if(t=ta,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];w_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),bd=!0}ta=null;break;case 5:Os(n,t);break;case 4:s=ia,ia=!1,Os(n,t),ia&&(wu=!0),ia=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?xd(t,!1):Os(n,t));break;case 30:s=ia,l=C0(),ia=!1,Os(n,t),ia&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;n=xa(c,m),m=xa(a.memoizedProps,m);var A=Sa(c.default,c.update);A==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,$n=0,n=Ed(t,a,n,m,A,c,!0),$n!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Gs(t,t.memoizedProps.onUpdate),ta=l):l!==null&&(l.push.apply(l,ta),ta=l),ia=(t.flags&32)!==0?!0:s;break;default:Os(n,t)}}function aa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)O0(t,n.alternate,n),n=n.sibling}function sr(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:rr(4,a,a.return),sr(a,s);break;case 1:Fn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&E0(a,a.return,l),sr(a,s);break;case 27:(s&2)!==0&&G_(a.stateNode,a.type,a.memoizedProps);case 5:Fn(a,a.return),a.tag!==5&&a.tag!==27||$o(a),sr(a,s);break;case 6:$o(a);break;case 26:Fn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||He||l.parentNode.removeChild(l),sr(a,s);break;case 22:a.memoizedState===null&&sr(a,s);break;case 30:Fn(a,a.return),sr(a,s);break;case 7:Fn(a,a.return);default:sr(a,s)}t=t.sibling}}function Bi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,m=c.flags,A=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Bi(l,c,a),Jo(4,c);break;case 1:if(Bi(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ft){Xe(s,s.return,ft)}if(s=c,l=s.updateQueue,l!==null){var F=s.stateNode;try{var $=l.shared.hiddenCallbacks;if($!==null)for(l.shared.hiddenCallbacks=null,l=0;l<$.length;l++)cg($[l],F)}catch(ft){Xe(s,s.return,ft)}}A&&m&64&&M0(c),$i(c,c.return);break;case 27:(a&2)!==0&&A0(c);case 5:c.tag!==5&&c.tag!==27||T0(c),Bi(l,c,a),A&&s===null&&m&4&&md(c),$i(c,c.return);break;case 6:T0(c);break;case 26:F=c.stateNode,c.memoizedState!==null||F===null||wn||fh(ul(F.ownerDocument),c.type,F),Bi(l,c,a),A&&s===null&&m&4&&md(c),$i(c,c.return);break;case 12:Bi(l,c,a);break;case 31:Bi(l,c,a),A&&m&4&&z0(l,c);break;case 13:Bi(l,c,a),A&&m&4&&B0(l,c);break;case 22:c.memoizedState===null&&Bi(l,c,a),$i(c,c.return);break;case 30:Bi(l,c,a),$i(c,c.return);break;case 7:$i(c,c.return);default:Bi(l,c,a)}n=n.sibling}}function Cd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Bo(a))}function wd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Bo(t))}function wi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)k0(t,n,a,s),n=n.sibling;else l&&D0(n)}function k0(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Cu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:wi(t,n,a,s),c&2048&&Jo(9,n);break;case 1:wi(t,n,a,s);break;case 3:wi(t,n,a,s),l&&bd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Bo(c)));break;case 12:if(c&2048){wi(t,n,a,s),c=n.stateNode;try{var m=n.memoizedProps,A=m.id,F=m.onPostCommit;typeof F=="function"&&F(A,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch($){Xe(n,n.return,$)}}else wi(t,n,a,s);break;case 31:wi(t,n,a,s);break;case 13:wi(t,n,a,s);break;case 23:break;case 22:m=n.stateNode,A=n.alternate,n.memoizedState!==null?(l&&A!==null&&A.memoizedState===null&&Cu(A),m._visibility&2?wi(t,n,a,s):el(t,n)):(l&&A!==null&&A.memoizedState!==null&&Cu(n),m._visibility&2?wi(t,n,a,s):(m._visibility|=2,Ps(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Cd(A,n);break;case 24:wi(t,n,a,s),c&2048&&wd(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(ea(c.child,!0),ea(n.child,!0))),wi(t,n,a,s);break;default:wi(t,n,a,s)}}function Ps(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,m=n,A=a,F=s,$=m.flags;switch(m.tag){case 0:case 11:case 15:Ps(c,m,A,F,l),Jo(8,m);break;case 23:break;case 22:var ft=m.stateNode;m.memoizedState!==null?ft._visibility&2?Ps(c,m,A,F,l):el(c,m):(ft._visibility|=2,Ps(c,m,A,F,l)),l&&$&2048&&Cd(m.alternate,m);break;case 24:Ps(c,m,A,F,l),l&&$&2048&&wd(m.alternate,m);break;default:Ps(c,m,A,F,l)}n=n.sibling}}function el(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:el(a,s),l&2048&&Cd(s.alternate,s);break;case 24:el(a,s),l&2048&&wd(s.alternate,s);break;default:el(a,s)}n=n.sibling}}var Yr=8192;function Zr(t,n,a){if(t.subtreeFlags&Yr)for(t=t.child;t!==null;)X0(t,n,a),t=t.sibling}function X0(t,n,a){switch(t.tag){case 26:Zr(t,n,a),t.flags&Yr&&(t.memoizedState!==null?BM(a,zi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&j_(a,t)));break;case 5:Zr(t,n,a),t.flags&Yr&&(t=t.stateNode,(n&335544128)===n&&j_(a,t));break;case 3:case 4:var s=zi;zi=ul(t.stateNode.containerInfo),Zr(t,n,a),zi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Yr,Yr=16777216,Zr(t,n,a),Yr=s):Zr(t,n,a));break;case 30:if((t.flags&Yr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,di===null&&(di=new Map),di.set(s,l)}Zr(t,n,a);break;default:Zr(t,n,a)}}function W0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function nl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Nn=s,Y0(s,t)}W0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)q0(t),t=t.sibling}function q0(t){switch(t.tag){case 0:case 11:case 15:nl(t),t.flags&2048&&rr(9,t,t.return);break;case 3:nl(t);break;case 12:nl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uu(t)):nl(t);break;default:nl(t)}}function Uu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Nn=s,Y0(s,t)}W0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:rr(8,n,n.return),Uu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uu(n));break;default:Uu(n)}t=t.sibling}}function Y0(t,n){for(;Nn!==null;){var a=Nn;switch(a.tag){case 0:case 11:case 15:rr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Bo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Nn=s;else t:for(a=t;Nn!==null;){s=Nn;var l=s.sibling,c=s.return;if(I0(s),s===a){Nn=null;break t}if(l!==null){l.return=c,Nn=l;break t}Nn=c}}}var Oy={getCacheForType:function(t){var n=On(gn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return On(gn).controller.signal}},Py=typeof WeakMap=="function"?WeakMap:Map,Be=0,Qe=null,Ee=null,be=0,ke=0,hi=null,or=!1,Is=!1,Nd=!1,wa=0,cn=0,lr=0,Kr=0,Lu=0,pi=0,Fs=0,il=null,ei=null,Dd=!1,Ou=0,Z0=0,Pu=1/0,Iu=null,ur=null,on=0,Hi=null,Qr=null,ra=0,Ud=0,Ld=null,K0=null,zs=null,Bs=null,Hs=null,al=0,Fu=null;function mi(){return(Be&2)!==0&&be!==0?be&-be:St.T!==null?kd():Ro()}function Q0(){if(pi===0)if((be&536870912)===0||Se){var t=li;li<<=1,(li&3932160)===0&&(li=262144),pi=t}else pi=536870912;return t=Pn.current,t!==null&&(t.flags|=32),pi}function Gs(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=N_(xa(t.memoizedProps,a))),Bs===null&&(Bs=[]),Bs.push(n.bind(null,s))}}function ni(t,n,a){(t===Qe&&(ke===2||ke===9)||t.cancelPendingCommit!==null)&&(Vs(t,0),cr(t,be,pi,!1)),Xa(t,a),((Be&2)===0||t!==Qe)&&(t===Qe&&((Be&2)===0&&(Kr|=a),cn===4&&cr(t,be,pi,!1)),sa(t))}function j0(t,n,a){if((Be&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||ka(t,n),l=s?zy(t,n):Pd(t,n,!0),c=s;do{if(l===0){Is&&!s&&cr(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!Iy(a)){l=Pd(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var A=t;l=il;var F=A.current.memoizedState.isDehydrated;if(F&&(Vs(A,m).flags|=256),m=Pd(A,m,!1),m!==2&&m!==6){if(Nd&&!F){A.errorRecoveryDisabledLanes|=c,Kr|=c,l=4;break t}c=ei,ei=l,c!==null&&(ei===null?ei=c:ei.push.apply(ei,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){Vs(t,0),cr(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:cr(s,n,pi,!or);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Ou+300-B(),10<l)){if(cr(s,n,pi,!or),us(s,0,!0)!==0)break t;ra=n,s.timeoutHandle=th(J0.bind(null,s,a,ei,Iu,Dd,n,pi,Kr,Fs,or,c,"Throttled",-0,0),l);break t}J0(s,a,ei,Iu,Dd,n,pi,Kr,Fs,or,c,null,-0,0)}}break}while(!0);sa(t)}function J0(t,n,a,s,l,c,m,A,F,$,ft,Tt,j,lt){t.timeoutHandle=-1;var Gt=n.subtreeFlags,Qt=(c&335544064)===c;if(Tt=null,(Qt||Gt&8192||(Gt&16785408)===16785408)&&(Tt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qi},di=null,X0(n,c,Tt),Qt&&(Gt=Tt,Qt=t.containerInfo,Qt=(Qt.nodeType===9?Qt:Qt.ownerDocument).__reactViewTransition,Qt!=null&&(Gt.count++,Gt.waitingForViewTransition=!0,Gt=dl.bind(Gt),Qt.finished.then(Gt,Gt))),Gt=(c&62914560)===c?Ou-B():(c&4194048)===c?Z0-B():0,Gt=HM(Tt,Gt),Gt!==null)){ra=c,t.cancelPendingCommit=Gt(s_.bind(null,t,n,c,a,s,l,m,A,F,$,ft,Tt,null,j,lt)),cr(t,c,m,!$);return}s_(t,n,c,a,s,l,m,A,F,$,ft,Tt)}function Iy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!ci(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function cr(t,n,a,s){n=Eo(t,n),n&=~Lu,n&=~Kr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-qt(l),m=1<<c;s[c]=-1,l&=~m}a!==0&&To(t,a,n)}function zu(){return(Be&6)===0?(rl(0),!1):!0}function Od(){if(Ee!==null){if(ke===0)var t=Ee.return;else t=Ee,Ea=Fr=null,Vf(t),Cs=null,Vo=0,t=Ee;for(;t!==null;)y0(t.alternate,t),t=t.return;Ee=null}}function Vs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,sM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ra=0,Od(),Qe=t,Ee=a=ya(t.current,null),be=n,ke=0,hi=null,or=!1,Is=ka(t,n),Nd=!1,Fs=pi=Lu=Kr=lr=cn=0,ei=il=null,Dd=!1,wa=Eo(t,n),ql(),a}function $0(t,n){ge=null,St.H=_u,n===Rs||n===iu?(n=sg(),ke=3):n===wf?(n=sg(),ke=4):ke=n===id?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,hi=n,Ee===null&&(cn=1,vu(t,bi(n,t.current)))}function t_(){var t=Pn.current;return t===null?!0:(be&4194048)===be?Gn===null:(be&62914560)===be||(be&536870912)!==0?t===Gn:!1}function e_(){var t=St.H;return St.H=_u,t===null?_u:t}function n_(){var t=St.A;return St.A=Oy,t}function Bu(){cn=4,or||(be&4194048)!==be&&Pn.current!==null||(Is=!0),(lr&134217727)===0&&(Kr&134217727)===0||Qe===null||cr(Qe,be,pi,!1)}function Pd(t,n,a){var s=Be;Be|=2;var l=e_(),c=n_();(Qe!==t||be!==n)&&(Iu=null,Vs(t,n)),n=!1;var m=cn;t:do try{if(ke!==0&&Ee!==null){var A=Ee,F=hi;switch(ke){case 8:Od(),m=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var $=ke;if(ke=0,hi=null,ks(t,A,F,$),a&&Is){m=0;break t}break;default:$=ke,ke=0,hi=null,ks(t,A,F,$)}}Fy(),m=cn;break}catch(ft){$0(t,ft)}while(!0);return n&&t.shellSuspendCounter++,Ea=Fr=null,Be=s,St.H=l,St.A=c,Ee===null&&(Qe=null,be=0,ql()),m}function Fy(){for(;Ee!==null;)i_(Ee)}function zy(t,n){var a=Be;Be|=2;var s=e_(),l=n_();Qe!==t||be!==n?(Iu=null,Pu=B()+500,Vs(t,n)):Is=ka(t,n);t:do try{if(ke!==0&&Ee!==null){n=Ee;var c=hi;e:switch(ke){case 1:ke=0,hi=null,ks(t,n,c,1);break;case 2:case 9:if(ag(c)){ke=0,hi=null,a_(n);break}n=function(){ke!==2&&ke!==9||Qe!==t||(ke=7),sa(t)},c.then(n,n);break t;case 3:ke=7;break t;case 4:ke=5;break t;case 7:ag(c)?(ke=0,hi=null,a_(n)):(ke=0,hi=null,ks(t,n,c,7));break;case 5:var m=null;switch(Ee.tag){case 26:m=Ee.memoizedState;case 5:case 27:var A=Ee;if(m?K_(m):A.stateNode.complete){ke=0,hi=null;var F=A.sibling;if(F!==null)Ee=F;else{var $=A.return;$!==null?(Ee=$,Hu($)):Ee=null}break e}}ke=0,hi=null,ks(t,n,c,5);break;case 6:ke=0,hi=null,ks(t,n,c,6);break;case 8:Od(),cn=6;break t;default:throw Error(r(462))}}By();break}catch(ft){$0(t,ft)}while(!0);return Ea=Fr=null,St.H=s,St.A=l,Be=a,Ee!==null?0:(Qe=null,be=0,ql(),cn)}function By(){for(;Ee!==null&&!dt();)i_(Ee)}function i_(t){var n=x0(t.alternate,t,wa);t.memoizedProps=t.pendingProps,n===null?Hu(t):Ee=n}function a_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=d0(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=d0(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:Vf(n);var s=n;s===Cn&&(Se?(Jl(s),s.tag===5&&s.stateNode!=null&&(je=s.stateNode)):(Jl(s),Se=!0));default:y0(a,n),n=Ee=Ym(n,wa),n=x0(a,n,wa)}t.memoizedProps=t.pendingProps,n===null?Hu(t):Ee=n}function ks(t,n,a,s){Ea=Fr=null,Vf(n),Cs=null,Vo=0;var l=n.return;try{if(Ay(t,l,n,a,be)){cn=1,vu(t,bi(a,t.current)),Ee=null;return}}catch(c){if(l!==null)throw Ee=l,c;cn=1,vu(t,bi(a,t.current)),Ee=null;return}n.flags&32768?(Se||s===1?t=!0:Is||(be&536870912)!==0?t=!1:(or=t=!0,(s===2||s===9||s===3||s===6)&&(s=Pn.current,s!==null&&s.tag===13&&(s.flags|=16384))),r_(n,t)):Hu(n)}function Hu(t){var n=t;do{if((n.flags&32768)!==0){r_(n,or);return}t=n.return;var a=Ny(n.alternate,n,wa);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);cn===0&&(cn=5)}function r_(t,n){do{var a=Dy(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);cn=6,Ee=null}function s_(t,n,a,s,l,c,m,A,F,$,ft,Tt){t.cancelPendingCommit=null;do Gu();while(on!==0);if((Be&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Qe&&(Ee=Qe=null,be=0),Qr=n,Hi=t,ra=a,Ld=l,K0=s,Hy(t,n,a,m,A,F,Tt)}}function Hy(t,n,a,s,l,c,m){var A=n.lanes|n.childLanes;if(Ud=A,A|=gf,ds(t,a,A,s,l,c),Bs=null,(a&335544064)===a?(Hs=py(t),s=10262):(Hs=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,qy(vt,function(){return Bd(),null})):(t.callbackNode=null,t.callbackPriority=0),Au=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=St.T,St.T=null,l=wt.p,wt.p=2,c=Be,Be|=4;try{Uy(t,n,a)}finally{Be=c,wt.p=l,St.T=s}}on=1,Au?zs=dM(m,t.containerInfo,Hs,Id,Fd,Vy,zd,Bd,Gy):(Id(),Fd(),zd())}function Gy(t){if(on!==0){var n=Hi.onRecoverableError;n(t,{componentStack:null})}}function Vy(){on===3&&(on=0,V0(Qr,Hi),on=4)}function Id(){if(on===1){on=0;var t=Hi,n=Qr,a=ra,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=St.T,St.T=null;var l=wt.p;wt.p=2;var c=Be;Be|=4;try{tl=wu=!1,H0(n,t,a),a=jd;var m=Fm(t.containerInfo),A=a.focusedElem,F=a.selectionRange;if(m!==A&&A&&A.ownerDocument&&Im(A.ownerDocument.documentElement,A)){if(F!==null&&ff(A)){var $=F.start,ft=F.end;if(ft===void 0&&(ft=$),"selectionStart"in A)A.selectionStart=$,A.selectionEnd=Math.min(ft,A.value.length);else{var Tt=A.ownerDocument||document,j=Tt&&Tt.defaultView||window;if(j.getSelection){var lt=j.getSelection(),Gt=A.textContent.length,Qt=Math.min(F.start,Gt),_e=F.end===void 0?Qt:Math.min(F.end,Gt);!lt.extend&&Qt>_e&&(m=_e,_e=Qt,Qt=m);var J=Pm(A,Qt),k=Pm(A,_e);if(J&&k&&(lt.rangeCount!==1||lt.anchorNode!==J.node||lt.anchorOffset!==J.offset||lt.focusNode!==k.node||lt.focusOffset!==k.offset)){var rt=Tt.createRange();rt.setStart(J.node,J.offset),lt.removeAllRanges(),Qt>_e?(lt.addRange(rt),lt.extend(k.node,k.offset)):(rt.setEnd(k.node,k.offset),lt.addRange(rt))}}}}for(Tt=[],lt=A;lt=lt.parentNode;)lt.nodeType===1&&Tt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<Tt.length;A++){var Et=Tt[A];Et.element.scrollLeft=Et.left,Et.element.scrollTop=Et.top}}js=!!Qd,jd=Qd=null}finally{Be=c,wt.p=l,St.T=s}}t.current=n,on=2}}function Fd(){if(on===2){on=0;var t=Hi,n=Qr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=St.T,St.T=null;var s=wt.p;wt.p=2;var l=Be;Be|=4;try{O0(t,n.alternate,n)}finally{Be=l,wt.p=s,St.T=a}}on=3}}function zd(){if(on===4||on===3){on=0;var t=zs;zs=null,yt();var n=Hi,a=Qr,s=ra,l=K0,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?on=5:(on=0,Qr=Hi=null,o_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(ur=null),hs(s),a=a.stateNode,ne&&typeof ne.onCommitFiberRoot=="function")try{ne.onCommitFiberRoot(jt,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=St.T,c=wt.p,wt.p=2,St.T=null;try{for(var m=n.onRecoverableError,A=0;A<l.length;A++){var F=l[A];m(F.value,{componentStack:F.stack})}}finally{St.T=a,wt.p=c}}if(l=Bs,m=Hs,Hs=null,l!==null&&(Bs=null,m===null&&(m=[]),t!==null))for(F=0;F<l.length;F++)a=(0,l[F])(m),a!==void 0&&t.finished.finally(a);(ra&3)!==0&&Gu(),sa(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Fu?al++:(al=0,Fu=n):(al=0,Fu=null),rl(0)}}function o_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Bo(n)))}function Gu(){return zs!==null&&(zs.skipTransition(),zs=null),Id(),Fd(),zd(),Bd()}function Bd(){if(on!==5)return!1;var t=Hi,n=Ud;Ud=0;var a=hs(ra),s=St.T,l=wt.p;try{wt.p=32>a?32:a,St.T=null,a=Ld,Ld=null;var c=Hi,m=ra;if(on=0,Qr=Hi=null,ra=0,(Be&6)!==0)throw Error(r(331));var A=Be;if(Be|=4,q0(c.current),k0(c,c.current,m,a),Be=A,rl(0,!1),ne&&typeof ne.onPostCommitFiberRoot=="function")try{ne.onPostCommitFiberRoot(jt,c)}catch{}return!0}finally{wt.p=l,St.T=s,o_(t,n)}}function l_(t,n,a){n=bi(a,n),n=nd(t.stateNode,n,2),t=er(t,n,2),t!==null&&(Xa(t,2),sa(t))}function Xe(t,n,a){if(t.tag===3)l_(t,t,a);else for(;n!==null;){if(n.tag===3){l_(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ur===null||!ur.has(s))){t=bi(a,t),a=a0(2),s=er(n,a,2),s!==null&&(r0(a,s,n,t),Xa(s,2),sa(s));break}}n=n.return}}function Hd(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new Py;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(Nd=!0,l.add(a),t=ky.bind(null,t,n,a),n.then(t,t))}function ky(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(be&a)===a&&((cn===4||cn===3&&(be&62914560)===be&&300>B()-Ou)&&(Be&2)===0?Vs(t,0):Lu|=a,Fs===be&&(Fs=0)),sa(t)}function u_(t,n){n===0&&(n=cs()),t=Or(t,n),t!==null&&(Xa(t,n),sa(t))}function Xy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),u_(t,a)}function Wy(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),u_(t,a)}function qy(t,n){return ct(t,n)}var Xs=null,Ws=null,Gd=!1,Vu=!1,Vd=!1,fr=0;function sa(t){t!==Ws&&t.next===null&&(Ws===null?Xs=Ws=t:Ws=Ws.next=t),Vu=!0,Gd||(Gd=!0,Zy())}function rl(t,n){if(!Vd&&Vu){Vd=!0;do for(var a=!1,s=Xs;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var m=s.suspendedLanes,A=s.pingedLanes;c=(1<<31-qt(42|t)+1)-1,c&=l&~(m&~A),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,h_(s,c))}else c=be,c=us(s,s===Qe?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||ka(s,c)||(a=!0,h_(s,c));s=s.next}while(a);Vd=!1}}function Yy(){c_()}function c_(){Vu=Gd=!1;var t=0;fr!==0&&rM()&&(t=fr);for(var n=B(),a=null,s=Xs;s!==null;){var l=s.next,c=f_(s,n);c===0?(s.next=null,a===null?Xs=l:a.next=l,l===null&&(Ws=a)):(a=s,(t!==0||(c&3)!==0)&&(Vu=!0)),s=l}on!==0&&on!==5||rl(t),fr!==0&&(fr=0)}function f_(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-qt(c),A=1<<m,F=l[m];F===-1?((A&a)===0||(A&s)!==0)&&(l[m]=ga(A,n)):F<=n&&(t.expiredLanes|=A),c&=~A}if(n=Qe,a=be,a=us(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(ke===2||ke===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&K(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ka(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&K(s),hs(a)){case 2:case 8:a=P;break;case 32:a=vt;break;case 268435456:a=Lt;break;default:a=vt}return s=d_.bind(null,t),a=ct(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&K(s),t.callbackPriority=2,t.callbackNode=null,2}function d_(t,n){if(on!==0&&on!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Gu()&&t.callbackNode!==a)return null;var s=be;return s=us(t,t===Qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(j0(t,s,n),f_(t,B()),t.callbackNode!=null&&t.callbackNode===a?d_.bind(null,t):null)}function h_(t,n){if(Gu())return null;j0(t,n,!0)}function Zy(){oM(function(){(Be&6)!==0?ct(At,Yy):c_()})}function kd(){if(fr===0){var t=Hr;t===0&&(t=an,an<<=1,(an&261888)===0&&(an=256)),fr=t}return fr}function p_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:zl(t)}function Ky(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=p_((l[Ln]||null).action),m=s.submitter;m&&(n=(n=m[Ln]||null)?p_(n.formAction):m.getAttribute("formAction"),n!==null&&(c=n,m=null));var A=new Vl("action","action",null,s,l);t.push({event:A,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(fr!==0){var F=new FormData(l,m);jf(a,{pending:!0,data:F,method:l.method,action:c},null,F)}}else typeof c=="function"&&(A.preventDefault(),F=new FormData(l,m),jf(a,{pending:!0,data:F,method:l.method,action:c},c,F))},currentTarget:l}]})}}for(var Xd=0;Xd<mf.length;Xd++){var Wd=mf[Xd],Qy=Wd.toLowerCase(),jy=Wd[0].toUpperCase()+Wd.slice(1);Ii(Qy,"on"+jy)}Ii(Hm,"onAnimationEnd"),Ii(Gm,"onAnimationIteration"),Ii(Vm,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(sy,"onTransitionRun"),Ii(oy,"onTransitionStart"),Ii(ly,"onTransitionCancel"),Ii(km,"onTransitionEnd"),sn("onMouseEnter",["mouseout","mouseover"]),sn("onMouseLeave",["mouseout","mouseover"]),sn("onPointerEnter",["pointerout","pointerover"]),sn("onPointerLeave",["pointerout","pointerover"]),Re("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Re("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Re("onBeforeInput",["compositionend","keypress","textInput","paste"]),Re("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Jy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function m_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var m=s.length-1;0<=m;m--){var A=s[m],F=A.instance,$=A.currentTarget;if(A=A.listener,F!==c&&l.isPropagationStopped())break t;c=A,l.currentTarget=$;try{c(l)}catch(ft){Wl(ft)}l.currentTarget=null,c=F}else for(m=0;m<s.length;m++){if(A=s[m],F=A.instance,$=A.currentTarget,A=A.listener,F!==c&&l.isPropagationStopped())break t;c=A,l.currentTarget=$;try{c(l)}catch(ft){Wl(ft)}l.currentTarget=null,c=F}}}}function Te(t,n){var a=n[V];a===void 0&&(a=n[V]=new Set);var s=t+"__bubble";a.has(s)||(g_(n,t,2,!1),a.add(s))}function qd(t,n,a){var s=0;n&&(s|=4),g_(a,t,s,n)}var ku="_reactListening"+Math.random().toString(36).slice(2);function Yd(t){if(!t[ku]){t[ku]=!0,rn.forEach(function(a){a!=="selectionchange"&&(Jy.has(a)||qd(a,!1,t),qd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ku]||(n[ku]=!0,qd("selectionchange",!1,n))}}function g_(t,n,a,s){switch(rv(n)){case 2:var l=XM;break;case 8:l=WM;break;default:l=hh}a=l.bind(null,n,a,t),l=void 0,!tf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Zd(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var m=s.tag;if(m===3||m===4){var A=s.stateNode.containerInfo;if(A===l)break;if(m===4)for(m=s.return;m!==null;){var F=m.tag;if((F===3||F===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;A!==null;){if(m=Bt(A),m===null)return;if(F=m.tag,F===5||F===6||F===26||F===27){s=c=m;continue t}A=A.parentNode}}s=s.return}gm(function(){var $=c,ft=Jc(a),Tt=[];t:{var j=Xm.get(t);if(j!==void 0){var lt=Vl,Gt=t;switch(t){case"keypress":if(Hl(a)===0)break t;case"keydown":case"keyup":lt=IS;break;case"focusin":Gt="focus",lt=rf;break;case"focusout":Gt="blur",lt=rf;break;case"beforeblur":case"afterblur":lt=rf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=xm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=TS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=GS;break;case Hm:case Gm:case Vm:lt=RS;break;case km:lt=kS;break;case"scroll":case"scrollend":lt=MS;break;case"wheel":lt=WS;break;case"copy":case"cut":case"paste":lt=wS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=ym;break;case"submit":lt=BS;break;case"toggle":case"beforetoggle":lt=YS}var Qt=(n&4)!==0,_e=!Qt&&(t==="scroll"||t==="scrollend"),J=Qt?j!==null?j+"Capture":null:j;Qt=[];for(var k=$,rt;k!==null;){var Et=k;if(rt=Et.stateNode,Et=Et.tag,Et!==5&&Et!==26&&Et!==27||rt===null||J===null||(Et=Co(k,J),Et!=null&&Qt.push(ol(k,Et,rt))),_e)break;k=k.return}0<Qt.length&&(j=new lt(j,Gt,null,a,ft),Tt.push({event:j,listeners:Qt}))}}if((n&7)===0){t:{if(lt=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",lt&&a!==jc&&(Gt=a.relatedTarget||a.fromElement)&&(Bt(Gt)||Gt[R]))break t;(j||lt)&&(Gt=ft.window===ft?ft:(lt=ft.ownerDocument)?lt.defaultView||lt.parentWindow:window,j?(lt=a.relatedTarget||a.toElement,j=$,lt=lt?Bt(lt):null,lt!==null&&(_e=f(lt),Qt=lt.tag,lt!==_e||Qt!==5&&Qt!==27&&Qt!==6)&&(lt=null)):(j=null,lt=$),j!==lt&&(Qt=xm,Et="onMouseLeave",J="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Qt=ym,Et="onPointerLeave",J="onPointerEnter",k="pointer"),_e=j==null?Gt:oe(j),rt=lt==null?Gt:oe(lt),Gt=new Qt(Et,k+"leave",j,a,ft),Gt.target=_e,Gt.relatedTarget=rt,Et=null,Bt(ft)===$&&(Qt=new Qt(J,k+"enter",lt,a,ft),Qt.target=rt,Qt.relatedTarget=_e,Et=Qt),_e=Et,Qt=j&&lt?I(j,lt,$y):null,j!==null&&__(Tt,Gt,j,Qt,!1),lt!==null&&_e!==null&&__(Tt,_e,lt,Qt,!0)))}t:{if(j=$?oe($):window,lt=j.nodeName&&j.nodeName.toLowerCase(),lt==="select"||lt==="input"&&j.type==="file")var Yt=wm;else if(Rm(j))if(Nm)Yt=iy;else{Yt=ey;var Ae=ty}else lt=j.nodeName,!lt||lt.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?$&&Qc($.elementType)&&(Yt=wm):Yt=ny;if(Yt&&(Yt=Yt(t,$))){Cm(Tt,Yt,a,ft);break t}Ae&&Ae(t,j,$)}switch(Ae=$?oe($):window,t){case"focusin":(Rm(Ae)||Ae.contentEditable==="true")&&(xs=Ae,df=$,Io=null);break;case"focusout":Io=df=xs=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,zm(Tt,a,ft);break;case"selectionchange":if(ry)break;case"keydown":case"keyup":zm(Tt,a,ft)}var ee;if(of)t:{switch(t){case"compositionstart":var le="onCompositionStart";break t;case"compositionend":le="onCompositionEnd";break t;case"compositionupdate":le="onCompositionUpdate";break t}le=void 0}else vs?bm(t,a)&&(le="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(le="onCompositionStart");le&&(Mm&&a.locale!=="ko"&&(vs||le!=="onCompositionStart"?le==="onCompositionEnd"&&vs&&(ee=_m()):(qa=ft,ef="value"in qa?qa.value:qa.textContent,vs=!0)),Ae=Xu($,le),0<Ae.length&&(le=new Sm(le,t,null,a,ft),Tt.push({event:le,listeners:Ae}),ee?le.data=ee:(ee=Am(a),ee!==null&&(le.data=ee)))),(ee=KS?QS(t,a):jS(t,a))&&(le=Xu($,"onBeforeInput"),0<le.length&&(Ae=new Sm("onBeforeInput","beforeinput",null,a,ft),Tt.push({event:Ae,listeners:le}),Ae.data=ee)),Ky(Tt,t,$,a,ft)}m_(Tt,n)})}function ol(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Xu(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Co(t,a),l!=null&&s.unshift(ol(t,l,c)),l=Co(t,n),l!=null&&s.push(ol(t,l,c))),t.tag===3)return s;t=t.return}return[]}function $y(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function __(t,n,a,s,l){for(var c=n._reactName,m=[];a!==null&&a!==s;){var A=a,F=A.alternate,$=A.stateNode;if(A=A.tag,F!==null&&F===s)break;A!==5&&A!==26&&A!==27||$===null||(F=$,l?($=Co(a,c),$!=null&&m.unshift(ol(a,$,F))):l||($=Co(a,c),$!=null&&m.push(ol(a,$,F)))),a=a.return}m.length!==0&&t.push({event:n,listeners:m})}var tM=/\r\n?/g,eM=/\u0000|\uFFFD/g;function v_(t){return(typeof t=="string"?t:""+t).replace(tM,`
`).replace(eM,"")}function x_(t,n){return n=v_(n),v_(t)===n}function We(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||ms(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&ms(t,""+s);else return;break;case"className":yi(t,"class",s);break;case"tabIndex":yi(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":yi(t,a,s);break;case"style":pm(t,s,c);return;case"data":if(n!=="object"){yi(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&We(t,n,"name",l.name,l,null),We(t,n,"formEncType",l.formEncType,l,null),We(t,n,"formMethod",l.formMethod,l,null),We(t,n,"formTarget",l.formTarget,l,null)):(We(t,n,"encType",l.encType,l,null),We(t,n,"method",l.method,l,null),We(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Qi);return;case"onScroll":s!=null&&Te("scroll",t);return;case"onScrollEnd":s!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=zl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Te("beforetoggle",t),Te("toggle",t),ui(t,"popover",s);break;case"xlinkActuate":me(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":me(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":me(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":me(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":me(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":me(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":me(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":me(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":me(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ui(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=SS.get(a)||a,ui(t,a,s);else return}ue=!0}function Kd(t,n,a,s,l,c){switch(a){case"style":pm(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")ms(t,s);else if(typeof s=="number"||typeof s=="bigint")ms(t,""+s);else return;break;case"onScroll":s!=null&&Te("scroll",t);return;case"onScrollEnd":s!=null&&Te("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Ln]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}ue=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):ui(t,a,s)}return}ue=!0}function zn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var m=a[c];if(m!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:We(t,n,c,m,a,null)}}l&&We(t,n,"srcSet",a.srcSet,a,null),s&&We(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var A=c=m=l=null,F=null,$=null;for(s in a)if(a.hasOwnProperty(s)){var ft=a[s];if(ft!=null)switch(s){case"name":l=ft;break;case"type":m=ft;break;case"checked":F=ft;break;case"defaultChecked":$=ft;break;case"value":c=ft;break;case"defaultValue":A=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(r(137,n));break;default:We(t,n,s,ft,a,null)}}cm(t,c,A,F,$,m,l,!1);return;case"select":Te("invalid",t),s=m=c=null;for(l in a)if(a.hasOwnProperty(l)&&(A=a[l],A!=null))switch(l){case"value":c=A;break;case"defaultValue":m=A;break;case"multiple":s=A;default:We(t,n,l,A,a,null)}n=c,a=m,t.multiple=!!s,n!=null?ps(t,!!s,n,!1):a!=null&&ps(t,!!s,a,!0);return;case"textarea":Te("invalid",t),c=l=s=null;for(m in a)if(a.hasOwnProperty(m)&&(A=a[m],A!=null))switch(m){case"value":s=A;break;case"defaultValue":l=A;break;case"children":c=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:We(t,n,m,A,a,null)}dm(t,s,l,c);return;case"option":for(F in a)a.hasOwnProperty(F)&&(s=a[F],s!=null)&&(F==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":We(t,n,F,s,a,null));return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(s=0;s<sl.length;s++)Te(sl[s],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(s=a[$],s!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:We(t,n,$,s,a,null)}return;default:if(Qc(n)){for(ft in a)a.hasOwnProperty(ft)&&(s=a[ft],s!==void 0&&Kd(t,n,ft,s,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null&&We(t,n,A,s,a,null))}var nM={};function iM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,A=null,F=null,$=null,ft=null;for(lt in a){var Tt=a[lt];if(a.hasOwnProperty(lt)&&Tt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":F=Tt;default:s.hasOwnProperty(lt)||We(t,n,lt,null,s,Tt)}}for(var j in s){var lt=s[j];if(Tt=a[j],s.hasOwnProperty(j)&&(lt!=null||Tt!=null))switch(j){case"type":lt!==Tt&&(ue=!0),c=lt;break;case"name":lt!==Tt&&(ue=!0),l=lt;break;case"checked":lt!==Tt&&(ue=!0),$=lt;break;case"defaultChecked":lt!==Tt&&(ue=!0),ft=lt;break;case"value":lt!==Tt&&(ue=!0),m=lt;break;case"defaultValue":lt!==Tt&&(ue=!0),A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:lt!==Tt&&We(t,n,j,lt,s,Tt)}}Zc(t,m,A,F,$,ft,c,l);return;case"select":lt=m=A=j=null;for(c in a)if(F=a[c],a.hasOwnProperty(c)&&F!=null)switch(c){case"value":break;case"multiple":lt=F;default:s.hasOwnProperty(c)||We(t,n,c,null,s,F)}for(l in s)if(c=s[l],F=a[l],s.hasOwnProperty(l)&&(c!=null||F!=null))switch(l){case"value":c!==F&&(ue=!0),j=c;break;case"defaultValue":c!==F&&(ue=!0),A=c;break;case"multiple":c!==F&&(ue=!0),m=c;default:c!==F&&We(t,n,l,c,s,F)}n=A,a=m,s=lt,j!=null?ps(t,!!a,j,!1):!!s!=!!a&&(n!=null?ps(t,!!a,n,!0):ps(t,!!a,a?[]:"",!1));return;case"textarea":lt=j=null;for(A in a)if(l=a[A],a.hasOwnProperty(A)&&l!=null&&!s.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:We(t,n,A,null,s,l)}for(m in s)if(l=s[m],c=a[m],s.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(ue=!0),j=l;break;case"defaultValue":l!==c&&(ue=!0),lt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&We(t,n,m,l,s,c)}fm(t,j,lt);return;case"option":for(var Gt in a)j=a[Gt],a.hasOwnProperty(Gt)&&j!=null&&!s.hasOwnProperty(Gt)&&(Gt==="selected"?t.selected=!1:We(t,n,Gt,null,s,j));for(F in s)j=s[F],lt=a[F],s.hasOwnProperty(F)&&j!==lt&&(j!=null||lt!=null)&&(F==="selected"?(j!==lt&&(ue=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol"):We(t,n,F,j,s,lt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in a)j=a[Qt],a.hasOwnProperty(Qt)&&j!=null&&!s.hasOwnProperty(Qt)&&We(t,n,Qt,null,s,j);for($ in s)if(j=s[$],lt=a[$],s.hasOwnProperty($)&&j!==lt&&(j!=null||lt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(r(137,n));break;default:We(t,n,$,j,s,lt)}return;default:if(Qc(n)){for(var _e in a)j=a[_e],a.hasOwnProperty(_e)&&j!==void 0&&!s.hasOwnProperty(_e)&&Kd(t,n,_e,void 0,s,j);for(ft in s)j=s[ft],lt=a[ft],!s.hasOwnProperty(ft)||j===lt||j===void 0&&lt===void 0||Kd(t,n,ft,j,s,lt);return}}for(var J in a)j=a[J],a.hasOwnProperty(J)&&j!=null&&!s.hasOwnProperty(J)&&We(t,n,J,null,s,j);for(Tt in s)j=s[Tt],lt=a[Tt],!s.hasOwnProperty(Tt)||j===lt||j==null&&lt==null||We(t,n,Tt,j,s,lt)}function S_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function aM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,m=l.initiatorType,A=l.duration;if(c&&A&&S_(m)){for(m=0,A=l.responseEnd,s+=1;s<a.length;s++){var F=a[s],$=F.startTime;if($>A)break;var ft=F.transferSize,Tt=F.initiatorType;ft&&S_(Tt)&&(F=F.responseEnd,m+=ft*(F<A?1:(A-$)/(F-$)))}if(--s,n+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Qd=null,jd=null;function ll(t){return t.nodeType===9?t:t.ownerDocument}function y_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function M_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function E_(t,n,a,s){return a=ll(a).createElement(t),a[Mn]=s,a[Ln]=n,zn(a,t,n),zt(a),a}function Jd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $d=null;function rM(){var t=window.event;return t&&t.type==="popstate"?t===$d?!1:($d=t,!0):($d=null,!1)}var th=typeof setTimeout=="function"?setTimeout:void 0,sM=typeof clearTimeout=="function"?clearTimeout:void 0,T_=typeof Promise=="function"?Promise:void 0,b_=typeof requestAnimationFrame=="function"?requestAnimationFrame:th,oM=typeof queueMicrotask=="function"?queueMicrotask:typeof T_<"u"?function(t){return T_.resolve(null).then(t).catch(lM)}:th;function lM(t){setTimeout(function(){throw t})}function dr(t){return t==="head"}function A_(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Js(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")lh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,lh(a);for(var c=a.firstChild;c;){var m=c.nextSibling,A=c.nodeName;c[Ot]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=m}}else a==="body"&&lh(t.ownerDocument.body);a=l}while(a);Js(n)}function R_(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function C_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function w_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function uM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function eh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return uM(n,a,t)}function cM(t){return t.documentElement.clientHeight}function fM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function dM(t,n,a,s,l,c,m,A,F){var $=n.nodeType===9?n:n.ownerDocument;try{var ft=$.startViewTransition({update:function(){var j=$.defaultView,lt=j.navigation&&j.navigation.transition,Gt=$.fonts.status;s();var Qt=[];if(Gt==="loaded"&&(cM($),$.fonts.status==="loading"&&Qt.push($.fonts.ready)),Gt=Qt.length,t!==null)for(var _e=t.suspenseyImages,J=0,k=0;k<_e.length;k++){var rt=_e[k];if(!rt.complete){var Et=rt.getBoundingClientRect();if(0<Et.bottom&&0<Et.right&&Et.top<j.innerHeight&&Et.left<j.innerWidth){if(J+=Q_(rt),J>Yu){Qt.length=Gt;break}rt=new Promise(fM.bind(rt)),Qt.push(rt)}}}if(0<Qt.length)return j=Promise.race([Promise.all(Qt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(l,l),(lt?Promise.allSettled([lt.finished,j]):j).then(c,c);if(l(),lt)return lt.finished.then(c,c);c()},types:a});$.__reactViewTransition=ft;var Tt=[];return ft.ready.then(function(){for(var j=$.documentElement.getAnimations({subtree:!0}),lt=0;lt<j.length;lt++){var Gt=j[lt],Qt=Gt.effect,_e=Qt.pseudoElement;if(_e!=null&&_e.startsWith("::view-transition")){Tt.push(Gt),Gt=Qt.getKeyframes();for(var J=_e=void 0,k=!0,rt=0;rt<Gt.length;rt++){var Et=Gt[rt],Yt=Et.width;if(_e===void 0)_e=Yt;else if(_e!==Yt){k=!1;break}if(Yt=Et.height,J===void 0)J=Yt;else if(J!==Yt){k=!1;break}delete Et.width,delete Et.height,Et.transform==="none"&&delete Et.transform}k&&_e!==void 0&&J!==void 0&&(Qt.setKeyframes(Gt),k=getComputedStyle(Qt.target,Qt.pseudoElement),k.width!==_e||k.height!==J)&&(k=Gt[0],k.width=_e,k.height=J,k=Gt[Gt.length-1],k.width=_e,k.height=J,Qt.setKeyframes(Gt))}}m()},function(j){$.__reactViewTransition===ft&&($.__reactViewTransition=null);try{typeof j=="object"&&j!==null&&j.name==="InvalidStateError"&&(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null),j!==null&&F(j)}finally{s(),l(),m()}}),ft.finished.finally(function(){for(var j=0;j<Tt.length;j++)Tt[j].cancel();$.__reactViewTransition===ft&&($.__reactViewTransition=null),A()}),ft}catch{return s(),l(),m(),null}}function jr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}jr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:M({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},jr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},jr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function N_(t){return{name:t,group:new jr("group",t),imagePair:new jr("image-pair",t),old:new jr("old",t),new:new jr("new",t)}}function gi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(U_(c,t,n,a)===-1){var m=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(F){m.removeEventListener(t,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),s!==null&&(l=m.removeEventListener.bind(m,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=qs(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:l}),_(this._fragmentFiber.child,!1,hM,t,A,s)}this._eventListeners=c}};function hM(t,n,a,s){return y(t).addEventListener(n,a,s),!1}gi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=U_(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=qs(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,pM,t,a,l),s.splice(n,1),c!==null&&c()}};function pM(t,n,a,s){return y(t).removeEventListener(n,a,s),!1}function qs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function D_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function U_(t,n,a,s){if(t.length===0)return-1;s=D_(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&D_(c.optionsOrUseCapture)===s)return l}return-1}gi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,qs(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,qs(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},gi.prototype.focus=function(t){_(this._fragmentFiber.child,!0,L_,t,void 0,void 0)};function L_(t,n){return t.tag===6?!1:(t=y(t),AM(t,n))}gi.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,nh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!L_(n[a],t);a--);};function nh(t,n){return n.push(t),!1}gi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=ll(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,mM,t,void 0,void 0))};function mM(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,gM,t,void 0,void 0)};function gM(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}gi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,_M,t,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var s=Gi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Gi[n++]=s}Gi.length=n}};function _M(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Gi=[],ih=!1;function vM(t,n,a){Gi.push({fragmentInstance:t,observer:n,instance:a}),ih||(ih=!0,RM(function(){ih=!1;var s=Gi;Gi=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}gi.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,xM,t,void 0,void 0),t};function xM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}gi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},gi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,nh,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,T(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=C(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var c=T(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),A=l.compareDocumentPosition(t),F=m&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=s&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||F||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||SM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function SM(t,n,a,s,l){var c=Bt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=I(a,c,O),n===null?n=!1:(_(n,!0,H,c,a),c=E,E=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=I(s,c,O),n===null?n=!1:(_(n,!0,L,c,s),c=E,D=E=null,n=c!==null)),n):!1}function O_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];_(this._fragmentFiber.child,!1,nh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=C(this._fragmentFiber);if(s=a?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=y(s),O_(t,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=y(l),O_(l,a)):y(l).scrollIntoView(t),s+=a?-1:1}};function yM(t,n){return t=y(t),P_(t,n),!1}function P_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function I_(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,qs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var m=0,A=0;A<Gi.length;A++){var F=Gi[A];(F.fragmentInstance!==n||F.observer!==c||F.instance!==t)&&(Gi[m++]=F)}Gi.length=m,c.observe(t)}),P_(t,n))}function MM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,qs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?vM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ah(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ah(a),Pt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function EM(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ot])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ni(t.nextSibling),t===null)break}return null}function TM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ni(t.nextSibling),t===null))return null;return t}function F_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ni(t.nextSibling),t===null))return null;return t}function rh(t){return t.data==="$?"||t.data==="$~"}function sh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function bM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Ni(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var oh=null;function z_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ni(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function B_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function AM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function RM(t){b_(function(){b_(function(n){return t(n)})})}function H_(t,n,a){switch(n=ll(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function G_(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&We(t,n,s,null,nM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Qi&&(t.onclick=null),Pt(t)}function lh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Pt(t)}var Di=new Map,V_=new Set;function ul(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Na=wt.d;wt.d={f:CM,r:wM,D:NM,C:DM,L:UM,m:LM,X:PM,S:OM,M:IM};function CM(){var t=Na.f(),n=zu();return t||n}function wM(t){var n=Zt(t);n!==null&&n.tag===5&&n.type==="form"?Xg(n):Na.r(t)}var Ys=typeof document>"u"?null:document;function k_(t,n,a){var s=Ys;if(s&&typeof n=="string"&&n){var l=Ei(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),V_.has(l)||(V_.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),zn(n,"link",t),zt(n),s.head.appendChild(n)))}}function NM(t){Na.D(t),k_("dns-prefetch",t,null)}function DM(t,n){Na.C(t,n),k_("preconnect",t,n)}function UM(t,n,a){Na.L(t,n,a);var s=Ys;if(s&&t&&n){var l='link[rel="preload"][as="'+Ei(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Ei(a.imageSizes)+'"]')):l+='[href="'+Ei(t)+'"]';var c=l;switch(n){case"style":c=Zs(t);break;case"script":c=Ks(t)}if(!(Di.has(c)||(t=M({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Di.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(cl(c))||n==="script"&&s.querySelector(fl(c))))){var m=s.createElement("link");zn(m,"link",t),n==="style"&&(m[Wt]=!0,m.onload=m.onerror=function(){xe(m)}),zt(m),s.head.appendChild(m)}}}function LM(t,n){Na.m(t,n);var a=Ys;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+Ei(s)+'"][href="'+Ei(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ks(t)}if(!Di.has(c)&&(t=M({rel:"modulepreload",href:t},n),Di.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fl(c)))return}s=a.createElement("link"),zn(s,"link",t),zt(s),a.head.appendChild(s)}}}function OM(t,n,a){Na.S(t,n,a);var s=Ys;if(s&&t){var l=pe(s).hoistableStyles,c=Zs(t);n=n||"default";var m=l.get(c);if(!m){var A={loading:0,preload:null};if(m=s.querySelector(cl(c)))A.loading=5;else{t=M({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Di.get(c))&&uh(t,a);var F=m=s.createElement("link");zt(F),zn(F,"link",t),F._p=new Promise(function($,ft){F.onload=$,F.onerror=ft}),F.addEventListener("load",function(){A.loading|=1}),F.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Wu(m,n,s)}m={type:"stylesheet",instance:m,count:1,state:A},l.set(c,m)}}}function PM(t,n){Na.X(t,n);var a=Ys;if(a&&t){var s=pe(a).hoistableScripts,l=Ks(t),c=s.get(l);c||(c=a.querySelector(fl(l)),c||(t=M({src:t,async:!0},n),(n=Di.get(l))&&ch(t,n),c=a.createElement("script"),zt(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function IM(t,n){Na.M(t,n);var a=Ys;if(a&&t){var s=pe(a).hoistableScripts,l=Ks(t),c=s.get(l);c||(c=a.querySelector(fl(l)),c||(t=M({src:t,async:!0,type:"module"},n),(n=Di.get(l))&&ch(t,n),c=a.createElement("script"),zt(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function X_(t,n,a,s){var l=(l=nn.current)?ul(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Zs(a.href),n=pe(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Zs(a.href);var c=pe(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector(cl(t)))?c._p||(m.instance=c,m.state.loading=5):(c=Di.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(t,c)),FM(l,t,c,m.state))),n&&s===null)throw Error(r(528,""));return m}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ks(a),n=pe(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Zs(t){return'href="'+Ei(t)+'"'}function cl(t){return'link[rel="stylesheet"]['+t+"]"}function W_(t){return M({},t,{"data-precedence":t.precedence,precedence:null})}function FM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Wt]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Wt]=!0,n.onload=n.onerror=xe.bind(null,n),zn(n,"link",a),zt(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Ks(t){return'[src="'+Ei(t)+'"]'}function fl(t){return"script[async]"+t}function q_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+Ei(a.href)+'"]');if(s)return n.instance=s,zt(s),s;var l=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),zt(s),zn(s,"style",l),Wu(s,a.precedence,t),n.instance=s;case"stylesheet":l=Zs(a.href);var c=t.querySelector(cl(l));if(c)return n.state.loading|=4,n.instance=c,zt(c),c;s=W_(a),(l=Di.get(l))&&uh(s,l),c=(t.ownerDocument||t).createElement("link"),zt(c);var m=c;return m._p=new Promise(function(A,F){m.onload=A,m.onerror=F}),zn(c,"link",s),n.state.loading|=4,Wu(c,a.precedence,t),n.instance=c;case"script":return c=Ks(a.src),(l=t.querySelector(fl(c)))?(n.instance=l,zt(l),l):(s=a,(l=Di.get(c))&&(s=M({},a),ch(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),zt(l),zn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Wu(s,a.precedence,t));return n.instance}function Wu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,m=0;m<s.length;m++){var A=s[m];if(A.dataset.precedence===n)c=A;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function uh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ch(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var qu=null;function Y_(t,n,a){if(qu===null){var s=new Map,l=qu=new Map;l.set(a,s)}else l=qu,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ot]||c[Mn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(n)||"";m=t+m;var A=s.get(m);A?A.push(c):s.set(m,[c])}}return s}function fh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function zM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Z_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function K_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Q_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function j_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Q_(n),t.suspenseyImages.push(n)),t=GM.bind(t),n.decode().then(t,t))}function BM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Zs(s.href),c=n.querySelector(cl(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=dl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,zt(c);return}c=n.ownerDocument||n,s=W_(s),(l=Di.get(l))&&uh(s,l),c=c.createElement("link"),zt(c);var m=c;m._p=new Promise(function(A,F){m.onload=A,m.onerror=F}),zn(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=dl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Yu=0;function HM(t,n){return t.stylesheets&&t.count===0&&Ku(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Yu===0&&(Yu=62500*aM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Yu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function J_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ku(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function dl(){this.count--,J_(this)}function GM(){this.imgCount--,J_(this)}var Zu=null;function Ku(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Zu=new Map,n.forEach(VM,t),Zu=null,dl.call(t))}function VM(t,n){if(!(n.state.loading&4)){var a=Zu.get(t);if(a)var s=a.get(null);else{a=new Map,Zu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(a.set(m.dataset.precedence,m),s=m)}s&&a.set(null,s)}l=n.instance,m=l.getAttribute("data-precedence"),c=a.get(m)||s,c===s&&a.set(null,l),a.set(m,l),this.count++,s=dl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Qs={$$typeof:at,Provider:null,Consumer:null,_currentValue:Jt,_currentValue2:Jt,_threadCount:0};function kM(t,n,a,s,l,c,m,A,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fs(0),this.hiddenUpdates=fs(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function $_(t,n,a,s,l,c,m,A,F,$,ft,Tt){return t=new kM(t,n,a,m,F,$,ft,Tt,A),n=1,c===!0&&(n|=24),c=Jn(3,null,null,n),t.current=c,c.stateNode=t,n=Af(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},Nf(c),t}function tv(t){return t?(t=Ms,t):Ms}function ev(t,n,a,s,l,c){l=tv(l),s.context===null?s.context=l:s.pendingContext=l,s=tr(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=er(t,s,n),a!==null&&(ni(a,t,n),ko(a,t,n))}function nv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function dh(t,n){nv(t,n),(t=t.alternate)&&nv(t,n)}function iv(t){if(t.tag===13||t.tag===31){var n=Or(t,67108864);n!==null&&ni(n,t,67108864),dh(t,67108864)}}function av(t){if(t.tag===13||t.tag===31){var n=mi();n=Ao(n);var a=Or(t,n);a!==null&&ni(a,t,n),dh(t,n)}}var js=!0;function XM(t,n,a,s){var l=St.T;St.T=null;var c=wt.p;try{wt.p=2,hh(t,n,a,s)}finally{wt.p=c,St.T=l}}function WM(t,n,a,s){var l=St.T;St.T=null;var c=wt.p;try{wt.p=8,hh(t,n,a,s)}finally{wt.p=c,St.T=l}}function hh(t,n,a,s){if(js){var l=ph(s);if(l===null)Zd(t,n,s,Qu,a),sv(t,s);else if(YM(l,t,n,a,s))s.stopPropagation();else if(sv(t,s),n&4&&-1<qM.indexOf(t)){for(;l!==null;){var c=Zt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Oi(c.pendingLanes);if(m!==0){var A=c;for(A.pendingLanes|=2,A.entangledLanes|=2;m;){var F=1<<31-qt(m);A.entanglements[1]|=F,m&=~F}sa(c),(Be&6)===0&&(Pu=B()+500,rl(0))}}break;case 31:case 13:A=Or(c,2),A!==null&&ni(A,c,2),zu(),dh(c,2)}if(c=ph(s),c===null&&Zd(t,n,s,Qu,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else Zd(t,n,s,null,a)}}function ph(t){return t=Jc(t),mh(t)}var Qu=null;function mh(t){if(Qu=null,t=Bt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Qu=t,null}function rv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ut()){case At:return 2;case P:return 8;case vt:case xt:return 32;case Lt:return 268435456;default:return 32}default:return 32}}var gh=!1,hr=null,pr=null,mr=null,hl=new Map,pl=new Map,gr=[],qM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function sv(t,n){switch(t){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":pr=null;break;case"mouseover":case"mouseout":mr=null;break;case"pointerover":case"pointerout":hl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(n.pointerId)}}function ml(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=Zt(n),n!==null&&iv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function YM(t,n,a,s,l){switch(n){case"focusin":return hr=ml(hr,t,n,a,s,l),!0;case"dragenter":return pr=ml(pr,t,n,a,s,l),!0;case"mouseover":return mr=ml(mr,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return hl.set(c,ml(hl.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,pl.set(c,ml(pl.get(c)||null,t,n,a,s,l)),!0}return!1}function ov(t){var n=Bt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Il(t.priority,function(){av(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Il(t.priority,function(){av(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ju(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ph(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);jc=s,a.target.dispatchEvent(s),jc=null}else return n=Zt(a),n!==null&&iv(n),t.blockedOn=a,!1;n.shift()}return!0}function lv(t,n,a){ju(t)&&a.delete(n)}function ZM(){gh=!1,hr!==null&&ju(hr)&&(hr=null),pr!==null&&ju(pr)&&(pr=null),mr!==null&&ju(mr)&&(mr=null),hl.forEach(lv),pl.forEach(lv)}function Ju(t,n){t.blockedOn===n&&(t.blockedOn=null,gh||(gh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ZM)))}var $u=null;function uv(t){$u!==t&&($u=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){$u===t&&($u=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(mh(s||a)===null)continue;break}var c=Zt(a);c!==null&&(t.splice(n,3),n-=3,jf(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Js(t){function n(F){return Ju(F,t)}hr!==null&&Ju(hr,t),pr!==null&&Ju(pr,t),mr!==null&&Ju(mr,t),hl.forEach(n),pl.forEach(n);for(var a=0;a<gr.length;a++){var s=gr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<gr.length&&(a=gr[0],a.blockedOn===null);)ov(a),a.blockedOn===null&&gr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],m=l[Ln]||null;if(typeof c=="function")m||uv(a);else if(m){var A=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[Ln]||null)A=m.formAction;else if(mh(l)!==null)continue}else A=m.action;typeof A=="function"?a[s+1]=A:(a.splice(s,3),s-=3),uv(a)}}}function cv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function _h(t){this._internalRoot=t}tc.prototype.render=_h.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=mi();ev(a,s,t,n,null,null)},tc.prototype.unmount=_h.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;ev(t.current,2,null,t,null,null),zu(),n[R]=null}};function tc(t){this._internalRoot=t}tc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ro();t={blockedOn:null,target:t,priority:n};for(var a=0;a<gr.length&&n!==0&&n<gr[a].priority;a++);gr.splice(a,0,t),a===0&&ov(t)}};var fv=e.version;if(fv!=="19.3.1")throw Error(r(527,fv,"19.3.1"));wt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?S(t):null,t=t===null?null:t.stateNode,t};var KM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:St,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ec=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ec.isDisabled&&ec.supportsFiber)try{jt=ec.inject(KM),ne=ec}catch{}}return _l.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=t0,c=e0,m=n0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=$_(t,1,!1,null,null,a,s,null,l,c,m,cv),t[R]=n.current,Yd(t),new _h(n)},_l.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=t0,m=e0,A=n0,F=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=$_(t,1,!0,n,a??null,s,l,F,c,m,A,cv),n.context=tv(null),a=n.current,s=mi(),s=Ao(s),l=tr(s),l.callback=null,er(a,l,s),a=s,n.current.lanes=a,Xa(n,a),sa(n),t[R]=n.current,Yd(t),new tc(n)},_l.version="19.3.1",_l}var yv;function rE(){if(yv)return Sh.exports;yv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Sh.exports=aE(),Sh.exports}var sE=rE();const Mv=[{id:"about",title:"About"},{id:"works",title:"Works"},{id:"practice",title:"Practice"},{id:"contact",title:"Contact"}],Ga="Technology Expert - AI FOSS Professional",ca="ankit_998877@yahoo.com",Al=[{name:"OSS audits",dest:{page:"practice",caseId:"audits"},kind:"card",kicker:"Clearance",title:"OSS audits",body:"Composition analysis, license identification, and a ship, fix, or escalate call. Protex, Hub, and FOSSology, used on the actual tree.",chips:["Protex","Hub","FOSSology"]},{name:"Remediation",dest:{page:"practice",caseId:"remediation"},kind:"card",kicker:"Conflicts",title:"Remediation",body:"Copyleft conflicts, missing notices, and version upgrades — fixed with as little churn to the roadmap as the license allows.",chips:["GPL","MIT","Apache-2.0"]},{name:"Python & SBOM",dest:{page:"practice",caseId:"python"},kind:"card",kicker:"Automation",title:"Python & SBOM",body:"Scan parsers, SBOM generators, and short dashboards that take a review from days down to hours.",chips:["Python","SBOM","Scripting"]},{name:"AI-assisted review",dest:{page:"practice",caseId:"ai"},kind:"card",kicker:"Human in the loop",title:"AI-assisted review",body:"Models triage findings, draft notices, and explain risk in plain language. A person still makes the call.",chips:["Triage","Drafting","QA"]},{name:"Web development",dest:{page:"practice",caseId:"web"},kind:"card",kicker:"Interfaces",title:"Web development",body:"Clean, responsive interfaces for reports and internal tools. Accessible, fast, and ready for a real release.",chips:["HTML","CSS","JS"]},{name:"FOSS training",dest:{page:"practice",caseId:"training"},kind:"card",kicker:"Enablement",title:"FOSS training",body:"Guardrails developers actually follow: contribution rules, approval flows, and office hours instead of a policy binder.",chips:["Policy","Training"]},{name:"Scan to ship",dest:{page:"practice",caseId:"method"},kind:"steps"},{name:"Off the desk",dest:{page:"about",focus:3},kind:"life"}],Jh=["Profile","About","In numbers","Experience"],bc=[{when:"2014 — 2016",company:"Lyra Infosystems",title:"Solutions Consultant",body:"Learned the compliance craft end to end: scanning, triage, and client-facing remediation guidance.",mark:"L"},{when:"2016 — 2019",company:"Siemens",title:"License Management Risk Specialist",body:"Owned license-risk reviews for large product lines and turned ambiguous findings into shippable decisions.",mark:"S"},{when:"2019 — 2021",company:"Edgeverve",title:"Member, IP Professional",body:"Bridged IP policy and engineering delivery — process, training, and pre-release clearance.",mark:"E"},{when:"2021 — Now",company:"Amdocs",title:Ga,body:"Leading OSS compliance at scale, plus Python automation and AI-assisted review workflows.",mark:"A",current:!0}],Wp=[{n:"01",title:"Scan",body:"Inventory everything. Assume nothing."},{n:"02",title:"Triage",body:"Separate noise from real license risk."},{n:"03",title:"Remediate",body:"Fix with code, upgrades, or notices."},{n:"04",title:"Ship",body:"Document, automate, and train the team."}],Tx=[{title:"Novel reading",body:"Exploring worlds through words — a steady source of focus and empathy."},{title:"Table tennis & cricket",body:"Fast reflexes at the table, patience at the crease."},{title:"Blogging",body:"Compliance notes, Python tips, and AI notes in the plain version."}],oE=[{name:"OSS compliance",value:"90"},{name:"Python",value:"75"},{name:"Vibe coding",value:"75"},{name:"Artificial intelligence",value:"70"},{name:"Web development",value:"70"}],Qn=[{id:"audits",n:"01",title:"OSS audits & clearance",small:"Inventory to sign-off",lede:"A full picture of third-party code, and a decision a release can use.",intro:"Composition analysis, license identification, and risk sign-off using Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology. The output is a ship, fix, or escalate call for each finding — not an 80-page PDF.",facts:[{dt:"Where",dd:"Product trees",small:"Before a release leaves"},{dt:"Tools",dd:"Protex, Hub, FOSSology",small:"Code Centre as well"},{dt:"Result",dd:"A clearance a release can hold",small:"Ship, fix, or escalate"}],points:["Full inventory of third-party code. Nothing is assumed to be first-party.","License identification and obligation mapping: attribution, source disclosure, restrictions.","Conflict triage, then one decision per finding."],chips:["Protex","Hub","FOSSology","Code Centre"],close:"The best audit is the one engineering can act on the same week."},{id:"remediation",n:"02",title:"License remediation",small:"Fix the finding",lede:"Copyleft, attribution, and upgrades — with as little roadmap churn as the license allows.",intro:"A finding that only names a problem stops a release. Remediation proposes the upgrade, the patch, or the notice, and stays until the tree actually matches it.",facts:[{dt:"Typical conflicts",dd:"Copyleft and notice gaps",small:"GPL, MIT, Apache-2.0"},{dt:"Preference",dd:"Upgrade or patch",small:"Not a waiver essay"},{dt:"Leaves behind",dd:"A short playbook",small:"So the next scan is quieter"}],points:["Copyleft conflicts resolved against what the product actually distributes.","Attribution and notice gaps closed in the artifact, not only in a spreadsheet.","Version upgrades chosen to clear the license with minimal churn."],chips:["GPL","MIT","Apache-2.0"],close:"Fix it in the tree. The document should describe a fix that already landed."},{id:"python",n:"03",title:"Python automation",small:"Less manual review",lede:"Parsers, SBOMs, and small tools so compliance stops being a hand craft.",intro:"Scan output is only useful if someone can read it before the release train moves. Python utilities turn that output into an SBOM, a notice file, or a page a developer will actually open.",facts:[{dt:"Built with",dd:"Python",small:"Small and maintainable"},{dt:"Outputs",dd:"SBOM and notices",small:"Plus a short dashboard"},{dt:"Effect",dd:"Days become hours",small:"On a repeat review"}],points:["Scan parsers that drop the noise before a person reads the list.","SBOM and notice generators tied to the build, not to a one-off spreadsheet.","Lightweight reporting pages for the people who have to ship."],chips:["Python","SBOM","Scripting"],close:"Automation stays behind when the review ends. The next release should not start from zero."},{id:"ai",n:"04",title:"AI-assisted review",small:"Still a human sign-off",lede:"Use the model for triage and drafting. Keep the decision with a person.",intro:"AI is good at a first pass: grouping findings, drafting a notice, explaining a license in plain language. It is not the reviewer of record. Every call that changes a release is checked.",facts:[{dt:"Used for",dd:"Triage and drafts",small:"Not the final call"},{dt:"Checked by",dd:"A person",small:"Before it reaches the tree"},{dt:"Tone",dd:"Plain language",small:"Engineers can read it"}],points:["Cluster noisy scanner output so the real conflicts surface first.","Draft notices and explanations a developer does not have to translate.","QA the draft against the license text before it is treated as advice."],chips:["Triage","Drafting","QA"],close:"The model drafts. The reviewer signs."},{id:"web",n:"05",title:"Web development",small:"Tools people open",lede:"Interfaces for reports and internal tools — fast, responsive, and accessible.",intro:"Compliance work dies in inboxes. A small, clear interface — a report, a tracker, a notice page — is often the difference between a finding that gets fixed and one that gets forwarded.",facts:[{dt:"Scope",dd:"Reports and tools",small:"Not a marketing site by default"},{dt:"Stack",dd:"HTML, CSS, JS",small:"Whatever the team will maintain"},{dt:"Bar",dd:"Production-ready",small:"Accessible and fast"}],points:["Pages that explain a scan without making the reader learn the scanner.","Responsive layouts, because reviews happen on whatever screen is nearby.","No framework the team cannot carry after the engagement."],chips:["HTML","CSS","JS"],close:"If the report is unpleasant to open, the review is not finished."},{id:"training",n:"06",title:"FOSS training & policy",small:"Rules people follow",lede:"Contribution rules, approval flows, and office hours — written for engineers.",intro:"Policy that only legal can read does not change a pull request. Training here is short, specific, and backed by a person who will answer the awkward case.",facts:[{dt:"Form",dd:"Office hours",small:"Plus a short written rule"},{dt:"Covers",dd:"Contribution and approval",small:"Before code is merged"},{dt:"Test",dd:"Developers follow it",small:"Without a translator"}],points:["Contribution rules that say what to do with an inbound license, not only what to fear.","An approval flow small enough to survive a release week.","Office hours for the case the document did not name."],chips:["Policy","Enablement"],close:"A guardrail nobody follows is just a PDF."},{id:"method",n:"07",title:"Scan to ship",small:"How a review runs",lede:"Four moves. The same ones, whether the tree is familiar or not.",intro:"Engagements are practical and audit-ready. The sequence does not change when the scanner does: know what is in the tree, decide what is actually risk, fix that, then leave the team able to do it again.",facts:[{dt:"01",dd:"Scan",small:"Inventory everything"},{dt:"02",dd:"Triage",small:"Drop the noise"},{dt:"03",dd:"Remediate",small:"Code, upgrade, or notice"},{dt:"04",dd:"Ship",small:"Document, automate, train"}],points:Wp.map(o=>`${o.n} ${o.title}. ${o.body}`),chips:["Scan","Triage","Remediate","Ship"],close:"When the review ends, the next one should start further along."}],bx=[{q:"What does an OSS compliance review actually cover?",a:"Full inventory of third-party code, license identification, obligation mapping (attribution, source disclosure, restrictions), conflict triage, and a clear ship, fix, or escalate decision for each finding."},{q:"How do you work with engineering teams?",a:"Async-first and developer-friendly: a shared tracker, minimal meetings, and fixes proposed as upgrades or patches — not just a list of problems. Automation and short playbooks stay behind when the review ends."},{q:"Can you help with Python or internal tooling?",a:"Yes. Small, maintainable Python utilities — scan parsers, SBOM and notice generators, and lightweight reporting pages — so compliance work stops being manual."}],lE=["OSS audit","Remediation","Python tooling","Team training","Web tool","Something else"],Ev=["10:00","11:30","14:00","16:30"];function Wi(){return typeof window>"u"?!1:window.matchMedia("(pointer: coarse)").matches||window.innerWidth/window.innerHeight<.9}function vl(o){return(o==="works"||o==="about")&&Wi()?0:-1}function Tv(o){const e=o.replace(/^#/,"").trim();if(!e)return null;const[i,r]=e.split("/");if(i!=="works"&&i!=="about"&&i!=="practice"&&i!=="contact")return null;const u=i==="practice"&&r&&Qn.some(f=>f.id===r)?r:void 0;return{page:i,caseId:u}}function uE(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date)}function cE(o,e){const[i,r,u]=o.split("-").map(Number),f=new Date(Date.UTC(i,r-1,u+e,6,0,0));return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(f)}function Ac(o,e){const[i,r,u]=o.split("-").map(Number),f=new Date(Date.UTC(i,r-1,u,6,0,0));return new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",...e}).format(f)}function fE(o){const e=uE(),i=[];for(let r=1;i.length<o&&r<24;r++){const u=cE(e,r),f=Ac(u,{weekday:"short"});f==="Sat"||f==="Sun"||i.push(u)}return i}const qp="187",dE=0,bv=1,hE=2,Rc=1,pE=2,Tl=3,is=0,oi=1,Ia=2,po=0,Rl=1,Av=2,Rv=3,Cv=4,mE=5,ho=100,gE=101,_E=102,vE=103,xE=104,SE=200,yE=201,ME=202,EE=203,Ax=204,Rx=205,TE=206,bE=207,AE=208,RE=209,CE=210,wE=211,NE=212,DE=213,UE=214,$h=0,tp=1,ep=2,Cl=3,np=4,ip=5,ap=6,rp=7,Cx=0,LE=1,OE=2,za=0,wx=1,Nx=2,Dx=3,Ux=4,Lx=5,Ox=6,Px=7,Ix=300,go=301,wl=302,Th=303,bh=304,sp=1e3,Fa=1001,op=1002,Hn=1003,PE=1004,nc=1005,ri=1006,Ah=1007,br=1008,Li=1009,Fx=1010,zx=1011,Nl=1012,Yp=1013,pa=1014,fa=1015,ma=1016,Zp=1017,Kp=1018,_o=1020,Bx=35902,Hx=35899,Gx=1021,Vx=1022,da=1023,Rr=1026,Ar=1027,kx=1028,Qp=1029,as=1030,jp=1031,Jp=1033,Cc=33776,wc=33777,Nc=33778,Dc=33779,lp=35840,up=35841,cp=35842,fp=35843,dp=36196,hp=37492,pp=37496,mp=37488,gp=37489,Oc=37490,_p=37491,vp=37808,xp=37809,Sp=37810,yp=37811,Mp=37812,Ep=37813,Tp=37814,bp=37815,Ap=37816,Rp=37817,Cp=37818,wp=37819,Np=37820,Dp=37821,Up=36492,Lp=36494,Op=36495,Pp=36283,Ip=36284,Pc=36285,Fp=36286,IE=3200,wv=0,FE=1,Tr="",ii="srgb",Ic="srgb-linear",Fc="linear",qe="srgb",Rh=7680,zE=519,BE=512,HE=513,GE=514,Xx=515,VE=516,kE=517,Wx=518,qx=519,XE=35044,Nv="300 es",Zi=2e3,zc=2001;function WE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Bc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function qE(){const o=Bc("canvas");return o.style.display="block",o}const Dv={};function Uv(...o){const e="THREE."+o.shift();console.log(e,...o)}function Yx(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function fe(...o){o=Yx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Le(...o){o=Yx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function Uc(...o){const e=o.join(" ");e in Dv||(Dv[e]=!0,fe(...o))}function YE(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const ZE={[$h]:$h,[ep]:ap,[np]:np,[Cl]:ip,[tp]:tp,[ap]:ep,[rp]:rp,[ip]:Cl};class os{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ch=Math.PI/180,zp=180/Math.PI;function Dl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[r&255]+Vn[r>>8&255]+Vn[r>>16&255]+Vn[r>>24&255]).toLowerCase()}function we(o,e,i){return Math.max(e,Math.min(i,o))}function KE(o,e){return(o%e+e)%e}function wh(o,e,i){return(1-i)*o+i*e}function QE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function $p(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jE(o,e){if(e.constructor===Float32Array)return o;const i=$p(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function JE(o,e){if(e.constructor===Float32Array)return o;const i=$p(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const sm=class sm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(we(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(we(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*r-d*u+e.x,this.y=f*u+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sm.prototype.isVector2=!0;let Oe=sm;class yo{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,d,h){let g=r[u+0],p=r[u+1],S=r[u+2],_=r[u+3],x=f[d+0],T=f[d+1],C=f[d+2],U=f[d+3];if(_!==U||g!==x||p!==T||S!==C){let y=g*x+p*T+S*C+_*U;y<0&&(x=-x,T=-T,C=-C,U=-U,y=-y);let E=1-h;if(y<.9995){const D=Math.acos(y),H=Math.sin(D);E=Math.sin(E*D)/H,h=Math.sin(h*D)/H,g=g*E+x*h,p=p*E+T*h,S=S*E+C*h,_=_*E+U*h}else{g=g*E+x*h,p=p*E+T*h,S=S*E+C*h,_=_*E+U*h;const D=1/Math.sqrt(g*g+p*p+S*S+_*_);g*=D,p*=D,S*=D,_*=D}}e[i]=g,e[i+1]=p,e[i+2]=S,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,u,f,d){const h=r[u],g=r[u+1],p=r[u+2],S=r[u+3],_=f[d],x=f[d+1],T=f[d+2],C=f[d+3];return e[i]=h*C+S*_+g*T-p*x,e[i+1]=g*C+S*x+p*_-h*T,e[i+2]=p*C+S*T+h*x-g*_,e[i+3]=S*C-h*_-g*x-p*T,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,p=h(r/2),S=h(u/2),_=h(f/2),x=g(r/2),T=g(u/2),C=g(f/2);switch(d){case"XYZ":this._x=x*S*_+p*T*C,this._y=p*T*_-x*S*C,this._z=p*S*C+x*T*_,this._w=p*S*_-x*T*C;break;case"YXZ":this._x=x*S*_+p*T*C,this._y=p*T*_-x*S*C,this._z=p*S*C-x*T*_,this._w=p*S*_+x*T*C;break;case"ZXY":this._x=x*S*_-p*T*C,this._y=p*T*_+x*S*C,this._z=p*S*C+x*T*_,this._w=p*S*_-x*T*C;break;case"ZYX":this._x=x*S*_-p*T*C,this._y=p*T*_+x*S*C,this._z=p*S*C-x*T*_,this._w=p*S*_+x*T*C;break;case"YZX":this._x=x*S*_+p*T*C,this._y=p*T*_+x*S*C,this._z=p*S*C-x*T*_,this._w=p*S*_-x*T*C;break;case"XZY":this._x=x*S*_-p*T*C,this._y=p*T*_-x*S*C,this._z=p*S*C+x*T*_,this._w=p*S*_+x*T*C;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],d=i[1],h=i[5],g=i[9],p=i[2],S=i[6],_=i[10],x=r+h+_;if(x>0){const T=.5/Math.sqrt(x+1);this._w=.25/T,this._x=(S-g)*T,this._y=(f-p)*T,this._z=(d-u)*T}else if(r>h&&r>_){const T=2*Math.sqrt(1+r-h-_);this._w=(S-g)/T,this._x=.25*T,this._y=(u+d)/T,this._z=(f+p)/T}else if(h>_){const T=2*Math.sqrt(1+h-r-_);this._w=(f-p)/T,this._x=(u+d)/T,this._y=.25*T,this._z=(g+S)/T}else{const T=2*Math.sqrt(1+_-r-h);this._w=(d-u)/T,this._x=(f+p)/T,this._y=(g+S)/T,this._z=.25*T}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(we(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,d=e._w,h=i._x,g=i._y,p=i._z,S=i._w;return this._x=r*S+d*h+u*p-f*g,this._y=u*S+d*g+f*h-r*p,this._z=f*S+d*p+r*g-u*h,this._w=d*S-r*h-u*g-f*p,this._onChangeCallback(),this}slerp(e,i){let r=e._x,u=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(r=-r,u=-u,f=-f,d=-d,h=-h);let g=1-i;if(h<.9995){const p=Math.acos(h),S=Math.sin(p);g=Math.sin(g*p)/S,i=Math.sin(i*p)/S,this._x=this._x*g+r*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this._onChangeCallback()}else this._x=this._x*g+r*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const om=class om{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Lv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Lv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,d=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,d=e.y,h=e.z,g=e.w,p=2*(d*u-h*r),S=2*(h*i-f*u),_=2*(f*r-d*i);return this.x=i+g*p+d*_-h*S,this.y=r+g*S+h*p-f*_,this.z=u+g*_+f*S-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this.z=we(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this.z=we(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(we(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=u*g-f*h,this.y=f*d-r*g,this.z=r*h-u*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Nh.copy(this).projectOnVector(e),this.sub(Nh)}reflect(e){return this.sub(Nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(we(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};om.prototype.isVector3=!0;let mt=om;const Nh=new mt,Lv=new yo,lm=class lm{constructor(e,i,r,u,f,d,h,g,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,d,h,g,p)}set(e,i,r,u,f,d,h,g,p){const S=this.elements;return S[0]=e,S[1]=u,S[2]=h,S[3]=i,S[4]=f,S[5]=g,S[6]=r,S[7]=d,S[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,d=r[0],h=r[3],g=r[6],p=r[1],S=r[4],_=r[7],x=r[2],T=r[5],C=r[8],U=u[0],y=u[3],E=u[6],D=u[1],H=u[4],L=u[7],O=u[2],I=u[5],M=u[8];return f[0]=d*U+h*D+g*O,f[3]=d*y+h*H+g*I,f[6]=d*E+h*L+g*M,f[1]=p*U+S*D+_*O,f[4]=p*y+S*H+_*I,f[7]=p*E+S*L+_*M,f[2]=x*U+T*D+C*O,f[5]=x*y+T*H+C*I,f[8]=x*E+T*L+C*M,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],S=e[8];return i*d*S-i*h*p-r*f*S+r*h*g+u*f*p-u*d*g}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],S=e[8],_=S*d-h*p,x=h*g-S*f,T=p*f-d*g,C=i*_+r*x+u*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0);const U=1/C;return e[0]=_*U,e[1]=(u*p-S*r)*U,e[2]=(h*r-u*d)*U,e[3]=x*U,e[4]=(S*i-u*g)*U,e[5]=(u*f-h*i)*U,e[6]=T*U,e[7]=(r*g-p*i)*U,e[8]=(d*i-r*f)*U,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,d,h){const g=Math.cos(f),p=Math.sin(f);return this.set(r*g,r*p,-r*(g*d+p*h)+d+e,-u*p,u*g,-u*(-p*d+g*h)+h+i,0,0,1),this}scale(e,i){return Uc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(e,i)),this}rotate(e){return Uc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-e)),this}translate(e,i){return Uc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lm.prototype.isMatrix3=!0;let de=lm;const Dh=new de,Ov=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pv=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $E(){const o={enabled:!0,workingColorSpace:Ic,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===qe&&(u.r=Ba(u.r),u.g=Ba(u.g),u.b=Ba(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qe&&(u.r=mo(u.r),u.g=mo(u.g),u.b=mo(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Tr?Fc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Ic]:{primaries:e,whitePoint:r,transfer:Fc,toXYZ:Ov,fromXYZ:Pv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:r,transfer:qe,toXYZ:Ov,fromXYZ:Pv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),o}const Ce=$E();function Ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let $s;class tT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{$s===void 0&&($s=Bc("canvas")),$s.width=e.width,$s.height=e.height;const u=$s.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=$s}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Ba(f[d]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ba(i[r]/255)*255):i[r]=Ba(i[r]);return{data:i,width:e.width,height:e.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eT=0;class tm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eT++}),this.uuid=Dl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(Uh(u[d].image)):f.push(Uh(u[d]))}else f=Uh(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function Uh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?tT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let nT=0;const Lh=new mt;class Xn extends os{constructor(e=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,r=Fa,u=Fa,f=ri,d=br,h=da,g=Li,p=Xn.DEFAULT_ANISOTROPY,S=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=Dl(),this.name="",this.source=new tm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=g,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){fe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){fe(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ix)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sp:e.x=e.x-Math.floor(e.x);break;case Fa:e.x=e.x<0?0:1;break;case op:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sp:e.y=e.y-Math.floor(e.y);break;case Fa:e.y=e.y<0?0:1;break;case op:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Ix;Xn.DEFAULT_ANISOTROPY=1;const um=class um{constructor(e=0,i=0,r=0,u=1){this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*u+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*u+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*u+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*u+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const g=e.elements,p=g[0],S=g[4],_=g[8],x=g[1],T=g[5],C=g[9],U=g[2],y=g[6],E=g[10];if(Math.abs(S-x)<.01&&Math.abs(_-U)<.01&&Math.abs(C-y)<.01){if(Math.abs(S+x)<.1&&Math.abs(_+U)<.1&&Math.abs(C+y)<.1&&Math.abs(p+T+E-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const H=(p+1)/2,L=(T+1)/2,O=(E+1)/2,I=(S+x)/4,M=(_+U)/4,N=(C+y)/4;return H>L&&H>O?H<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(H),u=I/r,f=M/r):L>O?L<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(L),r=I/u,f=N/u):O<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(O),r=M/f,u=N/f),this.set(r,u,f,i),this}let D=Math.sqrt((y-C)*(y-C)+(_-U)*(_-U)+(x-S)*(x-S));return Math.abs(D)<.001&&(D=1),this.x=(y-C)/D,this.y=(_-U)/D,this.z=(x-S)/D,this.w=Math.acos((p+T+E-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this.z=we(this.z,e.z,i.z),this.w=we(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this.z=we(this.z,e,i),this.w=we(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(we(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};um.prototype.isVector4=!0;let fn=um;class iT extends os{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new fn(0,0,e,i),this.scissorTest=!1,this.viewport=new fn(0,0,e,i),this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=new Xn({width:e,height:i,depth:r.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new tm(u)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ha extends iT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Zx extends Xn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class aT extends Xn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Xc=class Xc{constructor(e,i,r,u,f,d,h,g,p,S,_,x,T,C,U,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,d,h,g,p,S,_,x,T,C,U,y)}set(e,i,r,u,f,d,h,g,p,S,_,x,T,C,U,y){const E=this.elements;return E[0]=e,E[4]=i,E[8]=r,E[12]=u,E[1]=f,E[5]=d,E[9]=h,E[13]=g,E[2]=p,E[6]=S,E[10]=_,E[14]=x,E[3]=T,E[7]=C,E[11]=U,E[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,r=e.elements,u=1/to.setFromMatrixColumn(e,0).length(),f=1/to.setFromMatrixColumn(e,1).length(),d=1/to.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,d=Math.cos(r),h=Math.sin(r),g=Math.cos(u),p=Math.sin(u),S=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const x=d*S,T=d*_,C=h*S,U=h*_;i[0]=g*S,i[4]=-g*_,i[8]=p,i[1]=T+C*p,i[5]=x-U*p,i[9]=-h*g,i[2]=U-x*p,i[6]=C+T*p,i[10]=d*g}else if(e.order==="YXZ"){const x=g*S,T=g*_,C=p*S,U=p*_;i[0]=x+U*h,i[4]=C*h-T,i[8]=d*p,i[1]=d*_,i[5]=d*S,i[9]=-h,i[2]=T*h-C,i[6]=U+x*h,i[10]=d*g}else if(e.order==="ZXY"){const x=g*S,T=g*_,C=p*S,U=p*_;i[0]=x-U*h,i[4]=-d*_,i[8]=C+T*h,i[1]=T+C*h,i[5]=d*S,i[9]=U-x*h,i[2]=-d*p,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const x=d*S,T=d*_,C=h*S,U=h*_;i[0]=g*S,i[4]=C*p-T,i[8]=x*p+U,i[1]=g*_,i[5]=U*p+x,i[9]=T*p-C,i[2]=-p,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const x=d*g,T=d*p,C=h*g,U=h*p;i[0]=g*S,i[4]=U-x*_,i[8]=C*_+T,i[1]=_,i[5]=d*S,i[9]=-h*S,i[2]=-p*S,i[6]=T*_+C,i[10]=x-U*_}else if(e.order==="XZY"){const x=d*g,T=d*p,C=h*g,U=h*p;i[0]=g*S,i[4]=-_,i[8]=p*S,i[1]=x*_+U,i[5]=d*S,i[9]=T*_-C,i[2]=C*_-T,i[6]=h*S,i[10]=U*_+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rT,e,sT)}lookAt(e,i,r){const u=this.elements;return _i.subVectors(e,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),vr.crossVectors(r,_i),vr.lengthSq()===0&&(Math.abs(r.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),vr.crossVectors(r,_i)),vr.normalize(),ic.crossVectors(_i,vr),u[0]=vr.x,u[4]=ic.x,u[8]=_i.x,u[1]=vr.y,u[5]=ic.y,u[9]=_i.y,u[2]=vr.z,u[6]=ic.z,u[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,d=r[0],h=r[4],g=r[8],p=r[12],S=r[1],_=r[5],x=r[9],T=r[13],C=r[2],U=r[6],y=r[10],E=r[14],D=r[3],H=r[7],L=r[11],O=r[15],I=u[0],M=u[4],N=u[8],it=u[12],X=u[1],Q=u[5],nt=u[9],ht=u[13],G=u[2],at=u[6],Y=u[10],W=u[14],gt=u[3],et=u[7],_t=u[11],bt=u[15];return f[0]=d*I+h*X+g*G+p*gt,f[4]=d*M+h*Q+g*at+p*et,f[8]=d*N+h*nt+g*Y+p*_t,f[12]=d*it+h*ht+g*W+p*bt,f[1]=S*I+_*X+x*G+T*gt,f[5]=S*M+_*Q+x*at+T*et,f[9]=S*N+_*nt+x*Y+T*_t,f[13]=S*it+_*ht+x*W+T*bt,f[2]=C*I+U*X+y*G+E*gt,f[6]=C*M+U*Q+y*at+E*et,f[10]=C*N+U*nt+y*Y+E*_t,f[14]=C*it+U*ht+y*W+E*bt,f[3]=D*I+H*X+L*G+O*gt,f[7]=D*M+H*Q+L*at+O*et,f[11]=D*N+H*nt+L*Y+O*_t,f[15]=D*it+H*ht+L*W+O*bt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],d=e[1],h=e[5],g=e[9],p=e[13],S=e[2],_=e[6],x=e[10],T=e[14],C=e[3],U=e[7],y=e[11],E=e[15],D=g*T-p*x,H=h*T-p*_,L=h*x-g*_,O=d*T-p*S,I=d*x-g*S,M=d*_-h*S;return i*(U*D-y*H+E*L)-r*(C*D-y*O+E*I)+u*(C*H-U*O+E*M)-f*(C*L-U*I+y*M)}determinantAffine(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[1],d=e[5],h=e[9],g=e[2],p=e[6],S=e[10];return i*(d*S-h*p)-r*(f*S-h*g)+u*(f*p-d*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],S=e[8],_=e[9],x=e[10],T=e[11],C=e[12],U=e[13],y=e[14],E=e[15],D=i*h-r*d,H=i*g-u*d,L=i*p-f*d,O=r*g-u*h,I=r*p-f*h,M=u*p-f*g,N=S*U-_*C,it=S*y-x*C,X=S*E-T*C,Q=_*y-x*U,nt=_*E-T*U,ht=x*E-T*y,G=D*ht-H*nt+L*Q+O*X-I*it+M*N;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const at=1/G;return e[0]=(h*ht-g*nt+p*Q)*at,e[1]=(u*nt-r*ht-f*Q)*at,e[2]=(U*M-y*I+E*O)*at,e[3]=(x*I-_*M-T*O)*at,e[4]=(g*X-d*ht-p*it)*at,e[5]=(i*ht-u*X+f*it)*at,e[6]=(y*L-C*M-E*H)*at,e[7]=(S*M-x*L+T*H)*at,e[8]=(d*nt-h*X+p*N)*at,e[9]=(r*X-i*nt-f*N)*at,e[10]=(C*I-U*L+E*D)*at,e[11]=(_*L-S*I-T*D)*at,e[12]=(h*it-d*Q-g*N)*at,e[13]=(i*Q-r*it+u*N)*at,e[14]=(U*H-C*O-y*D)*at,e[15]=(S*O-_*H+x*D)*at,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,d=e.x,h=e.y,g=e.z,p=f*d,S=f*h;return this.set(p*d+r,p*h-u*g,p*g+u*h,0,p*h+u*g,S*h+r,S*g-u*d,0,p*g-u*h,S*g+u*d,f*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,d){return this.set(1,r,f,0,e,1,d,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,p=f+f,S=d+d,_=h+h,x=f*p,T=f*S,C=f*_,U=d*S,y=d*_,E=h*_,D=g*p,H=g*S,L=g*_,O=r.x,I=r.y,M=r.z;return u[0]=(1-(U+E))*O,u[1]=(T+L)*O,u[2]=(C-H)*O,u[3]=0,u[4]=(T-L)*I,u[5]=(1-(x+E))*I,u[6]=(y+D)*I,u[7]=0,u[8]=(C+H)*M,u[9]=(y-D)*M,u[10]=(1-(x+U))*M,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;e.x=u[12],e.y=u[13],e.z=u[14];const f=this.determinantAffine();if(f===0)return r.set(1,1,1),i.identity(),this;let d=to.set(u[0],u[1],u[2]).length();const h=to.set(u[4],u[5],u[6]).length(),g=to.set(u[8],u[9],u[10]).length();f<0&&(d=-d),Vi.copy(this);const p=1/d,S=1/h,_=1/g;return Vi.elements[0]*=p,Vi.elements[1]*=p,Vi.elements[2]*=p,Vi.elements[4]*=S,Vi.elements[5]*=S,Vi.elements[6]*=S,Vi.elements[8]*=_,Vi.elements[9]*=_,Vi.elements[10]*=_,i.setFromRotationMatrix(Vi),r.x=d,r.y=h,r.z=g,this}makePerspective(e,i,r,u,f,d,h=Zi,g=!1){const p=this.elements,S=2*f/(i-e),_=2*f/(r-u),x=(i+e)/(i-e),T=(r+u)/(r-u);let C,U;if(g)C=f/(d-f),U=d*f/(d-f);else if(h===Zi)C=-(d+f)/(d-f),U=-2*d*f/(d-f);else if(h===zc)C=-d/(d-f),U=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=S,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=_,p[9]=T,p[13]=0,p[2]=0,p[6]=0,p[10]=C,p[14]=U,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,u,f,d,h=Zi,g=!1){const p=this.elements,S=2/(i-e),_=2/(r-u),x=-(i+e)/(i-e),T=-(r+u)/(r-u);let C,U;if(g)C=1/(d-f),U=d/(d-f);else if(h===Zi)C=-2/(d-f),U=-(d+f)/(d-f);else if(h===zc)C=-1/(d-f),U=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=S,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=_,p[9]=0,p[13]=T,p[2]=0,p[6]=0,p[10]=C,p[14]=U,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};Xc.prototype.isMatrix4=!0;let dn=Xc;const to=new mt,Vi=new dn,rT=new mt(0,0,0),sT=new mt(1,1,1),vr=new mt,ic=new mt,_i=new mt,Iv=new dn,Fv=new yo;class rs{constructor(e=0,i=0,r=0,u=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],d=u[4],h=u[8],g=u[1],p=u[5],S=u[9],_=u[2],x=u[6],T=u[10];switch(i){case"XYZ":this._y=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,T),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-we(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,T),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(we(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,T),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-we(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,T),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(we(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-S,p),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(h,T));break;case"XZY":this._z=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-S,T),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Iv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Fv.setFromEuler(this),this.setFromQuaternion(Fv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class em{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let oT=0;const zv=new mt,eo=new yo,Da=new dn,ac=new mt,xl=new mt,lT=new mt,uT=new yo,Bv=new mt(1,0,0),Hv=new mt(0,1,0),Gv=new mt(0,0,1),Vv={type:"added"},cT={type:"removed"},no={type:"childadded",child:null},Oh={type:"childremoved",child:null};class xi extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=Dl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xi.DEFAULT_UP.clone();const e=new mt,i=new rs,r=new yo,u=new mt(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new dn},normalMatrix:{value:new de}}),this.matrix=new dn,this.matrixWorld=new dn,this.matrixAutoUpdate=xi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new em,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(Bv,e)}rotateY(e){return this.rotateOnAxis(Hv,e)}rotateZ(e){return this.rotateOnAxis(Gv,e)}translateOnAxis(e,i){return zv.copy(e).applyQuaternion(this.quaternion),this.position.add(zv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Bv,e)}translateY(e){return this.translateOnAxis(Hv,e)}translateZ(e){return this.translateOnAxis(Gv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Da.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ac.copy(e):ac.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Da.lookAt(xl,ac,this.up):Da.lookAt(ac,xl,this.up),this.quaternion.setFromRotationMatrix(Da),u&&(Da.extractRotation(u.matrixWorld),eo.setFromRotationMatrix(Da),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Le("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vv),no.child=e,this.dispatchEvent(no),no.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(cT),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Da.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Da.multiply(e.parent.matrixWorld)),e.applyMatrix4(Da),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vv),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,e,lT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,uT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,u=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*r-f[8]*u,f[13]+=r-f[1]*i-f[5]*r-f[9]*u,f[14]+=u-f[2]*i-f[6]*r-f[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){const u=this.parent;if(e===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,r)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let p=0,S=g.length;p<S;p++){const _=g[p];f(e.shapes,_)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,p=this.material.length;g<p;g++)h.push(f(e.materials,this.material[g]));u.material=h}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];u.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),p=d(e.textures),S=d(e.images),_=d(e.shapes),x=d(e.skeletons),T=d(e.animations),C=d(e.nodes);h.length>0&&(r.geometries=h),g.length>0&&(r.materials=g),p.length>0&&(r.textures=p),S.length>0&&(r.images=S),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),T.length>0&&(r.animations=T),C.length>0&&(r.nodes=C)}return r.object=u,r;function d(h){const g=[];for(const p in h){const S=h[p];delete S.metadata,g.push(S)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xi.DEFAULT_UP=new mt(0,1,0);xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rc extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fT={type:"move"};class Ph{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new mt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new mt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new mt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new mt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,d=null;const h=this._targetRay,g=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const U of e.hand.values()){const y=i.getJointPose(U,r),E=this._getHandJoint(p,U);y!==null&&(E.matrix.fromArray(y.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=y.radius),E.visible=y!==null}const S=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],x=S.position.distanceTo(_.position),T=.02,C=.005;p.inputState.pinching&&x>T+C?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=T-C&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1,g.eventsEnabled&&g.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(fT)))}return h!==null&&(h.visible=u!==null),g!==null&&(g.visible=f!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new rc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const Kx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},sc={h:0,s:0,l:0};function Ih(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ge{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ce.colorSpaceToWorking(this,i),this}setRGB(e,i,r,u=Ce.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ce.colorSpaceToWorking(this,u),this}setHSL(e,i,r,u=Ce.workingColorSpace){if(e=KE(e,1),i=we(i,0,1),r=we(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=Ih(d,f,e+1/3),this.g=Ih(d,f,e),this.b=Ih(d,f,e-1/3)}return Ce.colorSpaceToWorking(this,u),this}setStyle(e,i=ii){function r(f){f!==void 0&&parseFloat(f)<1&&fe("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:fe("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ii){const r=Kx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return Ce.workingToColorSpace(kn.copy(this),e),Math.round(we(kn.r*255,0,255))*65536+Math.round(we(kn.g*255,0,255))*256+Math.round(we(kn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ce.workingColorSpace){Ce.workingToColorSpace(kn.copy(this),i);const r=kn.r,u=kn.g,f=kn.b,d=Math.max(r,u,f),h=Math.min(r,u,f);let g,p;const S=(h+d)/2;if(h===d)g=0,p=0;else{const _=d-h;switch(p=S<=.5?_/(d+h):_/(2-d-h),d){case r:g=(u-f)/_+(u<f?6:0);break;case u:g=(f-r)/_+2;break;case f:g=(r-u)/_+4;break}g/=6}return e.h=g,e.s=p,e.l=S,e}getRGB(e,i=Ce.workingColorSpace){return Ce.workingToColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=ii){Ce.workingToColorSpace(kn.copy(this),e);const i=kn.r,r=kn.g,u=kn.b;return e!==ii?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+i,xr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(xr),e.getHSL(sc);const r=wh(xr.h,sc.h,i),u=wh(xr.s,sc.s,i),f=wh(xr.l,sc.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Ge;Ge.NAMES=Kx;let dT=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}};const ki=new mt,Ua=new mt,Fh=new mt,La=new mt,io=new mt,ao=new mt,kv=new mt,zh=new mt,Bh=new mt,Hh=new mt,Gh=new fn,Vh=new fn,kh=new fn;class Yi{constructor(e=new mt,i=new mt,r=new mt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),ki.subVectors(e,i),u.cross(ki);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){ki.subVectors(u,i),Ua.subVectors(r,i),Fh.subVectors(e,i);const d=ki.dot(ki),h=ki.dot(Ua),g=ki.dot(Fh),p=Ua.dot(Ua),S=Ua.dot(Fh),_=d*p-h*h;if(_===0)return f.set(0,0,0),null;const x=1/_,T=(p*g-h*S)*x,C=(d*S-h*g)*x;return f.set(1-T-C,C,T)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,La)===null?!1:La.x>=0&&La.y>=0&&La.x+La.y<=1}static getInterpolation(e,i,r,u,f,d,h,g){return this.getBarycoord(e,i,r,u,La)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,La.x),g.addScaledVector(d,La.y),g.addScaledVector(h,La.z),g)}static getInterpolatedAttribute(e,i,r,u,f,d){return Gh.setScalar(0),Vh.setScalar(0),kh.setScalar(0),Gh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,r),kh.fromBufferAttribute(e,u),d.setScalar(0),d.addScaledVector(Gh,f.x),d.addScaledVector(Vh,f.y),d.addScaledVector(kh,f.z),d}static isFrontFacing(e,i,r,u){return ki.subVectors(r,i),Ua.subVectors(e,i),ki.cross(Ua).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),Ua.subVectors(this.a,this.b),ki.cross(Ua).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Yi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return Yi.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return Yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let d,h;io.subVectors(u,r),ao.subVectors(f,r),zh.subVectors(e,r);const g=io.dot(zh),p=ao.dot(zh);if(g<=0&&p<=0)return i.copy(r);Bh.subVectors(e,u);const S=io.dot(Bh),_=ao.dot(Bh);if(S>=0&&_<=S)return i.copy(u);const x=g*_-S*p;if(x<=0&&g>=0&&S<=0&&g-S>0)return d=g/(g-S),i.copy(r).addScaledVector(io,d);Hh.subVectors(e,f);const T=io.dot(Hh),C=ao.dot(Hh);if(C>=0&&T<=C)return i.copy(f);const U=T*p-g*C;if(U<=0&&p>=0&&C<=0)return h=p/(p-C),i.copy(r).addScaledVector(ao,h);const y=S*C-T*_;if(y<=0&&_-S>=0&&T-C>=0)return kv.subVectors(f,u),h=(_-S)/(_-S+(T-C)),i.copy(u).addScaledVector(kv,h);const E=1/(y+U+x);return d=U*E,h=x*E,i.copy(r).addScaledVector(io,d).addScaledVector(ao,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ul{constructor(e=new mt(1/0,1/0,1/0),i=new mt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Xi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Xi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Xi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Xi):Xi.fromBufferAttribute(f,d),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),oc.copy(r.boundingBox)),oc.applyMatrix4(e.matrixWorld),this.union(oc)}const u=e.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),lc.subVectors(this.max,Sl),ro.subVectors(e.a,Sl),so.subVectors(e.b,Sl),oo.subVectors(e.c,Sl),Sr.subVectors(so,ro),yr.subVectors(oo,so),Jr.subVectors(ro,oo);let i=[0,-Sr.z,Sr.y,0,-yr.z,yr.y,0,-Jr.z,Jr.y,Sr.z,0,-Sr.x,yr.z,0,-yr.x,Jr.z,0,-Jr.x,-Sr.y,Sr.x,0,-yr.y,yr.x,0,-Jr.y,Jr.x,0];return!Xh(i,ro,so,oo,lc)||(i=[1,0,0,0,1,0,0,0,1],!Xh(i,ro,so,oo,lc))?!1:(uc.crossVectors(Sr,yr),i=[uc.x,uc.y,uc.z],Xh(i,ro,so,oo,lc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oa=[new mt,new mt,new mt,new mt,new mt,new mt,new mt,new mt],Xi=new mt,oc=new Ul,ro=new mt,so=new mt,oo=new mt,Sr=new mt,yr=new mt,Jr=new mt,Sl=new mt,lc=new mt,uc=new mt,$r=new mt;function Xh(o,e,i,r,u){for(let f=0,d=o.length-3;f<=d;f+=3){$r.fromArray(o,f);const h=u.x*Math.abs($r.x)+u.y*Math.abs($r.y)+u.z*Math.abs($r.z),g=e.dot($r),p=i.dot($r),S=r.dot($r);if(Math.max(-Math.max(g,p,S),Math.min(g,p,S))>h)return!1}return!0}const Sn=new mt,cc=new Oe;let hT=0;class ns extends os{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=XE,this.updateRanges=[],this.gpuType=fa,this.version=0,this._normalizationScale=e!==void 0?$p(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)cc.fromBufferAttribute(this,i),cc.applyMatrix3(e),this.setXY(i,cc.x,cc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,i,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):jE(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):JE(e,this.array)}}class Qx extends ns{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class jx extends ns{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ha extends ns{constructor(e,i,r){super(new Float32Array(e),i,r)}}const pT=new Ul,yl=new mt,Wh=new mt;class nm{constructor(e=new mt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):pT.setFromPoints(e).getCenter(r);let u=0;for(let f=0,d=e.length;f<d;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yl.subVectors(e,this.center);const i=yl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(yl,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yl.copy(e.center).add(Wh)),this.expandByPoint(yl.copy(e.center).sub(Wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let mT=0;const Ui=new dn,qh=new xi,lo=new mt,vi=new Ul,Ml=new Ul,Dn=new mt;class ls extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mT++}),this.uuid=Dl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(WE(e)?jx:Qx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new de().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,i,r){return Ui.makeTranslation(e,i,r),this.applyMatrix4(Ui),this}scale(e,i,r){return Ui.makeScale(e,i,r),this.applyMatrix4(Ui),this}lookAt(e){return qh.lookAt(e),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const d=e[u];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Ha(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ul);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new mt(-1/0,-1/0,-1/0),new mt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];vi.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new mt,1/0);return}if(e){const r=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];Ml.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(vi.min,Ml.min),vi.expandByPoint(Dn),Dn.addVectors(vi.max,Ml.max),vi.expandByPoint(Dn)):(vi.expandByPoint(Ml.min),vi.expandByPoint(Ml.max))}vi.getCenter(r);let u=0;for(let f=0,d=e.count;f<d;f++)Dn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(Dn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let p=0,S=h.count;p<S;p++)Dn.fromBufferAttribute(h,p),g&&(lo.fromBufferAttribute(e,p),Dn.add(lo)),u=Math.max(u,r.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new ns(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const h=[],g=[],p=new Uint8Array(r.count);for(let it=0;it<r.count;it++)h[it]=new mt,g[it]=new mt;const S=new mt,_=new mt,x=new mt,T=new Oe,C=new Oe,U=new Oe,y=new mt,E=new mt;function D(it,X,Q){p[it]=p[X]=p[Q]=1,S.fromBufferAttribute(r,it),_.fromBufferAttribute(r,X),x.fromBufferAttribute(r,Q),T.fromBufferAttribute(f,it),C.fromBufferAttribute(f,X),U.fromBufferAttribute(f,Q),_.sub(S),x.sub(S),C.sub(T),U.sub(T);const nt=1/(C.x*U.y-U.x*C.y);isFinite(nt)&&(y.copy(_).multiplyScalar(U.y).addScaledVector(x,-C.y).multiplyScalar(nt),E.copy(x).multiplyScalar(C.x).addScaledVector(_,-U.x).multiplyScalar(nt),h[it].add(y),h[X].add(y),h[Q].add(y),g[it].add(E),g[X].add(E),g[Q].add(E))}let H=this.groups;H.length===0&&(H=[{start:0,count:e.count}]);for(let it=0,X=H.length;it<X;++it){const Q=H[it],nt=Q.start,ht=Q.count;for(let G=nt,at=nt+ht;G<at;G+=3)D(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const L=new mt,O=new mt,I=new mt,M=new mt;function N(it){I.fromBufferAttribute(u,it),M.copy(I);const X=h[it];L.copy(X),L.sub(I.multiplyScalar(I.dot(X))).normalize(),O.crossVectors(M,X);const nt=O.dot(g[it])<0?-1:1;d.setXYZW(it,L.x,L.y,L.z,nt)}for(let it=0,X=r.count;it<X;++it)p[it]&&N(it);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new ns(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,T=r.count;x<T;x++)r.setXYZ(x,0,0,0);const u=new mt,f=new mt,d=new mt,h=new mt,g=new mt,p=new mt,S=new mt,_=new mt;if(e)for(let x=0,T=e.count;x<T;x+=3){const C=e.getX(x+0),U=e.getX(x+1),y=e.getX(x+2);u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,U),d.fromBufferAttribute(i,y),S.subVectors(d,f),_.subVectors(u,f),S.cross(_),h.fromBufferAttribute(r,C),g.fromBufferAttribute(r,U),p.fromBufferAttribute(r,y),h.add(S),g.add(S),p.add(S),r.setXYZ(C,h.x,h.y,h.z),r.setXYZ(U,g.x,g.y,g.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let x=0,T=i.count;x<T;x+=3)u.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),d.fromBufferAttribute(i,x+2),S.subVectors(d,f),_.subVectors(u,f),S.cross(_),r.setXYZ(x+0,S.x,S.y,S.z),r.setXYZ(x+1,S.x,S.y,S.z),r.setXYZ(x+2,S.x,S.y,S.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Dn.fromBufferAttribute(e,i),Dn.normalize(),e.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(h,g){const p=h.array,S=h.itemSize,_=h.normalized,x=new p.constructor(g.length*S);let T=0,C=0;for(let U=0,y=g.length;U<y;U++){h.isInterleavedBufferAttribute?T=g[U]*h.data.stride+h.offset:T=g[U]*S;for(let E=0;E<S;E++)x[C++]=p[T++]}return new ns(x,S,_)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ls,r=this.index.array,u=this.attributes;for(const h in u){const g=u[h],p=e(g,r);i.setAttribute(h,p)}const f=this.morphAttributes;for(const h in f){const g=[],p=f[h];for(let S=0,_=p.length;S<_;S++){const x=p[S],T=e(x,r);g.push(T)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(e[p]=g[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const p=r[g];e.data.attributes[g]=p.toJSON(e.data)}const u={};let f=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],S=[];for(let _=0,x=p.length;_<x;_++){const T=p[_];S.push(T.toJSON(e.data))}S.length>0&&(u[g]=S,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const p in u){const S=u[p];this.setAttribute(p,S.clone(i))}const f=e.morphAttributes;for(const p in f){const S=[],_=f[p];for(let x=0,T=_.length;x<T;x++)S.push(_[x].clone(i));this.morphAttributes[p]=S}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,S=d.length;p<S;p++){const _=d[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yh=new mt,gT=new mt,_T=new de;class Er{constructor(e=new mt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=Yh.subVectors(r,i).cross(gT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const u=e.delta(Yh),f=this.normal.dot(u);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/f;return r===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(u,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||_T.getNormalMatrix(e),u=this.coplanarPoint(Yh).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vT=0;class Wc extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vT++}),this.uuid=Dl(),this.name="",this.type="Material",this.blending=Rl,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ax,this.blendDst=Rx,this.blendEquation=ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Cl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rh,this.stencilZFail=Rh,this.stencilZPass=Rh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){fe(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){fe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector2&&r&&r.isVector2||u&&u.isEuler&&r&&r.isEuler||u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=u(e.textures),d=u(e.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Er().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Oe().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Pa=new mt,Zh=new mt,fc=new mt,dc=new mt;class Jx{constructor(e=new mt,i=new mt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Pa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Pa.copy(this.origin).addScaledVector(this.direction,i),Pa.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){Zh.copy(e).add(i).multiplyScalar(.5),fc.copy(i).sub(e).normalize(),dc.copy(this.origin).sub(Zh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(fc),h=dc.dot(this.direction),g=-dc.dot(fc),p=dc.lengthSq(),S=Math.abs(1-d*d);let _,x,T,C;if(S>0)if(_=d*g-h,x=d*h-g,C=f*S,_>=0)if(x>=-C)if(x<=C){const U=1/S;_*=U,x*=U,T=_*(_+d*x+2*h)+x*(d*_+x+2*g)+p}else x=f,_=Math.max(0,-(d*x+h)),T=-_*_+x*(x+2*g)+p;else x=-f,_=Math.max(0,-(d*x+h)),T=-_*_+x*(x+2*g)+p;else x<=-C?(_=Math.max(0,-(-d*f+h)),x=_>0?-f:Math.min(Math.max(-f,-g),f),T=-_*_+x*(x+2*g)+p):x<=C?(_=0,x=Math.min(Math.max(-f,-g),f),T=x*(x+2*g)+p):(_=Math.max(0,-(d*f+h)),x=_>0?f:Math.min(Math.max(-f,-g),f),T=-_*_+x*(x+2*g)+p);else x=d>0?-f:f,_=Math.max(0,-(d*x+h)),T=-_*_+x*(x+2*g)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),u&&u.copy(Zh).addScaledVector(fc,x),T}intersectSphere(e,i){if(e.radius<0)return null;Pa.subVectors(e.center,this.origin);const r=Pa.dot(this.direction),u=Pa.dot(Pa)-r*r,f=e.radius*e.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=r-d,g=r+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,d,h,g;const p=1/this.direction.x,S=1/this.direction.y,_=1/this.direction.z,x=this.origin;return p>=0?(r=(e.min.x-x.x)*p,u=(e.max.x-x.x)*p):(r=(e.max.x-x.x)*p,u=(e.min.x-x.x)*p),S>=0?(f=(e.min.y-x.y)*S,d=(e.max.y-x.y)*S):(f=(e.max.y-x.y)*S,d=(e.min.y-x.y)*S),r>d||f>u||((f>r||isNaN(r))&&(r=f),(d<u||isNaN(u))&&(u=d),_>=0?(h=(e.min.z-x.z)*_,g=(e.max.z-x.z)*_):(h=(e.max.z-x.z)*_,g=(e.min.z-x.z)*_),r>g||h>u)||((h>r||r!==r)&&(r=h),(g<u||u!==u)&&(u=g),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,Pa)!==null}intersectTriangle(e,i,r,u,f){const d=this.origin,h=this.direction,g=h.x,p=h.y,S=h.z,_=e.x-d.x,x=e.y-d.y,T=e.z-d.z,C=i.x-d.x,U=i.y-d.y,y=i.z-d.z,E=r.x-d.x,D=r.y-d.y,H=r.z-d.z,L=Math.abs(g),O=Math.abs(p),I=Math.abs(S);let M,N,it,X,Q,nt,ht,G,at,Y,W,gt;if(L>=O&&L>=I?(it=g,nt=_,at=C,gt=E,g>=0?(M=p,N=S,X=x,Q=T,ht=U,G=y,Y=D,W=H):(M=S,N=p,X=T,Q=x,ht=y,G=U,Y=H,W=D)):O>=I?(it=p,nt=x,at=U,gt=D,p>=0?(M=S,N=g,X=T,Q=_,ht=y,G=C,Y=H,W=E):(M=g,N=S,X=_,Q=T,ht=C,G=y,Y=E,W=H)):(it=S,nt=T,at=y,gt=H,S>=0?(M=g,N=p,X=_,Q=x,ht=C,G=U,Y=E,W=D):(M=p,N=g,X=x,Q=_,ht=U,G=C,Y=D,W=E)),it===0)return null;const et=M/it,_t=N/it,bt=1/it,Vt=X-et*nt,te=Q-_t*nt,w=ht-et*at,tt=G-_t*at,Mt=Y-et*gt,Rt=W-_t*gt,Ct=Mt*tt-Rt*w,Ht=Vt*Rt-te*Mt,Nt=w*te-tt*Vt;if(u){if(Ct<0||Ht<0||Nt<0)return null}else if((Ct<0||Ht<0||Nt<0)&&(Ct>0||Ht>0||Nt>0))return null;const St=Ct+Ht+Nt;if(St===0)return null;const wt=bt*(Ct*nt+Ht*at+Nt*gt);return(St>0?wt<0:wt>0)?null:this.at(wt/St,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $x extends Wc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Cx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xv=new dn,ts=new Jx,hc=new nm,Wv=new mt,pc=new mt,mc=new mt,gc=new mt,Kh=new mt,_c=new mt,qv=new mt,vc=new mt;class Cr extends xi{constructor(e=new ls,i=new $x){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const h=this.morphTargetInfluences;if(f&&h){_c.set(0,0,0);for(let g=0,p=f.length;g<p;g++){const S=h[g],_=f[g];S!==0&&(Kh.fromBufferAttribute(_,e),d?_c.addScaledVector(Kh,S):_c.addScaledVector(Kh.sub(i),S))}i.add(_c)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),hc.copy(r.boundingSphere),hc.applyMatrix4(f),ts.copy(e.ray).recast(e.near),!(hc.containsPoint(ts.origin)===!1&&(ts.intersectSphere(hc,Wv)===null||ts.origin.distanceToSquared(Wv)>(e.far-e.near)**2))&&(Xv.copy(f).invert(),ts.copy(e.ray).applyMatrix4(Xv),!(r.boundingBox!==null&&ts.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,ts)))}_computeIntersections(e,i,r){let u;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,p=f.attributes.uv,S=f.attributes.uv1,_=f.attributes.normal,x=f.groups,T=f.drawRange;if(h!==null)if(Array.isArray(d))for(let C=0,U=x.length;C<U;C++){const y=x[C],E=d[y.materialIndex],D=Math.max(y.start,T.start),H=Math.min(h.count,Math.min(y.start+y.count,T.start+T.count));for(let L=D,O=H;L<O;L+=3){const I=h.getX(L),M=h.getX(L+1),N=h.getX(L+2);u=xc(this,E,e,r,p,S,_,I,M,N),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const C=Math.max(0,T.start),U=Math.min(h.count,T.start+T.count);for(let y=C,E=U;y<E;y+=3){const D=h.getX(y),H=h.getX(y+1),L=h.getX(y+2);u=xc(this,d,e,r,p,S,_,D,H,L),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}else if(g!==void 0)if(Array.isArray(d))for(let C=0,U=x.length;C<U;C++){const y=x[C],E=d[y.materialIndex],D=Math.max(y.start,T.start),H=Math.min(g.count,Math.min(y.start+y.count,T.start+T.count));for(let L=D,O=H;L<O;L+=3){const I=L,M=L+1,N=L+2;u=xc(this,E,e,r,p,S,_,I,M,N),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const C=Math.max(0,T.start),U=Math.min(g.count,T.start+T.count);for(let y=C,E=U;y<E;y+=3){const D=y,H=y+1,L=y+2;u=xc(this,d,e,r,p,S,_,D,H,L),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}}}function xT(o,e,i,r,u,f,d,h){let g;if(e.side===oi?g=r.intersectTriangle(d,f,u,!0,h):g=r.intersectTriangle(u,f,d,e.side===is,h),g===null)return null;vc.copy(h),vc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(vc);return p<i.near||p>i.far?null:{distance:p,point:vc.clone(),object:o}}function xc(o,e,i,r,u,f,d,h,g,p){o.getVertexPosition(h,pc),o.getVertexPosition(g,mc),o.getVertexPosition(p,gc);const S=xT(o,e,i,r,pc,mc,gc,qv);if(S){const _=new mt;Yi.getBarycoord(qv,pc,mc,gc,_),u&&(S.uv=Yi.getInterpolatedAttribute(u,h,g,p,_,new Oe)),f&&(S.uv1=Yi.getInterpolatedAttribute(f,h,g,p,_,new Oe)),d&&(S.normal=Yi.getInterpolatedAttribute(d,h,g,p,_,new mt),S.normal.dot(r.direction)>0&&S.normal.multiplyScalar(-1));const x={a:h,b:g,c:p,normal:new mt,materialIndex:0};Yi.getNormal(pc,mc,gc,x.normal),S.face=x,S.barycoord=_}return S}class ST extends Xn{constructor(e=null,i=1,r=1,u,f,d,h,g,p=Hn,S=Hn,_,x){super(null,d,h,g,p,S,u,f,_,x),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new nm,yT=new Oe(.5,.5),Sc=new mt;class Hc{constructor(e=new Er,i=new Er,r=new Er,u=new Er,f=new Er,d=new Er){this.planes=[e,i,r,u,f,d]}set(e,i,r,u,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Zi,r=!1){const u=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],p=f[3],S=f[4],_=f[5],x=f[6],T=f[7],C=f[8],U=f[9],y=f[10],E=f[11],D=f[12],H=f[13],L=f[14],O=f[15];if(u[0].setComponents(p-d,T-S,E-C,O-D).normalize(),u[1].setComponents(p+d,T+S,E+C,O+D).normalize(),u[2].setComponents(p+h,T+_,E+U,O+H).normalize(),u[3].setComponents(p-h,T-_,E-U,O-H).normalize(),r)u[4].setComponents(g,x,y,L).normalize(),u[5].setComponents(p-g,T-x,E-y,O-L).normalize();else if(u[4].setComponents(p-g,T-x,E-y,O-L).normalize(),i===Zi)u[5].setComponents(p+g,T+x,E+y,O+L).normalize();else if(i===zc)u[5].setComponents(g,x,y,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),es.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const i=yT.distanceTo(e.center);return es.radius=.7071067811865476+i,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(Sc.x=u.normal.x>0?e.max.x:e.min.x,Sc.y=u.normal.y>0?e.max.y:e.min.y,Sc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yv=new dn;class im{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,r=this._frustums;for(let u=0;u<i.length;u++){const f=i[u];Yv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r[u]===void 0&&(r[u]=new Hc),r[u].setFromProjectionMatrix(Yv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,r=e._frustums;for(let u=0;u<e._count;u++)i[u]===void 0&&(i[u]=new Hc),i[u].copy(r[u]);return this._count=e._count,this}clone(){return new im().copy(this)}}class tS extends Xn{constructor(e=[],i=go,r,u,f,d,h,g,p,S){super(e,i,r,u,f,d,h,g,p,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class MT extends Xn{constructor(e,i,r,u,f,d,h,g,p){super(e,i,r,u,f,d,h,g,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vo extends Xn{constructor(e,i,r=pa,u,f,d,h=Hn,g=Hn,p,S=Rr,_=1){if(S!==Rr&&S!==Ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:_};super(x,u,f,d,h,g,S,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class eS extends vo{constructor(e,i=pa,r=go,u,f,d=Hn,h=Hn,g,p=Rr){const S={width:e,height:e,depth:1},_=[S,S,S,S,S,S];super(e,e,i,r,u,f,d,h,g,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nS extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ll extends ls{constructor(e=1,i=1,r=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const g=[],p=[],S=[],_=[];let x=0,T=0;C("z","y","x",-1,-1,r,i,e,d,f,0),C("z","y","x",1,-1,r,i,-e,d,f,1),C("x","z","y",1,1,e,r,i,u,d,2),C("x","z","y",1,-1,e,r,-i,u,d,3),C("x","y","z",1,-1,e,i,r,u,f,4),C("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(g),this.setAttribute("position",new Ha(p,3)),this.setAttribute("normal",new Ha(S,3)),this.setAttribute("uv",new Ha(_,2));function C(U,y,E,D,H,L,O,I,M,N,it){const X=L/M,Q=O/N,nt=L/2,ht=O/2,G=I/2,at=M+1,Y=N+1;let W=0,gt=0;const et=new mt;for(let _t=0;_t<Y;_t++){const bt=_t*Q-ht;for(let Vt=0;Vt<at;Vt++){const te=Vt*X-nt;et[U]=te*D,et[y]=bt*H,et[E]=G,p.push(et.x,et.y,et.z),et[U]=0,et[y]=0,et[E]=I>0?1:-1,S.push(et.x,et.y,et.z),_.push(Vt/M),_.push(1-_t/N),W+=1}}for(let _t=0;_t<N;_t++)for(let bt=0;bt<M;bt++){const Vt=x+bt+at*_t,te=x+bt+at*(_t+1),w=x+(bt+1)+at*(_t+1),tt=x+(bt+1)+at*_t;g.push(Vt,te,tt),g.push(te,w,tt),gt+=6}h.addGroup(T,gt,it),T+=gt,x+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ll(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ol extends ls{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,d=i/2,h=Math.floor(r),g=Math.floor(u),p=h+1,S=g+1,_=e/h,x=i/g,T=[],C=[],U=[],y=[];for(let E=0;E<S;E++){const D=E*x-d;for(let H=0;H<p;H++){const L=H*_-f;C.push(L,-D,0),U.push(0,0,1),y.push(H/h),y.push(1-E/g)}}for(let E=0;E<g;E++)for(let D=0;D<h;D++){const H=D+p*E,L=D+p*(E+1),O=D+1+p*(E+1),I=D+1+p*E;T.push(H,L,I),T.push(L,O,I)}this.setIndex(T),this.setAttribute("position",new Ha(C,3)),this.setAttribute("normal",new Ha(U,3)),this.setAttribute("uv",new Ha(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ol(e.width,e.height,e.widthSegments,e.heightSegments)}}function xo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];if(Zv(u))u.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone();else if(Array.isArray(u))if(Zv(u[0])){const f=[];for(let d=0,h=u.length;d<h;d++)f[d]=u[d].clone();e[i][r]=f}else e[i][r]=u.slice();else e[i][r]=u}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const r=xo(o[i]);for(const u in r)e[u]=r[u]}return e}function Zv(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function ET(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function iS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ce.workingColorSpace}const TT={clone:xo,merge:Kn};var bT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ss extends Wc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bT,this.fragmentShader=AT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=ET(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?i.uniforms[u]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[u]={type:"m4",value:d.toArray()}:i.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const r in e.uniforms){const u=e.uniforms[r];switch(this.uniforms[r]={},u.type){case"t":this.uniforms[r].value=i[u.value]||null;break;case"c":this.uniforms[r].value=new Ge().setHex(u.value);break;case"v2":this.uniforms[r].value=new Oe().fromArray(u.value);break;case"v3":this.uniforms[r].value=new mt().fromArray(u.value);break;case"v4":this.uniforms[r].value=new fn().fromArray(u.value);break;case"m3":this.uniforms[r].value=new de().fromArray(u.value);break;case"m4":this.uniforms[r].value=new dn().fromArray(u.value);break;default:this.uniforms[r].value=u.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class RT extends ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class CT extends Wc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=IE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wT extends Wc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yc=new mt,Mc=new yo,oa=new mt;class aS extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dn,this.projectionMatrix=new dn,this.projectionMatrixInverse=new dn,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yc,Mc,oa),oa.x===1&&oa.y===1&&oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,oa.set(1,1,1)).invert()}updateWorldMatrix(e,i,r=!1){super.updateWorldMatrix(e,i,r),this.matrixWorld.decompose(yc,Mc,oa),oa.x===1&&oa.y===1&&oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,oa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new mt,Kv=new Oe,Qv=new Oe;class qi extends aS{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=zp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ch*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zp*2*Math.atan(Math.tan(Ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,i){return this.getViewBounds(e,Kv,Qv),i.subVectors(Qv,Kv)}setViewOffset(e,i,r,u,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ch*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,p=d.fullHeight;f+=d.offsetX*u/g,i-=d.offsetY*r/p,u*=d.width/g,r*=d.height/p}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class NT extends aS{constructor(e=-1,i=1,r=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,d=r+e,h=u+i,g=u-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,d=f+p*this.view.width,h-=S*this.view.offsetY,g=h-S*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const uo=-90,co=1;class Bp extends xi{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new qi(uo,co,e,i);u.layers=this.layers,this.add(u);const f=new qi(uo,co,e,i);f.layers=this.layers,this.add(f);const d=new qi(uo,co,e,i);d.layers=this.layers,this.add(d);const h=new qi(uo,co,e,i);h.layers=this.layers,this.add(h);const g=new qi(uo,co,e,i);g.layers=this.layers,this.add(g);const p=new qi(uo,co,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,d,h,g]=i;for(const p of i)this.remove(p);if(e===Zi)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===zc)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,p,S]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),C=e.xr.enabled;e.xr.enabled=!1;const U=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,1,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(r,2,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(r,3,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),e.setRenderTarget(r,4,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),r.texture.mipmapsAutoUpdate=U,e.setRenderTarget(r,5,u),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,S),e.setRenderTarget(_,x,T),e.xr.enabled=C,r.texture.needsPMREMUpdate=!0}}class DT extends qi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const jv=new dn;class UT{constructor(e,i,r=0,u=1/0){this.ray=new Jx(e,i),this.near=r,this.far=u,this.camera=null,this.layers=new em,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Le("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return jv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jv),this}intersectObject(e,i=!0,r=[]){return Hp(e,this,r,i),r.sort(Jv),r}intersectObjects(e,i=!0,r=[]){for(let u=0,f=e.length;u<f;u++)Hp(e[u],this,r,i);return r.sort(Jv),r}}function Jv(o,e){return o.distance-e.distance}function Hp(o,e,i,r){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&r===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)Hp(f[d],e,i,!0)}}function $v(o,e,i,r){const u=LT(r);switch(i){case Gx:return o*e;case kx:return o*e/u.components*u.byteLength;case Qp:return o*e/u.components*u.byteLength;case as:return o*e*2/u.components*u.byteLength;case jp:return o*e*2/u.components*u.byteLength;case Vx:return o*e*3/u.components*u.byteLength;case da:return o*e*4/u.components*u.byteLength;case Jp:return o*e*4/u.components*u.byteLength;case Cc:case wc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Nc:case Dc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case up:case fp:return Math.max(o,16)*Math.max(e,8)/4;case lp:case cp:return Math.max(o,8)*Math.max(e,8)/2;case dp:case hp:case mp:case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case pp:case Oc:case _p:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Np:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Up:case Lp:case Op:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Pp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Pc:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function LT(o){switch(o){case Li:case Fx:return{byteLength:1,components:1};case Nl:case zx:case ma:return{byteLength:2,components:1};case Zp:case Kp:return{byteLength:2,components:4};case pa:case Yp:case fa:return{byteLength:4,components:1};case Bx:case Hx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qp}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qp);function rS(){let o=null,e=!1,i=null,r=null;function u(f,d){r=o.requestAnimationFrame(u),i(f,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function OT(o){const e=new WeakMap;function i(h,g){const p=h.array,S=h.usage,_=p.byteLength,x=o.createBuffer();o.bindBuffer(g,x),o.bufferData(g,p,S),h.onUploadCallback();let T;if(p instanceof Float32Array)T=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)T=o.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?T=o.HALF_FLOAT:T=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)T=o.SHORT;else if(p instanceof Uint32Array)T=o.UNSIGNED_INT;else if(p instanceof Int32Array)T=o.INT;else if(p instanceof Int8Array)T=o.BYTE;else if(p instanceof Uint8Array)T=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)T=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:T,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,g,p){const S=g.array,_=g.updateRanges;if(o.bindBuffer(p,h),_.length===0)o.bufferSubData(p,0,S);else{_.sort((T,C)=>T.start-C.start);let x=0;for(let T=1;T<_.length;T++){const C=_[x],U=_[T];U.start<=C.start+C.count+1?C.count=Math.max(C.count,U.start+U.count-C.start):(++x,_[x]=U)}_.length=x+1;for(let T=0,C=_.length;T<C;T++){const U=_[T];o.bufferSubData(p,U.start*S.BYTES_PER_ELEMENT,S,U.start,U.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=e.get(h);(!S||S.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,g));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,g),p.version=h.version}}return{get:u,remove:f,update:d}}var PT=`#ifdef USE_ALPHAHASH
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
}`,ve={alphahash_fragment:PT,alphahash_pars_fragment:IT,alphamap_fragment:FT,alphamap_pars_fragment:zT,alphatest_fragment:BT,alphatest_pars_fragment:HT,aomap_fragment:GT,aomap_pars_fragment:VT,batching_pars_vertex:kT,batching_vertex:XT,begin_vertex:WT,beginnormal_vertex:qT,bsdfs:YT,iridescence_fragment:ZT,bumpmap_pars_fragment:KT,clipping_planes_fragment:QT,clipping_planes_pars_fragment:jT,clipping_planes_pars_vertex:JT,clipping_planes_vertex:$T,color_fragment:tb,color_pars_fragment:eb,color_pars_vertex:nb,color_vertex:ib,common:ab,defaultnormal_vertex:rb,displacementmap_pars_vertex:sb,displacementmap_vertex:ob,emissivemap_fragment:lb,emissivemap_pars_fragment:ub,colorspace_fragment:cb,colorspace_pars_fragment:fb,envmap_fragment:db,envmap_common_pars_fragment:hb,envmap_pars_fragment:pb,envmap_pars_vertex:mb,envmap_physical_pars_fragment:Ab,envmap_vertex:gb,fog_vertex:_b,fog_pars_vertex:vb,fog_fragment:xb,fog_pars_fragment:Sb,gradientmap_pars_fragment:yb,lightmap_pars_fragment:Mb,lights_lambert_fragment:Eb,lights_lambert_pars_fragment:Tb,lights_pars_begin:bb,lights_toon_fragment:Rb,lights_toon_pars_fragment:Cb,lights_phong_fragment:wb,lights_phong_pars_fragment:Nb,lights_physical_fragment:Db,lights_physical_pars_fragment:Ub,lights_fragment_begin:Lb,lights_fragment_maps:Ob,lights_fragment_end:Pb,lightprobes_pars_fragment:Ib,logdepthbuf_fragment:Fb,logdepthbuf_pars_fragment:zb,logdepthbuf_pars_vertex:Bb,logdepthbuf_vertex:Hb,map_fragment:Gb,map_pars_fragment:Vb,map_particle_fragment:kb,map_particle_pars_fragment:Xb,metalnessmap_fragment:Wb,metalnessmap_pars_fragment:qb,morphinstance_vertex:Yb,morphcolor_vertex:Zb,morphnormal_vertex:Kb,morphtarget_pars_vertex:Qb,morphtarget_vertex:jb,normal_fragment_begin:Jb,normal_fragment_maps:$b,normal_pars_fragment:tA,normal_pars_vertex:eA,normal_vertex:nA,normalmap_pars_fragment:iA,clearcoat_normal_fragment_begin:aA,clearcoat_normal_fragment_maps:rA,clearcoat_pars_fragment:sA,iridescence_pars_fragment:oA,opaque_fragment:lA,packing:uA,premultiplied_alpha_fragment:cA,project_vertex:fA,dithering_fragment:dA,dithering_pars_fragment:hA,roughnessmap_fragment:pA,roughnessmap_pars_fragment:mA,shadowmap_pars_fragment:gA,shadowmap_pars_vertex:_A,shadowmap_vertex:vA,shadowmask_pars_fragment:xA,skinbase_vertex:SA,skinning_pars_vertex:yA,skinning_vertex:MA,skinnormal_vertex:EA,specularmap_fragment:TA,specularmap_pars_fragment:bA,tonemapping_fragment:AA,tonemapping_pars_fragment:RA,transmission_fragment:CA,transmission_pars_fragment:wA,uv_pars_fragment:NA,uv_pars_vertex:DA,uv_vertex:UA,worldpos_vertex:LA,background_vert:OA,background_frag:PA,backgroundCube_vert:IA,backgroundCube_frag:FA,cube_vert:zA,cube_frag:BA,depth_vert:HA,depth_frag:GA,distance_vert:VA,distance_frag:kA,equirect_vert:XA,equirect_frag:WA,linedashed_vert:qA,linedashed_frag:YA,meshbasic_vert:ZA,meshbasic_frag:KA,meshlambert_vert:QA,meshlambert_frag:jA,meshmatcap_vert:JA,meshmatcap_frag:$A,meshnormal_vert:t1,meshnormal_frag:e1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:a1,meshphysical_frag:r1,meshtoon_vert:s1,meshtoon_frag:o1,points_vert:l1,points_frag:u1,shadow_vert:c1,shadow_frag:f1,sprite_vert:d1,sprite_frag:h1},Xt={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ua={basic:{uniforms:Kn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Kn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Kn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Kn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Kn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Kn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Kn([Xt.points,Xt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Kn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Kn([Xt.common,Xt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Kn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Kn([Xt.sprite,Xt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Kn([Xt.common,Xt.displacementmap,{referencePosition:{value:new mt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Kn([Xt.lights,Xt.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};ua.physical={uniforms:Kn([ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Ec={r:0,b:0,g:0},p1=new dn,sS=new de;sS.set(-1,0,0,0,1,0,0,0,1);function m1(o,e,i,r,u,f){const d=new Ge(0);let h=u===!0?0:1,g,p,S=null,_=0,x=null;function T(D){let H=D.isScene===!0?D.background:null;if(H&&H.isTexture){const L=D.backgroundBlurriness>0;H=e.get(H,L)}return H}function C(D){let H=!1;const L=T(D);L===null?y(d,h):L&&L.isColor&&(y(L,1),H=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,f):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||H)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function U(D,H){const L=T(H);L&&L.isCubeTexture?(p===void 0&&(p=new Cr(new Ll(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:xo(ua.backgroundCube.uniforms),vertexShader:ua.backgroundCube.vertexShader,fragmentShader:ua.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,I,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=L,p.material.uniforms.backgroundBlurriness.value=H.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=H.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(H.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(sS),p.material.toneMapped=Ce.getTransfer(L.colorSpace)!==qe,(S!==L||_!==L.version||x!==o.toneMapping)&&(p.material.needsUpdate=!0,S=L,_=L.version,x=o.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null)):L&&L.isTexture&&(g===void 0&&(g=new Cr(new Ol(2,2),new ss({name:"BackgroundMaterial",uniforms:xo(ua.background.uniforms),vertexShader:ua.background.vertexShader,fragmentShader:ua.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(g)),g.material.uniforms.t2D.value=L,g.material.uniforms.backgroundIntensity.value=H.backgroundIntensity,g.material.toneMapped=Ce.getTransfer(L.colorSpace)!==qe,L.matrixAutoUpdate===!0&&L.updateMatrix(),g.material.uniforms.uvTransform.value.copy(L.matrix),(S!==L||_!==L.version||x!==o.toneMapping)&&(g.material.needsUpdate=!0,S=L,_=L.version,x=o.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null))}function y(D,H){D.getRGB(Ec,iS(o)),i.buffers.color.setClear(Ec.r,Ec.g,Ec.b,H,f)}function E(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,H=1){d.set(D),h=H,y(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,y(d,h)},render:C,addToRenderList:U,dispose:E}}function g1(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=x(null);let f=u,d=!1;function h(Q,nt,ht,G,at){let Y=!1;const W=_(Q,G,ht,nt);f!==W&&(f=W,p(f.object)),Y=T(Q,G,ht,at),Y&&C(Q,G,ht,at),at!==null&&e.update(at,o.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,L(Q,nt,ht,G),at!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(at).buffer))}function g(){return o.createVertexArray()}function p(Q){return o.bindVertexArray(Q)}function S(Q){return o.deleteVertexArray(Q)}function _(Q,nt,ht,G){const at=G.wireframe===!0;let Y=r[nt.id];Y===void 0&&(Y={},r[nt.id]=Y);const W=Q.isInstancedMesh===!0?Q.id:0;let gt=Y[W];gt===void 0&&(gt={},Y[W]=gt);let et=gt[ht.id];et===void 0&&(et={},gt[ht.id]=et);let _t=et[at];return _t===void 0&&(_t=x(g()),et[at]=_t),_t}function x(Q){const nt=[],ht=[],G=[];for(let at=0;at<i;at++)nt[at]=0,ht[at]=0,G[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:ht,attributeDivisors:G,object:Q,attributes:{},index:null}}function T(Q,nt,ht,G){const at=f.attributes,Y=nt.attributes;let W=0;const gt=ht.getAttributes();for(const et in gt)if(gt[et].location>=0){const bt=at[et];let Vt=Y[et];if(Vt===void 0&&(et==="instanceMatrix"&&Q.instanceMatrix&&(Vt=Q.instanceMatrix),et==="instanceColor"&&Q.instanceColor&&(Vt=Q.instanceColor)),bt===void 0||bt.attribute!==Vt||Vt&&bt.data!==Vt.data)return!0;W++}return f.attributesNum!==W||f.index!==G}function C(Q,nt,ht,G){const at={},Y=nt.attributes;let W=0;const gt=ht.getAttributes();for(const et in gt)if(gt[et].location>=0){let bt=Y[et];bt===void 0&&(et==="instanceMatrix"&&Q.instanceMatrix&&(bt=Q.instanceMatrix),et==="instanceColor"&&Q.instanceColor&&(bt=Q.instanceColor));const Vt={};Vt.attribute=bt,bt&&bt.data&&(Vt.data=bt.data),at[et]=Vt,W++}f.attributes=at,f.attributesNum=W,f.index=G}function U(){const Q=f.newAttributes;for(let nt=0,ht=Q.length;nt<ht;nt++)Q[nt]=0}function y(Q){E(Q,0)}function E(Q,nt){const ht=f.newAttributes,G=f.enabledAttributes,at=f.attributeDivisors;ht[Q]=1,G[Q]===0&&(o.enableVertexAttribArray(Q),G[Q]=1),at[Q]!==nt&&(o.vertexAttribDivisor(Q,nt),at[Q]=nt)}function D(){const Q=f.newAttributes,nt=f.enabledAttributes;for(let ht=0,G=nt.length;ht<G;ht++)nt[ht]!==Q[ht]&&(o.disableVertexAttribArray(ht),nt[ht]=0)}function H(Q,nt,ht,G,at,Y,W){W===!0?o.vertexAttribIPointer(Q,nt,ht,at,Y):o.vertexAttribPointer(Q,nt,ht,G,at,Y)}function L(Q,nt,ht,G){U();const at=G.attributes,Y=ht.getAttributes(),W=nt.defaultAttributeValues;for(const gt in Y){const et=Y[gt];if(et.location>=0){let _t=at[gt];if(_t===void 0&&(gt==="instanceMatrix"&&Q.instanceMatrix&&(_t=Q.instanceMatrix),gt==="instanceColor"&&Q.instanceColor&&(_t=Q.instanceColor)),_t!==void 0){const bt=_t.normalized,Vt=_t.itemSize,te=e.get(_t);if(te===void 0)continue;const w=te.buffer,tt=te.type,Mt=te.bytesPerElement,Rt=tt===o.INT||tt===o.UNSIGNED_INT||_t.gpuType===Yp;if(_t.isInterleavedBufferAttribute){const Ct=_t.data,Ht=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,Nt=_t.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let St=0;St<et.locationSize;St++)E(et.location+St,Ct.meshPerAttribute);Q.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let St=0;St<et.locationSize;St++)y(et.location+St);o.bindBuffer(o.ARRAY_BUFFER,w);for(let St=0;St<et.locationSize;St++)H(et.location+St,Vt/et.locationSize,tt,bt,Ht*Mt,(Nt+Vt/et.locationSize*St)*Mt,Rt)}else{if(_t.isInstancedBufferAttribute){for(let Ct=0;Ct<et.locationSize;Ct++)E(et.location+Ct,_t.meshPerAttribute);Q.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ct=0;Ct<et.locationSize;Ct++)y(et.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,w);for(let Ct=0;Ct<et.locationSize;Ct++)H(et.location+Ct,Vt/et.locationSize,tt,bt,Vt*Mt,Vt/et.locationSize*Ct*Mt,Rt)}}else if(W!==void 0){const bt=W[gt];if(bt!==void 0)switch(bt.length){case 2:o.vertexAttrib2fv(et.location,bt);break;case 3:o.vertexAttrib3fv(et.location,bt);break;case 4:o.vertexAttrib4fv(et.location,bt);break;default:o.vertexAttrib1fv(et.location,bt)}}}}D()}function O(){it();for(const Q in r){const nt=r[Q];for(const ht in nt){const G=nt[ht];for(const at in G){const Y=G[at];for(const W in Y)S(Y[W].object),delete Y[W];delete G[at]}}delete r[Q]}}function I(Q){if(r[Q.id]===void 0)return;const nt=r[Q.id];for(const ht in nt){const G=nt[ht];for(const at in G){const Y=G[at];for(const W in Y)S(Y[W].object),delete Y[W];delete G[at]}}delete r[Q.id]}function M(Q){for(const nt in r){const ht=r[nt];for(const G in ht){const at=ht[G];if(at[Q.id]===void 0)continue;const Y=at[Q.id];for(const W in Y)S(Y[W].object),delete Y[W];delete at[Q.id]}}}function N(Q){for(const nt in r){const ht=r[nt],G=Q.isInstancedMesh===!0?Q.id:0,at=ht[G];if(at!==void 0){for(const Y in at){const W=at[Y];for(const gt in W)S(W[gt].object),delete W[gt];delete at[Y]}delete ht[G],Object.keys(ht).length===0&&delete r[nt]}}}function it(){X(),d=!0,f!==u&&(f=u,p(f.object))}function X(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:it,resetDefaultState:X,dispose:O,releaseStatesOfGeometry:I,releaseStatesOfObject:N,releaseStatesOfProgram:M,initAttributes:U,enableAttribute:y,disableUnusedAttributes:D}}function _1(o,e,i){let r;function u(g){r=g}function f(g,p){o.drawArrays(r,g,p),i.update(p,r,1)}function d(g,p,S){S!==0&&(o.drawArraysInstanced(r,g,p,S),i.update(p,r,S))}function h(g,p,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,p,0,S);let x=0;for(let T=0;T<S;T++)x+=p[T];i.update(x,r,1)}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function v1(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(M){return!(M!==da&&r.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){const N=M===ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Li&&M!==fa&&!N&&r.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function g(M){if(M==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const S=g(p);S!==p&&(fe("WebGLRenderer:",p,"not supported, using",S,"instead."),p=S);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const T=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),H=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),O=o.getParameter(o.MAX_SAMPLES),I=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:x,reversedDepthBuffer:_,maxTextures:T,maxVertexTextures:C,maxTextureSize:U,maxCubemapSize:y,maxAttributes:E,maxVertexUniforms:D,maxVaryings:H,maxFragmentUniforms:L,maxSamples:O,samples:I}}function x1(o){const e=this;let i=null,r=0,u=!1,f=!1;const d=new Er,h=new de,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const T=_.length!==0||x||r!==0||u;return u=x,r=_.length,T},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,x){i=S(_,x,0)},this.setState=function(_,x,T){const C=_.clippingPlanes,U=_.clipIntersection,y=_.clipShadows,E=o.get(_);if(!u||C===null||C.length===0||f&&!y)f?S(null):p();else{const D=f?0:r,H=D*4;let L=E.clippingState||null;g.value=L,L=S(C,x,H,T);for(let O=0;O!==H;++O)L[O]=i[O];E.clippingState=L,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=D}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function S(_,x,T,C){const U=_!==null?_.length:0;let y=null;if(U!==0){if(y=g.value,C!==!0||y===null){const E=T+U*4,D=x.matrixWorldInverse;h.getNormalMatrix(D),(y===null||y.length<E)&&(y=new Float32Array(E));for(let H=0,L=T;H!==U;++H,L+=4)d.copy(_[H]).applyMatrix4(D,h),d.normal.toArray(y,L),y[L+3]=d.constant}g.value=y,g.needsUpdate=!0}return e.numPlanes=U,e.numIntersection=0,y}}class am extends ha{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new tS(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Ll(5,5,5),f=new ss({name:"CubemapFromEquirect",uniforms:xo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:oi,blending:po});f.uniforms.tEquirect.value=i;const d=new Cr(u,f),h=i.minFilter;return i.minFilter===br&&(i.minFilter=ri),new Bp(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,u);e.setRenderTarget(f)}}const tx=256,S1=3,y1=20,oS=256,lS=16,M1=3,E1=new mt,T1=new Ge;class Gc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bp(1,10,null),this._boxMesh=new Cr(new Ll(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,r=.1,u=100,f={}){const{size:d=256,position:h=E1}=f,g=this._renderer;this._setSize(d);const p=this._allocateTarget(),S=this._getSourceTarget(!0);i>0&&(S.texture.mipmapsAutoUpdate=!1);const _=g.autoClear,x=g.autoClearColor,T=g.autoClearDepth,C=g.autoClearStencil,U=e.background;g.autoClear=!0,g.autoClearColor=!0,g.autoClearDepth=!0,g.autoClearStencil=!0,U===null&&(e.background=g.getClearColor(T1));const y=new Bp(r,u,S);return y.position.copy(h),y.update(g,e),g.autoClear=_,g.autoClearColor=x,g.autoClearDepth=T,g.autoClearStencil=C,e.background=U,i>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ix(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(tx,QE(e))}_fromTexture(e,i){e.mapping===go||e.mapping===wl?this._setSize(e.image.length===0?tx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,i=ex(e,!1,!1),r=Math.log2(e)-S1;for(let u=0;u<=r;u++)i.texture.mipmaps.push({width:e>>u,height:e>>u});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=ex(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,r){const u=this._boxMesh,f=this._cubeCamera;u.material=r,f.renderTarget=e,f.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),f.update(this._renderer,u),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===go||e.mapping===wl?(this._cubemapMaterial===null&&(this._cubemapMaterial=ix()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nx()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b1(),this._integrationMaterial=A1());const i=this._cubeSize,r=e.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/lS);for(let d=0;d<=r;d++){const h=Gc.lodToRoughness(d,r);if(d>r-M1)f.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const g=h>0?Math.log2(i)+.5*Math.log2(6/(oS*Math.pow(h,4)))+.5:0;u.roughness.value=h,u.lodBias.value=g,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=R1());const r=this._blurMaterial,u=r.uniforms,f=this._sourceTarget;u.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,u.envMap.value=f.texture,this._renderCube(e,0,r),u.envMap.value=e.texture,this._renderCube(f,0,r)}}function ex(o,e,i){return new am(o,{minFilter:br,generateMipmaps:e,type:ma,colorSpace:Ic,depthBuffer:i})}function Pl(o,e,i){return new ss({name:o,uniforms:e,vertexShader:ve.cube_vert,fragmentShader:i,side:oi,blending:po,depthTest:!1,depthWrite:!1})}function b1(){return Pl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function nx(){return Pl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ix(){return Pl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function C1(o){let e=new WeakMap,i=new WeakMap,r=null;function u(x,T=!1){return x==null?null:T?d(x):f(x)}function f(x){if(x&&x.isTexture){const T=x.mapping;if(T===Th||T===bh)if(e.has(x)){const C=e.get(x).texture;return h(C,x.mapping)}else{const C=x.image;if(C&&C.height>0){const U=new am(C.height);return U.fromEquirectangularTexture(o,x),e.set(x,U),x.addEventListener("dispose",p),h(U.texture,x.mapping)}else return null}}return x}function d(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const T=x.mapping,C=T===Th||T===bh,U=T===go||T===wl;if(C||U){let y=i.get(x);const E=y!==void 0?y.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==E)return r===null&&(r=new Gc(o)),y=C?r.fromEquirectangular(x,y):r.fromCubemap(x,y),y.texture.pmremVersion=x.pmremVersion,i.set(x,y),y.texture;if(y!==void 0)return y.texture;{const D=x.image;return C&&D&&D.height>0||U&&D&&g(D)?(r===null&&(r=new Gc(o)),y=C?r.fromEquirectangular(x):r.fromCubemap(x),y.texture.pmremVersion=x.pmremVersion,i.set(x,y),x.addEventListener("dispose",S),y.texture):null}}}return x}function h(x,T){return T===Th?x.mapping=go:T===bh&&(x.mapping=wl),x}function g(x){let T=0;const C=6;for(let U=0;U<C;U++)x[U]!==void 0&&T++;return T===C}function p(x){const T=x.target;T.removeEventListener("dispose",p);const C=e.get(T);C!==void 0&&(e.delete(T),C.dispose())}function S(x){const T=x.target;T.removeEventListener("dispose",S);const C=i.get(T);C!==void 0&&(i.delete(T),C.dispose())}function _(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:u,dispose:_}}function w1(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const u=o.getExtension(r);return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&Uc("WebGLRenderer: "+r+" extension not supported."),u}}}function N1(o,e,i,r){const u={},f=new WeakMap,d=new FinalizationRegistry(C=>delete u[C]);function h(C){g(C.target)}function g(C){C.index!==null&&e.remove(C.index);for(const y in C.attributes)e.remove(C.attributes[y]);C.removeEventListener("dispose",h),delete u[C.id],d.unregister(C);const U=f.get(C);U&&(e.remove(U),f.delete(C)),r.releaseStatesOfGeometry(C),C.isInstancedBufferGeometry===!0&&delete C._maxInstanceCount,i.memory.geometries--}function p(C,U){return u[U.id]!==void 0||(U.addEventListener("dispose",h),u[U.id]=new WeakRef(U),d.register(U,U.id,U),i.memory.geometries++),U}function S(C){const U=C.attributes;for(const y in U)e.update(U[y],o.ARRAY_BUFFER)}function _(C){const U=C.index,y=C.attributes.position;let E=0;if(y===void 0)return;const D=U!==null?U.array.length:y.array.length/3-1,H=y.count>=65535?jx:Qx,L=new H(Math.ceil(D/3)*6,1),O=L.array;if(U!==null){const M=U.array;E=U.version;for(let N=0,it=0;N<D;N+=3){const X=M[N+0],Q=M[N+1],nt=M[N+2];O[it++]=X,O[it++]=Q,O[it++]=Q,O[it++]=nt,O[it++]=nt,O[it++]=X}}else{E=y.version;for(let M=0,N=0;M<D;M+=3){const it=M+0,X=M+1,Q=M+2;O[N++]=it,O[N++]=X,O[N++]=X,O[N++]=Q,O[N++]=Q,O[N++]=it}}L.version=E;const I=f.get(C);I&&e.remove(I),f.set(C,L)}function x(C){const U=f.get(C);if(U){const y=C.index;y!==null&&U.version<y.version&&_(C)}else _(C);return f.get(C)}function T(){for(const C in u){const U=u[C].deref();U!==void 0&&g(U)}}return{get:p,update:S,getWireframeAttribute:x,dispose:T}}function D1(o,e,i){let r;function u(_){r=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function g(_,x){o.drawElements(r,x,f,_*d),i.update(x,r,1)}function p(_,x,T){T!==0&&(o.drawElementsInstanced(r,x,f,_*d,T),i.update(x,r,T))}function S(_,x,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,f,_,0,T);let U=0;for(let y=0;y<T;y++)U+=x[y];i.update(U,r,1)}this.setMode=u,this.setIndex=h,this.render=g,this.renderInstances=p,this.renderMultiDraw=S}function U1(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:Le("WebGLInfo: Unknown draw mode:",d);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function L1(o,e,i){const r=new WeakMap,u=new fn;function f(d,h,g){const p=d.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=S!==void 0?S.length:0;let x=r.get(h);if(x===void 0||x.count!==_){let X=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",X)};var T=X;x!==void 0&&x.texture.dispose();const C=h.morphAttributes.position!==void 0,U=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],H=h.morphAttributes.color||[];let L=0;C===!0&&(L=1),U===!0&&(L=2),y===!0&&(L=3);let O=h.attributes.position.count*L,I=1;O>e.maxTextureSize&&(I=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const M=new Float32Array(O*I*4*_),N=new Zx(M,O,I,_);N.type=fa,N.needsUpdate=!0;const it=L*4;for(let Q=0;Q<_;Q++){const nt=E[Q],ht=D[Q],G=H[Q],at=O*I*4*Q;for(let Y=0;Y<nt.count;Y++){const W=Y*it;C===!0&&(u.fromBufferAttribute(nt,Y),M[at+W+0]=u.x,M[at+W+1]=u.y,M[at+W+2]=u.z,M[at+W+3]=0),U===!0&&(u.fromBufferAttribute(ht,Y),M[at+W+4]=u.x,M[at+W+5]=u.y,M[at+W+6]=u.z,M[at+W+7]=0),y===!0&&(u.fromBufferAttribute(G,Y),M[at+W+8]=u.x,M[at+W+9]=u.y,M[at+W+10]=u.z,M[at+W+11]=G.itemSize===4?u.w:1)}}x={count:_,texture:N,size:new Oe(O,I)},r.set(h,x),h.addEventListener("dispose",X)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let C=0;for(let y=0;y<p.length;y++)C+=p[y];const U=h.morphTargetsRelative?1:1-C;g.getUniforms().setValue(o,"morphTargetBaseInfluence",U),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function O1(o,e,i,r,u){let f=new WeakMap;function d(p){const S=u.render.frame,_=p.geometry,x=e.get(p,_);if(f.get(x)!==S&&(e.update(x),f.set(x,S)),p.isInstancedMesh&&(p.hasEventListener("dispose",g)===!1&&p.addEventListener("dispose",g),f.get(p)!==S&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),f.set(p,S))),p.isSkinnedMesh){const T=p.skeleton;f.get(T)!==S&&(T.update(),f.set(T,S))}return x}function h(){f=new WeakMap}function g(p){const S=p.target;S.removeEventListener("dispose",g),r.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:d,dispose:h}}const P1={[wx]:"LINEAR_TONE_MAPPING",[Nx]:"REINHARD_TONE_MAPPING",[Dx]:"CINEON_TONE_MAPPING",[Ux]:"ACES_FILMIC_TONE_MAPPING",[Ox]:"AGX_TONE_MAPPING",[Px]:"NEUTRAL_TONE_MAPPING",[Lx]:"CUSTOM_TONE_MAPPING"};function I1(o,e,i,r,u,f){const d=new ha(e,i,{type:o,depthBuffer:u,stencilBuffer:f,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,g=null,p=null;const S=new ls;S.setAttribute("position",new Ha([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new Ha([0,2,0,0,2,0],2));const _=new RT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new Cr(S,_),T=new NT(-1,1,1,-1,0,1);let C=null,U=null,y=!1,E,D=null,H=[],L=!1;this.setSize=function(O,I){d.setSize(O,I),h!==null&&h.setSize(O,I),g!==null&&g.setSize(O,I);for(let M=0;M<H.length;M++){const N=H[M];N.setSize&&N.setSize(O,I)}},this.setEffects=function(O){H=O,L=H.length>0&&H[0].isRenderPass===!0;const I=d.width,M=d.height;H.length>0&&h===null&&(h=new ha(I,M,{type:ma,depthBuffer:!1,stencilBuffer:!1}),g=new ha(I,M,{type:ma,depthBuffer:!1,stencilBuffer:!1}));const N=u===!0&&H.some(it=>it.needsDepthTexture===!0);N!==(d.depthTexture!==null)&&(N===!0&&p===null&&(p=new vo(I,M),f===!0&&(p.format=Ar,p.type=_o)),d.dispose(),d.depthTexture=N?p:null,d.resolveDepthBuffer=N,d.storeMultisampledDepthBuffer=N);for(let it=0;it<H.length;it++){const X=H[it];X.setSize&&X.setSize(I,M),N&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(p)}},this.begin=function(O,I){if(y||O.toneMapping===za&&H.length===0)return!1;if(D=I,I!==null){const M=I.width,N=I.height;(d.width!==M||d.height!==N)&&this.setSize(M,N)}return L===!1&&O.setRenderTarget(d),E=O.toneMapping,O.toneMapping=za,!0},this.hasRenderPass=function(){return L},this.end=function(O,I){O.toneMapping=E,y=!0;let M=d,N=h;for(let it=0;it<H.length;it++){const X=H[it];X.enabled!==!1&&(X.render(O,N,M,I),X.needsSwap!==!1&&(M=N,N=N===h?g:h))}if(C!==O.outputColorSpace||U!==O.toneMapping){C=O.outputColorSpace,U=O.toneMapping,_.defines={},Ce.getTransfer(C)===qe&&(_.defines.SRGB_TRANSFER="");const it=P1[U];it&&(_.defines[it]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=M.texture,O.setRenderTarget(D),O.render(x,T),D=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),g!==null&&g.dispose(),S.dispose(),_.dispose()}}const uS=new Xn,cS=new vo(1,1),fS=new eS(1),dS=new Zx,hS=new aT,pS=new tS,ax=[],rx=[],sx=new Float32Array(16),ox=new Float32Array(9),lx=new Float32Array(4);function Mo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=ax[u];if(f===void 0&&(f=new Float32Array(u),ax[u]=f),e!==0){r.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function bn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function An(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function qc(o,e){let i=rx[e];i===void 0&&(i=new Int32Array(e),rx[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function F1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function z1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2fv(this.addr,e),An(i,e)}}function B1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(bn(i,e))return;o.uniform3fv(this.addr,e),An(i,e)}}function H1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4fv(this.addr,e),An(i,e)}}function G1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),An(i,e)}else{if(bn(i,r))return;lx.set(r),o.uniformMatrix2fv(this.addr,!1,lx),An(i,r)}}function V1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),An(i,e)}else{if(bn(i,r))return;ox.set(r),o.uniformMatrix3fv(this.addr,!1,ox),An(i,r)}}function k1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),An(i,e)}else{if(bn(i,r))return;sx.set(r),o.uniformMatrix4fv(this.addr,!1,sx),An(i,r)}}function X1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function W1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2iv(this.addr,e),An(i,e)}}function q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3iv(this.addr,e),An(i,e)}}function Y1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4iv(this.addr,e),An(i,e)}}function Z1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function K1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2uiv(this.addr,e),An(i,e)}}function Q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3uiv(this.addr,e),An(i,e)}}function j1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4uiv(this.addr,e),An(i,e)}}function Yc(o){return o.version===0&&(o.compareFunction=qx,o.needsUpdate=!0),o}function J1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?f=Yc(cS):f=uS,i.setTexture2D(e||f,u)}function $1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||hS,u)}function tR(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Yc(fS):f=pS,i.setTextureCube(e||f,u)}function eR(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||dS,u)}function nR(o){switch(o){case 5126:return F1;case 35664:return z1;case 35665:return B1;case 35666:return H1;case 35674:return G1;case 35675:return V1;case 35676:return k1;case 5124:case 35670:return X1;case 35667:case 35671:return W1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return K1;case 36295:return Q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return tR;case 36289:case 36303:case 36311:case 36292:return eR}}function iR(o,e){o.uniform1fv(this.addr,e)}function aR(o,e){const i=Mo(e,this.size,2);o.uniform2fv(this.addr,i)}function rR(o,e){const i=Mo(e,this.size,3);o.uniform3fv(this.addr,i)}function sR(o,e){const i=Mo(e,this.size,4);o.uniform4fv(this.addr,i)}function oR(o,e){const i=Mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function lR(o,e){const i=Mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function uR(o,e){const i=Mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function cR(o,e){o.uniform1iv(this.addr,e)}function fR(o,e){o.uniform2iv(this.addr,e)}function dR(o,e){o.uniform3iv(this.addr,e)}function hR(o,e){o.uniform4iv(this.addr,e)}function pR(o,e){o.uniform1uiv(this.addr,e)}function mR(o,e){o.uniform2uiv(this.addr,e)}function gR(o,e){o.uniform3uiv(this.addr,e)}function _R(o,e){o.uniform4uiv(this.addr,e)}function vR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);bn(r,f)||(o.uniform1iv(this.addr,f),An(r,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Yc(cS):d=uS;for(let h=0;h!==u;++h)i.setTexture2D(e[h]||d,f[h])}function xR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);bn(r,f)||(o.uniform1iv(this.addr,f),An(r,f));for(let d=0;d!==u;++d)i.setTexture3D(e[d]||hS,f[d])}function SR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);bn(r,f)||(o.uniform1iv(this.addr,f),An(r,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Yc(fS):d=pS;for(let h=0;h!==u;++h)i.setTextureCube(e[h]||d,f[h])}function yR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);bn(r,f)||(o.uniform1iv(this.addr,f),An(r,f));for(let d=0;d!==u;++d)i.setTexture2DArray(e[d]||dS,f[d])}function MR(o){switch(o){case 5126:return iR;case 35664:return aR;case 35665:return rR;case 35666:return sR;case 35674:return oR;case 35675:return lR;case 35676:return uR;case 5124:case 35670:return cR;case 35667:case 35671:return fR;case 35668:case 35672:return dR;case 35669:case 35673:return hR;case 5125:return pR;case 36294:return mR;case 36295:return gR;case 36296:return _R;case 35678:case 36198:case 36298:case 36306:case 35682:return vR;case 35679:case 36299:case 36307:return xR;case 35680:case 36300:case 36308:case 36293:return SR;case 36289:case 36303:case 36311:case 36292:return yR}}class ER{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=nR(i.type)}}class TR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=MR(i.type)}}class bR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(e,i[h.id],r)}}}const Qh=/(\w+)(\])?(\[|\.)?/g;function ux(o,e){o.seq.push(e),o.map[e.id]=e}function AR(o,e,i){const r=o.name,u=r.length;for(Qh.lastIndex=0;;){const f=Qh.exec(r),d=Qh.lastIndex;let h=f[1];const g=f[2]==="]",p=f[3];if(g&&(h=h|0),p===void 0||p==="["&&d+2===u){ux(i,p===void 0?new ER(h,o,e):new TR(h,o,e));break}else{let _=i.map[h];_===void 0&&(_=new bR(h),ux(i,_)),i=_}}}class Lc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const h=e.getActiveUniform(i,d),g=e.getUniformLocation(i,h.name);AR(h,g,this)}const u=[],f=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?u.push(d):f.push(d);u.length>0&&(this.seq=u.concat(f))}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=r[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const d=e[u];d.id in i&&r.push(d)}return r}}function cx(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const RR=37297;let CR=0;function wR(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=u;d<f;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const fx=new de;function NR(o){Ce._getMatrix(fx,Ce.workingColorSpace,o);const e=`mat3( ${fx.elements.map(i=>i.toFixed(4))} )`;switch(Ce.getTransfer(o)){case Fc:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function dx(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+wR(o.getShaderSource(e),h)}else return f}function DR(o,e){const i=NR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const UR={[wx]:"Linear",[Nx]:"Reinhard",[Dx]:"Cineon",[Ux]:"ACESFilmic",[Ox]:"AgX",[Px]:"Neutral",[Lx]:"Custom"};function LR(o,e){const i=UR[e];return i===void 0?(fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Tc=new mt;function OR(){Ce.getLuminanceCoefficients(Tc);const o=Tc.x.toFixed(4),e=Tc.y.toFixed(4),i=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function IR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function FR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function bl(o){return o!==""}function hx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function px(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gp(o){return o.replace(zR,BR)}function BR(o,e){const i=ve[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gp(i)}const HR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mx(o){return o.replace(HR,GR)}function GR(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function gx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const VR={[Rc]:"SHADOWMAP_TYPE_PCF",[Tl]:"SHADOWMAP_TYPE_VSM"};function kR(o){return VR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const XR={[wl]:"ENVMAP_MODE_REFRACTION"};function WR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":XR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qR={[Cx]:"ENVMAP_BLENDING_MULTIPLY",[LE]:"ENVMAP_BLENDING_MIX",[OE]:"ENVMAP_BLENDING_ADD"};function YR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":qR[o.combine]||"ENVMAP_BLENDING_NONE"}function ZR(o,e,i,r){const u=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=kR(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=WR(i),_=YR(i),x=PR(i),T=IR(f),C=u.createProgram();let U,y,E=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(U=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(bl).join(`
`),U.length>0&&(U+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(bl).join(`
`),y.length>0&&(y+=`
`)):(U=[gx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),y=[gx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+S:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==za?"#define TONE_MAPPING":"",i.toneMapping!==za?ve.tonemapping_pars_fragment:"",i.toneMapping!==za?LR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,DR("linearToOutputTexel",i.outputColorSpace),OR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(bl).join(`
`)),d=Gp(d),d=hx(d,i),d=px(d,i),h=Gp(h),h=hx(h,i),h=px(h,i),d=mx(d),h=mx(h),i.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,U=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,y=["#define varying in",i.glslVersion===Nv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Nv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const D=E+U+d,H=E+y+h,L=cx(u,u.VERTEX_SHADER,D),O=cx(u,u.FRAGMENT_SHADER,H);u.attachShader(C,L),u.attachShader(C,O),i.index0AttributeName!==void 0?u.bindAttribLocation(C,0,i.index0AttributeName):i.hasPositionAttribute===!0&&u.bindAttribLocation(C,0,"position"),u.linkProgram(C);function I(X){if(o.debug.checkShaderErrors){const Q=u.getProgramInfoLog(C)||"",nt=u.getShaderInfoLog(L)||"",ht=u.getShaderInfoLog(O)||"",G=Q.trim(),at=nt.trim(),Y=ht.trim();let W=!0,gt=!0;if(u.getProgramParameter(C,u.LINK_STATUS)===!1)if(W=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,C,L,O);else{const et=dx(u,L,"vertex"),_t=dx(u,O,"fragment");Le("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(C,u.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+G+`
`+et+`
`+_t)}else G!==""?fe("WebGLProgram: Program Info Log:",G):(at===""||Y==="")&&(gt=!1);gt&&(X.diagnostics={runnable:W,programLog:G,vertexShader:{log:at,prefix:U},fragmentShader:{log:Y,prefix:y}})}u.deleteShader(L),u.deleteShader(O),M=new Lc(u,C),N=FR(u,C)}let M;this.getUniforms=function(){return M===void 0&&I(this),M};let N;this.getAttributes=function(){return N===void 0&&I(this),N};let it=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return it===!1&&(it=u.getProgramParameter(C,RR)),it},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=CR++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=L,this.fragmentShader=O,this}let KR=0;class QR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,r){const u=this._getShaderCacheForMaterial(e);return u.has(i)===!1&&(u.add(i),i.usedTimes++),u.has(r)===!1&&(u.add(r),r.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new jR(e),i.set(e,r)),r}}class jR{constructor(e){this.id=KR++,this.code=e,this.usedTimes=0}}function JR(o){return o===as||o===Oc||o===Pc}function $R(o,e,i,r,u,f){const d=new em,h=new QR,g=new Set,p=[],S=new Map,_=r.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(M){return g.add(M),M===0?"uv":`uv${M}`}function C(M,N,it,X,Q,nt){const ht=X.fog,G=Q.geometry,at=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?X.environment:null,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,W=e.get(M.envMap||at,Y),gt=x[M.type];let et=r.precision;M.precision!==null&&(et=r.getMaxPrecision(M.precision),et!==M.precision&&fe("WebGLProgram.getParameters:",M.precision,"not supported, using",et,"instead."));const _t=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,bt=_t!==void 0?_t.length:0;let Vt=0;G.morphAttributes.position!==void 0&&(Vt=1),G.morphAttributes.normal!==void 0&&(Vt=2),G.morphAttributes.color!==void 0&&(Vt=3);let te,w,tt,Mt;if(gt){const kt=ua[gt];te=kt.vertexShader,w=kt.fragmentShader}else{te=M.vertexShader,w=M.fragmentShader;const kt=h.getVertexShaderStage(M),Fe=h.getFragmentShaderStage(M);h.update(M,kt,Fe),tt=kt.id,Mt=Fe.id}const Rt=o.getRenderTarget(),Ct=o.state.buffers.depth.getReversed(),Ht=Q.isInstancedMesh===!0,Nt=Q.isBatchedMesh===!0,St=!!M.map,wt=!!M.matcap,Jt=!!W,ae=Jt&&W.isPMREMTexture===!0,Ye=!!M.aoMap,ye=!!M.lightMap,Me=!!M.bumpMap&&M.wireframe===!1,re=!!M.normalMap,en=!!M.displacementMap,Ze=!!M.emissiveMap,nn=!!M.metalnessMap,pn=!!M.roughnessMap,mn=M.anisotropy>0,Z=M.clearcoat>0,yn=M.diffuseRoughness>0,Ue=M.dispersion>0,Pe=M.retroreflectivity>0,Ft=M.iridescence>0,Ie=M.sheen>0,$t=M.transmission>0,se=mn&&!!M.anisotropyMap,b=Z&&!!M.clearcoatMap,v=Z&&!!M.clearcoatNormalMap,z=Z&&!!M.clearcoatRoughnessMap,ct=yn&&!!M.diffuseRoughnessMap,K=Ft&&!!M.iridescenceMap,dt=Ft&&!!M.iridescenceThicknessMap,yt=Ie&&!!M.sheenColorMap,B=Ie&&!!M.sheenRoughnessMap,ut=!!M.specularMap,At=!!M.specularColorMap,P=!!M.specularIntensityMap,vt=$t&&!!M.transmissionMap,xt=$t&&!!M.thicknessMap,Lt=!!M.gradientMap,Ut=!!M.alphaMap,It=M.alphaTest>0,jt=!!M.alphaHash,ne=!!M.extensions;let Dt=za;M.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(Dt=o.toneMapping);const qt=ae?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,he={shaderID:gt,shaderType:M.type,shaderName:M.name,vertexShader:te,fragmentShader:w,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:Mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:et,batching:Nt,batchingColor:Nt&&Q._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&Q.instanceColor!==null,instancingMorph:Ht&&Q.morphTexture!==null,outputColorSpace:Rt===null?o.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:St,matcap:wt,envMap:Jt,envMapMode:Jt&&W.mapping,envMapPMREM:ae,envMapMaxLod:ae?qt.length-1:null,envMapSize:ae?qt[0].width:null,aoMap:Ye,lightMap:ye,bumpMap:Me,normalMap:re,displacementMap:en,emissiveMap:Ze,normalMapObjectSpace:re&&M.normalMapType===FE,normalMapTangentSpace:re&&M.normalMapType===wv,packedNormalMap:re&&M.normalMapType===wv&&JR(M.normalMap.format),metalnessMap:nn,roughnessMap:pn,anisotropy:mn,anisotropyMap:se,clearcoat:Z,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:yn,diffuseRoughnessMap:ct,dispersion:Ue,retroreflection:Pe,iridescence:Ft,iridescenceMap:K,iridescenceThicknessMap:dt,sheen:Ie,sheenColorMap:yt,sheenRoughnessMap:B,specularMap:ut,specularColorMap:At,specularIntensityMap:P,transmission:$t,transmissionMap:vt,thicknessMap:xt,gradientMap:Lt,opaque:M.transparent===!1&&M.blending===Rl&&M.alphaToCoverage===!1,alphaMap:Ut,alphaTest:It,alphaHash:jt,combine:M.combine,mapUv:St&&T(M.map.channel),aoMapUv:Ye&&T(M.aoMap.channel),lightMapUv:ye&&T(M.lightMap.channel),bumpMapUv:Me&&T(M.bumpMap.channel),normalMapUv:re&&T(M.normalMap.channel),displacementMapUv:en&&T(M.displacementMap.channel),emissiveMapUv:Ze&&T(M.emissiveMap.channel),metalnessMapUv:nn&&T(M.metalnessMap.channel),roughnessMapUv:pn&&T(M.roughnessMap.channel),anisotropyMapUv:se&&T(M.anisotropyMap.channel),clearcoatMapUv:b&&T(M.clearcoatMap.channel),clearcoatNormalMapUv:v&&T(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&T(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&T(M.diffuseRoughnessMap.channel),iridescenceMapUv:K&&T(M.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&T(M.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&T(M.sheenColorMap.channel),sheenRoughnessMapUv:B&&T(M.sheenRoughnessMap.channel),specularMapUv:ut&&T(M.specularMap.channel),specularColorMapUv:At&&T(M.specularColorMap.channel),specularIntensityMapUv:P&&T(M.specularIntensityMap.channel),transmissionMapUv:vt&&T(M.transmissionMap.channel),thicknessMapUv:xt&&T(M.thicknessMap.channel),alphaMapUv:Ut&&T(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(re||mn),vertexNormals:!!G.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!G.attributes.uv&&(St||Ut),fog:!!ht,useFog:M.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||G.attributes.normal===void 0&&re===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Ct,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Vt,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:nt.filter(kt=>kt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&it.length>0,shadowMapType:o.shadowMap.type,toneMapping:Dt,decodeVideoTexture:St&&M.map.isVideoTexture===!0&&Ce.getTransfer(M.map.colorSpace)===qe,decodeVideoTextureEmissive:Ze&&M.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(M.emissiveMap.colorSpace)===qe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ia,flipSided:M.side===oi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ne&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&M.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return he.vertexUv1s=g.has(1),he.vertexUv2s=g.has(2),he.vertexUv3s=g.has(3),g.clear(),he}function U(M){const N=[];if(M.shaderID?N.push(M.shaderID):(N.push(M.customVertexShaderID),N.push(M.customFragmentShaderID)),M.defines!==void 0)for(const it in M.defines)N.push(it),N.push(M.defines[it]);return M.isRawShaderMaterial===!1&&(y(N,M),E(N,M),N.push(o.outputColorSpace)),N.push(M.customProgramCacheKey),N.join()}function y(M,N){M.push(N.precision),M.push(N.outputColorSpace),M.push(N.envMapMode),M.push(N.envMapPMREM),M.push(N.envMapMaxLod),M.push(N.envMapSize),M.push(N.mapUv),M.push(N.alphaMapUv),M.push(N.lightMapUv),M.push(N.aoMapUv),M.push(N.bumpMapUv),M.push(N.normalMapUv),M.push(N.displacementMapUv),M.push(N.emissiveMapUv),M.push(N.metalnessMapUv),M.push(N.roughnessMapUv),M.push(N.anisotropyMapUv),M.push(N.clearcoatMapUv),M.push(N.clearcoatNormalMapUv),M.push(N.clearcoatRoughnessMapUv),M.push(N.diffuseRoughnessMapUv),M.push(N.iridescenceMapUv),M.push(N.iridescenceThicknessMapUv),M.push(N.sheenColorMapUv),M.push(N.sheenRoughnessMapUv),M.push(N.specularMapUv),M.push(N.specularColorMapUv),M.push(N.specularIntensityMapUv),M.push(N.transmissionMapUv),M.push(N.thicknessMapUv),M.push(N.combine),M.push(N.fogExp2),M.push(N.sizeAttenuation),M.push(N.morphTargetsCount),M.push(N.numSunLights),M.push(N.numDirLights),M.push(N.numPointLights),M.push(N.numSpotLights),M.push(N.numSpotLightMaps),M.push(N.numHemiLights),M.push(N.numRectAreaLights),M.push(N.numSunLightShadows),M.push(N.numDirLightShadows),M.push(N.numPointLightShadows),M.push(N.numSpotLightShadows),M.push(N.numSpotLightShadowsWithMaps),M.push(N.numLightProbes),M.push(N.numLightProbeGrids),M.push(N.shadowMapType),M.push(N.toneMapping),M.push(N.numClippingPlanes),M.push(N.numClipIntersection),M.push(N.depthPacking)}function E(M,N){d.disableAll(),N.instancing&&d.enable(0),N.instancingColor&&d.enable(1),N.instancingMorph&&d.enable(2),N.matcap&&d.enable(3),N.envMap&&d.enable(4),N.normalMapObjectSpace&&d.enable(5),N.normalMapTangentSpace&&d.enable(6),N.clearcoat&&d.enable(7),N.iridescence&&d.enable(8),N.alphaTest&&d.enable(9),N.vertexColors&&d.enable(10),N.vertexAlphas&&d.enable(11),N.vertexUv1s&&d.enable(12),N.vertexUv2s&&d.enable(13),N.vertexUv3s&&d.enable(14),N.vertexTangents&&d.enable(15),N.anisotropy&&d.enable(16),N.alphaHash&&d.enable(17),N.batching&&d.enable(18),N.dispersion&&d.enable(19),N.retroreflection&&d.enable(24),N.diffuseRoughness&&d.enable(25),N.batchingColor&&d.enable(20),N.gradientMap&&d.enable(21),N.packedNormalMap&&d.enable(22),N.vertexNormals&&d.enable(23),M.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reversedDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),N.numLightProbeGrids>0&&d.enable(22),N.hasPositionAttribute&&d.enable(23),M.push(d.mask)}function D(M){const N=x[M.type];let it;if(N){const X=ua[N];it=TT.clone(X.uniforms)}else it=M.uniforms;return it}function H(M,N){let it=S.get(N);return it!==void 0?++it.usedTimes:(it=new ZR(o,N,M,u),p.push(it),S.set(N,it)),it}function L(M){if(--M.usedTimes===0){const N=p.indexOf(M);p[N]=p[p.length-1],p.pop(),S.delete(M.cacheKey),M.destroy()}}function O(M){h.remove(M)}function I(){h.dispose()}return{getParameters:C,getProgramCacheKey:U,getUniforms:D,acquireProgram:H,releaseProgram:L,releaseShaderCache:O,programs:p,dispose:I}}function tC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function u(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function eC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function _x(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function vx(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function d(x){let T=0;return x.isInstancedMesh&&(T+=2),x.isSkinnedMesh&&(T+=1),T}function h(x,T,C,U,y,E){let D=o[e];return D===void 0?(D={id:x.id,object:x,geometry:T,material:C,materialVariant:d(x),groupOrder:U,renderOrder:x.renderOrder,z:y,group:E},o[e]=D):(D.id=x.id,D.object=x,D.geometry=T,D.material=C,D.materialVariant=d(x),D.groupOrder=U,D.renderOrder=x.renderOrder,D.z=y,D.group=E),e++,D}function g(x,T,C,U,y,E,D){D.reversedDepth===!0&&(y=-y);const H=h(x,T,C,U,y,E);C.transmission>0?r.push(H):C.transparent===!0?u.push(H):i.push(H)}function p(x,T,C,U,y,E){const D=h(x,T,C,U,y,E);C.transmission>0?r.unshift(D):C.transparent===!0?u.unshift(D):i.unshift(D)}function S(x,T){i.length>1&&i.sort(x||eC),r.length>1&&r.sort(T||_x),u.length>1&&u.sort(T||_x)}function _(){for(let x=e,T=o.length;x<T;x++){const C=o[x];if(C.id===null)break;C.id=null,C.object=null,C.geometry=null,C.material=null,C.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:g,unshift:p,finish:_,sort:S}}function nC(){let o=new WeakMap;function e(r,u){const f=o.get(r);let d;return f===void 0?(d=new vx,o.set(r,[d])):u>=f.length?(d=new vx,f.push(d)):d=f[u],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function iC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new mt,color:new Ge};break;case"SpotLight":i={position:new mt,direction:new mt,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new mt,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":i={direction:new mt,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":i={color:new Ge,position:new mt,halfWidth:new mt,halfHeight:new mt};break}return o[e.id]=i,i}}}function aC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let rC=0;function sC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function oC(o){const e=new iC,i=aC(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new mt);const u=new mt,f=new dn,d=new dn;function h(p){let S=0,_=0,x=0;for(let nt=0;nt<9;nt++)r.probe[nt].set(0,0,0);let T=0,C=0,U=0,y=0,E=0,D=0,H=0,L=0,O=0,I=0,M=0,N=0,it=0,X=0;p.sort(sC);for(let nt=0,ht=p.length;nt<ht;nt++){const G=p[nt],at=G.color,Y=G.intensity,W=G.distance;let gt=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===as?gt=G.shadow.map.texture:gt=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)S+=at.r*Y,_+=at.g*Y,x+=at.b*Y;else if(G.isLightProbe){for(let et=0;et<9;et++)r.probe[et].addScaledVector(G.sh.coefficients[et],Y);X++}else if(G.isSunLight){const et=e.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const _t=G.shadow,bt=i.get(G);bt.shadowIntensity=_t.intensity,bt.shadowBias=_t.bias,bt.shadowNormalBias=_t.normalBias,bt.shadowRadius=_t.radius,bt.shadowMapSize.copy(_t.mapSize).multiply(_t.getFrameExtents()),r.sunShadow[C]=bt,r.sunShadowMap[C]=gt;const Vt=_t.getViewportCount();for(let te=0;te<Vt;te++)r.sunShadowMatrix[U+te]=_t.getMatrix(te),r.sunShadowCascade[U+te]=_t._cascadeData[te];U+=Vt,C++}r.sun[T]=et,T++}else if(G.isDirectionalLight){const et=e.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const _t=G.shadow,bt=i.get(G);bt.shadowIntensity=_t.intensity,bt.shadowBias=_t.bias,bt.shadowNormalBias=_t.normalBias,bt.shadowRadius=_t.radius,bt.shadowMapSize=_t.mapSize,r.directionalShadow[y]=bt,r.directionalShadowMap[y]=gt,r.directionalShadowMatrix[y]=G.shadow.matrix,O++}r.directional[y]=et,y++}else if(G.isSpotLight){const et=e.get(G);et.position.setFromMatrixPosition(G.matrixWorld),et.color.copy(at).multiplyScalar(Y),et.distance=W,et.coneCos=Math.cos(G.angle),et.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),et.decay=G.decay,r.spot[D]=et;const _t=G.shadow;if(G.map&&(r.spotLightMap[N]=G.map,N++,_t.updateMatrices(G),G.castShadow&&it++),r.spotLightMatrix[D]=_t.matrix,G.castShadow){const bt=i.get(G);bt.shadowIntensity=_t.intensity,bt.shadowBias=_t.bias,bt.shadowNormalBias=_t.normalBias,bt.shadowRadius=_t.radius,bt.shadowMapSize=_t.mapSize,r.spotShadow[D]=bt,r.spotShadowMap[D]=gt,M++}D++}else if(G.isRectAreaLight){const et=e.get(G);et.color.copy(at).multiplyScalar(Y),et.halfWidth.set(G.width*.5,0,0),et.halfHeight.set(0,G.height*.5,0),r.rectArea[H]=et,H++}else if(G.isPointLight){const et=e.get(G);if(et.color.copy(G.color).multiplyScalar(G.intensity),et.distance=G.distance,et.decay=G.decay,G.castShadow){const _t=G.shadow,bt=i.get(G);bt.shadowIntensity=_t.intensity,bt.shadowBias=_t.bias,bt.shadowNormalBias=_t.normalBias,bt.shadowRadius=_t.radius,bt.shadowMapSize=_t.mapSize,bt.shadowCameraNear=_t.camera.near,bt.shadowCameraFar=_t.camera.far,r.pointShadow[E]=bt,r.pointShadowMap[E]=gt,r.pointShadowMatrix[E]=G.shadow.matrix,I++}r.point[E]=et,E++}else if(G.isHemisphereLight){const et=e.get(G);et.skyColor.copy(G.color).multiplyScalar(Y),et.groundColor.copy(G.groundColor).multiplyScalar(Y),r.hemi[L]=et,L++}}H>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Xt.LTC_FLOAT_1,r.rectAreaLTC2=Xt.LTC_FLOAT_2):(r.rectAreaLTC1=Xt.LTC_HALF_1,r.rectAreaLTC2=Xt.LTC_HALF_2)),r.ambient[0]=S,r.ambient[1]=_,r.ambient[2]=x;const Q=r.hash;(Q.sunLength!==T||Q.directionalLength!==y||Q.pointLength!==E||Q.spotLength!==D||Q.rectAreaLength!==H||Q.hemiLength!==L||Q.numSunShadows!==C||Q.numDirectionalShadows!==O||Q.numPointShadows!==I||Q.numSpotShadows!==M||Q.numSpotMaps!==N||Q.numLightProbes!==X)&&(r.sun.length=T,r.directional.length=y,r.spot.length=D,r.rectArea.length=H,r.point.length=E,r.hemi.length=L,r.sunShadow.length=C,r.sunShadowMap.length=C,r.sunShadowMatrix.length=U,r.sunShadowCascade.length=U,r.directionalShadow.length=O,r.directionalShadowMap.length=O,r.directionalShadowMatrix.length=O,r.pointShadow.length=I,r.pointShadowMap.length=I,r.pointShadowMatrix.length=I,r.spotShadow.length=M,r.spotShadowMap.length=M,r.spotLightMatrix.length=M+N-it,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=it,r.numLightProbes=X,Q.sunLength=T,Q.directionalLength=y,Q.pointLength=E,Q.spotLength=D,Q.rectAreaLength=H,Q.hemiLength=L,Q.numSunShadows=C,Q.numDirectionalShadows=O,Q.numPointShadows=I,Q.numSpotShadows=M,Q.numSpotMaps=N,Q.numLightProbes=X,r.version=rC++)}function g(p,S){let _=0,x=0,T=0,C=0,U=0,y=0;const E=S.matrixWorldInverse;for(let D=0,H=p.length;D<H;D++){const L=p[D];if(L.isSunLight){const O=r.sun[_];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(E),_++}else if(L.isDirectionalLight){const O=r.directional[x];O.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(u),O.direction.transformDirection(E),x++}else if(L.isSpotLight){const O=r.spot[C];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(E),O.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(u),O.direction.transformDirection(E),C++}else if(L.isRectAreaLight){const O=r.rectArea[U];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(E),d.identity(),f.copy(L.matrixWorld),f.premultiply(E),d.extractRotation(f),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),O.halfWidth.applyMatrix4(d),O.halfHeight.applyMatrix4(d),U++}else if(L.isPointLight){const O=r.point[T];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(E),T++}else if(L.isHemisphereLight){const O=r.hemi[y];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(E),y++}}}return{setup:h,setupView:g,state:r}}function xx(o){const e=new oC(o),i=[],r=[],u=[];function f(_){S.camera=_,i.length=0,r.length=0,u.length=0}function d(_){_.isLightProbeGrid?u.push(_):i.push(_)}function h(_){r.push(_)}function g(){e.setup(i),u.sort((_,x)=>_.priority-x.priority||_.id-x.id)}function p(_){e.setupView(i,_)}const S={lightsArray:i,shadowsArray:r,lightProbeGridArray:u,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:S,setupLights:g,setupLightsView:p,pushLight:d,pushShadow:h}}function lC(o){let e=new WeakMap;function i(u,f=0){const d=e.get(u);let h;return d===void 0?(h=new xx(o),e.set(u,[h])):f>=d.length?(h=new xx(o),d.push(h)):h=d[f],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const uC=`void main() {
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
}`,fC=[new mt(1,0,0),new mt(-1,0,0),new mt(0,1,0),new mt(0,-1,0),new mt(0,0,1),new mt(0,0,-1)],dC=[new mt(0,-1,0),new mt(0,-1,0),new mt(0,0,1),new mt(0,0,-1),new mt(0,-1,0),new mt(0,-1,0)],Sx=new dn,El=new mt,jh=new mt;function hC(o,e,i){let r=new Hc;const u=new Oe,f=new Oe,d=new fn,h=new CT,g=new wT,p={},S=i.maxTextureSize,_={[is]:oi,[oi]:is,[Ia]:Ia},x=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:uC,fragmentShader:cC}),T=x.clone();T.defines.HORIZONTAL_PASS=1;const C=new ls;C.setAttribute("position",new ns(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const U=new Cr(C,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let E=this.type;this.render=function(I,M,N){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;this.type===pE&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rc);const it=o.getRenderTarget(),X=o.getActiveCubeFace(),Q=o.getActiveMipmapLevel(),nt=o.state;nt.setBlending(po),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);const ht=E!==this.type;ht&&M.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(at=>at.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,at=I.length;G<at;G++){const Y=I[G],W=Y.shadow;if(W===void 0){fe("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;u.copy(W.mapSize);const gt=W.getFrameExtents();u.multiply(gt),f.copy(W.mapSize),(u.x>S||u.y>S)&&(u.x>S&&(f.x=Math.floor(S/gt.x),u.x=f.x*gt.x,W.mapSize.x=f.x),u.y>S&&(f.y=Math.floor(S/gt.y),u.y=f.y*gt.y,W.mapSize.y=f.y));const et=o.state.buffers.depth.getReversed();if(W.camera._reversedDepth=et,W.map===null||ht===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Tl){if(Y.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new ha(u.x,u.y,{format:as,type:ma,minFilter:ri,magFilter:ri,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new vo(u.x,u.y,fa),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=Rr,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Hn,W.map.depthTexture.magFilter=Hn}else Y.isPointLight?(W.map=new am(u.x),W.map.depthTexture=new eS(u.x,pa)):(W.map=new ha(u.x,u.y),W.map.depthTexture=new vo(u.x,u.y,pa)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=Rr,this.type===Rc?(W.map.depthTexture.compareFunction=et?Wx:Xx,W.map.depthTexture.minFilter=ri,W.map.depthTexture.magFilter=ri):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Hn,W.map.depthTexture.magFilter=Hn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==u.x||W.map.height!==u.y)&&W.map.setSize(u.x,u.y);const _t=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,N);const bt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:N.layers;for(let Vt=0;Vt<_t;Vt++){const te=W.getCamera(Vt);if(Y.isPointLight){const w=W.camera,tt=W.matrix,Mt=Y.distance||w.far;Mt!==w.far&&(w.far=Mt,w.updateProjectionMatrix()),El.setFromMatrixPosition(Y.matrixWorld),w.position.copy(El),jh.copy(w.position),jh.add(fC[Vt]),w.up.copy(dC[Vt]),w.lookAt(jh),w.updateMatrixWorld(),tt.makeTranslation(-El.x,-El.y,-El.z),Sx.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Sx,w.coordinateSystem,w.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)o.setRenderTarget(W.map,Vt),o.clear();else{Vt===0&&(o.setRenderTarget(W.map),o.clear());const w=W.getViewport(Vt);d.set(f.x*w.x,f.y*w.y,f.x*w.z,f.y*w.w),nt.viewport(d)}r=W.getFrustum(Vt),L(M,N,te,Y,bt,this.type)}W.isPointLightShadow!==!0&&this.type===Tl&&D(W,N),W.needsUpdate=!1}E=this.type,y.needsUpdate=!1,o.setRenderTarget(it,X,Q)};function D(I,M){const N=e.update(U);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,T.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,T.needsUpdate=!0),I.mapPass===null?I.mapPass=new ha(u.x,u.y,{format:as,type:ma}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),x.uniforms.shadow_pass.value=I.map.depthTexture,x.uniforms.resolution.value.set(I.map.width,I.map.height),x.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(M,null,N,x,U,null),T.uniforms.shadow_pass.value=I.mapPass.texture,T.uniforms.resolution.value.set(I.map.width,I.map.height),T.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(M,null,N,T,U,null)}function H(I,M,N,it){let X=null;const Q=N.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Q!==void 0)X=Q;else if(X=N.isPointLight===!0?g:h,o.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const nt=X.uuid,ht=M.uuid;let G=p[nt];G===void 0&&(G={},p[nt]=G);let at=G[ht];at===void 0&&(at=X.clone(),G[ht]=at,M.addEventListener("dispose",O)),X=at}if(X.visible=M.visible,X.wireframe=M.wireframe,it===Tl?X.side=M.shadowSide!==null?M.shadowSide:M.side:X.side=M.shadowSide!==null?M.shadowSide:_[M.side],X.alphaMap=M.alphaMap,X.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,X.map=M.map,X.clipShadows=M.clipShadows,X.clippingPlanes=M.clippingPlanes,X.clipIntersection=M.clipIntersection,X.displacementMap=M.displacementMap,X.displacementScale=M.displacementScale,X.displacementBias=M.displacementBias,X.wireframeLinewidth=M.wireframeLinewidth,X.linewidth=M.linewidth,N.isPointLight===!0&&X.isMeshDistanceMaterial===!0){const nt=o.properties.get(X);nt.light=N}return X}function L(I,M,N,it,X,Q){if(I.visible===!1)return;if(I.layers.test(X)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&Q===Tl)&&(!I.frustumCulled||I.intersectsFrustum(r))){I.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,I.matrixWorld);const G=e.update(I),at=I.material;if(Array.isArray(at)){const Y=G.groups;for(let W=0,gt=Y.length;W<gt;W++){const et=Y[W],_t=at[et.materialIndex];if(_t&&_t.visible){const bt=H(I,_t,it,Q);I.onBeforeShadow(o,I,M,N,G,bt,et),o.renderBufferDirect(N,null,G,bt,I,et),I.onAfterShadow(o,I,M,N,G,bt,et)}}}else if(at.visible){const Y=H(I,at,it,Q);I.onBeforeShadow(o,I,M,N,G,Y,null),o.renderBufferDirect(N,null,G,Y,I,null),I.onAfterShadow(o,I,M,N,G,Y,null)}}const ht=I.children;for(let G=0,at=ht.length;G<at;G++)L(ht[G],M,N,it,X,Q)}function O(I){I.target.removeEventListener("dispose",O);for(const N in p){const it=p[N],X=I.target.uuid;X in it&&(it[X].dispose(),delete it[X])}}}function pC(o,e){function i(){let P=!1;const vt=new fn;let xt=null;const Lt=new fn(0,0,0,0);return{setMask:function(Ut){xt!==Ut&&!P&&(o.colorMask(Ut,Ut,Ut,Ut),xt=Ut)},setLocked:function(Ut){P=Ut},setClear:function(Ut,It,jt,ne,Dt){Dt===!0&&(Ut*=ne,It*=ne,jt*=ne),vt.set(Ut,It,jt,ne),Lt.equals(vt)===!1&&(o.clearColor(Ut,It,jt,ne),Lt.copy(vt))},reset:function(){P=!1,xt=null,Lt.set(-1,0,0,0)}}}function r(){let P=!1,vt=!1,xt=null,Lt=null,Ut=null;return{setReversed:function(It){if(vt!==It){const jt=e.get("EXT_clip_control");It?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),vt=It;const ne=Ut;Ut=null,this.setClear(ne)}},getReversed:function(){return vt},setTest:function(It){It?Ct(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(It){xt!==It&&!P&&(o.depthMask(It),xt=It)},setFunc:function(It){if(vt&&(It=ZE[It]),Lt!==It){switch(It){case $h:o.depthFunc(o.NEVER);break;case tp:o.depthFunc(o.ALWAYS);break;case ep:o.depthFunc(o.LESS);break;case Cl:o.depthFunc(o.LEQUAL);break;case np:o.depthFunc(o.EQUAL);break;case ip:o.depthFunc(o.GEQUAL);break;case ap:o.depthFunc(o.GREATER);break;case rp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Lt=It}},setLocked:function(It){P=It},setClear:function(It){Ut!==It&&(Ut=It,vt&&(It=1-It),o.clearDepth(It))},reset:function(){P=!1,xt=null,Lt=null,Ut=null,vt=!1}}}function u(){let P=!1,vt=null,xt=null,Lt=null,Ut=null,It=null,jt=null,ne=null,Dt=null;return{setTest:function(qt){P||(qt?Ct(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(qt){vt!==qt&&!P&&(o.stencilMask(qt),vt=qt)},setFunc:function(qt,he,kt){(xt!==qt||Lt!==he||Ut!==kt)&&(o.stencilFunc(qt,he,kt),xt=qt,Lt=he,Ut=kt)},setOp:function(qt,he,kt){(It!==qt||jt!==he||ne!==kt)&&(o.stencilOp(qt,he,kt),It=qt,jt=he,ne=kt)},setLocked:function(qt){P=qt},setClear:function(qt){Dt!==qt&&(o.clearStencil(qt),Dt=qt)},reset:function(){P=!1,vt=null,xt=null,Lt=null,Ut=null,It=null,jt=null,ne=null,Dt=null}}}const f=new i,d=new r,h=new u;let g={};const p=new WeakMap;let S={},_={},x={},T=new WeakMap,C=[],U=null,y=!1,E=null,D=null,H=null,L=null,O=null,I=null,M=null,N=new Ge(0,0,0),it=0,X=!1,Q=null,nt=null,ht=null,G=null,at=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,gt=0;const et=o.getParameter(o.VERSION);et.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(et)[1]),W=gt>=1):et.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),W=gt>=2);let _t=null,bt={};const Vt=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),w=new fn().fromArray(Vt),tt=new fn().fromArray(te);function Mt(P,vt,xt,Lt){const Ut=new Uint8Array(4),It=o.createTexture();o.bindTexture(P,It),o.texParameteri(P,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(P,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<xt;jt++)P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY?o.texImage3D(vt,0,o.RGBA,1,1,Lt,0,o.RGBA,o.UNSIGNED_BYTE,Ut):o.texImage2D(vt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ut);return It}const Rt={};Rt[o.TEXTURE_2D]=Mt(o.TEXTURE_2D,o.TEXTURE_2D,1),Rt[o.TEXTURE_CUBE_MAP]=Mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[o.TEXTURE_2D_ARRAY]=Mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Rt[o.TEXTURE_3D]=Mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Ct(o.DEPTH_TEST),d.setFunc(Cl),Me(!1),re(bv),Ct(o.CULL_FACE),Ye(po);function Ct(P){S[P]!==!0&&(o.enable(P),S[P]=!0)}function Ht(P){S[P]!==!1&&(o.disable(P),S[P]=!1)}function Nt(P,vt){return x[P]!==vt?(o.bindFramebuffer(P,vt),x[P]=vt,P===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=vt),P===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=vt),!0):!1}function St(P,vt){let xt=C,Lt=!1;if(P){xt=T.get(vt),xt===void 0&&(xt=[],T.set(vt,xt));const Ut=P.textures;if(xt.length!==Ut.length||xt[0]!==o.COLOR_ATTACHMENT0){for(let It=0,jt=Ut.length;It<jt;It++)xt[It]=o.COLOR_ATTACHMENT0+It;xt.length=Ut.length,Lt=!0}}else xt[0]!==o.BACK&&(xt[0]=o.BACK,Lt=!0);Lt&&o.drawBuffers(xt)}function wt(P){return U!==P?(o.useProgram(P),U=P,!0):!1}const Jt={[ho]:o.FUNC_ADD,[gE]:o.FUNC_SUBTRACT,[_E]:o.FUNC_REVERSE_SUBTRACT};Jt[vE]=o.MIN,Jt[xE]=o.MAX;const ae={[SE]:o.ZERO,[yE]:o.ONE,[ME]:o.SRC_COLOR,[Ax]:o.SRC_ALPHA,[CE]:o.SRC_ALPHA_SATURATE,[AE]:o.DST_COLOR,[TE]:o.DST_ALPHA,[EE]:o.ONE_MINUS_SRC_COLOR,[Rx]:o.ONE_MINUS_SRC_ALPHA,[RE]:o.ONE_MINUS_DST_COLOR,[bE]:o.ONE_MINUS_DST_ALPHA,[wE]:o.CONSTANT_COLOR,[NE]:o.ONE_MINUS_CONSTANT_COLOR,[DE]:o.CONSTANT_ALPHA,[UE]:o.ONE_MINUS_CONSTANT_ALPHA};function Ye(P,vt,xt,Lt,Ut,It,jt,ne,Dt,qt){if(P===po){y===!0&&(Ht(o.BLEND),y=!1);return}if(y===!1&&(Ct(o.BLEND),y=!0),P!==mE){if(P!==E||qt!==X){if((D!==ho||O!==ho)&&(o.blendEquation(o.FUNC_ADD),D=ho,O=ho),qt)switch(P){case Rl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Av:o.blendFunc(o.ONE,o.ONE);break;case Rv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Cv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Le("WebGLState: Invalid blending: ",P);break}else switch(P){case Rl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Av:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Rv:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cv:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",P);break}H=null,L=null,I=null,M=null,N.set(0,0,0),it=0,E=P,X=qt}return}Ut=Ut||vt,It=It||xt,jt=jt||Lt,(vt!==D||Ut!==O)&&(o.blendEquationSeparate(Jt[vt],Jt[Ut]),D=vt,O=Ut),(xt!==H||Lt!==L||It!==I||jt!==M)&&(o.blendFuncSeparate(ae[xt],ae[Lt],ae[It],ae[jt]),H=xt,L=Lt,I=It,M=jt),(ne.equals(N)===!1||Dt!==it)&&(o.blendColor(ne.r,ne.g,ne.b,Dt),N.copy(ne),it=Dt),E=P,X=!1}function ye(P,vt){P.side===Ia?Ht(o.CULL_FACE):Ct(o.CULL_FACE);let xt=P.side===oi;vt&&(xt=!xt),Me(xt),P.blending===Rl&&P.transparent===!1?Ye(po):Ye(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),d.setFunc(P.depthFunc),d.setTest(P.depthTest),d.setMask(P.depthWrite),f.setMask(P.colorWrite);const Lt=P.stencilWrite;h.setTest(Lt),Lt&&(h.setMask(P.stencilWriteMask),h.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),h.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ze(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ct(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function Me(P){Q!==P&&(P?o.frontFace(o.CW):o.frontFace(o.CCW),Q=P)}function re(P){P!==dE?(Ct(o.CULL_FACE),P!==nt&&(P===bv?o.cullFace(o.BACK):P===hE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),nt=P}function en(P){P!==ht&&(W&&o.lineWidth(P),ht=P)}function Ze(P,vt,xt){P?(Ct(o.POLYGON_OFFSET_FILL),(G!==vt||at!==xt)&&(G=vt,at=xt,d.getReversed()&&(vt=-vt,xt=-xt),o.polygonOffset(vt,xt))):Ht(o.POLYGON_OFFSET_FILL)}function nn(P){P?Ct(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function pn(P){P===void 0&&(P=o.TEXTURE0+Y-1),_t!==P&&(o.activeTexture(P),_t=P)}function mn(P,vt,xt){xt===void 0&&(_t===null?xt=o.TEXTURE0+Y-1:xt=_t);let Lt=bt[xt];Lt===void 0&&(Lt={type:void 0,texture:void 0},bt[xt]=Lt),(Lt.type!==P||Lt.texture!==vt)&&(_t!==xt&&(o.activeTexture(xt),_t=xt),o.bindTexture(P,vt||Rt[P]),Lt.type=P,Lt.texture=vt)}function Z(){const P=bt[_t];P!==void 0&&P.type!==void 0&&(o.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function yn(){try{o.compressedTexImage2D(...arguments)}catch(P){Le("WebGLState:",P)}}function Ue(){try{o.compressedTexImage3D(...arguments)}catch(P){Le("WebGLState:",P)}}function Pe(){try{o.texSubImage2D(...arguments)}catch(P){Le("WebGLState:",P)}}function Ft(){try{o.texSubImage3D(...arguments)}catch(P){Le("WebGLState:",P)}}function Ie(){try{o.compressedTexSubImage2D(...arguments)}catch(P){Le("WebGLState:",P)}}function $t(){try{o.compressedTexSubImage3D(...arguments)}catch(P){Le("WebGLState:",P)}}function se(){try{o.texStorage2D(...arguments)}catch(P){Le("WebGLState:",P)}}function b(){try{o.texStorage3D(...arguments)}catch(P){Le("WebGLState:",P)}}function v(){try{o.texImage2D(...arguments)}catch(P){Le("WebGLState:",P)}}function z(){try{o.texImage3D(...arguments)}catch(P){Le("WebGLState:",P)}}function ct(P){return _[P]!==void 0?_[P]:o.getParameter(P)}function K(P,vt){_[P]!==vt&&(o.pixelStorei(P,vt),_[P]=vt)}function dt(P){w.equals(P)===!1&&(o.scissor(P.x,P.y,P.z,P.w),w.copy(P))}function yt(P){tt.equals(P)===!1&&(o.viewport(P.x,P.y,P.z,P.w),tt.copy(P))}function B(P,vt){let xt=p.get(vt);xt===void 0&&(xt=new WeakMap,p.set(vt,xt));let Lt=xt.get(P);Lt===void 0&&(Lt=o.getUniformBlockIndex(vt,P.name),o.uniformBlockBinding(vt,Lt,Lt),xt.set(P,Lt))}function ut(P,vt,xt){const Ut=p.get(vt).get(P);g[Ut]!==xt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ut,xt),g[Ut]=xt)}function At(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},_={},_t=null,bt={},x={},g={},T=new WeakMap,C=[],U=null,y=!1,E=null,D=null,H=null,L=null,O=null,I=null,M=null,N=new Ge(0,0,0),it=0,X=!1,Q=null,nt=null,ht=null,G=null,at=null,w.set(0,0,o.canvas.width,o.canvas.height),tt.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:Ct,disable:Ht,bindFramebuffer:Nt,drawBuffers:St,useProgram:wt,setBlending:Ye,setMaterial:ye,setFlipSided:Me,setCullFace:re,setLineWidth:en,setPolygonOffset:Ze,setScissorTest:nn,activeTexture:pn,bindTexture:mn,unbindTexture:Z,compressedTexImage2D:yn,compressedTexImage3D:Ue,texImage2D:v,texImage3D:z,pixelStorei:K,getParameter:ct,updateUBOMapping:B,uniformBlockBinding:ut,texStorage2D:se,texStorage3D:b,texSubImage2D:Pe,texSubImage3D:Ft,compressedTexSubImage2D:Ie,compressedTexSubImage3D:$t,scissor:dt,viewport:yt,reset:At}}function mC(o,e,i,r,u,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Oe,S=new WeakMap,_=new Set;let x;const T=new WeakMap,C=new Set,U=new FinalizationRegistry(b=>C.delete(b));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(b,v){return y?new OffscreenCanvas(b,v):Bc("canvas")}function D(b,v,z){let ct=1;const K=se(b);if((K.width>z||K.height>z)&&(ct=z/Math.max(K.width,K.height)),ct<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const dt=Math.floor(ct*K.width),yt=Math.floor(ct*K.height);x===void 0&&(x=E(dt,yt));const B=v?E(dt,yt):x;return B.width=dt,B.height=yt,B.getContext("2d").drawImage(b,0,0,dt,yt),fe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+dt+"x"+yt+")."),B}else return"data"in b&&fe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function H(b){return b.generateMipmaps}function L(b){o.generateMipmap(b)}function O(b){return b.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?o.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function I(b,v,z,ct,K,dt=!1){if(b!==null){if(o[b]!==void 0)return o[b];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let yt;ct&&(yt=e.get("EXT_texture_norm16"),yt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=v;if(v===o.RED&&(z===o.FLOAT&&(B=o.R32F),z===o.HALF_FLOAT&&(B=o.R16F),z===o.UNSIGNED_BYTE&&(B=o.R8),z===o.UNSIGNED_SHORT&&yt&&(B=yt.R16_EXT),z===o.SHORT&&yt&&(B=yt.R16_SNORM_EXT)),v===o.RED_INTEGER&&(z===o.UNSIGNED_BYTE&&(B=o.R8UI),z===o.UNSIGNED_SHORT&&(B=o.R16UI),z===o.UNSIGNED_INT&&(B=o.R32UI),z===o.BYTE&&(B=o.R8I),z===o.SHORT&&(B=o.R16I),z===o.INT&&(B=o.R32I)),v===o.RG&&(z===o.FLOAT&&(B=o.RG32F),z===o.HALF_FLOAT&&(B=o.RG16F),z===o.UNSIGNED_BYTE&&(B=o.RG8),z===o.UNSIGNED_SHORT&&yt&&(B=yt.RG16_EXT),z===o.SHORT&&yt&&(B=yt.RG16_SNORM_EXT)),v===o.RG_INTEGER&&(z===o.UNSIGNED_BYTE&&(B=o.RG8UI),z===o.UNSIGNED_SHORT&&(B=o.RG16UI),z===o.UNSIGNED_INT&&(B=o.RG32UI),z===o.BYTE&&(B=o.RG8I),z===o.SHORT&&(B=o.RG16I),z===o.INT&&(B=o.RG32I)),v===o.RGB_INTEGER&&(z===o.UNSIGNED_BYTE&&(B=o.RGB8UI),z===o.UNSIGNED_SHORT&&(B=o.RGB16UI),z===o.UNSIGNED_INT&&(B=o.RGB32UI),z===o.BYTE&&(B=o.RGB8I),z===o.SHORT&&(B=o.RGB16I),z===o.INT&&(B=o.RGB32I)),v===o.RGBA_INTEGER&&(z===o.UNSIGNED_BYTE&&(B=o.RGBA8UI),z===o.UNSIGNED_SHORT&&(B=o.RGBA16UI),z===o.UNSIGNED_INT&&(B=o.RGBA32UI),z===o.BYTE&&(B=o.RGBA8I),z===o.SHORT&&(B=o.RGBA16I),z===o.INT&&(B=o.RGBA32I)),v===o.RGB&&(z===o.UNSIGNED_SHORT&&yt&&(B=yt.RGB16_EXT),z===o.SHORT&&yt&&(B=yt.RGB16_SNORM_EXT),z===o.UNSIGNED_INT_5_9_9_9_REV&&(B=o.RGB9_E5),z===o.UNSIGNED_INT_10F_11F_11F_REV&&(B=o.R11F_G11F_B10F)),v===o.RGBA){const ut=dt?Fc:Ce.getTransfer(K);z===o.FLOAT&&(B=o.RGBA32F),z===o.HALF_FLOAT&&(B=o.RGBA16F),z===o.UNSIGNED_BYTE&&(B=ut===qe?o.SRGB8_ALPHA8:o.RGBA8),z===o.UNSIGNED_SHORT&&yt&&(B=yt.RGBA16_EXT),z===o.SHORT&&yt&&(B=yt.RGBA16_SNORM_EXT),z===o.UNSIGNED_SHORT_4_4_4_4&&(B=o.RGBA4),z===o.UNSIGNED_SHORT_5_5_5_1&&(B=o.RGB5_A1)}return(B===o.R16F||B===o.R32F||B===o.RG16F||B===o.RG32F||B===o.RGBA16F||B===o.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function M(b,v){let z;return b?v===null||v===pa||v===_o?z=o.DEPTH24_STENCIL8:v===fa?z=o.DEPTH32F_STENCIL8:v===Nl&&(z=o.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===pa||v===_o?z=o.DEPTH_COMPONENT24:v===fa?z=o.DEPTH_COMPONENT32F:v===Nl&&(z=o.DEPTH_COMPONENT16),z}function N(b,v){return H(b)===!0||b.isFramebufferTexture&&b.minFilter!==Hn&&b.minFilter!==ri?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function it(b){const v=new WeakRef(b);r.get(b).__ref=v,C.add(v),U.register(b,v,v)}function X(b){const v=r.get(b).__ref;v!==void 0&&(C.delete(v),U.unregister(v))}function Q(b){ht(b.target)}function nt(b){G(b.target)}function ht(b){b.removeEventListener("dispose",Q),X(b),Y(b),b.isVideoTexture&&S.delete(b),b.isHTMLTexture&&_.delete(b)}function G(b){b.removeEventListener("dispose",nt),X(b),gt(b)}function at(){for(const b of C){const v=b.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):ht(v))}C.clear(),_.clear()}function Y(b){const v=r.get(b);if(v.__webglInit===void 0)return;const z=b.source,ct=T.get(z);if(ct){const K=ct[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&W(b),Object.keys(ct).length===0&&T.delete(z)}r.remove(b)}function W(b){const v=r.get(b);o.deleteTexture(v.__webglTexture);const z=b.source,ct=T.get(z);delete ct[v.__cacheKey],d.memory.textures--}function gt(b){const v=r.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();const z=b.depthTexture;if(z&&z.renderTarget===b&&ht(z),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let dt=0;dt<v.__webglFramebuffer[K].length;dt++)o.deleteFramebuffer(v.__webglFramebuffer[K][dt]);else o.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&o.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)o.deleteFramebuffer(v.__webglFramebuffer[K]);else o.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&o.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&o.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&o.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&o.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const ct=b.textures;for(let K=0,dt=ct.length;K<dt;K++){const yt=r.get(ct[K]);yt.__webglTexture&&(o.deleteTexture(yt.__webglTexture),d.memory.textures--),r.remove(ct[K])}r.remove(b)}let et=0;function _t(){et=0}function bt(){return et}function Vt(b){et=b}function te(){const b=et;return b>=u.maxTextures&&fe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+u.maxTextures),et+=1,b}function w(b){const v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function tt(b,v){const z=r.get(b);if(b.isVideoTexture&&Ie(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&z.__version!==b.version){const ct=b.image;if(ct===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(z,b,v);return}}else b.isExternalTexture&&(z.__webglTexture=b.sourceTexture?b.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,z.__webglTexture,o.TEXTURE0+v)}function Mt(b,v){const z=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){ye(z,b,v);return}else b.isExternalTexture&&(z.__webglTexture=b.sourceTexture?b.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,z.__webglTexture,o.TEXTURE0+v)}function Rt(b,v){const z=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){ye(z,b,v);return}i.bindTexture(o.TEXTURE_3D,z.__webglTexture,o.TEXTURE0+v)}function Ct(b,v){const z=r.get(b);if(b.version>0&&z.__version!==b.version){Me(z,b,v);return}i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+v)}const Ht={[sp]:o.REPEAT,[Fa]:o.CLAMP_TO_EDGE,[op]:o.MIRRORED_REPEAT},Nt={[Hn]:o.NEAREST,[PE]:o.NEAREST_MIPMAP_NEAREST,[nc]:o.NEAREST_MIPMAP_LINEAR,[ri]:o.LINEAR,[Ah]:o.LINEAR_MIPMAP_NEAREST,[br]:o.LINEAR_MIPMAP_LINEAR},St={[BE]:o.NEVER,[qx]:o.ALWAYS,[HE]:o.LESS,[Xx]:o.LEQUAL,[GE]:o.EQUAL,[Wx]:o.GEQUAL,[VE]:o.GREATER,[kE]:o.NOTEQUAL};function wt(b,v){if(v.type===fa&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===ri||v.magFilter===Ah||v.magFilter===nc||v.magFilter===br||v.minFilter===ri||v.minFilter===Ah||v.minFilter===nc||v.minFilter===br)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(b,o.TEXTURE_WRAP_S,Ht[v.wrapS]),o.texParameteri(b,o.TEXTURE_WRAP_T,Ht[v.wrapT]),(b===o.TEXTURE_3D||b===o.TEXTURE_2D_ARRAY)&&o.texParameteri(b,o.TEXTURE_WRAP_R,Ht[v.wrapR]),o.texParameteri(b,o.TEXTURE_MAG_FILTER,Nt[v.magFilter]),o.texParameteri(b,o.TEXTURE_MIN_FILTER,Nt[v.minFilter]),v.compareFunction&&(o.texParameteri(b,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(b,o.TEXTURE_COMPARE_FUNC,St[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Hn||v.minFilter!==nc&&v.minFilter!==br||v.type===fa&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||r.get(v).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");o.texParameterf(b,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,u.getMaxAnisotropy())),r.get(v).__currentAnisotropy=v.anisotropy}}}function Jt(b,v){let z=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",Q),it(v));const ct=v.source;let K=T.get(ct);K===void 0&&(K={},T.set(ct,K));const dt=w(v);if(dt!==b.__cacheKey){K[dt]===void 0&&(K[dt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,z=!0),K[dt].usedTimes++;const yt=K[b.__cacheKey];yt!==void 0&&(K[b.__cacheKey].usedTimes--,yt.usedTimes===0&&W(v)),b.__cacheKey=dt,b.__webglTexture=K[dt].texture}return z}function ae(b,v,z){return Math.floor(Math.floor(b/z)/v)}function Ye(b,v,z,ct){const dt=b.updateRanges;if(dt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,v.width,v.height,z,ct,v.data);else{dt.sort((P,vt)=>P.start-vt.start);let yt=0;for(let P=1;P<dt.length;P++){const vt=dt[yt],xt=dt[P],Lt=vt.start+vt.count,Ut=ae(xt.start,v.width,4),It=ae(vt.start,v.width,4);xt.start<=Lt+1&&Ut===It&&ae(xt.start+xt.count-1,v.width,4)===Ut?vt.count=Math.max(vt.count,xt.start+xt.count-vt.start):(++yt,dt[yt]=xt)}dt.length=yt+1;const B=i.getParameter(o.UNPACK_ROW_LENGTH),ut=i.getParameter(o.UNPACK_SKIP_PIXELS),At=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,v.width);for(let P=0,vt=dt.length;P<vt;P++){const xt=dt[P],Lt=Math.floor(xt.start/4),Ut=Math.ceil(xt.count/4),It=Lt%v.width,jt=Math.floor(Lt/v.width),ne=Ut,Dt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,It),i.pixelStorei(o.UNPACK_SKIP_ROWS,jt),i.texSubImage2D(o.TEXTURE_2D,0,It,jt,ne,Dt,z,ct,v.data)}b.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,B),i.pixelStorei(o.UNPACK_SKIP_PIXELS,ut),i.pixelStorei(o.UNPACK_SKIP_ROWS,At)}}function ye(b,v,z){let ct=o.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ct=o.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ct=o.TEXTURE_3D);const K=Jt(b,v),dt=v.source;i.bindTexture(ct,b.__webglTexture,o.TEXTURE0+z);const yt=r.get(dt);if(dt.version!==yt.__version||K===!0){if(i.activeTexture(o.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const Dt=Ce.getPrimaries(Ce.workingColorSpace),qt=v.colorSpace===Tr?null:Ce.getPrimaries(v.colorSpace),he=v.colorSpace===Tr||Dt===qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}i.pixelStorei(o.UNPACK_ALIGNMENT,v.unpackAlignment);let ut=D(v.image,!1,u.maxTextureSize);ut=$t(v,ut);const At=f.convert(v.format,v.colorSpace),P=f.convert(v.type);let vt=I(v.internalFormat,At,P,v.normalized,v.colorSpace,v.isVideoTexture);wt(ct,v);let xt;const Lt=v.mipmaps,Ut=v.isVideoTexture!==!0,It=yt.__version===void 0||K===!0,jt=dt.dataReady,ne=N(v,ut);if(v.isDepthTexture)vt=M(v.format===Ar,v.type),It&&(Ut?i.texStorage2D(o.TEXTURE_2D,1,vt,ut.width,ut.height):i.texImage2D(o.TEXTURE_2D,0,vt,ut.width,ut.height,0,At,P,null));else if(v.isDataTexture)if(Lt.length>0){Ut&&It&&i.texStorage2D(o.TEXTURE_2D,ne,vt,Lt[0].width,Lt[0].height);for(let Dt=0,qt=Lt.length;Dt<qt;Dt++)xt=Lt[Dt],Ut?jt&&i.texSubImage2D(o.TEXTURE_2D,Dt,0,0,xt.width,xt.height,At,P,xt.data):i.texImage2D(o.TEXTURE_2D,Dt,vt,xt.width,xt.height,0,At,P,xt.data);v.generateMipmaps=!1}else Ut?(It&&i.texStorage2D(o.TEXTURE_2D,ne,vt,ut.width,ut.height),jt&&Ye(v,ut,At,P)):i.texImage2D(o.TEXTURE_2D,0,vt,ut.width,ut.height,0,At,P,ut.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ut&&It&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ne,vt,Lt[0].width,Lt[0].height,ut.depth);for(let Dt=0,qt=Lt.length;Dt<qt;Dt++)if(xt=Lt[Dt],v.format!==da)if(At!==null)if(Ut){if(jt)if(v.layerUpdates.size>0){const he=$v(xt.width,xt.height,v.format,v.type);for(const kt of v.layerUpdates){const Fe=xt.data.subarray(kt*he/xt.data.BYTES_PER_ELEMENT,(kt+1)*he/xt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Dt,0,0,kt,xt.width,xt.height,1,At,Fe)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Dt,0,0,0,xt.width,xt.height,ut.depth,At,xt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Dt,vt,xt.width,xt.height,ut.depth,0,xt.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?jt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Dt,0,0,0,xt.width,xt.height,ut.depth,At,P,xt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Dt,vt,xt.width,xt.height,ut.depth,0,At,P,xt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ut&&It&&i.texStorage2D(o.TEXTURE_2D,ne,vt,Lt[0].width,Lt[0].height);for(let Dt=0,qt=Lt.length;Dt<qt;Dt++)xt=Lt[Dt],v.format!==da?At!==null?Ut?jt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Dt,0,0,xt.width,xt.height,At,xt.data):i.compressedTexImage2D(o.TEXTURE_2D,Dt,vt,xt.width,xt.height,0,xt.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?jt&&i.texSubImage2D(o.TEXTURE_2D,Dt,0,0,xt.width,xt.height,At,P,xt.data):i.texImage2D(o.TEXTURE_2D,Dt,vt,xt.width,xt.height,0,At,P,xt.data)}else if(v.isDataArrayTexture)if(Ut){if(It&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ne,vt,ut.width,ut.height,ut.depth),jt)if(v.layerUpdates.size>0){const Dt=$v(ut.width,ut.height,v.format,v.type);for(const qt of v.layerUpdates){const he=ut.data.subarray(qt*Dt/ut.data.BYTES_PER_ELEMENT,(qt+1)*Dt/ut.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,qt,ut.width,ut.height,1,At,P,he)}v.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,At,P,ut.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,vt,ut.width,ut.height,ut.depth,0,At,P,ut.data);else if(v.isData3DTexture)Ut?(It&&i.texStorage3D(o.TEXTURE_3D,ne,vt,ut.width,ut.height,ut.depth),jt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,At,P,ut.data)):i.texImage3D(o.TEXTURE_3D,0,vt,ut.width,ut.height,ut.depth,0,At,P,ut.data);else if(v.isFramebufferTexture){if(It)if(Ut)i.texStorage2D(o.TEXTURE_2D,ne,vt,ut.width,ut.height);else{let Dt=ut.width,qt=ut.height;for(let he=0;he<ne;he++)i.texImage2D(o.TEXTURE_2D,he,vt,Dt,qt,0,At,P,null),Dt>>=1,qt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in o){const Dt=o.canvas;if(Dt.hasAttribute("layoutsubtree")||Dt.setAttribute("layoutsubtree","true"),ut.parentNode!==Dt){Dt.appendChild(ut),_.add(v),Dt.onpaint=qt=>{const he=qt.changedElements;for(const kt of _)he.includes(kt.image)&&(kt.needsUpdate=!0)},Dt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,ut);else{const he=o.RGBA,kt=o.RGBA,Fe=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,he,kt,Fe,ut)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Ut&&It){const Dt=se(Lt[0]);i.texStorage2D(o.TEXTURE_2D,ne,vt,Dt.width,Dt.height)}for(let Dt=0,qt=Lt.length;Dt<qt;Dt++)xt=Lt[Dt],Ut?jt&&i.texSubImage2D(o.TEXTURE_2D,Dt,0,0,At,P,xt):i.texImage2D(o.TEXTURE_2D,Dt,vt,At,P,xt);v.generateMipmaps=!1}else if(Ut){if(It){const Dt=se(ut);i.texStorage2D(o.TEXTURE_2D,ne,vt,Dt.width,Dt.height)}jt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At,P,ut)}else i.texImage2D(o.TEXTURE_2D,0,vt,At,P,ut);H(v)&&v.mipmapsAutoUpdate===!0&&L(ct),yt.__version=dt.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Me(b,v,z){if(v.image.length!==6)return;const ct=Jt(b,v),K=v.source;i.bindTexture(o.TEXTURE_CUBE_MAP,b.__webglTexture,o.TEXTURE0+z);const dt=r.get(K);if(K.version!==dt.__version||ct===!0){i.activeTexture(o.TEXTURE0+z);const yt=Ce.getPrimaries(Ce.workingColorSpace),B=v.colorSpace===Tr?null:Ce.getPrimaries(v.colorSpace),ut=v.colorSpace===Tr||yt===B?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const At=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,vt=[];for(let kt=0;kt<6;kt++)!At&&!P?vt[kt]=D(v.image[kt],!0,u.maxCubemapSize):vt[kt]=P?v.image[kt].image:v.image[kt],vt[kt]=$t(v,vt[kt]);const xt=vt[0],Lt=f.convert(v.format,v.colorSpace),Ut=f.convert(v.type);let It=I(v.internalFormat,Lt,Ut,v.normalized,v.colorSpace);const jt=v.isVideoTexture!==!0,ne=dt.__version===void 0||ct===!0,Dt=K.dataReady;let qt=N(v,xt);wt(o.TEXTURE_CUBE_MAP,v);let he;if(v.isDepthTexture){if(It=M(v.format===Ar,v.type),ne)if(jt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,It,xt.width,xt.height);else for(let kt=0;kt<6;kt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,It,xt.width,xt.height,0,Lt,Ut,null)}else if(At){jt&&ne&&i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,It,xt.width,xt.height);for(let kt=0;kt<6;kt++){he=vt[kt].mipmaps;for(let Fe=0;Fe<he.length;Fe++){const an=he[Fe];v.format!==da?Lt!==null?jt?Dt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe,0,0,an.width,an.height,Lt,an.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe,It,an.width,an.height,0,an.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe,0,0,an.width,an.height,Lt,Ut,an.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe,It,an.width,an.height,0,Lt,Ut,an.data)}}}else{if(he=v.mipmaps,jt&&ne){he.length>0&&qt++;const kt=se(vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,It,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(P){jt?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,vt[kt].width,vt[kt].height,Lt,Ut,vt[kt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,It,vt[kt].width,vt[kt].height,0,Lt,Ut,vt[kt].data);for(let Fe=0;Fe<he.length;Fe++){const li=he[Fe].image[kt].image;jt?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe+1,0,0,li.width,li.height,Lt,Ut,li.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe+1,It,li.width,li.height,0,Lt,Ut,li.data)}}else{jt?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,Lt,Ut,vt[kt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,It,Lt,Ut,vt[kt]);for(let Fe=0;Fe<he.length;Fe++){const an=he[Fe];jt?Dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe+1,0,0,Lt,Ut,an.image[kt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Fe+1,It,Lt,Ut,an.image[kt])}}}H(v)&&v.mipmapsAutoUpdate===!0&&L(o.TEXTURE_CUBE_MAP),dt.__version=K.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function re(b,v,z,ct,K,dt){const yt=f.convert(z.format,z.colorSpace),B=f.convert(z.type),ut=I(z.internalFormat,yt,B,z.normalized,z.colorSpace),At=r.get(v),P=r.get(z);if(P.__renderTarget=v,!At.__hasExternalTextures){const vt=Math.max(1,v.width>>dt),xt=Math.max(1,v.height>>dt);K===o.TEXTURE_3D||K===o.TEXTURE_2D_ARRAY?i.texImage3D(K,dt,ut,vt,xt,v.depth,0,yt,B,null):i.texImage2D(K,dt,ut,vt,xt,0,yt,B,null)}i.bindFramebuffer(o.FRAMEBUFFER,b),Ft(v)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ct,K,P.__webglTexture,0,Pe(v)):(K===o.TEXTURE_2D||K>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ct,K,P.__webglTexture,dt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function en(b,v,z){if(o.bindRenderbuffer(o.RENDERBUFFER,b),v.depthBuffer){const ct=v.depthTexture,K=ct&&ct.isDepthTexture?ct.type:null,dt=M(v.stencilBuffer,K),yt=v.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ft(v)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Pe(v),dt,v.width,v.height):z?o.renderbufferStorageMultisample(o.RENDERBUFFER,Pe(v),dt,v.width,v.height):o.renderbufferStorage(o.RENDERBUFFER,dt,v.width,v.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,b)}else{const ct=v.textures;for(let K=0;K<ct.length;K++){const dt=ct[K],yt=f.convert(dt.format,dt.colorSpace),B=f.convert(dt.type),ut=I(dt.internalFormat,yt,B,dt.normalized,dt.colorSpace);Ft(v)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Pe(v),ut,v.width,v.height):z?o.renderbufferStorageMultisample(o.RENDERBUFFER,Pe(v),ut,v.width,v.height):o.renderbufferStorage(o.RENDERBUFFER,ut,v.width,v.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ze(b,v,z){const ct=v.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const K=r.get(v.depthTexture);K.__renderTarget=v;const dt=ct?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||dt.width!==v.width||dt.height!==v.height)&&(dt.width=v.width,dt.height=v.height,v.depthTexture.needsUpdate=!0),ct?Ct(v.depthTexture,0):tt(v.depthTexture,0);const yt=K.__webglTexture,B=Pe(v),ut=ct?o.TEXTURE_CUBE_MAP_POSITIVE_X+z:o.TEXTURE_2D,At=v.depthTexture.format===Ar?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(v.depthTexture.format===Rr)Ft(v)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,At,ut,yt,0,B):o.framebufferTexture2D(o.FRAMEBUFFER,At,ut,yt,0);else if(v.depthTexture.format===Ar)Ft(v)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,At,ut,yt,0,B):o.framebufferTexture2D(o.FRAMEBUFFER,At,ut,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(b){const v=r.get(b),z=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){const ct=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ct){const K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ct.removeEventListener("dispose",K)};ct.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=ct}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let ct=0;ct<6;ct++)Ze(v.__webglFramebuffer[ct],b,ct);else b.texture.mipmaps.length>0?Ze(v.__webglFramebuffer[0],b,0):Ze(v.__webglFramebuffer,b,0);else if(z){v.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(i.bindFramebuffer(o.FRAMEBUFFER,v.__webglFramebuffer[ct]),v.__webglDepthbuffer[ct]===void 0)v.__webglDepthbuffer[ct]=o.createRenderbuffer(),en(v.__webglDepthbuffer[ct],b,!1);else{const K=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=v.__webglDepthbuffer[ct];o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,K,o.RENDERBUFFER,dt)}}else if(b.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,v.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=o.createRenderbuffer(),en(v.__webglDepthbuffer,b,!1);else{const K=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=v.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,K,o.RENDERBUFFER,dt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function pn(b,v,z){const ct=r.get(b);v!==void 0&&re(ct.__webglFramebuffer,b,b.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),z!==void 0&&nn(b)}function mn(b){const v=b.texture,z=r.get(b),ct=r.get(v);b.addEventListener("dispose",nt),it(b);const K=b.textures,dt=b.isWebGLCubeRenderTarget===!0,yt=K.length>1;if(yt||(ct.__webglTexture===void 0&&(ct.__webglTexture=o.createTexture()),ct.__version=v.version,d.memory.textures++),dt){z.__webglFramebuffer=[];for(let B=0;B<6;B++)if(v.mipmaps.length>0){z.__webglFramebuffer[B]=[];for(let ut=0;ut<v.mipmaps.length;ut++)z.__webglFramebuffer[B][ut]=o.createFramebuffer()}else z.__webglFramebuffer[B]=o.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let B=0;B<v.mipmaps.length;B++)z.__webglFramebuffer[B]=o.createFramebuffer()}else z.__webglFramebuffer=o.createFramebuffer();if(yt)for(let B=0,ut=K.length;B<ut;B++){const At=r.get(K[B]);At.__webglTexture===void 0&&(At.__webglTexture=o.createTexture(),d.memory.textures++)}if(b.samples>0&&Ft(b)===!1){z.__webglMultisampledFramebuffer=o.createFramebuffer(),z.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let B=0;B<K.length;B++){const ut=K[B];z.__webglColorRenderbuffer[B]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,z.__webglColorRenderbuffer[B]);const At=f.convert(ut.format,ut.colorSpace),P=f.convert(ut.type),vt=I(ut.internalFormat,At,P,ut.normalized,ut.colorSpace,b.isXRRenderTarget===!0),xt=Pe(b);o.renderbufferStorageMultisample(o.RENDERBUFFER,xt,vt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+B,o.RENDERBUFFER,z.__webglColorRenderbuffer[B])}o.bindRenderbuffer(o.RENDERBUFFER,null),b.depthBuffer&&(z.__webglDepthRenderbuffer=o.createRenderbuffer(),en(z.__webglDepthRenderbuffer,b,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(dt){i.bindTexture(o.TEXTURE_CUBE_MAP,ct.__webglTexture),wt(o.TEXTURE_CUBE_MAP,v);for(let B=0;B<6;B++)if(v.mipmaps.length>0)for(let ut=0;ut<v.mipmaps.length;ut++)re(z.__webglFramebuffer[B][ut],b,v,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+B,ut);else re(z.__webglFramebuffer[B],b,v,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);H(v)?L(o.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),i.unbindTexture()}else if(yt){for(let B=0,ut=K.length;B<ut;B++){const At=K[B],P=r.get(At);let vt=o.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(vt=b.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(vt,P.__webglTexture),wt(vt,At),re(z.__webglFramebuffer,b,At,o.COLOR_ATTACHMENT0+B,vt,0),H(At)&&L(vt)}i.unbindTexture()}else{let B=o.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(B=b.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(B,ct.__webglTexture),wt(B,v),v.mipmaps.length>0)for(let ut=0;ut<v.mipmaps.length;ut++)re(z.__webglFramebuffer[ut],b,v,o.COLOR_ATTACHMENT0,B,ut);else re(z.__webglFramebuffer,b,v,o.COLOR_ATTACHMENT0,B,0);H(v)?L(B):v.mipmaps.length>0&&o.texParameteri(B,o.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),i.unbindTexture()}b.depthBuffer&&nn(b)}function Z(b){const v=b.textures;for(let z=0,ct=v.length;z<ct;z++){const K=v[z];if(H(K)&&K.mipmapsAutoUpdate===!0){const dt=O(b),yt=r.get(K).__webglTexture;i.bindTexture(dt,yt),L(dt),i.unbindTexture()}}}const yn=[];function Ue(b){if(b.samples>0){if(Ft(b)===!1){const v=b.textures,z=b.width,ct=b.height;let K=o.COLOR_BUFFER_BIT;const dt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=r.get(b),B=v.length>1;if(B)for(let At=0;At<v.length;At++)i.bindFramebuffer(o.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+At,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+At,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let At=0;At<v.length;At++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=o.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=o.STENCIL_BUFFER_BIT)),B){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,yt.__webglColorRenderbuffer[At]);const P=r.get(v[At]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,P,0)}o.blitFramebuffer(0,0,z,ct,0,0,z,ct,K,o.NEAREST),g===!0&&(yn.length=0,yn.push(o.COLOR_ATTACHMENT0+At),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&yn.push(dt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,yn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),B)for(let At=0;At<v.length;At++){i.bindFramebuffer(o.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+At,o.RENDERBUFFER,yt.__webglColorRenderbuffer[At]);const P=r.get(v[At]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+At,o.TEXTURE_2D,P,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&g){const v=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[v])}}}function Pe(b){return Math.min(u.maxSamples,b.samples)}function Ft(b){const v=r.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ie(b){const v=d.render.frame;S.get(b)!==v&&(S.set(b,v),b.update())}function $t(b,v){const z=b.colorSpace,ct=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||z!==Ic&&z!==Tr&&(Ce.getTransfer(z)===qe?(ct!==da||K!==Li)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",z)),v}function se(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(p.width=b.naturalWidth||b.width,p.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(p.width=b.displayWidth,p.height=b.displayHeight):(p.width=b.width,p.height=b.height),p}this.allocateTextureUnit=te,this.resetTextureUnits=_t,this.getTextureUnits=bt,this.setTextureUnits=Vt,this.setTexture2D=tt,this.setTexture2DArray=Mt,this.setTexture3D=Rt,this.setTextureCube=Ct,this.rebindTextures=pn,this.setupRenderTarget=mn,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ft,this.dispose=at}function gC(o,e){function i(r,u=Tr){let f;const d=Ce.getTransfer(u);if(r===Li)return o.UNSIGNED_BYTE;if(r===Zp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Kp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Bx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Hx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Fx)return o.BYTE;if(r===zx)return o.SHORT;if(r===Nl)return o.UNSIGNED_SHORT;if(r===Yp)return o.INT;if(r===pa)return o.UNSIGNED_INT;if(r===fa)return o.FLOAT;if(r===ma)return o.HALF_FLOAT;if(r===Gx)return o.ALPHA;if(r===Vx)return o.RGB;if(r===da)return o.RGBA;if(r===Rr)return o.DEPTH_COMPONENT;if(r===Ar)return o.DEPTH_STENCIL;if(r===kx)return o.RED;if(r===Qp)return o.RED_INTEGER;if(r===as)return o.RG;if(r===jp)return o.RG_INTEGER;if(r===Jp)return o.RGBA_INTEGER;if(r===Cc||r===wc||r===Nc||r===Dc)if(d===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Cc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===wc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Dc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Cc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===wc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Nc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Dc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lp||r===up||r===cp||r===fp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===lp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===up)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===cp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===dp||r===hp||r===pp||r===mp||r===gp||r===Oc||r===_p)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===dp||r===hp)return d===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===pp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(r===mp)return f.COMPRESSED_R11_EAC;if(r===gp)return f.COMPRESSED_SIGNED_R11_EAC;if(r===Oc)return f.COMPRESSED_RG11_EAC;if(r===_p)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===vp||r===xp||r===Sp||r===yp||r===Mp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Np||r===Dp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===vp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Sp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===yp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ep)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Tp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ap)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Rp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Cp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===wp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Np)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Up||r===Lp||r===Op)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Up)return d===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Lp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Op)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Pp||r===Ip||r===Pc||r===Fp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Pp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Ip)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Pc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_o?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const _C=`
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

}`;class xC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new nS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ss({vertexShader:_C,fragmentShader:vC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Cr(new Ol(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SC extends os{constructor(e,i){super();const r=this;let u=null,f=1,d=null,h="local-floor",g=1,p=null,S=null,_=null,x=null,T=null,C=null;const U=typeof XRWebGLBinding<"u",y=new xC,E={},D=i.getContextAttributes();let H=null,L=null;const O=[],I=[],M=new Oe;let N=null,it=null;const X=new qi;X.viewport=new fn;const Q=new qi;Q.viewport=new fn;const nt=[X,Q],ht=new DT;let G=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let tt=O[w];return tt===void 0&&(tt=new Ph,O[w]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(w){let tt=O[w];return tt===void 0&&(tt=new Ph,O[w]=tt),tt.getGripSpace()},this.getHand=function(w){let tt=O[w];return tt===void 0&&(tt=new Ph,O[w]=tt),tt.getHandSpace()};function Y(w){const tt=I.indexOf(w.inputSource);if(tt===-1)return;const Mt=O[tt];Mt!==void 0&&(Mt.update(w.inputSource,w.frame,p||d),Mt.dispatchEvent({type:w.type,data:w.inputSource}))}function W(){u.removeEventListener("select",Y),u.removeEventListener("selectstart",Y),u.removeEventListener("selectend",Y),u.removeEventListener("squeeze",Y),u.removeEventListener("squeezestart",Y),u.removeEventListener("squeezeend",Y),u.removeEventListener("end",W),u.removeEventListener("inputsourceschange",gt);for(let w=0;w<O.length;w++){const tt=I[w];tt!==null&&(I[w]=null,O[w].disconnect(tt))}G=null,at=null,y.reset();for(const w in E)delete E[w];if(e.setRenderTarget(H),T=null,x=null,_=null,u=null,L=null,te.stop(),r.isPresenting=!1,e.setPixelRatio(N),e.setSize(M.width,M.height,!1),it!==null){const w=it.camera;w.fov=it.fov,w.zoom=it.zoom,w.updateProjectionMatrix(),it=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,r.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){h=w,r.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(w){p=w},this.getBaseLayer=function(){return x!==null?x:T},this.getBinding=function(){return _===null&&U&&(_=new XRWebGLBinding(u,i)),_},this.getFrame=function(){return C},this.getSession=function(){return u},this.setSession=async function(w){if(u=w,u!==null){if(H=e.getRenderTarget(),u.addEventListener("select",Y),u.addEventListener("selectstart",Y),u.addEventListener("selectend",Y),u.addEventListener("squeeze",Y),u.addEventListener("squeezestart",Y),u.addEventListener("squeezeend",Y),u.addEventListener("end",W),u.addEventListener("inputsourceschange",gt),D.xrCompatible!==!0&&await i.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(M),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Rt=null,Ct=null;D.depth&&(Ct=D.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=D.stencil?Ar:Rr,Rt=D.stencil?_o:pa);const Ht={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:f};_=this.getBinding(),x=_.createProjectionLayer(Ht),u.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),L=new ha(x.textureWidth,x.textureHeight,{format:da,type:Li,depthTexture:new vo(x.textureWidth,x.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const Mt={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:f};T=new XRWebGLLayer(u,i,Mt),u.updateRenderState({baseLayer:T}),e.setPixelRatio(1),e.setSize(T.framebufferWidth,T.framebufferHeight,!1),L=new ha(T.framebufferWidth,T.framebufferHeight,{format:da,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:T.ignoreDepthValues===!1,resolveStencilBuffer:T.ignoreDepthValues===!1,storeMultisampledDepthBuffer:T.ignoreDepthValues===!1,storeMultisampledStencilBuffer:T.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(g),p=null,d=await u.requestReferenceSpace(h),te.setContext(u),te.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function gt(w){for(let tt=0;tt<w.removed.length;tt++){const Mt=w.removed[tt],Rt=I.indexOf(Mt);Rt>=0&&(I[Rt]=null,O[Rt].disconnect(Mt))}for(let tt=0;tt<w.added.length;tt++){const Mt=w.added[tt];let Rt=I.indexOf(Mt);if(Rt===-1){for(let Ht=0;Ht<O.length;Ht++)if(Ht>=I.length){I.push(Mt),Rt=Ht;break}else if(I[Ht]===null){I[Ht]=Mt,Rt=Ht;break}if(Rt===-1)break}const Ct=O[Rt];Ct&&Ct.connect(Mt)}}function et(w,tt){tt===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(tt.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(u===null)return;let tt=w.near,Mt=w.far;y.texture!==null&&(y.depthNear>0&&(tt=y.depthNear),y.depthFar>0&&(Mt=y.depthFar)),ht.near=Q.near=X.near=tt,ht.far=Q.far=X.far=Mt,(G!==ht.near||at!==ht.far)&&(u.updateRenderState({depthNear:ht.near,depthFar:ht.far}),G=ht.near,at=ht.far),ht.layers.mask=w.layers.mask|6,X.layers.mask=ht.layers.mask&-5,Q.layers.mask=ht.layers.mask&-3;const Rt=w.parent,Ct=ht.cameras;et(ht,Rt);for(let Ht=0;Ht<Ct.length;Ht++)et(Ct[Ht],Rt);ht.projectionMatrix.copy(X.projectionMatrix),ht.projectionMatrixInverse.copy(X.projectionMatrixInverse),it===null&&w.isPerspectiveCamera&&(it={camera:w,fov:w.fov,zoom:w.zoom}),_t(w,ht,Rt)};function _t(w,tt,Mt){Mt===null?w.matrix.copy(tt.matrixWorld):(w.matrix.copy(Mt.matrixWorld),w.matrix.invert(),w.matrix.multiply(tt.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(tt.projectionMatrix),w.projectionMatrixInverse.copy(tt.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=zp*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return ht},this.getFoveation=function(){if(!(x===null&&T===null))return g},this.setFoveation=function(w){g=w,x!==null&&(x.fixedFoveation=w),T!==null&&T.fixedFoveation!==void 0&&(T.fixedFoveation=w)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ht)},this.getCameraTexture=function(w){return E[w]};let bt=null;function Vt(w,tt){if(S=tt.getViewerPose(p||d),C=tt,S!==null){const Mt=S.views;T!==null&&(e.setRenderTargetFramebuffer(L,T.framebuffer),e.setRenderTarget(L));let Rt=!1;Mt.length!==ht.cameras.length&&(ht.cameras.length=0,Rt=!0);for(let St=0;St<Mt.length;St++){const wt=Mt[St];let Jt=null;if(T!==null)Jt=T.getViewport(wt);else{const Ye=_.getViewSubImage(x,wt);Jt=Ye.viewport,St===0&&(e.setRenderTargetTextures(L,Ye.colorTexture,Ye.depthStencilTexture),e.setRenderTarget(L))}let ae=nt[St];ae===void 0&&(ae=new qi,ae.layers.enable(St),ae.viewport=new fn,nt[St]=ae),ae.matrix.fromArray(wt.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(wt.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),St===0&&(ht.matrix.copy(ae.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale)),Rt===!0&&ht.cameras.push(ae)}const Ct=u.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&U){_=r.getBinding();const St=_.getDepthInformation(Mt[0]);St&&St.isValid&&St.texture&&y.init(St,u.renderState)}if(Ct&&Ct.includes("camera-access")&&U){e.state.unbindTexture(),_=r.getBinding();for(let St=0;St<Mt.length;St++){const wt=Mt[St].camera;if(wt){let Jt=E[wt];Jt||(Jt=new nS,E[wt]=Jt);const ae=_.getCameraImage(wt);Jt.sourceTexture=ae}}}}for(let Mt=0;Mt<O.length;Mt++){const Rt=I[Mt],Ct=O[Mt];Rt!==null&&Ct!==void 0&&Ct.update(Rt,tt,p||d)}bt&&bt(w,tt),tt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:tt}),C=null}const te=new rS;te.setAnimationLoop(Vt),this.setAnimationLoop=function(w){bt=w},this.dispose=function(){}}}const yC=new dn,mS=new de;mS.set(-1,0,0,0,1,0,0,0,1);function MC(o,e){function i(y,E){y.matrixAutoUpdate===!0&&y.updateMatrix(),E.value.copy(y.matrix)}function r(y,E){E.color.getRGB(y.fogColor.value,iS(o)),E.isFog?(y.fogNear.value=E.near,y.fogFar.value=E.far):E.isFogExp2&&(y.fogDensity.value=E.density)}function u(y,E,D,H,L){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?f(y,E):E.isMeshLambertMaterial?(f(y,E),E.envMap&&(y.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(f(y,E),_(y,E)):E.isMeshPhongMaterial?(f(y,E),S(y,E),E.envMap&&(y.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(f(y,E),x(y,E),E.isMeshPhysicalMaterial&&T(y,E,L)):E.isMeshMatcapMaterial?(f(y,E),C(y,E)):E.isMeshDepthMaterial?f(y,E):E.isMeshDistanceMaterial?(f(y,E),U(y,E)):E.isMeshNormalMaterial?f(y,E):E.isLineBasicMaterial?(d(y,E),E.isLineDashedMaterial&&h(y,E)):E.isPointsMaterial?g(y,E,D,H):E.isSpriteMaterial?p(y,E):E.isShadowMaterial?(y.color.value.copy(E.color),y.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function f(y,E){y.opacity.value=E.opacity,E.color&&y.diffuse.value.copy(E.color),E.emissive&&y.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(y.map.value=E.map,i(E.map,y.mapTransform)),E.alphaMap&&(y.alphaMap.value=E.alphaMap,i(E.alphaMap,y.alphaMapTransform)),E.bumpMap&&(y.bumpMap.value=E.bumpMap,i(E.bumpMap,y.bumpMapTransform),y.bumpScale.value=E.bumpScale,E.side===oi&&(y.bumpScale.value*=-1)),E.normalMap&&(y.normalMap.value=E.normalMap,i(E.normalMap,y.normalMapTransform),y.normalScale.value.copy(E.normalScale),E.side===oi&&y.normalScale.value.negate()),E.displacementMap&&(y.displacementMap.value=E.displacementMap,i(E.displacementMap,y.displacementMapTransform),y.displacementScale.value=E.displacementScale,y.displacementBias.value=E.displacementBias),E.emissiveMap&&(y.emissiveMap.value=E.emissiveMap,i(E.emissiveMap,y.emissiveMapTransform)),E.specularMap&&(y.specularMap.value=E.specularMap,i(E.specularMap,y.specularMapTransform)),E.alphaTest>0&&(y.alphaTest.value=E.alphaTest);const D=e.get(E),H=D.envMap,L=D.envMapRotation;H&&(y.envMap.value=H,y.envMapRotation.value.setFromMatrix4(yC.makeRotationFromEuler(L)).transpose(),H.isCubeTexture&&H.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(mS),y.reflectivity.value=E.reflectivity,y.ior.value=E.ior,y.refractionRatio.value=E.refractionRatio),E.lightMap&&(y.lightMap.value=E.lightMap,y.lightMapIntensity.value=E.lightMapIntensity,i(E.lightMap,y.lightMapTransform)),E.aoMap&&(y.aoMap.value=E.aoMap,y.aoMapIntensity.value=E.aoMapIntensity,i(E.aoMap,y.aoMapTransform))}function d(y,E){y.diffuse.value.copy(E.color),y.opacity.value=E.opacity,E.map&&(y.map.value=E.map,i(E.map,y.mapTransform))}function h(y,E){y.dashSize.value=E.dashSize,y.totalSize.value=E.dashSize+E.gapSize,y.scale.value=E.scale}function g(y,E,D,H){y.diffuse.value.copy(E.color),y.opacity.value=E.opacity,y.size.value=E.size*D,y.scale.value=H*.5,E.map&&(y.map.value=E.map,i(E.map,y.uvTransform)),E.alphaMap&&(y.alphaMap.value=E.alphaMap,i(E.alphaMap,y.alphaMapTransform)),E.alphaTest>0&&(y.alphaTest.value=E.alphaTest)}function p(y,E){y.diffuse.value.copy(E.color),y.opacity.value=E.opacity,y.rotation.value=E.rotation,E.map&&(y.map.value=E.map,i(E.map,y.mapTransform)),E.alphaMap&&(y.alphaMap.value=E.alphaMap,i(E.alphaMap,y.alphaMapTransform)),E.alphaTest>0&&(y.alphaTest.value=E.alphaTest)}function S(y,E){y.specular.value.copy(E.specular),y.shininess.value=Math.max(E.shininess,1e-4)}function _(y,E){E.gradientMap&&(y.gradientMap.value=E.gradientMap)}function x(y,E){y.metalness.value=E.metalness,E.metalnessMap&&(y.metalnessMap.value=E.metalnessMap,i(E.metalnessMap,y.metalnessMapTransform)),y.roughness.value=E.roughness,E.roughnessMap&&(y.roughnessMap.value=E.roughnessMap,i(E.roughnessMap,y.roughnessMapTransform)),E.envMap&&(y.envMapIntensity.value=E.envMapIntensity)}function T(y,E,D){y.ior.value=E.ior,E.diffuseRoughness>0&&(y.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=E.diffuseRoughnessMap,i(E.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),E.sheen>0&&(y.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),y.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(y.sheenColorMap.value=E.sheenColorMap,i(E.sheenColorMap,y.sheenColorMapTransform)),E.sheenRoughnessMap&&(y.sheenRoughnessMap.value=E.sheenRoughnessMap,i(E.sheenRoughnessMap,y.sheenRoughnessMapTransform))),E.clearcoat>0&&(y.clearcoat.value=E.clearcoat,y.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(y.clearcoatMap.value=E.clearcoatMap,i(E.clearcoatMap,y.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,i(E.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(y.clearcoatNormalMap.value=E.clearcoatNormalMap,i(E.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===oi&&y.clearcoatNormalScale.value.negate())),E.dispersion>0&&(y.dispersion.value=E.dispersion),E.retroreflectivity>0&&(y.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(y.iridescence.value=E.iridescence,y.iridescenceIOR.value=E.iridescenceIOR,y.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(y.iridescenceMap.value=E.iridescenceMap,i(E.iridescenceMap,y.iridescenceMapTransform)),E.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=E.iridescenceThicknessMap,i(E.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),E.transmission>0&&(y.transmission.value=E.transmission,y.transmissionSamplerMap.value=D.texture,y.transmissionSamplerSize.value.set(D.width,D.height),E.transmissionMap&&(y.transmissionMap.value=E.transmissionMap,i(E.transmissionMap,y.transmissionMapTransform)),y.thickness.value=E.thickness,E.thicknessMap&&(y.thicknessMap.value=E.thicknessMap,i(E.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=E.attenuationDistance,y.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(y.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(y.anisotropyMap.value=E.anisotropyMap,i(E.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=E.specularIntensity,y.specularColor.value.copy(E.specularColor),E.specularColorMap&&(y.specularColorMap.value=E.specularColorMap,i(E.specularColorMap,y.specularColorMapTransform)),E.specularIntensityMap&&(y.specularIntensityMap.value=E.specularIntensityMap,i(E.specularIntensityMap,y.specularIntensityMapTransform))}function C(y,E){E.matcap&&(y.matcap.value=E.matcap)}function U(y,E){const D=e.get(E).light;y.referencePosition.value.setFromMatrixPosition(D.matrixWorld),y.nearDistance.value=D.shadow.camera.near,y.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function EC(o,e,i,r){let u={},f={};function d(D,H){const L=H.program;r.uniformBlockBinding(D,L,u[D.id])}function h(D,H){let L=u[D.id];L===void 0&&(C(D),L=g(D),u[D.id]=L,D.addEventListener("dispose",y));const O=H.program;r.updateUBOMapping(D,O);const I=e.render.frame;f[D.id]!==I&&(p(D),f[D.id]=I)}function g(D){const H=o.createBuffer(),L=D.__size,O=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,H),o.bufferData(o.UNIFORM_BUFFER,L,O),o.bindBuffer(o.UNIFORM_BUFFER,null),H}function p(D){const H=u[D.id],L=D.uniforms,O=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,H);for(let I=0,M=L.length;I<M;I++){const N=L[I];if(Array.isArray(N))for(let it=0,X=N.length;it<X;it++)S(N[it],I,it,O);else S(N,I,0,O)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(D,H,L,O){if(x(D,H,L,O)===!0){const I=D.__offset,M=D.value;if(Array.isArray(M)){let N=0;for(let it=0;it<M.length;it++){const X=M[it],Q=U(X,!0);_(X,D.__data,N),N+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else _(M,D.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,I,D.__data)}}function _(D,H,L){typeof D=="number"||typeof D=="boolean"?H[L]=D:D.isMatrix3?(H[L]=D.elements[0],H[L+1]=D.elements[1],H[L+2]=D.elements[2],H[L+3]=0,H[L+4]=D.elements[3],H[L+5]=D.elements[4],H[L+6]=D.elements[5],H[L+7]=0,H[L+8]=D.elements[6],H[L+9]=D.elements[7],H[L+10]=D.elements[8],H[L+11]=0):ArrayBuffer.isView(D)?H.set(D.subarray(0,H.length-L),L):D.toArray(H,L)}function x(D,H,L,O){const I=D.value,M=H+"_"+L;if(Array.isArray(I)){O[M]===void 0&&(O[M]=[]);const N=O[M];let it=!1;for(let X=0;X<I.length;X++)T(I[X],N,X)===!0&&(it=!0);return it}return T(I,O,M)}function T(D,H,L){if(H[L]===void 0)return typeof D=="number"||typeof D=="boolean"?H[L]=D:ArrayBuffer.isView(D)?H[L]=D.slice():H[L]=D.clone(),!0;{const O=H[L];if(typeof D=="number"||typeof D=="boolean"){if(O!==D)return H[L]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(O.equals(D)===!1)return O.copy(D),!0}}return!1}function C(D){const H=D.uniforms;let L=0;const O=16;for(let M=0,N=H.length;M<N;M++){const it=Array.isArray(H[M])?H[M]:[H[M]];for(let X=0,Q=it.length;X<Q;X++){const nt=it[X],ht=Array.isArray(nt.value)?nt.value:[nt.value],G=Array.isArray(H[M])||Array.isArray(nt.value);let at=L;for(let W=0,gt=ht.length;W<gt;W++){const et=ht[W],_t=U(et,G),bt=L%O,Vt=bt%_t.boundary,te=bt+Vt;L+=Vt,te!==0&&O-te<_t.storage&&(L+=O-te),W===0&&(at=L),L+=_t.storage}const Y=nt.type==="int"?Int32Array:nt.type==="uint"?Uint32Array:Float32Array;nt.__data=new Y((L-at)/Float32Array.BYTES_PER_ELEMENT),nt.__offset=at}}const I=L%O;return I>0&&(L+=O-I),D.__size=L,D.__cache={},this}function U(D,H){const L={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(L.boundary=4,L.storage=4):D.isVector2?(L.boundary=8,L.storage=8):D.isVector3||D.isColor?(L.boundary=16,L.storage=12):D.isVector4?(L.boundary=16,L.storage=16):D.isMatrix3?(L.boundary=16,L.storage=48):D.isMatrix4?(L.boundary=16,L.storage=64):D.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(L.boundary=16,L.storage=D.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",D),H===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function y(D){const H=D.target;H.removeEventListener("dispose",y),o.deleteBuffer(u[H.id]),delete u[H.id],delete f[H.id]}function E(){for(const D in u)o.deleteBuffer(u[D]);u={},f={}}return{bind:d,update:h,dispose:E}}const TC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let la=null;function bC(){return la===null&&(la=new ST(TC,16,16,as,ma),la.name="DFG_LUT",la.minFilter=ri,la.magFilter=ri,la.wrapS=Fa,la.wrapT=Fa,la.generateMipmaps=!1,la.needsUpdate=!0),la}class AC{constructor(e={}){const{canvas:i=qE(),context:r=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:x=!1,outputBufferType:T=Li}=e;this.isWebGLRenderer=!0;let C;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");C=r.getContextAttributes().alpha}else C=d;const U=T,y=new Set([Jp,jp,Qp]),E=new Set([Li,pa,Nl,_o,Zp,Kp]),D=new Uint32Array(4),H=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let O=null,I=null;const M=[],N=[];let it=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=za,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const X=this;let Q=!1,nt=null,ht=null,G=null,at=null;this._outputColorSpace=ii;let Y=0,W=0,gt=null,et=-1,_t=null;const bt=new fn,Vt=new fn;let te=null;const w=new Ge(0);let tt=0,Mt=i.width,Rt=i.height,Ct=1,Ht=null,Nt=null;const St=new fn(0,0,Mt,Rt),wt=new fn(0,0,Mt,Rt);let Jt=!1;const ae=new Hc,Ye=new im;let ye=!1,Me=!1;const re=new dn,en=new mt,Ze=new fn,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pn=!1;function mn(){return gt===null?Ct:1}let Z=r;function yn(R,V){return i.getContext(R,V)}let Ue,Pe,Ft,Ie,$t,se,b,v,z,ct,K,dt,yt,B,ut,At,P,vt,xt,Lt,Ut,It,jt;try{const R={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:S,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${qp}`),i.addEventListener("webglcontextlost",qt,!1),i.addEventListener("webglcontextrestored",he,!1),i.addEventListener("webglcontextcreationerror",kt,!1),Z===null){const V="webgl2";if(Z=yn(V,R),Z===null)throw yn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(R){throw i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",he,!1),i.removeEventListener("webglcontextcreationerror",kt,!1),Le("WebGLRenderer: "+R.message),R}function ne(){Ue=new w1(Z),Ue.init(),Ut=new gC(Z,Ue),Pe=new v1(Z,Ue,e,Ut),Ft=new pC(Z,Ue),Pe.reversedDepthBuffer&&x&&Ft.buffers.depth.setReversed(!0),ht=Z.createFramebuffer(),G=Z.createFramebuffer(),at=Z.createFramebuffer(),Ie=new U1(Z),$t=new tC,se=new mC(Z,Ue,Ft,$t,Pe,Ut,Ie),b=new C1(X),v=new OT(Z),It=new g1(Z,v),z=new N1(Z,v,Ie,It),ct=new O1(Z,z,v,It,Ie),vt=new L1(Z,Pe,se),ut=new x1($t),K=new $R(X,b,Ue,Pe,It,ut),dt=new MC(X,$t),yt=new nC,B=new lC(Ue),P=new m1(X,b,Ft,ct,C,g),At=new hC(X,ct,Pe),jt=new EC(Z,Ie,Pe,Ft),xt=new _1(Z,Ue,Ie),Lt=new D1(Z,Ue,Ie),Ie.programs=K.programs,X.capabilities=Pe,X.extensions=Ue,X.properties=$t,X.renderLists=yt,X.shadowMap=At,X.state=Ft,X.info=Ie}U!==Li&&(it=new I1(U,i.width,i.height,h,u,f));const Dt=new SC(X,Z);this.xr=Dt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const R=Ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(R){R!==void 0&&(Ct=R,this.setSize(Mt,Rt,!1))},this.getSize=function(R){return R.set(Mt,Rt)},this.setSize=function(R,V,pt=!0){if(Dt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=R,Rt=V,i.width=Math.floor(R*Ct),i.height=Math.floor(V*Ct),pt===!0&&(i.style.width=R+"px",i.style.height=V+"px"),it!==null&&it.setSize(i.width,i.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(Mt*Ct,Rt*Ct).floor()},this.setDrawingBufferSize=function(R,V,pt){Mt=R,Rt=V,Ct=pt,i.width=Math.floor(R*pt),i.height=Math.floor(V*pt),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(U===Li){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}it.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(bt)},this.getViewport=function(R){return R.copy(St)},this.setViewport=function(R,V,pt,st){R.isVector4?St.set(R.x,R.y,R.z,R.w):St.set(R,V,pt,st),Ft.viewport(bt.copy(St).multiplyScalar(mn()).round())},this.getScissor=function(R){return R.copy(wt)},this.setScissor=function(R,V,pt,st){R.isVector4?wt.set(R.x,R.y,R.z,R.w):wt.set(R,V,pt,st),Ft.scissor(Vt.copy(wt).multiplyScalar(mn()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(R){Ft.setScissorTest(Jt=R)},this.setOpaqueSort=function(R){Ht=R},this.setTransparentSort=function(R){Nt=R},this.getClearColor=function(R){return R.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,pt=!0){let st=0;if(R){let ot=!1;if(gt!==null){const Ot=gt.texture.format;ot=y.has(Ot)}if(ot){const Ot=gt.texture.type,Wt=E.has(Ot),Pt=P.getClearColor(),Bt=P.getClearAlpha(),Zt=Pt.r,oe=Pt.g,pe=Pt.b;Wt?(D[0]=Zt,D[1]=oe,D[2]=pe,D[3]=Bt,Z.clearBufferuiv(Z.COLOR,0,D)):(H[0]=Zt,H[1]=oe,H[2]=pe,H[3]=Bt,Z.clearBufferiv(Z.COLOR,0,H))}else st|=Z.COLOR_BUFFER_BIT}V&&(st|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(st|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&Z.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),nt=R},this.dispose=function(){i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",he,!1),i.removeEventListener("webglcontextcreationerror",kt,!1),P.dispose(),yt.dispose(),B.dispose(),se.dispose(),$t.dispose(),b.dispose(),ct.dispose(),z.dispose(),It.dispose(),jt.dispose(),K.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",ka),Dt.removeEventListener("sessionend",Eo),ga.stop()};function qt(R){R.preventDefault(),Uv("WebGLRenderer: Context Lost."),Q=!0}function he(){Uv("WebGLRenderer: Context Restored."),Q=!1;const R=Ie.autoReset,V=At.enabled,pt=At.autoUpdate,st=At.needsUpdate,ot=At.type;ne(),Ie.autoReset=R,At.enabled=V,At.autoUpdate=pt,At.needsUpdate=st,At.type=ot}function kt(R){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Fe(R){const V=R.target;V.removeEventListener("dispose",Fe),an(V)}function an(R){li(R),$t.remove(R)}function li(R){const V=$t.get(R).programs;V!==void 0&&(V.forEach(function(pt){K.releaseProgram(pt)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,pt,st,ot,Ot){V===null&&(V=nn);const Wt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Pt=Il(R,V,pt,st,ot);Ft.setMaterial(st,Wt);let Bt=pt.index,Zt=1;if(st.wireframe===!0){if(Bt=z.getWireframeAttribute(pt),Bt===void 0)return;Zt=2}const oe=pt.drawRange,pe=pt.attributes.position;let zt=oe.start*Zt,xe=(oe.start+oe.count)*Zt;Ot!==null&&(zt=Math.max(zt,Ot.start*Zt),xe=Math.min(xe,(Ot.start+Ot.count)*Zt)),Bt!==null?(zt=Math.max(zt,0),xe=Math.min(xe,Bt.count)):pe!=null&&(zt=Math.max(zt,0),xe=Math.min(xe,pe.count));const rn=xe-zt;if(rn<0||rn===1/0)return;It.setup(ot,st,Pt,pt,Bt);let Ve,Re=xt;if(Bt!==null&&(Ve=v.get(Bt),Re=Lt,Re.setIndex(Ve)),ot.isMesh)st.wireframe===!0?(Ft.setLineWidth(st.wireframeLinewidth*mn()),Re.setMode(Z.LINES)):Re.setMode(Z.TRIANGLES);else if(ot.isLine){let sn=st.linewidth;sn===void 0&&(sn=1),Ft.setLineWidth(sn*mn()),ot.isLineSegments?Re.setMode(Z.LINES):ot.isLineLoop?Re.setMode(Z.LINE_LOOP):Re.setMode(Z.LINE_STRIP)}else ot.isPoints?Re.setMode(Z.POINTS):ot.isSprite&&Re.setMode(Z.TRIANGLES);if(ot.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))Re.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const sn=ot._multiDrawStarts,Kt=ot._multiDrawCounts,Rn=ot._multiDrawCount,Ne=Bt?v.get(Bt).bytesPerElement:1,_a=$t.get(st).currentProgram.getUniforms();for(let ue=0;ue<Rn;ue++)_a.setValue(Z,"_gl_DrawID",ue),Re.render(sn[ue]/Ne,Kt[ue])}else if(ot.isInstancedMesh)Re.renderInstances(zt,rn,ot.count);else if(pt.isInstancedBufferGeometry){const sn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Kt=Math.min(pt.instanceCount,sn);Re.renderInstances(zt,rn,Kt)}else Re.render(zt,rn)};function Nr(R,V,pt,st){nt!==null&&R.isNodeMaterial&&nt.setObject(st,R),ye===!0&&ut.setState(R,pt,!1),R.transparent===!0&&R.side===Ia&&R.forceSinglePass===!1?(R.side=oi,R.needsUpdate=!0,Wa(R,V,st),R.side=is,R.needsUpdate=!0,Wa(R,V,st),R.side=Ia):Wa(R,V,st)}this.compile=function(R,V,pt=null){pt===null&&(pt=R),nt!==null&&nt.renderStart(R,V,pt),I=B.get(pt),I.init(V),N.push(I),pt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(V.layers)&&(I.pushLight(ot),ot.castShadow&&I.pushShadow(ot))}),R!==pt&&R.traverseVisible(function(ot){ot.isLight&&ot.layers.test(V.layers)&&(I.pushLight(ot),ot.castShadow&&I.pushShadow(ot))}),I.setupLights(),nt!==null&&nt.updateLights(I.state.lightsArray),Me=this.localClippingEnabled,ye=ut.init(this.clippingPlanes,Me),ye===!0&&ut.setGlobalState(this.clippingPlanes,V),nt!==null&&At.render(I.state.shadowsArray,pt,V);const st=new Set;return R.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const Ot=ot.material;if(Ot)if(Array.isArray(Ot))for(let Wt=0;Wt<Ot.length;Wt++){const Pt=Ot[Wt];Nr(Pt,pt,V,ot),st.add(Pt)}else Nr(Ot,pt,V,ot),st.add(Ot)}),I=N.pop(),nt!==null&&nt.renderEnd(),st},this.compileAsync=function(R,V,pt=null){const st=this.compile(R,V,pt);return new Promise(ot=>{function Ot(){if(st.forEach(function(Wt){const Bt=$t.get(Wt).currentProgram;(Bt===void 0||Bt.isReady())&&st.delete(Wt)}),st.size===0){ot(R);return}setTimeout(Ot,10)}Ue.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Oi=null;function us(R){Oi&&Oi(R)}function ka(){ga.stop()}function Eo(){ga.start()}const ga=new rS;ga.setAnimationLoop(us),typeof self<"u"&&ga.setContext(self),this.setAnimationLoop=function(R){Oi=R,Dt.setAnimationLoop(R),R===null?ga.stop():ga.start()},Dt.addEventListener("sessionstart",ka),Dt.addEventListener("sessionend",Eo),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;nt!==null&&nt.renderStart(R,V);const pt=Dt.enabled===!0&&Dt.isPresenting===!0,st=it!==null&&(gt===null||pt)&&it.begin(X,gt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(it===null||it.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(V),V=Dt.getCamera()),R.isScene===!0&&R.onBeforeRender(X,R,V,gt),I=B.get(R,N.length),I.init(V),I.state.textureUnits=se.getTextureUnits(),N.push(I),re.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ye.setFromArrayCamera(V):ae.setFromProjectionMatrix(re,Zi,V.reversedDepth),Me=this.localClippingEnabled,ye=ut.init(this.clippingPlanes,Me),O=yt.get(R,M.length),O.init(),M.push(O),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){const Wt=X.xr.getDepthSensingMesh();Wt!==null&&cs(Wt,V,-1/0,X.sortObjects)}cs(R,V,0,X.sortObjects),O.finish(),nt!==null&&nt.updateLights(I.state.lightsArray),X.sortObjects===!0&&O.sort(Ht,Nt),pn=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,pn&&P.addToRenderList(O,R),this.info.autoReset===!0&&this.info.reset(),ye===!0&&ut.beginShadows();const ot=I.state.shadowsArray;if(At.render(ot,R,V),ye===!0&&ut.endShadows(),(st&&it.hasRenderPass())===!1){const Wt=O.opaque,Pt=O.transmissive;if(I.setupLights(),V.isArrayCamera){const Bt=V.cameras;if(Pt.length>0)for(let Zt=0,oe=Bt.length;Zt<oe;Zt++){const pe=Bt[Zt];Xa(Wt,Pt,R,pe)}pn&&P.render(R);for(let Zt=0,oe=Bt.length;Zt<oe;Zt++){const pe=Bt[Zt];fs(O,R,pe,pe.viewport)}}else Pt.length>0&&Xa(Wt,Pt,R,V),pn&&P.render(R),fs(O,R,V)}gt!==null&&W===0&&(se.updateMultisampleRenderTarget(gt),se.updateRenderTargetMipmap(gt)),st&&it.end(X),R.isScene===!0&&R.onAfterRender(X,R,V),It.resetDefaultState(),et=-1,_t=null,N.pop(),N.length>0?(I=N[N.length-1],se.setTextureUnits(I.state.textureUnits),ye===!0&&ut.setGlobalState(X.clippingPlanes,I.state.camera)):I=null,M.pop(),M.length>0?O=M[M.length-1]:O=null,nt!==null&&nt.renderEnd()};function cs(R,V,pt,st){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)pt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)I.pushLight(R),R.castShadow&&I.pushShadow(R);else if(R.isSprite){const Wt=V.isArrayCamera?Ye:ae;if(!R.frustumCulled||R.intersectsFrustum(Wt)){st&&Ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(re);const Pt=ct.update(R),Bt=R.material;Bt.visible&&O.push(R,Pt,Bt,pt,Ze.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){const Wt=V.isArrayCamera?Ye:ae;if(!R.frustumCulled||R.intersectsFrustum(Wt)){const Pt=ct.update(R),Bt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ze.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Ze.copy(Pt.boundingSphere.center)),Ze.applyMatrix4(R.matrixWorld).applyMatrix4(re)),Array.isArray(Bt)){const Zt=Pt.groups;for(let oe=0,pe=Zt.length;oe<pe;oe++){const zt=Zt[oe],xe=Bt[zt.materialIndex];xe&&xe.visible&&O.push(R,Pt,xe,pt,Ze.z,zt,V)}}else Bt.visible&&O.push(R,Pt,Bt,pt,Ze.z,null,V)}}}const Ot=R.children;for(let Wt=0,Pt=Ot.length;Wt<Pt;Wt++)cs(Ot[Wt],V,pt,st)}function fs(R,V,pt,st){const{opaque:ot,transmissive:Ot,transparent:Wt}=R;I.setupLightsView(pt),ye===!0&&ut.setGlobalState(X.clippingPlanes,pt),st&&Ft.viewport(bt.copy(st)),ot.length>0&&ds(ot,V,pt),Ot.length>0&&ds(Ot,V,pt),Wt.length>0&&ds(Wt,V,pt),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Xa(R,V,pt,st){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[st.id]===void 0){const zt=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[st.id]=new ha(1,1,{generateMipmaps:!0,type:zt?ma:Li,minFilter:br,samples:Math.max(4,Pe.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}const Ot=I.state.transmissionRenderTarget[st.id],Wt=st.viewport||bt;Ot.setSize(Wt.z*X.transmissionResolutionScale,Wt.w*X.transmissionResolutionScale);const Pt=X.getRenderTarget(),Bt=X.getActiveCubeFace(),Zt=X.getActiveMipmapLevel();X.setRenderTarget(Ot),X.getClearColor(w),tt=X.getClearAlpha(),tt<1&&X.setClearColor(16777215,.5),X.clear(),pn&&P.render(pt);const oe=X.toneMapping;X.toneMapping=za;const pe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),I.setupLightsView(st),ye===!0&&ut.setGlobalState(X.clippingPlanes,st),ds(R,pt,st),se.updateMultisampleRenderTarget(Ot),se.updateRenderTargetMipmap(Ot),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let xe=0,rn=V.length;xe<rn;xe++){const Ve=V[xe],{object:Re,geometry:sn,material:Kt,group:Rn}=Ve;if(Kt.side===Ia&&Re.layers.test(st.layers)){const Ne=Kt.side;Kt.side=oi,Kt.needsUpdate=!0,To(Re,pt,st,sn,Kt,Rn),Kt.side=Ne,Kt.needsUpdate=!0,zt=!0}}zt===!0&&(se.updateMultisampleRenderTarget(Ot),se.updateRenderTargetMipmap(Ot))}X.setRenderTarget(Pt,Bt,Zt),X.setClearColor(w,tt),pe!==void 0&&(st.viewport=pe),X.toneMapping=oe}function ds(R,V,pt){const st=V.isScene===!0?V.overrideMaterial:null;for(let ot=0,Ot=R.length;ot<Ot;ot++){const Wt=R[ot],{object:Pt,geometry:Bt,group:Zt}=Wt;let oe=Wt.material;oe.allowOverride===!0&&st!==null&&(oe=st),Pt.layers.test(pt.layers)&&To(Pt,V,pt,Bt,oe,Zt)}}function To(R,V,pt,st,ot,Ot){nt!==null&&ot.isNodeMaterial&&nt.setObject(R,ot),R.onBeforeRender(X,V,pt,st,ot,Ot),R.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ot.onBeforeRender(X,V,pt,st,R,Ot),ot.transparent===!0&&ot.side===Ia&&ot.forceSinglePass===!1?(ot.side=oi,ot.needsUpdate=!0,X.renderBufferDirect(pt,V,st,ot,R,Ot),ot.side=is,ot.needsUpdate=!0,X.renderBufferDirect(pt,V,st,ot,R,Ot),ot.side=Ia):X.renderBufferDirect(pt,V,st,ot,R,Ot),R.onAfterRender(X,V,pt,st,ot,Ot)}function bo(R){let V=0;for(const pt of R)pt.texture!==null&&V++;return V}function Wa(R,V,pt){V.isScene!==!0&&(V=nn);const st=$t.get(R),ot=I.state.lights,Ot=I.state.shadowsArray,Wt=ot.state.version,Pt=K.getParameters(R,ot.state,Ot,V,pt,I.state.lightProbeGridArray),Bt=K.getProgramCacheKey(Pt);let Zt=st.programs;st.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,st.fog=V.fog;const oe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;st.envMap=b.get(R.envMap||st.environment,oe),st.envMapRotation=st.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Zt===void 0&&(R.addEventListener("dispose",Fe),Zt=new Map,st.programs=Zt,st.programVariants=new Map);let pe=Zt.get(Bt);if(pe!==void 0){if(st.currentProgram===pe&&st.lightsStateVersion===Wt)return Ro(R,Pt),pe}else Pt.uniforms=K.getUniforms(R),nt!==null&&R.isNodeMaterial&&nt.build(R,pt,Pt),R.onBeforeCompile(Pt,X),pe=K.acquireProgram(Pt,Bt),Zt.set(Bt,pe),st.uniforms=Pt.uniforms;const zt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=ut.uniform),Ro(R,Pt),st.needsLights=Mn(R),st.lightsStateVersion=Wt,st.needsLights&&(zt.ambientLightColor.value=ot.state.ambient,zt.lightProbe.value=ot.state.probe,zt.sunLights.value=ot.state.sun,zt.sunLightShadows.value=ot.state.sunShadow,zt.directionalLights.value=ot.state.directional,zt.directionalLightShadows.value=ot.state.directionalShadow,zt.spotLights.value=ot.state.spot,zt.spotLightShadows.value=ot.state.spotShadow,zt.rectAreaLights.value=ot.state.rectArea,zt.ltc_1.value=ot.state.rectAreaLTC1,zt.ltc_2.value=ot.state.rectAreaLTC2,zt.pointLights.value=ot.state.point,zt.pointLightShadows.value=ot.state.pointShadow,zt.hemisphereLights.value=ot.state.hemi,zt.sunShadowMatrix.value=ot.state.sunShadowMatrix,zt.sunShadowCascade.value=ot.state.sunShadowCascade,zt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,zt.spotLightMatrix.value=ot.state.spotLightMatrix,zt.spotLightMap.value=ot.state.spotLightMap,zt.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=bo(I.state.lightProbeGridArray),st.currentProgram=pe,st.uniformsList=null,pe}function Ao(R,V,pt,st,ot){const Ot=$t.get(R),Wt=Ot.currentProgram.id+","+st+","+ot;let Pt=Ot.programVariants.get(Wt);return Pt===void 0?(Pt=Wa(R,V,pt),Ot.programVariants.set(Wt,Pt)):(Ot.currentProgram=Pt,Ot.uniformsList=null,Ot.outputColorSpace=st,Ot.toneMapping=ot),Pt}function hs(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Lc.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Ro(R,V){const pt=$t.get(R);pt.outputColorSpace=V.outputColorSpace,pt.batching=V.batching,pt.batchingColor=V.batchingColor,pt.instancing=V.instancing,pt.instancingColor=V.instancingColor,pt.instancingMorph=V.instancingMorph,pt.skinning=V.skinning,pt.morphTargets=V.morphTargets,pt.morphNormals=V.morphNormals,pt.morphColors=V.morphColors,pt.morphTargetsCount=V.morphTargetsCount,pt.numClippingPlanes=V.numClippingPlanes,pt.numIntersection=V.numClipIntersection,pt.vertexAlphas=V.vertexAlphas,pt.vertexTangents=V.vertexTangents,pt.toneMapping=V.toneMapping}function Il(R,V,pt,st,ot){V.isScene!==!0&&(V=nn),se.resetTextureUnits();const Ot=V.fog,Wt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?V.environment:null,Pt=gt===null?X.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ce.workingColorSpace,Bt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Zt=b.get(st.envMap||Wt,Bt),oe=st.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pe=!!pt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),zt=!!pt.morphAttributes.position,xe=!!pt.morphAttributes.normal,rn=!!pt.morphAttributes.color;let Ve=za;st.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Ve=X.toneMapping);const Re=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,sn=Re!==void 0?Re.length:0,Kt=$t.get(st),Rn=I.state.lights;if(ye===!0&&(Me===!0||R!==_t)){const $e=R===_t&&st.id===et;ut.setState(st,R,$e)}let Ne=!1,_a=!1;st.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Rn.state.version||ot.isBatchedMesh&&Kt.batching===!1||!ot.isBatchedMesh&&Kt.batching===!0||ot.isBatchedMesh&&Kt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Kt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Kt.instancing===!1||!ot.isInstancedMesh&&Kt.instancing===!0||ot.isSkinnedMesh&&Kt.skinning===!1||!ot.isSkinnedMesh&&Kt.skinning===!0||ot.isInstancedMesh&&Kt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Kt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Kt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Kt.instancingMorph===!1&&ot.morphTexture!==null||Kt.envMap!==Zt||st.fog===!0&&Kt.fog!==Ot||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==ut.numPlanes||Kt.numIntersection!==ut.numIntersection)||Kt.vertexAlphas!==oe||Kt.vertexTangents!==pe||Kt.morphTargets!==zt||Kt.morphNormals!==xe||Kt.morphColors!==rn||Kt.morphTargetsCount!==sn||Kt.numLightProbeGrids!==bo(I.state.lightProbeGridArray)?Ne=!0:(Kt.outputColorSpace!==Pt||Kt.toneMapping!==Ve)&&(_a=!0):(Ne=!0,Kt.__version=st.version);let ue=Kt.currentProgram;(Ne===!0||_a===!0)&&(ue=_a===!0?Ao(st,V,ot,Pt,Ve):Wa(st,V,ot),nt&&st.isNodeMaterial&&nt.onUpdateProgram(st,ue,Kt));let Dr=!1,ui=!1,yi=!1;const me=ue.getUniforms(),ze=Kt.uniforms;if(Ft.useProgram(ue.program)&&(Dr=!0,ui=!0,yi=!0),st.id!==et&&(et=st.id,ui=!0),Dr||_t!==R){Ft.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),me.setValue(Z,"projectionMatrix",R.projectionMatrix),me.setValue(Z,"viewMatrix",R.matrixWorldInverse);const ln=me.map.cameraPosition;ln!==void 0&&ln.setValue(Z,en.setFromMatrixPosition(R.matrixWorld)),Pe.logarithmicDepthBuffer&&me.setValue(Z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&me.setValue(Z,"isOrthographic",R.isOrthographicCamera===!0),_t!==R&&(_t=R,ui=!0,yi=!0)}if(Kt.needsLights&&(Rn.state.sunShadowMap.length>0&&me.setValue(Z,"sunShadowMap",Rn.state.sunShadowMap,se),Rn.state.directionalShadowMap.length>0&&me.setValue(Z,"directionalShadowMap",Rn.state.directionalShadowMap,se),Rn.state.spotShadowMap.length>0&&me.setValue(Z,"spotShadowMap",Rn.state.spotShadowMap,se),Rn.state.pointShadowMap.length>0&&me.setValue(Z,"pointShadowMap",Rn.state.pointShadowMap,se)),ot.isSkinnedMesh){me.setOptional(Z,ot,"bindMatrix"),me.setOptional(Z,ot,"bindMatrixInverse");const $e=ot.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),me.setValue(Z,"boneTexture",$e.boneTexture,se))}ot.isBatchedMesh&&(me.setOptional(Z,ot,"batchingTexture"),me.setValue(Z,"batchingTexture",ot._matricesTexture,se),me.setOptional(Z,ot,"batchingIdTexture"),me.setValue(Z,"batchingIdTexture",ot._indirectTexture,se),me.setOptional(Z,ot,"batchingColorTexture"),ot._colorsTexture!==null&&me.setValue(Z,"batchingColorTexture",ot._colorsTexture,se));const jn=pt.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&vt.update(ot,pt,ue),(ui||Kt.receiveShadow!==ot.receiveShadow)&&(Kt.receiveShadow=ot.receiveShadow,me.setValue(Z,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&V.environment!==null&&(ze.envMapIntensity.value=V.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=bC()),ui){if(me.setValue(Z,"toneMappingExposure",X.toneMappingExposure),Kt.needsLights&&Pi(ze,yi),Ot&&st.fog===!0&&dt.refreshFogUniforms(ze,Ot),dt.refreshMaterialUniforms(ze,st,Ct,Rt,I.state.transmissionRenderTarget[R.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){const $e=L;let ln=0;for(const Mi of I.state.lightProbeGridArray)Mi.texture!==null&&($e.textures[ln]=Mi.texture,$e.min[ln]=Mi.boundingBox.min,$e.max[ln]=Mi.boundingBox.max,$e.resolution[ln]=Mi.resolution,ln++);for(const Mi in $e)$e[Mi].length=ln;ze.probesSH.value=$e.textures,ze.probesMin.value=$e.min,ze.probesMax.value=$e.max,ze.probesResolution.value=$e.resolution}Lc.upload(Z,hs(Kt),ze,se)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Lc.upload(Z,hs(Kt),ze,se),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&me.setValue(Z,"center",ot.center),me.setValue(Z,"modelViewMatrix",ot.modelViewMatrix),me.setValue(Z,"normalMatrix",ot.normalMatrix),me.setValue(Z,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){const $e=st.uniformsGroups;for(let ln=0,Mi=$e.length;ln<Mi;ln++){const Fl=$e[ln];jt.update(Fl,ue),jt.bind(Fl,ue)}}return ue}function Pi(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Mn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(R,V,pt){const st=$t.get(R);st.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),$t.get(R.texture).__webglTexture=V,$t.get(R.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:pt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){const pt=$t.get(R);pt.__webglFramebuffer=V,pt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,pt=0){gt=R,Y=V,W=pt;let st=null,ot=!1,Ot=!1;if(R){const Pt=$t.get(R);if(Pt.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(Z.FRAMEBUFFER,Pt.__webglFramebuffer),bt.copy(R.viewport),Vt.copy(R.scissor),te=R.scissorTest,Ft.viewport(bt),Ft.scissor(Vt),Ft.setScissorTest(te),et=-1;return}else if(Pt.__webglFramebuffer===void 0)se.setupRenderTarget(R);else if(Pt.__hasExternalTextures)se.rebindTextures(R,$t.get(R.texture).__webglTexture,$t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const oe=R.depthTexture;if(Pt.__boundDepthTexture!==oe){if(oe!==null&&$t.has(oe)&&(R.width!==oe.image.width||R.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(R)}}const Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Ot=!0);const Zt=$t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Zt[V])?st=Zt[V][pt]:st=Zt[V],ot=!0):R.samples>0&&se.useMultisampledRTT(R)===!1?st=$t.get(R).__webglMultisampledFramebuffer:Array.isArray(Zt)?st=Zt[pt]:st=Zt,bt.copy(R.viewport),Vt.copy(R.scissor),te=R.scissorTest}else bt.copy(St).multiplyScalar(Ct).floor(),Vt.copy(wt).multiplyScalar(Ct).floor(),te=Jt;if(pt!==0&&(st=ht),Ft.bindFramebuffer(Z.FRAMEBUFFER,st)&&Ft.drawBuffers(R,st),Ft.viewport(bt),Ft.scissor(Vt),Ft.setScissorTest(te),ot){const Pt=$t.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pt.__webglTexture,pt)}else if(Ot){const Pt=V;for(let Bt=0;Bt<R.textures.length;Bt++){const Zt=$t.get(R.textures[Bt]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Bt,Zt.__webglTexture,pt,Pt)}}else if(R!==null&&pt!==0){const Pt=$t.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Pt.__webglTexture,pt)}et=-1};function Ln(R){const V=$t.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=Pe.textureFormatReadable(R.format),V.__typeReadable=Pe.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,pt,st,ot,Ot,Wt,Pt=0){if(!(R&&R.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=$t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Wt!==void 0&&(Bt=Bt[Wt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){Ft.bindFramebuffer(Z.FRAMEBUFFER,Bt);try{const Zt=R.textures[Pt],oe=Zt.format,pe=Zt.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Pt);const zt=Ln(Zt);if(zt.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-st&&pt>=0&&pt<=R.height-ot&&Z.readPixels(V,pt,st,ot,Ut.convert(oe),Ut.convert(pe),Ot)}finally{const Zt=gt!==null?$t.get(gt).__webglFramebuffer:null;Ft.bindFramebuffer(Z.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(R,V,pt,st,ot,Ot,Wt,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=$t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Wt!==void 0&&(Bt=Bt[Wt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(V>=0&&V<=R.width-st&&pt>=0&&pt<=R.height-ot){Ft.bindFramebuffer(Z.FRAMEBUFFER,Bt);const Zt=R.textures[Pt],oe=Zt.format,pe=Zt.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Pt);const zt=Ln(Zt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,xe),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ot.byteLength,Z.STREAM_READ),Z.readPixels(V,pt,st,ot,Ut.convert(oe),Ut.convert(pe),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const rn=gt!==null?$t.get(gt).__webglFramebuffer:null;Ft.bindFramebuffer(Z.FRAMEBUFFER,rn);const Ve=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await YE(Z,Ve,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,xe),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ot),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(xe),Z.deleteSync(Ve),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,pt=0){const st=Math.pow(2,-pt),ot=Math.floor(R.image.width*st),Ot=Math.floor(R.image.height*st),Wt=V!==null?V.x:0,Pt=V!==null?V.y:0;se.setTexture2D(R,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,pt,0,0,Wt,Pt,ot,Ot),Ft.unbindTexture()},this.copyTextureToTexture=function(R,V,pt=null,st=null,ot=0,Ot=0){let Wt,Pt,Bt,Zt,oe,pe,zt,xe,rn;const Ve=R.isCompressedTexture?R.mipmaps[Ot]:R.image;if(pt!==null)Wt=pt.max.x-pt.min.x,Pt=pt.max.y-pt.min.y,Bt=pt.isBox3?pt.max.z-pt.min.z:1,Zt=pt.min.x,oe=pt.min.y,pe=pt.isBox3?pt.min.z:0;else{const me=Math.pow(2,-ot);Wt=Math.floor(Ve.width*me),Pt=Math.floor(Ve.height*me),R.isDataArrayTexture?Bt=Ve.depth:R.isData3DTexture?Bt=Math.floor(Ve.depth*me):Bt=1,Zt=0,oe=0,pe=0}st!==null?(zt=st.x,xe=st.y,rn=st.z):(zt=0,xe=0,rn=0);const Re=Ut.convert(V.format),sn=Ut.convert(V.type);let Kt;V.isData3DTexture?(se.setTexture3D(V,0),Kt=Z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(se.setTexture2DArray(V,0),Kt=Z.TEXTURE_2D_ARRAY):(se.setTexture2D(V,0),Kt=Z.TEXTURE_2D),Ft.activeTexture(Z.TEXTURE0),Ft.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,V.flipY),Ft.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Ft.pixelStorei(Z.UNPACK_ALIGNMENT,V.unpackAlignment);const Rn=Ft.getParameter(Z.UNPACK_ROW_LENGTH),Ne=Ft.getParameter(Z.UNPACK_IMAGE_HEIGHT),_a=Ft.getParameter(Z.UNPACK_SKIP_PIXELS),ue=Ft.getParameter(Z.UNPACK_SKIP_ROWS),Dr=Ft.getParameter(Z.UNPACK_SKIP_IMAGES);Ft.pixelStorei(Z.UNPACK_ROW_LENGTH,Ve.width),Ft.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ve.height),Ft.pixelStorei(Z.UNPACK_SKIP_PIXELS,Zt),Ft.pixelStorei(Z.UNPACK_SKIP_ROWS,oe),Ft.pixelStorei(Z.UNPACK_SKIP_IMAGES,pe);const ui=R.isDataArrayTexture||R.isData3DTexture,yi=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){const me=$t.get(R),ze=$t.get(V),jn=$t.get(me.__renderTarget),$e=$t.get(ze.__renderTarget);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,jn.__webglFramebuffer),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let ln=0;ln<Bt;ln++)ui&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,$t.get(R).__webglTexture,ot,pe+ln),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,$t.get(V).__webglTexture,Ot,rn+ln)),Z.blitFramebuffer(Zt,oe,Zt+Wt,oe+Pt,zt,xe,zt+Wt,xe+Pt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ot!==0||R.isRenderTargetTexture||$t.has(R)){const me=$t.get(R),ze=$t.get(V);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,G),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,at);for(let jn=0;jn<Bt;jn++)ui?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,me.__webglTexture,ot,pe+jn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,me.__webglTexture,ot),yi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ze.__webglTexture,Ot,rn+jn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ze.__webglTexture,Ot),ot!==0?Z.blitFramebuffer(Zt,oe,Zt+Wt,oe+Pt,zt,xe,zt+Wt,xe+Pt,Z.COLOR_BUFFER_BIT,Z.NEAREST):yi?Z.copyTexSubImage3D(Kt,Ot,zt,xe,rn+jn,Zt,oe,Wt,Pt):Z.copyTexSubImage2D(Kt,Ot,zt,xe,Zt,oe,Wt,Pt);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else yi?R.isDataTexture||R.isData3DTexture?Z.texSubImage3D(Kt,Ot,zt,xe,rn,Wt,Pt,Bt,Re,sn,Ve.data):V.isCompressedArrayTexture?Z.compressedTexSubImage3D(Kt,Ot,zt,xe,rn,Wt,Pt,Bt,Re,Ve.data):Z.texSubImage3D(Kt,Ot,zt,xe,rn,Wt,Pt,Bt,Re,sn,Ve):R.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ot,zt,xe,Wt,Pt,Re,sn,Ve.data):R.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ot,zt,xe,Ve.width,Ve.height,Re,Ve.data):Z.texSubImage2D(Z.TEXTURE_2D,Ot,zt,xe,Wt,Pt,Re,sn,Ve);Ft.pixelStorei(Z.UNPACK_ROW_LENGTH,Rn),Ft.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ne),Ft.pixelStorei(Z.UNPACK_SKIP_PIXELS,_a),Ft.pixelStorei(Z.UNPACK_SKIP_ROWS,ue),Ft.pixelStorei(Z.UNPACK_SKIP_IMAGES,Dr),Ot===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&Z.generateMipmap(Kt),Ft.unbindTexture()},this.initRenderTarget=function(R){$t.get(R).__webglFramebuffer===void 0&&se.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?se.setTextureCube(R,0):R.isData3DTexture?se.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?se.setTexture2DArray(R,0):se.setTexture2D(R,0),Ft.unbindTexture()},this.resetState=function(){Y=0,W=0,gt=null,Ft.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ce._getUnpackColorSpace()}}const si='"Inter Tight", Inter, "Helvetica Neue", Arial, sans-serif',Un='Inter, "Helvetica Neue", Arial, sans-serif',Si="#0B0B0B",Va="#8A8A8A",wr="#E2E2E2",gS="#F5F5F5",Vc="#0D99FF",RC="#F4EFE6",So=1800,Vp=1125,ai=1500,kc=1700;function Tn(o,e){try{o.letterSpacing=e}catch{}}function Ki(o,e,i,r,u,f){const d=e.split(" ");let h="";for(const g of d){const p=h?`${h} ${g}`:g;o.measureText(p).width>u&&h?(o.fillText(h,i,r),r+=f,h=g):h=p}return h&&(o.fillText(h,i,r),r+=f),r}function rm(o,e,i,r,u,f){o.beginPath(),o.moveTo(e+f,i),o.arcTo(e+r,i,e+r,i+u,f),o.arcTo(e+r,i+u,e,i+u,f),o.arcTo(e,i+u,e,i,f),o.arcTo(e,i,e+r,i,f),o.closePath()}function CC(o,e,i,r,u,f,d=.45){const h=e.width/e.height,g=u/f;let p,S,_,x;h>g?(S=f,p=f*h,_=i-(p-u)/2,x=r):(p=u,S=u/h,_=i,x=r-(S-f)*d),o.drawImage(e,_,x,p,S)}function _S(o,e,i,r,u){o.font=`500 34px ${Un}`,Tn(o,"-0.3px");let f=i,d=r;for(const h of e){const g=o.measureText(h).width+56;f+g>u&&f>i&&(f=i,d+=78),rm(o,f,d,g,64,16),o.fillStyle=gS,o.fill(),o.strokeStyle=wr,o.lineWidth=2,o.stroke(),o.fillStyle=Si,o.fillText(h,f+28,d+44),f+=g+14}}function vS(o,e){const i=document.createElement("canvas");i.width=o,i.height=e;const r=i.getContext("2d");if(!r)throw new Error("2d canvas unavailable");return r.fillStyle="#FFFFFF",r.fillRect(0,0,o,e),r.textAlign="left",r.textBaseline="alphabetic",{canvas:i,g:r}}function wC(o,e){const{canvas:i,g:r}=vS(So,Vp);return r.strokeStyle=wr,r.lineWidth=2,r.strokeRect(1,1,So-2,Vp-2),o.kind==="steps"?DC(r):o.kind==="life"?UC(r):NC(r,o,e),i}function NC(o,e,i){o.fillStyle=Vc,o.font=`500 28px ${Un}`,Tn(o,"0.4px"),o.fillText(String(i+1).padStart(2,"0"),96,88),o.fillStyle=Va,o.font=`500 32px ${Un}`,Tn(o,"0.2px"),o.fillText(e.kicker??"",96,250),o.fillStyle=Si,o.font=`600 92px ${si}`,Tn(o,"-1.2px"),Ki(o,e.title??e.name,96,370,So-192,100),o.fillStyle="#3A3A3A",o.font=`400 36px ${Un}`,Tn(o,"-0.2px"),Ki(o,e.body??"",96,560,1080,52),e.chips?.length&&_S(o,e.chips,96,Vp-150,So-96)}function DC(o){o.fillStyle=Va,o.font=`500 32px ${Un}`,o.fillText("The review",96,120),o.fillStyle=Si,o.font=`600 84px ${si}`,Tn(o,"-1px"),o.fillText("Scan to ship",96,230),Wp.forEach((i,r)=>{const u=340+r*180;o.fillStyle=wr,o.fillRect(96,u,So-192,2),o.fillStyle=Vc,o.font=`600 36px ${si}`,Tn(o,"0.6px"),o.fillText(i.n,96,u+96),o.fillStyle=Si,o.font=`600 48px ${si}`,o.fillText(i.title,216,u+96),o.fillStyle=Va,o.font=`400 34px ${Un}`,o.fillText(i.body,616,u+92)})}function UC(o){o.fillStyle=Va,o.font=`500 32px ${Un}`,o.fillText("Between releases",96,120),o.fillStyle=Si,o.font=`600 84px ${si}`,Tn(o,"-1px"),o.fillText("Off the desk",96,230),o.fillStyle="#3A3A3A",o.font=`400 34px ${Un}`,Ki(o,"Depth where the work needs it. The rest of the week is not a status report.",96,310,1200,48),Tx.forEach((i,r)=>{const u=So/3,f=80+r*u;o.fillStyle=wr,o.fillRect(f,460,u-48,2),o.fillStyle=Si,o.font=`600 40px ${si}`,Tn(o,"-0.3px"),Ki(o,i.title,f,540,u-70,50),o.fillStyle=Va,o.font=`400 30px ${Un}`,Tn(o,"0px"),Ki(o,i.body,f,680,u-70,44)})}function LC(o,e){const{canvas:i,g:r}=vS(ai,kc);return r.strokeStyle=wr,r.lineWidth=2,r.strokeRect(1,1,ai-2,kc-2),o===0?OC(r,e):o===1?PC(r):o===2?IC(r):FC(r),i}function OC(o,e){const r=ai-144,u=1040;o.save(),rm(o,72,72,r,u,28),o.clip(),o.fillStyle=RC,o.fillRect(72,72,r,u),e&&CC(o,e,72,72,r,u,.42),o.restore(),o.fillStyle=Si,o.font=`600 72px ${si}`,Tn(o,"-0.4px"),o.fillText("Hi, I'm Ankit.",72,1240),o.fillStyle=Va,o.font=`500 40px ${Un}`,Tn(o,"-0.2px");const f=Ki(o,Ga,72,1320,ai-144,52);o.font=`500 34px ${Un}`,o.fillText("Pune, India",72,f+8)}function PC(o){o.fillStyle=Si,o.font=`600 64px ${si}`,Tn(o,"-0.6px");let i=Ki(o,"He lives between the lawyers and the engineers.",90,180,ai-180,76);o.fillStyle="#3A3A3A",o.font=`400 34px ${Un}`,Tn(o,"-0.15px"),i=Ki(o,`Ankit Sharma is a ${Ga} at Amdocs in Pune. For more than a decade he has practiced open-source compliance — Protex, Hub, Code Centre, and FOSSology — turning license risk into something a release can ship.`,90,i+36,ai-180,50),i=Ki(o,"He is a Python developer and an intermediate web developer, comfortable with AI-assisted review. Most compliance work stalls between the two sides of a release. He stays in the middle.",90,i+16,ai-180,50),o.fillStyle=Si,o.font=`500 40px ${si}`,Tn(o,"-0.3px"),i=Ki(o,"“The best compliance review is the one developers don’t dread.”",90,i+48,ai-180-20,54),o.fillStyle=Va,o.font=`500 28px ${Un}`,Tn(o,"0.4px"),o.fillText("Depth",90,i+36),_S(o,oE.map(r=>`${r.name} ${r.value}`),90,i+56,ai-90)}function IC(o){[["10+","years in OSS compliance"],["4","companies, each deeper in"],["48h","to answer a release question"]].forEach((r,u)=>{const f=80+u*520;u&&(o.fillStyle=wr,o.fillRect(90,f,ai-180,2)),o.fillStyle=Si,o.font=`600 220px ${si}`,Tn(o,"-4px"),o.fillText(r[0],90,f+300),o.fillStyle=Va,o.font=`500 36px ${Un}`,Tn(o,"-0.2px"),o.textAlign="right";const d=r[1],h=520;o.font=`500 36px ${Un}`,o.measureText(d).width>h&&(o.font=`500 30px ${Un}`),o.fillText(d,ai-90,f+300),o.textAlign="left"})}function FC(o){const r=(kc-144-bc.length*340)/(bc.length-1);bc.forEach((u,f)=>{const d=72+f*(340+r);if(f&&(o.fillStyle=wr,o.fillRect(72,d-r/2,ai-144,2)),u.current){o.strokeStyle=Vc,o.lineWidth=4,o.strokeRect(90,d+18,96,96),o.fillStyle=Si,o.font=`600 64px ${si}`,o.textAlign="center",o.fillText(u.mark,72+132/2,d+132/2+22),o.textAlign="left";const S=[[90,d+18],[186,d+18],[90,d+132-18],[186,d+132-18]];for(const[_,x]of S)o.fillStyle="#FFFFFF",o.fillRect(_-7,x-7,14,14),o.strokeStyle=Vc,o.lineWidth=3,o.strokeRect(_-7,x-7,14,14)}else rm(o,72,d,132,132,28),o.fillStyle=gS,o.fill(),o.lineWidth=2,o.strokeStyle=wr,o.stroke(),o.fillStyle=Si,o.font=`600 60px ${si}`,o.textAlign="center",o.fillText(u.mark,72+132/2,d+132/2+22),o.textAlign="left";const h=240;o.fillStyle=Si;const g=ai-72-h;o.font=`600 42px ${si}`,Tn(o,"-0.4px"),o.measureText(u.title).width>g&&(o.font=`600 32px ${si}`),o.fillText(u.title,h,d+52),o.fillStyle=Va,o.font=`500 28px ${Un}`;const p=u.current?`${u.company} · ${u.when} · Current`:`${u.company} · ${u.when}`;o.fillText(p,h,d+96),o.fillStyle="#2A2A2A",o.font=`400 30px ${Un}`,Ki(o,u.body,h,d+156,ai-72-h,42)})}const fo=1.62,yx=5.2,zC=.9,Mx=1.8,BC=2.5;function HC(o,e,i,r,u){const f=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let d;try{d=new AC({canvas:o,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return u.current.onFail(),{dispose(){}}}d.outputColorSpace=ii,d.setClearColor(document.documentElement.dataset.theme==="dark"?1315860:16119285);const h=new MutationObserver(()=>{d.setClearColor(document.documentElement.dataset.theme==="dark"?1315860:16119285)});h.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]});const g=new dT,p=new qi(52,1,.3,220);p.rotation.order="YXZ";const S=[];let _=!0,x=0,T={yaw:0,pitch:0},C="",U=!1;const y={x:0,y:fo,z:8,yaw:0,pitch:0};let E=-1,D=!1,H=0,L=0,O=0,I=0,M=0;const N=new UT,it=new Oe,X=i.querySelector("#sel-hover"),Q=i.querySelector("#sel-box"),nt=[0,1,2,3].map(()=>{const b=document.createElement("div");return b.className="hd",b.hidden=!0,e.appendChild(b),b}),ht=document.createElement("button");ht.type="button",ht.className="go",ht.innerHTML='<span class="go-in">Open <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 8 L8 2 M3.5 2 H8 V6.5"/></svg></span>',ht.hidden=!0,e.appendChild(ht);const G=[],at=new mt,Y=.0032,W=.0018,gt=.92,et=document.createElement("div");et.className="way",et.hidden=!0,et.setAttribute("aria-hidden","true"),et.innerHTML='<div class="way-chip"><div class="way-dial"><svg class="way-rose" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="10.5" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="18" cy="18" r="1.6"/><path d="M18 2.4 21.2 7.6h-6.4Z"/><path d="M18 33.6 14.8 28.4h6.4Z"/><path d="M2.4 18 7.6 14.8v6.4Z"/><path d="M33.6 18 28.4 21.2v-6.4Z"/></svg><span class="way-arm"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 .4 8.8 6.6H1.2Z"/></svg></span></div><span class="way-label">Drag to look</span></div>',e.appendChild(et);function _t(b){for(;G.length<b;){const v=document.createElement("button");v.type="button",v.className="fl";const z=G.length;v.addEventListener("click",ct=>{ct.stopPropagation();const dt=St()[z];if(!dt)return;r.current.focus===dt.index&&(r.current.page==="works"?dt.group==="work":dt.group==="about")?u.current.onOpen(dt.group,dt.index):u.current.onFrame(dt.group,dt.index)}),e.appendChild(v),G.push(v)}}ht.addEventListener("click",b=>{b.stopPropagation();const v=wt();v&&u.current.onOpen(v.group,v.index)});function bt(b){const v=new MT(b);return v.colorSpace=ii,v.anisotropy=d.capabilities.getMaxAnisotropy(),v.needsUpdate=!0,v}function Vt(b,v,z,ct,K){const dt=b.width/b.height,yt=K,B=K*dt,ut=bt(b),At=new Cr(new Ol(B,yt),new $x({map:ut}));At.userData.frame=S.length,g.add(At);const P={mesh:At,texture:ut,group:v,index:z,w:B,h:yt,name:ct,anchor:{x:0,y:0,z:0,rot:0}};return S.push(P),P}function te(){const b=Wi(),v=S.filter(yt=>yt.group==="work"),z=S.filter(yt=>yt.group==="about");if(b){let yt=0;for(const B of v)w(B,{x:yt+B.w/2,y:1.55,z:-8,rot:0}),yt+=B.w+zC;yt=80;for(const B of z)w(B,{x:yt+B.w/2,y:1.85,z:-8,rot:0}),yt+=B.w+.45;return}const ct=Math.ceil(v.length/2);let K=-3.2;for(let yt=0;yt<ct;yt++){const B=v[yt];K-=B.w/2,w(B,{x:-yx,y:1.55,z:K,rot:Math.PI/2}),K-=B.w/2+Mx}K=-3.2;for(let yt=v.length-1;yt>=ct;yt--){const B=v[yt];K-=B.w/2,w(B,{x:yx,y:1.55,z:K,rot:-Math.PI/2}),K-=B.w/2+Mx}const dt=3.55;z.forEach((yt,B)=>{w(yt,{x:80+(B-1.5)*dt,y:1.9,z:0,rot:0})})}function w(b,v){b.anchor=v,b.mesh.position.set(v.x,v.y,v.z),b.mesh.rotation.set(0,v.rot,0)}function tt(b,v,z,ct=1.62){const K=Math.tan(p.fov*Math.PI/360),dt=p.aspect||1,yt=v/2*ct/K,B=dt<.9?1.34:1.2,ut=b/2*B/(K*dt);return Math.min(z,Math.max(yt,ut))}function Mt(b,v,z){const ct=Wi(),K=S.filter(B=>B.group==="work"),dt=S.filter(B=>B.group==="about");if(!z){const B=Mt(b,v,!0),ut=B.look[0]-B.pos[0],At=B.look[2]-B.pos[2],P=Math.hypot(ut,At)||1;return{pos:[B.pos[0]-ut/P*3.2,B.pos[1],B.pos[2]-At/P*3.2],look:B.look}}if(b==="about"&&dt.length){if(!ct&&v<0){const At=dt[dt.length-1].anchor.x-dt[0].anchor.x+dt[0].w,P=tt(At,dt[0].h,14,1.28),vt=(dt[0].anchor.x+dt[dt.length-1].anchor.x)/2;return{pos:[vt,fo,P],look:[vt,1.85,0]}}const B=dt[Math.max(0,Math.min(dt.length-1,v))]??dt[0],ut=tt(B.w,B.h,12,1.38);return{pos:[B.anchor.x,fo,B.anchor.z+ut],look:[B.anchor.x,B.anchor.y-.05,B.anchor.z]}}if(b==="works"&&K.length){if(!ct&&v<0){const xt=K.reduce((Lt,Ut)=>Math.min(Lt,Ut.anchor.z),0);return{pos:[0,fo,4.6],look:[0,1.7,xt]}}const B=K[Math.max(0,Math.min(K.length-1,v))]??K[0],ut=Math.sin(B.anchor.rot),At=Math.cos(B.anchor.rot),P=ct||B.anchor.rot===0?16:4.4,vt=tt(B.w,B.h,P,B.group==="work"&&B.anchor.rot===0?1.35:1.55);return{pos:[B.anchor.x+ut*vt,fo,B.anchor.z+At*vt],look:[B.anchor.x,B.anchor.y-.08,B.anchor.z]}}const yt=b==="practice"?160:b==="contact"?220:0;return{pos:[yt,fo,6],look:[yt,1.7,0]}}function Rt(b,v){const z=v[0]-b[0],ct=v[1]-b[1],K=v[2]-b[2];return{yaw:Math.atan2(-z,-K),pitch:Math.atan2(ct,Math.hypot(z,K))}}function Ct(){const b=r.current,v=Mt(b.page,b.focus,b.entered),z=Rt(v.pos,v.look);return{x:v.pos[0],y:v.pos[1],z:v.pos[2],yaw:z.yaw+T.yaw,pitch:z.pitch+T.pitch}}function Ht(b){const v=`${r.current.page}|${r.current.focus}|${r.current.entered}|${Wi()?1:0}`,z=C!==""&&C.split("|")[0]!==v.split("|")[0];v!==C&&(T={yaw:0,pitch:0},C=v);const ct=Ct(),dt=f||!U||z?1:1-Math.exp(-4.6*b);y.x+=(ct.x-y.x)*dt,y.y+=(ct.y-y.y)*dt,y.z+=(ct.z-y.z)*dt,y.yaw+=(ct.yaw-y.yaw)*dt,y.pitch+=(ct.pitch-y.pitch)*dt,U=!0,p.position.set(y.x,y.y,y.z),p.rotation.set(y.pitch,y.yaw,0)}function Nt(){const b=o.clientWidth||window.innerWidth,v=o.clientHeight||window.innerHeight;!b||!v||(d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.setSize(b,v,!1),p.aspect=b/v,p.updateProjectionMatrix(),te())}function St(){const b=r.current.page;return b==="works"?S.filter(v=>v.group==="work"):b==="about"?S.filter(v=>v.group==="about"):[]}function wt(){const b=r.current.page,v=r.current.focus;return v<0?null:b==="works"?S.find(z=>z.group==="work"&&z.index===v)??null:b==="about"?S.find(z=>z.group==="about"&&z.index===v)??null:null}function Jt(b){b.mesh.updateWorldMatrix(!0,!1);const v=b.w/2,z=b.h/2,ct=[new mt(-v,z,0),new mt(v,z,0),new mt(v,-z,0),new mt(-v,-z,0)],K=o.clientWidth,dt=o.clientHeight;return ct.map(yt=>{yt.applyMatrix4(b.mesh.matrixWorld);const B=yt.project(p);return{x:(B.x*.5+.5)*K,y:(-B.y*.5+.5)*dt,z:B.z}})}function ae(b){const v=new mt(Math.sin(b.anchor.rot),0,Math.cos(b.anchor.rot)),z=new mt(p.position.x-b.anchor.x,0,p.position.z-b.anchor.z);return v.dot(z)>.15}function Ye(){const b=St(),v=r.current.entered&&(r.current.page==="works"||r.current.page==="about");_t(b.length),G.forEach((K,dt)=>{if(!v||dt>=b.length){K.hidden=!0;return}const yt=b[dt];if(!ae(yt)){K.hidden=!0;return}const B=Jt(yt);if(B.some(vt=>vt.z>1)){K.hidden=!0;return}const ut=Math.atan2(B[1].y-B[0].y,B[1].x-B[0].x),At=Math.hypot(B[1].x-B[0].x,B[1].y-B[0].y);if(At<28){K.hidden=!0;return}const P=r.current.focus===yt.index;if(At<96&&!P&&E!==dt){K.hidden=!0;return}K.hidden=!1,K.textContent=yt.name,K.classList.toggle("on",P),K.style.maxWidth=`${Math.max(72,At)}px`,K.style.transform=`translate(${B[0].x}px, ${B[0].y}px) rotate(${ut}rad) translateY(-120%)`});const z=v?wt():null,ct=v&&E>=0?b[E]??null:null;if(pn(Q,z),pn(X,ct&&ct!==z?ct:null),z&&ae(z)){const K=Jt(z);nt.forEach((ut,At)=>{ut.hidden=!1,ut.style.transform=`translate(${K[At].x}px, ${K[At].y}px) translate(-50%, -50%)`});const dt=(K[3].x+K[2].x)/2,yt=(K[3].y+K[2].y)/2,B=Math.atan2(K[2].y-K[3].y,K[2].x-K[3].x);ht.hidden=z.group!=="work",ht.style.transform=`translate(${dt}px, ${yt}px) rotate(${B}rad) translate(-50%, 12px)`}else nt.forEach(K=>{K.hidden=!0}),ht.hidden=!0;nn()}function ye(b,v,z){at.set(b,v,z),at.project(p);const ct=o.clientWidth,K=o.clientHeight;return{x:(at.x*.5+.5)*ct,y:(-at.y*.5+.5)*K,z:at.z}}function Me(){const b=S.filter(vt=>vt.group==="work");if(b.length<2)return null;const v=b[0].anchor.y,z=(b[0].anchor.z+b[1].anchor.z)/2,ct=p.rotation.x,K=p.rotation.y,dt=Mt("works",-1,!0),yt=Rt(dt.pos,dt.look);p.rotation.set(yt.pitch,yt.yaw,0),p.updateMatrixWorld();const B=ye(0,v,z),ut=ye(-1.35,v,z),At=ye(1.35,v,z);p.rotation.set(ct,K,0),p.updateMatrixWorld();const P=Math.hypot(At.x-ut.x,At.y-ut.y);return B.z>1||P<88||P>460?null:{x:B.x,y:B.y,halfW:40,halfH:34}}function re(b,v,z){let ct=!1;for(let K=0,dt=z.length-1;K<z.length;dt=K++){const yt=z[K].x,B=z[K].y,ut=z[dt].x,At=z[dt].y;B>v!=At>v&&b<(ut-yt)*(v-B)/(At-B||1e-6)+yt&&(ct=!ct)}return ct}function en(b,v){if(!ae(v))return!1;const z=Jt(v);if(z.some(P=>P.z>1))return!1;const ct=z.map(P=>P.x),K=z.map(P=>P.y),dt=Math.max(...ct)-Math.min(...ct),yt=Math.max(...K)-Math.min(...K);if(dt<36&&yt<36||dt>o.clientWidth*1.35||yt>o.clientHeight*1.35)return!1;const B=b.halfW+18,ut=b.halfH+14;return[-1,-.5,0,.5,1].flatMap(P=>[-1,0,1].map(vt=>({x:b.x+P*B,y:b.y+vt*ut}))).some(P=>re(P.x,P.y,z))?!0:z.some(P=>Math.abs(P.x-b.x)<=B&&Math.abs(P.y-b.y)<=ut)}function Ze(b,v){const z=Me();if(!z)return!1;const ct=Mt("works",-1,!0),K=Rt(ct.pos,ct.look),dt=p.rotation.x,yt=p.rotation.y;p.rotation.set(K.pitch+v,K.yaw+b,0),p.updateMatrixWorld();const B=S.some(ut=>ut.group==="work"&&en(z,ut));return p.rotation.set(dt,yt,0),p.updateMatrixWorld(),B}function nn(){const v=r.current.entered&&r.current.page==="works"&&r.current.focus<0&&!Wi()?Me():null;if(!v){et.hidden=!0;return}et.hidden=!1,et.style.transform=`translate(${v.x}px, ${v.y}px) translate(-50%, -50%)`}function pn(b,v){if(!b)return;if(!v||!ae(v)){b.setAttribute("points","");return}const z=Jt(v);if(z.some(ct=>ct.z>1)){b.setAttribute("points","");return}b.setAttribute("points",z.map(ct=>`${ct.x.toFixed(1)},${ct.y.toFixed(1)}`).join(" "))}function mn(b,v){const z=o.getBoundingClientRect();it.x=(b-z.left)/z.width*2-1,it.y=-((v-z.top)/z.height)*2+1,N.setFromCamera(it,p);const ct=N.intersectObjects(St().map(dt=>dt.mesh));if(!ct.length)return null;const K=ct[0].object.userData.frame;return S[K]??null}function Z(b){r.current.entered&&(r.current.page==="practice"||r.current.page==="contact"||(D=!0,H=0,I=0,L=b.clientX,O=b.clientY,o.setPointerCapture?.(b.pointerId)))}function yn(b){if(!D){const B=r.current.entered?mn(b.clientX,b.clientY):null,ut=St();E=B?ut.indexOf(B):-1,o.classList.toggle("pointing",E>=0);return}const v=b.clientX-L,z=b.clientY-O;if(L=b.clientX,O=b.clientY,H+=Math.abs(v)+Math.abs(z),I+=v,H<6||Wi())return;const ct=r.current.page==="works"&&r.current.focus<0,K=T.yaw,dt=T.pitch;T.yaw-=v*(ct?Y:.0024),T.pitch-=z*W;const yt=ct?gt:.55;if(T.yaw=Math.max(-yt,Math.min(yt,T.yaw)),T.pitch=Math.max(-.35,Math.min(.35,T.pitch)),ct&&Ze(T.yaw,T.pitch)){let B=K,ut=T.yaw;for(let vt=0;vt<10;vt++){const xt=(B+ut)/2;Ze(xt,dt)?ut=xt:B=xt}let At=dt,P=T.pitch;for(let vt=0;vt<10;vt++){const xt=(At+P)/2;Ze(B,xt)?P=xt:At=xt}T.yaw=B,T.pitch=At}}function Ue(b){if(D){if(D=!1,H<8){const v=mn(b.clientX,b.clientY);if(!v)return;r.current.focus===v.index&&(r.current.page==="works"&&v.group==="work"||r.current.page==="about"&&v.group==="about")?u.current.onOpen(v.group,v.index):u.current.onFrame(v.group,v.index);return}Wi()&&Math.abs(I)>36&&u.current.onStep(I<0?1:-1)}}function Pe(b){const v=r.current.page;if(!r.current.entered||v==="practice"||v==="contact"||b.target?.closest?.(".panel, .note"))return;b.preventDefault(),M+=b.deltaY;const z=Math.abs(b.deltaY)>40?40:80;if(Math.abs(M)<z)return;const ct=M>0?1:-1;M=0,u.current.onStep(ct)}function Ft(){Nt()}let Ie=performance.now();function $t(b){if(!_)return;const v=Math.min(.05,(b-Ie)/1e3);Ie=b,Ht(v),d.render(g,p),Ye(),x=requestAnimationFrame($t)}o.addEventListener("pointerdown",Z),o.addEventListener("pointermove",yn),window.addEventListener("pointerup",Ue),window.addEventListener("wheel",Pe,{passive:!1}),window.addEventListener("resize",Ft);function se(b){console.error(b),u.current.onFail()}return(async()=>{try{const b=await GC();if(await Promise.race([document.fonts.ready,new Promise(dt=>window.setTimeout(dt,2200))]),!_)return;Al.forEach((dt,yt)=>{Vt(wC(dt,yt),"work",yt,dt.name,BC)}),Jh.forEach((dt,yt)=>{const B=LC(yt,b),ut=3.2*(B.height/kc);Vt(B,"about",yt,dt,ut)}),Nt();const v=r.current.page,z=r.current.focus,ct=Mt(v,z,!1),K=Rt(ct.pos,ct.look);y.x=ct.pos[0],y.y=ct.pos[1],y.z=ct.pos[2],y.yaw=K.yaw,y.pitch=K.pitch,C=`${v}|${z}|false|${Wi()?1:0}`,x=requestAnimationFrame($t)}catch(b){se(b)}})(),{dispose(){_=!1,cancelAnimationFrame(x),o.removeEventListener("pointerdown",Z),o.removeEventListener("pointermove",yn),window.removeEventListener("pointerup",Ue),window.removeEventListener("wheel",Pe),window.removeEventListener("resize",Ft),h.disconnect(),et.remove();for(const b of S)b.texture.dispose(),b.mesh.geometry.dispose(),b.mesh.material.dispose();d.dispose(),e.replaceChildren()}}}function GC(){return new Promise(o=>{const e=new Image;e.onload=()=>o(e),e.onerror=()=>o(null),e.src="/portrait.jpg"})}const kp=q.jsx("svg",{viewBox:"0 0 18 20","aria-hidden":"true",children:q.jsx("path",{d:"M1.2 1.1 1.2 15.6 5.4 12.2 8.5 19.1 11.2 17.8 8.1 11.1 14.6 11.1 Z"})});function VC(){const o=Tv(window.location.hash),e=ie.useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches),[i,r]=ie.useState(o?.page??"about"),[u,f]=ie.useState(()=>vl(o?.page??"about")),[d,h]=ie.useState(!!o||e.current),[g,p]=ie.useState(!o&&!e.current),[S,_]=ie.useState(!1),[x,T]=ie.useState(!1),[C,U]=ie.useState(()=>o?.page==="works"),[y,E]=ie.useState(!1),[D,H]=ie.useState(o?.caseId??Qn[0].id),[L,O]=ie.useState(Wi),[I,M]=ie.useState(""),[N,it]=ie.useState(!1),[X,Q]=ie.useState(()=>document.documentElement.dataset.theme==="dark"?"dark":"light"),nt=ie.useRef({page:i,focus:u,entered:d});nt.current={page:i,focus:u,entered:d};const ht=ie.useRef(i);ht.current=i;const G=ie.useRef(C);G.current=C;const at=ie.useRef(D);at.current=D;const Y=ie.useRef(null),W=ie.useRef(null),gt=ie.useRef(null),et=ie.useRef(null),_t=ie.useRef(0),bt=ie.useRef({onFrame:()=>{},onOpen:()=>{},onStep:()=>{},onFail:()=>{}}),Vt=ie.useRef({enter:()=>{},go:(Nt,St)=>{},step:Nt=>{}});function te(){nt.current.entered||(_(!0),window.setTimeout(()=>{p(!1),h(!0)},e.current?0:420))}function w(Nt,St){window.clearTimeout(_t.current),U(Nt==="works");const wt=St??vl(Nt),Jt=()=>{r(Nt),f(wt);const ae=Nt==="practice"?`#practice/${at.current}`:`#${Nt}`;history.replaceState(null,"",ae)};if(Nt===ht.current){f(wt);return}if(e.current){Jt();return}T(!0),_t.current=window.setTimeout(()=>{Jt(),requestAnimationFrame(()=>requestAnimationFrame(()=>T(!1)))},200)}function tt(Nt){U(!1);const St=ht.current;if(St==="practice"){H(Jt=>{const ae=Qn.findIndex(Me=>Me.id===Jt),Ye=Math.max(0,Math.min(Qn.length-1,ae+Nt)),ye=Qn[Ye].id;return history.replaceState(null,"",`#practice/${ye}`),ye});return}if(St!=="works"&&St!=="about")return;const wt=St==="works"?Al.length:Jh.length;f(Jt=>{const ae=Wi()?0:-1;return St==="works"&&Nt>0&&Jt===wt-1?ae:Math.max(ae,Math.min(wt-1,Jt+Nt))})}Vt.current={enter:te,go:w,step:tt},bt.current.onFrame=(Nt,St)=>f(St),bt.current.onOpen=(Nt,St)=>{if(Nt!=="work")return;const wt=Al[St]?.dest;wt&&(wt.caseId&&(at.current=wt.caseId,H(wt.caseId)),w(wt.page,wt.focus))},bt.current.onStep=Nt=>tt(Nt),bt.current.onFail=()=>{E(!0),h(!0),p(!1)},ie.useEffect(()=>{const Nt=Y.current,St=W.current,wt=gt.current;if(!Nt||!St||!wt||y)return;const Jt=HC(Nt,St,wt,nt,bt);return()=>Jt.dispose()},[y]),ie.useEffect(()=>{const Nt=()=>{const St=Tv(window.location.hash);St&&(r(St.page),h(!0),p(!1),U(St.page==="works"),St.caseId&&H(St.caseId),f(vl(St.page)))};return window.addEventListener("hashchange",Nt),()=>window.removeEventListener("hashchange",Nt)},[]),ie.useEffect(()=>{const Nt=wt=>{const Jt=wt.target?.tagName;if(!(Jt==="INPUT"||Jt==="TEXTAREA"||Jt==="SELECT")){if(!nt.current.entered){(wt.key==="Enter"||wt.key===" ")&&(wt.preventDefault(),Vt.current.enter());return}if(wt.key==="Escape"){if(G.current){Mt();return}nt.current.page==="practice"||nt.current.page==="contact"?Vt.current.go("about"):f(vl(nt.current.page));return}(wt.key==="ArrowRight"||wt.key==="ArrowDown")&&Vt.current.step(1),(wt.key==="ArrowLeft"||wt.key==="ArrowUp")&&Vt.current.step(-1)}},St=()=>O(Wi());return window.addEventListener("keydown",Nt),window.addEventListener("resize",St),()=>{window.removeEventListener("keydown",Nt),window.removeEventListener("resize",St)}},[]),ie.useEffect(()=>{document.body.classList.toggle("fine",window.matchMedia("(pointer: fine)").matches&&!y),document.body.classList.toggle("fallback",y);const Nt=Jt=>{et.current?.style.setProperty("--x",`${Jt.clientX}px`),et.current?.style.setProperty("--y",`${Jt.clientY}px`),it(!0)},St=()=>et.current?.classList.add("click"),wt=()=>et.current?.classList.remove("click");return window.addEventListener("pointermove",Nt),window.addEventListener("pointerdown",St),window.addEventListener("pointerup",wt),()=>{document.body.classList.remove("fine","fallback"),window.removeEventListener("pointermove",Nt),window.removeEventListener("pointerdown",St),window.removeEventListener("pointerup",wt)}},[y]),ie.useEffect(()=>{d&&M(i==="works"?u<0?"Overview of the work":Al[u]?.name??"Works":i==="about"?u<0?"About":Jh[u]??"About":i==="practice"?Qn.find(Nt=>Nt.id===D)?.title??"Practice":"Contact")},[d,i,u,D]);function Mt(){U(!1)}function Rt(Nt){document.documentElement.dataset.theme=Nt,document.documentElement.style.colorScheme=Nt,document.querySelector('meta[name="theme-color"]')?.setAttribute("content",Nt==="dark"?"#141414":"#F5F5F5");try{localStorage.setItem("ankit-theme",Nt)}catch{}Q(Nt)}const Ct=Mv.find(Nt=>Nt.id===i)?.title??"About",Ht=Qn.find(Nt=>Nt.id===D)??Qn[0];return q.jsxs("div",{className:y?"gallery failed":"gallery",children:[q.jsx("canvas",{ref:Y,className:"scene","aria-hidden":y}),q.jsxs("svg",{ref:gt,className:"sel","aria-hidden":"true",children:[q.jsx("polygon",{id:"sel-hover",points:""}),q.jsx("polygon",{id:"sel-box",points:""})]}),q.jsx("div",{ref:W,className:"labels"}),q.jsx("div",{className:x?"veil on":"veil","aria-hidden":"true"}),q.jsxs("button",{className:"brand",type:"button",onClick:()=>w("about",vl("about")),children:["Ankit Sharma ",q.jsxs("span",{children:["/ ",Ct]})]}),q.jsxs("a",{className:d&&(i==="about"||i==="contact")?"mail on":"mail",href:`mailto:${ca}`,children:[q.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[q.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),q.jsx("path",{d:"m4 7 8 6 8-6"})]}),q.jsx("span",{className:"sr",children:"Email Ankit Sharma"})]}),d&&i==="works"&&!y?q.jsx("button",{className:C?"works-help on":"works-help",type:"button","aria-pressed":C,"aria-label":"How this works",onClick:()=>U(Nt=>!Nt),children:"?"}):null,q.jsx("p",{className:"sr","aria-live":"polite",children:I}),q.jsx(YC,{}),y?q.jsx(qC,{}):null,q.jsx(XC,{open:d&&i==="practice"&&!y,studyId:Ht.id,onPick:Nt=>{H(Nt),history.replaceState(null,"",`#practice/${Nt}`)}}),q.jsx(WC,{open:d&&i==="contact"&&!y}),q.jsxs("aside",{className:C&&i==="works"?"note on":"note","aria-label":"How this works",children:[q.jsx("span",{className:"env-back","aria-hidden":"true"}),q.jsx("div",{className:"slot",children:q.jsxs("div",{className:"letter",children:[q.jsx("h2",{children:"How this works"}),L?q.jsxs("p",{children:[q.jsx("b",{children:"Drag"})," left or right to move from frame to frame. ",q.jsx("b",{children:"Tap"})," a frame to bring it forward."]}):q.jsxs(q.Fragment,{children:[q.jsxs("p",{children:[q.jsx("b",{children:"Scroll"})," or use the ",q.jsx("b",{children:"arrow keys"})," to walk from frame to frame."]}),q.jsxs("p",{children:[q.jsx("b",{children:"Click"})," a frame to step up to it. ",q.jsx("b",{children:"Drag"})," left or right to look along both walls, ",q.jsx("b",{children:"Esc"})," to step back."]})]}),q.jsxs("p",{children:[q.jsx("b",{children:"Open"})," under a frame reads that piece of the practice."]}),q.jsxs("div",{className:"sign",children:[q.jsxs("div",{children:["Ankit Sharma",q.jsx("span",{children:Ga})]}),q.jsx("span",{className:"mark","aria-hidden":"true",children:"A"})]})]})}),q.jsx("div",{className:"env-front",children:q.jsx("button",{className:"note-ok",type:"button",onClick:Mt,children:"Got it"})})]}),q.jsx("nav",{className:"dock","aria-label":"Sections",children:q.jsxs("div",{className:"bar",children:[Mv.map(Nt=>q.jsx("button",{className:"tab",type:"button","aria-current":i===Nt.id?"page":void 0,onClick:()=>w(Nt.id),children:Nt.title},Nt.id)),q.jsx("span",{className:"sep","aria-hidden":"true"}),q.jsx("button",{className:"help theme",type:"button","aria-pressed":X==="dark","aria-label":X==="dark"?"Switch to light mode":"Switch to dark mode",onClick:()=>Rt(X==="dark"?"light":"dark"),children:X==="dark"?"Light":"Dark"})]})}),g?q.jsx(kC,{leaving:S,onEnter:te}):null,d&&!y?q.jsxs("div",{ref:et,className:N?"cur you on":"cur you","aria-hidden":"true",children:[kp,q.jsx("b",{children:"You"})]}):null]})}function kC({onEnter:o,leaving:e}){const[i,r]=ie.useState({w:0,h:0,show:!1}),[u,f]=ie.useState(""),[d,h]=ie.useState(""),[g,p]=ie.useState("name"),[S,_]=ie.useState({x:24,y:36}),[x,T]=ie.useState({x:0,y:0,on:!1}),[C,U]=ie.useState(!1),[y,E]=ie.useState(5),D=ie.useRef([]),H=ie.useRef(o);H.current=o,ie.useEffect(()=>{let O=5;const I=window.setInterval(()=>{if(O-=1,O<=0){window.clearInterval(I),H.current();return}E(O)},1e3);return()=>window.clearInterval(I)},[]),ie.useEffect(()=>{const O=window.matchMedia("(prefers-reduced-motion: reduce)").matches,I=Math.min(window.innerWidth*.78,920),M=Math.min(Math.max(220,window.innerHeight*.38),380),N=(window.innerWidth-I)/2,it=(window.innerHeight-M)/2-8,X=(G,at)=>{D.current.push(window.setTimeout(at,G))};if(O){r({w:I,h:M,show:!0}),f("Ankit Sharma"),h(Ga),p("none"),_({x:window.innerWidth*.62,y:window.innerHeight*.58});return}_({x:N,y:it}),X(240,()=>r({w:0,h:0,show:!0}));const Q=performance.now()+320;let nt=0;const ht=G=>{const at=Math.min(1,(G-Q)/680),Y=1-(1-at)**3;r({w:I*Y,h:M*Y,show:!0}),_({x:N+I*Y,y:it+M*Y}),at<1&&(nt=requestAnimationFrame(ht))};return X(320,()=>{nt=requestAnimationFrame(ht)}),X(1120,()=>{p("name"),Ex("Ankit Sharma",38,f,D.current,()=>{p("role"),Ex(Ga,26,h,D.current,()=>{p("none"),U(!0),_({x:window.innerWidth/2,y:window.innerHeight/2}),X(180,()=>U(!1))})})}),()=>{cancelAnimationFrame(nt),D.current.forEach(G=>window.clearTimeout(G))}},[]);const L=`${Math.round(i.w)} × ${Math.round(i.h)}`;return q.jsxs("div",{className:e?"intro out":"intro",onClick:o,onPointerMove:O=>T({x:O.clientX,y:O.clientY,on:!0}),children:[q.jsxs("div",{className:i.show?"iframe show":"iframe",style:{width:i.w,height:i.h},"aria-hidden":"true",children:[q.jsx("span",{className:"flabel",children:"Ankit Sharma"}),q.jsx("i",{className:"hd-abs tl"}),q.jsx("i",{className:"hd-abs tr"}),q.jsx("i",{className:"hd-abs bl"}),q.jsx("i",{className:"hd-abs br"}),q.jsxs("div",{className:"itext",children:[q.jsxs("strong",{children:[u,g==="name"?q.jsx("i",{className:"caret"}):null]}),q.jsxs("em",{children:[d,g==="role"?q.jsx("i",{className:"caret"}):null]})]}),i.show?q.jsx("span",{className:"isize",children:L}):null]}),q.jsxs("div",{className:C?"cur ankit click":"cur ankit on",style:{"--x":`${S.x}px`,"--y":`${S.y}px`},children:[kp,q.jsx("b",{children:"Ankit"})]}),q.jsxs("div",{className:x.on?"cur you on":"cur you",style:{"--x":`${x.x||window.innerWidth*.72}px`,"--y":`${x.y||window.innerHeight*.7}px`},children:[kp,q.jsx("b",{children:"You"})]}),q.jsx("button",{className:"skip",type:"button","aria-label":`About opens in ${y} seconds`,onClick:O=>{O.stopPropagation(),o()},children:y})]})}function Ex(o,e,i,r,u){let f=0;const d=()=>{f+=1,i(o.slice(0,f)),f<o.length?r.push(window.setTimeout(d,e)):u()};r.push(window.setTimeout(d,e))}function XC({open:o,studyId:e,onPick:i}){const r=Qn.find(d=>d.id===e)??Qn[0],u=Qn.findIndex(d=>d.id===r.id),f=Qn[u+1];return q.jsxs("section",{className:o?"panel on":"panel","aria-label":"Practice",hidden:!o,children:[q.jsx("span",{className:"flabel",children:"Practice"}),q.jsx("i",{className:"hd-abs tl"}),q.jsx("i",{className:"hd-abs tr"}),q.jsx("i",{className:"hd-abs bl"}),q.jsx("i",{className:"hd-abs br"}),q.jsxs("div",{className:"cs",children:[q.jsxs("aside",{className:"idx",children:[q.jsxs("div",{className:"idx-head",children:[q.jsx("h2",{children:"Practice"}),q.jsx("p",{children:"Work you can put on a release checklist."})]}),q.jsx("ul",{className:"list",children:Qn.map(d=>q.jsx("li",{children:q.jsxs("button",{className:"it",type:"button","aria-current":d.id===r.id,onClick:()=>i(d.id),children:[q.jsx("span",{className:"n",children:d.n}),q.jsxs("span",{children:[q.jsx("b",{children:d.title}),q.jsx("small",{children:d.small})]})]})},d.id))})]}),q.jsx("div",{className:"view",children:q.jsxs("article",{className:"case",children:[q.jsxs("div",{className:"eyebrow",children:["Case ",r.n," ",q.jsx("i",{children:r.small})]}),q.jsx("h1",{children:r.title}),q.jsx("p",{className:"lede",children:r.lede}),q.jsx("p",{className:"intro-copy",children:r.intro}),q.jsx("dl",{className:"facts",children:r.facts.map(d=>q.jsxs("div",{children:[q.jsx("dt",{children:d.dt}),q.jsxs("dd",{children:[d.dd,d.small?q.jsx("small",{children:d.small}):null]})]},d.dt))}),q.jsxs("section",{className:"blk",children:[q.jsx("h3",{children:"The work"}),q.jsxs("div",{children:[q.jsx("ul",{className:"pts",children:r.points.map(d=>q.jsx("li",{children:d},d))}),q.jsx("div",{className:"chips",children:r.chips.map(d=>q.jsx("span",{className:"chip",children:d},d))})]})]}),q.jsxs("div",{className:"close-row",children:[q.jsx("p",{children:r.close}),f?q.jsxs("button",{className:"btn",type:"button",onClick:()=>i(f.id),children:["Next · ",f.title]}):q.jsx("a",{className:"btn dark",href:`mailto:${ca}`,children:"Email Ankit"})]}),q.jsx("div",{className:"faq",children:bx.map(d=>q.jsxs("details",{children:[q.jsx("summary",{children:d.q}),q.jsx("p",{children:d.a})]},d.q))})]})})]})]})}function WC({open:o}){const[e,i]=ie.useState("time"),r=ie.useRef(fE(8)).current,[u,f]=ie.useState(r[0]??""),[d,h]=ie.useState(Ev[0]),[g,p]=ie.useState(""),[S,_]=ie.useState(""),[x,T]=ie.useState(""),[C,U]=ie.useState(""),[y,E]=ie.useState(""),D=ie.useRef(null);ie.useEffect(()=>{const O=D.current;if(!O||!o)return;const I=O.querySelector(`[data-v="${e}"]`),M=O.querySelector(".seg-thumb");!I||!M||(M.style.width=`${I.offsetWidth}px`,M.style.transform=`translateX(${I.offsetLeft}px)`)},[e,o]);function H(){const I=`Hello Ankit,

I would like to talk on ${u?`${Ac(u,{weekday:"long",day:"numeric",month:"long"})} at ${d} IST`:d}.

Nothing is booked until this email is sent.
`;window.location.href=`mailto:${ca}?subject=${encodeURIComponent("A time to talk")}&body=${encodeURIComponent(I)}`}function L(O){if(O.preventDefault(),!g.trim()){E("Add your name.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(S)){E("Add an email like name@site.com.");return}if(!x){E("Pick what you need.");return}E("");const I=`Name: ${g.trim()}
Email: ${S.trim()}
Need: ${x}

${C.trim()}`;window.location.href=`mailto:${ca}?subject=${encodeURIComponent(`Note from ${g.trim()}`)}&body=${encodeURIComponent(I)}`}return q.jsxs("section",{className:o?"panel on":"panel","aria-label":"Contact",hidden:!o,children:[q.jsx("span",{className:"flabel",children:"Contact"}),q.jsx("i",{className:"hd-abs tl"}),q.jsx("i",{className:"hd-abs tr"}),q.jsx("i",{className:"hd-abs bl"}),q.jsx("i",{className:"hd-abs br"}),q.jsxs("div",{className:"c-scroll",children:[q.jsxs("div",{className:"c-head",children:[q.jsxs("div",{children:[q.jsx("h2",{children:"Have a release to clear?"}),q.jsx("p",{children:"Consultations, pre-release clearance, or a Python sprint. Suggest a time, or send a note."})]}),q.jsx("a",{className:"mail-inline",href:`mailto:${ca}`,children:ca})]}),q.jsx("div",{className:"mode",children:q.jsxs("div",{className:"seg",ref:D,role:"tablist","aria-label":"How to get in touch",children:[q.jsx("span",{className:"seg-thumb","aria-hidden":"true"}),q.jsx("button",{type:"button",role:"tab","data-v":"time","aria-selected":e==="time",onClick:()=>i("time"),children:"Suggest a time"}),q.jsx("button",{type:"button",role:"tab","data-v":"note","aria-selected":e==="note",onClick:()=>i("note"),children:"Send a note"})]})}),e==="time"?q.jsxs("div",{className:"time-pane",children:[q.jsx("div",{className:"days",children:r.map(O=>q.jsxs("button",{className:"day",type:"button","aria-pressed":O===u,onClick:()=>f(O),children:[Ac(O,{weekday:"short"}),q.jsx("small",{children:Ac(O,{day:"numeric",month:"short"})})]},O))}),q.jsx("h3",{children:"Time, India Standard Time"}),q.jsx("div",{className:"times",children:Ev.map(O=>q.jsx("button",{className:"time",type:"button","aria-pressed":O===d,onClick:()=>h(O),children:O},O))}),q.jsx("button",{className:"send",type:"button",onClick:H,children:"Email this time"}),q.jsxs("p",{className:"hint",children:["This opens your email to ",ca,". Nothing is held on a calendar until you send it. Replies usually land within 48 hours."]})]}):q.jsxs("form",{className:"note-pane",onSubmit:L,children:[q.jsxs("div",{className:"fields",children:[q.jsxs("div",{className:"field",children:[q.jsx("label",{htmlFor:"note-name",children:"Your name"}),q.jsx("input",{id:"note-name",value:g,onChange:O=>p(O.target.value),autoComplete:"name",maxLength:80})]}),q.jsxs("div",{className:"field",children:[q.jsx("label",{htmlFor:"note-email",children:"Your email"}),q.jsx("input",{id:"note-email",value:S,onChange:O=>_(O.target.value),autoComplete:"email",inputMode:"email",maxLength:120})]}),q.jsxs("div",{children:[q.jsx("span",{className:"legend",children:"What do you need"}),q.jsx("div",{className:"needs",style:{marginTop:8},children:lE.map(O=>q.jsx("button",{className:"need",type:"button","aria-pressed":x===O,onClick:()=>T(O),children:O},O))})]}),q.jsxs("div",{className:"field",children:[q.jsx("label",{htmlFor:"note-body",children:"About the release"}),q.jsx("textarea",{id:"note-body",value:C,onChange:O=>U(O.target.value),maxLength:800,placeholder:"What is shipping, and what is in the way"})]})]}),y?q.jsx("p",{className:"err",children:y}):null,q.jsx("button",{className:"send",type:"submit",children:"Send note"}),q.jsx("p",{className:"hint",children:"The note opens in your email app, addressed to Ankit. Pune, India."})]})]})]})}function qC(){return q.jsxs("main",{className:"fallback",children:[q.jsx("img",{className:"hero-img",src:"/portrait.jpg",alt:"Illustrated portrait of Ankit Sharma"}),q.jsx("h1",{children:"Ankit Sharma"}),q.jsxs("p",{className:"role",children:[Ga," · OSS compliance · Pune"]}),q.jsx("p",{children:"This browser could not start the 3D gallery. The same work is here as a page."}),q.jsxs("section",{children:[q.jsx("h2",{children:"About"}),q.jsxs("p",{children:["Ankit Sharma is a ",Ga," at Amdocs, based in Pune. For more than a decade he has practiced open-source compliance — Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology — turning license risk into something a release can ship."]}),q.jsx("p",{children:"“The best compliance review is the one developers don’t dread.”"})]}),q.jsxs("section",{children:[q.jsx("h2",{children:"Experience"}),bc.map(o=>q.jsxs("article",{children:[q.jsx("h3",{children:o.title}),q.jsxs("p",{className:"quiet",children:[o.company," · ",o.when]}),q.jsx("p",{children:o.body})]},o.company))]}),q.jsxs("section",{children:[q.jsx("h2",{children:"Practice"}),Qn.map(o=>q.jsxs("article",{children:[q.jsx("h3",{children:o.title}),q.jsx("p",{children:o.intro})]},o.id)),q.jsx("ol",{children:Wp.map(o=>q.jsxs("li",{children:[q.jsxs("b",{children:[o.title,"."]})," ",o.body]},o.n))})]}),q.jsxs("section",{children:[q.jsx("h2",{children:"Off the desk"}),Tx.map(o=>q.jsxs("article",{children:[q.jsx("h3",{children:o.title}),q.jsx("p",{children:o.body})]},o.title))]}),q.jsxs("section",{children:[q.jsx("h2",{children:"Contact"}),q.jsx("p",{children:q.jsx("a",{href:`mailto:${ca}`,children:ca})}),q.jsx("p",{className:"quiet",children:"Pune, India · replies within 48 hours"})]})]})}function YC(){return q.jsxs("div",{className:"sr",children:[q.jsxs("h1",{children:["Ankit Sharma, ",Ga]}),q.jsxs("p",{children:["Open-source compliance, Python, and AI-assisted review. Pune, India. ",ca,"."]}),Al.map(o=>q.jsxs("p",{children:[o.name,". ",o.body]},o.name)),Qn.map(o=>q.jsxs("p",{children:[o.title,". ",o.intro]},o.id)),bx.map(o=>q.jsxs("p",{children:[o.q," ",o.a]},o.q))]})}function ZC(){return q.jsx(VC,{})}sE.createRoot(document.getElementById("root")).render(q.jsx(ie.StrictMode,{children:q.jsx(ZC,{})}));
