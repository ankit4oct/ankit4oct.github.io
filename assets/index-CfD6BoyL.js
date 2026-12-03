(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var vh={exports:{}},gl={};var pv;function jM(){if(pv)return gl;pv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:d,ref:u!==void 0?u:null,props:f}}return gl.Fragment=e,gl.jsx=i,gl.jsxs=i,gl}var mv;function JM(){return mv||(mv=1,vh.exports=jM()),vh.exports}var W=JM(),xh={exports:{}},fe={};var gv;function $M(){if(gv)return fe;gv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),T=Symbol.iterator;function R(w){return w===null||typeof w!="object"?null:(w=T&&w[T]||w["@@iterator"],typeof w=="function"?w:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,M={};function D(w,$,Mt){this.props=w,this.context=$,this.refs=M,this.updater=Mt||U}D.prototype.isReactComponent={},D.prototype.setState=function(w,$){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,$,"setState")},D.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function z(){}z.prototype=D.prototype;function L(w,$,Mt){this.props=w,this.context=$,this.refs=M,this.updater=Mt||U}var O=L.prototype=new z;O.constructor=L,S(O,D.prototype),O.isPureReactComponent=!0;var P=Array.isArray;function y(){}var N={H:null,A:null,T:null,S:null},nt=Object.prototype.hasOwnProperty;function k(w,$,Mt){var Rt=Mt.ref;return{$$typeof:o,type:w,key:$,ref:Rt!==void 0?Rt:null,props:Mt}}function K(w,$){return k(w.type,$,w.props)}function et(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function dt(w){var $={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(Mt){return $[Mt]})}var H=/\/+/g;function it(w,$){return typeof w=="object"&&w!==null&&w.key!=null?dt(""+w.key):$.toString(36)}function Y(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(y,y):(w.status="pending",w.then(function($){w.status==="pending"&&(w.status="fulfilled",w.value=$)},function($){w.status==="pending"&&(w.status="rejected",w.reason=$)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function X(w,$,Mt,Rt,Ct){var kt=typeof w;(kt==="undefined"||kt==="boolean")&&(w=null);var Dt=!1;if(w===null)Dt=!0;else switch(kt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(w.$$typeof){case o:case e:Dt=!0;break;case x:return Dt=w._init,X(Dt(w._payload),$,Mt,Rt,Ct)}}if(Dt)return Ct=Ct(w),Dt=Rt===""?"."+it(w,0):Rt,P(Ct)?(Mt="",Dt!=null&&(Mt=Dt.replace(H,"$&/")+"/"),X(Ct,$,Mt,"",function(ee){return ee})):Ct!=null&&(et(Ct)&&(Ct=K(Ct,Mt+(Ct.key==null||w&&w.key===Ct.key?"":(""+Ct.key).replace(H,"$&/")+"/")+Dt)),$.push(Ct)),1;Dt=0;var _t=Rt===""?".":Rt+":";if(P(w))for(var Nt=0;Nt<w.length;Nt++)Rt=w[Nt],kt=_t+it(Rt,Nt),Dt+=X(Rt,$,Mt,kt,Ct);else if(Nt=R(w),typeof Nt=="function")for(w=Nt.call(w),Nt=0;!(Rt=w.next()).done;)Rt=Rt.value,kt=_t+it(Rt,Nt++),Dt+=X(Rt,$,Mt,kt,Ct);else if(kt==="object"){if(typeof w.then=="function")return X(Y(w),$,Mt,Rt,Ct);throw $=String(w),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function ht(w,$,Mt){if(w==null)return w;var Rt=[],Ct=0;return X(w,Rt,"","",function(kt){return $.call(Mt,kt,Ct++)}),Rt}function tt(w){if(w._status===-1){var $=w._result,Mt=$();Mt.then(function(Rt){(w._status===0||w._status===-1)&&(w._status=1,w._result=Rt,Mt.status===void 0&&(Mt.status="fulfilled",Mt.value=Rt))},function(Rt){(w._status===0||w._status===-1)&&(w._status=2,w._result=Rt,Mt.status===void 0&&(Mt.status="rejected",Mt.reason=Rt))}),w._status===-1&&(w._status=0,w._result=Mt)}if(w._status===1)return w._result.default;throw w._result}var gt=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var $=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent($))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function bt(w){var $=N.T,Mt={};Mt.types=$!==null?$.types:null,N.T=Mt;try{var Rt=w(),Ct=N.S;Ct!==null&&Ct(Mt,Rt),typeof Rt=="object"&&Rt!==null&&typeof Rt.then=="function"&&Rt.then(y,gt)}catch(kt){gt(kt)}finally{$!==null&&Mt.types!==null&&($.types=Mt.types),N.T=$}}function Wt(w){var $=N.T;if($!==null){var Mt=$.types;Mt===null?$.types=[w]:Mt.indexOf(w)===-1&&Mt.push(w)}else bt(Wt.bind(null,w))}var ne={map:ht,forEach:function(w,$,Mt){ht(w,function(){$.apply(this,arguments)},Mt)},count:function(w){var $=0;return ht(w,function(){$++}),$},toArray:function(w){return ht(w,function($){return $})||[]},only:function(w){if(!et(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return fe.Activity=_,fe.Children=ne,fe.Component=D,fe.Fragment=i,fe.Profiler=u,fe.PureComponent=L,fe.StrictMode=r,fe.Suspense=g,fe.ViewTransition=v,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,fe.__COMPILER_RUNTIME={__proto__:null,c:function(w){return N.H.useMemoCache(w)}},fe.addTransitionType=Wt,fe.cache=function(w){return function(){return w.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(w,$,Mt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var Rt=S({},w.props),Ct=w.key;if($!=null)for(kt in $.key!==void 0&&(Ct=""+$.key),$)!nt.call($,kt)||kt==="key"||kt==="__self"||kt==="__source"||kt==="ref"&&$.ref===void 0||(Rt[kt]=$[kt]);var kt=arguments.length-2;if(kt===1)Rt.children=Mt;else if(1<kt){for(var Dt=Array(kt),_t=0;_t<kt;_t++)Dt[_t]=arguments[_t+2];Rt.children=Dt}return k(w.type,Ct,Rt)},fe.createContext=function(w){return w={$$typeof:d,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},fe.createElement=function(w,$,Mt){var Rt,Ct={},kt=null;if($!=null)for(Rt in $.key!==void 0&&(kt=""+$.key),$)nt.call($,Rt)&&Rt!=="key"&&Rt!=="__self"&&Rt!=="__source"&&(Ct[Rt]=$[Rt]);var Dt=arguments.length-2;if(Dt===1)Ct.children=Mt;else if(1<Dt){for(var _t=Array(Dt),Nt=0;Nt<Dt;Nt++)_t[Nt]=arguments[Nt+2];Ct.children=_t}if(w&&w.defaultProps)for(Rt in Dt=w.defaultProps,Dt)Ct[Rt]===void 0&&(Ct[Rt]=Dt[Rt]);return k(w,kt,Ct)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(w){return{$$typeof:h,render:w}},fe.isValidElement=et,fe.lazy=function(w){return{$$typeof:x,_payload:{_status:-1,_result:w},_init:tt}},fe.memo=function(w,$){return{$$typeof:p,type:w,compare:$===void 0?null:$}},fe.startTransition=bt,fe.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},fe.use=function(w){return N.H.use(w)},fe.useActionState=function(w,$,Mt){return N.H.useActionState(w,$,Mt)},fe.useCallback=function(w,$){return N.H.useCallback(w,$)},fe.useContext=function(w){return N.H.useContext(w)},fe.useDebugValue=function(){},fe.useDeferredValue=function(w,$){return N.H.useDeferredValue(w,$)},fe.useEffect=function(w,$){return N.H.useEffect(w,$)},fe.useEffectEvent=function(w){return N.H.useEffectEvent(w)},fe.useId=function(){return N.H.useId()},fe.useImperativeHandle=function(w,$,Mt){return N.H.useImperativeHandle(w,$,Mt)},fe.useInsertionEffect=function(w,$){return N.H.useInsertionEffect(w,$)},fe.useLayoutEffect=function(w,$){return N.H.useLayoutEffect(w,$)},fe.useMemo=function(w,$){return N.H.useMemo(w,$)},fe.useOptimistic=function(w,$){return N.H.useOptimistic(w,$)},fe.useReducer=function(w,$,Mt){return N.H.useReducer(w,$,Mt)},fe.useRef=function(w){return N.H.useRef(w)},fe.useState=function(w){return N.H.useState(w)},fe.useSyncExternalStore=function(w,$,Mt){return N.H.useSyncExternalStore(w,$,Mt)},fe.useTransition=function(){return N.H.useTransition()},fe.version="19.3.1",fe}var _v;function qp(){return _v||(_v=1,xh.exports=$M()),xh.exports}var re=qp(),Sh={exports:{}},_l={},yh={exports:{}},Mh={};var vv;function tE(){return vv||(vv=1,(function(o){function e(Y,X){var ht=Y.length;Y.push(X);t:for(;0<ht;){var tt=ht-1>>>1,gt=Y[tt];if(0<u(gt,X))Y[tt]=X,Y[ht]=gt,ht=tt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function r(Y){if(Y.length===0)return null;var X=Y[0],ht=Y.pop();if(ht!==X){Y[0]=ht;t:for(var tt=0,gt=Y.length,bt=gt>>>1;tt<bt;){var Wt=2*(tt+1)-1,ne=Y[Wt],w=Wt+1,$=Y[w];if(0>u(ne,ht))w<gt&&0>u($,ne)?(Y[tt]=$,Y[w]=ht,tt=w):(Y[tt]=ne,Y[Wt]=ht,tt=Wt);else if(w<gt&&0>u($,ht))Y[tt]=$,Y[w]=ht,tt=w;else break t}}return X}function u(Y,X){var ht=Y.sortIndex-X.sortIndex;return ht!==0?ht:Y.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],p=[],x=1,_=null,v=3,T=!1,R=!1,U=!1,S=!1,M=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function L(Y){for(var X=i(p);X!==null;){if(X.callback===null)r(p);else if(X.startTime<=Y)r(p),X.sortIndex=X.expirationTime,e(g,X);else break;X=i(p)}}function O(Y){if(U=!1,L(Y),!R)if(i(g)!==null)R=!0,P||(P=!0,et());else{var X=i(p);X!==null&&it(O,X.startTime-Y)}}var P=!1,y=-1,N=5,nt=-1;function k(){return S?!0:!(o.unstable_now()-nt<N)}function K(){if(S=!1,P){var Y=o.unstable_now();nt=Y;var X=!0;try{t:{R=!1,U&&(U=!1,D(y),y=-1),T=!0;var ht=v;try{e:{for(L(Y),_=i(g);_!==null&&!(_.expirationTime>Y&&k());){var tt=_.callback;if(typeof tt=="function"){_.callback=null,v=_.priorityLevel;var gt=tt(_.expirationTime<=Y);if(Y=o.unstable_now(),typeof gt=="function"){_.callback=gt,L(Y),X=!0;break e}_===i(g)&&r(g),L(Y)}else r(g);_=i(g)}if(_!==null)X=!0;else{var bt=i(p);bt!==null&&it(O,bt.startTime-Y),X=!1}}break t}finally{_=null,v=ht,T=!1}X=void 0}}finally{X?et():P=!1}}}var et;if(typeof z=="function")et=function(){z(K)};else if(typeof MessageChannel<"u"){var dt=new MessageChannel,H=dt.port2;dt.port1.onmessage=K,et=function(){H.postMessage(null)}}else et=function(){M(K,0)};function it(Y,X){y=M(function(){Y(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(Y){switch(v){case 1:case 2:case 3:var X=3;break;default:X=v}var ht=v;v=X;try{return Y()}finally{v=ht}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(Y,X){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var ht=v;v=Y;try{return X()}finally{v=ht}},o.unstable_scheduleCallback=function(Y,X,ht){var tt=o.unstable_now();switch(typeof ht=="object"&&ht!==null?(ht=ht.delay,ht=typeof ht=="number"&&0<ht?tt+ht:tt):ht=tt,Y){case 1:var gt=-1;break;case 2:gt=250;break;case 5:gt=1073741823;break;case 4:gt=1e4;break;default:gt=5e3}return gt=ht+gt,Y={id:x++,callback:X,priorityLevel:Y,startTime:ht,expirationTime:gt,sortIndex:-1},ht>tt?(Y.sortIndex=ht,e(p,Y),i(g)===null&&Y===i(p)&&(U?(D(y),y=-1):U=!0,it(O,ht-tt))):(Y.sortIndex=gt,e(g,Y),R||T||(R=!0,P||(P=!0,et()))),Y},o.unstable_shouldYield=k,o.unstable_wrapCallback=function(Y){var X=v;return function(){var ht=v;v=X;try{return Y.apply(this,arguments)}finally{v=ht}}}})(Mh)),Mh}var xv;function eE(){return xv||(xv=1,yh.exports=tE()),yh.exports}var Eh={exports:{}},Bn={};var Sv;function nE(){if(Sv)return Bn;Sv=1;var o=qp();function e(x){var _="https://react.dev/errors/"+x;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+x+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(x,_,v){var T=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:T==null?null:T===d?d:""+T,children:x,containerInfo:_,implementation:v}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(x,_){if(x==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Bn.browser=function(x){return{$$typeof:f,_reason:x}},Bn.createPortal=function(x,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(x,_,null,v)},Bn.flushSync=function(x){var _=g.T,v=r.p;try{if(g.T=null,r.p=2,x)return x()}finally{g.T=_,r.p=v,r.d.f()}},Bn.preconnect=function(x,_){typeof x=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,r.d.C(x,_))},Bn.prefetchDNS=function(x){typeof x=="string"&&r.d.D(x)},Bn.preinit=function(x,_){if(typeof x=="string"&&_&&typeof _.as=="string"){var v=_.as,T=p(v,_.crossOrigin),R=typeof _.integrity=="string"?_.integrity:void 0,U=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?r.d.S(x,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:T,integrity:R,fetchPriority:U}):v==="script"&&r.d.X(x,{crossOrigin:T,integrity:R,fetchPriority:U,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Bn.preinitModule=function(x,_){if(typeof x=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=p(_.as,_.crossOrigin);r.d.M(x,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&r.d.M(x)},Bn.preload=function(x,_){if(typeof x=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,T=p(v,_.crossOrigin);r.d.L(x,v,{crossOrigin:T,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Bn.preloadModule=function(x,_){if(typeof x=="string")if(_){var v=p(_.as,_.crossOrigin);r.d.m(x,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else r.d.m(x)},Bn.requestFormReset=function(x){r.d.r(x)},Bn.unstable_batchedUpdates=function(x,_){return x(_)},Bn.useFormState=function(x,_,v){return g.H.useFormState(x,_,v)},Bn.useFormStatus=function(){return g.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var yv;function iE(){if(yv)return Eh.exports;yv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Eh.exports=nE(),Eh.exports}var Mv;function aE(){if(Mv)return _l;Mv=1;var o=eE(),e=qp(),i=iE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return g(l),t;if(c===s)return g(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var m=!1,b=l.child;b;){if(b===a){m=!0,a=l,s=c;break}if(b===s){m=!0,s=l,a=c;break}b=b.sibling}if(!m){for(b=c.child;b;){if(b===a){m=!0,a=c,s=l;break}if(b===s){m=!0,s=c,a=l;break}b=b.sibling}if(!m)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function T(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function R(t){var n=[null,null],a=v(t);return a===null||U(n,t,a.child,{foundSelf:!1}),n}function U(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&U(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var M=null,D=null;function z(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function L(t,n,a){return t===a?(D=t,!1):t===n?(D!==null&&(M=t),!0):!1}function O(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var y=Object.assign,N=Symbol.for("react.element"),nt=Symbol.for("react.transitional.element"),k=Symbol.for("react.portal"),K=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),dt=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),it=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),ht=Symbol.for("react.suspense_list"),tt=Symbol.for("react.memo"),gt=Symbol.for("react.lazy"),bt=Symbol.for("react.activity"),Wt=Symbol.for("react.legacy_hidden"),ne=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),$=Symbol.for("react.recoverable"),Mt=Symbol.iterator;function Rt(t){return t===null||typeof t!="object"?null:(t=Mt&&t[Mt]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Symbol.for("react.client.reference");function kt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ct?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case K:return"Fragment";case dt:return"Profiler";case et:return"StrictMode";case X:return"Suspense";case ht:return"SuspenseList";case bt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case k:return"Portal";case it:return t.displayName||"Context";case H:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case tt:return n=t.displayName||null,n!==null?n:kt(t.type)||"Memo";case gt:n=t._payload,t=t._init;try{return kt(t(n))}catch{}}return null}var Dt=Array.isArray,_t=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Nt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ee={pending:!1,data:null,method:null,action:null},oe=[],Ye=-1;function Me(t){return{current:t}}function be(t){0>Ye||(t.current=oe[Ye],oe[Ye]=null,Ye--)}function se(t,n){Ye++,oe[Ye]=t.current,t.current=n}var tn=Me(null),Ke=Me(null),en=Me(null),pn=Me(null);function mn(t,n){switch(se(en,n),se(Ke,t),se(tn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?E_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=E_(n),t=T_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}be(tn),se(tn,t)}function Z(){be(tn),be(Ke),be(en)}function yn(t){var n=t.memoizedState;n!==null&&(Qs._currentValue=n.memoizedState,se(pn,t)),n=tn.current;var a=T_(n,t.type);n!==a&&(se(Ke,t),se(tn,a))}function Le(t){Ke.current===t&&(be(tn),be(Ke)),pn.current===t&&(be(pn),Qs._currentValue=ee)}var Ie,Ht;function xt(t){if(Ie===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ie=n&&n[1]||"",Ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ie+t+Ht}var at=!1;function At(t,n){if(!t||at)return"";at=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var Tt=function(){throw Error()};if(Object.defineProperty(Tt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Tt,[])}catch(Xt){var Q=Xt}Reflect.construct(t,[],Tt)}else{try{Tt.call()}catch(Xt){Q=Xt}Tt=!1;try{var lt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Tt=!0,new t}finally{Tt&&(lt!==void 0?Object.defineProperty(t.prototype,"props",lt):delete t.prototype.props)}}}else{try{throw Error()}catch(Xt){Q=Xt}(Tt=t())&&typeof Tt.catch=="function"&&Tt.catch(function(){})}}catch(Xt){if(Xt&&Q&&typeof Xt.stack=="string")return[Xt.stack,Q.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),m=c[0],b=c[1];if(m&&b){var I=m.split(`
`),J=b.split(`
`);for(l=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;l<J.length&&!J[l].includes("DetermineComponentFrameRoot");)l++;if(s===I.length||l===J.length)for(s=I.length-1,l=J.length-1;1<=s&&0<=l&&I[s]!==J[l];)l--;for(;1<=s&&0<=l;s--,l--)if(I[s]!==J[l]){if(s!==1||l!==1)do if(s--,l--,0>l||I[s]!==J[l]){var ct=`
`+I[s].replace(" at new "," at ");return t.displayName&&ct.includes("<anonymous>")&&(ct=ct.replace("<anonymous>",t.displayName)),ct}while(1<=s&&0<=l);break}}}finally{at=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?xt(a):""}function C(t,n){switch(t.tag){case 26:case 27:case 5:return xt(t.type);case 16:return xt("Lazy");case 13:return t.child!==n&&n!==null?xt("Suspense Fallback"):xt("Suspense");case 19:return xt("SuspenseList");case 0:case 15:return At(t.type,!1);case 11:return At(t.type.render,!1);case 1:return At(t.type,!0);case 31:return xt("Activity");case 30:return xt("ViewTransition");default:return""}}function E(t){try{var n="",a=null;do n+=C(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var B=Object.prototype.hasOwnProperty,ft=o.unstable_scheduleCallback,q=o.unstable_cancelCallback,wt=o.unstable_shouldYield,Ut=o.unstable_requestPaint,ut=o.unstable_now,vt=o.unstable_getCurrentPriorityLevel,Pt=o.unstable_ImmediatePriority,F=o.unstable_UserBlockingPriority,yt=o.unstable_NormalPriority,St=o.unstable_LowPriority,zt=o.unstable_IdlePriority,Ot=o.log,Bt=o.unstable_setDisableYieldValue,te=null,ae=null;function Lt(t){if(typeof Ot=="function"&&Bt(t),ae&&typeof ae.setStrictMode=="function")try{ae.setStrictMode(te,t)}catch{}}var Kt=Math.clz32?Math.clz32:Fe,pe=Math.log,qt=Math.LN2;function Fe(t){return t>>>=0,t===0?32:31-(pe(t)/qt|0)|0}var an=256,li=262144,Nr=4194304;function Oi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function us(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~c,s!==0?l=Oi(s):(m&=b,m!==0?l=Oi(m):a||(a=b&~t,a!==0&&(l=Oi(a))))):(b=s&~c,b!==0?l=Oi(b):m!==0?l=Oi(m):a||(a=s&~t,a!==0&&(l=Oi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function ka(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Eo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Kt(a),l=1<<s;n|=t[s],a&=~l}return n}function ga(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cs(){var t=Nr;return Nr<<=1,(Nr&62914560)===0&&(Nr=4194304),t}function fs(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Xa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ds(t,n,a,s,l,c){var m=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,J=t.hiddenUpdates;for(a=m&~a;0<a;){var ct=31-Kt(a),Tt=1<<ct;b[ct]=0,I[ct]=-1;var Q=J[ct];if(Q!==null)for(J[ct]=null,ct=0;ct<Q.length;ct++){var lt=Q[ct];lt!==null&&(lt.lane&=-536870913)}a&=~Tt}s!==0&&To(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~n))}function To(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Kt(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function bo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Kt(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function Wa(t,n){var a=n&-n;return a=(a&42)!==0?1:Ao(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ao(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function hs(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ro(){var t=Nt.p;return t!==0?t:(t=window.event,t===void 0?32:ov(t.type))}function Il(t,n){var a=Nt.p;try{return Nt.p=t,n()}finally{Nt.p=a}}var Pi=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Pi,Ln="__reactProps$"+Pi,A="__reactContainer$"+Pi,G="__reactEvents$"+Pi,pt="__reactListeners$"+Pi,st="__reactHandles$"+Pi,ot="__reactResources$"+Pi,It="__reactMarker$"+Pi,Zt="__reactLoad$"+Pi;function Ft(t){delete t[Mn],delete t[Ln],delete t[pt],delete t[st]}function Vt(t){var n;if(n=t[Mn])return n;for(var a=t.parentNode;a;){if(n=a[A]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=G_(t);t!==null;){if(a=t[Mn])return a;t=G_(t)}return n}t=a,a=t.parentNode}return null}function jt(t){if(t=t[Mn]||t[A]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function le(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function me(t){var n=t[ot];return n||(n=t[ot]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Gt(t){t[It]=!0}function Se(t){t[Zt]=void 0}var rn=new Set,Ve={};function Ce(t,n){sn(t,n),sn(t+"Capture",n)}function sn(t,n){for(Ve[t]=n,t=0;t<n.length;t++)rn.add(n[t])}var Jt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},De={};function _a(t){return B.call(De,t)?!0:B.call(Rn,t)?!1:Jt.test(t)?De[t]=!0:(Rn[t]=!0,!1)}var ce=!1;function Dr(){var t=ce;return ce=!1,t}function ui(t,n,a){if(_a(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function yi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ge(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ze(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $e(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(m){a=""+m,c.call(this,m)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function ln(t){if(!t._valueTracker){var n=jn(t)?"checked":"value";t._valueTracker=$e(t,n,""+t[n])}}function Mi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=jn(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Fl=/[\n"\\]/g;function Ei(t){return t.replace(Fl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Zc(t,n,a,s,l,c,m,b){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ze(n)):t.value!==""+ze(n)&&(t.value=""+ze(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?Kc(t,ze(t.value)):Kc(t,ze(n)):a!=null?Kc(t,ze(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ze(b):t.removeAttribute("name")}function dm(t,n,a,s,l,c,m,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){ln(t);return}a=a!=null?""+ze(a):"",n=n!=null?""+ze(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),ln(t)}function Kc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ps(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ze(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function hm(t,n,a){if(n!=null&&(n=""+ze(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ze(a):""}function pm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Dt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ze(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),ln(t)}function ms(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var xS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function mm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||xS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function gm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ce=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(mm(t,l,s),ce=!0)}else for(var c in n)n.hasOwnProperty(c)&&mm(t,c,n[c])}function Qc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var SS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zl(t){return yS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Qi(){}var jc=null;function Jc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var gs=null,_s=null;function _m(t){var n=jt(t);if(n&&(t=n.stateNode)){var a=t[Ln]||null;t:switch(t=n.stateNode,n.type){case"input":if(Zc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ei(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Ln]||null;if(!l)throw Error(r(90));Zc(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Mi(s)}break t;case"textarea":hm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ps(t,!!a.multiple,n,!1)}}}var $c=!1;function vm(t,n,a){if($c)return t(n,a);$c=!0;try{var s=t(n);return s}finally{if($c=!1,(gs!==null||_s!==null)&&(zu(),gs&&(n=gs,t=_s,_s=gs=null,_m(n),t)))for(n=0;n<t.length;n++)_m(t[n])}}function Co(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ln]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tf=!1;if(va)try{var wo={};Object.defineProperty(wo,"passive",{get:function(){tf=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{tf=!1}var qa=null,ef=null,Bl=null;function xm(){if(Bl)return Bl;var t,n=ef,a=n.length,s,l="value"in qa?qa.value:qa.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var m=a-t;for(s=1;s<=m&&n[a-s]===l[c-s];s++);return Bl=l.slice(t,1<s?1-s:void 0)}function Hl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Gl(){return!0}function Sm(){return!1}function Wn(t){function n(a,s,l,c,m){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Gl:Sm,this.isPropagationStopped=Sm,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),n}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vl=Wn(Ya),No=y({},Ya,{view:0,detail:0}),MS=Wn(No),nf,af,Do,kl=y({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(nf=t.screenX-Do.screenX,af=t.screenY-Do.screenY):af=nf=0,Do=t),nf)},movementY:function(t){return"movementY"in t?t.movementY:af}}),ym=Wn(kl),ES=y({},kl,{dataTransfer:0}),TS=Wn(ES),bS=y({},No,{relatedTarget:0}),rf=Wn(bS),AS=y({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),RS=Wn(AS),CS=y({},Ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),wS=Wn(CS),NS=y({},Ya,{data:0}),Mm=Wn(NS),DS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},US={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},LS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function OS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=LS[t])?!!n[t]:!1}function sf(){return OS}var PS=y({},No,{key:function(t){if(t.key){var n=DS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?US[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sf,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),IS=Wn(PS),FS=y({},kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Em=Wn(FS),zS=y({},Ya,{submitter:0}),BS=Wn(zS),HS=y({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sf}),GS=Wn(HS),VS=y({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),kS=Wn(VS),XS=y({},kl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),WS=Wn(XS),qS=y({},Ya,{newState:0,oldState:0,source:0}),YS=Wn(qS),ZS=[9,13,27,32],of=va&&"CompositionEvent"in window,Uo=null;va&&"documentMode"in document&&(Uo=document.documentMode);var KS=va&&"TextEvent"in window&&!Uo,Tm=va&&(!of||Uo&&8<Uo&&11>=Uo),bm=" ",Am=!1;function Rm(t,n){switch(t){case"keyup":return ZS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var vs=!1;function QS(t,n){switch(t){case"compositionend":return Cm(n);case"keypress":return n.which!==32?null:(Am=!0,bm);case"textInput":return t=n.data,t===bm&&Am?null:t;default:return null}}function jS(t,n){if(vs)return t==="compositionend"||!of&&Rm(t,n)?(t=xm(),Bl=ef=qa=null,vs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Tm&&n.locale!=="ko"?null:n.data;default:return null}}var JS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!JS[t.type]:n==="textarea"}function Nm(t,n,a,s){gs?_s?_s.push(s):_s=[s]:gs=s,n=Xu(n,"onChange"),0<n.length&&(a=new Vl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Lo=null,Oo=null;function $S(t){__(t,0)}function Xl(t){var n=le(t);if(Mi(n))return t}function Dm(t,n){if(t==="change")return n}var Um=!1;if(va){var lf;if(va){var uf="oninput"in document;if(!uf){var Lm=document.createElement("div");Lm.setAttribute("oninput","return;"),uf=typeof Lm.oninput=="function"}lf=uf}else lf=!1;Um=lf&&(!document.documentMode||9<document.documentMode)}function Om(){Lo&&(Lo.detachEvent("onpropertychange",Pm),Oo=Lo=null)}function Pm(t){if(t.propertyName==="value"&&Xl(Oo)){var n=[];Nm(n,Oo,t,Jc(t)),vm($S,n)}}function ty(t,n,a){t==="focusin"?(Om(),Lo=n,Oo=a,Lo.attachEvent("onpropertychange",Pm)):t==="focusout"&&Om()}function ey(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xl(Oo)}function ny(t,n){if(t==="click")return Xl(n)}function iy(t,n){if(t==="input"||t==="change")return Xl(n)}function ay(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ci=typeof Object.is=="function"?Object.is:ay;function Po(t,n){if(ci(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!B.call(n,l)||!ci(t[l],n[l]))return!1}return!0}function cf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Fm(t,n){var a=Im(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Im(a)}}function zm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?zm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=cf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=cf(t.document)}return n}function ff(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var ry=va&&"documentMode"in document&&11>=document.documentMode,xs=null,df=null,Io=null,hf=!1;function Hm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hf||xs==null||xs!==cf(s)||(s=xs,"selectionStart"in s&&ff(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Io&&Po(Io,s)||(Io=s,s=Xu(df,"onSelect"),0<s.length&&(n=new Vl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=xs)))}function Ur(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ss={animationend:Ur("Animation","AnimationEnd"),animationiteration:Ur("Animation","AnimationIteration"),animationstart:Ur("Animation","AnimationStart"),transitionrun:Ur("Transition","TransitionRun"),transitionstart:Ur("Transition","TransitionStart"),transitioncancel:Ur("Transition","TransitionCancel"),transitionend:Ur("Transition","TransitionEnd")},pf={},Gm={};va&&(Gm=document.createElement("div").style,"AnimationEvent"in window||(delete Ss.animationend.animation,delete Ss.animationiteration.animation,delete Ss.animationstart.animation),"TransitionEvent"in window||delete Ss.transitionend.transition);function Lr(t){if(pf[t])return pf[t];if(!Ss[t])return t;var n=Ss[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Gm)return pf[t]=n[a];return t}var Vm=Lr("animationend"),km=Lr("animationiteration"),Xm=Lr("animationstart"),sy=Lr("transitionrun"),oy=Lr("transitionstart"),ly=Lr("transitioncancel"),Wm=Lr("transitionend"),qm=new Map,mf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mf.push("scrollEnd");function Ii(t,n){qm.set(t,n),Ce(n,[t])}var uy=0;function xa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Hi.identifierPrefix;var a=uy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Ym(t){if(t==null||typeof t=="string")return t;var n=null,a=Hs;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function Sa(t,n){return t=Ym(t),n=Ym(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Wl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ti=[],ys=0,gf=0;function ql(){for(var t=ys,n=gf=ys=0;n<t;){var a=Ti[n];Ti[n++]=null;var s=Ti[n];Ti[n++]=null;var l=Ti[n];Ti[n++]=null;var c=Ti[n];if(Ti[n++]=null,s!==null&&l!==null){var m=s.pending;m===null?l.next=l:(l.next=m.next,m.next=l),s.pending=l}c!==0&&Zm(a,l,c)}}function Yl(t,n,a,s){Ti[ys++]=t,Ti[ys++]=n,Ti[ys++]=a,Ti[ys++]=s,gf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function _f(t,n,a,s){return Yl(t,n,a,s),Zl(t)}function Or(t,n){return Yl(t,null,null,n),Zl(t)}function Zm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Kt(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function Zl(t){if(50<al)throw al=0,Fu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ms={};function cy(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,n,a,s){return new cy(t,n,a,s)}function vf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ya(t,n){var a=t.alternate;return a===null?(a=Jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Km(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Kl(t,n,a,s,l,c){var m=0;if(s=t,typeof s=="function")vf(s)&&(m=1);else if(typeof s=="string")m=zM(t,a,tn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case bt:return t=Jn(31,a,n,l),t.elementType=bt,t.lanes=c,t;case K:return Pr(a.children,l,c,n);case et:m=8,l|=24;break;case dt:return t=Jn(12,a,n,l|2),t.elementType=dt,t.lanes=c,t;case X:return t=Jn(13,a,n,l),t.elementType=X,t.lanes=c,t;case ht:return t=Jn(19,a,n,l),t.elementType=ht,t.lanes=c,t;case Wt:case w:return t=l|32,t=Jn(30,a,n,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case it:m=10;break t;case H:m=9;break t;case Y:m=11;break t;case tt:m=14;break t;case gt:m=16,s=null;break t}m=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Jn(m,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function Pr(t,n,a,s){return t=Jn(7,t,s,n),t.lanes=a,t}function xf(t,n,a){return t=Jn(6,t,null,n),t.lanes=a,t}function Qm(t){var n=Jn(18,null,null,0);return n.stateNode=t,n}function Sf(t,n,a){return n=Jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var jm=new WeakMap;function bi(t,n){if(typeof t=="object"&&t!==null){var a=jm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:E(n)},jm.set(t,n),n)}return{value:t,source:n,stack:E(n)}}var Es=[],Ts=0,Ql=null,Fo=0,Ai=[],Ri=0,Za=null,ji=1,Ji="";function Ma(t,n){Es[Ts++]=Fo,Es[Ts++]=Ql,Ql=t,Fo=n}function Jm(t,n,a){Ai[Ri++]=ji,Ai[Ri++]=Ji,Ai[Ri++]=Za,Za=t;var s=ji;t=Ji;var l=32-Kt(s)-1;s&=~(1<<l),a+=1;var c=32-Kt(n)+l;if(30<c){var m=l-l%5;c=(s&(1<<m)-1).toString(32),s>>=m,l-=m,ji=1<<32-Kt(n)+l|a<<l|s,Ji=c+t}else ji=1<<c|a<<l|s,Ji=t}function jl(t){t.return!==null&&(Ma(t,1),Jm(t,1,0))}function yf(t){for(;t===Ql;)Ql=Es[--Ts],Es[Ts]=null,Fo=Es[--Ts],Es[Ts]=null;for(;t===Za;)Za=Ai[--Ri],Ai[Ri]=null,Ji=Ai[--Ri],Ai[Ri]=null,ji=Ai[--Ri],Ai[Ri]=null}function $m(t,n){Ai[Ri++]=ji,Ai[Ri++]=Ji,Ai[Ri++]=Za,ji=n.id,Ji=n.overflow,Za=t}var Cn=null,je=null,ye=!1,Ka=null,Ci=!1,Mf=Error(r(519));function Qa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zo(bi(n,t)),Mf}function tg(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Mn]=t,n[Ln]=s,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<sl.length;a++)Te(sl[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),dm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),pm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||y_(n.textContent,a)?(s.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),s.onScroll!=null&&Te("scroll",n),s.onScrollEnd!=null&&Te("scrollend",n),s.onClick!=null&&(n.onclick=Qi),n=!0):n=!1,n||Qa(t,!0)}function Jl(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:Cn=Cn.return}}function bs(t){if(t!==Cn)return!1;if(!ye)return Jl(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Jd(t.type,t.memoizedProps)),a=!a),a&&je&&Qa(t),Jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));je=H_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));je=H_(t)}else n===27?(n=je,dr(t.type)?(t=oh,oh=null,je=t):je=n):je=Cn?Ni(t.stateNode.nextSibling):null;return!0}function Ir(){je=Cn=null,ye=!1}function Ef(){var t=Ka;return t!==null&&(ei===null?ei=t:ei.push.apply(ei,t),Ka=null),t}function zo(t){Ka===null?Ka=[t]:Ka.push(t)}var Tf=Me(null),Fr=null,Ea=null;function ja(t,n,a){se(Tf,n._currentValue),n._currentValue=a}function Ta(t){t._currentValue=Tf.current,be(Tf)}function $l(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function bf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=l;for(var I=0;I<n.length;I++)if(b.context===n[I]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),$l(c.return,a,t),s||(m=null);break t}c=b.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(r(341));m.lanes|=a,c=m.alternate,c!==null&&(c.lanes|=a),$l(m,a,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,m=l.alternate,m!==null&&(m.lanes|=a),$l(l.return,a,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function zr(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(r(387));if(m=m.memoizedProps,m!==null){var b=l.type;ci(l.pendingProps.value,m.value)||(t!==null?t.push(b):t=[b])}}else if(l===pn.current){if(m=l.alternate,m===null)throw Error(r(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Qs):t=[Qs])}l=l.return}return t!==null&&bf(n,t,a,s),n.flags|=262144,t!==null}function tu(t){for(t=t.firstContext;t!==null;){if(!ci(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Br(t){Fr=t,Ea=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function On(t){return eg(Fr,t)}function eu(t,n){return Fr===null&&Br(t),eg(t,n)}function eg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ea===null){if(t===null)throw Error(r(308));Ea=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ea=Ea.next=n;return a}var fy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},dy=o.unstable_scheduleCallback,hy=o.unstable_NormalPriority,gn={$$typeof:it,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Af(){return{controller:new fy,data:new Map,refCount:0}}function Bo(t){t.refCount--,t.refCount===0&&dy(hy,function(){t.controller.abort()})}function ng(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Ho=null;function py(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Go=null,Rf=0,Hr=0,As=null;function my(t,n){if(Go===null){var a=Go=[];Rf=0,Hr=kd(),As={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Rf++,n.then(ig,ig),n}function ig(){if(--Rf===0&&(Ho=null,Go!==null)){As!==null&&(As.status="fulfilled");var t=Go;Go=null,Hr=0,As=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function gy(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var ag=_t.S;_t.S=function(t,n){if(Q0=ut(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&my(t,n),Ho!==null)for(var a=Xs;a!==null;)ng(a,Ho),a=a.next;if(a=t.types,a!==null){for(var s=Xs;s!==null;)ng(s,a),s=s.next;if(Hr!==0){s=Ho,s===null&&(s=Ho=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}ag!==null&&ag(t,n)};var Gr=Me(null);function Cf(){var t=Gr.current;return t!==null?t:Qe.pooledCache}function nu(t,n){n===null?se(Gr,Gr.current):se(Gr,n.pool)}function rg(){var t=Cf();return t===null?null:{parent:gn._currentValue,pool:t}}var Rs=Error(r(460)),wf=Error(r(474)),iu=Error(r(542)),au={then:function(){}};function sg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function og(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Qi,Qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ug(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Qi,Qi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ug(t),t}throw kr=n,Rs}}function Vr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(kr=a,Rs):a}}var kr=null;function lg(){if(kr===null)throw Error(r(459));var t=kr;return kr=null,t}function ug(t){if(t===Rs||t===iu)throw Error(r(483))}var Cs=null,Vo=0;function ru(t){var n=Vo;return Vo+=1,Cs===null&&(Cs=[]),og(Cs,t,n)}function Ja(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function su(t,n){throw n.$$typeof===N?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function cg(t){function n(j,V){if(t){var rt=j.deletions;rt===null?(j.deletions=[V],j.flags|=16):rt.push(V)}}function a(j,V){if(!t)return null;for(;V!==null;)n(j,V),V=V.sibling;return null}function s(j){for(var V=new Map;j!==null;)j.key===null?V.set(j.index,j):V.set(j.key,j),j=j.sibling;return V}function l(j,V){return j=ya(j,V),j.index=0,j.sibling=null,j}function c(j,V,rt){return j.index=rt,t?(rt=j.alternate,rt!==null?(rt=rt.index,rt<V?(j.flags|=2,V):rt):(j.flags|=134217730,V)):(j.flags|=1048576,V)}function m(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function b(j,V,rt,Et){return V===null||V.tag!==6?(V=xf(rt,j.mode,Et),V.return=j,V):(V=l(V,rt),V.return=j,V)}function I(j,V,rt,Et){var Qt=rt.type;return Qt===K?(j=ct(j,V,rt.props.children,Et,rt.key),Ja(j,rt),j):V!==null&&(V.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===gt&&Vr(Qt)===V.type)?(V=l(V,rt.props),Ja(V,rt),V.return=j,V):(V=Kl(rt.type,rt.key,rt.props,null,j.mode,Et),Ja(V,rt),V.return=j,V)}function J(j,V,rt,Et){return V===null||V.tag!==4||V.stateNode.containerInfo!==rt.containerInfo||V.stateNode.implementation!==rt.implementation?(V=Sf(rt,j.mode,Et),V.return=j,V):(V=l(V,rt.children||[]),V.return=j,V)}function ct(j,V,rt,Et,Qt){return V===null||V.tag!==7?(V=Pr(rt,j.mode,Et,Qt),V.return=j,V):(V=l(V,rt),V.return=j,V)}function Tt(j,V,rt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=xf(""+V,j.mode,rt),V.return=j,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case nt:return rt=Kl(V.type,V.key,V.props,null,j.mode,rt),Ja(rt,V),rt.return=j,rt;case k:return V=Sf(V,j.mode,rt),V.return=j,V;case gt:return V=Vr(V),Tt(j,V,rt)}if(Dt(V)||Rt(V))return V=Pr(V,j.mode,rt,null),V.return=j,V;if(typeof V.then=="function")return Tt(j,ru(V),rt);if(V.$$typeof===it)return Tt(j,eu(j,V),rt);su(j,V)}return null}function Q(j,V,rt,Et){var Qt=V!==null?V.key:null;if(typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint")return Qt!==null?null:b(j,V,""+rt,Et);if(typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case nt:return rt.key===Qt?I(j,V,rt,Et):null;case k:return rt.key===Qt?J(j,V,rt,Et):null;case gt:return rt=Vr(rt),Q(j,V,rt,Et)}if(Dt(rt)||Rt(rt))return Qt!==null?null:ct(j,V,rt,Et,null);if(typeof rt.then=="function")return Q(j,V,ru(rt),Et);if(rt.$$typeof===it)return Q(j,V,eu(j,rt),Et);su(j,rt)}return null}function lt(j,V,rt,Et,Qt){if(typeof Et=="string"&&Et!==""||typeof Et=="number"||typeof Et=="bigint")return j=j.get(rt)||null,b(V,j,""+Et,Qt);if(typeof Et=="object"&&Et!==null){switch(Et.$$typeof){case nt:return j=j.get(Et.key===null?rt:Et.key)||null,I(V,j,Et,Qt);case k:return j=j.get(Et.key===null?rt:Et.key)||null,J(V,j,Et,Qt);case gt:return Et=Vr(Et),lt(j,V,rt,Et,Qt)}if(Dt(Et)||Rt(Et))return j=j.get(rt)||null,ct(V,j,Et,Qt,null);if(typeof Et.then=="function")return lt(j,V,rt,ru(Et),Qt);if(Et.$$typeof===it)return lt(j,V,rt,eu(V,Et),Qt);su(V,Et)}return null}function Xt(j,V,rt,Et){for(var Qt=null,Re=null,ie=V,ue=V=0,xn=null;ie!==null&&ue<rt.length;ue++){ie.index>ue?(xn=ie,ie=null):xn=ie.sibling;var Ue=Q(j,ie,rt[ue],Et);if(Ue===null){ie===null&&(ie=xn);break}t&&ie&&Ue.alternate===null&&n(j,ie),V=c(Ue,V,ue),Re===null?Qt=Ue:Re.sibling=Ue,Re=Ue,ie=xn}if(ue===rt.length)return a(j,ie),ye&&Ma(j,ue),Qt;if(ie===null){for(;ue<rt.length;ue++)ie=Tt(j,rt[ue],Et),ie!==null&&(V=c(ie,V,ue),Re===null?Qt=ie:Re.sibling=ie,Re=ie);return ye&&Ma(j,ue),Qt}for(ie=s(ie);ue<rt.length;ue++)xn=lt(ie,j,ue,rt[ue],Et),xn!==null&&(t&&(Ue=xn.alternate,Ue!==null&&ie.delete(Ue.key===null?ue:Ue.key)),V=c(xn,V,ue),Re===null?Qt=xn:Re.sibling=xn,Re=xn);return t&&ie.forEach(function(_r){return n(j,_r)}),ye&&Ma(j,ue),Qt}function $t(j,V,rt,Et){if(rt==null)throw Error(r(151));for(var Qt=null,Re=null,ie=V,ue=V=0,xn=null,Ue=rt.next();ie!==null&&!Ue.done;ue++,Ue=rt.next()){ie.index>ue?(xn=ie,ie=null):xn=ie.sibling;var _r=Q(j,ie,Ue.value,Et);if(_r===null){ie===null&&(ie=xn);break}t&&ie&&_r.alternate===null&&n(j,ie),V=c(_r,V,ue),Re===null?Qt=_r:Re.sibling=_r,Re=_r,ie=xn}if(Ue.done)return a(j,ie),ye&&Ma(j,ue),Qt;if(ie===null){for(;!Ue.done;ue++,Ue=rt.next())Ue=Tt(j,Ue.value,Et),Ue!==null&&(V=c(Ue,V,ue),Re===null?Qt=Ue:Re.sibling=Ue,Re=Ue);return ye&&Ma(j,ue),Qt}for(ie=s(ie);!Ue.done;ue++,Ue=rt.next())Ue=lt(ie,j,ue,Ue.value,Et),Ue!==null&&(t&&(xn=Ue.alternate,xn!==null&&ie.delete(xn.key===null?ue:xn.key)),V=c(Ue,V,ue),Re===null?Qt=Ue:Re.sibling=Ue,Re=Ue);return t&&ie.forEach(function(QM){return n(j,QM)}),ye&&Ma(j,ue),Qt}function ve(j,V,rt,Et){if(typeof rt=="object"&&rt!==null&&rt.type===K&&rt.key===null&&rt.props.ref===void 0&&(rt=rt.props.children),typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case nt:t:{for(var Qt=rt.key;V!==null;){if(V.key===Qt){if(Qt=rt.type,Qt===K){if(V.tag===7){a(j,V.sibling),Et=l(V,rt.props.children),Ja(Et,rt),Et.return=j,j=Et;break t}}else if(V.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===gt&&Vr(Qt)===V.type){a(j,V.sibling),Et=l(V,rt.props),Ja(Et,rt),Et.return=j,j=Et;break t}a(j,V);break}else n(j,V);V=V.sibling}rt.type===K?(Et=Pr(rt.props.children,j.mode,Et,rt.key),Ja(Et,rt),Et.return=j,j=Et):(Et=Kl(rt.type,rt.key,rt.props,null,j.mode,Et),Ja(Et,rt),Et.return=j,j=Et)}return m(j);case k:t:{for(Qt=rt.key;V!==null;){if(V.key===Qt)if(V.tag===4&&V.stateNode.containerInfo===rt.containerInfo&&V.stateNode.implementation===rt.implementation){a(j,V.sibling),Et=l(V,rt.children||[]),Et.return=j,j=Et;break t}else{a(j,V);break}else n(j,V);V=V.sibling}Et=Sf(rt,j.mode,Et),Et.return=j,j=Et}return m(j);case gt:return rt=Vr(rt),ve(j,V,rt,Et)}if(Dt(rt))return Xt(j,V,rt,Et);if(Rt(rt)){if(Qt=Rt(rt),typeof Qt!="function")throw Error(r(150));return rt=Qt.call(rt),$t(j,V,rt,Et)}if(typeof rt.then=="function")return ve(j,V,ru(rt),Et);if(rt.$$typeof===it)return ve(j,V,eu(j,rt),Et);su(j,rt)}return typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint"?(rt=""+rt,V!==null&&V.tag===6?(a(j,V.sibling),Et=l(V,rt),Et.return=j,j=Et):(a(j,V),Et=xf(rt,j.mode,Et),Et.return=j,j=Et),m(j)):a(j,V)}return function(j,V,rt,Et){try{Vo=0;var Qt=ve(j,V,rt,Et);return Cs=null,Qt}catch(ie){if(ie===Rs||ie===iu)throw ie;var Re=Jn(29,ie,null,j.mode);return Re.lanes=Et,Re.return=j,Re}}}var Xr=cg(!0),fg=cg(!1),$a=!1;function Nf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function tr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function er(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Be&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Zl(t),Zm(t,null,a),n}return Yl(t,s,n,a),Zl(t)}function ko(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,bo(t,a)}}function Uf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var m={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Lf=!1;function Xo(){if(Lf){var t=As;if(t!==null)throw t}}function Wo(t,n,a,s){Lf=!1;var l=t.updateQueue;$a=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var I=b,J=I.next;I.next=null,m===null?c=J:m.next=J,m=I;var ct=t.alternate;ct!==null&&(ct=ct.updateQueue,b=ct.lastBaseUpdate,b!==m&&(b===null?ct.firstBaseUpdate=J:b.next=J,ct.lastBaseUpdate=I))}if(c!==null){var Tt=l.baseState;m=0,ct=J=I=null,b=c;do{var Q=b.lane&-536870913,lt=Q!==b.lane;if(lt?(Ae&Q)===Q:(s&Q)===Q){Q!==0&&Q===Hr&&(Lf=!0),ct!==null&&(ct=ct.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Xt=t,$t=b;Q=n;var ve=a;switch($t.tag){case 1:if(Xt=$t.payload,typeof Xt=="function"){Tt=Xt.call(ve,Tt,Q);break t}Tt=Xt;break t;case 3:Xt.flags=Xt.flags&-65537|128;case 0:if(Xt=$t.payload,Q=typeof Xt=="function"?Xt.call(ve,Tt,Q):Xt,Q==null)break t;Tt=y({},Tt,Q);break t;case 2:$a=!0}}Q=b.callback,Q!==null&&(t.flags|=64,lt&&(t.flags|=8192),lt=l.callbacks,lt===null?l.callbacks=[Q]:lt.push(Q))}else lt={lane:Q,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ct===null?(J=ct=lt,I=Tt):ct=ct.next=lt,m|=Q;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;lt=b,b=lt.next,lt.next=null,l.lastBaseUpdate=lt,l.shared.pending=null}}while(!0);ct===null&&(I=Tt),l.baseState=I,l.firstBaseUpdate=J,l.lastBaseUpdate=ct,c===null&&(l.shared.lanes=0),lr|=m,t.lanes=m,t.memoizedState=Tt}}function dg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function hg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)dg(a[t],n)}var nr=Me(null),ou=Me(0);function pg(t,n){t=wa,se(ou,t),se(nr,n),wa=t|n.baseLanes}function Of(){se(ou,wa),se(nr,nr.current)}function Pf(){wa=ou.current,be(nr),be(ou)}var Pn=Me(null),Gn=null;function ir(t){var n=t.alternate;se(In,In.current&1),se(Pn,t),Gn===null&&(n===null||nr.current!==null||n.memoizedState!==null)&&(Gn=t)}function If(t){se(In,In.current),se(Pn,t),Gn===null&&(Gn=t)}function mg(t){t.tag===22?(se(In,In.current),se(Pn,t),Gn===null&&(Gn=t)):ar()}function ar(){se(In,In.current),se(Pn,Pn.current)}function fi(t){be(Pn),Gn===t&&(Gn=null),be(In)}var In=Me(0);function qo(t,n){se(Pn,Pn.current),se(In,n)}function Ff(t){be(In),be(Pn),Gn===t&&(Gn=null)}function lu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||rh(a)||sh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,_e=null,Ze=null,_n=null,uu=!1,ws=!1,Wr=!1,cu=0,Yo=0,Ns=null,_y=0;function un(){throw Error(r(321))}function zf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ci(t[a],n[a]))return!1;return!0}function Bf(t,n,a,s,l,c){return ba=c,_e=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,_t.H=t===null||t.memoizedState===null?Jg:$g,Wr=!1,c=a(s,l),Wr=!1,ws&&(c=_g(n,a,s,l)),gg(t),c}function gg(t){_t.H=_u;var n=Ze!==null&&Ze.next!==null;if(ba=0,_n=Ze=_e=null,uu=!1,Yo=0,Ns=null,n)throw Error(r(300));t===null||vn||(t=t.dependencies,t!==null&&tu(t)&&(vn=!0))}function _g(t,n,a,s){_e=t;var l=0;do{if(ws&&(Ns=null),Yo=0,ws=!1,25<=l)throw Error(r(301));if(l+=1,_n=Ze=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}_t.H=by,c=n(a,s)}while(ws);return c}function vy(){var t=_t.H,n=t.useState()[0];return n=typeof n.then=="function"?Zo(n):n,t=t.useState()[0],(Ze!==null?Ze.memoizedState:null)!==t&&(_e.flags|=1024),n}function Hf(){var t=cu!==0;return cu=0,t}function Gf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Vf(t){if(uu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}uu=!1}ba=0,_n=Ze=_e=null,ws=!1,Yo=cu=0,Ns=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?_e.memoizedState=_n=t:_n=_n.next=t,_n}function hn(){if(Ze===null){var t=_e.alternate;t=t!==null?t.memoizedState:null}else t=Ze.next;var n=_n===null?_e.memoizedState:_n.next;if(n!==null)_n=n,Ze=t;else{if(t===null)throw _e.alternate===null?Error(r(467)):Error(r(310));Ze=t,t={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},_n===null?_e.memoizedState=_n=t:_n=_n.next=t}return _n}function fu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zo(t){var n=Yo;return Yo+=1,Ns===null&&(Ns=[]),t=og(Ns,t,n),n=_e,(_n===null?n.memoizedState:_n.next)===null&&(n=n.alternate,_t.H=n===null||n.memoizedState===null?Jg:$g),t}function du(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Zo(t);if(t.$$typeof===$)return;if(t.$$typeof===it)return On(t)}throw Error(r(438,String(t)))}function kf(t){var n=null,a=_e.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=_e.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=fu(),_e.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ne;return n.index++,a}function Aa(t,n){return typeof n=="function"?n(t):n}function hu(t){var n=hn();return Xf(n,Ze,t)}function Xf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var b=m=null,I=null,J=n,ct=!1;do{var Tt=J.lane&-536870913;if(Tt!==J.lane?(Ae&Tt)===Tt:(ba&Tt)===Tt){var Q=J.revertLane;if(Q===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),Tt===Hr&&(ct=!0);else if((ba&Q)===Q){J=J.next,Q===Hr&&(ct=!0);continue}else Tt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},I===null?(b=I=Tt,m=c):I=I.next=Tt,_e.lanes|=Q,lr|=Q;Tt=J.action,Wr&&a(c,Tt),c=J.hasEagerState?J.eagerState:a(c,Tt)}else Q={lane:Tt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},I===null?(b=I=Q,m=c):I=I.next=Q,_e.lanes|=Tt,lr|=Tt;J=J.next}while(J!==null&&J!==n);if(I===null?m=c:I.next=b,!ci(c,t.memoizedState)&&(vn=!0,ct&&(a=As,a!==null)))throw a;t.memoizedState=c,t.baseState=m,t.baseQueue=I,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Wf(t){var n=hn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);ci(c,n.memoizedState)||(vn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function vg(t,n,a){var s=_e,l=hn(),c=ye;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var m=!ci((Ze||l).memoizedState,a);if(m&&(l.memoizedState=a,vn=!0),l=l.queue,Zf(yg.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||m||_n!==null&&(_n.memoizedState.tag&1)!==0,Ds(t?9:8,{destroy:void 0},Sg.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Qe===null)throw Error(r(349));c||(ba&127)!==0||xg(s,n,a)}return a}function xg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=_e.updateQueue,n===null?(n=fu(),_e.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Sg(t,n,a,s){n.value=a,n.getSnapshot=s,Mg(n)&&Eg(t)}function yg(t,n,a){return a(function(){Mg(n)&&Eg(t)})}function Mg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ci(t,a)}catch{return!0}}function Eg(t){var n=Or(t,2);n!==null&&ni(n,t,2)}function qf(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Wr){Lt(!0);try{a()}finally{Lt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},n}function Tg(t,n,a,s){return t.baseState=a,Xf(t,Ze,typeof s=="function"?s:Aa)}function xy(t,n,a,s,l){if(gu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};_t.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,bg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function bg(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=_t.T,m={};m.types=c!==null?c.types:null,_t.T=m;try{var b=a(l,s),I=_t.S;I!==null&&I(m,b),Ag(t,n,b)}catch(J){Yf(t,n,J)}finally{c!==null&&m.types!==null&&(c.types=m.types),_t.T=c}}else try{c=a(l,s),Ag(t,n,c)}catch(J){Yf(t,n,J)}}function Ag(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Rg(t,n,s)},function(s){return Yf(t,n,s)}):Rg(t,n,a)}function Rg(t,n,a){n.status="fulfilled",n.value=a,Cg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,bg(t,a)))}function Yf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Cg(n),n=n.next;while(n!==s)}t.action=null}function Cg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function wg(t,n){return n}function Ng(t,n){if(ye){var a=Qe.formState;if(a!==null){t:{var s=_e;if(ye){if(je){e:{for(var l=je,c=Ci;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ni(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){je=Ni(l.nextSibling),s=l.data==="F!";break t}}Qa(s)}s=!1}s&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wg,lastRenderedState:n},a.queue=s,a=Kg.bind(null,_e,s),s.dispatch=a,s=qf(!1),c=$f.bind(null,_e,!1,s.queue),s=qn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=xy.bind(null,_e,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function Dg(t){var n=hn();return Ug(n,Ze,t)}function Ug(t,n,a){if(n=Xf(t,n,wg)[0],t=hu(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Zo(n)}catch(m){throw m===Rs?iu:m}else s=n;n=hn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(_e.flags|=2048,Ds(9,{destroy:void 0},Sy.bind(null,l,a),null)),[s,c,t]}function Sy(t,n){t.action=n}function Lg(t){var n=hn(),a=Ze;if(a!==null)return Ug(n,a,t);hn(),n=n.memoizedState,a=hn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Ds(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=_e.updateQueue,n===null&&(n=fu(),_e.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Og(){return hn().memoizedState}function pu(t,n,a,s){var l=qn();_e.flags|=t,l.memoizedState=Ds(1|n,{destroy:void 0},a,s===void 0?null:s)}function mu(t,n,a,s){var l=hn();s=s===void 0?null:s;var c=l.memoizedState.inst;Ze!==null&&s!==null&&zf(s,Ze.memoizedState.deps)?l.memoizedState=Ds(n,c,a,s):(_e.flags|=t,l.memoizedState=Ds(1|n,c,a,s))}function Pg(t,n){pu(8390656,8,t,n)}function Zf(t,n){mu(2048,8,t,n)}function yy(t){_e.flags|=4;var n=_e.updateQueue;if(n===null)n=fu(),_e.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Ig(t){var n=hn().memoizedState;return yy({ref:n,nextImpl:t}),function(){if((Be&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Fg(t,n){return mu(4,2,t,n)}function zg(t,n){return mu(4,4,t,n)}function Bg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Hg(t,n,a){a=a!=null?a.concat([t]):null,mu(4,4,Bg.bind(null,n,t),a)}function Kf(){}function Gg(t,n){var a=hn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&zf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Vg(t,n){var a=hn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&zf(n,s[1]))return s[0];if(s=t(),Wr){Lt(!0);try{t()}finally{Lt(!1)}}return a.memoizedState=[s,n],s}function Qf(t,n,a){return a===void 0||(ba&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=J0(),_e.lanes|=t,lr|=t,a)}function kg(t,n,a,s){return ci(a,n)?a:nr.current!==null?(t=Qf(t,a,s),ci(t,n)||(vn=!0),t):(ba&106)===0||(ba&1073741824)!==0&&(Ae&261930)===0?(vn=!0,t.memoizedState=a):(t=J0(),_e.lanes|=t,lr|=t,n)}function Xg(t,n,a,s,l){var c=Nt.p;Nt.p=c!==0&&8>c?c:8;var m=_t.T,b={};b.types=m!==null?m.types:null,_t.T=b,$f(t,!1,n,a);try{var I=l(),J=_t.S;if(J!==null&&J(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ct=gy(I,s);Ko(t,n,ct,mi(t))}else Ko(t,n,s,mi(t))}catch(Tt){Ko(t,n,{then:function(){},status:"rejected",reason:Tt},mi())}finally{Nt.p=c,m!==null&&b.types!==null&&(m.types=b.types),_t.T=m}}function My(){}function jf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=Wg(t).queue;Xg(t,l,n,ee,a===null?My:function(){return qg(t),a(s)})}function Wg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ee,baseState:ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:ee},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function qg(t){var n=Wg(t);n.next===null&&(n=t.alternate.memoizedState),Ko(t,n.next.queue,{},mi())}function Jf(){return On(Qs)}function Yg(){return hn().memoizedState}function Zg(){return hn().memoizedState}function Ey(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();t=tr(a);var s=er(n,t,a);s!==null&&(ni(s,n,a),ko(s,n,a)),n={cache:Af()},t.payload=n;return}n=n.return}}function Ty(t,n,a){var s=mi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gu(t)?Qg(n,a):(a=_f(t,n,a,s),a!==null&&(ni(a,t,s),jg(a,n,s)))}function Kg(t,n,a){var s=mi();Ko(t,n,a,s)}function Ko(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gu(t))Qg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var m=n.lastRenderedState,b=c(m,a);if(l.hasEagerState=!0,l.eagerState=b,ci(b,m))return Yl(t,n,l,0),Qe===null&&ql(),!1}catch{}if(a=_f(t,n,l,s),a!==null)return ni(a,t,s),jg(a,n,s),!0}return!1}function $f(t,n,a,s){if(s={lane:2,revertLane:kd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},gu(t)){if(n)throw Error(r(479))}else n=_f(t,a,s,2),n!==null&&ni(n,t,2)}function gu(t){var n=t.alternate;return t===_e||n!==null&&n===_e}function Qg(t,n){ws=uu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function jg(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,bo(t,a)}}var _u={readContext:On,use:du,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},Jg={readContext:On,use:du,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:On,useEffect:Pg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,pu(4194308,4,Bg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return pu(4194308,4,t,n)},useInsertionEffect:function(t,n){pu(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var s=t();if(Wr){Lt(!0);try{t()}finally{Lt(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=qn();if(a!==void 0){var l=a(n);if(Wr){Lt(!0);try{a(n)}finally{Lt(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=Ty.bind(null,_e,t),[s.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=qf(t);var n=t.queue,a=Kg.bind(null,_e,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Kf,useDeferredValue:function(t,n){var a=qn();return Qf(a,t,n)},useTransition:function(){var t=qf(!1);return t=Xg.bind(null,_e,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=_e,l=qn();if(ye){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Qe===null)throw Error(r(349));(Ae&127)!==0||xg(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,Pg(yg.bind(null,s,c,t),[t]),s.flags|=2048,Ds(9,{destroy:void 0},Sg.bind(null,s,c,a,n),null),a},useId:function(){var t=qn(),n=Qe.identifierPrefix;if(ye){var a=Ji,s=ji;a=(s&~(1<<32-Kt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=_y++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Jf,useFormState:Ng,useActionState:Ng,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=$f.bind(null,_e,!0,a),a.dispatch=n,[t,n]},useMemoCache:kf,useCacheRefresh:function(){return qn().memoizedState=Ey.bind(null,_e)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((Be&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},$g={readContext:On,use:du,useCallback:Gg,useContext:On,useEffect:Zf,useImperativeHandle:Hg,useInsertionEffect:Fg,useLayoutEffect:zg,useMemo:Vg,useReducer:hu,useRef:Og,useState:function(){return hu(Aa)},useDebugValue:Kf,useDeferredValue:function(t,n){var a=hn();return kg(a,Ze.memoizedState,t,n)},useTransition:function(){var t=hu(Aa)[0],n=hn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:vg,useId:Yg,useHostTransitionStatus:Jf,useFormState:Dg,useActionState:Dg,useOptimistic:function(t,n){var a=hn();return Tg(a,Ze,t,n)},useMemoCache:kf,useCacheRefresh:Zg,useEffectEvent:Ig},by={readContext:On,use:du,useCallback:Gg,useContext:On,useEffect:Zf,useImperativeHandle:Hg,useInsertionEffect:Fg,useLayoutEffect:zg,useMemo:Vg,useReducer:Wf,useRef:Og,useState:function(){return Wf(Aa)},useDebugValue:Kf,useDeferredValue:function(t,n){var a=hn();return Ze===null?Qf(a,t,n):kg(a,Ze.memoizedState,t,n)},useTransition:function(){var t=Wf(Aa)[0],n=hn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:vg,useId:Yg,useHostTransitionStatus:Jf,useFormState:Lg,useActionState:Lg,useOptimistic:function(t,n){var a=hn();return Ze!==null?Tg(a,Ze,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:kf,useCacheRefresh:Zg,useEffectEvent:Ig};function td(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:y({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ed={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=mi(),l=tr(s);l.payload=n,a!=null&&(l.callback=a),n=er(t,l,s),n!==null&&(ni(n,t,s),ko(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=mi(),l=tr(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=er(t,l,s),n!==null&&(ni(n,t,s),ko(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=mi(),s=tr(a);s.tag=2,n!=null&&(s.callback=n),n=er(t,s,a),n!==null&&(ni(n,t,a),ko(n,t,a))}};function t0(t,n,a,s,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,m):n.prototype&&n.prototype.isPureReactComponent?!Po(a,s)||!Po(l,c):!0}function e0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&ed.enqueueReplaceState(n,n.state,null)}function qr(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=y({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function n0(t){Wl(t)}function i0(t){console.error(t)}function a0(t){Wl(t)}function vu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function r0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function nd(t,n,a){return a=tr(a),a.tag=3,a.payload={element:null},a.callback=function(){vu(t,n)},a}function s0(t){return t=tr(t),t.tag=3,t}function o0(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){r0(n,a,s)}}var m=a.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){r0(n,a,s),typeof l!="function"&&(ur===null?ur=new Set([this]):ur.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function Ay(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&zr(n,a,l,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?Bu():a.alternate===null&&cn===0&&(cn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===au?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Hd(t,s,l)),!1;case 22:return a.flags|=65536,s===au?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Hd(t,s,l)),!1}throw Error(r(435,a.tag))}return Hd(t,s,l),Bu(),!1}if(ye)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==Mf&&(t=Error(r(422),{cause:s}),zo(bi(t,a)))):(s!==Mf&&(n=Error(r(423),{cause:s}),zo(bi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=bi(s,a),l=nd(t.stateNode,s,l),Uf(t,l),cn!==4&&(cn=2)),!1;var c=Error(r(520),{cause:s});if(c=bi(c,a),il===null?il=[c]:il.push(c),cn!==4&&(cn=2),n===null)return!0;s=bi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=nd(a.stateNode,s,t),Uf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ur===null||!ur.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=s0(l),o0(l,t,a,s),Uf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var id=Error(r(461)),vn=!1;function En(t,n,a,s){n.child=t===null?fg(n,null,a,s):Xr(n,t.child,a,s)}function l0(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var m={};for(var b in s)b!=="ref"&&(m[b]=s[b])}else m=s;return Br(n),s=Bf(t,n,a,m,c,l),b=Hf(),t!==null&&!vn?(Gf(t,n,l),Ra(t,n,l)):(ye&&b&&jl(n),n.flags|=1,En(t,n,s,l),n.child)}function u0(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!vf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,c0(t,n,c,s,l)):(t=Kl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!fd(t,l)){var m=c.memoizedProps;if(a=a.compare,a=a!==null?a:Po,a(m,s)&&t.ref===n.ref)return Ra(t,n,l)}return n.flags|=1,t=ya(c,s),t.ref=n.ref,t.return=n,n.child=t}function c0(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(Po(c,s)&&t.ref===n.ref)if(vn=!1,n.pendingProps=s=c,fd(t,l))(t.flags&131072)!==0&&(vn=!0);else return n.lanes=t.lanes,Ra(t,n,l)}return ad(t,n,a,s,l)}function f0(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return d0(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&nu(n,c!==null?c.cachePool:null),c!==null?pg(n,c):Of(),mg(n);else return s=n.lanes=536870912,d0(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(nu(n,c.cachePool),pg(n,c),ar(),n.memoizedState=null):(t!==null&&nu(n,null),Of(),ar());return En(t,n,l,a),n.child}function Qo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function d0(t,n,a,s,l){var c=Cf();return c=c===null?null:{parent:gn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&nu(n,null),Of(),mg(n),t!==null&&zr(t,n,s,!0),n.childLanes=l,null}function xu(t,n){return n=Su({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function h0(t,n,a){return Xr(n,t.child,null,a),t=xu(n,n.pendingProps),t.flags|=2,fi(n),n.memoizedState=null,t}function Ry(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(s.mode==="hidden")return t=xu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Qo(null,t);if(If(n),(t=je)?(t=B_(t,Ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ji,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=Qm(t),a.return=n,n.child=a,Cn=n,je=null)):t=null,t===null)throw Qa(n);return n.lanes=536870912,null}return xu(n,s)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(If(n),l)if(n.flags&256)n.flags&=-257,n=h0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(vn||zr(t,n,a,!1),l=(a&t.childLanes)!==0,vn||l){if(nr.current===null){if(s=Qe,s!==null&&(m=Wa(s,a),m!==0&&m!==c.retryLane))throw c.retryLane=m,Or(t,m),ni(s,t,m),id;Bu()}n=h0(t,n,a)}else t=c.treeContext,je=Ni(m.nextSibling),Cn=n,ye=!0,Ka=null,Ci=!1,t!==null&&$m(n,t),n=xu(n,s),n.flags|=134221824;return n}return t=ya(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Us(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ad(t,n,a,s,l){return Br(n),a=Bf(t,n,a,s,void 0,l),s=Hf(),t!==null&&!vn?(Gf(t,n,l),Ra(t,n,l)):(ye&&s&&jl(n),n.flags|=1,En(t,n,a,l),n.child)}function p0(t,n,a,s,l,c){return Br(n),n.updateQueue=null,a=_g(n,s,a,l),gg(t),s=Hf(),t!==null&&!vn?(Gf(t,n,c),Ra(t,n,c)):(ye&&s&&jl(n),n.flags|=1,En(t,n,a,c),n.child)}function m0(t,n,a,s,l){if(Br(n),n.stateNode===null){var c=Ms,m=a.contextType;typeof m=="object"&&m!==null&&(c=On(m)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=ed,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},Nf(n),m=a.contextType,c.context=typeof m=="object"&&m!==null?On(m):Ms,c.state=n.memoizedState,m=a.getDerivedStateFromProps,typeof m=="function"&&(td(n,a,m,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&ed.enqueueReplaceState(c,c.state,null),Wo(n,s,c,l),Xo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,I=qr(a,b);c.props=I;var J=c.context,ct=a.contextType;m=Ms,typeof ct=="object"&&ct!==null&&(m=On(ct));var Tt=a.getDerivedStateFromProps;ct=typeof Tt=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,ct||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||J!==m)&&e0(n,c,s,m),$a=!1;var Q=n.memoizedState;c.state=Q,Wo(n,s,c,l),Xo(),J=n.memoizedState,b||Q!==J||$a?(typeof Tt=="function"&&(td(n,a,Tt,s),J=n.memoizedState),(I=$a||t0(n,a,I,s,Q,J,m))?(ct||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=J),c.props=s,c.state=J,c.context=m,s=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Df(t,n),m=n.memoizedProps,ct=qr(a,m),c.props=ct,Tt=n.pendingProps,Q=c.context,J=a.contextType,I=Ms,typeof J=="object"&&J!==null&&(I=On(J)),b=a.getDerivedStateFromProps,(J=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==Tt||Q!==I)&&e0(n,c,s,I),$a=!1,Q=n.memoizedState,c.state=Q,Wo(n,s,c,l),Xo();var lt=n.memoizedState;m!==Tt||Q!==lt||$a||t!==null&&t.dependencies!==null&&tu(t.dependencies)?(typeof b=="function"&&(td(n,a,b,s),lt=n.memoizedState),(ct=$a||t0(n,a,ct,s,Q,lt,I)||t!==null&&t.dependencies!==null&&tu(t.dependencies))?(J||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,lt,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,lt,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=lt),c.props=s,c.state=lt,c.context=I,s=ct):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,Us(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Xr(n,t.child,null,l),n.child=Xr(n,null,a,l)):En(t,n,a,l),n.memoizedState=c.state,t=n.child):t=Ra(t,n,l),t}function g0(t,n,a,s){return Ir(),n.flags|=256,En(t,n,a,s),n.child}var rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sd(t){return{baseLanes:t,cachePool:rg()}}function od(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=pi),t}function _0(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(In.current&2)!==0),m&&(l=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(l?ir(n):ar(),(t=je)?(t=B_(t,Ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ji,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=Qm(t),a.return=n,n.child=a,Cn=n,je=null)):t=null,t===null)throw Qa(n);return sh(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(ar(),l=n.mode,c=Su({mode:"hidden",children:c},l),s=Pr(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=sd(a),s.childLanes=od(t,m,a),n.memoizedState=rd,Qo(null,s)):(ir(n),ld(n,c))}var b=t.memoizedState;if(b!==null){var I=b.dehydrated;if(I!==null)return Cy(t,n,c,m,s,I,b,a)}return l?(ar(),l=s.fallback,c=n.mode,b=t.child,I=b.sibling,s=ya(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,I!==null?l=ya(I,l):(l=Pr(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Qo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=sd(a):(c=l.cachePool,c!==null?(b=gn._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=rg(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=od(t,m,a),n.memoizedState=rd,Qo(t.child,s)):(ir(n),a=t.child,t=a.sibling,a=ya(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=a,n.memoizedState=null,a)}function ld(t,n){return n=Su({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Su(t,n){return t=Jn(22,t,null,n),t.lanes=0,t}function yu(t,n,a){return Xr(n,t.child,null,a),t=ld(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Cy(t,n,a,s,l,c,m,b){if(a)return n.flags&256?(ir(n),n.flags&=-257,yu(t,n,b)):n.memoizedState!==null?(ar(),n.child=t.child,n.flags|=128,null):(ar(),c=l.fallback,m=n.mode,l=Su({mode:"visible",children:l.children},m),c=Pr(c,m,b,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Xr(n,t.child,null,b),l=n.child,l.memoizedState=sd(b),l.childLanes=od(t,s,b),n.memoizedState=rd,Qo(null,l));if(ir(n),sh(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,zo({value:l,source:null,stack:null})),yu(t,n,b)}if(vn||zr(t,n,b,!1),s=(b&t.childLanes)!==0,vn||s){if(nr.current!==null)return yu(t,n,b);if(s=Qe,s!==null&&(l=Wa(s,b),l!==0&&l!==m.retryLane))throw m.retryLane=l,Or(t,l),ni(s,t,l),id;return rh(c)||Bu(),yu(t,n,b)}return rh(c)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,je=Ni(c.nextSibling),Cn=n,ye=!0,Ka=null,Ci=!1,t!==null&&$m(n,t),n=ld(n,l.children),n.flags|=134221824,n)}function v0(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),$l(t.return,n,a)}function x0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&lu(a)===null&&(n=t),t=t.sibling}return n}function Mu(t,n,a,s,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=s,m.tail=a,m.tailMode=l,m.treeForkCount=c)}function ud(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function cd(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var m=In.current;if(n.flags&128)return qo(n,m),null;var b=(m&2)!==0;if(b?(m=m&1|2,n.flags|=128):m&=1,qo(n,m),l==="backwards"&&t!==null?(ud(t),En(t,n,s,a),ud(t)):En(t,n,s,a),s=ye?Fo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&v0(t,a,n);else if(t.tag===19)v0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=x0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,ud(n)),Mu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&lu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Mu(n,!0,a,null,c,s);break;case"together":Mu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=x0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),Mu(n,!1,l,a,c,s)}return n.child}function S0(t,n,a){var s=n.pendingProps;return ja(n,n.type,s.value),En(t,n,s.children,a),n.child}function Ra(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),lr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(zr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ya(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ya(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function fd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&tu(t)))}function wy(t,n,a){switch(n.tag){case 3:mn(n,n.stateNode.containerInfo),ja(n,gn,t.memoizedState.cache),Ir();break;case 27:case 5:yn(n);break;case 4:mn(n,n.stateNode.containerInfo);break;case 10:ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,If(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return ir(n),n.flags|=128,null;s=zr(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?_0(t,n,a):(ir(n),t=Ra(t,n,a),t!==null?t.sibling:null)}ir(n);break;case 19:if(n.flags&128)return cd(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(zr(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return cd(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),qo(n,In.current),s)break;return null;case 22:return n.lanes=0,f0(t,n,a,n.pendingProps);case 24:ja(n,gn,t.memoizedState.cache)}return Ra(t,n,a)}function y0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)vn=!0;else{if(!fd(t,a)&&(n.flags&128)===0)return vn=!1,wy(t,n,a);vn=(t.flags&131072)!==0}else vn=!1,ye&&(n.flags&1048576)!==0&&Jm(n,Fo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Vr(n.elementType),n.type=t,typeof t=="function")vf(t)?(s=qr(t,s),n.tag=1,n=m0(null,n,t,s,a)):(n.tag=0,n=ad(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===Y){n.tag=11,n=l0(null,n,t,s,a);break t}else if(l===tt){n.tag=14,n=u0(null,n,t,s,a);break t}else if(l===it){n.tag=10,n.type=t,n=S0(null,n,a);break t}}throw n=kt(t)||t,Error(r(306,n,""))}}return n;case 0:return ad(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=qr(s,n.pendingProps),m0(t,n,s,l,a);case 3:t:{if(mn(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,Df(t,n),Wo(n,s,null,a);var m=n.memoizedState;if(s=m.cache,ja(n,gn,s),s!==c.cache&&bf(n,[gn],a,!0),Xo(),s=m.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=g0(t,n,s,a);break t}else if(s!==l){l=bi(Error(r(424)),n),zo(l),n=g0(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,je=Ni(t.firstChild),Cn=n,ye=!0,Ka=null,Ci=!0,a=fg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ir(),s===l){n=Ra(t,n,a);break t}En(t,n,s,a)}n=n.child}return n;case 26:return Us(t,n),t===null?(a=q_(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=b_(n.type,n.pendingProps,en.current,n)):n.memoizedState=q_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return yn(n),t===null&&ye&&(s=n.stateNode=V_(n.type,n.pendingProps,en.current),Cn=n,Ci=!0,l=je,dr(n.type)?(oh=l,je=Ni(s.firstChild)):je=l),En(t,n,n.pendingProps.children,a),Us(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((l=s=je)&&(s=EM(s,n.type,n.pendingProps,Ci),s!==null?(n.stateNode=s,Cn=n,je=Ni(s.firstChild),Ci=!1,l=!0):l=!1),l||Qa(n)),yn(n),l=n.type,c=n.pendingProps,m=t!==null?t.memoizedProps:null,s=c.children,Jd(l,c)?s=null:m!==null&&Jd(l,m)&&(n.flags|=32),n.memoizedState!==null&&(l=Bf(t,n,vy,null,null,a),Qs._currentValue=l),Us(t,n),En(t,n,s,a),n.child;case 6:return t===null&&ye&&((t=a=je)&&(a=TM(a,n.pendingProps,Ci),a!==null?(n.stateNode=a,Cn=n,je=null,t=!0):t=!1),t||Qa(n)),null;case 13:return _0(t,n,a);case 4:return mn(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Xr(n,null,s,a):En(t,n,s,a),n.child;case 11:return l0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Us(t,n),En(t,n,s,a),n.child;case 8:return En(t,n,n.pendingProps.children,a),n.child;case 12:return En(t,n,n.pendingProps.children,a),n.child;case 10:return S0(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Br(n),l=On(l),s=s(l),n.flags|=1,En(t,n,s,a),n.child;case 14:return u0(t,n,n.type,n.pendingProps,a);case 15:return c0(t,n,n.type,n.pendingProps,a);case 19:return cd(t,n,a);case 31:return Ry(t,n,a);case 22:return f0(t,n,a,n.pendingProps);case 24:return Br(n),s=On(gn),t===null?(l=Cf(),l===null&&(l=Qe,c=Af(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},Nf(n),ja(n,gn,l)):((t.lanes&a)!==0&&(Df(t,n),Wo(n,null,null,a),Xo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),ja(n,gn,s)):(s=c.cache,ja(n,gn,s),s!==l.cache&&bf(n,[gn],a,!0))),En(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&jl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Us(t,n),En(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ca(t){t.flags|=4}function dd(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Q_(n,s):Q_(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(n_())t.flags|=8192;else throw kr=au,wf}else t.flags&=-16777217}function M0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!j_(n))if(n_())t.flags|=8192;else throw kr=au,wf}function Eu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?cs():536870912,t.lanes|=n,Fs|=n)}function jo(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function Ny(t,n,a){var s=n.pendingProps;switch(yf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Ta(gn),Z(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(bs(n)?Ca(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ef())),Je(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(Ca(n),c!==null?(Je(n),M0(n,c)):(Je(n),dd(n,l,null,s,a))):c?c!==t.memoizedState?(Ca(n),Je(n),M0(n,c)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Ca(n),Je(n),dd(n,l,t,s,a)),null;case 27:if(Le(n),a=en.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ca(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}t=tn.current,bs(n)?tg(n):(t=V_(l,s,a),n.stateNode=t,Ca(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(Le(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ca(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}if(c=tn.current,bs(n))tg(n);else{var m=ll(en.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?m.createElement("select",{is:s.is}):m.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?m.createElement(l,{is:s.is}):m.createElement(l)}}c[Mn]=n,c[Ln]=s;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=c;t:switch(zn(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Ca(n)}}return Je(n),n.subtreeFlags&=-33554433,dd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Ca(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=en.current,bs(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Cn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Mn]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||y_(t.nodeValue,a)),t||Qa(n,!0)}else t=ll(t).createTextNode(s),t[Mn]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=bs(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Mn]=n}else Ir(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=Ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=bs(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Mn]=n}else Ir(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),l=!1}else l=Ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Eu(n,n.updateQueue),Je(n),null);case 4:return Z(),t===null&&Yd(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return Ta(n.type),Je(n),null;case 19:if(Ff(n),s=n.memoizedState,s===null)return Je(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)jo(s,!1);else{if(cn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=lu(t),c!==null){for(n.flags|=128,jo(s,!1),t=c.updateQueue,n.updateQueue=t,Eu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Km(a,t),a=a.sibling;return qo(n,In.current&1|2),ye&&Ma(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&ut()>Pu&&(n.flags|=128,l=!0,jo(s,!1),n.lanes=4194304)}else{if(!l)if(t=lu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,Eu(n,t),jo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!ye)return Je(n),null}else 2*ut()-s.renderingStartTime>Pu&&a!==536870912&&(n.flags|=128,l=!0,jo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=ut(),t.sibling=null,c=In.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||ye?qo(n,c):(a=c,se(Pn,n),se(In,a),Gn===null&&(Gn=n)),ye&&Ma(n,s.treeForkCount),t}return Je(n),null;case 22:case 23:return fi(n),Pf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Eu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&be(Gr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ta(gn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(r(156,n.tag))}function Dy(t,n){switch(yf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ta(gn),Z(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Le(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(r(340));Ir()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(fi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ir()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Ff(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return Z(),null;case 10:return Ta(n.type),null;case 22:case 23:return fi(n),Pf(),t!==null&&be(Gr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ta(gn),null;case 25:return null;default:return null}}function E0(t,n){switch(yf(n),n.tag){case 3:Ta(gn),Z();break;case 26:case 27:case 5:Le(n);break;case 4:Z();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:Ff(n);break;case 10:Ta(n.type);break;case 22:case 23:fi(n),Pf(),t!==null&&be(Gr);break;case 24:Ta(gn)}}function Jo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,m=a.inst;s=c(),m.destroy=s}a=a.next}while(a!==l)}}catch(b){Xe(n,n.return,b)}}function rr(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var m=s.inst,b=m.destroy;if(b!==void 0){m.destroy=void 0,l=n;var I=a,J=b;try{J()}catch(ct){Xe(l,I,ct)}}}s=s.next}while(s!==c)}}catch(ct){Xe(n,n.return,ct)}}function T0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{hg(n,a)}catch(s){Xe(t,t.return,s)}}}function b0(t,n,a){a.props=qr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Xe(t,n,s)}}function $i(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=xa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=U_(c)),s=l.ref;break;case 7:if(t.stateNode===null){var m=new gi(t);_(t.child,!1,yM,m,void 0,void 0),t.stateNode=m}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){Xe(t,n,b)}}function Fn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Xe(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Xe(t,n,l)}else a.current=null}function Tu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)z_(t.stateNode,n[a])}function A0(t){for(var n=t.return;n!==null&&(pd(n)&&z_(t.stateNode,n.stateNode),!hd(n));)n=n.return}function $o(t){for(var n=t.return;n!==null&&(pd(n)&&MM(t.stateNode,n.stateNode),!hd(n));)n=n.return}function hd(t){return t.tag===5||t.tag===3||t.tag===27}function pd(t){return t&&t.tag===7&&t.stateNode!==null}function md(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Xe(t,t.return,l)}}function gd(t,n,a){try{var s=t.stateNode;iM(s,t.type,a,n),s[Ln]=n}catch(l){Xe(t,t.return,l)}}function R0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&dr(t.type)||t.tag===4}function _d(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||R0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&dr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vd(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Qi)),Tu(t,s),ce=!0;else if(l!==4&&(l===27&&(Tu(t,s),s=null,dr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(vd(t,n,a,s),t=t.sibling;t!==null;)vd(t,n,a,s),t=t.sibling}function bu(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),Tu(t,s),ce=!0;else if(l!==4&&(l===27&&(Tu(t,s),s=null,dr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(bu(t,n,a,s),t=t.sibling;t!==null;)bu(t,n,a,s),t=t.sibling}function C0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);zn(n,s,a),n[Mn]=t,n[Ln]=a}catch(c){Xe(t,t.return,c)}}var Au=!1,di=null;function w0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Au=!0)}var ta=null;function N0(){var t=ta;return ta=null,t}var $n=0;function Ls(t,n,a,s,l){return $n=0,D0(t.child,n,a,s,l)}function D0(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(s!==null){var b=eh(m);s.push(b),b.view&&(c=!0)}else c||eh(m).view&&(c=!0);Au=!0,N_(m,$n===0?n:n+"_"+$n,a),$n++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||D0(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function ea(t,n){for(;t!==null;)t.tag===5?D_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ea(t.child,n)),t=t.sibling}function Ru(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ru(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=Sa(n.default,n.share),n!=="none"&&(Ls(t,a,n,null,!1)||ea(t.child,!1))}t=t.sibling}}function xd(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=xa(s,a),c=Sa(s.default,a.paired?s.share:s.enter);c!=="none"?Ls(t,l,c,null,!1)?(Ru(t),a.paired||n||Gs(t,s.onEnter)):ea(t.child,!1):Ru(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xd(t,n),t=t.sibling;else Ru(t)}function Sd(t){if(di!==null&&di.size!==0){var n=di;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=Sa(a.default,a.share);if(c!=="none"&&(Ls(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Gs(t,a.onShare)):ea(t.child,!1)),n.delete(s),n.size===0)break}}}Sd(t)}t=t.sibling}}}function yd(t){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode),s=di!==null?di.get(a):void 0,l=Sa(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(Ls(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,di.delete(a),Gs(t,n.onShare)):Gs(t,n.onExit):ea(t.child,!1)),di!==null&&Sd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yd(t),t=t.sibling;else di!==null&&Sd(t)}function U0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode);n=Sa(n.default,n.update),t.flags&=-5,n!=="none"&&Ls(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&U0(t);t=t.sibling}}function Md(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ea(t.child,!1))}Md(t)}t=t.sibling}}function Cu(t){if(t.tag===30)t.stateNode.paired=null,ea(t.child,!1),Md(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cu(t),t=t.sibling;else Md(t)}function L0(t){for(t=t.child;t!==null;)t.tag===30?ea(t.child,!1):(t.subtreeFlags&33554432)!==0&&L0(t),t=t.sibling}function Ed(t,n,a,s,l,c,m){for(var b=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&$n<c.length){var J=c[$n],ct=eh(I);(J.view||ct.view)&&(b=!0);var Tt;if(Tt=(t.flags&4)===0)if(ct.clip)Tt=!0;else{Tt=J.rect;var Q=ct.rect;Tt=Tt.y!==Q.y||Tt.x!==Q.x||Tt.height!==Q.height||Tt.width!==Q.width}Tt&&(t.flags|=4),ct.abs?ct=!J.abs:(J=J.rect,ct=ct.rect,ct=J.height!==ct.height||J.width!==ct.width),ct&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&N_(I,$n===0?a:a+"_"+$n,l),b&&(t.flags&4)!==0||(ta===null&&(ta=[]),ta.push(I,$n===0?s:s+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:Ed(t,n.child,a,s,l,c,m)&&(b=!0));n=n.sibling}return b}function O0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=xa(a,s),c=Sa(a.default,a.update),m;m=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;$n=0,l=Ed(s,b,l,l,c,m,!1),(t.flags&4)!==0&&l&&Gs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&O0(t);t=t.sibling}}var wn=!1,He=!1,na=!1,Td=!1,P0=typeof WeakSet=="function"?WeakSet:Set,Nn=null,ia=!1,tl=!1,wu=!1,bd=!1;function Uy(t,n,a){if(t=t.containerInfo,Qd=js,t=Bm(t),ff(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break t}var b=0,I=-1,J=-1,ct=0,Tt=0,Q=t,lt=null;e:for(;;){for(var Xt;Q!==s||c!==0&&Q.nodeType!==3||(I=b+c),Q!==m||l!==0&&Q.nodeType!==3||(J=b+l),Q.nodeType===3&&(b+=Q.nodeValue.length),(Xt=Q.firstChild)!==null;)lt=Q,Q=Xt;for(;;){if(Q===t)break e;if(lt===s&&++ct===c&&(I=b),lt===m&&++Tt===l&&(J=b),(Xt=Q.nextSibling)!==null)break;Q=lt,lt=Q.parentNode}Q=Xt}s=I===-1||J===-1?null:{start:I,end:J}}else s=null}s=s||{start:0,end:0}}else s=null;for(jd={focusedElem:t,selectionRange:s},js=!1,a=(a&335544064)===a,Nn=n,n=a?9270:1024;Nn!==null;){if(t=Nn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&yd(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&w0(t),Nu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&yd(s),Nu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&w0(t),Nu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Nn=s):(a&&U0(t),Nu(a))}}di=null}function Nu(t){for(;Nn!==null;){var n=Nn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var m=qr(n.type,l);a=c.getSnapshotBeforeUpdate(m,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){Xe(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)ah(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":ah(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=xa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=Sa(l.default,l.update),l!=="none"&&Ls(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Nn=s;break}Nn=n.return}}function I0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:aa(t,a),s&4&&Jo(5,a);break;case 1:if(aa(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(m){Xe(a,a.return,m)}else{var l=qr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){Xe(a,a.return,m)}}s&64&&T0(a),s&512&&$i(a,a.return);break;case 3:if(aa(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{hg(t,n)}catch(m){Xe(a,a.return,m)}}break;case 27:n===null&&s&4&&C0(a);case 26:case 5:aa(t,a),n===null&&s&4&&md(a),s&512&&$i(a,a.return);break;case 12:aa(t,a);break;case 31:aa(t,a),s&4&&H0(t,a);break;case 13:aa(t,a),s&4&&G0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Xy.bind(null,a),bM(t,a))));break;case 22:if(s=a.memoizedState!==null||wn,!s){var c=n!==null&&n.memoizedState!==null||He;n=wn,l=He,wn=s,(He=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Bi(t,a,s)):aa(t,a),wn=n,He=l}break;case 30:aa(t,a),s&512&&$i(a,a.return);break;case 7:s&512&&$i(a,a.return);default:aa(t,a)}}function Ad(t,n){for(t=t.child;t!==null;)F0(t,n),t=t.sibling}function F0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(I){Xe(t,t.return,I)}Rd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ce=!0}catch(I){Xe(t,t.return,I)}break;case 18:try{var b=t.stateNode;n?w_(b,!0):w_(t.stateNode,!1)}catch(I){Xe(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Ad(t,n);break;default:Ad(t,n)}}function Rd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:F0(a,s);break t;case 22:a.memoizedState===null&&Rd(a,s);break t;default:Rd(a,s)}}t=t.sibling}}function z0(t){var n=t.alternate;n!==null&&(t.alternate=null,z0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ft(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var nn=null,ti=!1;function Fi(t,n,a){for(a=a.child;a!==null;)B0(t,n,a),a=a.sibling}function B0(t,n,a){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(te,a)}catch{}switch(a.tag){case 26:He||Fn(a,n),Fi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!He&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:He||Fn(a,n),$o(a);var s=nn,l=ti;dr(a.type)&&(nn=a.stateNode,ti=!1),Fi(t,n,a),k_(a.stateNode,a.type,a.memoizedProps),nn=s,ti=l;break;case 5:He||Fn(a,n),$o(a);case 6:if(a.tag===6&&$o(a),s=nn,l=ti,nn=null,Fi(t,n,a),nn=s,ti=l,nn!==null)if(ti)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),ce=!0}catch(c){Xe(a,n,c)}else try{nn.removeChild(a.stateNode),ce=!0}catch(c){Xe(a,n,c)}break;case 18:nn!==null&&(ti?(t=nn,C_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Js(t)):C_(nn,a.stateNode));break;case 4:s=nn,l=ti,nn=a.stateNode.containerInfo,ti=!0,Fi(t,n,a),nn=s,ti=l;break;case 0:case 11:case 14:case 15:rr(2,a,n),He||rr(4,a,n),Fi(t,n,a);break;case 1:He||(Fn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&b0(a,n,s)),Fi(t,n,a);break;case 21:Fi(t,n,a);break;case 22:He=(s=He)||a.memoizedState!==null,Fi(t,n,a),He=s;break;case 30:Fn(a,n),Fi(t,n,a);break;case 7:He||Fn(a,n),Fi(t,n,a);break;default:Fi(t,n,a)}}function H0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Js(t)}catch(a){Xe(n,n.return,a)}}}function G0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Js(t)}catch(a){Xe(n,n.return,a)}}function Ly(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new P0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new P0),n;default:throw Error(r(435,t.tag))}}function Du(t,n){var a=Ly(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=Wy.bind(null,t,s);s.then(l,l)}})}function Yn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],m=t,b=n,I=b;t:for(;I!==null;){switch(I.tag){case 27:if(dr(I.type)){nn=I.stateNode,ti=!1;break t}break;case 5:nn=I.stateNode,ti=!1;break t;case 3:case 4:nn=I.stateNode.containerInfo,ti=!0;break t}I=I.return}if(nn===null)throw Error(r(160));B0(m,b,c),nn=null,ti=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)V0(n,t,a),n=n.sibling}var zi=null;function V0(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var m=s[c];m.ref.impl=m.nextImpl}Yn(n,t,a),Zn(t),l&4&&(rr(3,t,t.return),Jo(3,t),rr(5,t,t.return));break;case 1:Yn(n,t,a),Zn(t),l&512&&(He||s===null||Fn(s,s.return)),l&64&&wn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=zi,Yn(n,t,a),Zn(t),l&512&&(He||s===null||Fn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(wn)t.stateNode=b_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[It]||s[Mn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),zn(s,n,a),s[Mn]=t,Gt(s),n=s;break t;case"link":if(c=K_("link","href",l).get(n+(a.href||""))){for(m=0;m<c.length;m++)if(s=c[m],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(m,1);break e}}s=l.createElement(n),zn(s,n,a),l.head.appendChild(s);break;case"meta":if(c=K_("meta","content",l).get(n+(a.content||""))){for(m=0;m<c.length;m++)if(s=c[m],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(m,1);break e}}s=l.createElement(n),zn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Mn]=t,Gt(s),n=s}t.stateNode=n}else wn||fh(c,t.type,t.stateNode);else t.stateNode=Z_(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||He||n.parentNode.removeChild(n)):l.count--,a===null?wn||fh(c,t.type,t.stateNode):Z_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&gd(t,t.memoizedProps,s.memoizedProps);break;case 27:Yn(n,t,a),Zn(t),l&512&&(He||s===null||Fn(s,s.return)),s!==null&&l&4&&gd(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=na,na=!1,Yn(n,t,a),na=c,Zn(t),l&512&&(He||s===null||Fn(s,s.return)),t.flags&32){n=t.stateNode;try{ms(n,""),ce=!0}catch(ct){Xe(t,t.return,ct)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,gd(t,n,s!==null?s.memoizedProps:n)),l&1024&&(Td=!0);break;case 6:if(Yn(n,t,a),Zn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ce=!0}catch(ct){Xe(t,t.return,ct)}}break;case 3:if(ce=!1,qu=null,c=zi,zi=ul(n.containerInfo),Yn(n,t,a),zi=c,Zn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Js(n.containerInfo)}catch(ct){Xe(t,t.return,ct)}Td&&(Td=!1,k0(t)),ce=!1;break;case 4:l=na,na=wn,s=Dr(),c=zi,zi=ul(t.stateNode.containerInfo),Yn(n,t,a),Zn(t),zi=c,ce&&tl&&(wu=!0),ce=s,na=l;break;case 12:Yn(n,t,a),Zn(t);break;case 31:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 13:Yn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Ou=ut()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 22:c=t.memoizedState!==null,m=s!==null&&s.memoizedState!==null;var b=wn,I=He,J=na;wn=b||c,na=J||c,He=I||m,Yn(n,t,a),He=I,na=J,wn=b,Zn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||m||wn||He||(n=m||He,a=wn,s=He,wn=c||wn,He=n,sr(t,2),wn=a,He=s),!c&&na||Ad(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Du(t,a))));break;case 19:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 30:l&512&&(He||s===null||Fn(s,s.return)),l=Dr(),c=tl,m=(a&335544064)===a,b=t.memoizedProps,tl=m&&Sa(b.default,b.update)!=="none",Yn(n,t,a),Zn(t),m&&s!==null&&ce&&(t.flags|=4),tl=c,ce=l;break;case 21:break;case 7:l&512&&(He||s===null||Fn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Yn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(R0(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(pd(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(hd(l))break;l=l.return}var m=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,I=_d(t);bu(t,I,b,m);break;case 5:var J=a.stateNode;a.flags&32&&(ms(J,""),a.flags&=-33);var ct=_d(t);bu(t,ct,J,m);break;case 3:case 4:var Tt=a.stateNode.containerInfo,Q=_d(t);vd(t,Q,Tt,m);break;default:throw Error(r(161))}}catch(lt){Xe(t,t.return,lt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function k0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;k0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,js=!0,n.reset(),js=!1),t=t.sibling}}function Os(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)X0(n,t),n=n.sibling;else O0(n)}function X0(t,n){var a=t.alternate;if(a===null)xd(t,!1);else switch(t.tag){case 3:if(bd=ia=!1,N0(),Os(n,t),!ia&&!wu){if(t=ta,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];D_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),bd=!0}ta=null;break;case 5:Os(n,t);break;case 4:s=ia,ia=!1,Os(n,t),ia&&(wu=!0),ia=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?xd(t,!1):Os(n,t));break;case 30:s=ia,l=N0(),ia=!1,Os(n,t),ia&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;n=xa(c,m),m=xa(a.memoizedProps,m);var b=Sa(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,$n=0,n=Ed(t,a,n,m,b,c,!0),$n!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Gs(t,t.memoizedProps.onUpdate),ta=l):l!==null&&(l.push.apply(l,ta),ta=l),ia=(t.flags&32)!==0?!0:s;break;default:Os(n,t)}}function aa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)I0(t,n.alternate,n),n=n.sibling}function sr(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:rr(4,a,a.return),sr(a,s);break;case 1:Fn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&b0(a,a.return,l),sr(a,s);break;case 27:(s&2)!==0&&k_(a.stateNode,a.type,a.memoizedProps);case 5:Fn(a,a.return),a.tag!==5&&a.tag!==27||$o(a),sr(a,s);break;case 6:$o(a);break;case 26:Fn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||He||l.parentNode.removeChild(l),sr(a,s);break;case 22:a.memoizedState===null&&sr(a,s);break;case 30:Fn(a,a.return),sr(a,s);break;case 7:Fn(a,a.return);default:sr(a,s)}t=t.sibling}}function Bi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,m=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Bi(l,c,a),Jo(4,c);break;case 1:if(Bi(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ct){Xe(s,s.return,ct)}if(s=c,l=s.updateQueue,l!==null){var I=s.stateNode;try{var J=l.shared.hiddenCallbacks;if(J!==null)for(l.shared.hiddenCallbacks=null,l=0;l<J.length;l++)dg(J[l],I)}catch(ct){Xe(s,s.return,ct)}}b&&m&64&&T0(c),$i(c,c.return);break;case 27:(a&2)!==0&&C0(c);case 5:c.tag!==5&&c.tag!==27||A0(c),Bi(l,c,a),b&&s===null&&m&4&&md(c),$i(c,c.return);break;case 6:A0(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||wn||fh(ul(I.ownerDocument),c.type,I),Bi(l,c,a),b&&s===null&&m&4&&md(c),$i(c,c.return);break;case 12:Bi(l,c,a);break;case 31:Bi(l,c,a),b&&m&4&&H0(l,c);break;case 13:Bi(l,c,a),b&&m&4&&G0(l,c);break;case 22:c.memoizedState===null&&Bi(l,c,a),$i(c,c.return);break;case 30:Bi(l,c,a),$i(c,c.return);break;case 7:$i(c,c.return);default:Bi(l,c,a)}n=n.sibling}}function Cd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Bo(a))}function wd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Bo(t))}function wi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)W0(t,n,a,s),n=n.sibling;else l&&L0(n)}function W0(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Cu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:wi(t,n,a,s),c&2048&&Jo(9,n);break;case 1:wi(t,n,a,s);break;case 3:wi(t,n,a,s),l&&bd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Bo(c)));break;case 12:if(c&2048){wi(t,n,a,s),c=n.stateNode;try{var m=n.memoizedProps,b=m.id,I=m.onPostCommit;typeof I=="function"&&I(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(J){Xe(n,n.return,J)}}else wi(t,n,a,s);break;case 31:wi(t,n,a,s);break;case 13:wi(t,n,a,s);break;case 23:break;case 22:m=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&Cu(b),m._visibility&2?wi(t,n,a,s):el(t,n)):(l&&b!==null&&b.memoizedState!==null&&Cu(n),m._visibility&2?wi(t,n,a,s):(m._visibility|=2,Ps(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Cd(b,n);break;case 24:wi(t,n,a,s),c&2048&&wd(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(ea(c.child,!0),ea(n.child,!0))),wi(t,n,a,s);break;default:wi(t,n,a,s)}}function Ps(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,m=n,b=a,I=s,J=m.flags;switch(m.tag){case 0:case 11:case 15:Ps(c,m,b,I,l),Jo(8,m);break;case 23:break;case 22:var ct=m.stateNode;m.memoizedState!==null?ct._visibility&2?Ps(c,m,b,I,l):el(c,m):(ct._visibility|=2,Ps(c,m,b,I,l)),l&&J&2048&&Cd(m.alternate,m);break;case 24:Ps(c,m,b,I,l),l&&J&2048&&wd(m.alternate,m);break;default:Ps(c,m,b,I,l)}n=n.sibling}}function el(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:el(a,s),l&2048&&Cd(s.alternate,s);break;case 24:el(a,s),l&2048&&wd(s.alternate,s);break;default:el(a,s)}n=n.sibling}}var Yr=8192;function Zr(t,n,a){if(t.subtreeFlags&Yr)for(t=t.child;t!==null;)q0(t,n,a),t=t.sibling}function q0(t,n,a){switch(t.tag){case 26:Zr(t,n,a),t.flags&Yr&&(t.memoizedState!==null?BM(a,zi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&$_(a,t)));break;case 5:Zr(t,n,a),t.flags&Yr&&(t=t.stateNode,(n&335544128)===n&&$_(a,t));break;case 3:case 4:var s=zi;zi=ul(t.stateNode.containerInfo),Zr(t,n,a),zi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Yr,Yr=16777216,Zr(t,n,a),Yr=s):Zr(t,n,a));break;case 30:if((t.flags&Yr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,di===null&&(di=new Map),di.set(s,l)}Zr(t,n,a);break;default:Zr(t,n,a)}}function Y0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function nl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Nn=s,K0(s,t)}Y0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Z0(t),t=t.sibling}function Z0(t){switch(t.tag){case 0:case 11:case 15:nl(t),t.flags&2048&&rr(9,t,t.return);break;case 3:nl(t);break;case 12:nl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uu(t)):nl(t);break;default:nl(t)}}function Uu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Nn=s,K0(s,t)}Y0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:rr(8,n,n.return),Uu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uu(n));break;default:Uu(n)}t=t.sibling}}function K0(t,n){for(;Nn!==null;){var a=Nn;switch(a.tag){case 0:case 11:case 15:rr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Bo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Nn=s;else t:for(a=t;Nn!==null;){s=Nn;var l=s.sibling,c=s.return;if(z0(s),s===a){Nn=null;break t}if(l!==null){l.return=c,Nn=l;break t}Nn=c}}}var Oy={getCacheForType:function(t){var n=On(gn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return On(gn).controller.signal}},Py=typeof WeakMap=="function"?WeakMap:Map,Be=0,Qe=null,Ee=null,Ae=0,ke=0,hi=null,or=!1,Is=!1,Nd=!1,wa=0,cn=0,lr=0,Kr=0,Lu=0,pi=0,Fs=0,il=null,ei=null,Dd=!1,Ou=0,Q0=0,Pu=1/0,Iu=null,ur=null,on=0,Hi=null,Qr=null,ra=0,Ud=0,Ld=null,j0=null,zs=null,Bs=null,Hs=null,al=0,Fu=null;function mi(){return(Be&2)!==0&&Ae!==0?Ae&-Ae:_t.T!==null?kd():Ro()}function J0(){if(pi===0)if((Ae&536870912)===0||ye){var t=li;li<<=1,(li&3932160)===0&&(li=262144),pi=t}else pi=536870912;return t=Pn.current,t!==null&&(t.flags|=32),pi}function Gs(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=U_(xa(t.memoizedProps,a))),Bs===null&&(Bs=[]),Bs.push(n.bind(null,s))}}function ni(t,n,a){(t===Qe&&(ke===2||ke===9)||t.cancelPendingCommit!==null)&&(Vs(t,0),cr(t,Ae,pi,!1)),Xa(t,a),((Be&2)===0||t!==Qe)&&(t===Qe&&((Be&2)===0&&(Kr|=a),cn===4&&cr(t,Ae,pi,!1)),sa(t))}function $0(t,n,a){if((Be&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||ka(t,n),l=s?zy(t,n):Pd(t,n,!0),c=s;do{if(l===0){Is&&!s&&cr(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!Iy(a)){l=Pd(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var b=t;l=il;var I=b.current.memoizedState.isDehydrated;if(I&&(Vs(b,m).flags|=256),m=Pd(b,m,!1),m!==2&&m!==6){if(Nd&&!I){b.errorRecoveryDisabledLanes|=c,Kr|=c,l=4;break t}c=ei,ei=l,c!==null&&(ei===null?ei=c:ei.push.apply(ei,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){Vs(t,0),cr(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:cr(s,n,pi,!or);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Ou+300-ut(),10<l)){if(cr(s,n,pi,!or),us(s,0,!0)!==0)break t;ra=n,s.timeoutHandle=th(t_.bind(null,s,a,ei,Iu,Dd,n,pi,Kr,Fs,or,c,"Throttled",-0,0),l);break t}t_(s,a,ei,Iu,Dd,n,pi,Kr,Fs,or,c,null,-0,0)}}break}while(!0);sa(t)}function t_(t,n,a,s,l,c,m,b,I,J,ct,Tt,Q,lt){t.timeoutHandle=-1;var Xt=n.subtreeFlags,$t=(c&335544064)===c;if(Tt=null,($t||Xt&8192||(Xt&16785408)===16785408)&&(Tt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qi},di=null,q0(n,c,Tt),$t&&(Xt=Tt,$t=t.containerInfo,$t=($t.nodeType===9?$t:$t.ownerDocument).__reactViewTransition,$t!=null&&(Xt.count++,Xt.waitingForViewTransition=!0,Xt=dl.bind(Xt),$t.finished.then(Xt,Xt))),Xt=(c&62914560)===c?Ou-ut():(c&4194048)===c?Q0-ut():0,Xt=HM(Tt,Xt),Xt!==null)){ra=c,t.cancelPendingCommit=Xt(l_.bind(null,t,n,c,a,s,l,m,b,I,J,ct,Tt,null,Q,lt)),cr(t,c,m,!J);return}l_(t,n,c,a,s,l,m,b,I,J,ct,Tt)}function Iy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!ci(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function cr(t,n,a,s){n=Eo(t,n),n&=~Lu,n&=~Kr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-Kt(l),m=1<<c;s[c]=-1,l&=~m}a!==0&&To(t,a,n)}function zu(){return(Be&6)===0?(rl(0),!1):!0}function Od(){if(Ee!==null){if(ke===0)var t=Ee.return;else t=Ee,Ea=Fr=null,Vf(t),Cs=null,Vo=0,t=Ee;for(;t!==null;)E0(t.alternate,t),t=t.return;Ee=null}}function Vs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,sM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ra=0,Od(),Qe=t,Ee=a=ya(t.current,null),Ae=n,ke=0,hi=null,or=!1,Is=ka(t,n),Nd=!1,Fs=pi=Lu=Kr=lr=cn=0,ei=il=null,Dd=!1,wa=Eo(t,n),ql(),a}function e_(t,n){_e=null,_t.H=_u,n===Rs||n===iu?(n=lg(),ke=3):n===wf?(n=lg(),ke=4):ke=n===id?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,hi=n,Ee===null&&(cn=1,vu(t,bi(n,t.current)))}function n_(){var t=Pn.current;return t===null?!0:(Ae&4194048)===Ae?Gn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Gn:!1}function i_(){var t=_t.H;return _t.H=_u,t===null?_u:t}function a_(){var t=_t.A;return _t.A=Oy,t}function Bu(){cn=4,or||(Ae&4194048)!==Ae&&Pn.current!==null||(Is=!0),(lr&134217727)===0&&(Kr&134217727)===0||Qe===null||cr(Qe,Ae,pi,!1)}function Pd(t,n,a){var s=Be;Be|=2;var l=i_(),c=a_();(Qe!==t||Ae!==n)&&(Iu=null,Vs(t,n)),n=!1;var m=cn;t:do try{if(ke!==0&&Ee!==null){var b=Ee,I=hi;switch(ke){case 8:Od(),m=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var J=ke;if(ke=0,hi=null,ks(t,b,I,J),a&&Is){m=0;break t}break;default:J=ke,ke=0,hi=null,ks(t,b,I,J)}}Fy(),m=cn;break}catch(ct){e_(t,ct)}while(!0);return n&&t.shellSuspendCounter++,Ea=Fr=null,Be=s,_t.H=l,_t.A=c,Ee===null&&(Qe=null,Ae=0,ql()),m}function Fy(){for(;Ee!==null;)r_(Ee)}function zy(t,n){var a=Be;Be|=2;var s=i_(),l=a_();Qe!==t||Ae!==n?(Iu=null,Pu=ut()+500,Vs(t,n)):Is=ka(t,n);t:do try{if(ke!==0&&Ee!==null){n=Ee;var c=hi;e:switch(ke){case 1:ke=0,hi=null,ks(t,n,c,1);break;case 2:case 9:if(sg(c)){ke=0,hi=null,s_(n);break}n=function(){ke!==2&&ke!==9||Qe!==t||(ke=7),sa(t)},c.then(n,n);break t;case 3:ke=7;break t;case 4:ke=5;break t;case 7:sg(c)?(ke=0,hi=null,s_(n)):(ke=0,hi=null,ks(t,n,c,7));break;case 5:var m=null;switch(Ee.tag){case 26:m=Ee.memoizedState;case 5:case 27:var b=Ee;if(m?j_(m):b.stateNode.complete){ke=0,hi=null;var I=b.sibling;if(I!==null)Ee=I;else{var J=b.return;J!==null?(Ee=J,Hu(J)):Ee=null}break e}}ke=0,hi=null,ks(t,n,c,5);break;case 6:ke=0,hi=null,ks(t,n,c,6);break;case 8:Od(),cn=6;break t;default:throw Error(r(462))}}By();break}catch(ct){e_(t,ct)}while(!0);return Ea=Fr=null,_t.H=s,_t.A=l,Be=a,Ee!==null?0:(Qe=null,Ae=0,ql(),cn)}function By(){for(;Ee!==null&&!wt();)r_(Ee)}function r_(t){var n=y0(t.alternate,t,wa);t.memoizedProps=t.pendingProps,n===null?Hu(t):Ee=n}function s_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=p0(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=p0(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:Vf(n);var s=n;s===Cn&&(ye?(Jl(s),s.tag===5&&s.stateNode!=null&&(je=s.stateNode)):(Jl(s),ye=!0));default:E0(a,n),n=Ee=Km(n,wa),n=y0(a,n,wa)}t.memoizedProps=t.pendingProps,n===null?Hu(t):Ee=n}function ks(t,n,a,s){Ea=Fr=null,Vf(n),Cs=null,Vo=0;var l=n.return;try{if(Ay(t,l,n,a,Ae)){cn=1,vu(t,bi(a,t.current)),Ee=null;return}}catch(c){if(l!==null)throw Ee=l,c;cn=1,vu(t,bi(a,t.current)),Ee=null;return}n.flags&32768?(ye||s===1?t=!0:Is||(Ae&536870912)!==0?t=!1:(or=t=!0,(s===2||s===9||s===3||s===6)&&(s=Pn.current,s!==null&&s.tag===13&&(s.flags|=16384))),o_(n,t)):Hu(n)}function Hu(t){var n=t;do{if((n.flags&32768)!==0){o_(n,or);return}t=n.return;var a=Ny(n.alternate,n,wa);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);cn===0&&(cn=5)}function o_(t,n){do{var a=Dy(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);cn=6,Ee=null}function l_(t,n,a,s,l,c,m,b,I,J,ct,Tt){t.cancelPendingCommit=null;do Gu();while(on!==0);if((Be&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Qe&&(Ee=Qe=null,Ae=0),Qr=n,Hi=t,ra=a,Ld=l,j0=s,Hy(t,n,a,m,b,I,Tt)}}function Hy(t,n,a,s,l,c,m){var b=n.lanes|n.childLanes;if(Ud=b,b|=gf,ds(t,a,b,s,l,c),Bs=null,(a&335544064)===a?(Hs=py(t),s=10262):(Hs=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,qy(yt,function(){return Bd(),null})):(t.callbackNode=null,t.callbackPriority=0),Au=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=_t.T,_t.T=null,l=Nt.p,Nt.p=2,c=Be,Be|=4;try{Uy(t,n,a)}finally{Be=c,Nt.p=l,_t.T=s}}on=1,Au?zs=dM(m,t.containerInfo,Hs,Id,Fd,Vy,zd,Bd,Gy):(Id(),Fd(),zd())}function Gy(t){if(on!==0){var n=Hi.onRecoverableError;n(t,{componentStack:null})}}function Vy(){on===3&&(on=0,X0(Qr,Hi),on=4)}function Id(){if(on===1){on=0;var t=Hi,n=Qr,a=ra,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=_t.T,_t.T=null;var l=Nt.p;Nt.p=2;var c=Be;Be|=4;try{tl=wu=!1,V0(n,t,a),a=jd;var m=Bm(t.containerInfo),b=a.focusedElem,I=a.selectionRange;if(m!==b&&b&&b.ownerDocument&&zm(b.ownerDocument.documentElement,b)){if(I!==null&&ff(b)){var J=I.start,ct=I.end;if(ct===void 0&&(ct=J),"selectionStart"in b)b.selectionStart=J,b.selectionEnd=Math.min(ct,b.value.length);else{var Tt=b.ownerDocument||document,Q=Tt&&Tt.defaultView||window;if(Q.getSelection){var lt=Q.getSelection(),Xt=b.textContent.length,$t=Math.min(I.start,Xt),ve=I.end===void 0?$t:Math.min(I.end,Xt);!lt.extend&&$t>ve&&(m=ve,ve=$t,$t=m);var j=Fm(b,$t),V=Fm(b,ve);if(j&&V&&(lt.rangeCount!==1||lt.anchorNode!==j.node||lt.anchorOffset!==j.offset||lt.focusNode!==V.node||lt.focusOffset!==V.offset)){var rt=Tt.createRange();rt.setStart(j.node,j.offset),lt.removeAllRanges(),$t>ve?(lt.addRange(rt),lt.extend(V.node,V.offset)):(rt.setEnd(V.node,V.offset),lt.addRange(rt))}}}}for(Tt=[],lt=b;lt=lt.parentNode;)lt.nodeType===1&&Tt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<Tt.length;b++){var Et=Tt[b];Et.element.scrollLeft=Et.left,Et.element.scrollTop=Et.top}}js=!!Qd,jd=Qd=null}finally{Be=c,Nt.p=l,_t.T=s}}t.current=n,on=2}}function Fd(){if(on===2){on=0;var t=Hi,n=Qr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=_t.T,_t.T=null;var s=Nt.p;Nt.p=2;var l=Be;Be|=4;try{I0(t,n.alternate,n)}finally{Be=l,Nt.p=s,_t.T=a}}on=3}}function zd(){if(on===4||on===3){on=0;var t=zs;zs=null,Ut();var n=Hi,a=Qr,s=ra,l=j0,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?on=5:(on=0,Qr=Hi=null,u_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(ur=null),hs(s),a=a.stateNode,ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(te,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=_t.T,c=Nt.p,Nt.p=2,_t.T=null;try{for(var m=n.onRecoverableError,b=0;b<l.length;b++){var I=l[b];m(I.value,{componentStack:I.stack})}}finally{_t.T=a,Nt.p=c}}if(l=Bs,m=Hs,Hs=null,l!==null&&(Bs=null,m===null&&(m=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(m),a!==void 0&&t.finished.finally(a);(ra&3)!==0&&Gu(),sa(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Fu?al++:(al=0,Fu=n):(al=0,Fu=null),rl(0)}}function u_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Bo(n)))}function Gu(){return zs!==null&&(zs.skipTransition(),zs=null),Id(),Fd(),zd(),Bd()}function Bd(){if(on!==5)return!1;var t=Hi,n=Ud;Ud=0;var a=hs(ra),s=_t.T,l=Nt.p;try{Nt.p=32>a?32:a,_t.T=null,a=Ld,Ld=null;var c=Hi,m=ra;if(on=0,Qr=Hi=null,ra=0,(Be&6)!==0)throw Error(r(331));var b=Be;if(Be|=4,Z0(c.current),W0(c,c.current,m,a),Be=b,rl(0,!1),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(te,c)}catch{}return!0}finally{Nt.p=l,_t.T=s,u_(t,n)}}function c_(t,n,a){n=bi(a,n),n=nd(t.stateNode,n,2),t=er(t,n,2),t!==null&&(Xa(t,2),sa(t))}function Xe(t,n,a){if(t.tag===3)c_(t,t,a);else for(;n!==null;){if(n.tag===3){c_(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ur===null||!ur.has(s))){t=bi(a,t),a=s0(2),s=er(n,a,2),s!==null&&(o0(a,s,n,t),Xa(s,2),sa(s));break}}n=n.return}}function Hd(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new Py;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(Nd=!0,l.add(a),t=ky.bind(null,t,n,a),n.then(t,t))}function ky(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(Ae&a)===a&&((cn===4||cn===3&&(Ae&62914560)===Ae&&300>ut()-Ou)&&(Be&2)===0?Vs(t,0):Lu|=a,Fs===Ae&&(Fs=0)),sa(t)}function f_(t,n){n===0&&(n=cs()),t=Or(t,n),t!==null&&(Xa(t,n),sa(t))}function Xy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),f_(t,a)}function Wy(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),f_(t,a)}function qy(t,n){return ft(t,n)}var Xs=null,Ws=null,Gd=!1,Vu=!1,Vd=!1,fr=0;function sa(t){t!==Ws&&t.next===null&&(Ws===null?Xs=Ws=t:Ws=Ws.next=t),Vu=!0,Gd||(Gd=!0,Zy())}function rl(t,n){if(!Vd&&Vu){Vd=!0;do for(var a=!1,s=Xs;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var m=s.suspendedLanes,b=s.pingedLanes;c=(1<<31-Kt(42|t)+1)-1,c&=l&~(m&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,m_(s,c))}else c=Ae,c=us(s,s===Qe?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||ka(s,c)||(a=!0,m_(s,c));s=s.next}while(a);Vd=!1}}function Yy(){d_()}function d_(){Vu=Gd=!1;var t=0;fr!==0&&rM()&&(t=fr);for(var n=ut(),a=null,s=Xs;s!==null;){var l=s.next,c=h_(s,n);c===0?(s.next=null,a===null?Xs=l:a.next=l,l===null&&(Ws=a)):(a=s,(t!==0||(c&3)!==0)&&(Vu=!0)),s=l}on!==0&&on!==5||rl(t),fr!==0&&(fr=0)}function h_(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-Kt(c),b=1<<m,I=l[m];I===-1?((b&a)===0||(b&s)!==0)&&(l[m]=ga(b,n)):I<=n&&(t.expiredLanes|=b),c&=~b}if(n=Qe,a=Ae,a=us(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(ke===2||ke===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&q(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ka(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&q(s),hs(a)){case 2:case 8:a=F;break;case 32:a=yt;break;case 268435456:a=zt;break;default:a=yt}return s=p_.bind(null,t),a=ft(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&q(s),t.callbackPriority=2,t.callbackNode=null,2}function p_(t,n){if(on!==0&&on!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Gu()&&t.callbackNode!==a)return null;var s=Ae;return s=us(t,t===Qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:($0(t,s,n),h_(t,ut()),t.callbackNode!=null&&t.callbackNode===a?p_.bind(null,t):null)}function m_(t,n){if(Gu())return null;$0(t,n,!0)}function Zy(){oM(function(){(Be&6)!==0?ft(Pt,Yy):d_()})}function kd(){if(fr===0){var t=Hr;t===0&&(t=an,an<<=1,(an&261888)===0&&(an=256)),fr=t}return fr}function g_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:zl(t)}function Ky(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=g_((l[Ln]||null).action),m=s.submitter;m&&(n=(n=m[Ln]||null)?g_(n.formAction):m.getAttribute("formAction"),n!==null&&(c=n,m=null));var b=new Vl("action","action",null,s,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(fr!==0){var I=new FormData(l,m);jf(a,{pending:!0,data:I,method:l.method,action:c},null,I)}}else typeof c=="function"&&(b.preventDefault(),I=new FormData(l,m),jf(a,{pending:!0,data:I,method:l.method,action:c},c,I))},currentTarget:l}]})}}for(var Xd=0;Xd<mf.length;Xd++){var Wd=mf[Xd],Qy=Wd.toLowerCase(),jy=Wd[0].toUpperCase()+Wd.slice(1);Ii(Qy,"on"+jy)}Ii(Vm,"onAnimationEnd"),Ii(km,"onAnimationIteration"),Ii(Xm,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(sy,"onTransitionRun"),Ii(oy,"onTransitionStart"),Ii(ly,"onTransitionCancel"),Ii(Wm,"onTransitionEnd"),sn("onMouseEnter",["mouseout","mouseover"]),sn("onMouseLeave",["mouseout","mouseover"]),sn("onPointerEnter",["pointerout","pointerover"]),sn("onPointerLeave",["pointerout","pointerover"]),Ce("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ce("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ce("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ce("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ce("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ce("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Jy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function __(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var m=s.length-1;0<=m;m--){var b=s[m],I=b.instance,J=b.currentTarget;if(b=b.listener,I!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=J;try{c(l)}catch(ct){Wl(ct)}l.currentTarget=null,c=I}else for(m=0;m<s.length;m++){if(b=s[m],I=b.instance,J=b.currentTarget,b=b.listener,I!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=J;try{c(l)}catch(ct){Wl(ct)}l.currentTarget=null,c=I}}}}function Te(t,n){var a=n[G];a===void 0&&(a=n[G]=new Set);var s=t+"__bubble";a.has(s)||(v_(n,t,2,!1),a.add(s))}function qd(t,n,a){var s=0;n&&(s|=4),v_(a,t,s,n)}var ku="_reactListening"+Math.random().toString(36).slice(2);function Yd(t){if(!t[ku]){t[ku]=!0,rn.forEach(function(a){a!=="selectionchange"&&(Jy.has(a)||qd(a,!1,t),qd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ku]||(n[ku]=!0,qd("selectionchange",!1,n))}}function v_(t,n,a,s){switch(ov(n)){case 2:var l=XM;break;case 8:l=WM;break;default:l=hh}a=l.bind(null,n,a,t),l=void 0,!tf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Zd(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var m=s.tag;if(m===3||m===4){var b=s.stateNode.containerInfo;if(b===l)break;if(m===4)for(m=s.return;m!==null;){var I=m.tag;if((I===3||I===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;b!==null;){if(m=Vt(b),m===null)return;if(I=m.tag,I===5||I===6||I===26||I===27){s=c=m;continue t}b=b.parentNode}}s=s.return}vm(function(){var J=c,ct=Jc(a),Tt=[];t:{var Q=qm.get(t);if(Q!==void 0){var lt=Vl,Xt=t;switch(t){case"keypress":if(Hl(a)===0)break t;case"keydown":case"keyup":lt=IS;break;case"focusin":Xt="focus",lt=rf;break;case"focusout":Xt="blur",lt=rf;break;case"beforeblur":case"afterblur":lt=rf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=TS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=GS;break;case Vm:case km:case Xm:lt=RS;break;case Wm:lt=kS;break;case"scroll":case"scrollend":lt=MS;break;case"wheel":lt=WS;break;case"copy":case"cut":case"paste":lt=wS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=Em;break;case"submit":lt=BS;break;case"toggle":case"beforetoggle":lt=YS}var $t=(n&4)!==0,ve=!$t&&(t==="scroll"||t==="scrollend"),j=$t?Q!==null?Q+"Capture":null:Q;$t=[];for(var V=J,rt;V!==null;){var Et=V;if(rt=Et.stateNode,Et=Et.tag,Et!==5&&Et!==26&&Et!==27||rt===null||j===null||(Et=Co(V,j),Et!=null&&$t.push(ol(V,Et,rt))),ve)break;V=V.return}0<$t.length&&(Q=new lt(Q,Xt,null,a,ct),Tt.push({event:Q,listeners:$t}))}}if((n&7)===0){t:{if(lt=t==="mouseover"||t==="pointerover",Q=t==="mouseout"||t==="pointerout",lt&&a!==jc&&(Xt=a.relatedTarget||a.fromElement)&&(Vt(Xt)||Xt[A]))break t;(Q||lt)&&(Xt=ct.window===ct?ct:(lt=ct.ownerDocument)?lt.defaultView||lt.parentWindow:window,Q?(lt=a.relatedTarget||a.toElement,Q=J,lt=lt?Vt(lt):null,lt!==null&&(ve=f(lt),$t=lt.tag,lt!==ve||$t!==5&&$t!==27&&$t!==6)&&(lt=null)):(Q=null,lt=J),Q!==lt&&($t=ym,Et="onMouseLeave",j="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&($t=Em,Et="onPointerLeave",j="onPointerEnter",V="pointer"),ve=Q==null?Xt:le(Q),rt=lt==null?Xt:le(lt),Xt=new $t(Et,V+"leave",Q,a,ct),Xt.target=ve,Xt.relatedTarget=rt,Et=null,Vt(ct)===J&&($t=new $t(j,V+"enter",lt,a,ct),$t.target=rt,$t.relatedTarget=ve,Et=$t),ve=Et,$t=Q&&lt?P(Q,lt,$y):null,Q!==null&&x_(Tt,Xt,Q,$t,!1),lt!==null&&ve!==null&&x_(Tt,ve,lt,$t,!0)))}t:{if(Q=J?le(J):window,lt=Q.nodeName&&Q.nodeName.toLowerCase(),lt==="select"||lt==="input"&&Q.type==="file")var Qt=Dm;else if(wm(Q))if(Um)Qt=iy;else{Qt=ey;var Re=ty}else lt=Q.nodeName,!lt||lt.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?J&&Qc(J.elementType)&&(Qt=Dm):Qt=ny;if(Qt&&(Qt=Qt(t,J))){Nm(Tt,Qt,a,ct);break t}Re&&Re(t,Q,J)}switch(Re=J?le(J):window,t){case"focusin":(wm(Re)||Re.contentEditable==="true")&&(xs=Re,df=J,Io=null);break;case"focusout":Io=df=xs=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,Hm(Tt,a,ct);break;case"selectionchange":if(ry)break;case"keydown":case"keyup":Hm(Tt,a,ct)}var ie;if(of)t:{switch(t){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else vs?Rm(t,a)&&(ue="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ue="onCompositionStart");ue&&(Tm&&a.locale!=="ko"&&(vs||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&vs&&(ie=xm()):(qa=ct,ef="value"in qa?qa.value:qa.textContent,vs=!0)),Re=Xu(J,ue),0<Re.length&&(ue=new Mm(ue,t,null,a,ct),Tt.push({event:ue,listeners:Re}),ie?ue.data=ie:(ie=Cm(a),ie!==null&&(ue.data=ie)))),(ie=KS?QS(t,a):jS(t,a))&&(ue=Xu(J,"onBeforeInput"),0<ue.length&&(Re=new Mm("onBeforeInput","beforeinput",null,a,ct),Tt.push({event:Re,listeners:ue}),Re.data=ie)),Ky(Tt,t,J,a,ct)}__(Tt,n)})}function ol(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Xu(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Co(t,a),l!=null&&s.unshift(ol(t,l,c)),l=Co(t,n),l!=null&&s.push(ol(t,l,c))),t.tag===3)return s;t=t.return}return[]}function $y(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function x_(t,n,a,s,l){for(var c=n._reactName,m=[];a!==null&&a!==s;){var b=a,I=b.alternate,J=b.stateNode;if(b=b.tag,I!==null&&I===s)break;b!==5&&b!==26&&b!==27||J===null||(I=J,l?(J=Co(a,c),J!=null&&m.unshift(ol(a,J,I))):l||(J=Co(a,c),J!=null&&m.push(ol(a,J,I)))),a=a.return}m.length!==0&&t.push({event:n,listeners:m})}var tM=/\r\n?/g,eM=/\u0000|\uFFFD/g;function S_(t){return(typeof t=="string"?t:""+t).replace(tM,`
`).replace(eM,"")}function y_(t,n){return n=S_(n),S_(t)===n}function We(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||ms(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&ms(t,""+s);else return;break;case"className":yi(t,"class",s);break;case"tabIndex":yi(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":yi(t,a,s);break;case"style":gm(t,s,c);return;case"data":if(n!=="object"){yi(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&We(t,n,"name",l.name,l,null),We(t,n,"formEncType",l.formEncType,l,null),We(t,n,"formMethod",l.formMethod,l,null),We(t,n,"formTarget",l.formTarget,l,null)):(We(t,n,"encType",l.encType,l,null),We(t,n,"method",l.method,l,null),We(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Qi);return;case"onScroll":s!=null&&Te("scroll",t);return;case"onScrollEnd":s!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=zl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Te("beforetoggle",t),Te("toggle",t),ui(t,"popover",s);break;case"xlinkActuate":ge(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ge(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ge(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ge(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ge(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ge(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ge(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ge(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ge(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ui(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=SS.get(a)||a,ui(t,a,s);else return}ce=!0}function Kd(t,n,a,s,l,c){switch(a){case"style":gm(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")ms(t,s);else if(typeof s=="number"||typeof s=="bigint")ms(t,""+s);else return;break;case"onScroll":s!=null&&Te("scroll",t);return;case"onScrollEnd":s!=null&&Te("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Ln]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}ce=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):ui(t,a,s)}return}ce=!0}function zn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var m=a[c];if(m!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:We(t,n,c,m,a,null)}}l&&We(t,n,"srcSet",a.srcSet,a,null),s&&We(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var b=c=m=l=null,I=null,J=null;for(s in a)if(a.hasOwnProperty(s)){var ct=a[s];if(ct!=null)switch(s){case"name":l=ct;break;case"type":m=ct;break;case"checked":I=ct;break;case"defaultChecked":J=ct;break;case"value":c=ct;break;case"defaultValue":b=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(r(137,n));break;default:We(t,n,s,ct,a,null)}}dm(t,c,b,I,J,m,l,!1);return;case"select":Te("invalid",t),s=m=c=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":c=b;break;case"defaultValue":m=b;break;case"multiple":s=b;default:We(t,n,l,b,a,null)}n=c,a=m,t.multiple=!!s,n!=null?ps(t,!!s,n,!1):a!=null&&ps(t,!!s,a,!0);return;case"textarea":Te("invalid",t),c=l=s=null;for(m in a)if(a.hasOwnProperty(m)&&(b=a[m],b!=null))switch(m){case"value":s=b;break;case"defaultValue":l=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:We(t,n,m,b,a,null)}pm(t,s,l,c);return;case"option":for(I in a)a.hasOwnProperty(I)&&(s=a[I],s!=null)&&(I==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":We(t,n,I,s,a,null));return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(s=0;s<sl.length;s++)Te(sl[s],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(s=a[J],s!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:We(t,n,J,s,a,null)}return;default:if(Qc(n)){for(ct in a)a.hasOwnProperty(ct)&&(s=a[ct],s!==void 0&&Kd(t,n,ct,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&We(t,n,b,s,a,null))}var nM={};function iM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,b=null,I=null,J=null,ct=null;for(lt in a){var Tt=a[lt];if(a.hasOwnProperty(lt)&&Tt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":I=Tt;default:s.hasOwnProperty(lt)||We(t,n,lt,null,s,Tt)}}for(var Q in s){var lt=s[Q];if(Tt=a[Q],s.hasOwnProperty(Q)&&(lt!=null||Tt!=null))switch(Q){case"type":lt!==Tt&&(ce=!0),c=lt;break;case"name":lt!==Tt&&(ce=!0),l=lt;break;case"checked":lt!==Tt&&(ce=!0),J=lt;break;case"defaultChecked":lt!==Tt&&(ce=!0),ct=lt;break;case"value":lt!==Tt&&(ce=!0),m=lt;break;case"defaultValue":lt!==Tt&&(ce=!0),b=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:lt!==Tt&&We(t,n,Q,lt,s,Tt)}}Zc(t,m,b,I,J,ct,c,l);return;case"select":lt=m=b=Q=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":lt=I;default:s.hasOwnProperty(c)||We(t,n,c,null,s,I)}for(l in s)if(c=s[l],I=a[l],s.hasOwnProperty(l)&&(c!=null||I!=null))switch(l){case"value":c!==I&&(ce=!0),Q=c;break;case"defaultValue":c!==I&&(ce=!0),b=c;break;case"multiple":c!==I&&(ce=!0),m=c;default:c!==I&&We(t,n,l,c,s,I)}n=b,a=m,s=lt,Q!=null?ps(t,!!a,Q,!1):!!s!=!!a&&(n!=null?ps(t,!!a,n,!0):ps(t,!!a,a?[]:"",!1));return;case"textarea":lt=Q=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:We(t,n,b,null,s,l)}for(m in s)if(l=s[m],c=a[m],s.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(ce=!0),Q=l;break;case"defaultValue":l!==c&&(ce=!0),lt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&We(t,n,m,l,s,c)}hm(t,Q,lt);return;case"option":for(var Xt in a)Q=a[Xt],a.hasOwnProperty(Xt)&&Q!=null&&!s.hasOwnProperty(Xt)&&(Xt==="selected"?t.selected=!1:We(t,n,Xt,null,s,Q));for(I in s)Q=s[I],lt=a[I],s.hasOwnProperty(I)&&Q!==lt&&(Q!=null||lt!=null)&&(I==="selected"?(Q!==lt&&(ce=!0),t.selected=Q&&typeof Q!="function"&&typeof Q!="symbol"):We(t,n,I,Q,s,lt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $t in a)Q=a[$t],a.hasOwnProperty($t)&&Q!=null&&!s.hasOwnProperty($t)&&We(t,n,$t,null,s,Q);for(J in s)if(Q=s[J],lt=a[J],s.hasOwnProperty(J)&&Q!==lt&&(Q!=null||lt!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(r(137,n));break;default:We(t,n,J,Q,s,lt)}return;default:if(Qc(n)){for(var ve in a)Q=a[ve],a.hasOwnProperty(ve)&&Q!==void 0&&!s.hasOwnProperty(ve)&&Kd(t,n,ve,void 0,s,Q);for(ct in s)Q=s[ct],lt=a[ct],!s.hasOwnProperty(ct)||Q===lt||Q===void 0&&lt===void 0||Kd(t,n,ct,Q,s,lt);return}}for(var j in a)Q=a[j],a.hasOwnProperty(j)&&Q!=null&&!s.hasOwnProperty(j)&&We(t,n,j,null,s,Q);for(Tt in s)Q=s[Tt],lt=a[Tt],!s.hasOwnProperty(Tt)||Q===lt||Q==null&&lt==null||We(t,n,Tt,Q,s,lt)}function M_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function aM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,m=l.initiatorType,b=l.duration;if(c&&b&&M_(m)){for(m=0,b=l.responseEnd,s+=1;s<a.length;s++){var I=a[s],J=I.startTime;if(J>b)break;var ct=I.transferSize,Tt=I.initiatorType;ct&&M_(Tt)&&(I=I.responseEnd,m+=ct*(I<b?1:(b-J)/(I-J)))}if(--s,n+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Qd=null,jd=null;function ll(t){return t.nodeType===9?t:t.ownerDocument}function E_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function T_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function b_(t,n,a,s){return a=ll(a).createElement(t),a[Mn]=s,a[Ln]=n,zn(a,t,n),Gt(a),a}function Jd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $d=null;function rM(){var t=window.event;return t&&t.type==="popstate"?t===$d?!1:($d=t,!0):($d=null,!1)}var th=typeof setTimeout=="function"?setTimeout:void 0,sM=typeof clearTimeout=="function"?clearTimeout:void 0,A_=typeof Promise=="function"?Promise:void 0,R_=typeof requestAnimationFrame=="function"?requestAnimationFrame:th,oM=typeof queueMicrotask=="function"?queueMicrotask:typeof A_<"u"?function(t){return A_.resolve(null).then(t).catch(lM)}:th;function lM(t){setTimeout(function(){throw t})}function dr(t){return t==="head"}function C_(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Js(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")lh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,lh(a);for(var c=a.firstChild;c;){var m=c.nextSibling,b=c.nodeName;c[It]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=m}}else a==="body"&&lh(t.ownerDocument.body);a=l}while(a);Js(n)}function w_(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function N_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function D_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function uM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function eh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return uM(n,a,t)}function cM(t){return t.documentElement.clientHeight}function fM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function dM(t,n,a,s,l,c,m,b,I){var J=n.nodeType===9?n:n.ownerDocument;try{var ct=J.startViewTransition({update:function(){var Q=J.defaultView,lt=Q.navigation&&Q.navigation.transition,Xt=J.fonts.status;s();var $t=[];if(Xt==="loaded"&&(cM(J),J.fonts.status==="loading"&&$t.push(J.fonts.ready)),Xt=$t.length,t!==null)for(var ve=t.suspenseyImages,j=0,V=0;V<ve.length;V++){var rt=ve[V];if(!rt.complete){var Et=rt.getBoundingClientRect();if(0<Et.bottom&&0<Et.right&&Et.top<Q.innerHeight&&Et.left<Q.innerWidth){if(j+=J_(rt),j>Yu){$t.length=Xt;break}rt=new Promise(fM.bind(rt)),$t.push(rt)}}}if(0<$t.length)return Q=Promise.race([Promise.all($t),new Promise(function(Qt){return setTimeout(Qt,500)})]).then(l,l),(lt?Promise.allSettled([lt.finished,Q]):Q).then(c,c);if(l(),lt)return lt.finished.then(c,c);c()},types:a});J.__reactViewTransition=ct;var Tt=[];return ct.ready.then(function(){for(var Q=J.documentElement.getAnimations({subtree:!0}),lt=0;lt<Q.length;lt++){var Xt=Q[lt],$t=Xt.effect,ve=$t.pseudoElement;if(ve!=null&&ve.startsWith("::view-transition")){Tt.push(Xt),Xt=$t.getKeyframes();for(var j=ve=void 0,V=!0,rt=0;rt<Xt.length;rt++){var Et=Xt[rt],Qt=Et.width;if(ve===void 0)ve=Qt;else if(ve!==Qt){V=!1;break}if(Qt=Et.height,j===void 0)j=Qt;else if(j!==Qt){V=!1;break}delete Et.width,delete Et.height,Et.transform==="none"&&delete Et.transform}V&&ve!==void 0&&j!==void 0&&($t.setKeyframes(Xt),V=getComputedStyle($t.target,$t.pseudoElement),V.width!==ve||V.height!==j)&&(V=Xt[0],V.width=ve,V.height=j,V=Xt[Xt.length-1],V.width=ve,V.height=j,$t.setKeyframes(Xt))}}m()},function(Q){J.__reactViewTransition===ct&&(J.__reactViewTransition=null);try{typeof Q=="object"&&Q!==null&&Q.name==="InvalidStateError"&&(Q.message==="View transition was skipped because document visibility state is hidden."||Q.message==="Skipping view transition because document visibility state has become hidden."||Q.message==="Skipping view transition because viewport size changed."||Q.message==="Transition was aborted because of invalid state")&&(Q=null),Q!==null&&I(Q)}finally{s(),l(),m()}}),ct.finished.finally(function(){for(var Q=0;Q<Tt.length;Q++)Tt[Q].cancel();J.__reactViewTransition===ct&&(J.__reactViewTransition=null),b()}),ct}catch{return s(),l(),m(),null}}function jr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}jr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},jr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},jr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function U_(t){return{name:t,group:new jr("group",t),imagePair:new jr("image-pair",t),old:new jr("old",t),new:new jr("new",t)}}function gi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(O_(c,t,n,a)===-1){var m=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(I){m.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(l=m.removeEventListener.bind(m,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=qs(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),_(this._fragmentFiber.child,!1,hM,t,b,s)}this._eventListeners=c}};function hM(t,n,a,s){return S(t).addEventListener(n,a,s),!1}gi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=O_(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=qs(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,pM,t,a,l),s.splice(n,1),c!==null&&c()}};function pM(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function qs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function L_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function O_(t,n,a,s){if(t.length===0)return-1;s=L_(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&L_(c.optionsOrUseCapture)===s)return l}return-1}gi.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,qs(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,qs(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},gi.prototype.focus=function(t){_(this._fragmentFiber.child,!0,P_,t,void 0,void 0)};function P_(t,n){return t.tag===6?!1:(t=S(t),AM(t,n))}gi.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,nh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!P_(n[a],t);a--);};function nh(t,n){return n.push(t),!1}gi.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=S(t),t=ll(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,mM,t,void 0,void 0))};function mM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,gM,t,void 0,void 0)};function gM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}gi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,_M,t,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var s=Gi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Gi[n++]=s}Gi.length=n}};function _M(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Gi=[],ih=!1;function vM(t,n,a){Gi.push({fragmentInstance:t,observer:n,instance:a}),ih||(ih=!0,RM(function(){ih=!1;var s=Gi;Gi=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}gi.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,xM,t,void 0,void 0),t};function xM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}gi.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},gi.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,nh,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,T(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=R(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),l=S(a[a.length-1]);var c=T(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),I=m&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||I||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||SM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function SM(t,n,a,s,l){var c=Vt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=v(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=P(a,c,O),n===null?n=!1:(_(n,!0,z,c,a),c=M,M=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=P(s,c,O),n===null?n=!1:(_(n,!0,L,c,s),c=M,D=M=null,n=c!==null)),n):!1}function I_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];_(this._fragmentFiber.child,!1,nh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=R(this._fragmentFiber);if(s=a?s[1]||s[0]||v(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),I_(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=S(l),I_(l,a)):S(l).scrollIntoView(t),s+=a?-1:1}};function yM(t,n){return t=S(t),F_(t,n),!1}function F_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function z_(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,qs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var m=0,b=0;b<Gi.length;b++){var I=Gi[b];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(Gi[m++]=I)}Gi.length=m,c.observe(t)}),F_(t,n))}function MM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,qs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?vM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ah(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ah(a),Ft(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function EM(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[It])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ni(t.nextSibling),t===null)break}return null}function TM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ni(t.nextSibling),t===null))return null;return t}function B_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ni(t.nextSibling),t===null))return null;return t}function rh(t){return t.data==="$?"||t.data==="$~"}function sh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function bM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Ni(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var oh=null;function H_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ni(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function G_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function AM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function RM(t){R_(function(){R_(function(n){return t(n)})})}function V_(t,n,a){switch(n=ll(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function k_(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&We(t,n,s,null,nM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Qi&&(t.onclick=null),Ft(t)}function lh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ft(t)}var Di=new Map,X_=new Set;function ul(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Na=Nt.d;Nt.d={f:CM,r:wM,D:NM,C:DM,L:UM,m:LM,X:PM,S:OM,M:IM};function CM(){var t=Na.f(),n=zu();return t||n}function wM(t){var n=jt(t);n!==null&&n.tag===5&&n.type==="form"?qg(n):Na.r(t)}var Ys=typeof document>"u"?null:document;function W_(t,n,a){var s=Ys;if(s&&typeof n=="string"&&n){var l=Ei(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),X_.has(l)||(X_.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),zn(n,"link",t),Gt(n),s.head.appendChild(n)))}}function NM(t){Na.D(t),W_("dns-prefetch",t,null)}function DM(t,n){Na.C(t,n),W_("preconnect",t,n)}function UM(t,n,a){Na.L(t,n,a);var s=Ys;if(s&&t&&n){var l='link[rel="preload"][as="'+Ei(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Ei(a.imageSizes)+'"]')):l+='[href="'+Ei(t)+'"]';var c=l;switch(n){case"style":c=Zs(t);break;case"script":c=Ks(t)}if(!(Di.has(c)||(t=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Di.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(cl(c))||n==="script"&&s.querySelector(fl(c))))){var m=s.createElement("link");zn(m,"link",t),n==="style"&&(m[Zt]=!0,m.onload=m.onerror=function(){Se(m)}),Gt(m),s.head.appendChild(m)}}}function LM(t,n){Na.m(t,n);var a=Ys;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+Ei(s)+'"][href="'+Ei(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ks(t)}if(!Di.has(c)&&(t=y({rel:"modulepreload",href:t},n),Di.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fl(c)))return}s=a.createElement("link"),zn(s,"link",t),Gt(s),a.head.appendChild(s)}}}function OM(t,n,a){Na.S(t,n,a);var s=Ys;if(s&&t){var l=me(s).hoistableStyles,c=Zs(t);n=n||"default";var m=l.get(c);if(!m){var b={loading:0,preload:null};if(m=s.querySelector(cl(c)))b.loading=5;else{t=y({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Di.get(c))&&uh(t,a);var I=m=s.createElement("link");Gt(I),zn(I,"link",t),I._p=new Promise(function(J,ct){I.onload=J,I.onerror=ct}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Wu(m,n,s)}m={type:"stylesheet",instance:m,count:1,state:b},l.set(c,m)}}}function PM(t,n){Na.X(t,n);var a=Ys;if(a&&t){var s=me(a).hoistableScripts,l=Ks(t),c=s.get(l);c||(c=a.querySelector(fl(l)),c||(t=y({src:t,async:!0},n),(n=Di.get(l))&&ch(t,n),c=a.createElement("script"),Gt(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function IM(t,n){Na.M(t,n);var a=Ys;if(a&&t){var s=me(a).hoistableScripts,l=Ks(t),c=s.get(l);c||(c=a.querySelector(fl(l)),c||(t=y({src:t,async:!0,type:"module"},n),(n=Di.get(l))&&ch(t,n),c=a.createElement("script"),Gt(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function q_(t,n,a,s){var l=(l=en.current)?ul(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Zs(a.href),n=me(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Zs(a.href);var c=me(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector(cl(t)))?c._p||(m.instance=c,m.state.loading=5):(c=Di.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(t,c)),FM(l,t,c,m.state))),n&&s===null)throw Error(r(528,""));return m}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ks(a),n=me(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Zs(t){return'href="'+Ei(t)+'"'}function cl(t){return'link[rel="stylesheet"]['+t+"]"}function Y_(t){return y({},t,{"data-precedence":t.precedence,precedence:null})}function FM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Zt]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Zt]=!0,n.onload=n.onerror=Se.bind(null,n),zn(n,"link",a),Gt(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Ks(t){return'[src="'+Ei(t)+'"]'}function fl(t){return"script[async]"+t}function Z_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+Ei(a.href)+'"]');if(s)return n.instance=s,Gt(s),s;var l=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Gt(s),zn(s,"style",l),Wu(s,a.precedence,t),n.instance=s;case"stylesheet":l=Zs(a.href);var c=t.querySelector(cl(l));if(c)return n.state.loading|=4,n.instance=c,Gt(c),c;s=Y_(a),(l=Di.get(l))&&uh(s,l),c=(t.ownerDocument||t).createElement("link"),Gt(c);var m=c;return m._p=new Promise(function(b,I){m.onload=b,m.onerror=I}),zn(c,"link",s),n.state.loading|=4,Wu(c,a.precedence,t),n.instance=c;case"script":return c=Ks(a.src),(l=t.querySelector(fl(c)))?(n.instance=l,Gt(l),l):(s=a,(l=Di.get(c))&&(s=y({},a),ch(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Gt(l),zn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Wu(s,a.precedence,t));return n.instance}function Wu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,m=0;m<s.length;m++){var b=s[m];if(b.dataset.precedence===n)c=b;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function uh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ch(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var qu=null;function K_(t,n,a){if(qu===null){var s=new Map,l=qu=new Map;l.set(a,s)}else l=qu,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[It]||c[Mn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(n)||"";m=t+m;var b=s.get(m);b?b.push(c):s.set(m,[c])}}return s}function fh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function zM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Q_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function j_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function J_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=J_(n),t.suspenseyImages.push(n)),t=GM.bind(t),n.decode().then(t,t))}function BM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Zs(s.href),c=n.querySelector(cl(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=dl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Gt(c);return}c=n.ownerDocument||n,s=Y_(s),(l=Di.get(l))&&uh(s,l),c=c.createElement("link"),Gt(c);var m=c;m._p=new Promise(function(b,I){m.onload=b,m.onerror=I}),zn(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=dl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Yu=0;function HM(t,n){return t.stylesheets&&t.count===0&&Ku(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Yu===0&&(Yu=62500*aM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Yu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function tv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ku(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function dl(){this.count--,tv(this)}function GM(){this.imgCount--,tv(this)}var Zu=null;function Ku(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Zu=new Map,n.forEach(VM,t),Zu=null,dl.call(t))}function VM(t,n){if(!(n.state.loading&4)){var a=Zu.get(t);if(a)var s=a.get(null);else{a=new Map,Zu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(a.set(m.dataset.precedence,m),s=m)}s&&a.set(null,s)}l=n.instance,m=l.getAttribute("data-precedence"),c=a.get(m)||s,c===s&&a.set(null,l),a.set(m,l),this.count++,s=dl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Qs={$$typeof:it,Provider:null,Consumer:null,_currentValue:ee,_currentValue2:ee,_threadCount:0};function kM(t,n,a,s,l,c,m,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fs(0),this.hiddenUpdates=fs(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function ev(t,n,a,s,l,c,m,b,I,J,ct,Tt){return t=new kM(t,n,a,m,I,J,ct,Tt,b),n=1,c===!0&&(n|=24),c=Jn(3,null,null,n),t.current=c,c.stateNode=t,n=Af(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},Nf(c),t}function nv(t){return t?(t=Ms,t):Ms}function iv(t,n,a,s,l,c){l=nv(l),s.context===null?s.context=l:s.pendingContext=l,s=tr(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=er(t,s,n),a!==null&&(ni(a,t,n),ko(a,t,n))}function av(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function dh(t,n){av(t,n),(t=t.alternate)&&av(t,n)}function rv(t){if(t.tag===13||t.tag===31){var n=Or(t,67108864);n!==null&&ni(n,t,67108864),dh(t,67108864)}}function sv(t){if(t.tag===13||t.tag===31){var n=mi();n=Ao(n);var a=Or(t,n);a!==null&&ni(a,t,n),dh(t,n)}}var js=!0;function XM(t,n,a,s){var l=_t.T;_t.T=null;var c=Nt.p;try{Nt.p=2,hh(t,n,a,s)}finally{Nt.p=c,_t.T=l}}function WM(t,n,a,s){var l=_t.T;_t.T=null;var c=Nt.p;try{Nt.p=8,hh(t,n,a,s)}finally{Nt.p=c,_t.T=l}}function hh(t,n,a,s){if(js){var l=ph(s);if(l===null)Zd(t,n,s,Qu,a),lv(t,s);else if(YM(l,t,n,a,s))s.stopPropagation();else if(lv(t,s),n&4&&-1<qM.indexOf(t)){for(;l!==null;){var c=jt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Oi(c.pendingLanes);if(m!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;m;){var I=1<<31-Kt(m);b.entanglements[1]|=I,m&=~I}sa(c),(Be&6)===0&&(Pu=ut()+500,rl(0))}}break;case 31:case 13:b=Or(c,2),b!==null&&ni(b,c,2),zu(),dh(c,2)}if(c=ph(s),c===null&&Zd(t,n,s,Qu,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else Zd(t,n,s,null,a)}}function ph(t){return t=Jc(t),mh(t)}var Qu=null;function mh(t){if(Qu=null,t=Vt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Qu=t,null}function ov(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(vt()){case Pt:return 2;case F:return 8;case yt:case St:return 32;case zt:return 268435456;default:return 32}default:return 32}}var gh=!1,hr=null,pr=null,mr=null,hl=new Map,pl=new Map,gr=[],qM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function lv(t,n){switch(t){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":pr=null;break;case"mouseover":case"mouseout":mr=null;break;case"pointerover":case"pointerout":hl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(n.pointerId)}}function ml(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=jt(n),n!==null&&rv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function YM(t,n,a,s,l){switch(n){case"focusin":return hr=ml(hr,t,n,a,s,l),!0;case"dragenter":return pr=ml(pr,t,n,a,s,l),!0;case"mouseover":return mr=ml(mr,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return hl.set(c,ml(hl.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,pl.set(c,ml(pl.get(c)||null,t,n,a,s,l)),!0}return!1}function uv(t){var n=Vt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Il(t.priority,function(){sv(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Il(t.priority,function(){sv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ju(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ph(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);jc=s,a.target.dispatchEvent(s),jc=null}else return n=jt(a),n!==null&&rv(n),t.blockedOn=a,!1;n.shift()}return!0}function cv(t,n,a){ju(t)&&a.delete(n)}function ZM(){gh=!1,hr!==null&&ju(hr)&&(hr=null),pr!==null&&ju(pr)&&(pr=null),mr!==null&&ju(mr)&&(mr=null),hl.forEach(cv),pl.forEach(cv)}function Ju(t,n){t.blockedOn===n&&(t.blockedOn=null,gh||(gh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ZM)))}var $u=null;function fv(t){$u!==t&&($u=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){$u===t&&($u=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(mh(s||a)===null)continue;break}var c=jt(a);c!==null&&(t.splice(n,3),n-=3,jf(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Js(t){function n(I){return Ju(I,t)}hr!==null&&Ju(hr,t),pr!==null&&Ju(pr,t),mr!==null&&Ju(mr,t),hl.forEach(n),pl.forEach(n);for(var a=0;a<gr.length;a++){var s=gr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<gr.length&&(a=gr[0],a.blockedOn===null);)uv(a),a.blockedOn===null&&gr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],m=l[Ln]||null;if(typeof c=="function")m||fv(a);else if(m){var b=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[Ln]||null)b=m.formAction;else if(mh(l)!==null)continue}else b=m.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),fv(a)}}}function dv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function _h(t){this._internalRoot=t}tc.prototype.render=_h.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=mi();iv(a,s,t,n,null,null)},tc.prototype.unmount=_h.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;iv(t.current,2,null,t,null,null),zu(),n[A]=null}};function tc(t){this._internalRoot=t}tc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ro();t={blockedOn:null,target:t,priority:n};for(var a=0;a<gr.length&&n!==0&&n<gr[a].priority;a++);gr.splice(a,0,t),a===0&&uv(t)}};var hv=e.version;if(hv!=="19.3.1")throw Error(r(527,hv,"19.3.1"));Nt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var KM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:_t,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ec=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ec.isDisabled&&ec.supportsFiber)try{te=ec.inject(KM),ae=ec}catch{}}return _l.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=n0,c=i0,m=a0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=ev(t,1,!1,null,null,a,s,null,l,c,m,dv),t[A]=n.current,Yd(t),new _h(n)},_l.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=n0,m=i0,b=a0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=ev(t,1,!0,n,a??null,s,l,I,c,m,b,dv),n.context=nv(null),a=n.current,s=mi(),s=Ao(s),l=tr(s),l.callback=null,er(a,l,s),a=s,n.current.lanes=a,Xa(n,a),sa(n),t[A]=n.current,Yd(t),new tc(n)},_l.version="19.3.1",_l}var Ev;function rE(){if(Ev)return Sh.exports;Ev=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Sh.exports=aE(),Sh.exports}var sE=rE();const Tv=[{id:"about",title:"About"},{id:"works",title:"Works"},{id:"practice",title:"Practice"},{id:"contact",title:"Contact"}],Ga="Technology Expert - AI FOSS Professional",ca="ankit_998877@yahoo.com",Al=[{name:"OSS audits",dest:{page:"practice",caseId:"audits"},kind:"card",kicker:"Clearance",title:"OSS audits",body:"Composition analysis, license identification, and a ship, fix, or escalate call. Protex, Hub, and FOSSology, used on the actual tree.",chips:["Protex","Hub","FOSSology"]},{name:"Remediation",dest:{page:"practice",caseId:"remediation"},kind:"card",kicker:"Conflicts",title:"Remediation",body:"Copyleft conflicts, missing notices, and version upgrades — fixed with as little churn to the roadmap as the license allows.",chips:["GPL","MIT","Apache-2.0"]},{name:"Python & SBOM",dest:{page:"practice",caseId:"python"},kind:"card",kicker:"Automation",title:"Python & SBOM",body:"Scan parsers, SBOM generators, and short dashboards that take a review from days down to hours.",chips:["Python","SBOM","Scripting"]},{name:"AI-assisted review",dest:{page:"practice",caseId:"ai"},kind:"card",kicker:"Human in the loop",title:"AI-assisted review",body:"Models triage findings, draft notices, and explain risk in plain language. A person still makes the call.",chips:["Triage","Drafting","QA"]},{name:"Web development",dest:{page:"practice",caseId:"web"},kind:"card",kicker:"Interfaces",title:"Web development",body:"Clean, responsive interfaces for reports and internal tools. Accessible, fast, and ready for a real release.",chips:["HTML","CSS","JS"]},{name:"FOSS training",dest:{page:"practice",caseId:"training"},kind:"card",kicker:"Enablement",title:"FOSS training",body:"Guardrails developers actually follow: contribution rules, approval flows, and office hours instead of a policy binder.",chips:["Policy","Training"]},{name:"Scan to ship",dest:{page:"practice",caseId:"method"},kind:"steps"},{name:"Off the desk",dest:{page:"about",focus:3},kind:"life"}],tp=["Profile","About","In numbers","Experience"],bc=[{when:"2014 — 2016",company:"Lyra Infosystems",title:"Solutions Consultant",body:"Learned the compliance craft end to end: scanning, triage, and client-facing remediation guidance.",mark:"L"},{when:"2016 — 2019",company:"Siemens",title:"License Management Risk Specialist",body:"Owned license-risk reviews for large product lines and turned ambiguous findings into shippable decisions.",mark:"S"},{when:"2019 — 2021",company:"Edgeverve",title:"Member, IP Professional",body:"Bridged IP policy and engineering delivery — process, training, and pre-release clearance.",mark:"E"},{when:"2021 — Now",company:"Amdocs",title:Ga,body:"Leading OSS compliance at scale, plus Python automation and AI-assisted review workflows.",mark:"A",current:!0}],Yp=[{n:"01",title:"Scan",body:"Inventory everything. Assume nothing."},{n:"02",title:"Triage",body:"Separate noise from real license risk."},{n:"03",title:"Remediate",body:"Fix with code, upgrades, or notices."},{n:"04",title:"Ship",body:"Document, automate, and train the team."}],Tx=[{title:"Novel reading",body:"Exploring worlds through words — a steady source of focus and empathy."},{title:"Table tennis & cricket",body:"Fast reflexes at the table, patience at the crease."},{title:"Blogging",body:"Compliance notes, Python tips, and AI notes in the plain version."}],oE=[{name:"OSS compliance",value:"90"},{name:"Python",value:"75"},{name:"Vibe coding",value:"75"},{name:"Artificial intelligence",value:"70"},{name:"Web development",value:"70"}],Qn=[{id:"audits",n:"01",title:"OSS audits & clearance",small:"Inventory to sign-off",lede:"A full picture of third-party code, and a decision a release can use.",intro:"Composition analysis, license identification, and risk sign-off using Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology. The output is a ship, fix, or escalate call for each finding — not an 80-page PDF.",facts:[{dt:"Where",dd:"Product trees",small:"Before a release leaves"},{dt:"Tools",dd:"Protex, Hub, FOSSology",small:"Code Centre as well"},{dt:"Result",dd:"A clearance a release can hold",small:"Ship, fix, or escalate"}],points:["Full inventory of third-party code. Nothing is assumed to be first-party.","License identification and obligation mapping: attribution, source disclosure, restrictions.","Conflict triage, then one decision per finding."],chips:["Protex","Hub","FOSSology","Code Centre"],close:"The best audit is the one engineering can act on the same week."},{id:"remediation",n:"02",title:"License remediation",small:"Fix the finding",lede:"Copyleft, attribution, and upgrades — with as little roadmap churn as the license allows.",intro:"A finding that only names a problem stops a release. Remediation proposes the upgrade, the patch, or the notice, and stays until the tree actually matches it.",facts:[{dt:"Typical conflicts",dd:"Copyleft and notice gaps",small:"GPL, MIT, Apache-2.0"},{dt:"Preference",dd:"Upgrade or patch",small:"Not a waiver essay"},{dt:"Leaves behind",dd:"A short playbook",small:"So the next scan is quieter"}],points:["Copyleft conflicts resolved against what the product actually distributes.","Attribution and notice gaps closed in the artifact, not only in a spreadsheet.","Version upgrades chosen to clear the license with minimal churn."],chips:["GPL","MIT","Apache-2.0"],close:"Fix it in the tree. The document should describe a fix that already landed."},{id:"python",n:"03",title:"Python automation",small:"Less manual review",lede:"Parsers, SBOMs, and small tools so compliance stops being a hand craft.",intro:"Scan output is only useful if someone can read it before the release train moves. Python utilities turn that output into an SBOM, a notice file, or a page a developer will actually open.",facts:[{dt:"Built with",dd:"Python",small:"Small and maintainable"},{dt:"Outputs",dd:"SBOM and notices",small:"Plus a short dashboard"},{dt:"Effect",dd:"Days become hours",small:"On a repeat review"}],points:["Scan parsers that drop the noise before a person reads the list.","SBOM and notice generators tied to the build, not to a one-off spreadsheet.","Lightweight reporting pages for the people who have to ship."],chips:["Python","SBOM","Scripting"],close:"Automation stays behind when the review ends. The next release should not start from zero."},{id:"ai",n:"04",title:"AI-assisted review",small:"Still a human sign-off",lede:"Use the model for triage and drafting. Keep the decision with a person.",intro:"AI is good at a first pass: grouping findings, drafting a notice, explaining a license in plain language. It is not the reviewer of record. Every call that changes a release is checked.",facts:[{dt:"Used for",dd:"Triage and drafts",small:"Not the final call"},{dt:"Checked by",dd:"A person",small:"Before it reaches the tree"},{dt:"Tone",dd:"Plain language",small:"Engineers can read it"}],points:["Cluster noisy scanner output so the real conflicts surface first.","Draft notices and explanations a developer does not have to translate.","QA the draft against the license text before it is treated as advice."],chips:["Triage","Drafting","QA"],close:"The model drafts. The reviewer signs."},{id:"web",n:"05",title:"Web development",small:"Tools people open",lede:"Interfaces for reports and internal tools — fast, responsive, and accessible.",intro:"Compliance work dies in inboxes. A small, clear interface — a report, a tracker, a notice page — is often the difference between a finding that gets fixed and one that gets forwarded.",facts:[{dt:"Scope",dd:"Reports and tools",small:"Not a marketing site by default"},{dt:"Stack",dd:"HTML, CSS, JS",small:"Whatever the team will maintain"},{dt:"Bar",dd:"Production-ready",small:"Accessible and fast"}],points:["Pages that explain a scan without making the reader learn the scanner.","Responsive layouts, because reviews happen on whatever screen is nearby.","No framework the team cannot carry after the engagement."],chips:["HTML","CSS","JS"],close:"If the report is unpleasant to open, the review is not finished."},{id:"training",n:"06",title:"FOSS training & policy",small:"Rules people follow",lede:"Contribution rules, approval flows, and office hours — written for engineers.",intro:"Policy that only legal can read does not change a pull request. Training here is short, specific, and backed by a person who will answer the awkward case.",facts:[{dt:"Form",dd:"Office hours",small:"Plus a short written rule"},{dt:"Covers",dd:"Contribution and approval",small:"Before code is merged"},{dt:"Test",dd:"Developers follow it",small:"Without a translator"}],points:["Contribution rules that say what to do with an inbound license, not only what to fear.","An approval flow small enough to survive a release week.","Office hours for the case the document did not name."],chips:["Policy","Enablement"],close:"A guardrail nobody follows is just a PDF."},{id:"method",n:"07",title:"Scan to ship",small:"How a review runs",lede:"Four moves. The same ones, whether the tree is familiar or not.",intro:"Engagements are practical and audit-ready. The sequence does not change when the scanner does: know what is in the tree, decide what is actually risk, fix that, then leave the team able to do it again.",facts:[{dt:"01",dd:"Scan",small:"Inventory everything"},{dt:"02",dd:"Triage",small:"Drop the noise"},{dt:"03",dd:"Remediate",small:"Code, upgrade, or notice"},{dt:"04",dd:"Ship",small:"Document, automate, train"}],points:Yp.map(o=>`${o.n} ${o.title}. ${o.body}`),chips:["Scan","Triage","Remediate","Ship"],close:"When the review ends, the next one should start further along."}],bx=[{q:"What does an OSS compliance review actually cover?",a:"Full inventory of third-party code, license identification, obligation mapping (attribution, source disclosure, restrictions), conflict triage, and a clear ship, fix, or escalate decision for each finding."},{q:"How do you work with engineering teams?",a:"Async-first and developer-friendly: a shared tracker, minimal meetings, and fixes proposed as upgrades or patches — not just a list of problems. Automation and short playbooks stay behind when the review ends."},{q:"Can you help with Python or internal tooling?",a:"Yes. Small, maintainable Python utilities — scan parsers, SBOM and notice generators, and lightweight reporting pages — so compliance work stops being manual."}],lE=["OSS audit","Remediation","Python tooling","Team training","Web tool","Something else"],bv=["10:00","11:30","14:00","16:30"];function Wi(){return typeof window>"u"?!1:window.matchMedia("(pointer: coarse)").matches||window.innerWidth/window.innerHeight<.9}function vl(o){return(o==="works"||o==="about")&&Wi()?0:-1}function Av(o){const e=o.replace(/^#/,"").trim();if(!e)return null;const[i,r]=e.split("/");if(i!=="works"&&i!=="about"&&i!=="practice"&&i!=="contact")return null;const u=i==="practice"&&r&&Qn.some(f=>f.id===r)?r:void 0;return{page:i,caseId:u}}function uE(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date)}function cE(o,e){const[i,r,u]=o.split("-").map(Number),f=new Date(Date.UTC(i,r-1,u+e,6,0,0));return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(f)}function Ac(o,e){const[i,r,u]=o.split("-").map(Number),f=new Date(Date.UTC(i,r-1,u,6,0,0));return new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",...e}).format(f)}function fE(o){const e=uE(),i=[];for(let r=1;i.length<o&&r<24;r++){const u=cE(e,r),f=Ac(u,{weekday:"short"});f==="Sat"||f==="Sun"||i.push(u)}return i}const Zp="187",dE=0,Rv=1,hE=2,Rc=1,pE=2,Tl=3,is=0,oi=1,Ia=2,po=0,Rl=1,Cv=2,wv=3,Nv=4,mE=5,ho=100,gE=101,_E=102,vE=103,xE=104,SE=200,yE=201,ME=202,EE=203,Ax=204,Rx=205,TE=206,bE=207,AE=208,RE=209,CE=210,wE=211,NE=212,DE=213,UE=214,ep=0,np=1,ip=2,Cl=3,ap=4,rp=5,sp=6,op=7,Cx=0,LE=1,OE=2,za=0,wx=1,Nx=2,Dx=3,Ux=4,Lx=5,Ox=6,Px=7,Ix=300,go=301,wl=302,Th=303,bh=304,lp=1e3,Fa=1001,up=1002,Hn=1003,PE=1004,nc=1005,ri=1006,Ah=1007,br=1008,Li=1009,Fx=1010,zx=1011,Nl=1012,Kp=1013,pa=1014,fa=1015,ma=1016,Qp=1017,jp=1018,_o=1020,Bx=35902,Hx=35899,Gx=1021,Vx=1022,da=1023,Rr=1026,Ar=1027,kx=1028,Jp=1029,as=1030,$p=1031,tm=1033,Cc=33776,wc=33777,Nc=33778,Dc=33779,cp=35840,fp=35841,dp=35842,hp=35843,pp=36196,mp=37492,gp=37496,_p=37488,vp=37489,Oc=37490,xp=37491,Sp=37808,yp=37809,Mp=37810,Ep=37811,Tp=37812,bp=37813,Ap=37814,Rp=37815,Cp=37816,wp=37817,Np=37818,Dp=37819,Up=37820,Lp=37821,Op=36492,Pp=36494,Ip=36495,Fp=36283,zp=36284,Pc=36285,Bp=36286,IE=3200,Dv=0,FE=1,Tr="",ii="srgb",Ic="srgb-linear",Fc="linear",qe="srgb",Rh=7680,zE=519,BE=512,HE=513,GE=514,Xx=515,VE=516,kE=517,Wx=518,qx=519,XE=35044,Uv="300 es",Zi=2e3,zc=2001;function WE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Bc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function qE(){const o=Bc("canvas");return o.style.display="block",o}const Lv={};function Ov(...o){const e="THREE."+o.shift();console.log(e,...o)}function Yx(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function de(...o){o=Yx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Oe(...o){o=Yx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function Uc(...o){const e=o.join(" ");e in Lv||(Lv[e]=!0,de(...o))}function YE(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const ZE={[ep]:ep,[ip]:sp,[ap]:ap,[Cl]:rp,[np]:np,[sp]:ip,[op]:op,[rp]:Cl};class os{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ch=Math.PI/180,Hp=180/Math.PI;function Dl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[r&255]+Vn[r>>8&255]+Vn[r>>16&255]+Vn[r>>24&255]).toLowerCase()}function Ne(o,e,i){return Math.max(e,Math.min(i,o))}function KE(o,e){return(o%e+e)%e}function wh(o,e,i){return(1-i)*o+i*e}function QE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function em(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jE(o,e){if(e.constructor===Float32Array)return o;const i=em(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function JE(o,e){if(e.constructor===Float32Array)return o;const i=em(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const lm=class lm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ne(this.x,e.x,i.x),this.y=Ne(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ne(this.x,e,i),this.y=Ne(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ne(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ne(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*r-d*u+e.x,this.y=f*u+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lm.prototype.isVector2=!0;let Pe=lm;class yo{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,d,h){let g=r[u+0],p=r[u+1],x=r[u+2],_=r[u+3],v=f[d+0],T=f[d+1],R=f[d+2],U=f[d+3];if(_!==U||g!==v||p!==T||x!==R){let S=g*v+p*T+x*R+_*U;S<0&&(v=-v,T=-T,R=-R,U=-U,S=-S);let M=1-h;if(S<.9995){const D=Math.acos(S),z=Math.sin(D);M=Math.sin(M*D)/z,h=Math.sin(h*D)/z,g=g*M+v*h,p=p*M+T*h,x=x*M+R*h,_=_*M+U*h}else{g=g*M+v*h,p=p*M+T*h,x=x*M+R*h,_=_*M+U*h;const D=1/Math.sqrt(g*g+p*p+x*x+_*_);g*=D,p*=D,x*=D,_*=D}}e[i]=g,e[i+1]=p,e[i+2]=x,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,u,f,d){const h=r[u],g=r[u+1],p=r[u+2],x=r[u+3],_=f[d],v=f[d+1],T=f[d+2],R=f[d+3];return e[i]=h*R+x*_+g*T-p*v,e[i+1]=g*R+x*v+p*_-h*T,e[i+2]=p*R+x*T+h*v-g*_,e[i+3]=x*R-h*_-g*v-p*T,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,p=h(r/2),x=h(u/2),_=h(f/2),v=g(r/2),T=g(u/2),R=g(f/2);switch(d){case"XYZ":this._x=v*x*_+p*T*R,this._y=p*T*_-v*x*R,this._z=p*x*R+v*T*_,this._w=p*x*_-v*T*R;break;case"YXZ":this._x=v*x*_+p*T*R,this._y=p*T*_-v*x*R,this._z=p*x*R-v*T*_,this._w=p*x*_+v*T*R;break;case"ZXY":this._x=v*x*_-p*T*R,this._y=p*T*_+v*x*R,this._z=p*x*R+v*T*_,this._w=p*x*_-v*T*R;break;case"ZYX":this._x=v*x*_-p*T*R,this._y=p*T*_+v*x*R,this._z=p*x*R-v*T*_,this._w=p*x*_+v*T*R;break;case"YZX":this._x=v*x*_+p*T*R,this._y=p*T*_+v*x*R,this._z=p*x*R-v*T*_,this._w=p*x*_-v*T*R;break;case"XZY":this._x=v*x*_-p*T*R,this._y=p*T*_-v*x*R,this._z=p*x*R+v*T*_,this._w=p*x*_+v*T*R;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],d=i[1],h=i[5],g=i[9],p=i[2],x=i[6],_=i[10],v=r+h+_;if(v>0){const T=.5/Math.sqrt(v+1);this._w=.25/T,this._x=(x-g)*T,this._y=(f-p)*T,this._z=(d-u)*T}else if(r>h&&r>_){const T=2*Math.sqrt(1+r-h-_);this._w=(x-g)/T,this._x=.25*T,this._y=(u+d)/T,this._z=(f+p)/T}else if(h>_){const T=2*Math.sqrt(1+h-r-_);this._w=(f-p)/T,this._x=(u+d)/T,this._y=.25*T,this._z=(g+x)/T}else{const T=2*Math.sqrt(1+_-r-h);this._w=(d-u)/T,this._x=(f+p)/T,this._y=(g+x)/T,this._z=.25*T}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ne(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,d=e._w,h=i._x,g=i._y,p=i._z,x=i._w;return this._x=r*x+d*h+u*p-f*g,this._y=u*x+d*g+f*h-r*p,this._z=f*x+d*p+r*g-u*h,this._w=d*x-r*h-u*g-f*p,this._onChangeCallback(),this}slerp(e,i){let r=e._x,u=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(r=-r,u=-u,f=-f,d=-d,h=-h);let g=1-i;if(h<.9995){const p=Math.acos(h),x=Math.sin(p);g=Math.sin(g*p)/x,i=Math.sin(i*p)/x,this._x=this._x*g+r*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this._onChangeCallback()}else this._x=this._x*g+r*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const um=class um{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Pv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Pv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,d=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,d=e.y,h=e.z,g=e.w,p=2*(d*u-h*r),x=2*(h*i-f*u),_=2*(f*r-d*i);return this.x=i+g*p+d*_-h*x,this.y=r+g*x+h*p-f*_,this.z=u+g*_+f*x-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ne(this.x,e.x,i.x),this.y=Ne(this.y,e.y,i.y),this.z=Ne(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ne(this.x,e,i),this.y=Ne(this.y,e,i),this.z=Ne(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ne(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=u*g-f*h,this.y=f*d-r*g,this.z=r*h-u*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Nh.copy(this).projectOnVector(e),this.sub(Nh)}reflect(e){return this.sub(Nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ne(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};um.prototype.isVector3=!0;let mt=um;const Nh=new mt,Pv=new yo,cm=class cm{constructor(e,i,r,u,f,d,h,g,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,d,h,g,p)}set(e,i,r,u,f,d,h,g,p){const x=this.elements;return x[0]=e,x[1]=u,x[2]=h,x[3]=i,x[4]=f,x[5]=g,x[6]=r,x[7]=d,x[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,d=r[0],h=r[3],g=r[6],p=r[1],x=r[4],_=r[7],v=r[2],T=r[5],R=r[8],U=u[0],S=u[3],M=u[6],D=u[1],z=u[4],L=u[7],O=u[2],P=u[5],y=u[8];return f[0]=d*U+h*D+g*O,f[3]=d*S+h*z+g*P,f[6]=d*M+h*L+g*y,f[1]=p*U+x*D+_*O,f[4]=p*S+x*z+_*P,f[7]=p*M+x*L+_*y,f[2]=v*U+T*D+R*O,f[5]=v*S+T*z+R*P,f[8]=v*M+T*L+R*y,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],x=e[8];return i*d*x-i*h*p-r*f*x+r*h*g+u*f*p-u*d*g}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],x=e[8],_=x*d-h*p,v=h*g-x*f,T=p*f-d*g,R=i*_+r*v+u*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);const U=1/R;return e[0]=_*U,e[1]=(u*p-x*r)*U,e[2]=(h*r-u*d)*U,e[3]=v*U,e[4]=(x*i-u*g)*U,e[5]=(u*f-h*i)*U,e[6]=T*U,e[7]=(r*g-p*i)*U,e[8]=(d*i-r*f)*U,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,d,h){const g=Math.cos(f),p=Math.sin(f);return this.set(r*g,r*p,-r*(g*d+p*h)+d+e,-u*p,u*g,-u*(-p*d+g*h)+h+i,0,0,1),this}scale(e,i){return Uc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(e,i)),this}rotate(e){return Uc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-e)),this}translate(e,i){return Uc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cm.prototype.isMatrix3=!0;let he=cm;const Dh=new he,Iv=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fv=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $E(){const o={enabled:!0,workingColorSpace:Ic,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===qe&&(u.r=Ba(u.r),u.g=Ba(u.g),u.b=Ba(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qe&&(u.r=mo(u.r),u.g=mo(u.g),u.b=mo(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Tr?Fc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Ic]:{primaries:e,whitePoint:r,transfer:Fc,toXYZ:Iv,fromXYZ:Fv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:r,transfer:qe,toXYZ:Iv,fromXYZ:Fv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),o}const we=$E();function Ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let $s;class tT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{$s===void 0&&($s=Bc("canvas")),$s.width=e.width,$s.height=e.height;const u=$s.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=$s}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Ba(f[d]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ba(i[r]/255)*255):i[r]=Ba(i[r]);return{data:i,width:e.width,height:e.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eT=0;class nm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eT++}),this.uuid=Dl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(Uh(u[d].image)):f.push(Uh(u[d]))}else f=Uh(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function Uh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?tT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}let nT=0;const Lh=new mt;class Xn extends os{constructor(e=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,r=Fa,u=Fa,f=ri,d=br,h=da,g=Li,p=Xn.DEFAULT_ANISOTROPY,x=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=Dl(),this.name="",this.source=new nm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=g,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){de(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){de(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ix)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lp:e.x=e.x-Math.floor(e.x);break;case Fa:e.x=e.x<0?0:1;break;case up:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lp:e.y=e.y-Math.floor(e.y);break;case Fa:e.y=e.y<0?0:1;break;case up:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Ix;Xn.DEFAULT_ANISOTROPY=1;const fm=class fm{constructor(e=0,i=0,r=0,u=1){this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*u+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*u+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*u+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*u+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const g=e.elements,p=g[0],x=g[4],_=g[8],v=g[1],T=g[5],R=g[9],U=g[2],S=g[6],M=g[10];if(Math.abs(x-v)<.01&&Math.abs(_-U)<.01&&Math.abs(R-S)<.01){if(Math.abs(x+v)<.1&&Math.abs(_+U)<.1&&Math.abs(R+S)<.1&&Math.abs(p+T+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(p+1)/2,L=(T+1)/2,O=(M+1)/2,P=(x+v)/4,y=(_+U)/4,N=(R+S)/4;return z>L&&z>O?z<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(z),u=P/r,f=y/r):L>O?L<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(L),r=P/u,f=N/u):O<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(O),r=y/f,u=N/f),this.set(r,u,f,i),this}let D=Math.sqrt((S-R)*(S-R)+(_-U)*(_-U)+(v-x)*(v-x));return Math.abs(D)<.001&&(D=1),this.x=(S-R)/D,this.y=(_-U)/D,this.z=(v-x)/D,this.w=Math.acos((p+T+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ne(this.x,e.x,i.x),this.y=Ne(this.y,e.y,i.y),this.z=Ne(this.z,e.z,i.z),this.w=Ne(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ne(this.x,e,i),this.y=Ne(this.y,e,i),this.z=Ne(this.z,e,i),this.w=Ne(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ne(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fm.prototype.isVector4=!0;let fn=fm;class iT extends os{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new fn(0,0,e,i),this.scissorTest=!1,this.viewport=new fn(0,0,e,i),this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=new Xn({width:e,height:i,depth:r.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new nm(u)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ha extends iT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Zx extends Xn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class aT extends Xn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Xc=class Xc{constructor(e,i,r,u,f,d,h,g,p,x,_,v,T,R,U,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,d,h,g,p,x,_,v,T,R,U,S)}set(e,i,r,u,f,d,h,g,p,x,_,v,T,R,U,S){const M=this.elements;return M[0]=e,M[4]=i,M[8]=r,M[12]=u,M[1]=f,M[5]=d,M[9]=h,M[13]=g,M[2]=p,M[6]=x,M[10]=_,M[14]=v,M[3]=T,M[7]=R,M[11]=U,M[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,r=e.elements,u=1/to.setFromMatrixColumn(e,0).length(),f=1/to.setFromMatrixColumn(e,1).length(),d=1/to.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,d=Math.cos(r),h=Math.sin(r),g=Math.cos(u),p=Math.sin(u),x=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const v=d*x,T=d*_,R=h*x,U=h*_;i[0]=g*x,i[4]=-g*_,i[8]=p,i[1]=T+R*p,i[5]=v-U*p,i[9]=-h*g,i[2]=U-v*p,i[6]=R+T*p,i[10]=d*g}else if(e.order==="YXZ"){const v=g*x,T=g*_,R=p*x,U=p*_;i[0]=v+U*h,i[4]=R*h-T,i[8]=d*p,i[1]=d*_,i[5]=d*x,i[9]=-h,i[2]=T*h-R,i[6]=U+v*h,i[10]=d*g}else if(e.order==="ZXY"){const v=g*x,T=g*_,R=p*x,U=p*_;i[0]=v-U*h,i[4]=-d*_,i[8]=R+T*h,i[1]=T+R*h,i[5]=d*x,i[9]=U-v*h,i[2]=-d*p,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const v=d*x,T=d*_,R=h*x,U=h*_;i[0]=g*x,i[4]=R*p-T,i[8]=v*p+U,i[1]=g*_,i[5]=U*p+v,i[9]=T*p-R,i[2]=-p,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const v=d*g,T=d*p,R=h*g,U=h*p;i[0]=g*x,i[4]=U-v*_,i[8]=R*_+T,i[1]=_,i[5]=d*x,i[9]=-h*x,i[2]=-p*x,i[6]=T*_+R,i[10]=v-U*_}else if(e.order==="XZY"){const v=d*g,T=d*p,R=h*g,U=h*p;i[0]=g*x,i[4]=-_,i[8]=p*x,i[1]=v*_+U,i[5]=d*x,i[9]=T*_-R,i[2]=R*_-T,i[6]=h*x,i[10]=U*_+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rT,e,sT)}lookAt(e,i,r){const u=this.elements;return _i.subVectors(e,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),vr.crossVectors(r,_i),vr.lengthSq()===0&&(Math.abs(r.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),vr.crossVectors(r,_i)),vr.normalize(),ic.crossVectors(_i,vr),u[0]=vr.x,u[4]=ic.x,u[8]=_i.x,u[1]=vr.y,u[5]=ic.y,u[9]=_i.y,u[2]=vr.z,u[6]=ic.z,u[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,d=r[0],h=r[4],g=r[8],p=r[12],x=r[1],_=r[5],v=r[9],T=r[13],R=r[2],U=r[6],S=r[10],M=r[14],D=r[3],z=r[7],L=r[11],O=r[15],P=u[0],y=u[4],N=u[8],nt=u[12],k=u[1],K=u[5],et=u[9],dt=u[13],H=u[2],it=u[6],Y=u[10],X=u[14],ht=u[3],tt=u[7],gt=u[11],bt=u[15];return f[0]=d*P+h*k+g*H+p*ht,f[4]=d*y+h*K+g*it+p*tt,f[8]=d*N+h*et+g*Y+p*gt,f[12]=d*nt+h*dt+g*X+p*bt,f[1]=x*P+_*k+v*H+T*ht,f[5]=x*y+_*K+v*it+T*tt,f[9]=x*N+_*et+v*Y+T*gt,f[13]=x*nt+_*dt+v*X+T*bt,f[2]=R*P+U*k+S*H+M*ht,f[6]=R*y+U*K+S*it+M*tt,f[10]=R*N+U*et+S*Y+M*gt,f[14]=R*nt+U*dt+S*X+M*bt,f[3]=D*P+z*k+L*H+O*ht,f[7]=D*y+z*K+L*it+O*tt,f[11]=D*N+z*et+L*Y+O*gt,f[15]=D*nt+z*dt+L*X+O*bt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],d=e[1],h=e[5],g=e[9],p=e[13],x=e[2],_=e[6],v=e[10],T=e[14],R=e[3],U=e[7],S=e[11],M=e[15],D=g*T-p*v,z=h*T-p*_,L=h*v-g*_,O=d*T-p*x,P=d*v-g*x,y=d*_-h*x;return i*(U*D-S*z+M*L)-r*(R*D-S*O+M*P)+u*(R*z-U*O+M*y)-f*(R*L-U*P+S*y)}determinantAffine(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[1],d=e[5],h=e[9],g=e[2],p=e[6],x=e[10];return i*(d*x-h*p)-r*(f*x-h*g)+u*(f*p-d*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],x=e[8],_=e[9],v=e[10],T=e[11],R=e[12],U=e[13],S=e[14],M=e[15],D=i*h-r*d,z=i*g-u*d,L=i*p-f*d,O=r*g-u*h,P=r*p-f*h,y=u*p-f*g,N=x*U-_*R,nt=x*S-v*R,k=x*M-T*R,K=_*S-v*U,et=_*M-T*U,dt=v*M-T*S,H=D*dt-z*et+L*K+O*k-P*nt+y*N;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const it=1/H;return e[0]=(h*dt-g*et+p*K)*it,e[1]=(u*et-r*dt-f*K)*it,e[2]=(U*y-S*P+M*O)*it,e[3]=(v*P-_*y-T*O)*it,e[4]=(g*k-d*dt-p*nt)*it,e[5]=(i*dt-u*k+f*nt)*it,e[6]=(S*L-R*y-M*z)*it,e[7]=(x*y-v*L+T*z)*it,e[8]=(d*et-h*k+p*N)*it,e[9]=(r*k-i*et-f*N)*it,e[10]=(R*P-U*L+M*D)*it,e[11]=(_*L-x*P-T*D)*it,e[12]=(h*nt-d*K-g*N)*it,e[13]=(i*K-r*nt+u*N)*it,e[14]=(U*z-R*O-S*D)*it,e[15]=(x*O-_*z+v*D)*it,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,d=e.x,h=e.y,g=e.z,p=f*d,x=f*h;return this.set(p*d+r,p*h-u*g,p*g+u*h,0,p*h+u*g,x*h+r,x*g-u*d,0,p*g-u*h,x*g+u*d,f*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,d){return this.set(1,r,f,0,e,1,d,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,p=f+f,x=d+d,_=h+h,v=f*p,T=f*x,R=f*_,U=d*x,S=d*_,M=h*_,D=g*p,z=g*x,L=g*_,O=r.x,P=r.y,y=r.z;return u[0]=(1-(U+M))*O,u[1]=(T+L)*O,u[2]=(R-z)*O,u[3]=0,u[4]=(T-L)*P,u[5]=(1-(v+M))*P,u[6]=(S+D)*P,u[7]=0,u[8]=(R+z)*y,u[9]=(S-D)*y,u[10]=(1-(v+U))*y,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;e.x=u[12],e.y=u[13],e.z=u[14];const f=this.determinantAffine();if(f===0)return r.set(1,1,1),i.identity(),this;let d=to.set(u[0],u[1],u[2]).length();const h=to.set(u[4],u[5],u[6]).length(),g=to.set(u[8],u[9],u[10]).length();f<0&&(d=-d),Vi.copy(this);const p=1/d,x=1/h,_=1/g;return Vi.elements[0]*=p,Vi.elements[1]*=p,Vi.elements[2]*=p,Vi.elements[4]*=x,Vi.elements[5]*=x,Vi.elements[6]*=x,Vi.elements[8]*=_,Vi.elements[9]*=_,Vi.elements[10]*=_,i.setFromRotationMatrix(Vi),r.x=d,r.y=h,r.z=g,this}makePerspective(e,i,r,u,f,d,h=Zi,g=!1){const p=this.elements,x=2*f/(i-e),_=2*f/(r-u),v=(i+e)/(i-e),T=(r+u)/(r-u);let R,U;if(g)R=f/(d-f),U=d*f/(d-f);else if(h===Zi)R=-(d+f)/(d-f),U=-2*d*f/(d-f);else if(h===zc)R=-d/(d-f),U=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=x,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=_,p[9]=T,p[13]=0,p[2]=0,p[6]=0,p[10]=R,p[14]=U,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,u,f,d,h=Zi,g=!1){const p=this.elements,x=2/(i-e),_=2/(r-u),v=-(i+e)/(i-e),T=-(r+u)/(r-u);let R,U;if(g)R=1/(d-f),U=d/(d-f);else if(h===Zi)R=-2/(d-f),U=-(d+f)/(d-f);else if(h===zc)R=-1/(d-f),U=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=x,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=_,p[9]=0,p[13]=T,p[2]=0,p[6]=0,p[10]=R,p[14]=U,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};Xc.prototype.isMatrix4=!0;let dn=Xc;const to=new mt,Vi=new dn,rT=new mt(0,0,0),sT=new mt(1,1,1),vr=new mt,ic=new mt,_i=new mt,zv=new dn,Bv=new yo;class rs{constructor(e=0,i=0,r=0,u=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],d=u[4],h=u[8],g=u[1],p=u[5],x=u[9],_=u[2],v=u[6],T=u[10];switch(i){case"XYZ":this._y=Math.asin(Ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,T),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(h,T),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,T),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ne(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,T),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Ne(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-x,p),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(h,T));break;case"XZY":this._z=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-x,T),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return zv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Bv.setFromEuler(this),this.setFromQuaternion(Bv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class im{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let oT=0;const Hv=new mt,eo=new yo,Da=new dn,ac=new mt,xl=new mt,lT=new mt,uT=new yo,Gv=new mt(1,0,0),Vv=new mt(0,1,0),kv=new mt(0,0,1),Xv={type:"added"},cT={type:"removed"},no={type:"childadded",child:null},Oh={type:"childremoved",child:null};class xi extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=Dl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xi.DEFAULT_UP.clone();const e=new mt,i=new rs,r=new yo,u=new mt(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new dn},normalMatrix:{value:new he}}),this.matrix=new dn,this.matrixWorld=new dn,this.matrixAutoUpdate=xi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new im,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(Gv,e)}rotateY(e){return this.rotateOnAxis(Vv,e)}rotateZ(e){return this.rotateOnAxis(kv,e)}translateOnAxis(e,i){return Hv.copy(e).applyQuaternion(this.quaternion),this.position.add(Hv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Gv,e)}translateY(e){return this.translateOnAxis(Vv,e)}translateZ(e){return this.translateOnAxis(kv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Da.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ac.copy(e):ac.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Da.lookAt(xl,ac,this.up):Da.lookAt(ac,xl,this.up),this.quaternion.setFromRotationMatrix(Da),u&&(Da.extractRotation(u.matrixWorld),eo.setFromRotationMatrix(Da),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xv),no.child=e,this.dispatchEvent(no),no.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(cT),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Da.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Da.multiply(e.parent.matrixWorld)),e.applyMatrix4(Da),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xv),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,e,lT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,uT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,u=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*r-f[8]*u,f[13]+=r-f[1]*i-f[5]*r-f[9]*u,f[14]+=u-f[2]*i-f[6]*r-f[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){const u=this.parent;if(e===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,r)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let p=0,x=g.length;p<x;p++){const _=g[p];f(e.shapes,_)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,p=this.material.length;g<p;g++)h.push(f(e.materials,this.material[g]));u.material=h}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];u.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),p=d(e.textures),x=d(e.images),_=d(e.shapes),v=d(e.skeletons),T=d(e.animations),R=d(e.nodes);h.length>0&&(r.geometries=h),g.length>0&&(r.materials=g),p.length>0&&(r.textures=p),x.length>0&&(r.images=x),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),T.length>0&&(r.animations=T),R.length>0&&(r.nodes=R)}return r.object=u,r;function d(h){const g=[];for(const p in h){const x=h[p];delete x.metadata,g.push(x)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xi.DEFAULT_UP=new mt(0,1,0);xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rc extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fT={type:"move"};class Ph{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new mt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new mt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new mt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new mt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,d=null;const h=this._targetRay,g=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const U of e.hand.values()){const S=i.getJointPose(U,r),M=this._getHandJoint(p,U);S!==null&&(M.matrix.fromArray(S.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=S.radius),M.visible=S!==null}const x=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],v=x.position.distanceTo(_.position),T=.02,R=.005;p.inputState.pinching&&v>T+R?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&v<=T-R&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1,g.eventsEnabled&&g.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(fT)))}return h!==null&&(h.visible=u!==null),g!==null&&(g.visible=f!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new rc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const Kx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},sc={h:0,s:0,l:0};function Ih(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ge{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,we.colorSpaceToWorking(this,i),this}setRGB(e,i,r,u=we.workingColorSpace){return this.r=e,this.g=i,this.b=r,we.colorSpaceToWorking(this,u),this}setHSL(e,i,r,u=we.workingColorSpace){if(e=KE(e,1),i=Ne(i,0,1),r=Ne(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=Ih(d,f,e+1/3),this.g=Ih(d,f,e),this.b=Ih(d,f,e-1/3)}return we.colorSpaceToWorking(this,u),this}setStyle(e,i=ii){function r(f){f!==void 0&&parseFloat(f)<1&&de("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:de("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);de("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ii){const r=Kx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):de("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return we.workingToColorSpace(kn.copy(this),e),Math.round(Ne(kn.r*255,0,255))*65536+Math.round(Ne(kn.g*255,0,255))*256+Math.round(Ne(kn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=we.workingColorSpace){we.workingToColorSpace(kn.copy(this),i);const r=kn.r,u=kn.g,f=kn.b,d=Math.max(r,u,f),h=Math.min(r,u,f);let g,p;const x=(h+d)/2;if(h===d)g=0,p=0;else{const _=d-h;switch(p=x<=.5?_/(d+h):_/(2-d-h),d){case r:g=(u-f)/_+(u<f?6:0);break;case u:g=(f-r)/_+2;break;case f:g=(r-u)/_+4;break}g/=6}return e.h=g,e.s=p,e.l=x,e}getRGB(e,i=we.workingColorSpace){return we.workingToColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=ii){we.workingToColorSpace(kn.copy(this),e);const i=kn.r,r=kn.g,u=kn.b;return e!==ii?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+i,xr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(xr),e.getHSL(sc);const r=wh(xr.h,sc.h,i),u=wh(xr.s,sc.s,i),f=wh(xr.l,sc.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Ge;Ge.NAMES=Kx;let dT=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}};const ki=new mt,Ua=new mt,Fh=new mt,La=new mt,io=new mt,ao=new mt,Wv=new mt,zh=new mt,Bh=new mt,Hh=new mt,Gh=new fn,Vh=new fn,kh=new fn;class Yi{constructor(e=new mt,i=new mt,r=new mt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),ki.subVectors(e,i),u.cross(ki);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){ki.subVectors(u,i),Ua.subVectors(r,i),Fh.subVectors(e,i);const d=ki.dot(ki),h=ki.dot(Ua),g=ki.dot(Fh),p=Ua.dot(Ua),x=Ua.dot(Fh),_=d*p-h*h;if(_===0)return f.set(0,0,0),null;const v=1/_,T=(p*g-h*x)*v,R=(d*x-h*g)*v;return f.set(1-T-R,R,T)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,La)===null?!1:La.x>=0&&La.y>=0&&La.x+La.y<=1}static getInterpolation(e,i,r,u,f,d,h,g){return this.getBarycoord(e,i,r,u,La)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,La.x),g.addScaledVector(d,La.y),g.addScaledVector(h,La.z),g)}static getInterpolatedAttribute(e,i,r,u,f,d){return Gh.setScalar(0),Vh.setScalar(0),kh.setScalar(0),Gh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,r),kh.fromBufferAttribute(e,u),d.setScalar(0),d.addScaledVector(Gh,f.x),d.addScaledVector(Vh,f.y),d.addScaledVector(kh,f.z),d}static isFrontFacing(e,i,r,u){return ki.subVectors(r,i),Ua.subVectors(e,i),ki.cross(Ua).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),Ua.subVectors(this.a,this.b),ki.cross(Ua).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Yi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return Yi.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return Yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let d,h;io.subVectors(u,r),ao.subVectors(f,r),zh.subVectors(e,r);const g=io.dot(zh),p=ao.dot(zh);if(g<=0&&p<=0)return i.copy(r);Bh.subVectors(e,u);const x=io.dot(Bh),_=ao.dot(Bh);if(x>=0&&_<=x)return i.copy(u);const v=g*_-x*p;if(v<=0&&g>=0&&x<=0&&g-x>0)return d=g/(g-x),i.copy(r).addScaledVector(io,d);Hh.subVectors(e,f);const T=io.dot(Hh),R=ao.dot(Hh);if(R>=0&&T<=R)return i.copy(f);const U=T*p-g*R;if(U<=0&&p>=0&&R<=0)return h=p/(p-R),i.copy(r).addScaledVector(ao,h);const S=x*R-T*_;if(S<=0&&_-x>=0&&T-R>=0)return Wv.subVectors(f,u),h=(_-x)/(_-x+(T-R)),i.copy(u).addScaledVector(Wv,h);const M=1/(S+U+v);return d=U*M,h=v*M,i.copy(r).addScaledVector(io,d).addScaledVector(ao,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ul{constructor(e=new mt(1/0,1/0,1/0),i=new mt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Xi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Xi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Xi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Xi):Xi.fromBufferAttribute(f,d),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),oc.copy(r.boundingBox)),oc.applyMatrix4(e.matrixWorld),this.union(oc)}const u=e.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),lc.subVectors(this.max,Sl),ro.subVectors(e.a,Sl),so.subVectors(e.b,Sl),oo.subVectors(e.c,Sl),Sr.subVectors(so,ro),yr.subVectors(oo,so),Jr.subVectors(ro,oo);let i=[0,-Sr.z,Sr.y,0,-yr.z,yr.y,0,-Jr.z,Jr.y,Sr.z,0,-Sr.x,yr.z,0,-yr.x,Jr.z,0,-Jr.x,-Sr.y,Sr.x,0,-yr.y,yr.x,0,-Jr.y,Jr.x,0];return!Xh(i,ro,so,oo,lc)||(i=[1,0,0,0,1,0,0,0,1],!Xh(i,ro,so,oo,lc))?!1:(uc.crossVectors(Sr,yr),i=[uc.x,uc.y,uc.z],Xh(i,ro,so,oo,lc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oa=[new mt,new mt,new mt,new mt,new mt,new mt,new mt,new mt],Xi=new mt,oc=new Ul,ro=new mt,so=new mt,oo=new mt,Sr=new mt,yr=new mt,Jr=new mt,Sl=new mt,lc=new mt,uc=new mt,$r=new mt;function Xh(o,e,i,r,u){for(let f=0,d=o.length-3;f<=d;f+=3){$r.fromArray(o,f);const h=u.x*Math.abs($r.x)+u.y*Math.abs($r.y)+u.z*Math.abs($r.z),g=e.dot($r),p=i.dot($r),x=r.dot($r);if(Math.max(-Math.max(g,p,x),Math.min(g,p,x))>h)return!1}return!0}const Sn=new mt,cc=new Pe;let hT=0;class ns extends os{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=XE,this.updateRanges=[],this.gpuType=fa,this.version=0,this._normalizationScale=e!==void 0?em(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)cc.fromBufferAttribute(this,i),cc.applyMatrix3(e),this.setXY(i,cc.x,cc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,i,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):jE(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):JE(e,this.array)}}class Qx extends ns{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class jx extends ns{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ha extends ns{constructor(e,i,r){super(new Float32Array(e),i,r)}}const pT=new Ul,yl=new mt,Wh=new mt;class am{constructor(e=new mt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):pT.setFromPoints(e).getCenter(r);let u=0;for(let f=0,d=e.length;f<d;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yl.subVectors(e,this.center);const i=yl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(yl,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yl.copy(e.center).add(Wh)),this.expandByPoint(yl.copy(e.center).sub(Wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let mT=0;const Ui=new dn,qh=new xi,lo=new mt,vi=new Ul,Ml=new Ul,Dn=new mt;class ls extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mT++}),this.uuid=Dl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(WE(e)?jx:Qx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new he().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,i,r){return Ui.makeTranslation(e,i,r),this.applyMatrix4(Ui),this}scale(e,i,r){return Ui.makeScale(e,i,r),this.applyMatrix4(Ui),this}lookAt(e){return qh.lookAt(e),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const d=e[u];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Ha(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ul);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new mt(-1/0,-1/0,-1/0),new mt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];vi.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new am);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new mt,1/0);return}if(e){const r=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];Ml.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(vi.min,Ml.min),vi.expandByPoint(Dn),Dn.addVectors(vi.max,Ml.max),vi.expandByPoint(Dn)):(vi.expandByPoint(Ml.min),vi.expandByPoint(Ml.max))}vi.getCenter(r);let u=0;for(let f=0,d=e.count;f<d;f++)Dn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(Dn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let p=0,x=h.count;p<x;p++)Dn.fromBufferAttribute(h,p),g&&(lo.fromBufferAttribute(e,p),Dn.add(lo)),u=Math.max(u,r.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new ns(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const h=[],g=[],p=new Uint8Array(r.count);for(let nt=0;nt<r.count;nt++)h[nt]=new mt,g[nt]=new mt;const x=new mt,_=new mt,v=new mt,T=new Pe,R=new Pe,U=new Pe,S=new mt,M=new mt;function D(nt,k,K){p[nt]=p[k]=p[K]=1,x.fromBufferAttribute(r,nt),_.fromBufferAttribute(r,k),v.fromBufferAttribute(r,K),T.fromBufferAttribute(f,nt),R.fromBufferAttribute(f,k),U.fromBufferAttribute(f,K),_.sub(x),v.sub(x),R.sub(T),U.sub(T);const et=1/(R.x*U.y-U.x*R.y);isFinite(et)&&(S.copy(_).multiplyScalar(U.y).addScaledVector(v,-R.y).multiplyScalar(et),M.copy(v).multiplyScalar(R.x).addScaledVector(_,-U.x).multiplyScalar(et),h[nt].add(S),h[k].add(S),h[K].add(S),g[nt].add(M),g[k].add(M),g[K].add(M))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let nt=0,k=z.length;nt<k;++nt){const K=z[nt],et=K.start,dt=K.count;for(let H=et,it=et+dt;H<it;H+=3)D(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const L=new mt,O=new mt,P=new mt,y=new mt;function N(nt){P.fromBufferAttribute(u,nt),y.copy(P);const k=h[nt];L.copy(k),L.sub(P.multiplyScalar(P.dot(k))).normalize(),O.crossVectors(y,k);const et=O.dot(g[nt])<0?-1:1;d.setXYZW(nt,L.x,L.y,L.z,et)}for(let nt=0,k=r.count;nt<k;++nt)p[nt]&&N(nt);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new ns(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let v=0,T=r.count;v<T;v++)r.setXYZ(v,0,0,0);const u=new mt,f=new mt,d=new mt,h=new mt,g=new mt,p=new mt,x=new mt,_=new mt;if(e)for(let v=0,T=e.count;v<T;v+=3){const R=e.getX(v+0),U=e.getX(v+1),S=e.getX(v+2);u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,U),d.fromBufferAttribute(i,S),x.subVectors(d,f),_.subVectors(u,f),x.cross(_),h.fromBufferAttribute(r,R),g.fromBufferAttribute(r,U),p.fromBufferAttribute(r,S),h.add(x),g.add(x),p.add(x),r.setXYZ(R,h.x,h.y,h.z),r.setXYZ(U,g.x,g.y,g.z),r.setXYZ(S,p.x,p.y,p.z)}else for(let v=0,T=i.count;v<T;v+=3)u.fromBufferAttribute(i,v+0),f.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),x.subVectors(d,f),_.subVectors(u,f),x.cross(_),r.setXYZ(v+0,x.x,x.y,x.z),r.setXYZ(v+1,x.x,x.y,x.z),r.setXYZ(v+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Dn.fromBufferAttribute(e,i),Dn.normalize(),e.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(h,g){const p=h.array,x=h.itemSize,_=h.normalized,v=new p.constructor(g.length*x);let T=0,R=0;for(let U=0,S=g.length;U<S;U++){h.isInterleavedBufferAttribute?T=g[U]*h.data.stride+h.offset:T=g[U]*x;for(let M=0;M<x;M++)v[R++]=p[T++]}return new ns(v,x,_)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ls,r=this.index.array,u=this.attributes;for(const h in u){const g=u[h],p=e(g,r);i.setAttribute(h,p)}const f=this.morphAttributes;for(const h in f){const g=[],p=f[h];for(let x=0,_=p.length;x<_;x++){const v=p[x],T=e(v,r);g.push(T)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(e[p]=g[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const p=r[g];e.data.attributes[g]=p.toJSON(e.data)}const u={};let f=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],x=[];for(let _=0,v=p.length;_<v;_++){const T=p[_];x.push(T.toJSON(e.data))}x.length>0&&(u[g]=x,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const p in u){const x=u[p];this.setAttribute(p,x.clone(i))}const f=e.morphAttributes;for(const p in f){const x=[],_=f[p];for(let v=0,T=_.length;v<T;v++)x.push(_[v].clone(i));this.morphAttributes[p]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,x=d.length;p<x;p++){const _=d[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yh=new mt,gT=new mt,_T=new he;class Er{constructor(e=new mt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=Yh.subVectors(r,i).cross(gT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const u=e.delta(Yh),f=this.normal.dot(u);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/f;return r===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(u,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||_T.getNormalMatrix(e),u=this.coplanarPoint(Yh).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vT=0;class Wc extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vT++}),this.uuid=Dl(),this.name="",this.type="Material",this.blending=Rl,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ax,this.blendDst=Rx,this.blendEquation=ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Cl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rh,this.stencilZFail=Rh,this.stencilZPass=Rh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){de(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){de(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector2&&r&&r.isVector2||u&&u.isEuler&&r&&r.isEuler||u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=u(e.textures),d=u(e.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Er().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Pe().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Pa=new mt,Zh=new mt,fc=new mt,dc=new mt;class Jx{constructor(e=new mt,i=new mt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Pa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Pa.copy(this.origin).addScaledVector(this.direction,i),Pa.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){Zh.copy(e).add(i).multiplyScalar(.5),fc.copy(i).sub(e).normalize(),dc.copy(this.origin).sub(Zh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(fc),h=dc.dot(this.direction),g=-dc.dot(fc),p=dc.lengthSq(),x=Math.abs(1-d*d);let _,v,T,R;if(x>0)if(_=d*g-h,v=d*h-g,R=f*x,_>=0)if(v>=-R)if(v<=R){const U=1/x;_*=U,v*=U,T=_*(_+d*v+2*h)+v*(d*_+v+2*g)+p}else v=f,_=Math.max(0,-(d*v+h)),T=-_*_+v*(v+2*g)+p;else v=-f,_=Math.max(0,-(d*v+h)),T=-_*_+v*(v+2*g)+p;else v<=-R?(_=Math.max(0,-(-d*f+h)),v=_>0?-f:Math.min(Math.max(-f,-g),f),T=-_*_+v*(v+2*g)+p):v<=R?(_=0,v=Math.min(Math.max(-f,-g),f),T=v*(v+2*g)+p):(_=Math.max(0,-(d*f+h)),v=_>0?f:Math.min(Math.max(-f,-g),f),T=-_*_+v*(v+2*g)+p);else v=d>0?-f:f,_=Math.max(0,-(d*v+h)),T=-_*_+v*(v+2*g)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),u&&u.copy(Zh).addScaledVector(fc,v),T}intersectSphere(e,i){if(e.radius<0)return null;Pa.subVectors(e.center,this.origin);const r=Pa.dot(this.direction),u=Pa.dot(Pa)-r*r,f=e.radius*e.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=r-d,g=r+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,d,h,g;const p=1/this.direction.x,x=1/this.direction.y,_=1/this.direction.z,v=this.origin;return p>=0?(r=(e.min.x-v.x)*p,u=(e.max.x-v.x)*p):(r=(e.max.x-v.x)*p,u=(e.min.x-v.x)*p),x>=0?(f=(e.min.y-v.y)*x,d=(e.max.y-v.y)*x):(f=(e.max.y-v.y)*x,d=(e.min.y-v.y)*x),r>d||f>u||((f>r||isNaN(r))&&(r=f),(d<u||isNaN(u))&&(u=d),_>=0?(h=(e.min.z-v.z)*_,g=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,g=(e.min.z-v.z)*_),r>g||h>u)||((h>r||r!==r)&&(r=h),(g<u||u!==u)&&(u=g),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,Pa)!==null}intersectTriangle(e,i,r,u,f){const d=this.origin,h=this.direction,g=h.x,p=h.y,x=h.z,_=e.x-d.x,v=e.y-d.y,T=e.z-d.z,R=i.x-d.x,U=i.y-d.y,S=i.z-d.z,M=r.x-d.x,D=r.y-d.y,z=r.z-d.z,L=Math.abs(g),O=Math.abs(p),P=Math.abs(x);let y,N,nt,k,K,et,dt,H,it,Y,X,ht;if(L>=O&&L>=P?(nt=g,et=_,it=R,ht=M,g>=0?(y=p,N=x,k=v,K=T,dt=U,H=S,Y=D,X=z):(y=x,N=p,k=T,K=v,dt=S,H=U,Y=z,X=D)):O>=P?(nt=p,et=v,it=U,ht=D,p>=0?(y=x,N=g,k=T,K=_,dt=S,H=R,Y=z,X=M):(y=g,N=x,k=_,K=T,dt=R,H=S,Y=M,X=z)):(nt=x,et=T,it=S,ht=z,x>=0?(y=g,N=p,k=_,K=v,dt=R,H=U,Y=M,X=D):(y=p,N=g,k=v,K=_,dt=U,H=R,Y=D,X=M)),nt===0)return null;const tt=y/nt,gt=N/nt,bt=1/nt,Wt=k-tt*et,ne=K-gt*et,w=dt-tt*it,$=H-gt*it,Mt=Y-tt*ht,Rt=X-gt*ht,Ct=Mt*$-Rt*w,kt=Wt*Rt-ne*Mt,Dt=w*ne-$*Wt;if(u){if(Ct<0||kt<0||Dt<0)return null}else if((Ct<0||kt<0||Dt<0)&&(Ct>0||kt>0||Dt>0))return null;const _t=Ct+kt+Dt;if(_t===0)return null;const Nt=bt*(Ct*et+kt*it+Dt*ht);return(_t>0?Nt<0:Nt>0)?null:this.at(Nt/_t,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $x extends Wc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Cx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qv=new dn,ts=new Jx,hc=new am,Yv=new mt,pc=new mt,mc=new mt,gc=new mt,Kh=new mt,_c=new mt,Zv=new mt,vc=new mt;class Cr extends xi{constructor(e=new ls,i=new $x){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const h=this.morphTargetInfluences;if(f&&h){_c.set(0,0,0);for(let g=0,p=f.length;g<p;g++){const x=h[g],_=f[g];x!==0&&(Kh.fromBufferAttribute(_,e),d?_c.addScaledVector(Kh,x):_c.addScaledVector(Kh.sub(i),x))}i.add(_c)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),hc.copy(r.boundingSphere),hc.applyMatrix4(f),ts.copy(e.ray).recast(e.near),!(hc.containsPoint(ts.origin)===!1&&(ts.intersectSphere(hc,Yv)===null||ts.origin.distanceToSquared(Yv)>(e.far-e.near)**2))&&(qv.copy(f).invert(),ts.copy(e.ray).applyMatrix4(qv),!(r.boundingBox!==null&&ts.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,ts)))}_computeIntersections(e,i,r){let u;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,p=f.attributes.uv,x=f.attributes.uv1,_=f.attributes.normal,v=f.groups,T=f.drawRange;if(h!==null)if(Array.isArray(d))for(let R=0,U=v.length;R<U;R++){const S=v[R],M=d[S.materialIndex],D=Math.max(S.start,T.start),z=Math.min(h.count,Math.min(S.start+S.count,T.start+T.count));for(let L=D,O=z;L<O;L+=3){const P=h.getX(L),y=h.getX(L+1),N=h.getX(L+2);u=xc(this,M,e,r,p,x,_,P,y,N),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=S.materialIndex,i.push(u))}}else{const R=Math.max(0,T.start),U=Math.min(h.count,T.start+T.count);for(let S=R,M=U;S<M;S+=3){const D=h.getX(S),z=h.getX(S+1),L=h.getX(S+2);u=xc(this,d,e,r,p,x,_,D,z,L),u&&(u.faceIndex=Math.floor(S/3),i.push(u))}}else if(g!==void 0)if(Array.isArray(d))for(let R=0,U=v.length;R<U;R++){const S=v[R],M=d[S.materialIndex],D=Math.max(S.start,T.start),z=Math.min(g.count,Math.min(S.start+S.count,T.start+T.count));for(let L=D,O=z;L<O;L+=3){const P=L,y=L+1,N=L+2;u=xc(this,M,e,r,p,x,_,P,y,N),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=S.materialIndex,i.push(u))}}else{const R=Math.max(0,T.start),U=Math.min(g.count,T.start+T.count);for(let S=R,M=U;S<M;S+=3){const D=S,z=S+1,L=S+2;u=xc(this,d,e,r,p,x,_,D,z,L),u&&(u.faceIndex=Math.floor(S/3),i.push(u))}}}}function xT(o,e,i,r,u,f,d,h){let g;if(e.side===oi?g=r.intersectTriangle(d,f,u,!0,h):g=r.intersectTriangle(u,f,d,e.side===is,h),g===null)return null;vc.copy(h),vc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(vc);return p<i.near||p>i.far?null:{distance:p,point:vc.clone(),object:o}}function xc(o,e,i,r,u,f,d,h,g,p){o.getVertexPosition(h,pc),o.getVertexPosition(g,mc),o.getVertexPosition(p,gc);const x=xT(o,e,i,r,pc,mc,gc,Zv);if(x){const _=new mt;Yi.getBarycoord(Zv,pc,mc,gc,_),u&&(x.uv=Yi.getInterpolatedAttribute(u,h,g,p,_,new Pe)),f&&(x.uv1=Yi.getInterpolatedAttribute(f,h,g,p,_,new Pe)),d&&(x.normal=Yi.getInterpolatedAttribute(d,h,g,p,_,new mt),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const v={a:h,b:g,c:p,normal:new mt,materialIndex:0};Yi.getNormal(pc,mc,gc,v.normal),x.face=v,x.barycoord=_}return x}class ST extends Xn{constructor(e=null,i=1,r=1,u,f,d,h,g,p=Hn,x=Hn,_,v){super(null,d,h,g,p,x,u,f,_,v),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new am,yT=new Pe(.5,.5),Sc=new mt;class Hc{constructor(e=new Er,i=new Er,r=new Er,u=new Er,f=new Er,d=new Er){this.planes=[e,i,r,u,f,d]}set(e,i,r,u,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Zi,r=!1){const u=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],p=f[3],x=f[4],_=f[5],v=f[6],T=f[7],R=f[8],U=f[9],S=f[10],M=f[11],D=f[12],z=f[13],L=f[14],O=f[15];if(u[0].setComponents(p-d,T-x,M-R,O-D).normalize(),u[1].setComponents(p+d,T+x,M+R,O+D).normalize(),u[2].setComponents(p+h,T+_,M+U,O+z).normalize(),u[3].setComponents(p-h,T-_,M-U,O-z).normalize(),r)u[4].setComponents(g,v,S,L).normalize(),u[5].setComponents(p-g,T-v,M-S,O-L).normalize();else if(u[4].setComponents(p-g,T-v,M-S,O-L).normalize(),i===Zi)u[5].setComponents(p+g,T+v,M+S,O+L).normalize();else if(i===zc)u[5].setComponents(g,v,S,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),es.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const i=yT.distanceTo(e.center);return es.radius=.7071067811865476+i,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(Sc.x=u.normal.x>0?e.max.x:e.min.x,Sc.y=u.normal.y>0?e.max.y:e.min.y,Sc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Kv=new dn;class rm{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,r=this._frustums;for(let u=0;u<i.length;u++){const f=i[u];Kv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r[u]===void 0&&(r[u]=new Hc),r[u].setFromProjectionMatrix(Kv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,r=e._frustums;for(let u=0;u<e._count;u++)i[u]===void 0&&(i[u]=new Hc),i[u].copy(r[u]);return this._count=e._count,this}clone(){return new rm().copy(this)}}class tS extends Xn{constructor(e=[],i=go,r,u,f,d,h,g,p,x){super(e,i,r,u,f,d,h,g,p,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class MT extends Xn{constructor(e,i,r,u,f,d,h,g,p){super(e,i,r,u,f,d,h,g,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vo extends Xn{constructor(e,i,r=pa,u,f,d,h=Hn,g=Hn,p,x=Rr,_=1){if(x!==Rr&&x!==Ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:_};super(v,u,f,d,h,g,x,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class eS extends vo{constructor(e,i=pa,r=go,u,f,d=Hn,h=Hn,g,p=Rr){const x={width:e,height:e,depth:1},_=[x,x,x,x,x,x];super(e,e,i,r,u,f,d,h,g,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nS extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ll extends ls{constructor(e=1,i=1,r=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const g=[],p=[],x=[],_=[];let v=0,T=0;R("z","y","x",-1,-1,r,i,e,d,f,0),R("z","y","x",1,-1,r,i,-e,d,f,1),R("x","z","y",1,1,e,r,i,u,d,2),R("x","z","y",1,-1,e,r,-i,u,d,3),R("x","y","z",1,-1,e,i,r,u,f,4),R("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(g),this.setAttribute("position",new Ha(p,3)),this.setAttribute("normal",new Ha(x,3)),this.setAttribute("uv",new Ha(_,2));function R(U,S,M,D,z,L,O,P,y,N,nt){const k=L/y,K=O/N,et=L/2,dt=O/2,H=P/2,it=y+1,Y=N+1;let X=0,ht=0;const tt=new mt;for(let gt=0;gt<Y;gt++){const bt=gt*K-dt;for(let Wt=0;Wt<it;Wt++){const ne=Wt*k-et;tt[U]=ne*D,tt[S]=bt*z,tt[M]=H,p.push(tt.x,tt.y,tt.z),tt[U]=0,tt[S]=0,tt[M]=P>0?1:-1,x.push(tt.x,tt.y,tt.z),_.push(Wt/y),_.push(1-gt/N),X+=1}}for(let gt=0;gt<N;gt++)for(let bt=0;bt<y;bt++){const Wt=v+bt+it*gt,ne=v+bt+it*(gt+1),w=v+(bt+1)+it*(gt+1),$=v+(bt+1)+it*gt;g.push(Wt,ne,$),g.push(ne,w,$),ht+=6}h.addGroup(T,ht,nt),T+=ht,v+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ll(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ol extends ls{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,d=i/2,h=Math.floor(r),g=Math.floor(u),p=h+1,x=g+1,_=e/h,v=i/g,T=[],R=[],U=[],S=[];for(let M=0;M<x;M++){const D=M*v-d;for(let z=0;z<p;z++){const L=z*_-f;R.push(L,-D,0),U.push(0,0,1),S.push(z/h),S.push(1-M/g)}}for(let M=0;M<g;M++)for(let D=0;D<h;D++){const z=D+p*M,L=D+p*(M+1),O=D+1+p*(M+1),P=D+1+p*M;T.push(z,L,P),T.push(L,O,P)}this.setIndex(T),this.setAttribute("position",new Ha(R,3)),this.setAttribute("normal",new Ha(U,3)),this.setAttribute("uv",new Ha(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ol(e.width,e.height,e.widthSegments,e.heightSegments)}}function xo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];if(Qv(u))u.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone();else if(Array.isArray(u))if(Qv(u[0])){const f=[];for(let d=0,h=u.length;d<h;d++)f[d]=u[d].clone();e[i][r]=f}else e[i][r]=u.slice();else e[i][r]=u}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const r=xo(o[i]);for(const u in r)e[u]=r[u]}return e}function Qv(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function ET(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function iS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:we.workingColorSpace}const TT={clone:xo,merge:Kn};var bT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ss extends Wc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bT,this.fragmentShader=AT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=ET(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?i.uniforms[u]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[u]={type:"m4",value:d.toArray()}:i.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const r in e.uniforms){const u=e.uniforms[r];switch(this.uniforms[r]={},u.type){case"t":this.uniforms[r].value=i[u.value]||null;break;case"c":this.uniforms[r].value=new Ge().setHex(u.value);break;case"v2":this.uniforms[r].value=new Pe().fromArray(u.value);break;case"v3":this.uniforms[r].value=new mt().fromArray(u.value);break;case"v4":this.uniforms[r].value=new fn().fromArray(u.value);break;case"m3":this.uniforms[r].value=new he().fromArray(u.value);break;case"m4":this.uniforms[r].value=new dn().fromArray(u.value);break;default:this.uniforms[r].value=u.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class RT extends ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class CT extends Wc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=IE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wT extends Wc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yc=new mt,Mc=new yo,oa=new mt;class aS extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dn,this.projectionMatrix=new dn,this.projectionMatrixInverse=new dn,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yc,Mc,oa),oa.x===1&&oa.y===1&&oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,oa.set(1,1,1)).invert()}updateWorldMatrix(e,i,r=!1){super.updateWorldMatrix(e,i,r),this.matrixWorld.decompose(yc,Mc,oa),oa.x===1&&oa.y===1&&oa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,oa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new mt,jv=new Pe,Jv=new Pe;class qi extends aS{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Hp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ch*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hp*2*Math.atan(Math.tan(Ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,i){return this.getViewBounds(e,jv,Jv),i.subVectors(Jv,jv)}setViewOffset(e,i,r,u,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ch*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,p=d.fullHeight;f+=d.offsetX*u/g,i-=d.offsetY*r/p,u*=d.width/g,r*=d.height/p}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class NT extends aS{constructor(e=-1,i=1,r=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,d=r+e,h=u+i,g=u-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,d=f+p*this.view.width,h-=x*this.view.offsetY,g=h-x*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const uo=-90,co=1;class Gp extends xi{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new qi(uo,co,e,i);u.layers=this.layers,this.add(u);const f=new qi(uo,co,e,i);f.layers=this.layers,this.add(f);const d=new qi(uo,co,e,i);d.layers=this.layers,this.add(d);const h=new qi(uo,co,e,i);h.layers=this.layers,this.add(h);const g=new qi(uo,co,e,i);g.layers=this.layers,this.add(g);const p=new qi(uo,co,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,d,h,g]=i;for(const p of i)this.remove(p);if(e===Zi)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===zc)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,p,x]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),R=e.xr.enabled;e.xr.enabled=!1;const U=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(r,0,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,1,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(r,2,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(r,3,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),e.setRenderTarget(r,4,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),r.texture.mipmapsAutoUpdate=U,e.setRenderTarget(r,5,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,x),e.setRenderTarget(_,v,T),e.xr.enabled=R,r.texture.needsPMREMUpdate=!0}}class DT extends qi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const $v=new dn;class UT{constructor(e,i,r=0,u=1/0){this.ray=new Jx(e,i),this.near=r,this.far=u,this.camera=null,this.layers=new im,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Oe("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return $v.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($v),this}intersectObject(e,i=!0,r=[]){return Vp(e,this,r,i),r.sort(tx),r}intersectObjects(e,i=!0,r=[]){for(let u=0,f=e.length;u<f;u++)Vp(e[u],this,r,i);return r.sort(tx),r}}function tx(o,e){return o.distance-e.distance}function Vp(o,e,i,r){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&r===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)Vp(f[d],e,i,!0)}}function ex(o,e,i,r){const u=LT(r);switch(i){case Gx:return o*e;case kx:return o*e/u.components*u.byteLength;case Jp:return o*e/u.components*u.byteLength;case as:return o*e*2/u.components*u.byteLength;case $p:return o*e*2/u.components*u.byteLength;case Vx:return o*e*3/u.components*u.byteLength;case da:return o*e*4/u.components*u.byteLength;case tm:return o*e*4/u.components*u.byteLength;case Cc:case wc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Nc:case Dc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:case hp:return Math.max(o,16)*Math.max(e,8)/4;case cp:case dp:return Math.max(o,8)*Math.max(e,8)/2;case pp:case mp:case _p:case vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gp:case Oc:case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case yp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Up:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Op:case Pp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Fp:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Pc:case Bp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function LT(o){switch(o){case Li:case Fx:return{byteLength:1,components:1};case Nl:case zx:case ma:return{byteLength:2,components:1};case Qp:case jp:return{byteLength:2,components:4};case pa:case Kp:case fa:return{byteLength:4,components:1};case Bx:case Hx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zp}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zp);function rS(){let o=null,e=!1,i=null,r=null;function u(f,d){r=o.requestAnimationFrame(u),i(f,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function OT(o){const e=new WeakMap;function i(h,g){const p=h.array,x=h.usage,_=p.byteLength,v=o.createBuffer();o.bindBuffer(g,v),o.bufferData(g,p,x),h.onUploadCallback();let T;if(p instanceof Float32Array)T=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)T=o.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?T=o.HALF_FLOAT:T=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)T=o.SHORT;else if(p instanceof Uint32Array)T=o.UNSIGNED_INT;else if(p instanceof Int32Array)T=o.INT;else if(p instanceof Int8Array)T=o.BYTE;else if(p instanceof Uint8Array)T=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)T=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:T,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,g,p){const x=g.array,_=g.updateRanges;if(o.bindBuffer(p,h),_.length===0)o.bufferSubData(p,0,x);else{_.sort((T,R)=>T.start-R.start);let v=0;for(let T=1;T<_.length;T++){const R=_[v],U=_[T];U.start<=R.start+R.count+1?R.count=Math.max(R.count,U.start+U.count-R.start):(++v,_[v]=U)}_.length=v+1;for(let T=0,R=_.length;T<R;T++){const U=_[T];o.bufferSubData(p,U.start*x.BYTES_PER_ELEMENT,x,U.start,U.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=e.get(h);(!x||x.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,g));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,g),p.version=h.version}}return{get:u,remove:f,update:d}}var PT=`#ifdef USE_ALPHAHASH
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
}`,xe={alphahash_fragment:PT,alphahash_pars_fragment:IT,alphamap_fragment:FT,alphamap_pars_fragment:zT,alphatest_fragment:BT,alphatest_pars_fragment:HT,aomap_fragment:GT,aomap_pars_fragment:VT,batching_pars_vertex:kT,batching_vertex:XT,begin_vertex:WT,beginnormal_vertex:qT,bsdfs:YT,iridescence_fragment:ZT,bumpmap_pars_fragment:KT,clipping_planes_fragment:QT,clipping_planes_pars_fragment:jT,clipping_planes_pars_vertex:JT,clipping_planes_vertex:$T,color_fragment:tb,color_pars_fragment:eb,color_pars_vertex:nb,color_vertex:ib,common:ab,defaultnormal_vertex:rb,displacementmap_pars_vertex:sb,displacementmap_vertex:ob,emissivemap_fragment:lb,emissivemap_pars_fragment:ub,colorspace_fragment:cb,colorspace_pars_fragment:fb,envmap_fragment:db,envmap_common_pars_fragment:hb,envmap_pars_fragment:pb,envmap_pars_vertex:mb,envmap_physical_pars_fragment:Ab,envmap_vertex:gb,fog_vertex:_b,fog_pars_vertex:vb,fog_fragment:xb,fog_pars_fragment:Sb,gradientmap_pars_fragment:yb,lightmap_pars_fragment:Mb,lights_lambert_fragment:Eb,lights_lambert_pars_fragment:Tb,lights_pars_begin:bb,lights_toon_fragment:Rb,lights_toon_pars_fragment:Cb,lights_phong_fragment:wb,lights_phong_pars_fragment:Nb,lights_physical_fragment:Db,lights_physical_pars_fragment:Ub,lights_fragment_begin:Lb,lights_fragment_maps:Ob,lights_fragment_end:Pb,lightprobes_pars_fragment:Ib,logdepthbuf_fragment:Fb,logdepthbuf_pars_fragment:zb,logdepthbuf_pars_vertex:Bb,logdepthbuf_vertex:Hb,map_fragment:Gb,map_pars_fragment:Vb,map_particle_fragment:kb,map_particle_pars_fragment:Xb,metalnessmap_fragment:Wb,metalnessmap_pars_fragment:qb,morphinstance_vertex:Yb,morphcolor_vertex:Zb,morphnormal_vertex:Kb,morphtarget_pars_vertex:Qb,morphtarget_vertex:jb,normal_fragment_begin:Jb,normal_fragment_maps:$b,normal_pars_fragment:tA,normal_pars_vertex:eA,normal_vertex:nA,normalmap_pars_fragment:iA,clearcoat_normal_fragment_begin:aA,clearcoat_normal_fragment_maps:rA,clearcoat_pars_fragment:sA,iridescence_pars_fragment:oA,opaque_fragment:lA,packing:uA,premultiplied_alpha_fragment:cA,project_vertex:fA,dithering_fragment:dA,dithering_pars_fragment:hA,roughnessmap_fragment:pA,roughnessmap_pars_fragment:mA,shadowmap_pars_fragment:gA,shadowmap_pars_vertex:_A,shadowmap_vertex:vA,shadowmask_pars_fragment:xA,skinbase_vertex:SA,skinning_pars_vertex:yA,skinning_vertex:MA,skinnormal_vertex:EA,specularmap_fragment:TA,specularmap_pars_fragment:bA,tonemapping_fragment:AA,tonemapping_pars_fragment:RA,transmission_fragment:CA,transmission_pars_fragment:wA,uv_pars_fragment:NA,uv_pars_vertex:DA,uv_vertex:UA,worldpos_vertex:LA,background_vert:OA,background_frag:PA,backgroundCube_vert:IA,backgroundCube_frag:FA,cube_vert:zA,cube_frag:BA,depth_vert:HA,depth_frag:GA,distance_vert:VA,distance_frag:kA,equirect_vert:XA,equirect_frag:WA,linedashed_vert:qA,linedashed_frag:YA,meshbasic_vert:ZA,meshbasic_frag:KA,meshlambert_vert:QA,meshlambert_frag:jA,meshmatcap_vert:JA,meshmatcap_frag:$A,meshnormal_vert:t1,meshnormal_frag:e1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:a1,meshphysical_frag:r1,meshtoon_vert:s1,meshtoon_frag:o1,points_vert:l1,points_frag:u1,shadow_vert:c1,shadow_frag:f1,sprite_vert:d1,sprite_frag:h1},Yt={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ua={basic:{uniforms:Kn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Kn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Kn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Kn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Kn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Ge(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Kn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Kn([Yt.points,Yt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Kn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Kn([Yt.common,Yt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Kn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Kn([Yt.sprite,Yt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Kn([Yt.common,Yt.displacementmap,{referencePosition:{value:new mt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Kn([Yt.lights,Yt.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ua.physical={uniforms:Kn([ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Ec={r:0,b:0,g:0},p1=new dn,sS=new he;sS.set(-1,0,0,0,1,0,0,0,1);function m1(o,e,i,r,u,f){const d=new Ge(0);let h=u===!0?0:1,g,p,x=null,_=0,v=null;function T(D){let z=D.isScene===!0?D.background:null;if(z&&z.isTexture){const L=D.backgroundBlurriness>0;z=e.get(z,L)}return z}function R(D){let z=!1;const L=T(D);L===null?S(d,h):L&&L.isColor&&(S(L,1),z=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,f):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||z)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function U(D,z){const L=T(z);L&&L.isCubeTexture?(p===void 0&&(p=new Cr(new Ll(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:xo(ua.backgroundCube.uniforms),vertexShader:ua.backgroundCube.vertexShader,fragmentShader:ua.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=L,p.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(z.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(sS),p.material.toneMapped=we.getTransfer(L.colorSpace)!==qe,(x!==L||_!==L.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,x=L,_=L.version,v=o.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null)):L&&L.isTexture&&(g===void 0&&(g=new Cr(new Ol(2,2),new ss({name:"BackgroundMaterial",uniforms:xo(ua.background.uniforms),vertexShader:ua.background.vertexShader,fragmentShader:ua.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(g)),g.material.uniforms.t2D.value=L,g.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,g.material.toneMapped=we.getTransfer(L.colorSpace)!==qe,L.matrixAutoUpdate===!0&&L.updateMatrix(),g.material.uniforms.uvTransform.value.copy(L.matrix),(x!==L||_!==L.version||v!==o.toneMapping)&&(g.material.needsUpdate=!0,x=L,_=L.version,v=o.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null))}function S(D,z){D.getRGB(Ec,iS(o)),i.buffers.color.setClear(Ec.r,Ec.g,Ec.b,z,f)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,z=1){d.set(D),h=z,S(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,S(d,h)},render:R,addToRenderList:U,dispose:M}}function g1(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=v(null);let f=u,d=!1;function h(K,et,dt,H,it){let Y=!1;const X=_(K,H,dt,et);f!==X&&(f=X,p(f.object)),Y=T(K,H,dt,it),Y&&R(K,H,dt,it),it!==null&&e.update(it,o.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,L(K,et,dt,H),it!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function g(){return o.createVertexArray()}function p(K){return o.bindVertexArray(K)}function x(K){return o.deleteVertexArray(K)}function _(K,et,dt,H){const it=H.wireframe===!0;let Y=r[et.id];Y===void 0&&(Y={},r[et.id]=Y);const X=K.isInstancedMesh===!0?K.id:0;let ht=Y[X];ht===void 0&&(ht={},Y[X]=ht);let tt=ht[dt.id];tt===void 0&&(tt={},ht[dt.id]=tt);let gt=tt[it];return gt===void 0&&(gt=v(g()),tt[it]=gt),gt}function v(K){const et=[],dt=[],H=[];for(let it=0;it<i;it++)et[it]=0,dt[it]=0,H[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:dt,attributeDivisors:H,object:K,attributes:{},index:null}}function T(K,et,dt,H){const it=f.attributes,Y=et.attributes;let X=0;const ht=dt.getAttributes();for(const tt in ht)if(ht[tt].location>=0){const bt=it[tt];let Wt=Y[tt];if(Wt===void 0&&(tt==="instanceMatrix"&&K.instanceMatrix&&(Wt=K.instanceMatrix),tt==="instanceColor"&&K.instanceColor&&(Wt=K.instanceColor)),bt===void 0||bt.attribute!==Wt||Wt&&bt.data!==Wt.data)return!0;X++}return f.attributesNum!==X||f.index!==H}function R(K,et,dt,H){const it={},Y=et.attributes;let X=0;const ht=dt.getAttributes();for(const tt in ht)if(ht[tt].location>=0){let bt=Y[tt];bt===void 0&&(tt==="instanceMatrix"&&K.instanceMatrix&&(bt=K.instanceMatrix),tt==="instanceColor"&&K.instanceColor&&(bt=K.instanceColor));const Wt={};Wt.attribute=bt,bt&&bt.data&&(Wt.data=bt.data),it[tt]=Wt,X++}f.attributes=it,f.attributesNum=X,f.index=H}function U(){const K=f.newAttributes;for(let et=0,dt=K.length;et<dt;et++)K[et]=0}function S(K){M(K,0)}function M(K,et){const dt=f.newAttributes,H=f.enabledAttributes,it=f.attributeDivisors;dt[K]=1,H[K]===0&&(o.enableVertexAttribArray(K),H[K]=1),it[K]!==et&&(o.vertexAttribDivisor(K,et),it[K]=et)}function D(){const K=f.newAttributes,et=f.enabledAttributes;for(let dt=0,H=et.length;dt<H;dt++)et[dt]!==K[dt]&&(o.disableVertexAttribArray(dt),et[dt]=0)}function z(K,et,dt,H,it,Y,X){X===!0?o.vertexAttribIPointer(K,et,dt,it,Y):o.vertexAttribPointer(K,et,dt,H,it,Y)}function L(K,et,dt,H){U();const it=H.attributes,Y=dt.getAttributes(),X=et.defaultAttributeValues;for(const ht in Y){const tt=Y[ht];if(tt.location>=0){let gt=it[ht];if(gt===void 0&&(ht==="instanceMatrix"&&K.instanceMatrix&&(gt=K.instanceMatrix),ht==="instanceColor"&&K.instanceColor&&(gt=K.instanceColor)),gt!==void 0){const bt=gt.normalized,Wt=gt.itemSize,ne=e.get(gt);if(ne===void 0)continue;const w=ne.buffer,$=ne.type,Mt=ne.bytesPerElement,Rt=$===o.INT||$===o.UNSIGNED_INT||gt.gpuType===Kp;if(gt.isInterleavedBufferAttribute){const Ct=gt.data,kt=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,Dt=gt.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let _t=0;_t<tt.locationSize;_t++)M(tt.location+_t,Ct.meshPerAttribute);K.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let _t=0;_t<tt.locationSize;_t++)S(tt.location+_t);o.bindBuffer(o.ARRAY_BUFFER,w);for(let _t=0;_t<tt.locationSize;_t++)z(tt.location+_t,Wt/tt.locationSize,$,bt,kt*Mt,(Dt+Wt/tt.locationSize*_t)*Mt,Rt)}else{if(gt.isInstancedBufferAttribute){for(let Ct=0;Ct<tt.locationSize;Ct++)M(tt.location+Ct,gt.meshPerAttribute);K.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ct=0;Ct<tt.locationSize;Ct++)S(tt.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,w);for(let Ct=0;Ct<tt.locationSize;Ct++)z(tt.location+Ct,Wt/tt.locationSize,$,bt,Wt*Mt,Wt/tt.locationSize*Ct*Mt,Rt)}}else if(X!==void 0){const bt=X[ht];if(bt!==void 0)switch(bt.length){case 2:o.vertexAttrib2fv(tt.location,bt);break;case 3:o.vertexAttrib3fv(tt.location,bt);break;case 4:o.vertexAttrib4fv(tt.location,bt);break;default:o.vertexAttrib1fv(tt.location,bt)}}}}D()}function O(){nt();for(const K in r){const et=r[K];for(const dt in et){const H=et[dt];for(const it in H){const Y=H[it];for(const X in Y)x(Y[X].object),delete Y[X];delete H[it]}}delete r[K]}}function P(K){if(r[K.id]===void 0)return;const et=r[K.id];for(const dt in et){const H=et[dt];for(const it in H){const Y=H[it];for(const X in Y)x(Y[X].object),delete Y[X];delete H[it]}}delete r[K.id]}function y(K){for(const et in r){const dt=r[et];for(const H in dt){const it=dt[H];if(it[K.id]===void 0)continue;const Y=it[K.id];for(const X in Y)x(Y[X].object),delete Y[X];delete it[K.id]}}}function N(K){for(const et in r){const dt=r[et],H=K.isInstancedMesh===!0?K.id:0,it=dt[H];if(it!==void 0){for(const Y in it){const X=it[Y];for(const ht in X)x(X[ht].object),delete X[ht];delete it[Y]}delete dt[H],Object.keys(dt).length===0&&delete r[et]}}}function nt(){k(),d=!0,f!==u&&(f=u,p(f.object))}function k(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:nt,resetDefaultState:k,dispose:O,releaseStatesOfGeometry:P,releaseStatesOfObject:N,releaseStatesOfProgram:y,initAttributes:U,enableAttribute:S,disableUnusedAttributes:D}}function _1(o,e,i){let r;function u(g){r=g}function f(g,p){o.drawArrays(r,g,p),i.update(p,r,1)}function d(g,p,x){x!==0&&(o.drawArraysInstanced(r,g,p,x),i.update(p,r,x))}function h(g,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,p,0,x);let v=0;for(let T=0;T<x;T++)v+=p[T];i.update(v,r,1)}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function v1(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(y){return!(y!==da&&r.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(y){const N=y===ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Li&&y!==fa&&!N&&r.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function g(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const x=g(p);x!==p&&(de("WebGLRenderer:",p,"not supported, using",x,"instead."),p=x);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const T=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),O=o.getParameter(o.MAX_SAMPLES),P=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:T,maxVertexTextures:R,maxTextureSize:U,maxCubemapSize:S,maxAttributes:M,maxVertexUniforms:D,maxVaryings:z,maxFragmentUniforms:L,maxSamples:O,samples:P}}function x1(o){const e=this;let i=null,r=0,u=!1,f=!1;const d=new Er,h=new he,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const T=_.length!==0||v||r!==0||u;return u=v,r=_.length,T},this.beginShadows=function(){f=!0,x(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,v){i=x(_,v,0)},this.setState=function(_,v,T){const R=_.clippingPlanes,U=_.clipIntersection,S=_.clipShadows,M=o.get(_);if(!u||R===null||R.length===0||f&&!S)f?x(null):p();else{const D=f?0:r,z=D*4;let L=M.clippingState||null;g.value=L,L=x(R,v,z,T);for(let O=0;O!==z;++O)L[O]=i[O];M.clippingState=L,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=D}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(_,v,T,R){const U=_!==null?_.length:0;let S=null;if(U!==0){if(S=g.value,R!==!0||S===null){const M=T+U*4,D=v.matrixWorldInverse;h.getNormalMatrix(D),(S===null||S.length<M)&&(S=new Float32Array(M));for(let z=0,L=T;z!==U;++z,L+=4)d.copy(_[z]).applyMatrix4(D,h),d.normal.toArray(S,L),S[L+3]=d.constant}g.value=S,g.needsUpdate=!0}return e.numPlanes=U,e.numIntersection=0,S}}class sm extends ha{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new tS(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Ll(5,5,5),f=new ss({name:"CubemapFromEquirect",uniforms:xo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:oi,blending:po});f.uniforms.tEquirect.value=i;const d=new Cr(u,f),h=i.minFilter;return i.minFilter===br&&(i.minFilter=ri),new Gp(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,u);e.setRenderTarget(f)}}const nx=256,S1=3,y1=20,oS=256,lS=16,M1=3,E1=new mt,T1=new Ge;class Gc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gp(1,10,null),this._boxMesh=new Cr(new Ll(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,r=.1,u=100,f={}){const{size:d=256,position:h=E1}=f,g=this._renderer;this._setSize(d);const p=this._allocateTarget(),x=this._getSourceTarget(!0);i>0&&(x.texture.mipmapsAutoUpdate=!1);const _=g.autoClear,v=g.autoClearColor,T=g.autoClearDepth,R=g.autoClearStencil,U=e.background;g.autoClear=!0,g.autoClearColor=!0,g.autoClearDepth=!0,g.autoClearStencil=!0,U===null&&(e.background=g.getClearColor(T1));const S=new Gp(r,u,x);return S.position.copy(h),S.update(g,e),g.autoClear=_,g.autoClearColor=v,g.autoClearDepth=T,g.autoClearStencil=R,e.background=U,i>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ax(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(nx,QE(e))}_fromTexture(e,i){e.mapping===go||e.mapping===wl?this._setSize(e.image.length===0?nx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,i=ix(e,!1,!1),r=Math.log2(e)-S1;for(let u=0;u<=r;u++)i.texture.mipmaps.push({width:e>>u,height:e>>u});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=ix(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,r){const u=this._boxMesh,f=this._cubeCamera;u.material=r,f.renderTarget=e,f.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),f.update(this._renderer,u),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===go||e.mapping===wl?(this._cubemapMaterial===null&&(this._cubemapMaterial=rx()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ax()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b1(),this._integrationMaterial=A1());const i=this._cubeSize,r=e.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/lS);for(let d=0;d<=r;d++){const h=Gc.lodToRoughness(d,r);if(d>r-M1)f.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const g=h>0?Math.log2(i)+.5*Math.log2(6/(oS*Math.pow(h,4)))+.5:0;u.roughness.value=h,u.lodBias.value=g,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=R1());const r=this._blurMaterial,u=r.uniforms,f=this._sourceTarget;u.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,u.envMap.value=f.texture,this._renderCube(e,0,r),u.envMap.value=e.texture,this._renderCube(f,0,r)}}function ix(o,e,i){return new sm(o,{minFilter:br,generateMipmaps:e,type:ma,colorSpace:Ic,depthBuffer:i})}function Pl(o,e,i){return new ss({name:o,uniforms:e,vertexShader:xe.cube_vert,fragmentShader:i,side:oi,blending:po,depthTest:!1,depthWrite:!1})}function b1(){return Pl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function C1(o){let e=new WeakMap,i=new WeakMap,r=null;function u(v,T=!1){return v==null?null:T?d(v):f(v)}function f(v){if(v&&v.isTexture){const T=v.mapping;if(T===Th||T===bh)if(e.has(v)){const R=e.get(v).texture;return h(R,v.mapping)}else{const R=v.image;if(R&&R.height>0){const U=new sm(R.height);return U.fromEquirectangularTexture(o,v),e.set(v,U),v.addEventListener("dispose",p),h(U.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const T=v.mapping,R=T===Th||T===bh,U=T===go||T===wl;if(R||U){let S=i.get(v);const M=S!==void 0?S.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==M)return r===null&&(r=new Gc(o)),S=R?r.fromEquirectangular(v,S):r.fromCubemap(v,S),S.texture.pmremVersion=v.pmremVersion,i.set(v,S),S.texture;if(S!==void 0)return S.texture;{const D=v.image;return R&&D&&D.height>0||U&&D&&g(D)?(r===null&&(r=new Gc(o)),S=R?r.fromEquirectangular(v):r.fromCubemap(v),S.texture.pmremVersion=v.pmremVersion,i.set(v,S),v.addEventListener("dispose",x),S.texture):null}}}return v}function h(v,T){return T===Th?v.mapping=go:T===bh&&(v.mapping=wl),v}function g(v){let T=0;const R=6;for(let U=0;U<R;U++)v[U]!==void 0&&T++;return T===R}function p(v){const T=v.target;T.removeEventListener("dispose",p);const R=e.get(T);R!==void 0&&(e.delete(T),R.dispose())}function x(v){const T=v.target;T.removeEventListener("dispose",x);const R=i.get(T);R!==void 0&&(i.delete(T),R.dispose())}function _(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:u,dispose:_}}function w1(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const u=o.getExtension(r);return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&Uc("WebGLRenderer: "+r+" extension not supported."),u}}}function N1(o,e,i,r){const u={},f=new WeakMap,d=new FinalizationRegistry(R=>delete u[R]);function h(R){g(R.target)}function g(R){R.index!==null&&e.remove(R.index);for(const S in R.attributes)e.remove(R.attributes[S]);R.removeEventListener("dispose",h),delete u[R.id],d.unregister(R);const U=f.get(R);U&&(e.remove(U),f.delete(R)),r.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,i.memory.geometries--}function p(R,U){return u[U.id]!==void 0||(U.addEventListener("dispose",h),u[U.id]=new WeakRef(U),d.register(U,U.id,U),i.memory.geometries++),U}function x(R){const U=R.attributes;for(const S in U)e.update(U[S],o.ARRAY_BUFFER)}function _(R){const U=R.index,S=R.attributes.position;let M=0;if(S===void 0)return;const D=U!==null?U.array.length:S.array.length/3-1,z=S.count>=65535?jx:Qx,L=new z(Math.ceil(D/3)*6,1),O=L.array;if(U!==null){const y=U.array;M=U.version;for(let N=0,nt=0;N<D;N+=3){const k=y[N+0],K=y[N+1],et=y[N+2];O[nt++]=k,O[nt++]=K,O[nt++]=K,O[nt++]=et,O[nt++]=et,O[nt++]=k}}else{M=S.version;for(let y=0,N=0;y<D;y+=3){const nt=y+0,k=y+1,K=y+2;O[N++]=nt,O[N++]=k,O[N++]=k,O[N++]=K,O[N++]=K,O[N++]=nt}}L.version=M;const P=f.get(R);P&&e.remove(P),f.set(R,L)}function v(R){const U=f.get(R);if(U){const S=R.index;S!==null&&U.version<S.version&&_(R)}else _(R);return f.get(R)}function T(){for(const R in u){const U=u[R].deref();U!==void 0&&g(U)}}return{get:p,update:x,getWireframeAttribute:v,dispose:T}}function D1(o,e,i){let r;function u(_){r=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function g(_,v){o.drawElements(r,v,f,_*d),i.update(v,r,1)}function p(_,v,T){T!==0&&(o.drawElementsInstanced(r,v,f,_*d,T),i.update(v,r,T))}function x(_,v,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,f,_,0,T);let U=0;for(let S=0;S<T;S++)U+=v[S];i.update(U,r,1)}this.setMode=u,this.setIndex=h,this.render=g,this.renderInstances=p,this.renderMultiDraw=x}function U1(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:Oe("WebGLInfo: Unknown draw mode:",d);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function L1(o,e,i){const r=new WeakMap,u=new fn;function f(d,h,g){const p=d.morphTargetInfluences,x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=x!==void 0?x.length:0;let v=r.get(h);if(v===void 0||v.count!==_){let k=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",k)};var T=k;v!==void 0&&v.texture.dispose();const R=h.morphAttributes.position!==void 0,U=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],z=h.morphAttributes.color||[];let L=0;R===!0&&(L=1),U===!0&&(L=2),S===!0&&(L=3);let O=h.attributes.position.count*L,P=1;O>e.maxTextureSize&&(P=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const y=new Float32Array(O*P*4*_),N=new Zx(y,O,P,_);N.type=fa,N.needsUpdate=!0;const nt=L*4;for(let K=0;K<_;K++){const et=M[K],dt=D[K],H=z[K],it=O*P*4*K;for(let Y=0;Y<et.count;Y++){const X=Y*nt;R===!0&&(u.fromBufferAttribute(et,Y),y[it+X+0]=u.x,y[it+X+1]=u.y,y[it+X+2]=u.z,y[it+X+3]=0),U===!0&&(u.fromBufferAttribute(dt,Y),y[it+X+4]=u.x,y[it+X+5]=u.y,y[it+X+6]=u.z,y[it+X+7]=0),S===!0&&(u.fromBufferAttribute(H,Y),y[it+X+8]=u.x,y[it+X+9]=u.y,y[it+X+10]=u.z,y[it+X+11]=H.itemSize===4?u.w:1)}}v={count:_,texture:N,size:new Pe(O,P)},r.set(h,v),h.addEventListener("dispose",k)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let R=0;for(let S=0;S<p.length;S++)R+=p[S];const U=h.morphTargetsRelative?1:1-R;g.getUniforms().setValue(o,"morphTargetBaseInfluence",U),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function O1(o,e,i,r,u){let f=new WeakMap;function d(p){const x=u.render.frame,_=p.geometry,v=e.get(p,_);if(f.get(v)!==x&&(e.update(v),f.set(v,x)),p.isInstancedMesh&&(p.hasEventListener("dispose",g)===!1&&p.addEventListener("dispose",g),f.get(p)!==x&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),f.set(p,x))),p.isSkinnedMesh){const T=p.skeleton;f.get(T)!==x&&(T.update(),f.set(T,x))}return v}function h(){f=new WeakMap}function g(p){const x=p.target;x.removeEventListener("dispose",g),r.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:d,dispose:h}}const P1={[wx]:"LINEAR_TONE_MAPPING",[Nx]:"REINHARD_TONE_MAPPING",[Dx]:"CINEON_TONE_MAPPING",[Ux]:"ACES_FILMIC_TONE_MAPPING",[Ox]:"AGX_TONE_MAPPING",[Px]:"NEUTRAL_TONE_MAPPING",[Lx]:"CUSTOM_TONE_MAPPING"};function I1(o,e,i,r,u,f){const d=new ha(e,i,{type:o,depthBuffer:u,stencilBuffer:f,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,g=null,p=null;const x=new ls;x.setAttribute("position",new Ha([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new Ha([0,2,0,0,2,0],2));const _=new RT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Cr(x,_),T=new NT(-1,1,1,-1,0,1);let R=null,U=null,S=!1,M,D=null,z=[],L=!1;this.setSize=function(O,P){d.setSize(O,P),h!==null&&h.setSize(O,P),g!==null&&g.setSize(O,P);for(let y=0;y<z.length;y++){const N=z[y];N.setSize&&N.setSize(O,P)}},this.setEffects=function(O){z=O,L=z.length>0&&z[0].isRenderPass===!0;const P=d.width,y=d.height;z.length>0&&h===null&&(h=new ha(P,y,{type:ma,depthBuffer:!1,stencilBuffer:!1}),g=new ha(P,y,{type:ma,depthBuffer:!1,stencilBuffer:!1}));const N=u===!0&&z.some(nt=>nt.needsDepthTexture===!0);N!==(d.depthTexture!==null)&&(N===!0&&p===null&&(p=new vo(P,y),f===!0&&(p.format=Ar,p.type=_o)),d.dispose(),d.depthTexture=N?p:null,d.resolveDepthBuffer=N,d.storeMultisampledDepthBuffer=N);for(let nt=0;nt<z.length;nt++){const k=z[nt];k.setSize&&k.setSize(P,y),N&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(p)}},this.begin=function(O,P){if(S||O.toneMapping===za&&z.length===0)return!1;if(D=P,P!==null){const y=P.width,N=P.height;(d.width!==y||d.height!==N)&&this.setSize(y,N)}return L===!1&&O.setRenderTarget(d),M=O.toneMapping,O.toneMapping=za,!0},this.hasRenderPass=function(){return L},this.end=function(O,P){O.toneMapping=M,S=!0;let y=d,N=h;for(let nt=0;nt<z.length;nt++){const k=z[nt];k.enabled!==!1&&(k.render(O,N,y,P),k.needsSwap!==!1&&(y=N,N=N===h?g:h))}if(R!==O.outputColorSpace||U!==O.toneMapping){R=O.outputColorSpace,U=O.toneMapping,_.defines={},we.getTransfer(R)===qe&&(_.defines.SRGB_TRANSFER="");const nt=P1[U];nt&&(_.defines[nt]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=y.texture,O.setRenderTarget(D),O.render(v,T),D=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),g!==null&&g.dispose(),x.dispose(),_.dispose()}}const uS=new Xn,cS=new vo(1,1),fS=new eS(1),dS=new Zx,hS=new aT,pS=new tS,sx=[],ox=[],lx=new Float32Array(16),ux=new Float32Array(9),cx=new Float32Array(4);function Mo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=sx[u];if(f===void 0&&(f=new Float32Array(u),sx[u]=f),e!==0){r.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function bn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function An(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function qc(o,e){let i=ox[e];i===void 0&&(i=new Int32Array(e),ox[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function F1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function z1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2fv(this.addr,e),An(i,e)}}function B1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(bn(i,e))return;o.uniform3fv(this.addr,e),An(i,e)}}function H1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4fv(this.addr,e),An(i,e)}}function G1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),An(i,e)}else{if(bn(i,r))return;cx.set(r),o.uniformMatrix2fv(this.addr,!1,cx),An(i,r)}}function V1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),An(i,e)}else{if(bn(i,r))return;ux.set(r),o.uniformMatrix3fv(this.addr,!1,ux),An(i,r)}}function k1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),An(i,e)}else{if(bn(i,r))return;lx.set(r),o.uniformMatrix4fv(this.addr,!1,lx),An(i,r)}}function X1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function W1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2iv(this.addr,e),An(i,e)}}function q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3iv(this.addr,e),An(i,e)}}function Y1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4iv(this.addr,e),An(i,e)}}function Z1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function K1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2uiv(this.addr,e),An(i,e)}}function Q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3uiv(this.addr,e),An(i,e)}}function j1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4uiv(this.addr,e),An(i,e)}}function Yc(o){return o.version===0&&(o.compareFunction=qx,o.needsUpdate=!0),o}function J1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?f=Yc(cS):f=uS,i.setTexture2D(e||f,u)}function $1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||hS,u)}function tR(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Yc(fS):f=pS,i.setTextureCube(e||f,u)}function eR(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||dS,u)}function nR(o){switch(o){case 5126:return F1;case 35664:return z1;case 35665:return B1;case 35666:return H1;case 35674:return G1;case 35675:return V1;case 35676:return k1;case 5124:case 35670:return X1;case 35667:case 35671:return W1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return K1;case 36295:return Q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return tR;case 36289:case 36303:case 36311:case 36292:return eR}}function iR(o,e){o.uniform1fv(this.addr,e)}function aR(o,e){const i=Mo(e,this.size,2);o.uniform2fv(this.addr,i)}function rR(o,e){const i=Mo(e,this.size,3);o.uniform3fv(this.addr,i)}function sR(o,e){const i=Mo(e,this.size,4);o.uniform4fv(this.addr,i)}function oR(o,e){const i=Mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function lR(o,e){const i=Mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function uR(o,e){const i=Mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function cR(o,e){o.uniform1iv(this.addr,e)}function fR(o,e){o.uniform2iv(this.addr,e)}function dR(o,e){o.uniform3iv(this.addr,e)}function hR(o,e){o.uniform4iv(this.addr,e)}function pR(o,e){o.uniform1uiv(this.addr,e)}function mR(o,e){o.uniform2uiv(this.addr,e)}function gR(o,e){o.uniform3uiv(this.addr,e)}function _R(o,e){o.uniform4uiv(this.addr,e)}function vR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);bn(r,f)||(o.uniform1iv(this.addr,f),An(r,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Yc(cS):d=uS;for(let h=0;h!==u;++h)i.setTexture2D(e[h]||d,f[h])}function xR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);bn(r,f)||(o.uniform1iv(this.addr,f),An(r,f));for(let d=0;d!==u;++d)i.setTexture3D(e[d]||hS,f[d])}function SR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);bn(r,f)||(o.uniform1iv(this.addr,f),An(r,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Yc(fS):d=pS;for(let h=0;h!==u;++h)i.setTextureCube(e[h]||d,f[h])}function yR(o,e,i){const r=this.cache,u=e.length,f=qc(i,u);bn(r,f)||(o.uniform1iv(this.addr,f),An(r,f));for(let d=0;d!==u;++d)i.setTexture2DArray(e[d]||dS,f[d])}function MR(o){switch(o){case 5126:return iR;case 35664:return aR;case 35665:return rR;case 35666:return sR;case 35674:return oR;case 35675:return lR;case 35676:return uR;case 5124:case 35670:return cR;case 35667:case 35671:return fR;case 35668:case 35672:return dR;case 35669:case 35673:return hR;case 5125:return pR;case 36294:return mR;case 36295:return gR;case 36296:return _R;case 35678:case 36198:case 36298:case 36306:case 35682:return vR;case 35679:case 36299:case 36307:return xR;case 35680:case 36300:case 36308:case 36293:return SR;case 36289:case 36303:case 36311:case 36292:return yR}}class ER{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=nR(i.type)}}class TR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=MR(i.type)}}class bR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(e,i[h.id],r)}}}const Qh=/(\w+)(\])?(\[|\.)?/g;function fx(o,e){o.seq.push(e),o.map[e.id]=e}function AR(o,e,i){const r=o.name,u=r.length;for(Qh.lastIndex=0;;){const f=Qh.exec(r),d=Qh.lastIndex;let h=f[1];const g=f[2]==="]",p=f[3];if(g&&(h=h|0),p===void 0||p==="["&&d+2===u){fx(i,p===void 0?new ER(h,o,e):new TR(h,o,e));break}else{let _=i.map[h];_===void 0&&(_=new bR(h),fx(i,_)),i=_}}}class Lc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const h=e.getActiveUniform(i,d),g=e.getUniformLocation(i,h.name);AR(h,g,this)}const u=[],f=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?u.push(d):f.push(d);u.length>0&&(this.seq=u.concat(f))}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=r[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const d=e[u];d.id in i&&r.push(d)}return r}}function dx(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const RR=37297;let CR=0;function wR(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=u;d<f;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const hx=new he;function NR(o){we._getMatrix(hx,we.workingColorSpace,o);const e=`mat3( ${hx.elements.map(i=>i.toFixed(4))} )`;switch(we.getTransfer(o)){case Fc:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function px(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+wR(o.getShaderSource(e),h)}else return f}function DR(o,e){const i=NR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const UR={[wx]:"Linear",[Nx]:"Reinhard",[Dx]:"Cineon",[Ux]:"ACESFilmic",[Ox]:"AgX",[Px]:"Neutral",[Lx]:"Custom"};function LR(o,e){const i=UR[e];return i===void 0?(de("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Tc=new mt;function OR(){we.getLuminanceCoefficients(Tc);const o=Tc.x.toFixed(4),e=Tc.y.toFixed(4),i=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function IR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function FR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function bl(o){return o!==""}function mx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zR=/^[ \t]*#include +<([\w\d./]+)>/gm;function kp(o){return o.replace(zR,BR)}function BR(o,e){const i=xe[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kp(i)}const HR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(o){return o.replace(HR,GR)}function GR(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function vx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const VR={[Rc]:"SHADOWMAP_TYPE_PCF",[Tl]:"SHADOWMAP_TYPE_VSM"};function kR(o){return VR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const XR={[wl]:"ENVMAP_MODE_REFRACTION"};function WR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":XR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qR={[Cx]:"ENVMAP_BLENDING_MULTIPLY",[LE]:"ENVMAP_BLENDING_MIX",[OE]:"ENVMAP_BLENDING_ADD"};function YR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":qR[o.combine]||"ENVMAP_BLENDING_NONE"}function ZR(o,e,i,r){const u=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=kR(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=WR(i),_=YR(i),v=PR(i),T=IR(f),R=u.createProgram();let U,S,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(U=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(bl).join(`
`),U.length>0&&(U+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(bl).join(`
`),S.length>0&&(S+=`
`)):(U=[vx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),S=[vx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+x:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==za?"#define TONE_MAPPING":"",i.toneMapping!==za?xe.tonemapping_pars_fragment:"",i.toneMapping!==za?LR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,DR("linearToOutputTexel",i.outputColorSpace),OR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(bl).join(`
`)),d=kp(d),d=mx(d,i),d=gx(d,i),h=kp(h),h=mx(h,i),h=gx(h,i),d=_x(d),h=_x(h),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,U=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,S=["#define varying in",i.glslVersion===Uv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Uv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const D=M+U+d,z=M+S+h,L=dx(u,u.VERTEX_SHADER,D),O=dx(u,u.FRAGMENT_SHADER,z);u.attachShader(R,L),u.attachShader(R,O),i.index0AttributeName!==void 0?u.bindAttribLocation(R,0,i.index0AttributeName):i.hasPositionAttribute===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function P(k){if(o.debug.checkShaderErrors){const K=u.getProgramInfoLog(R)||"",et=u.getShaderInfoLog(L)||"",dt=u.getShaderInfoLog(O)||"",H=K.trim(),it=et.trim(),Y=dt.trim();let X=!0,ht=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,L,O);else{const tt=px(u,L,"vertex"),gt=px(u,O,"fragment");Oe("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+H+`
`+tt+`
`+gt)}else H!==""?de("WebGLProgram: Program Info Log:",H):(it===""||Y==="")&&(ht=!1);ht&&(k.diagnostics={runnable:X,programLog:H,vertexShader:{log:it,prefix:U},fragmentShader:{log:Y,prefix:S}})}u.deleteShader(L),u.deleteShader(O),y=new Lc(u,R),N=FR(u,R)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let N;this.getAttributes=function(){return N===void 0&&P(this),N};let nt=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return nt===!1&&(nt=u.getProgramParameter(R,RR)),nt},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=CR++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=L,this.fragmentShader=O,this}let KR=0;class QR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,r){const u=this._getShaderCacheForMaterial(e);return u.has(i)===!1&&(u.add(i),i.usedTimes++),u.has(r)===!1&&(u.add(r),r.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new jR(e),i.set(e,r)),r}}class jR{constructor(e){this.id=KR++,this.code=e,this.usedTimes=0}}function JR(o){return o===as||o===Oc||o===Pc}function $R(o,e,i,r,u,f){const d=new im,h=new QR,g=new Set,p=[],x=new Map,_=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(y){return g.add(y),y===0?"uv":`uv${y}`}function R(y,N,nt,k,K,et){const dt=k.fog,H=K.geometry,it=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||it,Y),ht=v[y.type];let tt=r.precision;y.precision!==null&&(tt=r.getMaxPrecision(y.precision),tt!==y.precision&&de("WebGLProgram.getParameters:",y.precision,"not supported, using",tt,"instead."));const gt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,bt=gt!==void 0?gt.length:0;let Wt=0;H.morphAttributes.position!==void 0&&(Wt=1),H.morphAttributes.normal!==void 0&&(Wt=2),H.morphAttributes.color!==void 0&&(Wt=3);let ne,w,$,Mt;if(ht){const qt=ua[ht];ne=qt.vertexShader,w=qt.fragmentShader}else{ne=y.vertexShader,w=y.fragmentShader;const qt=h.getVertexShaderStage(y),Fe=h.getFragmentShaderStage(y);h.update(y,qt,Fe),$=qt.id,Mt=Fe.id}const Rt=o.getRenderTarget(),Ct=o.state.buffers.depth.getReversed(),kt=K.isInstancedMesh===!0,Dt=K.isBatchedMesh===!0,_t=!!y.map,Nt=!!y.matcap,ee=!!X,oe=ee&&X.isPMREMTexture===!0,Ye=!!y.aoMap,Me=!!y.lightMap,be=!!y.bumpMap&&y.wireframe===!1,se=!!y.normalMap,tn=!!y.displacementMap,Ke=!!y.emissiveMap,en=!!y.metalnessMap,pn=!!y.roughnessMap,mn=y.anisotropy>0,Z=y.clearcoat>0,yn=y.diffuseRoughness>0,Le=y.dispersion>0,Ie=y.retroreflectivity>0,Ht=y.iridescence>0,xt=y.sheen>0,at=y.transmission>0,At=mn&&!!y.anisotropyMap,C=Z&&!!y.clearcoatMap,E=Z&&!!y.clearcoatNormalMap,B=Z&&!!y.clearcoatRoughnessMap,ft=yn&&!!y.diffuseRoughnessMap,q=Ht&&!!y.iridescenceMap,wt=Ht&&!!y.iridescenceThicknessMap,Ut=xt&&!!y.sheenColorMap,ut=xt&&!!y.sheenRoughnessMap,vt=!!y.specularMap,Pt=!!y.specularColorMap,F=!!y.specularIntensityMap,yt=at&&!!y.transmissionMap,St=at&&!!y.thicknessMap,zt=!!y.gradientMap,Ot=!!y.alphaMap,Bt=y.alphaTest>0,te=!!y.alphaHash,ae=!!y.extensions;let Lt=za;y.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(Lt=o.toneMapping);const Kt=oe?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,pe={shaderID:ht,shaderType:y.type,shaderName:y.name,vertexShader:ne,fragmentShader:w,defines:y.defines,customVertexShaderID:$,customFragmentShaderID:Mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:tt,batching:Dt,batchingColor:Dt&&K._colorsTexture!==null,instancing:kt,instancingColor:kt&&K.instanceColor!==null,instancingMorph:kt&&K.morphTexture!==null,outputColorSpace:Rt===null?o.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:_t,matcap:Nt,envMap:ee,envMapMode:ee&&X.mapping,envMapPMREM:oe,envMapMaxLod:oe?Kt.length-1:null,envMapSize:oe?Kt[0].width:null,aoMap:Ye,lightMap:Me,bumpMap:be,normalMap:se,displacementMap:tn,emissiveMap:Ke,normalMapObjectSpace:se&&y.normalMapType===FE,normalMapTangentSpace:se&&y.normalMapType===Dv,packedNormalMap:se&&y.normalMapType===Dv&&JR(y.normalMap.format),metalnessMap:en,roughnessMap:pn,anisotropy:mn,anisotropyMap:At,clearcoat:Z,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:B,diffuseRoughness:yn,diffuseRoughnessMap:ft,dispersion:Le,retroreflection:Ie,iridescence:Ht,iridescenceMap:q,iridescenceThicknessMap:wt,sheen:xt,sheenColorMap:Ut,sheenRoughnessMap:ut,specularMap:vt,specularColorMap:Pt,specularIntensityMap:F,transmission:at,transmissionMap:yt,thicknessMap:St,gradientMap:zt,opaque:y.transparent===!1&&y.blending===Rl&&y.alphaToCoverage===!1,alphaMap:Ot,alphaTest:Bt,alphaHash:te,combine:y.combine,mapUv:_t&&T(y.map.channel),aoMapUv:Ye&&T(y.aoMap.channel),lightMapUv:Me&&T(y.lightMap.channel),bumpMapUv:be&&T(y.bumpMap.channel),normalMapUv:se&&T(y.normalMap.channel),displacementMapUv:tn&&T(y.displacementMap.channel),emissiveMapUv:Ke&&T(y.emissiveMap.channel),metalnessMapUv:en&&T(y.metalnessMap.channel),roughnessMapUv:pn&&T(y.roughnessMap.channel),anisotropyMapUv:At&&T(y.anisotropyMap.channel),clearcoatMapUv:C&&T(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&T(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&T(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&T(y.diffuseRoughnessMap.channel),iridescenceMapUv:q&&T(y.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&T(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&T(y.sheenColorMap.channel),sheenRoughnessMapUv:ut&&T(y.sheenRoughnessMap.channel),specularMapUv:vt&&T(y.specularMap.channel),specularColorMapUv:Pt&&T(y.specularColorMap.channel),specularIntensityMapUv:F&&T(y.specularIntensityMap.channel),transmissionMapUv:yt&&T(y.transmissionMap.channel),thicknessMapUv:St&&T(y.thicknessMap.channel),alphaMapUv:Ot&&T(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(se||mn),vertexNormals:!!H.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!H.attributes.uv&&(_t||Ot),fog:!!dt,useFog:y.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&se===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Ct,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Wt,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:et.filter(qt=>qt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&nt.length>0,shadowMapType:o.shadowMap.type,toneMapping:Lt,decodeVideoTexture:_t&&y.map.isVideoTexture===!0&&we.getTransfer(y.map.colorSpace)===qe,decodeVideoTextureEmissive:Ke&&y.emissiveMap.isVideoTexture===!0&&we.getTransfer(y.emissiveMap.colorSpace)===qe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ia,flipSided:y.side===oi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ae&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&y.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pe.vertexUv1s=g.has(1),pe.vertexUv2s=g.has(2),pe.vertexUv3s=g.has(3),g.clear(),pe}function U(y){const N=[];if(y.shaderID?N.push(y.shaderID):(N.push(y.customVertexShaderID),N.push(y.customFragmentShaderID)),y.defines!==void 0)for(const nt in y.defines)N.push(nt),N.push(y.defines[nt]);return y.isRawShaderMaterial===!1&&(S(N,y),M(N,y),N.push(o.outputColorSpace)),N.push(y.customProgramCacheKey),N.join()}function S(y,N){y.push(N.precision),y.push(N.outputColorSpace),y.push(N.envMapMode),y.push(N.envMapPMREM),y.push(N.envMapMaxLod),y.push(N.envMapSize),y.push(N.mapUv),y.push(N.alphaMapUv),y.push(N.lightMapUv),y.push(N.aoMapUv),y.push(N.bumpMapUv),y.push(N.normalMapUv),y.push(N.displacementMapUv),y.push(N.emissiveMapUv),y.push(N.metalnessMapUv),y.push(N.roughnessMapUv),y.push(N.anisotropyMapUv),y.push(N.clearcoatMapUv),y.push(N.clearcoatNormalMapUv),y.push(N.clearcoatRoughnessMapUv),y.push(N.diffuseRoughnessMapUv),y.push(N.iridescenceMapUv),y.push(N.iridescenceThicknessMapUv),y.push(N.sheenColorMapUv),y.push(N.sheenRoughnessMapUv),y.push(N.specularMapUv),y.push(N.specularColorMapUv),y.push(N.specularIntensityMapUv),y.push(N.transmissionMapUv),y.push(N.thicknessMapUv),y.push(N.combine),y.push(N.fogExp2),y.push(N.sizeAttenuation),y.push(N.morphTargetsCount),y.push(N.numSunLights),y.push(N.numDirLights),y.push(N.numPointLights),y.push(N.numSpotLights),y.push(N.numSpotLightMaps),y.push(N.numHemiLights),y.push(N.numRectAreaLights),y.push(N.numSunLightShadows),y.push(N.numDirLightShadows),y.push(N.numPointLightShadows),y.push(N.numSpotLightShadows),y.push(N.numSpotLightShadowsWithMaps),y.push(N.numLightProbes),y.push(N.numLightProbeGrids),y.push(N.shadowMapType),y.push(N.toneMapping),y.push(N.numClippingPlanes),y.push(N.numClipIntersection),y.push(N.depthPacking)}function M(y,N){d.disableAll(),N.instancing&&d.enable(0),N.instancingColor&&d.enable(1),N.instancingMorph&&d.enable(2),N.matcap&&d.enable(3),N.envMap&&d.enable(4),N.normalMapObjectSpace&&d.enable(5),N.normalMapTangentSpace&&d.enable(6),N.clearcoat&&d.enable(7),N.iridescence&&d.enable(8),N.alphaTest&&d.enable(9),N.vertexColors&&d.enable(10),N.vertexAlphas&&d.enable(11),N.vertexUv1s&&d.enable(12),N.vertexUv2s&&d.enable(13),N.vertexUv3s&&d.enable(14),N.vertexTangents&&d.enable(15),N.anisotropy&&d.enable(16),N.alphaHash&&d.enable(17),N.batching&&d.enable(18),N.dispersion&&d.enable(19),N.retroreflection&&d.enable(24),N.diffuseRoughness&&d.enable(25),N.batchingColor&&d.enable(20),N.gradientMap&&d.enable(21),N.packedNormalMap&&d.enable(22),N.vertexNormals&&d.enable(23),y.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reversedDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),N.numLightProbeGrids>0&&d.enable(22),N.hasPositionAttribute&&d.enable(23),y.push(d.mask)}function D(y){const N=v[y.type];let nt;if(N){const k=ua[N];nt=TT.clone(k.uniforms)}else nt=y.uniforms;return nt}function z(y,N){let nt=x.get(N);return nt!==void 0?++nt.usedTimes:(nt=new ZR(o,N,y,u),p.push(nt),x.set(N,nt)),nt}function L(y){if(--y.usedTimes===0){const N=p.indexOf(y);p[N]=p[p.length-1],p.pop(),x.delete(y.cacheKey),y.destroy()}}function O(y){h.remove(y)}function P(){h.dispose()}return{getParameters:R,getProgramCacheKey:U,getUniforms:D,acquireProgram:z,releaseProgram:L,releaseShaderCache:O,programs:p,dispose:P}}function tC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function u(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function eC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function xx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Sx(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function d(v){let T=0;return v.isInstancedMesh&&(T+=2),v.isSkinnedMesh&&(T+=1),T}function h(v,T,R,U,S,M){let D=o[e];return D===void 0?(D={id:v.id,object:v,geometry:T,material:R,materialVariant:d(v),groupOrder:U,renderOrder:v.renderOrder,z:S,group:M},o[e]=D):(D.id=v.id,D.object=v,D.geometry=T,D.material=R,D.materialVariant=d(v),D.groupOrder=U,D.renderOrder=v.renderOrder,D.z=S,D.group=M),e++,D}function g(v,T,R,U,S,M,D){D.reversedDepth===!0&&(S=-S);const z=h(v,T,R,U,S,M);R.transmission>0?r.push(z):R.transparent===!0?u.push(z):i.push(z)}function p(v,T,R,U,S,M){const D=h(v,T,R,U,S,M);R.transmission>0?r.unshift(D):R.transparent===!0?u.unshift(D):i.unshift(D)}function x(v,T){i.length>1&&i.sort(v||eC),r.length>1&&r.sort(T||xx),u.length>1&&u.sort(T||xx)}function _(){for(let v=e,T=o.length;v<T;v++){const R=o[v];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:g,unshift:p,finish:_,sort:x}}function nC(){let o=new WeakMap;function e(r,u){const f=o.get(r);let d;return f===void 0?(d=new Sx,o.set(r,[d])):u>=f.length?(d=new Sx,f.push(d)):d=f[u],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function iC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new mt,color:new Ge};break;case"SpotLight":i={position:new mt,direction:new mt,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new mt,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":i={direction:new mt,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":i={color:new Ge,position:new mt,halfWidth:new mt,halfHeight:new mt};break}return o[e.id]=i,i}}}function aC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let rC=0;function sC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function oC(o){const e=new iC,i=aC(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new mt);const u=new mt,f=new dn,d=new dn;function h(p){let x=0,_=0,v=0;for(let et=0;et<9;et++)r.probe[et].set(0,0,0);let T=0,R=0,U=0,S=0,M=0,D=0,z=0,L=0,O=0,P=0,y=0,N=0,nt=0,k=0;p.sort(sC);for(let et=0,dt=p.length;et<dt;et++){const H=p[et],it=H.color,Y=H.intensity,X=H.distance;let ht=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===as?ht=H.shadow.map.texture:ht=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)x+=it.r*Y,_+=it.g*Y,v+=it.b*Y;else if(H.isLightProbe){for(let tt=0;tt<9;tt++)r.probe[tt].addScaledVector(H.sh.coefficients[tt],Y);k++}else if(H.isSunLight){const tt=e.get(H);if(tt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const gt=H.shadow,bt=i.get(H);bt.shadowIntensity=gt.intensity,bt.shadowBias=gt.bias,bt.shadowNormalBias=gt.normalBias,bt.shadowRadius=gt.radius,bt.shadowMapSize.copy(gt.mapSize).multiply(gt.getFrameExtents()),r.sunShadow[R]=bt,r.sunShadowMap[R]=ht;const Wt=gt.getViewportCount();for(let ne=0;ne<Wt;ne++)r.sunShadowMatrix[U+ne]=gt.getMatrix(ne),r.sunShadowCascade[U+ne]=gt._cascadeData[ne];U+=Wt,R++}r.sun[T]=tt,T++}else if(H.isDirectionalLight){const tt=e.get(H);if(tt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const gt=H.shadow,bt=i.get(H);bt.shadowIntensity=gt.intensity,bt.shadowBias=gt.bias,bt.shadowNormalBias=gt.normalBias,bt.shadowRadius=gt.radius,bt.shadowMapSize=gt.mapSize,r.directionalShadow[S]=bt,r.directionalShadowMap[S]=ht,r.directionalShadowMatrix[S]=H.shadow.matrix,O++}r.directional[S]=tt,S++}else if(H.isSpotLight){const tt=e.get(H);tt.position.setFromMatrixPosition(H.matrixWorld),tt.color.copy(it).multiplyScalar(Y),tt.distance=X,tt.coneCos=Math.cos(H.angle),tt.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),tt.decay=H.decay,r.spot[D]=tt;const gt=H.shadow;if(H.map&&(r.spotLightMap[N]=H.map,N++,gt.updateMatrices(H),H.castShadow&&nt++),r.spotLightMatrix[D]=gt.matrix,H.castShadow){const bt=i.get(H);bt.shadowIntensity=gt.intensity,bt.shadowBias=gt.bias,bt.shadowNormalBias=gt.normalBias,bt.shadowRadius=gt.radius,bt.shadowMapSize=gt.mapSize,r.spotShadow[D]=bt,r.spotShadowMap[D]=ht,y++}D++}else if(H.isRectAreaLight){const tt=e.get(H);tt.color.copy(it).multiplyScalar(Y),tt.halfWidth.set(H.width*.5,0,0),tt.halfHeight.set(0,H.height*.5,0),r.rectArea[z]=tt,z++}else if(H.isPointLight){const tt=e.get(H);if(tt.color.copy(H.color).multiplyScalar(H.intensity),tt.distance=H.distance,tt.decay=H.decay,H.castShadow){const gt=H.shadow,bt=i.get(H);bt.shadowIntensity=gt.intensity,bt.shadowBias=gt.bias,bt.shadowNormalBias=gt.normalBias,bt.shadowRadius=gt.radius,bt.shadowMapSize=gt.mapSize,bt.shadowCameraNear=gt.camera.near,bt.shadowCameraFar=gt.camera.far,r.pointShadow[M]=bt,r.pointShadowMap[M]=ht,r.pointShadowMatrix[M]=H.shadow.matrix,P++}r.point[M]=tt,M++}else if(H.isHemisphereLight){const tt=e.get(H);tt.skyColor.copy(H.color).multiplyScalar(Y),tt.groundColor.copy(H.groundColor).multiplyScalar(Y),r.hemi[L]=tt,L++}}z>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Yt.LTC_FLOAT_1,r.rectAreaLTC2=Yt.LTC_FLOAT_2):(r.rectAreaLTC1=Yt.LTC_HALF_1,r.rectAreaLTC2=Yt.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=_,r.ambient[2]=v;const K=r.hash;(K.sunLength!==T||K.directionalLength!==S||K.pointLength!==M||K.spotLength!==D||K.rectAreaLength!==z||K.hemiLength!==L||K.numSunShadows!==R||K.numDirectionalShadows!==O||K.numPointShadows!==P||K.numSpotShadows!==y||K.numSpotMaps!==N||K.numLightProbes!==k)&&(r.sun.length=T,r.directional.length=S,r.spot.length=D,r.rectArea.length=z,r.point.length=M,r.hemi.length=L,r.sunShadow.length=R,r.sunShadowMap.length=R,r.sunShadowMatrix.length=U,r.sunShadowCascade.length=U,r.directionalShadow.length=O,r.directionalShadowMap.length=O,r.directionalShadowMatrix.length=O,r.pointShadow.length=P,r.pointShadowMap.length=P,r.pointShadowMatrix.length=P,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+N-nt,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=nt,r.numLightProbes=k,K.sunLength=T,K.directionalLength=S,K.pointLength=M,K.spotLength=D,K.rectAreaLength=z,K.hemiLength=L,K.numSunShadows=R,K.numDirectionalShadows=O,K.numPointShadows=P,K.numSpotShadows=y,K.numSpotMaps=N,K.numLightProbes=k,r.version=rC++)}function g(p,x){let _=0,v=0,T=0,R=0,U=0,S=0;const M=x.matrixWorldInverse;for(let D=0,z=p.length;D<z;D++){const L=p[D];if(L.isSunLight){const O=r.sun[_];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(M),_++}else if(L.isDirectionalLight){const O=r.directional[v];O.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(u),O.direction.transformDirection(M),v++}else if(L.isSpotLight){const O=r.spot[R];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(M),O.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(u),O.direction.transformDirection(M),R++}else if(L.isRectAreaLight){const O=r.rectArea[U];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(M),d.identity(),f.copy(L.matrixWorld),f.premultiply(M),d.extractRotation(f),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),O.halfWidth.applyMatrix4(d),O.halfHeight.applyMatrix4(d),U++}else if(L.isPointLight){const O=r.point[T];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(M),T++}else if(L.isHemisphereLight){const O=r.hemi[S];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(M),S++}}}return{setup:h,setupView:g,state:r}}function yx(o){const e=new oC(o),i=[],r=[],u=[];function f(_){x.camera=_,i.length=0,r.length=0,u.length=0}function d(_){_.isLightProbeGrid?u.push(_):i.push(_)}function h(_){r.push(_)}function g(){e.setup(i),u.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function p(_){e.setupView(i,_)}const x={lightsArray:i,shadowsArray:r,lightProbeGridArray:u,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:x,setupLights:g,setupLightsView:p,pushLight:d,pushShadow:h}}function lC(o){let e=new WeakMap;function i(u,f=0){const d=e.get(u);let h;return d===void 0?(h=new yx(o),e.set(u,[h])):f>=d.length?(h=new yx(o),d.push(h)):h=d[f],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const uC=`void main() {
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
}`,fC=[new mt(1,0,0),new mt(-1,0,0),new mt(0,1,0),new mt(0,-1,0),new mt(0,0,1),new mt(0,0,-1)],dC=[new mt(0,-1,0),new mt(0,-1,0),new mt(0,0,1),new mt(0,0,-1),new mt(0,-1,0),new mt(0,-1,0)],Mx=new dn,El=new mt,jh=new mt;function hC(o,e,i){let r=new Hc;const u=new Pe,f=new Pe,d=new fn,h=new CT,g=new wT,p={},x=i.maxTextureSize,_={[is]:oi,[oi]:is,[Ia]:Ia},v=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:uC,fragmentShader:cC}),T=v.clone();T.defines.HORIZONTAL_PASS=1;const R=new ls;R.setAttribute("position",new ns(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const U=new Cr(R,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let M=this.type;this.render=function(P,y,N){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||P.length===0)return;this.type===pE&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rc);const nt=o.getRenderTarget(),k=o.getActiveCubeFace(),K=o.getActiveMipmapLevel(),et=o.state;et.setBlending(po),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const dt=M!==this.type;dt&&y.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(it=>it.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,it=P.length;H<it;H++){const Y=P[H],X=Y.shadow;if(X===void 0){de("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;u.copy(X.mapSize);const ht=X.getFrameExtents();u.multiply(ht),f.copy(X.mapSize),(u.x>x||u.y>x)&&(u.x>x&&(f.x=Math.floor(x/ht.x),u.x=f.x*ht.x,X.mapSize.x=f.x),u.y>x&&(f.y=Math.floor(x/ht.y),u.y=f.y*ht.y,X.mapSize.y=f.y));const tt=o.state.buffers.depth.getReversed();if(X.camera._reversedDepth=tt,X.map===null||dt===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Tl){if(Y.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ha(u.x,u.y,{format:as,type:ma,minFilter:ri,magFilter:ri,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new vo(u.x,u.y,fa),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=Rr,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Hn,X.map.depthTexture.magFilter=Hn}else Y.isPointLight?(X.map=new sm(u.x),X.map.depthTexture=new eS(u.x,pa)):(X.map=new ha(u.x,u.y),X.map.depthTexture=new vo(u.x,u.y,pa)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=Rr,this.type===Rc?(X.map.depthTexture.compareFunction=tt?Wx:Xx,X.map.depthTexture.minFilter=ri,X.map.depthTexture.magFilter=ri):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Hn,X.map.depthTexture.magFilter=Hn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==u.x||X.map.height!==u.y)&&X.map.setSize(u.x,u.y);const gt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,N);const bt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:N.layers;for(let Wt=0;Wt<gt;Wt++){const ne=X.getCamera(Wt);if(Y.isPointLight){const w=X.camera,$=X.matrix,Mt=Y.distance||w.far;Mt!==w.far&&(w.far=Mt,w.updateProjectionMatrix()),El.setFromMatrixPosition(Y.matrixWorld),w.position.copy(El),jh.copy(w.position),jh.add(fC[Wt]),w.up.copy(dC[Wt]),w.lookAt(jh),w.updateMatrixWorld(),$.makeTranslation(-El.x,-El.y,-El.z),Mx.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Mx,w.coordinateSystem,w.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)o.setRenderTarget(X.map,Wt),o.clear();else{Wt===0&&(o.setRenderTarget(X.map),o.clear());const w=X.getViewport(Wt);d.set(f.x*w.x,f.y*w.y,f.x*w.z,f.y*w.w),et.viewport(d)}r=X.getFrustum(Wt),L(y,N,ne,Y,bt,this.type)}X.isPointLightShadow!==!0&&this.type===Tl&&D(X,N),X.needsUpdate=!1}M=this.type,S.needsUpdate=!1,o.setRenderTarget(nt,k,K)};function D(P,y){const N=e.update(U);v.defines.VSM_SAMPLES!==P.blurSamples&&(v.defines.VSM_SAMPLES=P.blurSamples,T.defines.VSM_SAMPLES=P.blurSamples,v.needsUpdate=!0,T.needsUpdate=!0),P.mapPass===null?P.mapPass=new ha(u.x,u.y,{format:as,type:ma}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),v.uniforms.shadow_pass.value=P.map.depthTexture,v.uniforms.resolution.value.set(P.map.width,P.map.height),v.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(y,null,N,v,U,null),T.uniforms.shadow_pass.value=P.mapPass.texture,T.uniforms.resolution.value.set(P.map.width,P.map.height),T.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(y,null,N,T,U,null)}function z(P,y,N,nt){let k=null;const K=N.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(K!==void 0)k=K;else if(k=N.isPointLight===!0?g:h,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const et=k.uuid,dt=y.uuid;let H=p[et];H===void 0&&(H={},p[et]=H);let it=H[dt];it===void 0&&(it=k.clone(),H[dt]=it,y.addEventListener("dispose",O)),k=it}if(k.visible=y.visible,k.wireframe=y.wireframe,nt===Tl?k.side=y.shadowSide!==null?y.shadowSide:y.side:k.side=y.shadowSide!==null?y.shadowSide:_[y.side],k.alphaMap=y.alphaMap,k.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,k.map=y.map,k.clipShadows=y.clipShadows,k.clippingPlanes=y.clippingPlanes,k.clipIntersection=y.clipIntersection,k.displacementMap=y.displacementMap,k.displacementScale=y.displacementScale,k.displacementBias=y.displacementBias,k.wireframeLinewidth=y.wireframeLinewidth,k.linewidth=y.linewidth,N.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const et=o.properties.get(k);et.light=N}return k}function L(P,y,N,nt,k,K){if(P.visible===!1)return;if(P.layers.test(k)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&K===Tl)&&(!P.frustumCulled||P.intersectsFrustum(r))){P.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,P.matrixWorld);const H=e.update(P),it=P.material;if(Array.isArray(it)){const Y=H.groups;for(let X=0,ht=Y.length;X<ht;X++){const tt=Y[X],gt=it[tt.materialIndex];if(gt&&gt.visible){const bt=z(P,gt,nt,K);P.onBeforeShadow(o,P,y,N,H,bt,tt),o.renderBufferDirect(N,null,H,bt,P,tt),P.onAfterShadow(o,P,y,N,H,bt,tt)}}}else if(it.visible){const Y=z(P,it,nt,K);P.onBeforeShadow(o,P,y,N,H,Y,null),o.renderBufferDirect(N,null,H,Y,P,null),P.onAfterShadow(o,P,y,N,H,Y,null)}}const dt=P.children;for(let H=0,it=dt.length;H<it;H++)L(dt[H],y,N,nt,k,K)}function O(P){P.target.removeEventListener("dispose",O);for(const N in p){const nt=p[N],k=P.target.uuid;k in nt&&(nt[k].dispose(),delete nt[k])}}}function pC(o,e){function i(){let F=!1;const yt=new fn;let St=null;const zt=new fn(0,0,0,0);return{setMask:function(Ot){St!==Ot&&!F&&(o.colorMask(Ot,Ot,Ot,Ot),St=Ot)},setLocked:function(Ot){F=Ot},setClear:function(Ot,Bt,te,ae,Lt){Lt===!0&&(Ot*=ae,Bt*=ae,te*=ae),yt.set(Ot,Bt,te,ae),zt.equals(yt)===!1&&(o.clearColor(Ot,Bt,te,ae),zt.copy(yt))},reset:function(){F=!1,St=null,zt.set(-1,0,0,0)}}}function r(){let F=!1,yt=!1,St=null,zt=null,Ot=null;return{setReversed:function(Bt){if(yt!==Bt){const te=e.get("EXT_clip_control");Bt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),yt=Bt;const ae=Ot;Ot=null,this.setClear(ae)}},getReversed:function(){return yt},setTest:function(Bt){Bt?Ct(o.DEPTH_TEST):kt(o.DEPTH_TEST)},setMask:function(Bt){St!==Bt&&!F&&(o.depthMask(Bt),St=Bt)},setFunc:function(Bt){if(yt&&(Bt=ZE[Bt]),zt!==Bt){switch(Bt){case ep:o.depthFunc(o.NEVER);break;case np:o.depthFunc(o.ALWAYS);break;case ip:o.depthFunc(o.LESS);break;case Cl:o.depthFunc(o.LEQUAL);break;case ap:o.depthFunc(o.EQUAL);break;case rp:o.depthFunc(o.GEQUAL);break;case sp:o.depthFunc(o.GREATER);break;case op:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}zt=Bt}},setLocked:function(Bt){F=Bt},setClear:function(Bt){Ot!==Bt&&(Ot=Bt,yt&&(Bt=1-Bt),o.clearDepth(Bt))},reset:function(){F=!1,St=null,zt=null,Ot=null,yt=!1}}}function u(){let F=!1,yt=null,St=null,zt=null,Ot=null,Bt=null,te=null,ae=null,Lt=null;return{setTest:function(Kt){F||(Kt?Ct(o.STENCIL_TEST):kt(o.STENCIL_TEST))},setMask:function(Kt){yt!==Kt&&!F&&(o.stencilMask(Kt),yt=Kt)},setFunc:function(Kt,pe,qt){(St!==Kt||zt!==pe||Ot!==qt)&&(o.stencilFunc(Kt,pe,qt),St=Kt,zt=pe,Ot=qt)},setOp:function(Kt,pe,qt){(Bt!==Kt||te!==pe||ae!==qt)&&(o.stencilOp(Kt,pe,qt),Bt=Kt,te=pe,ae=qt)},setLocked:function(Kt){F=Kt},setClear:function(Kt){Lt!==Kt&&(o.clearStencil(Kt),Lt=Kt)},reset:function(){F=!1,yt=null,St=null,zt=null,Ot=null,Bt=null,te=null,ae=null,Lt=null}}}const f=new i,d=new r,h=new u;let g={};const p=new WeakMap;let x={},_={},v={},T=new WeakMap,R=[],U=null,S=!1,M=null,D=null,z=null,L=null,O=null,P=null,y=null,N=new Ge(0,0,0),nt=0,k=!1,K=null,et=null,dt=null,H=null,it=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ht=0;const tt=o.getParameter(o.VERSION);tt.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(tt)[1]),X=ht>=1):tt.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),X=ht>=2);let gt=null,bt={};const Wt=o.getParameter(o.SCISSOR_BOX),ne=o.getParameter(o.VIEWPORT),w=new fn().fromArray(Wt),$=new fn().fromArray(ne);function Mt(F,yt,St,zt){const Ot=new Uint8Array(4),Bt=o.createTexture();o.bindTexture(F,Bt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let te=0;te<St;te++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(yt,0,o.RGBA,1,1,zt,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(yt+te,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return Bt}const Rt={};Rt[o.TEXTURE_2D]=Mt(o.TEXTURE_2D,o.TEXTURE_2D,1),Rt[o.TEXTURE_CUBE_MAP]=Mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[o.TEXTURE_2D_ARRAY]=Mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Rt[o.TEXTURE_3D]=Mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Ct(o.DEPTH_TEST),d.setFunc(Cl),be(!1),se(Rv),Ct(o.CULL_FACE),Ye(po);function Ct(F){x[F]!==!0&&(o.enable(F),x[F]=!0)}function kt(F){x[F]!==!1&&(o.disable(F),x[F]=!1)}function Dt(F,yt){return v[F]!==yt?(o.bindFramebuffer(F,yt),v[F]=yt,F===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=yt),F===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=yt),!0):!1}function _t(F,yt){let St=R,zt=!1;if(F){St=T.get(yt),St===void 0&&(St=[],T.set(yt,St));const Ot=F.textures;if(St.length!==Ot.length||St[0]!==o.COLOR_ATTACHMENT0){for(let Bt=0,te=Ot.length;Bt<te;Bt++)St[Bt]=o.COLOR_ATTACHMENT0+Bt;St.length=Ot.length,zt=!0}}else St[0]!==o.BACK&&(St[0]=o.BACK,zt=!0);zt&&o.drawBuffers(St)}function Nt(F){return U!==F?(o.useProgram(F),U=F,!0):!1}const ee={[ho]:o.FUNC_ADD,[gE]:o.FUNC_SUBTRACT,[_E]:o.FUNC_REVERSE_SUBTRACT};ee[vE]=o.MIN,ee[xE]=o.MAX;const oe={[SE]:o.ZERO,[yE]:o.ONE,[ME]:o.SRC_COLOR,[Ax]:o.SRC_ALPHA,[CE]:o.SRC_ALPHA_SATURATE,[AE]:o.DST_COLOR,[TE]:o.DST_ALPHA,[EE]:o.ONE_MINUS_SRC_COLOR,[Rx]:o.ONE_MINUS_SRC_ALPHA,[RE]:o.ONE_MINUS_DST_COLOR,[bE]:o.ONE_MINUS_DST_ALPHA,[wE]:o.CONSTANT_COLOR,[NE]:o.ONE_MINUS_CONSTANT_COLOR,[DE]:o.CONSTANT_ALPHA,[UE]:o.ONE_MINUS_CONSTANT_ALPHA};function Ye(F,yt,St,zt,Ot,Bt,te,ae,Lt,Kt){if(F===po){S===!0&&(kt(o.BLEND),S=!1);return}if(S===!1&&(Ct(o.BLEND),S=!0),F!==mE){if(F!==M||Kt!==k){if((D!==ho||O!==ho)&&(o.blendEquation(o.FUNC_ADD),D=ho,O=ho),Kt)switch(F){case Rl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cv:o.blendFunc(o.ONE,o.ONE);break;case wv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Nv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Oe("WebGLState: Invalid blending: ",F);break}else switch(F){case Rl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case wv:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nv:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",F);break}z=null,L=null,P=null,y=null,N.set(0,0,0),nt=0,M=F,k=Kt}return}Ot=Ot||yt,Bt=Bt||St,te=te||zt,(yt!==D||Ot!==O)&&(o.blendEquationSeparate(ee[yt],ee[Ot]),D=yt,O=Ot),(St!==z||zt!==L||Bt!==P||te!==y)&&(o.blendFuncSeparate(oe[St],oe[zt],oe[Bt],oe[te]),z=St,L=zt,P=Bt,y=te),(ae.equals(N)===!1||Lt!==nt)&&(o.blendColor(ae.r,ae.g,ae.b,Lt),N.copy(ae),nt=Lt),M=F,k=!1}function Me(F,yt){F.side===Ia?kt(o.CULL_FACE):Ct(o.CULL_FACE);let St=F.side===oi;yt&&(St=!St),be(St),F.blending===Rl&&F.transparent===!1?Ye(po):Ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),f.setMask(F.colorWrite);const zt=F.stencilWrite;h.setTest(zt),zt&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ke(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ct(o.SAMPLE_ALPHA_TO_COVERAGE):kt(o.SAMPLE_ALPHA_TO_COVERAGE)}function be(F){K!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),K=F)}function se(F){F!==dE?(Ct(o.CULL_FACE),F!==et&&(F===Rv?o.cullFace(o.BACK):F===hE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):kt(o.CULL_FACE),et=F}function tn(F){F!==dt&&(X&&o.lineWidth(F),dt=F)}function Ke(F,yt,St){F?(Ct(o.POLYGON_OFFSET_FILL),(H!==yt||it!==St)&&(H=yt,it=St,d.getReversed()&&(yt=-yt,St=-St),o.polygonOffset(yt,St))):kt(o.POLYGON_OFFSET_FILL)}function en(F){F?Ct(o.SCISSOR_TEST):kt(o.SCISSOR_TEST)}function pn(F){F===void 0&&(F=o.TEXTURE0+Y-1),gt!==F&&(o.activeTexture(F),gt=F)}function mn(F,yt,St){St===void 0&&(gt===null?St=o.TEXTURE0+Y-1:St=gt);let zt=bt[St];zt===void 0&&(zt={type:void 0,texture:void 0},bt[St]=zt),(zt.type!==F||zt.texture!==yt)&&(gt!==St&&(o.activeTexture(St),gt=St),o.bindTexture(F,yt||Rt[F]),zt.type=F,zt.texture=yt)}function Z(){const F=bt[gt];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function yn(){try{o.compressedTexImage2D(...arguments)}catch(F){Oe("WebGLState:",F)}}function Le(){try{o.compressedTexImage3D(...arguments)}catch(F){Oe("WebGLState:",F)}}function Ie(){try{o.texSubImage2D(...arguments)}catch(F){Oe("WebGLState:",F)}}function Ht(){try{o.texSubImage3D(...arguments)}catch(F){Oe("WebGLState:",F)}}function xt(){try{o.compressedTexSubImage2D(...arguments)}catch(F){Oe("WebGLState:",F)}}function at(){try{o.compressedTexSubImage3D(...arguments)}catch(F){Oe("WebGLState:",F)}}function At(){try{o.texStorage2D(...arguments)}catch(F){Oe("WebGLState:",F)}}function C(){try{o.texStorage3D(...arguments)}catch(F){Oe("WebGLState:",F)}}function E(){try{o.texImage2D(...arguments)}catch(F){Oe("WebGLState:",F)}}function B(){try{o.texImage3D(...arguments)}catch(F){Oe("WebGLState:",F)}}function ft(F){return _[F]!==void 0?_[F]:o.getParameter(F)}function q(F,yt){_[F]!==yt&&(o.pixelStorei(F,yt),_[F]=yt)}function wt(F){w.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),w.copy(F))}function Ut(F){$.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function ut(F,yt){let St=p.get(yt);St===void 0&&(St=new WeakMap,p.set(yt,St));let zt=St.get(F);zt===void 0&&(zt=o.getUniformBlockIndex(yt,F.name),o.uniformBlockBinding(yt,zt,zt),St.set(F,zt))}function vt(F,yt,St){const Ot=p.get(yt).get(F);g[Ot]!==St&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ot,St),g[Ot]=St)}function Pt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),x={},_={},gt=null,bt={},v={},g={},T=new WeakMap,R=[],U=null,S=!1,M=null,D=null,z=null,L=null,O=null,P=null,y=null,N=new Ge(0,0,0),nt=0,k=!1,K=null,et=null,dt=null,H=null,it=null,w.set(0,0,o.canvas.width,o.canvas.height),$.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:Ct,disable:kt,bindFramebuffer:Dt,drawBuffers:_t,useProgram:Nt,setBlending:Ye,setMaterial:Me,setFlipSided:be,setCullFace:se,setLineWidth:tn,setPolygonOffset:Ke,setScissorTest:en,activeTexture:pn,bindTexture:mn,unbindTexture:Z,compressedTexImage2D:yn,compressedTexImage3D:Le,texImage2D:E,texImage3D:B,pixelStorei:q,getParameter:ft,updateUBOMapping:ut,uniformBlockBinding:vt,texStorage2D:At,texStorage3D:C,texSubImage2D:Ie,texSubImage3D:Ht,compressedTexSubImage2D:xt,compressedTexSubImage3D:at,scissor:wt,viewport:Ut,reset:Pt}}function mC(o,e,i,r,u,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Pe,x=new WeakMap,_=new Set;let v;const T=new WeakMap,R=new Set,U=new FinalizationRegistry(C=>R.delete(C));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(C,E){return S?new OffscreenCanvas(C,E):Bc("canvas")}function D(C,E,B){let ft=1;const q=At(C);if((q.width>B||q.height>B)&&(ft=B/Math.max(q.width,q.height)),ft<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const wt=Math.floor(ft*q.width),Ut=Math.floor(ft*q.height);v===void 0&&(v=M(wt,Ut));const ut=E?M(wt,Ut):v;return ut.width=wt,ut.height=Ut,ut.getContext("2d").drawImage(C,0,0,wt,Ut),de("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+wt+"x"+Ut+")."),ut}else return"data"in C&&de("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),C;return C}function z(C){return C.generateMipmaps}function L(C){o.generateMipmap(C)}function O(C){return C.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?o.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(C,E,B,ft,q,wt=!1){if(C!==null){if(o[C]!==void 0)return o[C];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ut;ft&&(Ut=e.get("EXT_texture_norm16"),Ut||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=E;if(E===o.RED&&(B===o.FLOAT&&(ut=o.R32F),B===o.HALF_FLOAT&&(ut=o.R16F),B===o.UNSIGNED_BYTE&&(ut=o.R8),B===o.UNSIGNED_SHORT&&Ut&&(ut=Ut.R16_EXT),B===o.SHORT&&Ut&&(ut=Ut.R16_SNORM_EXT)),E===o.RED_INTEGER&&(B===o.UNSIGNED_BYTE&&(ut=o.R8UI),B===o.UNSIGNED_SHORT&&(ut=o.R16UI),B===o.UNSIGNED_INT&&(ut=o.R32UI),B===o.BYTE&&(ut=o.R8I),B===o.SHORT&&(ut=o.R16I),B===o.INT&&(ut=o.R32I)),E===o.RG&&(B===o.FLOAT&&(ut=o.RG32F),B===o.HALF_FLOAT&&(ut=o.RG16F),B===o.UNSIGNED_BYTE&&(ut=o.RG8),B===o.UNSIGNED_SHORT&&Ut&&(ut=Ut.RG16_EXT),B===o.SHORT&&Ut&&(ut=Ut.RG16_SNORM_EXT)),E===o.RG_INTEGER&&(B===o.UNSIGNED_BYTE&&(ut=o.RG8UI),B===o.UNSIGNED_SHORT&&(ut=o.RG16UI),B===o.UNSIGNED_INT&&(ut=o.RG32UI),B===o.BYTE&&(ut=o.RG8I),B===o.SHORT&&(ut=o.RG16I),B===o.INT&&(ut=o.RG32I)),E===o.RGB_INTEGER&&(B===o.UNSIGNED_BYTE&&(ut=o.RGB8UI),B===o.UNSIGNED_SHORT&&(ut=o.RGB16UI),B===o.UNSIGNED_INT&&(ut=o.RGB32UI),B===o.BYTE&&(ut=o.RGB8I),B===o.SHORT&&(ut=o.RGB16I),B===o.INT&&(ut=o.RGB32I)),E===o.RGBA_INTEGER&&(B===o.UNSIGNED_BYTE&&(ut=o.RGBA8UI),B===o.UNSIGNED_SHORT&&(ut=o.RGBA16UI),B===o.UNSIGNED_INT&&(ut=o.RGBA32UI),B===o.BYTE&&(ut=o.RGBA8I),B===o.SHORT&&(ut=o.RGBA16I),B===o.INT&&(ut=o.RGBA32I)),E===o.RGB&&(B===o.UNSIGNED_SHORT&&Ut&&(ut=Ut.RGB16_EXT),B===o.SHORT&&Ut&&(ut=Ut.RGB16_SNORM_EXT),B===o.UNSIGNED_INT_5_9_9_9_REV&&(ut=o.RGB9_E5),B===o.UNSIGNED_INT_10F_11F_11F_REV&&(ut=o.R11F_G11F_B10F)),E===o.RGBA){const vt=wt?Fc:we.getTransfer(q);B===o.FLOAT&&(ut=o.RGBA32F),B===o.HALF_FLOAT&&(ut=o.RGBA16F),B===o.UNSIGNED_BYTE&&(ut=vt===qe?o.SRGB8_ALPHA8:o.RGBA8),B===o.UNSIGNED_SHORT&&Ut&&(ut=Ut.RGBA16_EXT),B===o.SHORT&&Ut&&(ut=Ut.RGBA16_SNORM_EXT),B===o.UNSIGNED_SHORT_4_4_4_4&&(ut=o.RGBA4),B===o.UNSIGNED_SHORT_5_5_5_1&&(ut=o.RGB5_A1)}return(ut===o.R16F||ut===o.R32F||ut===o.RG16F||ut===o.RG32F||ut===o.RGBA16F||ut===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ut}function y(C,E){let B;return C?E===null||E===pa||E===_o?B=o.DEPTH24_STENCIL8:E===fa?B=o.DEPTH32F_STENCIL8:E===Nl&&(B=o.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pa||E===_o?B=o.DEPTH_COMPONENT24:E===fa?B=o.DEPTH_COMPONENT32F:E===Nl&&(B=o.DEPTH_COMPONENT16),B}function N(C,E){return z(C)===!0||C.isFramebufferTexture&&C.minFilter!==Hn&&C.minFilter!==ri?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function nt(C){const E=new WeakRef(C);r.get(C).__ref=E,R.add(E),U.register(C,E,E)}function k(C){const E=r.get(C).__ref;E!==void 0&&(R.delete(E),U.unregister(E))}function K(C){dt(C.target)}function et(C){H(C.target)}function dt(C){C.removeEventListener("dispose",K),k(C),Y(C),C.isVideoTexture&&x.delete(C),C.isHTMLTexture&&_.delete(C)}function H(C){C.removeEventListener("dispose",et),k(C),ht(C)}function it(){for(const C of R){const E=C.deref();E!==void 0&&(E.isRenderTarget===!0?H(E):dt(E))}R.clear(),_.clear()}function Y(C){const E=r.get(C);if(E.__webglInit===void 0)return;const B=C.source,ft=T.get(B);if(ft){const q=ft[E.__cacheKey];q.usedTimes--,q.usedTimes===0&&X(C),Object.keys(ft).length===0&&T.delete(B)}r.remove(C)}function X(C){const E=r.get(C);o.deleteTexture(E.__webglTexture);const B=C.source,ft=T.get(B);delete ft[E.__cacheKey],d.memory.textures--}function ht(C){const E=r.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();const B=C.depthTexture;if(B&&B.renderTarget===C&&dt(B),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let wt=0;wt<E.__webglFramebuffer[q].length;wt++)o.deleteFramebuffer(E.__webglFramebuffer[q][wt]);else o.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)o.deleteFramebuffer(E.__webglFramebuffer[q]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ft=C.textures;for(let q=0,wt=ft.length;q<wt;q++){const Ut=r.get(ft[q]);Ut.__webglTexture&&(o.deleteTexture(Ut.__webglTexture),d.memory.textures--),r.remove(ft[q])}r.remove(C)}let tt=0;function gt(){tt=0}function bt(){return tt}function Wt(C){tt=C}function ne(){const C=tt;return C>=u.maxTextures&&de("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+u.maxTextures),tt+=1,C}function w(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function $(C,E){const B=r.get(C);if(C.isVideoTexture&&xt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){const ft=C.image;if(ft===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(B,C,E);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,B.__webglTexture,o.TEXTURE0+E)}function Mt(C,E){const B=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Me(B,C,E);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,B.__webglTexture,o.TEXTURE0+E)}function Rt(C,E){const B=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Me(B,C,E);return}i.bindTexture(o.TEXTURE_3D,B.__webglTexture,o.TEXTURE0+E)}function Ct(C,E){const B=r.get(C);if(C.version>0&&B.__version!==C.version){be(B,C,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,B.__webglTexture,o.TEXTURE0+E)}const kt={[lp]:o.REPEAT,[Fa]:o.CLAMP_TO_EDGE,[up]:o.MIRRORED_REPEAT},Dt={[Hn]:o.NEAREST,[PE]:o.NEAREST_MIPMAP_NEAREST,[nc]:o.NEAREST_MIPMAP_LINEAR,[ri]:o.LINEAR,[Ah]:o.LINEAR_MIPMAP_NEAREST,[br]:o.LINEAR_MIPMAP_LINEAR},_t={[BE]:o.NEVER,[qx]:o.ALWAYS,[HE]:o.LESS,[Xx]:o.LEQUAL,[GE]:o.EQUAL,[Wx]:o.GEQUAL,[VE]:o.GREATER,[kE]:o.NOTEQUAL};function Nt(C,E){if(E.type===fa&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===ri||E.magFilter===Ah||E.magFilter===nc||E.magFilter===br||E.minFilter===ri||E.minFilter===Ah||E.minFilter===nc||E.minFilter===br)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(C,o.TEXTURE_WRAP_S,kt[E.wrapS]),o.texParameteri(C,o.TEXTURE_WRAP_T,kt[E.wrapT]),(C===o.TEXTURE_3D||C===o.TEXTURE_2D_ARRAY)&&o.texParameteri(C,o.TEXTURE_WRAP_R,kt[E.wrapR]),o.texParameteri(C,o.TEXTURE_MAG_FILTER,Dt[E.magFilter]),o.texParameteri(C,o.TEXTURE_MIN_FILTER,Dt[E.minFilter]),E.compareFunction&&(o.texParameteri(C,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(C,o.TEXTURE_COMPARE_FUNC,_t[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Hn||E.minFilter!==nc&&E.minFilter!==br||E.type===fa&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");o.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,u.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function ee(C,E){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",K),nt(E));const ft=E.source;let q=T.get(ft);q===void 0&&(q={},T.set(ft,q));const wt=w(E);if(wt!==C.__cacheKey){q[wt]===void 0&&(q[wt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,B=!0),q[wt].usedTimes++;const Ut=q[C.__cacheKey];Ut!==void 0&&(q[C.__cacheKey].usedTimes--,Ut.usedTimes===0&&X(E)),C.__cacheKey=wt,C.__webglTexture=q[wt].texture}return B}function oe(C,E,B){return Math.floor(Math.floor(C/B)/E)}function Ye(C,E,B,ft){const wt=C.updateRanges;if(wt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,B,ft,E.data);else{wt.sort((F,yt)=>F.start-yt.start);let Ut=0;for(let F=1;F<wt.length;F++){const yt=wt[Ut],St=wt[F],zt=yt.start+yt.count,Ot=oe(St.start,E.width,4),Bt=oe(yt.start,E.width,4);St.start<=zt+1&&Ot===Bt&&oe(St.start+St.count-1,E.width,4)===Ot?yt.count=Math.max(yt.count,St.start+St.count-yt.start):(++Ut,wt[Ut]=St)}wt.length=Ut+1;const ut=i.getParameter(o.UNPACK_ROW_LENGTH),vt=i.getParameter(o.UNPACK_SKIP_PIXELS),Pt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let F=0,yt=wt.length;F<yt;F++){const St=wt[F],zt=Math.floor(St.start/4),Ot=Math.ceil(St.count/4),Bt=zt%E.width,te=Math.floor(zt/E.width),ae=Ot,Lt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(o.UNPACK_SKIP_ROWS,te),i.texSubImage2D(o.TEXTURE_2D,0,Bt,te,ae,Lt,B,ft,E.data)}C.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ut),i.pixelStorei(o.UNPACK_SKIP_PIXELS,vt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Pt)}}function Me(C,E,B){let ft=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ft=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ft=o.TEXTURE_3D);const q=ee(C,E),wt=E.source;i.bindTexture(ft,C.__webglTexture,o.TEXTURE0+B);const Ut=r.get(wt);if(wt.version!==Ut.__version||q===!0){if(i.activeTexture(o.TEXTURE0+B),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const Lt=we.getPrimaries(we.workingColorSpace),Kt=E.colorSpace===Tr?null:we.getPrimaries(E.colorSpace),pe=E.colorSpace===Tr||Lt===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}i.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment);let vt=D(E.image,!1,u.maxTextureSize);vt=at(E,vt);const Pt=f.convert(E.format,E.colorSpace),F=f.convert(E.type);let yt=P(E.internalFormat,Pt,F,E.normalized,E.colorSpace,E.isVideoTexture);Nt(ft,E);let St;const zt=E.mipmaps,Ot=E.isVideoTexture!==!0,Bt=Ut.__version===void 0||q===!0,te=wt.dataReady,ae=N(E,vt);if(E.isDepthTexture)yt=y(E.format===Ar,E.type),Bt&&(Ot?i.texStorage2D(o.TEXTURE_2D,1,yt,vt.width,vt.height):i.texImage2D(o.TEXTURE_2D,0,yt,vt.width,vt.height,0,Pt,F,null));else if(E.isDataTexture)if(zt.length>0){Ot&&Bt&&i.texStorage2D(o.TEXTURE_2D,ae,yt,zt[0].width,zt[0].height);for(let Lt=0,Kt=zt.length;Lt<Kt;Lt++)St=zt[Lt],Ot?te&&i.texSubImage2D(o.TEXTURE_2D,Lt,0,0,St.width,St.height,Pt,F,St.data):i.texImage2D(o.TEXTURE_2D,Lt,yt,St.width,St.height,0,Pt,F,St.data);E.generateMipmaps=!1}else Ot?(Bt&&i.texStorage2D(o.TEXTURE_2D,ae,yt,vt.width,vt.height),te&&Ye(E,vt,Pt,F)):i.texImage2D(o.TEXTURE_2D,0,yt,vt.width,vt.height,0,Pt,F,vt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ot&&Bt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ae,yt,zt[0].width,zt[0].height,vt.depth);for(let Lt=0,Kt=zt.length;Lt<Kt;Lt++)if(St=zt[Lt],E.format!==da)if(Pt!==null)if(Ot){if(te)if(E.layerUpdates.size>0){const pe=ex(St.width,St.height,E.format,E.type);for(const qt of E.layerUpdates){const Fe=St.data.subarray(qt*pe/St.data.BYTES_PER_ELEMENT,(qt+1)*pe/St.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Lt,0,0,qt,St.width,St.height,1,Pt,Fe)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Lt,0,0,0,St.width,St.height,vt.depth,Pt,St.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Lt,yt,St.width,St.height,vt.depth,0,St.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?te&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Lt,0,0,0,St.width,St.height,vt.depth,Pt,F,St.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Lt,yt,St.width,St.height,vt.depth,0,Pt,F,St.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ot&&Bt&&i.texStorage2D(o.TEXTURE_2D,ae,yt,zt[0].width,zt[0].height);for(let Lt=0,Kt=zt.length;Lt<Kt;Lt++)St=zt[Lt],E.format!==da?Pt!==null?Ot?te&&i.compressedTexSubImage2D(o.TEXTURE_2D,Lt,0,0,St.width,St.height,Pt,St.data):i.compressedTexImage2D(o.TEXTURE_2D,Lt,yt,St.width,St.height,0,St.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?te&&i.texSubImage2D(o.TEXTURE_2D,Lt,0,0,St.width,St.height,Pt,F,St.data):i.texImage2D(o.TEXTURE_2D,Lt,yt,St.width,St.height,0,Pt,F,St.data)}else if(E.isDataArrayTexture)if(Ot){if(Bt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ae,yt,vt.width,vt.height,vt.depth),te)if(E.layerUpdates.size>0){const Lt=ex(vt.width,vt.height,E.format,E.type);for(const Kt of E.layerUpdates){const pe=vt.data.subarray(Kt*Lt/vt.data.BYTES_PER_ELEMENT,(Kt+1)*Lt/vt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Kt,vt.width,vt.height,1,Pt,F,pe)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Pt,F,vt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,yt,vt.width,vt.height,vt.depth,0,Pt,F,vt.data);else if(E.isData3DTexture)Ot?(Bt&&i.texStorage3D(o.TEXTURE_3D,ae,yt,vt.width,vt.height,vt.depth),te&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Pt,F,vt.data)):i.texImage3D(o.TEXTURE_3D,0,yt,vt.width,vt.height,vt.depth,0,Pt,F,vt.data);else if(E.isFramebufferTexture){if(Bt)if(Ot)i.texStorage2D(o.TEXTURE_2D,ae,yt,vt.width,vt.height);else{let Lt=vt.width,Kt=vt.height;for(let pe=0;pe<ae;pe++)i.texImage2D(o.TEXTURE_2D,pe,yt,Lt,Kt,0,Pt,F,null),Lt>>=1,Kt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in o){const Lt=o.canvas;if(Lt.hasAttribute("layoutsubtree")||Lt.setAttribute("layoutsubtree","true"),vt.parentNode!==Lt){Lt.appendChild(vt),_.add(E),Lt.onpaint=Kt=>{const pe=Kt.changedElements;for(const qt of _)pe.includes(qt.image)&&(qt.needsUpdate=!0)},Lt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,vt);else{const pe=o.RGBA,qt=o.RGBA,Fe=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,pe,qt,Fe,vt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Ot&&Bt){const Lt=At(zt[0]);i.texStorage2D(o.TEXTURE_2D,ae,yt,Lt.width,Lt.height)}for(let Lt=0,Kt=zt.length;Lt<Kt;Lt++)St=zt[Lt],Ot?te&&i.texSubImage2D(o.TEXTURE_2D,Lt,0,0,Pt,F,St):i.texImage2D(o.TEXTURE_2D,Lt,yt,Pt,F,St);E.generateMipmaps=!1}else if(Ot){if(Bt){const Lt=At(vt);i.texStorage2D(o.TEXTURE_2D,ae,yt,Lt.width,Lt.height)}te&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,F,vt)}else i.texImage2D(o.TEXTURE_2D,0,yt,Pt,F,vt);z(E)&&E.mipmapsAutoUpdate===!0&&L(ft),Ut.__version=wt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function be(C,E,B){if(E.image.length!==6)return;const ft=ee(C,E),q=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,C.__webglTexture,o.TEXTURE0+B);const wt=r.get(q);if(q.version!==wt.__version||ft===!0){i.activeTexture(o.TEXTURE0+B);const Ut=we.getPrimaries(we.workingColorSpace),ut=E.colorSpace===Tr?null:we.getPrimaries(E.colorSpace),vt=E.colorSpace===Tr||Ut===ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let qt=0;qt<6;qt++)!Pt&&!F?yt[qt]=D(E.image[qt],!0,u.maxCubemapSize):yt[qt]=F?E.image[qt].image:E.image[qt],yt[qt]=at(E,yt[qt]);const St=yt[0],zt=f.convert(E.format,E.colorSpace),Ot=f.convert(E.type);let Bt=P(E.internalFormat,zt,Ot,E.normalized,E.colorSpace);const te=E.isVideoTexture!==!0,ae=wt.__version===void 0||ft===!0,Lt=q.dataReady;let Kt=N(E,St);Nt(o.TEXTURE_CUBE_MAP,E);let pe;if(E.isDepthTexture){if(Bt=y(E.format===Ar,E.type),ae)if(te)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Bt,St.width,St.height);else for(let qt=0;qt<6;qt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Bt,St.width,St.height,0,zt,Ot,null)}else if(Pt){te&&ae&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Kt,Bt,St.width,St.height);for(let qt=0;qt<6;qt++){pe=yt[qt].mipmaps;for(let Fe=0;Fe<pe.length;Fe++){const an=pe[Fe];E.format!==da?zt!==null?te?Lt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe,0,0,an.width,an.height,zt,an.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe,Bt,an.width,an.height,0,an.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe,0,0,an.width,an.height,zt,Ot,an.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe,Bt,an.width,an.height,0,zt,Ot,an.data)}}}else{if(pe=E.mipmaps,te&&ae){pe.length>0&&Kt++;const qt=At(yt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Kt,Bt,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(F){te?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,yt[qt].width,yt[qt].height,zt,Ot,yt[qt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Bt,yt[qt].width,yt[qt].height,0,zt,Ot,yt[qt].data);for(let Fe=0;Fe<pe.length;Fe++){const li=pe[Fe].image[qt].image;te?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe+1,0,0,li.width,li.height,zt,Ot,li.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe+1,Bt,li.width,li.height,0,zt,Ot,li.data)}}else{te?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,zt,Ot,yt[qt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Bt,zt,Ot,yt[qt]);for(let Fe=0;Fe<pe.length;Fe++){const an=pe[Fe];te?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe+1,0,0,zt,Ot,an.image[qt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Fe+1,Bt,zt,Ot,an.image[qt])}}}z(E)&&E.mipmapsAutoUpdate===!0&&L(o.TEXTURE_CUBE_MAP),wt.__version=q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function se(C,E,B,ft,q,wt){const Ut=f.convert(B.format,B.colorSpace),ut=f.convert(B.type),vt=P(B.internalFormat,Ut,ut,B.normalized,B.colorSpace),Pt=r.get(E),F=r.get(B);if(F.__renderTarget=E,!Pt.__hasExternalTextures){const yt=Math.max(1,E.width>>wt),St=Math.max(1,E.height>>wt);q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?i.texImage3D(q,wt,vt,yt,St,E.depth,0,Ut,ut,null):i.texImage2D(q,wt,vt,yt,St,0,Ut,ut,null)}i.bindFramebuffer(o.FRAMEBUFFER,C),Ht(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ft,q,F.__webglTexture,0,Ie(E)):(q===o.TEXTURE_2D||q>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ft,q,F.__webglTexture,wt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function tn(C,E,B){if(o.bindRenderbuffer(o.RENDERBUFFER,C),E.depthBuffer){const ft=E.depthTexture,q=ft&&ft.isDepthTexture?ft.type:null,wt=y(E.stencilBuffer,q),Ut=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ht(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ie(E),wt,E.width,E.height):B?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ie(E),wt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,wt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ut,o.RENDERBUFFER,C)}else{const ft=E.textures;for(let q=0;q<ft.length;q++){const wt=ft[q],Ut=f.convert(wt.format,wt.colorSpace),ut=f.convert(wt.type),vt=P(wt.internalFormat,Ut,ut,wt.normalized,wt.colorSpace);Ht(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ie(E),vt,E.width,E.height):B?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ie(E),vt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,vt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ke(C,E,B){const ft=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const q=r.get(E.depthTexture);q.__renderTarget=E;const wt=ft?E.depthTexture.image[0]:E.depthTexture.image;(!q.__webglTexture||wt.width!==E.width||wt.height!==E.height)&&(wt.width=E.width,wt.height=E.height,E.depthTexture.needsUpdate=!0),ft?Ct(E.depthTexture,0):$(E.depthTexture,0);const Ut=q.__webglTexture,ut=Ie(E),vt=ft?o.TEXTURE_CUBE_MAP_POSITIVE_X+B:o.TEXTURE_2D,Pt=E.depthTexture.format===Ar?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(E.depthTexture.format===Rr)Ht(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Pt,vt,Ut,0,ut):o.framebufferTexture2D(o.FRAMEBUFFER,Pt,vt,Ut,0);else if(E.depthTexture.format===Ar)Ht(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Pt,vt,Ut,0,ut):o.framebufferTexture2D(o.FRAMEBUFFER,Pt,vt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(C){const E=r.get(C),B=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const ft=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ft){const q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ft.removeEventListener("dispose",q)};ft.addEventListener("dispose",q),E.__depthDisposeCallback=q}E.__boundDepthTexture=ft}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(B)for(let ft=0;ft<6;ft++)Ke(E.__webglFramebuffer[ft],C,ft);else C.texture.mipmaps.length>0?Ke(E.__webglFramebuffer[0],C,0):Ke(E.__webglFramebuffer,C,0);else if(B){E.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[ft]),E.__webglDepthbuffer[ft]===void 0)E.__webglDepthbuffer[ft]=o.createRenderbuffer(),tn(E.__webglDepthbuffer[ft],C,!1);else{const q=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer[ft];o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,q,o.RENDERBUFFER,wt)}}else if(C.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),tn(E.__webglDepthbuffer,C,!1);else{const q=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,q,o.RENDERBUFFER,wt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function pn(C,E,B){const ft=r.get(C);E!==void 0&&se(ft.__webglFramebuffer,C,C.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),B!==void 0&&en(C)}function mn(C){const E=C.texture,B=r.get(C),ft=r.get(E);C.addEventListener("dispose",et),nt(C);const q=C.textures,wt=C.isWebGLCubeRenderTarget===!0,Ut=q.length>1;if(Ut||(ft.__webglTexture===void 0&&(ft.__webglTexture=o.createTexture()),ft.__version=E.version,d.memory.textures++),wt){B.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(E.mipmaps.length>0){B.__webglFramebuffer[ut]=[];for(let vt=0;vt<E.mipmaps.length;vt++)B.__webglFramebuffer[ut][vt]=o.createFramebuffer()}else B.__webglFramebuffer[ut]=o.createFramebuffer()}else{if(E.mipmaps.length>0){B.__webglFramebuffer=[];for(let ut=0;ut<E.mipmaps.length;ut++)B.__webglFramebuffer[ut]=o.createFramebuffer()}else B.__webglFramebuffer=o.createFramebuffer();if(Ut)for(let ut=0,vt=q.length;ut<vt;ut++){const Pt=r.get(q[ut]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=o.createTexture(),d.memory.textures++)}if(C.samples>0&&Ht(C)===!1){B.__webglMultisampledFramebuffer=o.createFramebuffer(),B.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ut=0;ut<q.length;ut++){const vt=q[ut];B.__webglColorRenderbuffer[ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,B.__webglColorRenderbuffer[ut]);const Pt=f.convert(vt.format,vt.colorSpace),F=f.convert(vt.type),yt=P(vt.internalFormat,Pt,F,vt.normalized,vt.colorSpace,C.isXRRenderTarget===!0),St=Ie(C);o.renderbufferStorageMultisample(o.RENDERBUFFER,St,yt,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ut,o.RENDERBUFFER,B.__webglColorRenderbuffer[ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=o.createRenderbuffer(),tn(B.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(wt){i.bindTexture(o.TEXTURE_CUBE_MAP,ft.__webglTexture),Nt(o.TEXTURE_CUBE_MAP,E);for(let ut=0;ut<6;ut++)if(E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)se(B.__webglFramebuffer[ut][vt],C,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ut,vt);else se(B.__webglFramebuffer[ut],C,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);z(E)?L(o.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),i.unbindTexture()}else if(Ut){for(let ut=0,vt=q.length;ut<vt;ut++){const Pt=q[ut],F=r.get(Pt);let yt=o.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(yt=C.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(yt,F.__webglTexture),Nt(yt,Pt),se(B.__webglFramebuffer,C,Pt,o.COLOR_ATTACHMENT0+ut,yt,0),z(Pt)&&L(yt)}i.unbindTexture()}else{let ut=o.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ut,ft.__webglTexture),Nt(ut,E),E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)se(B.__webglFramebuffer[vt],C,E,o.COLOR_ATTACHMENT0,ut,vt);else se(B.__webglFramebuffer,C,E,o.COLOR_ATTACHMENT0,ut,0);z(E)?L(ut):E.mipmaps.length>0&&o.texParameteri(ut,o.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),i.unbindTexture()}C.depthBuffer&&en(C)}function Z(C){const E=C.textures;for(let B=0,ft=E.length;B<ft;B++){const q=E[B];if(z(q)&&q.mipmapsAutoUpdate===!0){const wt=O(C),Ut=r.get(q).__webglTexture;i.bindTexture(wt,Ut),L(wt),i.unbindTexture()}}}const yn=[];function Le(C){if(C.samples>0){if(Ht(C)===!1){const E=C.textures,B=C.width,ft=C.height;let q=o.COLOR_BUFFER_BIT;const wt=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=r.get(C),ut=E.length>1;if(ut)for(let Pt=0;Pt<E.length;Pt++)i.bindFramebuffer(o.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ut.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(q|=o.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(q|=o.STENCIL_BUFFER_BIT)),ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);const F=r.get(E[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,F,0)}o.blitFramebuffer(0,0,B,ft,0,0,B,ft,q,o.NEAREST),g===!0&&(yn.length=0,yn.push(o.COLOR_ATTACHMENT0+Pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&yn.push(wt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,yn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ut)for(let Pt=0;Pt<E.length;Pt++){i.bindFramebuffer(o.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);const F=r.get(E[Pt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ut.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,F,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&g){const E=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function Ie(C){return Math.min(u.maxSamples,C.samples)}function Ht(C){const E=r.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xt(C){const E=d.render.frame;x.get(C)!==E&&(x.set(C,E),C.update())}function at(C,E){const B=C.colorSpace,ft=C.format,q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Ic&&B!==Tr&&(we.getTransfer(B)===qe?(ft!==da||q!==Li)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",B)),E}function At(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(p.width=C.naturalWidth||C.width,p.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(p.width=C.displayWidth,p.height=C.displayHeight):(p.width=C.width,p.height=C.height),p}this.allocateTextureUnit=ne,this.resetTextureUnits=gt,this.getTextureUnits=bt,this.setTextureUnits=Wt,this.setTexture2D=$,this.setTexture2DArray=Mt,this.setTexture3D=Rt,this.setTextureCube=Ct,this.rebindTextures=pn,this.setupRenderTarget=mn,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ht,this.dispose=it}function gC(o,e){function i(r,u=Tr){let f;const d=we.getTransfer(u);if(r===Li)return o.UNSIGNED_BYTE;if(r===Qp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===jp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Bx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Hx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Fx)return o.BYTE;if(r===zx)return o.SHORT;if(r===Nl)return o.UNSIGNED_SHORT;if(r===Kp)return o.INT;if(r===pa)return o.UNSIGNED_INT;if(r===fa)return o.FLOAT;if(r===ma)return o.HALF_FLOAT;if(r===Gx)return o.ALPHA;if(r===Vx)return o.RGB;if(r===da)return o.RGBA;if(r===Rr)return o.DEPTH_COMPONENT;if(r===Ar)return o.DEPTH_STENCIL;if(r===kx)return o.RED;if(r===Jp)return o.RED_INTEGER;if(r===as)return o.RG;if(r===$p)return o.RG_INTEGER;if(r===tm)return o.RGBA_INTEGER;if(r===Cc||r===wc||r===Nc||r===Dc)if(d===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Cc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===wc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Dc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Cc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===wc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Nc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Dc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===cp||r===fp||r===dp||r===hp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===cp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===dp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pp||r===mp||r===gp||r===_p||r===vp||r===Oc||r===xp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===pp||r===mp)return d===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===gp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(r===_p)return f.COMPRESSED_R11_EAC;if(r===vp)return f.COMPRESSED_SIGNED_R11_EAC;if(r===Oc)return f.COMPRESSED_RG11_EAC;if(r===xp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Sp||r===yp||r===Mp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Np||r===Dp||r===Up||r===Lp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===Sp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===yp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Mp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ep)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Tp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ap)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Rp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Cp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Np)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Dp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Up)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Lp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Op||r===Pp||r===Ip)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Op)return d===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Pp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ip)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Fp||r===zp||r===Pc||r===Bp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Fp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===zp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Pc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Bp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_o?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const _C=`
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

}`;class xC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new nS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ss({vertexShader:_C,fragmentShader:vC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Cr(new Ol(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SC extends os{constructor(e,i){super();const r=this;let u=null,f=1,d=null,h="local-floor",g=1,p=null,x=null,_=null,v=null,T=null,R=null;const U=typeof XRWebGLBinding<"u",S=new xC,M={},D=i.getContextAttributes();let z=null,L=null;const O=[],P=[],y=new Pe;let N=null,nt=null;const k=new qi;k.viewport=new fn;const K=new qi;K.viewport=new fn;const et=[k,K],dt=new DT;let H=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let $=O[w];return $===void 0&&($=new Ph,O[w]=$),$.getTargetRaySpace()},this.getControllerGrip=function(w){let $=O[w];return $===void 0&&($=new Ph,O[w]=$),$.getGripSpace()},this.getHand=function(w){let $=O[w];return $===void 0&&($=new Ph,O[w]=$),$.getHandSpace()};function Y(w){const $=P.indexOf(w.inputSource);if($===-1)return;const Mt=O[$];Mt!==void 0&&(Mt.update(w.inputSource,w.frame,p||d),Mt.dispatchEvent({type:w.type,data:w.inputSource}))}function X(){u.removeEventListener("select",Y),u.removeEventListener("selectstart",Y),u.removeEventListener("selectend",Y),u.removeEventListener("squeeze",Y),u.removeEventListener("squeezestart",Y),u.removeEventListener("squeezeend",Y),u.removeEventListener("end",X),u.removeEventListener("inputsourceschange",ht);for(let w=0;w<O.length;w++){const $=P[w];$!==null&&(P[w]=null,O[w].disconnect($))}H=null,it=null,S.reset();for(const w in M)delete M[w];if(e.setRenderTarget(z),T=null,v=null,_=null,u=null,L=null,ne.stop(),r.isPresenting=!1,e.setPixelRatio(N),e.setSize(y.width,y.height,!1),nt!==null){const w=nt.camera;w.fov=nt.fov,w.zoom=nt.zoom,w.updateProjectionMatrix(),nt=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,r.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){h=w,r.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(w){p=w},this.getBaseLayer=function(){return v!==null?v:T},this.getBinding=function(){return _===null&&U&&(_=new XRWebGLBinding(u,i)),_},this.getFrame=function(){return R},this.getSession=function(){return u},this.setSession=async function(w){if(u=w,u!==null){if(z=e.getRenderTarget(),u.addEventListener("select",Y),u.addEventListener("selectstart",Y),u.addEventListener("selectend",Y),u.addEventListener("squeeze",Y),u.addEventListener("squeezestart",Y),u.addEventListener("squeezeend",Y),u.addEventListener("end",X),u.addEventListener("inputsourceschange",ht),D.xrCompatible!==!0&&await i.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(y),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Rt=null,Ct=null;D.depth&&(Ct=D.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=D.stencil?Ar:Rr,Rt=D.stencil?_o:pa);const kt={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:f};_=this.getBinding(),v=_.createProjectionLayer(kt),u.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new ha(v.textureWidth,v.textureHeight,{format:da,type:Li,depthTexture:new vo(v.textureWidth,v.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Mt={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:f};T=new XRWebGLLayer(u,i,Mt),u.updateRenderState({baseLayer:T}),e.setPixelRatio(1),e.setSize(T.framebufferWidth,T.framebufferHeight,!1),L=new ha(T.framebufferWidth,T.framebufferHeight,{format:da,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:T.ignoreDepthValues===!1,resolveStencilBuffer:T.ignoreDepthValues===!1,storeMultisampledDepthBuffer:T.ignoreDepthValues===!1,storeMultisampledStencilBuffer:T.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(g),p=null,d=await u.requestReferenceSpace(h),ne.setContext(u),ne.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ht(w){for(let $=0;$<w.removed.length;$++){const Mt=w.removed[$],Rt=P.indexOf(Mt);Rt>=0&&(P[Rt]=null,O[Rt].disconnect(Mt))}for(let $=0;$<w.added.length;$++){const Mt=w.added[$];let Rt=P.indexOf(Mt);if(Rt===-1){for(let kt=0;kt<O.length;kt++)if(kt>=P.length){P.push(Mt),Rt=kt;break}else if(P[kt]===null){P[kt]=Mt,Rt=kt;break}if(Rt===-1)break}const Ct=O[Rt];Ct&&Ct.connect(Mt)}}function tt(w,$){$===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices($.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(u===null)return;let $=w.near,Mt=w.far;S.texture!==null&&(S.depthNear>0&&($=S.depthNear),S.depthFar>0&&(Mt=S.depthFar)),dt.near=K.near=k.near=$,dt.far=K.far=k.far=Mt,(H!==dt.near||it!==dt.far)&&(u.updateRenderState({depthNear:dt.near,depthFar:dt.far}),H=dt.near,it=dt.far),dt.layers.mask=w.layers.mask|6,k.layers.mask=dt.layers.mask&-5,K.layers.mask=dt.layers.mask&-3;const Rt=w.parent,Ct=dt.cameras;tt(dt,Rt);for(let kt=0;kt<Ct.length;kt++)tt(Ct[kt],Rt);dt.projectionMatrix.copy(k.projectionMatrix),dt.projectionMatrixInverse.copy(k.projectionMatrixInverse),nt===null&&w.isPerspectiveCamera&&(nt={camera:w,fov:w.fov,zoom:w.zoom}),gt(w,dt,Rt)};function gt(w,$,Mt){Mt===null?w.matrix.copy($.matrixWorld):(w.matrix.copy(Mt.matrixWorld),w.matrix.invert(),w.matrix.multiply($.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy($.projectionMatrix),w.projectionMatrixInverse.copy($.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Hp*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return dt},this.getFoveation=function(){if(!(v===null&&T===null))return g},this.setFoveation=function(w){g=w,v!==null&&(v.fixedFoveation=w),T!==null&&T.fixedFoveation!==void 0&&(T.fixedFoveation=w)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(dt)},this.getCameraTexture=function(w){return M[w]};let bt=null;function Wt(w,$){if(x=$.getViewerPose(p||d),R=$,x!==null){const Mt=x.views;T!==null&&(e.setRenderTargetFramebuffer(L,T.framebuffer),e.setRenderTarget(L));let Rt=!1;Mt.length!==dt.cameras.length&&(dt.cameras.length=0,Rt=!0);for(let _t=0;_t<Mt.length;_t++){const Nt=Mt[_t];let ee=null;if(T!==null)ee=T.getViewport(Nt);else{const Ye=_.getViewSubImage(v,Nt);ee=Ye.viewport,_t===0&&(e.setRenderTargetTextures(L,Ye.colorTexture,Ye.depthStencilTexture),e.setRenderTarget(L))}let oe=et[_t];oe===void 0&&(oe=new qi,oe.layers.enable(_t),oe.viewport=new fn,et[_t]=oe),oe.matrix.fromArray(Nt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Nt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ee.x,ee.y,ee.width,ee.height),_t===0&&(dt.matrix.copy(oe.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale)),Rt===!0&&dt.cameras.push(oe)}const Ct=u.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&U){_=r.getBinding();const _t=_.getDepthInformation(Mt[0]);_t&&_t.isValid&&_t.texture&&S.init(_t,u.renderState)}if(Ct&&Ct.includes("camera-access")&&U){e.state.unbindTexture(),_=r.getBinding();for(let _t=0;_t<Mt.length;_t++){const Nt=Mt[_t].camera;if(Nt){let ee=M[Nt];ee||(ee=new nS,M[Nt]=ee);const oe=_.getCameraImage(Nt);ee.sourceTexture=oe}}}}for(let Mt=0;Mt<O.length;Mt++){const Rt=P[Mt],Ct=O[Mt];Rt!==null&&Ct!==void 0&&Ct.update(Rt,$,p||d)}bt&&bt(w,$),$.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:$}),R=null}const ne=new rS;ne.setAnimationLoop(Wt),this.setAnimationLoop=function(w){bt=w},this.dispose=function(){}}}const yC=new dn,mS=new he;mS.set(-1,0,0,0,1,0,0,0,1);function MC(o,e){function i(S,M){S.matrixAutoUpdate===!0&&S.updateMatrix(),M.value.copy(S.matrix)}function r(S,M){M.color.getRGB(S.fogColor.value,iS(o)),M.isFog?(S.fogNear.value=M.near,S.fogFar.value=M.far):M.isFogExp2&&(S.fogDensity.value=M.density)}function u(S,M,D,z,L){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?f(S,M):M.isMeshLambertMaterial?(f(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(f(S,M),_(S,M)):M.isMeshPhongMaterial?(f(S,M),x(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(f(S,M),v(S,M),M.isMeshPhysicalMaterial&&T(S,M,L)):M.isMeshMatcapMaterial?(f(S,M),R(S,M)):M.isMeshDepthMaterial?f(S,M):M.isMeshDistanceMaterial?(f(S,M),U(S,M)):M.isMeshNormalMaterial?f(S,M):M.isLineBasicMaterial?(d(S,M),M.isLineDashedMaterial&&h(S,M)):M.isPointsMaterial?g(S,M,D,z):M.isSpriteMaterial?p(S,M):M.isShadowMaterial?(S.color.value.copy(M.color),S.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function f(S,M){S.opacity.value=M.opacity,M.color&&S.diffuse.value.copy(M.color),M.emissive&&S.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.bumpMap&&(S.bumpMap.value=M.bumpMap,i(M.bumpMap,S.bumpMapTransform),S.bumpScale.value=M.bumpScale,M.side===oi&&(S.bumpScale.value*=-1)),M.normalMap&&(S.normalMap.value=M.normalMap,i(M.normalMap,S.normalMapTransform),S.normalScale.value.copy(M.normalScale),M.side===oi&&S.normalScale.value.negate()),M.displacementMap&&(S.displacementMap.value=M.displacementMap,i(M.displacementMap,S.displacementMapTransform),S.displacementScale.value=M.displacementScale,S.displacementBias.value=M.displacementBias),M.emissiveMap&&(S.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,S.emissiveMapTransform)),M.specularMap&&(S.specularMap.value=M.specularMap,i(M.specularMap,S.specularMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest);const D=e.get(M),z=D.envMap,L=D.envMapRotation;z&&(S.envMap.value=z,S.envMapRotation.value.setFromMatrix4(yC.makeRotationFromEuler(L)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(mS),S.reflectivity.value=M.reflectivity,S.ior.value=M.ior,S.refractionRatio.value=M.refractionRatio),M.lightMap&&(S.lightMap.value=M.lightMap,S.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,S.lightMapTransform)),M.aoMap&&(S.aoMap.value=M.aoMap,S.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,S.aoMapTransform))}function d(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform))}function h(S,M){S.dashSize.value=M.dashSize,S.totalSize.value=M.dashSize+M.gapSize,S.scale.value=M.scale}function g(S,M,D,z){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.size.value=M.size*D,S.scale.value=z*.5,M.map&&(S.map.value=M.map,i(M.map,S.uvTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function p(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.rotation.value=M.rotation,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function x(S,M){S.specular.value.copy(M.specular),S.shininess.value=Math.max(M.shininess,1e-4)}function _(S,M){M.gradientMap&&(S.gradientMap.value=M.gradientMap)}function v(S,M){S.metalness.value=M.metalness,M.metalnessMap&&(S.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,S.metalnessMapTransform)),S.roughness.value=M.roughness,M.roughnessMap&&(S.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,S.roughnessMapTransform)),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)}function T(S,M,D){S.ior.value=M.ior,M.diffuseRoughness>0&&(S.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),M.sheen>0&&(S.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),S.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(S.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,S.sheenColorMapTransform)),M.sheenRoughnessMap&&(S.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,S.sheenRoughnessMapTransform))),M.clearcoat>0&&(S.clearcoat.value=M.clearcoat,S.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(S.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,S.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(S.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===oi&&S.clearcoatNormalScale.value.negate())),M.dispersion>0&&(S.dispersion.value=M.dispersion),M.retroreflectivity>0&&(S.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(S.iridescence.value=M.iridescence,S.iridescenceIOR.value=M.iridescenceIOR,S.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(S.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,S.iridescenceMapTransform)),M.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),M.transmission>0&&(S.transmission.value=M.transmission,S.transmissionSamplerMap.value=D.texture,S.transmissionSamplerSize.value.set(D.width,D.height),M.transmissionMap&&(S.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,S.transmissionMapTransform)),S.thickness.value=M.thickness,M.thicknessMap&&(S.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=M.attenuationDistance,S.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(S.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(S.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=M.specularIntensity,S.specularColor.value.copy(M.specularColor),M.specularColorMap&&(S.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,S.specularColorMapTransform)),M.specularIntensityMap&&(S.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,S.specularIntensityMapTransform))}function R(S,M){M.matcap&&(S.matcap.value=M.matcap)}function U(S,M){const D=e.get(M).light;S.referencePosition.value.setFromMatrixPosition(D.matrixWorld),S.nearDistance.value=D.shadow.camera.near,S.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function EC(o,e,i,r){let u={},f={};function d(D,z){const L=z.program;r.uniformBlockBinding(D,L,u[D.id])}function h(D,z){let L=u[D.id];L===void 0&&(R(D),L=g(D),u[D.id]=L,D.addEventListener("dispose",S));const O=z.program;r.updateUBOMapping(D,O);const P=e.render.frame;f[D.id]!==P&&(p(D),f[D.id]=P)}function g(D){const z=o.createBuffer(),L=D.__size,O=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,z),o.bufferData(o.UNIFORM_BUFFER,L,O),o.bindBuffer(o.UNIFORM_BUFFER,null),z}function p(D){const z=u[D.id],L=D.uniforms,O=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let P=0,y=L.length;P<y;P++){const N=L[P];if(Array.isArray(N))for(let nt=0,k=N.length;nt<k;nt++)x(N[nt],P,nt,O);else x(N,P,0,O)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(D,z,L,O){if(v(D,z,L,O)===!0){const P=D.__offset,y=D.value;if(Array.isArray(y)){let N=0;for(let nt=0;nt<y.length;nt++){const k=y[nt],K=U(k,!0);_(k,D.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else _(y,D.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,P,D.__data)}}function _(D,z,L){typeof D=="number"||typeof D=="boolean"?z[L]=D:D.isMatrix3?(z[L]=D.elements[0],z[L+1]=D.elements[1],z[L+2]=D.elements[2],z[L+3]=0,z[L+4]=D.elements[3],z[L+5]=D.elements[4],z[L+6]=D.elements[5],z[L+7]=0,z[L+8]=D.elements[6],z[L+9]=D.elements[7],z[L+10]=D.elements[8],z[L+11]=0):ArrayBuffer.isView(D)?z.set(D.subarray(0,z.length-L),L):D.toArray(z,L)}function v(D,z,L,O){const P=D.value,y=z+"_"+L;if(Array.isArray(P)){O[y]===void 0&&(O[y]=[]);const N=O[y];let nt=!1;for(let k=0;k<P.length;k++)T(P[k],N,k)===!0&&(nt=!0);return nt}return T(P,O,y)}function T(D,z,L){if(z[L]===void 0)return typeof D=="number"||typeof D=="boolean"?z[L]=D:ArrayBuffer.isView(D)?z[L]=D.slice():z[L]=D.clone(),!0;{const O=z[L];if(typeof D=="number"||typeof D=="boolean"){if(O!==D)return z[L]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(O.equals(D)===!1)return O.copy(D),!0}}return!1}function R(D){const z=D.uniforms;let L=0;const O=16;for(let y=0,N=z.length;y<N;y++){const nt=Array.isArray(z[y])?z[y]:[z[y]];for(let k=0,K=nt.length;k<K;k++){const et=nt[k],dt=Array.isArray(et.value)?et.value:[et.value],H=Array.isArray(z[y])||Array.isArray(et.value);let it=L;for(let X=0,ht=dt.length;X<ht;X++){const tt=dt[X],gt=U(tt,H),bt=L%O,Wt=bt%gt.boundary,ne=bt+Wt;L+=Wt,ne!==0&&O-ne<gt.storage&&(L+=O-ne),X===0&&(it=L),L+=gt.storage}const Y=et.type==="int"?Int32Array:et.type==="uint"?Uint32Array:Float32Array;et.__data=new Y((L-it)/Float32Array.BYTES_PER_ELEMENT),et.__offset=it}}const P=L%O;return P>0&&(L+=O-P),D.__size=L,D.__cache={},this}function U(D,z){const L={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(L.boundary=4,L.storage=4):D.isVector2?(L.boundary=8,L.storage=8):D.isVector3||D.isColor?(L.boundary=16,L.storage=12):D.isVector4?(L.boundary=16,L.storage=16):D.isMatrix3?(L.boundary=16,L.storage=48):D.isMatrix4?(L.boundary=16,L.storage=64):D.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(L.boundary=16,L.storage=D.byteLength):de("WebGLRenderer: Unsupported uniform value type.",D),z===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function S(D){const z=D.target;z.removeEventListener("dispose",S),o.deleteBuffer(u[z.id]),delete u[z.id],delete f[z.id]}function M(){for(const D in u)o.deleteBuffer(u[D]);u={},f={}}return{bind:d,update:h,dispose:M}}const TC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let la=null;function bC(){return la===null&&(la=new ST(TC,16,16,as,ma),la.name="DFG_LUT",la.minFilter=ri,la.magFilter=ri,la.wrapS=Fa,la.wrapT=Fa,la.generateMipmaps=!1,la.needsUpdate=!0),la}class AC{constructor(e={}){const{canvas:i=qE(),context:r=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:T=Li}=e;this.isWebGLRenderer=!0;let R;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=r.getContextAttributes().alpha}else R=d;const U=T,S=new Set([tm,$p,Jp]),M=new Set([Li,pa,Nl,_o,Qp,jp]),D=new Uint32Array(4),z=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let O=null,P=null;const y=[],N=[];let nt=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=za,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let K=!1,et=null,dt=null,H=null,it=null;this._outputColorSpace=ii;let Y=0,X=0,ht=null,tt=-1,gt=null;const bt=new fn,Wt=new fn;let ne=null;const w=new Ge(0);let $=0,Mt=i.width,Rt=i.height,Ct=1,kt=null,Dt=null;const _t=new fn(0,0,Mt,Rt),Nt=new fn(0,0,Mt,Rt);let ee=!1;const oe=new Hc,Ye=new rm;let Me=!1,be=!1;const se=new dn,tn=new mt,Ke=new fn,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pn=!1;function mn(){return ht===null?Ct:1}let Z=r;function yn(A,G){return i.getContext(A,G)}let Le,Ie,Ht,xt,at,At,C,E,B,ft,q,wt,Ut,ut,vt,Pt,F,yt,St,zt,Ot,Bt,te;try{const A={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Zp}`),i.addEventListener("webglcontextlost",Kt,!1),i.addEventListener("webglcontextrestored",pe,!1),i.addEventListener("webglcontextcreationerror",qt,!1),Z===null){const G="webgl2";if(Z=yn(G,A),Z===null)throw yn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(A){throw i.removeEventListener("webglcontextlost",Kt,!1),i.removeEventListener("webglcontextrestored",pe,!1),i.removeEventListener("webglcontextcreationerror",qt,!1),Oe("WebGLRenderer: "+A.message),A}function ae(){Le=new w1(Z),Le.init(),Ot=new gC(Z,Le),Ie=new v1(Z,Le,e,Ot),Ht=new pC(Z,Le),Ie.reversedDepthBuffer&&v&&Ht.buffers.depth.setReversed(!0),dt=Z.createFramebuffer(),H=Z.createFramebuffer(),it=Z.createFramebuffer(),xt=new U1(Z),at=new tC,At=new mC(Z,Le,Ht,at,Ie,Ot,xt),C=new C1(k),E=new OT(Z),Bt=new g1(Z,E),B=new N1(Z,E,xt,Bt),ft=new O1(Z,B,E,Bt,xt),yt=new L1(Z,Ie,At),vt=new x1(at),q=new $R(k,C,Le,Ie,Bt,vt),wt=new MC(k,at),Ut=new nC,ut=new lC(Le),F=new m1(k,C,Ht,ft,R,g),Pt=new hC(k,ft,Ie),te=new EC(Z,xt,Ie,Ht),St=new _1(Z,Le,xt),zt=new D1(Z,Le,xt),xt.programs=q.programs,k.capabilities=Ie,k.extensions=Le,k.properties=at,k.renderLists=Ut,k.shadowMap=Pt,k.state=Ht,k.info=xt}U!==Li&&(nt=new I1(U,i.width,i.height,h,u,f));const Lt=new SC(k,Z);this.xr=Lt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const A=Le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(A){A!==void 0&&(Ct=A,this.setSize(Mt,Rt,!1))},this.getSize=function(A){return A.set(Mt,Rt)},this.setSize=function(A,G,pt=!0){if(Lt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=A,Rt=G,i.width=Math.floor(A*Ct),i.height=Math.floor(G*Ct),pt===!0&&(i.style.width=A+"px",i.style.height=G+"px"),nt!==null&&nt.setSize(i.width,i.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Mt*Ct,Rt*Ct).floor()},this.setDrawingBufferSize=function(A,G,pt){Mt=A,Rt=G,Ct=pt,i.width=Math.floor(A*pt),i.height=Math.floor(G*pt),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(U===Li){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}nt.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(bt)},this.getViewport=function(A){return A.copy(_t)},this.setViewport=function(A,G,pt,st){A.isVector4?_t.set(A.x,A.y,A.z,A.w):_t.set(A,G,pt,st),Ht.viewport(bt.copy(_t).multiplyScalar(mn()).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,G,pt,st){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,G,pt,st),Ht.scissor(Wt.copy(Nt).multiplyScalar(mn()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(A){Ht.setScissorTest(ee=A)},this.setOpaqueSort=function(A){kt=A},this.setTransparentSort=function(A){Dt=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,pt=!0){let st=0;if(A){let ot=!1;if(ht!==null){const It=ht.texture.format;ot=S.has(It)}if(ot){const It=ht.texture.type,Zt=M.has(It),Ft=F.getClearColor(),Vt=F.getClearAlpha(),jt=Ft.r,le=Ft.g,me=Ft.b;Zt?(D[0]=jt,D[1]=le,D[2]=me,D[3]=Vt,Z.clearBufferuiv(Z.COLOR,0,D)):(z[0]=jt,z[1]=le,z[2]=me,z[3]=Vt,Z.clearBufferiv(Z.COLOR,0,z))}else st|=Z.COLOR_BUFFER_BIT}G&&(st|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(st|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&Z.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),et=A},this.dispose=function(){i.removeEventListener("webglcontextlost",Kt,!1),i.removeEventListener("webglcontextrestored",pe,!1),i.removeEventListener("webglcontextcreationerror",qt,!1),F.dispose(),Ut.dispose(),ut.dispose(),At.dispose(),at.dispose(),C.dispose(),ft.dispose(),B.dispose(),Bt.dispose(),te.dispose(),q.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",ka),Lt.removeEventListener("sessionend",Eo),ga.stop()};function Kt(A){A.preventDefault(),Ov("WebGLRenderer: Context Lost."),K=!0}function pe(){Ov("WebGLRenderer: Context Restored."),K=!1;const A=xt.autoReset,G=Pt.enabled,pt=Pt.autoUpdate,st=Pt.needsUpdate,ot=Pt.type;ae(),xt.autoReset=A,Pt.enabled=G,Pt.autoUpdate=pt,Pt.needsUpdate=st,Pt.type=ot}function qt(A){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Fe(A){const G=A.target;G.removeEventListener("dispose",Fe),an(G)}function an(A){li(A),at.remove(A)}function li(A){const G=at.get(A).programs;G!==void 0&&(G.forEach(function(pt){q.releaseProgram(pt)}),A.isShaderMaterial&&q.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,pt,st,ot,It){G===null&&(G=en);const Zt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Ft=Il(A,G,pt,st,ot);Ht.setMaterial(st,Zt);let Vt=pt.index,jt=1;if(st.wireframe===!0){if(Vt=B.getWireframeAttribute(pt),Vt===void 0)return;jt=2}const le=pt.drawRange,me=pt.attributes.position;let Gt=le.start*jt,Se=(le.start+le.count)*jt;It!==null&&(Gt=Math.max(Gt,It.start*jt),Se=Math.min(Se,(It.start+It.count)*jt)),Vt!==null?(Gt=Math.max(Gt,0),Se=Math.min(Se,Vt.count)):me!=null&&(Gt=Math.max(Gt,0),Se=Math.min(Se,me.count));const rn=Se-Gt;if(rn<0||rn===1/0)return;Bt.setup(ot,st,Ft,pt,Vt);let Ve,Ce=St;if(Vt!==null&&(Ve=E.get(Vt),Ce=zt,Ce.setIndex(Ve)),ot.isMesh)st.wireframe===!0?(Ht.setLineWidth(st.wireframeLinewidth*mn()),Ce.setMode(Z.LINES)):Ce.setMode(Z.TRIANGLES);else if(ot.isLine){let sn=st.linewidth;sn===void 0&&(sn=1),Ht.setLineWidth(sn*mn()),ot.isLineSegments?Ce.setMode(Z.LINES):ot.isLineLoop?Ce.setMode(Z.LINE_LOOP):Ce.setMode(Z.LINE_STRIP)}else ot.isPoints?Ce.setMode(Z.POINTS):ot.isSprite&&Ce.setMode(Z.TRIANGLES);if(ot.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Ce.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const sn=ot._multiDrawStarts,Jt=ot._multiDrawCounts,Rn=ot._multiDrawCount,De=Vt?E.get(Vt).bytesPerElement:1,_a=at.get(st).currentProgram.getUniforms();for(let ce=0;ce<Rn;ce++)_a.setValue(Z,"_gl_DrawID",ce),Ce.render(sn[ce]/De,Jt[ce])}else if(ot.isInstancedMesh)Ce.renderInstances(Gt,rn,ot.count);else if(pt.isInstancedBufferGeometry){const sn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Jt=Math.min(pt.instanceCount,sn);Ce.renderInstances(Gt,rn,Jt)}else Ce.render(Gt,rn)};function Nr(A,G,pt,st){et!==null&&A.isNodeMaterial&&et.setObject(st,A),Me===!0&&vt.setState(A,pt,!1),A.transparent===!0&&A.side===Ia&&A.forceSinglePass===!1?(A.side=oi,A.needsUpdate=!0,Wa(A,G,st),A.side=is,A.needsUpdate=!0,Wa(A,G,st),A.side=Ia):Wa(A,G,st)}this.compile=function(A,G,pt=null){pt===null&&(pt=A),et!==null&&et.renderStart(A,G,pt),P=ut.get(pt),P.init(G),N.push(P),pt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(G.layers)&&(P.pushLight(ot),ot.castShadow&&P.pushShadow(ot))}),A!==pt&&A.traverseVisible(function(ot){ot.isLight&&ot.layers.test(G.layers)&&(P.pushLight(ot),ot.castShadow&&P.pushShadow(ot))}),P.setupLights(),et!==null&&et.updateLights(P.state.lightsArray),be=this.localClippingEnabled,Me=vt.init(this.clippingPlanes,be),Me===!0&&vt.setGlobalState(this.clippingPlanes,G),et!==null&&Pt.render(P.state.shadowsArray,pt,G);const st=new Set;return A.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const It=ot.material;if(It)if(Array.isArray(It))for(let Zt=0;Zt<It.length;Zt++){const Ft=It[Zt];Nr(Ft,pt,G,ot),st.add(Ft)}else Nr(It,pt,G,ot),st.add(It)}),P=N.pop(),et!==null&&et.renderEnd(),st},this.compileAsync=function(A,G,pt=null){const st=this.compile(A,G,pt);return new Promise(ot=>{function It(){if(st.forEach(function(Zt){const Vt=at.get(Zt).currentProgram;(Vt===void 0||Vt.isReady())&&st.delete(Zt)}),st.size===0){ot(A);return}setTimeout(It,10)}Le.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Oi=null;function us(A){Oi&&Oi(A)}function ka(){ga.stop()}function Eo(){ga.start()}const ga=new rS;ga.setAnimationLoop(us),typeof self<"u"&&ga.setContext(self),this.setAnimationLoop=function(A){Oi=A,Lt.setAnimationLoop(A),A===null?ga.stop():ga.start()},Lt.addEventListener("sessionstart",ka),Lt.addEventListener("sessionend",Eo),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;et!==null&&et.renderStart(A,G);const pt=Lt.enabled===!0&&Lt.isPresenting===!0,st=nt!==null&&(ht===null||pt)&&nt.begin(k,ht);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(nt===null||nt.isCompositing()===!1)&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(G),G=Lt.getCamera()),A.isScene===!0&&A.onBeforeRender(k,A,G,ht),P=ut.get(A,N.length),P.init(G),P.state.textureUnits=At.getTextureUnits(),N.push(P),se.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Ye.setFromArrayCamera(G):oe.setFromProjectionMatrix(se,Zi,G.reversedDepth),be=this.localClippingEnabled,Me=vt.init(this.clippingPlanes,be),O=Ut.get(A,y.length),O.init(),y.push(O),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){const Zt=k.xr.getDepthSensingMesh();Zt!==null&&cs(Zt,G,-1/0,k.sortObjects)}cs(A,G,0,k.sortObjects),O.finish(),et!==null&&et.updateLights(P.state.lightsArray),k.sortObjects===!0&&O.sort(kt,Dt),pn=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,pn&&F.addToRenderList(O,A),this.info.autoReset===!0&&this.info.reset(),Me===!0&&vt.beginShadows();const ot=P.state.shadowsArray;if(Pt.render(ot,A,G),Me===!0&&vt.endShadows(),(st&&nt.hasRenderPass())===!1){const Zt=O.opaque,Ft=O.transmissive;if(P.setupLights(),G.isArrayCamera){const Vt=G.cameras;if(Ft.length>0)for(let jt=0,le=Vt.length;jt<le;jt++){const me=Vt[jt];Xa(Zt,Ft,A,me)}pn&&F.render(A);for(let jt=0,le=Vt.length;jt<le;jt++){const me=Vt[jt];fs(O,A,me,me.viewport)}}else Ft.length>0&&Xa(Zt,Ft,A,G),pn&&F.render(A),fs(O,A,G)}ht!==null&&X===0&&(At.updateMultisampleRenderTarget(ht),At.updateRenderTargetMipmap(ht)),st&&nt.end(k),A.isScene===!0&&A.onAfterRender(k,A,G),Bt.resetDefaultState(),tt=-1,gt=null,N.pop(),N.length>0?(P=N[N.length-1],At.setTextureUnits(P.state.textureUnits),Me===!0&&vt.setGlobalState(k.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?O=y[y.length-1]:O=null,et!==null&&et.renderEnd()};function cs(A,G,pt,st){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)pt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)P.pushLight(A),A.castShadow&&P.pushShadow(A);else if(A.isSprite){const Zt=G.isArrayCamera?Ye:oe;if(!A.frustumCulled||A.intersectsFrustum(Zt)){st&&Ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(se);const Ft=ft.update(A),Vt=A.material;Vt.visible&&O.push(A,Ft,Vt,pt,Ke.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){const Zt=G.isArrayCamera?Ye:oe;if(!A.frustumCulled||A.intersectsFrustum(Zt)){const Ft=ft.update(A),Vt=A.material;if(st&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ke.copy(A.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Ke.copy(Ft.boundingSphere.center)),Ke.applyMatrix4(A.matrixWorld).applyMatrix4(se)),Array.isArray(Vt)){const jt=Ft.groups;for(let le=0,me=jt.length;le<me;le++){const Gt=jt[le],Se=Vt[Gt.materialIndex];Se&&Se.visible&&O.push(A,Ft,Se,pt,Ke.z,Gt,G)}}else Vt.visible&&O.push(A,Ft,Vt,pt,Ke.z,null,G)}}}const It=A.children;for(let Zt=0,Ft=It.length;Zt<Ft;Zt++)cs(It[Zt],G,pt,st)}function fs(A,G,pt,st){const{opaque:ot,transmissive:It,transparent:Zt}=A;P.setupLightsView(pt),Me===!0&&vt.setGlobalState(k.clippingPlanes,pt),st&&Ht.viewport(bt.copy(st)),ot.length>0&&ds(ot,G,pt),It.length>0&&ds(It,G,pt),Zt.length>0&&ds(Zt,G,pt),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function Xa(A,G,pt,st){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[st.id]===void 0){const Gt=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[st.id]=new ha(1,1,{generateMipmaps:!0,type:Gt?ma:Li,minFilter:br,samples:Math.max(4,Ie.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}const It=P.state.transmissionRenderTarget[st.id],Zt=st.viewport||bt;It.setSize(Zt.z*k.transmissionResolutionScale,Zt.w*k.transmissionResolutionScale);const Ft=k.getRenderTarget(),Vt=k.getActiveCubeFace(),jt=k.getActiveMipmapLevel();k.setRenderTarget(It),k.getClearColor(w),$=k.getClearAlpha(),$<1&&k.setClearColor(16777215,.5),k.clear(),pn&&F.render(pt);const le=k.toneMapping;k.toneMapping=za;const me=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),P.setupLightsView(st),Me===!0&&vt.setGlobalState(k.clippingPlanes,st),ds(A,pt,st),At.updateMultisampleRenderTarget(It),At.updateRenderTargetMipmap(It),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Se=0,rn=G.length;Se<rn;Se++){const Ve=G[Se],{object:Ce,geometry:sn,material:Jt,group:Rn}=Ve;if(Jt.side===Ia&&Ce.layers.test(st.layers)){const De=Jt.side;Jt.side=oi,Jt.needsUpdate=!0,To(Ce,pt,st,sn,Jt,Rn),Jt.side=De,Jt.needsUpdate=!0,Gt=!0}}Gt===!0&&(At.updateMultisampleRenderTarget(It),At.updateRenderTargetMipmap(It))}k.setRenderTarget(Ft,Vt,jt),k.setClearColor(w,$),me!==void 0&&(st.viewport=me),k.toneMapping=le}function ds(A,G,pt){const st=G.isScene===!0?G.overrideMaterial:null;for(let ot=0,It=A.length;ot<It;ot++){const Zt=A[ot],{object:Ft,geometry:Vt,group:jt}=Zt;let le=Zt.material;le.allowOverride===!0&&st!==null&&(le=st),Ft.layers.test(pt.layers)&&To(Ft,G,pt,Vt,le,jt)}}function To(A,G,pt,st,ot,It){et!==null&&ot.isNodeMaterial&&et.setObject(A,ot),A.onBeforeRender(k,G,pt,st,ot,It),A.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ot.onBeforeRender(k,G,pt,st,A,It),ot.transparent===!0&&ot.side===Ia&&ot.forceSinglePass===!1?(ot.side=oi,ot.needsUpdate=!0,k.renderBufferDirect(pt,G,st,ot,A,It),ot.side=is,ot.needsUpdate=!0,k.renderBufferDirect(pt,G,st,ot,A,It),ot.side=Ia):k.renderBufferDirect(pt,G,st,ot,A,It),A.onAfterRender(k,G,pt,st,ot,It)}function bo(A){let G=0;for(const pt of A)pt.texture!==null&&G++;return G}function Wa(A,G,pt){G.isScene!==!0&&(G=en);const st=at.get(A),ot=P.state.lights,It=P.state.shadowsArray,Zt=ot.state.version,Ft=q.getParameters(A,ot.state,It,G,pt,P.state.lightProbeGridArray),Vt=q.getProgramCacheKey(Ft);let jt=st.programs;st.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,st.fog=G.fog;const le=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;st.envMap=C.get(A.envMap||st.environment,le),st.envMapRotation=st.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,jt===void 0&&(A.addEventListener("dispose",Fe),jt=new Map,st.programs=jt,st.programVariants=new Map);let me=jt.get(Vt);if(me!==void 0){if(st.currentProgram===me&&st.lightsStateVersion===Zt)return Ro(A,Ft),me}else Ft.uniforms=q.getUniforms(A),et!==null&&A.isNodeMaterial&&et.build(A,pt,Ft),A.onBeforeCompile(Ft,k),me=q.acquireProgram(Ft,Vt),jt.set(Vt,me),st.uniforms=Ft.uniforms;const Gt=st.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Gt.clippingPlanes=vt.uniform),Ro(A,Ft),st.needsLights=Mn(A),st.lightsStateVersion=Zt,st.needsLights&&(Gt.ambientLightColor.value=ot.state.ambient,Gt.lightProbe.value=ot.state.probe,Gt.sunLights.value=ot.state.sun,Gt.sunLightShadows.value=ot.state.sunShadow,Gt.directionalLights.value=ot.state.directional,Gt.directionalLightShadows.value=ot.state.directionalShadow,Gt.spotLights.value=ot.state.spot,Gt.spotLightShadows.value=ot.state.spotShadow,Gt.rectAreaLights.value=ot.state.rectArea,Gt.ltc_1.value=ot.state.rectAreaLTC1,Gt.ltc_2.value=ot.state.rectAreaLTC2,Gt.pointLights.value=ot.state.point,Gt.pointLightShadows.value=ot.state.pointShadow,Gt.hemisphereLights.value=ot.state.hemi,Gt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Gt.sunShadowCascade.value=ot.state.sunShadowCascade,Gt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Gt.spotLightMatrix.value=ot.state.spotLightMatrix,Gt.spotLightMap.value=ot.state.spotLightMap,Gt.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=bo(P.state.lightProbeGridArray),st.currentProgram=me,st.uniformsList=null,me}function Ao(A,G,pt,st,ot){const It=at.get(A),Zt=It.currentProgram.id+","+st+","+ot;let Ft=It.programVariants.get(Zt);return Ft===void 0?(Ft=Wa(A,G,pt),It.programVariants.set(Zt,Ft)):(It.currentProgram=Ft,It.uniformsList=null,It.outputColorSpace=st,It.toneMapping=ot),Ft}function hs(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Lc.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Ro(A,G){const pt=at.get(A);pt.outputColorSpace=G.outputColorSpace,pt.batching=G.batching,pt.batchingColor=G.batchingColor,pt.instancing=G.instancing,pt.instancingColor=G.instancingColor,pt.instancingMorph=G.instancingMorph,pt.skinning=G.skinning,pt.morphTargets=G.morphTargets,pt.morphNormals=G.morphNormals,pt.morphColors=G.morphColors,pt.morphTargetsCount=G.morphTargetsCount,pt.numClippingPlanes=G.numClippingPlanes,pt.numIntersection=G.numClipIntersection,pt.vertexAlphas=G.vertexAlphas,pt.vertexTangents=G.vertexTangents,pt.toneMapping=G.toneMapping}function Il(A,G,pt,st,ot){G.isScene!==!0&&(G=en),At.resetTextureUnits();const It=G.fog,Zt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?G.environment:null,Ft=ht===null?k.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:we.workingColorSpace,Vt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,jt=C.get(st.envMap||Zt,Vt),le=st.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,me=!!pt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Gt=!!pt.morphAttributes.position,Se=!!pt.morphAttributes.normal,rn=!!pt.morphAttributes.color;let Ve=za;st.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ve=k.toneMapping);const Ce=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,sn=Ce!==void 0?Ce.length:0,Jt=at.get(st),Rn=P.state.lights;if(Me===!0&&(be===!0||A!==gt)){const $e=A===gt&&st.id===tt;vt.setState(st,A,$e)}let De=!1,_a=!1;st.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Rn.state.version||ot.isBatchedMesh&&Jt.batching===!1||!ot.isBatchedMesh&&Jt.batching===!0||ot.isBatchedMesh&&Jt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Jt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Jt.instancing===!1||!ot.isInstancedMesh&&Jt.instancing===!0||ot.isSkinnedMesh&&Jt.skinning===!1||!ot.isSkinnedMesh&&Jt.skinning===!0||ot.isInstancedMesh&&Jt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Jt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Jt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Jt.instancingMorph===!1&&ot.morphTexture!==null||Jt.envMap!==jt||st.fog===!0&&Jt.fog!==It||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==vt.numPlanes||Jt.numIntersection!==vt.numIntersection)||Jt.vertexAlphas!==le||Jt.vertexTangents!==me||Jt.morphTargets!==Gt||Jt.morphNormals!==Se||Jt.morphColors!==rn||Jt.morphTargetsCount!==sn||Jt.numLightProbeGrids!==bo(P.state.lightProbeGridArray)?De=!0:(Jt.outputColorSpace!==Ft||Jt.toneMapping!==Ve)&&(_a=!0):(De=!0,Jt.__version=st.version);let ce=Jt.currentProgram;(De===!0||_a===!0)&&(ce=_a===!0?Ao(st,G,ot,Ft,Ve):Wa(st,G,ot),et&&st.isNodeMaterial&&et.onUpdateProgram(st,ce,Jt));let Dr=!1,ui=!1,yi=!1;const ge=ce.getUniforms(),ze=Jt.uniforms;if(Ht.useProgram(ce.program)&&(Dr=!0,ui=!0,yi=!0),st.id!==tt&&(tt=st.id,ui=!0),Dr||gt!==A){Ht.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ge.setValue(Z,"projectionMatrix",A.projectionMatrix),ge.setValue(Z,"viewMatrix",A.matrixWorldInverse);const ln=ge.map.cameraPosition;ln!==void 0&&ln.setValue(Z,tn.setFromMatrixPosition(A.matrixWorld)),Ie.logarithmicDepthBuffer&&ge.setValue(Z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ge.setValue(Z,"isOrthographic",A.isOrthographicCamera===!0),gt!==A&&(gt=A,ui=!0,yi=!0)}if(Jt.needsLights&&(Rn.state.sunShadowMap.length>0&&ge.setValue(Z,"sunShadowMap",Rn.state.sunShadowMap,At),Rn.state.directionalShadowMap.length>0&&ge.setValue(Z,"directionalShadowMap",Rn.state.directionalShadowMap,At),Rn.state.spotShadowMap.length>0&&ge.setValue(Z,"spotShadowMap",Rn.state.spotShadowMap,At),Rn.state.pointShadowMap.length>0&&ge.setValue(Z,"pointShadowMap",Rn.state.pointShadowMap,At)),ot.isSkinnedMesh){ge.setOptional(Z,ot,"bindMatrix"),ge.setOptional(Z,ot,"bindMatrixInverse");const $e=ot.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),ge.setValue(Z,"boneTexture",$e.boneTexture,At))}ot.isBatchedMesh&&(ge.setOptional(Z,ot,"batchingTexture"),ge.setValue(Z,"batchingTexture",ot._matricesTexture,At),ge.setOptional(Z,ot,"batchingIdTexture"),ge.setValue(Z,"batchingIdTexture",ot._indirectTexture,At),ge.setOptional(Z,ot,"batchingColorTexture"),ot._colorsTexture!==null&&ge.setValue(Z,"batchingColorTexture",ot._colorsTexture,At));const jn=pt.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&yt.update(ot,pt,ce),(ui||Jt.receiveShadow!==ot.receiveShadow)&&(Jt.receiveShadow=ot.receiveShadow,ge.setValue(Z,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&G.environment!==null&&(ze.envMapIntensity.value=G.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=bC()),ui){if(ge.setValue(Z,"toneMappingExposure",k.toneMappingExposure),Jt.needsLights&&Pi(ze,yi),It&&st.fog===!0&&wt.refreshFogUniforms(ze,It),wt.refreshMaterialUniforms(ze,st,Ct,Rt,P.state.transmissionRenderTarget[A.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){const $e=L;let ln=0;for(const Mi of P.state.lightProbeGridArray)Mi.texture!==null&&($e.textures[ln]=Mi.texture,$e.min[ln]=Mi.boundingBox.min,$e.max[ln]=Mi.boundingBox.max,$e.resolution[ln]=Mi.resolution,ln++);for(const Mi in $e)$e[Mi].length=ln;ze.probesSH.value=$e.textures,ze.probesMin.value=$e.min,ze.probesMax.value=$e.max,ze.probesResolution.value=$e.resolution}Lc.upload(Z,hs(Jt),ze,At)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Lc.upload(Z,hs(Jt),ze,At),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ge.setValue(Z,"center",ot.center),ge.setValue(Z,"modelViewMatrix",ot.modelViewMatrix),ge.setValue(Z,"normalMatrix",ot.normalMatrix),ge.setValue(Z,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){const $e=st.uniformsGroups;for(let ln=0,Mi=$e.length;ln<Mi;ln++){const Fl=$e[ln];te.update(Fl,ce),te.bind(Fl,ce)}}return ce}function Pi(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Mn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(A,G,pt){const st=at.get(A);st.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),at.get(A.texture).__webglTexture=G,at.get(A.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:pt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const pt=at.get(A);pt.__webglFramebuffer=G,pt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,pt=0){ht=A,Y=G,X=pt;let st=null,ot=!1,It=!1;if(A){const Ft=at.get(A);if(Ft.__useDefaultFramebuffer!==void 0){Ht.bindFramebuffer(Z.FRAMEBUFFER,Ft.__webglFramebuffer),bt.copy(A.viewport),Wt.copy(A.scissor),ne=A.scissorTest,Ht.viewport(bt),Ht.scissor(Wt),Ht.setScissorTest(ne),tt=-1;return}else if(Ft.__webglFramebuffer===void 0)At.setupRenderTarget(A);else if(Ft.__hasExternalTextures)At.rebindTextures(A,at.get(A.texture).__webglTexture,at.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const le=A.depthTexture;if(Ft.__boundDepthTexture!==le){if(le!==null&&at.has(le)&&(A.width!==le.image.width||A.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(A)}}const Vt=A.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(It=!0);const jt=at.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(jt[G])?st=jt[G][pt]:st=jt[G],ot=!0):A.samples>0&&At.useMultisampledRTT(A)===!1?st=at.get(A).__webglMultisampledFramebuffer:Array.isArray(jt)?st=jt[pt]:st=jt,bt.copy(A.viewport),Wt.copy(A.scissor),ne=A.scissorTest}else bt.copy(_t).multiplyScalar(Ct).floor(),Wt.copy(Nt).multiplyScalar(Ct).floor(),ne=ee;if(pt!==0&&(st=dt),Ht.bindFramebuffer(Z.FRAMEBUFFER,st)&&Ht.drawBuffers(A,st),Ht.viewport(bt),Ht.scissor(Wt),Ht.setScissorTest(ne),ot){const Ft=at.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ft.__webglTexture,pt)}else if(It){const Ft=G;for(let Vt=0;Vt<A.textures.length;Vt++){const jt=at.get(A.textures[Vt]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Vt,jt.__webglTexture,pt,Ft)}}else if(A!==null&&pt!==0){const Ft=at.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ft.__webglTexture,pt)}tt=-1};function Ln(A){const G=at.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=Ie.textureFormatReadable(A.format),G.__typeReadable=Ie.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,pt,st,ot,It,Zt,Ft=0){if(!(A&&A.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Zt!==void 0&&(Vt=Vt[Zt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt){Ht.bindFramebuffer(Z.FRAMEBUFFER,Vt);try{const jt=A.textures[Ft],le=jt.format,me=jt.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ft);const Gt=Ln(jt);if(Gt.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-st&&pt>=0&&pt<=A.height-ot&&Z.readPixels(G,pt,st,ot,Ot.convert(le),Ot.convert(me),It)}finally{const jt=ht!==null?at.get(ht).__webglFramebuffer:null;Ht.bindFramebuffer(Z.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(A,G,pt,st,ot,It,Zt,Ft=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Zt!==void 0&&(Vt=Vt[Zt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt)if(G>=0&&G<=A.width-st&&pt>=0&&pt<=A.height-ot){Ht.bindFramebuffer(Z.FRAMEBUFFER,Vt);const jt=A.textures[Ft],le=jt.format,me=jt.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ft);const Gt=Ln(jt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Se),Z.bufferData(Z.PIXEL_PACK_BUFFER,It.byteLength,Z.STREAM_READ),Z.readPixels(G,pt,st,ot,Ot.convert(le),Ot.convert(me),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const rn=ht!==null?at.get(ht).__webglFramebuffer:null;Ht.bindFramebuffer(Z.FRAMEBUFFER,rn);const Ve=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await YE(Z,Ve,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Se),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,It),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Se),Z.deleteSync(Ve),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,pt=0){const st=Math.pow(2,-pt),ot=Math.floor(A.image.width*st),It=Math.floor(A.image.height*st),Zt=G!==null?G.x:0,Ft=G!==null?G.y:0;At.setTexture2D(A,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,pt,0,0,Zt,Ft,ot,It),Ht.unbindTexture()},this.copyTextureToTexture=function(A,G,pt=null,st=null,ot=0,It=0){let Zt,Ft,Vt,jt,le,me,Gt,Se,rn;const Ve=A.isCompressedTexture?A.mipmaps[It]:A.image;if(pt!==null)Zt=pt.max.x-pt.min.x,Ft=pt.max.y-pt.min.y,Vt=pt.isBox3?pt.max.z-pt.min.z:1,jt=pt.min.x,le=pt.min.y,me=pt.isBox3?pt.min.z:0;else{const ge=Math.pow(2,-ot);Zt=Math.floor(Ve.width*ge),Ft=Math.floor(Ve.height*ge),A.isDataArrayTexture?Vt=Ve.depth:A.isData3DTexture?Vt=Math.floor(Ve.depth*ge):Vt=1,jt=0,le=0,me=0}st!==null?(Gt=st.x,Se=st.y,rn=st.z):(Gt=0,Se=0,rn=0);const Ce=Ot.convert(G.format),sn=Ot.convert(G.type);let Jt;G.isData3DTexture?(At.setTexture3D(G,0),Jt=Z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(At.setTexture2DArray(G,0),Jt=Z.TEXTURE_2D_ARRAY):(At.setTexture2D(G,0),Jt=Z.TEXTURE_2D),Ht.activeTexture(Z.TEXTURE0),Ht.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,G.flipY),Ht.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ht.pixelStorei(Z.UNPACK_ALIGNMENT,G.unpackAlignment);const Rn=Ht.getParameter(Z.UNPACK_ROW_LENGTH),De=Ht.getParameter(Z.UNPACK_IMAGE_HEIGHT),_a=Ht.getParameter(Z.UNPACK_SKIP_PIXELS),ce=Ht.getParameter(Z.UNPACK_SKIP_ROWS),Dr=Ht.getParameter(Z.UNPACK_SKIP_IMAGES);Ht.pixelStorei(Z.UNPACK_ROW_LENGTH,Ve.width),Ht.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ve.height),Ht.pixelStorei(Z.UNPACK_SKIP_PIXELS,jt),Ht.pixelStorei(Z.UNPACK_SKIP_ROWS,le),Ht.pixelStorei(Z.UNPACK_SKIP_IMAGES,me);const ui=A.isDataArrayTexture||A.isData3DTexture,yi=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const ge=at.get(A),ze=at.get(G),jn=at.get(ge.__renderTarget),$e=at.get(ze.__renderTarget);Ht.bindFramebuffer(Z.READ_FRAMEBUFFER,jn.__webglFramebuffer),Ht.bindFramebuffer(Z.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let ln=0;ln<Vt;ln++)ui&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,at.get(A).__webglTexture,ot,me+ln),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,at.get(G).__webglTexture,It,rn+ln)),Z.blitFramebuffer(jt,le,jt+Zt,le+Ft,Gt,Se,Gt+Zt,Se+Ft,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ht.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ot!==0||A.isRenderTargetTexture||at.has(A)){const ge=at.get(A),ze=at.get(G);Ht.bindFramebuffer(Z.READ_FRAMEBUFFER,H),Ht.bindFramebuffer(Z.DRAW_FRAMEBUFFER,it);for(let jn=0;jn<Vt;jn++)ui?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ge.__webglTexture,ot,me+jn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ge.__webglTexture,ot),yi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ze.__webglTexture,It,rn+jn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ze.__webglTexture,It),ot!==0?Z.blitFramebuffer(jt,le,jt+Zt,le+Ft,Gt,Se,Gt+Zt,Se+Ft,Z.COLOR_BUFFER_BIT,Z.NEAREST):yi?Z.copyTexSubImage3D(Jt,It,Gt,Se,rn+jn,jt,le,Zt,Ft):Z.copyTexSubImage2D(Jt,It,Gt,Se,jt,le,Zt,Ft);Ht.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else yi?A.isDataTexture||A.isData3DTexture?Z.texSubImage3D(Jt,It,Gt,Se,rn,Zt,Ft,Vt,Ce,sn,Ve.data):G.isCompressedArrayTexture?Z.compressedTexSubImage3D(Jt,It,Gt,Se,rn,Zt,Ft,Vt,Ce,Ve.data):Z.texSubImage3D(Jt,It,Gt,Se,rn,Zt,Ft,Vt,Ce,sn,Ve):A.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,It,Gt,Se,Zt,Ft,Ce,sn,Ve.data):A.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,It,Gt,Se,Ve.width,Ve.height,Ce,Ve.data):Z.texSubImage2D(Z.TEXTURE_2D,It,Gt,Se,Zt,Ft,Ce,sn,Ve);Ht.pixelStorei(Z.UNPACK_ROW_LENGTH,Rn),Ht.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,De),Ht.pixelStorei(Z.UNPACK_SKIP_PIXELS,_a),Ht.pixelStorei(Z.UNPACK_SKIP_ROWS,ce),Ht.pixelStorei(Z.UNPACK_SKIP_IMAGES,Dr),It===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&Z.generateMipmap(Jt),Ht.unbindTexture()},this.initRenderTarget=function(A){at.get(A).__webglFramebuffer===void 0&&At.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?At.setTextureCube(A,0):A.isData3DTexture?At.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?At.setTexture2DArray(A,0):At.setTexture2D(A,0),Ht.unbindTexture()},this.resetState=function(){Y=0,X=0,ht=null,Ht.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=we._getDrawingBufferColorSpace(e),i.unpackColorSpace=we._getUnpackColorSpace()}}const si='"Inter Tight", Inter, "Helvetica Neue", Arial, sans-serif',Un='Inter, "Helvetica Neue", Arial, sans-serif',Si="#0B0B0B",Va="#8A8A8A",wr="#E2E2E2",gS="#F5F5F5",Vc="#0D99FF",RC="#F4EFE6",So=1800,Xp=1125,ai=1500,kc=1700;function Tn(o,e){try{o.letterSpacing=e}catch{}}function Ki(o,e,i,r,u,f){const d=e.split(" ");let h="";for(const g of d){const p=h?`${h} ${g}`:g;o.measureText(p).width>u&&h?(o.fillText(h,i,r),r+=f,h=g):h=p}return h&&(o.fillText(h,i,r),r+=f),r}function om(o,e,i,r,u,f){o.beginPath(),o.moveTo(e+f,i),o.arcTo(e+r,i,e+r,i+u,f),o.arcTo(e+r,i+u,e,i+u,f),o.arcTo(e,i+u,e,i,f),o.arcTo(e,i,e+r,i,f),o.closePath()}function CC(o,e,i,r,u,f,d=.45){const h=e.width/e.height,g=u/f;let p,x,_,v;h>g?(x=f,p=f*h,_=i-(p-u)/2,v=r):(p=u,x=u/h,_=i,v=r-(x-f)*d),o.drawImage(e,_,v,p,x)}function _S(o,e,i,r,u){o.font=`500 34px ${Un}`,Tn(o,"-0.3px");let f=i,d=r;for(const h of e){const g=o.measureText(h).width+56;f+g>u&&f>i&&(f=i,d+=78),om(o,f,d,g,64,16),o.fillStyle=gS,o.fill(),o.strokeStyle=wr,o.lineWidth=2,o.stroke(),o.fillStyle=Si,o.fillText(h,f+28,d+44),f+=g+14}}function vS(o,e){const i=document.createElement("canvas");i.width=o,i.height=e;const r=i.getContext("2d");if(!r)throw new Error("2d canvas unavailable");return r.fillStyle="#FFFFFF",r.fillRect(0,0,o,e),r.textAlign="left",r.textBaseline="alphabetic",{canvas:i,g:r}}function wC(o,e){const{canvas:i,g:r}=vS(So,Xp);return r.strokeStyle=wr,r.lineWidth=2,r.strokeRect(1,1,So-2,Xp-2),o.kind==="steps"?DC(r):o.kind==="life"?UC(r):NC(r,o,e),i}function NC(o,e,i){o.fillStyle=Vc,o.font=`500 28px ${Un}`,Tn(o,"0.4px"),o.fillText(String(i+1).padStart(2,"0"),96,88),o.fillStyle=Va,o.font=`500 32px ${Un}`,Tn(o,"0.2px"),o.fillText(e.kicker??"",96,250),o.fillStyle=Si,o.font=`600 92px ${si}`,Tn(o,"-1.2px"),Ki(o,e.title??e.name,96,370,So-192,100),o.fillStyle="#3A3A3A",o.font=`400 36px ${Un}`,Tn(o,"-0.2px"),Ki(o,e.body??"",96,560,1080,52),e.chips?.length&&_S(o,e.chips,96,Xp-150,So-96)}function DC(o){o.fillStyle=Va,o.font=`500 32px ${Un}`,o.fillText("The review",96,120),o.fillStyle=Si,o.font=`600 84px ${si}`,Tn(o,"-1px"),o.fillText("Scan to ship",96,230),Yp.forEach((i,r)=>{const u=340+r*180;o.fillStyle=wr,o.fillRect(96,u,So-192,2),o.fillStyle=Vc,o.font=`600 36px ${si}`,Tn(o,"0.6px"),o.fillText(i.n,96,u+96),o.fillStyle=Si,o.font=`600 48px ${si}`,o.fillText(i.title,216,u+96),o.fillStyle=Va,o.font=`400 34px ${Un}`,o.fillText(i.body,616,u+92)})}function UC(o){o.fillStyle=Va,o.font=`500 32px ${Un}`,o.fillText("Between releases",96,120),o.fillStyle=Si,o.font=`600 84px ${si}`,Tn(o,"-1px"),o.fillText("Off the desk",96,230),o.fillStyle="#3A3A3A",o.font=`400 34px ${Un}`,Ki(o,"Depth where the work needs it. The rest of the week is not a status report.",96,310,1200,48),Tx.forEach((i,r)=>{const u=So/3,f=80+r*u;o.fillStyle=wr,o.fillRect(f,460,u-48,2),o.fillStyle=Si,o.font=`600 40px ${si}`,Tn(o,"-0.3px"),Ki(o,i.title,f,540,u-70,50),o.fillStyle=Va,o.font=`400 30px ${Un}`,Tn(o,"0px"),Ki(o,i.body,f,680,u-70,44)})}function LC(o,e){const{canvas:i,g:r}=vS(ai,kc);return r.strokeStyle=wr,r.lineWidth=2,r.strokeRect(1,1,ai-2,kc-2),o===0?OC(r,e):o===1?PC(r):o===2?IC(r):FC(r),i}function OC(o,e){const r=ai-144,u=1040;o.save(),om(o,72,72,r,u,28),o.clip(),o.fillStyle=RC,o.fillRect(72,72,r,u),e&&CC(o,e,72,72,r,u,.42),o.restore(),o.fillStyle=Si,o.font=`600 72px ${si}`,Tn(o,"-0.4px"),o.fillText("Hi, I'm Ankit.",72,1240),o.fillStyle=Va,o.font=`500 40px ${Un}`,Tn(o,"-0.2px");const f=Ki(o,Ga,72,1320,ai-144,52);o.font=`500 34px ${Un}`,o.fillText("Pune, India",72,f+8)}function PC(o){o.fillStyle=Si,o.font=`600 64px ${si}`,Tn(o,"-0.6px");let i=Ki(o,"He lives between the lawyers and the engineers.",90,180,ai-180,76);o.fillStyle="#3A3A3A",o.font=`400 34px ${Un}`,Tn(o,"-0.15px"),i=Ki(o,`Ankit Sharma is a ${Ga} at Amdocs in Pune. For more than a decade he has practiced open-source compliance — Protex, Hub, Code Centre, and FOSSology — turning license risk into something a release can ship.`,90,i+36,ai-180,50),i=Ki(o,"He is a Python developer and an intermediate web developer, comfortable with AI-assisted review. Most compliance work stalls between the two sides of a release. He stays in the middle.",90,i+16,ai-180,50),o.fillStyle=Si,o.font=`500 40px ${si}`,Tn(o,"-0.3px"),i=Ki(o,"“The best compliance review is the one developers don’t dread.”",90,i+48,ai-180-20,54),o.fillStyle=Va,o.font=`500 28px ${Un}`,Tn(o,"0.4px"),o.fillText("Depth",90,i+36),_S(o,oE.map(r=>`${r.name} ${r.value}`),90,i+56,ai-90)}function IC(o){[["10+","years in OSS compliance"],["4","companies, each deeper in"],["48h","to answer a release question"]].forEach((r,u)=>{const f=80+u*520;u&&(o.fillStyle=wr,o.fillRect(90,f,ai-180,2)),o.fillStyle=Si,o.font=`600 220px ${si}`,Tn(o,"-4px"),o.fillText(r[0],90,f+300),o.fillStyle=Va,o.font=`500 36px ${Un}`,Tn(o,"-0.2px"),o.textAlign="right";const d=r[1],h=520;o.font=`500 36px ${Un}`,o.measureText(d).width>h&&(o.font=`500 30px ${Un}`),o.fillText(d,ai-90,f+300),o.textAlign="left"})}function FC(o){const r=(kc-144-bc.length*340)/(bc.length-1);bc.forEach((u,f)=>{const d=72+f*(340+r);if(f&&(o.fillStyle=wr,o.fillRect(72,d-r/2,ai-144,2)),u.current){o.strokeStyle=Vc,o.lineWidth=4,o.strokeRect(90,d+18,96,96),o.fillStyle=Si,o.font=`600 64px ${si}`,o.textAlign="center",o.fillText(u.mark,72+132/2,d+132/2+22),o.textAlign="left";const x=[[90,d+18],[186,d+18],[90,d+132-18],[186,d+132-18]];for(const[_,v]of x)o.fillStyle="#FFFFFF",o.fillRect(_-7,v-7,14,14),o.strokeStyle=Vc,o.lineWidth=3,o.strokeRect(_-7,v-7,14,14)}else om(o,72,d,132,132,28),o.fillStyle=gS,o.fill(),o.lineWidth=2,o.strokeStyle=wr,o.stroke(),o.fillStyle=Si,o.font=`600 60px ${si}`,o.textAlign="center",o.fillText(u.mark,72+132/2,d+132/2+22),o.textAlign="left";const h=240;o.fillStyle=Si;const g=ai-72-h;o.font=`600 42px ${si}`,Tn(o,"-0.4px"),o.measureText(u.title).width>g&&(o.font=`600 32px ${si}`),o.fillText(u.title,h,d+52),o.fillStyle=Va,o.font=`500 28px ${Un}`;const p=u.current?`${u.company} · ${u.when} · Current`:`${u.company} · ${u.when}`;o.fillText(p,h,d+96),o.fillStyle="#2A2A2A",o.font=`400 30px ${Un}`,Ki(o,u.body,h,d+156,ai-72-h,42)})}const fo=1.62,Jh=7.6,$h=.9,zC=2.5;function BC(o,e,i,r,u){const f=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let d;try{d=new AC({canvas:o,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return u.current.onFail(),{dispose(){}}}d.outputColorSpace=ii,d.setClearColor(document.documentElement.dataset.theme==="dark"?1315860:16119285);const h=new MutationObserver(()=>{d.setClearColor(document.documentElement.dataset.theme==="dark"?1315860:16119285)});h.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]});const g=new dT,p=new qi(52,1,.3,220);p.rotation.order="YXZ";const x=[];let _=!0,v=0,T={yaw:0,pitch:0},R="",U=!1;const S={x:0,y:fo,z:8,yaw:0,pitch:0};let M=-1,D=!1,z=0,L=0,O=0,P=0,y=0;const N=new UT,nt=new Pe,k=i.querySelector("#sel-hover"),K=i.querySelector("#sel-box"),et=[0,1,2,3].map(()=>{const xt=document.createElement("div");return xt.className="hd",xt.hidden=!0,e.appendChild(xt),xt}),dt=document.createElement("button");dt.type="button",dt.className="go",dt.innerHTML='<span class="go-in">Open <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 8 L8 2 M3.5 2 H8 V6.5"/></svg></span>',dt.hidden=!0,e.appendChild(dt);const H=[],it=new mt,Y=.0032,X=.0018,ht=.92,tt=document.createElement("div");tt.className="way",tt.hidden=!0,tt.setAttribute("aria-hidden","true"),tt.innerHTML='<div class="way-chip"><div class="way-track"><svg class="way-head way-head-l" viewBox="0 0 10 10" aria-hidden="true"><path d="M7 1.2 L2.2 5 L7 8.8"/></svg><svg class="way-head way-head-r" viewBox="0 0 10 10" aria-hidden="true"><path d="M3 1.2 L7.8 5 L3 8.8"/></svg><svg class="way-arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M2.2 1.2 L7.8 5 L2.2 8.8"/></svg></div><span class="way-label">Drag to look</span></div>',e.appendChild(tt);function gt(xt){for(;H.length<xt;){const at=document.createElement("button");at.type="button",at.className="fl";const At=H.length;at.addEventListener("click",C=>{C.stopPropagation();const B=_t()[At];if(!B)return;r.current.focus===B.index&&(r.current.page==="works"?B.group==="work":B.group==="about")?u.current.onOpen(B.group,B.index):u.current.onFrame(B.group,B.index)}),e.appendChild(at),H.push(at)}}dt.addEventListener("click",xt=>{xt.stopPropagation();const at=Nt();at&&u.current.onOpen(at.group,at.index)});function bt(xt){const at=new MT(xt);return at.colorSpace=ii,at.anisotropy=d.capabilities.getMaxAnisotropy(),at.needsUpdate=!0,at}function Wt(xt,at,At,C,E){const B=xt.width/xt.height,ft=E,q=E*B,wt=bt(xt),Ut=new Cr(new Ol(q,ft),new $x({map:wt}));Ut.userData.frame=x.length,g.add(Ut);const ut={mesh:Ut,texture:wt,group:at,index:At,w:q,h:ft,name:C,anchor:{x:0,y:0,z:0,rot:0}};return x.push(ut),ut}function ne(){const xt=Wi(),at=x.filter(ft=>ft.group==="work"),At=x.filter(ft=>ft.group==="about");if(xt){let ft=0;for(const q of at)w(q,{x:ft+q.w/2,y:1.55,z:-8,rot:0}),ft+=q.w+$h;ft=80;for(const q of At)w(q,{x:ft+q.w/2,y:1.85,z:-8,rot:0}),ft+=q.w+.45;return}const C=Math.ceil(at.length/2);let E=-3.2;for(let ft=0;ft<C;ft++){const q=at[ft];E-=q.w/2,w(q,{x:-Jh,y:1.55,z:E,rot:Math.PI/2}),E-=q.w/2+$h}E=-3.2;for(let ft=at.length-1;ft>=C;ft--){const q=at[ft];E-=q.w/2,w(q,{x:Jh,y:1.55,z:E,rot:-Math.PI/2}),E-=q.w/2+$h}const B=3.55;At.forEach((ft,q)=>{w(ft,{x:80+(q-1.5)*B,y:1.9,z:0,rot:0})})}function w(xt,at){xt.anchor=at,xt.mesh.position.set(at.x,at.y,at.z),xt.mesh.rotation.set(0,at.rot,0)}function $(xt,at,At,C=1.62){const E=Math.tan(p.fov*Math.PI/360),B=p.aspect||1,ft=at/2*C/E,q=B<.9?1.34:1.2,wt=xt/2*q/(E*B);return Math.min(At,Math.max(ft,wt))}function Mt(xt,at,At){const C=Wi(),E=x.filter(q=>q.group==="work"),B=x.filter(q=>q.group==="about");if(!At){const q=Mt(xt,at,!0),wt=q.look[0]-q.pos[0],Ut=q.look[2]-q.pos[2],ut=Math.hypot(wt,Ut)||1;return{pos:[q.pos[0]-wt/ut*3.2,q.pos[1],q.pos[2]-Ut/ut*3.2],look:q.look}}if(xt==="about"&&B.length){if(!C&&at<0){const Ut=B[B.length-1].anchor.x-B[0].anchor.x+B[0].w,ut=$(Ut,B[0].h,14,1.28),vt=(B[0].anchor.x+B[B.length-1].anchor.x)/2;return{pos:[vt,fo,ut],look:[vt,1.85,0]}}const q=B[Math.max(0,Math.min(B.length-1,at))]??B[0],wt=$(q.w,q.h,12,1.38);return{pos:[q.anchor.x,fo,q.anchor.z+wt],look:[q.anchor.x,q.anchor.y-.05,q.anchor.z]}}if(xt==="works"&&E.length){if(!C&&at<0){const Pt=E.reduce((F,yt)=>Math.min(F,yt.anchor.z),0);return{pos:[0,fo,4.2],look:[0,1.7,Pt]}}const q=E[Math.max(0,Math.min(E.length-1,at))]??E[0],wt=Math.sin(q.anchor.rot),Ut=Math.cos(q.anchor.rot),ut=C||q.anchor.rot===0?16:Jh-1.35,vt=$(q.w,q.h,ut,q.group==="work"&&q.anchor.rot===0?1.35:1.55);return{pos:[q.anchor.x+wt*vt,fo,q.anchor.z+Ut*vt],look:[q.anchor.x,q.anchor.y-.08,q.anchor.z]}}const ft=xt==="practice"?160:xt==="contact"?220:0;return{pos:[ft,fo,6],look:[ft,1.7,0]}}function Rt(xt,at){const At=at[0]-xt[0],C=at[1]-xt[1],E=at[2]-xt[2];return{yaw:Math.atan2(-At,-E),pitch:Math.atan2(C,Math.hypot(At,E))}}function Ct(){const xt=r.current,at=Mt(xt.page,xt.focus,xt.entered),At=Rt(at.pos,at.look);return{x:at.pos[0],y:at.pos[1],z:at.pos[2],yaw:At.yaw+T.yaw,pitch:At.pitch+T.pitch}}function kt(xt){const at=`${r.current.page}|${r.current.focus}|${r.current.entered}|${Wi()?1:0}`,At=R!==""&&R.split("|")[0]!==at.split("|")[0];at!==R&&(T={yaw:0,pitch:0},R=at);const C=Ct(),B=f||!U||At?1:1-Math.exp(-4.6*xt);S.x+=(C.x-S.x)*B,S.y+=(C.y-S.y)*B,S.z+=(C.z-S.z)*B,S.yaw+=(C.yaw-S.yaw)*B,S.pitch+=(C.pitch-S.pitch)*B,U=!0,p.position.set(S.x,S.y,S.z),p.rotation.set(S.pitch,S.yaw,0)}function Dt(){const xt=o.clientWidth||window.innerWidth,at=o.clientHeight||window.innerHeight;!xt||!at||(d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.setSize(xt,at,!1),p.aspect=xt/at,p.updateProjectionMatrix(),ne())}function _t(){const xt=r.current.page;return xt==="works"?x.filter(at=>at.group==="work"):xt==="about"?x.filter(at=>at.group==="about"):[]}function Nt(){const xt=r.current.page,at=r.current.focus;return at<0?null:xt==="works"?x.find(At=>At.group==="work"&&At.index===at)??null:xt==="about"?x.find(At=>At.group==="about"&&At.index===at)??null:null}function ee(xt){xt.mesh.updateWorldMatrix(!0,!1);const at=xt.w/2,At=xt.h/2,C=[new mt(-at,At,0),new mt(at,At,0),new mt(at,-At,0),new mt(-at,-At,0)],E=o.clientWidth,B=o.clientHeight;return C.map(ft=>{ft.applyMatrix4(xt.mesh.matrixWorld);const q=ft.project(p);return{x:(q.x*.5+.5)*E,y:(-q.y*.5+.5)*B,z:q.z}})}function oe(xt){const at=new mt(Math.sin(xt.anchor.rot),0,Math.cos(xt.anchor.rot)),At=new mt(p.position.x-xt.anchor.x,0,p.position.z-xt.anchor.z);return at.dot(At)>.15}function Ye(){const xt=_t(),at=r.current.entered&&(r.current.page==="works"||r.current.page==="about");gt(xt.length),H.forEach((E,B)=>{if(!at||B>=xt.length){E.hidden=!0;return}const ft=xt[B];if(!oe(ft)){E.hidden=!0;return}const q=ee(ft);if(q.some(vt=>vt.z>1)){E.hidden=!0;return}const wt=Math.atan2(q[1].y-q[0].y,q[1].x-q[0].x),Ut=Math.hypot(q[1].x-q[0].x,q[1].y-q[0].y);if(Ut<28){E.hidden=!0;return}const ut=r.current.focus===ft.index;if(Ut<96&&!ut&&M!==B){E.hidden=!0;return}E.hidden=!1,E.textContent=ft.name,E.classList.toggle("on",ut),E.style.maxWidth=`${Math.max(72,Ut)}px`,E.style.transform=`translate(${q[0].x}px, ${q[0].y}px) rotate(${wt}rad) translateY(-120%)`});const At=at?Nt():null,C=at&&M>=0?xt[M]??null:null;if(tn(K,At),tn(k,C&&C!==At?C:null),At&&oe(At)){const E=ee(At);et.forEach((wt,Ut)=>{wt.hidden=!1,wt.style.transform=`translate(${E[Ut].x}px, ${E[Ut].y}px) translate(-50%, -50%)`});const B=(E[3].x+E[2].x)/2,ft=(E[3].y+E[2].y)/2,q=Math.atan2(E[2].y-E[3].y,E[2].x-E[3].x);dt.hidden=At.group!=="work",dt.style.transform=`translate(${B}px, ${ft}px) rotate(${q}rad) translate(-50%, 12px)`}else et.forEach(E=>{E.hidden=!0}),dt.hidden=!0;se()}function Me(xt,at,At){it.set(xt,at,At),it.project(p);const C=o.clientWidth,E=o.clientHeight;return{x:(it.x*.5+.5)*C,y:(-it.y*.5+.5)*E,z:it.z}}function be(){const xt=x.filter(ut=>ut.group==="work");if(xt.length<2)return null;const at=xt[0].anchor.y,At=(xt[0].anchor.z+xt[1].anchor.z)/2,C=p.rotation.x,E=p.rotation.y,B=Mt("works",-1,!0),ft=Rt(B.pos,B.look);p.rotation.set(ft.pitch,ft.yaw,0),p.updateMatrixWorld();const q=Me(0,at,At),wt=Me(-1.35,at,At),Ut=Me(1.35,at,At);return p.rotation.set(C,E,0),p.updateMatrixWorld(),{mid:q,width:Math.hypot(Ut.x-wt.x,Ut.y-wt.y)}}function se(){const at=r.current.entered&&r.current.page==="works"&&r.current.focus<0&&!Wi()?be():null;if(!at||at.mid.z>1||at.width<88||at.width>460){tt.hidden=!0;return}const At=Math.round(at.width),C=-T.yaw/Y,E=-T.pitch/X,B=At/2,ft=28,q=o.clientWidth-B-16,wt=o.clientHeight-ft-88,Ut=Math.min(q,Math.max(B+16,at.mid.x+C)),ut=Math.min(wt,Math.max(ft+16,at.mid.y+E));tt.hidden=!1,tt.style.width=`${At}px`,tt.style.transform=`translate(${Ut}px, ${ut}px) translate(-50%, -50%)`;const vt=tt.querySelector(".way-arrow");if(!vt)return;if(!(Math.abs(T.yaw)>.02||Math.abs(T.pitch)>.02)){vt.style.animation="",vt.style.left="",vt.style.transform="";return}const F=Math.max(0,At-36),yt=(-T.yaw/ht+1)/2;vt.style.animation="none",vt.style.left=`${8+Math.min(1,Math.max(0,yt))*F}px`,vt.style.transform=T.yaw>=0?"scaleX(-1)":"scaleX(1)"}function tn(xt,at){if(!xt)return;if(!at||!oe(at)){xt.setAttribute("points","");return}const At=ee(at);if(At.some(C=>C.z>1)){xt.setAttribute("points","");return}xt.setAttribute("points",At.map(C=>`${C.x.toFixed(1)},${C.y.toFixed(1)}`).join(" "))}function Ke(xt,at){const At=o.getBoundingClientRect();nt.x=(xt-At.left)/At.width*2-1,nt.y=-((at-At.top)/At.height)*2+1,N.setFromCamera(nt,p);const C=N.intersectObjects(_t().map(B=>B.mesh));if(!C.length)return null;const E=C[0].object.userData.frame;return x[E]??null}function en(xt){r.current.entered&&(r.current.page==="practice"||r.current.page==="contact"||(D=!0,z=0,P=0,L=xt.clientX,O=xt.clientY,o.setPointerCapture?.(xt.pointerId)))}function pn(xt){if(!D){const B=r.current.entered?Ke(xt.clientX,xt.clientY):null,ft=_t();M=B?ft.indexOf(B):-1,o.classList.toggle("pointing",M>=0);return}const at=xt.clientX-L,At=xt.clientY-O;if(L=xt.clientX,O=xt.clientY,z+=Math.abs(at)+Math.abs(At),P+=at,z<6||Wi())return;const C=r.current.page==="works"&&r.current.focus<0;T.yaw-=at*(C?Y:.0024),T.pitch-=At*X;const E=C?ht:.55;T.yaw=Math.max(-E,Math.min(E,T.yaw)),T.pitch=Math.max(-.35,Math.min(.35,T.pitch))}function mn(xt){if(D){if(D=!1,z<8){const at=Ke(xt.clientX,xt.clientY);if(!at)return;r.current.focus===at.index&&(r.current.page==="works"&&at.group==="work"||r.current.page==="about"&&at.group==="about")?u.current.onOpen(at.group,at.index):u.current.onFrame(at.group,at.index);return}Wi()&&Math.abs(P)>36&&u.current.onStep(P<0?1:-1)}}function Z(xt){const at=r.current.page;if(!r.current.entered||at==="practice"||at==="contact"||xt.target?.closest?.(".panel, .note"))return;xt.preventDefault(),y+=xt.deltaY;const At=Math.abs(xt.deltaY)>40?40:80;if(Math.abs(y)<At)return;const C=y>0?1:-1;y=0,u.current.onStep(C)}function yn(){Dt()}let Le=performance.now();function Ie(xt){if(!_)return;const at=Math.min(.05,(xt-Le)/1e3);Le=xt,kt(at),d.render(g,p),Ye(),v=requestAnimationFrame(Ie)}o.addEventListener("pointerdown",en),o.addEventListener("pointermove",pn),window.addEventListener("pointerup",mn),window.addEventListener("wheel",Z,{passive:!1}),window.addEventListener("resize",yn);function Ht(xt){console.error(xt),u.current.onFail()}return(async()=>{try{const xt=await HC();if(await Promise.race([document.fonts.ready,new Promise(B=>window.setTimeout(B,2200))]),!_)return;Al.forEach((B,ft)=>{Wt(wC(B,ft),"work",ft,B.name,zC)}),tp.forEach((B,ft)=>{const q=LC(ft,xt),wt=3.2*(q.height/kc);Wt(q,"about",ft,B,wt)}),Dt();const at=r.current.page,At=r.current.focus,C=Mt(at,At,!1),E=Rt(C.pos,C.look);S.x=C.pos[0],S.y=C.pos[1],S.z=C.pos[2],S.yaw=E.yaw,S.pitch=E.pitch,R=`${at}|${At}|false|${Wi()?1:0}`,v=requestAnimationFrame(Ie)}catch(xt){Ht(xt)}})(),{dispose(){_=!1,cancelAnimationFrame(v),o.removeEventListener("pointerdown",en),o.removeEventListener("pointermove",pn),window.removeEventListener("pointerup",mn),window.removeEventListener("wheel",Z),window.removeEventListener("resize",yn),h.disconnect(),tt.remove();for(const xt of x)xt.texture.dispose(),xt.mesh.geometry.dispose(),xt.mesh.material.dispose();d.dispose(),e.replaceChildren()}}}function HC(){return new Promise(o=>{const e=new Image;e.onload=()=>o(e),e.onerror=()=>o(null),e.src="/portrait.jpg"})}const Wp=W.jsx("svg",{viewBox:"0 0 18 20","aria-hidden":"true",children:W.jsx("path",{d:"M1.2 1.1 1.2 15.6 5.4 12.2 8.5 19.1 11.2 17.8 8.1 11.1 14.6 11.1 Z"})});function GC(){const o=Av(window.location.hash),e=re.useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches),[i,r]=re.useState(o?.page??"about"),[u,f]=re.useState(()=>vl(o?.page??"about")),[d,h]=re.useState(!!o||e.current),[g,p]=re.useState(!o&&!e.current),[x,_]=re.useState(!1),[v,T]=re.useState(!1),[R,U]=re.useState(!1),[S,M]=re.useState(!1),[D,z]=re.useState(o?.caseId??Qn[0].id),[L,O]=re.useState(Wi),[P,y]=re.useState(""),[N,nt]=re.useState(!1),[k,K]=re.useState(()=>document.documentElement.dataset.theme==="dark"?"dark":"light"),et=re.useRef({page:i,focus:u,entered:d});et.current={page:i,focus:u,entered:d};const dt=re.useRef(i);dt.current=i;const H=re.useRef(R);H.current=R;const it=re.useRef(D);it.current=D;const Y=re.useRef(null),X=re.useRef(null),ht=re.useRef(null),tt=re.useRef(null),gt=re.useRef(0),bt=re.useRef({onFrame:()=>{},onOpen:()=>{},onStep:()=>{},onFail:()=>{}}),Wt=re.useRef({enter:()=>{},go:(Dt,_t)=>{},step:Dt=>{}});function ne(){et.current.entered||(_(!0),window.setTimeout(()=>{p(!1),h(!0)},e.current?0:420))}function w(Dt,_t){window.clearTimeout(gt.current),U(!1);const Nt=_t??vl(Dt),ee=()=>{r(Dt),f(Nt);const oe=Dt==="practice"?`#practice/${it.current}`:`#${Dt}`;history.replaceState(null,"",oe)};if(Dt===dt.current){f(Nt);return}if(e.current){ee();return}T(!0),gt.current=window.setTimeout(()=>{ee(),requestAnimationFrame(()=>requestAnimationFrame(()=>T(!1)))},200)}function $(Dt){U(!1);const _t=dt.current;if(_t==="practice"){z(ee=>{const oe=Qn.findIndex(be=>be.id===ee),Ye=Math.max(0,Math.min(Qn.length-1,oe+Dt)),Me=Qn[Ye].id;return history.replaceState(null,"",`#practice/${Me}`),Me});return}if(_t!=="works"&&_t!=="about")return;const Nt=_t==="works"?Al.length:tp.length;f(ee=>{const oe=Wi()?0:-1;return _t==="works"&&Dt>0&&ee===Nt-1?oe:Math.max(oe,Math.min(Nt-1,ee+Dt))})}Wt.current={enter:ne,go:w,step:$},bt.current.onFrame=(Dt,_t)=>f(_t),bt.current.onOpen=(Dt,_t)=>{if(Dt!=="work")return;const Nt=Al[_t]?.dest;Nt&&(Nt.caseId&&(it.current=Nt.caseId,z(Nt.caseId)),w(Nt.page,Nt.focus))},bt.current.onStep=Dt=>$(Dt),bt.current.onFail=()=>{M(!0),h(!0),p(!1)},re.useEffect(()=>{const Dt=Y.current,_t=X.current,Nt=ht.current;if(!Dt||!_t||!Nt||S)return;const ee=BC(Dt,_t,Nt,et,bt);return()=>ee.dispose()},[S]),re.useEffect(()=>{const Dt=()=>{const _t=Av(window.location.hash);_t&&(r(_t.page),h(!0),p(!1),_t.caseId&&z(_t.caseId),f(vl(_t.page)))};return window.addEventListener("hashchange",Dt),()=>window.removeEventListener("hashchange",Dt)},[]),re.useEffect(()=>{const Dt=Nt=>{const ee=Nt.target?.tagName;if(!(ee==="INPUT"||ee==="TEXTAREA"||ee==="SELECT")){if(!et.current.entered){(Nt.key==="Enter"||Nt.key===" ")&&(Nt.preventDefault(),Wt.current.enter());return}if(Nt.key==="Escape"){if(H.current){Mt();return}et.current.page==="practice"||et.current.page==="contact"?Wt.current.go("about"):f(vl(et.current.page));return}(Nt.key==="ArrowRight"||Nt.key==="ArrowDown")&&Wt.current.step(1),(Nt.key==="ArrowLeft"||Nt.key==="ArrowUp")&&Wt.current.step(-1)}},_t=()=>O(Wi());return window.addEventListener("keydown",Dt),window.addEventListener("resize",_t),()=>{window.removeEventListener("keydown",Dt),window.removeEventListener("resize",_t)}},[]),re.useEffect(()=>{document.body.classList.toggle("fine",window.matchMedia("(pointer: fine)").matches&&!S),document.body.classList.toggle("fallback",S);const Dt=ee=>{tt.current?.style.setProperty("--x",`${ee.clientX}px`),tt.current?.style.setProperty("--y",`${ee.clientY}px`),nt(!0)},_t=()=>tt.current?.classList.add("click"),Nt=()=>tt.current?.classList.remove("click");return window.addEventListener("pointermove",Dt),window.addEventListener("pointerdown",_t),window.addEventListener("pointerup",Nt),()=>{document.body.classList.remove("fine","fallback"),window.removeEventListener("pointermove",Dt),window.removeEventListener("pointerdown",_t),window.removeEventListener("pointerup",Nt)}},[S]),re.useEffect(()=>{d&&y(i==="works"?u<0?"Overview of the work":Al[u]?.name??"Works":i==="about"?u<0?"About":tp[u]??"About":i==="practice"?Qn.find(Dt=>Dt.id===D)?.title??"Practice":"Contact")},[d,i,u,D]);function Mt(){U(!1)}function Rt(Dt){document.documentElement.dataset.theme=Dt,document.documentElement.style.colorScheme=Dt,document.querySelector('meta[name="theme-color"]')?.setAttribute("content",Dt==="dark"?"#141414":"#F5F5F5");try{localStorage.setItem("ankit-theme",Dt)}catch{}K(Dt)}const Ct=Tv.find(Dt=>Dt.id===i)?.title??"About",kt=Qn.find(Dt=>Dt.id===D)??Qn[0];return W.jsxs("div",{className:S?"gallery failed":"gallery",children:[W.jsx("canvas",{ref:Y,className:"scene","aria-hidden":S}),W.jsxs("svg",{ref:ht,className:"sel","aria-hidden":"true",children:[W.jsx("polygon",{id:"sel-hover",points:""}),W.jsx("polygon",{id:"sel-box",points:""})]}),W.jsx("div",{ref:X,className:"labels"}),W.jsx("div",{className:v?"veil on":"veil","aria-hidden":"true"}),W.jsxs("button",{className:"brand",type:"button",onClick:()=>w("about",vl("about")),children:["Ankit Sharma ",W.jsxs("span",{children:["/ ",Ct]})]}),W.jsxs("a",{className:d&&(i==="about"||i==="contact")?"mail on":"mail",href:`mailto:${ca}`,children:[W.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[W.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),W.jsx("path",{d:"m4 7 8 6 8-6"})]}),W.jsx("span",{className:"sr",children:"Email Ankit Sharma"})]}),W.jsx("p",{className:"sr","aria-live":"polite",children:P}),W.jsx(qC,{}),S?W.jsx(WC,{}):null,W.jsx(kC,{open:d&&i==="practice"&&!S,studyId:kt.id,onPick:Dt=>{z(Dt),history.replaceState(null,"",`#practice/${Dt}`)}}),W.jsx(XC,{open:d&&i==="contact"&&!S}),W.jsxs("aside",{className:R?"note on":"note","aria-label":"How this works",children:[W.jsx("span",{className:"env-back","aria-hidden":"true"}),W.jsx("div",{className:"slot",children:W.jsxs("div",{className:"letter",children:[W.jsx("h2",{children:"How this works"}),L?W.jsxs("p",{children:[W.jsx("b",{children:"Drag"})," left or right to move from frame to frame. ",W.jsx("b",{children:"Tap"})," a frame to bring it forward."]}):W.jsxs(W.Fragment,{children:[W.jsxs("p",{children:[W.jsx("b",{children:"Scroll"})," or use the ",W.jsx("b",{children:"arrow keys"})," to walk from frame to frame."]}),W.jsxs("p",{children:[W.jsx("b",{children:"Click"})," a frame to step up to it. ",W.jsx("b",{children:"Drag"})," left or right to look along both walls, ",W.jsx("b",{children:"Esc"})," to step back."]})]}),W.jsxs("p",{children:[W.jsx("b",{children:"Open"})," under a frame reads that piece of the practice."]}),W.jsxs("div",{className:"sign",children:[W.jsxs("div",{children:["Ankit Sharma",W.jsx("span",{children:Ga})]}),W.jsx("span",{className:"mark","aria-hidden":"true",children:"A"})]})]})}),W.jsx("div",{className:"env-front",children:W.jsx("button",{className:"note-ok",type:"button",onClick:Mt,children:"Got it"})})]}),W.jsx("nav",{className:"dock","aria-label":"Sections",children:W.jsxs("div",{className:"bar",children:[Tv.map(Dt=>W.jsx("button",{className:"tab",type:"button","aria-current":i===Dt.id?"page":void 0,onClick:()=>w(Dt.id),children:Dt.title},Dt.id)),W.jsx("span",{className:"sep","aria-hidden":"true"}),W.jsx("button",{className:"help",type:"button","aria-label":"How this works",onClick:()=>U(Dt=>!Dt),children:"?"}),W.jsx("button",{className:"help theme",type:"button","aria-pressed":k==="dark","aria-label":k==="dark"?"Switch to light mode":"Switch to dark mode",onClick:()=>Rt(k==="dark"?"light":"dark"),children:k==="dark"?"Light":"Dark"})]})}),g?W.jsx(VC,{leaving:x,onEnter:ne}):null,d&&!S?W.jsxs("div",{ref:tt,className:N?"cur you on":"cur you","aria-hidden":"true",children:[Wp,W.jsx("b",{children:"You"})]}):null]})}function VC({onEnter:o,leaving:e}){const[i,r]=re.useState({w:0,h:0,show:!1}),[u,f]=re.useState(""),[d,h]=re.useState(""),[g,p]=re.useState("name"),[x,_]=re.useState({x:24,y:36}),[v,T]=re.useState({x:0,y:0,on:!1}),[R,U]=re.useState(!1),[S,M]=re.useState(5),D=re.useRef([]),z=re.useRef(o);z.current=o,re.useEffect(()=>{let O=5;const P=window.setInterval(()=>{if(O-=1,O<=0){window.clearInterval(P),z.current();return}M(O)},1e3);return()=>window.clearInterval(P)},[]),re.useEffect(()=>{const O=window.matchMedia("(prefers-reduced-motion: reduce)").matches,P=Math.min(window.innerWidth*.78,920),y=Math.min(Math.max(220,window.innerHeight*.38),380),N=(window.innerWidth-P)/2,nt=(window.innerHeight-y)/2-8,k=(H,it)=>{D.current.push(window.setTimeout(it,H))};if(O){r({w:P,h:y,show:!0}),f("Ankit Sharma"),h(Ga),p("none"),_({x:window.innerWidth*.62,y:window.innerHeight*.58});return}_({x:N,y:nt}),k(240,()=>r({w:0,h:0,show:!0}));const K=performance.now()+320;let et=0;const dt=H=>{const it=Math.min(1,(H-K)/680),Y=1-(1-it)**3;r({w:P*Y,h:y*Y,show:!0}),_({x:N+P*Y,y:nt+y*Y}),it<1&&(et=requestAnimationFrame(dt))};return k(320,()=>{et=requestAnimationFrame(dt)}),k(1120,()=>{p("name"),Ex("Ankit Sharma",38,f,D.current,()=>{p("role"),Ex(Ga,26,h,D.current,()=>{p("none"),U(!0),_({x:window.innerWidth/2,y:window.innerHeight/2}),k(180,()=>U(!1))})})}),()=>{cancelAnimationFrame(et),D.current.forEach(H=>window.clearTimeout(H))}},[]);const L=`${Math.round(i.w)} × ${Math.round(i.h)}`;return W.jsxs("div",{className:e?"intro out":"intro",onClick:o,onPointerMove:O=>T({x:O.clientX,y:O.clientY,on:!0}),children:[W.jsxs("div",{className:i.show?"iframe show":"iframe",style:{width:i.w,height:i.h},"aria-hidden":"true",children:[W.jsx("span",{className:"flabel",children:"Ankit Sharma"}),W.jsx("i",{className:"hd-abs tl"}),W.jsx("i",{className:"hd-abs tr"}),W.jsx("i",{className:"hd-abs bl"}),W.jsx("i",{className:"hd-abs br"}),W.jsxs("div",{className:"itext",children:[W.jsxs("strong",{children:[u,g==="name"?W.jsx("i",{className:"caret"}):null]}),W.jsxs("em",{children:[d,g==="role"?W.jsx("i",{className:"caret"}):null]})]}),i.show?W.jsx("span",{className:"isize",children:L}):null]}),W.jsxs("div",{className:R?"cur ankit click":"cur ankit on",style:{"--x":`${x.x}px`,"--y":`${x.y}px`},children:[Wp,W.jsx("b",{children:"Ankit"})]}),W.jsxs("div",{className:v.on?"cur you on":"cur you",style:{"--x":`${v.x||window.innerWidth*.72}px`,"--y":`${v.y||window.innerHeight*.7}px`},children:[Wp,W.jsx("b",{children:"You"})]}),W.jsx("button",{className:"skip",type:"button","aria-label":`About opens in ${S} seconds`,onClick:O=>{O.stopPropagation(),o()},children:S})]})}function Ex(o,e,i,r,u){let f=0;const d=()=>{f+=1,i(o.slice(0,f)),f<o.length?r.push(window.setTimeout(d,e)):u()};r.push(window.setTimeout(d,e))}function kC({open:o,studyId:e,onPick:i}){const r=Qn.find(d=>d.id===e)??Qn[0],u=Qn.findIndex(d=>d.id===r.id),f=Qn[u+1];return W.jsxs("section",{className:o?"panel on":"panel","aria-label":"Practice",hidden:!o,children:[W.jsx("span",{className:"flabel",children:"Practice"}),W.jsx("i",{className:"hd-abs tl"}),W.jsx("i",{className:"hd-abs tr"}),W.jsx("i",{className:"hd-abs bl"}),W.jsx("i",{className:"hd-abs br"}),W.jsxs("div",{className:"cs",children:[W.jsxs("aside",{className:"idx",children:[W.jsxs("div",{className:"idx-head",children:[W.jsx("h2",{children:"Practice"}),W.jsx("p",{children:"Work you can put on a release checklist."})]}),W.jsx("ul",{className:"list",children:Qn.map(d=>W.jsx("li",{children:W.jsxs("button",{className:"it",type:"button","aria-current":d.id===r.id,onClick:()=>i(d.id),children:[W.jsx("span",{className:"n",children:d.n}),W.jsxs("span",{children:[W.jsx("b",{children:d.title}),W.jsx("small",{children:d.small})]})]})},d.id))})]}),W.jsx("div",{className:"view",children:W.jsxs("article",{className:"case",children:[W.jsxs("div",{className:"eyebrow",children:["Case ",r.n," ",W.jsx("i",{children:r.small})]}),W.jsx("h1",{children:r.title}),W.jsx("p",{className:"lede",children:r.lede}),W.jsx("p",{className:"intro-copy",children:r.intro}),W.jsx("dl",{className:"facts",children:r.facts.map(d=>W.jsxs("div",{children:[W.jsx("dt",{children:d.dt}),W.jsxs("dd",{children:[d.dd,d.small?W.jsx("small",{children:d.small}):null]})]},d.dt))}),W.jsxs("section",{className:"blk",children:[W.jsx("h3",{children:"The work"}),W.jsxs("div",{children:[W.jsx("ul",{className:"pts",children:r.points.map(d=>W.jsx("li",{children:d},d))}),W.jsx("div",{className:"chips",children:r.chips.map(d=>W.jsx("span",{className:"chip",children:d},d))})]})]}),W.jsxs("div",{className:"close-row",children:[W.jsx("p",{children:r.close}),f?W.jsxs("button",{className:"btn",type:"button",onClick:()=>i(f.id),children:["Next · ",f.title]}):W.jsx("a",{className:"btn dark",href:`mailto:${ca}`,children:"Email Ankit"})]}),W.jsx("div",{className:"faq",children:bx.map(d=>W.jsxs("details",{children:[W.jsx("summary",{children:d.q}),W.jsx("p",{children:d.a})]},d.q))})]})})]})]})}function XC({open:o}){const[e,i]=re.useState("time"),r=re.useRef(fE(8)).current,[u,f]=re.useState(r[0]??""),[d,h]=re.useState(bv[0]),[g,p]=re.useState(""),[x,_]=re.useState(""),[v,T]=re.useState(""),[R,U]=re.useState(""),[S,M]=re.useState(""),D=re.useRef(null);re.useEffect(()=>{const O=D.current;if(!O||!o)return;const P=O.querySelector(`[data-v="${e}"]`),y=O.querySelector(".seg-thumb");!P||!y||(y.style.width=`${P.offsetWidth}px`,y.style.transform=`translateX(${P.offsetLeft}px)`)},[e,o]);function z(){const P=`Hello Ankit,

I would like to talk on ${u?`${Ac(u,{weekday:"long",day:"numeric",month:"long"})} at ${d} IST`:d}.

Nothing is booked until this email is sent.
`;window.location.href=`mailto:${ca}?subject=${encodeURIComponent("A time to talk")}&body=${encodeURIComponent(P)}`}function L(O){if(O.preventDefault(),!g.trim()){M("Add your name.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)){M("Add an email like name@site.com.");return}if(!v){M("Pick what you need.");return}M("");const P=`Name: ${g.trim()}
Email: ${x.trim()}
Need: ${v}

${R.trim()}`;window.location.href=`mailto:${ca}?subject=${encodeURIComponent(`Note from ${g.trim()}`)}&body=${encodeURIComponent(P)}`}return W.jsxs("section",{className:o?"panel on":"panel","aria-label":"Contact",hidden:!o,children:[W.jsx("span",{className:"flabel",children:"Contact"}),W.jsx("i",{className:"hd-abs tl"}),W.jsx("i",{className:"hd-abs tr"}),W.jsx("i",{className:"hd-abs bl"}),W.jsx("i",{className:"hd-abs br"}),W.jsxs("div",{className:"c-scroll",children:[W.jsxs("div",{className:"c-head",children:[W.jsxs("div",{children:[W.jsx("h2",{children:"Have a release to clear?"}),W.jsx("p",{children:"Consultations, pre-release clearance, or a Python sprint. Suggest a time, or send a note."})]}),W.jsx("a",{className:"mail-inline",href:`mailto:${ca}`,children:ca})]}),W.jsx("div",{className:"mode",children:W.jsxs("div",{className:"seg",ref:D,role:"tablist","aria-label":"How to get in touch",children:[W.jsx("span",{className:"seg-thumb","aria-hidden":"true"}),W.jsx("button",{type:"button",role:"tab","data-v":"time","aria-selected":e==="time",onClick:()=>i("time"),children:"Suggest a time"}),W.jsx("button",{type:"button",role:"tab","data-v":"note","aria-selected":e==="note",onClick:()=>i("note"),children:"Send a note"})]})}),e==="time"?W.jsxs("div",{className:"time-pane",children:[W.jsx("div",{className:"days",children:r.map(O=>W.jsxs("button",{className:"day",type:"button","aria-pressed":O===u,onClick:()=>f(O),children:[Ac(O,{weekday:"short"}),W.jsx("small",{children:Ac(O,{day:"numeric",month:"short"})})]},O))}),W.jsx("h3",{children:"Time, India Standard Time"}),W.jsx("div",{className:"times",children:bv.map(O=>W.jsx("button",{className:"time",type:"button","aria-pressed":O===d,onClick:()=>h(O),children:O},O))}),W.jsx("button",{className:"send",type:"button",onClick:z,children:"Email this time"}),W.jsxs("p",{className:"hint",children:["This opens your email to ",ca,". Nothing is held on a calendar until you send it. Replies usually land within 48 hours."]})]}):W.jsxs("form",{className:"note-pane",onSubmit:L,children:[W.jsxs("div",{className:"fields",children:[W.jsxs("div",{className:"field",children:[W.jsx("label",{htmlFor:"note-name",children:"Your name"}),W.jsx("input",{id:"note-name",value:g,onChange:O=>p(O.target.value),autoComplete:"name",maxLength:80})]}),W.jsxs("div",{className:"field",children:[W.jsx("label",{htmlFor:"note-email",children:"Your email"}),W.jsx("input",{id:"note-email",value:x,onChange:O=>_(O.target.value),autoComplete:"email",inputMode:"email",maxLength:120})]}),W.jsxs("div",{children:[W.jsx("span",{className:"legend",children:"What do you need"}),W.jsx("div",{className:"needs",style:{marginTop:8},children:lE.map(O=>W.jsx("button",{className:"need",type:"button","aria-pressed":v===O,onClick:()=>T(O),children:O},O))})]}),W.jsxs("div",{className:"field",children:[W.jsx("label",{htmlFor:"note-body",children:"About the release"}),W.jsx("textarea",{id:"note-body",value:R,onChange:O=>U(O.target.value),maxLength:800,placeholder:"What is shipping, and what is in the way"})]})]}),S?W.jsx("p",{className:"err",children:S}):null,W.jsx("button",{className:"send",type:"submit",children:"Send note"}),W.jsx("p",{className:"hint",children:"The note opens in your email app, addressed to Ankit. Pune, India."})]})]})]})}function WC(){return W.jsxs("main",{className:"fallback",children:[W.jsx("img",{className:"hero-img",src:"/portrait.jpg",alt:"Illustrated portrait of Ankit Sharma"}),W.jsx("h1",{children:"Ankit Sharma"}),W.jsxs("p",{className:"role",children:[Ga," · OSS compliance · Pune"]}),W.jsx("p",{children:"This browser could not start the 3D gallery. The same work is here as a page."}),W.jsxs("section",{children:[W.jsx("h2",{children:"About"}),W.jsxs("p",{children:["Ankit Sharma is a ",Ga," at Amdocs, based in Pune. For more than a decade he has practiced open-source compliance — Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology — turning license risk into something a release can ship."]}),W.jsx("p",{children:"“The best compliance review is the one developers don’t dread.”"})]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Experience"}),bc.map(o=>W.jsxs("article",{children:[W.jsx("h3",{children:o.title}),W.jsxs("p",{className:"quiet",children:[o.company," · ",o.when]}),W.jsx("p",{children:o.body})]},o.company))]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Practice"}),Qn.map(o=>W.jsxs("article",{children:[W.jsx("h3",{children:o.title}),W.jsx("p",{children:o.intro})]},o.id)),W.jsx("ol",{children:Yp.map(o=>W.jsxs("li",{children:[W.jsxs("b",{children:[o.title,"."]})," ",o.body]},o.n))})]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Off the desk"}),Tx.map(o=>W.jsxs("article",{children:[W.jsx("h3",{children:o.title}),W.jsx("p",{children:o.body})]},o.title))]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Contact"}),W.jsx("p",{children:W.jsx("a",{href:`mailto:${ca}`,children:ca})}),W.jsx("p",{className:"quiet",children:"Pune, India · replies within 48 hours"})]})]})}function qC(){return W.jsxs("div",{className:"sr",children:[W.jsxs("h1",{children:["Ankit Sharma, ",Ga]}),W.jsxs("p",{children:["Open-source compliance, Python, and AI-assisted review. Pune, India. ",ca,"."]}),Al.map(o=>W.jsxs("p",{children:[o.name,". ",o.body]},o.name)),Qn.map(o=>W.jsxs("p",{children:[o.title,". ",o.intro]},o.id)),bx.map(o=>W.jsxs("p",{children:[o.q," ",o.a]},o.q))]})}function YC(){return W.jsx(GC,{})}sE.createRoot(document.getElementById("root")).render(W.jsx(re.StrictMode,{children:W.jsx(YC,{})}));
