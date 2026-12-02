(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var vh={exports:{}},gl={};var mv;function JM(){if(mv)return gl;mv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return gl.Fragment=e,gl.jsx=i,gl.jsxs=i,gl}var gv;function $M(){return gv||(gv=1,vh.exports=JM()),vh.exports}var W=$M(),Sh={exports:{}},_e={};var _v;function tE(){if(_v)return _e;_v=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),E=Symbol.iterator;function R(C){return C===null||typeof C!="object"?null:(C=E&&C[E]||C["@@iterator"],typeof C=="function"?C:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,M={};function D(C,j,_t){this.props=C,this.context=j,this.refs=M,this.updater=_t||U}D.prototype.isReactComponent={},D.prototype.setState=function(C,j){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,j,"setState")},D.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function z(){}z.prototype=D.prototype;function L(C,j,_t){this.props=C,this.context=j,this.refs=M,this.updater=_t||U}var O=L.prototype=new z;O.constructor=L,x(O,D.prototype),O.isPureReactComponent=!0;var P=Array.isArray;function y(){}var w={H:null,A:null,T:null,S:null},tt=Object.prototype.hasOwnProperty;function k(C,j,_t){var Rt=_t.ref;return{$$typeof:o,type:C,key:j,ref:Rt!==void 0?Rt:null,props:_t}}function Y(C,j){return k(C.type,j,C.props)}function $(C){return typeof C=="object"&&C!==null&&C.$$typeof===o}function lt(C){var j={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(_t){return j[_t]})}var H=/\/+/g;function nt(C,j){return typeof C=="object"&&C!==null&&C.key!=null?lt(""+C.key):j.toString(36)}function q(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(y,y):(C.status="pending",C.then(function(j){C.status==="pending"&&(C.status="fulfilled",C.value=j)},function(j){C.status==="pending"&&(C.status="rejected",C.reason=j)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function X(C,j,_t,Rt,At){var Ht=typeof C;(Ht==="undefined"||Ht==="boolean")&&(C=null);var wt=!1;if(C===null)wt=!0;else switch(Ht){case"bigint":case"string":case"number":wt=!0;break;case"object":switch(C.$$typeof){case o:case e:wt=!0;break;case S:return wt=C._init,X(wt(C._payload),j,_t,Rt,At)}}if(wt)return At=At(C),wt=Rt===""?"."+nt(C,0):Rt,P(At)?(_t="",wt!=null&&(_t=wt.replace(H,"$&/")+"/"),X(At,j,_t,"",function(se){return se})):At!=null&&($(At)&&(At=Y(At,_t+(At.key==null||C&&C.key===At.key?"":(""+At.key).replace(H,"$&/")+"/")+wt)),j.push(At)),1;wt=0;var mt=Rt===""?".":Rt+":";if(P(C))for(var Ct=0;Ct<C.length;Ct++)Rt=C[Ct],Ht=mt+nt(Rt,Ct),wt+=X(Rt,j,_t,Ht,At);else if(Ct=R(C),typeof Ct=="function")for(C=Ct.call(C),Ct=0;!(Rt=C.next()).done;)Rt=Rt.value,Ht=mt+nt(Rt,Ct++),wt+=X(Rt,j,_t,Ht,At);else if(Ht==="object"){if(typeof C.then=="function")return X(q(C),j,_t,Rt,At);throw j=String(C),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return wt}function ft(C,j,_t){if(C==null)return C;var Rt=[],At=0;return X(C,Rt,"","",function(Ht){return j.call(_t,Ht,At++)}),Rt}function J(C){if(C._status===-1){var j=C._result,_t=j();_t.then(function(Rt){(C._status===0||C._status===-1)&&(C._status=1,C._result=Rt,_t.status===void 0&&(_t.status="fulfilled",_t.value=Rt))},function(Rt){(C._status===0||C._status===-1)&&(C._status=2,C._result=Rt,_t.status===void 0&&(_t.status="rejected",_t.reason=Rt))}),C._status===-1&&(C._status=0,C._result=_t)}if(C._status===1)return C._result.default;throw C._result}var ut=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function Et(C){var j=w.T,_t={};_t.types=j!==null?j.types:null,w.T=_t;try{var Rt=C(),At=w.S;At!==null&&At(_t,Rt),typeof Rt=="object"&&Rt!==null&&typeof Rt.then=="function"&&Rt.then(y,ut)}catch(Ht){ut(Ht)}finally{j!==null&&_t.types!==null&&(j.types=_t.types),w.T=j}}function qt(C){var j=w.T;if(j!==null){var _t=j.types;_t===null?j.types=[C]:_t.indexOf(C)===-1&&_t.push(C)}else Et(qt.bind(null,C))}var re={map:ft,forEach:function(C,j,_t){ft(C,function(){j.apply(this,arguments)},_t)},count:function(C){var j=0;return ft(C,function(){j++}),j},toArray:function(C){return ft(C,function(j){return j})||[]},only:function(C){if(!$(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return _e.Activity=_,_e.Children=re,_e.Component=D,_e.Fragment=i,_e.Profiler=u,_e.PureComponent=L,_e.StrictMode=s,_e.Suspense=g,_e.ViewTransition=v,_e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,_e.__COMPILER_RUNTIME={__proto__:null,c:function(C){return w.H.useMemoCache(C)}},_e.addTransitionType=qt,_e.cache=function(C){return function(){return C.apply(null,arguments)}},_e.cacheSignal=function(){return null},_e.cloneElement=function(C,j,_t){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var Rt=x({},C.props),At=C.key;if(j!=null)for(Ht in j.key!==void 0&&(At=""+j.key),j)!tt.call(j,Ht)||Ht==="key"||Ht==="__self"||Ht==="__source"||Ht==="ref"&&j.ref===void 0||(Rt[Ht]=j[Ht]);var Ht=arguments.length-2;if(Ht===1)Rt.children=_t;else if(1<Ht){for(var wt=Array(Ht),mt=0;mt<Ht;mt++)wt[mt]=arguments[mt+2];Rt.children=wt}return k(C.type,At,Rt)},_e.createContext=function(C){return C={$$typeof:d,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},_e.createElement=function(C,j,_t){var Rt,At={},Ht=null;if(j!=null)for(Rt in j.key!==void 0&&(Ht=""+j.key),j)tt.call(j,Rt)&&Rt!=="key"&&Rt!=="__self"&&Rt!=="__source"&&(At[Rt]=j[Rt]);var wt=arguments.length-2;if(wt===1)At.children=_t;else if(1<wt){for(var mt=Array(wt),Ct=0;Ct<wt;Ct++)mt[Ct]=arguments[Ct+2];At.children=mt}if(C&&C.defaultProps)for(Rt in wt=C.defaultProps,wt)At[Rt]===void 0&&(At[Rt]=wt[Rt]);return k(C,Ht,At)},_e.createRef=function(){return{current:null}},_e.forwardRef=function(C){return{$$typeof:h,render:C}},_e.isValidElement=$,_e.lazy=function(C){return{$$typeof:S,_payload:{_status:-1,_result:C},_init:J}},_e.memo=function(C,j){return{$$typeof:m,type:C,compare:j===void 0?null:j}},_e.startTransition=Et,_e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},_e.use=function(C){return w.H.use(C)},_e.useActionState=function(C,j,_t){return w.H.useActionState(C,j,_t)},_e.useCallback=function(C,j){return w.H.useCallback(C,j)},_e.useContext=function(C){return w.H.useContext(C)},_e.useDebugValue=function(){},_e.useDeferredValue=function(C,j){return w.H.useDeferredValue(C,j)},_e.useEffect=function(C,j){return w.H.useEffect(C,j)},_e.useEffectEvent=function(C){return w.H.useEffectEvent(C)},_e.useId=function(){return w.H.useId()},_e.useImperativeHandle=function(C,j,_t){return w.H.useImperativeHandle(C,j,_t)},_e.useInsertionEffect=function(C,j){return w.H.useInsertionEffect(C,j)},_e.useLayoutEffect=function(C,j){return w.H.useLayoutEffect(C,j)},_e.useMemo=function(C,j){return w.H.useMemo(C,j)},_e.useOptimistic=function(C,j){return w.H.useOptimistic(C,j)},_e.useReducer=function(C,j,_t){return w.H.useReducer(C,j,_t)},_e.useRef=function(C){return w.H.useRef(C)},_e.useState=function(C){return w.H.useState(C)},_e.useSyncExternalStore=function(C,j,_t){return w.H.useSyncExternalStore(C,j,_t)},_e.useTransition=function(){return w.H.useTransition()},_e.version="19.3.1",_e}var vv;function qp(){return vv||(vv=1,Sh.exports=tE()),Sh.exports}var ce=qp(),xh={exports:{}},_l={},yh={exports:{}},Mh={};var Sv;function eE(){return Sv||(Sv=1,(function(o){function e(q,X){var ft=q.length;q.push(X);t:for(;0<ft;){var J=ft-1>>>1,ut=q[J];if(0<u(ut,X))q[J]=X,q[ft]=ut,ft=J;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var X=q[0],ft=q.pop();if(ft!==X){q[0]=ft;t:for(var J=0,ut=q.length,Et=ut>>>1;J<Et;){var qt=2*(J+1)-1,re=q[qt],C=qt+1,j=q[C];if(0>u(re,ft))C<ut&&0>u(j,re)?(q[J]=j,q[C]=ft,J=C):(q[J]=re,q[qt]=ft,J=qt);else if(C<ut&&0>u(j,ft))q[J]=j,q[C]=ft,J=C;else break t}}return X}function u(q,X){var ft=q.sortIndex-X.sortIndex;return ft!==0?ft:q.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],m=[],S=1,_=null,v=3,E=!1,R=!1,U=!1,x=!1,M=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function L(q){for(var X=i(m);X!==null;){if(X.callback===null)s(m);else if(X.startTime<=q)s(m),X.sortIndex=X.expirationTime,e(g,X);else break;X=i(m)}}function O(q){if(U=!1,L(q),!R)if(i(g)!==null)R=!0,P||(P=!0,$());else{var X=i(m);X!==null&&nt(O,X.startTime-q)}}var P=!1,y=-1,w=5,tt=-1;function k(){return x?!0:!(o.unstable_now()-tt<w)}function Y(){if(x=!1,P){var q=o.unstable_now();tt=q;var X=!0;try{t:{R=!1,U&&(U=!1,D(y),y=-1),E=!0;var ft=v;try{e:{for(L(q),_=i(g);_!==null&&!(_.expirationTime>q&&k());){var J=_.callback;if(typeof J=="function"){_.callback=null,v=_.priorityLevel;var ut=J(_.expirationTime<=q);if(q=o.unstable_now(),typeof ut=="function"){_.callback=ut,L(q),X=!0;break e}_===i(g)&&s(g),L(q)}else s(g);_=i(g)}if(_!==null)X=!0;else{var Et=i(m);Et!==null&&nt(O,Et.startTime-q),X=!1}}break t}finally{_=null,v=ft,E=!1}X=void 0}}finally{X?$():P=!1}}}var $;if(typeof z=="function")$=function(){z(Y)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,H=lt.port2;lt.port1.onmessage=Y,$=function(){H.postMessage(null)}}else $=function(){M(Y,0)};function nt(q,X){y=M(function(){q(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(q){switch(v){case 1:case 2:case 3:var X=3;break;default:X=v}var ft=v;v=X;try{return q()}finally{v=ft}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(q,X){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var ft=v;v=q;try{return X()}finally{v=ft}},o.unstable_scheduleCallback=function(q,X,ft){var J=o.unstable_now();switch(typeof ft=="object"&&ft!==null?(ft=ft.delay,ft=typeof ft=="number"&&0<ft?J+ft:J):ft=J,q){case 1:var ut=-1;break;case 2:ut=250;break;case 5:ut=1073741823;break;case 4:ut=1e4;break;default:ut=5e3}return ut=ft+ut,q={id:S++,callback:X,priorityLevel:q,startTime:ft,expirationTime:ut,sortIndex:-1},ft>J?(q.sortIndex=ft,e(m,q),i(g)===null&&q===i(m)&&(U?(D(y),y=-1):U=!0,nt(O,ft-J))):(q.sortIndex=ut,e(g,q),R||E||(R=!0,P||(P=!0,$()))),q},o.unstable_shouldYield=k,o.unstable_wrapCallback=function(q){var X=v;return function(){var ft=v;v=X;try{return q.apply(this,arguments)}finally{v=ft}}}})(Mh)),Mh}var xv;function nE(){return xv||(xv=1,yh.exports=eE()),yh.exports}var Eh={exports:{}},Bn={};var yv;function iE(){if(yv)return Bn;yv=1;var o=qp();function e(S){var _="https://react.dev/errors/"+S;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+S+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(S,_,v){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:E==null?null:E===d?d:""+E,children:S,containerInfo:_,implementation:v}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(S,_){if(S==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Bn.browser=function(S){return{$$typeof:f,_reason:S}},Bn.createPortal=function(S,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(S,_,null,v)},Bn.flushSync=function(S){var _=g.T,v=s.p;try{if(g.T=null,s.p=2,S)return S()}finally{g.T=_,s.p=v,s.d.f()}},Bn.preconnect=function(S,_){typeof S=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(S,_))},Bn.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},Bn.preinit=function(S,_){if(typeof S=="string"&&_&&typeof _.as=="string"){var v=_.as,E=m(v,_.crossOrigin),R=typeof _.integrity=="string"?_.integrity:void 0,U=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?s.d.S(S,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:E,integrity:R,fetchPriority:U}):v==="script"&&s.d.X(S,{crossOrigin:E,integrity:R,fetchPriority:U,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Bn.preinitModule=function(S,_){if(typeof S=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=m(_.as,_.crossOrigin);s.d.M(S,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(S)},Bn.preload=function(S,_){if(typeof S=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,E=m(v,_.crossOrigin);s.d.L(S,v,{crossOrigin:E,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Bn.preloadModule=function(S,_){if(typeof S=="string")if(_){var v=m(_.as,_.crossOrigin);s.d.m(S,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(S)},Bn.requestFormReset=function(S){s.d.r(S)},Bn.unstable_batchedUpdates=function(S,_){return S(_)},Bn.useFormState=function(S,_,v){return g.H.useFormState(S,_,v)},Bn.useFormStatus=function(){return g.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var Mv;function aE(){if(Mv)return Eh.exports;Mv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Eh.exports=iE(),Eh.exports}var Ev;function rE(){if(Ev)return _l;Ev=1;var o=nE(),e=qp(),i=aE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){a=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return g(l),t;if(c===r)return g(l),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=l,r=c;else{for(var p=!1,b=l.child;b;){if(b===a){p=!0,a=l,r=c;break}if(b===r){p=!0,r=l,a=c;break}b=b.sibling}if(!p){for(b=c.child;b;){if(b===a){p=!0,a=c,r=l;break}if(b===r){p=!0,r=c,a=l;break}b=b.sibling}if(!p)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function S(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=S(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,r,l,c))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function R(t){var n=[null,null],a=v(t);return a===null||U(n,t,a.child,{foundSelf:!1}),n}function U(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&U(t,n,a.child,r))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,D=null;function z(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function L(t,n,a){return t===a?(D=t,!1):t===n?(D!==null&&(M=t),!0):!1}function O(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var r=0,l=t;l;l=a(l))r++;l=0;for(var c=n;c;c=a(c))l++;for(;0<r-l;)t=a(t),r--;for(;0<l-r;)n=a(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var y=Object.assign,w=Symbol.for("react.element"),tt=Symbol.for("react.transitional.element"),k=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),nt=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),ft=Symbol.for("react.suspense_list"),J=Symbol.for("react.memo"),ut=Symbol.for("react.lazy"),Et=Symbol.for("react.activity"),qt=Symbol.for("react.legacy_hidden"),re=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),_t=Symbol.iterator;function Rt(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var At=Symbol.for("react.client.reference");function Ht(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===At?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Y:return"Fragment";case lt:return"Profiler";case $:return"StrictMode";case X:return"Suspense";case ft:return"SuspenseList";case Et:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case k:return"Portal";case nt:return t.displayName||"Context";case H:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case J:return n=t.displayName||null,n!==null?n:Ht(t.type)||"Memo";case ut:n=t._payload,t=t._init;try{return Ht(t(n))}catch{}}return null}var wt=Array.isArray,mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ct=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},de=[],qe=-1;function De(t){return{current:t}}function Ce(t){0>qe||(t.current=de[qe],de[qe]=null,qe--)}function fe(t,n){qe++,de[qe]=t.current,t.current=n}var rn=De(null),tn=De(null),xt=De(null),bt=De(null);function jt(t,n){switch(fe(xt,n),fe(tn,t),fe(rn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?T_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=T_(n),t=b_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ce(rn),fe(rn,t)}function F(){Ce(rn),Ce(tn),Ce(xt)}function Yt(t){var n=t.memoizedState;n!==null&&(Qs._currentValue=n.memoizedState,fe(bt,t)),n=rn.current;var a=b_(n,t.type);n!==a&&(fe(tn,t),fe(rn,a))}function Gt(t){tn.current===t&&(Ce(rn),Ce(tn)),bt.current===t&&(Ce(bt),Qs._currentValue=se)}var le,ht;function me(t){if(le===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);le=n&&n[1]||"",ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+le+t+ht}var Kt=!1;function Vt(t,n){if(!t||Kt)return"";Kt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Mt=function(){throw Error()};if(Object.defineProperty(Mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Mt,[])}catch(Wt){var Z=Wt}Reflect.construct(t,[],Mt)}else{try{Mt.call()}catch(Wt){Z=Wt}Mt=!1;try{var st=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Mt=!0,new t}finally{Mt&&(st!==void 0?Object.defineProperty(t.prototype,"props",st):delete t.prototype.props)}}}else{try{throw Error()}catch(Wt){Z=Wt}(Mt=t())&&typeof Mt.catch=="function"&&Mt.catch(function(){})}}catch(Wt){if(Wt&&Z&&typeof Wt.stack=="string")return[Wt.stack,Z.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),p=c[0],b=c[1];if(p&&b){var I=p.split(`
`),Q=b.split(`
`);for(l=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Q.length&&!Q[l].includes("DetermineComponentFrameRoot");)l++;if(r===I.length||l===Q.length)for(r=I.length-1,l=Q.length-1;1<=r&&0<=l&&I[r]!==Q[l];)l--;for(;1<=r&&0<=l;r--,l--)if(I[r]!==Q[l]){if(r!==1||l!==1)do if(r--,l--,0>l||I[r]!==Q[l]){var ot=`
`+I[r].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=r&&0<=l);break}}}finally{Kt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?me(a):""}function N(t,n){switch(t.tag){case 26:case 27:case 5:return me(t.type);case 16:return me("Lazy");case 13:return t.child!==n&&n!==null?me("Suspense Fallback"):me("Suspense");case 19:return me("SuspenseList");case 0:case 15:return Vt(t.type,!1);case 11:return Vt(t.type.render,!1);case 1:return Vt(t.type,!0);case 31:return me("Activity");case 30:return me("ViewTransition");default:return""}}function T(t){try{var n="",a=null;do n+=N(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var it=Object.prototype.hasOwnProperty,Dt=o.unstable_scheduleCallback,Tt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,Bt=o.unstable_requestPaint,pt=o.unstable_now,St=o.unstable_getCurrentPriorityLevel,It=o.unstable_ImmediatePriority,B=o.unstable_UserBlockingPriority,vt=o.unstable_NormalPriority,gt=o.unstable_LowPriority,Ft=o.unstable_IdlePriority,Ut=o.log,zt=o.unstable_setDisableYieldValue,ae=null,ue=null;function Nt(t){if(typeof Ut=="function"&&zt(t),ue&&typeof ue.setStrictMode=="function")try{ue.setStrictMode(ae,t)}catch{}}var $t=Math.clz32?Math.clz32:Ge,xe=Math.log,Zt=Math.LN2;function Ge(t){return t>>>=0,t===0?32:31-(xe(t)/Zt|0)|0}var on=256,ui=262144,Nr=4194304;function Oi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function us(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,p=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~c,r!==0?l=Oi(r):(p&=b,p!==0?l=Oi(p):a||(a=b&~t,a!==0&&(l=Oi(a))))):(b=r&~c,b!==0?l=Oi(b):p!==0?l=Oi(p):a||(a=r&~t,a!==0&&(l=Oi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function ka(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Eo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-$t(a),l=1<<r;n|=t[r],a&=~l}return n}function ga(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cs(){var t=Nr;return Nr<<=1,(Nr&62914560)===0&&(Nr=4194304),t}function fs(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Xa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ds(t,n,a,r,l,c){var p=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,Q=t.hiddenUpdates;for(a=p&~a;0<a;){var ot=31-$t(a),Mt=1<<ot;b[ot]=0,I[ot]=-1;var Z=Q[ot];if(Z!==null)for(Q[ot]=null,ot=0;ot<Z.length;ot++){var st=Z[ot];st!==null&&(st.lane&=-536870913)}a&=~Mt}r!==0&&To(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(p&~n))}function To(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-$t(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function bo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-$t(a),l=1<<r;l&n|t[r]&n&&(t[r]|=n),a&=~l}}function Wa(t,n){var a=n&-n;return a=(a&42)!==0?1:Ao(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ao(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function hs(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ro(){var t=Ct.p;return t!==0?t:(t=window.event,t===void 0?32:lv(t.type))}function Il(t,n){var a=Ct.p;try{return Ct.p=t,n()}finally{Ct.p=a}}var Pi=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Pi,Ln="__reactProps$"+Pi,A="__reactContainer$"+Pi,G="__reactEvents$"+Pi,ct="__reactListeners$"+Pi,at="__reactHandles$"+Pi,rt="__reactResources$"+Pi,Lt="__reactMarker$"+Pi,Jt="__reactLoad$"+Pi;function Ot(t){delete t[Mn],delete t[Ln],delete t[ct],delete t[at]}function Xt(t){var n;if(n=t[Mn])return n;for(var a=t.parentNode;a;){if(n=a[A]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=V_(t);t!==null;){if(a=t[Mn])return a;t=V_(t)}return n}t=a,a=t.parentNode}return null}function ee(t){if(t=t[Mn]||t[A]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function he(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function ye(t){var n=t[rt];return n||(n=t[rt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function kt(t){t[Lt]=!0}function Ae(t){t[Jt]=void 0}var ln=new Set,Ye={};function Oe(t,n){un(t,n),un(t+"Capture",n)}function un(t,n){for(Ye[t]=n,t=0;t<n.length;t++)ln.add(n[t])}var ne=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},Fe={};function _a(t){return it.call(Fe,t)?!0:it.call(Rn,t)?!1:ne.test(t)?Fe[t]=!0:(Rn[t]=!0,!1)}var ge=!1;function Dr(){var t=ge;return ge=!1,t}function ci(t,n,a){if(_a(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function yi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function Me(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Ve(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function an(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(p){a=""+p,c.call(this,p)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(p){a=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function fn(t){if(!t._valueTracker){var n=Jn(t)?"checked":"value";t._valueTracker=an(t,n,""+t[n])}}function Mi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Jn(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Fl=/[\n"\\]/g;function Ei(t){return t.replace(Fl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Zc(t,n,a,r,l,c,p,b){t.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.type=p:t.removeAttribute("type"),n!=null?p==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Ve(n)):t.value!==""+Ve(n)&&(t.value=""+Ve(n)):p!=="submit"&&p!=="reset"||t.removeAttribute("value"),n!=null?p==="number"&&t.value==n?Kc(t,Ve(t.value)):Kc(t,Ve(n)):a!=null?Kc(t,Ve(a)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+Ve(b):t.removeAttribute("name")}function hm(t,n,a,r,l,c,p,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){fn(t);return}a=a!=null?""+Ve(a):"",n=n!=null?""+Ve(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(t.name=p),fn(t)}function Kc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ps(t,n,a,r){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Ve(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function pm(t,n,a){if(n!=null&&(n=""+Ve(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Ve(a):""}function mm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(wt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Ve(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),fn(t)}function ms(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var xx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function gm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||xx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function _m(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",ge=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&a[l]!==r&&(gm(t,l,r),ge=!0)}else for(var c in n)n.hasOwnProperty(c)&&gm(t,c,n[c])}function Qc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var yx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Mx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zl(t){return Mx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ki(){}var jc=null;function Jc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var gs=null,_s=null;function vm(t){var n=ee(t);if(n&&(t=n.stateNode)){var a=t[Ln]||null;t:switch(t=n.stateNode,n.type){case"input":if(Zc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ei(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var l=r[Ln]||null;if(!l)throw Error(s(90));Zc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Mi(r)}break t;case"textarea":pm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ps(t,!!a.multiple,n,!1)}}}var $c=!1;function Sm(t,n,a){if($c)return t(n,a);$c=!0;try{var r=t(n);return r}finally{if($c=!1,(gs!==null||_s!==null)&&(zu(),gs&&(n=gs,t=_s,_s=gs=null,vm(n),t)))for(n=0;n<t.length;n++)vm(t[n])}}function Co(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ln]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tf=!1;if(va)try{var wo={};Object.defineProperty(wo,"passive",{get:function(){tf=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{tf=!1}var qa=null,ef=null,Bl=null;function xm(){if(Bl)return Bl;var t,n=ef,a=n.length,r,l="value"in qa?qa.value:qa.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var p=a-t;for(r=1;r<=p&&n[a-r]===l[c-r];r++);return Bl=l.slice(t,1<r?1-r:void 0)}function Hl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Gl(){return!0}function ym(){return!1}function Wn(t){function n(a,r,l,c,p){this._reactName=a,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=p,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Gl:ym,this.isPropagationStopped=ym,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),n}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vl=Wn(Ya),No=y({},Ya,{view:0,detail:0}),Ex=Wn(No),nf,af,Do,kl=y({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(nf=t.screenX-Do.screenX,af=t.screenY-Do.screenY):af=nf=0,Do=t),nf)},movementY:function(t){return"movementY"in t?t.movementY:af}}),Mm=Wn(kl),Tx=y({},kl,{dataTransfer:0}),bx=Wn(Tx),Ax=y({},No,{relatedTarget:0}),rf=Wn(Ax),Rx=y({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),Cx=Wn(Rx),wx=y({},Ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Nx=Wn(wx),Dx=y({},Ya,{data:0}),Em=Wn(Dx),Ux={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Lx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ox={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Px(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ox[t])?!!n[t]:!1}function sf(){return Px}var Ix=y({},No,{key:function(t){if(t.key){var n=Ux[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Lx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sf,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Fx=Wn(Ix),zx=y({},kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tm=Wn(zx),Bx=y({},Ya,{submitter:0}),Hx=Wn(Bx),Gx=y({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sf}),Vx=Wn(Gx),kx=y({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xx=Wn(kx),Wx=y({},kl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),qx=Wn(Wx),Yx=y({},Ya,{newState:0,oldState:0,source:0}),Zx=Wn(Yx),Kx=[9,13,27,32],of=va&&"CompositionEvent"in window,Uo=null;va&&"documentMode"in document&&(Uo=document.documentMode);var Qx=va&&"TextEvent"in window&&!Uo,bm=va&&(!of||Uo&&8<Uo&&11>=Uo),Am=" ",Rm=!1;function Cm(t,n){switch(t){case"keyup":return Kx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var vs=!1;function jx(t,n){switch(t){case"compositionend":return wm(n);case"keypress":return n.which!==32?null:(Rm=!0,Am);case"textInput":return t=n.data,t===Am&&Rm?null:t;default:return null}}function Jx(t,n){if(vs)return t==="compositionend"||!of&&Cm(t,n)?(t=xm(),Bl=ef=qa=null,vs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return bm&&n.locale!=="ko"?null:n.data;default:return null}}var $x={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!$x[t.type]:n==="textarea"}function Dm(t,n,a,r){gs?_s?_s.push(r):_s=[r]:gs=r,n=Xu(n,"onChange"),0<n.length&&(a=new Vl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Lo=null,Oo=null;function ty(t){v_(t,0)}function Xl(t){var n=he(t);if(Mi(n))return t}function Um(t,n){if(t==="change")return n}var Lm=!1;if(va){var lf;if(va){var uf="oninput"in document;if(!uf){var Om=document.createElement("div");Om.setAttribute("oninput","return;"),uf=typeof Om.oninput=="function"}lf=uf}else lf=!1;Lm=lf&&(!document.documentMode||9<document.documentMode)}function Pm(){Lo&&(Lo.detachEvent("onpropertychange",Im),Oo=Lo=null)}function Im(t){if(t.propertyName==="value"&&Xl(Oo)){var n=[];Dm(n,Oo,t,Jc(t)),Sm(ty,n)}}function ey(t,n,a){t==="focusin"?(Pm(),Lo=n,Oo=a,Lo.attachEvent("onpropertychange",Im)):t==="focusout"&&Pm()}function ny(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xl(Oo)}function iy(t,n){if(t==="click")return Xl(n)}function ay(t,n){if(t==="input"||t==="change")return Xl(n)}function ry(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var fi=typeof Object.is=="function"?Object.is:ry;function Po(t,n){if(fi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var l=a[r];if(!it.call(n,l)||!fi(t[l],n[l]))return!1}return!0}function cf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Fm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function zm(t,n){var a=Fm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Fm(a)}}function Bm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Bm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Hm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=cf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=cf(t.document)}return n}function ff(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var sy=va&&"documentMode"in document&&11>=document.documentMode,Ss=null,df=null,Io=null,hf=!1;function Gm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hf||Ss==null||Ss!==cf(r)||(r=Ss,"selectionStart"in r&&ff(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Io&&Po(Io,r)||(Io=r,r=Xu(df,"onSelect"),0<r.length&&(n=new Vl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=Ss)))}function Ur(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var xs={animationend:Ur("Animation","AnimationEnd"),animationiteration:Ur("Animation","AnimationIteration"),animationstart:Ur("Animation","AnimationStart"),transitionrun:Ur("Transition","TransitionRun"),transitionstart:Ur("Transition","TransitionStart"),transitioncancel:Ur("Transition","TransitionCancel"),transitionend:Ur("Transition","TransitionEnd")},pf={},Vm={};va&&(Vm=document.createElement("div").style,"AnimationEvent"in window||(delete xs.animationend.animation,delete xs.animationiteration.animation,delete xs.animationstart.animation),"TransitionEvent"in window||delete xs.transitionend.transition);function Lr(t){if(pf[t])return pf[t];if(!xs[t])return t;var n=xs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Vm)return pf[t]=n[a];return t}var km=Lr("animationend"),Xm=Lr("animationiteration"),Wm=Lr("animationstart"),oy=Lr("transitionrun"),ly=Lr("transitionstart"),uy=Lr("transitioncancel"),qm=Lr("transitionend"),Ym=new Map,mf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mf.push("scrollEnd");function Ii(t,n){Ym.set(t,n),Oe(n,[t])}var cy=0;function Sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Hi.identifierPrefix;var a=cy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Zm(t){if(t==null||typeof t=="string")return t;var n=null,a=Hs;if(a!==null)for(var r=0;r<a.length;r++){var l=t[a[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function xa(t,n){return t=Zm(t),n=Zm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Wl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ti=[],ys=0,gf=0;function ql(){for(var t=ys,n=gf=ys=0;n<t;){var a=Ti[n];Ti[n++]=null;var r=Ti[n];Ti[n++]=null;var l=Ti[n];Ti[n++]=null;var c=Ti[n];if(Ti[n++]=null,r!==null&&l!==null){var p=r.pending;p===null?l.next=l:(l.next=p.next,p.next=l),r.pending=l}c!==0&&Km(a,l,c)}}function Yl(t,n,a,r){Ti[ys++]=t,Ti[ys++]=n,Ti[ys++]=a,Ti[ys++]=r,gf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function _f(t,n,a,r){return Yl(t,n,a,r),Zl(t)}function Or(t,n){return Yl(t,null,null,n),Zl(t)}function Km(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-$t(a),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=a|536870912),c):null}function Zl(t){if(50<al)throw al=0,Fu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ms={};function fy(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,n,a,r){return new fy(t,n,a,r)}function vf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ya(t,n){var a=t.alternate;return a===null?(a=$n(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Qm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Kl(t,n,a,r,l,c){var p=0;if(r=t,typeof r=="function")vf(r)&&(p=1);else if(typeof r=="string")p=BM(t,a,rn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Et:return t=$n(31,a,n,l),t.elementType=Et,t.lanes=c,t;case Y:return Pr(a.children,l,c,n);case $:p=8,l|=24;break;case lt:return t=$n(12,a,n,l|2),t.elementType=lt,t.lanes=c,t;case X:return t=$n(13,a,n,l),t.elementType=X,t.lanes=c,t;case ft:return t=$n(19,a,n,l),t.elementType=ft,t.lanes=c,t;case qt:case C:return t=l|32,t=$n(30,a,n,t),t.elementType=C,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case nt:p=10;break t;case H:p=9;break t;case q:p=11;break t;case J:p=14;break t;case ut:p=16,r=null;break t}p=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=$n(p,a,n,l),n.elementType=t,n.type=r,n.lanes=c,n}function Pr(t,n,a,r){return t=$n(7,t,r,n),t.lanes=a,t}function Sf(t,n,a){return t=$n(6,t,null,n),t.lanes=a,t}function jm(t){var n=$n(18,null,null,0);return n.stateNode=t,n}function xf(t,n,a){return n=$n(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Jm=new WeakMap;function bi(t,n){if(typeof t=="object"&&t!==null){var a=Jm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:T(n)},Jm.set(t,n),n)}return{value:t,source:n,stack:T(n)}}var Es=[],Ts=0,Ql=null,Fo=0,Ai=[],Ri=0,Za=null,Qi=1,ji="";function Ma(t,n){Es[Ts++]=Fo,Es[Ts++]=Ql,Ql=t,Fo=n}function $m(t,n,a){Ai[Ri++]=Qi,Ai[Ri++]=ji,Ai[Ri++]=Za,Za=t;var r=Qi;t=ji;var l=32-$t(r)-1;r&=~(1<<l),a+=1;var c=32-$t(n)+l;if(30<c){var p=l-l%5;c=(r&(1<<p)-1).toString(32),r>>=p,l-=p,Qi=1<<32-$t(n)+l|a<<l|r,ji=c+t}else Qi=1<<c|a<<l|r,ji=t}function jl(t){t.return!==null&&(Ma(t,1),$m(t,1,0))}function yf(t){for(;t===Ql;)Ql=Es[--Ts],Es[Ts]=null,Fo=Es[--Ts],Es[Ts]=null;for(;t===Za;)Za=Ai[--Ri],Ai[Ri]=null,ji=Ai[--Ri],Ai[Ri]=null,Qi=Ai[--Ri],Ai[Ri]=null}function tg(t,n){Ai[Ri++]=Qi,Ai[Ri++]=ji,Ai[Ri++]=Za,Qi=n.id,ji=n.overflow,Za=t}var Cn=null,en=null,Re=!1,Ka=null,Ci=!1,Mf=Error(s(519));function Qa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zo(bi(n,t)),Mf}function eg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Mn]=t,n[Ln]=r,a){case"dialog":Ne("cancel",n),Ne("close",n);break;case"iframe":case"object":case"embed":Ne("load",n);break;case"video":case"audio":for(a=0;a<sl.length;a++)Ne(sl[a],n);break;case"source":Ne("error",n);break;case"img":case"image":case"link":Ne("error",n),Ne("load",n);break;case"details":Ne("toggle",n);break;case"input":Ne("invalid",n),hm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ne("invalid",n);break;case"textarea":Ne("invalid",n),mm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||M_(n.textContent,a)?(r.popover!=null&&(Ne("beforetoggle",n),Ne("toggle",n)),r.onScroll!=null&&Ne("scroll",n),r.onScrollEnd!=null&&Ne("scrollend",n),r.onClick!=null&&(n.onclick=Ki),n=!0):n=!1,n||Qa(t,!0)}function Jl(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:Cn=Cn.return}}function bs(t){if(t!==Cn)return!1;if(!Re)return Jl(t),Re=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Jd(t.type,t.memoizedProps)),a=!a),a&&en&&Qa(t),Jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=G_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=G_(t)}else n===27?(n=en,dr(t.type)?(t=oh,oh=null,en=t):en=n):en=Cn?Ni(t.stateNode.nextSibling):null;return!0}function Ir(){en=Cn=null,Re=!1}function Ef(){var t=Ka;return t!==null&&(ni===null?ni=t:ni.push.apply(ni,t),Ka=null),t}function zo(t){Ka===null?Ka=[t]:Ka.push(t)}var Tf=De(null),Fr=null,Ea=null;function ja(t,n,a){fe(Tf,n._currentValue),n._currentValue=a}function Ta(t){t._currentValue=Tf.current,Ce(Tf)}function $l(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function bf(t,n,a,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var p=l.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=l;for(var I=0;I<n.length;I++)if(b.context===n[I]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),$l(c.return,a,t),r||(p=null);break t}c=b.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(s(341));p.lanes|=a,c=p.alternate,c!==null&&(c.lanes|=a),$l(p,a,t),p=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,p=l.alternate,p!==null&&(p.lanes|=a),$l(l.return,a,t),p=l.child,p=p!==null?p.sibling:null):p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===t){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function zr(t,n,a,r){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(s(387));if(p=p.memoizedProps,p!==null){var b=l.type;fi(l.pendingProps.value,p.value)||(t!==null?t.push(b):t=[b])}}else if(l===bt.current){if(p=l.alternate,p===null)throw Error(s(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Qs):t=[Qs])}l=l.return}return t!==null&&bf(n,t,a,r),n.flags|=262144,t!==null}function tu(t){for(t=t.firstContext;t!==null;){if(!fi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Br(t){Fr=t,Ea=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function On(t){return ng(Fr,t)}function eu(t,n){return Fr===null&&Br(t),ng(t,n)}function ng(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ea===null){if(t===null)throw Error(s(308));Ea=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ea=Ea.next=n;return a}var dy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},hy=o.unstable_scheduleCallback,py=o.unstable_NormalPriority,_n={$$typeof:nt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Af(){return{controller:new dy,data:new Map,refCount:0}}function Bo(t){t.refCount--,t.refCount===0&&hy(py,function(){t.controller.abort()})}function ig(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Ho=null;function my(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Go=null,Rf=0,Hr=0,As=null;function gy(t,n){if(Go===null){var a=Go=[];Rf=0,Hr=kd(),As={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Rf++,n.then(ag,ag),n}function ag(){if(--Rf===0&&(Ho=null,Go!==null)){As!==null&&(As.status="fulfilled");var t=Go;Go=null,Hr=0,As=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function _y(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),r}var rg=mt.S;mt.S=function(t,n){if(j0=pt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&gy(t,n),Ho!==null)for(var a=Xs;a!==null;)ig(a,Ho),a=a.next;if(a=t.types,a!==null){for(var r=Xs;r!==null;)ig(r,a),r=r.next;if(Hr!==0){r=Ho,r===null&&(r=Ho=[]);for(var l=0;l<a.length;l++){var c=a[l];r.indexOf(c)===-1&&r.push(c)}}}rg!==null&&rg(t,n)};var Gr=De(null);function Cf(){var t=Gr.current;return t!==null?t:$e.pooledCache}function nu(t,n){n===null?fe(Gr,Gr.current):fe(Gr,n.pool)}function sg(){var t=Cf();return t===null?null:{parent:_n._currentValue,pool:t}}var Rs=Error(s(460)),wf=Error(s(474)),iu=Error(s(542)),au={then:function(){}};function og(t){return t=t.status,t==="fulfilled"||t==="rejected"}function lg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ki,Ki),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,cg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ki,Ki);else{if(t=$e,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,cg(t),t}throw kr=n,Rs}}function Vr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(kr=a,Rs):a}}var kr=null;function ug(){if(kr===null)throw Error(s(459));var t=kr;return kr=null,t}function cg(t){if(t===Rs||t===iu)throw Error(s(483))}var Cs=null,Vo=0;function ru(t){var n=Vo;return Vo+=1,Cs===null&&(Cs=[]),lg(Cs,t,n)}function Ja(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function su(t,n){throw n.$$typeof===w?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function fg(t){function n(K,V){if(t){var et=K.deletions;et===null?(K.deletions=[V],K.flags|=16):et.push(V)}}function a(K,V){if(!t)return null;for(;V!==null;)n(K,V),V=V.sibling;return null}function r(K){for(var V=new Map;K!==null;)K.key===null?V.set(K.index,K):V.set(K.key,K),K=K.sibling;return V}function l(K,V){return K=ya(K,V),K.index=0,K.sibling=null,K}function c(K,V,et){return K.index=et,t?(et=K.alternate,et!==null?(et=et.index,et<V?(K.flags|=2,V):et):(K.flags|=134217730,V)):(K.flags|=1048576,V)}function p(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function b(K,V,et,yt){return V===null||V.tag!==6?(V=Sf(et,K.mode,yt),V.return=K,V):(V=l(V,et),V.return=K,V)}function I(K,V,et,yt){var te=et.type;return te===Y?(K=ot(K,V,et.props.children,yt,et.key),Ja(K,et),K):V!==null&&(V.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===ut&&Vr(te)===V.type)?(V=l(V,et.props),Ja(V,et),V.return=K,V):(V=Kl(et.type,et.key,et.props,null,K.mode,yt),Ja(V,et),V.return=K,V)}function Q(K,V,et,yt){return V===null||V.tag!==4||V.stateNode.containerInfo!==et.containerInfo||V.stateNode.implementation!==et.implementation?(V=xf(et,K.mode,yt),V.return=K,V):(V=l(V,et.children||[]),V.return=K,V)}function ot(K,V,et,yt,te){return V===null||V.tag!==7?(V=Pr(et,K.mode,yt,te),V.return=K,V):(V=l(V,et),V.return=K,V)}function Mt(K,V,et){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Sf(""+V,K.mode,et),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case tt:return et=Kl(V.type,V.key,V.props,null,K.mode,et),Ja(et,V),et.return=K,et;case k:return V=xf(V,K.mode,et),V.return=K,V;case ut:return V=Vr(V),Mt(K,V,et)}if(wt(V)||Rt(V))return V=Pr(V,K.mode,et,null),V.return=K,V;if(typeof V.then=="function")return Mt(K,ru(V),et);if(V.$$typeof===nt)return Mt(K,eu(K,V),et);su(K,V)}return null}function Z(K,V,et,yt){var te=V!==null?V.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return te!==null?null:b(K,V,""+et,yt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case tt:return et.key===te?I(K,V,et,yt):null;case k:return et.key===te?Q(K,V,et,yt):null;case ut:return et=Vr(et),Z(K,V,et,yt)}if(wt(et)||Rt(et))return te!==null?null:ot(K,V,et,yt,null);if(typeof et.then=="function")return Z(K,V,ru(et),yt);if(et.$$typeof===nt)return Z(K,V,eu(K,et),yt);su(K,et)}return null}function st(K,V,et,yt,te){if(typeof yt=="string"&&yt!==""||typeof yt=="number"||typeof yt=="bigint")return K=K.get(et)||null,b(V,K,""+yt,te);if(typeof yt=="object"&&yt!==null){switch(yt.$$typeof){case tt:return K=K.get(yt.key===null?et:yt.key)||null,I(V,K,yt,te);case k:return K=K.get(yt.key===null?et:yt.key)||null,Q(V,K,yt,te);case ut:return yt=Vr(yt),st(K,V,et,yt,te)}if(wt(yt)||Rt(yt))return K=K.get(et)||null,ot(V,K,yt,te,null);if(typeof yt.then=="function")return st(K,V,et,ru(yt),te);if(yt.$$typeof===nt)return st(K,V,et,eu(V,yt),te);su(V,yt)}return null}function Wt(K,V,et,yt){for(var te=null,Le=null,oe=V,pe=V=0,xn=null;oe!==null&&pe<et.length;pe++){oe.index>pe?(xn=oe,oe=null):xn=oe.sibling;var ze=Z(K,oe,et[pe],yt);if(ze===null){oe===null&&(oe=xn);break}t&&oe&&ze.alternate===null&&n(K,oe),V=c(ze,V,pe),Le===null?te=ze:Le.sibling=ze,Le=ze,oe=xn}if(pe===et.length)return a(K,oe),Re&&Ma(K,pe),te;if(oe===null){for(;pe<et.length;pe++)oe=Mt(K,et[pe],yt),oe!==null&&(V=c(oe,V,pe),Le===null?te=oe:Le.sibling=oe,Le=oe);return Re&&Ma(K,pe),te}for(oe=r(oe);pe<et.length;pe++)xn=st(oe,K,pe,et[pe],yt),xn!==null&&(t&&(ze=xn.alternate,ze!==null&&oe.delete(ze.key===null?pe:ze.key)),V=c(xn,V,pe),Le===null?te=xn:Le.sibling=xn,Le=xn);return t&&oe.forEach(function(_r){return n(K,_r)}),Re&&Ma(K,pe),te}function ie(K,V,et,yt){if(et==null)throw Error(s(151));for(var te=null,Le=null,oe=V,pe=V=0,xn=null,ze=et.next();oe!==null&&!ze.done;pe++,ze=et.next()){oe.index>pe?(xn=oe,oe=null):xn=oe.sibling;var _r=Z(K,oe,ze.value,yt);if(_r===null){oe===null&&(oe=xn);break}t&&oe&&_r.alternate===null&&n(K,oe),V=c(_r,V,pe),Le===null?te=_r:Le.sibling=_r,Le=_r,oe=xn}if(ze.done)return a(K,oe),Re&&Ma(K,pe),te;if(oe===null){for(;!ze.done;pe++,ze=et.next())ze=Mt(K,ze.value,yt),ze!==null&&(V=c(ze,V,pe),Le===null?te=ze:Le.sibling=ze,Le=ze);return Re&&Ma(K,pe),te}for(oe=r(oe);!ze.done;pe++,ze=et.next())ze=st(oe,K,pe,ze.value,yt),ze!==null&&(t&&(xn=ze.alternate,xn!==null&&oe.delete(xn.key===null?pe:xn.key)),V=c(ze,V,pe),Le===null?te=ze:Le.sibling=ze,Le=ze);return t&&oe.forEach(function(jM){return n(K,jM)}),Re&&Ma(K,pe),te}function Te(K,V,et,yt){if(typeof et=="object"&&et!==null&&et.type===Y&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case tt:t:{for(var te=et.key;V!==null;){if(V.key===te){if(te=et.type,te===Y){if(V.tag===7){a(K,V.sibling),yt=l(V,et.props.children),Ja(yt,et),yt.return=K,K=yt;break t}}else if(V.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===ut&&Vr(te)===V.type){a(K,V.sibling),yt=l(V,et.props),Ja(yt,et),yt.return=K,K=yt;break t}a(K,V);break}else n(K,V);V=V.sibling}et.type===Y?(yt=Pr(et.props.children,K.mode,yt,et.key),Ja(yt,et),yt.return=K,K=yt):(yt=Kl(et.type,et.key,et.props,null,K.mode,yt),Ja(yt,et),yt.return=K,K=yt)}return p(K);case k:t:{for(te=et.key;V!==null;){if(V.key===te)if(V.tag===4&&V.stateNode.containerInfo===et.containerInfo&&V.stateNode.implementation===et.implementation){a(K,V.sibling),yt=l(V,et.children||[]),yt.return=K,K=yt;break t}else{a(K,V);break}else n(K,V);V=V.sibling}yt=xf(et,K.mode,yt),yt.return=K,K=yt}return p(K);case ut:return et=Vr(et),Te(K,V,et,yt)}if(wt(et))return Wt(K,V,et,yt);if(Rt(et)){if(te=Rt(et),typeof te!="function")throw Error(s(150));return et=te.call(et),ie(K,V,et,yt)}if(typeof et.then=="function")return Te(K,V,ru(et),yt);if(et.$$typeof===nt)return Te(K,V,eu(K,et),yt);su(K,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,V!==null&&V.tag===6?(a(K,V.sibling),yt=l(V,et),yt.return=K,K=yt):(a(K,V),yt=Sf(et,K.mode,yt),yt.return=K,K=yt),p(K)):a(K,V)}return function(K,V,et,yt){try{Vo=0;var te=Te(K,V,et,yt);return Cs=null,te}catch(oe){if(oe===Rs||oe===iu)throw oe;var Le=$n(29,oe,null,K.mode);return Le.lanes=yt,Le.return=K,Le}}}var Xr=fg(!0),dg=fg(!1),$a=!1;function Nf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Df(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function tr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function er(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(ke&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Zl(t),Km(t,null,a),n}return Yl(t,r,n,a),Zl(t)}function ko(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,bo(t,a)}}function Uf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var p={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=p:c=c.next=p,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Lf=!1;function Xo(){if(Lf){var t=As;if(t!==null)throw t}}function Wo(t,n,a,r){Lf=!1;var l=t.updateQueue;$a=!1;var c=l.firstBaseUpdate,p=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var I=b,Q=I.next;I.next=null,p===null?c=Q:p.next=Q,p=I;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,b=ot.lastBaseUpdate,b!==p&&(b===null?ot.firstBaseUpdate=Q:b.next=Q,ot.lastBaseUpdate=I))}if(c!==null){var Mt=l.baseState;p=0,ot=Q=I=null,b=c;do{var Z=b.lane&-536870913,st=Z!==b.lane;if(st?(Ue&Z)===Z:(r&Z)===Z){Z!==0&&Z===Hr&&(Lf=!0),ot!==null&&(ot=ot.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Wt=t,ie=b;Z=n;var Te=a;switch(ie.tag){case 1:if(Wt=ie.payload,typeof Wt=="function"){Mt=Wt.call(Te,Mt,Z);break t}Mt=Wt;break t;case 3:Wt.flags=Wt.flags&-65537|128;case 0:if(Wt=ie.payload,Z=typeof Wt=="function"?Wt.call(Te,Mt,Z):Wt,Z==null)break t;Mt=y({},Mt,Z);break t;case 2:$a=!0}}Z=b.callback,Z!==null&&(t.flags|=64,st&&(t.flags|=8192),st=l.callbacks,st===null?l.callbacks=[Z]:st.push(Z))}else st={lane:Z,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ot===null?(Q=ot=st,I=Mt):ot=ot.next=st,p|=Z;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;st=b,b=st.next,st.next=null,l.lastBaseUpdate=st,l.shared.pending=null}}while(!0);ot===null&&(I=Mt),l.baseState=I,l.firstBaseUpdate=Q,l.lastBaseUpdate=ot,c===null&&(l.shared.lanes=0),lr|=p,t.lanes=p,t.memoizedState=Mt}}function hg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function pg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)hg(a[t],n)}var nr=De(null),ou=De(0);function mg(t,n){t=wa,fe(ou,t),fe(nr,n),wa=t|n.baseLanes}function Of(){fe(ou,wa),fe(nr,nr.current)}function Pf(){wa=ou.current,Ce(nr),Ce(ou)}var Pn=De(null),Gn=null;function ir(t){var n=t.alternate;fe(In,In.current&1),fe(Pn,t),Gn===null&&(n===null||nr.current!==null||n.memoizedState!==null)&&(Gn=t)}function If(t){fe(In,In.current),fe(Pn,t),Gn===null&&(Gn=t)}function gg(t){t.tag===22?(fe(In,In.current),fe(Pn,t),Gn===null&&(Gn=t)):ar()}function ar(){fe(In,In.current),fe(Pn,Pn.current)}function di(t){Ce(Pn),Gn===t&&(Gn=null),Ce(In)}var In=De(0);function qo(t,n){fe(Pn,Pn.current),fe(In,n)}function Ff(t){Ce(In),Ce(Pn),Gn===t&&(Gn=null)}function lu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||rh(a)||sh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,Ee=null,Je=null,vn=null,uu=!1,ws=!1,Wr=!1,cu=0,Yo=0,Ns=null,vy=0;function dn(){throw Error(s(321))}function zf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!fi(t[a],n[a]))return!1;return!0}function Bf(t,n,a,r,l,c){return ba=c,Ee=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,mt.H=t===null||t.memoizedState===null?$g:t0,Wr=!1,c=a(r,l),Wr=!1,ws&&(c=vg(n,a,r,l)),_g(t),c}function _g(t){mt.H=_u;var n=Je!==null&&Je.next!==null;if(ba=0,vn=Je=Ee=null,uu=!1,Yo=0,Ns=null,n)throw Error(s(300));t===null||Sn||(t=t.dependencies,t!==null&&tu(t)&&(Sn=!0))}function vg(t,n,a,r){Ee=t;var l=0;do{if(ws&&(Ns=null),Yo=0,ws=!1,25<=l)throw Error(s(301));if(l+=1,vn=Je=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}mt.H=Ay,c=n(a,r)}while(ws);return c}function Sy(){var t=mt.H,n=t.useState()[0];return n=typeof n.then=="function"?Zo(n):n,t=t.useState()[0],(Je!==null?Je.memoizedState:null)!==t&&(Ee.flags|=1024),n}function Hf(){var t=cu!==0;return cu=0,t}function Gf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Vf(t){if(uu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}uu=!1}ba=0,vn=Je=Ee=null,ws=!1,Yo=cu=0,Ns=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?Ee.memoizedState=vn=t:vn=vn.next=t,vn}function gn(){if(Je===null){var t=Ee.alternate;t=t!==null?t.memoizedState:null}else t=Je.next;var n=vn===null?Ee.memoizedState:vn.next;if(n!==null)vn=n,Je=t;else{if(t===null)throw Ee.alternate===null?Error(s(467)):Error(s(310));Je=t,t={memoizedState:Je.memoizedState,baseState:Je.baseState,baseQueue:Je.baseQueue,queue:Je.queue,next:null},vn===null?Ee.memoizedState=vn=t:vn=vn.next=t}return vn}function fu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zo(t){var n=Yo;return Yo+=1,Ns===null&&(Ns=[]),t=lg(Ns,t,n),n=Ee,(vn===null?n.memoizedState:vn.next)===null&&(n=n.alternate,mt.H=n===null||n.memoizedState===null?$g:t0),t}function du(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Zo(t);if(t.$$typeof===j)return;if(t.$$typeof===nt)return On(t)}throw Error(s(438,String(t)))}function kf(t){var n=null,a=Ee.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=Ee.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=fu(),Ee.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=re;return n.index++,a}function Aa(t,n){return typeof n=="function"?n(t):n}function hu(t){var n=gn();return Xf(n,Je,t)}function Xf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var p=l.next;l.next=c.next,c.next=p}n.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var b=p=null,I=null,Q=n,ot=!1;do{var Mt=Q.lane&-536870913;if(Mt!==Q.lane?(Ue&Mt)===Mt:(ba&Mt)===Mt){var Z=Q.revertLane;if(Z===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),Mt===Hr&&(ot=!0);else if((ba&Z)===Z){Q=Q.next,Z===Hr&&(ot=!0);continue}else Mt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(b=I=Mt,p=c):I=I.next=Mt,Ee.lanes|=Z,lr|=Z;Mt=Q.action,Wr&&a(c,Mt),c=Q.hasEagerState?Q.eagerState:a(c,Mt)}else Z={lane:Mt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(b=I=Z,p=c):I=I.next=Z,Ee.lanes|=Mt,lr|=Mt;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?p=c:I.next=b,!fi(c,t.memoizedState)&&(Sn=!0,ot&&(a=As,a!==null)))throw a;t.memoizedState=c,t.baseState=p,t.baseQueue=I,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Wf(t){var n=gn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var p=l=l.next;do c=t(c,p.action),p=p.next;while(p!==l);fi(c,n.memoizedState)||(Sn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function Sg(t,n,a){var r=Ee,l=gn(),c=Re;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var p=!fi((Je||l).memoizedState,a);if(p&&(l.memoizedState=a,Sn=!0),l=l.queue,Zf(Mg.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||p||vn!==null&&(vn.memoizedState.tag&1)!==0,Ds(t?9:8,{destroy:void 0},yg.bind(null,r,l,a,n),null),t){if(r.flags|=2048,$e===null)throw Error(s(349));c||(ba&127)!==0||xg(r,n,a)}return a}function xg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=Ee.updateQueue,n===null?(n=fu(),Ee.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function yg(t,n,a,r){n.value=a,n.getSnapshot=r,Eg(n)&&Tg(t)}function Mg(t,n,a){return a(function(){Eg(n)&&Tg(t)})}function Eg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!fi(t,a)}catch{return!0}}function Tg(t){var n=Or(t,2);n!==null&&ii(n,t,2)}function qf(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Wr){Nt(!0);try{a()}finally{Nt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},n}function bg(t,n,a,r){return t.baseState=a,Xf(t,Je,typeof r=="function"?r:Aa)}function xy(t,n,a,r,l){if(gu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){c.listeners.push(p)}};mt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,Ag(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Ag(t,n){var a=n.action,r=n.payload,l=t.state;if(n.isTransition){var c=mt.T,p={};p.types=c!==null?c.types:null,mt.T=p;try{var b=a(l,r),I=mt.S;I!==null&&I(p,b),Rg(t,n,b)}catch(Q){Yf(t,n,Q)}finally{c!==null&&p.types!==null&&(c.types=p.types),mt.T=c}}else try{c=a(l,r),Rg(t,n,c)}catch(Q){Yf(t,n,Q)}}function Rg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Cg(t,n,r)},function(r){return Yf(t,n,r)}):Cg(t,n,a)}function Cg(t,n,a){n.status="fulfilled",n.value=a,wg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Ag(t,a)))}function Yf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,wg(n),n=n.next;while(n!==r)}t.action=null}function wg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Ng(t,n){return n}function Dg(t,n){if(Re){var a=$e.formState;if(a!==null){t:{var r=Ee;if(Re){if(en){e:{for(var l=en,c=Ci;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ni(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){en=Ni(l.nextSibling),r=l.data==="F!";break t}}Qa(r)}r=!1}r&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ng,lastRenderedState:n},a.queue=r,a=Qg.bind(null,Ee,r),r.dispatch=a,r=qf(!1),c=$f.bind(null,Ee,!1,r.queue),r=qn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,a=xy.bind(null,Ee,l,c,a),l.dispatch=a,r.memoizedState=t,[n,a,!1]}function Ug(t){var n=gn();return Lg(n,Je,t)}function Lg(t,n,a){if(n=Xf(t,n,Ng)[0],t=hu(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Zo(n)}catch(p){throw p===Rs?iu:p}else r=n;n=gn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(Ee.flags|=2048,Ds(9,{destroy:void 0},yy.bind(null,l,a),null)),[r,c,t]}function yy(t,n){t.action=n}function Og(t){var n=gn(),a=Je;if(a!==null)return Lg(n,a,t);gn(),n=n.memoizedState,a=gn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Ds(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=Ee.updateQueue,n===null&&(n=fu(),Ee.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Pg(){return gn().memoizedState}function pu(t,n,a,r){var l=qn();Ee.flags|=t,l.memoizedState=Ds(1|n,{destroy:void 0},a,r===void 0?null:r)}function mu(t,n,a,r){var l=gn();r=r===void 0?null:r;var c=l.memoizedState.inst;Je!==null&&r!==null&&zf(r,Je.memoizedState.deps)?l.memoizedState=Ds(n,c,a,r):(Ee.flags|=t,l.memoizedState=Ds(1|n,c,a,r))}function Ig(t,n){pu(8390656,8,t,n)}function Zf(t,n){mu(2048,8,t,n)}function My(t){Ee.flags|=4;var n=Ee.updateQueue;if(n===null)n=fu(),Ee.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Fg(t){var n=gn().memoizedState;return My({ref:n,nextImpl:t}),function(){if((ke&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function zg(t,n){return mu(4,2,t,n)}function Bg(t,n){return mu(4,4,t,n)}function Hg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Gg(t,n,a){a=a!=null?a.concat([t]):null,mu(4,4,Hg.bind(null,n,t),a)}function Kf(){}function Vg(t,n){var a=gn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&zf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function kg(t,n){var a=gn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&zf(n,r[1]))return r[0];if(r=t(),Wr){Nt(!0);try{t()}finally{Nt(!1)}}return a.memoizedState=[r,n],r}function Qf(t,n,a){return a===void 0||(ba&1073741824)!==0&&(Ue&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=$0(),Ee.lanes|=t,lr|=t,a)}function Xg(t,n,a,r){return fi(a,n)?a:nr.current!==null?(t=Qf(t,a,r),fi(t,n)||(Sn=!0),t):(ba&106)===0||(ba&1073741824)!==0&&(Ue&261930)===0?(Sn=!0,t.memoizedState=a):(t=$0(),Ee.lanes|=t,lr|=t,n)}function Wg(t,n,a,r,l){var c=Ct.p;Ct.p=c!==0&&8>c?c:8;var p=mt.T,b={};b.types=p!==null?p.types:null,mt.T=b,$f(t,!1,n,a);try{var I=l(),Q=mt.S;if(Q!==null&&Q(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ot=_y(I,r);Ko(t,n,ot,gi(t))}else Ko(t,n,r,gi(t))}catch(Mt){Ko(t,n,{then:function(){},status:"rejected",reason:Mt},gi())}finally{Ct.p=c,p!==null&&b.types!==null&&(p.types=b.types),mt.T=p}}function Ey(){}function jf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var l=qg(t).queue;Wg(t,l,n,se,a===null?Ey:function(){return Yg(t),a(r)})}function qg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:se},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Yg(t){var n=qg(t);n.next===null&&(n=t.alternate.memoizedState),Ko(t,n.next.queue,{},gi())}function Jf(){return On(Qs)}function Zg(){return gn().memoizedState}function Kg(){return gn().memoizedState}function Ty(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=gi();t=tr(a);var r=er(n,t,a);r!==null&&(ii(r,n,a),ko(r,n,a)),n={cache:Af()},t.payload=n;return}n=n.return}}function by(t,n,a){var r=gi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gu(t)?jg(n,a):(a=_f(t,n,a,r),a!==null&&(ii(a,t,r),Jg(a,n,r)))}function Qg(t,n,a){var r=gi();Ko(t,n,a,r)}function Ko(t,n,a,r){var l={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gu(t))jg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var p=n.lastRenderedState,b=c(p,a);if(l.hasEagerState=!0,l.eagerState=b,fi(b,p))return Yl(t,n,l,0),$e===null&&ql(),!1}catch{}if(a=_f(t,n,l,r),a!==null)return ii(a,t,r),Jg(a,n,r),!0}return!1}function $f(t,n,a,r){if(r={lane:2,revertLane:kd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},gu(t)){if(n)throw Error(s(479))}else n=_f(t,a,r,2),n!==null&&ii(n,t,2)}function gu(t){var n=t.alternate;return t===Ee||n!==null&&n===Ee}function jg(t,n){ws=uu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Jg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,bo(t,a)}}var _u={readContext:On,use:du,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useLayoutEffect:dn,useInsertionEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useSyncExternalStore:dn,useId:dn,useHostTransitionStatus:dn,useFormState:dn,useActionState:dn,useOptimistic:dn,useMemoCache:dn,useCacheRefresh:dn,useEffectEvent:dn},$g={readContext:On,use:du,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:On,useEffect:Ig,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,pu(4194308,4,Hg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return pu(4194308,4,t,n)},useInsertionEffect:function(t,n){pu(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var r=t();if(Wr){Nt(!0);try{t()}finally{Nt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=qn();if(a!==void 0){var l=a(n);if(Wr){Nt(!0);try{a(n)}finally{Nt(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=by.bind(null,Ee,t),[r.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=qf(t);var n=t.queue,a=Qg.bind(null,Ee,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Kf,useDeferredValue:function(t,n){var a=qn();return Qf(a,t,n)},useTransition:function(){var t=qf(!1);return t=Wg.bind(null,Ee,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=Ee,l=qn();if(Re){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),$e===null)throw Error(s(349));(Ue&127)!==0||xg(r,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,Ig(Mg.bind(null,r,c,t),[t]),r.flags|=2048,Ds(9,{destroy:void 0},yg.bind(null,r,c,a,n),null),a},useId:function(){var t=qn(),n=$e.identifierPrefix;if(Re){var a=ji,r=Qi;a=(r&~(1<<32-$t(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=vy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Jf,useFormState:Dg,useActionState:Dg,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=$f.bind(null,Ee,!0,a),a.dispatch=n,[t,n]},useMemoCache:kf,useCacheRefresh:function(){return qn().memoizedState=Ty.bind(null,Ee)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((ke&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},t0={readContext:On,use:du,useCallback:Vg,useContext:On,useEffect:Zf,useImperativeHandle:Gg,useInsertionEffect:zg,useLayoutEffect:Bg,useMemo:kg,useReducer:hu,useRef:Pg,useState:function(){return hu(Aa)},useDebugValue:Kf,useDeferredValue:function(t,n){var a=gn();return Xg(a,Je.memoizedState,t,n)},useTransition:function(){var t=hu(Aa)[0],n=gn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:Sg,useId:Zg,useHostTransitionStatus:Jf,useFormState:Ug,useActionState:Ug,useOptimistic:function(t,n){var a=gn();return bg(a,Je,t,n)},useMemoCache:kf,useCacheRefresh:Kg,useEffectEvent:Fg},Ay={readContext:On,use:du,useCallback:Vg,useContext:On,useEffect:Zf,useImperativeHandle:Gg,useInsertionEffect:zg,useLayoutEffect:Bg,useMemo:kg,useReducer:Wf,useRef:Pg,useState:function(){return Wf(Aa)},useDebugValue:Kf,useDeferredValue:function(t,n){var a=gn();return Je===null?Qf(a,t,n):Xg(a,Je.memoizedState,t,n)},useTransition:function(){var t=Wf(Aa)[0],n=gn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:Sg,useId:Zg,useHostTransitionStatus:Jf,useFormState:Og,useActionState:Og,useOptimistic:function(t,n){var a=gn();return Je!==null?bg(a,Je,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:kf,useCacheRefresh:Kg,useEffectEvent:Fg};function td(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:y({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ed={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=gi(),l=tr(r);l.payload=n,a!=null&&(l.callback=a),n=er(t,l,r),n!==null&&(ii(n,t,r),ko(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=gi(),l=tr(r);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=er(t,l,r),n!==null&&(ii(n,t,r),ko(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=gi(),r=tr(a);r.tag=2,n!=null&&(r.callback=n),n=er(t,r,a),n!==null&&(ii(n,t,a),ko(n,t,a))}};function e0(t,n,a,r,l,c,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,p):n.prototype&&n.prototype.isPureReactComponent?!Po(a,r)||!Po(l,c):!0}function n0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&ed.enqueueReplaceState(n,n.state,null)}function qr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=y({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function i0(t){Wl(t)}function a0(t){console.error(t)}function r0(t){Wl(t)}function vu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function s0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function nd(t,n,a){return a=tr(a),a.tag=3,a.payload={element:null},a.callback=function(){vu(t,n)},a}function o0(t){return t=tr(t),t.tag=3,t}function l0(t,n,a,r){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){s0(n,a,r)}}var p=a.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(t.callback=function(){s0(n,a,r),typeof l!="function"&&(ur===null?ur=new Set([this]):ur.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function Ry(t,n,a,r,l){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&zr(n,a,l,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?Bu():a.alternate===null&&hn===0&&(hn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,r===au?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Hd(t,r,l)),!1;case 22:return a.flags|=65536,r===au?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Hd(t,r,l)),!1}throw Error(s(435,a.tag))}return Hd(t,r,l),Bu(),!1}if(Re)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==Mf&&(t=Error(s(422),{cause:r}),zo(bi(t,a)))):(r!==Mf&&(n=Error(s(423),{cause:r}),zo(bi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=bi(r,a),l=nd(t.stateNode,r,l),Uf(t,l),hn!==4&&(hn=2)),!1;var c=Error(s(520),{cause:r});if(c=bi(c,a),il===null?il=[c]:il.push(c),hn!==4&&(hn=2),n===null)return!0;r=bi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=nd(a.stateNode,r,t),Uf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ur===null||!ur.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=o0(l),l0(l,t,a,r),Uf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var id=Error(s(461)),Sn=!1;function En(t,n,a,r){n.child=t===null?dg(n,null,a,r):Xr(n,t.child,a,r)}function u0(t,n,a,r,l){a=a.render;var c=n.ref;if("ref"in r){var p={};for(var b in r)b!=="ref"&&(p[b]=r[b])}else p=r;return Br(n),r=Bf(t,n,a,p,c,l),b=Hf(),t!==null&&!Sn?(Gf(t,n,l),Ra(t,n,l)):(Re&&b&&jl(n),n.flags|=1,En(t,n,r,l),n.child)}function c0(t,n,a,r,l){if(t===null){var c=a.type;return typeof c=="function"&&!vf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,f0(t,n,c,r,l)):(t=Kl(a.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!fd(t,l)){var p=c.memoizedProps;if(a=a.compare,a=a!==null?a:Po,a(p,r)&&t.ref===n.ref)return Ra(t,n,l)}return n.flags|=1,t=ya(c,r),t.ref=n.ref,t.return=n,n.child=t}function f0(t,n,a,r,l){if(t!==null){var c=t.memoizedProps;if(Po(c,r)&&t.ref===n.ref)if(Sn=!1,n.pendingProps=r=c,fd(t,l))(t.flags&131072)!==0&&(Sn=!0);else return n.lanes=t.lanes,Ra(t,n,l)}return ad(t,n,a,r,l)}function d0(t,n,a,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,n.child=null;return h0(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&nu(n,c!==null?c.cachePool:null),c!==null?mg(n,c):Of(),gg(n);else return r=n.lanes=536870912,h0(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(nu(n,c.cachePool),mg(n,c),ar(),n.memoizedState=null):(t!==null&&nu(n,null),Of(),ar());return En(t,n,l,a),n.child}function Qo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function h0(t,n,a,r,l){var c=Cf();return c=c===null?null:{parent:_n._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&nu(n,null),Of(),gg(n),t!==null&&zr(t,n,r,!0),n.childLanes=l,null}function Su(t,n){return n=xu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function p0(t,n,a){return Xr(n,t.child,null,a),t=Su(n,n.pendingProps),t.flags|=2,di(n),n.memoizedState=null,t}function Cy(t,n,a){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Re){if(r.mode==="hidden")return t=Su(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Qo(null,t);if(If(n),(t=en)?(t=H_(t,Ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:Qi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},a=jm(t),a.return=n,n.child=a,Cn=n,en=null)):t=null,t===null)throw Qa(n);return n.lanes=536870912,null}return Su(n,r)}var c=t.memoizedState;if(c!==null){var p=c.dehydrated;if(If(n),l)if(n.flags&256)n.flags&=-257,n=p0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Sn||zr(t,n,a,!1),l=(a&t.childLanes)!==0,Sn||l){if(nr.current===null){if(r=$e,r!==null&&(p=Wa(r,a),p!==0&&p!==c.retryLane))throw c.retryLane=p,Or(t,p),ii(r,t,p),id;Bu()}n=p0(t,n,a)}else t=c.treeContext,en=Ni(p.nextSibling),Cn=n,Re=!0,Ka=null,Ci=!1,t!==null&&tg(n,t),n=Su(n,r),n.flags|=134221824;return n}return t=ya(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Us(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ad(t,n,a,r,l){return Br(n),a=Bf(t,n,a,r,void 0,l),r=Hf(),t!==null&&!Sn?(Gf(t,n,l),Ra(t,n,l)):(Re&&r&&jl(n),n.flags|=1,En(t,n,a,l),n.child)}function m0(t,n,a,r,l,c){return Br(n),n.updateQueue=null,a=vg(n,r,a,l),_g(t),r=Hf(),t!==null&&!Sn?(Gf(t,n,c),Ra(t,n,c)):(Re&&r&&jl(n),n.flags|=1,En(t,n,a,c),n.child)}function g0(t,n,a,r,l){if(Br(n),n.stateNode===null){var c=Ms,p=a.contextType;typeof p=="object"&&p!==null&&(c=On(p)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=ed,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Nf(n),p=a.contextType,c.context=typeof p=="object"&&p!==null?On(p):Ms,c.state=n.memoizedState,p=a.getDerivedStateFromProps,typeof p=="function"&&(td(n,a,p,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(p=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),p!==c.state&&ed.enqueueReplaceState(c,c.state,null),Wo(n,r,c,l),Xo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,I=qr(a,b);c.props=I;var Q=c.context,ot=a.contextType;p=Ms,typeof ot=="object"&&ot!==null&&(p=On(ot));var Mt=a.getDerivedStateFromProps;ot=typeof Mt=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,ot||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||Q!==p)&&n0(n,c,r,p),$a=!1;var Z=n.memoizedState;c.state=Z,Wo(n,r,c,l),Xo(),Q=n.memoizedState,b||Z!==Q||$a?(typeof Mt=="function"&&(td(n,a,Mt,r),Q=n.memoizedState),(I=$a||e0(n,a,I,r,Z,Q,p))?(ot||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),c.props=r,c.state=Q,c.context=p,r=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Df(t,n),p=n.memoizedProps,ot=qr(a,p),c.props=ot,Mt=n.pendingProps,Z=c.context,Q=a.contextType,I=Ms,typeof Q=="object"&&Q!==null&&(I=On(Q)),b=a.getDerivedStateFromProps,(Q=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==Mt||Z!==I)&&n0(n,c,r,I),$a=!1,Z=n.memoizedState,c.state=Z,Wo(n,r,c,l),Xo();var st=n.memoizedState;p!==Mt||Z!==st||$a||t!==null&&t.dependencies!==null&&tu(t.dependencies)?(typeof b=="function"&&(td(n,a,b,r),st=n.memoizedState),(ot=$a||e0(n,a,ot,r,Z,st,I)||t!==null&&t.dependencies!==null&&tu(t.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,st,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,st,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=st),c.props=r,c.state=st,c.context=I,r=ot):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Us(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Xr(n,t.child,null,l),n.child=Xr(n,null,a,l)):En(t,n,a,l),n.memoizedState=c.state,t=n.child):t=Ra(t,n,l),t}function _0(t,n,a,r){return Ir(),n.flags|=256,En(t,n,a,r),n.child}var rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sd(t){return{baseLanes:t,cachePool:sg()}}function od(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=mi),t}function v0(t,n,a){var r=n.pendingProps,l=!1,c=(n.flags&128)!==0,p;if((p=c)||(p=t!==null&&t.memoizedState===null?!1:(In.current&2)!==0),p&&(l=!0,n.flags&=-129),p=(n.flags&32)!==0,n.flags&=-33,t===null){if(Re){if(l?ir(n):ar(),(t=en)?(t=H_(t,Ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:Qi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},a=jm(t),a.return=n,n.child=a,Cn=n,en=null)):t=null,t===null)throw Qa(n);return sh(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,l?(ar(),l=n.mode,c=xu({mode:"hidden",children:c},l),r=Pr(r,l,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=sd(a),r.childLanes=od(t,p,a),n.memoizedState=rd,Qo(null,r)):(ir(n),ld(n,c))}var b=t.memoizedState;if(b!==null){var I=b.dehydrated;if(I!==null)return wy(t,n,c,p,r,I,b,a)}return l?(ar(),l=r.fallback,c=n.mode,b=t.child,I=b.sibling,r=ya(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,I!==null?l=ya(I,l):(l=Pr(l,c,a,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Qo(null,r),r=n.child,l=t.child.memoizedState,l===null?l=sd(a):(c=l.cachePool,c!==null?(b=_n._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=sg(),l={baseLanes:l.baseLanes|a,cachePool:c}),r.memoizedState=l,r.childLanes=od(t,p,a),n.memoizedState=rd,Qo(t.child,r)):(ir(n),a=t.child,t=a.sibling,a=ya(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(p=n.deletions,p===null?(n.deletions=[t],n.flags|=16):p.push(t)),n.child=a,n.memoizedState=null,a)}function ld(t,n){return n=xu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function xu(t,n){return t=$n(22,t,null,n),t.lanes=0,t}function yu(t,n,a){return Xr(n,t.child,null,a),t=ld(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function wy(t,n,a,r,l,c,p,b){if(a)return n.flags&256?(ir(n),n.flags&=-257,yu(t,n,b)):n.memoizedState!==null?(ar(),n.child=t.child,n.flags|=128,null):(ar(),c=l.fallback,p=n.mode,l=xu({mode:"visible",children:l.children},p),c=Pr(c,p,b,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Xr(n,t.child,null,b),l=n.child,l.memoizedState=sd(b),l.childLanes=od(t,r,b),n.memoizedState=rd,Qo(null,l));if(ir(n),sh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,zo({value:l,source:null,stack:null})),yu(t,n,b)}if(Sn||zr(t,n,b,!1),r=(b&t.childLanes)!==0,Sn||r){if(nr.current!==null)return yu(t,n,b);if(r=$e,r!==null&&(l=Wa(r,b),l!==0&&l!==p.retryLane))throw p.retryLane=l,Or(t,l),ii(r,t,l),id;return rh(c)||Bu(),yu(t,n,b)}return rh(c)?(n.flags|=192,n.child=t.child,null):(t=p.treeContext,en=Ni(c.nextSibling),Cn=n,Re=!0,Ka=null,Ci=!1,t!==null&&tg(n,t),n=ld(n,l.children),n.flags|=134221824,n)}function S0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),$l(t.return,n,a)}function x0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&lu(a)===null&&(n=t),t=t.sibling}return n}function Mu(t,n,a,r,l,c){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:l,treeForkCount:c}:(p.isBackwards=n,p.rendering=null,p.renderingStartTime=0,p.last=r,p.tail=a,p.tailMode=l,p.treeForkCount=c)}function ud(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function cd(t,n,a){var r=n.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var p=In.current;if(n.flags&128)return qo(n,p),null;var b=(p&2)!==0;if(b?(p=p&1|2,n.flags|=128):p&=1,qo(n,p),l==="backwards"&&t!==null?(ud(t),En(t,n,r,a),ud(t)):En(t,n,r,a),r=Re?Fo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&S0(t,a,n);else if(t.tag===19)S0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=x0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,ud(n)),Mu(n,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&lu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Mu(n,!0,a,null,c,r);break;case"together":Mu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=x0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),Mu(n,!1,l,a,c,r)}return n.child}function y0(t,n,a){var r=n.pendingProps;return ja(n,n.type,r.value),En(t,n,r.children,a),n.child}function Ra(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),lr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(zr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ya(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ya(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function fd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&tu(t)))}function Ny(t,n,a){switch(n.tag){case 3:jt(n,n.stateNode.containerInfo),ja(n,_n,t.memoizedState.cache),Ir();break;case 27:case 5:Yt(n);break;case 4:jt(n,n.stateNode.containerInfo);break;case 10:ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,If(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ir(n),n.flags|=128,null;r=zr(t,n,a,!1);var l=n.child.childLanes;return r||(a&l)!==0?v0(t,n,a):(ir(n),t=Ra(t,n,a),t!==null?t.sibling:null)}ir(n);break;case 19:if(n.flags&128)return cd(t,n,a);if(l=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(zr(t,n,a,!1),r=(a&n.childLanes)!==0),l){if(r)return cd(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),qo(n,In.current),r)break;return null;case 22:return n.lanes=0,d0(t,n,a,n.pendingProps);case 24:ja(n,_n,t.memoizedState.cache)}return Ra(t,n,a)}function M0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Sn=!0;else{if(!fd(t,a)&&(n.flags&128)===0)return Sn=!1,Ny(t,n,a);Sn=(t.flags&131072)!==0}else Sn=!1,Re&&(n.flags&1048576)!==0&&$m(n,Fo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Vr(n.elementType),n.type=t,typeof t=="function")vf(t)?(r=qr(t,r),n.tag=1,n=g0(null,n,t,r,a)):(n.tag=0,n=ad(null,n,t,r,a));else{if(t!=null){var l=t.$$typeof;if(l===q){n.tag=11,n=u0(null,n,t,r,a);break t}else if(l===J){n.tag=14,n=c0(null,n,t,r,a);break t}else if(l===nt){n.tag=10,n.type=t,n=y0(null,n,a);break t}}throw n=Ht(t)||t,Error(s(306,n,""))}}return n;case 0:return ad(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,l=qr(r,n.pendingProps),g0(t,n,r,l,a);case 3:t:{if(jt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;l=c.element,Df(t,n),Wo(n,r,null,a);var p=n.memoizedState;if(r=p.cache,ja(n,_n,r),r!==c.cache&&bf(n,[_n],a,!0),Xo(),r=p.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:p.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=_0(t,n,r,a);break t}else if(r!==l){l=bi(Error(s(424)),n),zo(l),n=_0(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,en=Ni(t.firstChild),Cn=n,Re=!0,Ka=null,Ci=!0,a=dg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ir(),r===l){n=Ra(t,n,a);break t}En(t,n,r,a)}n=n.child}return n;case 26:return Us(t,n),t===null?(a=Y_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Re||(n.stateNode=A_(n.type,n.pendingProps,xt.current,n)):n.memoizedState=Y_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Yt(n),t===null&&Re&&(r=n.stateNode=k_(n.type,n.pendingProps,xt.current),Cn=n,Ci=!0,l=en,dr(n.type)?(oh=l,en=Ni(r.firstChild)):en=l),En(t,n,n.pendingProps.children,a),Us(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Re&&((l=r=en)&&(r=TM(r,n.type,n.pendingProps,Ci),r!==null?(n.stateNode=r,Cn=n,en=Ni(r.firstChild),Ci=!1,l=!0):l=!1),l||Qa(n)),Yt(n),l=n.type,c=n.pendingProps,p=t!==null?t.memoizedProps:null,r=c.children,Jd(l,c)?r=null:p!==null&&Jd(l,p)&&(n.flags|=32),n.memoizedState!==null&&(l=Bf(t,n,Sy,null,null,a),Qs._currentValue=l),Us(t,n),En(t,n,r,a),n.child;case 6:return t===null&&Re&&((t=a=en)&&(a=bM(a,n.pendingProps,Ci),a!==null?(n.stateNode=a,Cn=n,en=null,t=!0):t=!1),t||Qa(n)),null;case 13:return v0(t,n,a);case 4:return jt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Xr(n,null,r,a):En(t,n,r,a),n.child;case 11:return u0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Us(t,n),En(t,n,r,a),n.child;case 8:return En(t,n,n.pendingProps.children,a),n.child;case 12:return En(t,n,n.pendingProps.children,a),n.child;case 10:return y0(t,n,a);case 9:return l=n.type._context,r=n.pendingProps.children,Br(n),l=On(l),r=r(l),n.flags|=1,En(t,n,r,a),n.child;case 14:return c0(t,n,n.type,n.pendingProps,a);case 15:return f0(t,n,n.type,n.pendingProps,a);case 19:return cd(t,n,a);case 31:return Cy(t,n,a);case 22:return d0(t,n,a,n.pendingProps);case 24:return Br(n),r=On(_n),t===null?(l=Cf(),l===null&&(l=$e,c=Af(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:r,cache:l},Nf(n),ja(n,_n,l)):((t.lanes&a)!==0&&(Df(t,n),Wo(n,null,null,a),Xo()),l=t.memoizedState,c=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),ja(n,_n,r)):(r=c.cache,ja(n,_n,r),r!==l.cache&&bf(n,[_n],a,!0))),En(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Re&&jl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Us(t,n),En(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ca(t){t.flags|=4}function dd(t,n,a,r,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?j_(n,r):j_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(i_())t.flags|=8192;else throw kr=au,wf}else t.flags&=-16777217}function E0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!J_(n))if(i_())t.flags|=8192;else throw kr=au,wf}function Eu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?cs():536870912,t.lanes|=n,Fs|=n)}function jo(t,n){if(!Re)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function nn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Dy(t,n,a){var r=n.pendingProps;switch(yf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(n),null;case 1:return nn(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ta(_n),F(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(bs(n)?Ca(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ef())),nn(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(Ca(n),c!==null?(nn(n),E0(n,c)):(nn(n),dd(n,l,null,r,a))):c?c!==t.memoizedState?(Ca(n),nn(n),E0(n,c)):(nn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ca(n),nn(n),dd(n,l,t,r,a)),null;case 27:if(Gt(n),a=xt.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return nn(n),n.subtreeFlags&=-33554433,null}t=rn.current,bs(n)?eg(n):(t=k_(l,r,a),n.stateNode=t,Ca(n))}return nn(n),n.subtreeFlags&=-33554433,null;case 5:if(Gt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return nn(n),n.subtreeFlags&=-33554433,null}if(c=rn.current,bs(n))eg(n);else{var p=ll(xt.current);switch(c){case 1:c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=p.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?p.createElement("select",{is:r.is}):p.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?p.createElement(l,{is:r.is}):p.createElement(l)}}c[Mn]=n,c[Ln]=r;t:for(p=n.child;p!==null;){if(p.tag===5||p.tag===6)c.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break t;for(;p.sibling===null;){if(p.return===null||p.return===n)break t;p=p.return}p.sibling.return=p.return,p=p.sibling}n.stateNode=c;t:switch(zn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ca(n)}}return nn(n),n.subtreeFlags&=-33554433,dd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=xt.current,bs(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,l=Cn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Mn]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||M_(t.nodeValue,a)),t||Qa(n,!0)}else t=ll(t).createTextNode(r),t[Mn]=n,n.stateNode=t}return nn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=bs(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Mn]=n}else Ir(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),t=!1}else a=Ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(di(n),n):(di(n),null);if((n.flags&128)!==0)throw Error(s(558))}return nn(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=bs(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Mn]=n}else Ir(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),l=!1}else l=Ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(di(n),n):(di(n),null)}return di(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Eu(n,n.updateQueue),nn(n),null);case 4:return F(),t===null&&Yd(n.stateNode.containerInfo),n.flags|=67108864,nn(n),null;case 10:return Ta(n.type),nn(n),null;case 19:if(Ff(n),r=n.memoizedState,r===null)return nn(n),null;if(l=(n.flags&128)!==0,c=r.rendering,c===null)if(l)jo(r,!1);else{if(hn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=lu(t),c!==null){for(n.flags|=128,jo(r,!1),t=c.updateQueue,n.updateQueue=t,Eu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Qm(a,t),a=a.sibling;return qo(n,In.current&1|2),Re&&Ma(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&pt()>Pu&&(n.flags|=128,l=!0,jo(r,!1),n.lanes=4194304)}else{if(!l)if(t=lu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,Eu(n,t),jo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Re)return nn(n),null}else 2*pt()-r.renderingStartTime>Pu&&a!==536870912&&(n.flags|=128,l=!0,jo(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=pt(),t.sibling=null,c=In.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Re?qo(n,c):(a=c,fe(Pn,n),fe(In,a),Gn===null&&(Gn=n)),Re&&Ma(n,r.treeForkCount),t}return nn(n),null;case 22:case 23:return di(n),Pf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(nn(n),n.subtreeFlags&6&&(n.flags|=8192)):nn(n),a=n.updateQueue,a!==null&&Eu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Ce(Gr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ta(_n),nn(n),null;case 25:return null;case 30:return n.flags|=33554432,nn(n),null}throw Error(s(156,n.tag))}function Uy(t,n){switch(yf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ta(_n),F(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Gt(n),null;case 31:if(n.memoizedState!==null){if(di(n),n.alternate===null)throw Error(s(340));Ir()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(di(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ir()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Ff(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return F(),null;case 10:return Ta(n.type),null;case 22:case 23:return di(n),Pf(),t!==null&&Ce(Gr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ta(_n),null;case 25:return null;default:return null}}function T0(t,n){switch(yf(n),n.tag){case 3:Ta(_n),F();break;case 26:case 27:case 5:Gt(n);break;case 4:F();break;case 31:n.memoizedState!==null&&di(n);break;case 13:di(n);break;case 19:Ff(n);break;case 10:Ta(n.type);break;case 22:case 23:di(n),Pf(),t!==null&&Ce(Gr);break;case 24:Ta(_n)}}function Jo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&t)===t){r=void 0;var c=a.create,p=a.inst;r=c(),p.destroy=r}a=a.next}while(a!==l)}}catch(b){Ke(n,n.return,b)}}function rr(t,n,a){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var p=r.inst,b=p.destroy;if(b!==void 0){p.destroy=void 0,l=n;var I=a,Q=b;try{Q()}catch(ot){Ke(l,I,ot)}}}r=r.next}while(r!==c)}}catch(ot){Ke(n,n.return,ot)}}function b0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{pg(n,a)}catch(r){Ke(t,t.return,r)}}}function A0(t,n,a){a.props=qr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ke(t,n,r)}}function Ji(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=Sa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=L_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var p=new _i(t);_(t.child,!1,MM,p,void 0,void 0),t.stateNode=p}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Ke(t,n,b)}}function Fn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(l){Ke(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ke(t,n,l)}else a.current=null}function Tu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)B_(t.stateNode,n[a])}function R0(t){for(var n=t.return;n!==null&&(pd(n)&&B_(t.stateNode,n.stateNode),!hd(n));)n=n.return}function $o(t){for(var n=t.return;n!==null&&(pd(n)&&EM(t.stateNode,n.stateNode),!hd(n));)n=n.return}function hd(t){return t.tag===5||t.tag===3||t.tag===27}function pd(t){return t&&t.tag===7&&t.stateNode!==null}function md(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(l){Ke(t,t.return,l)}}function gd(t,n,a){try{var r=t.stateNode;aM(r,t.type,a,n),r[Ln]=n}catch(l){Ke(t,t.return,l)}}function C0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&dr(t.type)||t.tag===4}function _d(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||C0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&dr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vd(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ki)),Tu(t,r),ge=!0;else if(l!==4&&(l===27&&(Tu(t,r),r=null,dr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(vd(t,n,a,r),t=t.sibling;t!==null;)vd(t,n,a,r),t=t.sibling}function bu(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),Tu(t,r),ge=!0;else if(l!==4&&(l===27&&(Tu(t,r),r=null,dr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(bu(t,n,a,r),t=t.sibling;t!==null;)bu(t,n,a,r),t=t.sibling}function w0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);zn(n,r,a),n[Mn]=t,n[Ln]=a}catch(c){Ke(t,t.return,c)}}var Au=!1,hi=null;function N0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Au=!0)}var $i=null;function D0(){var t=$i;return $i=null,t}var ti=0;function Ls(t,n,a,r,l){return ti=0,U0(t.child,n,a,r,l)}function U0(t,n,a,r,l){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(r!==null){var b=eh(p);r.push(b),b.view&&(c=!0)}else c||eh(p).view&&(c=!0);Au=!0,D_(p,ti===0?n:n+"_"+ti,a),ti++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||U0(t.child,n,a,r,l)&&(c=!0));t=t.sibling}return c}function ta(t,n){for(;t!==null;)t.tag===5?U_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ta(t.child,n)),t=t.sibling}function Ru(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ru(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=xa(n.default,n.share),n!=="none"&&(Ls(t,a,n,null,!1)||ta(t.child,!1))}t=t.sibling}}function Sd(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,l=Sa(r,a),c=xa(r.default,a.paired?r.share:r.enter);c!=="none"?Ls(t,l,c,null,!1)?(Ru(t),a.paired||n||Gs(t,r.onEnter)):ta(t.child,!1):Ru(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Sd(t,n),t=t.sibling;else Ru(t)}function xd(t){if(hi!==null&&hi.size!==0){var n=hi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var c=xa(a.default,a.share);if(c!=="none"&&(Ls(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Gs(t,a.onShare)):ta(t.child,!1)),n.delete(r),n.size===0)break}}}xd(t)}t=t.sibling}}}function yd(t){if(t.tag===30){var n=t.memoizedProps,a=Sa(n,t.stateNode),r=hi!==null?hi.get(a):void 0,l=xa(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(Ls(t,a,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,hi.delete(a),Gs(t,n.onShare)):Gs(t,n.onExit):ta(t.child,!1)),hi!==null&&xd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yd(t),t=t.sibling;else hi!==null&&xd(t)}function L0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Sa(n,t.stateNode);n=xa(n.default,n.update),t.flags&=-5,n!=="none"&&Ls(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&L0(t);t=t.sibling}}function Md(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ta(t.child,!1))}Md(t)}t=t.sibling}}function Cu(t){if(t.tag===30)t.stateNode.paired=null,ta(t.child,!1),Md(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cu(t),t=t.sibling;else Md(t)}function O0(t){for(t=t.child;t!==null;)t.tag===30?ta(t.child,!1):(t.subtreeFlags&33554432)!==0&&O0(t),t=t.sibling}function Ed(t,n,a,r,l,c,p){for(var b=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&ti<c.length){var Q=c[ti],ot=eh(I);(Q.view||ot.view)&&(b=!0);var Mt;if(Mt=(t.flags&4)===0)if(ot.clip)Mt=!0;else{Mt=Q.rect;var Z=ot.rect;Mt=Mt.y!==Z.y||Mt.x!==Z.x||Mt.height!==Z.height||Mt.width!==Z.width}Mt&&(t.flags|=4),ot.abs?ot=!Q.abs:(Q=Q.rect,ot=ot.rect,ot=Q.height!==ot.height||Q.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&D_(I,ti===0?a:a+"_"+ti,l),b&&(t.flags&4)!==0||($i===null&&($i=[]),$i.push(I,ti===0?r:r+"_"+ti,n.memoizedProps)),ti++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&p?t.flags|=n.flags&32:Ed(t,n.child,a,r,l,c,p)&&(b=!0));n=n.sibling}return b}function P0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,l=Sa(a,r),c=xa(a.default,a.update),p;p=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;ti=0,l=Ed(r,b,l,l,c,p,!1),(t.flags&4)!==0&&l&&Gs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&P0(t);t=t.sibling}}var wn=!1,Xe=!1,ea=!1,Td=!1,I0=typeof WeakSet=="function"?WeakSet:Set,Nn=null,na=!1,tl=!1,wu=!1,bd=!1;function Ly(t,n,a){if(t=t.containerInfo,Qd=js,t=Hm(t),ff(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{r.nodeType,p.nodeType}catch{r=null;break t}var b=0,I=-1,Q=-1,ot=0,Mt=0,Z=t,st=null;e:for(;;){for(var Wt;Z!==r||c!==0&&Z.nodeType!==3||(I=b+c),Z!==p||l!==0&&Z.nodeType!==3||(Q=b+l),Z.nodeType===3&&(b+=Z.nodeValue.length),(Wt=Z.firstChild)!==null;)st=Z,Z=Wt;for(;;){if(Z===t)break e;if(st===r&&++ot===c&&(I=b),st===p&&++Mt===l&&(Q=b),(Wt=Z.nextSibling)!==null)break;Z=st,st=Z.parentNode}Z=Wt}r=I===-1||Q===-1?null:{start:I,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(jd={focusedElem:t,selectionRange:r},js=!1,a=(a&335544064)===a,Nn=n,n=a?9270:1024;Nn!==null;){if(t=Nn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&yd(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&N0(t),Nu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&yd(r),Nu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&N0(t),Nu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Nn=r):(a&&L0(t),Nu(a))}}hi=null}function Nu(t){for(;Nn!==null;){var n=Nn,a=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){a=void 0,l=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var p=qr(n.type,l);a=c.getSnapshotBeforeUpdate(p,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ke(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)ah(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ah(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=Sa(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=xa(l.default,l.update),l!=="none"&&Ls(r,a,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Nn=r;break}Nn=n.return}}function F0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ia(t,a),r&4&&Jo(5,a);break;case 1:if(ia(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(p){Ke(a,a.return,p)}else{var l=qr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(p){Ke(a,a.return,p)}}r&64&&b0(a),r&512&&Ji(a,a.return);break;case 3:if(ia(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{pg(t,n)}catch(p){Ke(a,a.return,p)}}break;case 27:n===null&&r&4&&w0(a);case 26:case 5:ia(t,a),n===null&&r&4&&md(a),r&512&&Ji(a,a.return);break;case 12:ia(t,a);break;case 31:ia(t,a),r&4&&G0(t,a);break;case 13:ia(t,a),r&4&&V0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Wy.bind(null,a),AM(t,a))));break;case 22:if(r=a.memoizedState!==null||wn,!r){var c=n!==null&&n.memoizedState!==null||Xe;n=wn,l=Xe,wn=r,(Xe=c)&&!l?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Bi(t,a,r)):ia(t,a),wn=n,Xe=l}break;case 30:ia(t,a),r&512&&Ji(a,a.return);break;case 7:r&512&&Ji(a,a.return);default:ia(t,a)}}function Ad(t,n){for(t=t.child;t!==null;)z0(t,n),t=t.sibling}function z0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,p=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(I){Ke(t,t.return,I)}Rd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ge=!0}catch(I){Ke(t,t.return,I)}break;case 18:try{var b=t.stateNode;n?N_(b,!0):N_(t.stateNode,!1)}catch(I){Ke(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Ad(t,n);break;default:Ad(t,n)}}function Rd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:z0(a,r);break t;case 22:a.memoizedState===null&&Rd(a,r);break t;default:Rd(a,r)}}t=t.sibling}}function B0(t){var n=t.alternate;n!==null&&(t.alternate=null,B0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ot(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var sn=null,ei=!1;function Fi(t,n,a){for(a=a.child;a!==null;)H0(t,n,a),a=a.sibling}function H0(t,n,a){if(ue&&typeof ue.onCommitFiberUnmount=="function")try{ue.onCommitFiberUnmount(ae,a)}catch{}switch(a.tag){case 26:Xe||Fn(a,n),Fi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Xe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Xe||Fn(a,n),$o(a);var r=sn,l=ei;dr(a.type)&&(sn=a.stateNode,ei=!1),Fi(t,n,a),X_(a.stateNode,a.type,a.memoizedProps),sn=r,ei=l;break;case 5:Xe||Fn(a,n),$o(a);case 6:if(a.tag===6&&$o(a),r=sn,l=ei,sn=null,Fi(t,n,a),sn=r,ei=l,sn!==null)if(ei)try{(sn.nodeType===9?sn.body:sn.nodeName==="HTML"?sn.ownerDocument.body:sn).removeChild(a.stateNode),ge=!0}catch(c){Ke(a,n,c)}else try{sn.removeChild(a.stateNode),ge=!0}catch(c){Ke(a,n,c)}break;case 18:sn!==null&&(ei?(t=sn,w_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Js(t)):w_(sn,a.stateNode));break;case 4:r=sn,l=ei,sn=a.stateNode.containerInfo,ei=!0,Fi(t,n,a),sn=r,ei=l;break;case 0:case 11:case 14:case 15:rr(2,a,n),Xe||rr(4,a,n),Fi(t,n,a);break;case 1:Xe||(Fn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&A0(a,n,r)),Fi(t,n,a);break;case 21:Fi(t,n,a);break;case 22:Xe=(r=Xe)||a.memoizedState!==null,Fi(t,n,a),Xe=r;break;case 30:Fn(a,n),Fi(t,n,a);break;case 7:Xe||Fn(a,n),Fi(t,n,a);break;default:Fi(t,n,a)}}function G0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Js(t)}catch(a){Ke(n,n.return,a)}}}function V0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Js(t)}catch(a){Ke(n,n.return,a)}}function Oy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new I0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new I0),n;default:throw Error(s(435,t.tag))}}function Du(t,n){var a=Oy(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var l=qy.bind(null,t,r);r.then(l,l)}})}function Yn(t,n,a){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],p=t,b=n,I=b;t:for(;I!==null;){switch(I.tag){case 27:if(dr(I.type)){sn=I.stateNode,ei=!1;break t}break;case 5:sn=I.stateNode,ei=!1;break t;case 3:case 4:sn=I.stateNode.containerInfo,ei=!0;break t}I=I.return}if(sn===null)throw Error(s(160));H0(p,b,c),sn=null,ei=!1,p=c.alternate,p!==null&&(p.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)k0(n,t,a),n=n.sibling}var zi=null;function k0(t,n,a){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var p=r[c];p.ref.impl=p.nextImpl}Yn(n,t,a),Zn(t),l&4&&(rr(3,t,t.return),Jo(3,t),rr(5,t,t.return));break;case 1:Yn(n,t,a),Zn(t),l&512&&(Xe||r===null||Fn(r,r.return)),l&64&&wn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=zi,Yn(n,t,a),Zn(t),l&512&&(Xe||r===null||Fn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(wn)t.stateNode=A_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Lt]||r[Mn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),zn(r,n,a),r[Mn]=t,kt(r),n=r;break t;case"link":if(c=Q_("link","href",l).get(n+(a.href||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(p,1);break e}}r=l.createElement(n),zn(r,n,a),l.head.appendChild(r);break;case"meta":if(c=Q_("meta","content",l).get(n+(a.content||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(p,1);break e}}r=l.createElement(n),zn(r,n,a),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Mn]=t,kt(r),n=r}t.stateNode=n}else wn||fh(c,t.type,t.stateNode);else t.stateNode=K_(c,a,t.memoizedProps);else l!==a?(l===null?(n=r.stateNode,n===null||Xe||n.parentNode.removeChild(n)):l.count--,a===null?wn||fh(c,t.type,t.stateNode):K_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&gd(t,t.memoizedProps,r.memoizedProps);break;case 27:Yn(n,t,a),Zn(t),l&512&&(Xe||r===null||Fn(r,r.return)),r!==null&&l&4&&gd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ea,ea=!1,Yn(n,t,a),ea=c,Zn(t),l&512&&(Xe||r===null||Fn(r,r.return)),t.flags&32){n=t.stateNode;try{ms(n,""),ge=!0}catch(ot){Ke(t,t.return,ot)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,gd(t,n,r!==null?r.memoizedProps:n)),l&1024&&(Td=!0);break;case 6:if(Yn(n,t,a),Zn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ge=!0}catch(ot){Ke(t,t.return,ot)}}break;case 3:if(ge=!1,qu=null,c=zi,zi=ul(n.containerInfo),Yn(n,t,a),zi=c,Zn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Js(n.containerInfo)}catch(ot){Ke(t,t.return,ot)}Td&&(Td=!1,X0(t)),ge=!1;break;case 4:l=ea,ea=wn,r=Dr(),c=zi,zi=ul(t.stateNode.containerInfo),Yn(n,t,a),Zn(t),zi=c,ge&&tl&&(wu=!0),ge=r,ea=l;break;case 12:Yn(n,t,a),Zn(t);break;case 31:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 13:Yn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Ou=pt()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 22:c=t.memoizedState!==null,p=r!==null&&r.memoizedState!==null;var b=wn,I=Xe,Q=ea;wn=b||c,ea=Q||c,Xe=I||p,Yn(n,t,a),Xe=I,ea=Q,wn=b,Zn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||p||wn||Xe||(n=p||Xe,a=wn,r=Xe,wn=c||wn,Xe=n,sr(t,2),wn=a,Xe=r),!c&&ea||Ad(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Du(t,a))));break;case 19:Yn(n,t,a),Zn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 30:l&512&&(Xe||r===null||Fn(r,r.return)),l=Dr(),c=tl,p=(a&335544064)===a,b=t.memoizedProps,tl=p&&xa(b.default,b.update)!=="none",Yn(n,t,a),Zn(t),p&&r!==null&&ge&&(t.flags|=4),tl=c,ge=l;break;case 21:break;case 7:l&512&&(Xe||r===null||Fn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Yn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(C0(r)){a=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(pd(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(hd(l))break;l=l.return}var p=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,I=_d(t);bu(t,I,b,p);break;case 5:var Q=a.stateNode;a.flags&32&&(ms(Q,""),a.flags&=-33);var ot=_d(t);bu(t,ot,Q,p);break;case 3:case 4:var Mt=a.stateNode.containerInfo,Z=_d(t);vd(t,Z,Mt,p);break;default:throw Error(s(161))}}catch(st){Ke(t,t.return,st)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function X0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;X0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,js=!0,n.reset(),js=!1),t=t.sibling}}function Os(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)W0(n,t),n=n.sibling;else P0(n)}function W0(t,n){var a=t.alternate;if(a===null)Sd(t,!1);else switch(t.tag){case 3:if(bd=na=!1,D0(),Os(n,t),!na&&!wu){if(t=$i,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var l=t[r+1];U_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),bd=!0}$i=null;break;case 5:Os(n,t);break;case 4:r=na,na=!1,Os(n,t),na&&(wu=!0),na=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Sd(t,!1):Os(n,t));break;case 30:r=na,l=D0(),na=!1,Os(n,t),na&&(t.flags|=4);var c=t.memoizedProps,p=t.stateNode;n=Sa(c,p),p=Sa(a.memoizedProps,p);var b=xa(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,ti=0,n=Ed(t,a,n,p,b,c,!0),ti!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Gs(t,t.memoizedProps.onUpdate),$i=l):l!==null&&(l.push.apply(l,$i),$i=l),na=(t.flags&32)!==0?!0:r;break;default:Os(n,t)}}function ia(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)F0(t,n.alternate,n),n=n.sibling}function sr(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:rr(4,a,a.return),sr(a,r);break;case 1:Fn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&A0(a,a.return,l),sr(a,r);break;case 27:(r&2)!==0&&X_(a.stateNode,a.type,a.memoizedProps);case 5:Fn(a,a.return),a.tag!==5&&a.tag!==27||$o(a),sr(a,r);break;case 6:$o(a);break;case 26:Fn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Xe||l.parentNode.removeChild(l),sr(a,r);break;case 22:a.memoizedState===null&&sr(a,r);break;case 30:Fn(a,a.return),sr(a,r);break;case 7:Fn(a,a.return);default:sr(a,r)}t=t.sibling}}function Bi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,l=t,c=n,p=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Bi(l,c,a),Jo(4,c);break;case 1:if(Bi(l,c,a),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ot){Ke(r,r.return,ot)}if(r=c,l=r.updateQueue,l!==null){var I=r.stateNode;try{var Q=l.shared.hiddenCallbacks;if(Q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Q.length;l++)hg(Q[l],I)}catch(ot){Ke(r,r.return,ot)}}b&&p&64&&b0(c),Ji(c,c.return);break;case 27:(a&2)!==0&&w0(c);case 5:c.tag!==5&&c.tag!==27||R0(c),Bi(l,c,a),b&&r===null&&p&4&&md(c),Ji(c,c.return);break;case 6:R0(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||wn||fh(ul(I.ownerDocument),c.type,I),Bi(l,c,a),b&&r===null&&p&4&&md(c),Ji(c,c.return);break;case 12:Bi(l,c,a);break;case 31:Bi(l,c,a),b&&p&4&&G0(l,c);break;case 13:Bi(l,c,a),b&&p&4&&V0(l,c);break;case 22:c.memoizedState===null&&Bi(l,c,a),Ji(c,c.return);break;case 30:Bi(l,c,a),Ji(c,c.return);break;case 7:Ji(c,c.return);default:Bi(l,c,a)}n=n.sibling}}function Cd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Bo(a))}function wd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Bo(t))}function wi(t,n,a,r){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)q0(t,n,a,r),n=n.sibling;else l&&O0(n)}function q0(t,n,a,r){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Cu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:wi(t,n,a,r),c&2048&&Jo(9,n);break;case 1:wi(t,n,a,r);break;case 3:wi(t,n,a,r),l&&bd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Bo(c)));break;case 12:if(c&2048){wi(t,n,a,r),c=n.stateNode;try{var p=n.memoizedProps,b=p.id,I=p.onPostCommit;typeof I=="function"&&I(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){Ke(n,n.return,Q)}}else wi(t,n,a,r);break;case 31:wi(t,n,a,r);break;case 13:wi(t,n,a,r);break;case 23:break;case 22:p=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&Cu(b),p._visibility&2?wi(t,n,a,r):el(t,n)):(l&&b!==null&&b.memoizedState!==null&&Cu(n),p._visibility&2?wi(t,n,a,r):(p._visibility|=2,Ps(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Cd(b,n);break;case 24:wi(t,n,a,r),c&2048&&wd(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(ta(c.child,!0),ta(n.child,!0))),wi(t,n,a,r);break;default:wi(t,n,a,r)}}function Ps(t,n,a,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,p=n,b=a,I=r,Q=p.flags;switch(p.tag){case 0:case 11:case 15:Ps(c,p,b,I,l),Jo(8,p);break;case 23:break;case 22:var ot=p.stateNode;p.memoizedState!==null?ot._visibility&2?Ps(c,p,b,I,l):el(c,p):(ot._visibility|=2,Ps(c,p,b,I,l)),l&&Q&2048&&Cd(p.alternate,p);break;case 24:Ps(c,p,b,I,l),l&&Q&2048&&wd(p.alternate,p);break;default:Ps(c,p,b,I,l)}n=n.sibling}}function el(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,l=r.flags;switch(r.tag){case 22:el(a,r),l&2048&&Cd(r.alternate,r);break;case 24:el(a,r),l&2048&&wd(r.alternate,r);break;default:el(a,r)}n=n.sibling}}var Yr=8192;function Zr(t,n,a){if(t.subtreeFlags&Yr)for(t=t.child;t!==null;)Y0(t,n,a),t=t.sibling}function Y0(t,n,a){switch(t.tag){case 26:Zr(t,n,a),t.flags&Yr&&(t.memoizedState!==null?HM(a,zi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&tv(a,t)));break;case 5:Zr(t,n,a),t.flags&Yr&&(t=t.stateNode,(n&335544128)===n&&tv(a,t));break;case 3:case 4:var r=zi;zi=ul(t.stateNode.containerInfo),Zr(t,n,a),zi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Yr,Yr=16777216,Zr(t,n,a),Yr=r):Zr(t,n,a));break;case 30:if((t.flags&Yr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,hi===null&&(hi=new Map),hi.set(r,l)}Zr(t,n,a);break;default:Zr(t,n,a)}}function Z0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function nl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Nn=r,Q0(r,t)}Z0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)K0(t),t=t.sibling}function K0(t){switch(t.tag){case 0:case 11:case 15:nl(t),t.flags&2048&&rr(9,t,t.return);break;case 3:nl(t);break;case 12:nl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uu(t)):nl(t);break;default:nl(t)}}function Uu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Nn=r,Q0(r,t)}Z0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:rr(8,n,n.return),Uu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uu(n));break;default:Uu(n)}t=t.sibling}}function Q0(t,n){for(;Nn!==null;){var a=Nn;switch(a.tag){case 0:case 11:case 15:rr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Bo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Nn=r;else t:for(a=t;Nn!==null;){r=Nn;var l=r.sibling,c=r.return;if(B0(r),r===a){Nn=null;break t}if(l!==null){l.return=c,Nn=l;break t}Nn=c}}}var Py={getCacheForType:function(t){var n=On(_n),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return On(_n).controller.signal}},Iy=typeof WeakMap=="function"?WeakMap:Map,ke=0,$e=null,we=null,Ue=0,Ze=0,pi=null,or=!1,Is=!1,Nd=!1,wa=0,hn=0,lr=0,Kr=0,Lu=0,mi=0,Fs=0,il=null,ni=null,Dd=!1,Ou=0,j0=0,Pu=1/0,Iu=null,ur=null,cn=0,Hi=null,Qr=null,aa=0,Ud=0,Ld=null,J0=null,zs=null,Bs=null,Hs=null,al=0,Fu=null;function gi(){return(ke&2)!==0&&Ue!==0?Ue&-Ue:mt.T!==null?kd():Ro()}function $0(){if(mi===0)if((Ue&536870912)===0||Re){var t=ui;ui<<=1,(ui&3932160)===0&&(ui=262144),mi=t}else mi=536870912;return t=Pn.current,t!==null&&(t.flags|=32),mi}function Gs(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=L_(Sa(t.memoizedProps,a))),Bs===null&&(Bs=[]),Bs.push(n.bind(null,r))}}function ii(t,n,a){(t===$e&&(Ze===2||Ze===9)||t.cancelPendingCommit!==null)&&(Vs(t,0),cr(t,Ue,mi,!1)),Xa(t,a),((ke&2)===0||t!==$e)&&(t===$e&&((ke&2)===0&&(Kr|=a),hn===4&&cr(t,Ue,mi,!1)),ra(t))}function t_(t,n,a){if((ke&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||ka(t,n),l=r?By(t,n):Pd(t,n,!0),c=r;do{if(l===0){Is&&!r&&cr(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!Fy(a)){l=Pd(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var p=0;else p=t.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){n=p;t:{var b=t;l=il;var I=b.current.memoizedState.isDehydrated;if(I&&(Vs(b,p).flags|=256),p=Pd(b,p,!1),p!==2&&p!==6){if(Nd&&!I){b.errorRecoveryDisabledLanes|=c,Kr|=c,l=4;break t}c=ni,ni=l,c!==null&&(ni===null?ni=c:ni.push.apply(ni,c))}l=p}if(c=!1,l!==2)continue}}if(l===1){Vs(t,0),cr(t,n,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:cr(r,n,mi,!or);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=Ou+300-pt(),10<l)){if(cr(r,n,mi,!or),us(r,0,!0)!==0)break t;aa=n,r.timeoutHandle=th(e_.bind(null,r,a,ni,Iu,Dd,n,mi,Kr,Fs,or,c,"Throttled",-0,0),l);break t}e_(r,a,ni,Iu,Dd,n,mi,Kr,Fs,or,c,null,-0,0)}}break}while(!0);ra(t)}function e_(t,n,a,r,l,c,p,b,I,Q,ot,Mt,Z,st){t.timeoutHandle=-1;var Wt=n.subtreeFlags,ie=(c&335544064)===c;if(Mt=null,(ie||Wt&8192||(Wt&16785408)===16785408)&&(Mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ki},hi=null,Y0(n,c,Mt),ie&&(Wt=Mt,ie=t.containerInfo,ie=(ie.nodeType===9?ie:ie.ownerDocument).__reactViewTransition,ie!=null&&(Wt.count++,Wt.waitingForViewTransition=!0,Wt=dl.bind(Wt),ie.finished.then(Wt,Wt))),Wt=(c&62914560)===c?Ou-pt():(c&4194048)===c?j0-pt():0,Wt=GM(Mt,Wt),Wt!==null)){aa=c,t.cancelPendingCommit=Wt(u_.bind(null,t,n,c,a,r,l,p,b,I,Q,ot,Mt,null,Z,st)),cr(t,c,p,!Q);return}u_(t,n,c,a,r,l,p,b,I,Q,ot,Mt)}function Fy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var l=a[r],c=l.getSnapshot;l=l.value;try{if(!fi(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function cr(t,n,a,r){n=Eo(t,n),n&=~Lu,n&=~Kr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var c=31-$t(l),p=1<<c;r[c]=-1,l&=~p}a!==0&&To(t,a,n)}function zu(){return(ke&6)===0?(rl(0),!1):!0}function Od(){if(we!==null){if(Ze===0)var t=we.return;else t=we,Ea=Fr=null,Vf(t),Cs=null,Vo=0,t=we;for(;t!==null;)T0(t.alternate,t),t=t.return;we=null}}function Vs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,oM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),aa=0,Od(),$e=t,we=a=ya(t.current,null),Ue=n,Ze=0,pi=null,or=!1,Is=ka(t,n),Nd=!1,Fs=mi=Lu=Kr=lr=hn=0,ni=il=null,Dd=!1,wa=Eo(t,n),ql(),a}function n_(t,n){Ee=null,mt.H=_u,n===Rs||n===iu?(n=ug(),Ze=3):n===wf?(n=ug(),Ze=4):Ze=n===id?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,pi=n,we===null&&(hn=1,vu(t,bi(n,t.current)))}function i_(){var t=Pn.current;return t===null?!0:(Ue&4194048)===Ue?Gn===null:(Ue&62914560)===Ue||(Ue&536870912)!==0?t===Gn:!1}function a_(){var t=mt.H;return mt.H=_u,t===null?_u:t}function r_(){var t=mt.A;return mt.A=Py,t}function Bu(){hn=4,or||(Ue&4194048)!==Ue&&Pn.current!==null||(Is=!0),(lr&134217727)===0&&(Kr&134217727)===0||$e===null||cr($e,Ue,mi,!1)}function Pd(t,n,a){var r=ke;ke|=2;var l=a_(),c=r_();($e!==t||Ue!==n)&&(Iu=null,Vs(t,n)),n=!1;var p=hn;t:do try{if(Ze!==0&&we!==null){var b=we,I=pi;switch(Ze){case 8:Od(),p=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var Q=Ze;if(Ze=0,pi=null,ks(t,b,I,Q),a&&Is){p=0;break t}break;default:Q=Ze,Ze=0,pi=null,ks(t,b,I,Q)}}zy(),p=hn;break}catch(ot){n_(t,ot)}while(!0);return n&&t.shellSuspendCounter++,Ea=Fr=null,ke=r,mt.H=l,mt.A=c,we===null&&($e=null,Ue=0,ql()),p}function zy(){for(;we!==null;)s_(we)}function By(t,n){var a=ke;ke|=2;var r=a_(),l=r_();$e!==t||Ue!==n?(Iu=null,Pu=pt()+500,Vs(t,n)):Is=ka(t,n);t:do try{if(Ze!==0&&we!==null){n=we;var c=pi;e:switch(Ze){case 1:Ze=0,pi=null,ks(t,n,c,1);break;case 2:case 9:if(og(c)){Ze=0,pi=null,o_(n);break}n=function(){Ze!==2&&Ze!==9||$e!==t||(Ze=7),ra(t)},c.then(n,n);break t;case 3:Ze=7;break t;case 4:Ze=5;break t;case 7:og(c)?(Ze=0,pi=null,o_(n)):(Ze=0,pi=null,ks(t,n,c,7));break;case 5:var p=null;switch(we.tag){case 26:p=we.memoizedState;case 5:case 27:var b=we;if(p?J_(p):b.stateNode.complete){Ze=0,pi=null;var I=b.sibling;if(I!==null)we=I;else{var Q=b.return;Q!==null?(we=Q,Hu(Q)):we=null}break e}}Ze=0,pi=null,ks(t,n,c,5);break;case 6:Ze=0,pi=null,ks(t,n,c,6);break;case 8:Od(),hn=6;break t;default:throw Error(s(462))}}Hy();break}catch(ot){n_(t,ot)}while(!0);return Ea=Fr=null,mt.H=r,mt.A=l,ke=a,we!==null?0:($e=null,Ue=0,ql(),hn)}function Hy(){for(;we!==null&&!Pt();)s_(we)}function s_(t){var n=M0(t.alternate,t,wa);t.memoizedProps=t.pendingProps,n===null?Hu(t):we=n}function o_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=m0(a,n,n.pendingProps,n.type,void 0,Ue);break;case 11:n=m0(a,n,n.pendingProps,n.type.render,n.ref,Ue);break;case 5:Vf(n);var r=n;r===Cn&&(Re?(Jl(r),r.tag===5&&r.stateNode!=null&&(en=r.stateNode)):(Jl(r),Re=!0));default:T0(a,n),n=we=Qm(n,wa),n=M0(a,n,wa)}t.memoizedProps=t.pendingProps,n===null?Hu(t):we=n}function ks(t,n,a,r){Ea=Fr=null,Vf(n),Cs=null,Vo=0;var l=n.return;try{if(Ry(t,l,n,a,Ue)){hn=1,vu(t,bi(a,t.current)),we=null;return}}catch(c){if(l!==null)throw we=l,c;hn=1,vu(t,bi(a,t.current)),we=null;return}n.flags&32768?(Re||r===1?t=!0:Is||(Ue&536870912)!==0?t=!1:(or=t=!0,(r===2||r===9||r===3||r===6)&&(r=Pn.current,r!==null&&r.tag===13&&(r.flags|=16384))),l_(n,t)):Hu(n)}function Hu(t){var n=t;do{if((n.flags&32768)!==0){l_(n,or);return}t=n.return;var a=Dy(n.alternate,n,wa);if(a!==null){we=a;return}if(n=n.sibling,n!==null){we=n;return}we=n=t}while(n!==null);hn===0&&(hn=5)}function l_(t,n){do{var a=Uy(t.alternate,t);if(a!==null){a.flags&=32767,we=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){we=t;return}we=t=a}while(t!==null);hn=6,we=null}function u_(t,n,a,r,l,c,p,b,I,Q,ot,Mt){t.cancelPendingCommit=null;do Gu();while(cn!==0);if((ke&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===$e&&(we=$e=null,Ue=0),Qr=n,Hi=t,aa=a,Ld=l,J0=r,Gy(t,n,a,p,b,I,Mt)}}function Gy(t,n,a,r,l,c,p){var b=n.lanes|n.childLanes;if(Ud=b,b|=gf,ds(t,a,b,r,l,c),Bs=null,(a&335544064)===a?(Hs=my(t),r=10262):(Hs=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,Yy(vt,function(){return Bd(),null})):(t.callbackNode=null,t.callbackPriority=0),Au=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=mt.T,mt.T=null,l=Ct.p,Ct.p=2,c=ke,ke|=4;try{Ly(t,n,a)}finally{ke=c,Ct.p=l,mt.T=r}}cn=1,Au?zs=hM(p,t.containerInfo,Hs,Id,Fd,ky,zd,Bd,Vy):(Id(),Fd(),zd())}function Vy(t){if(cn!==0){var n=Hi.onRecoverableError;n(t,{componentStack:null})}}function ky(){cn===3&&(cn=0,W0(Qr,Hi),cn=4)}function Id(){if(cn===1){cn=0;var t=Hi,n=Qr,a=aa,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=mt.T,mt.T=null;var l=Ct.p;Ct.p=2;var c=ke;ke|=4;try{tl=wu=!1,k0(n,t,a),a=jd;var p=Hm(t.containerInfo),b=a.focusedElem,I=a.selectionRange;if(p!==b&&b&&b.ownerDocument&&Bm(b.ownerDocument.documentElement,b)){if(I!==null&&ff(b)){var Q=I.start,ot=I.end;if(ot===void 0&&(ot=Q),"selectionStart"in b)b.selectionStart=Q,b.selectionEnd=Math.min(ot,b.value.length);else{var Mt=b.ownerDocument||document,Z=Mt&&Mt.defaultView||window;if(Z.getSelection){var st=Z.getSelection(),Wt=b.textContent.length,ie=Math.min(I.start,Wt),Te=I.end===void 0?ie:Math.min(I.end,Wt);!st.extend&&ie>Te&&(p=Te,Te=ie,ie=p);var K=zm(b,ie),V=zm(b,Te);if(K&&V&&(st.rangeCount!==1||st.anchorNode!==K.node||st.anchorOffset!==K.offset||st.focusNode!==V.node||st.focusOffset!==V.offset)){var et=Mt.createRange();et.setStart(K.node,K.offset),st.removeAllRanges(),ie>Te?(st.addRange(et),st.extend(V.node,V.offset)):(et.setEnd(V.node,V.offset),st.addRange(et))}}}}for(Mt=[],st=b;st=st.parentNode;)st.nodeType===1&&Mt.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<Mt.length;b++){var yt=Mt[b];yt.element.scrollLeft=yt.left,yt.element.scrollTop=yt.top}}js=!!Qd,jd=Qd=null}finally{ke=c,Ct.p=l,mt.T=r}}t.current=n,cn=2}}function Fd(){if(cn===2){cn=0;var t=Hi,n=Qr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=mt.T,mt.T=null;var r=Ct.p;Ct.p=2;var l=ke;ke|=4;try{F0(t,n.alternate,n)}finally{ke=l,Ct.p=r,mt.T=a}}cn=3}}function zd(){if(cn===4||cn===3){cn=0;var t=zs;zs=null,Bt();var n=Hi,a=Qr,r=aa,l=J0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?cn=5:(cn=0,Qr=Hi=null,c_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(ur=null),hs(r),a=a.stateNode,ue&&typeof ue.onCommitFiberRoot=="function")try{ue.onCommitFiberRoot(ae,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=mt.T,c=Ct.p,Ct.p=2,mt.T=null;try{for(var p=n.onRecoverableError,b=0;b<l.length;b++){var I=l[b];p(I.value,{componentStack:I.stack})}}finally{mt.T=a,Ct.p=c}}if(l=Bs,p=Hs,Hs=null,l!==null&&(Bs=null,p===null&&(p=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(p),a!==void 0&&t.finished.finally(a);(aa&3)!==0&&Gu(),ra(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Fu?al++:(al=0,Fu=n):(al=0,Fu=null),rl(0)}}function c_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Bo(n)))}function Gu(){return zs!==null&&(zs.skipTransition(),zs=null),Id(),Fd(),zd(),Bd()}function Bd(){if(cn!==5)return!1;var t=Hi,n=Ud;Ud=0;var a=hs(aa),r=mt.T,l=Ct.p;try{Ct.p=32>a?32:a,mt.T=null,a=Ld,Ld=null;var c=Hi,p=aa;if(cn=0,Qr=Hi=null,aa=0,(ke&6)!==0)throw Error(s(331));var b=ke;if(ke|=4,K0(c.current),q0(c,c.current,p,a),ke=b,rl(0,!1),ue&&typeof ue.onPostCommitFiberRoot=="function")try{ue.onPostCommitFiberRoot(ae,c)}catch{}return!0}finally{Ct.p=l,mt.T=r,c_(t,n)}}function f_(t,n,a){n=bi(a,n),n=nd(t.stateNode,n,2),t=er(t,n,2),t!==null&&(Xa(t,2),ra(t))}function Ke(t,n,a){if(t.tag===3)f_(t,t,a);else for(;n!==null;){if(n.tag===3){f_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ur===null||!ur.has(r))){t=bi(a,t),a=o0(2),r=er(n,a,2),r!==null&&(l0(a,r,n,t),Xa(r,2),ra(r));break}}n=n.return}}function Hd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Iy;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(a)||(Nd=!0,l.add(a),t=Xy.bind(null,t,n,a),n.then(t,t))}function Xy(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,$e===t&&(Ue&a)===a&&((hn===4||hn===3&&(Ue&62914560)===Ue&&300>pt()-Ou)&&(ke&2)===0?Vs(t,0):Lu|=a,Fs===Ue&&(Fs=0)),ra(t)}function d_(t,n){n===0&&(n=cs()),t=Or(t,n),t!==null&&(Xa(t,n),ra(t))}function Wy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),d_(t,a)}function qy(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),d_(t,a)}function Yy(t,n){return Dt(t,n)}var Xs=null,Ws=null,Gd=!1,Vu=!1,Vd=!1,fr=0;function ra(t){t!==Ws&&t.next===null&&(Ws===null?Xs=Ws=t:Ws=Ws.next=t),Vu=!0,Gd||(Gd=!0,Ky())}function rl(t,n){if(!Vd&&Vu){Vd=!0;do for(var a=!1,r=Xs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var p=r.suspendedLanes,b=r.pingedLanes;c=(1<<31-$t(42|t)+1)-1,c&=l&~(p&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,g_(r,c))}else c=Ue,c=us(r,r===$e?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||ka(r,c)||(a=!0,g_(r,c));r=r.next}while(a);Vd=!1}}function Zy(){h_()}function h_(){Vu=Gd=!1;var t=0;fr!==0&&sM()&&(t=fr);for(var n=pt(),a=null,r=Xs;r!==null;){var l=r.next,c=p_(r,n);c===0?(r.next=null,a===null?Xs=l:a.next=l,l===null&&(Ws=a)):(a=r,(t!==0||(c&3)!==0)&&(Vu=!0)),r=l}cn!==0&&cn!==5||rl(t),fr!==0&&(fr=0)}function p_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var p=31-$t(c),b=1<<p,I=l[p];I===-1?((b&a)===0||(b&r)!==0)&&(l[p]=ga(b,n)):I<=n&&(t.expiredLanes|=b),c&=~b}if(n=$e,a=Ue,a=us(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ze===2||Ze===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Tt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ka(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Tt(r),hs(a)){case 2:case 8:a=B;break;case 32:a=vt;break;case 268435456:a=Ft;break;default:a=vt}return r=m_.bind(null,t),a=Dt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Tt(r),t.callbackPriority=2,t.callbackNode=null,2}function m_(t,n){if(cn!==0&&cn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Gu()&&t.callbackNode!==a)return null;var r=Ue;return r=us(t,t===$e?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(t_(t,r,n),p_(t,pt()),t.callbackNode!=null&&t.callbackNode===a?m_.bind(null,t):null)}function g_(t,n){if(Gu())return null;t_(t,n,!0)}function Ky(){lM(function(){(ke&6)!==0?Dt(It,Zy):h_()})}function kd(){if(fr===0){var t=Hr;t===0&&(t=on,on<<=1,(on&261888)===0&&(on=256)),fr=t}return fr}function __(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:zl(t)}function Qy(t,n,a,r,l){if(n==="submit"&&a&&a.stateNode===l){var c=__((l[Ln]||null).action),p=r.submitter;p&&(n=(n=p[Ln]||null)?__(n.formAction):p.getAttribute("formAction"),n!==null&&(c=n,p=null));var b=new Vl("action","action",null,r,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(fr!==0){var I=new FormData(l,p);jf(a,{pending:!0,data:I,method:l.method,action:c},null,I)}}else typeof c=="function"&&(b.preventDefault(),I=new FormData(l,p),jf(a,{pending:!0,data:I,method:l.method,action:c},c,I))},currentTarget:l}]})}}for(var Xd=0;Xd<mf.length;Xd++){var Wd=mf[Xd],jy=Wd.toLowerCase(),Jy=Wd[0].toUpperCase()+Wd.slice(1);Ii(jy,"on"+Jy)}Ii(km,"onAnimationEnd"),Ii(Xm,"onAnimationIteration"),Ii(Wm,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(oy,"onTransitionRun"),Ii(ly,"onTransitionStart"),Ii(uy,"onTransitionCancel"),Ii(qm,"onTransitionEnd"),un("onMouseEnter",["mouseout","mouseover"]),un("onMouseLeave",["mouseout","mouseover"]),un("onPointerEnter",["pointerout","pointerover"]),un("onPointerLeave",["pointerout","pointerover"]),Oe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Oe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Oe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Oe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Oe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Oe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$y=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function v_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],l=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var p=r.length-1;0<=p;p--){var b=r[p],I=b.instance,Q=b.currentTarget;if(b=b.listener,I!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=Q;try{c(l)}catch(ot){Wl(ot)}l.currentTarget=null,c=I}else for(p=0;p<r.length;p++){if(b=r[p],I=b.instance,Q=b.currentTarget,b=b.listener,I!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=Q;try{c(l)}catch(ot){Wl(ot)}l.currentTarget=null,c=I}}}}function Ne(t,n){var a=n[G];a===void 0&&(a=n[G]=new Set);var r=t+"__bubble";a.has(r)||(S_(n,t,2,!1),a.add(r))}function qd(t,n,a){var r=0;n&&(r|=4),S_(a,t,r,n)}var ku="_reactListening"+Math.random().toString(36).slice(2);function Yd(t){if(!t[ku]){t[ku]=!0,ln.forEach(function(a){a!=="selectionchange"&&($y.has(a)||qd(a,!1,t),qd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ku]||(n[ku]=!0,qd("selectionchange",!1,n))}}function S_(t,n,a,r){switch(lv(n)){case 2:var l=WM;break;case 8:l=qM;break;default:l=hh}a=l.bind(null,n,a,t),l=void 0,!tf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Zd(t,n,a,r,l){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var p=r.tag;if(p===3||p===4){var b=r.stateNode.containerInfo;if(b===l)break;if(p===4)for(p=r.return;p!==null;){var I=p.tag;if((I===3||I===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;b!==null;){if(p=Xt(b),p===null)return;if(I=p.tag,I===5||I===6||I===26||I===27){r=c=p;continue t}b=b.parentNode}}r=r.return}Sm(function(){var Q=c,ot=Jc(a),Mt=[];t:{var Z=Ym.get(t);if(Z!==void 0){var st=Vl,Wt=t;switch(t){case"keypress":if(Hl(a)===0)break t;case"keydown":case"keyup":st=Fx;break;case"focusin":Wt="focus",st=rf;break;case"focusout":Wt="blur",st=rf;break;case"beforeblur":case"afterblur":st=rf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=Mm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=bx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=Vx;break;case km:case Xm:case Wm:st=Cx;break;case qm:st=Xx;break;case"scroll":case"scrollend":st=Ex;break;case"wheel":st=qx;break;case"copy":case"cut":case"paste":st=Nx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=Tm;break;case"submit":st=Hx;break;case"toggle":case"beforetoggle":st=Zx}var ie=(n&4)!==0,Te=!ie&&(t==="scroll"||t==="scrollend"),K=ie?Z!==null?Z+"Capture":null:Z;ie=[];for(var V=Q,et;V!==null;){var yt=V;if(et=yt.stateNode,yt=yt.tag,yt!==5&&yt!==26&&yt!==27||et===null||K===null||(yt=Co(V,K),yt!=null&&ie.push(ol(V,yt,et))),Te)break;V=V.return}0<ie.length&&(Z=new st(Z,Wt,null,a,ot),Mt.push({event:Z,listeners:ie}))}}if((n&7)===0){t:{if(st=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",st&&a!==jc&&(Wt=a.relatedTarget||a.fromElement)&&(Xt(Wt)||Wt[A]))break t;(Z||st)&&(Wt=ot.window===ot?ot:(st=ot.ownerDocument)?st.defaultView||st.parentWindow:window,Z?(st=a.relatedTarget||a.toElement,Z=Q,st=st?Xt(st):null,st!==null&&(Te=f(st),ie=st.tag,st!==Te||ie!==5&&ie!==27&&ie!==6)&&(st=null)):(Z=null,st=Q),Z!==st&&(ie=Mm,yt="onMouseLeave",K="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(ie=Tm,yt="onPointerLeave",K="onPointerEnter",V="pointer"),Te=Z==null?Wt:he(Z),et=st==null?Wt:he(st),Wt=new ie(yt,V+"leave",Z,a,ot),Wt.target=Te,Wt.relatedTarget=et,yt=null,Xt(ot)===Q&&(ie=new ie(K,V+"enter",st,a,ot),ie.target=et,ie.relatedTarget=Te,yt=ie),Te=yt,ie=Z&&st?P(Z,st,tM):null,Z!==null&&x_(Mt,Wt,Z,ie,!1),st!==null&&Te!==null&&x_(Mt,Te,st,ie,!0)))}t:{if(Z=Q?he(Q):window,st=Z.nodeName&&Z.nodeName.toLowerCase(),st==="select"||st==="input"&&Z.type==="file")var te=Um;else if(Nm(Z))if(Lm)te=ay;else{te=ny;var Le=ey}else st=Z.nodeName,!st||st.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?Q&&Qc(Q.elementType)&&(te=Um):te=iy;if(te&&(te=te(t,Q))){Dm(Mt,te,a,ot);break t}Le&&Le(t,Z,Q)}switch(Le=Q?he(Q):window,t){case"focusin":(Nm(Le)||Le.contentEditable==="true")&&(Ss=Le,df=Q,Io=null);break;case"focusout":Io=df=Ss=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,Gm(Mt,a,ot);break;case"selectionchange":if(sy)break;case"keydown":case"keyup":Gm(Mt,a,ot)}var oe;if(of)t:{switch(t){case"compositionstart":var pe="onCompositionStart";break t;case"compositionend":pe="onCompositionEnd";break t;case"compositionupdate":pe="onCompositionUpdate";break t}pe=void 0}else vs?Cm(t,a)&&(pe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(pe="onCompositionStart");pe&&(bm&&a.locale!=="ko"&&(vs||pe!=="onCompositionStart"?pe==="onCompositionEnd"&&vs&&(oe=xm()):(qa=ot,ef="value"in qa?qa.value:qa.textContent,vs=!0)),Le=Xu(Q,pe),0<Le.length&&(pe=new Em(pe,t,null,a,ot),Mt.push({event:pe,listeners:Le}),oe?pe.data=oe:(oe=wm(a),oe!==null&&(pe.data=oe)))),(oe=Qx?jx(t,a):Jx(t,a))&&(pe=Xu(Q,"onBeforeInput"),0<pe.length&&(Le=new Em("onBeforeInput","beforeinput",null,a,ot),Mt.push({event:Le,listeners:pe}),Le.data=oe)),Qy(Mt,t,Q,a,ot)}v_(Mt,n)})}function ol(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Xu(t,n){for(var a=n+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Co(t,a),l!=null&&r.unshift(ol(t,l,c)),l=Co(t,n),l!=null&&r.push(ol(t,l,c))),t.tag===3)return r;t=t.return}return[]}function tM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function x_(t,n,a,r,l){for(var c=n._reactName,p=[];a!==null&&a!==r;){var b=a,I=b.alternate,Q=b.stateNode;if(b=b.tag,I!==null&&I===r)break;b!==5&&b!==26&&b!==27||Q===null||(I=Q,l?(Q=Co(a,c),Q!=null&&p.unshift(ol(a,Q,I))):l||(Q=Co(a,c),Q!=null&&p.push(ol(a,Q,I)))),a=a.return}p.length!==0&&t.push({event:n,listeners:p})}var eM=/\r\n?/g,nM=/\u0000|\uFFFD/g;function y_(t){return(typeof t=="string"?t:""+t).replace(eM,`
`).replace(nM,"")}function M_(t,n){return n=y_(n),y_(t)===n}function Qe(t,n,a,r,l,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ms(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ms(t,""+r);else return;break;case"className":yi(t,"class",r);break;case"tabIndex":yi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":yi(t,a,r);break;case"style":_m(t,r,c);return;case"data":if(n!=="object"){yi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=zl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Qe(t,n,"name",l.name,l,null),Qe(t,n,"formEncType",l.formEncType,l,null),Qe(t,n,"formMethod",l.formMethod,l,null),Qe(t,n,"formTarget",l.formTarget,l,null)):(Qe(t,n,"encType",l.encType,l,null),Qe(t,n,"method",l.method,l,null),Qe(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=zl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ki);return;case"onScroll":r!=null&&Ne("scroll",t);return;case"onScrollEnd":r!=null&&Ne("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=zl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ne("beforetoggle",t),Ne("toggle",t),ci(t,"popover",r);break;case"xlinkActuate":Me(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Me(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Me(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Me(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Me(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Me(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Me(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Me(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Me(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ci(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=yx.get(a)||a,ci(t,a,r);else return}ge=!0}function Kd(t,n,a,r,l,c){switch(a){case"style":_m(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ms(t,r);else if(typeof r=="number"||typeof r=="bigint")ms(t,""+r);else return;break;case"onScroll":r!=null&&Ne("scroll",t);return;case"onScrollEnd":r!=null&&Ne("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ki);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ye.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Ln]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,l);break t}ge=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):ci(t,a,r)}return}ge=!0}function zn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ne("error",t),Ne("load",t);var r=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var p=a[c];if(p!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qe(t,n,c,p,a,null)}}l&&Qe(t,n,"srcSet",a.srcSet,a,null),r&&Qe(t,n,"src",a.src,a,null);return;case"input":Ne("invalid",t);var b=c=p=l=null,I=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var ot=a[r];if(ot!=null)switch(r){case"name":l=ot;break;case"type":p=ot;break;case"checked":I=ot;break;case"defaultChecked":Q=ot;break;case"value":c=ot;break;case"defaultValue":b=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:Qe(t,n,r,ot,a,null)}}hm(t,c,b,I,Q,p,l,!1);return;case"select":Ne("invalid",t),r=p=c=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":c=b;break;case"defaultValue":p=b;break;case"multiple":r=b;default:Qe(t,n,l,b,a,null)}n=c,a=p,t.multiple=!!r,n!=null?ps(t,!!r,n,!1):a!=null&&ps(t,!!r,a,!0);return;case"textarea":Ne("invalid",t),c=l=r=null;for(p in a)if(a.hasOwnProperty(p)&&(b=a[p],b!=null))switch(p){case"value":r=b;break;case"defaultValue":l=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Qe(t,n,p,b,a,null)}mm(t,r,l,c);return;case"option":for(I in a)a.hasOwnProperty(I)&&(r=a[I],r!=null)&&(I==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Qe(t,n,I,r,a,null));return;case"dialog":Ne("beforetoggle",t),Ne("toggle",t),Ne("cancel",t),Ne("close",t);break;case"iframe":case"object":Ne("load",t);break;case"video":case"audio":for(r=0;r<sl.length;r++)Ne(sl[r],t);break;case"image":Ne("error",t),Ne("load",t);break;case"details":Ne("toggle",t);break;case"embed":case"source":case"link":Ne("error",t),Ne("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Qe(t,n,Q,r,a,null)}return;default:if(Qc(n)){for(ot in a)a.hasOwnProperty(ot)&&(r=a[ot],r!==void 0&&Kd(t,n,ot,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Qe(t,n,b,r,a,null))}var iM={};function aM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,p=null,b=null,I=null,Q=null,ot=null;for(st in a){var Mt=a[st];if(a.hasOwnProperty(st)&&Mt!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":I=Mt;default:r.hasOwnProperty(st)||Qe(t,n,st,null,r,Mt)}}for(var Z in r){var st=r[Z];if(Mt=a[Z],r.hasOwnProperty(Z)&&(st!=null||Mt!=null))switch(Z){case"type":st!==Mt&&(ge=!0),c=st;break;case"name":st!==Mt&&(ge=!0),l=st;break;case"checked":st!==Mt&&(ge=!0),Q=st;break;case"defaultChecked":st!==Mt&&(ge=!0),ot=st;break;case"value":st!==Mt&&(ge=!0),p=st;break;case"defaultValue":st!==Mt&&(ge=!0),b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:st!==Mt&&Qe(t,n,Z,st,r,Mt)}}Zc(t,p,b,I,Q,ot,c,l);return;case"select":st=p=b=Z=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":st=I;default:r.hasOwnProperty(c)||Qe(t,n,c,null,r,I)}for(l in r)if(c=r[l],I=a[l],r.hasOwnProperty(l)&&(c!=null||I!=null))switch(l){case"value":c!==I&&(ge=!0),Z=c;break;case"defaultValue":c!==I&&(ge=!0),b=c;break;case"multiple":c!==I&&(ge=!0),p=c;default:c!==I&&Qe(t,n,l,c,r,I)}n=b,a=p,r=st,Z!=null?ps(t,!!a,Z,!1):!!r!=!!a&&(n!=null?ps(t,!!a,n,!0):ps(t,!!a,a?[]:"",!1));return;case"textarea":st=Z=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Qe(t,n,b,null,r,l)}for(p in r)if(l=r[p],c=a[p],r.hasOwnProperty(p)&&(l!=null||c!=null))switch(p){case"value":l!==c&&(ge=!0),Z=l;break;case"defaultValue":l!==c&&(ge=!0),st=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Qe(t,n,p,l,r,c)}pm(t,Z,st);return;case"option":for(var Wt in a)Z=a[Wt],a.hasOwnProperty(Wt)&&Z!=null&&!r.hasOwnProperty(Wt)&&(Wt==="selected"?t.selected=!1:Qe(t,n,Wt,null,r,Z));for(I in r)Z=r[I],st=a[I],r.hasOwnProperty(I)&&Z!==st&&(Z!=null||st!=null)&&(I==="selected"?(Z!==st&&(ge=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):Qe(t,n,I,Z,r,st));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ie in a)Z=a[ie],a.hasOwnProperty(ie)&&Z!=null&&!r.hasOwnProperty(ie)&&Qe(t,n,ie,null,r,Z);for(Q in r)if(Z=r[Q],st=a[Q],r.hasOwnProperty(Q)&&Z!==st&&(Z!=null||st!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,n));break;default:Qe(t,n,Q,Z,r,st)}return;default:if(Qc(n)){for(var Te in a)Z=a[Te],a.hasOwnProperty(Te)&&Z!==void 0&&!r.hasOwnProperty(Te)&&Kd(t,n,Te,void 0,r,Z);for(ot in r)Z=r[ot],st=a[ot],!r.hasOwnProperty(ot)||Z===st||Z===void 0&&st===void 0||Kd(t,n,ot,Z,r,st);return}}for(var K in a)Z=a[K],a.hasOwnProperty(K)&&Z!=null&&!r.hasOwnProperty(K)&&Qe(t,n,K,null,r,Z);for(Mt in r)Z=r[Mt],st=a[Mt],!r.hasOwnProperty(Mt)||Z===st||Z==null&&st==null||Qe(t,n,Mt,Z,r,st)}function E_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function rM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var l=a[r],c=l.transferSize,p=l.initiatorType,b=l.duration;if(c&&b&&E_(p)){for(p=0,b=l.responseEnd,r+=1;r<a.length;r++){var I=a[r],Q=I.startTime;if(Q>b)break;var ot=I.transferSize,Mt=I.initiatorType;ot&&E_(Mt)&&(I=I.responseEnd,p+=ot*(I<b?1:(b-Q)/(I-Q)))}if(--r,n+=8*(c+p)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Qd=null,jd=null;function ll(t){return t.nodeType===9?t:t.ownerDocument}function T_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function b_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function A_(t,n,a,r){return a=ll(a).createElement(t),a[Mn]=r,a[Ln]=n,zn(a,t,n),kt(a),a}function Jd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $d=null;function sM(){var t=window.event;return t&&t.type==="popstate"?t===$d?!1:($d=t,!0):($d=null,!1)}var th=typeof setTimeout=="function"?setTimeout:void 0,oM=typeof clearTimeout=="function"?clearTimeout:void 0,R_=typeof Promise=="function"?Promise:void 0,C_=typeof requestAnimationFrame=="function"?requestAnimationFrame:th,lM=typeof queueMicrotask=="function"?queueMicrotask:typeof R_<"u"?function(t){return R_.resolve(null).then(t).catch(uM)}:th;function uM(t){setTimeout(function(){throw t})}function dr(t){return t==="head"}function w_(t,n){var a=n,r=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(l),Js(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")lh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,lh(a);for(var c=a.firstChild;c;){var p=c.nextSibling,b=c.nodeName;c[Lt]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=p}}else a==="body"&&lh(t.ownerDocument.body);a=l}while(a);Js(n)}function N_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function D_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function U_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function cM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function eh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return cM(n,a,t)}function fM(t){return t.documentElement.clientHeight}function dM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function hM(t,n,a,r,l,c,p,b,I){var Q=n.nodeType===9?n:n.ownerDocument;try{var ot=Q.startViewTransition({update:function(){var Z=Q.defaultView,st=Z.navigation&&Z.navigation.transition,Wt=Q.fonts.status;r();var ie=[];if(Wt==="loaded"&&(fM(Q),Q.fonts.status==="loading"&&ie.push(Q.fonts.ready)),Wt=ie.length,t!==null)for(var Te=t.suspenseyImages,K=0,V=0;V<Te.length;V++){var et=Te[V];if(!et.complete){var yt=et.getBoundingClientRect();if(0<yt.bottom&&0<yt.right&&yt.top<Z.innerHeight&&yt.left<Z.innerWidth){if(K+=$_(et),K>Yu){ie.length=Wt;break}et=new Promise(dM.bind(et)),ie.push(et)}}}if(0<ie.length)return Z=Promise.race([Promise.all(ie),new Promise(function(te){return setTimeout(te,500)})]).then(l,l),(st?Promise.allSettled([st.finished,Z]):Z).then(c,c);if(l(),st)return st.finished.then(c,c);c()},types:a});Q.__reactViewTransition=ot;var Mt=[];return ot.ready.then(function(){for(var Z=Q.documentElement.getAnimations({subtree:!0}),st=0;st<Z.length;st++){var Wt=Z[st],ie=Wt.effect,Te=ie.pseudoElement;if(Te!=null&&Te.startsWith("::view-transition")){Mt.push(Wt),Wt=ie.getKeyframes();for(var K=Te=void 0,V=!0,et=0;et<Wt.length;et++){var yt=Wt[et],te=yt.width;if(Te===void 0)Te=te;else if(Te!==te){V=!1;break}if(te=yt.height,K===void 0)K=te;else if(K!==te){V=!1;break}delete yt.width,delete yt.height,yt.transform==="none"&&delete yt.transform}V&&Te!==void 0&&K!==void 0&&(ie.setKeyframes(Wt),V=getComputedStyle(ie.target,ie.pseudoElement),V.width!==Te||V.height!==K)&&(V=Wt[0],V.width=Te,V.height=K,V=Wt[Wt.length-1],V.width=Te,V.height=K,ie.setKeyframes(Wt))}}p()},function(Z){Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&I(Z)}finally{r(),l(),p()}}),ot.finished.finally(function(){for(var Z=0;Z<Mt.length;Z++)Mt[Z].cancel();Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null),b()}),ot}catch{return r(),l(),p(),null}}function jr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}jr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},jr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[l])}return r},jr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function L_(t){return{name:t,group:new jr("group",t),imagePair:new jr("image-pair",t),old:new jr("old",t),new:new jr("new",t)}}function _i(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}_i.prototype.addEventListener=function(t,n,a){var r=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(P_(c,t,n,a)===-1){var p=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(I){p.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(l=p.removeEventListener.bind(p,t,n,a),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=qs(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),_(this._fragmentFiber.child,!1,pM,t,b,r)}this._eventListeners=c}};function pM(t,n,a,r){return x(t).addEventListener(n,a,r),!1}_i.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=P_(r,t,n,a),n!==-1)){var l=r[n];a=l.attachedListener;var c=l.cleanup;l=qs(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,mM,t,a,l),r.splice(n,1),c!==null&&c()}};function mM(t,n,a,r){return x(t).removeEventListener(n,a,r),!1}function qs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function O_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function P_(t,n,a,r){if(t.length===0)return-1;r=O_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&O_(c.optionsOrUseCapture)===r)return l}return-1}_i.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];r.addEventListener(c.type,c.attachedListener,qs(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],r.removeEventListener(c.type,c.attachedListener,qs(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},_i.prototype.focus=function(t){_(this._fragmentFiber.child,!0,I_,t,void 0,void 0)};function I_(t,n){return t.tag===6?!1:(t=x(t),RM(t,n))}_i.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,nh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!I_(n[a],t);a--);};function nh(t,n){return n.push(t),!1}_i.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=x(t),t=ll(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,gM,t,void 0,void 0))};function gM(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}_i.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,_M,t,void 0,void 0)};function _M(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}_i.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,vM,t,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var r=Gi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Gi[n++]=r}Gi.length=n}};function vM(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var Gi=[],ih=!1;function SM(t,n,a){Gi.push({fragmentInstance:t,observer:n,instance:a}),ih||(ih=!0,CM(function(){ih=!1;var r=Gi;Gi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}_i.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,xM,t,void 0,void 0),t};function xM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}_i.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},_i.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,nh,a,void 0,void 0);var r=x(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=r=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=R(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),l=x(a[a.length-1]);var c=E(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var p=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),I=p&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&c&&p&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&l===t||I||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:p,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||yM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function yM(t,n,a,r,l){var c=Xt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=v(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=P(a,c,O),n===null?n=!1:(_(n,!0,z,c,a),c=M,M=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=P(r,c,O),n===null?n=!1:(_(n,!0,L,c,r),c=M,D=M=null,n=c!==null)),n):!1}function F_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}_i.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];_(this._fragmentFiber.child,!1,nh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=R(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=x(r),F_(t,a);return}if(r=x(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var l=n[r];l.tag===6?(l=x(l),F_(l,a)):x(l).scrollIntoView(t),r+=a?-1:1}};function MM(t,n){return t=x(t),z_(t,n),!1}function z_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function B_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.addEventListener(l.type,l.attachedListener,qs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var p=0,b=0;b<Gi.length;b++){var I=Gi[b];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(Gi[p++]=I)}Gi.length=p,c.observe(t)}),z_(t,n))}function EM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.removeEventListener(l.type,l.attachedListener,qs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?SM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ah(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ah(a),Ot(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function TM(t,n,a,r){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Lt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ni(t.nextSibling),t===null)break}return null}function bM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ni(t.nextSibling),t===null))return null;return t}function H_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ni(t.nextSibling),t===null))return null;return t}function rh(t){return t.data==="$?"||t.data==="$~"}function sh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function AM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ni(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var oh=null;function G_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ni(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function V_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function RM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function CM(t){C_(function(){C_(function(n){return t(n)})})}function k_(t,n,a){switch(n=ll(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function X_(t,n,a){for(var r in a){var l=a[r];a.hasOwnProperty(r)&&l!=null&&Qe(t,n,r,null,iM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ki&&(t.onclick=null),Ot(t)}function lh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ot(t)}var Di=new Map,W_=new Set;function ul(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Na=Ct.d;Ct.d={f:wM,r:NM,D:DM,C:UM,L:LM,m:OM,X:IM,S:PM,M:FM};function wM(){var t=Na.f(),n=zu();return t||n}function NM(t){var n=ee(t);n!==null&&n.tag===5&&n.type==="form"?Yg(n):Na.r(t)}var Ys=typeof document>"u"?null:document;function q_(t,n,a){var r=Ys;if(r&&typeof n=="string"&&n){var l=Ei(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),W_.has(l)||(W_.add(l),t={rel:t,crossOrigin:a,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),zn(n,"link",t),kt(n),r.head.appendChild(n)))}}function DM(t){Na.D(t),q_("dns-prefetch",t,null)}function UM(t,n){Na.C(t,n),q_("preconnect",t,n)}function LM(t,n,a){Na.L(t,n,a);var r=Ys;if(r&&t&&n){var l='link[rel="preload"][as="'+Ei(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Ei(a.imageSizes)+'"]')):l+='[href="'+Ei(t)+'"]';var c=l;switch(n){case"style":c=Zs(t);break;case"script":c=Ks(t)}if(!(Di.has(c)||(t=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Di.set(c,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(cl(c))||n==="script"&&r.querySelector(fl(c))))){var p=r.createElement("link");zn(p,"link",t),n==="style"&&(p[Jt]=!0,p.onload=p.onerror=function(){Ae(p)}),kt(p),r.head.appendChild(p)}}}function OM(t,n){Na.m(t,n);var a=Ys;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+Ei(r)+'"][href="'+Ei(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ks(t)}if(!Di.has(c)&&(t=y({rel:"modulepreload",href:t},n),Di.set(c,t),a.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fl(c)))return}r=a.createElement("link"),zn(r,"link",t),kt(r),a.head.appendChild(r)}}}function PM(t,n,a){Na.S(t,n,a);var r=Ys;if(r&&t){var l=ye(r).hoistableStyles,c=Zs(t);n=n||"default";var p=l.get(c);if(!p){var b={loading:0,preload:null};if(p=r.querySelector(cl(c)))b.loading=5;else{t=y({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Di.get(c))&&uh(t,a);var I=p=r.createElement("link");kt(I),zn(I,"link",t),I._p=new Promise(function(Q,ot){I.onload=Q,I.onerror=ot}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Wu(p,n,r)}p={type:"stylesheet",instance:p,count:1,state:b},l.set(c,p)}}}function IM(t,n){Na.X(t,n);var a=Ys;if(a&&t){var r=ye(a).hoistableScripts,l=Ks(t),c=r.get(l);c||(c=a.querySelector(fl(l)),c||(t=y({src:t,async:!0},n),(n=Di.get(l))&&ch(t,n),c=a.createElement("script"),kt(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function FM(t,n){Na.M(t,n);var a=Ys;if(a&&t){var r=ye(a).hoistableScripts,l=Ks(t),c=r.get(l);c||(c=a.querySelector(fl(l)),c||(t=y({src:t,async:!0,type:"module"},n),(n=Di.get(l))&&ch(t,n),c=a.createElement("script"),kt(c),zn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Y_(t,n,a,r){var l=(l=xt.current)?ul(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Zs(a.href),n=ye(l).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Zs(a.href);var c=ye(l).hoistableStyles,p=c.get(t);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,p),(c=l.querySelector(cl(t)))?c._p||(p.instance=c,p.state.loading=5):(c=Di.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(t,c)),zM(l,t,c,p.state))),n&&r===null)throw Error(s(528,""));return p}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ks(a),n=ye(l).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Zs(t){return'href="'+Ei(t)+'"'}function cl(t){return'link[rel="stylesheet"]['+t+"]"}function Z_(t){return y({},t,{"data-precedence":t.precedence,precedence:null})}function zM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Jt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Jt]=!0,n.onload=n.onerror=Ae.bind(null,n),zn(n,"link",a),kt(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Ks(t){return'[src="'+Ei(t)+'"]'}function fl(t){return"script[async]"+t}function K_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Ei(a.href)+'"]');if(r)return n.instance=r,kt(r),r;var l=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),kt(r),zn(r,"style",l),Wu(r,a.precedence,t),n.instance=r;case"stylesheet":l=Zs(a.href);var c=t.querySelector(cl(l));if(c)return n.state.loading|=4,n.instance=c,kt(c),c;r=Z_(a),(l=Di.get(l))&&uh(r,l),c=(t.ownerDocument||t).createElement("link"),kt(c);var p=c;return p._p=new Promise(function(b,I){p.onload=b,p.onerror=I}),zn(c,"link",r),n.state.loading|=4,Wu(c,a.precedence,t),n.instance=c;case"script":return c=Ks(a.src),(l=t.querySelector(fl(c)))?(n.instance=l,kt(l),l):(r=a,(l=Di.get(c))&&(r=y({},a),ch(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),kt(l),zn(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Wu(r,a.precedence,t));return n.instance}function Wu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,p=0;p<r.length;p++){var b=r[p];if(b.dataset.precedence===n)c=b;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function uh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ch(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var qu=null;function Q_(t,n,a){if(qu===null){var r=new Map,l=qu=new Map;l.set(a,r)}else l=qu,r=l.get(a),r||(r=new Map,l.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Lt]||c[Mn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var p=c.getAttribute(n)||"";p=t+p;var b=r.get(p);b?b.push(c):r.set(p,[c])}}return r}function fh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function BM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function j_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function J_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function $_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function tv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=$_(n),t.suspenseyImages.push(n)),t=VM.bind(t),n.decode().then(t,t))}function HM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Zs(r.href),c=n.querySelector(cl(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=dl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,kt(c);return}c=n.ownerDocument||n,r=Z_(r),(l=Di.get(l))&&uh(r,l),c=c.createElement("link"),kt(c);var p=c;p._p=new Promise(function(b,I){p.onload=b,p.onerror=I}),zn(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=dl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Yu=0;function GM(t,n){return t.stylesheets&&t.count===0&&Ku(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Yu===0&&(Yu=62500*rM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Yu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function ev(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ku(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function dl(){this.count--,ev(this)}function VM(){this.imgCount--,ev(this)}var Zu=null;function Ku(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Zu=new Map,n.forEach(kM,t),Zu=null,dl.call(t))}function kM(t,n){if(!(n.state.loading&4)){var a=Zu.get(t);if(a)var r=a.get(null);else{a=new Map,Zu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var p=l[c];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(a.set(p.dataset.precedence,p),r=p)}r&&a.set(null,r)}l=n.instance,p=l.getAttribute("data-precedence"),c=a.get(p)||r,c===r&&a.set(null,l),a.set(p,l),this.count++,r=dl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Qs={$$typeof:nt,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function XM(t,n,a,r,l,c,p,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fs(0),this.hiddenUpdates=fs(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function nv(t,n,a,r,l,c,p,b,I,Q,ot,Mt){return t=new XM(t,n,a,p,I,Q,ot,Mt,b),n=1,c===!0&&(n|=24),c=$n(3,null,null,n),t.current=c,c.stateNode=t,n=Af(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Nf(c),t}function iv(t){return t?(t=Ms,t):Ms}function av(t,n,a,r,l,c){l=iv(l),r.context===null?r.context=l:r.pendingContext=l,r=tr(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=er(t,r,n),a!==null&&(ii(a,t,n),ko(a,t,n))}function rv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function dh(t,n){rv(t,n),(t=t.alternate)&&rv(t,n)}function sv(t){if(t.tag===13||t.tag===31){var n=Or(t,67108864);n!==null&&ii(n,t,67108864),dh(t,67108864)}}function ov(t){if(t.tag===13||t.tag===31){var n=gi();n=Ao(n);var a=Or(t,n);a!==null&&ii(a,t,n),dh(t,n)}}var js=!0;function WM(t,n,a,r){var l=mt.T;mt.T=null;var c=Ct.p;try{Ct.p=2,hh(t,n,a,r)}finally{Ct.p=c,mt.T=l}}function qM(t,n,a,r){var l=mt.T;mt.T=null;var c=Ct.p;try{Ct.p=8,hh(t,n,a,r)}finally{Ct.p=c,mt.T=l}}function hh(t,n,a,r){if(js){var l=ph(r);if(l===null)Zd(t,n,r,Qu,a),uv(t,r);else if(ZM(l,t,n,a,r))r.stopPropagation();else if(uv(t,r),n&4&&-1<YM.indexOf(t)){for(;l!==null;){var c=ee(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var p=Oi(c.pendingLanes);if(p!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;p;){var I=1<<31-$t(p);b.entanglements[1]|=I,p&=~I}ra(c),(ke&6)===0&&(Pu=pt()+500,rl(0))}}break;case 31:case 13:b=Or(c,2),b!==null&&ii(b,c,2),zu(),dh(c,2)}if(c=ph(r),c===null&&Zd(t,n,r,Qu,a),c===l)break;l=c}l!==null&&r.stopPropagation()}else Zd(t,n,r,null,a)}}function ph(t){return t=Jc(t),mh(t)}var Qu=null;function mh(t){if(Qu=null,t=Xt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Qu=t,null}function lv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(St()){case It:return 2;case B:return 8;case vt:case gt:return 32;case Ft:return 268435456;default:return 32}default:return 32}}var gh=!1,hr=null,pr=null,mr=null,hl=new Map,pl=new Map,gr=[],YM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function uv(t,n){switch(t){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":pr=null;break;case"mouseover":case"mouseout":mr=null;break;case"pointerover":case"pointerout":hl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(n.pointerId)}}function ml(t,n,a,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},n!==null&&(n=ee(n),n!==null&&sv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function ZM(t,n,a,r,l){switch(n){case"focusin":return hr=ml(hr,t,n,a,r,l),!0;case"dragenter":return pr=ml(pr,t,n,a,r,l),!0;case"mouseover":return mr=ml(mr,t,n,a,r,l),!0;case"pointerover":var c=l.pointerId;return hl.set(c,ml(hl.get(c)||null,t,n,a,r,l)),!0;case"gotpointercapture":return c=l.pointerId,pl.set(c,ml(pl.get(c)||null,t,n,a,r,l)),!0}return!1}function cv(t){var n=Xt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Il(t.priority,function(){ov(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Il(t.priority,function(){ov(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ju(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ph(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);jc=r,a.target.dispatchEvent(r),jc=null}else return n=ee(a),n!==null&&sv(n),t.blockedOn=a,!1;n.shift()}return!0}function fv(t,n,a){ju(t)&&a.delete(n)}function KM(){gh=!1,hr!==null&&ju(hr)&&(hr=null),pr!==null&&ju(pr)&&(pr=null),mr!==null&&ju(mr)&&(mr=null),hl.forEach(fv),pl.forEach(fv)}function Ju(t,n){t.blockedOn===n&&(t.blockedOn=null,gh||(gh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,KM)))}var $u=null;function dv(t){$u!==t&&($u=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){$u===t&&($u=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(mh(r||a)===null)continue;break}var c=ee(a);c!==null&&(t.splice(n,3),n-=3,jf(c,{pending:!0,data:l,method:a.method,action:r},r,l))}}))}function Js(t){function n(I){return Ju(I,t)}hr!==null&&Ju(hr,t),pr!==null&&Ju(pr,t),mr!==null&&Ju(mr,t),hl.forEach(n),pl.forEach(n);for(var a=0;a<gr.length;a++){var r=gr[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<gr.length&&(a=gr[0],a.blockedOn===null);)cv(a),a.blockedOn===null&&gr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var l=a[r],c=a[r+1],p=l[Ln]||null;if(typeof c=="function")p||dv(a);else if(p){var b=null;if(c&&c.hasAttribute("formAction")){if(l=c,p=c[Ln]||null)b=p.formAction;else if(mh(l)!==null)continue}else b=p.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),dv(a)}}}function hv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(p){return l=p})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function _h(t){this._internalRoot=t}tc.prototype.render=_h.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=gi();av(a,r,t,n,null,null)},tc.prototype.unmount=_h.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;av(t.current,2,null,t,null,null),zu(),n[A]=null}};function tc(t){this._internalRoot=t}tc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ro();t={blockedOn:null,target:t,priority:n};for(var a=0;a<gr.length&&n!==0&&n<gr[a].priority;a++);gr.splice(a,0,t),a===0&&cv(t)}};var pv=e.version;if(pv!=="19.3.1")throw Error(s(527,pv,"19.3.1"));Ct.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?S(t):null,t=t===null?null:t.stateNode,t};var QM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ec=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ec.isDisabled&&ec.supportsFiber)try{ae=ec.inject(QM),ue=ec}catch{}}return _l.createRoot=function(t,n){if(!u(t))throw Error(s(299));var a=!1,r="",l=i0,c=a0,p=r0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(p=n.onRecoverableError)),n=nv(t,1,!1,null,null,a,r,null,l,c,p,hv),t[A]=n.current,Yd(t),new _h(n)},_l.hydrateRoot=function(t,n,a){if(!u(t))throw Error(s(299));var r=!1,l="",c=i0,p=a0,b=r0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(p=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=nv(t,1,!0,n,a??null,r,l,I,c,p,b,hv),n.context=iv(null),a=n.current,r=gi(),r=Ao(r),l=tr(r),l.callback=null,er(a,l,r),a=r,n.current.lanes=a,Xa(n,a),ra(n),t[A]=n.current,Yd(t),new tc(n)},_l.version="19.3.1",_l}var Tv;function sE(){if(Tv)return xh.exports;Tv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),xh.exports=rE(),xh.exports}var oE=sE();const bv=[{id:"about",title:"About"},{id:"works",title:"Works"},{id:"practice",title:"Practice"},{id:"contact",title:"Contact"}],Ga="Technology Expert - AI FOSS Professional",ca="ankit_998877@yahoo.com",Al=[{name:"OSS audits",dest:{page:"practice",caseId:"audits"},kind:"card",kicker:"Clearance",title:"OSS audits",body:"Composition analysis, license identification, and a ship, fix, or escalate call. Protex, Hub, and FOSSology, used on the actual tree.",chips:["Protex","Hub","FOSSology"]},{name:"Remediation",dest:{page:"practice",caseId:"remediation"},kind:"card",kicker:"Conflicts",title:"Remediation",body:"Copyleft conflicts, missing notices, and version upgrades — fixed with as little churn to the roadmap as the license allows.",chips:["GPL","MIT","Apache-2.0"]},{name:"Python & SBOM",dest:{page:"practice",caseId:"python"},kind:"card",kicker:"Automation",title:"Python & SBOM",body:"Scan parsers, SBOM generators, and short dashboards that take a review from days down to hours.",chips:["Python","SBOM","Scripting"]},{name:"AI-assisted review",dest:{page:"practice",caseId:"ai"},kind:"card",kicker:"Human in the loop",title:"AI-assisted review",body:"Models triage findings, draft notices, and explain risk in plain language. A person still makes the call.",chips:["Triage","Drafting","QA"]},{name:"Ankit Sharma",dest:{page:"about",focus:0},kind:"portrait"},{name:"Web development",dest:{page:"practice",caseId:"web"},kind:"card",kicker:"Interfaces",title:"Web development",body:"Clean, responsive interfaces for reports and internal tools. Accessible, fast, and ready for a real release.",chips:["HTML","CSS","JS"]},{name:"FOSS training",dest:{page:"practice",caseId:"training"},kind:"card",kicker:"Enablement",title:"FOSS training",body:"Guardrails developers actually follow: contribution rules, approval flows, and office hours instead of a policy binder.",chips:["Policy","Training"]},{name:"Scan to ship",dest:{page:"practice",caseId:"method"},kind:"steps"},{name:"Off the desk",dest:{page:"about",focus:3},kind:"life"}],tp=["Profile","About","In numbers","Experience"],bc=[{when:"2014 — 2016",company:"Lyra Infosystems",title:"Solutions Consultant",body:"Learned the compliance craft end to end: scanning, triage, and client-facing remediation guidance.",mark:"L"},{when:"2016 — 2019",company:"Siemens",title:"License Management Risk Specialist",body:"Owned license-risk reviews for large product lines and turned ambiguous findings into shippable decisions.",mark:"S"},{when:"2019 — 2021",company:"Edgeverve",title:"Member, IP Professional",body:"Bridged IP policy and engineering delivery — process, training, and pre-release clearance.",mark:"E"},{when:"2021 — Now",company:"Amdocs",title:Ga,body:"Leading OSS compliance at scale, plus Python automation and AI-assisted review workflows.",mark:"A",current:!0}],Yp=[{n:"01",title:"Scan",body:"Inventory everything. Assume nothing."},{n:"02",title:"Triage",body:"Separate noise from real license risk."},{n:"03",title:"Remediate",body:"Fix with code, upgrades, or notices."},{n:"04",title:"Ship",body:"Document, automate, and train the team."}],bS=[{title:"Novel reading",body:"Exploring worlds through words — a steady source of focus and empathy."},{title:"Table tennis & cricket",body:"Fast reflexes at the table, patience at the crease."},{title:"Blogging",body:"Compliance notes, Python tips, and AI notes in the plain version."}],lE=[{name:"OSS compliance",value:"90"},{name:"Python",value:"75"},{name:"Vibe coding",value:"75"},{name:"Artificial intelligence",value:"70"},{name:"Web development",value:"70"}],Qn=[{id:"audits",n:"01",title:"OSS audits & clearance",small:"Inventory to sign-off",lede:"A full picture of third-party code, and a decision a release can use.",intro:"Composition analysis, license identification, and risk sign-off using Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology. The output is a ship, fix, or escalate call for each finding — not an 80-page PDF.",facts:[{dt:"Where",dd:"Product trees",small:"Before a release leaves"},{dt:"Tools",dd:"Protex, Hub, FOSSology",small:"Code Centre as well"},{dt:"Result",dd:"A clearance a release can hold",small:"Ship, fix, or escalate"}],points:["Full inventory of third-party code. Nothing is assumed to be first-party.","License identification and obligation mapping: attribution, source disclosure, restrictions.","Conflict triage, then one decision per finding."],chips:["Protex","Hub","FOSSology","Code Centre"],close:"The best audit is the one engineering can act on the same week."},{id:"remediation",n:"02",title:"License remediation",small:"Fix the finding",lede:"Copyleft, attribution, and upgrades — with as little roadmap churn as the license allows.",intro:"A finding that only names a problem stops a release. Remediation proposes the upgrade, the patch, or the notice, and stays until the tree actually matches it.",facts:[{dt:"Typical conflicts",dd:"Copyleft and notice gaps",small:"GPL, MIT, Apache-2.0"},{dt:"Preference",dd:"Upgrade or patch",small:"Not a waiver essay"},{dt:"Leaves behind",dd:"A short playbook",small:"So the next scan is quieter"}],points:["Copyleft conflicts resolved against what the product actually distributes.","Attribution and notice gaps closed in the artifact, not only in a spreadsheet.","Version upgrades chosen to clear the license with minimal churn."],chips:["GPL","MIT","Apache-2.0"],close:"Fix it in the tree. The document should describe a fix that already landed."},{id:"python",n:"03",title:"Python automation",small:"Less manual review",lede:"Parsers, SBOMs, and small tools so compliance stops being a hand craft.",intro:"Scan output is only useful if someone can read it before the release train moves. Python utilities turn that output into an SBOM, a notice file, or a page a developer will actually open.",facts:[{dt:"Built with",dd:"Python",small:"Small and maintainable"},{dt:"Outputs",dd:"SBOM and notices",small:"Plus a short dashboard"},{dt:"Effect",dd:"Days become hours",small:"On a repeat review"}],points:["Scan parsers that drop the noise before a person reads the list.","SBOM and notice generators tied to the build, not to a one-off spreadsheet.","Lightweight reporting pages for the people who have to ship."],chips:["Python","SBOM","Scripting"],close:"Automation stays behind when the review ends. The next release should not start from zero."},{id:"ai",n:"04",title:"AI-assisted review",small:"Still a human sign-off",lede:"Use the model for triage and drafting. Keep the decision with a person.",intro:"AI is good at a first pass: grouping findings, drafting a notice, explaining a license in plain language. It is not the reviewer of record. Every call that changes a release is checked.",facts:[{dt:"Used for",dd:"Triage and drafts",small:"Not the final call"},{dt:"Checked by",dd:"A person",small:"Before it reaches the tree"},{dt:"Tone",dd:"Plain language",small:"Engineers can read it"}],points:["Cluster noisy scanner output so the real conflicts surface first.","Draft notices and explanations a developer does not have to translate.","QA the draft against the license text before it is treated as advice."],chips:["Triage","Drafting","QA"],close:"The model drafts. The reviewer signs."},{id:"web",n:"05",title:"Web development",small:"Tools people open",lede:"Interfaces for reports and internal tools — fast, responsive, and accessible.",intro:"Compliance work dies in inboxes. A small, clear interface — a report, a tracker, a notice page — is often the difference between a finding that gets fixed and one that gets forwarded.",facts:[{dt:"Scope",dd:"Reports and tools",small:"Not a marketing site by default"},{dt:"Stack",dd:"HTML, CSS, JS",small:"Whatever the team will maintain"},{dt:"Bar",dd:"Production-ready",small:"Accessible and fast"}],points:["Pages that explain a scan without making the reader learn the scanner.","Responsive layouts, because reviews happen on whatever screen is nearby.","No framework the team cannot carry after the engagement."],chips:["HTML","CSS","JS"],close:"If the report is unpleasant to open, the review is not finished."},{id:"training",n:"06",title:"FOSS training & policy",small:"Rules people follow",lede:"Contribution rules, approval flows, and office hours — written for engineers.",intro:"Policy that only legal can read does not change a pull request. Training here is short, specific, and backed by a person who will answer the awkward case.",facts:[{dt:"Form",dd:"Office hours",small:"Plus a short written rule"},{dt:"Covers",dd:"Contribution and approval",small:"Before code is merged"},{dt:"Test",dd:"Developers follow it",small:"Without a translator"}],points:["Contribution rules that say what to do with an inbound license, not only what to fear.","An approval flow small enough to survive a release week.","Office hours for the case the document did not name."],chips:["Policy","Enablement"],close:"A guardrail nobody follows is just a PDF."},{id:"method",n:"07",title:"Scan to ship",small:"How a review runs",lede:"Four moves. The same ones, whether the tree is familiar or not.",intro:"Engagements are practical and audit-ready. The sequence does not change when the scanner does: know what is in the tree, decide what is actually risk, fix that, then leave the team able to do it again.",facts:[{dt:"01",dd:"Scan",small:"Inventory everything"},{dt:"02",dd:"Triage",small:"Drop the noise"},{dt:"03",dd:"Remediate",small:"Code, upgrade, or notice"},{dt:"04",dd:"Ship",small:"Document, automate, train"}],points:Yp.map(o=>`${o.n} ${o.title}. ${o.body}`),chips:["Scan","Triage","Remediate","Ship"],close:"When the review ends, the next one should start further along."}],AS=[{q:"What does an OSS compliance review actually cover?",a:"Full inventory of third-party code, license identification, obligation mapping (attribution, source disclosure, restrictions), conflict triage, and a clear ship, fix, or escalate decision for each finding."},{q:"How do you work with engineering teams?",a:"Async-first and developer-friendly: a shared tracker, minimal meetings, and fixes proposed as upgrades or patches — not just a list of problems. Automation and short playbooks stay behind when the review ends."},{q:"Can you help with Python or internal tooling?",a:"Yes. Small, maintainable Python utilities — scan parsers, SBOM and notice generators, and lightweight reporting pages — so compliance work stops being manual."}],uE=["OSS audit","Remediation","Python tooling","Team training","Web tool","Something else"],Av=["10:00","11:30","14:00","16:30"];function la(){return typeof window>"u"?!1:window.matchMedia("(pointer: coarse)").matches||window.innerWidth/window.innerHeight<.9}function vl(o){return(o==="works"||o==="about")&&la()?0:-1}function Rv(o){const e=o.replace(/^#/,"").trim();if(!e)return null;const[i,s]=e.split("/");if(i!=="works"&&i!=="about"&&i!=="practice"&&i!=="contact")return null;const u=i==="practice"&&s&&Qn.some(f=>f.id===s)?s:void 0;return{page:i,caseId:u}}function cE(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date)}function fE(o,e){const[i,s,u]=o.split("-").map(Number),f=new Date(Date.UTC(i,s-1,u+e,6,0,0));return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(f)}function Ac(o,e){const[i,s,u]=o.split("-").map(Number),f=new Date(Date.UTC(i,s-1,u,6,0,0));return new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",...e}).format(f)}function dE(o){const e=cE(),i=[];for(let s=1;i.length<o&&s<24;s++){const u=fE(e,s),f=Ac(u,{weekday:"short"});f==="Sat"||f==="Sun"||i.push(u)}return i}const Zp="187",hE=0,Cv=1,pE=2,Rc=1,mE=2,Tl=3,is=0,oi=1,Ia=2,po=0,Rl=1,wv=2,Nv=3,Dv=4,gE=5,ho=100,_E=101,vE=102,SE=103,xE=104,yE=200,ME=201,EE=202,TE=203,RS=204,CS=205,bE=206,AE=207,RE=208,CE=209,wE=210,NE=211,DE=212,UE=213,LE=214,ep=0,np=1,ip=2,Cl=3,ap=4,rp=5,sp=6,op=7,wS=0,OE=1,PE=2,za=0,NS=1,DS=2,US=3,LS=4,OS=5,PS=6,IS=7,FS=300,go=301,wl=302,Th=303,bh=304,lp=1e3,Fa=1001,up=1002,Hn=1003,IE=1004,nc=1005,si=1006,Ah=1007,br=1008,Li=1009,zS=1010,BS=1011,Nl=1012,Kp=1013,pa=1014,fa=1015,ma=1016,Qp=1017,jp=1018,_o=1020,HS=35902,GS=35899,VS=1021,kS=1022,da=1023,Rr=1026,Ar=1027,XS=1028,Jp=1029,as=1030,$p=1031,tm=1033,Cc=33776,wc=33777,Nc=33778,Dc=33779,cp=35840,fp=35841,dp=35842,hp=35843,pp=36196,mp=37492,gp=37496,_p=37488,vp=37489,Oc=37490,Sp=37491,xp=37808,yp=37809,Mp=37810,Ep=37811,Tp=37812,bp=37813,Ap=37814,Rp=37815,Cp=37816,wp=37817,Np=37818,Dp=37819,Up=37820,Lp=37821,Op=36492,Pp=36494,Ip=36495,Fp=36283,zp=36284,Pc=36285,Bp=36286,FE=3200,Uv=0,zE=1,Tr="",ai="srgb",Ic="srgb-linear",Fc="linear",je="srgb",Rh=7680,BE=519,HE=512,GE=513,VE=514,WS=515,kE=516,XE=517,qS=518,YS=519,WE=35044,Lv="300 es",Yi=2e3,zc=2001;function qE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Bc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function YE(){const o=Bc("canvas");return o.style.display="block",o}const Ov={};function Pv(...o){const e="THREE."+o.shift();console.log(e,...o)}function ZS(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ve(...o){o=ZS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Be(...o){o=ZS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function Uc(...o){const e=o.join(" ");e in Ov||(Ov[e]=!0,ve(...o))}function ZE(o,e,i){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const KE={[ep]:ep,[ip]:sp,[ap]:ap,[Cl]:rp,[np]:np,[sp]:ip,[op]:op,[rp]:Cl};class os{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const u=s[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ch=Math.PI/180,Hp=180/Math.PI;function Dl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]).toLowerCase()}function Ie(o,e,i){return Math.max(e,Math.min(i,o))}function QE(o,e){return(o%e+e)%e}function wh(o,e,i){return(1-i)*o+i*e}function jE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function em(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function JE(o,e){if(e.constructor===Float32Array)return o;const i=em(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function $E(o,e){if(e.constructor===Float32Array)return o;const i=em(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const um=class um{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6],this.y=u[1]*i+u[4]*s+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ie(this.x,e.x,i.x),this.y=Ie(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ie(this.x,e,i),this.y=Ie(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ie(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ie(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),u=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*u+e.x,this.y=f*u+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};um.prototype.isVector2=!0;let He=um;class yo{constructor(e=0,i=0,s=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=u}static slerpFlat(e,i,s,u,f,d,h){let g=s[u+0],m=s[u+1],S=s[u+2],_=s[u+3],v=f[d+0],E=f[d+1],R=f[d+2],U=f[d+3];if(_!==U||g!==v||m!==E||S!==R){let x=g*v+m*E+S*R+_*U;x<0&&(v=-v,E=-E,R=-R,U=-U,x=-x);let M=1-h;if(x<.9995){const D=Math.acos(x),z=Math.sin(D);M=Math.sin(M*D)/z,h=Math.sin(h*D)/z,g=g*M+v*h,m=m*M+E*h,S=S*M+R*h,_=_*M+U*h}else{g=g*M+v*h,m=m*M+E*h,S=S*M+R*h,_=_*M+U*h;const D=1/Math.sqrt(g*g+m*m+S*S+_*_);g*=D,m*=D,S*=D,_*=D}}e[i]=g,e[i+1]=m,e[i+2]=S,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,u,f,d){const h=s[u],g=s[u+1],m=s[u+2],S=s[u+3],_=f[d],v=f[d+1],E=f[d+2],R=f[d+3];return e[i]=h*R+S*_+g*E-m*v,e[i+1]=g*R+S*v+m*_-h*E,e[i+2]=m*R+S*E+h*v-g*_,e[i+3]=S*R-h*_-g*v-m*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,u){return this._x=e,this._y=i,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,u=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,m=h(s/2),S=h(u/2),_=h(f/2),v=g(s/2),E=g(u/2),R=g(f/2);switch(d){case"XYZ":this._x=v*S*_+m*E*R,this._y=m*E*_-v*S*R,this._z=m*S*R+v*E*_,this._w=m*S*_-v*E*R;break;case"YXZ":this._x=v*S*_+m*E*R,this._y=m*E*_-v*S*R,this._z=m*S*R-v*E*_,this._w=m*S*_+v*E*R;break;case"ZXY":this._x=v*S*_-m*E*R,this._y=m*E*_+v*S*R,this._z=m*S*R+v*E*_,this._w=m*S*_-v*E*R;break;case"ZYX":this._x=v*S*_-m*E*R,this._y=m*E*_+v*S*R,this._z=m*S*R-v*E*_,this._w=m*S*_+v*E*R;break;case"YZX":this._x=v*S*_+m*E*R,this._y=m*E*_+v*S*R,this._z=m*S*R-v*E*_,this._w=m*S*_-v*E*R;break;case"XZY":this._x=v*S*_-m*E*R,this._y=m*E*_-v*S*R,this._z=m*S*R+v*E*_,this._w=m*S*_+v*E*R;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,u=Math.sin(s);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],u=i[4],f=i[8],d=i[1],h=i[5],g=i[9],m=i[2],S=i[6],_=i[10],v=s+h+_;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(S-g)*E,this._y=(f-m)*E,this._z=(d-u)*E}else if(s>h&&s>_){const E=2*Math.sqrt(1+s-h-_);this._w=(S-g)/E,this._x=.25*E,this._y=(u+d)/E,this._z=(f+m)/E}else if(h>_){const E=2*Math.sqrt(1+h-s-_);this._w=(f-m)/E,this._x=(u+d)/E,this._y=.25*E,this._z=(g+S)/E}else{const E=2*Math.sqrt(1+_-s-h);this._w=(d-u)/E,this._x=(f+m)/E,this._y=(g+S)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ie(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const u=Math.min(1,i/s);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,u=e._y,f=e._z,d=e._w,h=i._x,g=i._y,m=i._z,S=i._w;return this._x=s*S+d*h+u*m-f*g,this._y=u*S+d*g+f*h-s*m,this._z=f*S+d*m+s*g-u*h,this._w=d*S-s*h-u*g-f*m,this._onChangeCallback(),this}slerp(e,i){let s=e._x,u=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,u=-u,f=-f,d=-d,h=-h);let g=1-i;if(h<.9995){const m=Math.acos(h),S=Math.sin(m);g=Math.sin(g*m)/S,i=Math.sin(i*m)/S,this._x=this._x*g+s*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this._onChangeCallback()}else this._x=this._x*g+s*i,this._y=this._y*g+u*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const cm=class cm{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Iv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Iv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*u,this.y=f[1]*i+f[4]*s+f[7]*u,this.z=f[2]*i+f[5]*s+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,u=this.z,f=e.x,d=e.y,h=e.z,g=e.w,m=2*(d*u-h*s),S=2*(h*i-f*u),_=2*(f*s-d*i);return this.x=i+g*m+d*_-h*S,this.y=s+g*S+h*m-f*_,this.z=u+g*_+f*S-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*u,this.y=f[1]*i+f[5]*s+f[9]*u,this.z=f[2]*i+f[6]*s+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ie(this.x,e.x,i.x),this.y=Ie(this.y,e.y,i.y),this.z=Ie(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ie(this.x,e,i),this.y=Ie(this.y,e,i),this.z=Ie(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ie(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,u=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=u*g-f*h,this.y=f*d-s*g,this.z=s*h-u*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Nh.copy(this).projectOnVector(e),this.sub(Nh)}reflect(e){return this.sub(Nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ie(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,u=this.z-e.z;return i*i+s*s+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const u=Math.sin(i)*e;return this.x=u*Math.sin(s),this.y=Math.cos(i)*e,this.z=u*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cm.prototype.isVector3=!0;let dt=cm;const Nh=new dt,Iv=new yo,fm=class fm{constructor(e,i,s,u,f,d,h,g,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,d,h,g,m)}set(e,i,s,u,f,d,h,g,m){const S=this.elements;return S[0]=e,S[1]=u,S[2]=h,S[3]=i,S[4]=f,S[5]=g,S[6]=s,S[7]=d,S[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,d=s[0],h=s[3],g=s[6],m=s[1],S=s[4],_=s[7],v=s[2],E=s[5],R=s[8],U=u[0],x=u[3],M=u[6],D=u[1],z=u[4],L=u[7],O=u[2],P=u[5],y=u[8];return f[0]=d*U+h*D+g*O,f[3]=d*x+h*z+g*P,f[6]=d*M+h*L+g*y,f[1]=m*U+S*D+_*O,f[4]=m*x+S*z+_*P,f[7]=m*M+S*L+_*y,f[2]=v*U+E*D+R*O,f[5]=v*x+E*z+R*P,f[8]=v*M+E*L+R*y,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],S=e[8];return i*d*S-i*h*m-s*f*S+s*h*g+u*f*m-u*d*g}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],S=e[8],_=S*d-h*m,v=h*g-S*f,E=m*f-d*g,R=i*_+s*v+u*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);const U=1/R;return e[0]=_*U,e[1]=(u*m-S*s)*U,e[2]=(h*s-u*d)*U,e[3]=v*U,e[4]=(S*i-u*g)*U,e[5]=(u*f-h*i)*U,e[6]=E*U,e[7]=(s*g-m*i)*U,e[8]=(d*i-s*f)*U,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,u,f,d,h){const g=Math.cos(f),m=Math.sin(f);return this.set(s*g,s*m,-s*(g*d+m*h)+d+e,-u*m,u*g,-u*(-m*d+g*h)+h+i,0,0,1),this}scale(e,i){return Uc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(e,i)),this}rotate(e){return Uc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-e)),this}translate(e,i){return Uc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<9;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fm.prototype.isMatrix3=!0;let Se=fm;const Dh=new Se,Fv=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zv=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tT(){const o={enabled:!0,workingColorSpace:Ic,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===je&&(u.r=Ba(u.r),u.g=Ba(u.g),u.b=Ba(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===je&&(u.r=mo(u.r),u.g=mo(u.g),u.b=mo(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Tr?Fc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Ic]:{primaries:e,whitePoint:s,transfer:Fc,toXYZ:Fv,fromXYZ:zv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:s,transfer:je,toXYZ:Fv,fromXYZ:zv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),o}const Pe=tT();function Ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let $s;class eT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{$s===void 0&&($s=Bc("canvas")),$s.width=e.width,$s.height=e.height;const u=$s.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),s=$s}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const u=s.getImageData(0,0,e.width,e.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Ba(f[d]/255)*255;return s.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ba(i[s]/255)*255):i[s]=Ba(i[s]);return{data:i,width:e.width,height:e.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nT=0;class nm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=Dl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(Uh(u[d].image)):f.push(Uh(u[d]))}else f=Uh(u);s.url=f}return i||(e.images[this.uuid]=s),s}}function Uh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?eT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}let iT=0;const Lh=new dt;class Xn extends os{constructor(e=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,s=Fa,u=Fa,f=si,d=br,h=da,g=Li,m=Xn.DEFAULT_ANISOTROPY,S=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=Dl(),this.name="",this.source=new nm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=g,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){ve(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){ve(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==FS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lp:e.x=e.x-Math.floor(e.x);break;case Fa:e.x=e.x<0?0:1;break;case up:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lp:e.y=e.y-Math.floor(e.y);break;case Fa:e.y=e.y<0?0:1;break;case up:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=FS;Xn.DEFAULT_ANISOTROPY=1;const dm=class dm{constructor(e=0,i=0,s=0,u=1){this.x=e,this.y=i,this.z=s,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,u){return this.x=e,this.y=i,this.z=s,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*u+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,u,f;const g=e.elements,m=g[0],S=g[4],_=g[8],v=g[1],E=g[5],R=g[9],U=g[2],x=g[6],M=g[10];if(Math.abs(S-v)<.01&&Math.abs(_-U)<.01&&Math.abs(R-x)<.01){if(Math.abs(S+v)<.1&&Math.abs(_+U)<.1&&Math.abs(R+x)<.1&&Math.abs(m+E+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(m+1)/2,L=(E+1)/2,O=(M+1)/2,P=(S+v)/4,y=(_+U)/4,w=(R+x)/4;return z>L&&z>O?z<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(z),u=P/s,f=y/s):L>O?L<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(L),s=P/u,f=w/u):O<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(O),s=y/f,u=w/f),this.set(s,u,f,i),this}let D=Math.sqrt((x-R)*(x-R)+(_-U)*(_-U)+(v-S)*(v-S));return Math.abs(D)<.001&&(D=1),this.x=(x-R)/D,this.y=(_-U)/D,this.z=(v-S)/D,this.w=Math.acos((m+E+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ie(this.x,e.x,i.x),this.y=Ie(this.y,e.y,i.y),this.z=Ie(this.z,e.z,i.z),this.w=Ie(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ie(this.x,e,i),this.y=Ie(this.y,e,i),this.z=Ie(this.z,e,i),this.w=Ie(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ie(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dm.prototype.isVector4=!0;let pn=dm;class aT extends os{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new pn(0,0,e,i),this.scissorTest=!1,this.viewport=new pn(0,0,e,i),this.textures=[];const u=s.count;for(let f=0;f<u;f++)this.textures[f]=new Xn({width:e,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=s,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new nm(u)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ha extends aT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class KS extends Xn{constructor(e=null,i=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rT extends Xn{constructor(e=null,i=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Xc=class Xc{constructor(e,i,s,u,f,d,h,g,m,S,_,v,E,R,U,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,d,h,g,m,S,_,v,E,R,U,x)}set(e,i,s,u,f,d,h,g,m,S,_,v,E,R,U,x){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=u,M[1]=f,M[5]=d,M[9]=h,M[13]=g,M[2]=m,M[6]=S,M[10]=_,M[14]=v,M[3]=E,M[7]=R,M[11]=U,M[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,u=1/to.setFromMatrixColumn(e,0).length(),f=1/to.setFromMatrixColumn(e,1).length(),d=1/to.setFromMatrixColumn(e,2).length();return i[0]=s[0]*u,i[1]=s[1]*u,i[2]=s[2]*u,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,u=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(u),m=Math.sin(u),S=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const v=d*S,E=d*_,R=h*S,U=h*_;i[0]=g*S,i[4]=-g*_,i[8]=m,i[1]=E+R*m,i[5]=v-U*m,i[9]=-h*g,i[2]=U-v*m,i[6]=R+E*m,i[10]=d*g}else if(e.order==="YXZ"){const v=g*S,E=g*_,R=m*S,U=m*_;i[0]=v+U*h,i[4]=R*h-E,i[8]=d*m,i[1]=d*_,i[5]=d*S,i[9]=-h,i[2]=E*h-R,i[6]=U+v*h,i[10]=d*g}else if(e.order==="ZXY"){const v=g*S,E=g*_,R=m*S,U=m*_;i[0]=v-U*h,i[4]=-d*_,i[8]=R+E*h,i[1]=E+R*h,i[5]=d*S,i[9]=U-v*h,i[2]=-d*m,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const v=d*S,E=d*_,R=h*S,U=h*_;i[0]=g*S,i[4]=R*m-E,i[8]=v*m+U,i[1]=g*_,i[5]=U*m+v,i[9]=E*m-R,i[2]=-m,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const v=d*g,E=d*m,R=h*g,U=h*m;i[0]=g*S,i[4]=U-v*_,i[8]=R*_+E,i[1]=_,i[5]=d*S,i[9]=-h*S,i[2]=-m*S,i[6]=E*_+R,i[10]=v-U*_}else if(e.order==="XZY"){const v=d*g,E=d*m,R=h*g,U=h*m;i[0]=g*S,i[4]=-_,i[8]=m*S,i[1]=v*_+U,i[5]=d*S,i[9]=E*_-R,i[2]=R*_-E,i[6]=h*S,i[10]=U*_+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sT,e,oT)}lookAt(e,i,s){const u=this.elements;return vi.subVectors(e,i),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),vr.crossVectors(s,vi),vr.lengthSq()===0&&(Math.abs(s.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),vr.crossVectors(s,vi)),vr.normalize(),ic.crossVectors(vi,vr),u[0]=vr.x,u[4]=ic.x,u[8]=vi.x,u[1]=vr.y,u[5]=ic.y,u[9]=vi.y,u[2]=vr.z,u[6]=ic.z,u[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,d=s[0],h=s[4],g=s[8],m=s[12],S=s[1],_=s[5],v=s[9],E=s[13],R=s[2],U=s[6],x=s[10],M=s[14],D=s[3],z=s[7],L=s[11],O=s[15],P=u[0],y=u[4],w=u[8],tt=u[12],k=u[1],Y=u[5],$=u[9],lt=u[13],H=u[2],nt=u[6],q=u[10],X=u[14],ft=u[3],J=u[7],ut=u[11],Et=u[15];return f[0]=d*P+h*k+g*H+m*ft,f[4]=d*y+h*Y+g*nt+m*J,f[8]=d*w+h*$+g*q+m*ut,f[12]=d*tt+h*lt+g*X+m*Et,f[1]=S*P+_*k+v*H+E*ft,f[5]=S*y+_*Y+v*nt+E*J,f[9]=S*w+_*$+v*q+E*ut,f[13]=S*tt+_*lt+v*X+E*Et,f[2]=R*P+U*k+x*H+M*ft,f[6]=R*y+U*Y+x*nt+M*J,f[10]=R*w+U*$+x*q+M*ut,f[14]=R*tt+U*lt+x*X+M*Et,f[3]=D*P+z*k+L*H+O*ft,f[7]=D*y+z*Y+L*nt+O*J,f[11]=D*w+z*$+L*q+O*ut,f[15]=D*tt+z*lt+L*X+O*Et,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],u=e[8],f=e[12],d=e[1],h=e[5],g=e[9],m=e[13],S=e[2],_=e[6],v=e[10],E=e[14],R=e[3],U=e[7],x=e[11],M=e[15],D=g*E-m*v,z=h*E-m*_,L=h*v-g*_,O=d*E-m*S,P=d*v-g*S,y=d*_-h*S;return i*(U*D-x*z+M*L)-s*(R*D-x*O+M*P)+u*(R*z-U*O+M*y)-f*(R*L-U*P+x*y)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],u=e[8],f=e[1],d=e[5],h=e[9],g=e[2],m=e[6],S=e[10];return i*(d*S-h*m)-s*(f*S-h*g)+u*(f*m-d*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],S=e[8],_=e[9],v=e[10],E=e[11],R=e[12],U=e[13],x=e[14],M=e[15],D=i*h-s*d,z=i*g-u*d,L=i*m-f*d,O=s*g-u*h,P=s*m-f*h,y=u*m-f*g,w=S*U-_*R,tt=S*x-v*R,k=S*M-E*R,Y=_*x-v*U,$=_*M-E*U,lt=v*M-E*x,H=D*lt-z*$+L*Y+O*k-P*tt+y*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const nt=1/H;return e[0]=(h*lt-g*$+m*Y)*nt,e[1]=(u*$-s*lt-f*Y)*nt,e[2]=(U*y-x*P+M*O)*nt,e[3]=(v*P-_*y-E*O)*nt,e[4]=(g*k-d*lt-m*tt)*nt,e[5]=(i*lt-u*k+f*tt)*nt,e[6]=(x*L-R*y-M*z)*nt,e[7]=(S*y-v*L+E*z)*nt,e[8]=(d*$-h*k+m*w)*nt,e[9]=(s*k-i*$-f*w)*nt,e[10]=(R*P-U*L+M*D)*nt,e[11]=(_*L-S*P-E*D)*nt,e[12]=(h*tt-d*Y-g*w)*nt,e[13]=(i*Y-s*tt+u*w)*nt,e[14]=(U*z-R*O-x*D)*nt,e[15]=(S*O-_*z+v*D)*nt,this}scale(e){const i=this.elements,s=e.x,u=e.y,f=e.z;return i[0]*=s,i[4]*=u,i[8]*=f,i[1]*=s,i[5]*=u,i[9]*=f,i[2]*=s,i[6]*=u,i[10]*=f,i[3]*=s,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,u))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),u=Math.sin(i),f=1-s,d=e.x,h=e.y,g=e.z,m=f*d,S=f*h;return this.set(m*d+s,m*h-u*g,m*g+u*h,0,m*h+u*g,S*h+s,S*g-u*d,0,m*g-u*h,S*g+u*d,f*g*g+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,u,f,d){return this.set(1,s,f,0,e,1,d,0,i,u,1,0,0,0,0,1),this}compose(e,i,s){const u=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,m=f+f,S=d+d,_=h+h,v=f*m,E=f*S,R=f*_,U=d*S,x=d*_,M=h*_,D=g*m,z=g*S,L=g*_,O=s.x,P=s.y,y=s.z;return u[0]=(1-(U+M))*O,u[1]=(E+L)*O,u[2]=(R-z)*O,u[3]=0,u[4]=(E-L)*P,u[5]=(1-(v+M))*P,u[6]=(x+D)*P,u[7]=0,u[8]=(R+z)*y,u[9]=(x-D)*y,u[10]=(1-(v+U))*y,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,s){const u=this.elements;e.x=u[12],e.y=u[13],e.z=u[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let d=to.set(u[0],u[1],u[2]).length();const h=to.set(u[4],u[5],u[6]).length(),g=to.set(u[8],u[9],u[10]).length();f<0&&(d=-d),Vi.copy(this);const m=1/d,S=1/h,_=1/g;return Vi.elements[0]*=m,Vi.elements[1]*=m,Vi.elements[2]*=m,Vi.elements[4]*=S,Vi.elements[5]*=S,Vi.elements[6]*=S,Vi.elements[8]*=_,Vi.elements[9]*=_,Vi.elements[10]*=_,i.setFromRotationMatrix(Vi),s.x=d,s.y=h,s.z=g,this}makePerspective(e,i,s,u,f,d,h=Yi,g=!1){const m=this.elements,S=2*f/(i-e),_=2*f/(s-u),v=(i+e)/(i-e),E=(s+u)/(s-u);let R,U;if(g)R=f/(d-f),U=d*f/(d-f);else if(h===Yi)R=-(d+f)/(d-f),U=-2*d*f/(d-f);else if(h===zc)R=-d/(d-f),U=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=S,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=_,m[9]=E,m[13]=0,m[2]=0,m[6]=0,m[10]=R,m[14]=U,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,u,f,d,h=Yi,g=!1){const m=this.elements,S=2/(i-e),_=2/(s-u),v=-(i+e)/(i-e),E=-(s+u)/(s-u);let R,U;if(g)R=1/(d-f),U=d/(d-f);else if(h===Yi)R=-2/(d-f),U=-(d+f)/(d-f);else if(h===zc)R=-1/(d-f),U=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=S,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=_,m[9]=0,m[13]=E,m[2]=0,m[6]=0,m[10]=R,m[14]=U,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<16;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};Xc.prototype.isMatrix4=!0;let mn=Xc;const to=new dt,Vi=new mn,sT=new dt(0,0,0),oT=new dt(1,1,1),vr=new dt,ic=new dt,vi=new dt,Bv=new mn,Hv=new yo;class rs{constructor(e=0,i=0,s=0,u=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,u=this._order){return this._x=e,this._y=i,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const u=e.elements,f=u[0],d=u[4],h=u[8],g=u[1],m=u[5],S=u[9],_=u[2],v=u[6],E=u[10];switch(i){case"XYZ":this._y=Math.asin(Ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,E),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ie(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ie(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-S,m),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-S,E),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Bv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Hv.setFromEuler(this),this.setFromQuaternion(Hv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class im{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lT=0;const Gv=new dt,eo=new yo,Da=new mn,ac=new dt,Sl=new dt,uT=new dt,cT=new yo,Vv=new dt(1,0,0),kv=new dt(0,1,0),Xv=new dt(0,0,1),Wv={type:"added"},fT={type:"removed"},no={type:"childadded",child:null},Oh={type:"childremoved",child:null};class xi extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lT++}),this.uuid=Dl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xi.DEFAULT_UP.clone();const e=new dt,i=new rs,s=new yo,u=new dt(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new mn},normalMatrix:{value:new Se}}),this.matrix=new mn,this.matrixWorld=new mn,this.matrixAutoUpdate=xi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new im,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(Vv,e)}rotateY(e){return this.rotateOnAxis(kv,e)}rotateZ(e){return this.rotateOnAxis(Xv,e)}translateOnAxis(e,i){return Gv.copy(e).applyQuaternion(this.quaternion),this.position.add(Gv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Vv,e)}translateY(e){return this.translateOnAxis(kv,e)}translateZ(e){return this.translateOnAxis(Xv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Da.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?ac.copy(e):ac.set(e,i,s);const u=this.parent;this.updateWorldMatrix(!0,!1),Sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Da.lookAt(Sl,ac,this.up):Da.lookAt(ac,Sl,this.up),this.quaternion.setFromRotationMatrix(Da),u&&(Da.extractRotation(u.matrixWorld),eo.setFromRotationMatrix(Da),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wv),no.child=e,this.dispatchEvent(no),no.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(fT),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Da.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Da.multiply(e.parent.matrixWorld)),e.applyMatrix4(Da),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wv),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,e,uT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,cT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,u=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*u,f[13]+=s-f[1]*i-f[5]*s-f[9]*u,f[14]+=u-f[2]*i-f[6]*s-f[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const u=this.parent;if(e===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let m=0,S=g.length;m<S;m++){const _=g[m];f(e.shapes,_)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,m=this.material.length;g<m;g++)h.push(f(e.materials,this.material[g]));u.material=h}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];u.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),m=d(e.textures),S=d(e.images),_=d(e.shapes),v=d(e.skeletons),E=d(e.animations),R=d(e.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),m.length>0&&(s.textures=m),S.length>0&&(s.images=S),_.length>0&&(s.shapes=_),v.length>0&&(s.skeletons=v),E.length>0&&(s.animations=E),R.length>0&&(s.nodes=R)}return s.object=u,s;function d(h){const g=[];for(const m in h){const S=h[m];delete S.metadata,g.push(S)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const u=e.children[s];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xi.DEFAULT_UP=new dt(0,1,0);xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rc extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dT={type:"move"};class Ph{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new dt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new dt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new dt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new dt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let u=null,f=null,d=null;const h=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const U of e.hand.values()){const x=i.getJointPose(U,s),M=this._getHandJoint(m,U);x!==null&&(M.matrix.fromArray(x.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=x.radius),M.visible=x!==null}const S=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],v=S.position.distanceTo(_.position),E=.02,R=.005;m.inputState.pinching&&v>E+R?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=E-R&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1,g.eventsEnabled&&g.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(u=i.getPose(e.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(dT)))}return h!==null&&(h.visible=u!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new rc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const QS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},sc={h:0,s:0,l:0};function Ih(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class We{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,u=Pe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Pe.colorSpaceToWorking(this,u),this}setHSL(e,i,s,u=Pe.workingColorSpace){if(e=QE(e,1),i=Ie(i,0,1),s=Ie(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=Ih(d,f,e+1/3),this.g=Ih(d,f,e),this.b=Ih(d,f,e-1/3)}return Pe.colorSpaceToWorking(this,u),this}setStyle(e,i=ai){function s(f){f!==void 0&&parseFloat(f)<1&&ve("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:ve("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ai){const s=QS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return Pe.workingToColorSpace(kn.copy(this),e),Math.round(Ie(kn.r*255,0,255))*65536+Math.round(Ie(kn.g*255,0,255))*256+Math.round(Ie(kn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Pe.workingColorSpace){Pe.workingToColorSpace(kn.copy(this),i);const s=kn.r,u=kn.g,f=kn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let g,m;const S=(h+d)/2;if(h===d)g=0,m=0;else{const _=d-h;switch(m=S<=.5?_/(d+h):_/(2-d-h),d){case s:g=(u-f)/_+(u<f?6:0);break;case u:g=(f-s)/_+2;break;case f:g=(s-u)/_+4;break}g/=6}return e.h=g,e.s=m,e.l=S,e}getRGB(e,i=Pe.workingColorSpace){return Pe.workingToColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=ai){Pe.workingToColorSpace(kn.copy(this),e);const i=kn.r,s=kn.g,u=kn.b;return e!==ai?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(e,i,s){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+i,Sr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Sr),e.getHSL(sc);const s=wh(Sr.h,sc.h,i),u=wh(Sr.s,sc.s,i),f=wh(Sr.l,sc.l,i);return this.setHSL(s,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*u,this.g=f[1]*i+f[4]*s+f[7]*u,this.b=f[2]*i+f[5]*s+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new We;We.NAMES=QS;let hT=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}};const ki=new dt,Ua=new dt,Fh=new dt,La=new dt,io=new dt,ao=new dt,qv=new dt,zh=new dt,Bh=new dt,Hh=new dt,Gh=new pn,Vh=new pn,kh=new pn;class qi{constructor(e=new dt,i=new dt,s=new dt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,u){u.subVectors(s,i),ki.subVectors(e,i),u.cross(ki);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,s,u,f){ki.subVectors(u,i),Ua.subVectors(s,i),Fh.subVectors(e,i);const d=ki.dot(ki),h=ki.dot(Ua),g=ki.dot(Fh),m=Ua.dot(Ua),S=Ua.dot(Fh),_=d*m-h*h;if(_===0)return f.set(0,0,0),null;const v=1/_,E=(m*g-h*S)*v,R=(d*S-h*g)*v;return f.set(1-E-R,R,E)}static containsPoint(e,i,s,u){return this.getBarycoord(e,i,s,u,La)===null?!1:La.x>=0&&La.y>=0&&La.x+La.y<=1}static getInterpolation(e,i,s,u,f,d,h,g){return this.getBarycoord(e,i,s,u,La)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,La.x),g.addScaledVector(d,La.y),g.addScaledVector(h,La.z),g)}static getInterpolatedAttribute(e,i,s,u,f,d){return Gh.setScalar(0),Vh.setScalar(0),kh.setScalar(0),Gh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,s),kh.fromBufferAttribute(e,u),d.setScalar(0),d.addScaledVector(Gh,f.x),d.addScaledVector(Vh,f.y),d.addScaledVector(kh,f.z),d}static isFrontFacing(e,i,s,u){return ki.subVectors(s,i),Ua.subVectors(e,i),ki.cross(Ua).dot(u)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,u){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,s,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),Ua.subVectors(this.a,this.b),ki.cross(Ua).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return qi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,u,f){return qi.getInterpolation(e,this.a,this.b,this.c,i,s,u,f)}containsPoint(e){return qi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,u=this.b,f=this.c;let d,h;io.subVectors(u,s),ao.subVectors(f,s),zh.subVectors(e,s);const g=io.dot(zh),m=ao.dot(zh);if(g<=0&&m<=0)return i.copy(s);Bh.subVectors(e,u);const S=io.dot(Bh),_=ao.dot(Bh);if(S>=0&&_<=S)return i.copy(u);const v=g*_-S*m;if(v<=0&&g>=0&&S<=0&&g-S>0)return d=g/(g-S),i.copy(s).addScaledVector(io,d);Hh.subVectors(e,f);const E=io.dot(Hh),R=ao.dot(Hh);if(R>=0&&E<=R)return i.copy(f);const U=E*m-g*R;if(U<=0&&m>=0&&R<=0)return h=m/(m-R),i.copy(s).addScaledVector(ao,h);const x=S*R-E*_;if(x<=0&&_-S>=0&&E-R>=0)return qv.subVectors(f,u),h=(_-S)/(_-S+(E-R)),i.copy(u).addScaledVector(qv,h);const M=1/(x+U+v);return d=U*M,h=v*M,i.copy(s).addScaledVector(io,d).addScaledVector(ao,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ul{constructor(e=new dt(1/0,1/0,1/0),i=new dt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Xi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Xi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Xi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Xi):Xi.fromBufferAttribute(f,d),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),oc.copy(s.boundingBox)),oc.applyMatrix4(e.matrixWorld),this.union(oc)}const u=e.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xl),lc.subVectors(this.max,xl),ro.subVectors(e.a,xl),so.subVectors(e.b,xl),oo.subVectors(e.c,xl),xr.subVectors(so,ro),yr.subVectors(oo,so),Jr.subVectors(ro,oo);let i=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-Jr.z,Jr.y,xr.z,0,-xr.x,yr.z,0,-yr.x,Jr.z,0,-Jr.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-Jr.y,Jr.x,0];return!Xh(i,ro,so,oo,lc)||(i=[1,0,0,0,1,0,0,0,1],!Xh(i,ro,so,oo,lc))?!1:(uc.crossVectors(xr,yr),i=[uc.x,uc.y,uc.z],Xh(i,ro,so,oo,lc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oa=[new dt,new dt,new dt,new dt,new dt,new dt,new dt,new dt],Xi=new dt,oc=new Ul,ro=new dt,so=new dt,oo=new dt,xr=new dt,yr=new dt,Jr=new dt,xl=new dt,lc=new dt,uc=new dt,$r=new dt;function Xh(o,e,i,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){$r.fromArray(o,f);const h=u.x*Math.abs($r.x)+u.y*Math.abs($r.y)+u.z*Math.abs($r.z),g=e.dot($r),m=i.dot($r),S=s.dot($r);if(Math.max(-Math.max(g,m,S),Math.min(g,m,S))>h)return!1}return!0}const yn=new dt,cc=new He;let pT=0;class ns extends os{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=WE,this.updateRanges=[],this.gpuType=fa,this.version=0,this._normalizationScale=e!==void 0?em(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[s+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)cc.fromBufferAttribute(this,i),cc.applyMatrix3(e),this.setXY(i,cc.x,cc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix3(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix4(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyNormalMatrix(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.transformDirection(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this}setXYZW(e,i,s,u,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),u=this._normalize(u),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):JE(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):$E(e,this.array)}}class jS extends ns{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class JS extends ns{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Ha extends ns{constructor(e,i,s){super(new Float32Array(e),i,s)}}const mT=new Ul,yl=new dt,Wh=new dt;class am{constructor(e=new dt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):mT.setFromPoints(e).getCenter(s);let u=0;for(let f=0,d=e.length;f<d;f++)u=Math.max(u,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yl.subVectors(e,this.center);const i=yl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),u=(s-this.radius)*.5;this.center.addScaledVector(yl,u/s),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yl.copy(e.center).add(Wh)),this.expandByPoint(yl.copy(e.center).sub(Wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let gT=0;const Ui=new mn,qh=new xi,lo=new dt,Si=new Ul,Ml=new Ul,Dn=new dt;class ls extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gT++}),this.uuid=Dl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qE(e)?JS:jS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new Se().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,i,s){return Ui.makeTranslation(e,i,s),this.applyMatrix4(Ui),this}scale(e,i,s){return Ui.makeScale(e,i,s),this.applyMatrix4(Ui),this}lookAt(e){return qh.lookAt(e),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let u=0,f=e.length;u<f;u++){const d=e[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Ha(s,3))}else{const s=Math.min(e.length,i.count);for(let u=0;u<s;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ul);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new dt(-1/0,-1/0,-1/0),new dt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,u=i.length;s<u;s++){const f=i[s];Si.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new am);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new dt,1/0);return}if(e){const s=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];Ml.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(Si.min,Ml.min),Si.expandByPoint(Dn),Dn.addVectors(Si.max,Ml.max),Si.expandByPoint(Dn)):(Si.expandByPoint(Ml.min),Si.expandByPoint(Ml.max))}Si.getCenter(s);let u=0;for(let f=0,d=e.count;f<d;f++)Dn.fromBufferAttribute(e,f),u=Math.max(u,s.distanceToSquared(Dn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let m=0,S=h.count;m<S;m++)Dn.fromBufferAttribute(h,m),g&&(lo.fromBufferAttribute(e,m),Dn.add(lo)),u=Math.max(u,s.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,u=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new ns(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],g=[],m=new Uint8Array(s.count);for(let tt=0;tt<s.count;tt++)h[tt]=new dt,g[tt]=new dt;const S=new dt,_=new dt,v=new dt,E=new He,R=new He,U=new He,x=new dt,M=new dt;function D(tt,k,Y){m[tt]=m[k]=m[Y]=1,S.fromBufferAttribute(s,tt),_.fromBufferAttribute(s,k),v.fromBufferAttribute(s,Y),E.fromBufferAttribute(f,tt),R.fromBufferAttribute(f,k),U.fromBufferAttribute(f,Y),_.sub(S),v.sub(S),R.sub(E),U.sub(E);const $=1/(R.x*U.y-U.x*R.y);isFinite($)&&(x.copy(_).multiplyScalar(U.y).addScaledVector(v,-R.y).multiplyScalar($),M.copy(v).multiplyScalar(R.x).addScaledVector(_,-U.x).multiplyScalar($),h[tt].add(x),h[k].add(x),h[Y].add(x),g[tt].add(M),g[k].add(M),g[Y].add(M))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let tt=0,k=z.length;tt<k;++tt){const Y=z[tt],$=Y.start,lt=Y.count;for(let H=$,nt=$+lt;H<nt;H+=3)D(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const L=new dt,O=new dt,P=new dt,y=new dt;function w(tt){P.fromBufferAttribute(u,tt),y.copy(P);const k=h[tt];L.copy(k),L.sub(P.multiplyScalar(P.dot(k))).normalize(),O.crossVectors(y,k);const $=O.dot(g[tt])<0?-1:1;d.setXYZW(tt,L.x,L.y,L.z,$)}for(let tt=0,k=s.count;tt<k;++tt)m[tt]&&w(tt);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new ns(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,E=s.count;v<E;v++)s.setXYZ(v,0,0,0);const u=new dt,f=new dt,d=new dt,h=new dt,g=new dt,m=new dt,S=new dt,_=new dt;if(e)for(let v=0,E=e.count;v<E;v+=3){const R=e.getX(v+0),U=e.getX(v+1),x=e.getX(v+2);u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,U),d.fromBufferAttribute(i,x),S.subVectors(d,f),_.subVectors(u,f),S.cross(_),h.fromBufferAttribute(s,R),g.fromBufferAttribute(s,U),m.fromBufferAttribute(s,x),h.add(S),g.add(S),m.add(S),s.setXYZ(R,h.x,h.y,h.z),s.setXYZ(U,g.x,g.y,g.z),s.setXYZ(x,m.x,m.y,m.z)}else for(let v=0,E=i.count;v<E;v+=3)u.fromBufferAttribute(i,v+0),f.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),S.subVectors(d,f),_.subVectors(u,f),S.cross(_),s.setXYZ(v+0,S.x,S.y,S.z),s.setXYZ(v+1,S.x,S.y,S.z),s.setXYZ(v+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Dn.fromBufferAttribute(e,i),Dn.normalize(),e.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(h,g){const m=h.array,S=h.itemSize,_=h.normalized,v=new m.constructor(g.length*S);let E=0,R=0;for(let U=0,x=g.length;U<x;U++){h.isInterleavedBufferAttribute?E=g[U]*h.data.stride+h.offset:E=g[U]*S;for(let M=0;M<S;M++)v[R++]=m[E++]}return new ns(v,S,_)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ls,s=this.index.array,u=this.attributes;for(const h in u){const g=u[h],m=e(g,s);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const g=[],m=f[h];for(let S=0,_=m.length;S<_;S++){const v=m[S],E=e(v,s);g.push(E)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const m=s[g];e.data.attributes[g]=m.toJSON(e.data)}const u={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],S=[];for(let _=0,v=m.length;_<v;_++){const E=m[_];S.push(E.toJSON(e.data))}S.length>0&&(u[g]=S,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const u=e.attributes;for(const m in u){const S=u[m];this.setAttribute(m,S.clone(i))}const f=e.morphAttributes;for(const m in f){const S=[],_=f[m];for(let v=0,E=_.length;v<E;v++)S.push(_[v].clone(i));this.morphAttributes[m]=S}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,S=d.length;m<S;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yh=new dt,_T=new dt,vT=new Se;class Er{constructor(e=new dt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,u){return this.normal.set(e,i,s),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const u=Yh.subVectors(s,i).cross(_T.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const u=e.delta(Yh),f=this.normal.dot(u);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/f;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(u,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||vT.getNormalMatrix(e),u=this.coplanarPoint(Yh).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ST=0;class Wc extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ST++}),this.uuid=Dl(),this.name="",this.type="Material",this.blending=Rl,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=RS,this.blendDst=CS,this.blendEquation=ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Cl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=BE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rh,this.stencilZFail=Rh,this.stencilZPass=Rh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){ve(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){ve(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector2&&s&&s.isVector2||u&&u.isEuler&&s&&s.isEuler||u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=u(e.textures),d=u(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Er().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new He().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const u=i.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Pa=new dt,Zh=new dt,fc=new dt,dc=new dt;class $S{constructor(e=new dt,i=new dt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Pa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Pa.copy(this.origin).addScaledVector(this.direction,i),Pa.distanceToSquared(e))}distanceSqToSegment(e,i,s,u){Zh.copy(e).add(i).multiplyScalar(.5),fc.copy(i).sub(e).normalize(),dc.copy(this.origin).sub(Zh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(fc),h=dc.dot(this.direction),g=-dc.dot(fc),m=dc.lengthSq(),S=Math.abs(1-d*d);let _,v,E,R;if(S>0)if(_=d*g-h,v=d*h-g,R=f*S,_>=0)if(v>=-R)if(v<=R){const U=1/S;_*=U,v*=U,E=_*(_+d*v+2*h)+v*(d*_+v+2*g)+m}else v=f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*g)+m;else v=-f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*g)+m;else v<=-R?(_=Math.max(0,-(-d*f+h)),v=_>0?-f:Math.min(Math.max(-f,-g),f),E=-_*_+v*(v+2*g)+m):v<=R?(_=0,v=Math.min(Math.max(-f,-g),f),E=v*(v+2*g)+m):(_=Math.max(0,-(d*f+h)),v=_>0?f:Math.min(Math.max(-f,-g),f),E=-_*_+v*(v+2*g)+m);else v=d>0?-f:f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*g)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),u&&u.copy(Zh).addScaledVector(fc,v),E}intersectSphere(e,i){if(e.radius<0)return null;Pa.subVectors(e.center,this.origin);const s=Pa.dot(this.direction),u=Pa.dot(Pa)-s*s,f=e.radius*e.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,u,f,d,h,g;const m=1/this.direction.x,S=1/this.direction.y,_=1/this.direction.z,v=this.origin;return m>=0?(s=(e.min.x-v.x)*m,u=(e.max.x-v.x)*m):(s=(e.max.x-v.x)*m,u=(e.min.x-v.x)*m),S>=0?(f=(e.min.y-v.y)*S,d=(e.max.y-v.y)*S):(f=(e.max.y-v.y)*S,d=(e.min.y-v.y)*S),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),_>=0?(h=(e.min.z-v.z)*_,g=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,g=(e.min.z-v.z)*_),s>g||h>u)||((h>s||s!==s)&&(s=h),(g<u||u!==u)&&(u=g),u<0)?null:this.at(s>=0?s:u,i)}intersectsBox(e){return this.intersectBox(e,Pa)!==null}intersectTriangle(e,i,s,u,f){const d=this.origin,h=this.direction,g=h.x,m=h.y,S=h.z,_=e.x-d.x,v=e.y-d.y,E=e.z-d.z,R=i.x-d.x,U=i.y-d.y,x=i.z-d.z,M=s.x-d.x,D=s.y-d.y,z=s.z-d.z,L=Math.abs(g),O=Math.abs(m),P=Math.abs(S);let y,w,tt,k,Y,$,lt,H,nt,q,X,ft;if(L>=O&&L>=P?(tt=g,$=_,nt=R,ft=M,g>=0?(y=m,w=S,k=v,Y=E,lt=U,H=x,q=D,X=z):(y=S,w=m,k=E,Y=v,lt=x,H=U,q=z,X=D)):O>=P?(tt=m,$=v,nt=U,ft=D,m>=0?(y=S,w=g,k=E,Y=_,lt=x,H=R,q=z,X=M):(y=g,w=S,k=_,Y=E,lt=R,H=x,q=M,X=z)):(tt=S,$=E,nt=x,ft=z,S>=0?(y=g,w=m,k=_,Y=v,lt=R,H=U,q=M,X=D):(y=m,w=g,k=v,Y=_,lt=U,H=R,q=D,X=M)),tt===0)return null;const J=y/tt,ut=w/tt,Et=1/tt,qt=k-J*$,re=Y-ut*$,C=lt-J*nt,j=H-ut*nt,_t=q-J*ft,Rt=X-ut*ft,At=_t*j-Rt*C,Ht=qt*Rt-re*_t,wt=C*re-j*qt;if(u){if(At<0||Ht<0||wt<0)return null}else if((At<0||Ht<0||wt<0)&&(At>0||Ht>0||wt>0))return null;const mt=At+Ht+wt;if(mt===0)return null;const Ct=Et*(At*$+Ht*nt+wt*ft);return(mt>0?Ct<0:Ct>0)?null:this.at(Ct/mt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tx extends Wc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=wS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yv=new mn,ts=new $S,hc=new am,Zv=new dt,pc=new dt,mc=new dt,gc=new dt,Kh=new dt,_c=new dt,Kv=new dt,vc=new dt;class Cr extends xi{constructor(e=new ls,i=new tx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(u,e);const h=this.morphTargetInfluences;if(f&&h){_c.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const S=h[g],_=f[g];S!==0&&(Kh.fromBufferAttribute(_,e),d?_c.addScaledVector(Kh,S):_c.addScaledVector(Kh.sub(i),S))}i.add(_c)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),hc.copy(s.boundingSphere),hc.applyMatrix4(f),ts.copy(e.ray).recast(e.near),!(hc.containsPoint(ts.origin)===!1&&(ts.intersectSphere(hc,Zv)===null||ts.origin.distanceToSquared(Zv)>(e.far-e.near)**2))&&(Yv.copy(f).invert(),ts.copy(e.ray).applyMatrix4(Yv),!(s.boundingBox!==null&&ts.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,ts)))}_computeIntersections(e,i,s){let u;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,m=f.attributes.uv,S=f.attributes.uv1,_=f.attributes.normal,v=f.groups,E=f.drawRange;if(h!==null)if(Array.isArray(d))for(let R=0,U=v.length;R<U;R++){const x=v[R],M=d[x.materialIndex],D=Math.max(x.start,E.start),z=Math.min(h.count,Math.min(x.start+x.count,E.start+E.count));for(let L=D,O=z;L<O;L+=3){const P=h.getX(L),y=h.getX(L+1),w=h.getX(L+2);u=Sc(this,M,e,s,m,S,_,P,y,w),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=x.materialIndex,i.push(u))}}else{const R=Math.max(0,E.start),U=Math.min(h.count,E.start+E.count);for(let x=R,M=U;x<M;x+=3){const D=h.getX(x),z=h.getX(x+1),L=h.getX(x+2);u=Sc(this,d,e,s,m,S,_,D,z,L),u&&(u.faceIndex=Math.floor(x/3),i.push(u))}}else if(g!==void 0)if(Array.isArray(d))for(let R=0,U=v.length;R<U;R++){const x=v[R],M=d[x.materialIndex],D=Math.max(x.start,E.start),z=Math.min(g.count,Math.min(x.start+x.count,E.start+E.count));for(let L=D,O=z;L<O;L+=3){const P=L,y=L+1,w=L+2;u=Sc(this,M,e,s,m,S,_,P,y,w),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=x.materialIndex,i.push(u))}}else{const R=Math.max(0,E.start),U=Math.min(g.count,E.start+E.count);for(let x=R,M=U;x<M;x+=3){const D=x,z=x+1,L=x+2;u=Sc(this,d,e,s,m,S,_,D,z,L),u&&(u.faceIndex=Math.floor(x/3),i.push(u))}}}}function xT(o,e,i,s,u,f,d,h){let g;if(e.side===oi?g=s.intersectTriangle(d,f,u,!0,h):g=s.intersectTriangle(u,f,d,e.side===is,h),g===null)return null;vc.copy(h),vc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(vc);return m<i.near||m>i.far?null:{distance:m,point:vc.clone(),object:o}}function Sc(o,e,i,s,u,f,d,h,g,m){o.getVertexPosition(h,pc),o.getVertexPosition(g,mc),o.getVertexPosition(m,gc);const S=xT(o,e,i,s,pc,mc,gc,Kv);if(S){const _=new dt;qi.getBarycoord(Kv,pc,mc,gc,_),u&&(S.uv=qi.getInterpolatedAttribute(u,h,g,m,_,new He)),f&&(S.uv1=qi.getInterpolatedAttribute(f,h,g,m,_,new He)),d&&(S.normal=qi.getInterpolatedAttribute(d,h,g,m,_,new dt),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const v={a:h,b:g,c:m,normal:new dt,materialIndex:0};qi.getNormal(pc,mc,gc,v.normal),S.face=v,S.barycoord=_}return S}class yT extends Xn{constructor(e=null,i=1,s=1,u,f,d,h,g,m=Hn,S=Hn,_,v){super(null,d,h,g,m,S,u,f,_,v),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new am,MT=new He(.5,.5),xc=new dt;class Hc{constructor(e=new Er,i=new Er,s=new Er,u=new Er,f=new Er,d=new Er){this.planes=[e,i,s,u,f,d]}set(e,i,s,u,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Yi,s=!1){const u=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],m=f[3],S=f[4],_=f[5],v=f[6],E=f[7],R=f[8],U=f[9],x=f[10],M=f[11],D=f[12],z=f[13],L=f[14],O=f[15];if(u[0].setComponents(m-d,E-S,M-R,O-D).normalize(),u[1].setComponents(m+d,E+S,M+R,O+D).normalize(),u[2].setComponents(m+h,E+_,M+U,O+z).normalize(),u[3].setComponents(m-h,E-_,M-U,O-z).normalize(),s)u[4].setComponents(g,v,x,L).normalize(),u[5].setComponents(m-g,E-v,M-x,O-L).normalize();else if(u[4].setComponents(m-g,E-v,M-x,O-L).normalize(),i===Yi)u[5].setComponents(m+g,E+v,M+x,O+L).normalize();else if(i===zc)u[5].setComponents(g,v,x,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),es.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const i=MT.distanceTo(e.center);return es.radius=.7071067811865476+i,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const i=this.planes,s=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const u=i[s];if(xc.x=u.normal.x>0?e.max.x:e.min.x,xc.y=u.normal.y>0?e.max.y:e.min.y,xc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Qv=new mn;class rm{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let u=0;u<i.length;u++){const f=i[u];Qv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[u]===void 0&&(s[u]=new Hc),s[u].setFromProjectionMatrix(Qv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let u=0;u<e._count;u++)i[u]===void 0&&(i[u]=new Hc),i[u].copy(s[u]);return this._count=e._count,this}clone(){return new rm().copy(this)}}class ex extends Xn{constructor(e=[],i=go,s,u,f,d,h,g,m,S){super(e,i,s,u,f,d,h,g,m,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ET extends Xn{constructor(e,i,s,u,f,d,h,g,m){super(e,i,s,u,f,d,h,g,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vo extends Xn{constructor(e,i,s=pa,u,f,d,h=Hn,g=Hn,m,S=Rr,_=1){if(S!==Rr&&S!==Ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:_};super(v,u,f,d,h,g,S,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class nx extends vo{constructor(e,i=pa,s=go,u,f,d=Hn,h=Hn,g,m=Rr){const S={width:e,height:e,depth:1},_=[S,S,S,S,S,S];super(e,e,i,s,u,f,d,h,g,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ix extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ll extends ls{constructor(e=1,i=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const g=[],m=[],S=[],_=[];let v=0,E=0;R("z","y","x",-1,-1,s,i,e,d,f,0),R("z","y","x",1,-1,s,i,-e,d,f,1),R("x","z","y",1,1,e,s,i,u,d,2),R("x","z","y",1,-1,e,s,-i,u,d,3),R("x","y","z",1,-1,e,i,s,u,f,4),R("x","y","z",-1,-1,e,i,-s,u,f,5),this.setIndex(g),this.setAttribute("position",new Ha(m,3)),this.setAttribute("normal",new Ha(S,3)),this.setAttribute("uv",new Ha(_,2));function R(U,x,M,D,z,L,O,P,y,w,tt){const k=L/y,Y=O/w,$=L/2,lt=O/2,H=P/2,nt=y+1,q=w+1;let X=0,ft=0;const J=new dt;for(let ut=0;ut<q;ut++){const Et=ut*Y-lt;for(let qt=0;qt<nt;qt++){const re=qt*k-$;J[U]=re*D,J[x]=Et*z,J[M]=H,m.push(J.x,J.y,J.z),J[U]=0,J[x]=0,J[M]=P>0?1:-1,S.push(J.x,J.y,J.z),_.push(qt/y),_.push(1-ut/w),X+=1}}for(let ut=0;ut<w;ut++)for(let Et=0;Et<y;Et++){const qt=v+Et+nt*ut,re=v+Et+nt*(ut+1),C=v+(Et+1)+nt*(ut+1),j=v+(Et+1)+nt*ut;g.push(qt,re,j),g.push(re,C,j),ft+=6}h.addGroup(E,ft,tt),E+=ft,v+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ll(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ol extends ls{constructor(e=1,i=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:u};const f=e/2,d=i/2,h=Math.floor(s),g=Math.floor(u),m=h+1,S=g+1,_=e/h,v=i/g,E=[],R=[],U=[],x=[];for(let M=0;M<S;M++){const D=M*v-d;for(let z=0;z<m;z++){const L=z*_-f;R.push(L,-D,0),U.push(0,0,1),x.push(z/h),x.push(1-M/g)}}for(let M=0;M<g;M++)for(let D=0;D<h;D++){const z=D+m*M,L=D+m*(M+1),O=D+1+m*(M+1),P=D+1+m*M;E.push(z,L,P),E.push(L,O,P)}this.setIndex(E),this.setAttribute("position",new Ha(R,3)),this.setAttribute("normal",new Ha(U,3)),this.setAttribute("uv",new Ha(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ol(e.width,e.height,e.widthSegments,e.heightSegments)}}function So(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const u=o[i][s];if(jv(u))u.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=u.clone();else if(Array.isArray(u))if(jv(u[0])){const f=[];for(let d=0,h=u.length;d<h;d++)f[d]=u[d].clone();e[i][s]=f}else e[i][s]=u.slice();else e[i][s]=u}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const s=So(o[i]);for(const u in s)e[u]=s[u]}return e}function jv(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function TT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function ax(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pe.workingColorSpace}const bT={clone:So,merge:Kn};var AT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ss extends Wc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AT,this.fragmentShader=RT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=TT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?i.uniforms[u]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[u]={type:"m4",value:d.toArray()}:i.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const u=e.uniforms[s];switch(this.uniforms[s]={},u.type){case"t":this.uniforms[s].value=i[u.value]||null;break;case"c":this.uniforms[s].value=new We().setHex(u.value);break;case"v2":this.uniforms[s].value=new He().fromArray(u.value);break;case"v3":this.uniforms[s].value=new dt().fromArray(u.value);break;case"v4":this.uniforms[s].value=new pn().fromArray(u.value);break;case"m3":this.uniforms[s].value=new Se().fromArray(u.value);break;case"m4":this.uniforms[s].value=new mn().fromArray(u.value);break;default:this.uniforms[s].value=u.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class CT extends ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wT extends Wc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=FE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class NT extends Wc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yc=new dt,Mc=new yo,sa=new dt;class rx extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mn,this.projectionMatrix=new mn,this.projectionMatrixInverse=new mn,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yc,Mc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,sa.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(yc,Mc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,sa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new dt,Jv=new He,$v=new He;class Wi extends rx{constructor(e=50,i=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Hp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ch*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hp*2*Math.atan(Math.tan(Ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,i){return this.getViewBounds(e,Jv,$v),i.subVectors($v,Jv)}setViewOffset(e,i,s,u,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ch*.5*this.fov)/this.zoom,s=2*i,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/g,i-=d.offsetY*s/m,u*=d.width/g,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class DT extends rx{constructor(e=-1,i=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=u+i,g=u-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=S*this.view.offsetY,g=h-S*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const uo=-90,co=1;class Gp extends xi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Wi(uo,co,e,i);u.layers=this.layers,this.add(u);const f=new Wi(uo,co,e,i);f.layers=this.layers,this.add(f);const d=new Wi(uo,co,e,i);d.layers=this.layers,this.add(d);const h=new Wi(uo,co,e,i);h.layers=this.layers,this.add(h);const g=new Wi(uo,co,e,i);g.layers=this.layers,this.add(g);const m=new Wi(uo,co,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,u,f,d,h,g]=i;for(const m of i)this.remove(m);if(e===Yi)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===zc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,m,S]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),R=e.xr.enabled;e.xr.enabled=!1;const U=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(s,0,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(s,1,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),e.setRenderTarget(s,4,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),s.texture.mipmapsAutoUpdate=U,e.setRenderTarget(s,5,u),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,S),e.setRenderTarget(_,v,E),e.xr.enabled=R,s.texture.needsPMREMUpdate=!0}}class UT extends Wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const tS=new mn;class LT{constructor(e,i,s=0,u=1/0){this.ray=new $S(e,i),this.near=s,this.far=u,this.camera=null,this.layers=new im,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Be("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return tS.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tS),this}intersectObject(e,i=!0,s=[]){return Vp(e,this,s,i),s.sort(eS),s}intersectObjects(e,i=!0,s=[]){for(let u=0,f=e.length;u<f;u++)Vp(e[u],this,s,i);return s.sort(eS),s}}function eS(o,e){return o.distance-e.distance}function Vp(o,e,i,s){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&s===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)Vp(f[d],e,i,!0)}}function nS(o,e,i,s){const u=OT(s);switch(i){case VS:return o*e;case XS:return o*e/u.components*u.byteLength;case Jp:return o*e/u.components*u.byteLength;case as:return o*e*2/u.components*u.byteLength;case $p:return o*e*2/u.components*u.byteLength;case kS:return o*e*3/u.components*u.byteLength;case da:return o*e*4/u.components*u.byteLength;case tm:return o*e*4/u.components*u.byteLength;case Cc:case wc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Nc:case Dc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:case hp:return Math.max(o,16)*Math.max(e,8)/4;case cp:case dp:return Math.max(o,8)*Math.max(e,8)/2;case pp:case mp:case _p:case vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gp:case Oc:case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case yp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Up:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Op:case Pp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Fp:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Pc:case Bp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function OT(o){switch(o){case Li:case zS:return{byteLength:1,components:1};case Nl:case BS:case ma:return{byteLength:2,components:1};case Qp:case jp:return{byteLength:2,components:4};case pa:case Kp:case fa:return{byteLength:4,components:1};case HS:case GS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zp}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zp);function sx(){let o=null,e=!1,i=null,s=null;function u(f,d){s=o.requestAnimationFrame(u),i(f,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(u),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function PT(o){const e=new WeakMap;function i(h,g){const m=h.array,S=h.usage,_=m.byteLength,v=o.createBuffer();o.bindBuffer(g,v),o.bufferData(g,m,S),h.onUploadCallback();let E;if(m instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=o.SHORT;else if(m instanceof Uint32Array)E=o.UNSIGNED_INT;else if(m instanceof Int32Array)E=o.INT;else if(m instanceof Int8Array)E=o.BYTE;else if(m instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,g,m){const S=g.array,_=g.updateRanges;if(o.bindBuffer(m,h),_.length===0)o.bufferSubData(m,0,S);else{_.sort((E,R)=>E.start-R.start);let v=0;for(let E=1;E<_.length;E++){const R=_[v],U=_[E];U.start<=R.start+R.count+1?R.count=Math.max(R.count,U.start+U.count-R.start):(++v,_[v]=U)}_.length=v+1;for(let E=0,R=_.length;E<R;E++){const U=_[E];o.bufferSubData(m,U.start*S.BYTES_PER_ELEMENT,S,U.start,U.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=e.get(h);(!S||S.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,g),m.version=h.version}}return{get:u,remove:f,update:d}}var IT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FT=`#ifdef USE_ALPHAHASH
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
#endif`,zT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VT=`#ifdef USE_AOMAP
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
#endif`,kT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XT=`#ifdef USE_BATCHING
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
#endif`,WT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ZT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,KT=`#ifdef USE_IRIDESCENCE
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
#endif`,QT=`#ifdef USE_BUMPMAP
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
#endif`,jT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$T=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ab=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rb=`#define PI 3.141592653589793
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
} // validated`,sb=`vec3 transformedNormal = objectNormal;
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
#endif`,ob=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ub=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fb="gl_FragColor = linearToOutputTexel( gl_FragColor );",db=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hb=`#ifdef USE_ENVMAP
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
#endif`,pb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mb=`#ifdef USE_ENVMAP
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
#endif`,gb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_b=`#ifdef USE_ENVMAP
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
#endif`,vb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mb=`#ifdef USE_GRADIENTMAP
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
}`,Eb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ab=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Cb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ub=`PhysicalMaterial material;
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
#endif`,Lb=`uniform sampler2D dfgLUT;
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
}`,Ob=`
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
#endif`,Pb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ib=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wb=`#if defined( USE_POINTS_UV )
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
#endif`,qb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jb=`#ifdef USE_MORPHTARGETS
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
#endif`,Jb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$b=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,aA=`#ifdef USE_NORMALMAP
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
#endif`,rA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_A=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,yA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MA=`#ifdef USE_SKINNING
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
#endif`,EA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TA=`#ifdef USE_SKINNING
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
#endif`,bA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wA=`#ifdef USE_TRANSMISSION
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
#endif`,NA=`#ifdef USE_TRANSMISSION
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
#endif`,DA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IA=`uniform sampler2D t2D;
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
}`,FA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zA=`uniform float backgroundBlurriness;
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
}`,BA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GA=`#include <common>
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
}`,VA=`#if DEPTH_PACKING == 3200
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
}`,kA=`#define DISTANCE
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
}`,XA=`#define DISTANCE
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
}`,WA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YA=`uniform float scale;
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
}`,ZA=`uniform vec3 diffuse;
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
}`,KA=`#include <common>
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
}`,QA=`uniform vec3 diffuse;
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
}`,jA=`#define LAMBERT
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
}`,JA=`#define LAMBERT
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
}`,$A=`#define MATCAP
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
}`,t1=`#define MATCAP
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
}`,e1=`#define NORMAL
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
}`,n1=`#define NORMAL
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
}`,i1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,s1=`#define STANDARD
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
}`,o1=`#define TOON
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
}`,l1=`#define TOON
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
}`,u1=`uniform float size;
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
}`,c1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,d1=`uniform vec3 color;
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
}`,h1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:IT,alphahash_pars_fragment:FT,alphamap_fragment:zT,alphamap_pars_fragment:BT,alphatest_fragment:HT,alphatest_pars_fragment:GT,aomap_fragment:VT,aomap_pars_fragment:kT,batching_pars_vertex:XT,batching_vertex:WT,begin_vertex:qT,beginnormal_vertex:YT,bsdfs:ZT,iridescence_fragment:KT,bumpmap_pars_fragment:QT,clipping_planes_fragment:jT,clipping_planes_pars_fragment:JT,clipping_planes_pars_vertex:$T,clipping_planes_vertex:tb,color_fragment:eb,color_pars_fragment:nb,color_pars_vertex:ib,color_vertex:ab,common:rb,defaultnormal_vertex:sb,displacementmap_pars_vertex:ob,displacementmap_vertex:lb,emissivemap_fragment:ub,emissivemap_pars_fragment:cb,colorspace_fragment:fb,colorspace_pars_fragment:db,envmap_fragment:hb,envmap_common_pars_fragment:pb,envmap_pars_fragment:mb,envmap_pars_vertex:gb,envmap_physical_pars_fragment:Rb,envmap_vertex:_b,fog_vertex:vb,fog_pars_vertex:Sb,fog_fragment:xb,fog_pars_fragment:yb,gradientmap_pars_fragment:Mb,lightmap_pars_fragment:Eb,lights_lambert_fragment:Tb,lights_lambert_pars_fragment:bb,lights_pars_begin:Ab,lights_toon_fragment:Cb,lights_toon_pars_fragment:wb,lights_phong_fragment:Nb,lights_phong_pars_fragment:Db,lights_physical_fragment:Ub,lights_physical_pars_fragment:Lb,lights_fragment_begin:Ob,lights_fragment_maps:Pb,lights_fragment_end:Ib,lightprobes_pars_fragment:Fb,logdepthbuf_fragment:zb,logdepthbuf_pars_fragment:Bb,logdepthbuf_pars_vertex:Hb,logdepthbuf_vertex:Gb,map_fragment:Vb,map_pars_fragment:kb,map_particle_fragment:Xb,map_particle_pars_fragment:Wb,metalnessmap_fragment:qb,metalnessmap_pars_fragment:Yb,morphinstance_vertex:Zb,morphcolor_vertex:Kb,morphnormal_vertex:Qb,morphtarget_pars_vertex:jb,morphtarget_vertex:Jb,normal_fragment_begin:$b,normal_fragment_maps:tA,normal_pars_fragment:eA,normal_pars_vertex:nA,normal_vertex:iA,normalmap_pars_fragment:aA,clearcoat_normal_fragment_begin:rA,clearcoat_normal_fragment_maps:sA,clearcoat_pars_fragment:oA,iridescence_pars_fragment:lA,opaque_fragment:uA,packing:cA,premultiplied_alpha_fragment:fA,project_vertex:dA,dithering_fragment:hA,dithering_pars_fragment:pA,roughnessmap_fragment:mA,roughnessmap_pars_fragment:gA,shadowmap_pars_fragment:_A,shadowmap_pars_vertex:vA,shadowmap_vertex:SA,shadowmask_pars_fragment:xA,skinbase_vertex:yA,skinning_pars_vertex:MA,skinning_vertex:EA,skinnormal_vertex:TA,specularmap_fragment:bA,specularmap_pars_fragment:AA,tonemapping_fragment:RA,tonemapping_pars_fragment:CA,transmission_fragment:wA,transmission_pars_fragment:NA,uv_pars_fragment:DA,uv_pars_vertex:UA,uv_vertex:LA,worldpos_vertex:OA,background_vert:PA,background_frag:IA,backgroundCube_vert:FA,backgroundCube_frag:zA,cube_vert:BA,cube_frag:HA,depth_vert:GA,depth_frag:VA,distance_vert:kA,distance_frag:XA,equirect_vert:WA,equirect_frag:qA,linedashed_vert:YA,linedashed_frag:ZA,meshbasic_vert:KA,meshbasic_frag:QA,meshlambert_vert:jA,meshlambert_frag:JA,meshmatcap_vert:$A,meshmatcap_frag:t1,meshnormal_vert:e1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:a1,meshphysical_vert:r1,meshphysical_frag:s1,meshtoon_vert:o1,meshtoon_frag:l1,points_vert:u1,points_frag:c1,shadow_vert:f1,shadow_frag:d1,sprite_vert:h1,sprite_frag:p1},Qt={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},ua={basic:{uniforms:Kn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Kn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Kn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Kn([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Kn([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new We(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Kn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Kn([Qt.points,Qt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Kn([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Kn([Qt.common,Qt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Kn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Kn([Qt.sprite,Qt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Kn([Qt.common,Qt.displacementmap,{referencePosition:{value:new dt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Kn([Qt.lights,Qt.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};ua.physical={uniforms:Kn([ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};const Ec={r:0,b:0,g:0},m1=new mn,ox=new Se;ox.set(-1,0,0,0,1,0,0,0,1);function g1(o,e,i,s,u,f){const d=new We(0);let h=u===!0?0:1,g,m,S=null,_=0,v=null;function E(D){let z=D.isScene===!0?D.background:null;if(z&&z.isTexture){const L=D.backgroundBlurriness>0;z=e.get(z,L)}return z}function R(D){let z=!1;const L=E(D);L===null?x(d,h):L&&L.isColor&&(x(L,1),z=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,f):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||z)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function U(D,z){const L=E(z);L&&L.isCubeTexture?(m===void 0&&(m=new Cr(new Ll(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:So(ua.backgroundCube.uniforms),vertexShader:ua.backgroundCube.vertexShader,fragmentShader:ua.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(O,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=L,m.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(z.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(ox),m.material.toneMapped=Pe.getTransfer(L.colorSpace)!==je,(S!==L||_!==L.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,S=L,_=L.version,v=o.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):L&&L.isTexture&&(g===void 0&&(g=new Cr(new Ol(2,2),new ss({name:"BackgroundMaterial",uniforms:So(ua.background.uniforms),vertexShader:ua.background.vertexShader,fragmentShader:ua.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(g)),g.material.uniforms.t2D.value=L,g.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,g.material.toneMapped=Pe.getTransfer(L.colorSpace)!==je,L.matrixAutoUpdate===!0&&L.updateMatrix(),g.material.uniforms.uvTransform.value.copy(L.matrix),(S!==L||_!==L.version||v!==o.toneMapping)&&(g.material.needsUpdate=!0,S=L,_=L.version,v=o.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null))}function x(D,z){D.getRGB(Ec,ax(o)),i.buffers.color.setClear(Ec.r,Ec.g,Ec.b,z,f)}function M(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,z=1){d.set(D),h=z,x(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,x(d,h)},render:R,addToRenderList:U,dispose:M}}function _1(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=v(null);let f=u,d=!1;function h(Y,$,lt,H,nt){let q=!1;const X=_(Y,H,lt,$);f!==X&&(f=X,m(f.object)),q=E(Y,H,lt,nt),q&&R(Y,H,lt,nt),nt!==null&&e.update(nt,o.ELEMENT_ARRAY_BUFFER),(q||d)&&(d=!1,L(Y,$,lt,H),nt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(nt).buffer))}function g(){return o.createVertexArray()}function m(Y){return o.bindVertexArray(Y)}function S(Y){return o.deleteVertexArray(Y)}function _(Y,$,lt,H){const nt=H.wireframe===!0;let q=s[$.id];q===void 0&&(q={},s[$.id]=q);const X=Y.isInstancedMesh===!0?Y.id:0;let ft=q[X];ft===void 0&&(ft={},q[X]=ft);let J=ft[lt.id];J===void 0&&(J={},ft[lt.id]=J);let ut=J[nt];return ut===void 0&&(ut=v(g()),J[nt]=ut),ut}function v(Y){const $=[],lt=[],H=[];for(let nt=0;nt<i;nt++)$[nt]=0,lt[nt]=0,H[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:lt,attributeDivisors:H,object:Y,attributes:{},index:null}}function E(Y,$,lt,H){const nt=f.attributes,q=$.attributes;let X=0;const ft=lt.getAttributes();for(const J in ft)if(ft[J].location>=0){const Et=nt[J];let qt=q[J];if(qt===void 0&&(J==="instanceMatrix"&&Y.instanceMatrix&&(qt=Y.instanceMatrix),J==="instanceColor"&&Y.instanceColor&&(qt=Y.instanceColor)),Et===void 0||Et.attribute!==qt||qt&&Et.data!==qt.data)return!0;X++}return f.attributesNum!==X||f.index!==H}function R(Y,$,lt,H){const nt={},q=$.attributes;let X=0;const ft=lt.getAttributes();for(const J in ft)if(ft[J].location>=0){let Et=q[J];Et===void 0&&(J==="instanceMatrix"&&Y.instanceMatrix&&(Et=Y.instanceMatrix),J==="instanceColor"&&Y.instanceColor&&(Et=Y.instanceColor));const qt={};qt.attribute=Et,Et&&Et.data&&(qt.data=Et.data),nt[J]=qt,X++}f.attributes=nt,f.attributesNum=X,f.index=H}function U(){const Y=f.newAttributes;for(let $=0,lt=Y.length;$<lt;$++)Y[$]=0}function x(Y){M(Y,0)}function M(Y,$){const lt=f.newAttributes,H=f.enabledAttributes,nt=f.attributeDivisors;lt[Y]=1,H[Y]===0&&(o.enableVertexAttribArray(Y),H[Y]=1),nt[Y]!==$&&(o.vertexAttribDivisor(Y,$),nt[Y]=$)}function D(){const Y=f.newAttributes,$=f.enabledAttributes;for(let lt=0,H=$.length;lt<H;lt++)$[lt]!==Y[lt]&&(o.disableVertexAttribArray(lt),$[lt]=0)}function z(Y,$,lt,H,nt,q,X){X===!0?o.vertexAttribIPointer(Y,$,lt,nt,q):o.vertexAttribPointer(Y,$,lt,H,nt,q)}function L(Y,$,lt,H){U();const nt=H.attributes,q=lt.getAttributes(),X=$.defaultAttributeValues;for(const ft in q){const J=q[ft];if(J.location>=0){let ut=nt[ft];if(ut===void 0&&(ft==="instanceMatrix"&&Y.instanceMatrix&&(ut=Y.instanceMatrix),ft==="instanceColor"&&Y.instanceColor&&(ut=Y.instanceColor)),ut!==void 0){const Et=ut.normalized,qt=ut.itemSize,re=e.get(ut);if(re===void 0)continue;const C=re.buffer,j=re.type,_t=re.bytesPerElement,Rt=j===o.INT||j===o.UNSIGNED_INT||ut.gpuType===Kp;if(ut.isInterleavedBufferAttribute){const At=ut.data,Ht=At.isInterleavedBuffer===!0?At.stride:At.itemSize,wt=ut.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let mt=0;mt<J.locationSize;mt++)M(J.location+mt,At.meshPerAttribute);Y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let mt=0;mt<J.locationSize;mt++)x(J.location+mt);o.bindBuffer(o.ARRAY_BUFFER,C);for(let mt=0;mt<J.locationSize;mt++)z(J.location+mt,qt/J.locationSize,j,Et,Ht*_t,(wt+qt/J.locationSize*mt)*_t,Rt)}else{if(ut.isInstancedBufferAttribute){for(let At=0;At<J.locationSize;At++)M(J.location+At,ut.meshPerAttribute);Y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let At=0;At<J.locationSize;At++)x(J.location+At);o.bindBuffer(o.ARRAY_BUFFER,C);for(let At=0;At<J.locationSize;At++)z(J.location+At,qt/J.locationSize,j,Et,qt*_t,qt/J.locationSize*At*_t,Rt)}}else if(X!==void 0){const Et=X[ft];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(J.location,Et);break;case 3:o.vertexAttrib3fv(J.location,Et);break;case 4:o.vertexAttrib4fv(J.location,Et);break;default:o.vertexAttrib1fv(J.location,Et)}}}}D()}function O(){tt();for(const Y in s){const $=s[Y];for(const lt in $){const H=$[lt];for(const nt in H){const q=H[nt];for(const X in q)S(q[X].object),delete q[X];delete H[nt]}}delete s[Y]}}function P(Y){if(s[Y.id]===void 0)return;const $=s[Y.id];for(const lt in $){const H=$[lt];for(const nt in H){const q=H[nt];for(const X in q)S(q[X].object),delete q[X];delete H[nt]}}delete s[Y.id]}function y(Y){for(const $ in s){const lt=s[$];for(const H in lt){const nt=lt[H];if(nt[Y.id]===void 0)continue;const q=nt[Y.id];for(const X in q)S(q[X].object),delete q[X];delete nt[Y.id]}}}function w(Y){for(const $ in s){const lt=s[$],H=Y.isInstancedMesh===!0?Y.id:0,nt=lt[H];if(nt!==void 0){for(const q in nt){const X=nt[q];for(const ft in X)S(X[ft].object),delete X[ft];delete nt[q]}delete lt[H],Object.keys(lt).length===0&&delete s[$]}}}function tt(){k(),d=!0,f!==u&&(f=u,m(f.object))}function k(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:tt,resetDefaultState:k,dispose:O,releaseStatesOfGeometry:P,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:U,enableAttribute:x,disableUnusedAttributes:D}}function v1(o,e,i){let s;function u(g){s=g}function f(g,m){o.drawArrays(s,g,m),i.update(m,s,1)}function d(g,m,S){S!==0&&(o.drawArraysInstanced(s,g,m,S),i.update(m,s,S))}function h(g,m,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,m,0,S);let v=0;for(let E=0;E<S;E++)v+=m[E];i.update(v,s,1)}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function S1(o,e,i,s){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(y){return!(y!==da&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(y){const w=y===ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Li&&y!==fa&&!w&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function g(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const S=g(m);S!==m&&(ve("WebGLRenderer:",m,"not supported, using",S,"instead."),m=S);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),O=o.getParameter(o.MAX_SAMPLES),P=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:E,maxVertexTextures:R,maxTextureSize:U,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:D,maxVaryings:z,maxFragmentUniforms:L,maxSamples:O,samples:P}}function x1(o){const e=this;let i=null,s=0,u=!1,f=!1;const d=new Er,h=new Se,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const E=_.length!==0||v||s!==0||u;return u=v,s=_.length,E},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,v){i=S(_,v,0)},this.setState=function(_,v,E){const R=_.clippingPlanes,U=_.clipIntersection,x=_.clipShadows,M=o.get(_);if(!u||R===null||R.length===0||f&&!x)f?S(null):m();else{const D=f?0:s,z=D*4;let L=M.clippingState||null;g.value=L,L=S(R,v,z,E);for(let O=0;O!==z;++O)L[O]=i[O];M.clippingState=L,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=D}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function S(_,v,E,R){const U=_!==null?_.length:0;let x=null;if(U!==0){if(x=g.value,R!==!0||x===null){const M=E+U*4,D=v.matrixWorldInverse;h.getNormalMatrix(D),(x===null||x.length<M)&&(x=new Float32Array(M));for(let z=0,L=E;z!==U;++z,L+=4)d.copy(_[z]).applyMatrix4(D,h),d.normal.toArray(x,L),x[L+3]=d.constant}g.value=x,g.needsUpdate=!0}return e.numPlanes=U,e.numIntersection=0,x}}class sm extends ha{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},u=[s,s,s,s,s,s];this.texture=new ex(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Ll(5,5,5),f=new ss({name:"CubemapFromEquirect",uniforms:So(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:oi,blending:po});f.uniforms.tEquirect.value=i;const d=new Cr(u,f),h=i.minFilter;return i.minFilter===br&&(i.minFilter=si),new Gp(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,u=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,u);e.setRenderTarget(f)}}const iS=256,y1=3,M1=20,lx=256,ux=16,E1=3,T1=new dt,b1=new We;class Gc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gp(1,10,null),this._boxMesh=new Cr(new Ll(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,u=100,f={}){const{size:d=256,position:h=T1}=f,g=this._renderer;this._setSize(d);const m=this._allocateTarget(),S=this._getSourceTarget(!0);i>0&&(S.texture.mipmapsAutoUpdate=!1);const _=g.autoClear,v=g.autoClearColor,E=g.autoClearDepth,R=g.autoClearStencil,U=e.background;g.autoClear=!0,g.autoClearColor=!0,g.autoClearDepth=!0,g.autoClearStencil=!0,U===null&&(e.background=g.getClearColor(b1));const x=new Gp(s,u,S);return x.position.copy(h),x.update(g,e),g.autoClear=_,g.autoClearColor=v,g.autoClearDepth=E,g.autoClearStencil=R,e.background=U,i>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(iS,jE(e))}_fromTexture(e,i){e.mapping===go||e.mapping===wl?this._setSize(e.image.length===0?iS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=aS(e,!1,!1),s=Math.log2(e)-y1;for(let u=0;u<=s;u++)i.texture.mipmaps.push({width:e>>u,height:e>>u});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=aS(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const u=this._boxMesh,f=this._cubeCamera;u.material=s,f.renderTarget=e,f.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),f.update(this._renderer,u),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===go||e.mapping===wl?(this._cubemapMaterial===null&&(this._cubemapMaterial=sS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rS()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=A1(),this._integrationMaterial=R1());const i=this._cubeSize,s=e.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/ux);for(let d=0;d<=s;d++){const h=Gc.lodToRoughness(d,s);if(d>s-E1)f.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const g=h>0?Math.log2(i)+.5*Math.log2(6/(lx*Math.pow(h,4)))+.5:0;u.roughness.value=h,u.lodBias.value=g,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=C1());const s=this._blurMaterial,u=s.uniforms,f=this._sourceTarget;u.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,u.envMap.value=f.texture,this._renderCube(e,0,s),u.envMap.value=e.texture,this._renderCube(f,0,s)}}function aS(o,e,i){return new sm(o,{minFilter:br,generateMipmaps:e,type:ma,colorSpace:Ic,depthBuffer:i})}function Pl(o,e,i){return new ss({name:o,uniforms:e,vertexShader:be.cube_vert,fragmentShader:i,side:oi,blending:po,depthTest:!1,depthWrite:!1})}function A1(){return Pl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lx}u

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
	`)}function R1(){return Pl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ux}},`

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
	`)}function C1(){return Pl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M1}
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
	`)}function rS(){return Pl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sS(){return Pl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function w1(o){let e=new WeakMap,i=new WeakMap,s=null;function u(v,E=!1){return v==null?null:E?d(v):f(v)}function f(v){if(v&&v.isTexture){const E=v.mapping;if(E===Th||E===bh)if(e.has(v)){const R=e.get(v).texture;return h(R,v.mapping)}else{const R=v.image;if(R&&R.height>0){const U=new sm(R.height);return U.fromEquirectangularTexture(o,v),e.set(v,U),v.addEventListener("dispose",m),h(U.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const E=v.mapping,R=E===Th||E===bh,U=E===go||E===wl;if(R||U){let x=i.get(v);const M=x!==void 0?x.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==M)return s===null&&(s=new Gc(o)),x=R?s.fromEquirectangular(v,x):s.fromCubemap(v,x),x.texture.pmremVersion=v.pmremVersion,i.set(v,x),x.texture;if(x!==void 0)return x.texture;{const D=v.image;return R&&D&&D.height>0||U&&D&&g(D)?(s===null&&(s=new Gc(o)),x=R?s.fromEquirectangular(v):s.fromCubemap(v),x.texture.pmremVersion=v.pmremVersion,i.set(v,x),v.addEventListener("dispose",S),x.texture):null}}}return v}function h(v,E){return E===Th?v.mapping=go:E===bh&&(v.mapping=wl),v}function g(v){let E=0;const R=6;for(let U=0;U<R;U++)v[U]!==void 0&&E++;return E===R}function m(v){const E=v.target;E.removeEventListener("dispose",m);const R=e.get(E);R!==void 0&&(e.delete(E),R.dispose())}function S(v){const E=v.target;E.removeEventListener("dispose",S);const R=i.get(E);R!==void 0&&(i.delete(E),R.dispose())}function _(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:u,dispose:_}}function N1(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const u=o.getExtension(s);return e[s]=u,u}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const u=i(s);return u===null&&Uc("WebGLRenderer: "+s+" extension not supported."),u}}}function D1(o,e,i,s){const u={},f=new WeakMap,d=new FinalizationRegistry(R=>delete u[R]);function h(R){g(R.target)}function g(R){R.index!==null&&e.remove(R.index);for(const x in R.attributes)e.remove(R.attributes[x]);R.removeEventListener("dispose",h),delete u[R.id],d.unregister(R);const U=f.get(R);U&&(e.remove(U),f.delete(R)),s.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,i.memory.geometries--}function m(R,U){return u[U.id]!==void 0||(U.addEventListener("dispose",h),u[U.id]=new WeakRef(U),d.register(U,U.id,U),i.memory.geometries++),U}function S(R){const U=R.attributes;for(const x in U)e.update(U[x],o.ARRAY_BUFFER)}function _(R){const U=R.index,x=R.attributes.position;let M=0;if(x===void 0)return;const D=U!==null?U.array.length:x.array.length/3-1,z=x.count>=65535?JS:jS,L=new z(Math.ceil(D/3)*6,1),O=L.array;if(U!==null){const y=U.array;M=U.version;for(let w=0,tt=0;w<D;w+=3){const k=y[w+0],Y=y[w+1],$=y[w+2];O[tt++]=k,O[tt++]=Y,O[tt++]=Y,O[tt++]=$,O[tt++]=$,O[tt++]=k}}else{M=x.version;for(let y=0,w=0;y<D;y+=3){const tt=y+0,k=y+1,Y=y+2;O[w++]=tt,O[w++]=k,O[w++]=k,O[w++]=Y,O[w++]=Y,O[w++]=tt}}L.version=M;const P=f.get(R);P&&e.remove(P),f.set(R,L)}function v(R){const U=f.get(R);if(U){const x=R.index;x!==null&&U.version<x.version&&_(R)}else _(R);return f.get(R)}function E(){for(const R in u){const U=u[R].deref();U!==void 0&&g(U)}}return{get:m,update:S,getWireframeAttribute:v,dispose:E}}function U1(o,e,i){let s;function u(_){s=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function g(_,v){o.drawElements(s,v,f,_*d),i.update(v,s,1)}function m(_,v,E){E!==0&&(o.drawElementsInstanced(s,v,f,_*d,E),i.update(v,s,E))}function S(_,v,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,f,_,0,E);let U=0;for(let x=0;x<E;x++)U+=v[x];i.update(U,s,1)}this.setMode=u,this.setIndex=h,this.render=g,this.renderInstances=m,this.renderMultiDraw=S}function L1(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:Be("WebGLInfo: Unknown draw mode:",d);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:s}}function O1(o,e,i){const s=new WeakMap,u=new pn;function f(d,h,g){const m=d.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=S!==void 0?S.length:0;let v=s.get(h);if(v===void 0||v.count!==_){let k=function(){w.dispose(),s.delete(h),h.removeEventListener("dispose",k)};var E=k;v!==void 0&&v.texture.dispose();const R=h.morphAttributes.position!==void 0,U=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],z=h.morphAttributes.color||[];let L=0;R===!0&&(L=1),U===!0&&(L=2),x===!0&&(L=3);let O=h.attributes.position.count*L,P=1;O>e.maxTextureSize&&(P=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const y=new Float32Array(O*P*4*_),w=new KS(y,O,P,_);w.type=fa,w.needsUpdate=!0;const tt=L*4;for(let Y=0;Y<_;Y++){const $=M[Y],lt=D[Y],H=z[Y],nt=O*P*4*Y;for(let q=0;q<$.count;q++){const X=q*tt;R===!0&&(u.fromBufferAttribute($,q),y[nt+X+0]=u.x,y[nt+X+1]=u.y,y[nt+X+2]=u.z,y[nt+X+3]=0),U===!0&&(u.fromBufferAttribute(lt,q),y[nt+X+4]=u.x,y[nt+X+5]=u.y,y[nt+X+6]=u.z,y[nt+X+7]=0),x===!0&&(u.fromBufferAttribute(H,q),y[nt+X+8]=u.x,y[nt+X+9]=u.y,y[nt+X+10]=u.z,y[nt+X+11]=H.itemSize===4?u.w:1)}}v={count:_,texture:w,size:new He(O,P)},s.set(h,v),h.addEventListener("dispose",k)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let R=0;for(let x=0;x<m.length;x++)R+=m[x];const U=h.morphTargetsRelative?1:1-R;g.getUniforms().setValue(o,"morphTargetBaseInfluence",U),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function P1(o,e,i,s,u){let f=new WeakMap;function d(m){const S=u.render.frame,_=m.geometry,v=e.get(m,_);if(f.get(v)!==S&&(e.update(v),f.set(v,S)),m.isInstancedMesh&&(m.hasEventListener("dispose",g)===!1&&m.addEventListener("dispose",g),f.get(m)!==S&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),f.set(m,S))),m.isSkinnedMesh){const E=m.skeleton;f.get(E)!==S&&(E.update(),f.set(E,S))}return v}function h(){f=new WeakMap}function g(m){const S=m.target;S.removeEventListener("dispose",g),s.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:d,dispose:h}}const I1={[NS]:"LINEAR_TONE_MAPPING",[DS]:"REINHARD_TONE_MAPPING",[US]:"CINEON_TONE_MAPPING",[LS]:"ACES_FILMIC_TONE_MAPPING",[PS]:"AGX_TONE_MAPPING",[IS]:"NEUTRAL_TONE_MAPPING",[OS]:"CUSTOM_TONE_MAPPING"};function F1(o,e,i,s,u,f){const d=new ha(e,i,{type:o,depthBuffer:u,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,g=null,m=null;const S=new ls;S.setAttribute("position",new Ha([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new Ha([0,2,0,0,2,0],2));const _=new CT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Cr(S,_),E=new DT(-1,1,1,-1,0,1);let R=null,U=null,x=!1,M,D=null,z=[],L=!1;this.setSize=function(O,P){d.setSize(O,P),h!==null&&h.setSize(O,P),g!==null&&g.setSize(O,P);for(let y=0;y<z.length;y++){const w=z[y];w.setSize&&w.setSize(O,P)}},this.setEffects=function(O){z=O,L=z.length>0&&z[0].isRenderPass===!0;const P=d.width,y=d.height;z.length>0&&h===null&&(h=new ha(P,y,{type:ma,depthBuffer:!1,stencilBuffer:!1}),g=new ha(P,y,{type:ma,depthBuffer:!1,stencilBuffer:!1}));const w=u===!0&&z.some(tt=>tt.needsDepthTexture===!0);w!==(d.depthTexture!==null)&&(w===!0&&m===null&&(m=new vo(P,y),f===!0&&(m.format=Ar,m.type=_o)),d.dispose(),d.depthTexture=w?m:null,d.resolveDepthBuffer=w,d.storeMultisampledDepthBuffer=w);for(let tt=0;tt<z.length;tt++){const k=z[tt];k.setSize&&k.setSize(P,y),w&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(m)}},this.begin=function(O,P){if(x||O.toneMapping===za&&z.length===0)return!1;if(D=P,P!==null){const y=P.width,w=P.height;(d.width!==y||d.height!==w)&&this.setSize(y,w)}return L===!1&&O.setRenderTarget(d),M=O.toneMapping,O.toneMapping=za,!0},this.hasRenderPass=function(){return L},this.end=function(O,P){O.toneMapping=M,x=!0;let y=d,w=h;for(let tt=0;tt<z.length;tt++){const k=z[tt];k.enabled!==!1&&(k.render(O,w,y,P),k.needsSwap!==!1&&(y=w,w=w===h?g:h))}if(R!==O.outputColorSpace||U!==O.toneMapping){R=O.outputColorSpace,U=O.toneMapping,_.defines={},Pe.getTransfer(R)===je&&(_.defines.SRGB_TRANSFER="");const tt=I1[U];tt&&(_.defines[tt]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=y.texture,O.setRenderTarget(D),O.render(v,E),D=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),g!==null&&g.dispose(),S.dispose(),_.dispose()}}const cx=new Xn,fx=new vo(1,1),dx=new nx(1),hx=new KS,px=new rT,mx=new ex,oS=[],lS=[],uS=new Float32Array(16),cS=new Float32Array(9),fS=new Float32Array(4);function Mo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const u=e*i;let f=oS[u];if(f===void 0&&(f=new Float32Array(u),oS[u]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function bn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function An(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function qc(o,e){let i=lS[e];i===void 0&&(i=new Int32Array(e),lS[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function z1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function B1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2fv(this.addr,e),An(i,e)}}function H1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(bn(i,e))return;o.uniform3fv(this.addr,e),An(i,e)}}function G1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4fv(this.addr,e),An(i,e)}}function V1(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(bn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),An(i,e)}else{if(bn(i,s))return;fS.set(s),o.uniformMatrix2fv(this.addr,!1,fS),An(i,s)}}function k1(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(bn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),An(i,e)}else{if(bn(i,s))return;cS.set(s),o.uniformMatrix3fv(this.addr,!1,cS),An(i,s)}}function X1(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(bn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),An(i,e)}else{if(bn(i,s))return;uS.set(s),o.uniformMatrix4fv(this.addr,!1,uS),An(i,s)}}function W1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2iv(this.addr,e),An(i,e)}}function Y1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3iv(this.addr,e),An(i,e)}}function Z1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4iv(this.addr,e),An(i,e)}}function K1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function Q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2uiv(this.addr,e),An(i,e)}}function j1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3uiv(this.addr,e),An(i,e)}}function J1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4uiv(this.addr,e),An(i,e)}}function Yc(o){return o.version===0&&(o.compareFunction=YS,o.needsUpdate=!0),o}function $1(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?f=Yc(fx):f=cx,i.setTexture2D(e||f,u)}function tR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture3D(e||px,u)}function eR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Yc(dx):f=mx,i.setTextureCube(e||f,u)}function nR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture2DArray(e||hx,u)}function iR(o){switch(o){case 5126:return z1;case 35664:return B1;case 35665:return H1;case 35666:return G1;case 35674:return V1;case 35675:return k1;case 35676:return X1;case 5124:case 35670:return W1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return K1;case 36294:return Q1;case 36295:return j1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return tR;case 35680:case 36300:case 36308:case 36293:return eR;case 36289:case 36303:case 36311:case 36292:return nR}}function aR(o,e){o.uniform1fv(this.addr,e)}function rR(o,e){const i=Mo(e,this.size,2);o.uniform2fv(this.addr,i)}function sR(o,e){const i=Mo(e,this.size,3);o.uniform3fv(this.addr,i)}function oR(o,e){const i=Mo(e,this.size,4);o.uniform4fv(this.addr,i)}function lR(o,e){const i=Mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function uR(o,e){const i=Mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function cR(o,e){const i=Mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function fR(o,e){o.uniform1iv(this.addr,e)}function dR(o,e){o.uniform2iv(this.addr,e)}function hR(o,e){o.uniform3iv(this.addr,e)}function pR(o,e){o.uniform4iv(this.addr,e)}function mR(o,e){o.uniform1uiv(this.addr,e)}function gR(o,e){o.uniform2uiv(this.addr,e)}function _R(o,e){o.uniform3uiv(this.addr,e)}function vR(o,e){o.uniform4uiv(this.addr,e)}function SR(o,e,i){const s=this.cache,u=e.length,f=qc(i,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Yc(fx):d=cx;for(let h=0;h!==u;++h)i.setTexture2D(e[h]||d,f[h])}function xR(o,e,i){const s=this.cache,u=e.length,f=qc(i,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)i.setTexture3D(e[d]||px,f[d])}function yR(o,e,i){const s=this.cache,u=e.length,f=qc(i,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Yc(dx):d=mx;for(let h=0;h!==u;++h)i.setTextureCube(e[h]||d,f[h])}function MR(o,e,i){const s=this.cache,u=e.length,f=qc(i,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)i.setTexture2DArray(e[d]||hx,f[d])}function ER(o){switch(o){case 5126:return aR;case 35664:return rR;case 35665:return sR;case 35666:return oR;case 35674:return lR;case 35675:return uR;case 35676:return cR;case 5124:case 35670:return fR;case 35667:case 35671:return dR;case 35668:case 35672:return hR;case 35669:case 35673:return pR;case 5125:return mR;case 36294:return gR;case 36295:return _R;case 36296:return vR;case 35678:case 36198:case 36298:case 36306:case 35682:return SR;case 35679:case 36299:case 36307:return xR;case 35680:case 36300:case 36308:case 36293:return yR;case 36289:case 36303:case 36311:case 36292:return MR}}class TR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=iR(i.type)}}class bR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=ER(i.type)}}class AR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(e,i[h.id],s)}}}const Qh=/(\w+)(\])?(\[|\.)?/g;function dS(o,e){o.seq.push(e),o.map[e.id]=e}function RR(o,e,i){const s=o.name,u=s.length;for(Qh.lastIndex=0;;){const f=Qh.exec(s),d=Qh.lastIndex;let h=f[1];const g=f[2]==="]",m=f[3];if(g&&(h=h|0),m===void 0||m==="["&&d+2===u){dS(i,m===void 0?new TR(h,o,e):new bR(h,o,e));break}else{let _=i.map[h];_===void 0&&(_=new AR(h),dS(i,_)),i=_}}}class Lc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=e.getActiveUniform(i,d),g=e.getUniformLocation(i,h.name);RR(h,g,this)}const u=[],f=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?u.push(d):f.push(d);u.length>0&&(this.seq=u.concat(f))}setValue(e,i,s,u){const f=this.map[i];f!==void 0&&f.setValue(e,s,u)}setOptional(e,i,s){const u=i[s];u!==void 0&&this.setValue(e,s,u)}static upload(e,i,s,u){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,u)}}static seqWithValue(e,i){const s=[];for(let u=0,f=e.length;u!==f;++u){const d=e[u];d.id in i&&s.push(d)}return s}}function hS(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const CR=37297;let wR=0;function NR(o,e){const i=o.split(`
`),s=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const pS=new Se;function DR(o){Pe._getMatrix(pS,Pe.workingColorSpace,o);const e=`mat3( ${pS.elements.map(i=>i.toFixed(4))} )`;switch(Pe.getTransfer(o)){case Fc:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function mS(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+NR(o.getShaderSource(e),h)}else return f}function UR(o,e){const i=DR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const LR={[NS]:"Linear",[DS]:"Reinhard",[US]:"Cineon",[LS]:"ACESFilmic",[PS]:"AgX",[IS]:"Neutral",[OS]:"Custom"};function OR(o,e){const i=LR[e];return i===void 0?(ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Tc=new dt;function PR(){Pe.getLuminanceCoefficients(Tc);const o=Tc.x.toFixed(4),e=Tc.y.toFixed(4),i=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function FR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function zR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(e,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function bl(o){return o!==""}function gS(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _S(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const BR=/^[ \t]*#include +<([\w\d./]+)>/gm;function kp(o){return o.replace(BR,HR)}function HR(o,e){const i=be[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kp(i)}const GR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vS(o){return o.replace(GR,VR)}function VR(o,e,i,s){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function SS(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const kR={[Rc]:"SHADOWMAP_TYPE_PCF",[Tl]:"SHADOWMAP_TYPE_VSM"};function XR(o){return kR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const WR={[wl]:"ENVMAP_MODE_REFRACTION"};function qR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":WR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const YR={[wS]:"ENVMAP_BLENDING_MULTIPLY",[OE]:"ENVMAP_BLENDING_MIX",[PE]:"ENVMAP_BLENDING_ADD"};function ZR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":YR[o.combine]||"ENVMAP_BLENDING_NONE"}function KR(o,e,i,s){const u=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=XR(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=qR(i),_=ZR(i),v=IR(i),E=FR(f),R=u.createProgram();let U,x,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(U=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(bl).join(`
`),U.length>0&&(U+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(bl).join(`
`),x.length>0&&(x+=`
`)):(U=[SS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),x=[SS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+S:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==za?"#define TONE_MAPPING":"",i.toneMapping!==za?be.tonemapping_pars_fragment:"",i.toneMapping!==za?OR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,UR("linearToOutputTexel",i.outputColorSpace),PR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(bl).join(`
`)),d=kp(d),d=gS(d,i),d=_S(d,i),h=kp(h),h=gS(h,i),h=_S(h,i),d=vS(d),h=vS(h),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,U=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,x=["#define varying in",i.glslVersion===Lv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Lv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const D=M+U+d,z=M+x+h,L=hS(u,u.VERTEX_SHADER,D),O=hS(u,u.FRAGMENT_SHADER,z);u.attachShader(R,L),u.attachShader(R,O),i.index0AttributeName!==void 0?u.bindAttribLocation(R,0,i.index0AttributeName):i.hasPositionAttribute===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function P(k){if(o.debug.checkShaderErrors){const Y=u.getProgramInfoLog(R)||"",$=u.getShaderInfoLog(L)||"",lt=u.getShaderInfoLog(O)||"",H=Y.trim(),nt=$.trim(),q=lt.trim();let X=!0,ft=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,L,O);else{const J=mS(u,L,"vertex"),ut=mS(u,O,"fragment");Be("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+H+`
`+J+`
`+ut)}else H!==""?ve("WebGLProgram: Program Info Log:",H):(nt===""||q==="")&&(ft=!1);ft&&(k.diagnostics={runnable:X,programLog:H,vertexShader:{log:nt,prefix:U},fragmentShader:{log:q,prefix:x}})}u.deleteShader(L),u.deleteShader(O),y=new Lc(u,R),w=zR(u,R)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let tt=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return tt===!1&&(tt=u.getProgramParameter(R,CR)),tt},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=wR++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=L,this.fragmentShader=O,this}let QR=0;class jR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const u=this._getShaderCacheForMaterial(e);return u.has(i)===!1&&(u.add(i),i.usedTimes++),u.has(s)===!1&&(u.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new JR(e),i.set(e,s)),s}}class JR{constructor(e){this.id=QR++,this.code=e,this.usedTimes=0}}function $R(o){return o===as||o===Oc||o===Pc}function tC(o,e,i,s,u,f){const d=new im,h=new jR,g=new Set,m=[],S=new Map,_=s.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(y){return g.add(y),y===0?"uv":`uv${y}`}function R(y,w,tt,k,Y,$){const lt=k.fog,H=Y.geometry,nt=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||nt,q),ft=v[y.type];let J=s.precision;y.precision!==null&&(J=s.getMaxPrecision(y.precision),J!==y.precision&&ve("WebGLProgram.getParameters:",y.precision,"not supported, using",J,"instead."));const ut=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Et=ut!==void 0?ut.length:0;let qt=0;H.morphAttributes.position!==void 0&&(qt=1),H.morphAttributes.normal!==void 0&&(qt=2),H.morphAttributes.color!==void 0&&(qt=3);let re,C,j,_t;if(ft){const Zt=ua[ft];re=Zt.vertexShader,C=Zt.fragmentShader}else{re=y.vertexShader,C=y.fragmentShader;const Zt=h.getVertexShaderStage(y),Ge=h.getFragmentShaderStage(y);h.update(y,Zt,Ge),j=Zt.id,_t=Ge.id}const Rt=o.getRenderTarget(),At=o.state.buffers.depth.getReversed(),Ht=Y.isInstancedMesh===!0,wt=Y.isBatchedMesh===!0,mt=!!y.map,Ct=!!y.matcap,se=!!X,de=se&&X.isPMREMTexture===!0,qe=!!y.aoMap,De=!!y.lightMap,Ce=!!y.bumpMap&&y.wireframe===!1,fe=!!y.normalMap,rn=!!y.displacementMap,tn=!!y.emissiveMap,xt=!!y.metalnessMap,bt=!!y.roughnessMap,jt=y.anisotropy>0,F=y.clearcoat>0,Yt=y.diffuseRoughness>0,Gt=y.dispersion>0,le=y.retroreflectivity>0,ht=y.iridescence>0,me=y.sheen>0,Kt=y.transmission>0,Vt=jt&&!!y.anisotropyMap,N=F&&!!y.clearcoatMap,T=F&&!!y.clearcoatNormalMap,it=F&&!!y.clearcoatRoughnessMap,Dt=Yt&&!!y.diffuseRoughnessMap,Tt=ht&&!!y.iridescenceMap,Pt=ht&&!!y.iridescenceThicknessMap,Bt=me&&!!y.sheenColorMap,pt=me&&!!y.sheenRoughnessMap,St=!!y.specularMap,It=!!y.specularColorMap,B=!!y.specularIntensityMap,vt=Kt&&!!y.transmissionMap,gt=Kt&&!!y.thicknessMap,Ft=!!y.gradientMap,Ut=!!y.alphaMap,zt=y.alphaTest>0,ae=!!y.alphaHash,ue=!!y.extensions;let Nt=za;y.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(Nt=o.toneMapping);const $t=de?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,xe={shaderID:ft,shaderType:y.type,shaderName:y.name,vertexShader:re,fragmentShader:C,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:_t,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:J,batching:wt,batchingColor:wt&&Y._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&Y.instanceColor!==null,instancingMorph:Ht&&Y.morphTexture!==null,outputColorSpace:Rt===null?o.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:mt,matcap:Ct,envMap:se,envMapMode:se&&X.mapping,envMapPMREM:de,envMapMaxLod:de?$t.length-1:null,envMapSize:de?$t[0].width:null,aoMap:qe,lightMap:De,bumpMap:Ce,normalMap:fe,displacementMap:rn,emissiveMap:tn,normalMapObjectSpace:fe&&y.normalMapType===zE,normalMapTangentSpace:fe&&y.normalMapType===Uv,packedNormalMap:fe&&y.normalMapType===Uv&&$R(y.normalMap.format),metalnessMap:xt,roughnessMap:bt,anisotropy:jt,anisotropyMap:Vt,clearcoat:F,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:it,diffuseRoughness:Yt,diffuseRoughnessMap:Dt,dispersion:Gt,retroreflection:le,iridescence:ht,iridescenceMap:Tt,iridescenceThicknessMap:Pt,sheen:me,sheenColorMap:Bt,sheenRoughnessMap:pt,specularMap:St,specularColorMap:It,specularIntensityMap:B,transmission:Kt,transmissionMap:vt,thicknessMap:gt,gradientMap:Ft,opaque:y.transparent===!1&&y.blending===Rl&&y.alphaToCoverage===!1,alphaMap:Ut,alphaTest:zt,alphaHash:ae,combine:y.combine,mapUv:mt&&E(y.map.channel),aoMapUv:qe&&E(y.aoMap.channel),lightMapUv:De&&E(y.lightMap.channel),bumpMapUv:Ce&&E(y.bumpMap.channel),normalMapUv:fe&&E(y.normalMap.channel),displacementMapUv:rn&&E(y.displacementMap.channel),emissiveMapUv:tn&&E(y.emissiveMap.channel),metalnessMapUv:xt&&E(y.metalnessMap.channel),roughnessMapUv:bt&&E(y.roughnessMap.channel),anisotropyMapUv:Vt&&E(y.anisotropyMap.channel),clearcoatMapUv:N&&E(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&E(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&E(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Dt&&E(y.diffuseRoughnessMap.channel),iridescenceMapUv:Tt&&E(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&E(y.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&E(y.sheenColorMap.channel),sheenRoughnessMapUv:pt&&E(y.sheenRoughnessMap.channel),specularMapUv:St&&E(y.specularMap.channel),specularColorMapUv:It&&E(y.specularColorMap.channel),specularIntensityMapUv:B&&E(y.specularIntensityMap.channel),transmissionMapUv:vt&&E(y.transmissionMap.channel),thicknessMapUv:gt&&E(y.thicknessMap.channel),alphaMapUv:Ut&&E(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(fe||jt),vertexNormals:!!H.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!H.attributes.uv&&(mt||Ut),fog:!!lt,useFog:y.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&fe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:At,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:qt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:$.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&tt.length>0,shadowMapType:o.shadowMap.type,toneMapping:Nt,decodeVideoTexture:mt&&y.map.isVideoTexture===!0&&Pe.getTransfer(y.map.colorSpace)===je,decodeVideoTextureEmissive:tn&&y.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(y.emissiveMap.colorSpace)===je,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ia,flipSided:y.side===oi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ue&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&y.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xe.vertexUv1s=g.has(1),xe.vertexUv2s=g.has(2),xe.vertexUv3s=g.has(3),g.clear(),xe}function U(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const tt in y.defines)w.push(tt),w.push(y.defines[tt]);return y.isRawShaderMaterial===!1&&(x(w,y),M(w,y),w.push(o.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function x(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){d.disableAll(),w.instancing&&d.enable(0),w.instancingColor&&d.enable(1),w.instancingMorph&&d.enable(2),w.matcap&&d.enable(3),w.envMap&&d.enable(4),w.normalMapObjectSpace&&d.enable(5),w.normalMapTangentSpace&&d.enable(6),w.clearcoat&&d.enable(7),w.iridescence&&d.enable(8),w.alphaTest&&d.enable(9),w.vertexColors&&d.enable(10),w.vertexAlphas&&d.enable(11),w.vertexUv1s&&d.enable(12),w.vertexUv2s&&d.enable(13),w.vertexUv3s&&d.enable(14),w.vertexTangents&&d.enable(15),w.anisotropy&&d.enable(16),w.alphaHash&&d.enable(17),w.batching&&d.enable(18),w.dispersion&&d.enable(19),w.retroreflection&&d.enable(24),w.diffuseRoughness&&d.enable(25),w.batchingColor&&d.enable(20),w.gradientMap&&d.enable(21),w.packedNormalMap&&d.enable(22),w.vertexNormals&&d.enable(23),y.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),w.numLightProbeGrids>0&&d.enable(22),w.hasPositionAttribute&&d.enable(23),y.push(d.mask)}function D(y){const w=v[y.type];let tt;if(w){const k=ua[w];tt=bT.clone(k.uniforms)}else tt=y.uniforms;return tt}function z(y,w){let tt=S.get(w);return tt!==void 0?++tt.usedTimes:(tt=new KR(o,w,y,u),m.push(tt),S.set(w,tt)),tt}function L(y){if(--y.usedTimes===0){const w=m.indexOf(y);m[w]=m[m.length-1],m.pop(),S.delete(y.cacheKey),y.destroy()}}function O(y){h.remove(y)}function P(){h.dispose()}return{getParameters:R,getProgramCacheKey:U,getUniforms:D,acquireProgram:z,releaseProgram:L,releaseShaderCache:O,programs:m,dispose:P}}function eC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:u,dispose:f}}function nC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function xS(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function yS(){const o=[];let e=0;const i=[],s=[],u=[];function f(){e=0,i.length=0,s.length=0,u.length=0}function d(v){let E=0;return v.isInstancedMesh&&(E+=2),v.isSkinnedMesh&&(E+=1),E}function h(v,E,R,U,x,M){let D=o[e];return D===void 0?(D={id:v.id,object:v,geometry:E,material:R,materialVariant:d(v),groupOrder:U,renderOrder:v.renderOrder,z:x,group:M},o[e]=D):(D.id=v.id,D.object=v,D.geometry=E,D.material=R,D.materialVariant=d(v),D.groupOrder=U,D.renderOrder=v.renderOrder,D.z=x,D.group=M),e++,D}function g(v,E,R,U,x,M,D){D.reversedDepth===!0&&(x=-x);const z=h(v,E,R,U,x,M);R.transmission>0?s.push(z):R.transparent===!0?u.push(z):i.push(z)}function m(v,E,R,U,x,M){const D=h(v,E,R,U,x,M);R.transmission>0?s.unshift(D):R.transparent===!0?u.unshift(D):i.unshift(D)}function S(v,E){i.length>1&&i.sort(v||nC),s.length>1&&s.sort(E||xS),u.length>1&&u.sort(E||xS)}function _(){for(let v=e,E=o.length;v<E;v++){const R=o[v];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:i,transmissive:s,transparent:u,init:f,push:g,unshift:m,finish:_,sort:S}}function iC(){let o=new WeakMap;function e(s,u){const f=o.get(s);let d;return f===void 0?(d=new yS,o.set(s,[d])):u>=f.length?(d=new yS,f.push(d)):d=f[u],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function aC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new dt,color:new We};break;case"SpotLight":i={position:new dt,direction:new dt,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new dt,color:new We,distance:0,decay:0};break;case"HemisphereLight":i={direction:new dt,skyColor:new We,groundColor:new We};break;case"RectAreaLight":i={color:new We,position:new dt,halfWidth:new dt,halfHeight:new dt};break}return o[e.id]=i,i}}}function rC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let sC=0;function oC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function lC(o){const e=new aC,i=rC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new dt);const u=new dt,f=new mn,d=new mn;function h(m){let S=0,_=0,v=0;for(let $=0;$<9;$++)s.probe[$].set(0,0,0);let E=0,R=0,U=0,x=0,M=0,D=0,z=0,L=0,O=0,P=0,y=0,w=0,tt=0,k=0;m.sort(oC);for(let $=0,lt=m.length;$<lt;$++){const H=m[$],nt=H.color,q=H.intensity,X=H.distance;let ft=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===as?ft=H.shadow.map.texture:ft=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)S+=nt.r*q,_+=nt.g*q,v+=nt.b*q;else if(H.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(H.sh.coefficients[J],q);k++}else if(H.isSunLight){const J=e.get(H);if(J.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const ut=H.shadow,Et=i.get(H);Et.shadowIntensity=ut.intensity,Et.shadowBias=ut.bias,Et.shadowNormalBias=ut.normalBias,Et.shadowRadius=ut.radius,Et.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),s.sunShadow[R]=Et,s.sunShadowMap[R]=ft;const qt=ut.getViewportCount();for(let re=0;re<qt;re++)s.sunShadowMatrix[U+re]=ut.getMatrix(re),s.sunShadowCascade[U+re]=ut._cascadeData[re];U+=qt,R++}s.sun[E]=J,E++}else if(H.isDirectionalLight){const J=e.get(H);if(J.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const ut=H.shadow,Et=i.get(H);Et.shadowIntensity=ut.intensity,Et.shadowBias=ut.bias,Et.shadowNormalBias=ut.normalBias,Et.shadowRadius=ut.radius,Et.shadowMapSize=ut.mapSize,s.directionalShadow[x]=Et,s.directionalShadowMap[x]=ft,s.directionalShadowMatrix[x]=H.shadow.matrix,O++}s.directional[x]=J,x++}else if(H.isSpotLight){const J=e.get(H);J.position.setFromMatrixPosition(H.matrixWorld),J.color.copy(nt).multiplyScalar(q),J.distance=X,J.coneCos=Math.cos(H.angle),J.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),J.decay=H.decay,s.spot[D]=J;const ut=H.shadow;if(H.map&&(s.spotLightMap[w]=H.map,w++,ut.updateMatrices(H),H.castShadow&&tt++),s.spotLightMatrix[D]=ut.matrix,H.castShadow){const Et=i.get(H);Et.shadowIntensity=ut.intensity,Et.shadowBias=ut.bias,Et.shadowNormalBias=ut.normalBias,Et.shadowRadius=ut.radius,Et.shadowMapSize=ut.mapSize,s.spotShadow[D]=Et,s.spotShadowMap[D]=ft,y++}D++}else if(H.isRectAreaLight){const J=e.get(H);J.color.copy(nt).multiplyScalar(q),J.halfWidth.set(H.width*.5,0,0),J.halfHeight.set(0,H.height*.5,0),s.rectArea[z]=J,z++}else if(H.isPointLight){const J=e.get(H);if(J.color.copy(H.color).multiplyScalar(H.intensity),J.distance=H.distance,J.decay=H.decay,H.castShadow){const ut=H.shadow,Et=i.get(H);Et.shadowIntensity=ut.intensity,Et.shadowBias=ut.bias,Et.shadowNormalBias=ut.normalBias,Et.shadowRadius=ut.radius,Et.shadowMapSize=ut.mapSize,Et.shadowCameraNear=ut.camera.near,Et.shadowCameraFar=ut.camera.far,s.pointShadow[M]=Et,s.pointShadowMap[M]=ft,s.pointShadowMatrix[M]=H.shadow.matrix,P++}s.point[M]=J,M++}else if(H.isHemisphereLight){const J=e.get(H);J.skyColor.copy(H.color).multiplyScalar(q),J.groundColor.copy(H.groundColor).multiplyScalar(q),s.hemi[L]=J,L++}}z>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Qt.LTC_FLOAT_1,s.rectAreaLTC2=Qt.LTC_FLOAT_2):(s.rectAreaLTC1=Qt.LTC_HALF_1,s.rectAreaLTC2=Qt.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=_,s.ambient[2]=v;const Y=s.hash;(Y.sunLength!==E||Y.directionalLength!==x||Y.pointLength!==M||Y.spotLength!==D||Y.rectAreaLength!==z||Y.hemiLength!==L||Y.numSunShadows!==R||Y.numDirectionalShadows!==O||Y.numPointShadows!==P||Y.numSpotShadows!==y||Y.numSpotMaps!==w||Y.numLightProbes!==k)&&(s.sun.length=E,s.directional.length=x,s.spot.length=D,s.rectArea.length=z,s.point.length=M,s.hemi.length=L,s.sunShadow.length=R,s.sunShadowMap.length=R,s.sunShadowMatrix.length=U,s.sunShadowCascade.length=U,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.directionalShadowMatrix.length=O,s.pointShadow.length=P,s.pointShadowMap.length=P,s.pointShadowMatrix.length=P,s.spotShadow.length=y,s.spotShadowMap.length=y,s.spotLightMatrix.length=y+w-tt,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=tt,s.numLightProbes=k,Y.sunLength=E,Y.directionalLength=x,Y.pointLength=M,Y.spotLength=D,Y.rectAreaLength=z,Y.hemiLength=L,Y.numSunShadows=R,Y.numDirectionalShadows=O,Y.numPointShadows=P,Y.numSpotShadows=y,Y.numSpotMaps=w,Y.numLightProbes=k,s.version=sC++)}function g(m,S){let _=0,v=0,E=0,R=0,U=0,x=0;const M=S.matrixWorldInverse;for(let D=0,z=m.length;D<z;D++){const L=m[D];if(L.isSunLight){const O=s.sun[_];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(M),_++}else if(L.isDirectionalLight){const O=s.directional[v];O.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(u),O.direction.transformDirection(M),v++}else if(L.isSpotLight){const O=s.spot[R];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(M),O.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(u),O.direction.transformDirection(M),R++}else if(L.isRectAreaLight){const O=s.rectArea[U];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(M),d.identity(),f.copy(L.matrixWorld),f.premultiply(M),d.extractRotation(f),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),O.halfWidth.applyMatrix4(d),O.halfHeight.applyMatrix4(d),U++}else if(L.isPointLight){const O=s.point[E];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(M),E++}else if(L.isHemisphereLight){const O=s.hemi[x];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(M),x++}}}return{setup:h,setupView:g,state:s}}function MS(o){const e=new lC(o),i=[],s=[],u=[];function f(_){S.camera=_,i.length=0,s.length=0,u.length=0}function d(_){_.isLightProbeGrid?u.push(_):i.push(_)}function h(_){s.push(_)}function g(){e.setup(i),u.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function m(_){e.setupView(i,_)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:u,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:S,setupLights:g,setupLightsView:m,pushLight:d,pushShadow:h}}function uC(o){let e=new WeakMap;function i(u,f=0){const d=e.get(u);let h;return d===void 0?(h=new MS(o),e.set(u,[h])):f>=d.length?(h=new MS(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const cC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fC=`uniform sampler2D shadow_pass;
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
}`,dC=[new dt(1,0,0),new dt(-1,0,0),new dt(0,1,0),new dt(0,-1,0),new dt(0,0,1),new dt(0,0,-1)],hC=[new dt(0,-1,0),new dt(0,-1,0),new dt(0,0,1),new dt(0,0,-1),new dt(0,-1,0),new dt(0,-1,0)],ES=new mn,El=new dt,jh=new dt;function pC(o,e,i){let s=new Hc;const u=new He,f=new He,d=new pn,h=new wT,g=new NT,m={},S=i.maxTextureSize,_={[is]:oi,[oi]:is,[Ia]:Ia},v=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:cC,fragmentShader:fC}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const R=new ls;R.setAttribute("position",new ns(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const U=new Cr(R,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let M=this.type;this.render=function(P,y,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;this.type===mE&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rc);const tt=o.getRenderTarget(),k=o.getActiveCubeFace(),Y=o.getActiveMipmapLevel(),$=o.state;$.setBlending(po),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const lt=M!==this.type;lt&&y.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(nt=>nt.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,nt=P.length;H<nt;H++){const q=P[H],X=q.shadow;if(X===void 0){ve("WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;u.copy(X.mapSize);const ft=X.getFrameExtents();u.multiply(ft),f.copy(X.mapSize),(u.x>S||u.y>S)&&(u.x>S&&(f.x=Math.floor(S/ft.x),u.x=f.x*ft.x,X.mapSize.x=f.x),u.y>S&&(f.y=Math.floor(S/ft.y),u.y=f.y*ft.y,X.mapSize.y=f.y));const J=o.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||lt===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Tl){if(q.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ha(u.x,u.y,{format:as,type:ma,minFilter:si,magFilter:si,generateMipmaps:!1}),X.map.texture.name=q.name+".shadowMap",X.map.depthTexture=new vo(u.x,u.y,fa),X.map.depthTexture.name=q.name+".shadowMapDepth",X.map.depthTexture.format=Rr,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Hn,X.map.depthTexture.magFilter=Hn}else q.isPointLight?(X.map=new sm(u.x),X.map.depthTexture=new nx(u.x,pa)):(X.map=new ha(u.x,u.y),X.map.depthTexture=new vo(u.x,u.y,pa)),X.map.depthTexture.name=q.name+".shadowMap",X.map.depthTexture.format=Rr,this.type===Rc?(X.map.depthTexture.compareFunction=J?qS:WS,X.map.depthTexture.minFilter=si,X.map.depthTexture.magFilter=si):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Hn,X.map.depthTexture.magFilter=Hn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==u.x||X.map.height!==u.y)&&X.map.setSize(u.x,u.y);const ut=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();q.isPointLight!==!0&&X.updateMatrices(q,w);const Et=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let qt=0;qt<ut;qt++){const re=X.getCamera(qt);if(q.isPointLight){const C=X.camera,j=X.matrix,_t=q.distance||C.far;_t!==C.far&&(C.far=_t,C.updateProjectionMatrix()),El.setFromMatrixPosition(q.matrixWorld),C.position.copy(El),jh.copy(C.position),jh.add(dC[qt]),C.up.copy(hC[qt]),C.lookAt(jh),C.updateMatrixWorld(),j.makeTranslation(-El.x,-El.y,-El.z),ES.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ES,C.coordinateSystem,C.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)o.setRenderTarget(X.map,qt),o.clear();else{qt===0&&(o.setRenderTarget(X.map),o.clear());const C=X.getViewport(qt);d.set(f.x*C.x,f.y*C.y,f.x*C.z,f.y*C.w),$.viewport(d)}s=X.getFrustum(qt),L(y,w,re,q,Et,this.type)}X.isPointLightShadow!==!0&&this.type===Tl&&D(X,w),X.needsUpdate=!1}M=this.type,x.needsUpdate=!1,o.setRenderTarget(tt,k,Y)};function D(P,y){const w=e.update(U);v.defines.VSM_SAMPLES!==P.blurSamples&&(v.defines.VSM_SAMPLES=P.blurSamples,E.defines.VSM_SAMPLES=P.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),P.mapPass===null?P.mapPass=new ha(u.x,u.y,{format:as,type:ma}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),v.uniforms.shadow_pass.value=P.map.depthTexture,v.uniforms.resolution.value.set(P.map.width,P.map.height),v.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(y,null,w,v,U,null),E.uniforms.shadow_pass.value=P.mapPass.texture,E.uniforms.resolution.value.set(P.map.width,P.map.height),E.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(y,null,w,E,U,null)}function z(P,y,w,tt){let k=null;const Y=w.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(Y!==void 0)k=Y;else if(k=w.isPointLight===!0?g:h,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const $=k.uuid,lt=y.uuid;let H=m[$];H===void 0&&(H={},m[$]=H);let nt=H[lt];nt===void 0&&(nt=k.clone(),H[lt]=nt,y.addEventListener("dispose",O)),k=nt}if(k.visible=y.visible,k.wireframe=y.wireframe,tt===Tl?k.side=y.shadowSide!==null?y.shadowSide:y.side:k.side=y.shadowSide!==null?y.shadowSide:_[y.side],k.alphaMap=y.alphaMap,k.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,k.map=y.map,k.clipShadows=y.clipShadows,k.clippingPlanes=y.clippingPlanes,k.clipIntersection=y.clipIntersection,k.displacementMap=y.displacementMap,k.displacementScale=y.displacementScale,k.displacementBias=y.displacementBias,k.wireframeLinewidth=y.wireframeLinewidth,k.linewidth=y.linewidth,w.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const $=o.properties.get(k);$.light=w}return k}function L(P,y,w,tt,k,Y){if(P.visible===!1)return;if(P.layers.test(k)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&Y===Tl)&&(!P.frustumCulled||P.intersectsFrustum(s))){P.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,P.matrixWorld);const H=e.update(P),nt=P.material;if(Array.isArray(nt)){const q=H.groups;for(let X=0,ft=q.length;X<ft;X++){const J=q[X],ut=nt[J.materialIndex];if(ut&&ut.visible){const Et=z(P,ut,tt,Y);P.onBeforeShadow(o,P,y,w,H,Et,J),o.renderBufferDirect(w,null,H,Et,P,J),P.onAfterShadow(o,P,y,w,H,Et,J)}}}else if(nt.visible){const q=z(P,nt,tt,Y);P.onBeforeShadow(o,P,y,w,H,q,null),o.renderBufferDirect(w,null,H,q,P,null),P.onAfterShadow(o,P,y,w,H,q,null)}}const lt=P.children;for(let H=0,nt=lt.length;H<nt;H++)L(lt[H],y,w,tt,k,Y)}function O(P){P.target.removeEventListener("dispose",O);for(const w in m){const tt=m[w],k=P.target.uuid;k in tt&&(tt[k].dispose(),delete tt[k])}}}function mC(o,e){function i(){let B=!1;const vt=new pn;let gt=null;const Ft=new pn(0,0,0,0);return{setMask:function(Ut){gt!==Ut&&!B&&(o.colorMask(Ut,Ut,Ut,Ut),gt=Ut)},setLocked:function(Ut){B=Ut},setClear:function(Ut,zt,ae,ue,Nt){Nt===!0&&(Ut*=ue,zt*=ue,ae*=ue),vt.set(Ut,zt,ae,ue),Ft.equals(vt)===!1&&(o.clearColor(Ut,zt,ae,ue),Ft.copy(vt))},reset:function(){B=!1,gt=null,Ft.set(-1,0,0,0)}}}function s(){let B=!1,vt=!1,gt=null,Ft=null,Ut=null;return{setReversed:function(zt){if(vt!==zt){const ae=e.get("EXT_clip_control");zt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),vt=zt;const ue=Ut;Ut=null,this.setClear(ue)}},getReversed:function(){return vt},setTest:function(zt){zt?At(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(zt){gt!==zt&&!B&&(o.depthMask(zt),gt=zt)},setFunc:function(zt){if(vt&&(zt=KE[zt]),Ft!==zt){switch(zt){case ep:o.depthFunc(o.NEVER);break;case np:o.depthFunc(o.ALWAYS);break;case ip:o.depthFunc(o.LESS);break;case Cl:o.depthFunc(o.LEQUAL);break;case ap:o.depthFunc(o.EQUAL);break;case rp:o.depthFunc(o.GEQUAL);break;case sp:o.depthFunc(o.GREATER);break;case op:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ft=zt}},setLocked:function(zt){B=zt},setClear:function(zt){Ut!==zt&&(Ut=zt,vt&&(zt=1-zt),o.clearDepth(zt))},reset:function(){B=!1,gt=null,Ft=null,Ut=null,vt=!1}}}function u(){let B=!1,vt=null,gt=null,Ft=null,Ut=null,zt=null,ae=null,ue=null,Nt=null;return{setTest:function($t){B||($t?At(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function($t){vt!==$t&&!B&&(o.stencilMask($t),vt=$t)},setFunc:function($t,xe,Zt){(gt!==$t||Ft!==xe||Ut!==Zt)&&(o.stencilFunc($t,xe,Zt),gt=$t,Ft=xe,Ut=Zt)},setOp:function($t,xe,Zt){(zt!==$t||ae!==xe||ue!==Zt)&&(o.stencilOp($t,xe,Zt),zt=$t,ae=xe,ue=Zt)},setLocked:function($t){B=$t},setClear:function($t){Nt!==$t&&(o.clearStencil($t),Nt=$t)},reset:function(){B=!1,vt=null,gt=null,Ft=null,Ut=null,zt=null,ae=null,ue=null,Nt=null}}}const f=new i,d=new s,h=new u;let g={};const m=new WeakMap;let S={},_={},v={},E=new WeakMap,R=[],U=null,x=!1,M=null,D=null,z=null,L=null,O=null,P=null,y=null,w=new We(0,0,0),tt=0,k=!1,Y=null,$=null,lt=null,H=null,nt=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ft=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=ft>=1):J.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=ft>=2);let ut=null,Et={};const qt=o.getParameter(o.SCISSOR_BOX),re=o.getParameter(o.VIEWPORT),C=new pn().fromArray(qt),j=new pn().fromArray(re);function _t(B,vt,gt,Ft){const Ut=new Uint8Array(4),zt=o.createTexture();o.bindTexture(B,zt),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ae=0;ae<gt;ae++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(vt,0,o.RGBA,1,1,Ft,0,o.RGBA,o.UNSIGNED_BYTE,Ut):o.texImage2D(vt+ae,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ut);return zt}const Rt={};Rt[o.TEXTURE_2D]=_t(o.TEXTURE_2D,o.TEXTURE_2D,1),Rt[o.TEXTURE_CUBE_MAP]=_t(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[o.TEXTURE_2D_ARRAY]=_t(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Rt[o.TEXTURE_3D]=_t(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),At(o.DEPTH_TEST),d.setFunc(Cl),Ce(!1),fe(Cv),At(o.CULL_FACE),qe(po);function At(B){S[B]!==!0&&(o.enable(B),S[B]=!0)}function Ht(B){S[B]!==!1&&(o.disable(B),S[B]=!1)}function wt(B,vt){return v[B]!==vt?(o.bindFramebuffer(B,vt),v[B]=vt,B===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=vt),B===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=vt),!0):!1}function mt(B,vt){let gt=R,Ft=!1;if(B){gt=E.get(vt),gt===void 0&&(gt=[],E.set(vt,gt));const Ut=B.textures;if(gt.length!==Ut.length||gt[0]!==o.COLOR_ATTACHMENT0){for(let zt=0,ae=Ut.length;zt<ae;zt++)gt[zt]=o.COLOR_ATTACHMENT0+zt;gt.length=Ut.length,Ft=!0}}else gt[0]!==o.BACK&&(gt[0]=o.BACK,Ft=!0);Ft&&o.drawBuffers(gt)}function Ct(B){return U!==B?(o.useProgram(B),U=B,!0):!1}const se={[ho]:o.FUNC_ADD,[_E]:o.FUNC_SUBTRACT,[vE]:o.FUNC_REVERSE_SUBTRACT};se[SE]=o.MIN,se[xE]=o.MAX;const de={[yE]:o.ZERO,[ME]:o.ONE,[EE]:o.SRC_COLOR,[RS]:o.SRC_ALPHA,[wE]:o.SRC_ALPHA_SATURATE,[RE]:o.DST_COLOR,[bE]:o.DST_ALPHA,[TE]:o.ONE_MINUS_SRC_COLOR,[CS]:o.ONE_MINUS_SRC_ALPHA,[CE]:o.ONE_MINUS_DST_COLOR,[AE]:o.ONE_MINUS_DST_ALPHA,[NE]:o.CONSTANT_COLOR,[DE]:o.ONE_MINUS_CONSTANT_COLOR,[UE]:o.CONSTANT_ALPHA,[LE]:o.ONE_MINUS_CONSTANT_ALPHA};function qe(B,vt,gt,Ft,Ut,zt,ae,ue,Nt,$t){if(B===po){x===!0&&(Ht(o.BLEND),x=!1);return}if(x===!1&&(At(o.BLEND),x=!0),B!==gE){if(B!==M||$t!==k){if((D!==ho||O!==ho)&&(o.blendEquation(o.FUNC_ADD),D=ho,O=ho),$t)switch(B){case Rl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case wv:o.blendFunc(o.ONE,o.ONE);break;case Nv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Dv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Be("WebGLState: Invalid blending: ",B);break}else switch(B){case Rl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case wv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Nv:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dv:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",B);break}z=null,L=null,P=null,y=null,w.set(0,0,0),tt=0,M=B,k=$t}return}Ut=Ut||vt,zt=zt||gt,ae=ae||Ft,(vt!==D||Ut!==O)&&(o.blendEquationSeparate(se[vt],se[Ut]),D=vt,O=Ut),(gt!==z||Ft!==L||zt!==P||ae!==y)&&(o.blendFuncSeparate(de[gt],de[Ft],de[zt],de[ae]),z=gt,L=Ft,P=zt,y=ae),(ue.equals(w)===!1||Nt!==tt)&&(o.blendColor(ue.r,ue.g,ue.b,Nt),w.copy(ue),tt=Nt),M=B,k=!1}function De(B,vt){B.side===Ia?Ht(o.CULL_FACE):At(o.CULL_FACE);let gt=B.side===oi;vt&&(gt=!gt),Ce(gt),B.blending===Rl&&B.transparent===!1?qe(po):qe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),d.setFunc(B.depthFunc),d.setTest(B.depthTest),d.setMask(B.depthWrite),f.setMask(B.colorWrite);const Ft=B.stencilWrite;h.setTest(Ft),Ft&&(h.setMask(B.stencilWriteMask),h.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),h.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),tn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?At(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(B){Y!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),Y=B)}function fe(B){B!==hE?(At(o.CULL_FACE),B!==$&&(B===Cv?o.cullFace(o.BACK):B===pE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),$=B}function rn(B){B!==lt&&(X&&o.lineWidth(B),lt=B)}function tn(B,vt,gt){B?(At(o.POLYGON_OFFSET_FILL),(H!==vt||nt!==gt)&&(H=vt,nt=gt,d.getReversed()&&(vt=-vt,gt=-gt),o.polygonOffset(vt,gt))):Ht(o.POLYGON_OFFSET_FILL)}function xt(B){B?At(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function bt(B){B===void 0&&(B=o.TEXTURE0+q-1),ut!==B&&(o.activeTexture(B),ut=B)}function jt(B,vt,gt){gt===void 0&&(ut===null?gt=o.TEXTURE0+q-1:gt=ut);let Ft=Et[gt];Ft===void 0&&(Ft={type:void 0,texture:void 0},Et[gt]=Ft),(Ft.type!==B||Ft.texture!==vt)&&(ut!==gt&&(o.activeTexture(gt),ut=gt),o.bindTexture(B,vt||Rt[B]),Ft.type=B,Ft.texture=vt)}function F(){const B=Et[ut];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Yt(){try{o.compressedTexImage2D(...arguments)}catch(B){Be("WebGLState:",B)}}function Gt(){try{o.compressedTexImage3D(...arguments)}catch(B){Be("WebGLState:",B)}}function le(){try{o.texSubImage2D(...arguments)}catch(B){Be("WebGLState:",B)}}function ht(){try{o.texSubImage3D(...arguments)}catch(B){Be("WebGLState:",B)}}function me(){try{o.compressedTexSubImage2D(...arguments)}catch(B){Be("WebGLState:",B)}}function Kt(){try{o.compressedTexSubImage3D(...arguments)}catch(B){Be("WebGLState:",B)}}function Vt(){try{o.texStorage2D(...arguments)}catch(B){Be("WebGLState:",B)}}function N(){try{o.texStorage3D(...arguments)}catch(B){Be("WebGLState:",B)}}function T(){try{o.texImage2D(...arguments)}catch(B){Be("WebGLState:",B)}}function it(){try{o.texImage3D(...arguments)}catch(B){Be("WebGLState:",B)}}function Dt(B){return _[B]!==void 0?_[B]:o.getParameter(B)}function Tt(B,vt){_[B]!==vt&&(o.pixelStorei(B,vt),_[B]=vt)}function Pt(B){C.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),C.copy(B))}function Bt(B){j.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),j.copy(B))}function pt(B,vt){let gt=m.get(vt);gt===void 0&&(gt=new WeakMap,m.set(vt,gt));let Ft=gt.get(B);Ft===void 0&&(Ft=o.getUniformBlockIndex(vt,B.name),o.uniformBlockBinding(vt,Ft,Ft),gt.set(B,Ft))}function St(B,vt,gt){const Ut=m.get(vt).get(B);g[Ut]!==gt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ut,gt),g[Ut]=gt)}function It(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},_={},ut=null,Et={},v={},g={},E=new WeakMap,R=[],U=null,x=!1,M=null,D=null,z=null,L=null,O=null,P=null,y=null,w=new We(0,0,0),tt=0,k=!1,Y=null,$=null,lt=null,H=null,nt=null,C.set(0,0,o.canvas.width,o.canvas.height),j.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:At,disable:Ht,bindFramebuffer:wt,drawBuffers:mt,useProgram:Ct,setBlending:qe,setMaterial:De,setFlipSided:Ce,setCullFace:fe,setLineWidth:rn,setPolygonOffset:tn,setScissorTest:xt,activeTexture:bt,bindTexture:jt,unbindTexture:F,compressedTexImage2D:Yt,compressedTexImage3D:Gt,texImage2D:T,texImage3D:it,pixelStorei:Tt,getParameter:Dt,updateUBOMapping:pt,uniformBlockBinding:St,texStorage2D:Vt,texStorage3D:N,texSubImage2D:le,texSubImage3D:ht,compressedTexSubImage2D:me,compressedTexSubImage3D:Kt,scissor:Pt,viewport:Bt,reset:It}}function gC(o,e,i,s,u,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new He,S=new WeakMap,_=new Set;let v;const E=new WeakMap,R=new Set,U=new FinalizationRegistry(N=>R.delete(N));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,T){return x?new OffscreenCanvas(N,T):Bc("canvas")}function D(N,T,it){let Dt=1;const Tt=Vt(N);if((Tt.width>it||Tt.height>it)&&(Dt=it/Math.max(Tt.width,Tt.height)),Dt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Pt=Math.floor(Dt*Tt.width),Bt=Math.floor(Dt*Tt.height);v===void 0&&(v=M(Pt,Bt));const pt=T?M(Pt,Bt):v;return pt.width=Pt,pt.height=Bt,pt.getContext("2d").drawImage(N,0,0,Pt,Bt),ve("WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+Pt+"x"+Bt+")."),pt}else return"data"in N&&ve("WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),N;return N}function z(N){return N.generateMipmaps}function L(N){o.generateMipmap(N)}function O(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(N,T,it,Dt,Tt,Pt=!1){if(N!==null){if(o[N]!==void 0)return o[N];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Bt;Dt&&(Bt=e.get("EXT_texture_norm16"),Bt||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=T;if(T===o.RED&&(it===o.FLOAT&&(pt=o.R32F),it===o.HALF_FLOAT&&(pt=o.R16F),it===o.UNSIGNED_BYTE&&(pt=o.R8),it===o.UNSIGNED_SHORT&&Bt&&(pt=Bt.R16_EXT),it===o.SHORT&&Bt&&(pt=Bt.R16_SNORM_EXT)),T===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.R8UI),it===o.UNSIGNED_SHORT&&(pt=o.R16UI),it===o.UNSIGNED_INT&&(pt=o.R32UI),it===o.BYTE&&(pt=o.R8I),it===o.SHORT&&(pt=o.R16I),it===o.INT&&(pt=o.R32I)),T===o.RG&&(it===o.FLOAT&&(pt=o.RG32F),it===o.HALF_FLOAT&&(pt=o.RG16F),it===o.UNSIGNED_BYTE&&(pt=o.RG8),it===o.UNSIGNED_SHORT&&Bt&&(pt=Bt.RG16_EXT),it===o.SHORT&&Bt&&(pt=Bt.RG16_SNORM_EXT)),T===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RG8UI),it===o.UNSIGNED_SHORT&&(pt=o.RG16UI),it===o.UNSIGNED_INT&&(pt=o.RG32UI),it===o.BYTE&&(pt=o.RG8I),it===o.SHORT&&(pt=o.RG16I),it===o.INT&&(pt=o.RG32I)),T===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),it===o.UNSIGNED_INT&&(pt=o.RGB32UI),it===o.BYTE&&(pt=o.RGB8I),it===o.SHORT&&(pt=o.RGB16I),it===o.INT&&(pt=o.RGB32I)),T===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),it===o.UNSIGNED_INT&&(pt=o.RGBA32UI),it===o.BYTE&&(pt=o.RGBA8I),it===o.SHORT&&(pt=o.RGBA16I),it===o.INT&&(pt=o.RGBA32I)),T===o.RGB&&(it===o.UNSIGNED_SHORT&&Bt&&(pt=Bt.RGB16_EXT),it===o.SHORT&&Bt&&(pt=Bt.RGB16_SNORM_EXT),it===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),it===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),T===o.RGBA){const St=Pt?Fc:Pe.getTransfer(Tt);it===o.FLOAT&&(pt=o.RGBA32F),it===o.HALF_FLOAT&&(pt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(pt=St===je?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT&&Bt&&(pt=Bt.RGBA16_EXT),it===o.SHORT&&Bt&&(pt=Bt.RGBA16_SNORM_EXT),it===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function y(N,T){let it;return N?T===null||T===pa||T===_o?it=o.DEPTH24_STENCIL8:T===fa?it=o.DEPTH32F_STENCIL8:T===Nl&&(it=o.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===pa||T===_o?it=o.DEPTH_COMPONENT24:T===fa?it=o.DEPTH_COMPONENT32F:T===Nl&&(it=o.DEPTH_COMPONENT16),it}function w(N,T){return z(N)===!0||N.isFramebufferTexture&&N.minFilter!==Hn&&N.minFilter!==si?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function tt(N){const T=new WeakRef(N);s.get(N).__ref=T,R.add(T),U.register(N,T,T)}function k(N){const T=s.get(N).__ref;T!==void 0&&(R.delete(T),U.unregister(T))}function Y(N){lt(N.target)}function $(N){H(N.target)}function lt(N){N.removeEventListener("dispose",Y),k(N),q(N),N.isVideoTexture&&S.delete(N),N.isHTMLTexture&&_.delete(N)}function H(N){N.removeEventListener("dispose",$),k(N),ft(N)}function nt(){for(const N of R){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):lt(T))}R.clear(),_.clear()}function q(N){const T=s.get(N);if(T.__webglInit===void 0)return;const it=N.source,Dt=E.get(it);if(Dt){const Tt=Dt[T.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&X(N),Object.keys(Dt).length===0&&E.delete(it)}s.remove(N)}function X(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const it=N.source,Dt=E.get(it);delete Dt[T.__cacheKey],d.memory.textures--}function ft(N){const T=s.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const it=N.depthTexture;if(it&&it.renderTarget===N&&lt(it),N.isWebGLCubeRenderTarget)for(let Tt=0;Tt<6;Tt++){if(Array.isArray(T.__webglFramebuffer[Tt]))for(let Pt=0;Pt<T.__webglFramebuffer[Tt].length;Pt++)o.deleteFramebuffer(T.__webglFramebuffer[Tt][Pt]);else o.deleteFramebuffer(T.__webglFramebuffer[Tt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[Tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let Tt=0;Tt<T.__webglFramebuffer.length;Tt++)o.deleteFramebuffer(T.__webglFramebuffer[Tt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Tt=0;Tt<T.__webglColorRenderbuffer.length;Tt++)T.__webglColorRenderbuffer[Tt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[Tt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Dt=N.textures;for(let Tt=0,Pt=Dt.length;Tt<Pt;Tt++){const Bt=s.get(Dt[Tt]);Bt.__webglTexture&&(o.deleteTexture(Bt.__webglTexture),d.memory.textures--),s.remove(Dt[Tt])}s.remove(N)}let J=0;function ut(){J=0}function Et(){return J}function qt(N){J=N}function re(){const N=J;return N>=u.maxTextures&&ve("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+u.maxTextures),J+=1,N}function C(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function j(N,T){const it=s.get(N);if(N.isVideoTexture&&me(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&it.__version!==N.version){const Dt=N.image;if(Dt===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Dt.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{De(it,N,T);return}}else N.isExternalTexture&&(it.__webglTexture=N.sourceTexture?N.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+T)}function _t(N,T){const it=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){De(it,N,T);return}else N.isExternalTexture&&(it.__webglTexture=N.sourceTexture?N.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+T)}function Rt(N,T){const it=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){De(it,N,T);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+T)}function At(N,T){const it=s.get(N);if(N.version>0&&it.__version!==N.version){Ce(it,N,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+T)}const Ht={[lp]:o.REPEAT,[Fa]:o.CLAMP_TO_EDGE,[up]:o.MIRRORED_REPEAT},wt={[Hn]:o.NEAREST,[IE]:o.NEAREST_MIPMAP_NEAREST,[nc]:o.NEAREST_MIPMAP_LINEAR,[si]:o.LINEAR,[Ah]:o.LINEAR_MIPMAP_NEAREST,[br]:o.LINEAR_MIPMAP_LINEAR},mt={[HE]:o.NEVER,[YS]:o.ALWAYS,[GE]:o.LESS,[WS]:o.LEQUAL,[VE]:o.EQUAL,[qS]:o.GEQUAL,[kE]:o.GREATER,[XE]:o.NOTEQUAL};function Ct(N,T){if(T.type===fa&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===si||T.magFilter===Ah||T.magFilter===nc||T.magFilter===br||T.minFilter===si||T.minFilter===Ah||T.minFilter===nc||T.minFilter===br)&&ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,Ht[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,Ht[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,Ht[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,wt[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,wt[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,mt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Hn||T.minFilter!==nc&&T.minFilter!==br||T.type===fa&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function se(N,T){let it=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",Y),tt(T));const Dt=T.source;let Tt=E.get(Dt);Tt===void 0&&(Tt={},E.set(Dt,Tt));const Pt=C(T);if(Pt!==N.__cacheKey){Tt[Pt]===void 0&&(Tt[Pt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,it=!0),Tt[Pt].usedTimes++;const Bt=Tt[N.__cacheKey];Bt!==void 0&&(Tt[N.__cacheKey].usedTimes--,Bt.usedTimes===0&&X(T)),N.__cacheKey=Pt,N.__webglTexture=Tt[Pt].texture}return it}function de(N,T,it){return Math.floor(Math.floor(N/it)/T)}function qe(N,T,it,Dt){const Pt=N.updateRanges;if(Pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,it,Dt,T.data);else{Pt.sort((B,vt)=>B.start-vt.start);let Bt=0;for(let B=1;B<Pt.length;B++){const vt=Pt[Bt],gt=Pt[B],Ft=vt.start+vt.count,Ut=de(gt.start,T.width,4),zt=de(vt.start,T.width,4);gt.start<=Ft+1&&Ut===zt&&de(gt.start+gt.count-1,T.width,4)===Ut?vt.count=Math.max(vt.count,gt.start+gt.count-vt.start):(++Bt,Pt[Bt]=gt)}Pt.length=Bt+1;const pt=i.getParameter(o.UNPACK_ROW_LENGTH),St=i.getParameter(o.UNPACK_SKIP_PIXELS),It=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let B=0,vt=Pt.length;B<vt;B++){const gt=Pt[B],Ft=Math.floor(gt.start/4),Ut=Math.ceil(gt.count/4),zt=Ft%T.width,ae=Math.floor(Ft/T.width),ue=Ut,Nt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(o.UNPACK_SKIP_ROWS,ae),i.texSubImage2D(o.TEXTURE_2D,0,zt,ae,ue,Nt,it,Dt,T.data)}N.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,pt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,St),i.pixelStorei(o.UNPACK_SKIP_ROWS,It)}}function De(N,T,it){let Dt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Dt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Dt=o.TEXTURE_3D);const Tt=se(N,T),Pt=T.source;i.bindTexture(Dt,N.__webglTexture,o.TEXTURE0+it);const Bt=s.get(Pt);if(Pt.version!==Bt.__version||Tt===!0){if(i.activeTexture(o.TEXTURE0+it),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Nt=Pe.getPrimaries(Pe.workingColorSpace),$t=T.colorSpace===Tr?null:Pe.getPrimaries(T.colorSpace),xe=T.colorSpace===Tr||Nt===$t?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let St=D(T.image,!1,u.maxTextureSize);St=Kt(T,St);const It=f.convert(T.format,T.colorSpace),B=f.convert(T.type);let vt=P(T.internalFormat,It,B,T.normalized,T.colorSpace,T.isVideoTexture);Ct(Dt,T);let gt;const Ft=T.mipmaps,Ut=T.isVideoTexture!==!0,zt=Bt.__version===void 0||Tt===!0,ae=Pt.dataReady,ue=w(T,St);if(T.isDepthTexture)vt=y(T.format===Ar,T.type),zt&&(Ut?i.texStorage2D(o.TEXTURE_2D,1,vt,St.width,St.height):i.texImage2D(o.TEXTURE_2D,0,vt,St.width,St.height,0,It,B,null));else if(T.isDataTexture)if(Ft.length>0){Ut&&zt&&i.texStorage2D(o.TEXTURE_2D,ue,vt,Ft[0].width,Ft[0].height);for(let Nt=0,$t=Ft.length;Nt<$t;Nt++)gt=Ft[Nt],Ut?ae&&i.texSubImage2D(o.TEXTURE_2D,Nt,0,0,gt.width,gt.height,It,B,gt.data):i.texImage2D(o.TEXTURE_2D,Nt,vt,gt.width,gt.height,0,It,B,gt.data);T.generateMipmaps=!1}else Ut?(zt&&i.texStorage2D(o.TEXTURE_2D,ue,vt,St.width,St.height),ae&&qe(T,St,It,B)):i.texImage2D(o.TEXTURE_2D,0,vt,St.width,St.height,0,It,B,St.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ut&&zt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ue,vt,Ft[0].width,Ft[0].height,St.depth);for(let Nt=0,$t=Ft.length;Nt<$t;Nt++)if(gt=Ft[Nt],T.format!==da)if(It!==null)if(Ut){if(ae)if(T.layerUpdates.size>0){const xe=nS(gt.width,gt.height,T.format,T.type);for(const Zt of T.layerUpdates){const Ge=gt.data.subarray(Zt*xe/gt.data.BYTES_PER_ELEMENT,(Zt+1)*xe/gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Nt,0,0,Zt,gt.width,gt.height,1,It,Ge)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Nt,0,0,0,gt.width,gt.height,St.depth,It,gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Nt,vt,gt.width,gt.height,St.depth,0,gt.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?ae&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Nt,0,0,0,gt.width,gt.height,St.depth,It,B,gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Nt,vt,gt.width,gt.height,St.depth,0,It,B,gt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ut&&zt&&i.texStorage2D(o.TEXTURE_2D,ue,vt,Ft[0].width,Ft[0].height);for(let Nt=0,$t=Ft.length;Nt<$t;Nt++)gt=Ft[Nt],T.format!==da?It!==null?Ut?ae&&i.compressedTexSubImage2D(o.TEXTURE_2D,Nt,0,0,gt.width,gt.height,It,gt.data):i.compressedTexImage2D(o.TEXTURE_2D,Nt,vt,gt.width,gt.height,0,gt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?ae&&i.texSubImage2D(o.TEXTURE_2D,Nt,0,0,gt.width,gt.height,It,B,gt.data):i.texImage2D(o.TEXTURE_2D,Nt,vt,gt.width,gt.height,0,It,B,gt.data)}else if(T.isDataArrayTexture)if(Ut){if(zt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ue,vt,St.width,St.height,St.depth),ae)if(T.layerUpdates.size>0){const Nt=nS(St.width,St.height,T.format,T.type);for(const $t of T.layerUpdates){const xe=St.data.subarray($t*Nt/St.data.BYTES_PER_ELEMENT,($t+1)*Nt/St.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,$t,St.width,St.height,1,It,B,xe)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,It,B,St.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,vt,St.width,St.height,St.depth,0,It,B,St.data);else if(T.isData3DTexture)Ut?(zt&&i.texStorage3D(o.TEXTURE_3D,ue,vt,St.width,St.height,St.depth),ae&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,It,B,St.data)):i.texImage3D(o.TEXTURE_3D,0,vt,St.width,St.height,St.depth,0,It,B,St.data);else if(T.isFramebufferTexture){if(zt)if(Ut)i.texStorage2D(o.TEXTURE_2D,ue,vt,St.width,St.height);else{let Nt=St.width,$t=St.height;for(let xe=0;xe<ue;xe++)i.texImage2D(o.TEXTURE_2D,xe,vt,Nt,$t,0,It,B,null),Nt>>=1,$t>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const Nt=o.canvas;if(Nt.hasAttribute("layoutsubtree")||Nt.setAttribute("layoutsubtree","true"),St.parentNode!==Nt){Nt.appendChild(St),_.add(T),Nt.onpaint=$t=>{const xe=$t.changedElements;for(const Zt of _)xe.includes(Zt.image)&&(Zt.needsUpdate=!0)},Nt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,St);else{const xe=o.RGBA,Zt=o.RGBA,Ge=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,xe,Zt,Ge,St)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Ut&&zt){const Nt=Vt(Ft[0]);i.texStorage2D(o.TEXTURE_2D,ue,vt,Nt.width,Nt.height)}for(let Nt=0,$t=Ft.length;Nt<$t;Nt++)gt=Ft[Nt],Ut?ae&&i.texSubImage2D(o.TEXTURE_2D,Nt,0,0,It,B,gt):i.texImage2D(o.TEXTURE_2D,Nt,vt,It,B,gt);T.generateMipmaps=!1}else if(Ut){if(zt){const Nt=Vt(St);i.texStorage2D(o.TEXTURE_2D,ue,vt,Nt.width,Nt.height)}ae&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,It,B,St)}else i.texImage2D(o.TEXTURE_2D,0,vt,It,B,St);z(T)&&T.mipmapsAutoUpdate===!0&&L(Dt),Bt.__version=Pt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ce(N,T,it){if(T.image.length!==6)return;const Dt=se(N,T),Tt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+it);const Pt=s.get(Tt);if(Tt.version!==Pt.__version||Dt===!0){i.activeTexture(o.TEXTURE0+it);const Bt=Pe.getPrimaries(Pe.workingColorSpace),pt=T.colorSpace===Tr?null:Pe.getPrimaries(T.colorSpace),St=T.colorSpace===Tr||Bt===pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const It=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let Zt=0;Zt<6;Zt++)!It&&!B?vt[Zt]=D(T.image[Zt],!0,u.maxCubemapSize):vt[Zt]=B?T.image[Zt].image:T.image[Zt],vt[Zt]=Kt(T,vt[Zt]);const gt=vt[0],Ft=f.convert(T.format,T.colorSpace),Ut=f.convert(T.type);let zt=P(T.internalFormat,Ft,Ut,T.normalized,T.colorSpace);const ae=T.isVideoTexture!==!0,ue=Pt.__version===void 0||Dt===!0,Nt=Tt.dataReady;let $t=w(T,gt);Ct(o.TEXTURE_CUBE_MAP,T);let xe;if(T.isDepthTexture){if(zt=y(T.format===Ar,T.type),ue)if(ae)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,zt,gt.width,gt.height);else for(let Zt=0;Zt<6;Zt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,zt,gt.width,gt.height,0,Ft,Ut,null)}else if(It){ae&&ue&&i.texStorage2D(o.TEXTURE_CUBE_MAP,$t,zt,gt.width,gt.height);for(let Zt=0;Zt<6;Zt++){xe=vt[Zt].mipmaps;for(let Ge=0;Ge<xe.length;Ge++){const on=xe[Ge];T.format!==da?Ft!==null?ae?Nt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge,0,0,on.width,on.height,Ft,on.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge,zt,on.width,on.height,0,on.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge,0,0,on.width,on.height,Ft,Ut,on.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge,zt,on.width,on.height,0,Ft,Ut,on.data)}}}else{if(xe=T.mipmaps,ae&&ue){xe.length>0&&$t++;const Zt=Vt(vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,$t,zt,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(B){ae?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,vt[Zt].width,vt[Zt].height,Ft,Ut,vt[Zt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,zt,vt[Zt].width,vt[Zt].height,0,Ft,Ut,vt[Zt].data);for(let Ge=0;Ge<xe.length;Ge++){const ui=xe[Ge].image[Zt].image;ae?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge+1,0,0,ui.width,ui.height,Ft,Ut,ui.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge+1,zt,ui.width,ui.height,0,Ft,Ut,ui.data)}}else{ae?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Ft,Ut,vt[Zt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,zt,Ft,Ut,vt[Zt]);for(let Ge=0;Ge<xe.length;Ge++){const on=xe[Ge];ae?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge+1,0,0,Ft,Ut,on.image[Zt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ge+1,zt,Ft,Ut,on.image[Zt])}}}z(T)&&T.mipmapsAutoUpdate===!0&&L(o.TEXTURE_CUBE_MAP),Pt.__version=Tt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function fe(N,T,it,Dt,Tt,Pt){const Bt=f.convert(it.format,it.colorSpace),pt=f.convert(it.type),St=P(it.internalFormat,Bt,pt,it.normalized,it.colorSpace),It=s.get(T),B=s.get(it);if(B.__renderTarget=T,!It.__hasExternalTextures){const vt=Math.max(1,T.width>>Pt),gt=Math.max(1,T.height>>Pt);Tt===o.TEXTURE_3D||Tt===o.TEXTURE_2D_ARRAY?i.texImage3D(Tt,Pt,St,vt,gt,T.depth,0,Bt,pt,null):i.texImage2D(Tt,Pt,St,vt,gt,0,Bt,pt,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),ht(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Dt,Tt,B.__webglTexture,0,le(T)):(Tt===o.TEXTURE_2D||Tt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Dt,Tt,B.__webglTexture,Pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function rn(N,T,it){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const Dt=T.depthTexture,Tt=Dt&&Dt.isDepthTexture?Dt.type:null,Pt=y(T.stencilBuffer,Tt),Bt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;ht(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,le(T),Pt,T.width,T.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,le(T),Pt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Bt,o.RENDERBUFFER,N)}else{const Dt=T.textures;for(let Tt=0;Tt<Dt.length;Tt++){const Pt=Dt[Tt],Bt=f.convert(Pt.format,Pt.colorSpace),pt=f.convert(Pt.type),St=P(Pt.internalFormat,Bt,pt,Pt.normalized,Pt.colorSpace);ht(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,le(T),St,T.width,T.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,le(T),St,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,St,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function tn(N,T,it){const Dt=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Tt=s.get(T.depthTexture);Tt.__renderTarget=T;const Pt=Dt?T.depthTexture.image[0]:T.depthTexture.image;(!Tt.__webglTexture||Pt.width!==T.width||Pt.height!==T.height)&&(Pt.width=T.width,Pt.height=T.height,T.depthTexture.needsUpdate=!0),Dt?At(T.depthTexture,0):j(T.depthTexture,0);const Bt=Tt.__webglTexture,pt=le(T),St=Dt?o.TEXTURE_CUBE_MAP_POSITIVE_X+it:o.TEXTURE_2D,It=T.depthTexture.format===Ar?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===Rr)ht(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,It,St,Bt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,It,St,Bt,0);else if(T.depthTexture.format===Ar)ht(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,It,St,Bt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,It,St,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(N){const T=s.get(N),it=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const Dt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Dt){const Tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Dt.removeEventListener("dispose",Tt)};Dt.addEventListener("dispose",Tt),T.__depthDisposeCallback=Tt}T.__boundDepthTexture=Dt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(it)for(let Dt=0;Dt<6;Dt++)tn(T.__webglFramebuffer[Dt],N,Dt);else N.texture.mipmaps.length>0?tn(T.__webglFramebuffer[0],N,0):tn(T.__webglFramebuffer,N,0);else if(it){T.__webglDepthbuffer=[];for(let Dt=0;Dt<6;Dt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[Dt]),T.__webglDepthbuffer[Dt]===void 0)T.__webglDepthbuffer[Dt]=o.createRenderbuffer(),rn(T.__webglDepthbuffer[Dt],N,!1);else{const Tt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer[Dt];o.bindRenderbuffer(o.RENDERBUFFER,Pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,Pt)}}else if(N.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),rn(T.__webglDepthbuffer,N,!1);else{const Tt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,Pt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function bt(N,T,it){const Dt=s.get(N);T!==void 0&&fe(Dt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&xt(N)}function jt(N){const T=N.texture,it=s.get(N),Dt=s.get(T);N.addEventListener("dispose",$),tt(N);const Tt=N.textures,Pt=N.isWebGLCubeRenderTarget===!0,Bt=Tt.length>1;if(Bt||(Dt.__webglTexture===void 0&&(Dt.__webglTexture=o.createTexture()),Dt.__version=T.version,d.memory.textures++),Pt){it.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(T.mipmaps.length>0){it.__webglFramebuffer[pt]=[];for(let St=0;St<T.mipmaps.length;St++)it.__webglFramebuffer[pt][St]=o.createFramebuffer()}else it.__webglFramebuffer[pt]=o.createFramebuffer()}else{if(T.mipmaps.length>0){it.__webglFramebuffer=[];for(let pt=0;pt<T.mipmaps.length;pt++)it.__webglFramebuffer[pt]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Bt)for(let pt=0,St=Tt.length;pt<St;pt++){const It=s.get(Tt[pt]);It.__webglTexture===void 0&&(It.__webglTexture=o.createTexture(),d.memory.textures++)}if(N.samples>0&&ht(N)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let pt=0;pt<Tt.length;pt++){const St=Tt[pt];it.__webglColorRenderbuffer[pt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[pt]);const It=f.convert(St.format,St.colorSpace),B=f.convert(St.type),vt=P(St.internalFormat,It,B,St.normalized,St.colorSpace,N.isXRRenderTarget===!0),gt=le(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,gt,vt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+pt,o.RENDERBUFFER,it.__webglColorRenderbuffer[pt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),rn(it.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Pt){i.bindTexture(o.TEXTURE_CUBE_MAP,Dt.__webglTexture),Ct(o.TEXTURE_CUBE_MAP,T);for(let pt=0;pt<6;pt++)if(T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)fe(it.__webglFramebuffer[pt][St],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pt,St);else fe(it.__webglFramebuffer[pt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);z(T)?L(o.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Bt){for(let pt=0,St=Tt.length;pt<St;pt++){const It=Tt[pt],B=s.get(It);let vt=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(vt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(vt,B.__webglTexture),Ct(vt,It),fe(it.__webglFramebuffer,N,It,o.COLOR_ATTACHMENT0+pt,vt,0),z(It)&&L(vt)}i.unbindTexture()}else{let pt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(pt,Dt.__webglTexture),Ct(pt,T),T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)fe(it.__webglFramebuffer[St],N,T,o.COLOR_ATTACHMENT0,pt,St);else fe(it.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,pt,0);z(T)?L(pt):T.mipmaps.length>0&&o.texParameteri(pt,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}N.depthBuffer&&xt(N)}function F(N){const T=N.textures;for(let it=0,Dt=T.length;it<Dt;it++){const Tt=T[it];if(z(Tt)&&Tt.mipmapsAutoUpdate===!0){const Pt=O(N),Bt=s.get(Tt).__webglTexture;i.bindTexture(Pt,Bt),L(Pt),i.unbindTexture()}}}const Yt=[];function Gt(N){if(N.samples>0){if(ht(N)===!1){const T=N.textures,it=N.width,Dt=N.height;let Tt=o.COLOR_BUFFER_BIT;const Pt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=s.get(N),pt=T.length>1;if(pt)for(let It=0;It<T.length;It++)i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let It=0;It<T.length;It++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Tt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Tt|=o.STENCIL_BUFFER_BIT)),pt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[It]);const B=s.get(T[It]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,B,0)}o.blitFramebuffer(0,0,it,Dt,0,0,it,Dt,Tt,o.NEAREST),g===!0&&(Yt.length=0,Yt.push(o.COLOR_ATTACHMENT0+It),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Yt.push(Pt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Yt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),pt)for(let It=0;It<T.length;It++){i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[It]);const B=s.get(T[It]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,B,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&g){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function le(N){return Math.min(u.maxSamples,N.samples)}function ht(N){const T=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function me(N){const T=d.render.frame;S.get(N)!==T&&(S.set(N,T),N.update())}function Kt(N,T){const it=N.colorSpace,Dt=N.format,Tt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||it!==Ic&&it!==Tr&&(Pe.getTransfer(it)===je?(Dt!==da||Tt!==Li)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",it)),T}function Vt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=re,this.resetTextureUnits=ut,this.getTextureUnits=Et,this.setTextureUnits=qt,this.setTexture2D=j,this.setTexture2DArray=_t,this.setTexture3D=Rt,this.setTextureCube=At,this.rebindTextures=bt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ht,this.dispose=nt}function _C(o,e){function i(s,u=Tr){let f;const d=Pe.getTransfer(u);if(s===Li)return o.UNSIGNED_BYTE;if(s===Qp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===jp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===HS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===GS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===zS)return o.BYTE;if(s===BS)return o.SHORT;if(s===Nl)return o.UNSIGNED_SHORT;if(s===Kp)return o.INT;if(s===pa)return o.UNSIGNED_INT;if(s===fa)return o.FLOAT;if(s===ma)return o.HALF_FLOAT;if(s===VS)return o.ALPHA;if(s===kS)return o.RGB;if(s===da)return o.RGBA;if(s===Rr)return o.DEPTH_COMPONENT;if(s===Ar)return o.DEPTH_STENCIL;if(s===XS)return o.RED;if(s===Jp)return o.RED_INTEGER;if(s===as)return o.RG;if(s===$p)return o.RG_INTEGER;if(s===tm)return o.RGBA_INTEGER;if(s===Cc||s===wc||s===Nc||s===Dc)if(d===je)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Cc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===wc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Dc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Cc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===wc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Dc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===cp||s===fp||s===dp||s===hp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===cp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===dp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===hp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===pp||s===mp||s===gp||s===_p||s===vp||s===Oc||s===Sp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===pp||s===mp)return d===je?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===gp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===_p)return f.COMPRESSED_R11_EAC;if(s===vp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===Oc)return f.COMPRESSED_RG11_EAC;if(s===Sp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===xp||s===yp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Np||s===Dp||s===Up||s===Lp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===xp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===yp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Mp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ep)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Tp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===bp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ap)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Rp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Cp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===wp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Np)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Dp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Up)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Lp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Op||s===Pp||s===Ip)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Op)return d===je?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Pp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ip)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Fp||s===zp||s===Pc||s===Bp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Fp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===zp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Pc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Bp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===_o?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const vC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SC=`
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

}`;class xC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new ix(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ss({vertexShader:vC,fragmentShader:SC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Cr(new Ol(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yC extends os{constructor(e,i){super();const s=this;let u=null,f=1,d=null,h="local-floor",g=1,m=null,S=null,_=null,v=null,E=null,R=null;const U=typeof XRWebGLBinding<"u",x=new xC,M={},D=i.getContextAttributes();let z=null,L=null;const O=[],P=[],y=new He;let w=null,tt=null;const k=new Wi;k.viewport=new pn;const Y=new Wi;Y.viewport=new pn;const $=[k,Y],lt=new UT;let H=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let j=O[C];return j===void 0&&(j=new Ph,O[C]=j),j.getTargetRaySpace()},this.getControllerGrip=function(C){let j=O[C];return j===void 0&&(j=new Ph,O[C]=j),j.getGripSpace()},this.getHand=function(C){let j=O[C];return j===void 0&&(j=new Ph,O[C]=j),j.getHandSpace()};function q(C){const j=P.indexOf(C.inputSource);if(j===-1)return;const _t=O[j];_t!==void 0&&(_t.update(C.inputSource,C.frame,m||d),_t.dispatchEvent({type:C.type,data:C.inputSource}))}function X(){u.removeEventListener("select",q),u.removeEventListener("selectstart",q),u.removeEventListener("selectend",q),u.removeEventListener("squeeze",q),u.removeEventListener("squeezestart",q),u.removeEventListener("squeezeend",q),u.removeEventListener("end",X),u.removeEventListener("inputsourceschange",ft);for(let C=0;C<O.length;C++){const j=P[C];j!==null&&(P[C]=null,O[C].disconnect(j))}H=null,nt=null,x.reset();for(const C in M)delete M[C];if(e.setRenderTarget(z),E=null,v=null,_=null,u=null,L=null,re.stop(),s.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),tt!==null){const C=tt.camera;C.fov=tt.fov,C.zoom=tt.zoom,C.updateProjectionMatrix(),tt=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){f=C,s.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){h=C,s.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(C){m=C},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return _===null&&U&&(_=new XRWebGLBinding(u,i)),_},this.getFrame=function(){return R},this.getSession=function(){return u},this.setSession=async function(C){if(u=C,u!==null){if(z=e.getRenderTarget(),u.addEventListener("select",q),u.addEventListener("selectstart",q),u.addEventListener("selectend",q),u.addEventListener("squeeze",q),u.addEventListener("squeezestart",q),u.addEventListener("squeezeend",q),u.addEventListener("end",X),u.addEventListener("inputsourceschange",ft),D.xrCompatible!==!0&&await i.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Rt=null,At=null;D.depth&&(At=D.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,_t=D.stencil?Ar:Rr,Rt=D.stencil?_o:pa);const Ht={colorFormat:i.RGBA8,depthFormat:At,scaleFactor:f};_=this.getBinding(),v=_.createProjectionLayer(Ht),u.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new ha(v.textureWidth,v.textureHeight,{format:da,type:Li,depthTexture:new vo(v.textureWidth,v.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const _t={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(u,i,_t),u.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new ha(E.framebufferWidth,E.framebufferHeight,{format:da,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(g),m=null,d=await u.requestReferenceSpace(h),re.setContext(u),re.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ft(C){for(let j=0;j<C.removed.length;j++){const _t=C.removed[j],Rt=P.indexOf(_t);Rt>=0&&(P[Rt]=null,O[Rt].disconnect(_t))}for(let j=0;j<C.added.length;j++){const _t=C.added[j];let Rt=P.indexOf(_t);if(Rt===-1){for(let Ht=0;Ht<O.length;Ht++)if(Ht>=P.length){P.push(_t),Rt=Ht;break}else if(P[Ht]===null){P[Ht]=_t,Rt=Ht;break}if(Rt===-1)break}const At=O[Rt];At&&At.connect(_t)}}function J(C,j){j===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(j.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(u===null)return;let j=C.near,_t=C.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(_t=x.depthFar)),lt.near=Y.near=k.near=j,lt.far=Y.far=k.far=_t,(H!==lt.near||nt!==lt.far)&&(u.updateRenderState({depthNear:lt.near,depthFar:lt.far}),H=lt.near,nt=lt.far),lt.layers.mask=C.layers.mask|6,k.layers.mask=lt.layers.mask&-5,Y.layers.mask=lt.layers.mask&-3;const Rt=C.parent,At=lt.cameras;J(lt,Rt);for(let Ht=0;Ht<At.length;Ht++)J(At[Ht],Rt);lt.projectionMatrix.copy(k.projectionMatrix),lt.projectionMatrixInverse.copy(k.projectionMatrixInverse),tt===null&&C.isPerspectiveCamera&&(tt={camera:C,fov:C.fov,zoom:C.zoom}),ut(C,lt,Rt)};function ut(C,j,_t){_t===null?C.matrix.copy(j.matrixWorld):(C.matrix.copy(_t.matrixWorld),C.matrix.invert(),C.matrix.multiply(j.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(j.projectionMatrix),C.projectionMatrixInverse.copy(j.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Hp*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(v===null&&E===null))return g},this.setFoveation=function(C){g=C,v!==null&&(v.fixedFoveation=C),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=C)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(lt)},this.getCameraTexture=function(C){return M[C]};let Et=null;function qt(C,j){if(S=j.getViewerPose(m||d),R=j,S!==null){const _t=S.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let Rt=!1;_t.length!==lt.cameras.length&&(lt.cameras.length=0,Rt=!0);for(let mt=0;mt<_t.length;mt++){const Ct=_t[mt];let se=null;if(E!==null)se=E.getViewport(Ct);else{const qe=_.getViewSubImage(v,Ct);se=qe.viewport,mt===0&&(e.setRenderTargetTextures(L,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(L))}let de=$[mt];de===void 0&&(de=new Wi,de.layers.enable(mt),de.viewport=new pn,$[mt]=de),de.matrix.fromArray(Ct.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Ct.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(se.x,se.y,se.width,se.height),mt===0&&(lt.matrix.copy(de.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),Rt===!0&&lt.cameras.push(de)}const At=u.enabledFeatures;if(At&&At.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&U){_=s.getBinding();const mt=_.getDepthInformation(_t[0]);mt&&mt.isValid&&mt.texture&&x.init(mt,u.renderState)}if(At&&At.includes("camera-access")&&U){e.state.unbindTexture(),_=s.getBinding();for(let mt=0;mt<_t.length;mt++){const Ct=_t[mt].camera;if(Ct){let se=M[Ct];se||(se=new ix,M[Ct]=se);const de=_.getCameraImage(Ct);se.sourceTexture=de}}}}for(let _t=0;_t<O.length;_t++){const Rt=P[_t],At=O[_t];Rt!==null&&At!==void 0&&At.update(Rt,j,m||d)}Et&&Et(C,j),j.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:j}),R=null}const re=new sx;re.setAnimationLoop(qt),this.setAnimationLoop=function(C){Et=C},this.dispose=function(){}}}const MC=new mn,gx=new Se;gx.set(-1,0,0,0,1,0,0,0,1);function EC(o,e){function i(x,M){x.matrixAutoUpdate===!0&&x.updateMatrix(),M.value.copy(x.matrix)}function s(x,M){M.color.getRGB(x.fogColor.value,ax(o)),M.isFog?(x.fogNear.value=M.near,x.fogFar.value=M.far):M.isFogExp2&&(x.fogDensity.value=M.density)}function u(x,M,D,z,L){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?f(x,M):M.isMeshLambertMaterial?(f(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(f(x,M),_(x,M)):M.isMeshPhongMaterial?(f(x,M),S(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(f(x,M),v(x,M),M.isMeshPhysicalMaterial&&E(x,M,L)):M.isMeshMatcapMaterial?(f(x,M),R(x,M)):M.isMeshDepthMaterial?f(x,M):M.isMeshDistanceMaterial?(f(x,M),U(x,M)):M.isMeshNormalMaterial?f(x,M):M.isLineBasicMaterial?(d(x,M),M.isLineDashedMaterial&&h(x,M)):M.isPointsMaterial?g(x,M,D,z):M.isSpriteMaterial?m(x,M):M.isShadowMaterial?(x.color.value.copy(M.color),x.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function f(x,M){x.opacity.value=M.opacity,M.color&&x.diffuse.value.copy(M.color),M.emissive&&x.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.bumpMap&&(x.bumpMap.value=M.bumpMap,i(M.bumpMap,x.bumpMapTransform),x.bumpScale.value=M.bumpScale,M.side===oi&&(x.bumpScale.value*=-1)),M.normalMap&&(x.normalMap.value=M.normalMap,i(M.normalMap,x.normalMapTransform),x.normalScale.value.copy(M.normalScale),M.side===oi&&x.normalScale.value.negate()),M.displacementMap&&(x.displacementMap.value=M.displacementMap,i(M.displacementMap,x.displacementMapTransform),x.displacementScale.value=M.displacementScale,x.displacementBias.value=M.displacementBias),M.emissiveMap&&(x.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,x.emissiveMapTransform)),M.specularMap&&(x.specularMap.value=M.specularMap,i(M.specularMap,x.specularMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest);const D=e.get(M),z=D.envMap,L=D.envMapRotation;z&&(x.envMap.value=z,x.envMapRotation.value.setFromMatrix4(MC.makeRotationFromEuler(L)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(gx),x.reflectivity.value=M.reflectivity,x.ior.value=M.ior,x.refractionRatio.value=M.refractionRatio),M.lightMap&&(x.lightMap.value=M.lightMap,x.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,x.lightMapTransform)),M.aoMap&&(x.aoMap.value=M.aoMap,x.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,x.aoMapTransform))}function d(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform))}function h(x,M){x.dashSize.value=M.dashSize,x.totalSize.value=M.dashSize+M.gapSize,x.scale.value=M.scale}function g(x,M,D,z){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.size.value=M.size*D,x.scale.value=z*.5,M.map&&(x.map.value=M.map,i(M.map,x.uvTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function m(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.rotation.value=M.rotation,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function S(x,M){x.specular.value.copy(M.specular),x.shininess.value=Math.max(M.shininess,1e-4)}function _(x,M){M.gradientMap&&(x.gradientMap.value=M.gradientMap)}function v(x,M){x.metalness.value=M.metalness,M.metalnessMap&&(x.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,x.metalnessMapTransform)),x.roughness.value=M.roughness,M.roughnessMap&&(x.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,x.roughnessMapTransform)),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)}function E(x,M,D){x.ior.value=M.ior,M.diffuseRoughness>0&&(x.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),M.sheen>0&&(x.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),x.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(x.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,x.sheenColorMapTransform)),M.sheenRoughnessMap&&(x.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,x.sheenRoughnessMapTransform))),M.clearcoat>0&&(x.clearcoat.value=M.clearcoat,x.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(x.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,x.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(x.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===oi&&x.clearcoatNormalScale.value.negate())),M.dispersion>0&&(x.dispersion.value=M.dispersion),M.retroreflectivity>0&&(x.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(x.iridescence.value=M.iridescence,x.iridescenceIOR.value=M.iridescenceIOR,x.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(x.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,x.iridescenceMapTransform)),M.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),M.transmission>0&&(x.transmission.value=M.transmission,x.transmissionSamplerMap.value=D.texture,x.transmissionSamplerSize.value.set(D.width,D.height),M.transmissionMap&&(x.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,x.transmissionMapTransform)),x.thickness.value=M.thickness,M.thicknessMap&&(x.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=M.attenuationDistance,x.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(x.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(x.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=M.specularIntensity,x.specularColor.value.copy(M.specularColor),M.specularColorMap&&(x.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,x.specularColorMapTransform)),M.specularIntensityMap&&(x.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,x.specularIntensityMapTransform))}function R(x,M){M.matcap&&(x.matcap.value=M.matcap)}function U(x,M){const D=e.get(M).light;x.referencePosition.value.setFromMatrixPosition(D.matrixWorld),x.nearDistance.value=D.shadow.camera.near,x.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function TC(o,e,i,s){let u={},f={};function d(D,z){const L=z.program;s.uniformBlockBinding(D,L,u[D.id])}function h(D,z){let L=u[D.id];L===void 0&&(R(D),L=g(D),u[D.id]=L,D.addEventListener("dispose",x));const O=z.program;s.updateUBOMapping(D,O);const P=e.render.frame;f[D.id]!==P&&(m(D),f[D.id]=P)}function g(D){const z=o.createBuffer(),L=D.__size,O=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,z),o.bufferData(o.UNIFORM_BUFFER,L,O),o.bindBuffer(o.UNIFORM_BUFFER,null),z}function m(D){const z=u[D.id],L=D.uniforms,O=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let P=0,y=L.length;P<y;P++){const w=L[P];if(Array.isArray(w))for(let tt=0,k=w.length;tt<k;tt++)S(w[tt],P,tt,O);else S(w,P,0,O)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(D,z,L,O){if(v(D,z,L,O)===!0){const P=D.__offset,y=D.value;if(Array.isArray(y)){let w=0;for(let tt=0;tt<y.length;tt++){const k=y[tt],Y=U(k,!0);_(k,D.__data,w),w+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else _(y,D.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,P,D.__data)}}function _(D,z,L){typeof D=="number"||typeof D=="boolean"?z[L]=D:D.isMatrix3?(z[L]=D.elements[0],z[L+1]=D.elements[1],z[L+2]=D.elements[2],z[L+3]=0,z[L+4]=D.elements[3],z[L+5]=D.elements[4],z[L+6]=D.elements[5],z[L+7]=0,z[L+8]=D.elements[6],z[L+9]=D.elements[7],z[L+10]=D.elements[8],z[L+11]=0):ArrayBuffer.isView(D)?z.set(D.subarray(0,z.length-L),L):D.toArray(z,L)}function v(D,z,L,O){const P=D.value,y=z+"_"+L;if(Array.isArray(P)){O[y]===void 0&&(O[y]=[]);const w=O[y];let tt=!1;for(let k=0;k<P.length;k++)E(P[k],w,k)===!0&&(tt=!0);return tt}return E(P,O,y)}function E(D,z,L){if(z[L]===void 0)return typeof D=="number"||typeof D=="boolean"?z[L]=D:ArrayBuffer.isView(D)?z[L]=D.slice():z[L]=D.clone(),!0;{const O=z[L];if(typeof D=="number"||typeof D=="boolean"){if(O!==D)return z[L]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(O.equals(D)===!1)return O.copy(D),!0}}return!1}function R(D){const z=D.uniforms;let L=0;const O=16;for(let y=0,w=z.length;y<w;y++){const tt=Array.isArray(z[y])?z[y]:[z[y]];for(let k=0,Y=tt.length;k<Y;k++){const $=tt[k],lt=Array.isArray($.value)?$.value:[$.value],H=Array.isArray(z[y])||Array.isArray($.value);let nt=L;for(let X=0,ft=lt.length;X<ft;X++){const J=lt[X],ut=U(J,H),Et=L%O,qt=Et%ut.boundary,re=Et+qt;L+=qt,re!==0&&O-re<ut.storage&&(L+=O-re),X===0&&(nt=L),L+=ut.storage}const q=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new q((L-nt)/Float32Array.BYTES_PER_ELEMENT),$.__offset=nt}}const P=L%O;return P>0&&(L+=O-P),D.__size=L,D.__cache={},this}function U(D,z){const L={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(L.boundary=4,L.storage=4):D.isVector2?(L.boundary=8,L.storage=8):D.isVector3||D.isColor?(L.boundary=16,L.storage=12):D.isVector4?(L.boundary=16,L.storage=16):D.isMatrix3?(L.boundary=16,L.storage=48):D.isMatrix4?(L.boundary=16,L.storage=64):D.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(L.boundary=16,L.storage=D.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",D),z===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function x(D){const z=D.target;z.removeEventListener("dispose",x),o.deleteBuffer(u[z.id]),delete u[z.id],delete f[z.id]}function M(){for(const D in u)o.deleteBuffer(u[D]);u={},f={}}return{bind:d,update:h,dispose:M}}const bC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let oa=null;function AC(){return oa===null&&(oa=new yT(bC,16,16,as,ma),oa.name="DFG_LUT",oa.minFilter=si,oa.magFilter=si,oa.wrapS=Fa,oa.wrapT=Fa,oa.generateMipmaps=!1,oa.needsUpdate=!0),oa}class RC{constructor(e={}){const{canvas:i=YE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:E=Li}=e;this.isWebGLRenderer=!0;let R;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=s.getContextAttributes().alpha}else R=d;const U=E,x=new Set([tm,$p,Jp]),M=new Set([Li,pa,Nl,_o,Qp,jp]),D=new Uint32Array(4),z=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let O=null,P=null;const y=[],w=[];let tt=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=za,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let Y=!1,$=null,lt=null,H=null,nt=null;this._outputColorSpace=ai;let q=0,X=0,ft=null,J=-1,ut=null;const Et=new pn,qt=new pn;let re=null;const C=new We(0);let j=0,_t=i.width,Rt=i.height,At=1,Ht=null,wt=null;const mt=new pn(0,0,_t,Rt),Ct=new pn(0,0,_t,Rt);let se=!1;const de=new Hc,qe=new rm;let De=!1,Ce=!1;const fe=new mn,rn=new dt,tn=new pn,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function jt(){return ft===null?At:1}let F=s;function Yt(A,G){return i.getContext(A,G)}let Gt,le,ht,me,Kt,Vt,N,T,it,Dt,Tt,Pt,Bt,pt,St,It,B,vt,gt,Ft,Ut,zt,ae;try{const A={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:S,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Zp}`),i.addEventListener("webglcontextlost",$t,!1),i.addEventListener("webglcontextrestored",xe,!1),i.addEventListener("webglcontextcreationerror",Zt,!1),F===null){const G="webgl2";if(F=Yt(G,A),F===null)throw Yt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(A){throw i.removeEventListener("webglcontextlost",$t,!1),i.removeEventListener("webglcontextrestored",xe,!1),i.removeEventListener("webglcontextcreationerror",Zt,!1),Be("WebGLRenderer: "+A.message),A}function ue(){Gt=new N1(F),Gt.init(),Ut=new _C(F,Gt),le=new S1(F,Gt,e,Ut),ht=new mC(F,Gt),le.reversedDepthBuffer&&v&&ht.buffers.depth.setReversed(!0),lt=F.createFramebuffer(),H=F.createFramebuffer(),nt=F.createFramebuffer(),me=new L1(F),Kt=new eC,Vt=new gC(F,Gt,ht,Kt,le,Ut,me),N=new w1(k),T=new PT(F),zt=new _1(F,T),it=new D1(F,T,me,zt),Dt=new P1(F,it,T,zt,me),vt=new O1(F,le,Vt),St=new x1(Kt),Tt=new tC(k,N,Gt,le,zt,St),Pt=new EC(k,Kt),Bt=new iC,pt=new uC(Gt),B=new g1(k,N,ht,Dt,R,g),It=new pC(k,Dt,le),ae=new TC(F,me,le,ht),gt=new v1(F,Gt,me),Ft=new U1(F,Gt,me),me.programs=Tt.programs,k.capabilities=le,k.extensions=Gt,k.properties=Kt,k.renderLists=Bt,k.shadowMap=It,k.state=ht,k.info=me}U!==Li&&(tt=new F1(U,i.width,i.height,h,u,f));const Nt=new yC(k,F);this.xr=Nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=Gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(A){A!==void 0&&(At=A,this.setSize(_t,Rt,!1))},this.getSize=function(A){return A.set(_t,Rt)},this.setSize=function(A,G,ct=!0){if(Nt.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=A,Rt=G,i.width=Math.floor(A*At),i.height=Math.floor(G*At),ct===!0&&(i.style.width=A+"px",i.style.height=G+"px"),tt!==null&&tt.setSize(i.width,i.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(_t*At,Rt*At).floor()},this.setDrawingBufferSize=function(A,G,ct){_t=A,Rt=G,At=ct,i.width=Math.floor(A*ct),i.height=Math.floor(G*ct),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(U===Li){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}tt.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Et)},this.getViewport=function(A){return A.copy(mt)},this.setViewport=function(A,G,ct,at){A.isVector4?mt.set(A.x,A.y,A.z,A.w):mt.set(A,G,ct,at),ht.viewport(Et.copy(mt).multiplyScalar(jt()).round())},this.getScissor=function(A){return A.copy(Ct)},this.setScissor=function(A,G,ct,at){A.isVector4?Ct.set(A.x,A.y,A.z,A.w):Ct.set(A,G,ct,at),ht.scissor(qt.copy(Ct).multiplyScalar(jt()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(A){ht.setScissorTest(se=A)},this.setOpaqueSort=function(A){Ht=A},this.setTransparentSort=function(A){wt=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ct=!0){let at=0;if(A){let rt=!1;if(ft!==null){const Lt=ft.texture.format;rt=x.has(Lt)}if(rt){const Lt=ft.texture.type,Jt=M.has(Lt),Ot=B.getClearColor(),Xt=B.getClearAlpha(),ee=Ot.r,he=Ot.g,ye=Ot.b;Jt?(D[0]=ee,D[1]=he,D[2]=ye,D[3]=Xt,F.clearBufferuiv(F.COLOR,0,D)):(z[0]=ee,z[1]=he,z[2]=ye,z[3]=Xt,F.clearBufferiv(F.COLOR,0,z))}else at|=F.COLOR_BUFFER_BIT}G&&(at|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(at|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&F.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),$=A},this.dispose=function(){i.removeEventListener("webglcontextlost",$t,!1),i.removeEventListener("webglcontextrestored",xe,!1),i.removeEventListener("webglcontextcreationerror",Zt,!1),B.dispose(),Bt.dispose(),pt.dispose(),Vt.dispose(),Kt.dispose(),N.dispose(),Dt.dispose(),it.dispose(),zt.dispose(),ae.dispose(),Tt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",ka),Nt.removeEventListener("sessionend",Eo),ga.stop()};function $t(A){A.preventDefault(),Pv("WebGLRenderer: Context Lost."),Y=!0}function xe(){Pv("WebGLRenderer: Context Restored."),Y=!1;const A=me.autoReset,G=It.enabled,ct=It.autoUpdate,at=It.needsUpdate,rt=It.type;ue(),me.autoReset=A,It.enabled=G,It.autoUpdate=ct,It.needsUpdate=at,It.type=rt}function Zt(A){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ge(A){const G=A.target;G.removeEventListener("dispose",Ge),on(G)}function on(A){ui(A),Kt.remove(A)}function ui(A){const G=Kt.get(A).programs;G!==void 0&&(G.forEach(function(ct){Tt.releaseProgram(ct)}),A.isShaderMaterial&&Tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ct,at,rt,Lt){G===null&&(G=xt);const Jt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ot=Il(A,G,ct,at,rt);ht.setMaterial(at,Jt);let Xt=ct.index,ee=1;if(at.wireframe===!0){if(Xt=it.getWireframeAttribute(ct),Xt===void 0)return;ee=2}const he=ct.drawRange,ye=ct.attributes.position;let kt=he.start*ee,Ae=(he.start+he.count)*ee;Lt!==null&&(kt=Math.max(kt,Lt.start*ee),Ae=Math.min(Ae,(Lt.start+Lt.count)*ee)),Xt!==null?(kt=Math.max(kt,0),Ae=Math.min(Ae,Xt.count)):ye!=null&&(kt=Math.max(kt,0),Ae=Math.min(Ae,ye.count));const ln=Ae-kt;if(ln<0||ln===1/0)return;zt.setup(rt,at,Ot,ct,Xt);let Ye,Oe=gt;if(Xt!==null&&(Ye=T.get(Xt),Oe=Ft,Oe.setIndex(Ye)),rt.isMesh)at.wireframe===!0?(ht.setLineWidth(at.wireframeLinewidth*jt()),Oe.setMode(F.LINES)):Oe.setMode(F.TRIANGLES);else if(rt.isLine){let un=at.linewidth;un===void 0&&(un=1),ht.setLineWidth(un*jt()),rt.isLineSegments?Oe.setMode(F.LINES):rt.isLineLoop?Oe.setMode(F.LINE_LOOP):Oe.setMode(F.LINE_STRIP)}else rt.isPoints?Oe.setMode(F.POINTS):rt.isSprite&&Oe.setMode(F.TRIANGLES);if(rt.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const un=rt._multiDrawStarts,ne=rt._multiDrawCounts,Rn=rt._multiDrawCount,Fe=Xt?T.get(Xt).bytesPerElement:1,_a=Kt.get(at).currentProgram.getUniforms();for(let ge=0;ge<Rn;ge++)_a.setValue(F,"_gl_DrawID",ge),Oe.render(un[ge]/Fe,ne[ge])}else if(rt.isInstancedMesh)Oe.renderInstances(kt,ln,rt.count);else if(ct.isInstancedBufferGeometry){const un=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,ne=Math.min(ct.instanceCount,un);Oe.renderInstances(kt,ln,ne)}else Oe.render(kt,ln)};function Nr(A,G,ct,at){$!==null&&A.isNodeMaterial&&$.setObject(at,A),De===!0&&St.setState(A,ct,!1),A.transparent===!0&&A.side===Ia&&A.forceSinglePass===!1?(A.side=oi,A.needsUpdate=!0,Wa(A,G,at),A.side=is,A.needsUpdate=!0,Wa(A,G,at),A.side=Ia):Wa(A,G,at)}this.compile=function(A,G,ct=null){ct===null&&(ct=A),$!==null&&$.renderStart(A,G,ct),P=pt.get(ct),P.init(G),w.push(P),ct.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),A!==ct&&A.traverseVisible(function(rt){rt.isLight&&rt.layers.test(G.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),P.setupLights(),$!==null&&$.updateLights(P.state.lightsArray),Ce=this.localClippingEnabled,De=St.init(this.clippingPlanes,Ce),De===!0&&St.setGlobalState(this.clippingPlanes,G),$!==null&&It.render(P.state.shadowsArray,ct,G);const at=new Set;return A.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Lt=rt.material;if(Lt)if(Array.isArray(Lt))for(let Jt=0;Jt<Lt.length;Jt++){const Ot=Lt[Jt];Nr(Ot,ct,G,rt),at.add(Ot)}else Nr(Lt,ct,G,rt),at.add(Lt)}),P=w.pop(),$!==null&&$.renderEnd(),at},this.compileAsync=function(A,G,ct=null){const at=this.compile(A,G,ct);return new Promise(rt=>{function Lt(){if(at.forEach(function(Jt){const Xt=Kt.get(Jt).currentProgram;(Xt===void 0||Xt.isReady())&&at.delete(Jt)}),at.size===0){rt(A);return}setTimeout(Lt,10)}Gt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Oi=null;function us(A){Oi&&Oi(A)}function ka(){ga.stop()}function Eo(){ga.start()}const ga=new sx;ga.setAnimationLoop(us),typeof self<"u"&&ga.setContext(self),this.setAnimationLoop=function(A){Oi=A,Nt.setAnimationLoop(A),A===null?ga.stop():ga.start()},Nt.addEventListener("sessionstart",ka),Nt.addEventListener("sessionend",Eo),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;$!==null&&$.renderStart(A,G);const ct=Nt.enabled===!0&&Nt.isPresenting===!0,at=tt!==null&&(ft===null||ct)&&tt.begin(k,ft);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(tt===null||tt.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(G),G=Nt.getCamera()),A.isScene===!0&&A.onBeforeRender(k,A,G,ft),P=pt.get(A,w.length),P.init(G),P.state.textureUnits=Vt.getTextureUnits(),w.push(P),fe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?qe.setFromArrayCamera(G):de.setFromProjectionMatrix(fe,Yi,G.reversedDepth),Ce=this.localClippingEnabled,De=St.init(this.clippingPlanes,Ce),O=Bt.get(A,y.length),O.init(),y.push(O),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){const Jt=k.xr.getDepthSensingMesh();Jt!==null&&cs(Jt,G,-1/0,k.sortObjects)}cs(A,G,0,k.sortObjects),O.finish(),$!==null&&$.updateLights(P.state.lightsArray),k.sortObjects===!0&&O.sort(Ht,wt),bt=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,bt&&B.addToRenderList(O,A),this.info.autoReset===!0&&this.info.reset(),De===!0&&St.beginShadows();const rt=P.state.shadowsArray;if(It.render(rt,A,G),De===!0&&St.endShadows(),(at&&tt.hasRenderPass())===!1){const Jt=O.opaque,Ot=O.transmissive;if(P.setupLights(),G.isArrayCamera){const Xt=G.cameras;if(Ot.length>0)for(let ee=0,he=Xt.length;ee<he;ee++){const ye=Xt[ee];Xa(Jt,Ot,A,ye)}bt&&B.render(A);for(let ee=0,he=Xt.length;ee<he;ee++){const ye=Xt[ee];fs(O,A,ye,ye.viewport)}}else Ot.length>0&&Xa(Jt,Ot,A,G),bt&&B.render(A),fs(O,A,G)}ft!==null&&X===0&&(Vt.updateMultisampleRenderTarget(ft),Vt.updateRenderTargetMipmap(ft)),at&&tt.end(k),A.isScene===!0&&A.onAfterRender(k,A,G),zt.resetDefaultState(),J=-1,ut=null,w.pop(),w.length>0?(P=w[w.length-1],Vt.setTextureUnits(P.state.textureUnits),De===!0&&St.setGlobalState(k.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?O=y[y.length-1]:O=null,$!==null&&$.renderEnd()};function cs(A,G,ct,at){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ct=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)P.pushLight(A),A.castShadow&&P.pushShadow(A);else if(A.isSprite){const Jt=G.isArrayCamera?qe:de;if(!A.frustumCulled||A.intersectsFrustum(Jt)){at&&tn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);const Ot=Dt.update(A),Xt=A.material;Xt.visible&&O.push(A,Ot,Xt,ct,tn.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){const Jt=G.isArrayCamera?qe:de;if(!A.frustumCulled||A.intersectsFrustum(Jt)){const Ot=Dt.update(A),Xt=A.material;if(at&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),tn.copy(A.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),tn.copy(Ot.boundingSphere.center)),tn.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(Xt)){const ee=Ot.groups;for(let he=0,ye=ee.length;he<ye;he++){const kt=ee[he],Ae=Xt[kt.materialIndex];Ae&&Ae.visible&&O.push(A,Ot,Ae,ct,tn.z,kt,G)}}else Xt.visible&&O.push(A,Ot,Xt,ct,tn.z,null,G)}}}const Lt=A.children;for(let Jt=0,Ot=Lt.length;Jt<Ot;Jt++)cs(Lt[Jt],G,ct,at)}function fs(A,G,ct,at){const{opaque:rt,transmissive:Lt,transparent:Jt}=A;P.setupLightsView(ct),De===!0&&St.setGlobalState(k.clippingPlanes,ct),at&&ht.viewport(Et.copy(at)),rt.length>0&&ds(rt,G,ct),Lt.length>0&&ds(Lt,G,ct),Jt.length>0&&ds(Jt,G,ct),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Xa(A,G,ct,at){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[at.id]===void 0){const kt=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[at.id]=new ha(1,1,{generateMipmaps:!0,type:kt?ma:Li,minFilter:br,samples:Math.max(4,le.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}const Lt=P.state.transmissionRenderTarget[at.id],Jt=at.viewport||Et;Lt.setSize(Jt.z*k.transmissionResolutionScale,Jt.w*k.transmissionResolutionScale);const Ot=k.getRenderTarget(),Xt=k.getActiveCubeFace(),ee=k.getActiveMipmapLevel();k.setRenderTarget(Lt),k.getClearColor(C),j=k.getClearAlpha(),j<1&&k.setClearColor(16777215,.5),k.clear(),bt&&B.render(ct);const he=k.toneMapping;k.toneMapping=za;const ye=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),P.setupLightsView(at),De===!0&&St.setGlobalState(k.clippingPlanes,at),ds(A,ct,at),Vt.updateMultisampleRenderTarget(Lt),Vt.updateRenderTargetMipmap(Lt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Ae=0,ln=G.length;Ae<ln;Ae++){const Ye=G[Ae],{object:Oe,geometry:un,material:ne,group:Rn}=Ye;if(ne.side===Ia&&Oe.layers.test(at.layers)){const Fe=ne.side;ne.side=oi,ne.needsUpdate=!0,To(Oe,ct,at,un,ne,Rn),ne.side=Fe,ne.needsUpdate=!0,kt=!0}}kt===!0&&(Vt.updateMultisampleRenderTarget(Lt),Vt.updateRenderTargetMipmap(Lt))}k.setRenderTarget(Ot,Xt,ee),k.setClearColor(C,j),ye!==void 0&&(at.viewport=ye),k.toneMapping=he}function ds(A,G,ct){const at=G.isScene===!0?G.overrideMaterial:null;for(let rt=0,Lt=A.length;rt<Lt;rt++){const Jt=A[rt],{object:Ot,geometry:Xt,group:ee}=Jt;let he=Jt.material;he.allowOverride===!0&&at!==null&&(he=at),Ot.layers.test(ct.layers)&&To(Ot,G,ct,Xt,he,ee)}}function To(A,G,ct,at,rt,Lt){$!==null&&rt.isNodeMaterial&&$.setObject(A,rt),A.onBeforeRender(k,G,ct,at,rt,Lt),A.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),rt.onBeforeRender(k,G,ct,at,A,Lt),rt.transparent===!0&&rt.side===Ia&&rt.forceSinglePass===!1?(rt.side=oi,rt.needsUpdate=!0,k.renderBufferDirect(ct,G,at,rt,A,Lt),rt.side=is,rt.needsUpdate=!0,k.renderBufferDirect(ct,G,at,rt,A,Lt),rt.side=Ia):k.renderBufferDirect(ct,G,at,rt,A,Lt),A.onAfterRender(k,G,ct,at,rt,Lt)}function bo(A){let G=0;for(const ct of A)ct.texture!==null&&G++;return G}function Wa(A,G,ct){G.isScene!==!0&&(G=xt);const at=Kt.get(A),rt=P.state.lights,Lt=P.state.shadowsArray,Jt=rt.state.version,Ot=Tt.getParameters(A,rt.state,Lt,G,ct,P.state.lightProbeGridArray),Xt=Tt.getProgramCacheKey(Ot);let ee=at.programs;at.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,at.fog=G.fog;const he=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;at.envMap=N.get(A.envMap||at.environment,he),at.envMapRotation=at.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,ee===void 0&&(A.addEventListener("dispose",Ge),ee=new Map,at.programs=ee,at.programVariants=new Map);let ye=ee.get(Xt);if(ye!==void 0){if(at.currentProgram===ye&&at.lightsStateVersion===Jt)return Ro(A,Ot),ye}else Ot.uniforms=Tt.getUniforms(A),$!==null&&A.isNodeMaterial&&$.build(A,ct,Ot),A.onBeforeCompile(Ot,k),ye=Tt.acquireProgram(Ot,Xt),ee.set(Xt,ye),at.uniforms=Ot.uniforms;const kt=at.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=St.uniform),Ro(A,Ot),at.needsLights=Mn(A),at.lightsStateVersion=Jt,at.needsLights&&(kt.ambientLightColor.value=rt.state.ambient,kt.lightProbe.value=rt.state.probe,kt.sunLights.value=rt.state.sun,kt.sunLightShadows.value=rt.state.sunShadow,kt.directionalLights.value=rt.state.directional,kt.directionalLightShadows.value=rt.state.directionalShadow,kt.spotLights.value=rt.state.spot,kt.spotLightShadows.value=rt.state.spotShadow,kt.rectAreaLights.value=rt.state.rectArea,kt.ltc_1.value=rt.state.rectAreaLTC1,kt.ltc_2.value=rt.state.rectAreaLTC2,kt.pointLights.value=rt.state.point,kt.pointLightShadows.value=rt.state.pointShadow,kt.hemisphereLights.value=rt.state.hemi,kt.sunShadowMatrix.value=rt.state.sunShadowMatrix,kt.sunShadowCascade.value=rt.state.sunShadowCascade,kt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,kt.spotLightMatrix.value=rt.state.spotLightMatrix,kt.spotLightMap.value=rt.state.spotLightMap,kt.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.numLightProbeGrids=bo(P.state.lightProbeGridArray),at.currentProgram=ye,at.uniformsList=null,ye}function Ao(A,G,ct,at,rt){const Lt=Kt.get(A),Jt=Lt.currentProgram.id+","+at+","+rt;let Ot=Lt.programVariants.get(Jt);return Ot===void 0?(Ot=Wa(A,G,ct),Lt.programVariants.set(Jt,Ot)):(Lt.currentProgram=Ot,Lt.uniformsList=null,Lt.outputColorSpace=at,Lt.toneMapping=rt),Ot}function hs(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Lc.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Ro(A,G){const ct=Kt.get(A);ct.outputColorSpace=G.outputColorSpace,ct.batching=G.batching,ct.batchingColor=G.batchingColor,ct.instancing=G.instancing,ct.instancingColor=G.instancingColor,ct.instancingMorph=G.instancingMorph,ct.skinning=G.skinning,ct.morphTargets=G.morphTargets,ct.morphNormals=G.morphNormals,ct.morphColors=G.morphColors,ct.morphTargetsCount=G.morphTargetsCount,ct.numClippingPlanes=G.numClippingPlanes,ct.numIntersection=G.numClipIntersection,ct.vertexAlphas=G.vertexAlphas,ct.vertexTangents=G.vertexTangents,ct.toneMapping=G.toneMapping}function Il(A,G,ct,at,rt){G.isScene!==!0&&(G=xt),Vt.resetTextureUnits();const Lt=G.fog,Jt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?G.environment:null,Ot=ft===null?k.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Pe.workingColorSpace,Xt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,ee=N.get(at.envMap||Jt,Xt),he=at.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ye=!!ct.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),kt=!!ct.morphAttributes.position,Ae=!!ct.morphAttributes.normal,ln=!!ct.morphAttributes.color;let Ye=za;at.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ye=k.toneMapping);const Oe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,un=Oe!==void 0?Oe.length:0,ne=Kt.get(at),Rn=P.state.lights;if(De===!0&&(Ce===!0||A!==ut)){const an=A===ut&&at.id===J;St.setState(at,A,an)}let Fe=!1,_a=!1;at.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==Rn.state.version||rt.isBatchedMesh&&ne.batching===!1||!rt.isBatchedMesh&&ne.batching===!0||rt.isBatchedMesh&&ne.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&ne.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&ne.instancing===!1||!rt.isInstancedMesh&&ne.instancing===!0||rt.isSkinnedMesh&&ne.skinning===!1||!rt.isSkinnedMesh&&ne.skinning===!0||rt.isInstancedMesh&&ne.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&ne.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&ne.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&ne.instancingMorph===!1&&rt.morphTexture!==null||ne.envMap!==ee||at.fog===!0&&ne.fog!==Lt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==St.numPlanes||ne.numIntersection!==St.numIntersection)||ne.vertexAlphas!==he||ne.vertexTangents!==ye||ne.morphTargets!==kt||ne.morphNormals!==Ae||ne.morphColors!==ln||ne.morphTargetsCount!==un||ne.numLightProbeGrids!==bo(P.state.lightProbeGridArray)?Fe=!0:(ne.outputColorSpace!==Ot||ne.toneMapping!==Ye)&&(_a=!0):(Fe=!0,ne.__version=at.version);let ge=ne.currentProgram;(Fe===!0||_a===!0)&&(ge=_a===!0?Ao(at,G,rt,Ot,Ye):Wa(at,G,rt),$&&at.isNodeMaterial&&$.onUpdateProgram(at,ge,ne));let Dr=!1,ci=!1,yi=!1;const Me=ge.getUniforms(),Ve=ne.uniforms;if(ht.useProgram(ge.program)&&(Dr=!0,ci=!0,yi=!0),at.id!==J&&(J=at.id,ci=!0),Dr||ut!==A){ht.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Me.setValue(F,"projectionMatrix",A.projectionMatrix),Me.setValue(F,"viewMatrix",A.matrixWorldInverse);const fn=Me.map.cameraPosition;fn!==void 0&&fn.setValue(F,rn.setFromMatrixPosition(A.matrixWorld)),le.logarithmicDepthBuffer&&Me.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Me.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),ut!==A&&(ut=A,ci=!0,yi=!0)}if(ne.needsLights&&(Rn.state.sunShadowMap.length>0&&Me.setValue(F,"sunShadowMap",Rn.state.sunShadowMap,Vt),Rn.state.directionalShadowMap.length>0&&Me.setValue(F,"directionalShadowMap",Rn.state.directionalShadowMap,Vt),Rn.state.spotShadowMap.length>0&&Me.setValue(F,"spotShadowMap",Rn.state.spotShadowMap,Vt),Rn.state.pointShadowMap.length>0&&Me.setValue(F,"pointShadowMap",Rn.state.pointShadowMap,Vt)),rt.isSkinnedMesh){Me.setOptional(F,rt,"bindMatrix"),Me.setOptional(F,rt,"bindMatrixInverse");const an=rt.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Me.setValue(F,"boneTexture",an.boneTexture,Vt))}rt.isBatchedMesh&&(Me.setOptional(F,rt,"batchingTexture"),Me.setValue(F,"batchingTexture",rt._matricesTexture,Vt),Me.setOptional(F,rt,"batchingIdTexture"),Me.setValue(F,"batchingIdTexture",rt._indirectTexture,Vt),Me.setOptional(F,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Me.setValue(F,"batchingColorTexture",rt._colorsTexture,Vt));const Jn=ct.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&vt.update(rt,ct,ge),(ci||ne.receiveShadow!==rt.receiveShadow)&&(ne.receiveShadow=rt.receiveShadow,Me.setValue(F,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&G.environment!==null&&(Ve.envMapIntensity.value=G.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=AC()),ci){if(Me.setValue(F,"toneMappingExposure",k.toneMappingExposure),ne.needsLights&&Pi(Ve,yi),Lt&&at.fog===!0&&Pt.refreshFogUniforms(Ve,Lt),Pt.refreshMaterialUniforms(Ve,at,At,Rt,P.state.transmissionRenderTarget[A.id]),ne.needsLights&&ne.numLightProbeGrids>0){const an=L;let fn=0;for(const Mi of P.state.lightProbeGridArray)Mi.texture!==null&&(an.textures[fn]=Mi.texture,an.min[fn]=Mi.boundingBox.min,an.max[fn]=Mi.boundingBox.max,an.resolution[fn]=Mi.resolution,fn++);for(const Mi in an)an[Mi].length=fn;Ve.probesSH.value=an.textures,Ve.probesMin.value=an.min,Ve.probesMax.value=an.max,Ve.probesResolution.value=an.resolution}Lc.upload(F,hs(ne),Ve,Vt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Lc.upload(F,hs(ne),Ve,Vt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Me.setValue(F,"center",rt.center),Me.setValue(F,"modelViewMatrix",rt.modelViewMatrix),Me.setValue(F,"normalMatrix",rt.normalMatrix),Me.setValue(F,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){const an=at.uniformsGroups;for(let fn=0,Mi=an.length;fn<Mi;fn++){const Fl=an[fn];ae.update(Fl,ge),ae.bind(Fl,ge)}}return ge}function Pi(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Mn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(A,G,ct){const at=Kt.get(A);at.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Kt.get(A.texture).__webglTexture=G,Kt.get(A.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ct,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const ct=Kt.get(A);ct.__webglFramebuffer=G,ct.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ct=0){ft=A,q=G,X=ct;let at=null,rt=!1,Lt=!1;if(A){const Ot=Kt.get(A);if(Ot.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(F.FRAMEBUFFER,Ot.__webglFramebuffer),Et.copy(A.viewport),qt.copy(A.scissor),re=A.scissorTest,ht.viewport(Et),ht.scissor(qt),ht.setScissorTest(re),J=-1;return}else if(Ot.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(Ot.__hasExternalTextures)Vt.rebindTextures(A,Kt.get(A.texture).__webglTexture,Kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const he=A.depthTexture;if(Ot.__boundDepthTexture!==he){if(he!==null&&Kt.has(he)&&(A.width!==he.image.width||A.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}const Xt=A.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Lt=!0);const ee=Kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ee[G])?at=ee[G][ct]:at=ee[G],rt=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?at=Kt.get(A).__webglMultisampledFramebuffer:Array.isArray(ee)?at=ee[ct]:at=ee,Et.copy(A.viewport),qt.copy(A.scissor),re=A.scissorTest}else Et.copy(mt).multiplyScalar(At).floor(),qt.copy(Ct).multiplyScalar(At).floor(),re=se;if(ct!==0&&(at=lt),ht.bindFramebuffer(F.FRAMEBUFFER,at)&&ht.drawBuffers(A,at),ht.viewport(Et),ht.scissor(qt),ht.setScissorTest(re),rt){const Ot=Kt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ot.__webglTexture,ct)}else if(Lt){const Ot=G;for(let Xt=0;Xt<A.textures.length;Xt++){const ee=Kt.get(A.textures[Xt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Xt,ee.__webglTexture,ct,Ot)}}else if(A!==null&&ct!==0){const Ot=Kt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ot.__webglTexture,ct)}J=-1};function Ln(A){const G=Kt.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=le.textureFormatReadable(A.format),G.__typeReadable=le.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ct,at,rt,Lt,Jt,Ot=0){if(!(A&&A.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Jt!==void 0&&(Xt=Xt[Jt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt){ht.bindFramebuffer(F.FRAMEBUFFER,Xt);try{const ee=A.textures[Ot],he=ee.format,ye=ee.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot);const kt=Ln(ee);if(kt.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-at&&ct>=0&&ct<=A.height-rt&&F.readPixels(G,ct,at,rt,Ut.convert(he),Ut.convert(ye),Lt)}finally{const ee=ft!==null?Kt.get(ft).__webglFramebuffer:null;ht.bindFramebuffer(F.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(A,G,ct,at,rt,Lt,Jt,Ot=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Jt!==void 0&&(Xt=Xt[Jt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt)if(G>=0&&G<=A.width-at&&ct>=0&&ct<=A.height-rt){ht.bindFramebuffer(F.FRAMEBUFFER,Xt);const ee=A.textures[Ot],he=ee.format,ye=ee.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot);const kt=Ln(ee);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.bufferData(F.PIXEL_PACK_BUFFER,Lt.byteLength,F.STREAM_READ),F.readPixels(G,ct,at,rt,Ut.convert(he),Ut.convert(ye),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const ln=ft!==null?Kt.get(ft).__webglFramebuffer:null;ht.bindFramebuffer(F.FRAMEBUFFER,ln);const Ye=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ZE(F,Ye,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Lt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ae),F.deleteSync(Ye),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ct=0){const at=Math.pow(2,-ct),rt=Math.floor(A.image.width*at),Lt=Math.floor(A.image.height*at),Jt=G!==null?G.x:0,Ot=G!==null?G.y:0;Vt.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,ct,0,0,Jt,Ot,rt,Lt),ht.unbindTexture()},this.copyTextureToTexture=function(A,G,ct=null,at=null,rt=0,Lt=0){let Jt,Ot,Xt,ee,he,ye,kt,Ae,ln;const Ye=A.isCompressedTexture?A.mipmaps[Lt]:A.image;if(ct!==null)Jt=ct.max.x-ct.min.x,Ot=ct.max.y-ct.min.y,Xt=ct.isBox3?ct.max.z-ct.min.z:1,ee=ct.min.x,he=ct.min.y,ye=ct.isBox3?ct.min.z:0;else{const Me=Math.pow(2,-rt);Jt=Math.floor(Ye.width*Me),Ot=Math.floor(Ye.height*Me),A.isDataArrayTexture?Xt=Ye.depth:A.isData3DTexture?Xt=Math.floor(Ye.depth*Me):Xt=1,ee=0,he=0,ye=0}at!==null?(kt=at.x,Ae=at.y,ln=at.z):(kt=0,Ae=0,ln=0);const Oe=Ut.convert(G.format),un=Ut.convert(G.type);let ne;G.isData3DTexture?(Vt.setTexture3D(G,0),ne=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Vt.setTexture2DArray(G,0),ne=F.TEXTURE_2D_ARRAY):(Vt.setTexture2D(G,0),ne=F.TEXTURE_2D),ht.activeTexture(F.TEXTURE0),ht.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),ht.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ht.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);const Rn=ht.getParameter(F.UNPACK_ROW_LENGTH),Fe=ht.getParameter(F.UNPACK_IMAGE_HEIGHT),_a=ht.getParameter(F.UNPACK_SKIP_PIXELS),ge=ht.getParameter(F.UNPACK_SKIP_ROWS),Dr=ht.getParameter(F.UNPACK_SKIP_IMAGES);ht.pixelStorei(F.UNPACK_ROW_LENGTH,Ye.width),ht.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ye.height),ht.pixelStorei(F.UNPACK_SKIP_PIXELS,ee),ht.pixelStorei(F.UNPACK_SKIP_ROWS,he),ht.pixelStorei(F.UNPACK_SKIP_IMAGES,ye);const ci=A.isDataArrayTexture||A.isData3DTexture,yi=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const Me=Kt.get(A),Ve=Kt.get(G),Jn=Kt.get(Me.__renderTarget),an=Kt.get(Ve.__renderTarget);ht.bindFramebuffer(F.READ_FRAMEBUFFER,Jn.__webglFramebuffer),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let fn=0;fn<Xt;fn++)ci&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.get(A).__webglTexture,rt,ye+fn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.get(G).__webglTexture,Lt,ln+fn)),F.blitFramebuffer(ee,he,ee+Jt,he+Ot,kt,Ae,kt+Jt,Ae+Ot,F.DEPTH_BUFFER_BIT,F.NEAREST);ht.bindFramebuffer(F.READ_FRAMEBUFFER,null),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(rt!==0||A.isRenderTargetTexture||Kt.has(A)){const Me=Kt.get(A),Ve=Kt.get(G);ht.bindFramebuffer(F.READ_FRAMEBUFFER,H),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,nt);for(let Jn=0;Jn<Xt;Jn++)ci?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,rt,ye+Jn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,rt),yi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.__webglTexture,Lt,ln+Jn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ve.__webglTexture,Lt),rt!==0?F.blitFramebuffer(ee,he,ee+Jt,he+Ot,kt,Ae,kt+Jt,Ae+Ot,F.COLOR_BUFFER_BIT,F.NEAREST):yi?F.copyTexSubImage3D(ne,Lt,kt,Ae,ln+Jn,ee,he,Jt,Ot):F.copyTexSubImage2D(ne,Lt,kt,Ae,ee,he,Jt,Ot);ht.bindFramebuffer(F.READ_FRAMEBUFFER,null),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else yi?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(ne,Lt,kt,Ae,ln,Jt,Ot,Xt,Oe,un,Ye.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(ne,Lt,kt,Ae,ln,Jt,Ot,Xt,Oe,Ye.data):F.texSubImage3D(ne,Lt,kt,Ae,ln,Jt,Ot,Xt,Oe,un,Ye):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Lt,kt,Ae,Jt,Ot,Oe,un,Ye.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Lt,kt,Ae,Ye.width,Ye.height,Oe,Ye.data):F.texSubImage2D(F.TEXTURE_2D,Lt,kt,Ae,Jt,Ot,Oe,un,Ye);ht.pixelStorei(F.UNPACK_ROW_LENGTH,Rn),ht.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fe),ht.pixelStorei(F.UNPACK_SKIP_PIXELS,_a),ht.pixelStorei(F.UNPACK_SKIP_ROWS,ge),ht.pixelStorei(F.UNPACK_SKIP_IMAGES,Dr),Lt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&F.generateMipmap(ne),ht.unbindTexture()},this.initRenderTarget=function(A){Kt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){q=0,X=0,ft=null,ht.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Pe._getUnpackColorSpace()}}const jn='"Inter Tight", Inter, "Helvetica Neue", Arial, sans-serif',Un='Inter, "Helvetica Neue", Arial, sans-serif',li="#0B0B0B",Va="#8A8A8A",wr="#E2E2E2",_x="#F5F5F5",Vc="#0D99FF",vx="#F4EFE6",xo=1800,Xp=1125,ri=1500,kc=1700;function Tn(o,e){try{o.letterSpacing=e}catch{}}function Zi(o,e,i,s,u,f){const d=e.split(" ");let h="";for(const g of d){const m=h?`${h} ${g}`:g;o.measureText(m).width>u&&h?(o.fillText(h,i,s),s+=f,h=g):h=m}return h&&(o.fillText(h,i,s),s+=f),s}function om(o,e,i,s,u,f){o.beginPath(),o.moveTo(e+f,i),o.arcTo(e+s,i,e+s,i+u,f),o.arcTo(e+s,i+u,e,i+u,f),o.arcTo(e,i+u,e,i,f),o.arcTo(e,i,e+s,i,f),o.closePath()}function CC(o,e,i,s,u,f,d=.45){const h=e.width/e.height,g=u/f;let m,S,_,v;h>g?(S=f,m=f*h,_=i-(m-u)/2,v=s):(m=u,S=u/h,_=i,v=s-(S-f)*d),o.drawImage(e,_,v,m,S)}function Sx(o,e,i,s,u){o.font=`500 34px ${Un}`,Tn(o,"-0.3px");let f=i,d=s;for(const h of e){const g=o.measureText(h).width+56;f+g>u&&f>i&&(f=i,d+=78),om(o,f,d,g,64,16),o.fillStyle=_x,o.fill(),o.strokeStyle=wr,o.lineWidth=2,o.stroke(),o.fillStyle=li,o.fillText(h,f+28,d+44),f+=g+14}}function lm(o,e){const i=document.createElement("canvas");i.width=o,i.height=e;const s=i.getContext("2d");if(!s)throw new Error("2d canvas unavailable");return s.fillStyle="#FFFFFF",s.fillRect(0,0,o,e),s.textAlign="left",s.textBaseline="alphabetic",{canvas:i,g:s}}function wC(o,e,i){if(o.kind==="portrait")return LC(i);const{canvas:s,g:u}=lm(xo,Xp);return u.strokeStyle=wr,u.lineWidth=2,u.strokeRect(1,1,xo-2,Xp-2),o.kind==="steps"?DC(u):o.kind==="life"?UC(u):NC(u,o,e),s}function NC(o,e,i){o.fillStyle=Vc,o.font=`500 28px ${Un}`,Tn(o,"0.4px"),o.fillText(String(i+1).padStart(2,"0"),96,88),o.fillStyle=Va,o.font=`500 32px ${Un}`,Tn(o,"0.2px"),o.fillText(e.kicker??"",96,250),o.fillStyle=li,o.font=`600 92px ${jn}`,Tn(o,"-1.2px"),Zi(o,e.title??e.name,96,370,xo-192,100),o.fillStyle="#3A3A3A",o.font=`400 36px ${Un}`,Tn(o,"-0.2px"),Zi(o,e.body??"",96,560,1080,52),e.chips?.length&&Sx(o,e.chips,96,Xp-150,xo-96)}function DC(o){o.fillStyle=Va,o.font=`500 32px ${Un}`,o.fillText("The review",96,120),o.fillStyle=li,o.font=`600 84px ${jn}`,Tn(o,"-1px"),o.fillText("Scan to ship",96,230),Yp.forEach((i,s)=>{const u=340+s*180;o.fillStyle=wr,o.fillRect(96,u,xo-192,2),o.fillStyle=Vc,o.font=`600 36px ${jn}`,Tn(o,"0.6px"),o.fillText(i.n,96,u+96),o.fillStyle=li,o.font=`600 48px ${jn}`,o.fillText(i.title,216,u+96),o.fillStyle=Va,o.font=`400 34px ${Un}`,o.fillText(i.body,616,u+92)})}function UC(o){o.fillStyle=Va,o.font=`500 32px ${Un}`,o.fillText("Between releases",96,120),o.fillStyle=li,o.font=`600 84px ${jn}`,Tn(o,"-1px"),o.fillText("Off the desk",96,230),o.fillStyle="#3A3A3A",o.font=`400 34px ${Un}`,Zi(o,"Depth where the work needs it. The rest of the week is not a status report.",96,310,1200,48),bS.forEach((i,s)=>{const u=xo/3,f=80+s*u;o.fillStyle=wr,o.fillRect(f,460,u-48,2),o.fillStyle=li,o.font=`600 40px ${jn}`,Tn(o,"-0.3px"),Zi(o,i.title,f,540,u-70,50),o.fillStyle=Va,o.font=`400 30px ${Un}`,Tn(o,"0px"),Zi(o,i.body,f,680,u-70,44)})}function LC(o){const e=o?.naturalWidth||1367,i=o?.naturalHeight||1150,{canvas:s,g:u}=lm(e,i);return u.fillStyle=vx,u.fillRect(0,0,e,i),o?u.drawImage(o,0,0,e,i):(u.fillStyle=li,u.font=`600 120px ${jn}`,u.fillText("Ankit Sharma",80,i/2)),s}function OC(o,e){const{canvas:i,g:s}=lm(ri,kc);return s.strokeStyle=wr,s.lineWidth=2,s.strokeRect(1,1,ri-2,kc-2),o===0?PC(s,e):o===1?IC(s):o===2?FC(s):zC(s),i}function PC(o,e){const s=ri-144,u=1040;o.save(),om(o,72,72,s,u,28),o.clip(),o.fillStyle=vx,o.fillRect(72,72,s,u),e&&CC(o,e,72,72,s,u,.42),o.restore(),o.fillStyle=li,o.font=`600 72px ${jn}`,Tn(o,"-0.4px"),o.fillText("Hi, I'm Ankit.",72,1240),o.fillStyle=Va,o.font=`500 40px ${Un}`,Tn(o,"-0.2px");const f=Zi(o,Ga,72,1320,ri-144,52);o.font=`500 34px ${Un}`,o.fillText("Pune, India",72,f+8)}function IC(o){o.fillStyle=li,o.font=`600 64px ${jn}`,Tn(o,"-0.6px");let i=Zi(o,"He lives between the lawyers and the engineers.",90,180,ri-180,76);o.fillStyle="#3A3A3A",o.font=`400 34px ${Un}`,Tn(o,"-0.15px"),i=Zi(o,`Ankit Sharma is a ${Ga} at Amdocs in Pune. For more than a decade he has practiced open-source compliance — Protex, Hub, Code Centre, and FOSSology — turning license risk into something a release can ship.`,90,i+36,ri-180,50),i=Zi(o,"He is a Python developer and an intermediate web developer, comfortable with AI-assisted review. Most compliance work stalls between the two sides of a release. He stays in the middle.",90,i+16,ri-180,50),o.fillStyle=li,o.font=`500 40px ${jn}`,Tn(o,"-0.3px"),i=Zi(o,"“The best compliance review is the one developers don’t dread.”",90,i+48,ri-180-20,54),o.fillStyle=Va,o.font=`500 28px ${Un}`,Tn(o,"0.4px"),o.fillText("Depth",90,i+36),Sx(o,lE.map(s=>`${s.name} ${s.value}`),90,i+56,ri-90)}function FC(o){[["10+","years in OSS compliance"],["4","companies, each deeper in"],["48h","to answer a release question"]].forEach((s,u)=>{const f=80+u*520;u&&(o.fillStyle=wr,o.fillRect(90,f,ri-180,2)),o.fillStyle=li,o.font=`600 220px ${jn}`,Tn(o,"-4px"),o.fillText(s[0],90,f+300),o.fillStyle=Va,o.font=`500 36px ${Un}`,Tn(o,"-0.2px"),o.textAlign="right";const d=s[1],h=520;o.font=`500 36px ${Un}`,o.measureText(d).width>h&&(o.font=`500 30px ${Un}`),o.fillText(d,ri-90,f+300),o.textAlign="left"})}function zC(o){const s=(kc-144-bc.length*340)/(bc.length-1);bc.forEach((u,f)=>{const d=72+f*(340+s);if(f&&(o.fillStyle=wr,o.fillRect(72,d-s/2,ri-144,2)),u.current){o.strokeStyle=Vc,o.lineWidth=4,o.strokeRect(90,d+18,96,96),o.fillStyle=li,o.font=`600 64px ${jn}`,o.textAlign="center",o.fillText(u.mark,72+132/2,d+132/2+22),o.textAlign="left";const S=[[90,d+18],[186,d+18],[90,d+132-18],[186,d+132-18]];for(const[_,v]of S)o.fillStyle="#FFFFFF",o.fillRect(_-7,v-7,14,14),o.strokeStyle=Vc,o.lineWidth=3,o.strokeRect(_-7,v-7,14,14)}else om(o,72,d,132,132,28),o.fillStyle=_x,o.fill(),o.lineWidth=2,o.strokeStyle=wr,o.stroke(),o.fillStyle=li,o.font=`600 60px ${jn}`,o.textAlign="center",o.fillText(u.mark,72+132/2,d+132/2+22),o.textAlign="left";const h=240;o.fillStyle=li;const g=ri-72-h;o.font=`600 42px ${jn}`,Tn(o,"-0.4px"),o.measureText(u.title).width>g&&(o.font=`600 32px ${jn}`),o.fillText(u.title,h,d+52),o.fillStyle=Va,o.font=`500 28px ${Un}`;const m=u.current?`${u.company} · ${u.when} · Current`:`${u.company} · ${u.when}`;o.fillText(m,h,d+96),o.fillStyle="#2A2A2A",o.font=`400 30px ${Un}`,Zi(o,u.body,h,d+156,ri-72-h,42)})}const fo=1.62,Jh=7.6,$h=.9,BC=2.5;function HC(o,e,i,s,u){const f=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let d;try{d=new RC({canvas:o,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return u.current.onFail(),{dispose(){}}}d.outputColorSpace=ai,d.setClearColor(document.documentElement.dataset.theme==="dark"?1315860:16119285);const h=new MutationObserver(()=>{d.setClearColor(document.documentElement.dataset.theme==="dark"?1315860:16119285)});h.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]});const g=new hT,m=new Wi(52,1,.3,220);m.rotation.order="YXZ";const S=[];let _=!0,v=0,E={yaw:0,pitch:0},R="",U=!1;const x={x:0,y:fo,z:8,yaw:0,pitch:0};let M=-1,D=!1,z=0,L=0,O=0,P=0,y=0;const w=new LT,tt=new He,k=i.querySelector("#sel-hover"),Y=i.querySelector("#sel-box"),$=[0,1,2,3].map(()=>{const xt=document.createElement("div");return xt.className="hd",xt.hidden=!0,e.appendChild(xt),xt}),lt=document.createElement("button");lt.type="button",lt.className="go",lt.innerHTML='<span class="go-in">Open <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 8 L8 2 M3.5 2 H8 V6.5"/></svg></span>',lt.hidden=!0,e.appendChild(lt);const H=[];function nt(xt){for(;H.length<xt;){const bt=document.createElement("button");bt.type="button",bt.className="fl";const jt=H.length;bt.addEventListener("click",F=>{F.stopPropagation();const Gt=_t()[jt];if(!Gt)return;s.current.focus===Gt.index&&(s.current.page==="works"?Gt.group==="work":Gt.group==="about")?u.current.onOpen(Gt.group,Gt.index):u.current.onFrame(Gt.group,Gt.index)}),e.appendChild(bt),H.push(bt)}}lt.addEventListener("click",xt=>{xt.stopPropagation();const bt=Rt();bt&&u.current.onOpen(bt.group,bt.index)});function q(xt){const bt=new ET(xt);return bt.colorSpace=ai,bt.anisotropy=d.capabilities.getMaxAnisotropy(),bt.needsUpdate=!0,bt}function X(xt,bt,jt,F,Yt){const Gt=xt.width/xt.height,le=Yt,ht=Yt*Gt,me=q(xt),Kt=new Cr(new Ol(ht,le),new tx({map:me}));Kt.userData.frame=S.length,g.add(Kt);const Vt={mesh:Kt,texture:me,group:bt,index:jt,w:ht,h:le,name:F,anchor:{x:0,y:0,z:0,rot:0}};return S.push(Vt),Vt}function ft(){const xt=la(),bt=S.filter(Vt=>Vt.group==="work"),jt=S.filter(Vt=>Vt.group==="about");if(xt){let Vt=0;for(const N of bt)J(N,{x:Vt+N.w/2,y:1.55,z:-8,rot:0}),Vt+=N.w+$h;Vt=80;for(const N of jt)J(N,{x:Vt+N.w/2,y:1.85,z:-8,rot:0}),Vt+=N.w+.45;return}const F=Math.floor((bt.length-1)/2);let Yt=-3.2;for(let Vt=0;Vt<F;Vt++){const N=bt[Vt];Yt-=N.w/2,J(N,{x:-Jh,y:1.55,z:Yt,rot:Math.PI/2}),Yt-=N.w/2+$h}const Gt=Yt;Yt=-3.2;for(let Vt=bt.length-1;Vt>F;Vt--){const N=bt[Vt];Yt-=N.w/2,J(N,{x:Jh,y:1.55,z:Yt,rot:-Math.PI/2}),Yt-=N.w/2+$h}const ht=Math.min(Gt,Yt)-2.4,me=bt[F];J(me,{x:0,y:1.68,z:ht,rot:0});const Kt=3.55;jt.forEach((Vt,N)=>{J(Vt,{x:80+(N-1.5)*Kt,y:1.9,z:0,rot:0})})}function J(xt,bt){xt.anchor=bt,xt.mesh.position.set(bt.x,bt.y,bt.z),xt.mesh.rotation.set(0,bt.rot,0)}function ut(xt,bt,jt,F=1.62){const Yt=Math.tan(m.fov*Math.PI/360),Gt=m.aspect||1,le=bt/2*F/Yt,ht=Gt<.9?1.34:1.2,me=xt/2*ht/(Yt*Gt);return Math.min(jt,Math.max(le,me))}function Et(xt,bt,jt){const F=la(),Yt=S.filter(ht=>ht.group==="work"),Gt=S.filter(ht=>ht.group==="about");if(!jt){const ht=Et(xt,bt,!0),me=ht.look[0]-ht.pos[0],Kt=ht.look[2]-ht.pos[2],Vt=Math.hypot(me,Kt)||1;return{pos:[ht.pos[0]-me/Vt*3.2,ht.pos[1],ht.pos[2]-Kt/Vt*3.2],look:ht.look}}if(xt==="about"&&Gt.length){if(!F&&bt<0){const Kt=Gt[Gt.length-1].anchor.x-Gt[0].anchor.x+Gt[0].w,Vt=ut(Kt,Gt[0].h,14,1.28),N=(Gt[0].anchor.x+Gt[Gt.length-1].anchor.x)/2;return{pos:[N,fo,Vt],look:[N,1.85,0]}}const ht=Gt[Math.max(0,Math.min(Gt.length-1,bt))]??Gt[0],me=ut(ht.w,ht.h,12,1.38);return{pos:[ht.anchor.x,fo,ht.anchor.z+me],look:[ht.anchor.x,ht.anchor.y-.05,ht.anchor.z]}}if(xt==="works"&&Yt.length){if(!F&&bt<0){const T=Yt[Math.floor((Yt.length-1)/2)].anchor.z;return{pos:[0,fo,4.2],look:[0,1.7,T]}}const ht=Yt[Math.max(0,Math.min(Yt.length-1,bt))]??Yt[0],me=Math.sin(ht.anchor.rot),Kt=Math.cos(ht.anchor.rot),Vt=F||ht.anchor.rot===0?16:Jh-1.35,N=ut(ht.w,ht.h,Vt,ht.group==="work"&&ht.anchor.rot===0?1.35:1.55);return{pos:[ht.anchor.x+me*N,fo,ht.anchor.z+Kt*N],look:[ht.anchor.x,ht.anchor.y-.08,ht.anchor.z]}}const le=xt==="practice"?160:xt==="contact"?220:0;return{pos:[le,fo,6],look:[le,1.7,0]}}function qt(xt,bt){const jt=bt[0]-xt[0],F=bt[1]-xt[1],Yt=bt[2]-xt[2];return{yaw:Math.atan2(-jt,-Yt),pitch:Math.atan2(F,Math.hypot(jt,Yt))}}function re(){const xt=s.current,bt=Et(xt.page,xt.focus,xt.entered),jt=qt(bt.pos,bt.look);return{x:bt.pos[0],y:bt.pos[1],z:bt.pos[2],yaw:jt.yaw+E.yaw,pitch:jt.pitch+E.pitch}}function C(xt){const bt=`${s.current.page}|${s.current.focus}|${s.current.entered}|${la()?1:0}`,jt=R!==""&&R.split("|")[0]!==bt.split("|")[0];bt!==R&&(E={yaw:0,pitch:0},R=bt);const F=re(),Gt=f||!U||jt?1:1-Math.exp(-4.6*xt);x.x+=(F.x-x.x)*Gt,x.y+=(F.y-x.y)*Gt,x.z+=(F.z-x.z)*Gt,x.yaw+=(F.yaw-x.yaw)*Gt,x.pitch+=(F.pitch-x.pitch)*Gt,U=!0,m.position.set(x.x,x.y,x.z),m.rotation.set(x.pitch,x.yaw,0)}function j(){const xt=o.clientWidth||window.innerWidth,bt=o.clientHeight||window.innerHeight;!xt||!bt||(d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.setSize(xt,bt,!1),m.aspect=xt/bt,m.updateProjectionMatrix(),ft())}function _t(){const xt=s.current.page;return xt==="works"?S.filter(bt=>bt.group==="work"):xt==="about"?S.filter(bt=>bt.group==="about"):[]}function Rt(){const xt=s.current.page,bt=s.current.focus;return bt<0?null:xt==="works"?S.find(jt=>jt.group==="work"&&jt.index===bt)??null:xt==="about"?S.find(jt=>jt.group==="about"&&jt.index===bt)??null:null}function At(xt){xt.mesh.updateWorldMatrix(!0,!1);const bt=xt.w/2,jt=xt.h/2,F=[new dt(-bt,jt,0),new dt(bt,jt,0),new dt(bt,-jt,0),new dt(-bt,-jt,0)],Yt=o.clientWidth,Gt=o.clientHeight;return F.map(le=>{le.applyMatrix4(xt.mesh.matrixWorld);const ht=le.project(m);return{x:(ht.x*.5+.5)*Yt,y:(-ht.y*.5+.5)*Gt,z:ht.z}})}function Ht(xt){const bt=new dt(Math.sin(xt.anchor.rot),0,Math.cos(xt.anchor.rot)),jt=new dt(m.position.x-xt.anchor.x,0,m.position.z-xt.anchor.z);return bt.dot(jt)>.15}function wt(){const xt=_t(),bt=s.current.entered&&(s.current.page==="works"||s.current.page==="about");nt(xt.length),H.forEach((Yt,Gt)=>{if(!bt||Gt>=xt.length){Yt.hidden=!0;return}const le=xt[Gt];if(!Ht(le)){Yt.hidden=!0;return}const ht=At(le);if(ht.some(N=>N.z>1)){Yt.hidden=!0;return}const me=Math.atan2(ht[1].y-ht[0].y,ht[1].x-ht[0].x),Kt=Math.hypot(ht[1].x-ht[0].x,ht[1].y-ht[0].y);if(Kt<28){Yt.hidden=!0;return}const Vt=s.current.focus===le.index;if(Kt<96&&!Vt&&M!==Gt){Yt.hidden=!0;return}Yt.hidden=!1,Yt.textContent=le.name,Yt.classList.toggle("on",Vt),Yt.style.maxWidth=`${Math.max(72,Kt)}px`,Yt.style.transform=`translate(${ht[0].x}px, ${ht[0].y}px) rotate(${me}rad) translateY(-120%)`});const jt=bt?Rt():null,F=bt&&M>=0?xt[M]??null:null;if(mt(Y,jt),mt(k,F&&F!==jt?F:null),jt&&Ht(jt)){const Yt=At(jt);$.forEach((me,Kt)=>{me.hidden=!1,me.style.transform=`translate(${Yt[Kt].x}px, ${Yt[Kt].y}px) translate(-50%, -50%)`});const Gt=(Yt[3].x+Yt[2].x)/2,le=(Yt[3].y+Yt[2].y)/2,ht=Math.atan2(Yt[2].y-Yt[3].y,Yt[2].x-Yt[3].x);lt.hidden=jt.group!=="work",lt.style.transform=`translate(${Gt}px, ${le}px) rotate(${ht}rad) translate(-50%, 12px)`}else $.forEach(Yt=>{Yt.hidden=!0}),lt.hidden=!0}function mt(xt,bt){if(!xt)return;if(!bt||!Ht(bt)){xt.setAttribute("points","");return}const jt=At(bt);if(jt.some(F=>F.z>1)){xt.setAttribute("points","");return}xt.setAttribute("points",jt.map(F=>`${F.x.toFixed(1)},${F.y.toFixed(1)}`).join(" "))}function Ct(xt,bt){const jt=o.getBoundingClientRect();tt.x=(xt-jt.left)/jt.width*2-1,tt.y=-((bt-jt.top)/jt.height)*2+1,w.setFromCamera(tt,m);const F=w.intersectObjects(_t().map(Gt=>Gt.mesh));if(!F.length)return null;const Yt=F[0].object.userData.frame;return S[Yt]??null}function se(xt){s.current.entered&&(s.current.page==="practice"||s.current.page==="contact"||(D=!0,z=0,P=0,L=xt.clientX,O=xt.clientY,o.setPointerCapture?.(xt.pointerId)))}function de(xt){if(!D){const F=s.current.entered?Ct(xt.clientX,xt.clientY):null,Yt=_t();M=F?Yt.indexOf(F):-1,o.classList.toggle("pointing",M>=0);return}const bt=xt.clientX-L,jt=xt.clientY-O;L=xt.clientX,O=xt.clientY,z+=Math.abs(bt)+Math.abs(jt),P+=bt,!(z<6)&&(la()||(E.yaw-=bt*.0024,E.pitch-=jt*.0018,E.yaw=Math.max(-.55,Math.min(.55,E.yaw)),E.pitch=Math.max(-.35,Math.min(.35,E.pitch))))}function qe(xt){if(D){if(D=!1,z<8){const bt=Ct(xt.clientX,xt.clientY);if(!bt)return;s.current.focus===bt.index&&(s.current.page==="works"&&bt.group==="work"||s.current.page==="about"&&bt.group==="about")?u.current.onOpen(bt.group,bt.index):u.current.onFrame(bt.group,bt.index);return}la()&&Math.abs(P)>36&&u.current.onStep(P<0?1:-1)}}function De(xt){const bt=s.current.page;if(!s.current.entered||bt==="practice"||bt==="contact"||xt.target?.closest?.(".panel, .note"))return;xt.preventDefault(),y+=xt.deltaY;const jt=Math.abs(xt.deltaY)>40?40:80;if(Math.abs(y)<jt)return;const F=y>0?1:-1;y=0,u.current.onStep(F)}function Ce(){j()}let fe=performance.now();function rn(xt){if(!_)return;const bt=Math.min(.05,(xt-fe)/1e3);fe=xt,C(bt),d.render(g,m),wt(),v=requestAnimationFrame(rn)}o.addEventListener("pointerdown",se),o.addEventListener("pointermove",de),window.addEventListener("pointerup",qe),window.addEventListener("wheel",De,{passive:!1}),window.addEventListener("resize",Ce);function tn(xt){console.error(xt),u.current.onFail()}return(async()=>{try{const xt=await GC();if(await Promise.race([document.fonts.ready,new Promise(Gt=>window.setTimeout(Gt,2200))]),!_)return;Al.forEach((Gt,le)=>{X(wC(Gt,le,xt),"work",le,Gt.name,Gt.kind==="portrait"?3.15:BC)}),tp.forEach((Gt,le)=>{const ht=OC(le,xt),me=3.2*(ht.height/kc);X(ht,"about",le,Gt,me)}),j();const bt=s.current.page,jt=s.current.focus,F=Et(bt,jt,!1),Yt=qt(F.pos,F.look);x.x=F.pos[0],x.y=F.pos[1],x.z=F.pos[2],x.yaw=Yt.yaw,x.pitch=Yt.pitch,R=`${bt}|${jt}|false|${la()?1:0}`,v=requestAnimationFrame(rn)}catch(xt){tn(xt)}})(),{dispose(){_=!1,cancelAnimationFrame(v),o.removeEventListener("pointerdown",se),o.removeEventListener("pointermove",de),window.removeEventListener("pointerup",qe),window.removeEventListener("wheel",De),window.removeEventListener("resize",Ce),h.disconnect();for(const xt of S)xt.texture.dispose(),xt.mesh.geometry.dispose(),xt.mesh.material.dispose();d.dispose(),e.replaceChildren()}}}function GC(){return new Promise(o=>{const e=new Image;e.onload=()=>o(e),e.onerror=()=>o(null),e.src="/portrait.jpg"})}const Wp=W.jsx("svg",{viewBox:"0 0 18 20","aria-hidden":"true",children:W.jsx("path",{d:"M1.2 1.1 1.2 15.6 5.4 12.2 8.5 19.1 11.2 17.8 8.1 11.1 14.6 11.1 Z"})});function VC(){const o=Rv(window.location.hash),e=ce.useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches),[i,s]=ce.useState(o?.page??"about"),[u,f]=ce.useState(()=>vl(o?.page??"about")),[d,h]=ce.useState(!!o||e.current),[g,m]=ce.useState(!o&&!e.current),[S,_]=ce.useState(!1),[v,E]=ce.useState(!1),[R,U]=ce.useState(!1),[x,M]=ce.useState(!1),[D,z]=ce.useState(o?.caseId??Qn[0].id),[L,O]=ce.useState(la),[P,y]=ce.useState(""),[w,tt]=ce.useState(!1),[k,Y]=ce.useState(()=>document.documentElement.dataset.theme==="dark"?"dark":"light"),$=ce.useRef({page:i,focus:u,entered:d});$.current={page:i,focus:u,entered:d};const lt=ce.useRef(i);lt.current=i;const H=ce.useRef(R);H.current=R;const nt=ce.useRef(D);nt.current=D;const q=ce.useRef(null),X=ce.useRef(null),ft=ce.useRef(null),J=ce.useRef(null),ut=ce.useRef(0),Et=ce.useRef({onFrame:()=>{},onOpen:()=>{},onStep:()=>{},onFail:()=>{}}),qt=ce.useRef({enter:()=>{},go:(wt,mt)=>{},step:wt=>{}});function re(){$.current.entered||(_(!0),window.setTimeout(()=>{m(!1),h(!0)},e.current?0:420))}function C(wt,mt){window.clearTimeout(ut.current),U(!1);const Ct=mt??vl(wt),se=()=>{s(wt),f(Ct);const de=wt==="practice"?`#practice/${nt.current}`:`#${wt}`;history.replaceState(null,"",de)};if(wt===lt.current){f(Ct);return}if(e.current){se();return}E(!0),ut.current=window.setTimeout(()=>{se(),requestAnimationFrame(()=>requestAnimationFrame(()=>E(!1)))},200)}function j(wt){U(!1);const mt=lt.current;if(mt==="practice"){z(se=>{const de=Qn.findIndex(Ce=>Ce.id===se),qe=Math.max(0,Math.min(Qn.length-1,de+wt)),De=Qn[qe].id;return history.replaceState(null,"",`#practice/${De}`),De});return}if(mt!=="works"&&mt!=="about")return;const Ct=mt==="works"?Al.length:tp.length;f(se=>{const de=la()?0:-1;return mt==="works"&&wt>0&&se===Ct-1?de:Math.max(de,Math.min(Ct-1,se+wt))})}qt.current={enter:re,go:C,step:j},Et.current.onFrame=(wt,mt)=>f(mt),Et.current.onOpen=(wt,mt)=>{if(wt!=="work")return;const Ct=Al[mt]?.dest;Ct&&(Ct.caseId&&(nt.current=Ct.caseId,z(Ct.caseId)),C(Ct.page,Ct.focus))},Et.current.onStep=wt=>j(wt),Et.current.onFail=()=>{M(!0),h(!0),m(!1)},ce.useEffect(()=>{const wt=q.current,mt=X.current,Ct=ft.current;if(!wt||!mt||!Ct||x)return;const se=HC(wt,mt,Ct,$,Et);return()=>se.dispose()},[x]),ce.useEffect(()=>{const wt=()=>{const mt=Rv(window.location.hash);mt&&(s(mt.page),h(!0),m(!1),mt.caseId&&z(mt.caseId),f(vl(mt.page)))};return window.addEventListener("hashchange",wt),()=>window.removeEventListener("hashchange",wt)},[]),ce.useEffect(()=>{const wt=Ct=>{const se=Ct.target?.tagName;if(!(se==="INPUT"||se==="TEXTAREA"||se==="SELECT")){if(!$.current.entered){(Ct.key==="Enter"||Ct.key===" ")&&(Ct.preventDefault(),qt.current.enter());return}if(Ct.key==="Escape"){if(H.current){_t();return}$.current.page==="practice"||$.current.page==="contact"?qt.current.go("about"):f(vl($.current.page));return}(Ct.key==="ArrowRight"||Ct.key==="ArrowDown")&&qt.current.step(1),(Ct.key==="ArrowLeft"||Ct.key==="ArrowUp")&&qt.current.step(-1)}},mt=()=>O(la());return window.addEventListener("keydown",wt),window.addEventListener("resize",mt),()=>{window.removeEventListener("keydown",wt),window.removeEventListener("resize",mt)}},[]),ce.useEffect(()=>{document.body.classList.toggle("fine",window.matchMedia("(pointer: fine)").matches&&!x),document.body.classList.toggle("fallback",x);const wt=se=>{J.current?.style.setProperty("--x",`${se.clientX}px`),J.current?.style.setProperty("--y",`${se.clientY}px`),tt(!0)},mt=()=>J.current?.classList.add("click"),Ct=()=>J.current?.classList.remove("click");return window.addEventListener("pointermove",wt),window.addEventListener("pointerdown",mt),window.addEventListener("pointerup",Ct),()=>{document.body.classList.remove("fine","fallback"),window.removeEventListener("pointermove",wt),window.removeEventListener("pointerdown",mt),window.removeEventListener("pointerup",Ct)}},[x]),ce.useEffect(()=>{d&&y(i==="works"?u<0?"Overview of the work":Al[u]?.name??"Works":i==="about"?u<0?"About":tp[u]??"About":i==="practice"?Qn.find(wt=>wt.id===D)?.title??"Practice":"Contact")},[d,i,u,D]);function _t(){U(!1)}function Rt(wt){document.documentElement.dataset.theme=wt,document.documentElement.style.colorScheme=wt,document.querySelector('meta[name="theme-color"]')?.setAttribute("content",wt==="dark"?"#141414":"#F5F5F5");try{localStorage.setItem("ankit-theme",wt)}catch{}Y(wt)}const At=bv.find(wt=>wt.id===i)?.title??"About",Ht=Qn.find(wt=>wt.id===D)??Qn[0];return W.jsxs("div",{className:x?"gallery failed":"gallery",children:[W.jsx("canvas",{ref:q,className:"scene","aria-hidden":x}),W.jsxs("svg",{ref:ft,className:"sel","aria-hidden":"true",children:[W.jsx("polygon",{id:"sel-hover",points:""}),W.jsx("polygon",{id:"sel-box",points:""})]}),W.jsx("div",{ref:X,className:"labels"}),W.jsx("div",{className:v?"veil on":"veil","aria-hidden":"true"}),W.jsxs("button",{className:"brand",type:"button",onClick:()=>C("about",vl("about")),children:["Ankit Sharma ",W.jsxs("span",{children:["/ ",At]})]}),W.jsxs("a",{className:d&&(i==="about"||i==="contact")?"mail on":"mail",href:`mailto:${ca}`,children:[W.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[W.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),W.jsx("path",{d:"m4 7 8 6 8-6"})]}),W.jsx("span",{className:"sr",children:"Email Ankit Sharma"})]}),W.jsx("p",{className:"sr","aria-live":"polite",children:P}),W.jsx(YC,{}),x?W.jsx(qC,{}):null,W.jsx(XC,{open:d&&i==="practice"&&!x,studyId:Ht.id,onPick:wt=>{z(wt),history.replaceState(null,"",`#practice/${wt}`)}}),W.jsx(WC,{open:d&&i==="contact"&&!x}),W.jsxs("aside",{className:R?"note on":"note","aria-label":"How this works",children:[W.jsx("span",{className:"env-back","aria-hidden":"true"}),W.jsx("div",{className:"slot",children:W.jsxs("div",{className:"letter",children:[W.jsx("h2",{children:"How this works"}),L?W.jsxs("p",{children:[W.jsx("b",{children:"Drag"})," left or right to move from frame to frame. ",W.jsx("b",{children:"Tap"})," a frame to bring it forward."]}):W.jsxs(W.Fragment,{children:[W.jsxs("p",{children:[W.jsx("b",{children:"Scroll"})," or use the ",W.jsx("b",{children:"arrow keys"})," to walk from frame to frame."]}),W.jsxs("p",{children:[W.jsx("b",{children:"Click"})," a frame to step up to it. ",W.jsx("b",{children:"Drag"})," to look around, ",W.jsx("b",{children:"Esc"})," to step back."]})]}),W.jsxs("p",{children:[W.jsx("b",{children:"Open"})," under a frame reads that piece of the practice."]}),W.jsxs("div",{className:"sign",children:[W.jsxs("div",{children:["Ankit Sharma",W.jsx("span",{children:Ga})]}),W.jsx("span",{className:"mark","aria-hidden":"true",children:"A"})]})]})}),W.jsx("div",{className:"env-front",children:W.jsx("button",{className:"note-ok",type:"button",onClick:_t,children:"Got it"})})]}),W.jsx("nav",{className:"dock","aria-label":"Sections",children:W.jsxs("div",{className:"bar",children:[bv.map(wt=>W.jsx("button",{className:"tab",type:"button","aria-current":i===wt.id?"page":void 0,onClick:()=>C(wt.id),children:wt.title},wt.id)),W.jsx("span",{className:"sep","aria-hidden":"true"}),W.jsx("button",{className:"help",type:"button","aria-label":"How this works",onClick:()=>U(wt=>!wt),children:"?"}),W.jsx("button",{className:"help theme",type:"button","aria-pressed":k==="dark","aria-label":k==="dark"?"Switch to light mode":"Switch to dark mode",onClick:()=>Rt(k==="dark"?"light":"dark"),children:k==="dark"?"Light":"Dark"})]})}),g?W.jsx(kC,{leaving:S,onEnter:re}):null,d&&!x?W.jsxs("div",{ref:J,className:w?"cur you on":"cur you","aria-hidden":"true",children:[Wp,W.jsx("b",{children:"You"})]}):null]})}function kC({onEnter:o,leaving:e}){const[i,s]=ce.useState({w:0,h:0,show:!1}),[u,f]=ce.useState(""),[d,h]=ce.useState(""),[g,m]=ce.useState("name"),[S,_]=ce.useState({x:24,y:36}),[v,E]=ce.useState({x:0,y:0,on:!1}),[R,U]=ce.useState(!1),[x,M]=ce.useState(5),D=ce.useRef([]),z=ce.useRef(o);z.current=o,ce.useEffect(()=>{let O=5;const P=window.setInterval(()=>{if(O-=1,O<=0){window.clearInterval(P),z.current();return}M(O)},1e3);return()=>window.clearInterval(P)},[]),ce.useEffect(()=>{const O=window.matchMedia("(prefers-reduced-motion: reduce)").matches,P=Math.min(window.innerWidth*.78,920),y=Math.min(Math.max(220,window.innerHeight*.38),380),w=(window.innerWidth-P)/2,tt=(window.innerHeight-y)/2-8,k=(H,nt)=>{D.current.push(window.setTimeout(nt,H))};if(O){s({w:P,h:y,show:!0}),f("Ankit Sharma"),h(Ga),m("none"),_({x:window.innerWidth*.62,y:window.innerHeight*.58});return}_({x:w,y:tt}),k(240,()=>s({w:0,h:0,show:!0}));const Y=performance.now()+320;let $=0;const lt=H=>{const nt=Math.min(1,(H-Y)/680),q=1-(1-nt)**3;s({w:P*q,h:y*q,show:!0}),_({x:w+P*q,y:tt+y*q}),nt<1&&($=requestAnimationFrame(lt))};return k(320,()=>{$=requestAnimationFrame(lt)}),k(1120,()=>{m("name"),TS("Ankit Sharma",38,f,D.current,()=>{m("role"),TS(Ga,26,h,D.current,()=>{m("none"),U(!0),_({x:window.innerWidth/2,y:window.innerHeight/2}),k(180,()=>U(!1))})})}),()=>{cancelAnimationFrame($),D.current.forEach(H=>window.clearTimeout(H))}},[]);const L=`${Math.round(i.w)} × ${Math.round(i.h)}`;return W.jsxs("div",{className:e?"intro out":"intro",onClick:o,onPointerMove:O=>E({x:O.clientX,y:O.clientY,on:!0}),children:[W.jsxs("div",{className:i.show?"iframe show":"iframe",style:{width:i.w,height:i.h},"aria-hidden":"true",children:[W.jsx("span",{className:"flabel",children:"Ankit Sharma"}),W.jsx("i",{className:"hd-abs tl"}),W.jsx("i",{className:"hd-abs tr"}),W.jsx("i",{className:"hd-abs bl"}),W.jsx("i",{className:"hd-abs br"}),W.jsxs("div",{className:"itext",children:[W.jsxs("strong",{children:[u,g==="name"?W.jsx("i",{className:"caret"}):null]}),W.jsxs("em",{children:[d,g==="role"?W.jsx("i",{className:"caret"}):null]})]}),i.show?W.jsx("span",{className:"isize",children:L}):null]}),W.jsxs("div",{className:R?"cur ankit click":"cur ankit on",style:{"--x":`${S.x}px`,"--y":`${S.y}px`},children:[Wp,W.jsx("b",{children:"Ankit"})]}),W.jsxs("div",{className:v.on?"cur you on":"cur you",style:{"--x":`${v.x||window.innerWidth*.72}px`,"--y":`${v.y||window.innerHeight*.7}px`},children:[Wp,W.jsx("b",{children:"You"})]}),W.jsx("button",{className:"skip",type:"button","aria-label":`About opens in ${x} seconds`,onClick:O=>{O.stopPropagation(),o()},children:x})]})}function TS(o,e,i,s,u){let f=0;const d=()=>{f+=1,i(o.slice(0,f)),f<o.length?s.push(window.setTimeout(d,e)):u()};s.push(window.setTimeout(d,e))}function XC({open:o,studyId:e,onPick:i}){const s=Qn.find(d=>d.id===e)??Qn[0],u=Qn.findIndex(d=>d.id===s.id),f=Qn[u+1];return W.jsxs("section",{className:o?"panel on":"panel","aria-label":"Practice",hidden:!o,children:[W.jsx("span",{className:"flabel",children:"Practice"}),W.jsx("i",{className:"hd-abs tl"}),W.jsx("i",{className:"hd-abs tr"}),W.jsx("i",{className:"hd-abs bl"}),W.jsx("i",{className:"hd-abs br"}),W.jsxs("div",{className:"cs",children:[W.jsxs("aside",{className:"idx",children:[W.jsxs("div",{className:"idx-head",children:[W.jsx("h2",{children:"Practice"}),W.jsx("p",{children:"Work you can put on a release checklist."})]}),W.jsx("ul",{className:"list",children:Qn.map(d=>W.jsx("li",{children:W.jsxs("button",{className:"it",type:"button","aria-current":d.id===s.id,onClick:()=>i(d.id),children:[W.jsx("span",{className:"n",children:d.n}),W.jsxs("span",{children:[W.jsx("b",{children:d.title}),W.jsx("small",{children:d.small})]})]})},d.id))})]}),W.jsx("div",{className:"view",children:W.jsxs("article",{className:"case",children:[W.jsxs("div",{className:"eyebrow",children:["Case ",s.n," ",W.jsx("i",{children:s.small})]}),W.jsx("h1",{children:s.title}),W.jsx("p",{className:"lede",children:s.lede}),W.jsx("p",{className:"intro-copy",children:s.intro}),W.jsx("dl",{className:"facts",children:s.facts.map(d=>W.jsxs("div",{children:[W.jsx("dt",{children:d.dt}),W.jsxs("dd",{children:[d.dd,d.small?W.jsx("small",{children:d.small}):null]})]},d.dt))}),W.jsxs("section",{className:"blk",children:[W.jsx("h3",{children:"The work"}),W.jsxs("div",{children:[W.jsx("ul",{className:"pts",children:s.points.map(d=>W.jsx("li",{children:d},d))}),W.jsx("div",{className:"chips",children:s.chips.map(d=>W.jsx("span",{className:"chip",children:d},d))})]})]}),W.jsxs("div",{className:"close-row",children:[W.jsx("p",{children:s.close}),f?W.jsxs("button",{className:"btn",type:"button",onClick:()=>i(f.id),children:["Next · ",f.title]}):W.jsx("a",{className:"btn dark",href:`mailto:${ca}`,children:"Email Ankit"})]}),W.jsx("div",{className:"faq",children:AS.map(d=>W.jsxs("details",{children:[W.jsx("summary",{children:d.q}),W.jsx("p",{children:d.a})]},d.q))})]})})]})]})}function WC({open:o}){const[e,i]=ce.useState("time"),s=ce.useRef(dE(8)).current,[u,f]=ce.useState(s[0]??""),[d,h]=ce.useState(Av[0]),[g,m]=ce.useState(""),[S,_]=ce.useState(""),[v,E]=ce.useState(""),[R,U]=ce.useState(""),[x,M]=ce.useState(""),D=ce.useRef(null);ce.useEffect(()=>{const O=D.current;if(!O||!o)return;const P=O.querySelector(`[data-v="${e}"]`),y=O.querySelector(".seg-thumb");!P||!y||(y.style.width=`${P.offsetWidth}px`,y.style.transform=`translateX(${P.offsetLeft}px)`)},[e,o]);function z(){const P=`Hello Ankit,

I would like to talk on ${u?`${Ac(u,{weekday:"long",day:"numeric",month:"long"})} at ${d} IST`:d}.

Nothing is booked until this email is sent.
`;window.location.href=`mailto:${ca}?subject=${encodeURIComponent("A time to talk")}&body=${encodeURIComponent(P)}`}function L(O){if(O.preventDefault(),!g.trim()){M("Add your name.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(S)){M("Add an email like name@site.com.");return}if(!v){M("Pick what you need.");return}M("");const P=`Name: ${g.trim()}
Email: ${S.trim()}
Need: ${v}

${R.trim()}`;window.location.href=`mailto:${ca}?subject=${encodeURIComponent(`Note from ${g.trim()}`)}&body=${encodeURIComponent(P)}`}return W.jsxs("section",{className:o?"panel on":"panel","aria-label":"Contact",hidden:!o,children:[W.jsx("span",{className:"flabel",children:"Contact"}),W.jsx("i",{className:"hd-abs tl"}),W.jsx("i",{className:"hd-abs tr"}),W.jsx("i",{className:"hd-abs bl"}),W.jsx("i",{className:"hd-abs br"}),W.jsxs("div",{className:"c-scroll",children:[W.jsxs("div",{className:"c-head",children:[W.jsxs("div",{children:[W.jsx("h2",{children:"Have a release to clear?"}),W.jsx("p",{children:"Consultations, pre-release clearance, or a Python sprint. Suggest a time, or send a note."})]}),W.jsx("a",{className:"mail-inline",href:`mailto:${ca}`,children:ca})]}),W.jsx("div",{className:"mode",children:W.jsxs("div",{className:"seg",ref:D,role:"tablist","aria-label":"How to get in touch",children:[W.jsx("span",{className:"seg-thumb","aria-hidden":"true"}),W.jsx("button",{type:"button",role:"tab","data-v":"time","aria-selected":e==="time",onClick:()=>i("time"),children:"Suggest a time"}),W.jsx("button",{type:"button",role:"tab","data-v":"note","aria-selected":e==="note",onClick:()=>i("note"),children:"Send a note"})]})}),e==="time"?W.jsxs("div",{className:"time-pane",children:[W.jsx("div",{className:"days",children:s.map(O=>W.jsxs("button",{className:"day",type:"button","aria-pressed":O===u,onClick:()=>f(O),children:[Ac(O,{weekday:"short"}),W.jsx("small",{children:Ac(O,{day:"numeric",month:"short"})})]},O))}),W.jsx("h3",{children:"Time, India Standard Time"}),W.jsx("div",{className:"times",children:Av.map(O=>W.jsx("button",{className:"time",type:"button","aria-pressed":O===d,onClick:()=>h(O),children:O},O))}),W.jsx("button",{className:"send",type:"button",onClick:z,children:"Email this time"}),W.jsxs("p",{className:"hint",children:["This opens your email to ",ca,". Nothing is held on a calendar until you send it. Replies usually land within 48 hours."]})]}):W.jsxs("form",{className:"note-pane",onSubmit:L,children:[W.jsxs("div",{className:"fields",children:[W.jsxs("div",{className:"field",children:[W.jsx("label",{htmlFor:"note-name",children:"Your name"}),W.jsx("input",{id:"note-name",value:g,onChange:O=>m(O.target.value),autoComplete:"name",maxLength:80})]}),W.jsxs("div",{className:"field",children:[W.jsx("label",{htmlFor:"note-email",children:"Your email"}),W.jsx("input",{id:"note-email",value:S,onChange:O=>_(O.target.value),autoComplete:"email",inputMode:"email",maxLength:120})]}),W.jsxs("div",{children:[W.jsx("span",{className:"legend",children:"What do you need"}),W.jsx("div",{className:"needs",style:{marginTop:8},children:uE.map(O=>W.jsx("button",{className:"need",type:"button","aria-pressed":v===O,onClick:()=>E(O),children:O},O))})]}),W.jsxs("div",{className:"field",children:[W.jsx("label",{htmlFor:"note-body",children:"About the release"}),W.jsx("textarea",{id:"note-body",value:R,onChange:O=>U(O.target.value),maxLength:800,placeholder:"What is shipping, and what is in the way"})]})]}),x?W.jsx("p",{className:"err",children:x}):null,W.jsx("button",{className:"send",type:"submit",children:"Send note"}),W.jsx("p",{className:"hint",children:"The note opens in your email app, addressed to Ankit. Pune, India."})]})]})]})}function qC(){return W.jsxs("main",{className:"fallback",children:[W.jsx("img",{className:"hero-img",src:"/portrait.jpg",alt:"Illustrated portrait of Ankit Sharma"}),W.jsx("h1",{children:"Ankit Sharma"}),W.jsxs("p",{className:"role",children:[Ga," · OSS compliance · Pune"]}),W.jsx("p",{children:"This browser could not start the 3D gallery. The same work is here as a page."}),W.jsxs("section",{children:[W.jsx("h2",{children:"About"}),W.jsxs("p",{children:["Ankit Sharma is a ",Ga," at Amdocs, based in Pune. For more than a decade he has practiced open-source compliance — Black Duck Protex, Black Duck Hub, Code Centre, and FOSSology — turning license risk into something a release can ship."]}),W.jsx("p",{children:"“The best compliance review is the one developers don’t dread.”"})]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Experience"}),bc.map(o=>W.jsxs("article",{children:[W.jsx("h3",{children:o.title}),W.jsxs("p",{className:"quiet",children:[o.company," · ",o.when]}),W.jsx("p",{children:o.body})]},o.company))]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Practice"}),Qn.map(o=>W.jsxs("article",{children:[W.jsx("h3",{children:o.title}),W.jsx("p",{children:o.intro})]},o.id)),W.jsx("ol",{children:Yp.map(o=>W.jsxs("li",{children:[W.jsxs("b",{children:[o.title,"."]})," ",o.body]},o.n))})]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Off the desk"}),bS.map(o=>W.jsxs("article",{children:[W.jsx("h3",{children:o.title}),W.jsx("p",{children:o.body})]},o.title))]}),W.jsxs("section",{children:[W.jsx("h2",{children:"Contact"}),W.jsx("p",{children:W.jsx("a",{href:`mailto:${ca}`,children:ca})}),W.jsx("p",{className:"quiet",children:"Pune, India · replies within 48 hours"})]})]})}function YC(){return W.jsxs("div",{className:"sr",children:[W.jsxs("h1",{children:["Ankit Sharma, ",Ga]}),W.jsxs("p",{children:["Open-source compliance, Python, and AI-assisted review. Pune, India. ",ca,"."]}),Al.map(o=>W.jsxs("p",{children:[o.name,". ",o.body]},o.name)),Qn.map(o=>W.jsxs("p",{children:[o.title,". ",o.intro]},o.id)),AS.map(o=>W.jsxs("p",{children:[o.q," ",o.a]},o.q))]})}function ZC(){return W.jsx(VC,{})}oE.createRoot(document.getElementById("root")).render(W.jsx(ce.StrictMode,{children:W.jsx(ZC,{})}));
