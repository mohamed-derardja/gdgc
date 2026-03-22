var e=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,ee||(ee=!0,C());else{var t=n(l);t!==null&&se(x,t.startTime-e)}}var ee=!1,te=-1,S=5,ne=-1;function re(){return g?!0:!(e.unstable_now()-ne<S)}function ie(){if(g=!1,ee){var t=e.unstable_now();ne=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&se(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?C():ee=!1}}}var C;if(typeof y==`function`)C=function(){y(ie)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,oe=ae.port2;ae.port1.onmessage=ie,C=function(){oe.postMessage(null)}}else C=function(){_(ie,0)};function se(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):S=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,se(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,C()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var ee=Array.isArray;function te(){}var S={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function re(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return re(e.type,t,e.props)}function C(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ae(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var oe=/\/+/g;function se(e,t){return typeof e==`object`&&e&&e.key!=null?ae(``+e.key):t.toString(36)}function ce(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(te,te):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function le(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,le(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+se(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(oe,`$&/`)+`/`),le(o,r,i,``,function(e){return e})):o!=null&&(C(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(oe,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+se(a,u),c+=le(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+se(a,u++),c+=le(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return le(ce(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ue(e,t,n){if(e==null)return e;var r=[],i=0;return le(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function de(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var w=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},T={map:ue,forEach:function(e,t,n){ue(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ue(e,function(){t++}),t},toArray:function(e){return ue(e,function(e){return e})||[]},only:function(e){if(!C(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=T,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ne.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return re(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ne.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return re(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=C,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:de}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=S.T,n={};S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(te,w)}catch(e){w(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}},e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.2.4`})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=i();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var a={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},o=Symbol.for(`react.portal`);function s(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return s(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=a.p;try{if(c.T=null,a.p=2,e)return e()}finally{c.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??a.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=l(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else a.d.m(e)},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.2.4`})),o=e(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=n(),r=i(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),te=Symbol.for(`react.context`),S=Symbol.for(`react.forward_ref`),ne=Symbol.for(`react.suspense`),re=Symbol.for(`react.suspense_list`),ie=Symbol.for(`react.memo`),C=Symbol.for(`react.lazy`),ae=Symbol.for(`react.activity`),oe=Symbol.for(`react.memo_cache_sentinel`),se=Symbol.iterator;function ce(e){return typeof e!=`object`||!e?null:(e=se&&e[se]||e[`@@iterator`],typeof e==`function`?e:null)}var le=Symbol.for(`react.client.reference`);function ue(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===le?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case ne:return`Suspense`;case re:return`SuspenseList`;case ae:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case te:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case S:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ie:return t=e.displayName||null,t===null?ue(e.type)||`Memo`:t;case C:t=e._payload,e=e._init;try{return ue(e(t))}catch{}}return null}var de=Array.isArray,w=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fe={pending:!1,data:null,method:null,action:null},pe=[],me=-1;function he(e){return{current:e}}function E(e){0>me||(e.current=pe[me],pe[me]=null,me--)}function D(e,t){me++,pe[me]=e.current,e.current=t}var ge=he(null),_e=he(null),ve=he(null),ye=he(null);function be(e,t){switch(D(ve,t),D(_e,e),D(ge,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}E(ge),D(ge,e)}function xe(){E(ge),E(_e),E(ve)}function Se(e){e.memoizedState!==null&&D(ye,e);var t=ge.current,n=Hd(t,e.type);t!==n&&(D(_e,e),D(ge,n))}function Ce(e){_e.current===e&&(E(ge),E(_e)),ye.current===e&&(E(ye),Qf._currentValue=fe)}var we,Te;function Ee(e){if(we===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);we=t&&t[1]||``,Te=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+we+e+Te}var De=!1;function Oe(e,t){if(!e||De)return``;De=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,`props`,{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,`name`,{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{De=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ee(n):``}function ke(e,t){switch(e.tag){case 26:case 27:case 5:return Ee(e.type);case 16:return Ee(`Lazy`);case 13:return e.child!==t&&t!==null?Ee(`Suspense Fallback`):Ee(`Suspense`);case 19:return Ee(`SuspenseList`);case 0:case 15:return Oe(e.type,!1);case 11:return Oe(e.type.render,!1);case 1:return Oe(e.type,!0);case 31:return Ee(`Activity`);default:return``}}function Ae(e){try{var t=``,n=null;do t+=ke(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var je=Object.prototype.hasOwnProperty,Me=t.unstable_scheduleCallback,Ne=t.unstable_cancelCallback,Pe=t.unstable_shouldYield,Fe=t.unstable_requestPaint,Ie=t.unstable_now,Le=t.unstable_getCurrentPriorityLevel,Re=t.unstable_ImmediatePriority,ze=t.unstable_UserBlockingPriority,Be=t.unstable_NormalPriority,Ve=t.unstable_LowPriority,He=t.unstable_IdlePriority,Ue=t.log,We=t.unstable_setDisableYieldValue,Ge=null,Ke=null;function qe(e){if(typeof Ue==`function`&&We(e),Ke&&typeof Ke.setStrictMode==`function`)try{Ke.setStrictMode(Ge,e)}catch{}}var Je=Math.clz32?Math.clz32:Ze,Ye=Math.log,Xe=Math.LN2;function Ze(e){return e>>>=0,e===0?32:31-(Ye(e)/Xe|0)|0}var Qe=256,$e=262144,et=4194304;function tt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function nt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=tt(n))):i=tt(o):i=tt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=tt(n))):i=tt(o)):i=tt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function rt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function it(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function at(){var e=et;return et<<=1,!(et&62914560)&&(et=4194304),e}function ot(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function st(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ct(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Je(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&lt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function lt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Je(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function ut(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Je(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function dt(e,t){var n=t&-t;return n=n&42?1:ft(n),(n&(e.suspendedLanes|t))===0?n:0}function ft(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function pt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function mt(){var e=T.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function ht(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var gt=Math.random().toString(36).slice(2),_t=`__reactFiber$`+gt,vt=`__reactProps$`+gt,yt=`__reactContainer$`+gt,bt=`__reactEvents$`+gt,xt=`__reactListeners$`+gt,St=`__reactHandles$`+gt,Ct=`__reactResources$`+gt,wt=`__reactMarker$`+gt;function Tt(e){delete e[_t],delete e[vt],delete e[bt],delete e[xt],delete e[St]}function Et(e){var t=e[_t];if(t)return t;for(var n=e.parentNode;n;){if(t=n[yt]||n[_t]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[_t])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function Dt(e){if(e=e[_t]||e[yt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ot(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function kt(e){var t=e[Ct];return t||=e[Ct]={hoistableStyles:new Map,hoistableScripts:new Map},t}function O(e){e[wt]=!0}var At=new Set,jt={};function Mt(e,t){Nt(e,t),Nt(e+`Capture`,t)}function Nt(e,t){for(jt[e]=t,e=0;e<t.length;e++)At.add(t[e])}var Pt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Ft={},It={};function Lt(e){return je.call(It,e)?!0:je.call(Ft,e)?!1:Pt.test(e)?It[e]=!0:(Ft[e]=!0,!1)}function Rt(e,t,n){if(Lt(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function zt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Bt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Vt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Ht(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Ut(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wt(e){if(!e._valueTracker){var t=Ht(e)?`checked`:`value`;e._valueTracker=Ut(e,t,``+e[t])}}function Gt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Ht(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Kt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var qt=/[\n"\\]/g;function Jt(e){return e.replace(qt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Yt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Vt(t)):e.value!==``+Vt(t)&&(e.value=``+Vt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Zt(e,o,Vt(n)):Zt(e,o,Vt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Vt(s):e.removeAttribute(`name`)}function Xt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Wt(e);return}n=n==null?``:``+Vt(n),t=t==null?n:``+Vt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Wt(e)}function Zt(e,t,n){t===`number`&&Kt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Qt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Vt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function $t(e,t,n){if(t!=null&&(t=``+Vt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Vt(n)}function en(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(de(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=Vt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Wt(e)}function tn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var nn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function rn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||nn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function an(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&rn(e,i,r)}else for(var a in t)t.hasOwnProperty(a)&&rn(e,a,t[a])}function on(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var sn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),cn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ln(e){return cn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function un(){}var dn=null;function fn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pn=null,mn=null;function hn(e){var t=Dt(e);if(t&&(e=t.stateNode)){var n=e[vt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Yt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Jt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[vt]||null;if(!i)throw Error(s(90));Yt(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Gt(r)}break a;case`textarea`:$t(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Qt(e,!!n.multiple,t,!1)}}}var gn=!1;function _n(e,t,n){if(gn)return e(t,n);gn=!0;try{return e(t)}finally{if(gn=!1,(pn!==null||mn!==null)&&(bu(),pn&&(t=pn,e=mn,mn=pn=null,hn(t),e)))for(t=0;t<e.length;t++)hn(e[t])}}function vn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[vt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var yn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),bn=!1;if(yn)try{var xn={};Object.defineProperty(xn,`passive`,{get:function(){bn=!0}}),window.addEventListener(`test`,xn,xn),window.removeEventListener(`test`,xn,xn)}catch{bn=!1}var Sn=null,Cn=null,wn=null;function Tn(){if(wn)return wn;var e,t=Cn,n=t.length,r,i=`value`in Sn?Sn.value:Sn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return wn=i.slice(e,1<r?1-r:void 0)}function En(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Dn(){return!0}function On(){return!1}function kn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Dn:On,this.isPropagationStopped=On,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Dn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Dn)},persist:function(){},isPersistent:Dn}),t}var An={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jn=kn(An),Mn=h({},An,{view:0,detail:0}),Nn=kn(Mn),Pn,Fn,In,Ln=h({},Mn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==In&&(In&&e.type===`mousemove`?(Pn=e.screenX-In.screenX,Fn=e.screenY-In.screenY):Fn=Pn=0,In=e),Pn)},movementY:function(e){return`movementY`in e?e.movementY:Fn}}),Rn=kn(Ln),zn=kn(h({},Ln,{dataTransfer:0})),Bn=kn(h({},Mn,{relatedTarget:0})),Vn=kn(h({},An,{animationName:0,elapsedTime:0,pseudoElement:0})),Hn=kn(h({},An,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Un=kn(h({},An,{data:0})),Wn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Gn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Kn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function qn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Kn[e])?!!t[e]:!1}function Jn(){return qn}var Yn=kn(h({},Mn,{key:function(e){if(e.key){var t=Wn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=En(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Gn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jn,charCode:function(e){return e.type===`keypress`?En(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?En(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Xn=kn(h({},Ln,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Zn=kn(h({},Mn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jn})),Qn=kn(h({},An,{propertyName:0,elapsedTime:0,pseudoElement:0})),$n=kn(h({},Ln,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),er=kn(h({},An,{newState:0,oldState:0})),tr=[9,13,27,32],nr=yn&&`CompositionEvent`in window,rr=null;yn&&`documentMode`in document&&(rr=document.documentMode);var ir=yn&&`TextEvent`in window&&!rr,ar=yn&&(!nr||rr&&8<rr&&11>=rr),or=` `,sr=!1;function cr(e,t){switch(e){case`keyup`:return tr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function lr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var ur=!1;function dr(e,t){switch(e){case`compositionend`:return lr(t);case`keypress`:return t.which===32?(sr=!0,or):null;case`textInput`:return e=t.data,e===or&&sr?null:e;default:return null}}function fr(e,t){if(ur)return e===`compositionend`||!nr&&cr(e,t)?(e=Tn(),wn=Cn=Sn=null,ur=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ar&&t.locale!==`ko`?null:t.data;default:return null}}var pr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!pr[e.type]:t===`textarea`}function hr(e,t,n,r){pn?mn?mn.push(r):mn=[r]:pn=r,t=Ed(t,`onChange`),0<t.length&&(n=new jn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var gr=null,_r=null;function vr(e){yd(e,0)}function yr(e){if(Gt(Ot(e)))return e}function br(e,t){if(e===`change`)return t}var xr=!1;if(yn){var Sr;if(yn){var Cr=`oninput`in document;if(!Cr){var wr=document.createElement(`div`);wr.setAttribute(`oninput`,`return;`),Cr=typeof wr.oninput==`function`}Sr=Cr}else Sr=!1;xr=Sr&&(!document.documentMode||9<document.documentMode)}function Tr(){gr&&(gr.detachEvent(`onpropertychange`,Er),_r=gr=null)}function Er(e){if(e.propertyName===`value`&&yr(_r)){var t=[];hr(t,_r,e,fn(e)),_n(vr,t)}}function Dr(e,t,n){e===`focusin`?(Tr(),gr=t,_r=n,gr.attachEvent(`onpropertychange`,Er)):e===`focusout`&&Tr()}function Or(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return yr(_r)}function kr(e,t){if(e===`click`)return yr(t)}function Ar(e,t){if(e===`input`||e===`change`)return yr(t)}function jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Mr=typeof Object.is==`function`?Object.is:jr;function Nr(e,t){if(Mr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!je.call(t,i)||!Mr(e[i],t[i]))return!1}return!0}function Pr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Fr(e,t){var n=Pr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Pr(n)}}function Ir(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ir(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Lr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Kt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Kt(e.document)}return t}function Rr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var zr=yn&&`documentMode`in document&&11>=document.documentMode,Br=null,Vr=null,Hr=null,Ur=!1;function Wr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ur||Br==null||Br!==Kt(r)||(r=Br,`selectionStart`in r&&Rr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Hr&&Nr(Hr,r)||(Hr=r,r=Ed(Vr,`onSelect`),0<r.length&&(t=new jn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Br)))}function Gr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Kr={animationend:Gr(`Animation`,`AnimationEnd`),animationiteration:Gr(`Animation`,`AnimationIteration`),animationstart:Gr(`Animation`,`AnimationStart`),transitionrun:Gr(`Transition`,`TransitionRun`),transitionstart:Gr(`Transition`,`TransitionStart`),transitioncancel:Gr(`Transition`,`TransitionCancel`),transitionend:Gr(`Transition`,`TransitionEnd`)},qr={},Jr={};yn&&(Jr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Kr.animationend.animation,delete Kr.animationiteration.animation,delete Kr.animationstart.animation),`TransitionEvent`in window||delete Kr.transitionend.transition);function Yr(e){if(qr[e])return qr[e];if(!Kr[e])return e;var t=Kr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Jr)return qr[e]=t[n];return e}var Xr=Yr(`animationend`),Zr=Yr(`animationiteration`),Qr=Yr(`animationstart`),$r=Yr(`transitionrun`),ei=Yr(`transitionstart`),ti=Yr(`transitioncancel`),ni=Yr(`transitionend`),ri=new Map,ii=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ii.push(`scrollEnd`);function ai(e,t){ri.set(e,t),Mt(t,[e])}var oi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},si=[],ci=0,li=0;function ui(){for(var e=ci,t=li=ci=0;t<e;){var n=si[t];si[t++]=null;var r=si[t];si[t++]=null;var i=si[t];si[t++]=null;var a=si[t];if(si[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&mi(n,i,a)}}function di(e,t,n,r){si[ci++]=e,si[ci++]=t,si[ci++]=n,si[ci++]=r,li|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function fi(e,t,n,r){return di(e,t,n,r),hi(e)}function pi(e,t){return di(e,null,null,t),hi(e)}function mi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Je(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function hi(e){if(50<du)throw du=0,fu=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var gi={};function _i(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(e,t,n,r){return new _i(e,t,n,r)}function yi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function bi(e,t){var n=e.alternate;return n===null?(n=vi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function xi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Si(e,t,n,r,i,a){var o=0;if(r=e,typeof e==`function`)yi(e)&&(o=1);else if(typeof e==`string`)o=Uf(e,n,ge.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case ae:return e=vi(31,n,t,i),e.elementType=ae,e.lanes=a,e;case y:return Ci(n.children,i,a,t);case b:o=8,i|=24;break;case x:return e=vi(12,n,t,i|2),e.elementType=x,e.lanes=a,e;case ne:return e=vi(13,n,t,i),e.elementType=ne,e.lanes=a,e;case re:return e=vi(19,n,t,i),e.elementType=re,e.lanes=a,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case te:o=10;break a;case ee:o=9;break a;case S:o=11;break a;case ie:o=14;break a;case C:o=16,r=null;break a}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=vi(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Ci(e,t,n,r){return e=vi(7,e,r,t),e.lanes=n,e}function wi(e,t,n){return e=vi(6,e,null,t),e.lanes=n,e}function Ti(e){var t=vi(18,null,null,0);return t.stateNode=e,t}function Ei(e,t,n){return t=vi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Di=new WeakMap;function Oi(e,t){if(typeof e==`object`&&e){var n=Di.get(e);return n===void 0?(t={value:e,source:t,stack:Ae(t)},Di.set(e,t),t):n}return{value:e,source:t,stack:Ae(t)}}var ki=[],Ai=0,ji=null,Mi=0,Ni=[],Pi=0,Fi=null,Ii=1,Li=``;function Ri(e,t){ki[Ai++]=Mi,ki[Ai++]=ji,ji=e,Mi=t}function zi(e,t,n){Ni[Pi++]=Ii,Ni[Pi++]=Li,Ni[Pi++]=Fi,Fi=e;var r=Ii;e=Li;var i=32-Je(r)-1;r&=~(1<<i),n+=1;var a=32-Je(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ii=1<<32-Je(t)+i|n<<i|r,Li=a+e}else Ii=1<<a|n<<i|r,Li=e}function Bi(e){e.return!==null&&(Ri(e,1),zi(e,1,0))}function Vi(e){for(;e===ji;)ji=ki[--Ai],ki[Ai]=null,Mi=ki[--Ai],ki[Ai]=null;for(;e===Fi;)Fi=Ni[--Pi],Ni[Pi]=null,Li=Ni[--Pi],Ni[Pi]=null,Ii=Ni[--Pi],Ni[Pi]=null}function Hi(e,t){Ni[Pi++]=Ii,Ni[Pi++]=Li,Ni[Pi++]=Fi,Ii=t.id,Li=t.overflow,Fi=e}var Ui=null,k=null,A=!1,Wi=null,Gi=!1,Ki=Error(s(519));function qi(e){throw $i(Oi(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Ki}function Ji(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[_t]=e,t[vt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Xt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),en(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=un),t=!0):t=!1,t||qi(e,!0)}function Yi(e){for(Ui=e.return;Ui;)switch(Ui.tag){case 5:case 31:case 13:Gi=!1;return;case 27:case 3:Gi=!0;return;default:Ui=Ui.return}}function Xi(e){if(e!==Ui)return!1;if(!A)return Yi(e),A=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&k&&qi(e),Yi(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));k=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));k=uf(e)}else t===27?(t=k,Zd(e.type)?(e=lf,lf=null,k=e):k=t):k=Ui?cf(e.stateNode.nextSibling):null;return!0}function Zi(){k=Ui=null,A=!1}function Qi(){var e=Wi;return e!==null&&(Ql===null?Ql=e:Ql.push.apply(Ql,e),Wi=null),e}function $i(e){Wi===null?Wi=[e]:Wi.push(e)}var ea=he(null),ta=null,na=null;function ra(e,t,n){D(ea,t._currentValue),t._currentValue=n}function ia(e){e._currentValue=ea.current,E(ea)}function aa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function oa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;a:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),aa(a.return,n,e),r||(o=null);break a}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),aa(o,n,e),o=null}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function sa(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Mr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===ye.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}i=i.return}e!==null&&oa(t,e,n,r),t.flags|=262144}function ca(e){for(e=e.firstContext;e!==null;){if(!Mr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function la(e){ta=e,na=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function j(e){return da(ta,e)}function ua(e,t){return ta===null&&la(e),da(e,t)}function da(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},na===null){if(e===null)throw Error(s(308));na=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else na=na.next=t;return n}var fa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},pa=t.unstable_scheduleCallback,ma=t.unstable_NormalPriority,M={$$typeof:te,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ha(){return{controller:new fa,data:new Map,refCount:0}}function ga(e){e.refCount--,e.refCount===0&&pa(ma,function(){e.controller.abort()})}var _a=null,va=0,ya=0,ba=null;function xa(e,t){if(_a===null){var n=_a=[];va=0,ya=dd(),ba={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return va++,t.then(Sa,Sa),t}function Sa(){if(--va===0&&_a!==null){ba!==null&&(ba.status=`fulfilled`);var e=_a;_a=null,ya=0,ba=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ca(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var wa=w.S;w.S=function(e,t){tu=Ie(),typeof t==`object`&&t&&typeof t.then==`function`&&xa(e,t),wa!==null&&wa(e,t)};var Ta=he(null);function Ea(){var e=Ta.current;return e===null?G.pooledCache:e}function Da(e,t){t===null?D(Ta,Ta.current):D(Ta,t.pool)}function Oa(){var e=Ea();return e===null?null:{parent:M._currentValue,pool:e}}var ka=Error(s(460)),Aa=Error(s(474)),ja=Error(s(542)),Ma={then:function(){}};function Na(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Pa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(un,un),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ra(e),e;default:if(typeof t.status==`string`)t.then(un,un);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ra(e),e}throw Ia=t,ka}}function Fa(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ia=e,ka):e}}var Ia=null;function La(){if(Ia===null)throw Error(s(459));var e=Ia;return Ia=null,e}function Ra(e){if(e===ka||e===ja)throw Error(s(483))}var za=null,Ba=0;function Va(e){var t=Ba;return Ba+=1,za===null&&(za=[]),Pa(za,e,t)}function Ha(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ua(e,t){throw t.$$typeof===g?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Wa(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=bi(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=wi(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===C&&Fa(a)===t.type)?(t=i(t,n.props),Ha(t,n),t.return=e,t):(t=Si(n.type,n.key,n.props,null,e.mode,r),Ha(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ei(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Ci(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=wi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=Si(t.type,t.key,t.props,null,e.mode,n),Ha(n,t),n.return=e,n;case v:return t=Ei(t,e.mode,n),t.return=e,t;case C:return t=Fa(t),f(e,t,n)}if(de(t)||ce(t))return t=Ci(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Va(t),n);if(t.$$typeof===te)return f(e,ua(e,t),n);Ua(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case C:return n=Fa(n),p(e,t,n,r)}if(de(n)||ce(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Va(n),r);if(n.$$typeof===te)return p(e,t,ua(e,n),r);Ua(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case C:return r=Fa(r),m(e,t,n,r,i)}if(de(r)||ce(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Va(r),i);if(r.$$typeof===te)return m(e,t,n,ua(t,r),i);Ua(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),A&&Ri(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return A&&Ri(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),A&&Ri(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),A&&Ri(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return A&&Ri(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),A&&Ri(i,g),u}function b(e,r,a,c){if(typeof a==`object`&&a&&a.type===y&&a.key===null&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case _:a:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===y){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===C&&Fa(l)===r.type){n(e,r.sibling),c=i(r,a.props),Ha(c,a),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}a.type===y?(c=Ci(a.props.children,e.mode,c,a.key),c.return=e,e=c):(c=Si(a.type,a.key,a.props,null,e.mode,c),Ha(c,a),c.return=e,e=c)}return o(e);case v:a:{for(l=a.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=Ei(a,e.mode,c),c.return=e,e=c}return o(e);case C:return a=Fa(a),b(e,r,a,c)}if(de(a))return h(e,r,a,c);if(ce(a)){if(l=ce(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return b(e,r,Va(a),c);if(a.$$typeof===te)return b(e,r,ua(e,a),c);Ua(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=wi(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{Ba=0;var i=b(e,t,n,r);return za=null,i}catch(t){if(t===ka||t===ja)throw t;var a=vi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ga=Wa(!0),Ka=Wa(!1),qa=!1;function Ja(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ya(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Xa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Za(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=hi(e),mi(e,null,n),t}return di(e,r,t,n),hi(e)}function Qa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ut(e,n)}}function $a(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var eo=!1;function to(){if(eo){var e=ba;if(e!==null)throw e}}function no(e,t,n,r){eo=!1;var i=e.updateQueue;qa=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===ya&&(eo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:qa=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Kl|=o,e.lanes=o,e.memoizedState=d}}function ro(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function io(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ro(n[e],t)}var ao=he(null),oo=he(0);function so(e,t){e=Gl,D(oo,e),D(ao,t),Gl=e|t.baseLanes}function co(){D(oo,Gl),D(ao,ao.current)}function lo(){Gl=oo.current,E(ao),E(oo)}var uo=he(null),fo=null;function po(e){var t=e.alternate;D(N,N.current&1),D(uo,e),fo===null&&(t===null||ao.current!==null||t.memoizedState!==null)&&(fo=e)}function mo(e){D(N,N.current),D(uo,e),fo===null&&(fo=e)}function ho(e){e.tag===22?(D(N,N.current),D(uo,e),fo===null&&(fo=e)):go(e)}function go(){D(N,N.current),D(uo,uo.current)}function _o(e){E(uo),fo===e&&(fo=null),E(N)}var N=he(0);function vo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var yo=0,P=null,F=null,I=null,bo=!1,xo=!1,So=!1,Co=0,wo=0,To=null,Eo=0;function L(){throw Error(s(321))}function Do(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Mr(e[n],t[n]))return!1;return!0}function Oo(e,t,n,r,i,a){return yo=a,P=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?Ws:Gs,So=!1,a=n(r,i),So=!1,xo&&(a=Ao(t,n,r,i)),ko(e),a}function ko(e){w.H=Us;var t=F!==null&&F.next!==null;if(yo=0,I=F=P=null,bo=!1,wo=0,To=null,t)throw Error(s(300));e===null||z||(e=e.dependencies,e!==null&&ca(e)&&(z=!0))}function Ao(e,t,n,r){P=e;var i=0;do{if(xo&&(To=null),wo=0,xo=!1,25<=i)throw Error(s(301));if(i+=1,I=F=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}w.H=Ks,a=t(n,r)}while(xo);return a}function jo(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?Lo(t):t,e=e.useState()[0],(F===null?null:F.memoizedState)!==e&&(P.flags|=1024),t}function Mo(){var e=Co!==0;return Co=0,e}function No(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Po(e){if(bo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}bo=!1}yo=0,I=F=P=null,xo=!1,wo=Co=0,To=null}function Fo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return I===null?P.memoizedState=I=e:I=I.next=e,I}function R(){if(F===null){var e=P.alternate;e=e===null?null:e.memoizedState}else e=F.next;var t=I===null?P.memoizedState:I.next;if(t!==null)I=t,F=e;else{if(e===null)throw P.alternate===null?Error(s(467)):Error(s(310));F=e,e={memoizedState:F.memoizedState,baseState:F.baseState,baseQueue:F.baseQueue,queue:F.queue,next:null},I===null?P.memoizedState=I=e:I=I.next=e}return I}function Io(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Lo(e){var t=wo;return wo+=1,To===null&&(To=[]),e=Pa(To,e,t),t=P,(I===null?t.memoizedState:I.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?Ws:Gs),e}function Ro(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Lo(e);if(e.$$typeof===te)return j(e)}throw Error(s(438,String(e)))}function zo(e){var t=null,n=P.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=P.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Io(),P.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=oe;return t.index++,n}function Bo(e,t){return typeof t==`function`?t(e):t}function Vo(e){return Ho(R(),F,e)}function Ho(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(yo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ya&&(d=!0);else if((yo&p)===p){u=u.next,p===ya&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,P.lanes|=p,Kl|=p;f=u.action,So&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,P.lanes|=f,Kl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Mr(a,e.memoizedState)&&(z=!0,d&&(n=ba,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Uo(e){var t=R(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Mr(a,t.memoizedState)||(z=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function Wo(e,t,n){var r=P,i=R(),a=A;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Mr((F||i).memoizedState,n);if(o&&(i.memoizedState=n,z=!0),i=i.queue,hs(qo.bind(null,r,i,e),[e]),i.getSnapshot!==t||o||I!==null&&I.memoizedState.tag&1){if(r.flags|=2048,us(9,{destroy:void 0},Ko.bind(null,r,i,n,t),null),G===null)throw Error(s(349));a||yo&127||Go(r,t,n)}return n}function Go(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=P.updateQueue,t===null?(t=Io(),P.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ko(e,t,n,r){t.value=n,t.getSnapshot=r,Jo(t)&&Yo(e)}function qo(e,t,n){return n(function(){Jo(t)&&Yo(e)})}function Jo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Mr(e,n)}catch{return!0}}function Yo(e){var t=pi(e,2);t!==null&&hu(t,e,2)}function Xo(e){var t=Fo();if(typeof e==`function`){var n=e;if(e=n(),So){qe(!0);try{n()}finally{qe(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bo,lastRenderedState:e},t}function Zo(e,t,n,r){return e.baseState=n,Ho(e,F,typeof r==`function`?r:Bo)}function Qo(e,t,n,r,i){if(Bs(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};w.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,$o(t,a)):(a.next=n.next,t.pending=n.next=a)}}function $o(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),es(e,t,s)}catch(n){ns(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),es(e,t,a)}catch(n){ns(e,t,n)}}function es(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ts(e,t,n)},function(n){return ns(e,t,n)}):ts(e,t,n)}function ts(e,t,n){t.status=`fulfilled`,t.value=n,rs(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,$o(e,n)))}function ns(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,rs(t),t=t.next;while(t!==r)}e.action=null}function rs(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function is(e,t){return t}function as(e,t){if(A){var n=G.formState;if(n!==null){a:{var r=P;if(A){if(k){b:{for(var i=k,a=Gi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){k=cf(i.nextSibling),r=i.data===`F!`;break a}}qi(r)}r=!1}r&&(t=n[0])}}return n=Fo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:is,lastRenderedState:t},n.queue=r,n=Ls.bind(null,P,r),r.dispatch=n,r=Xo(!1),a=zs.bind(null,P,!1,r.queue),r=Fo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Qo.bind(null,P,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function os(e){return ss(R(),F,e)}function ss(e,t,n){if(t=Ho(e,t,is)[0],e=Vo(Bo)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Lo(t)}catch(e){throw e===ka?ja:e}else r=t;t=R();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(P.flags|=2048,us(9,{destroy:void 0},cs.bind(null,i,n),null)),[r,a,e]}function cs(e,t){e.action=t}function ls(e){var t=R(),n=F;if(n!==null)return ss(t,n,e);R(),t=t.memoizedState,n=R();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function us(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=P.updateQueue,t===null&&(t=Io(),P.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ds(){return R().memoizedState}function fs(e,t,n,r){var i=Fo();P.flags|=e,i.memoizedState=us(1|t,{destroy:void 0},n,r===void 0?null:r)}function ps(e,t,n,r){var i=R();r=r===void 0?null:r;var a=i.memoizedState.inst;F!==null&&r!==null&&Do(r,F.memoizedState.deps)?i.memoizedState=us(t,a,n,r):(P.flags|=e,i.memoizedState=us(1|t,a,n,r))}function ms(e,t){fs(8390656,8,e,t)}function hs(e,t){ps(2048,8,e,t)}function gs(e){P.flags|=4;var t=P.updateQueue;if(t===null)t=Io(),P.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function _s(e){var t=R().memoizedState;return gs({ref:t,nextImpl:e}),function(){if(W&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function vs(e,t){return ps(4,2,e,t)}function ys(e,t){return ps(4,4,e,t)}function bs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function xs(e,t,n){n=n==null?null:n.concat([e]),ps(4,4,bs.bind(null,t,e),n)}function Ss(){}function Cs(e,t){var n=R();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Do(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ws(e,t){var n=R();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Do(t,r[1]))return r[0];if(r=e(),So){qe(!0);try{e()}finally{qe(!1)}}return n.memoizedState=[r,t],r}function Ts(e,t,n){return n===void 0||yo&1073741824&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),P.lanes|=e,Kl|=e,n)}function Es(e,t,n,r){return Mr(n,t)?n:ao.current===null?!(yo&42)||yo&1073741824&&!(q&261930)?(z=!0,e.memoizedState=n):(e=mu(),P.lanes|=e,Kl|=e,t):(e=Ts(e,n,r),Mr(e,t)||(z=!0),e)}function Ds(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};w.T=s,zs(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Rs(e,t,Ca(c,r),pu(e)):Rs(e,t,r,pu(e))}catch(n){Rs(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function Os(){}function ks(e,t,n,r){if(e.tag!==5)throw Error(s(476));var i=As(e).queue;Ds(e,i,t,fe,n===null?Os:function(){return js(e),n(r)})}function As(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:fe,baseState:fe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bo,lastRenderedState:fe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function js(e){var t=As(e);t.next===null&&(t=e.alternate.memoizedState),Rs(e,t.next.queue,{},pu())}function Ms(){return j(Qf)}function Ns(){return R().memoizedState}function Ps(){return R().memoizedState}function Fs(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Xa(n);var r=Za(t,e,n);r!==null&&(hu(r,t,n),Qa(r,t,n)),t={cache:ha()},e.payload=t;return}t=t.return}}function Is(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Bs(e)?Vs(t,n):(n=fi(e,t,n,r),n!==null&&(hu(n,e,r),Hs(n,t,r)))}function Ls(e,t,n){Rs(e,t,n,pu())}function Rs(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Bs(e))Vs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Mr(s,o))return di(e,t,i,0),G===null&&ui(),!1}catch{}if(n=fi(e,t,i,r),n!==null)return hu(n,e,r),Hs(n,t,r),!0}return!1}function zs(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Bs(e)){if(t)throw Error(s(479))}else t=fi(e,n,r,2),t!==null&&hu(t,e,2)}function Bs(e){var t=e.alternate;return e===P||t!==null&&t===P}function Vs(e,t){xo=bo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Hs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ut(e,n)}}var Us={readContext:j,use:Ro,useCallback:L,useContext:L,useEffect:L,useImperativeHandle:L,useLayoutEffect:L,useInsertionEffect:L,useMemo:L,useReducer:L,useRef:L,useState:L,useDebugValue:L,useDeferredValue:L,useTransition:L,useSyncExternalStore:L,useId:L,useHostTransitionStatus:L,useFormState:L,useActionState:L,useOptimistic:L,useMemoCache:L,useCacheRefresh:L};Us.useEffectEvent=L;var Ws={readContext:j,use:Ro,useCallback:function(e,t){return Fo().memoizedState=[e,t===void 0?null:t],e},useContext:j,useEffect:ms,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),fs(4194308,4,bs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return fs(4194308,4,e,t)},useInsertionEffect:function(e,t){fs(4,2,e,t)},useMemo:function(e,t){var n=Fo();t=t===void 0?null:t;var r=e();if(So){qe(!0);try{e()}finally{qe(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Fo();if(n!==void 0){var i=n(t);if(So){qe(!0);try{n(t)}finally{qe(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Is.bind(null,P,e),[r.memoizedState,e]},useRef:function(e){var t=Fo();return e={current:e},t.memoizedState=e},useState:function(e){e=Xo(e);var t=e.queue,n=Ls.bind(null,P,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ss,useDeferredValue:function(e,t){return Ts(Fo(),e,t)},useTransition:function(){var e=Xo(!1);return e=Ds.bind(null,P,e.queue,!0,!1),Fo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=P,i=Fo();if(A){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),G===null)throw Error(s(349));q&127||Go(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,ms(qo.bind(null,r,a,e),[e]),r.flags|=2048,us(9,{destroy:void 0},Ko.bind(null,r,a,n,t),null),n},useId:function(){var e=Fo(),t=G.identifierPrefix;if(A){var n=Li,r=Ii;n=(r&~(1<<32-Je(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Co++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Eo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Ms,useFormState:as,useActionState:as,useOptimistic:function(e){var t=Fo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=zs.bind(null,P,!0,n),n.dispatch=t,[e,t]},useMemoCache:zo,useCacheRefresh:function(){return Fo().memoizedState=Fs.bind(null,P)},useEffectEvent:function(e){var t=Fo(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},Gs={readContext:j,use:Ro,useCallback:Cs,useContext:j,useEffect:hs,useImperativeHandle:xs,useInsertionEffect:vs,useLayoutEffect:ys,useMemo:ws,useReducer:Vo,useRef:ds,useState:function(){return Vo(Bo)},useDebugValue:Ss,useDeferredValue:function(e,t){return Es(R(),F.memoizedState,e,t)},useTransition:function(){var e=Vo(Bo)[0],t=R().memoizedState;return[typeof e==`boolean`?e:Lo(e),t]},useSyncExternalStore:Wo,useId:Ns,useHostTransitionStatus:Ms,useFormState:os,useActionState:os,useOptimistic:function(e,t){return Zo(R(),F,e,t)},useMemoCache:zo,useCacheRefresh:Ps};Gs.useEffectEvent=_s;var Ks={readContext:j,use:Ro,useCallback:Cs,useContext:j,useEffect:hs,useImperativeHandle:xs,useInsertionEffect:vs,useLayoutEffect:ys,useMemo:ws,useReducer:Uo,useRef:ds,useState:function(){return Uo(Bo)},useDebugValue:Ss,useDeferredValue:function(e,t){var n=R();return F===null?Ts(n,e,t):Es(n,F.memoizedState,e,t)},useTransition:function(){var e=Uo(Bo)[0],t=R().memoizedState;return[typeof e==`boolean`?e:Lo(e),t]},useSyncExternalStore:Wo,useId:Ns,useHostTransitionStatus:Ms,useFormState:ls,useActionState:ls,useOptimistic:function(e,t){var n=R();return F===null?(n.baseState=e,[e,n.queue.dispatch]):Zo(n,F,e,t)},useMemoCache:zo,useCacheRefresh:Ps};Ks.useEffectEvent=_s;function qs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Js={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Xa(r);i.payload=t,n!=null&&(i.callback=n),t=Za(e,i,r),t!==null&&(hu(t,e,r),Qa(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Xa(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Za(e,i,r),t!==null&&(hu(t,e,r),Qa(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Xa(n);r.tag=2,t!=null&&(r.callback=t),t=Za(e,r,n),t!==null&&(hu(t,e,n),Qa(t,e,n))}};function Ys(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Nr(n,r)||!Nr(i,a):!0}function Xs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Js.enqueueReplaceState(t,t.state,null)}function Zs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Qs(e){oi(e)}function $s(e){console.error(e)}function ec(e){oi(e)}function tc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function nc(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function rc(e,t,n){return n=Xa(n),n.tag=3,n.payload={element:null},n.callback=function(){tc(e,t)},n}function ic(e){return e=Xa(e),e.tag=3,e}function ac(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){nc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){nc(t,n,r),typeof i!=`function`&&(iu===null?iu=new Set([this]):iu.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function oc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&sa(t,n,i,!0),n=uo.current,n!==null){switch(n.tag){case 31:case 13:return fo===null?Du():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===Ma?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,i)),!1;case 22:return n.flags|=65536,r===Ma?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,i)),!1}throw Error(s(435,n.tag))}return Gu(e,r,i),Du(),!1}if(A)return t=uo.current,t===null?(r!==Ki&&(t=Error(s(423),{cause:r}),$i(Oi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Oi(r,n),i=rc(e.stateNode,r,i),$a(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==Ki&&(e=Error(s(422),{cause:r}),$i(Oi(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Oi(a,n),Zl===null?Zl=[a]:Zl.push(a),Y!==4&&(Y=2),t===null)return!0;r=Oi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=rc(n.stateNode,r,e),$a(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(iu===null||!iu.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=ic(i),ac(i,e,n,r),$a(n,i),!1}n=n.return}while(n!==null);return!1}var sc=Error(s(461)),z=!1;function cc(e,t,n,r){t.child=e===null?Ka(t,null,n,r):Ga(t,e.child,n,r)}function lc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return la(t),r=Oo(e,t,n,o,a,i),s=Mo(),e!==null&&!z?(No(e,t,i),Nc(e,t,i)):(A&&s&&Bi(t),t.flags|=1,cc(e,t,r,i),t.child)}function uc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!yi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,dc(e,t,a,r,i)):(e=Si(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Pc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Nr:n,n(o,r)&&e.ref===t.ref)return Nc(e,t,i)}return t.flags|=1,e=bi(a,r),e.ref=t.ref,e.return=t,t.child=e}function dc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Nr(a,r)&&e.ref===t.ref)if(z=!1,t.pendingProps=r=a,Pc(e,i))e.flags&131072&&(z=!0);else return t.lanes=e.lanes,Nc(e,t,i)}return yc(e,t,n,r,i)}function fc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return mc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Da(t,a===null?null:a.cachePool),a===null?co():so(t,a),ho(t);else return r=t.lanes=536870912,mc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Da(t,null),co(),go(t)):(Da(t,a.cachePool),so(t,a),go(t),t.memoizedState=null);return cc(e,t,i,n),t.child}function pc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function mc(e,t,n,r,i){var a=Ea();return a=a===null?null:{parent:M._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Da(t,null),co(),ho(t),e!==null&&sa(e,t,r,!0),t.childLanes=i,null}function hc(e,t){return t=Oc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function gc(e,t,n){return Ga(t,e.child,null,n),e=hc(t,t.pendingProps),e.flags|=2,_o(t),t.memoizedState=null,e}function _c(e,t,n){var r=t.pendingProps,i=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(A){if(r.mode===`hidden`)return e=hc(t,r),t.lanes=536870912,pc(null,e);if(mo(t),(e=k)?(e=rf(e,Gi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Fi===null?null:{id:Ii,overflow:Li},retryLane:536870912,hydrationErrors:null},n=Ti(e),n.return=t,t.child=n,Ui=t,k=null)):e=null,e===null)throw qi(t);return t.lanes=536870912,null}return hc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(mo(t),i)if(t.flags&256)t.flags&=-257,t=gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558));else if(z||sa(e,t,n,!1),i=(n&e.childLanes)!==0,z||i){if(r=G,r!==null&&(o=dt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,pi(e,o),hu(r,e,o),sc;Du(),t=gc(e,t,n)}else e=a.treeContext,k=cf(o.nextSibling),Ui=t,A=!0,Wi=null,Gi=!1,e!==null&&Hi(t,e),t=hc(t,r),t.flags|=4096;return t}return e=bi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function vc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function yc(e,t,n,r,i){return la(t),n=Oo(e,t,n,r,void 0,i),r=Mo(),e!==null&&!z?(No(e,t,i),Nc(e,t,i)):(A&&r&&Bi(t),t.flags|=1,cc(e,t,n,i),t.child)}function bc(e,t,n,r,i,a){return la(t),t.updateQueue=null,n=Ao(t,r,n,i),ko(e),r=Mo(),e!==null&&!z?(No(e,t,a),Nc(e,t,a)):(A&&r&&Bi(t),t.flags|=1,cc(e,t,n,a),t.child)}function xc(e,t,n,r,i){if(la(t),t.stateNode===null){var a=gi,o=n.contextType;typeof o==`object`&&o&&(a=j(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Js,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ja(t),o=n.contextType,a.context=typeof o==`object`&&o?j(o):gi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(qs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Js.enqueueReplaceState(a,a.state,null),no(t,r,a,i),to(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Zs(n,s);a.props=c;var l=a.context,u=n.contextType;o=gi,typeof u==`object`&&u&&(o=j(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Xs(t,a,r,o),qa=!1;var f=t.memoizedState;a.state=f,no(t,r,a,i),to(),l=t.memoizedState,s||f!==l||qa?(typeof d==`function`&&(qs(t,n,d,r),l=t.memoizedState),(c=qa||Ys(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ya(e,t),o=t.memoizedProps,u=Zs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=gi,typeof l==`object`&&l&&(c=j(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Xs(t,a,r,c),qa=!1,f=t.memoizedState,a.state=f,no(t,r,a,i),to();var p=t.memoizedState;o!==d||f!==p||qa||e!==null&&e.dependencies!==null&&ca(e.dependencies)?(typeof s==`function`&&(qs(t,n,s,r),p=t.memoizedState),(u=qa||Ys(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ca(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,vc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ga(t,e.child,null,i),t.child=Ga(t,null,n,i)):cc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Nc(e,t,i),e}function Sc(e,t,n,r){return Zi(),t.flags|=256,cc(e,t,n,r),t.child}var Cc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wc(e){return{baseLanes:e,cachePool:Oa()}}function Tc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Yl),e}function Ec(e,t,n){var r=t.pendingProps,i=!1,a=(t.flags&128)!=0,o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:(N.current&2)!=0),o&&(i=!0,t.flags&=-129),o=(t.flags&32)!=0,t.flags&=-33,e===null){if(A){if(i?po(t):go(t),(e=k)?(e=rf(e,Gi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Fi===null?null:{id:Ii,overflow:Li},retryLane:536870912,hydrationErrors:null},n=Ti(e),n.return=t,t.child=n,Ui=t,k=null)):e=null,e===null)throw qi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,i?(go(t),i=t.mode,c=Oc({mode:`hidden`,children:c},i),r=Ci(r,i,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=wc(n),r.childLanes=Tc(e,o,n),t.memoizedState=Cc,pc(null,r)):(po(t),Dc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(a)t.flags&256?(po(t),t.flags&=-257,t=kc(e,t,n)):t.memoizedState===null?(go(t),c=r.fallback,i=t.mode,r=Oc({mode:`visible`,children:r.children},i),c=Ci(c,i,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ga(t,e.child,null,n),r=t.child,r.memoizedState=wc(n),r.childLanes=Tc(e,o,n),t.memoizedState=Cc,t=pc(null,r)):(go(t),t.child=e.child,t.flags|=128,t=null);else if(po(t),of(c)){if(o=c.nextSibling&&c.nextSibling.dataset,o)var u=o.dgst;o=u,r=Error(s(419)),r.stack=``,r.digest=o,$i({value:r,source:null,stack:null}),t=kc(e,t,n)}else if(z||sa(e,t,n,!1),o=(n&e.childLanes)!==0,z||o){if(o=G,o!==null&&(r=dt(o,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,pi(e,r),hu(o,e,r),sc;af(c)||Du(),t=kc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,k=cf(c.nextSibling),Ui=t,A=!0,Wi=null,Gi=!1,e!==null&&Hi(t,e),t=Dc(t,r.children),t.flags|=4096);return t}return i?(go(t),c=r.fallback,i=t.mode,l=e.child,u=l.sibling,r=bi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=Ci(c,i,n,null),c.flags|=2):c=bi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,pc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=wc(n):(i=c.cachePool,i===null?i=Oa():(l=M._currentValue,i=i.parent===l?i:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:i}),r.memoizedState=c,r.childLanes=Tc(e,o,n),t.memoizedState=Cc,pc(e.child,r)):(po(t),n=e.child,e=n.sibling,n=bi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Dc(e,t){return t=Oc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Oc(e,t){return e=vi(22,e,null,t),e.lanes=0,e}function kc(e,t,n){return Ga(t,e.child,null,n),e=Dc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ac(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),aa(e.return,t,n)}function jc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Mc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=N.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,D(N,o),cc(e,t,r,n),r=A?Mi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ac(e,n,t);else if(e.tag===19)Ac(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&vo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),jc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&vo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}jc(t,!0,n,null,a,r);break;case`together`:jc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Nc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Kl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(sa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=bi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=bi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Pc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&ca(e))):!0}function Fc(e,t,n){switch(t.tag){case 3:be(t,t.stateNode.containerInfo),ra(t,M,e.memoizedState.cache),Zi();break;case 27:case 5:Se(t);break;case 4:be(t,t.stateNode.containerInfo);break;case 10:ra(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,mo(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(po(t),e=Nc(e,t,n),e===null?null:e.sibling):Ec(e,t,n):(po(t),t.flags|=128,null);po(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(sa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Mc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),D(N,N.current),r)break;return null;case 22:return t.lanes=0,fc(e,t,n,t.pendingProps);case 24:ra(t,M,e.memoizedState.cache)}return Nc(e,t,n)}function Ic(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)z=!0;else{if(!Pc(e,n)&&!(t.flags&128))return z=!1,Fc(e,t,n);z=!!(e.flags&131072)}else z=!1,A&&t.flags&1048576&&zi(t,Mi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Fa(t.elementType),t.type=e,typeof e==`function`)yi(e)?(r=Zs(e,r),t.tag=1,t=xc(null,t,e,r,n)):(t.tag=0,t=yc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===S){t.tag=11,t=lc(null,t,e,r,n);break a}else if(i===ie){t.tag=14,t=uc(null,t,e,r,n);break a}}throw t=ue(e)||e,Error(s(306,t,``))}}return t;case 0:return yc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Zs(r,t.pendingProps),xc(e,t,r,i,n);case 3:a:{if(be(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,Ya(e,t),no(t,r,null,n);var o=t.memoizedState;if(r=o.cache,ra(t,M,r),r!==a.cache&&oa(t,[M],n,!0),to(),r=o.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Sc(e,t,r,n);break a}else if(r!==i){i=Oi(Error(s(424)),t),$i(i),t=Sc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(k=cf(e.firstChild),Ui=t,A=!0,Wi=null,Gi=!0,n=Ka(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Zi(),r===i){t=Nc(e,t,n);break a}cc(e,t,r,n)}t=t.child}return t;case 26:return vc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:A||(n=t.type,e=t.pendingProps,r=Bd(ve.current).createElement(n),r[_t]=t,r[vt]=e,Pd(r,n,e),O(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Se(t),e===null&&A&&(r=t.stateNode=ff(t.type,t.pendingProps,ve.current),Ui=t,Gi=!0,i=k,Zd(t.type)?(lf=i,k=cf(r.firstChild)):k=i),cc(e,t,t.pendingProps.children,n),vc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&A&&((i=r=k)&&(r=tf(r,t.type,t.pendingProps,Gi),r===null?i=!1:(t.stateNode=r,Ui=t,k=cf(r.firstChild),Gi=!1,i=!0)),i||qi(t)),Se(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,Ud(i,a)?r=null:o!==null&&Ud(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=Oo(e,t,jo,null,null,n),Qf._currentValue=i),vc(e,t),cc(e,t,r,n),t.child;case 6:return e===null&&A&&((e=n=k)&&(n=nf(n,t.pendingProps,Gi),n===null?e=!1:(t.stateNode=n,Ui=t,k=null,e=!0)),e||qi(t)),null;case 13:return Ec(e,t,n);case 4:return be(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ga(t,null,r,n):cc(e,t,r,n),t.child;case 11:return lc(e,t,t.type,t.pendingProps,n);case 7:return cc(e,t,t.pendingProps,n),t.child;case 8:return cc(e,t,t.pendingProps.children,n),t.child;case 12:return cc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,ra(t,t.type,r.value),cc(e,t,r.children,n),t.child;case 9:return i=t.type._context,r=t.pendingProps.children,la(t),i=j(i),r=r(i),t.flags|=1,cc(e,t,r,n),t.child;case 14:return uc(e,t,t.type,t.pendingProps,n);case 15:return dc(e,t,t.type,t.pendingProps,n);case 19:return Mc(e,t,n);case 31:return _c(e,t,n);case 22:return fc(e,t,n,t.pendingProps);case 24:return la(t),r=j(M),e===null?(i=Ea(),i===null&&(i=G,a=ha(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},Ja(t),ra(t,M,i)):((e.lanes&n)!==0&&(Ya(e,t),no(t,null,null,n),to()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,ra(t,M,r),r!==i.cache&&oa(t,[M],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ra(t,M,r))),cc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function Lc(e){e.flags|=4}function Rc(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Ia=Ma,Aa}else e.flags&=-16777217}function zc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw Ia=Ma,Aa}function Bc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:at(),e.lanes|=t,Xl|=t)}function Vc(e,t){if(!A)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function B(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Hc(e,t,n){var r=t.pendingProps;switch(Vi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return B(t),null;case 1:return B(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ia(M),xe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Xi(t)?Lc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Qi())),B(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(Lc(t),a===null?(B(t),Rc(t,i,null,r,n)):(B(t),zc(t,a))):a?a===e.memoizedState?(B(t),t.flags&=-16777217):(Lc(t),B(t),zc(t,a)):(e=e.memoizedProps,e!==r&&Lc(t),B(t),Rc(t,i,e,r,n)),null;case 27:if(Ce(t),n=ve.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Lc(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return B(t),null}e=ge.current,Xi(t)?Ji(t,e):(e=ff(i,r,n),t.stateNode=e,Lc(t))}return B(t),null;case 5:if(Ce(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Lc(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return B(t),null}if(a=ge.current,Xi(t))Ji(t,a);else{var o=Bd(ve.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[_t]=t,a[vt]=r;a:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break a;for(;o.sibling===null;){if(o.return===null||o.return===t)break a;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=a;a:switch(Pd(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Lc(t)}}return B(t),Rc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Lc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=ve.current,Xi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=Ui,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[_t]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||qi(t,!0)}else e=Bd(e).createTextNode(r),e[_t]=t,t.stateNode=e}return B(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Xi(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[_t]=t}else Zi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;B(t),e=!1}else n=Qi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(_o(t),t):(_o(t),null);if(t.flags&128)throw Error(s(558))}return B(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Xi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[_t]=t}else Zi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;B(t),i=!1}else i=Qi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(_o(t),t):(_o(t),null)}return _o(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Bc(t,t.updateQueue),B(t),null);case 4:return xe(),e===null&&Sd(t.stateNode.containerInfo),B(t),null;case 10:return ia(t.type),B(t),null;case 19:if(E(N),r=t.memoizedState,r===null)return B(t),null;if(i=(t.flags&128)!=0,a=r.rendering,a===null)if(i)Vc(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=vo(e),a!==null){for(t.flags|=128,Vc(r,!1),e=a.updateQueue,t.updateQueue=e,Bc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)xi(n,e),n=n.sibling;return D(N,N.current&1|2),A&&Ri(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ie()>nu&&(t.flags|=128,i=!0,Vc(r,!1),t.lanes=4194304)}else{if(!i)if(e=vo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Bc(t,e),Vc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!a.alternate&&!A)return B(t),null}else 2*Ie()-r.renderingStartTime>nu&&n!==536870912&&(t.flags|=128,i=!0,Vc(r,!1),t.lanes=4194304);r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}return r.tail===null?(B(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ie(),e.sibling=null,n=N.current,D(N,i?n&1|2:n&1),A&&Ri(t,r.treeForkCount),e);case 22:case 23:return _o(t),lo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(B(t),t.subtreeFlags&6&&(t.flags|=8192)):B(t),n=t.updateQueue,n!==null&&Bc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&E(Ta),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ia(M),B(t),null;case 25:return null;case 30:return null}throw Error(s(156,t.tag))}function Uc(e,t){switch(Vi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ia(M),xe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ce(t),null;case 31:if(t.memoizedState!==null){if(_o(t),t.alternate===null)throw Error(s(340));Zi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(_o(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Zi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return E(N),null;case 4:return xe(),null;case 10:return ia(t.type),null;case 22:case 23:return _o(t),lo(),e!==null&&E(Ta),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ia(M),null;case 25:return null;default:return null}}function Wc(e,t){switch(Vi(t),t.tag){case 3:ia(M),xe();break;case 26:case 27:case 5:Ce(t);break;case 4:xe();break;case 31:t.memoizedState!==null&&_o(t);break;case 13:_o(t);break;case 19:E(N);break;case 10:ia(t.type);break;case 22:case 23:_o(t),lo(),e!==null&&E(Ta);break;case 24:ia(M)}}function Gc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Kc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function qc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{io(t,n)}catch(t){Z(e,e.return,t)}}}function Jc(e,t,n){n.props=Zs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Yc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Xc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function Zc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Qc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[vt]=t}catch(t){Z(e,e.return,t)}}function $c(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function el(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||$c(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function tl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=un));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(tl(e,t,n),e=e.sibling;e!==null;)tl(e,t,n),e=e.sibling}function nl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(nl(e,t,n),e=e.sibling;e!==null;)nl(e,t,n),e=e.sibling}function rl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[_t]=e,t[vt]=n}catch(t){Z(e,e.return,t)}}var il=!1,V=!1,al=!1,ol=typeof WeakSet==`function`?WeakSet:Set,H=null;function sl(e,t){if(e=e.containerInfo,Rd=sp,e=Lr(e),Rr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break a}var o=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||i!==0&&f.nodeType!==3||(c=o+i),f!==a||r!==0&&f.nodeType!==3||(l=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===i&&(c=o),p===a&&++d===r&&(l=o),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,H=t;H!==null;)if(t=H,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,H=e;else for(;H!==null;){switch(t=H,a=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)i=e[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&a!==null){e=void 0,n=t,i=a.memoizedProps,a=a.memoizedState,r=n.stateNode;try{var h=Zs(n.type,i);e=r.getSnapshotBeforeUpdate(h,a),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(s(163))}if(e=t.sibling,e!==null){e.return=t.return,H=e;break}H=t.return}}function cl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Sl(e,n),r&4&&Gc(5,n);break;case 1:if(Sl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Zs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&qc(n),r&512&&Yc(n,n.return);break;case 3:if(Sl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{io(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&rl(n);case 26:case 5:Sl(e,n),t===null&&r&4&&Zc(n),r&512&&Yc(n,n.return);break;case 12:Sl(e,n);break;case 31:Sl(e,n),r&4&&pl(e,n);break;case 13:Sl(e,n),r&4&&ml(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||il,!r){t=t!==null&&t.memoizedState!==null||V,i=il;var a=V;il=r,(V=t)&&!a?wl(e,n,(n.subtreeFlags&8772)!=0):Sl(e,n),il=i,V=a}break;case 30:break;default:Sl(e,n)}}function ll(e){var t=e.alternate;t!==null&&(e.alternate=null,ll(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Tt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,ul=!1;function dl(e,t,n){for(n=n.child;n!==null;)fl(e,t,n),n=n.sibling}function fl(e,t,n){if(Ke&&typeof Ke.onCommitFiberUnmount==`function`)try{Ke.onCommitFiberUnmount(Ge,n)}catch{}switch(n.tag){case 26:V||Xc(n,t),dl(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:V||Xc(n,t);var r=U,i=ul;Zd(n.type)&&(U=n.stateNode,ul=!1),dl(e,t,n),pf(n.stateNode),U=r,ul=i;break;case 5:V||Xc(n,t);case 6:if(r=U,i=ul,U=null,dl(e,t,n),U=r,ul=i,U!==null)if(ul)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:U!==null&&(ul?(e=U,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(U,n.stateNode));break;case 4:r=U,i=ul,U=n.stateNode.containerInfo,ul=!0,dl(e,t,n),U=r,ul=i;break;case 0:case 11:case 14:case 15:Kc(2,n,t),V||Kc(4,n,t),dl(e,t,n);break;case 1:V||(Xc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Jc(n,t,r)),dl(e,t,n);break;case 21:dl(e,t,n);break;case 22:V=(r=V)||n.memoizedState!==null,dl(e,t,n),V=r;break;default:dl(e,t,n)}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function ml(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function hl(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new ol),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new ol),t;default:throw Error(s(435,e.tag))}}function gl(e,t){var n=hl(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function _l(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r],a=e,o=t,c=o;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){U=c.stateNode,ul=!1;break a}break;case 5:U=c.stateNode,ul=!1;break a;case 3:case 4:U=c.stateNode.containerInfo,ul=!0;break a}c=c.return}if(U===null)throw Error(s(160));fl(a,o,i),U=null,ul=!1,a=i.alternate,a!==null&&(a.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)yl(t,e),t=t.sibling}var vl=null;function yl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:_l(t,e),bl(e),r&4&&(Kc(3,e,e.return),Gc(3,e),Kc(5,e,e.return));break;case 1:_l(t,e),bl(e),r&512&&(V||n===null||Xc(n,n.return)),r&64&&il&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var i=vl;if(_l(t,e),bl(e),r&512&&(V||n===null||Xc(n,n.return)),r&4){var a=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,i=i.ownerDocument||i;b:switch(r){case`title`:a=i.getElementsByTagName(`title`)[0],(!a||a[wt]||a[_t]||a.namespaceURI===`http://www.w3.org/2000/svg`||a.hasAttribute(`itemprop`))&&(a=i.createElement(r),i.head.insertBefore(a,i.querySelector(`head > title`))),Pd(a,r,n),a[_t]=e,O(a),r=a;break a;case`link`:var o=Vf(`link`,`href`,i).get(r+(n.href||``));if(o){for(var c=0;c<o.length;c++)if(a=o[c],a.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&a.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&a.getAttribute(`title`)===(n.title==null?null:n.title)&&a.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(c,1);break b}}a=i.createElement(r),Pd(a,r,n),i.head.appendChild(a);break;case`meta`:if(o=Vf(`meta`,`content`,i).get(r+(n.content||``))){for(c=0;c<o.length;c++)if(a=o[c],a.getAttribute(`content`)===(n.content==null?null:``+n.content)&&a.getAttribute(`name`)===(n.name==null?null:n.name)&&a.getAttribute(`property`)===(n.property==null?null:n.property)&&a.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(c,1);break b}}a=i.createElement(r),Pd(a,r,n),i.head.appendChild(a);break;default:throw Error(s(468,r))}a[_t]=e,O(a),r=a}e.stateNode=r}else Hf(i,e.type,e.stateNode);else e.stateNode=If(i,r,e.memoizedProps);else a===r?r===null&&e.stateNode!==null&&Qc(e,e.memoizedProps,n.memoizedProps):(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,r===null?Hf(i,e.type,e.stateNode):If(i,r,e.memoizedProps))}break;case 27:_l(t,e),bl(e),r&512&&(V||n===null||Xc(n,n.return)),n!==null&&r&4&&Qc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(_l(t,e),bl(e),r&512&&(V||n===null||Xc(n,n.return)),e.flags&32){i=e.stateNode;try{tn(i,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(i=e.memoizedProps,Qc(e,i,n===null?i:n.memoizedProps)),r&1024&&(al=!0);break;case 6:if(_l(t,e),bl(e),r&4){if(e.stateNode===null)throw Error(s(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,i=vl,vl=gf(t.containerInfo),_l(t,e),vl=i,bl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}al&&(al=!1,xl(e));break;case 4:r=vl,vl=gf(e.stateNode.containerInfo),_l(t,e),bl(e),vl=r;break;case 12:_l(t,e),bl(e);break;case 31:_l(t,e),bl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,gl(e,r)));break;case 13:_l(t,e),bl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(eu=Ie()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,gl(e,r)));break;case 22:i=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=il,d=V;if(il=u||i,V=d||l,_l(t,e),V=d,il=u,bl(e),r&8192)a:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(n===null||l||il||V||Cl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(a=l.stateNode,i)o=a.style,typeof o.setProperty==`function`?o.setProperty(`display`,`none`,`important`):o.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=i?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;i?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,gl(e,n))));break;case 19:_l(t,e),bl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,gl(e,r)));break;case 30:break;case 21:break;default:_l(t,e),bl(e)}}function bl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if($c(r)){n=r;break}r=r.return}if(n==null)throw Error(s(160));switch(n.tag){case 27:var i=n.stateNode;nl(e,el(e),i);break;case 5:var a=n.stateNode;n.flags&32&&(tn(a,``),n.flags&=-33),nl(e,el(e),a);break;case 3:case 4:var o=n.stateNode.containerInfo;tl(e,el(e),o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function xl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;xl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Sl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)cl(e,t.alternate,t),t=t.sibling}function Cl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Kc(4,t,t.return),Cl(t);break;case 1:Xc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Jc(t,t.return,n),Cl(t);break;case 27:pf(t.stateNode);case 26:case 5:Xc(t,t.return),Cl(t);break;case 22:t.memoizedState===null&&Cl(t);break;case 30:Cl(t);break;default:Cl(t)}e=e.sibling}}function wl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:wl(i,a,n),Gc(4,a);break;case 1:if(wl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)ro(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&qc(a),Yc(a,a.return);break;case 27:rl(a);case 26:case 5:wl(i,a,n),n&&r===null&&o&4&&Zc(a),Yc(a,a.return);break;case 12:wl(i,a,n);break;case 31:wl(i,a,n),n&&o&4&&pl(i,a);break;case 13:wl(i,a,n),n&&o&4&&ml(i,a);break;case 22:a.memoizedState===null&&wl(i,a,n),Yc(a,a.return);break;case 30:break;default:wl(i,a,n)}t=t.sibling}}function Tl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ga(n))}function El(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ga(e))}function Dl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ol(e,t,n,r),t=t.sibling}function Ol(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Dl(e,t,n,r),i&2048&&Gc(9,t);break;case 1:Dl(e,t,n,r);break;case 3:Dl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ga(e)));break;case 12:if(i&2048){Dl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Dl(e,t,n,r);break;case 31:Dl(e,t,n,r);break;case 13:Dl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Dl(e,t,n,r):(a._visibility|=2,kl(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?Dl(e,t,n,r):Al(e,t),i&2048&&Tl(o,t);break;case 24:Dl(e,t,n,r),i&2048&&El(t.alternate,t);break;default:Dl(e,t,n,r)}}function kl(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:kl(a,o,s,c,i),Gc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,kl(a,o,s,c,i)):u._visibility&2?kl(a,o,s,c,i):Al(a,o),i&&l&2048&&Tl(o.alternate,o);break;case 24:kl(a,o,s,c,i),i&&l&2048&&El(o.alternate,o);break;default:kl(a,o,s,c,i)}t=t.sibling}}function Al(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Al(n,r),i&2048&&Tl(r.alternate,r);break;case 24:Al(n,r),i&2048&&El(r.alternate,r);break;default:Al(n,r)}t=t.sibling}}var jl=8192;function Ml(e,t,n){if(e.subtreeFlags&jl)for(e=e.child;e!==null;)Nl(e,t,n),e=e.sibling}function Nl(e,t,n){switch(e.tag){case 26:Ml(e,t,n),e.flags&jl&&e.memoizedState!==null&&Gf(n,vl,e.memoizedState,e.memoizedProps);break;case 5:Ml(e,t,n);break;case 3:case 4:var r=vl;vl=gf(e.stateNode.containerInfo),Ml(e,t,n),vl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=jl,jl=16777216,Ml(e,t,n),jl=r):Ml(e,t,n));break;default:Ml(e,t,n)}}function Pl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Fl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];H=r,Rl(r,e)}Pl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Il(e),e=e.sibling}function Il(e){switch(e.tag){case 0:case 11:case 15:Fl(e),e.flags&2048&&Kc(9,e,e.return);break;case 3:Fl(e);break;case 12:Fl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ll(e)):Fl(e);break;default:Fl(e)}}function Ll(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];H=r,Rl(r,e)}Pl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Kc(8,t,t.return),Ll(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ll(t));break;default:Ll(t)}e=e.sibling}}function Rl(e,t){for(;H!==null;){var n=H;switch(n.tag){case 0:case 11:case 15:Kc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ga(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,H=r;else a:for(n=e;H!==null;){r=H;var i=r.sibling,a=r.return;if(ll(r),r===n){H=null;break a}if(i!==null){i.return=a,H=i;break a}H=a}}}var zl={getCacheForType:function(e){var t=j(M),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return j(M).controller.signal}},Bl=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,Vl=null,Hl=!1,Ul=!1,Wl=!1,Gl=0,Y=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=0,Zl=null,Ql=null,$l=!1,eu=0,tu=0,nu=1/0,ru=null,iu=null,X=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return W&2&&q!==0?q&-q:w.T===null?mt():dd()}function mu(){if(Yl===0)if(!(q&536870912)||A){var e=$e;$e<<=1,!($e&3932160)&&($e=262144),Yl=e}else Yl=536870912;return e=uo.current,e!==null&&(e.flags|=32),Yl}function hu(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,q,Yl,!1)),st(e,n),(!(W&2)||e!==G)&&(e===G&&(!(W&2)&&(ql|=n),Y===4&&yu(e,q,Yl,!1)),rd(e))}function gu(e,t,n){if(W&6)throw Error(s(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||rt(e,t),i=r?Au(e,t):Ou(e,t,!0),a=r;do{if(i===0){Ul&&!r&&yu(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!vu(n)){i=Ou(e,t,!1),a=!1;continue}if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;a:{var c=e;i=Zl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,o).flags|=256),o=Ou(c,o,!1),o!==2){if(Wl&&!l){c.errorRecoveryDisabledLanes|=a,ql|=a,i=4;break a}a=Ql,Ql=i,a!==null&&(Ql===null?Ql=a:Ql.push.apply(Ql,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,a=i,a){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Yl,!Hl);break a;case 2:Ql=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=eu+300-Ie(),10<i)){if(yu(r,t,Yl,!Hl),nt(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Ql,ru,$l,t,Yl,ql,Xl,Hl,a,`Throttled`,-0,0),i);break a}_u(r,n,Ql,ru,$l,t,Yl,ql,Xl,Hl,a,null,-0,0)}}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:un},Nl(t,a,d);var m=(a&62914560)===a?eu-Ie():(a&4194048)===a?tu-Ie():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Mr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~Jl,t&=~ql,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Je(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&lt(e,n,t)}function bu(){return W&6?!0:(id(0,!1),!1)}function xu(){if(K!==null){if(J===0)var e=K.return;else e=K,na=ta=null,Po(e),za=null,Ba=0,e=K;for(;e!==null;)Wc(e.alternate,e),e=e.return;K=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),G=e,K=n=bi(e.current,null),q=t,J=0,Vl=null,Hl=!1,Ul=rt(e,t),Wl=!1,Xl=Yl=Jl=ql=Kl=Y=0,Ql=Zl=null,$l=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Je(r),a=1<<i;t|=e[i],r&=~a}return Gl=t,ui(),n}function Cu(e,t){P=null,w.H=Us,t===ka||t===ja?(t=La(),J=3):t===Aa?(t=La(),J=4):J=t===sc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Vl=t,K===null&&(Y=1,tc(e,Oi(t,e.current)))}function wu(){var e=uo.current;return e===null?!0:(q&4194048)===q?fo===null:(q&62914560)===q||q&536870912?e===fo:!1}function Tu(){var e=w.H;return w.H=Us,e===null?Us:e}function Eu(){var e=w.A;return w.A=zl,e}function Du(){Y=4,Hl||(q&4194048)!==q&&uo.current!==null||(Ul=!0),!(Kl&134217727)&&!(ql&134217727)||G===null||yu(G,q,Yl,!1)}function Ou(e,t,n){var r=W;W|=2;var i=Tu(),a=Eu();(G!==e||q!==t)&&(ru=null,Su(e,t)),t=!1;var o=Y;a:do try{if(J!==0&&K!==null){var s=K,c=Vl;switch(J){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:uo.current===null&&(t=!0);var l=J;if(J=0,Vl=null,Pu(e,s,c,l),n&&Ul){o=0;break a}break;default:l=J,J=0,Vl=null,Pu(e,s,c,l)}}ku(),o=Y;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,na=ta=null,W=r,w.H=i,w.A=a,K===null&&(G=null,q=0,ui()),o}function ku(){for(;K!==null;)Mu(K)}function Au(e,t){var n=W;W|=2;var r=Tu(),i=Eu();G!==e||q!==t?(ru=null,nu=Ie()+500,Su(e,t)):Ul=rt(e,t);a:do try{if(J!==0&&K!==null){t=K;var a=Vl;b:switch(J){case 1:J=0,Vl=null,Pu(e,t,a,1);break;case 2:case 9:if(Na(a)){J=0,Vl=null,Nu(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),rd(e)},a.then(t,t);break a;case 3:J=7;break a;case 4:J=5;break a;case 7:Na(a)?(J=0,Vl=null,Nu(t)):(J=0,Vl=null,Pu(e,t,a,7));break;case 5:var o=null;switch(K.tag){case 26:o=K.memoizedState;case 5:case 27:var c=K;if(o?Wf(o):c.stateNode.complete){J=0,Vl=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,Fu(u))}break b}}J=0,Vl=null,Pu(e,t,a,5);break;case 6:J=0,Vl=null,Pu(e,t,a,6);break;case 8:xu(),Y=6;break a;default:throw Error(s(462))}}ju();break}catch(t){Cu(e,t)}while(1);return na=ta=null,w.H=r,w.A=i,W=n,K===null?(G=null,q=0,ui(),Y):0}function ju(){for(;K!==null&&!Pe();)Mu(K)}function Mu(e){var t=Ic(e.alternate,e,Gl);e.memoizedProps=e.pendingProps,t===null?Fu(e):K=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=bc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=bc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:Po(t);default:Wc(n,t),t=K=xi(t,Gl),t=Ic(n,t,Gl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):K=t}function Pu(e,t,n,r){na=ta=null,Po(t),za=null,Ba=0;var i=t.return;try{if(oc(e,i,t,n,q)){Y=1,tc(e,Oi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,tc(e,Oi(n,e.current)),K=null;return}t.flags&32768?(A||r===1?e=!0:Ul||q&536870912?e=!1:(Hl=e=!0,(r===2||r===9||r===3||r===6)&&(r=uo.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Hl);return}e=t.return;var n=Hc(t.alternate,t,Gl);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function Iu(e,t){do{var n=Uc(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function Lu(e,t,n,r,i,a,o,c,l){e.cancelPendingCommit=null;do Hu();while(X!==0);if(W&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));if(a=t.lanes|t.childLanes,a|=li,ct(e,n,a,o,c,l),e===G&&(K=G=null,q=0),ou=t,au=e,su=n,cu=a,lu=i,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Be,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=w.T,w.T=null,i=T.p,T.p=2,o=W,W|=4;try{sl(e,t,n)}finally{W=o,T.p=i,w.T=r}}X=1,Ru(),zu(),Bu()}}function Ru(){if(X===1){X=0;var e=au,t=ou,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=W;W|=4;try{yl(t,e);var a=zd,o=Lr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Ir(s.ownerDocument.documentElement,s)){if(c!==null&&Rr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Fr(s,h),v=Fr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{W=i,T.p=r,w.T=n}}e.current=t,X=2}}function zu(){if(X===2){X=0;var e=au,t=ou,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=W;W|=4;try{cl(e,t.alternate,t)}finally{W=i,T.p=r,w.T=n}}X=3}}function Bu(){if(X===4||X===3){X=0,Fe();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?X=5:(X=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(iu=null),pt(n),t=t.stateNode,Ke&&typeof Ke.onCommitFiberRoot==`function`)try{Ke.onCommitFiberRoot(Ge,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=w.T,i=T.p,T.p=2,w.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{w.T=t,T.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ga(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(X!==5)return!1;var e=au,t=cu;cu=0;var n=pt(su),r=w.T,i=T.p;try{T.p=32>n?32:n,w.T=null,n=lu,lu=null;var a=au,o=su;if(X=0,ou=au=null,su=0,W&6)throw Error(s(331));var c=W;if(W|=4,Il(a.current),Ol(a,a.current,o,n),W=c,id(0,!1),Ke&&typeof Ke.onPostCommitFiberRoot==`function`)try{Ke.onPostCommitFiberRoot(Ge,a)}catch{}return!0}finally{T.p=i,w.T=r,Vu(e,t)}}function Wu(e,t,n){t=Oi(n,t),t=rc(e.stateNode,t,2),e=Za(e,t,2),e!==null&&(st(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(iu===null||!iu.has(r))){e=Oi(n,e),n=ic(2),r=Za(t,n,2),r!==null&&(ac(n,r,t,e),st(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Bl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Wl=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Ie()-eu?!(W&2)&&Su(e,0):Jl|=n,Xl===q&&(Xl=0)),rd(e)}function qu(e,t){t===0&&(t=at()),e=pi(e,t),e!==null&&(st(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Me(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Je(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=q,a=nt(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||rt(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Ie(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}X!==0&&X!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Je(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=it(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=nt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ne(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||rt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ne(r),pt(n)){case 2:case 8:n=ze;break;case 32:n=Be;break;case 268435456:n=He;break;default:n=Be}return r=cd.bind(null,e),n=Me(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ne(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=q;return r=nt(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Ie()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){W&6?Me(Re,ad):od()})}function dd(){if(nd===0){var e=ya;e===0&&(e=Qe,Qe<<=1,!(Qe&261888)&&(Qe=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:ln(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[vt]||null).action),o=r.submitter;o&&(t=(t=o[vt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new jn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);ks(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),ks(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<ii.length;hd++){var gd=ii[hd];ai(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}ai(Xr,`onAnimationEnd`),ai(Zr,`onAnimationIteration`),ai(Qr,`onAnimationStart`),ai(`dblclick`,`onDoubleClick`),ai(`focusin`,`onFocus`),ai(`focusout`,`onBlur`),ai($r,`onTransitionRun`),ai(ei,`onTransitionStart`),ai(ti,`onTransitionCancel`),ai(ni,`onTransitionEnd`),Nt(`onMouseEnter`,[`mouseout`,`mouseover`]),Nt(`onMouseLeave`,[`mouseout`,`mouseover`]),Nt(`onPointerEnter`,[`pointerout`,`pointerover`]),Nt(`onPointerLeave`,[`pointerout`,`pointerover`]),Mt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Mt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Mt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Mt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Mt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Mt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){oi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){oi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[bt];n===void 0&&(n=t[bt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,At.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!bn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Et(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue a}s=s.parentNode}}r=r.return}_n(function(){var r=a,i=fn(n),o=[];a:{var s=ri.get(e);if(s!==void 0){var c=jn,u=e;switch(e){case`keypress`:if(En(n)===0)break a;case`keydown`:case`keyup`:c=Yn;break;case`focusin`:u=`focus`,c=Bn;break;case`focusout`:u=`blur`,c=Bn;break;case`beforeblur`:case`afterblur`:c=Bn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Rn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=Zn;break;case Xr:case Zr:case Qr:c=Vn;break;case ni:c=Qn;break;case`scroll`:case`scrollend`:c=Nn;break;case`wheel`:c=$n;break;case`copy`:case`cut`:case`paste`:c=Hn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=Xn;break;case`toggle`:case`beforetoggle`:c=er}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=vn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){a:{if(s=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,s&&n!==dn&&(u=n.relatedTarget||n.fromElement)&&(Et(u)||u[yt]))break a;if((c||s)&&(s=i.window===i?i:(s=i.ownerDocument)?s.defaultView||s.parentWindow:window,c?(u=n.relatedTarget||n.toElement,c=r,u=u?Et(u):null,u!==null&&(f=l(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(c=null,u=r),c!==u)){if(d=Rn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Xn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?s:Ot(c),h=u==null?s:Ot(u),s=new d(g,m+`leave`,c,n,i),s.target=f,s.relatedTarget=h,g=null,Et(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,c&&u)b:{for(d=Dd,p=c,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;c!==null&&Od(o,s,c,d,!1),u!==null&&f!==null&&Od(o,f,u,d,!0)}}a:{if(s=r?Ot(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var v=br;else if(mr(s))if(xr)v=Ar;else{v=Or;var y=Dr}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&on(r.elementType)&&(v=br):v=kr;if(v&&=v(e,r)){hr(o,v,n,i);break a}y&&y(e,s,r),e===`focusout`&&r&&s.type===`number`&&r.memoizedProps.value!=null&&Zt(s,`number`,s.value)}switch(y=r?Ot(r):window,e){case`focusin`:(mr(y)||y.contentEditable===`true`)&&(Br=y,Vr=r,Hr=null);break;case`focusout`:Hr=Vr=Br=null;break;case`mousedown`:Ur=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Ur=!1,Wr(o,n,i);break;case`selectionchange`:if(zr)break;case`keydown`:case`keyup`:Wr(o,n,i)}var b;if(nr)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else ur?cr(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(ar&&n.locale!==`ko`&&(ur||x!==`onCompositionStart`?x===`onCompositionEnd`&&ur&&(b=Tn()):(Sn=i,Cn=`value`in Sn?Sn.value:Sn.textContent,ur=!0)),y=Ed(r,x),0<y.length&&(x=new Un(x,e,null,n,i),o.push({event:x,listeners:y}),b?x.data=b:(b=lr(n),b!==null&&(x.data=b)))),(b=ir?dr(e,n):fr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Un(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:y,listeners:x}),y.data=b)),md(o,e,r,n,i)}yd(o,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=vn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=vn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=vn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=vn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||tn(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&tn(e,``+r);break;case`className`:zt(e,`class`,r);break;case`tabIndex`:zt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:zt(e,n,r);break;case`style`:an(e,r,a);break;case`data`:if(t!==`object`){zt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=ln(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=ln(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=un);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=ln(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Rt(e,`popover`,r);break;case`xlinkActuate`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Bt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Bt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Bt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Rt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=sn.get(n)||n,Rt(e,n,r))}}function Nd(e,t,n,r,i,a){switch(n){case`style`:an(e,r,a);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?tn(e,r):(typeof r==`number`||typeof r==`bigint`)&&tn(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=un);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!jt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),t=n.slice(2,i?n.length-7:void 0),a=e[vt]||null,a=a==null?null:a[n],typeof a==`function`&&e.removeEventListener(t,a,i),typeof r==`function`)){typeof a!=`function`&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,i);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Rt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}Xt(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&Qt(e,!!r,n,!0):Qt(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}en(e,r,i,a);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(on(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:a=m;break;case`name`:i=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:o=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Yt(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:p=a;break;case`defaultValue`:c=a;break;case`multiple`:o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?Qt(e,!!n,n?[]:``,!1):Qt(e,!!n,t,!0)):Qt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:p=i;break;case`defaultValue`:m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}$t(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(on(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[wt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),Tt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[wt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Tt(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=T.d;T.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=Dt(e);t!==null&&t.tag===5&&t.type===`form`?js(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Jt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),O(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Jt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Jt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Jt(n.imageSizes)+`"]`)):i+=`[href="`+Jt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),O(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Jt(r)+`"][href="`+Jt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),O(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=kt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);O(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=kt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),O(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=kt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),O(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var i=(i=ve.current)?gf(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=kt(i).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var a=kt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(jf(e)))&&!a._p&&(o.instance=a,o.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),a||Nf(i,e,n,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=kt(i).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Af(e){return`href="`+Jt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),O(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Jt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Jt(n.href)+`"]`);if(r)return t.instance=r,O(r),r;var i=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),O(r),Pd(r,`style`,i),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Af(n.href);var a=e.querySelector(jf(i));if(a)return t.state.loading|=4,t.instance=a,O(a),a;r=Mf(n),(i=mf.get(i))&&Rf(r,i),a=(e.ownerDocument||e).createElement(`link`),O(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),t.state.loading|=4,Lf(a,n.precedence,e),t.instance=a;case`script`:return a=Pf(n.src),(i=e.querySelector(Ff(a)))?(t.instance=i,O(i),i):(r=n,(i=mf.get(a))&&(r=h({},n),zf(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),O(i),Pd(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[wt]||a[_t]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,O(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),O(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:te,Provider:null,Consumer:null,_currentValue:fe,_currentValue2:fe,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ot(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ot(0),this.hiddenUpdates=ot(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=vi(3,null,null,t),e.current=a,a.stateNode=e,t=ha(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ja(a),e}function tp(e){return e?(e=gi,e):gi}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Xa(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Za(e,r,t),n!==null&&(hu(n,e,t),Qa(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=pi(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=ft(t);var n=pi(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,up(e,t,n,r)}finally{T.p=a,w.T=i}}function lp(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,up(e,t,n,r)}finally{T.p=a,w.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=Dt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=tt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Je(o);s.entanglements[1]|=c,o&=~c}rd(a),!(W&6)&&(nu=Ie()+500,id(0,!1))}}break;case 31:case 13:s=pi(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=fn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=Et(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Le()){case Re:return 2;case ze:return 8;case Be:case Ve:return 32;case He:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Dt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=Et(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,ht(e.priority,function(){op(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,ht(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);dn=r,n.target.dispatchEvent(r),dn=null}else return t=Dt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=Dt(n);a!==null&&(e.splice(t,3),t-=3,ks(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[vt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[vt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[yt]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=mt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=r.version;if(Lp!==`19.2.4`)throw Error(s(527,Lp,`19.2.4`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.4`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.2.4`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ge=zp.inject(Rp),Ke=zp}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Qs,a=$s,o=ec;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,i,a,o,Pp),e[yt]=t.current,Sd(e),new Fp(t)}})),c=e(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()}))(),l=i(),u=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>GDGC Batna × Firebase — Final Workshop</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
<style>
:root {
  --gb:#4285F4; --gr:#EA4335; --gy:#FBBC05; --gg:#34A853;
  --fb:#FF6D00; --fba:#FFA000;
  --bg-base:#F8F9FE;
  --bg-card:rgba(255,255,255,0.92);
  --bg-card2:rgba(248,249,254,0.85);
  --border:rgba(66,133,244,0.14);
  --border-hover:rgba(66,133,244,0.38);
  --shadow-card:0 4px 28px rgba(66,133,244,0.10), 0 1px 6px rgba(0,0,0,0.06);
  --shadow-hover:0 8px 48px rgba(66,133,244,0.18), 0 2px 12px rgba(0,0,0,0.09);
  --t100:#0F1525; --t200:#1A2238; --t400:#5F6C82; --t600:#9AA0AC;
  --glow-b:0 0 36px rgba(66,133,244,0.22);
  --glow-fire:0 0 36px rgba(255,109,0,0.22);
  --glow-gold:0 0 40px rgba(251,188,5,0.28);
}
:root {
  --gb:#4285F4; --gr:#EA4335; --gy:#FBBC05; --gg:#34A853;
  --fb:#FF6D00; --fba:#FFA000;
  --bg-base:#F8F9FE;
  --bg-card:rgba(255,255,255,0.92);
  --bg-card2:rgba(248,249,254,0.85);
  --border:rgba(66,133,244,0.14);
  --border-hover:rgba(66,133,244,0.38);
  --shadow-card:0 4px 28px rgba(66,133,244,0.10), 0 1px 6px rgba(0,0,0,0.06);
  --shadow-hover:0 8px 48px rgba(66,133,244,0.18), 0 2px 12px rgba(0,0,0,0.09);
  --t100:#0F1525; --t200:#1A2238; --t400:#5F6C82; --t600:#9AA0AC;
  --glow-b:0 0 36px rgba(66,133,244,0.22);
  --glow-fire:0 0 36px rgba(255,109,0,0.22);
  --glow-gold:0 0 40px rgba(251,188,5,0.28);
}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
html,body{height:100%;width:100%;}
body{
  background:var(--bg-base);
  color:var(--t200);
  font-family:'DM Sans','Google Sans',sans-serif;
  overflow:hidden;
  height:100vh;width:100vw;
  cursor:none;
}

/* ══════ CUSTOM CURSOR ══════ */
#cursor{position:fixed;z-index:9999;width:10px;height:10px;border-radius:50%;background:var(--gb);pointer-events:none;transform:translate(-50%,-50%);transition:width .12s,height .12s,background .2s;left:-20px;top:-20px;box-shadow:0 0 8px rgba(66,133,244,0.5);}
#cursorRing{position:fixed;z-index:9998;width:28px;height:28px;border-radius:50%;border:1.5px solid rgba(66,133,244,0.4);pointer-events:none;transform:translate(-50%,-50%);left:-40px;top:-40px;transition:left .1s ease,top .1s ease;}
#trailCanvas{position:fixed;inset:0;z-index:9997;pointer-events:none;}

/* ══════ CANVASES ══════ */
#bgCanvas{position:fixed;inset:0;z-index:0;pointer-events:none;}
#fxCanvas{position:fixed;inset:0;z-index:6;pointer-events:none;opacity:0;transition:opacity .5s;}
#confCanvas{position:fixed;inset:0;z-index:7;pointer-events:none;opacity:0;}
#showcaseCanvas{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0;transition:opacity .8s;}
/* Entry FX canvas — sits ABOVE everything during intro */
#entryCanvas{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:1;}

/* ══════ FULLSCREEN BTN ══════ */
#fsBtn{position:fixed;top:1rem;right:1rem;z-index:9990;background:var(--bg-card);backdrop-filter:blur(12px);border:1px solid var(--border);border-radius:8px;padding:.4rem .75rem;cursor:pointer;font-size:.62rem;font-weight:600;letter-spacing:.1em;color:var(--t400);font-family:'DM Sans',sans-serif;display:flex;align-items:center;gap:.4rem;transition:border-color .2s,color .2s,background .2s,box-shadow .2s;text-transform:uppercase;box-shadow:var(--shadow-card);}
#fsBtn:hover{border-color:var(--gb);color:var(--gb);background:rgba(66,133,244,0.05);box-shadow:var(--glow-b);}

/* ══════════════════════════════════════════
   ENTRY ANIMATION OVERLAY — z-index 950+
══════════════════════════════════════════ */
#entryOverlay{
  position:fixed;inset:0;z-index:950;
  pointer-events:all;
  background:#0A0E1A;
}
#entryOverlay.done{pointer-events:none;}

/* Entry curtains — start CLOSED */
#en-curt-l,#en-curt-r{
  position:absolute;top:0;height:100%;width:51%;will-change:transform;
}
#en-curt-l{
  left:0;
  background:linear-gradient(to right,#02050d 0%,#06111f 100%);
  transform:translateX(0);
}
#en-curt-r{
  right:0;
  background:linear-gradient(to left,#02050d 0%,#06111f 100%);
  transform:translateX(0);
}
#en-curt-l::before{content:'';position:absolute;right:0;top:0;width:3px;height:100%;background:linear-gradient(to bottom,#4285F4,#EA4335,#FBBC05,#34A853);opacity:.6;}
#en-curt-r::before{content:'';position:absolute;left:0;top:0;width:3px;height:100%;background:linear-gradient(to bottom,#4285F4,#EA4335,#FBBC05,#34A853);opacity:.6;}
#en-curt-l::after,#en-curt-r::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.007) 0,rgba(255,255,255,.007) 1px,transparent 1px,transparent 22px);}
@keyframes enCurtOpenL{from{transform:translateX(0)}to{transform:translateX(-101%)}}
@keyframes enCurtOpenR{from{transform:translateX(0)}to{transform:translateX(101%)}}
#en-curt-l.opening{animation:enCurtOpenL 1.2s cubic-bezier(.77,0,.18,1) forwards;}
#en-curt-r.opening{animation:enCurtOpenR 1.2s cubic-bezier(.77,0,.18,1) forwards;}

/* Entry grid bg */
#en-grid{
  position:absolute;inset:0;z-index:1;
  background-image:linear-gradient(rgba(66,133,244,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(66,133,244,.05) 1px,transparent 1px);
  background-size:48px 48px;
  animation:enGridP 2s ease-in-out infinite;
  pointer-events:none;
}
@keyframes enGridP{0%,100%{opacity:1}50%{opacity:.4}}
#en-orb{
  position:absolute;width:560px;height:560px;border-radius:50%;
  background:radial-gradient(circle,rgba(66,133,244,.1) 0%,transparent 70%);
  top:50%;left:50%;transform:translate(-50%,-55%);
  animation:enOrbP 3s ease-in-out infinite;pointer-events:none;z-index:1;
}
@keyframes enOrbP{0%,100%{transform:translate(-50%,-55%) scale(1)}50%{transform:translate(-50%,-55%) scale(1.18)}}

/* Entry preloader card */
#en-card{
  position:absolute;inset:0;z-index:3;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
}
.en-corner{position:absolute;width:44px;height:44px;opacity:.32;}
.en-corner::before,.en-corner::after{content:'';position:absolute;background:#4285F4;}
.en-corner::before{width:2px;height:100%;}
.en-corner::after{width:100%;height:2px;}
.en-corner.tl{top:2rem;left:2rem;}.en-corner.tl::before,.en-corner.tl::after{top:0;left:0;}
.en-corner.tr{top:2rem;right:2rem;transform:scaleX(-1);}.en-corner.tr::before,.en-corner.tr::after{top:0;left:0;}
.en-corner.bl{bottom:2rem;left:2rem;transform:scaleY(-1);}.en-corner.bl::before,.en-corner.bl::after{top:0;left:0;}
.en-corner.br{bottom:2rem;right:2rem;transform:scale(-1,-1);}.en-corner.br::before,.en-corner.br::after{top:0;left:0;}

/* ── Logo wrap ── */
#en-logo-wrap{
  display:flex;flex-direction:column;align-items:center;margin-bottom:2rem;
  opacity:0;transform:translateY(22px) scale(.88);
  transition:opacity .9s cubic-bezier(.34,1.56,.64,1),transform .9s cubic-bezier(.34,1.56,.64,1);
}
#en-logo-wrap.v{opacity:1;transform:translateY(0) scale(1);}

/* pulsing ring behind the logo */
.en-logo-ring-wrap{position:relative;display:flex;align-items:center;justify-content:center;width:110px;height:110px;}
.en-ring-pulse{
  position:absolute;inset:0;border-radius:50%;
  border:1.5px solid rgba(66,133,244,.28);
  animation:enRingPulse 2s ease-out infinite;
}
.en-ring-pulse:nth-child(2){animation-delay:.7s;}
.en-ring-pulse:nth-child(3){animation-delay:1.4s;}
@keyframes enRingPulse{
  0%{transform:scale(1);opacity:.5;}
  100%{transform:scale(1.8);opacity:0;}
}
.en-g-svg{
  width:86px;height:86px;
  object-fit:contain;
  padding:8px;
  border-radius:50%;
  background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.08),rgba(10,14,26,.55) 70%);
  border:1px solid rgba(66,133,244,.22);
  filter:drop-shadow(0 0 18px rgba(66,133,244,.45)) drop-shadow(0 0 36px rgba(66,133,244,.2));
  animation:enFloat 3.5s ease-in-out infinite;
  position:relative;z-index:1;
}
@keyframes enFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}

/* G-bar accent */
.en-gbar{
  display:flex;border-radius:3px;overflow:hidden;margin-top:1rem;margin-bottom:.5rem;
  opacity:0;transition:opacity .5s .5s ease;
}
.en-gbar.v{opacity:1;}
.en-gbar span{width:26px;height:3px;}

#en-name{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:1.8rem;letter-spacing:.3em;text-transform:uppercase;
  color:#fff;margin-top:.2rem;
  opacity:0;transform:translateY(10px);
  transition:opacity .6s .35s ease,transform .6s .35s ease;
  text-shadow:0 0 40px rgba(66,133,244,.4);
}
#en-name.v{opacity:1;transform:translateY(0);}
#en-sub{
  font-family:'DM Sans',sans-serif;font-size:.52rem;letter-spacing:.3em;
  color:rgba(66,133,244,.65);text-transform:uppercase;margin-top:.35rem;
  opacity:0;transition:opacity .5s .55s ease;font-weight:600;
}
#en-sub.v{opacity:1;}

/* ── Status block ── */
#en-status-wrap{
  display:flex;flex-direction:column;align-items:center;gap:.7rem;
  width:280px;
  opacity:0;transform:translateY(12px);
  transition:opacity .5s .7s ease,transform .5s .7s ease;
}
#en-status-wrap.v{opacity:1;transform:translateY(0);}

/* status message cycling */
#en-status-msg{
  font-family:'DM Sans',sans-serif;font-size:.58rem;
  letter-spacing:.16em;color:rgba(255,255,255,.38);
  text-transform:uppercase;font-weight:600;
  min-height:1.2em;text-align:center;
  transition:opacity .3s ease;
}
#en-status-msg.fade{opacity:0;}

/* progress track */
#en-prog-track{
  width:100%;height:2px;
  background:rgba(255,255,255,.06);border-radius:2px;overflow:hidden;
  position:relative;
}
#en-prog-bar{
  height:100%;width:0%;border-radius:2px;
  background:linear-gradient(90deg,#4285F4,#EA4335,#FBBC05,#34A853);
  background-size:280px 100%;
  animation:enShim 1.5s linear infinite;
  transition:width .06s linear;
  box-shadow:0 0 8px rgba(66,133,244,.6);
}
@keyframes enShim{0%{background-position:0 0}100%{background-position:280px 0}}

/* percentage + dots row */
.en-prog-foot{
  display:flex;align-items:center;justify-content:space-between;
  width:100%;margin-top:.1rem;
}
#en-pct{
  font-family:'JetBrains Mono',monospace;font-size:.62rem;
  color:#4285F4;font-weight:700;letter-spacing:.06em;
}
.en-dots-row{display:flex;gap:.4rem;}
.en-dot{width:8px;height:8px;border-radius:50%;animation:enDotB 1.2s ease-in-out infinite;}
.en-dot:nth-child(1){background:#4285F4;animation-delay:0s;}
.en-dot:nth-child(2){background:#EA4335;animation-delay:.15s;}
.en-dot:nth-child(3){background:#FBBC05;animation-delay:.3s;}
.en-dot:nth-child(4){background:#34A853;animation-delay:.45s;}
@keyframes enDotB{0%,80%,100%{transform:translateY(0) scale(1)}40%{transform:translateY(-5px) scale(1.2)}}

/* bottom tag */
#en-tag{
  font-size:.42rem;letter-spacing:.22em;color:rgba(255,255,255,.14);
  text-transform:uppercase;font-weight:700;margin-top:1.6rem;
  opacity:0;transition:opacity .5s .9s ease;
  position:relative;
}
#en-tag::before,#en-tag::after{
  content:'';position:absolute;top:50%;
  width:28px;height:1px;background:rgba(255,255,255,.1);
}
#en-tag::before{right:calc(100% + .6rem);}
#en-tag::after{left:calc(100% + .6rem);}
#en-tag.v{opacity:1;}

/* Entry splash 3-2-1 */
#en-splash{
  position:absolute;inset:0;z-index:4;
  background:transparent;
  display:none;flex-direction:column;align-items:center;justify-content:center;gap:.6rem;
}
#en-splash::before{
  content:'';position:absolute;inset:0;
  background-image:linear-gradient(rgba(66,133,244,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(66,133,244,.04) 1px,transparent 1px);
  background-size:48px 48px;
  pointer-events:none;
}
#en-spl-logo{display:flex;align-items:center;gap:.8rem;position:relative;z-index:1;opacity:0;animation:enRise .5s .2s ease both;}
.en-spl-g{width:48px;height:48px;}
#en-spl-gbar{display:flex;border-radius:3px;overflow:hidden;position:relative;z-index:1;opacity:0;animation:enRise .5s .35s ease both;}
#en-spl-gbar span{width:22px;height:3px;}
#en-spl-lbl{font-family:'DM Sans',sans-serif;font-weight:600;font-size:.54rem;letter-spacing:.28em;color:#9AA0AC;text-transform:uppercase;position:relative;z-index:1;opacity:0;animation:enRise .5s .5s ease both;}
#en-spl-voice{font-size:.5rem;letter-spacing:.22em;color:rgba(66,133,244,.65);text-transform:uppercase;font-weight:700;position:relative;z-index:1;opacity:0;animation:enFade .4s .9s ease both;}
#en-spl-num{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:clamp(6rem,20vw,14rem);
  color:transparent;
  background:linear-gradient(135deg,#4285F4 0%,#FFFFFF 50%,#FBBC05 100%);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  filter:drop-shadow(0 0 40px rgba(66,133,244,.55));
  line-height:1;text-align:center;position:relative;z-index:1;
}
#en-spl-fire{font-size:clamp(5rem,15vw,10rem);text-align:center;display:none;position:relative;z-index:1;animation:enFirePop .55s cubic-bezier(.34,1.56,.64,1) both;}
@keyframes enRise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes enFade{from{opacity:0}to{opacity:1}}
@keyframes enFirePop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:scale(1)}}
@keyframes enCountB{0%{transform:scale(1)}40%{transform:scale(1.3)}70%{transform:scale(.9)}100%{transform:scale(1)}}

/* ══════ PRELOADER — original dark GDGC style ══════ */
#preloader{position:fixed;inset:0;z-index:800;background:#0A0E1A;display:none;flex-direction:column;align-items:center;justify-content:center;gap:0;}
#preloader::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(66,133,244,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(66,133,244,.04) 1px,transparent 1px);background-size:48px 48px;animation:gridPulse 4s ease-in-out infinite;}
#preloader::after{content:'';position:absolute;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(66,133,244,.08) 0%,transparent 70%);top:50%;left:50%;transform:translate(-50%,-55%);animation:glowPulse 3s ease-in-out infinite;}
.pre-logo-wrap{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;margin-bottom:3rem;}
.pre-gdgc-img{width:90px;height:90px;object-fit:contain;opacity:0;transform:scale(0.4) translateY(20px);transition:opacity .8s cubic-bezier(.34,1.56,.64,1),transform .8s cubic-bezier(.34,1.56,.64,1);filter:drop-shadow(0 0 20px rgba(66,133,244,.5));}
.pre-gdgc-img.visible{opacity:1;transform:scale(1) translateY(0);}
.pre-club-name{font-family:'Playfair Display',serif;font-weight:900;font-size:1.5rem;letter-spacing:.25em;text-transform:uppercase;color:#FFFFFF;margin-top:.8rem;opacity:0;transform:translateY(12px);transition:opacity .6s .3s ease,transform .6s .3s ease;}
.pre-club-name.visible{opacity:1;transform:translateY(0);}
.pre-sub{font-size:.55rem;letter-spacing:.3em;color:#9AA0AC;text-transform:uppercase;font-weight:600;margin-top:.3rem;opacity:0;transition:opacity .5s .5s ease;}
.pre-sub.visible{opacity:1;}
.pre-dots{position:relative;z-index:1;display:flex;gap:.6rem;margin-bottom:2rem;opacity:0;transition:opacity .4s .6s ease;}
.pre-dots.visible{opacity:1;}
.pre-dot{width:10px;height:10px;border-radius:50%;animation:dotBounce 1.2s ease-in-out infinite;}
.pre-dot:nth-child(1){background:var(--gb);animation-delay:0s;}
.pre-dot:nth-child(2){background:var(--gr);animation-delay:.15s;}
.pre-dot:nth-child(3){background:var(--gy);animation-delay:.3s;}
.pre-dot:nth-child(4){background:var(--gg);animation-delay:.45s;}
.pre-progress-wrap{position:relative;z-index:1;width:240px;opacity:0;transition:opacity .4s .7s ease;}
.pre-progress-wrap.visible{opacity:1;}
.pre-progress-track{width:100%;height:3px;background:rgba(255,255,255,.06);border-radius:3px;overflow:hidden;}
.pre-progress-bar{height:100%;width:0%;background:linear-gradient(90deg,var(--gb),var(--gr),var(--gy),var(--gg));background-size:240px 100%;border-radius:3px;transition:width .05s linear;animation:shimmer 1.5s linear infinite;}
.pre-progress-label{display:flex;justify-content:space-between;margin-top:.5rem;font-size:.48rem;letter-spacing:.14em;color:#5F6368;font-weight:600;text-transform:uppercase;}
.pre-percent{font-family:'JetBrains Mono',monospace;font-size:.58rem;color:var(--gb);}
.pre-corner{position:absolute;width:40px;height:40px;opacity:.3;}
.pre-corner::before,.pre-corner::after{content:'';position:absolute;background:var(--gb);}
.pre-corner::before{width:2px;height:100%;}
.pre-corner::after{width:100%;height:2px;}
.pre-corner.tl{top:2rem;left:2rem;}.pre-corner.tl::before{top:0;left:0;}.pre-corner.tl::after{top:0;left:0;}
.pre-corner.tr{top:2rem;right:2rem;transform:scaleX(-1);}.pre-corner.tr::before{top:0;left:0;}.pre-corner.tr::after{top:0;left:0;}
.pre-corner.bl{bottom:2rem;left:2rem;transform:scaleY(-1);}.pre-corner.bl::before{top:0;left:0;}.pre-corner.bl::after{top:0;left:0;}
.pre-corner.br{bottom:2rem;right:2rem;transform:scale(-1,-1);}.pre-corner.br::before{top:0;left:0;}.pre-corner.br::after{top:0;left:0;}

/* ══════ SPLASH 3-2-1 ══════ */
#splashScreen{position:fixed;inset:0;z-index:700;background:#0A0E1A;display:none;flex-direction:column;align-items:center;justify-content:center;gap:1.2rem;}
#splashScreen::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(66,133,244,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(66,133,244,.04) 1px,transparent 1px);background-size:48px 48px;}
.splash-logo-row{display:flex;align-items:center;gap:1rem;position:relative;z-index:1;opacity:0;animation:riseUp .6s .2s ease both;}
.spl-gdgc{width:52px;height:52px;object-fit:contain;filter:drop-shadow(0 0 14px rgba(66,133,244,.6));}
.spl-git{height:22px;object-fit:contain;filter:brightness(10);opacity:.7;}
.spl-div{width:1px;height:30px;background:rgba(255,255,255,.12);}
.spl-gbar{display:flex;border-radius:3px;overflow:hidden;position:relative;z-index:1;}
.spl-gbar span{width:24px;height:3px;}
.splash-label{font-size:.58rem;letter-spacing:.3em;color:#9AA0AC;text-transform:uppercase;font-weight:600;position:relative;z-index:1;opacity:0;animation:riseUp .5s .4s ease both;}
.splash-num{font-family:'Playfair Display',serif;font-weight:900;font-size:clamp(6rem,20vw,14rem);color:transparent;background:linear-gradient(135deg,var(--gb) 0%,#FFFFFF 50%,var(--gy) 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 40px rgba(66,133,244,.5));line-height:1;text-align:center;position:relative;z-index:1;}
.splash-fire{font-size:clamp(5rem,15vw,10rem);text-align:center;display:none;position:relative;z-index:1;animation:firePop .55s cubic-bezier(.34,1.56,.64,1) both;}
.splash-voice-label{font-size:.52rem;letter-spacing:.22em;color:rgba(66,133,244,.65);text-transform:uppercase;font-weight:700;position:relative;z-index:1;opacity:0;animation:fadeIn .4s .8s ease both;}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}

/* ══════ WAITING SCENE ══════ */
.scene{position:fixed;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:1rem;overflow-y:auto;transition:opacity .8s;}
.gdgc-nav{position:fixed;top:0;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:.7rem 2rem;background:rgba(248,249,254,0.88);backdrop-filter:blur(20px);border-bottom:1px solid var(--border);opacity:0;transform:translateY(-20px);transition:opacity .5s .1s,transform .5s .1s;box-shadow:0 1px 16px rgba(66,133,244,.07);}
.gdgc-nav.visible{opacity:1;transform:translateY(0);}
.nav-logo{display:flex;align-items:center;gap:.7rem;}
.nav-gdgc-img{width:34px;height:34px;object-fit:contain;}
.nav-club{font-weight:700;font-size:.8rem;letter-spacing:.06em;color:var(--t100);}
.nav-sub{font-size:.44rem;letter-spacing:.18em;color:var(--t600);text-transform:uppercase;margin-top:-.05rem;}
.nav-gbar{display:flex;gap:2px;align-items:center;}
.nav-gbar span{width:6px;height:6px;border-radius:50%;}
.nav-git{height:17px;object-fit:contain;opacity:.6;}
.nav-event-tag{display:flex;align-items:center;gap:.4rem;background:rgba(66,133,244,.07);border:1px solid rgba(66,133,244,.2);border-radius:50px;padding:.24rem .72rem;font-size:.52rem;font-weight:700;letter-spacing:.12em;color:var(--gb);text-transform:uppercase;}
.live-dot{width:6px;height:6px;border-radius:50%;background:var(--gr);animation:livePulse .9s ease-in-out infinite;}
.hero-section{display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:3.5rem;width:100%;max-width:700px;}
.g-dot-tag{display:flex;align-items:center;gap:.5rem;margin-bottom:.9rem;opacity:0;transform:translateY(14px);transition:opacity .5s .2s,transform .5s .2s;}
.g-dot-tag.v{opacity:1;transform:translateY(0);}
.g-dot-tag .dot{width:8px;height:8px;border-radius:50%;}
.g-dot-tag .label{font-size:.56rem;letter-spacing:.2em;font-weight:700;color:var(--t400);text-transform:uppercase;}
.workshop-progress{display:flex;align-items:center;gap:.8rem;margin-bottom:1.2rem;opacity:0;transform:translateY(14px);transition:opacity .5s .28s,transform .5s .28s;}
.workshop-progress.v{opacity:1;transform:translateY(0);}
.ws-step{display:flex;flex-direction:column;align-items:center;gap:.3rem;}
.ws-dot{width:12px;height:12px;border-radius:50%;position:relative;}
.ws-dot.done::after{content:'✓';position:absolute;inset:-3px;display:flex;align-items:center;justify-content:center;font-size:.45rem;color:white;font-weight:900;}
.ws-step:nth-child(1) .ws-dot.done{background:var(--gb);}
.ws-step:nth-child(2) .ws-dot.done{background:var(--gr);}
.ws-step:nth-child(3) .ws-dot.done{background:var(--gy);}
.ws-step:nth-child(4) .ws-dot.done{background:var(--gg);}
.ws-label{font-size:.38rem;letter-spacing:.1em;color:var(--t600);text-transform:uppercase;font-weight:700;}
.ws-line{width:24px;height:1px;background:var(--border);margin-bottom:.8rem;}
.firebase-badge{display:inline-flex;align-items:center;gap:.55rem;background:linear-gradient(135deg,rgba(255,109,0,.09),rgba(255,160,0,.06));border:1px solid rgba(255,109,0,.22);border-radius:50px;padding:.4rem 1.1rem;font-size:.6rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--fba);margin-bottom:.8rem;box-shadow:0 4px 16px rgba(255,109,0,.08);opacity:0;transform:translateY(14px);transition:opacity .5s .35s,transform .5s .35s;}
.firebase-badge.v{opacity:1;transform:translateY(0);}
.fb-dot{width:7px;height:7px;border-radius:50%;background:var(--fba);animation:blinkDot 1.5s ease-in-out infinite;}
.hero-title{font-family:'Playfair Display',serif;font-weight:900;font-size:clamp(2.4rem,6.5vw,4.8rem);line-height:.95;letter-spacing:-.02em;color:var(--t100);margin-bottom:.3rem;opacity:0;transform:translateY(16px);transition:opacity .5s .42s,transform .5s .42s;}
.hero-title.v{opacity:1;transform:translateY(0);}
.hero-title .blue{color:var(--gb);}
.hero-title .fire{color:var(--fb);}
.hero-sub{font-size:.7rem;font-weight:500;letter-spacing:.12em;color:var(--t400);text-transform:uppercase;margin-bottom:1.4rem;opacity:0;transform:translateY(12px);transition:opacity .5s .5s,transform .5s .5s;}
.hero-sub.v{opacity:1;transform:translateY(0);}
.hero-sub .green{color:var(--gg);font-weight:700;}
.timer-card-outer{width:100%;max-width:420px;opacity:0;transform:translateY(16px);transition:opacity .5s .56s,transform .5s .56s;}
.timer-card-outer.v{opacity:1;transform:translateY(0);}
.gdgc-card {
  background: linear-gradient(135deg,
    rgba(255,255,255,.95) 0%,
    rgba(248,249,254,.88) 100%);
  backdrop-filter: blur(28px) saturate(180%);
  border: 1px solid rgba(255,255,255,.7);
  border-radius: 22px;
  position: relative;
  overflow: hidden;
  transition: border-color .3s, box-shadow .3s, transform .3s;
  box-shadow:
    0 8px 32px rgba(66,133,244,.12),
    0 2px 8px rgba(0,0,0,.06),
    inset 0 1px 0 rgba(255,255,255,.9);
  transform-style: preserve-3d;
}
.gdgc-card:hover{border-color:var(--border-hover);box-shadow:var(--shadow-hover);transform:translateY(-3px) rotateX(1.5deg);}
.gdgc-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--gb),var(--gr),var(--gy),var(--gg));}
.gdgc-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg,
    rgba(255,255,255,.4) 0%,
    rgba(255,255,255,.0) 50%);
  pointer-events: none;
  border-radius: 22px;
}
.card-inner{padding:1.4rem 1.8rem 1.2rem;}
.card-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:.9rem;}
.card-title{font-size:.52rem;font-weight:700;letter-spacing:.2em;color:var(--t400);text-transform:uppercase;}
.card-chip{display:flex;align-items:center;gap:.3rem;background:rgba(52,168,83,.08);border:1px solid rgba(52,168,83,.2);border-radius:50px;padding:.2rem .6rem;font-size:.48rem;font-weight:700;letter-spacing:.12em;color:var(--gg);text-transform:uppercase;}
.timer-grid{display:flex;gap:.65rem;align-items:center;justify-content:center;}
.time-block{text-align:center;flex:1;}
.time-box{background:rgba(248,249,254,0.7);border:1px solid var(--border);border-radius:12px;padding:.6rem .25rem .45rem;position:relative;overflow:hidden;cursor:pointer;transition:border-color .2s,background .2s,transform .2s,box-shadow .2s;box-shadow:inset 0 1px 2px rgba(255,255,255,.8),0 2px 6px rgba(66,133,244,.06);}
.time-box:hover{border-color:var(--border-hover);background:white;transform:translateY(-2px);box-shadow:0 6px 20px rgba(66,133,244,.12);}
.time-box.urgent{border-color:rgba(234,67,53,.45)!important;background:rgba(234,67,53,.04)!important;animation:urgentPulse .5s ease-in-out infinite;}
.time-digits{font-family:'JetBrains Mono',monospace;font-weight:700;font-size:2.6rem;line-height:1;color:var(--t100);display:block;transition:transform .15s cubic-bezier(.34,1.56,.64,1);}
.time-digits.tick{transform:scale(1.08);}
.time-digits.urgent-num{color:var(--gr)!important;}
.time-sep{font-family:'JetBrains Mono',monospace;font-weight:700;font-size:2rem;color:rgba(66,133,244,.25);margin-top:-5px;flex:0;animation:blinkSep 1s step-end infinite;}
.card-footer{display:flex;align-items:center;justify-content:center;gap:.45rem;margin-top:.9rem;font-size:.48rem;color:var(--t600);letter-spacing:.1em;text-transform:uppercase;font-weight:600;}
.info-row{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;width:100%;max-width:420px;margin-top:.8rem;opacity:0;transform:translateY(14px);transition:opacity .5s .62s,transform .5s .62s;}
.info-row.v{opacity:1;transform:translateY(0);}
.info-card{background:var(--bg-card);backdrop-filter:blur(16px);border:1px solid var(--border);border-radius:14px;padding:.75rem .9rem;transition:border-color .2s,box-shadow .2s,transform .2s;box-shadow:var(--shadow-card);}
.info-card:hover{border-color:var(--border-hover);box-shadow:var(--shadow-hover);transform:translateY(-2px);}
.ic-label{font-size:.44rem;letter-spacing:.14em;color:var(--t600);text-transform:uppercase;font-weight:700;margin-bottom:.3rem;}
.ic-name{font-size:.75rem;font-weight:700;color:var(--gg);}
.ic-role{font-size:.5rem;color:var(--t400);font-weight:500;margin-top:.1rem;}
.ic-tags{display:flex;gap:.25rem;margin-top:.35rem;flex-wrap:wrap;}
.ic-tag{font-size:.38rem;padding:.1rem .45rem;border-radius:50px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;border:1px solid;}
.ict-blue{color:var(--gb);background:rgba(66,133,244,.06);border-color:rgba(66,133,244,.2);}
.ict-green{color:var(--gg);background:rgba(52,168,83,.06);border-color:rgba(52,168,83,.18);}
.learned-wrap{grid-column:1/-1;}
.ic-chips{display:flex;flex-wrap:wrap;gap:.28rem;margin-top:.3rem;}
.lchip{font-size:.44rem;padding:.2rem .55rem;border-radius:50px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;border:1px solid;}
.lc-b{color:var(--gb);background:rgba(66,133,244,.06);border-color:rgba(66,133,244,.18);}
.lc-g{color:var(--gg);background:rgba(52,168,83,.06);border-color:rgba(52,168,83,.18);}
.lc-y{color:#B88A00;background:rgba(251,188,5,.06);border-color:rgba(251,188,5,.22);}
.lc-r{color:var(--gr);background:rgba(234,67,53,.05);border-color:rgba(234,67,53,.18);}
.set-wrap{margin-top:.7rem;text-align:center;opacity:0;transform:translateY(12px);transition:opacity .5s .7s,transform .5s .7s;}
.set-wrap.v{opacity:1;transform:translateY(0);}
.set-label{font-size:.44rem;letter-spacing:.16em;color:var(--t600);text-transform:uppercase;font-weight:700;margin-bottom:.38rem;}
.time-input{background:var(--bg-card);border:1px solid var(--border);border-radius:8px;color:var(--gb);font-family:'JetBrains Mono',monospace;font-weight:700;font-size:.8rem;padding:.38rem .85rem;outline:none;text-align:center;cursor:pointer;transition:border-color .2s,box-shadow .2s;box-shadow:var(--shadow-card);}
.time-input:focus{border-color:var(--gb);box-shadow:0 0 0 3px rgba(66,133,244,.1);}
.time-input::-webkit-calendar-picker-indicator{cursor:pointer;opacity:.6;}
.demo-hint{font-size:.38rem;letter-spacing:.1em;color:var(--t600);margin-top:.3rem;text-transform:uppercase;}

/* SOCIAL WALL */
#socialWall{position:fixed;right:1rem;top:50%;transform:translateY(-50%);z-index:3;width:195px;display:flex;flex-direction:column;gap:.4rem;pointer-events:none;opacity:0;transition:opacity .5s 2.2s;}
.discord-msg{background:rgba(255,255,255,.96);backdrop-filter:blur(12px);border:1px solid var(--border);border-radius:12px;padding:.45rem .65rem;font-size:.56rem;font-weight:500;color:var(--t200);transform:translateX(210px);transition:transform .45s cubic-bezier(.34,1.56,.64,1),opacity .4s;box-shadow:var(--shadow-card);}
.discord-msg.visible{transform:translateX(0);}
.dm-user{font-weight:800;font-size:.5rem;margin-bottom:.14rem;}
.dm-u1{color:var(--gb);}.dm-u2{color:var(--gg);}.dm-u3{color:var(--gr);}.dm-u4{color:#B88A00;}.dm-u5{color:#AB47BC;}

/* ARROW + MOON */
.arrow-deco{position:fixed;left:2%;top:52%;transform:rotate(-8deg);pointer-events:none;z-index:3;animation:wobble 3s ease-in-out infinite;opacity:.28;}
.moon-deco{position:fixed;top:4rem;left:2rem;z-index:3;opacity:0;transition:opacity .5s 1.8s;pointer-events:none;animation:moonGlow 3s ease-in-out infinite;}

/* STATS */
#statsOverlay{display:none;position:fixed;inset:0;z-index:30;background:rgba(248,249,254,.97);backdrop-filter:blur(24px);flex-direction:column;align-items:center;justify-content:center;padding:2rem;}
#statsOverlay::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(66,133,244,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(66,133,244,.03) 1px,transparent 1px);background-size:48px 48px;}
#statsOverlay.active{display:flex;}
.stats-gbar{display:flex;border-radius:3px;overflow:hidden;margin-bottom:1.5rem;opacity:0;transition:opacity .5s .2s;}
.stats-gbar span{width:36px;height:4px;}
.stats-gbar.v{opacity:1;}
.stats-title{font-family:'Playfair Display',serif;font-weight:900;font-size:clamp(1.4rem,4vw,2.4rem);color:var(--t100);text-align:center;margin-bottom:.4rem;position:relative;z-index:1;opacity:0;transform:translateY(18px);transition:opacity .5s,transform .5s;}
.stats-sub{font-size:.56rem;letter-spacing:.22em;color:var(--t400);text-transform:uppercase;text-align:center;margin-bottom:2rem;position:relative;z-index:1;opacity:0;transform:translateY(14px);transition:opacity .5s .15s,transform .5s .15s;}
.stats-title.v,.stats-sub.v{opacity:1;transform:translateY(0);}
.stats-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;max-width:480px;width:100%;position:relative;z-index:1;}
.stat-card{background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:1.1rem .9rem;text-align:center;opacity:0;transform:translateY(20px) scale(.92);transition:opacity .5s,transform .5s cubic-bezier(.34,1.56,.64,1),border-color .2s,box-shadow .2s;position:relative;overflow:hidden;box-shadow:var(--shadow-card);}
.stat-card.v{opacity:1;transform:translateY(0) scale(1);}
.stat-card:hover{border-color:var(--border-hover);box-shadow:var(--shadow-hover);transform:translateY(-4px) scale(1.02)!important;}
.stat-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;}
.stat-card:nth-child(1)::before{background:var(--gb);}
.stat-card:nth-child(2)::before{background:var(--gr);}
.stat-card:nth-child(3)::before{background:var(--gy);}
.stat-num{font-family:'Playfair Display',serif;font-weight:900;font-size:2rem;line-height:1;color:var(--t100);}
.stat-lbl{font-size:.46rem;letter-spacing:.14em;color:var(--t400);text-transform:uppercase;font-weight:700;margin-top:.28rem;}
.stats-cta{margin-top:2rem;position:relative;z-index:1;background:linear-gradient(135deg,var(--gb),#5B9CF6);color:white;border:none;border-radius:50px;padding:.85rem 2rem;font-family:'DM Sans',sans-serif;font-weight:700;font-size:.88rem;cursor:pointer;box-shadow:0 6px 24px rgba(66,133,244,.28);opacity:0;transform:translateY(14px);transition:opacity .5s .5s,transform .5s .5s,box-shadow .2s,scale .2s;}
.stats-cta.v{opacity:1;transform:translateY(0);}
.stats-cta:hover{box-shadow:0 10px 36px rgba(66,133,244,.42);scale:1.03;}

/* OPEN BTN */
.open-btn{display:none;position:fixed;inset:0;z-index:22;flex-direction:column;align-items:center;justify-content:center;gap:1rem;background:var(--bg-base);}
.open-btn.visible{display:flex;z-index:25;}
.success-card{background:var(--bg-card);backdrop-filter:blur(20px);border:1px solid var(--border);border-radius:20px;padding:2rem 2.4rem 1.8rem;text-align:center;max-width:360px;width:90%;position:relative;overflow:hidden;animation:riseUp .7s ease both;box-shadow:var(--shadow-hover);}
.success-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--gb),var(--gr),var(--gy),var(--gg));}
.success-icon{font-size:2.8rem;margin-bottom:.6rem;display:block;animation:popIn .6s .15s cubic-bezier(.34,1.56,.64,1) both;}
.success-badge{display:inline-flex;align-items:center;gap:.4rem;background:rgba(52,168,83,.07);border:1px solid rgba(52,168,83,.22);color:var(--gg);border-radius:50px;padding:.26rem .8rem;font-size:.54rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-bottom:.8rem;}
.success-title{font-family:'Playfair Display',serif;font-weight:900;font-size:1.4rem;color:var(--t100);margin-bottom:.28rem;}
.success-sub{font-size:.66rem;color:var(--t400);font-weight:500;margin-bottom:1.4rem;line-height:1.55;}
.tap-wrap{position:relative;display:inline-block;}
.ring-gb{position:absolute;inset:-10px;border-radius:50px;border:1.5px solid rgba(66,133,244,.2);animation:ringExpBlue 2s ease-out infinite;}
.ring-gb:nth-child(2){animation-delay:.7s;}
.tap-btn{background:linear-gradient(135deg,var(--gb),#5B9CF6);color:white;border:none;border-radius:50px;padding:.85rem 2rem;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:700;font-size:.88rem;box-shadow:0 6px 24px rgba(66,133,244,.3);transition:transform .2s cubic-bezier(.34,1.56,.64,1),box-shadow .2s;position:relative;overflow:hidden;animation:breatheBlue 2s ease-in-out infinite;}
.tap-btn:hover{transform:scale(1.05);}
.tap-btn:active{transform:scale(.96);}

/* CELEBRATION */
#celebration{display:none;position:fixed;inset:0;z-index:20;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,#0A0E1A 0%,#0F1525 60%,#141B2D 100%);opacity:0;padding:1.5rem;perspective:1200px;}
#celebration.active{display:flex;}
#celebration::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(66,133,244,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(66,133,244,.04) 1px,transparent 1px);background-size:40px 40px;pointer-events:none;}
#celebration::after{content:'';position:absolute;width:800px;height:800px;border-radius:50%;background:radial-gradient(circle,rgba(66,133,244,.1) 0%,transparent 70%);top:50%;left:50%;transform:translate(-50%,-55%);pointer-events:none;}
#celebration.showcase-mode{background:transparent;}
#celebration.showcase-mode::before,#celebration.showcase-mode::after{opacity:.16;}
#celebration.showcase-mode .thankyou-ring{opacity:.12;}
.celeb-logos{display:flex;align-items:center;gap:1rem;margin-bottom:.8rem;opacity:0;transform:translateY(14px);}
.celeb-gdgc{width:44px;height:44px;object-fit:contain;filter:drop-shadow(0 0 12px rgba(66,133,244,.5));}
.celeb-git{height:19px;object-fit:contain;filter:brightness(10);opacity:.65;}
.celeb-ldiv{width:1px;height:26px;background:rgba(255,255,255,.15);}
.celeb-badge{font-size:.52rem;letter-spacing:.24em;color:rgba(255,255,255,.5);text-transform:uppercase;margin-bottom:.5rem;opacity:0;transform:translateY(12px);text-align:center;}
.celeb-avatar-wrap{position:relative;display:flex;align-items:center;justify-content:center;width:80px;height:80px;margin-bottom:.4rem;}
.celeb-avatar-ring{position:absolute;inset:-6px;border-radius:50%;border:2px solid rgba(66,133,244,.4);animation:ringExpAvatar 2s ease-out infinite;}
.celeb-avatar{width:68px;height:68px;border-radius:50%;object-fit:cover;display:block;border:3px solid rgba(255,255,255,.2);box-shadow:0 0 32px rgba(52,168,83,.5);}
.celeb-presenter{opacity:0;transform:scale(.5);display:flex;flex-direction:column;align-items:center;}
.celeb-line1{font-family:'DM Sans',sans-serif;font-weight:700;font-size:clamp(1.2rem,3.2vw,2.35rem);letter-spacing:.18em;color:rgba(255,255,255,.94);text-shadow:0 3px 18px rgba(0,0,0,.62);opacity:0;transform:translateY(18px);text-align:center;}
.celeb-name-wrap{position:relative;opacity:0;transform:scale(.55);z-index:12;}
.celeb-name{font-family:'Playfair Display',serif;font-weight:900;font-size:clamp(2rem,6.5vw,5.5rem);line-height:.95;letter-spacing:.01em;text-align:center;background:linear-gradient(135deg,#FFF 0%,var(--gb) 40%,#FFF 60%,var(--gy) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;text-rendering:geometricPrecision;filter:drop-shadow(0 3px 20px rgba(66,133,244,.42));text-shadow:0 4px 22px rgba(0,0,0,.55);}
.glitch-clone{position:absolute;inset:0;font-family:'Playfair Display',serif;font-weight:900;font-size:clamp(2rem,6.5vw,5.5rem);line-height:.9;text-align:center;opacity:0;pointer-events:none;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;}
#gc1{background:linear-gradient(135deg,rgba(66,133,244,.7),transparent 60%);}
#gc2{background:linear-gradient(135deg,rgba(251,188,5,.6),transparent 60%);}
.celeb-role{font-size:.58rem;letter-spacing:.2em;color:var(--gb);text-transform:uppercase;margin-top:.45rem;opacity:0;transform:translateY(12px);text-align:center;position:relative;z-index:12;text-shadow:0 2px 12px rgba(0,0,0,.52);}
.celeb-gbar{display:flex;gap:5px;justify-content:center;margin:.6rem 0;opacity:0;}
.celeb-gbar span{width:28px;height:3px;border-radius:3px;}
.celeb-msg{font-family:'DM Sans',sans-serif;font-size:clamp(.8rem,1.9vw,1.04rem);font-weight:500;color:rgba(255,255,255,.9);text-align:center;max-width:620px;line-height:1.72;letter-spacing:.02em;text-shadow:0 2px 10px rgba(0,0,0,.38);opacity:0;transform:translateY(12px);margin-top:.7rem;font-style:italic;min-height:3.3rem;position:relative;z-index:12;}
.celeb-tags{display:flex;gap:.4rem;flex-wrap:wrap;justify-content:center;margin-top:.9rem;opacity:0;}
.tag-pill{padding:.24rem .7rem;border-radius:50px;font-size:.48rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;}
.t-b{border:1px solid rgba(66,133,244,.4);color:var(--gb);background:rgba(66,133,244,.1);}
.t-g{border:1px solid rgba(52,168,83,.4);color:var(--gg);background:rgba(52,168,83,.1);}
.t-y{border:1px solid rgba(251,188,5,.35);color:var(--gy);background:rgba(251,188,5,.08);}
.t-r{border:1px solid rgba(234,67,53,.3);color:var(--gr);background:rgba(234,67,53,.07);}
.best-last{font-family:'Playfair Display',serif;font-weight:900;font-size:clamp(0.9rem,2.8vw,2.2rem);letter-spacing:.03em;text-align:center;color:transparent;-webkit-text-stroke:1.5px var(--gb);opacity:0;margin-top:.7rem;max-width:min(100%,90vw);padding:0 1rem;box-sizing:border-box;}
.thankyou-ring{position:absolute;inset:0;pointer-events:none;overflow:hidden;}
.thankyou-ring::before{content:'';position:absolute;top:-20%;left:-20%;width:140%;height:140%;border-radius:50%;border:1px solid rgba(251,188,5,.08);animation:spinRing 18s linear infinite;}
.thankyou-ring::after{content:'';position:absolute;top:-30%;left:-30%;width:160%;height:160%;border-radius:50%;border:1px dashed rgba(66,133,244,.06);animation:spinRing 28s linear infinite reverse;}
@keyframes spinRing{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes celebRevealUp{
  0%{opacity:0;transform:translate3d(0,24px,0) scale(.98);filter:blur(4px);}
  60%{opacity:1;transform:translate3d(0,-1px,0) scale(1.01);filter:blur(0);}
  100%{opacity:1;transform:translate3d(0,0,0) scale(1);filter:blur(0);}
}
@keyframes celebRevealPop{
  0%{opacity:0;transform:scale(.72) translateY(14px);filter:blur(3px);}
  65%{opacity:1;transform:scale(1.03) translateY(0);filter:blur(0);}
  100%{opacity:1;transform:scale(1) translateY(0);filter:blur(0);}
}
@keyframes celebRevealSoft{
  from{opacity:0;filter:blur(3px);}
  to{opacity:1;filter:blur(0);}
}

/* CURTAINS (workshop) */
#curtains{display:none;position:fixed;inset:0;z-index:50;pointer-events:none;}
#curtains.active{display:block;}
.curt-l,.curt-r{position:absolute;top:0;width:51%;height:100%;will-change:transform;}
.curt-l{left:0;transform:translateX(-101%);background:linear-gradient(to right,#02050d 0%,#06111f 100%);}
.curt-r{right:0;transform:translateX(101%);background:linear-gradient(to left,#02050d 0%,#06111f 100%);}
.curt-l.close{animation:curtL 2s cubic-bezier(.77,0,.18,1) forwards;}
.curt-r.close{animation:curtR 2s cubic-bezier(.77,0,.18,1) forwards;}
.curt-l::before{content:'';position:absolute;right:0;top:0;width:4px;height:100%;background:linear-gradient(to bottom,var(--gb),var(--gr),var(--gy),var(--gg));opacity:.55;}
.curt-r::before{content:'';position:absolute;left:0;top:0;width:4px;height:100%;background:linear-gradient(to bottom,var(--gb),var(--gr),var(--gy),var(--gg));opacity:.55;}
.curt-l::after,.curt-r::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.007) 0,rgba(255,255,255,.007) 1px,transparent 1px,transparent 22px);}

/* FAREWELL */
#farewell{display:none;position:fixed;inset:0;z-index:60;flex-direction:column;align-items:center;justify-content:center;background:#0A0E1A;opacity:0;padding:1.5rem;}
#farewell::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(66,133,244,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(66,133,244,.04) 1px,transparent 1px);background-size:50px 50px;pointer-events:none;animation:gridPulse 5s ease-in-out infinite;}
#farewell::after{content:'';position:absolute;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(66,133,244,.09) 0%,transparent 70%);top:50%;left:50%;transform:translate(-50%,-55%);pointer-events:none;}
#farewell.active{display:flex;}
#farewell.fade-in{animation:celebFade 1.4s ease .3s forwards;}
.fw-logos{display:flex;align-items:center;gap:1.1rem;margin-bottom:1.4rem;opacity:0;transform:translateY(18px);}
.fw-gdgc{width:62px;height:62px;object-fit:contain;filter:drop-shadow(0 0 20px rgba(66,133,244,.6));}
.fw-git{height:24px;object-fit:contain;filter:brightness(10);opacity:.7;}
.fw-ldiv{width:1px;height:36px;background:rgba(255,255,255,.14);}
.fw-gbar{display:flex;border-radius:3px;overflow:hidden;margin-bottom:1.4rem;opacity:0;}
.fw-gbar span{width:30px;height:4px;}
.fw-eyebrow{font-size:.52rem;letter-spacing:.3em;color:rgba(255,255,255,.4);text-transform:uppercase;font-weight:700;margin-bottom:.8rem;opacity:0;transform:translateY(12px);text-align:center;position:relative;z-index:1;}
.fw-see{font-family:'DM Sans',sans-serif;font-weight:300;font-size:clamp(1.2rem,3.5vw,2.5rem);letter-spacing:.15em;color:rgba(255,255,255,.28);opacity:0;transform:translateY(16px);text-align:center;position:relative;z-index:1;}
.fw-you{font-family:'Playfair Display',serif;font-weight:900;font-size:clamp(3.4rem,11vw,8.5rem);line-height:.88;letter-spacing:.02em;text-align:center;background:linear-gradient(135deg,var(--gb) 0%,#fff 35%,var(--gy) 65%,var(--gb) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;filter:drop-shadow(0 0 45px rgba(66,133,244,.45));opacity:0;transform:scale(.7);position:relative;z-index:1;}
.fw-soon{font-family:'Playfair Display',serif;font-weight:700;font-size:clamp(1.4rem,4vw,3.2rem);letter-spacing:.1em;color:rgba(255,255,255,.4);opacity:0;transform:translateY(16px);text-align:center;position:relative;z-index:1;}
.fw-next{font-family:'DM Sans',sans-serif;font-style:italic;font-size:clamp(.74rem,1.6vw,.9rem);color:rgba(255,255,255,.3);letter-spacing:.06em;text-align:center;opacity:0;transform:translateY(12px);margin-bottom:1.5rem;font-weight:500;position:relative;z-index:1;}
.fw-label{font-size:.62rem;letter-spacing:.12em;color:rgba(255,255,255,.72);text-transform:uppercase;font-weight:700;opacity:0;margin-top:.8rem;position:relative;z-index:1;text-align:center;}
.fw-btns{display:flex;gap:.7rem;flex-wrap:wrap;justify-content:center;opacity:0;transform:translateY(12px);position:relative;z-index:1;}
.replay-btn{display:flex;align-items:center;gap:.4rem;background:rgba(255,255,255,.06);border:1px solid rgba(66,133,244,.22);color:rgba(255,255,255,.5);border-radius:50px;padding:.48rem 1.2rem;font-family:'DM Sans',sans-serif;font-weight:600;font-size:.64rem;letter-spacing:.08em;cursor:pointer;transition:background .2s,color .2s,border-color .2s,box-shadow .2s;}
.replay-btn:hover{background:rgba(66,133,244,.12);color:var(--gb);border-color:rgba(66,133,244,.4);box-shadow:0 0 20px rgba(66,133,244,.2);}
.share-btn{display:flex;align-items:center;gap:.4rem;background:linear-gradient(135deg,var(--gb),#5B9CF6);color:white;border:none;border-radius:50px;padding:.48rem 1.2rem;font-family:'DM Sans',sans-serif;font-weight:700;font-size:.64rem;letter-spacing:.08em;cursor:pointer;box-shadow:0 4px 20px rgba(66,133,244,.35);transition:transform .2s,box-shadow .2s;}
.share-btn:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 8px 32px rgba(66,133,244,.5);}
.fw-star{position:absolute;border-radius:50%;pointer-events:none;}
.fw-podium{position:relative;z-index:1;margin:.8rem 0;opacity:0;transform:translateY(20px) rotateX(20deg);transform-style:preserve-3d;}
.podium-card{background:rgba(20,27,45,0.88);border:1px solid rgba(66,133,244,.22);border-radius:20px;padding:1rem 1.6rem;display:flex;align-items:center;gap:.8rem;box-shadow:0 8px 40px rgba(66,133,244,.15),0 24px 50px rgba(0,0,0,.45);transform-style:preserve-3d;backdrop-filter:blur(20px);}
.podium-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;border-radius:20px 20px 0 0;background:linear-gradient(90deg,var(--gb),var(--gr),var(--gy),var(--gg));}
.podium-avatar{width:52px;height:52px;border-radius:50%;object-fit:cover;display:block;flex-shrink:0;box-shadow:0 4px 18px rgba(52,168,83,.45);border:2px solid rgba(255,255,255,.18);}
.podium-name{font-family:'Playfair Display',serif;font-weight:900;font-size:1rem;color:#fff;}
.podium-role{font-size:.48rem;letter-spacing:.12em;color:rgba(255,255,255,.4);text-transform:uppercase;font-weight:600;margin-top:.1rem;}
.podium-stars{font-size:.9rem;margin-top:.2rem;filter:drop-shadow(0 0 6px rgba(251,188,5,.6));}

/* EASTER EGG */
#easterEgg{position:fixed;inset:0;z-index:600;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(248,249,254,.97);backdrop-filter:blur(16px);}
#easterEgg.active{display:flex;animation:celebFade .5s ease both;}
#easterEgg::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(66,133,244,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(66,133,244,.04) 1px,transparent 1px);background-size:40px 40px;}
.egg-gbar{display:flex;border-radius:3px;overflow:hidden;margin-bottom:1.2rem;position:relative;z-index:1;}
.egg-gbar span{width:40px;height:5px;}
.egg-text{font-family:'Playfair Display',serif;font-weight:900;font-size:clamp(3rem,10vw,7rem);text-align:center;background:linear-gradient(135deg,var(--gb),var(--gr),var(--gy),var(--gg));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:popIn .5s cubic-bezier(.34,1.56,.64,1) both;position:relative;z-index:1;}
.egg-sub{font-size:.66rem;letter-spacing:.25em;color:var(--t400);text-transform:uppercase;margin-top:.8rem;font-weight:700;position:relative;z-index:1;}
.egg-close{margin-top:2rem;background:rgba(255,255,255,.8);border:1px solid var(--border);color:var(--t400);border-radius:50px;padding:.48rem 1.4rem;font-family:'DM Sans',sans-serif;font-size:.66rem;cursor:pointer;position:relative;z-index:1;transition:border-color .2s,color .2s,box-shadow .2s;box-shadow:var(--shadow-card);}
.egg-close:hover{border-color:var(--gb);color:var(--gb);box-shadow:var(--glow-b);}

#toast{position:fixed;bottom:2rem;left:50%;transform:translateX(-50%) translateY(20px);background:var(--bg-card);color:var(--t200);border:1px solid var(--border);font-family:'DM Sans',sans-serif;font-size:.64rem;font-weight:600;padding:.55rem 1.2rem;border-radius:50px;z-index:9999;opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;white-space:nowrap;box-shadow:var(--shadow-hover);}
#toast.show{opacity:1;transform:translateX(-50%) translateY(0);}

/* ══════ ALL KEYFRAMES ══════ */
@keyframes riseUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes popIn{from{opacity:0;transform:scale(0)}to{opacity:1;transform:scale(1)}}
@keyframes firePop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:scale(1)}}
@keyframes celebFade{from{opacity:0}to{opacity:1}}
@keyframes blinkSep{0%,100%{opacity:.25}50%{opacity:0}}
@keyframes blinkDot{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes breatheBlue{0%,100%{box-shadow:0 6px 22px rgba(66,133,244,.32)}50%{box-shadow:0 8px 34px rgba(66,133,244,.54),0 0 50px rgba(66,133,244,.12)}}
@keyframes wobble{0%,100%{transform:rotate(-8deg) translateY(0)}50%{transform:rotate(-8deg) translateY(-9px)}}
@keyframes ringExpBlue{0%{width:calc(100% + 20px);height:calc(100% + 20px);opacity:.4;top:-10px;left:-10px}100%{width:calc(210% + 20px);height:calc(210% + 20px);opacity:0;top:calc(-55% - 10px);left:calc(-55% - 10px)}}
@keyframes urgentPulse{0%,100%{box-shadow:none}50%{box-shadow:0 0 14px rgba(234,67,53,.3)}}
@keyframes curtL{from{transform:translateX(-101%)}to{transform:translateX(0)}}
@keyframes curtR{from{transform:translateX(101%)}to{transform:translateX(0)}}
@keyframes ringExpAvatar{0%{inset:-6px;opacity:.5}100%{inset:-22px;opacity:0}}
@keyframes livePulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.65)}}
@keyframes moonGlow{0%,100%{filter:drop-shadow(0 0 6px rgba(255,215,100,.4))}50%{filter:drop-shadow(0 0 18px rgba(255,215,100,.7))}}
@keyframes dotBounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-10px)}}
@keyframes gridPulse{0%,100%{opacity:1}50%{opacity:.5}}
@keyframes shimmer{0%{background-position:0 0}100%{background-position:240px 0}}
@keyframes countBounce{0%{transform:scale(1)}40%{transform:scale(1.3)}70%{transform:scale(.9)}100%{transform:scale(1)}}
@keyframes glowPulse{0%,100%{transform:translate(-50%,-55%) scale(1)}50%{transform:translate(-50%,-55%) scale(1.2)}}
@keyframes pulse{0%,100%{opacity:.4}50%{opacity:1}}

/* ── Aurora background on entry overlay ── */
#en-aurora{
  position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;
}
#en-aurora::before{
  content:'';position:absolute;
  width:160%;height:160%;top:-30%;left:-30%;
  background:radial-gradient(ellipse 60% 40% at 30% 40%,rgba(66,133,244,.13) 0%,transparent 60%),
             radial-gradient(ellipse 50% 35% at 75% 65%,rgba(52,168,83,.09) 0%,transparent 55%),
             radial-gradient(ellipse 40% 30% at 55% 20%,rgba(251,188,5,.07) 0%,transparent 50%);
  animation:auroraDrift 8s ease-in-out infinite alternate;
}
#en-aurora::after{
  content:'';position:absolute;
  width:140%;height:140%;top:-20%;left:-20%;
  background:radial-gradient(ellipse 45% 30% at 70% 30%,rgba(234,67,53,.06) 0%,transparent 55%),
             radial-gradient(ellipse 55% 40% at 25% 70%,rgba(66,133,244,.08) 0%,transparent 60%);
  animation:auroraDrift 11s ease-in-out infinite alternate-reverse;
}
@keyframes auroraDrift{
  0%{transform:translate(0,0) scale(1);}
  100%{transform:translate(3%,2%) scale(1.04);}
}

/* ── Spinner ring on logo ── */
.en-spinner-ring{
  position:absolute;inset:-6px;border-radius:50%;
  border:1.5px solid transparent;
  border-top-color:rgba(66,133,244,.55);
  border-right-color:rgba(251,188,5,.35);
  animation:enSpin 2.4s linear infinite;
}
@keyframes enSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}

/* ── Screen flash overlay (sits inside entryOverlay above canvas, below splash) ── */
#en-flash{
  position:absolute;inset:0;z-index:3;pointer-events:none;
  opacity:0;transition:opacity .08s ease;
}

/* ── Wait scene scale-reveal ── */
#waitScene{transform:scale(.97);transition:opacity .8s,transform .8s cubic-bezier(.34,1.56,.64,1);}
#waitScene.revealed{transform:scale(1);}

/* ── Timer caution state (60s) ── */
.time-box.caution{border-color:rgba(251,188,5,.5)!important;background:rgba(251,188,5,.03)!important;}
.time-digits.caution-num{color:#B88A00!important;}
/* ── Timer warning state (30s) ── */
.time-box.warning{border-color:rgba(255,109,0,.5)!important;background:rgba(255,109,0,.04)!important;}
.time-digits.warning-num{color:#E65100!important;}

/* ── Secret easter egg hint ── */
#secretHint{
  position:fixed;bottom:1.2rem;left:1.4rem;z-index:5;
  font-size:.38rem;letter-spacing:.18em;color:rgba(66,133,244,.06);
  text-transform:uppercase;font-weight:700;
  cursor:default;transition:color .4s ease;
  user-select:none;
}
#secretHint:hover{color:rgba(66,133,244,.18);}

/* ── Celeb message shimmer after typeout ── */
@keyframes msgShimmer{
  0%{background-position:200% center;}
  100%{background-position:-200% center;}
}
.celeb-msg.shimmering{
  background:linear-gradient(90deg,
    rgba(255,255,255,.9) 0%,
    rgba(255,255,255,1) 42%,
    rgba(66,133,244,.92) 56%,
    rgba(255,255,255,.9) 100%);
  background-size:200% auto;
  -webkit-background-clip:text;background-clip:text;
  -webkit-text-fill-color:transparent;
  animation:msgShimmer 6s linear infinite;
}

/* ── Podium star pop animation ── */
.podium-star{
  display:inline-block;
  opacity:0;transform:scale(0);
  transition:opacity .25s cubic-bezier(.34,1.56,.64,1),transform .25s cubic-bezier(.34,1.56,.64,1);
  filter:drop-shadow(0 0 6px rgba(251,188,5,.7));
}
.podium-star.popped{opacity:1;transform:scale(1);}

/* ══════════════════════════════════════════
   SCENE: PRESENTER CARDS GRID
════════════════════════════════════════════ */
#presenterScene{
  display:none;position:fixed;inset:0;z-index:19;
  background:#05080f;
  flex-direction:column;align-items:center;justify-content:center;
  overflow-y:auto;padding:2rem 1rem;
}
#presenterScene.active{display:flex;}
#presenterScene::before{
  content:'';position:absolute;inset:0;
  background-image:linear-gradient(rgba(66,133,244,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(66,133,244,.04) 1px,transparent 1px);
  background-size:40px 40px;pointer-events:none;
}
.presenter-header{
  position:relative;z-index:1;text-align:center;margin-bottom:2rem;
  opacity:0;transform:translateY(18px);
  transition:opacity .7s ease,transform .7s ease;
}
.presenter-header.v{opacity:1;transform:translateY(0);}
.presenter-title{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:clamp(1.8rem,5vw,3.2rem);color:#fff;
  letter-spacing:.02em;margin-bottom:.4rem;
}
.presenter-title .highlight{
  background:linear-gradient(135deg,#4285F4,#FBBC05,#34A853);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  background-clip:text;
}
.presenter-sub{
  font-size:.64rem;letter-spacing:.2em;color:rgba(255,255,255,.5);
  text-transform:uppercase;font-weight:600;
}
.presenter-grid{
  display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
  gap:1.8rem;max-width:1500px;width:100%;
  position:relative;z-index:1;
  opacity:0;transform:translateY(24px);
  transition:opacity .75s ease,transform .85s cubic-bezier(.22,1,.36,1);
}
.presenter-grid.v{opacity:1;transform:translateY(0);}
.presenter-card{
  background:linear-gradient(135deg,rgba(13,18,30,.9),rgba(10,14,26,.85));
  backdrop-filter:blur(25px);
  border:1px solid rgba(66,133,244,.22);border-radius:20px;
  padding:0;text-align:center;
  cursor:pointer;position:relative;overflow:hidden;
  transition:border-color .45s,box-shadow .45s,transform .45s cubic-bezier(.22,1,.36,1),background .45s;
  box-shadow:0 8px 32px rgba(66,133,244,.12),inset 0 1px 0 rgba(255,255,255,.08);
  animation:cardReveal .8s cubic-bezier(.22,1,.36,1) both;
  height:100%;
  display:flex;
  flex-direction:column;
  will-change:transform,opacity,box-shadow;
}
.presenter-card:nth-child(1){animation-delay:.0s;--presenter-color:#4285F4;--presenter-accent:#5B9CF6;}
.presenter-card:nth-child(2){animation-delay:.08s;--presenter-color:#34A853;--presenter-accent:#66BB6A;}
.presenter-card:nth-child(3){animation-delay:.16s;--presenter-color:#FBBC05;--presenter-accent:#FDD835;}
.presenter-card:nth-child(4){animation-delay:.24s;--presenter-color:#EA4335;--presenter-accent:#EF5350;}
.presenter-card:nth-child(5){animation-delay:.32s;--presenter-color:#4285F4;--presenter-accent:#5B9CF6;}
.presenter-card:nth-child(6){animation-delay:.4s;--presenter-color:#9C27B0;--presenter-accent:#AB47BC;}
.presenter-card:nth-child(7){animation-delay:.48s;--presenter-color:#FF9800;--presenter-accent:#FFB74D;}
.presenter-card:nth-child(8){animation-delay:.56s;--presenter-color:#00BCD4;--presenter-accent:#26C6DA;}
.presenter-card:nth-child(9){animation-delay:.64s;--presenter-color:#F44336;--presenter-accent:#EF5350;}
.presenter-card:nth-child(10){animation-delay:.72s;--presenter-color:#673AB7;--presenter-accent:#7E57C2;}
.presenter-card:nth-child(11){animation-delay:.8s;--presenter-color:#FF5722;--presenter-accent:#FF7043;}
.presenter-card:nth-child(12){animation-delay:.88s;--presenter-color:#3F51B5;--presenter-accent:#5C6BC0;}
.presenter-card:nth-child(13){animation-delay:.96s;--presenter-color:#FF6D00;--presenter-accent:#FFA000;}
@keyframes cardReveal{
  0%{opacity:0;transform:translate3d(0,34px,0) scale(.9) rotateX(9deg);filter:blur(5px);}
  55%{opacity:1;transform:translate3d(0,-2px,0) scale(1.015) rotateX(0deg);filter:blur(0);}
  100%{opacity:1;transform:translate3d(0,0,0) scale(1) rotateX(0deg);filter:blur(0);}
}
.presenter-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:4px;
  background:var(--presenter-color,#4285F4);
  box-shadow:0 0 20px var(--presenter-color,#4285F4);
}
.presenter-card:hover{
  border-color:var(--presenter-color,#4285F4);
  background:linear-gradient(135deg,rgba(13,18,30,.95),rgba(10,14,26,.92));
  box-shadow:0 12px 56px var(--presenter-color,rgba(66,133,244,.25)),inset 0 1px 0 rgba(255,255,255,.1);
  transform:translate3d(0,-8px,0) scale(1.015) rotateX(1.5deg);
}
.presenter-avatar{
  width:100%;height:160px;background:linear-gradient(135deg,var(--presenter-color,#4285F4),var(--presenter-accent,#5B9CF6));
  display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;
  font-size:3.5rem;margin-bottom:0;
}
.presenter-avatar::before{
  content:'';position:absolute;inset:0;
  background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.2),transparent 70%);
}
.presenter-avatar img{
  width:100%;height:100%;object-fit:cover;opacity:.92;
  transition:opacity .3s ease;
}
.presenter-card:hover .presenter-avatar img{
  opacity:1;
  filter:brightness(1.15);
}
.presenter-content{
  padding:1.6rem;flex:1;display:flex;flex-direction:column;justify-content:space-between;
}
.presenter-number{
  font-family:'JetBrains Mono',monospace;font-size:.48rem;
  letter-spacing:.2em;color:var(--presenter-color,#4285F4);
  text-transform:uppercase;font-weight:700;margin-bottom:.4rem;
  opacity:.8;
}
.presenter-name{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:1.4rem;color:#fff;margin-bottom:.2rem;
  line-height:1.1;letter-spacing:-.01em;
}
.presenter-topic{
  font-size:.65rem;letter-spacing:.14em;color:var(--presenter-color,#4285F4);
  text-transform:uppercase;font-weight:700;
  margin-bottom:.9rem;opacity:.9;
  background:rgba(255,255,255,.05);padding:.4rem .6rem;border-radius:8px;
}
.presenter-date{
  font-size:.48rem;letter-spacing:.08em;color:rgba(255,255,255,.4);
  text-transform:uppercase;font-weight:600;margin-bottom:.8rem;
}
.presenter-cta-btn{
  margin-top:auto;background:linear-gradient(135deg,var(--presenter-color,#4285F4),var(--presenter-accent,#5B9CF6));
  color:white;border:none;border-radius:50px;
  padding:.65rem 1.6rem;font-family:'DM Sans',sans-serif;
  font-weight:700;font-size:.58rem;letter-spacing:.1em;
  cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.3);
  box-shadow:0 6px 20px var(--presenter-color,rgba(66,133,244,.35));
  transition:box-shadow .3s,transform .2s,background .3s;
  text-transform:uppercase;position:relative;overflow:hidden;
}
.presenter-cta-btn::before{
  content:'';position:absolute;inset:0;background:rgba(255,255,255,.15);opacity:0;
  transition:opacity .3s ease;
}
.presenter-cta-btn:hover{
  box-shadow:0 10px 36px var(--presenter-color,rgba(66,133,244,.5));
  transform:scale(1.06);
}
.presenter-cta-btn:hover::before{
  opacity:1;
}
.presenter-cta-btn:active{
  transform:scale(.96);
}

/* ══ SKIP BUTTON ══ */
#skipBtn{
  display:none;position:fixed;bottom:1.8rem;left:50%;transform:translateX(-50%);
  z-index:200;
  background:rgba(255,255,255,.92);backdrop-filter:blur(16px);
  border:1px solid var(--border);border-radius:50px;
  padding:.55rem 1.5rem;
  font-family:'DM Sans',sans-serif;font-size:.62rem;font-weight:700;
  letter-spacing:.12em;text-transform:uppercase;color:var(--t400);
  cursor:pointer;
  box-shadow:var(--shadow-card);
  transition:border-color .25s,color .25s,box-shadow .25s,transform .2s,background .25s;
  display:flex;align-items:center;gap:.5rem;
}
#skipBtn:hover{
  border-color:var(--gb);color:var(--gb);
  background:rgba(66,133,244,.05);
  box-shadow:var(--glow-b);transform:translateX(-50%) translateY(-2px);
}
#skipBtn:active{transform:translateX(-50%) scale(.97);}
#skipBtn .skip-icon{font-size:.72rem;transition:transform .2s;}
#skipBtn:hover .skip-icon{transform:translateX(3px);}
.skip-ring{
  position:absolute;inset:-8px;border-radius:50px;
  border:1px solid rgba(66,133,244,.18);
  animation:skipRing 2.4s ease-out infinite;
  pointer-events:none;
}
.skip-ring:nth-child(2){animation-delay:.8s;}
@keyframes skipRing{
  0%{opacity:.5;transform:scale(1);}
  100%{opacity:0;transform:scale(1.18);}
}

/* ══ IMPROVED TIMER CARD INNER ══ */
.timer-progress-wrap{
  margin-top:.7rem;padding:.0 .2rem;
}
.timer-progress-track{
  width:100%;height:3px;background:rgba(66,133,244,.08);
  border-radius:3px;overflow:hidden;
}
.timer-progress-bar{
  height:100%;width:100%;border-radius:3px;
  background:linear-gradient(90deg,var(--gb),var(--gr),var(--gy),var(--gg));
  background-size:300% 100%;
  transform-origin:left;
  transition:transform .9s linear,background .5s;
}
.timer-progress-bar.urgent-bar{background:linear-gradient(90deg,var(--gr),#ff6b6b)!important;}
.timer-progress-bar.warn-bar{background:linear-gradient(90deg,#ff6d00,var(--gy))!important;}
.timer-progress-bar.caut-bar{background:linear-gradient(90deg,var(--gy),#ffa000)!important;}

/* ══ IMPROVED SUCCESS / OPEN CARD ══ */
.open-btn{background:linear-gradient(135deg,#F8F9FE 0%,#EEF2FF 100%);}
.success-card{
  position:relative;
  animation:successCardIn .8s cubic-bezier(.34,1.56,.64,1) both;
}
@keyframes successCardIn{
  from{opacity:0;transform:scale(.7) translateY(30px);}
  to{opacity:1;transform:scale(1) translateY(0);}
}
.success-firework{
  position:absolute;top:-1.2rem;font-size:1.4rem;
  animation:fireworkPop .6s cubic-bezier(.34,1.56,.64,1) both;
  pointer-events:none;
}
.success-firework:nth-child(1){left:10%;animation-delay:.1s;}
.success-firework:nth-child(2){left:50%;transform:translateX(-50%);animation-delay:.2s;}
.success-firework:nth-child(3){right:10%;animation-delay:.15s;}
@keyframes fireworkPop{from{opacity:0;transform:scale(0) translateY(20px);}to{opacity:1;transform:scale(1) translateY(0);}}

/* ══ KEYBOARD SHORTCUT HINT ══ */
#kbHint{
  position:fixed;top:1rem;left:50%;transform:translateX(-50%);
  z-index:190;
  background:rgba(255,255,255,.88);backdrop-filter:blur(12px);
  border:1px solid var(--border);border-radius:50px;
  padding:.3rem .85rem;
  font-size:.44rem;font-weight:600;letter-spacing:.14em;
  color:var(--t600);text-transform:uppercase;
  opacity:0;transition:opacity .4s;
  pointer-events:none;
  box-shadow:var(--shadow-card);
}
#kbHint.show{opacity:1;}
#kbHint kbd{
  display:inline-block;background:var(--bg-card);
  border:1px solid var(--border);border-radius:4px;
  padding:.05rem .3rem;font-family:'JetBrains Mono',monospace;
  font-size:.5rem;color:var(--gb);margin:0 .15rem;
}

/* ══ IMPROVED SOCIAL WALL ══ */
#socialWall{width:210px;}
.discord-msg{position:relative;overflow:hidden;}
.discord-msg::after{
  content:'';position:absolute;left:0;top:0;bottom:0;width:3px;
  border-radius:3px 0 0 3px;
}
#dm0::after{background:var(--gb);}
#dm1::after{background:var(--gg);}
#dm2::after{background:var(--gr);}
#dm3::after{background:#B88A00;}
#dm4::after{background:#AB47BC;}
#dm5::after{background:var(--gr);}
.dm-ts{font-size:.38rem;color:var(--t600);margin-left:.3rem;opacity:.7;}

/* ══ MOUSE TRAIL COLORS ══ */
/* handled in JS — no CSS needed */

/* ══ SCENE TRANSITION WIPE ══ */
#sceneWipe{
  position:fixed;inset:0;z-index:500;pointer-events:none;
  background:linear-gradient(135deg,var(--gb),var(--gr),var(--gy),var(--gg));
  opacity:0;transform:scaleX(0);transform-origin:left;
  transition:transform .45s cubic-bezier(.77,0,.18,1),opacity .1s;
}
#sceneWipe.wipe-in{opacity:1;transform:scaleX(1);}
#sceneWipe.wipe-out{transform-origin:right;transform:scaleX(0);}

/* ════════════════════════════════════════════
   NEW SCENES CSS
════════════════════════════════════════════ */

/* ── SCENE: LIVE CODE TERMINAL ── */
#codeScene{
  display:none;position:fixed;inset:0;z-index:15;
  background:#080C18;
  flex-direction:column;align-items:center;justify-content:center;
}
#codeScene.active{display:flex;}
#codeScene::before{
  content:'';position:absolute;inset:0;
  background-image:linear-gradient(rgba(66,133,244,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(66,133,244,.04) 1px,transparent 1px);
  background-size:40px 40px;pointer-events:none;
}
.code-window{
  position:relative;z-index:1;
  width:min(620px,92vw);
  background:rgba(13,18,30,.96);
  border:1px solid rgba(66,133,244,.2);
  border-radius:16px;
  box-shadow:0 0 80px rgba(66,133,244,.12),0 32px 64px rgba(0,0,0,.5);
  overflow:hidden;
  opacity:0;transform:translateY(28px) scale(.94);
  transition:opacity .7s cubic-bezier(.34,1.56,.64,1),transform .7s cubic-bezier(.34,1.56,.64,1);
}
.code-window.v{opacity:1;transform:translateY(0) scale(1);}
.code-titlebar{
  display:flex;align-items:center;gap:.55rem;
  padding:.65rem 1rem;
  background:rgba(255,255,255,.03);
  border-bottom:1px solid rgba(66,133,244,.1);
}
.code-dot{width:10px;height:10px;border-radius:50%;}
.code-dot:nth-child(1){background:#EA4335;}
.code-dot:nth-child(2){background:#FBBC05;}
.code-dot:nth-child(3){background:#34A853;}
.code-filename{
  margin-left:.4rem;font-family:'JetBrains Mono',monospace;
  font-size:.52rem;color:rgba(255,255,255,.35);letter-spacing:.08em;
}
.code-body{
  padding:1.2rem 1.4rem 1.4rem;
  font-family:'JetBrains Mono',monospace;font-size:.68rem;
  line-height:1.75;color:#c9d1d9;
  min-height:200px;
}
.code-line{display:block;white-space:pre;}
.tok-k{color:#ff79c6;}   /* keyword */
.tok-f{color:#50fa7b;}   /* function */
.tok-s{color:#f1fa8c;}   /* string */
.tok-c{color:#6272a4;}   /* comment */
.tok-p{color:#ff9580;}   /* property */
.tok-n{color:#8be9fd;}   /* variable */
.tok-b{color:#bd93f9;}   /* bracket/symbol */
.code-cursor{
  display:inline-block;width:2px;height:1em;
  background:#4285F4;vertical-align:text-bottom;
  animation:codeBlink .7s step-end infinite;
}
@keyframes codeBlink{0%,100%{opacity:1}50%{opacity:0}}
.code-badge{
  position:relative;z-index:1;
  display:inline-flex;align-items:center;gap:.5rem;
  background:rgba(52,168,83,.1);border:1px solid rgba(52,168,83,.25);
  border-radius:50px;padding:.3rem .9rem;
  font-size:.5rem;font-weight:700;letter-spacing:.18em;color:#34A853;
  text-transform:uppercase;margin-bottom:.9rem;
  opacity:0;transition:opacity .5s .3s ease;
}
.code-badge.v{opacity:1;}
.code-title-txt{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:clamp(1.2rem,3vw,2rem);color:#fff;
  letter-spacing:.04em;text-align:center;
  opacity:0;transform:translateY(14px);
  transition:opacity .6s .5s ease,transform .6s .5s ease;
  position:relative;z-index:1;
  margin-bottom:1.4rem;
}
.code-title-txt.v{opacity:1;transform:translateY(0);}
.code-skip-btn{
  position:relative;z-index:1;margin-top:1.4rem;
  background:rgba(255,255,255,.05);border:1px solid rgba(66,133,244,.22);
  color:rgba(255,255,255,.4);border-radius:50px;padding:.38rem 1.1rem;
  font-family:'DM Sans',sans-serif;font-size:.52rem;font-weight:600;
  letter-spacing:.12em;text-transform:uppercase;cursor:pointer;
  transition:background .2s,color .2s,border-color .2s;
  opacity:0;transition:opacity .5s 1s ease,background .2s,color .2s;
}
.code-skip-btn.v{opacity:1;}
.code-skip-btn:hover{background:rgba(66,133,244,.12);color:var(--gb);border-color:rgba(66,133,244,.4);}

/* ── SCENE: SPEAKER INTRO ── */
#speakerScene{
  display:none;position:fixed;inset:0;z-index:16;
  background:radial-gradient(ellipse 80% 60% at 50% 50%,#0d1628 0%,#080C18 100%);
  flex-direction:column;align-items:center;justify-content:center;
  overflow:hidden;
}
#speakerScene.active{display:flex;}
#spkCanvas{position:absolute;inset:0;pointer-events:none;}
.spk-eyebrow{
  font-size:.52rem;letter-spacing:.3em;color:rgba(66,133,244,.6);
  text-transform:uppercase;font-weight:700;
  opacity:0;transform:translateY(12px);
  transition:opacity .6s ease,transform .6s ease;
  position:relative;z-index:1;
}
.spk-eyebrow.v{opacity:1;transform:translateY(0);}
.spk-avatar-wrap{
  position:relative;width:120px;height:120px;margin:1rem 0 .8rem;
  opacity:0;transform:scale(.4);
  transition:opacity .8s .2s cubic-bezier(.34,1.56,.64,1),transform .8s .2s cubic-bezier(.34,1.56,.64,1);
  z-index:1;
}
.spk-avatar-wrap.v{opacity:1;transform:scale(1);}
.spk-halo{
  position:absolute;inset:-12px;border-radius:50%;
  border:1.5px solid rgba(66,133,244,.3);
  animation:spkHalo 2s ease-out infinite;
}
.spk-halo:nth-child(2){animation-delay:.65s;}
.spk-halo:nth-child(3){animation-delay:1.3s;border-color:rgba(52,168,83,.2);}
@keyframes spkHalo{0%{transform:scale(1);opacity:.5}100%{transform:scale(1.7);opacity:0}}
.spk-img{
  width:120px;height:120px;border-radius:50%;object-fit:cover;
  border:3px solid rgba(66,133,244,.4);
  box-shadow:0 0 40px rgba(66,133,244,.35),0 0 80px rgba(52,168,83,.15);
  position:relative;z-index:1;display:block;
}
.spk-name{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:clamp(2rem,6vw,4rem);color:#fff;text-align:center;
  background:linear-gradient(135deg,#fff 0%,#4285F4 45%,#fff 60%,#FBBC05 100%);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  filter:drop-shadow(0 0 30px rgba(66,133,244,.5));
  opacity:0;transform:scale(.65);
  transition:opacity .9s .4s cubic-bezier(.34,1.56,.64,1),transform .9s .4s cubic-bezier(.34,1.56,.64,1);
  position:relative;z-index:1;line-height:1;
}
.spk-name.v{opacity:1;transform:scale(1);}
.spk-role{
  font-size:.6rem;letter-spacing:.22em;color:rgba(52,168,83,.8);
  text-transform:uppercase;font-weight:700;margin-top:.5rem;
  opacity:0;transform:translateY(10px);
  transition:opacity .6s .65s ease,transform .6s .65s ease;
  position:relative;z-index:1;text-align:center;
}
.spk-role.v{opacity:1;transform:translateY(0);}
.spk-divider{
  width:0;height:2px;margin:.9rem auto;
  background:linear-gradient(90deg,transparent,#4285F4,#34A853,#FBBC05,transparent);
  transition:width 1s .8s cubic-bezier(.77,0,.18,1);
  position:relative;z-index:1;
}
.spk-divider.v{width:min(320px,70vw);}
.spk-facts{
  display:flex;gap:1.2rem;flex-wrap:wrap;justify-content:center;
  position:relative;z-index:1;max-width:460px;
}
.spk-fact{
  display:flex;flex-direction:column;align-items:center;gap:.3rem;
  opacity:0;transform:translateY(18px);
  transition:opacity .5s ease,transform .5s cubic-bezier(.34,1.56,.64,1);
}
.spk-fact.v{opacity:1;transform:translateY(0);}
.spk-fact-num{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:1.6rem;color:#fff;
  background:linear-gradient(135deg,#4285F4,#34A853);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
}
.spk-fact-lbl{font-size:.44rem;letter-spacing:.18em;color:rgba(255,255,255,.4);text-transform:uppercase;font-weight:700;}
.spk-gbar{display:flex;gap:5px;justify-content:center;margin-top:.9rem;opacity:0;transition:opacity .5s 1.4s ease;position:relative;z-index:1;}
.spk-gbar span{width:24px;height:3px;border-radius:3px;}
.spk-gbar.v{opacity:1;}
.spk-cta{
  margin-top:1.2rem;position:relative;z-index:1;
  background:linear-gradient(135deg,#4285F4,#5B9CF6);color:white;
  border:none;border-radius:50px;padding:.75rem 2rem;
  font-family:'DM Sans',sans-serif;font-weight:700;font-size:.82rem;
  cursor:pointer;box-shadow:0 6px 24px rgba(66,133,244,.35);
  opacity:0;transform:translateY(14px);
  transition:opacity .6s 1.6s ease,transform .6s 1.6s ease,box-shadow .2s,scale .2s;
}
.spk-cta.v{opacity:1;transform:translateY(0);}
.spk-cta:hover{box-shadow:0 10px 36px rgba(66,133,244,.5);scale:1.04;}

/* ── SCENE: APPLAUSE / CROWD MOMENT ── */
#applauseScene{
  display:none;position:fixed;inset:0;z-index:17;
  background:#080C18;
  flex-direction:column;align-items:center;justify-content:center;
  overflow:hidden;
}
#applauseScene.active{display:flex;}
#appCanvas{position:absolute;inset:0;pointer-events:none;}
.app-emoji{
  font-size:clamp(3.5rem,12vw,7rem);text-align:center;
  animation:appFloat 2s ease-in-out infinite;
  position:relative;z-index:1;
  opacity:0;transform:scale(.2);
  transition:opacity .5s cubic-bezier(.34,1.56,.64,1),transform .5s cubic-bezier(.34,1.56,.64,1);
}
.app-emoji.v{opacity:1;transform:scale(1);}
@keyframes appFloat{0%,100%{transform:scale(1) translateY(0)}50%{transform:scale(1.08) translateY(-8px)}}
.app-big-txt{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:clamp(2.4rem,8vw,6rem);text-align:center;line-height:.9;
  background:linear-gradient(135deg,#fff 0%,#FBBC05 40%,#EA4335 70%,#4285F4 100%);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  filter:drop-shadow(0 0 40px rgba(251,188,5,.4));
  position:relative;z-index:1;
  opacity:0;transform:scale(.5);
  transition:opacity .7s .1s cubic-bezier(.34,1.56,.64,1),transform .7s .1s cubic-bezier(.34,1.56,.64,1);
}
.app-big-txt.v{opacity:1;transform:scale(1);}
.app-sub-txt{
  font-family:'DM Sans',sans-serif;font-weight:300;
  font-size:clamp(.8rem,2vw,1.1rem);color:rgba(255,255,255,.45);
  letter-spacing:.18em;text-transform:uppercase;text-align:center;
  position:relative;z-index:1;margin-top:.6rem;
  opacity:0;transform:translateY(16px);
  transition:opacity .6s .4s ease,transform .6s .4s ease;
}
.app-sub-txt.v{opacity:1;transform:translateY(0);}
.app-wave-wrap{
  position:relative;z-index:1;display:flex;align-items:flex-end;gap:4px;
  height:44px;margin-top:1rem;
  opacity:0;transition:opacity .5s .7s ease;
}
.app-wave-wrap.v{opacity:1;}
.app-bar{
  width:6px;border-radius:3px;
  background:linear-gradient(to top,#4285F4,#34A853);
  animation:appWave 1s ease-in-out infinite;
}
@keyframes appWave{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
.app-bar:nth-child(1){animation-delay:0s;height:28px;}
.app-bar:nth-child(2){animation-delay:.08s;height:38px;}
.app-bar:nth-child(3){animation-delay:.16s;height:44px;}
.app-bar:nth-child(4){animation-delay:.24s;height:38px;}
.app-bar:nth-child(5){animation-delay:.32s;height:32px;}
.app-bar:nth-child(6){animation-delay:.4s;height:44px;}
.app-bar:nth-child(7){animation-delay:.48s;height:36px;}
.app-bar:nth-child(8){animation-delay:.56s;height:28px;}
.app-bar:nth-child(9){animation-delay:.64s;height:40px;}
.app-bar:nth-child(10){animation-delay:.72s;height:30px;}
.app-bar:nth-child(11){animation-delay:.8s;height:44px;}
.app-bar:nth-child(12){animation-delay:.88s;height:34px;}

/* ── SCENE: TROPHY REVEAL ── */
#trophyScene{
  display:none;position:fixed;inset:0;z-index:18;
  background:radial-gradient(ellipse 60% 50% at 50% 50%,#141020 0%,#080C18 100%);
  flex-direction:column;align-items:center;justify-content:center;
  overflow:hidden;
}
#trophyScene.active{display:flex;}
#trophyCanvas{position:absolute;inset:0;pointer-events:none;}
.trophy-eyebrow{
  font-size:.5rem;letter-spacing:.28em;color:rgba(251,188,5,.55);
  text-transform:uppercase;font-weight:700;text-align:center;
  position:relative;z-index:1;margin-bottom:.6rem;
  opacity:0;transform:translateY(10px);
  transition:opacity .6s ease,transform .6s ease;
}
.trophy-eyebrow.v{opacity:1;transform:translateY(0);}
.trophy-svg-wrap{
  position:relative;z-index:1;
  opacity:0;transform:translateY(30px) scale(.6);
  transition:opacity .9s .2s cubic-bezier(.34,1.56,.64,1),transform .9s .2s cubic-bezier(.34,1.56,.64,1);
}
.trophy-svg-wrap.v{opacity:1;transform:translateY(0) scale(1);}
.trophy-svg-wrap svg{
  filter:drop-shadow(0 0 30px rgba(251,188,5,.5)) drop-shadow(0 0 60px rgba(251,188,5,.25));
  animation:trophyGlow 2.5s ease-in-out infinite;
}
@keyframes trophyGlow{
  0%,100%{filter:drop-shadow(0 0 28px rgba(251,188,5,.45)) drop-shadow(0 0 56px rgba(251,188,5,.2));}
  50%{filter:drop-shadow(0 0 45px rgba(251,188,5,.75)) drop-shadow(0 0 90px rgba(251,188,5,.35));}
}
.trophy-title{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:clamp(1.8rem,5vw,3.4rem);text-align:center;
  color:transparent;
  background:linear-gradient(135deg,#FBBC05 0%,#fff 40%,#FBBC05 65%,#FF8F00 100%);
  -webkit-background-clip:text;background-clip:text;
  filter:drop-shadow(0 0 20px rgba(251,188,5,.4));
  position:relative;z-index:1;margin-top:.6rem;line-height:1.1;
  opacity:0;transform:translateY(14px);
  transition:opacity .7s .6s ease,transform .7s .6s ease;
}
.trophy-title.v{opacity:1;transform:translateY(0);}
.trophy-sub{
  font-size:.58rem;letter-spacing:.2em;color:rgba(255,255,255,.38);
  text-transform:uppercase;font-weight:600;text-align:center;
  position:relative;z-index:1;margin-top:.4rem;
  opacity:0;transform:translateY(10px);
  transition:opacity .6s .85s ease,transform .6s .85s ease;
}
.trophy-sub.v{opacity:1;transform:translateY(0);}
.trophy-sparks{
  display:flex;gap:.4rem;justify-content:center;flex-wrap:wrap;
  position:relative;z-index:1;margin-top:.9rem;max-width:340px;
}
.trophy-spark{
  padding:.22rem .7rem;border-radius:50px;
  font-size:.44rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  opacity:0;transform:scale(0);
  transition:opacity .4s cubic-bezier(.34,1.56,.64,1),transform .4s cubic-bezier(.34,1.56,.64,1);
}
.trophy-spark.v{opacity:1;transform:scale(1);}
.tsp-g{border:1px solid rgba(251,188,5,.4);color:#FBBC05;background:rgba(251,188,5,.08);}
.tsp-b{border:1px solid rgba(66,133,244,.35);color:#4285F4;background:rgba(66,133,244,.08);}
.tsp-r{border:1px solid rgba(234,67,53,.3);color:#EA4335;background:rgba(234,67,53,.07);}
.trophy-cta{
  margin-top:1.4rem;position:relative;z-index:1;
  background:linear-gradient(135deg,#FBBC05,#FF8F00);color:#080C18;
  border:none;border-radius:50px;padding:.78rem 2rem;
  font-family:'DM Sans',sans-serif;font-weight:800;font-size:.84rem;
  cursor:pointer;box-shadow:0 6px 28px rgba(251,188,5,.38);
  opacity:0;transform:translateY(12px);
  transition:opacity .6s 1.2s ease,transform .6s 1.2s ease,box-shadow .2s,scale .2s;
}
.trophy-cta.v{opacity:1;transform:translateY(0);}
.trophy-cta:hover{box-shadow:0 10px 40px rgba(251,188,5,.6);scale:1.04;}

/* ── SCENE: MULTILINGUAL THANK YOU FINALE ── */
#thankyouScene{
  display:none;position:fixed;inset:0;z-index:65;
  background:#05080f;
  flex-direction:column;align-items:center;justify-content:center;
  overflow:hidden;
}
#thankyouScene.active{display:flex;}
#tyCanvas{position:absolute;inset:0;pointer-events:none;}
.ty-main{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:clamp(3rem,10vw,8rem);text-align:center;line-height:1;
  background:linear-gradient(135deg,#4285F4 0%,#fff 35%,#FBBC05 65%,#34A853 100%);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  filter:drop-shadow(0 0 50px rgba(66,133,244,.5));
  position:relative;z-index:1;
  opacity:0;transform:scale(.5);
  transition:opacity 1s cubic-bezier(.34,1.56,.64,1),transform 1s cubic-bezier(.34,1.56,.64,1);
}
.ty-main.v{opacity:1;transform:scale(1);}
.ty-lang{
  font-family:'DM Sans',sans-serif;font-weight:300;
  font-size:clamp(1rem,3vw,2rem);color:rgba(255,255,255,.55);
  letter-spacing:.14em;text-align:center;
  position:relative;z-index:1;margin-top:.6rem;
  min-height:2.5rem;
  transition:opacity .4s ease;
}
.ty-lang.fade{opacity:0;}
.ty-gdgc-badge{
  position:relative;z-index:1;
  display:inline-flex;align-items:center;gap:.6rem;
  background:rgba(66,133,244,.08);border:1px solid rgba(66,133,244,.2);
  border-radius:50px;padding:.4rem 1.2rem;
  font-size:.52rem;font-weight:700;letter-spacing:.18em;color:rgba(66,133,244,.75);
  text-transform:uppercase;margin-top:1.2rem;
  opacity:0;transform:translateY(12px);
  transition:opacity .7s .8s ease,transform .7s .8s ease;
}
.ty-gdgc-badge.v{opacity:1;transform:translateY(0);}
.ty-gbar{
  display:flex;gap:4px;margin-top:.8rem;
  opacity:0;transition:opacity .6s 1s ease;
  position:relative;z-index:1;
}
.ty-gbar span{width:28px;height:3px;border-radius:3px;}
.ty-gbar.v{opacity:1;}
.ty-url{
  font-family:'JetBrains Mono',monospace;font-size:.55rem;
  color:rgba(66,133,244,.45);letter-spacing:.08em;
  position:relative;z-index:1;margin-top:.6rem;
  opacity:0;transition:opacity .5s 1.2s ease;
}
.ty-url.v{opacity:1;}
.ty-credit {
  font-family: 'DM Sans', sans-serif;
  font-size: .52rem;
  font-weight: 600;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: rgba(255,255,255,.2);
  text-align: center;
  position: relative;
  z-index: 1;
  margin-top: 1.4rem;
  opacity: 0;
  transition: opacity .7s 1.6s ease;
}
.ty-credit.v { opacity: 1; }
.ty-credit span {
  color: rgba(66,133,244,.6);
  font-weight: 700;
  letter-spacing: .12em;
}
.ty-credit .heart {
  color: rgba(234,67,53,.7);
  font-style: normal;
  letter-spacing: 0;
  font-size: .7rem;
}
.ty-btn-row{
  display:flex;gap:.8rem;flex-wrap:wrap;justify-content:center;
  position:relative;z-index:1;margin-top:1.4rem;
  opacity:0;transform:translateY(12px);
  transition:opacity .6s 1.4s ease,transform .6s 1.4s ease;
}
.ty-btn-row.v{opacity:1;transform:translateY(0);}
.ty-replay{
  display:flex;align-items:center;gap:.4rem;
  background:rgba(255,255,255,.06);border:1px solid rgba(66,133,244,.22);
  color:rgba(255,255,255,.5);border-radius:50px;padding:.48rem 1.2rem;
  font-family:'DM Sans',sans-serif;font-weight:600;font-size:.64rem;
  letter-spacing:.08em;cursor:pointer;
  transition:background .2s,color .2s,border-color .2s;
}
.ty-replay:hover{background:rgba(66,133,244,.12);color:#4285F4;border-color:rgba(66,133,244,.4);}
.ty-share{
  display:flex;align-items:center;gap:.4rem;
  background:linear-gradient(135deg,#4285F4,#5B9CF6);color:white;
  border:none;border-radius:50px;padding:.48rem 1.2rem;
  font-family:'DM Sans',sans-serif;font-weight:700;font-size:.64rem;
  letter-spacing:.08em;cursor:pointer;
  box-shadow:0 4px 20px rgba(66,133,244,.35);
  transition:transform .2s,box-shadow .2s;
}
.ty-share:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 8px 32px rgba(66,133,244,.5);}

/* ═══════════════════════════════════════════
   TOPIC SCENE OVERLAY — une par présentateur
═══════════════════════════════════════════ */
#topicScene {
  display: none; position: fixed; inset: 0; z-index: 820;
  flex-direction: column; align-items: center; justify-content: center;
  overflow: hidden; pointer-events: none;
}
#topicScene.active { display: flex; pointer-events: auto; }
#topicCanvas { position: absolute; inset: 0; pointer-events: none; }

.ts-content {
  position: relative; z-index: 2;
  display: flex; flex-direction: column; align-items: center;
  pointer-events: auto;
}
.ts-num {
  font-family: 'JetBrains Mono', monospace; font-weight: 700;
  font-size: .52rem; letter-spacing: .28em; text-transform: uppercase;
  border: 1px solid; border-radius: 50px; padding: .22rem .9rem;
  margin-bottom: .7rem;
  opacity: 0; transform: translateY(12px);
  animation: tsRise .6s .2s ease both;
}
@keyframes tsRise { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }

.ts-emoji {
  font-size: clamp(4rem, 14vw, 8rem); line-height: 1;
  opacity: 0; transform: scale(.2);
  animation: tsPopIn .7s .35s cubic-bezier(.34,1.56,.64,1) both;
  filter: drop-shadow(0 0 40px currentColor);
}
@keyframes tsPopIn { from{opacity:0;transform:scale(.2) rotate(-15deg)} to{opacity:1;transform:scale(1) rotate(0)} }

.ts-topic {
  font-family: 'Playfair Display', serif; font-weight: 900;
  font-size: clamp(2rem, 6vw, 4.5rem); text-align: center; line-height: .95;
  opacity: 0; transform: scale(.7);
  animation: tsTitleIn .9s .55s cubic-bezier(.34,1.56,.64,1) both;
  margin-top: .4rem;
}
@keyframes tsTitleIn { from{opacity:0;transform:scale(.6)} to{opacity:1;transform:scale(1)} }

.ts-presenter {
  font-family: 'DM Sans', sans-serif; font-weight: 300;
  font-size: clamp(.8rem, 2vw, 1.1rem); letter-spacing: .18em;
  text-align: center; text-transform: uppercase;
  opacity: 0;
  animation: tsFadeIn .6s .9s ease both;
  margin-top: .6rem;
}
@keyframes tsFadeIn { from{opacity:0} to{opacity:.55} }

.ts-date {
  font-family: 'JetBrains Mono', monospace; font-size: .52rem;
  letter-spacing: .14em; text-transform: uppercase; font-weight: 700;
  opacity: 0; animation: tsFadeIn .5s 1.1s ease both;
  margin-top: .35rem;
}

.ts-divider {
  width: 0; height: 2px; margin: .8rem auto;
  animation: tsDivider 1.2s 1s cubic-bezier(.77,0,.18,1) both;
}
@keyframes tsDivider { from{width:0} to{width:min(200px,50vw)} }

.ts-cta {
  pointer-events: all;
  border: none; border-radius: 50px; padding: .78rem 2rem;
  font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: .84rem;
  cursor: pointer;
  opacity: 0;
  animation: tsRise .6s 1.5s ease both;
  transition: scale .2s, box-shadow .2s;
}
.ts-cta:hover { scale: 1.05; }

/* ════════════════════════════════
   PRESENTERS SCENE
════════════════════════════════ */
#presentersScene{
  display:none;position:fixed;inset:0;z-index:19;
  background:#05080f;flex-direction:column;align-items:center;
  overflow-y:auto;padding:5.5rem 1.5rem 3.5rem;
}
#presentersScene.active{display:flex;}
#presentersScene::before{
  content:'';position:fixed;inset:0;pointer-events:none;
  background-image:linear-gradient(rgba(66,133,244,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(66,133,244,.04) 1px,transparent 1px);
  background-size:44px 44px;z-index:0;
}
.ps-header{
  text-align:center;margin-bottom:2.2rem;position:relative;z-index:1;
  opacity:0;transform:translateY(20px);
  transition:opacity .8s ease,transform .8s ease;
}
.ps-header.v{opacity:1;transform:translateY(0);}
.ps-gbar{display:flex;gap:4px;justify-content:center;margin-bottom:.9rem;}
.ps-gbar span{width:28px;height:3px;border-radius:3px;}
.ps-eyebrow{font-size:.5rem;letter-spacing:.3em;color:rgba(66,133,244,.6);text-transform:uppercase;font-weight:700;margin-bottom:.5rem;}
.ps-title{font-family:'Playfair Display',serif;font-weight:900;font-size:clamp(1.6rem,4vw,3rem);color:#fff;line-height:1;}
.ps-title span{background:linear-gradient(135deg,#4285F4,#FBBC05);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;}
.ps-sub{font-size:.52rem;letter-spacing:.18em;color:rgba(255,255,255,.28);text-transform:uppercase;margin-top:.5rem;font-weight:600;}
.ps-grid{
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(185px,1fr));
  gap:.9rem;width:100%;max-width:940px;
  position:relative;z-index:1;
}
.ps-card{
  background:rgba(13,18,30,.9);
  border:1px solid rgba(255,255,255,.07);
  border-radius:16px;padding:1.1rem .95rem 1rem;
  cursor:pointer;position:relative;overflow:hidden;
  isolation:isolate;
  opacity:0;transform:translateY(28px) scale(.92);
  transition:opacity .55s cubic-bezier(.34,1.56,.64,1),
              transform .55s cubic-bezier(.34,1.56,.64,1),
              border-color .25s,box-shadow .25s;
}
.ps-card.v{opacity:1;transform:translateY(0) scale(1);}
.ps-card:hover{
  border-color:var(--ps-accent);
  box-shadow:0 12px 40px rgba(0,0,0,.5),0 0 28px var(--ps-glow);
  transform:translateY(-5px) scale(1.03)!important;
}
.ps-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:3px;
  background:var(--ps-accent);
}
.ps-card-shine{
  position:absolute;inset:0;border-radius:16px;
  background:radial-gradient(ellipse 80% 55% at 50% 0%,var(--ps-glow) 0%,transparent 65%);
  pointer-events:none;
}
.ps-wnum{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:2.8rem;line-height:1;color:var(--ps-accent);opacity:.1;
  position:absolute;top:.3rem;right:.6rem;pointer-events:none;
}
.ps-emoji{font-size:1.8rem;margin-bottom:.38rem;display:block;}
.ps-pname{font-family:'Playfair Display',serif;font-weight:900;font-size:.82rem;color:#fff;line-height:1.2;margin-bottom:.2rem;}
.ps-topic{font-size:.46rem;letter-spacing:.1em;font-weight:700;color:var(--ps-accent);text-transform:uppercase;margin-bottom:.28rem;}
.ps-date{font-size:.38rem;letter-spacing:.12em;color:rgba(255,255,255,.2);text-transform:uppercase;font-weight:700;}
.ps-cta-hint{
  display:flex;align-items:center;gap:.3rem;margin-top:.6rem;
  font-size:.4rem;font-weight:700;letter-spacing:.1em;
  text-transform:uppercase;color:var(--ps-accent);
  opacity:0;transition:opacity .2s;
}
.ps-card:hover .ps-cta-hint{opacity:.7;}
.ps-cta-hint svg{width:9px;height:9px;transition:transform .2s;}
.ps-card:hover .ps-cta-hint svg{transform:translateX(3px);}
@keyframes borderRotate {
  from { --border-angle: 0deg; }
  to   { --border-angle: 360deg; }
}
@property --border-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}
.ps-card:hover::after {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: 17px;
  background: conic-gradient(
    from var(--border-angle),
    var(--ps-accent) 0%,
    transparent 30%,
    var(--ps-accent) 100%
  );
  z-index: -1;
  animation: borderRotate 2s linear infinite;
}

#scrollProgress {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, #4285F4, #EA4335, #FBBC05, #34A853);
  transform-origin: left;
  transform: scaleX(0);
  z-index: 9995;
  transition: transform .1s linear;
}

.ripple-btn { position: relative; overflow: hidden; }
.ripple-btn .ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255,255,255,.35);
  transform: scale(0);
  animation: rippleAnim .55s linear;
  pointer-events: none;
}
@keyframes rippleAnim {
  to { transform: scale(4); opacity: 0; }
}
.ps-footer{
  position:relative;z-index:1;
  display:flex;flex-direction:column;align-items:center;gap:.8rem;
  margin-top:2rem;padding-bottom:1rem;
}
.ps-note{font-size:.46rem;letter-spacing:.18em;color:rgba(255,255,255,.18);text-transform:uppercase;font-weight:600;}
.ps-main-btn{
  background:linear-gradient(135deg,#4285F4,#5B9CF6);color:white;
  border:none;border-radius:50px;padding:.88rem 2.4rem;
  font-family:'DM Sans',sans-serif;font-weight:700;font-size:.88rem;
  cursor:pointer;box-shadow:0 6px 28px rgba(66,133,244,.38);
  opacity:0;transform:translateY(14px);
  transition:opacity .6s ease,transform .6s ease,box-shadow .2s,scale .2s;
  display:flex;align-items:center;gap:.5rem;
}
.ps-main-btn.v{opacity:1;transform:translateY(0);}
.ps-main-btn:hover{box-shadow:0 12px 40px rgba(66,133,244,.55);scale:1.04;}

/* ════════════════════════════════
   PRESENTER CELEB OVERLAY
════════════════════════════════ */
#presenterCeleb{
  display:none;position:fixed;inset:0;z-index:850;
  flex-direction:column;align-items:center;justify-content:center;
  overflow:hidden;padding:1.5rem;
}
#presenterCeleb.active{display:flex;animation:celebFade .4s ease both;}
#pcCanvas{position:absolute;inset:0;pointer-events:none;}
.pc-back-top{
  position:absolute;top:1.2rem;left:1.4rem;z-index:3;
  display:flex;align-items:center;gap:.4rem;
  background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);
  color:rgba(255,255,255,.4);border-radius:50px;
  padding:.35rem .9rem;font-family:'DM Sans',sans-serif;
  font-size:.5rem;font-weight:700;letter-spacing:.12em;
  text-transform:uppercase;cursor:pointer;
  transition:background .2s,color .2s,border-color .2s;
}
.pc-back-top:hover{background:rgba(66,133,244,.12);color:#4285F4;border-color:rgba(66,133,244,.35);}
.pc-workshop-badge{
  position:relative;z-index:2;
  display:inline-flex;align-items:center;gap:.4rem;
  border-radius:50px;padding:.24rem .9rem;
  font-family:'JetBrains Mono',monospace;font-size:.5rem;font-weight:700;
  letter-spacing:.18em;text-transform:uppercase;margin-bottom:.55rem;border:1px solid;
  opacity:0;transform:translateY(12px);
  transition:opacity .5s .1s ease,transform .5s .1s ease;
}
.pc-workshop-badge.pv{opacity:1;transform:translateY(0);}
.pc-emoji{
  font-size:clamp(3.5rem,12vw,6rem);text-align:center;
  position:relative;z-index:2;margin-bottom:.25rem;
  opacity:0;transform:scale(.1) rotate(-20deg);
  transition:opacity .6s .25s cubic-bezier(.34,1.56,.64,1),
              transform .6s .25s cubic-bezier(.34,1.56,.64,1);
}
.pc-emoji.pv{opacity:1;transform:scale(1) rotate(0deg);animation:pcFloat 3s .8s ease-in-out infinite;}
@keyframes pcFloat{0%,100%{transform:scale(1) translateY(0)}50%{transform:scale(1.07) translateY(-7px)}}
.pc-topic{
  font-size:clamp(.68rem,2vw,.95rem);font-weight:600;letter-spacing:.22em;
  text-transform:uppercase;text-align:center;
  position:relative;z-index:2;margin-bottom:.22rem;
  opacity:0;transform:translateY(10px);
  transition:opacity .5s .42s ease,transform .5s .42s ease;
}
.pc-topic.pv{opacity:1;transform:translateY(0);}
.pc-name{
  font-family:'Playfair Display',serif;font-weight:900;
  font-size:clamp(2rem,7vw,5rem);text-align:center;line-height:.9;
  position:relative;z-index:2;
  opacity:0;transform:scale(.5);
  transition:opacity .9s .52s cubic-bezier(.34,1.56,.64,1),
              transform .9s .52s cubic-bezier(.34,1.56,.64,1);
}
.pc-name.pv{opacity:1;transform:scale(1);}
.pc-date{
  font-size:.5rem;letter-spacing:.22em;color:rgba(255,255,255,.28);
  text-transform:uppercase;font-weight:700;text-align:center;
  position:relative;z-index:2;margin-top:.35rem;
  opacity:0;transform:translateY(8px);
  transition:opacity .5s .82s ease,transform .5s .82s ease;
}
.pc-date.pv{opacity:1;transform:translateY(0);}
.pc-line{
  width:0;height:2px;margin:.7rem auto;
  transition:width 1s .96s cubic-bezier(.77,0,.18,1);
  position:relative;z-index:2;
}
.pc-line.pv{width:min(260px,60vw);}
.pc-tags{
  display:flex;gap:.35rem;flex-wrap:wrap;justify-content:center;max-width:400px;
  position:relative;z-index:2;
  opacity:0;transform:translateY(10px);
  transition:opacity .5s 1.1s ease,transform .5s 1.1s ease;
}
.pc-tags.pv{opacity:1;transform:translateY(0);}
.pc-tag{padding:.2rem .65rem;border-radius:50px;font-size:.43rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;border:1px solid;}
.pc-quote{
  font-family:'DM Sans',sans-serif;font-style:italic;
  font-size:clamp(.62rem,1.6vw,.86rem);color:rgba(255,255,255,.5);
  text-align:center;max-width:420px;line-height:1.75;
  margin-top:.65rem;position:relative;z-index:2;
  opacity:0;transform:translateY(10px);
  transition:opacity .6s 1.3s ease,transform .6s 1.3s ease;
}
.pc-quote.pv{opacity:1;transform:translateY(0);}
.pc-actions{
  display:flex;gap:.75rem;flex-wrap:wrap;justify-content:center;
  position:relative;z-index:2;margin-top:1.1rem;
  opacity:0;transform:translateY(12px);
  transition:opacity .6s 1.55s ease,transform .6s 1.55s ease;
}
.pc-actions.pv{opacity:1;transform:translateY(0);}
.pc-slides{
  display:flex;align-items:center;gap:.5rem;
  color:white;border:none;border-radius:50px;
  padding:.8rem 2rem;
  font-family:'DM Sans',sans-serif;font-weight:700;font-size:.86rem;
  cursor:pointer;text-decoration:none;
  transition:box-shadow .2s,scale .2s;
  box-shadow:0 6px 28px rgba(0,0,0,.4);
}
.pc-slides:hover{scale:1.05;box-shadow:0 12px 40px rgba(0,0,0,.55);}
.pc-back-btn{
  display:flex;align-items:center;gap:.4rem;
  background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);
  color:rgba(255,255,255,.38);border-radius:50px;
  padding:.8rem 1.5rem;
  font-family:'DM Sans',sans-serif;font-weight:600;font-size:.82rem;
  cursor:pointer;transition:background .2s,color .2s,border-color .2s;
}
.pc-back-btn:hover{background:rgba(66,133,244,.12);color:#4285F4;border-color:rgba(66,133,244,.4);}
.pc-glow-orb{
  position:absolute;border-radius:50%;pointer-events:none;
  width:500px;height:500px;top:50%;left:50%;
  transform:translate(-50%,-60%);
  animation:pcOrbPulse 3s ease-in-out infinite;
}
@keyframes pcOrbPulse{0%,100%{transform:translate(-50%,-60%) scale(1)}50%{transform:translate(-50%,-60%) scale(1.12)}}

/* ══════════════════════════════════════════
   PRESENTER SHOWCASE — scene complète
══════════════════════════════════════════ */
#presenterShowcase {
  display: none; position: fixed; inset: 0; z-index: 830;
  align-items: center; justify-content: center;
  overflow: hidden; font-family: 'DM Sans', sans-serif;
}
#presenterShowcase.active { display: flex; }
#psCanvas { position: absolute; inset: 0; display: block; pointer-events: none; z-index: 0; width: 100%; height: 100%; }

.psc-glow {
  position: absolute; width: 700px; height: 700px; border-radius: 50%;
  pointer-events: none; z-index: 1;
  top: 50%; left: 50%; transform: translate(-50%, -58%);
  animation: pscGlowPulse 3s ease-in-out infinite;
}
@keyframes pscGlowPulse {
  0%,100% { transform: translate(-50%,-58%) scale(1); }
  50%     { transform: translate(-50%,-58%) scale(1.12); }
}

.psc-nav {
  position: absolute; top: 1.2rem; left: 1.4rem; z-index: 3;
  display: flex; align-items: center; gap: .4rem;
  background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1);
  color: rgba(255,255,255,.4); border-radius: 50px;
  padding: .35rem .9rem; font-size: .5rem; font-weight: 700;
  letter-spacing: .12em; text-transform: uppercase;
  cursor: pointer; font-family: 'DM Sans', sans-serif;
  transition: background .2s, color .2s, border-color .2s;
}
.psc-nav:hover { background: rgba(255,255,255,.1); color: rgba(255,255,255,.7); border-color: rgba(255,255,255,.28); }

.psc-wrap {
  position: relative; z-index: 2;
  display: flex; flex-direction: column; align-items: center;
  text-align: center; padding: 1.5rem; max-width: 620px; width: 100%;
  pointer-events: none;
}
.psc-wrap > * { pointer-events: all; }

/* Staggered reveal keyframes */
@keyframes pscRise      { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
@keyframes pscFadeIn    { from{opacity:0} to{opacity:1} }
@keyframes pscBurst     { from{opacity:0;transform:scale(.05) rotate(-25deg)} to{opacity:1;transform:scale(1) rotate(0deg)} }
@keyframes pscNameIn    { from{opacity:0;transform:scale(.45) translateY(24px)} to{opacity:1;transform:scale(1) translateY(0)} }
@keyframes pscLineIn    { from{width:0} to{width:min(300px,65vw)} }
@keyframes pscBreath    { 0%,100%{box-shadow:0 6px 24px var(--btn-glow,.3)} 50%{box-shadow:0 10px 40px var(--btn-glow,.6),0 0 60px var(--btn-glow,.15)} }

.psc-badge {
  display: inline-flex; align-items: center; gap: .4rem;
  border: 1px solid; border-radius: 50px; padding: .22rem .9rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: .5rem; font-weight: 700; letter-spacing: .22em; text-transform: uppercase;
  opacity: 0; animation: pscRise .55s .3s ease both; margin-bottom: .65rem;
}
.psc-emoji {
  font-size: clamp(3.5rem, 12vw, 6.5rem); line-height: 1; display: block;
  opacity: 0; animation: pscBurst .75s .52s cubic-bezier(.34,1.56,.64,1) both;
  margin-bottom: .3rem;
}
.psc-name {
  font-family: 'Playfair Display', serif; font-weight: 900;
  font-size: clamp(2.2rem, 7.5vw, 5.8rem); line-height: .9; text-align: center;
  opacity: 0; animation: pscNameIn 1.05s .75s cubic-bezier(.34,1.56,.64,1) both;
  margin-bottom: .25rem;
}
.psc-line {
  height: 2px; width: 0; margin: .6rem auto; border-radius: 2px;
  animation: pscLineIn 1.1s 1.1s cubic-bezier(.77,0,.18,1) both;
}
.psc-topic {
  font-size: clamp(.68rem, 2vw, .95rem); font-weight: 600;
  letter-spacing: .22em; text-transform: uppercase;
  opacity: 0; animation: pscRise .55s 1.3s ease both; margin-bottom: .2rem;
}
.psc-date {
  font-family: 'JetBrains Mono', monospace; font-size: .52rem;
  letter-spacing: .14em; text-transform: uppercase; font-weight: 700;
  color: rgba(255,255,255,.25);
  opacity: 0; animation: pscFadeIn .5s 1.5s ease both; margin-bottom: .65rem;
}
.psc-tags {
  display: flex; gap: .35rem; flex-wrap: wrap; justify-content: center;
  max-width: 380px;
  opacity: 0; animation: pscRise .5s 1.65s ease both; margin-bottom: .65rem;
}
.psc-tag-item {
  padding: .2rem .62rem; border-radius: 50px; border: 1px solid;
  font-size: .42rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase;
}
.psc-quote {
  font-style: italic; font-size: clamp(.6rem, 1.6vw, .84rem); font-weight: 300;
  color: rgba(255,255,255,.45); line-height: 1.78; max-width: 440px;
  opacity: 0; animation: pscRise .6s 1.82s ease both; margin-bottom: 1.1rem;
  min-height: 2rem;
}
.psc-actions {
  display: flex; gap: .75rem; flex-wrap: wrap; justify-content: center;
  opacity: 0; animation: pscRise .6s 2s ease both;
}
.psc-btn-slides {
  display: flex; align-items: center; gap: .45rem;
  color: white; border: none; border-radius: 50px;
  padding: .85rem 2.1rem;
  font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: .88rem;
  cursor: pointer; text-decoration: none;
  transition: scale .2s, box-shadow .2s;
  animation: pscBreath 2.4s 2.5s ease-in-out infinite;
}
.psc-btn-slides:hover { scale: 1.06; }
.psc-btn-back {
  display: flex; align-items: center; gap: .4rem;
  background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.13);
  color: rgba(255,255,255,.38); border-radius: 50px;
  padding: .85rem 1.6rem;
  font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: .84rem;
  cursor: pointer; transition: background .2s, color .2s, border-color .2s;
}
.psc-btn-back:hover { background: rgba(255,255,255,.12); color: rgba(255,255,255,.7); border-color: rgba(255,255,255,.3); }

/* ===============================
   Design & Animation Improvements
   =============================== */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
  /* These are driven by JS too, so we just hide them for reduced motion. */
  #cursor,
  #cursorRing,
  #trailCanvas {
    display: none !important;
  }
}

@media (pointer: coarse), (hover: none) {
  /* Default to system cursor on touch devices */
  body {
    cursor: auto !important;
  }
  #cursor,
  #cursorRing,
  #trailCanvas {
    display: none !important;
  }
}

</style>
</head>
<body>

<div id="cursor"></div>
<div id="cursorRing"></div>
<canvas id="trailCanvas"></canvas>
<canvas id="bgCanvas"></canvas>
<canvas id="fxCanvas"></canvas>
<canvas id="confCanvas"></canvas>
<div id="scrollProgress"></div>
<button id="fsBtn" onclick="toggleFS()">⛶ Fullscreen</button>
<div id="liveCount" style="position:fixed;top:1rem;left:50%;transform:translateX(-50%);
  z-index:190;background:rgba(10,14,26,.88);backdrop-filter:blur(12px);
  border:1px solid rgba(234,67,53,.3);border-radius:50px;padding:.3rem .9rem;
  display:flex;align-items:center;gap:.5rem;font-size:.52rem;font-weight:700;
  letter-spacing:.12em;color:rgba(255,255,255,.7);opacity:0;transition:opacity .5s;">
  <div style="width:6px;height:6px;border-radius:50%;background:#EA4335;animation:livePulse .9s ease-in-out infinite;"></div>
  <span id="liveNum">247</span>
</div>

<!-- Scene wipe overlay -->
<div id="sceneWipe"></div>

<!-- Keyboard hint -->
<div id="kbHint">Press <kbd>Space</kbd> to end session · <kbd>G</kbd> to celebrate</div>

<!-- Skip / End Session Button -->
<button id="skipBtn" style="display:none;">
  <div class="skip-ring"></div>
  <div class="skip-ring"></div>
  <span>End Session</span>
  <span class="skip-icon">→</span>
</button>

<!-- ══════════════════════════════════════
     ENTRY ANIMATION OVERLAY
     Plays first, then opens curtains to
     reveal the Google It Workshop below.
══════════════════════════════════════ -->
<div id="entryOverlay">
  <div id="en-aurora"></div>
  <canvas id="entryCanvas"></canvas>
  <div id="en-flash"></div>
  <div id="en-curt-l"></div>
  <div id="en-curt-r"></div>
  <div id="en-grid"></div>
  <div id="en-orb"></div>

  <!-- Preloader card -->
  <div id="en-card">
    <div class="en-corner tl"></div>
    <div class="en-corner tr"></div>
    <div class="en-corner bl"></div>
    <div class="en-corner br"></div>

    <div id="en-logo-wrap">
      <div class="en-logo-ring-wrap">
        <div class="en-ring-pulse"></div>
        <div class="en-ring-pulse"></div>
        <div class="en-ring-pulse"></div>
        <div class="en-spinner-ring"></div>
        <img class="en-g-svg" src="gdgc_logo.webp" alt="GDGC Logo">
      </div>
      <div class="en-gbar" id="enGbar">
        <span style="background:#4285F4"></span>
        <span style="background:#EA4335"></span>
        <span style="background:#FBBC05"></span>
        <span style="background:#34A853"></span>
      </div>
      <div id="en-name">GDGC BATNA</div>
      <div id="en-sub">gdgc-univ-batna2.dz · Firebase Workshop</div>
    </div>

    <div id="en-status-wrap">
      <div id="en-status-msg">Initializing session…</div>
      <div id="en-prog-track"><div id="en-prog-bar"></div></div>
      <div class="en-prog-foot">
        <span id="en-pct">0%</span>
        <div class="en-dots-row">
          <div class="en-dot"></div>
          <div class="en-dot"></div>
          <div class="en-dot"></div>
          <div class="en-dot"></div>
        </div>
      </div>
    </div>

    <div id="en-tag">Ramadan Workshop Series · Final Session · Firebase</div>
  </div>

  <!-- Splash countdown -->
  <div id="en-splash">
    <div id="en-spl-logo">
      <svg class="en-spl-g" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M73 50.5c0-1.6-.14-3.1-.4-4.6H50v8.7h13c-.56 3-2.26 5.55-4.8 7.25v6h7.77C70.92 63.3 73 57.4 73 50.5z" fill="#4285F4"/>
        <path d="M50 74c6.48 0 11.92-2.15 15.9-5.83l-7.77-6c-2.15 1.44-4.9 2.3-8.13 2.3-6.25 0-11.54-4.22-13.43-9.9H28.6v6.2C32.56 69.8 40.7 74 50 74z" fill="#34A853"/>
        <path d="M36.57 54.57A14.1 14.1 0 0 1 36 50c0-1.6.27-3.14.57-4.57v-6.2H28.6A23.97 23.97 0 0 0 26 50c0 3.87.93 7.53 2.6 10.77l7.97-6.2z" fill="#FBBC05"/>
        <path d="M50 35.53c3.52 0 6.68 1.21 9.17 3.58l6.87-6.87C62.3 28.38 56.87 26 50 26c-9.3 0-17.44 4.2-21.4 10.23l7.97 6.2c1.89-5.68 7.18-9.9 13.43-9.9z" fill="#EA4335"/>
      </svg>
    </div>
    <div id="en-spl-gbar">
      <span style="background:#4285F4"></span><span style="background:#EA4335"></span>
      <span style="background:#FBBC05"></span><span style="background:#34A853"></span>
    </div>
    <div id="en-spl-lbl">Firebase Workshop · Final Session</div>
    <div id="en-spl-voice">🔊 Voice Countdown Active</div>
    <div id="en-spl-num">3</div>
    <div id="en-spl-fire">🔥</div>
  </div>
</div>

<!-- ══════ MOON ══════ -->
<div class="moon-deco" id="moonDeco">
  <svg width="44" height="44" viewBox="0 0 46 46">
    <defs><radialGradient id="mng" cx="38%" cy="32%"><stop offset="0%" stop-color="#FFF9C4"/><stop offset="55%" stop-color="#FFD54F"/><stop offset="100%" stop-color="#FF8F00"/></radialGradient></defs>
    <path d="M23 4C13 4 5 12 5 23s8 19 18 19c5 0 9-2 12-5-5 0-14-4-16-14C17 13 22 6 28 4c-1.6-.6-3.3-1-5-1z" fill="url(#mng)"/>
    <circle cx="17" cy="17" r="1.8" fill="rgba(255,255,255,.3)"/>
    <circle cx="26" cy="30" r="1.3" fill="rgba(255,255,255,.2)"/>
  </svg>
</div>

<!-- ══════ ARROW DECO ══════ -->
<div class="arrow-deco">
  <svg width="60" height="118" viewBox="0 0 62 122" fill="none">
    <path d="M30 6C26 15 14 27 10 43 C5 59 6 77 15 91 C21 102 29 109 36 117" stroke="#FBBC05" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M30 107 C32 113 35 118 40 121" stroke="#FBBC05" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M40 121 C37 117 35 113 34 107" stroke="#FBBC05" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="30" cy="6" r="2.6" fill="#FBBC05" opacity=".5"/>
  </svg>
</div>

<!-- ══════ SOCIAL WALL ══════ -->
<div id="socialWall">
  <div class="discord-msg" id="dm0"><div class="dm-user dm-u1">@Mohamed_Derardja</div>🔥 Amazing Firebase session!!</div>
  <div class="discord-msg" id="dm1"><div class="dm-user dm-u2">@Ayoub_Bezai</div>Abdelfatah is the GOAT 🐐</div>
  <div class="discord-msg" id="dm2"><div class="dm-user dm-u3">@Tahar_Mohamed_achouri</div>can we get the slides? 🙏</div>
  <div class="discord-msg" id="dm3"><div class="dm-user dm-u4">@Rahim_Boukhelfa</div>Best workshop of Ramadan! ☽</div>
  <div class="discord-msg" id="dm4"><div class="dm-user dm-u5">@Youcef_Rahmine</div>Thank you so much 🙏🔥</div>
  <div class="discord-msg" id="dm5"><div class="dm-user dm-u3">@Aymen</div>Firestore explained so well 👏</div>
</div>

<!-- Secret easter egg hint -->
<div id="secretHint">✦ secret</div>

<!-- ══════ WAITING SCENE ══════ -->
<div class="scene" id="waitScene" style="opacity:0;">
  <nav class="gdgc-nav" id="gdgcNav">
    <div class="nav-logo">
      <img class="nav-gdgc-img" id="navGdgc" alt="GDGC">
      <div><div class="nav-club">GDGC BATNA</div><div class="nav-sub">univ-batna2.dz</div></div>
    </div>
    <div style="display:flex;align-items:center;gap:1rem;">
      <img class="nav-git" id="navGit" alt="Google It">
      <div class="nav-gbar">
        <span style="background:#4285F4;width:6px;height:6px;border-radius:50%;"></span>
        <span style="background:#EA4335;width:6px;height:6px;border-radius:50%;"></span>
        <span style="background:#FBBC05;width:6px;height:6px;border-radius:50%;"></span>
        <span style="background:#34A853;width:6px;height:6px;border-radius:50%;"></span>
      </div>
      <div class="nav-event-tag"><div class="live-dot"></div>Live Event</div>
    </div>
  </nav>

  <div class="hero-section">
    <div class="g-dot-tag" id="el1">
      <div class="dot" style="background:#4285F4"></div>
      <div class="dot" style="background:#EA4335"></div>
      <div class="dot" style="background:#FBBC05"></div>
      <div class="dot" style="background:#34A853"></div>
      <span class="label">Ramdane Workshop Series 2026</span>
    </div>
    <div class="workshop-progress" id="el2">
      <div class="ws-step"><div class="ws-dot done"></div><div class="ws-label">W1</div></div>
      <div class="ws-line"></div>
      <div class="ws-step"><div class="ws-dot done"></div><div class="ws-label">W2</div></div>
      <div class="ws-line"></div>
      <div class="ws-step"><div class="ws-dot done"></div><div class="ws-label">W3</div></div>
      <div class="ws-line"></div>
      <div class="ws-step"><div class="ws-dot done"></div><div class="ws-label">W4</div></div>
      <div class="ws-line"></div>
      <div class="ws-step"><div class="ws-dot active" style="background:var(--gb);box-shadow:0 0 0 4px rgba(66,133,244,.18);"></div><div class="ws-label" style="color:var(--gb);">W5 🔥</div></div>
    </div>
    <div class="firebase-badge" id="el3">
      <div>
        <svg width="14" height="20" viewBox="0 0 192 270" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="flg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFA000"/><stop offset="100%" stop-color="#F57C00"/></linearGradient></defs>
          <path d="M0 200 L58 0 L116 110 L174 55 L192 200 L96 270 Z" fill="url(#flg)"/>
          <path d="M0 200 L58 0 L116 110 Z" fill="#E65100" opacity=".8"/>
        </svg>
      </div>
      <div class="fb-dot"></div>
      Final Session
    </div>
    <h1 class="hero-title" id="el4"><span class="blue">Google It</span><span class="fire">.</span></h1>
    <p class="hero-sub" id="el5">By: <span class="green">Google It</span> · 10:20 PM</p>

    <div class="timer-card-outer" id="el6">
      <div class="gdgc-card">
        <div class="card-inner">
          <div class="card-header">
            <span class="card-title">⏱ Session Ends In</span>
            <div class="card-chip"><div class="live-dot"></div>Live</div>
          </div>
          <div class="timer-grid">
            <div class="time-block">
              <div class="time-box" id="hBox"><span class="time-digits" id="h">00</span></div>
              <div class="time-lbl">Hours</div>
            </div>
            <div class="time-sep">:</div>
            <div class="time-block">
              <div class="time-box" id="mBox"><span class="time-digits" id="m">00</span></div>
              <div class="time-lbl">Mins</div>
            </div>
            <div class="time-sep">:</div>
            <div class="time-block">
              <div class="time-box" id="sBox"><span class="time-digits" id="s">00</span></div>
              <div class="time-lbl">Secs</div>
            </div>
          </div>
          <div class="timer-progress-wrap">
            <div class="timer-progress-track">
              <div class="timer-progress-bar" id="timerBar"></div>
            </div>
          </div>
          <div class="card-footer">☽ Ramadan Series · Best Saved for Last ☽</div>
        </div>
      </div>
    </div>

    <div class="info-row" id="el7">
      <div class="info-card">
        <div class="ic-label">Presenter</div>
        <div class="ic-name">Google It</div>
        <div class="ic-role">GDGC Batna</div>
        <div class="ic-tags">
          <span class="ic-tag ict-blue">Google It</span>
          <span class="ic-tag ict-green">GDGC</span>
        </div>
      </div>
      <div class="info-card learned-wrap">
        <div class="ic-label">Today you learned</div>
        <div class="ic-chips">
          <span class="lchip lc-b">🔐 Auth</span>
          <span class="lchip lc-g">🗄️ Firestore</span>
          <span class="lchip lc-y">⚡ Realtime</span>
          <span class="lchip lc-r">🚀 Hosting</span>
          <span class="lchip lc-b">📦 Storage</span>
          <span class="lchip lc-g">☁️ Functions</span>
        </div>
      </div>
    </div>

    <div class="set-wrap" id="el8">
      <div class="set-label">Set Workshop End Time</div>
      <input type="time" class="time-input" id="endTime">
      <div class="demo-hint">Press Space or click "End Session" to finish · Type GDGC for surprise</div>
    </div>
  </div>
</div>


<!-- ══════ SCENE: LIVE CODE TERMINAL ══════ -->
<div id="codeScene">
  <div class="code-badge" id="csBadge">🔥 Google It · Live Code</div>
  <div class="code-title-txt" id="csTitleTxt">What We Built Today</div>
  <div class="code-window" id="csWindow">
    <div class="code-titlebar">
      <div class="code-dot"></div>
      <div class="code-dot"></div>
      <div class="code-dot"></div>
      <span class="code-filename">google-it-platform.js</span>
    </div>
    <div class="code-body" id="csBody"></div>
  </div>
  <button class="code-skip-btn" id="csSkipBtn" onclick="skipCodeScene()">Skip →</button>
</div>

<!-- ══════ SCENE: SPEAKER INTRO ══════ -->
<div id="speakerScene">
  <canvas id="spkCanvas"></canvas>
  <div class="spk-eyebrow" id="spkEyebrow">Tonight's Presenter</div>
  <div class="spk-avatar-wrap" id="spkAvatar">
    <div class="spk-halo"></div>
    <div class="spk-halo"></div>
    <div class="spk-halo"></div>
    <img class="spk-img" src="1.jpg" alt="Google It">
  </div>
  <div class="spk-name" id="spkName">Google<br>It</div>
  <div class="spk-role" id="spkRole">Firebase Expert · GDGC Batna · Ramadan Series W5</div>
  <div class="spk-divider" id="spkDiv"></div>
  <div class="spk-facts" id="spkFacts">
    <div class="spk-fact" id="spkF0"><div class="spk-fact-num">13</div><div class="spk-fact-lbl">Topics Covered</div></div>
    <div class="spk-fact" id="spkF1"><div class="spk-fact-num">13 </div><div class="spk-fact-lbl">Workshops Led</div></div>
    <div class="spk-fact" id="spkF2"><div class="spk-fact-num">200+</div><div class="spk-fact-lbl">Students Reached</div></div>
  </div>
  <div class="spk-gbar" id="spkGbar">
    <span style="background:#4285F4"></span>
    <span style="background:#EA4335"></span>
    <span style="background:#FBBC05"></span>
    <span style="background:#34A853"></span>
  </div>
  <button class="spk-cta" id="spkCta" onclick="skipSpeakerScene()">Begin Session →</button>
</div>

<!-- ══════ SCENE: APPLAUSE MOMENT ══════ -->
<div id="applauseScene">
  <canvas id="appCanvas"></canvas>
  <div class="app-emoji" id="appEmoji">🎉</div>
  <div class="app-big-txt" id="appBigTxt">AMAZING!</div>
  <div class="app-sub-txt" id="appSubTxt">Session Complete · What a ride 🔥</div>
  <div class="app-wave-wrap" id="appWave">
    <div class="app-bar"></div><div class="app-bar"></div><div class="app-bar"></div>
    <div class="app-bar"></div><div class="app-bar"></div><div class="app-bar"></div>
    <div class="app-bar"></div><div class="app-bar"></div><div class="app-bar"></div>
    <div class="app-bar"></div><div class="app-bar"></div><div class="app-bar"></div>
  </div>
</div>

<!-- ══════ SCENE: PRESENTER CARDS ══════ -->
<div id="presenterScene">
  <div class="presenter-header" id="presenterHeader">
    <div class="presenter-title">Meet our <span class="highlight">Presenters</span></div>
    <div class="presenter-sub">Ramadan Workshop Series 2026 · 13 Sessions · Click to celebrate each presenter</div>
  </div>
  <div class="presenter-grid" id="presenterGrid"></div>
</div>

<!-- ══════ SCENE: TROPHY REVEAL ══════ -->
<div id="trophyScene">
  <canvas id="trophyCanvas"></canvas>
  <div class="trophy-eyebrow" id="trEyebrow">GDGC Batna · Season 2026</div>
  <div class="trophy-svg-wrap" id="trSvg">
    <svg width="120" height="140" viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tg1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FBBC05"/>
          <stop offset="45%" stop-color="#fff"/>
          <stop offset="100%" stop-color="#FF8F00"/>
        </linearGradient>
        <linearGradient id="tg2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FBBC05" stop-opacity=".9"/>
          <stop offset="100%" stop-color="#E65100" stop-opacity=".7"/>
        </linearGradient>
      </defs>
      <!-- Cup body -->
      <path d="M25 15 Q20 55 35 75 Q45 88 60 90 Q75 88 85 75 Q100 55 95 15 Z" fill="url(#tg1)"/>
      <!-- Handles -->
      <path d="M25 18 Q8 20 8 42 Q8 60 28 62" fill="none" stroke="url(#tg2)" stroke-width="5" stroke-linecap="round"/>
      <path d="M95 18 Q112 20 112 42 Q112 60 92 62" fill="none" stroke="url(#tg2)" stroke-width="5" stroke-linecap="round"/>
      <!-- Stem -->
      <rect x="50" y="90" width="20" height="22" rx="2" fill="url(#tg2)"/>
      <!-- Base -->
      <rect x="35" y="112" width="50" height="10" rx="5" fill="url(#tg1)"/>
      <!-- Star on cup -->
      <text x="60" y="58" text-anchor="middle" font-size="22" fill="rgba(255,255,255,.85)">★</text>
      <!-- Shine lines -->
      <line x1="42" y1="28" x2="38" y2="45" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-linecap="round"/>
      <line x1="52" y1="22" x2="50" y2="35" stroke="rgba(255,255,255,.35)" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  </div>
  <div class="trophy-title" id="trTitle">Ramadan Series<br>Complete!</div>
  <div class="trophy-sub" id="trSub">13 Workshops · All Delivered · 🔥</div>
  <div class="trophy-sparks" id="trSparks">
    <div class="trophy-spark tsp-g" id="trs0">🔐 Auth</div>
    <div class="trophy-spark tsp-b" id="trs1">🗄️ Firestore</div>
    <div class="trophy-spark tsp-r" id="trs2">⚡ Realtime</div>
    <div class="trophy-spark tsp-g" id="trs3">🚀 Hosting</div>
    <div class="trophy-spark tsp-b" id="trs4">📦 Storage</div>
    <div class="trophy-spark tsp-r" id="trs5">☁️ Functions</div>
  </div>
  <button class="trophy-cta" id="trCta" onclick="proceedFromTrophy()">🎊 Start the Celebration</button>
</div>

<!-- ══════ SCENE: MULTILINGUAL THANK YOU FINALE ══════ -->
<div id="thankyouScene">
  <canvas id="tyCanvas"></canvas>
  <div class="ty-main" id="tyMain">Thank You</div>
  <div class="ty-lang" id="tyLang">شكراً جزيلاً</div>
  <div class="ty-gdgc-badge" id="tyBadge">
    <div style="width:6px;height:6px;border-radius:50%;background:#4285F4;animation:livePulse .9s ease-in-out infinite;"></div>
    GDGC Batna · Ramdane Workshop Series 2026
  </div>
  <div class="ty-gbar" id="tyGbar">
    <span style="background:#4285F4"></span>
    <span style="background:#EA4335"></span>
    <span style="background:#FBBC05"></span>
    <span style="background:#34A853"></span>
  </div>
  <!-- ✦ Credit line added by Mohamed Derardja ✦ -->
  <div class="ty-credit" id="tyCredit">
    Made with <em class="heart">❤</em> by <span>Mohamed Derardja</span>
  </div>
  <div class="ty-url" id="tyUrl">gdgc-univ-batna2.dz</div>
  <div class="ty-btn-row" id="tyBtns">
    <button class="ty-replay" onclick="replayAll()">↺ Replay</button>
    <button class="ty-share" onclick="shareEvent()">🔗 Share</button>
  </div>
</div>


<!-- ══════ STATS ══════ -->
<div id="statsOverlay">
  <div class="stats-gbar" id="stGbar"><span style="background:#4285F4"></span><span style="background:#EA4335"></span><span style="background:#FBBC05"></span><span style="background:#34A853"></span></div>
  <div class="stats-title" id="st0">Ramadan Workshop Series</div>
  <div class="stats-sub" id="st1">GDGC Batna · Season Recap</div>
  <div class="stats-grid">
    <div class="stat-card" id="sc0"><div class="stat-num" id="sn0">0</div><div class="stat-lbl">Workshops</div></div>
    <div class="stat-card" id="sc1"><div class="stat-num" id="sn1">0</div><div class="stat-lbl">Attendees+</div></div>
    <div class="stat-card" id="sc2"><div class="stat-num" id="sn2">0</div><div class="stat-lbl">Presenters</div></div>
  </div>
  <button class="stats-cta" id="statsCta" onclick="proceedToCelebration()">🎊 Start the Celebration</button>
</div>

<!-- ══════ OPEN BTN ══════ -->
<div class="open-btn" id="openBtn">
  <div class="success-card">
    <div class="success-firework">🎆</div>
    <div class="success-firework">🎇</div>
    <div class="success-firework">✨</div>
    <span class="success-icon">🎉</span>
    <div class="success-badge">✅ Final Workshop Successfully Finished</div>
    <div class="success-title">Ramadan Series<br>Complete!</div>
    <div class="success-sub">Google It just wrapped up<br>an incredible final session. 🔥</div>
    <div class="tap-wrap">
      <div class="ring-gb"></div><div class="ring-gb"></div>
      <button class="tap-btn" onclick="showStats()">🎊 Start the Celebration</button>
    </div>
  </div>
</div>

<!-- ══════ CELEBRATION ══════ -->
<div id="celebration">
  <canvas id="showcaseCanvas"></canvas>
  <div class="thankyou-ring"></div>
  <div class="celeb-logos" id="c0">
    <img class="celeb-gdgc" id="celGdgc" alt="GDGC"><div class="celeb-ldiv"></div>
    <img class="celeb-git" id="celGit" alt="Google It">
  </div>
  <div class="celeb-badge" id="c1">🔥 GDGC Batna · Ramadan Series · Firebase · Final Workshop</div>
  <div class="celeb-presenter" id="c2">
    <div class="celeb-avatar-wrap"><div class="celeb-avatar-ring"></div><img class="celeb-avatar" src="Google Search Consol.png" alt="Presenter"></div>
  </div>
  <div class="celeb-line1" id="c3">Thank You</div>
  <div class="celeb-name-wrap" id="c4">
    <div class="glitch-clone" id="gc1">ABDELFATAH<br>DJABALLAH</div>
    <div class="glitch-clone" id="gc2">ABDELFATAH<br>DJABALLAH</div>
    <div class="celeb-name">ABDELFATAH<br>DJABALLAH</div>
  </div>
  <div class="celeb-role" id="c5">Firebase Workshop Presenter · GDGC Batna</div>
  <div class="celeb-gbar" id="c6"><span style="background:#4285F4"></span><span style="background:#EA4335"></span><span style="background:#FBBC05"></span><span style="background:#34A853"></span></div>
  <div class="celeb-msg" id="c7"></div>
  <div class="celeb-tags" id="c8">
    <div class="tag-pill t-b">🔥 Firebase</div>
    <div class="tag-pill t-y">☽ Ramadan</div>
    <div class="tag-pill t-g">💬 Discord</div>
    <div class="tag-pill t-r">📍 Batna</div>
  </div>
  <div class="best-last" id="c9">BEST TO THE LAST</div>
</div>

<!-- ══════ CURTAINS (workshop scene) ══════ -->
<div id="curtains"><div class="curt-l" id="curtL"></div><div class="curt-r" id="curtR"></div></div>

<!-- ══════ FAREWELL ══════ -->
<div id="farewell">
  <div class="fw-logos" id="fw0">
    <img class="fw-gdgc" id="fwGdgc" alt="GDGC"><div class="fw-ldiv"></div>
    <img class="fw-git" id="fwGit" alt="Google It">
  </div>
  <div class="fw-gbar" id="fwbar"><span style="background:#4285F4"></span><span style="background:#EA4335"></span><span style="background:#FBBC05"></span><span style="background:#34A853"></span></div>
  <div class="fw-eyebrow" id="fw1">GDGC Batna · Ramadan Workshop Series · Firebase</div>
  <div class="fw-see" id="fw2">See You Soon</div>
  <div class="fw-you" id="fw3">IN THE<br>NEXT</div>
  <div class="fw-soon" id="fw4">EVENT 🔥</div>
  <div class="fw-podium" id="fw5">
    <div class="podium-card">
      <img class="podium-avatar" src="1.jpg" alt="Presenter">
      <div class="podium-text">
        <div class="podium-name">Djaballah Abdelfatah</div>
        <div class="podium-role">Firebase Expert · Google Developer Groups on Campus Batna</div>
        <div class="podium-stars" id="podiumStars"><span class="podium-star">⭐</span><span class="podium-star">⭐</span><span class="podium-star">⭐</span><span class="podium-star">⭐</span><span class="podium-star">⭐</span></div>
      </div>
    </div>
  </div>
  <div class="fw-next" id="fw6">Stay connected on Discord · More workshops coming soon</div>
  <div class="fw-next-event" id="fw6b" style="opacity:0;transform:translateY(10px);font-size:.58rem;letter-spacing:.16em;color:rgba(66,133,244,.55);font-weight:700;text-transform:uppercase;text-align:center;position:relative;z-index:1;margin-bottom:.4rem;">
    Next: Web Development Workshop · Coming Soon 🚀
  </div>
  <div class="fw-label" id="fw7">gdgc batna · google developer groups on campus · univ-batna2.dz · made by mohamed derardja</div>
</div>

<!-- ══════ TOPIC SCENE ══════ -->
<div id="topicScene">
  <canvas id="topicCanvas"></canvas>
  <div class="ts-content">
    <div class="ts-num" id="tsNum">Workshop 1</div>
    <div class="ts-emoji" id="tsEmoji">🔬</div>
    <div class="ts-topic" id="tsTopic">Google Labs</div>
    <div class="ts-divider" id="tsDivider"></div>
    <div class="ts-presenter" id="tsPresenter">Anes Boukhanouf</div>
    <div class="ts-date" id="tsDate">Feb 20, 2026</div>
    <button class="ts-cta" id="tsCta" onclick="tsNext()">
      Meet the Presenter →
    </button>
  </div>
</div>

<!-- ══════ PRESENTERS SCENE ══════ -->
<div id="presentersScene">
  <div class="ps-header" id="psHeader">
    <div class="ps-gbar">
      <span style="background:#4285F4"></span><span style="background:#EA4335"></span>
      <span style="background:#FBBC05"></span><span style="background:#34A853"></span>
    </div>
    <div class="ps-eyebrow">GDGC Batna · Ramdane Workshop Series 2026</div>
    <div class="ps-title">All <span>13 Presenters</span></div>
    <div class="ps-sub">Click any card to celebrate their session 🎉</div>
  </div>
  <div class="ps-grid" id="psGrid"></div>
  <div class="ps-footer">
    <div class="ps-note">All 13 workshops delivered · Ramadan 2026 · GDGC Batna</div>
    <button class="ps-main-btn" id="psMainBtn" onclick="startMainCelebFlow()">
      🎊 Start Main Celebration
    </button>
  </div>
</div>

<!-- ══════ PRESENTER SHOWCASE ══════ -->
<div id="presenterShowcase">
  <canvas id="psCanvas"></canvas>
  <div class="psc-glow" id="pscGlow"></div>
  <button class="psc-nav" onclick="closePresentersShowcase()">← All Presenters</button>
  <div class="psc-wrap">
    <div class="psc-badge"  id="pscBadge"></div>
    <div class="psc-emoji"  id="pscEmoji"></div>
    <div class="psc-name"   id="pscName"></div>
    <div class="psc-line"   id="pscLine"></div>
    <div class="psc-topic"  id="pscTopic"></div>
    <div class="psc-date"   id="pscDate"></div>
    <div class="psc-tags"   id="pscTags"></div>
    <div class="psc-quote"  id="pscQuote"></div>
    <div class="psc-actions" id="pscActions">
      <a  class="psc-btn-slides" id="pscSlides" href="#" target="_blank" rel="noopener">📎 View Slides</a>
      <button class="psc-btn-back" onclick="closePresentersShowcase()">← Back to All</button>
    </div>
  </div>
</div>

<!-- ══════ PRESENTER CELEB OVERLAY ══════ -->
<div id="presenterCeleb">
  <canvas id="pcCanvas"></canvas>
  <div class="pc-glow-orb" id="pcGlowOrb"></div>
  <button class="pc-back-top" onclick="closePresenterCeleb()">← Back</button>
  <div class="pc-workshop-badge" id="pcBadge"></div>
  <div class="pc-emoji" id="pcEmoji"></div>
  <div class="pc-topic" id="pcTopic"></div>
  <div class="pc-name" id="pcName"></div>
  <div class="pc-date" id="pcDate"></div>
  <div class="pc-line" id="pcLine"></div>
  <div class="pc-tags" id="pcTags"></div>
  <div class="pc-quote" id="pcQuote"></div>
  <div class="pc-actions" id="pcActions">
    <a class="pc-slides" id="pcSlidesBtn" href="#" target="_blank" rel="noopener">
      📎 View Slides
    </a>
    <button class="pc-back-btn" onclick="closePresenterCeleb()">← Back to All</button>
  </div>
  <div class="fw-btns" id="fw8">
    <button class="replay-btn" onclick="replayAll()">↺ Replay</button>
    <button class="share-btn" onclick="shareEvent()">🔗 Share</button>
  </div>
</div>

<!-- ══════ EASTER EGG ══════ -->
<div id="easterEgg">
  <div class="egg-gbar"><span style="background:#4285F4"></span><span style="background:#EA4335"></span><span style="background:#FBBC05"></span><span style="background:#34A853"></span></div>
  <div class="egg-text">G D G C</div>
  <div class="egg-sub">🎉 Easter Egg Unlocked!</div>
  <button class="egg-close" onclick="closeEgg()">Close</button>
</div>

<div id="toast"></div>

<div id="shortcutPanel" style="
  position:fixed;bottom:1.5rem;right:1.5rem;z-index:180;
  background:rgba(255,255,255,.92);backdrop-filter:blur(16px);
  border:1px solid var(--border);border-radius:14px;padding:.8rem 1rem;
  opacity:0;transform:translateY(8px);transition:opacity .3s,transform .3s;
  pointer-events:none;box-shadow:var(--shadow-hover);min-width:180px;">
  <div style="font-size:.44rem;font-weight:700;letter-spacing:.18em;
    color:var(--t600);text-transform:uppercase;margin-bottom:.5rem;">Shortcuts</div>
  <div style="display:flex;flex-direction:column;gap:.28rem;">
    <div style="display:flex;justify-content:space-between;gap:1rem;font-size:.5rem;color:var(--t400);"><span>End session</span><kbd style="background:var(--bg-card);border:1px solid var(--border);border-radius:4px;padding:.05rem .3rem;font-family:'JetBrains Mono',monospace;font-size:.48rem;color:var(--gb);">Space</kbd></div>
    <div style="display:flex;justify-content:space-between;gap:1rem;font-size:.5rem;color:var(--t400);"><span>Celebrate</span><kbd style="background:var(--bg-card);border:1px solid var(--border);border-radius:4px;padding:.05rem .3rem;font-family:'JetBrains Mono',monospace;font-size:.48rem;color:var(--gb);">G</kbd></div>
    <div style="display:flex;justify-content:space-between;gap:1rem;font-size:.5rem;color:var(--t400);"><span>Easter egg</span><kbd style="background:var(--bg-card);border:1px solid var(--border);border-radius:4px;padding:.05rem .3rem;font-family:'JetBrains Mono',monospace;font-size:.48rem;color:var(--gb);">GDGC</kbd></div>
    <div style="display:flex;justify-content:space-between;gap:1rem;font-size:.5rem;color:var(--t400);"><span>Fullscreen</span><kbd style="background:var(--bg-card);border:1px solid var(--border);border-radius:4px;padding:.05rem .3rem;font-family:'JetBrains Mono',monospace;font-size:.48rem;color:var(--gb);">F</kbd></div>
  </div>
</div>

<button id="shortcutBtn" style="
  position:fixed;bottom:1.5rem;right:1.5rem;z-index:181;
  background:var(--bg-card);backdrop-filter:blur(12px);
  border:1px solid var(--border);border-radius:50%;
  width:36px;height:36px;cursor:pointer;
  display:none;align-items:center;justify-content:center;
  font-size:.75rem;box-shadow:var(--shadow-card);
  transition:border-color .2s,box-shadow .2s;">⌨️</button>

<script>
// Safety: prevent CanvasRenderingContext2D.arc from throwing when radius is negative.
// Some of the procedural scenes can briefly compute very small negative radii.
(function () {
  try {
    var proto = typeof CanvasRenderingContext2D !== 'undefined' && CanvasRenderingContext2D.prototype;
    if (!proto || typeof proto.arc !== 'function') return;
    var origArc = proto.arc;
    proto.arc = function (x, y, r) {
      if (typeof r === 'number' && r < 0) r = 0;
      // Forward remaining arguments (startAngle, endAngle, anticlockwise)
      return origArc.apply(this, [x, y, r].concat([].slice.call(arguments, 3)));
    };
  } catch (e) {}
})();

/* Canvas roundRect polyfill for older browsers */
if(typeof CanvasRenderingContext2D!=='undefined'&&!CanvasRenderingContext2D.prototype.roundRect){
  CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){
    r=Math.min(r,w/2,h/2);this.beginPath();this.moveTo(x+r,y);
    this.lineTo(x+w-r,y);this.quadraticCurveTo(x+w,y,x+w,y+r);
    this.lineTo(x+w,y+h-r);this.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    this.lineTo(x+r,y+h);this.quadraticCurveTo(x,y+h,x,y+h-r);
    this.lineTo(x,y+r);this.quadraticCurveTo(x,y,x+r,y);
  };
}
/* ═══════════════════════════════════════════════════════════════
   13 IMPROVED CANVAS SHOWCASE SCENES — Narrative-driven storytelling
   Each scene tells a mini story: person ↔ data ↔ world
═══════════════════════════════════════════════════════════════ */
const SHOWCASE_SCENES = {
  1: {
    bg: '#02060f',
    init(ctx, w, h) {
      this.person = { x: w * 0.15, y: h * 0.55, breathPhase: 0 };
      this.cloud = { x: w * 0.78, y: h * 0.28 };
      this.packets = []; this.packetTimer = 0;
      this.formulas = ['H₂O', 'CO₂', 'O₂'].map(f => ({
        text: f, x: Math.random() * w, y: -40 - Math.random() * h * 0.5,
        vy: 0.3 + Math.random() * 0.2, op: 0.08 + Math.random() * 0.12,
        sz: 9 + Math.floor(Math.random() * 8)
      }));
      this.electrons = Array.from({ length: 6 }, (_, i) => ({
        angle: (i / 6) * Math.PI * 2, speed: 0.018 + i * 0.004,
        orbit: 38 + (i % 3) * 18,
        col: ['#4285F4', '#FBBC05', '#34A853'][i % 3]
      }));
      this.screenPulse = 0;
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(2,6,15,0.22)'; ctx.fillRect(0, 0, w, h);
      const T = t * 0.001, p = this.person, cl = this.cloud;
      
      const cx = cl.x, cy = cl.y;
      const cloudPulse = 1 + 0.04 * Math.sin(T * 2.2);
      ctx.save(); ctx.translate(cx, cy); ctx.scale(cloudPulse, cloudPulse);
      const hg = ctx.createRadialGradient(0, 0, 10, 0, 0, 70);
      hg.addColorStop(0, 'rgba(66,133,244,0.18)'); hg.addColorStop(1, 'rgba(66,133,244,0)');
      ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI * 2); ctx.fillStyle = hg; ctx.fill();
      [[0, 0, 32], [-24, 10, 22], [24, 10, 22]].forEach(([dx, dy, r]) => {
        ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(20,35,70,0.9)';
        ctx.strokeStyle = 'rgba(66,133,244,0.45)'; ctx.lineWidth = 1.2;
        ctx.fill(); ctx.stroke();
      });
      ctx.restore();
      
      this.electrons.forEach(e => {
        e.angle += e.speed;
        const ex = cx + Math.cos(e.angle) * e.orbit;
        const ey = cy + Math.sin(e.angle) * e.orbit * 0.4;
        const eg = ctx.createRadialGradient(ex, ey, 0, ex, ey, 6);
        eg.addColorStop(0, e.col + 'ff'); eg.addColorStop(1, e.col + '00');
        ctx.beginPath(); ctx.arc(ex, ey, 4, 0, Math.PI * 2); ctx.fillStyle = eg; ctx.fill();
      });
      
      const px = p.x, py = p.y;
      p.breathPhase += 0.025;
      const breathY = Math.sin(p.breathPhase) * 1.5;
      
      ctx.fillStyle = 'rgba(30,50,90,0.7)';
      ctx.strokeStyle = 'rgba(66,133,244,0.3)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(px - 55, py + 28, 110, 14, 3); ctx.fill(); ctx.stroke();
      
      this.screenPulse = 0.5 + 0.5 * Math.sin(T * 1.8);
      ctx.fillStyle = \`rgba(10,25,55,0.95)\`;
      ctx.strokeStyle = \`rgba(66,133,244,\${0.4 + 0.3 * this.screenPulse})\`;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(px - 28, py - 10, 56, 36, 3); ctx.fill(); ctx.stroke();
      ctx.font = '700 7px "JetBrains Mono",monospace'; ctx.textAlign = 'center';
      ctx.fillStyle = \`rgba(66,133,244,\${0.6 + 0.4 * this.screenPulse})\`;
      ctx.fillText('H₂O →', px, py + 5);
      
      ctx.fillStyle = 'rgba(40,80,160,0.85)';
      ctx.beginPath(); ctx.roundRect(px - 12, py - 25 + breathY, 24, 38, 6); ctx.fill();
      ctx.fillStyle = 'rgba(220,180,140,0.9)';
      ctx.beginPath(); ctx.arc(px, py - 33 + breathY, 12, 0, Math.PI * 2); ctx.fill();
      
      ctx.textAlign = 'center'; ctx.globalAlpha = 0.5;
      ctx.font = '700 7px "DM Sans",sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.fillText('RESEARCHER', px, py + 80);
      ctx.fillText('CLOUD LAB', cx, cy + 65); ctx.globalAlpha = 1;
    }
  }
};

/* ════════════════════════════════════════════
   PRESENTER DATA — 13 Ramadan Workshop Presenters
════════════════════════════════════════════ */
const PRESENTERS = [
  {num:1, name:'Anes Boukhanouf',        topic:'Google Labs',              date:'Feb 20, 2026', emoji:'🔬',
   accent:'#4285F4', glow:'rgba(66,133,244,.18)',
   tags:['🔬 Experiments','💡 Innovation','🚀 Future Tech'],
   quote:'"Anes kicked off the series with curiosity and wonder — Google Labs, where the impossible becomes a prototype."',
   slides:'https://docs.google.com/presentation/d/1LYvkcphQBaCJcxZtKzttpTul9Zh9yDhgXosUZo1y6Hs/edit?usp=drivesdk'},
  {num:2, name:'Ykb Bensalah',           topic:'Google Stitch',            date:'Feb 22, 2026', emoji:'🧵',
   accent:'#EA4335', glow:'rgba(234,67,53,.16)',
   tags:['🧵 Stitch','🎨 Design','⚡ AI-Powered'],
   quote:'"With precision and flair, Ykb unraveled Google Stitch thread by thread — weaving a new creative reality."',
   slides:'#'},
  {num:3, name:'Dhia Eddine Merzougui',  topic:'Google Flow',              date:'Feb 24, 2026', emoji:'🌊',
   accent:'#FBBC05', glow:'rgba(251,188,5,.16)',
   tags:['🌊 Flow','🔄 Automation','🤖 AI Pipelines'],
   quote:'"Dhia showed us that great work doesn\\'t grind — it flows. Intelligent pipelines for a smarter future."',
   slides:'#'},
  {num:4, name:'Haddadi Fares',           topic:'Google Opal',              date:'Feb 26, 2026', emoji:'💎',
   accent:'#34A853', glow:'rgba(52,168,83,.16)',
   tags:['💎 Opal','🎬 Video AI','✨ Creative'],
   quote:'"Fares unveiled Google\\'s hidden gem — Opal dazzles with AI-powered video creation that feels like magic."',
   slides:'https://docs.google.com/presentation/d/1KV3VF_WbUCXl8R5X3yqCOK9JOUomk4soLB-u-fe7UP4/edit?usp=drivesdk'},
  {num:5, name:'Chaker Zeghdar',          topic:'NotebookLM',              date:'Feb 28, 2026', emoji:'📓',
   accent:'#4285F4', glow:'rgba(66,133,244,.18)',
   tags:['📓 NotebookLM','🧠 Research AI','💬 Grounded'],
   quote:'"Chaker transformed how we research — NotebookLM isn\\'t a notebook, it\\'s your AI thinking partner."',
   slides:'https://www.canva.com/design/DAHCR0hkg-o/rCEJXiPg3IwmkavyyEO7mA/edit?utm_content=DAHCR0hkg-o&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton'},
  {num:6, name:'Lina Gadda',              topic:'Google AI Studio',         date:'Mar 2, 2026',  emoji:'🤖',
   accent:'#EA4335', glow:'rgba(234,67,53,.16)',
   tags:['🤖 AI Studio','⚡ Gemini','🛠️ Build & Test'],
   quote:'"Lina made AI accessible to everyone — Google AI Studio in her hands became a canvas for the future."',
   slides:'https://docs.google.com/presentation/d/1fTYCF-wPQcWfAQdu8tU6crbgO5BNKMFbyEWB3eJxQcw/edit?usp=sharing'},
  {num:7, name:'Malak Alaa Ghedir',       topic:'Google Hardware & Devices',date:'Mar 4, 2026',  emoji:'🖥️',
   accent:'#FBBC05', glow:'rgba(251,188,5,.16)',
   tags:['🖥️ Hardware','📱 Pixel','🔧 Ecosystem'],
   quote:'"Malak bridged the digital and physical — the elegant engineering behind Google\\'s devices revealed."',
   slides:'#'},
  {num:8, name:'Amani Dambri',            topic:'Google Workspaces',        date:'Mar 6, 2026',  emoji:'💼',
   accent:'#34A853', glow:'rgba(52,168,83,.16)',
   tags:['💼 Workspace','📊 Productivity','☁️ Collaboration'],
   quote:'"Amani showed us that collaboration is a philosophy — Google Workspace makes every team unstoppable."',
   slides:'#'},
  {num:9, name:'Sarra Meraouche',         topic:'TensorFlow',               date:'Mar 8, 2026',  emoji:'🧠',
   accent:'#4285F4', glow:'rgba(66,133,244,.18)',
   tags:['🧠 TensorFlow','📊 Deep Learning','🔬 ML Models'],
   quote:'"Sarra gave us a window into machine minds — TensorFlow layer by layer, demystified and beautiful."',
   slides:'https://docs.google.com/presentation/d/1ZhH_XagPYgJAIPBhzDtSpiOXkUCMNqpFDbJORb5cbvM/edit?usp=drivesdk'},
  {num:10,name:'Laoubi Meriem',           topic:'Antigravity',              date:'Mar 10, 2026', emoji:'🚀',
   accent:'#EA4335', glow:'rgba(234,67,53,.16)',
   tags:['🚀 Antigravity','✨ Creative Tools','🎨 Design'],
   quote:'"Meriem took us beyond gravity — Antigravity defied expectations and redefined creative tooling."',
   slides:'#'},
  {num:11,name:'Laaraf Mohamed Soheib',   topic:'Google Search Console',    date:'Mar 12, 2026', emoji:'🔍',
   accent:'#FBBC05', glow:'rgba(251,188,5,.16)',
   tags:['🔍 Search Console','📈 SEO','📊 Analytics'],
   quote:'"Soheib decoded the language of search — every crawl, click and keyword laid bare with clarity."',
   slides:'#'},
  {num:12,name:'Rasoul Anis',             topic:'Google Skills + Cloud',    date:'Mar 14, 2026', emoji:'☁️',
   accent:'#34A853', glow:'rgba(52,168,83,.16)',
   tags:['☁️ Cloud','🛠️ Skills','🌐 GCP Basics'],
   quote:'"Anis handed us the keys to the cloud — Google Skills and GCP fundamentals, an essential masterclass."',
   slides:'#'},
  {num:13,name:'Djaballah Abdelfatah',    topic:'Firebase',                 date:'Mar 16, 2026', emoji:'🔥',
   accent:'#FF6D00', glow:'rgba(255,109,0,.2)',
   tags:['🔥 Firebase','🔐 Auth','🗄️ Firestore','🚀 Hosting'],
   quote:'"Abdelfatah saved the best for last — Firebase in full flame, the perfect finale to an extraordinary Ramadan series."',
   slides:'https://www.canva.com/design/DAHB2i0f3zE/_1UCpkybzdyG856EkNg7ZQ/edit?utm_content=DAHB2i0f3zE&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton'},
];

/* ══════════════════════════════════════════════
   IMAGES — swap these base64 strings with real logos
══════════════════════════════════════════════ */
const G64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
['navGdgc','celGdgc','fwGdgc'].forEach(id=>{const e=document.getElementById(id);if(e)e.src='gdgc_logo.webp';});
['navGit','celGit','fwGit'].forEach(id=>{const e=document.getElementById(id);if(e)e.src='Google Search Consol.png';});

/* ══════ FULLSCREEN ══════ */
function toggleFS(){if(!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{});else document.exitFullscreen();}
document.addEventListener('fullscreenchange',()=>{document.getElementById('fsBtn').textContent=document.fullscreenElement?'✕ Exit':'⛶ Fullscreen';});

function burstAt(x, y, col = '#4285F4') {
  for(let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    const angle = (i / 18) * Math.PI * 2;
    const dist  = 40 + Math.random() * 60;
    const size  = 4 + Math.random() * 5;
    el.style.cssText = \`position:fixed;left:\${x}px;top:\${y}px;width:\${size}px;height:\${size}px;border-radius:50%;background:\${col};pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:transform .6s cubic-bezier(.22,1,.36,1),opacity .6s ease;\`;
    document.body.appendChild(el);
    requestAnimationFrame(()=>{
      el.style.transform = \`translate(calc(-50% + \${Math.cos(angle)*dist}px),calc(-50% + \${Math.sin(angle)*dist}px)) scale(0)\`;
      el.style.opacity = '0';
    });
    setTimeout(()=> el.remove(), 700);
  }
}
function addRipple(el) {
  if(!el || el.dataset.rippleBound==='1') return;
  el.dataset.rippleBound='1';
  el.classList.add('ripple-btn');
  el.addEventListener('click', function(e) {
    const r = document.createElement('span');
    r.className = 'ripple';
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    r.style.cssText = \`width:\${size}px;height:\${size}px;left:\${e.clientX-rect.left-size/2}px;top:\${e.clientY-rect.top-size/2}px;\`;
    this.appendChild(r);
    setTimeout(() => r.remove(), 600);
  });
}
function wireVisualEnhancements(){
  const qs='.tap-btn,.stats-cta,.trophy-cta,.spk-cta,.ps-main-btn,.ts-cta,.psc-btn-slides,.presenter-cta-btn';
  document.querySelectorAll(qs).forEach(addRipple);
  document.querySelectorAll('.tap-btn,.ps-main-btn,.stats-cta,.trophy-cta,.spk-cta,.ts-cta').forEach(btn=>{
    if(btn.dataset.burstBound==='1') return;
    btn.dataset.burstBound='1';
    btn.addEventListener('click', e => burstAt(e.clientX, e.clientY, '#4285F4'));
  });
}

/* ══════ CURSOR ══════ */
const curEl=document.getElementById('cursor'),ringEl=document.getElementById('cursorRing');
const trC=document.getElementById('trailCanvas'),trCtx=trC.getContext('2d');
function resizeTr(){trC.width=window.innerWidth;trC.height=window.innerHeight;}
resizeTr();window.addEventListener('resize',resizeTr);
let mx=0,my=0,celebActive=false;
const trPts=[];
let _trailHue=200;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  curEl.style.left=mx+'px';curEl.style.top=my+'px';
  setTimeout(()=>{ringEl.style.left=mx+'px';ringEl.style.top=my+'px';},80);
  // Trail: always active (subtle), rainbow during celebration
  _trailHue=(_trailHue+3)%360;
  const cols=celebActive
    ?[\`\${_trailHue},100%,65%\`]
    :['66,133,244','234,67,53','251,188,5','52,168,83'];
  const c=celebActive
    ?\`hsl(\${_trailHue},100%,65%)\`
    :\`rgba(\${cols[Math.floor(Math.random()*cols.length)]},.18)\`;
  trPts.push({x:mx,y:my,life:celebActive?1:.35,c:celebActive?_trailHue:null,raw:!celebActive?c:null});
});
(function animTr(){
  trCtx.clearRect(0,0,trC.width,trC.height);
  for(let i=trPts.length-1;i>=0;i--){
    const p=trPts[i];
    p.life-=celebActive?.032:.08;
    if(p.life<=0){trPts.splice(i,1);continue;}
    const sz=celebActive?5*p.life:2.5*p.life;
    trCtx.beginPath();trCtx.arc(p.x,p.y,sz,0,Math.PI*2);
    if(p.raw){trCtx.fillStyle=p.raw;}
    else{trCtx.fillStyle=\`hsla(\${p.c},100%,65%,\${p.life*.7})\`;}
    trCtx.fill();
  }
  requestAnimationFrame(animTr);
})();

/* ══════ BG PARTICLES ══════ */
const bgC=document.getElementById('bgCanvas'),bgCtx=bgC.getContext('2d');
let bgW,bgH,bgDots=[];
function initBg(){bgW=bgC.width=window.innerWidth;bgH=bgC.height=window.innerHeight;bgDots=Array.from({length:35},()=>({x:Math.random()*bgW,y:Math.random()*bgH,r:Math.random()*1.2+.3,vx:(Math.random()-.5)*.08,vy:(Math.random()-.5)*.08,c:['66,133,244','234,67,53','251,188,5','52,168,83'][Math.floor(Math.random()*4)]}));}
(function drawBg(){bgCtx.clearRect(0,0,bgW,bgH);bgDots.forEach(d=>{d.x+=d.vx;d.y+=d.vy;if(d.x<0)d.x=bgW;if(d.x>bgW)d.x=0;if(d.y<0)d.y=bgH;if(d.y>bgH)d.y=0;const a=.04+.04*Math.sin(Date.now()*.0006+d.x*.006);bgCtx.beginPath();bgCtx.arc(d.x,d.y,d.r,0,Math.PI*2);bgCtx.fillStyle=\`rgba(\${d.c},\${a})\`;bgCtx.fill();});requestAnimationFrame(drawBg);})();
initBg();window.addEventListener('resize',initBg);

/* ══════ ENTRY CANVAS — fireworks during the intro overlay ══════ */
let enC, enCtx, enW, enH, enParts=[], enRkts=[], enConfs=[], enRunning=false, enLoopId=null;
function initEnCanvas(){
  if(!enC){
    enC = document.getElementById('entryCanvas');
    if(!enC) {console.error('❌ entryCanvas not found!'); return false;}
    enCtx = enC.getContext('2d');
    if(!enCtx) {console.error('❌ Cannot get 2D context!'); return false;}
  }
  return true;
}
function resizeEn(){
  if(!initEnCanvas()) return;
  enW=enC.width=window.innerWidth;enH=enC.height=window.innerHeight;
}
// Don't call resizeEn yet - wait for DOM ready
window.addEventListener('resize',()=>{if(initEnCanvas())resizeEn();});
const ENFC=['rgba(66,133,244,1)','rgba(251,188,5,1)','rgba(52,168,83,1)','rgba(234,67,53,1)','rgba(91,156,246,1)','rgba(255,109,0,1)'];
const CC=['#4285F4','#EA4335','#FBBC05','#34A853','#5B9CF6','#F4B400','#7CB342']; const audioPad = pad; // alias
class EnP{constructor(x,y,c,vx,vy){this.x=x;this.y=y;this.c=c;this.vx=vx;this.vy=vy;this.life=1;this.dec=.013+Math.random()*.013;this.sz=2+Math.random()*2.2;this.g=.05+Math.random()*.03;this.tr=[];}u(){this.tr.push({x:this.x,y:this.y});if(this.tr.length>6)this.tr.shift();this.vx*=.97;this.vy=this.vy*.97+this.g;this.x+=this.vx;this.y+=this.vy;this.life-=this.dec;}d(){this.tr.forEach((p,i)=>{enCtx.beginPath();enCtx.arc(p.x,p.y,this.sz*(i/this.tr.length)*.6,0,Math.PI*2);enCtx.fillStyle=this.c.replace('1)',\`\${(i/this.tr.length)*this.life*.3})\`);enCtx.fill();});enCtx.beginPath();enCtx.arc(this.x,this.y,this.sz,0,Math.PI*2);enCtx.fillStyle=this.c.replace('1)',\`\${this.life*.9})\`);enCtx.fill();}}
class EnCF{constructor(ox,oy){this.x=ox!==undefined?ox:Math.random()*enW;this.y=oy!==undefined?oy:-16-Math.random()*60;this.w=6+Math.random()*7;this.h=3.5+Math.random()*4;this.c=CC[Math.floor(Math.random()*CC.length)];this.vx=(Math.random()-.5)*3;this.vy=2+Math.random()*3.5;this.rot=Math.random()*Math.PI*2;this.vr=(Math.random()-.5)*.16;}u(){this.x+=this.vx+Math.sin(Date.now()*.0016+this.x*.01)*.4;this.y+=this.vy;this.rot+=this.vr;if(this.y>enH+20&&enRunning)this.y=-16;}d(){enCtx.save();enCtx.translate(this.x,this.y);enCtx.rotate(this.rot);enCtx.fillStyle=this.c;enCtx.globalAlpha=.75;enCtx.fillRect(-this.w/2,-this.h/2,this.w,this.h);enCtx.restore();}}
function enExplode(x,y,big=false){
  const col=ENFC[Math.floor(Math.random()*ENFC.length)];
  const n=big?120:70,sp=big?5.5:3.8;
  for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2,s=sp*(.6+Math.random()*.9);enParts.push(new EnP(x,y,col,Math.cos(a)*s,Math.sin(a)*s));}
  const col2=ENFC[Math.floor(Math.random()*ENFC.length)];
  for(let i=0;i<24;i++){const a=Math.random()*Math.PI*2;const p=new EnP(x,y,col2,Math.cos(a)*(1.5+Math.random()*2.5),Math.sin(a)*(1.5+Math.random()*2.5));p.sz=1.2;p.dec=.022;enParts.push(p);}
  if(big){for(let i=0;i<70;i++)enConfs.push(new EnCF(x+(Math.random()-.5)*80,y));}
}
function enLaunchRocket(){enRkts.push({x:enW*.15+Math.random()*enW*.7,sy:enH+18,ty:enH*.08+Math.random()*enH*.32,st:Date.now(),dur:700+Math.random()*500});}
function enLoop(){
  enCtx.fillStyle='rgba(10,14,26,.13)';enCtx.fillRect(0,0,enW,enH);
  const now=Date.now();
  for(let i=enRkts.length-1;i>=0;i--){const r=enRkts[i],t=Math.min(1,(now-r.st)/r.dur),y=r.sy+(r.ty-r.sy)*t;const rc=ENFC[Math.floor(r.x)%ENFC.length];enCtx.beginPath();enCtx.arc(r.x,y,2,0,Math.PI*2);enCtx.fillStyle=rc.replace('1)','.8)');enCtx.fill();if(Math.random()>.6){const p=new EnP(r.x,y,rc,(Math.random()-.5)*.7,Math.random()*.5);p.sz=.9;p.dec=.09;enParts.push(p);}if(t>=1){enExplode(r.x,r.ty);enRkts.splice(i,1);}}
  for(let i=enParts.length-1;i>=0;i--){enParts[i].u();enParts[i].d();if(enParts[i].life<=0)enParts.splice(i,1);}
  for(let i=enConfs.length-1;i>=0;i--){enConfs[i].u();enConfs[i].d();if(!enRunning&&enConfs[i].y>enH+20)enConfs.splice(i,1);}
  if(enRunning||enParts.length>0||enConfs.length>0)enLoopId=requestAnimationFrame(enLoop);else{enCtx.clearRect(0,0,enW,enH);enLoopId=null;}
}
function startEntryFX(){
  if(!initEnCanvas()) {console.error('❌ startEntryFX: canvas init failed'); return;}
  enRunning=true;if(!enLoopId)enLoop();
  for(let i=0;i<80;i++)enConfs.push(new EnCF());
  let lc=0;
  function sr(){if(!enRunning)return;enLaunchRocket();lc++;setTimeout(sr,lc<6?370:490+Math.random()*430);}
  sr();
}
function stopEntryFX(){
  enRunning=false;
  if(enLoopId){cancelAnimationFrame(enLoopId);enLoopId=null;}
  enC.style.transition='opacity .9s ease';enC.style.opacity='0';
  setTimeout(()=>{enCtx.clearRect(0,0,enW,enH);enC.style.opacity='1';enC.style.transition='';},960);
}
function entryBurst(n){
  const x=enW/2,y=enH*.42;
  enExplode(x,y,n===0);
  if(n===0){
    enExplode(enW*.12,enH*.12);enExplode(enW*.88,enH*.12);
    enExplode(enW*.12,enH*.88);enExplode(enW*.88,enH*.88);
    for(let i=0;i<60;i++)enConfs.push(new EnCF(x+(Math.random()-.5)*80,y));
  }
}

/* ══════ CELEBRATION FIREWORKS ══════ */
const fxC=document.getElementById('fxCanvas'),fxCtx=fxC.getContext('2d');
let fxW,fxH,particles=[],rockets=[];
function initFx(){fxW=fxC.width=window.innerWidth;fxH=fxC.height=window.innerHeight;}
initFx();window.addEventListener('resize',initFx);
const FWC=['rgba(66,133,244,1)','rgba(251,188,5,1)','rgba(52,168,83,1)','rgba(234,67,53,1)','rgba(255,255,255,1)','rgba(91,156,246,1)'];
class Particle{constructor(x,y,c,v){this.x=x;this.y=y;this.vx=v.x;this.vy=v.y;this.c=c;this.life=1;this.dec=.012+Math.random()*.016;this.sz=2+Math.random()*2;this.g=.04+Math.random()*.03;this.tr=[];}upd(){this.tr.push({x:this.x,y:this.y});if(this.tr.length>6)this.tr.shift();this.vx*=.97;this.vy=this.vy*.97+this.g;this.x+=this.vx;this.y+=this.vy;this.life-=this.dec;}drw(ctx){this.tr.forEach((p,i)=>{ctx.beginPath();ctx.arc(p.x,p.y,this.sz*(i/this.tr.length)*.7,0,Math.PI*2);ctx.fillStyle=this.c.replace('1)',\`\${(i/this.tr.length)*this.life*.38})\`);ctx.fill();});ctx.beginPath();ctx.arc(this.x,this.y,this.sz,0,Math.PI*2);ctx.fillStyle=this.c.replace('1)',\`\${this.life})\`);ctx.fill();}}
function explode(x,y){const c=FWC[Math.floor(Math.random()*FWC.length)];for(let i=0;i<90+Math.floor(Math.random()*40);i++){const a=(i/90)*Math.PI*2,sp=2.5+Math.random()*4.5;particles.push(new Particle(x,y,c,{x:Math.cos(a)*sp,y:Math.sin(a)*sp}));}for(let i=0;i<18;i++){const a=Math.random()*Math.PI*2,p=new Particle(x,y,'rgba(255,255,255,1)',{x:Math.cos(a)*(1+Math.random()*2),y:Math.sin(a)*(1+Math.random()*2)});p.sz=1;p.dec=.024;particles.push(p);}}
function launchRocket(){rockets.push({x:fxW*.1+Math.random()*fxW*.8,sy:fxH+20,ty:fxH*.07+Math.random()*fxH*.35,st:Date.now(),dur:800+Math.random()*600});}
let fxRunning=false;
function runFW(){fxC.style.opacity='1';fxRunning=true;let lc=0;function sched(){if(!fxRunning)return;launchRocket();lc++;setTimeout(sched,lc<10?200:350+Math.random()*450);}sched();(function loop(){if(!fxRunning)return;fxCtx.fillStyle='rgba(10,14,26,.12)';fxCtx.fillRect(0,0,fxW,fxH);const now=Date.now();rockets=rockets.filter(r=>{const t=Math.min(1,(now-r.st)/r.dur),y=r.sy+(r.ty-r.sy)*t;fxCtx.beginPath();fxCtx.arc(r.x,y,2.5,0,Math.PI*2);fxCtx.fillStyle='rgba(180,210,255,.9)';fxCtx.fill();if(t>=1){explode(r.x,r.ty);return false;}return true;});particles=particles.filter(p=>p.life>0);particles.forEach(p=>{p.upd();p.drw(fxCtx);});requestAnimationFrame(loop);})();setTimeout(()=>{fxRunning=false;},28000);}

/* ══════ CONFETTI (workshop celebration) ══════ */
const confC=document.getElementById('confCanvas'),confCtx=confC.getContext('2d');
let confW,confH,confPieces=[];
function initConf(){confW=confC.width=window.innerWidth;confH=confC.height=window.innerHeight;}
initConf();window.addEventListener('resize',initConf);
class CP{constructor(ox,oy){this.x=ox!==undefined?ox:Math.random()*confW;this.y=oy!==undefined?oy:-20-Math.random()*80;this.w=7+Math.random()*8;this.h=4+Math.random()*5;this.c=CC[Math.floor(Math.random()*CC.length)];this.vx=(Math.random()-.5)*3.5;this.vy=2.5+Math.random()*4;this.rot=Math.random()*Math.PI*2;this.vr=(Math.random()-.5)*.18;}upd(){this.x+=this.vx+Math.sin(Date.now()*.0015+this.x*.009)*.5;this.y+=this.vy;this.rot+=this.vr;if(this.y>confH+20&&confRunning)this.y=-20;}drw(ctx){ctx.save();ctx.translate(this.x,this.y);ctx.rotate(this.rot);ctx.fillStyle=this.c;ctx.globalAlpha=.82;ctx.fillRect(-this.w/2,-this.h/2,this.w,this.h);ctx.restore();}}
let confRunning=false;
function runConf(){confC.style.opacity='1';confRunning=true;confPieces=Array.from({length:180},()=>new CP());(function loop(){if(!confRunning){confCtx.clearRect(0,0,confW,confH);return;}confCtx.clearRect(0,0,confW,confH);confPieces.forEach(p=>{p.upd();p.drw(confCtx);});requestAnimationFrame(loop);})();setTimeout(()=>{confRunning=false;},24000);}
document.addEventListener('click',e=>{if(!celebActive)return;for(let i=0;i<28;i++)confPieces.push(new CP(e.clientX+((Math.random()-.5)*40),e.clientY+((Math.random()-.5)*40)));});

/* ══════════════════════════════════════════
   AUDIO ENGINE — Full cinematic sound suite
══════════════════════════════════════════ */
let audioCtx;
function ga(){
  if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==='suspended')audioCtx.resume();
  return audioCtx;
}

/* ════════════════════════════════════════════
   MASTER SIGNAL CHAIN
   All audio → compressor → limiter → output
   Keeps everything glued and prevents clipping
════════════════════════════════════════════ */
let _master=null;
function getMaster(){
  if(_master)return _master;
  const ctx=ga();
  const comp=ctx.createDynamicsCompressor();
  comp.threshold.value=-20;comp.knee.value=14;
  comp.ratio.value=3.5;comp.attack.value=.004;comp.release.value=.28;
  const lim=ctx.createDynamicsCompressor();
  lim.threshold.value=-4;lim.knee.value=0;
  lim.ratio.value=18;lim.attack.value=.001;lim.release.value=.08;
  const out=ctx.createGain();out.gain.value=.72;
  comp.connect(lim);lim.connect(out);out.connect(ctx.destination);
  _master={inp:comp};return _master;
}

/* ════════════════════════════════════════════
   REVERBS — plate (transients) + hall (pads)
════════════════════════════════════════════ */
let _rvPlate=null,_rvHall=null;
function _buildRev(dur,decay,wet,predelay=0){
  const ctx=ga(),sr=ctx.sampleRate;
  const len=Math.floor(sr*(dur+predelay));
  const buf=ctx.createBuffer(2,len,sr);
  for(let ch=0;ch<2;ch++){
    const d=buf.getChannelData(ch);
    const pd=Math.floor(sr*predelay);
    for(let i=pd;i<len;i++){
      const t=(i-pd)/sr;
      // Schroeder-style: early reflections + diffuse tail
      const er=i<pd+sr*.04?1:0;
      d[i]=(Math.random()*2-1)*(Math.exp(-t*decay)+er*.4)*(.5+.5*(ch===0?1:-1)*.15);
    }
  }
  const conv=ctx.createConvolver();conv.buffer=buf;
  const dryG=ctx.createGain(),wetG=ctx.createGain(),inp=ctx.createGain();
  dryG.gain.value=1-wet;wetG.gain.value=wet;
  inp.connect(dryG);inp.connect(conv);
  conv.connect(wetG);
  dryG.connect(getMaster().inp);wetG.connect(getMaster().inp);
  return{inp};
}
function getPlate(){if(!_rvPlate)_rvPlate=_buildRev(1.2,3.2,.22,.01);return _rvPlate;}
function getHall(){if(!_rvHall)_rvHall=_buildRev(4.2,2.4,.48,.025);return _rvHall;}

/* ════════════════════════════════════════════
   BUILDING BLOCKS
════════════════════════════════════════════ */

// Oscillator with musical envelope (attack/decay/sustain/release)
function osc(type,freq,dur,vol,when=0,opts={}){
  const ctx=ga(),t=ctx.currentTime+when;
  const o=ctx.createOscillator(),g=ctx.createGain();
  const pan=ctx.createStereoPanner?ctx.createStereoPanner():ctx.createGain();
  if(pan.pan)pan.pan.value=Math.max(-1,Math.min(1,opts.pan||0));
  o.connect(g);g.connect(pan);
  pan.connect(opts.hall?getHall().inp:getPlate().inp);
  o.type=type;
  o.frequency.setValueAtTime(freq,t);
  if(opts.bend)o.frequency.exponentialRampToValueAtTime(opts.bend,t+dur*.75);
  // ADSR
  const atk=opts.atk||.008,dec=opts.dec||.06,sus=opts.sus||.7,rel=opts.rel||.18;
  const pk=vol,susVol=vol*sus;
  g.gain.setValueAtTime(0,t);
  g.gain.linearRampToValueAtTime(pk,t+atk);
  g.gain.linearRampToValueAtTime(susVol,t+atk+dec);
  g.gain.setValueAtTime(susVol,t+dur-rel);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.start(t);o.stop(t+dur+.05);
}

// Stereo noise burst with EQ shaping
function noise(dur,vol,when=0,opts={}){
  const ctx=ga(),sr=ctx.sampleRate,len=Math.max(1,Math.floor(sr*dur));
  const buf=ctx.createBuffer(2,len,sr);
  for(let ch=0;ch<2;ch++){
    const d=buf.getChannelData(ch),flip=ch===1?.97:1;
    for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*flip;
  }
  const src=ctx.createBufferSource(),g=ctx.createGain();
  const lp=ctx.createBiquadFilter(),hp=ctx.createBiquadFilter(),pk=ctx.createBiquadFilter();
  lp.type='lowpass';lp.frequency.value=opts.lp||12000;lp.Q.value=.6;
  hp.type='highpass';hp.frequency.value=opts.hp||60;hp.Q.value=.5;
  pk.type='peaking';pk.frequency.value=opts.peak||3000;pk.gain.value=opts.peakGain||0;
  src.buffer=buf;src.connect(hp);hp.connect(pk);pk.connect(lp);lp.connect(g);
  g.connect(getMaster().inp);
  const t=ctx.currentTime+when,atk=opts.atk||.004;
  g.gain.setValueAtTime(0,t);
  g.gain.linearRampToValueAtTime(vol,t+atk);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  src.start(t);src.stop(t+dur+.05);
}

/* ── Kick — 808-style, punchy sub with click ── */
function kick(when=0,vol=.72){
  const ctx=ga(),t=ctx.currentTime+when;
  const o=ctx.createOscillator(),g=ctx.createGain(),ws=ctx.createWaveShaper();
  const curve=new Float32Array(128);
  for(let i=0;i<128;i++){const x=i*2/128-1;curve[i]=Math.sign(x)*Math.pow(Math.abs(x),.75);}
  ws.curve=curve;
  o.type='sine';
  o.frequency.setValueAtTime(200,t);
  o.frequency.exponentialRampToValueAtTime(36,t+.18);
  o.frequency.exponentialRampToValueAtTime(28,t+.28);
  g.gain.setValueAtTime(vol,t);
  g.gain.exponentialRampToValueAtTime(.0001,t+.32);
  o.connect(ws);ws.connect(g);g.connect(getMaster().inp);
  o.start(t);o.stop(t+.35);
  // High-end click
  noise(.016,.32,when,{hp:1200,lp:5000,atk:.001});
}

/* ── Snare — noise body + crack + resonance ── */
function snare(when=0,vol=.5){
  // Main body noise
  noise(.11,vol,when,{hp:700,lp:8000,peak:2400,peakGain:5,atk:.002});
  // Crack transient
  noise(.04,vol*.55,when,{hp:3000,lp:14000,atk:.001});
  // Tone body
  osc('triangle',190,.09,vol*.45,when,{atk:.001,dec:.02,sus:.1});
  osc('sine',240,.06,vol*.2,when,{atk:.001,dec:.015,sus:.05});
}

/* ── Hi-hat family ── */
function hihat(when=0,vol=.16,open=false){
  noise(open?.24:.032,vol,when,{hp:7000,lp:18000,atk:.001});
  if(open)noise(.12,vol*.28,when,{hp:5000,lp:10000,atk:.008});
}
function ride(when=0,vol=.13){
  noise(.48,vol,when,{hp:5000,lp:11000,peak:7000,peakGain:4,atk:.002});
  osc('sine',3600,.5,vol*.08,when,{atk:.002,hall:true});
}
function clap(when=0,vol=.42){
  [0,.007,.014].forEach((d,i)=>noise(.055,vol*(1-i*.12),when+d,{hp:900,lp:7000,atk:.001}));
  noise(.18,vol*.28,when+.012,{hp:400,lp:3500,atk:.01});
}

/* ── Bass — layered sine + saw for warmth ── */
function bass(freq,dur,vol,when=0){
  osc('sine',freq,dur,vol*.65,when,{atk:.01,dec:.08,sus:.8,rel:.2});
  osc('sawtooth',freq,dur*.8,vol*.22,when,{atk:.012,dec:.06,sus:.6,rel:.18});
  // Slight pitch wobble for analog feel
  osc('sine',freq*.5,dur,vol*.18,when,{atk:.008,dec:.04,sus:.7,rel:.2});
}

/* ── Pad — wide stereo slow-attack chord ── */
function pad(freqs,dur,vol,when=0,opts={}){
  const root=opts.hall!==false;
  freqs.forEach((f,i)=>{
    const p=i%3===0?.42:i%3===1?-.42:0;
    // Slightly detuned for width
    osc('sine',f*(1+.002*((i%2)-.5)),dur,vol,when,{atk:.18,dec:.3,sus:.85,rel:.5,pan:p,hall:root});
    osc('triangle',f*(1-.003*((i%2)-.5)),dur*.85,vol*.35,when+.04,{atk:.22,dec:.25,sus:.75,rel:.45,pan:-p,hall:root});
  });
}

/* ── Chord stab — tight and punchy ── */
function chord(freqs,type,dur,vol,when=0,opts={}){
  freqs.forEach((f,i)=>{
    const p=i%2===0?.3:-.3;
    osc(type,f,dur,vol,when,{atk:.006,dec:.08,sus:.6,rel:.25,pan:p,...opts});
  });
}

/* ── Bell/chime — 3 partials, hall reverb ── */
function chime(freq,when=0,vol=.2,pan=0){
  // Fundamental
  osc('sine',freq,2.4,vol,when,{atk:.003,dec:.12,sus:.6,rel:.8,pan,hall:true});
  // 2nd partial (minor 7th above = *2.67)
  osc('sine',freq*2.67,.9,vol*.22,when+.006,{atk:.002,dec:.06,sus:.4,rel:.4,pan:-pan,hall:true});
  // 4th partial shimmer
  osc('sine',freq*4.1,.5,vol*.08,when+.012,{atk:.001,dec:.04,sus:.2,rel:.3,pan:pan*.5,hall:true});
}

/* ── Crackle spark ── */
function crackle(when=0,vol=.22){
  noise(.08,vol,when,{hp:2500,lp:9000,peak:4000,peakGain:6,atk:.001});
}

/* ── Sweep / riser — pitch climbs over time ── */
function riser(fromF,toF,dur,vol,when=0){
  osc('sawtooth',fromF,dur,vol*.45,when,{bend:toF,atk:.05,dec:.4,sus:.7,rel:.3,hall:true});
  osc('sine',fromF*.5,dur,vol*.35,when,{bend:toF*.5,atk:.08,dec:.3,sus:.75,rel:.35,hall:true});
  noise(dur,vol*.12,when,{hp:100,lp:1200,atk:dur*.5});
}

/* ── Downlift — pitch falls dramatically ── */
function downlift(when=0,vol=.12){
  osc('sawtooth',600,2.2,vol*.42,when,{bend:38,atk:.04,dec:.5,sus:.5,rel:.6,hall:true});
  osc('sine',400,2.4,vol*.35,when,{bend:28,atk:.06,dec:.4,sus:.55,rel:.65,hall:true});
  noise(1.8,vol*.04,when,{hp:90,lp:650,atk:1.7});
}

/* ── Crowd cheer — pink noise shimmer ── */
function cheer(when=0,vol=.44){
  const ctx=ga(),dur=4,t=ctx.currentTime+when;
  const buf=ctx.createBuffer(2,Math.floor(ctx.sampleRate*dur),ctx.sampleRate);
  for(let ch=0;ch<2;ch++){
    const d=buf.getChannelData(ch);let b=0;
    for(let i=0;i<d.length;i++){
      const w=Math.random()*2-1;b=b*.96+w*.04; // pink IIR
      const env=Math.min(i/(ctx.sampleRate*.18),1)*Math.exp(-i/(ctx.sampleRate*2.2));
      d[i]=(b*10+w*.4)*env*(ch===0?1:.92);
    }
  }
  const src=ctx.createBufferSource(),g=ctx.createGain();
  const bp1=ctx.createBiquadFilter(),bp2=ctx.createBiquadFilter(),eq=ctx.createBiquadFilter();
  bp1.type='highpass';bp1.frequency.value=300;bp1.Q.value=.5;
  bp2.type='lowpass';bp2.frequency.value=8000;
  eq.type='peaking';eq.frequency.value=2200;eq.gain.value=5;eq.Q.value=.8;
  src.buffer=buf;src.connect(bp1);bp1.connect(bp2);bp2.connect(eq);eq.connect(g);
  g.connect(getMaster().inp);g.gain.setValueAtTime(vol,t);src.start(t);
}

/* ── Tick for urgent last 10 seconds ── */
function tickSound(){
  // Soft wood-block feel — NOT piercing
  osc('sine',600,.04,.1,0,{atk:.001,dec:.025,sus:.1});
  noise(.03,.06,0,{hp:500,lp:2000,atk:.001});
}

/* ════════════════════════════════════════════
   SCENE SOUNDS — all in G major / E minor
   G=392, A=440, B=494, C=523, D=587, E=659, F#=740, G5=784
════════════════════════════════════════════ */

/* ── COUNTDOWN 3 — Cinematic buildup, G major ── */
function sound3(){
  // Long atmospheric pad chord: G major (G-B-D-G)
  pad([196,247,294,392],2.4,.065,.0);
  // Bass enters 80ms later — clean separation
  setTimeout(()=>bass(98,.8,.22),80);
  // Kit: steady 2-beat pattern, not overwhelming
  kick(.0,.65);hihat(.0,.14);
  hihat(.25,.15);
  kick(.5,.55);hihat(.5,.14);
  snare(.75,.42);hihat(1.0,.14);
  // Riser starts 200ms in — clear of kick
  setTimeout(()=>riser(110,330,1.6,.18),200);
  // Chime cascade: G-B-D-G-B pentatonic, starts at 0.6s — well after drums settle
  [392,494,587,784,988].forEach((f,i)=>{
    chime(f,.6+i*.13,.17,i%2===0?.4:-.4);
  });
  // Crackle at end only
  crackle(1.55,.18);
}

/* ── COUNTDOWN 2 — Rising tension, E minor ── */
function sound2(){
  // E minor pad (E-G-B-E) — darker than sound3
  pad([165,196,247,330],2.2,.068,.0);
  // Bass: stronger, more urgent — enters with kick
  bass(82,.5,.28,.0);
  // Driving 16th-note feel — doubles in intensity vs sound3
  kick(.0,.7);hihat(.0,.18);hihat(.125,.13);
  snare(.25,.5);hihat(.375,.14);
  kick(.5,.65);hihat(.5,.17);hihat(.625,.13);
  snare(.75,.48);hihat(.875,.13);kick(.875,.5);
  ride(.25,.12);ride(.75,.12);
  // Arpeggio: E minor scale — starts 300ms in, clear of first beat
  [330,392,440,494,587,659].forEach((f,i)=>{
    osc('triangle',f,.18,.13,.3+i*.07,{atk:.004,dec:.04,sus:.5,pan:i%2===0?.3:-.3});
  });
  // Two accent chimes on back beats — musically placed on 3 and 4
  chime(659,.52,.19,-.35);
  chime(784,.78,.17,.35);
  // Downlift starting to feel at end
  setTimeout(()=>downlift(.0,.12),900);
}

/* ── COUNTDOWN 1 — Anthem climax, G major ── */
function sound1(){
  // Bold G major chord (G-B-D-G-D) — widest voicing yet
  pad([196,247,294,392,587],2.0,.08,.0);
  // Three bass hits — rhythmic, not continuous (clean)
  bass(98,.32,.32,.0);
  bass(98,.28,.28,.38);
  bass(110,.3,.26,.78);
  // Drum roll: noise only, no kicks — kicks come separate
  const rollT=[.0,.055,.11,.165,.22,.275,.33,.385,.44,.495,.55,.605,.66,.715,.77,.825];
  rollT.forEach((t,i)=>{
    const v=.12+i*.016;
    noise(.042,v,t,{hp:800,lp:5500,peak:2200,peakGain:4,atk:.001});
  });
  // Kicks on beats only — don't clash with roll
  kick(.0,.72);kick(.5,.68);
  // Powerful snare on 3
  snare(.5,.62);
  // Open hihats for energy
  hihat(.25,.2,true);hihat(.75,.2,true);
  // Fanfare melody starts at 0.1s — clear of first kick:
  // G-B-D-G-F#-G melody (triumph shape)
  [392,494,587,784,740,784].forEach((f,i)=>{
    chime(f,.1+i*.12,.22,i%2===0?.38:-.38);
  });
  // Power chords staggered — 200ms apart for clarity
  chord([196,247,330,392],'sawtooth',.8,.1,.0);
  chord([247,294,392,494],'sawtooth',.75,.09,.22);
  chord([294,370,494,587],'sawtooth',.7,.08,.44);
  // Crackle and sub hit
  crackle(.42,.22);crackle(.84,.2);
  osc('sine',41,.6,.28,.0,{atk:.008,dec:.12,sus:.6,hall:true});
}

/* ── FANFARE — full orchestral moment ── */
function fanfare(){
  // Triumphant G major melody: G-B-D-G-E-D-B-G-B (natural, beautiful)
  const mel=[392,494,587,784,659,587,494,392,494];
  mel.forEach((f,i)=>chime(f,.04+i*.11,.25,i%2===0?.34:-.34));
  // Foundation bass and pad
  bass(98,2.2,.3,.06);
  pad([196,247,294,392,494,784],3.2,.09,.08);
  // Snare roll build → big hit
  [.0,.05,.1,.15,.2,.25,.3].forEach((t,i)=>noise(.065,.18+i*.04,t,{hp:900,lp:7000,peak:2400,peakGain:5,atk:.001}));
  kick(.34,.9);clap(.34,.52);snare(.34,.7);
  // Second hit 1.2s later — call and response
  setTimeout(()=>{
    chord([196,247,294,392,494],'sine',2.8,.13);
    bass(98,2,.28);
    crackle(0,.2);crackle(.14,.18);
    cheer(0,.4);
  },1200);
}

/* ── DRUM ROLL for 10s timer urgency ── */
function drumRoll(rem){
  const iv=.06;const total=Math.ceil(rem/iv);
  for(let i=0;i<total;i++){
    const progress=i/total;
    const v=.1+progress*.24;
    const t=ga().currentTime+i*iv;
    const buf=ga().createBuffer(1,Math.floor(ga().sampleRate*.04),ga().sampleRate);
    const d=buf.getChannelData(0);
    const dec=ga().sampleRate*(.02-progress*.01);
    for(let j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*Math.exp(-j/dec);
    const src=ga().createBufferSource(),g=ga().createGain(),f=ga().createBiquadFilter();
    f.type='bandpass';
    f.frequency.value=1800+progress*1400; // 1800→3200 Hz — less piercing at start
    f.Q.value=.6;
    src.buffer=buf;src.connect(f);f.connect(g);g.connect(getMaster().inp);
    g.gain.setValueAtTime(v,t);src.start(t);
  }
}

/* ── CELEBRATION LAUNCH ── */
function celebSound(){
  // Huge opening hit — bass first, then everything
  bass(49,3.2,.34,.0);
  bass(65,2.8,.28,.04);
  // Pad: full G major 7 voicing
  pad([98,131,165,196,247,294,392,523],4,.1,.06);
  // Three chord layers — staggered 150ms for clarity (not 50ms)
  chord([196,247,294,392],'triangle',1.8,.13,.0);
  chord([247,294,392,494],'triangle',1.6,.11,.15);
  chord([294,370,494,587],'triangle',1.4,.1,.3);
  // Percussion — proper rhythmic hits
  kick(.0,.88);clap(.0,.55);snare(.0,.65);
  hihat(.0,.22);hihat(.12,.2);hihat(.24,.18);
  kick(.48,.75);snare(.48,.6);
  // Crackle burst — 3 hits separated
  crackle(.0,.26);crackle(.36,.22);crackle(.72,.2);
  cheer(.3,.5);
  // Chime cascade: G major scale ascending — beautiful, not random
  [392,494,587,784,659,784,988,1047].forEach((f,i)=>
    chime(f,1.8+i*.18,.24,i%2===0?.38:-.38)
  );
  // Fanfare 2.8s in
  setTimeout(fanfare,2800);
  // Sustained hall wave at 8s — final breath
  setTimeout(()=>{
    pad([98,131,165,196,247,294,392],5,.09);
    cheer(0,.35);
    crackle(0,.16);crackle(.25,.14);
  },8000);
}

/* ── CINEMA WHOOSH — curtains sweeping closed ── */
function cinemaWhoosh(){
  // Downward sweep is correct for closing — we sweep DOWN
  downlift(0,.14);
  // Dark minor pad — mood shift from celebration
  pad([165,196,247,330],3.5,.05,.5);
  // High bell shimmer as curtains close
  [784,988,1175,1397].forEach((f,i)=>chime(f,.6+i*.35,.1,i%2===0?.45:-.45));
  // Final resolution chord at end
  setTimeout(()=>{
    chord([165,196,247,294],'sine',2.5,.08);
    bass(82,1.2,.2);
    crackle(0,.14);clap(.06,.22);
    cheer(0,.12);
  },3100);
}

/* ── AMBIENT — Farewell scene, G Dorian ── */
// G Dorian: G A Bb C D E F G (bluesy but resolved)
let ambientOn=false;
function ambient(){
  // Chord progression: Gm7 → C7 → F major → Dm — jazz-tinged cinematic
  const prog=[
    [98,117,147,196,247],   // Gm7: G-Bb-D-G-D
    [131,165,196,261,330],  // C7:  C-E-G-C-E
    [87,131,174,196,261],   // F:   F-C-F-Ab-C (Fm for sadness)
    [110,131,165,220,294],  // Dm7: D-F-A-D-F
  ];
  const mels=[392,440,466,523,587,659,698,784,880]; // G dorian scale
  let idx=0,t=ga().currentTime+1.2;
  const go=()=>{
    if(!ambientOn)return;
    const ch=prog[idx%prog.length];
    // Pad chord — very soft, wide stereo
    ch.forEach((f,i)=>{
      const pan=(i%2===0?.48:-.48);
      osc('sine',f*(1+.001*(i%2-.5)),5,.016,t-ga().currentTime,{atk:.4,dec:.5,sus:.85,rel:.8,pan,hall:true});
      osc('triangle',f*(1-.0015*(i%2-.5)),4,.008,t-ga().currentTime+.15,{atk:.45,dec:.4,sus:.8,rel:.9,pan:-pan,hall:true});
    });
    // Melody note — every other chord
    if(idx%2===0){
      const mel=mels[Math.floor(Math.random()*mels.length)];
      chime(mel,t-ga().currentTime+1.8+Math.random()*.5,.1,(Math.random()-.5)*.65);
    }
    idx++;
    t+=5+Math.random()*1.5;
    setTimeout(go,4600+Math.random()*1200);
  };
  go();
}

/* ── Speech synthesis ── */
function speak(n,cb){
  if(!window.speechSynthesis){cb&&cb();return;}
  const words={3:'Three',2:'Two',1:'One',0:'Launch!'};
  const u=new SpeechSynthesisUtterance(words[n]);
  u.rate=.84;u.pitch=1.15;u.volume=.9;
  const vx=speechSynthesis.getVoices();
  const v=vx.find(v=>v.lang.startsWith('en-')&&v.name.toLowerCase().includes('google'))
           ||vx.find(v=>v.lang.startsWith('en')&&!v.name.toLowerCase().includes('espeak'))
           ||vx[0];
  if(v)u.voice=v;u.onend=()=>cb&&cb();
  speechSynthesis.speak(u);
}
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{};

/* ══════════════════════════════════════════
   ENTRY ANIMATION SEQUENCE
   Runs once on page load, then dissolves
   into the Firebase Workshop waiting scene.
══════════════════════════════════════════ */
function runEntryAnimation(){
  console.log('🎬 runEntryAnimation started');
  try{
    console.log('📢 Calling ga()...');
    ga();
    console.log('✓ ga() succeeded');
  }catch(e){
    console.error('❌ ga() failed:', e);
  }
  
  try{
    console.log('📢 Calling startEntryFX()...');
    startEntryFX();
    console.log('✓ startEntryFX() succeeded');
  }catch(e){
    console.error('❌ startEntryFX() failed:', e);
  }

  // Staggered entrance
  try{
    setTimeout(()=>{
      const el1 = document.getElementById('en-logo-wrap');
      const el2 = document.getElementById('en-name');
      const el3 = document.getElementById('en-sub');
      if(el1) el1.classList.add('v');
      if(el2) el2.classList.add('v');
      if(el3) el3.classList.add('v');
    },380);
    setTimeout(()=>{
      const el = document.getElementById('enGbar');
      if(el) el.classList.add('v');
    },600);
    setTimeout(()=>{
      const el1 = document.getElementById('en-status-wrap');
      const el2 = document.getElementById('en-tag');
      if(el1) el1.classList.add('v');
      if(el2) el2.classList.add('v');
    },900);
  }catch(e){
    console.error('❌ Staggered entrance failed:', e);
  }

  // Cycling status messages
  try{
    const msgs=[
      'Initializing session…',
      'Loading Firebase modules…',
      'Connecting to GDGC Batna…',
      'Preparing workshop content…',
      'Warming up the fireworks…',
      'Almost ready…',
      'Final touches…',
    ];
    let mIdx=0;
    const msgEl=document.getElementById('en-status-msg');
    const msgIv=setInterval(()=>{
      if(!msgEl) {clearInterval(msgIv); return;}
      msgEl.classList.add('fade');
      setTimeout(()=>{
        mIdx=(mIdx+1)%msgs.length;
        msgEl.textContent=msgs[mIdx];
        msgEl.classList.remove('fade');
      },300);
    },900);

    // Progress bar
    let pct=0;
    const bar=document.getElementById('en-prog-bar'),pctEl=document.getElementById('en-pct');
    const iv=setInterval(()=>{
      pct+=Math.random()*3.2+1;
      if(pct>=100){
        pct=100;clearInterval(iv);clearInterval(msgIv);
        if(msgEl){
          msgEl.classList.add('fade');
          setTimeout(()=>{msgEl.textContent='Ready — launching! 🔥';msgEl.classList.remove('fade');
          // Perfect fifth completion signal — G-D
          try{setTimeout(()=>{chime(392,.0,.16,-.35);chime(587,.18,.14,.35);noise(.04,.08,.32,{hp:1200,lp:4000,atk:.002});},100);}catch(e){console.warn('Audio chime error:', e);}
          },300);
        }
        setTimeout(runEntrySplash,600);
      }
      if(bar) bar.style.width=pct+'%';
      if(pctEl) pctEl.textContent=Math.floor(pct)+'%';
    },60);
  }catch(e){
    console.error('❌ Message cycling failed:', e);
    setTimeout(runEntrySplash,1200);
  }
}

function runEntrySplash(){
  const card=document.getElementById('en-card');
  card.style.transition='opacity .6s';card.style.opacity='0';
  setTimeout(()=>{
    card.style.display='none';
    const sp=document.getElementById('en-splash');
    sp.style.display='flex';
  },600);

  const NUM_STYLES={
    3:{grad:'linear-gradient(135deg,#4285F4 0%,#fff 50%,#5B9CF6 100%)',glow:'rgba(66,133,244,.6)',flash:'rgba(66,133,244,0.07)'},
    2:{grad:'linear-gradient(135deg,#FBBC05 0%,#fff 50%,#FF8F00 100%)',glow:'rgba(251,188,5,.6)',flash:'rgba(251,188,5,0.08)'},
    1:{grad:'linear-gradient(135deg,#EA4335 0%,#fff 50%,#FBBC05 100%)',glow:'rgba(234,67,53,.6)',flash:'rgba(234,67,53,0.08)'},
    0:{grad:'linear-gradient(135deg,#34A853 0%,#fff 40%,#4285F4 80%,#FBBC05 100%)',glow:'rgba(52,168,83,.6)',flash:'rgba(52,168,83,0.09)'},
  };

  let count=3;
  const numEl=document.getElementById('en-spl-num');
  const flashEl=document.getElementById('en-flash');

  function applyNumStyle(n){
    const st=NUM_STYLES[n]||NUM_STYLES[3];
    numEl.style.background=st.grad;
    numEl.style.webkitBackgroundClip='text';
    numEl.style.backgroundClip='text';
    numEl.style.webkitTextFillColor='transparent';
    numEl.style.filter='drop-shadow(0 0 48px '+st.glow+')';
    flashEl.style.background=st.flash;
    flashEl.style.opacity='1';
    setTimeout(()=>flashEl.style.opacity='0',200);
  }

  function tick(){
    applyNumStyle(count);
    numEl.style.animation='none';numEl.offsetWidth;
    numEl.style.animation='enCountB .5s cubic-bezier(.34,1.56,.64,1)';
    numEl.textContent=count;
    entryBurst(count);
    if(count===3)sound3();
    else if(count===2)sound2();
    else if(count===1)sound1();
    speak(count,()=>{});
    count--;
    if(count>=1){setTimeout(tick,1050);}
    else{
      setTimeout(()=>{
        applyNumStyle(0);
        flashEl.style.opacity='1';
        setTimeout(()=>flashEl.style.opacity='0',350);
        entryBurst(0);
        speak(0,()=>{});
        numEl.style.opacity='0';numEl.style.transform='scale(.5)';
        document.getElementById('en-spl-fire').style.display='block';
        setTimeout(openEntryCurtains,900);
      },1050);
    }
  }
  setTimeout(tick,500);
}

function openEntryCurtains(){
  const sp=document.getElementById('en-splash');
  sp.style.transition='opacity .7s';sp.style.opacity='0';
  setTimeout(()=>{sp.style.display='none';},700);

  stopEntryFX();

  // Open the entry curtains → reveal the workshop
  const L=document.getElementById('en-curt-l'),R=document.getElementById('en-curt-r');
  setTimeout(()=>{
    L.classList.add('opening');R.classList.add('opening');
  },300);

  // After curtains finish opening, fade out the overlay and show Code scene
  setTimeout(()=>{
    const ov=document.getElementById('entryOverlay');
    ov.style.transition='opacity .6s ease';ov.style.opacity='0';
    ov.classList.add('done');
    setTimeout(()=>{ov.style.display='none';},650);
    // NEW FLOW: Code scene → Speaker scene → Workshop
    showCodeScene(()=>{
      showSpeakerScene(()=>{
        showWait();
      });
    });
  },1600);
}

/* ══════════════════════════════════════════
   FIREBASE WORKSHOP SCENE
   Everything below is the original workshop
   flow, now revealed after the entry anim.
══════════════════════════════════════════ */
function showWait(){
  const ws=document.getElementById('waitScene');
  ws.style.opacity='1';
  setTimeout(()=>ws.classList.add('revealed'),50);
  document.getElementById('gdgcNav').classList.add('visible');
  document.getElementById('moonDeco').style.opacity='1';
  document.getElementById('socialWall').style.opacity='1';
  ['el1','el2','el3','el4','el5','el6','el7','el8'].forEach((id,i)=>{
    setTimeout(()=>{const el=document.getElementById(id);if(el)el.classList.add('v');},100+i*90);
  });
  // Show skip button after a short delay
  setTimeout(()=>{
    const btn=document.getElementById('skipBtn');
    btn.style.display='flex';
    setTimeout(()=>btn.style.opacity='1',50);
  },1800);
  // Show keyboard hint briefly
  setTimeout(()=>{
    const kh=document.getElementById('kbHint');
    kh.classList.add('show');
    setTimeout(()=>kh.classList.remove('show'),3500);
  },2200);
  // Live fake audience counter
  setTimeout(()=>{
    const lc=document.getElementById('liveCount');
    if(lc) lc.style.opacity='1';
    if(!window.__liveCountTimer){
      let count=247;
      window.__liveCountTimer=setInterval(()=>{
        count += Math.floor(Math.random()*3)-1;
        count = Math.max(240, Math.min(265, count));
        const n=document.getElementById('liveNum');
        if(n) n.textContent=String(count);
      },3800);
    }
  },2500);
  // Shortcut button panel + fullscreen key
  setTimeout(()=>{
    const btn=document.getElementById('shortcutBtn');
    const panel=document.getElementById('shortcutPanel');
    if(btn&&panel){
      btn.style.display='flex';
      if(btn.dataset.bound!=='1'){
        btn.dataset.bound='1';
        btn.addEventListener('mouseenter', ()=>{
          panel.style.opacity='1';panel.style.transform='translateY(-44px)';panel.style.pointerEvents='all';
        });
        btn.addEventListener('mouseleave', ()=>{
          panel.style.opacity='0';panel.style.transform='translateY(8px)';panel.style.pointerEvents='none';
        });
      }
    }
    if(!window.__fKeyBound){
      window.__fKeyBound=true;
      document.addEventListener('keydown', e => {
        if(e.key==='f'||e.key==='F') toggleFS();
      });
    }
  },3000);
  wireVisualEnhancements();
  triggerTimer();triggerSocial();
}

/* ══════ TIMER ══════ */
const hEl=document.getElementById('h'),mEl=document.getElementById('m'),sEl=document.getElementById('s');
let timerInt,drumDone=false;
const FIXED_TIMER_SECONDS = 15;
function padZero(n){return String(n).padStart(2,'0');}
function triggerTimer(){
  window._cautPlayed=false;window._warnPlayed=false;
  const endAt = Date.now() + (FIXED_TIMER_SECONDS * 1000);
  startTimer(endAt);
}
let timerTotalMs=0;
function startTimer(ms){
  clearInterval(timerInt);drumDone=false;
  timerTotalMs=ms-Date.now();
  timerInt=setInterval(()=>{
    const diff=ms-Date.now();
    if(diff<=0){clearInterval(timerInt);[hEl,mEl,sEl].forEach(e=>e.textContent='00');triggerSessionEnd();return;}
    const tot=Math.floor(diff/1000),hh=Math.floor(tot/3600),mm=Math.floor((tot%3600)/60),ss=tot%60;
    const urg=tot<=10,warn=tot<=30&&tot>10,caut=tot<=60&&tot>30;
    ['hBox','mBox','sBox'].forEach(id=>{
      const b=document.getElementById(id);
      b.classList.toggle('urgent',urg);b.classList.toggle('warning',warn);b.classList.toggle('caution',caut);
    });
    [hEl,mEl,sEl].forEach(e=>{
      e.classList.toggle('urgent-num',urg);e.classList.toggle('warning-num',warn);e.classList.toggle('caution-num',caut);
    });
    // Progress bar shrink
    const bar=document.getElementById('timerBar');
    if(bar){
      const pct=Math.max(0,diff/(timerTotalMs||1));
      bar.style.transform=\`scaleX(\${pct})\`;
      bar.classList.toggle('urgent-bar',urg);
      bar.classList.toggle('warn-bar',warn);
      bar.classList.toggle('caut-bar',caut);
    }
    // Play caution/warning sound cues once
    if(caut&&!window._cautPlayed){window._cautPlayed=true;chime(392,.0,.14,.35);chime(523,.22,.12,-.35);osc('sine',196,.8,.06,.0,{atk:.08,dec:.2,sus:.6,hall:true});}
    if(warn&&!window._warnPlayed){window._warnPlayed=true;chime(330,.0,.16,.38);chime(392,.18,.14,-.38);chime(494,.36,.12,.3);noise(.06,.1,.52,{hp:1000,lp:4000,atk:.003});}
    if(urg&&!drumDone){drumDone=true;drumRoll(tot);}
    if(urg)tickSound();
    [hEl,mEl,sEl].forEach(e=>e.classList.remove('tick'));
    setTimeout(()=>[hEl,mEl,sEl].forEach(e=>e.classList.add('tick')),10);
    hEl.textContent=padZero(hh);mEl.textContent=padZero(mm);sEl.textContent=padZero(ss);
  },1000);
}
function triggerSessionEnd(){
  // 1. Hide skip button immediately
  const btn=document.getElementById('skipBtn');
  if(btn){btn.style.opacity='0';setTimeout(()=>btn.style.display='none',400);}

  // 2. Fade out wait scene + social wall
  const ws=document.getElementById('waitScene');
  const sw=document.getElementById('socialWall');
  ws.style.transition='opacity .5s';ws.style.opacity='0';
  sw.style.opacity='0';

  // 3. After fade, hide completely then show PRESENTER CARDS
  setTimeout(()=>{
    ws.style.display='none';
    // 4. Show presenter cards scene → stats → celebration
    showPresentersScene(()=>{
      showStats();
    });
  },550);
}
document.getElementById('endTime').addEventListener('change',()=>{
  window._cautPlayed=false;window._warnPlayed=false;
  triggerTimer();
});

// Skip / time boxes
['hBox','mBox','sBox'].forEach(id=>document.getElementById(id).addEventListener('click',()=>{
  clearInterval(timerInt);[hEl,mEl,sEl].forEach(e=>e.textContent='00');triggerSessionEnd();
}));

// Skip button
document.getElementById('skipBtn').addEventListener('click',()=>{
  clearInterval(timerInt);[hEl,mEl,sEl].forEach(e=>e.textContent='00');triggerSessionEnd();
});

// Keyboard shortcuts
document.addEventListener('keydown',e=>{
  if(e.key===' '||e.code==='Space'){
    // Space = end session if timer running
    const btn=document.getElementById('skipBtn');
    if(btn&&btn.style.display!=='none'&&parseFloat(btn.style.opacity||'1')>0.5){
      e.preventDefault();
      clearInterval(timerInt);[hEl,mEl,sEl].forEach(el=>el.textContent='00');triggerSessionEnd();
    }
  }
  if(e.key==='g'||e.key==='G'){
    // G = go straight to celebration if on open screen
    const ob=document.getElementById('openBtn');
    if(ob&&ob.classList.contains('visible')){showStats();}
  }
});

/* ══════ PRESENTER CARDS SCENE ══════ */
function showPresenterScene(){
  const scene=document.getElementById('presenterScene');
  scene.classList.add('active');
  
  // Play entrance sound
  [392,494,587,784,988].forEach((f,i)=>chime(f,.05+i*.14,.22,i%2===0?.38:-.38));
  bass(98,.8,.24,.0);crackle(.6,.18);
  
  // Reveal header
  setTimeout(()=>document.getElementById('presenterHeader').classList.add('v'),300);
  
  // Generate presenter cards
  const grid=document.getElementById('presenterGrid');
  grid.innerHTML='';
  const topicEmojis=['🎓','🚀','💡','🔥','🌟','📱','🎨','☁️','🤖','✨','🔍','💻','🔥'];
  PRESENTERS.forEach((p,idx)=>{
    const card=document.createElement('div');
    card.className='presenter-card';
    const avatar=p.avatar&&(String(p.avatar).endsWith('.jpg')||String(p.avatar).endsWith('.png'));
    card.innerHTML=\`
      <div class="presenter-avatar">\${avatar?\`<img src="\${p.avatar}" alt="\${p.name}">\`:\`\${topicEmojis[idx]}\`}</div>
      <div class="presenter-content">
        <div class="presenter-number">Day \${p.num||idx+1}</div>
        <div class="presenter-name">\${p.name}</div>
        <div class="presenter-topic">\${p.topic}</div>
        <div class="presenter-date">\${p.date}</div>
        <button class="presenter-cta-btn" onclick="celebratePresenter(\${idx})">Celebrate 🎉</button>
      </div>
    \`;
    grid.appendChild(card);
  });
  
  // Reveal grid with stagger
  setTimeout(()=>grid.classList.add('v'),550);
}

function celebratePresenter(idx){
  const p=PRESENTERS[idx];
  
  // Start showcase scene animation
  startShowcaseScene(p.topic);
  
  // Hide presenter scene
  const scene=document.getElementById('presenterScene');
  scene.style.transition='opacity .6s ease';
  scene.style.opacity='0';
  
  setTimeout(()=>{
    scene.classList.remove('active');
    showPresenterCelebration(p);
  },650);
}

function showPresenterCelebration(presenter){
  celebActive=true;
  
  // Get topic-specific colors (from PRESENTERS array index)
  const topicColors={
    'Google Labs':'#4285F4','Google Stitch':'#34A853','Google Flow':'#FBBC05','Google Opal':'#EA4335',
    'NotebookLM':'#4285F4','Google AI Studio':'#9C27B0','Google Hardware and devices':'#FF9800',
    'Google Workspaces':'#00BCD4','TensorFlow':'#F44336','Antigravity':'#673AB7',
    'Google Search Console':'#FF5722','Google Skills + Cloud Basics':'#3F51B5','Firebase':'#FF6D00'
  };
  const color=topicColors[presenter.topic]||'#4285F4';
  
  // Set cursor to topic color
  document.getElementById('cursor').style.background=color;
  document.getElementById('cursor').style.boxShadow=\`0 0 10px \${color}80\`;
  
  // Play topic-specific celebration sounds
  playTopicSpecificSound(presenter.topic);
  runFW();runConf();
  
  const cel=document.getElementById('celebration');
  
  // Topic-specific emojis
  const topicEmojis={
    'Google Labs':'🔬','Google Stitch':'🧵','Google Flow':'🌊','Google Opal':'💎',
    'NotebookLM':'📓','Google AI Studio':'🎨','Google Hardware and devices':'⚙️',
    'Google Workspaces':'👥','TensorFlow':'🧠','Antigravity':'✨',
    'Google Search Console':'🔍','Google Skills + Cloud Basics':'☁️','Firebase':'🔥'
  };
  const emoji=topicEmojis[presenter.topic]||'🎓';
  
  // Update celebration content
  document.getElementById('c4').innerHTML=\`
    <div style="text-align:center;">
      <div style="font-size:2.6rem;margin-bottom:0.6rem;animation:bounce 1s infinite;">\${emoji}</div>
      <div class="glitch-clone" id="gc1">\${presenter.name.toUpperCase()}</div>
      <div class="glitch-clone" id="gc2">\${presenter.name.toUpperCase()}</div>
      <div class="celeb-name">\${presenter.name.toUpperCase()}</div>
    </div>
  \`;
  document.getElementById('c5').textContent=\`\${presenter.topic} · GDGC Batna\`;
  document.getElementById('c7').textContent=presenter.message;
  document.getElementById('c9').innerHTML=\`<div style="cursor:pointer;text-decoration:underline;font-weight:700;letter-spacing:.1em;" onclick="window.location.href='\${presenter.slideUrl}'">📊 VIEW SLIDES</div>\`;
  
  // Apply topic-specific styling to celebration
  const celebElems=document.querySelectorAll('#celebration *');
  celebElems.forEach(el=>{
    if(el.style){
      el.style.setProperty('--topic-color',color);
    }
  });
  
  cel.classList.add('active');cel.style.opacity='0';
  setTimeout(()=>{cel.style.transition='opacity .8s';cel.style.opacity='1';},50);
  
  [[400,'c0'],[900,'c1'],[1300,'c2',true],[1900,'c3'],[2400,'c4',true]].forEach(([d,id,sc])=>
    setTimeout(()=>rv(id,sc),d)
  );
  setTimeout(()=>{rv('c4',true);setTimeout(()=>glitch(document.getElementById('c4')),300);},2400);
  [3300,3800,4500,6000,7500].forEach((d,i)=>
    setTimeout(()=>rv(['c5','c6','c8','c9','c9'][i]),d)
  );
  setTimeout(()=>{
    rv('c7');
    const msgEl=document.getElementById('c7');
    msgEl.style.color=color;
    setTimeout(()=>{msgEl.classList.add('shimmering');msgEl.style.filter=\`drop-shadow(0 0 12px \${color}80)\`;},presenter.message.length*38);
  },4500);
  
  setTimeout(()=>{
    celebActive=false;
    stopShowcaseScene(); // Stop the showcase animation
    document.getElementById('cursor').style.background='var(--gb)';
    document.getElementById('cursor').style.boxShadow='0 0 8px rgba(66,133,244,0.5)';
    document.getElementById('celebration').style.transition='opacity 1.2s';
    document.getElementById('celebration').style.opacity='0';
    confRunning=false;
    document.getElementById('fxCanvas').style.opacity='0';
    setTimeout(()=>{
      document.getElementById('celebration').classList.remove('active');
      document.getElementById('celebration').style.opacity='';
      document.getElementById('celebration').style.transition='';
      showPresenterScene();
    },1200);
  },20000);
}

/* ══════ SHOWCASE SCENE MANAGEMENT ══════ */
let showcaseRunning = false;
let showcaseScene = null;
let showcaseAnimationId = null;

// Topic to scene mapping
const TOPIC_SCENE_MAP = {
  'Google Labs': 1,
  'Google Stitch': 2, 
  'Google Flow': 3,
  'Google Opal': 4,
  'NotebookLM': 5,
  'Google AI Studio': 6,
  'Google Hardware and devices': 7,
  'Google Workspaces': 8,
  'TensorFlow': 9,
  'Antigravity': 10,
  'Google Search Console': 11,
  'Google Skills + Cloud Basics': 12,
  'Firebase': 13
};

function startShowcaseScene(topic) {
  console.log('startShowcaseScene called with topic:', topic);
  const sceneNum = TOPIC_SCENE_MAP[topic];
  console.log('sceneNum:', sceneNum);
  const scene = (SHOWCASE_SCENES && SHOWCASE_SCENES[sceneNum]) || (typeof SHOWCASE_SCENES_FIXED !== 'undefined' && SHOWCASE_SCENES_FIXED[sceneNum]);
  if (!sceneNum || !scene) {
    console.log('Early return - no sceneNum or scene for', sceneNum);
    return;
  }
  
  const canvas = document.getElementById('showcaseCanvas');
  console.log('canvas element:', canvas);
  const ctx = canvas.getContext('2d');
  
  // Set canvas size
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  // Initialize scene (use SHOWCASE_SCENES_FIXED fallback for scenes 2-13 e.g. Merzougui/Google Flow)
  showcaseScene = scene;
  console.log('showcaseScene:', showcaseScene);
  showcaseScene.init(ctx, canvas.width, canvas.height);
  
  // Show canvas
  canvas.style.opacity = '1';
  showcaseRunning = true;
  console.log('Starting showcase animation');
  
  // Start animation loop
  let startTime = performance.now();
  function animate(currentTime) {
    if (!showcaseRunning) return;
    
    const elapsed = currentTime - startTime;
    
    // Clear canvas with scene background
    ctx.fillStyle = showcaseScene.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw scene
    showcaseScene.draw(ctx, canvas.width, canvas.height, elapsed);
    
    showcaseAnimationId = requestAnimationFrame(animate);
  }
  
  animate(startTime);
}

function stopShowcaseScene() {
  showcaseRunning = false;
  if (showcaseAnimationId) {
    cancelAnimationFrame(showcaseAnimationId);
    showcaseAnimationId = null;
  }
  
  const canvas = document.getElementById('showcaseCanvas');
  canvas.style.opacity = '0';
  
  // Clear canvas
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Handle window resize
window.addEventListener('resize', () => {
  if (showcaseRunning && showcaseScene) {
    const canvas = document.getElementById('showcaseCanvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    showcaseScene.init(ctx, canvas.width, canvas.height);
  }
});

/* ════ TOPIC-SPECIFIC SOUND EFFECTS ════ */
function playTopicSpecificSound(topic){
  if(topic.includes('Firebase')){
    // Firebase: explosive, energetic
    celebSound();
    setTimeout(()=>applauseSound(),500);
  } else if(topic.includes('Google Labs')){
    // Google Labs: scientific, precise
    speakerSwell();
  } else if(topic.includes('TensorFlow')||topic.includes('AI')){
    // AI/ML: futuristic, electronic
    pad([98,131,165,220,294,392],3,.09,0);
    [523,659,784,1047].forEach((f,i)=>chime(f,.3+i*.18,.22,i%2===0?.4:-.4));
    setTimeout(()=>cheer(0,.4),1500);
  } else if(topic.includes('Cloud')||topic.includes('Workspaces')){
    // Cloud: airy, flowing
    pad([196,247,294,392,523],3.5,.085,0);
    [392,494,587,784].forEach((f,i)=>chime(f,1.2+i*.2,.2,i%2===0?.38:-.38));
    setTimeout(()=>cheer(0,.35),1800);
  } else if(topic.includes('Hardware')||topic.includes('Opal')){
    // Hardware: mechanical, solid
    kick(0,.8);clap(.2,.55);snare(.4,.58);
    setTimeout(()=>{kick(.6,.75);bass(65,1.2,.3);cheer(0,.4);},600);
  } else if(topic.includes('Search Console')){
    // Search: discovery, finding
    chord([196,247,294,392,494],'sine',2.5,.12);
    [523,659,784].forEach((f,i)=>chime(f,.5+i*.15,.2,i%2===0?.35:-.35));
    setTimeout(()=>cheer(0,.38),1600);
  } else {
    // Default: celebratory
    celebSound();
  }
}

/* ══ Bounce animation for emojis ══ */
(()=>{
  let hasKeyframes=false;
  const styles=document.querySelectorAll('style');
  for(let s of styles){
    if(s.textContent.includes('bounce')){hasKeyframes=true;break;}
  }
  if(!hasKeyframes){
    const style=document.createElement('style');
    style.textContent=\`
      @keyframes bounce{
        0%,100%{transform:translateY(0)}
        50%{transform:translateY(-8px)}
      }
    \`;
    document.head.appendChild(style);
  }
})();

/* ══════ SOCIAL WALL ══════ */
let dmIdx=0;
function triggerSocial(){
  const ids=['dm0','dm1','dm2','dm3','dm4','dm5'];
  function next(){
    const el=document.getElementById(ids[dmIdx%ids.length]);
    el.classList.add('visible');
    const hideDelay=2800+Math.random()*1800;
    setTimeout(()=>{
      el.classList.add('exit');
      setTimeout(()=>{el.classList.remove('visible','exit');},400);
      setTimeout(next,500+Math.random()*400);
    },hideDelay);
    dmIdx++;
  }
  setTimeout(next,2200);
}

/* ══════ OPEN BTN ══════ */
function showOpen(){
  // Ensure wait scene is fully hidden (defensive)
  const ws=document.getElementById('waitScene');
  ws.style.opacity='0';ws.style.display='none';
  document.getElementById('socialWall').style.opacity='0';
  const skipBtn=document.getElementById('skipBtn');
  if(skipBtn){skipBtn.style.opacity='0';skipBtn.style.display='none';}
}

/* ══════ STATS ══════ */
function showStats(){
  // Hide openBtn first
  document.getElementById('openBtn').style.display='none';
  const wipe=document.getElementById('sceneWipe');
  wipe.classList.add('wipe-in');
  setTimeout(()=>{
    document.getElementById('openBtn').style.display='none';
    const ov=document.getElementById('statsOverlay');ov.classList.add('active');
    wipe.classList.add('wipe-out');
    setTimeout(()=>{wipe.classList.remove('wipe-in','wipe-out');},500);
    // Stats reveal sound
    // G major ascending reveal: G-B-D-G
    [392,494,587,784].forEach((f,i)=>chime(f,.05+i*.16,.18,i%2===0?.38:-.38));
    bass(98,.7,.18,.0);
  },440);
  [['stGbar',.6],['st0',.75],['st1',.9]].forEach(([id,d])=>setTimeout(()=>document.getElementById(id).classList.add('v'),d*1000));
  setTimeout(()=>{['sc0','sc1','sc2'].forEach((id,i)=>setTimeout(()=>{
    document.getElementById(id).classList.add('v');
    // G(392) → B(494) → D(587) — G major triad
    const statFreqs=[392,494,587];
    chime(statFreqs[i]||392,0,.16,i%2===0?.35:-.35);
    if(i===2)setTimeout(()=>crackle(0,.14),60);
  },i*220));},1600);
  setTimeout(()=>countUp('sn0',5,0),1700);
  setTimeout(()=>countUp('sn1',200,0,'+'),1900);
  setTimeout(()=>countUp('sn2',5,0),2100);
  setTimeout(()=>document.getElementById('statsCta').classList.add('v'),2800);
  // Auto-continue to the next scene.
  setTimeout(()=>proceedToCelebration(),4300);
}
function countUp(id,target,delay,suf=''){const el=document.getElementById(id);let cur=0;const st=Math.ceil(target/30);const iv=setInterval(()=>{cur=Math.min(cur+st,target);el.textContent=cur+(suf?'+':'');if(cur>=target)clearInterval(iv);},40);}
function proceedToCelebration(){
  const wipe=document.getElementById('sceneWipe');
  const ov=document.getElementById('statsOverlay');
  wipe.classList.add('wipe-in');
  setTimeout(()=>{
    ov.style.opacity='0';
    setTimeout(()=>{
      ov.classList.remove('active');ov.style.opacity='';
      wipe.classList.add('wipe-out');
      setTimeout(()=>{wipe.classList.remove('wipe-in','wipe-out');},500);
      // NEW: Trophy scene first, then celebration
       showTrophyScene(()=>{
        launchCelebration();
      });
    },300);
  },440);
}

/* ══════ CELEBRATION ══════ */
const CMSG='"Thank you, Abdelfatah Djaballah, for leading an outstanding finale and closing our Ramadan workshop series with excellence."';
function tw(el,text,spd=36){el.textContent='';let i=0;(function t(){if(i<text.length){el.textContent+=text[i++];setTimeout(t,spd);}})();}
function glitch(el){
  const g1=document.getElementById('gc1'),g2=document.getElementById('gc2');
  const liveName=((el&&el.querySelector('.celeb-name')?el.querySelector('.celeb-name').textContent:'')||
    (document.querySelector('#c4 .celeb-name')?document.querySelector('#c4 .celeb-name').textContent:'')||
    '').toUpperCase().trim();
  g1.textContent=g2.textContent=liveName||'PRESENTER';
  let n=0;
  const iv=setInterval(()=>{
    g1.style.opacity=Math.random()>.5?.65:'0';g2.style.opacity=Math.random()>.6?.55:'0';
    g1.style.transform=\`translate(\${(Math.random()-.5)*8}px,\${(Math.random()-.5)*4}px)\`;
    g2.style.transform=\`translate(\${(Math.random()-.5)*8}px,\${(Math.random()-.5)*4}px)\`;
    g1.style.clipPath=\`inset(\${Math.random()*40}% 0 \${Math.random()*40}% 0)\`;
    g2.style.clipPath=\`inset(\${Math.random()*50}% 0 \${Math.random()*30}% 0)\`;
    n++;if(n>18){clearInterval(iv);g1.style.opacity='0';g2.style.opacity='0';}
  },60);
}
function rv(id,sc=false){
  const el=document.getElementById(id);
  if(!el) return;
  const popIds=new Set(['c2','c4']);
  const softIds=new Set(['c6','c8','c9']);
  const anim=popIds.has(id)?'celebRevealPop':(softIds.has(id)?'celebRevealSoft':'celebRevealUp');
  el.style.willChange='transform,opacity,filter';
  el.style.transition='none';
  el.style.animation=\`\${anim} .95s cubic-bezier(.22,1,.36,1) both\`;
  if(sc||popIds.has(id)){el.style.transform='scale(1)';}
  else{el.style.transform='translate3d(0,0,0)';}
  el.style.opacity='1';
}
function launchCelebration(){
  document.getElementById('cursor').style.background = '#FBBC05';
  document.getElementById('cursor').style.boxShadow = '0 0 12px rgba(251,188,5,.8)';

  celebSound(); runFW(); runConf();
  cycleShowcaseScenes(); // start the 13-presenter showcase loop

  const cel = document.getElementById('celebration');
  // Main finale wording focused on Abdelfatah Djaballah
  document.getElementById('c3').textContent='THANK YOU TO';
  document.getElementById('c4').innerHTML=\`
    <div style="text-align:center;">
      <div class="glitch-clone" id="gc1">ABDELFATAH<br>DJABALLAH</div>
      <div class="glitch-clone" id="gc2">ABDELFATAH<br>DJABALLAH</div>
      <div class="celeb-name">ABDELFATAH<br>DJABALLAH</div>
    </div>
  \`;
  document.getElementById('c5').textContent='Final Workshop Presenter · GDGC Batna';
  cel.classList.add('active');
  cel.classList.add('showcase-mode');
  cel.style.opacity = '1';

  // Stagger the reveal of celebration elements AFTER the showcase has run
  const DELAY = 13 * 2000 + 800; // let all 13 scenes play first (2s per scene)
  setTimeout(() => cel.classList.remove('showcase-mode'), DELAY + 350);

  [[400,'c0'],[900,'c1'],[1300,'c2',true],[1900,'c3'],[2400,'c4',true]]
    .forEach(([d,id,sc]) => setTimeout(() => rv(id,sc), DELAY + d));

  setTimeout(() => {
    rv('c4', true);
    setTimeout(() => glitch(document.getElementById('c4')), 300);
  }, DELAY + 2400);

  [3300,3800,4500,6000,7500].forEach((d,i) =>
    setTimeout(() => rv(['c5','c6','c8','c9','c9'][i]), DELAY + d)
  );

  setTimeout(() => {
    rv('c7');
    const msgEl = document.getElementById('c7');
    tw(msgEl, CMSG, 36);
    setTimeout(() => msgEl.classList.add('shimmering'), CMSG.length * 38);
  }, DELAY + 4500);

  setTimeout(() => startCinema(), DELAY + 18000);
}

/* ══════ CINEMA ══════ */
function startCinema(){
  celebActive=false;
  // Reset cursor
  document.getElementById('cursor').style.background='var(--gb)';
  document.getElementById('cursor').style.boxShadow='0 0 8px rgba(66,133,244,0.5)';
  document.getElementById('fxCanvas').style.opacity='0';confRunning=false;
  document.getElementById('celebration').style.transition='opacity 1.5s';document.getElementById('celebration').style.opacity='0';
  cinemaWhoosh();
  document.getElementById('curtains').classList.add('active');
  setTimeout(()=>{document.getElementById('curtL').classList.add('close');document.getElementById('curtR').classList.add('close');},400);
  setTimeout(showFW,3200);
}

/* ══════ FAREWELL ══════ */
function showFW(){
  const fw=document.getElementById('farewell');
  for(let i=0;i<80;i++){const s=document.createElement('div');s.className='fw-star';const sz=Math.random()*2+.4;s.style.cssText=\`width:\${sz}px;height:\${sz}px;background:\${CC[Math.floor(Math.random()*CC.length)]};top:\${Math.random()*100}%;left:\${Math.random()*100}%;opacity:\${Math.random()*.25+.05};animation:pulse \${2+Math.random()*4}s \${Math.random()*3}s ease-in-out infinite;\`;fw.appendChild(s);}
  fw.classList.add('active','fade-in');ambientOn=true;ambient();
  [['fw0',.4],['fwbar',.6],['fw1',.9],['fw2',1.2],['fw3',1.6],['fw4',2.0],['fw5',2.4],['fw6',2.8],['fw7',3.2],['fw8',3.5]].forEach(([id,d])=>{
    setTimeout(()=>{const el=document.getElementById(id);if(!el)return;el.style.transition='opacity 1s ease, transform 1s cubic-bezier(.34,1.56,.64,1)';el.style.opacity='1';el.style.transform=(id==='fw3')?'scale(1)':'translateY(0) rotateX(0)';},d*1000);
  });
  setTimeout(()=>{
    const pod=document.getElementById('fw5');
    pod.style.opacity='1';pod.style.transform='translateY(0) rotateX(0)';
    pod.style.transition='opacity 1s ease, transform 1s cubic-bezier(.34,1.56,.64,1)';
    // Pop stars one by one with chime
    const stars=document.querySelectorAll('.podium-star');
    stars.forEach((s,i)=>{
      setTimeout(()=>{
        s.classList.add('popped');
        // G major pentatonic: G-B-D-G-B (each star a step higher)
        const starFreqs=[392,494,587,784,988];
        chime(starFreqs[i],.0,.18,i%2===0?.38:-.38);
      },i*160);
    });
  },2400);
  // Reveal next-event line
  setTimeout(()=>{
    const ne=document.getElementById('fw6b');
    if(ne){ne.style.transition='opacity 1s ease,transform 1s ease';ne.style.opacity='1';ne.style.transform='translateY(0)';}
  },3000);
  // After farewell fully shown, auto-transition to Thank You scene
  setTimeout(()=>{
    // Fade out farewell
    ambientOn=false;
    const fw=document.getElementById('farewell');
    fw.style.transition='opacity 1.5s ease';
    fw.style.opacity='0';
    setTimeout(()=>{
      fw.classList.remove('active','fade-in');
      fw.style.opacity='';fw.style.transition='';
      showThankyouScene();
    },1500);
  },4500);
}

/* ══════ REPLAY ══════ */
function replayAll(){
  ambientOn=false;
  const wipe=document.getElementById('sceneWipe');
  wipe.classList.add('wipe-in');
  setTimeout(()=>{
    ['fw0','fwbar','fw1','fw2','fw3','fw4','fw5','fw6','fw6b','fw7','fw8'].forEach(id=>{
      const el=document.getElementById(id);if(!el)return;
      el.style.opacity='0';
      el.style.transform=(id==='fw3')?'scale(.7)':(id==='fw5')?'translateY(20px) rotateX(20deg)':'translateY(14px)';
    });
    document.getElementById('farewell').style.opacity='0';
    document.getElementById('farewell').style.animation='none';
    document.getElementById('farewell').querySelectorAll('.fw-star').forEach(s=>s.remove());
    document.getElementById('farewell').classList.remove('active','fade-in');
    document.getElementById('curtains').classList.remove('active');
    ['curtL','curtR'].forEach(id=>document.getElementById(id).classList.remove('close'));
    ['c0','c1','c2','c3','c4','c5','c6','c7','c8','c9'].forEach(id=>{
      const el=document.getElementById(id);
      el.style.opacity='0';
      el.style.transform=(id==='c4'||id==='c2')?'scale(.55)':'translateY(12px)';
    });
    const c7=document.getElementById('c7');
    c7.textContent='';c7.classList.remove('shimmering');
    document.getElementById('celebration').style.opacity='0';
    document.getElementById('celebration').style.transition='';
    document.getElementById('fxCanvas').style.opacity='0';
    fxRunning=false;confRunning=false;particles=[];rockets=[];confPieces=[];
    // Reset star elements
    document.querySelectorAll('.podium-star').forEach(s=>s.classList.remove('popped'));
    // Reset all new scenes
    ['thankyouScene','trophyScene','applauseScene'].forEach(id=>{
      const el=document.getElementById(id);
      if(el){el.classList.remove('active');el.style.opacity='';el.style.transition='';el.style.pointerEvents='';}
    });
    clearInterval(_tyLangIv);_tyLangIdx=0;_tyRun=false;_tyParts=[];
    _trRun=false;_trParts=[];_appRun=false;_appParts=[];
    ['tyMain','tyBadge','tyGbar','tyCredit','tyUrl','tyBtns'].forEach(id=>document.getElementById(id).classList.remove('v'));
    ['trEyebrow','trSvg','trTitle','trSub','trCta'].forEach(id=>document.getElementById(id).classList.remove('v'));
    ['trs0','trs1','trs2','trs3','trs4','trs5'].forEach(id=>document.getElementById(id).classList.remove('v'));
    ['appEmoji','appBigTxt','appSubTxt','appWave'].forEach(id=>document.getElementById(id).classList.remove('v'));
    // Hide openBtn in case it's still showing
    document.getElementById('openBtn').classList.remove('visible');
    document.getElementById('openBtn').style.display='';
    wipe.classList.add('wipe-out');
    setTimeout(()=>{wipe.classList.remove('wipe-in','wipe-out');},500);
    // Replay: trophy → celebration (skip intro scenes)
    setTimeout(()=>showTrophyScene(()=>launchCelebration()),200);
  },460);
}

/* ══════ SHARE + TOAST ══════ */
function shareEvent(){
  const txt='🔥 GDGC Batna × Firebase Workshop\\n\\nPresented by Djaballah Abdelfatah\\nRamdane Workshop Series 2026 — Final Session\\n\\nTopics: Auth · Firestore · Realtime · Hosting · Storage · Functions\\n\\n#GDGCBatna #Firebase #Ramdane\\ngdgc-univ-batna2.dz';
  if(navigator.share){
    navigator.share({title:'GDGC Batna × Firebase',text:txt,url:'https://gdgc-univ-batna2.dz'});
  } else {
    navigator.clipboard.writeText(txt).then(()=>{
      showToast('📋 Copied to clipboard!');
      // Tiny chime reward
      // Confirmed: G-D-G chime, simple and satisfying
      chime(784,0,.13,.3);chime(588,.14,.11,-.3);chime(784,.28,.12,0);
    }).catch(()=>showToast('⚠️ Copy failed'));
  }
}
function showToast(msg,type=''){
  const t=document.getElementById('toast');
  t.textContent=msg;
  t.style.borderColor=type==='success'?'rgba(52,168,83,.3)':type==='warn'?'rgba(251,188,5,.3)':'';
  t.style.color=type==='success'?'var(--gg)':type==='warn'?'#B88A00':'';
  t.classList.add('show');
  setTimeout(()=>{t.classList.remove('show');t.style.borderColor='';t.style.color='';},3000);
}

/* ══════ EASTER EGG ══════ */
let typed='';
document.addEventListener('keydown',e=>{
  // Don't intercept Space if we already handled it above
  if(e.key===' ')return;
  typed=(typed+e.key.toUpperCase()).slice(-4);
  if(typed==='GDGC'){
    const egg=document.getElementById('easterEgg');
    egg.classList.add('active');
    runConf();
    // G-B-D-G-B-D cascade — surprise and delight
    [392,494,587,784,988,1175].forEach((f,i)=>chime(f,i*.1,.2,i%2===0?.42:-.42));
    bass(98,.7,.22,.0);
    crackle(.0,.22);crackle(.3,.18);
    noise(.08,.12,.55,{hp:2000,lp:8000,atk:.002});
    showToast('🥚 Easter egg unlocked!','success');
  }
});
function closeEgg(){
  document.getElementById('easterEgg').classList.remove('active');
  confRunning=false;
  // Gentle close: G-D descending (resolved, calm)
  chime(392,0,.1,-.2);chime(294,.12,.08,.2);
}


/* ════════════════════════════════════════════
   NEW SCENE SOUNDS
════════════════════════════════════════════ */

/* ── Typewriter key tap ── */
function keyTap(when=0){
  noise(.012,.06,when,{hp:1800,lp:6000,peak:3500,peakGain:4,atk:.001});
}

/* ── Speaker intro swell ── */
function speakerSwell(){
  pad([98,123,147,196,247,294],4.5,.07,0);
  bass(98,3.2,.22,.5);
  osc('sine',196,5,.04,0.8,{atk:.6,dec:.8,sus:.8,rel:1.2,hall:true,pan:-.3});
  osc('sine',294,4.8,.03,1.0,{atk:.7,dec:.7,sus:.8,rel:1.2,hall:true,pan:.3});
  [392,494,587].forEach((f,i)=>chime(f,1.5+i*.4,.14,i%2===0?.4:-.4));
  setTimeout(()=>{
    pad([196,247,294,392,494],3,.08);
    bass(98,2,.2);
    cheer(0,.28);
  },3200);
}

/* ── Applause burst ── */
function applauseSound(){
  cheer(0,.65);
  crackle(0,.28);crackle(.15,.24);crackle(.32,.22);crackle(.55,.2);
  kick(0,.8);clap(0,.6);snare(0,.55);
  kick(.22,.7);clap(.22,.55);
  kick(.44,.65);
  [392,494,587,784,988].forEach((f,i)=>chime(f,.2+i*.1,.2,i%2===0?.4:-.4));
  bass(98,1.5,.32,.05);
  setTimeout(()=>{
    cheer(0,.5);
    chord([196,247,294,392,494],'triangle',2,.12);
    bass(98,2,.28);
    crackle(0,.22);crackle(.2,.18);
    [523,659,784,1047].forEach((f,i)=>chime(f,.1+i*.12,.18,i%2===0?.36:-.36));
  },1200);
}

/* ── Trophy reveal fanfare ── */
function trophyFanfare(){
  // Regal opening — single bass hit + pause + melody
  kick(0,.85);clap(0,.55);bass(65,2.4,.3,0);
  setTimeout(()=>{
    // Gold fanfare melody: C-E-G-C-G-E-C (triumphant arc)
    [523,659,784,1047,784,659,523].forEach((f,i)=>chime(f,i*.12,.26,i%2===0?.38:-.38));
    pad([131,165,196,262,330],3.5,.1,.1);
    kick(.5,.75);clap(.5,.5);snare(.5,.6);
    crackle(.05,.25);crackle(.35,.2);
    cheer(.3,.45);
  },600);
  // Second wave — more triumphant
  setTimeout(()=>{
    chord([262,330,392,523,659],'sine',2.5,.13);
    bass(65,2,.28);
    [523,659,784,1047,1319].forEach((f,i)=>chime(f,i*.15,.24,i%2===0?.4:-.4));
    crackle(0,.2);crackle(.3,.18);
    cheer(0,.4);
  },2400);
}

/* ── Thank you scene ambient swell ── */
function tyAmbient(){
  // Grand sustained chord: G major 9
  pad([98,123,147,196,247,294,392,440,523],8,.085,0);
  bass(49,7,.22,0);
  osc('sine',98,8,.04,0.5,{atk:1.2,dec:1,sus:.9,rel:2,hall:true});
  // High shimmer
  [784,988,1175,1568].forEach((f,i)=>chime(f,1.5+i*.5,.1,i%2===0?.45:-.45));
  // Cheer wave
  cheer(.8,.38);
  setTimeout(()=>{
    pad([196,247,294,392,494,784],6,.07);
    cheer(0,.32);
    [392,494,587,784,988,1175].forEach((f,i)=>chime(f,i*.2,.14,i%2===0?.42:-.42));
  },5000);
}

/* ════════════════════════════════════════════
   SCENE: LIVE CODE TERMINAL
════════════════════════════════════════════ */
const CODE_LINES = [
  {t:60,  html:'<span class="tok-c">// Google It — courses + timer page data</span>'},
  {t:130, html:'<span class="tok-k">const</span> <span class="tok-n">googleIt</span> <span class="tok-b">=</span> <span class="tok-b">{</span>'},
  {t:110, html:'  <span class="tok-p">name</span><span class="tok-b">:</span> <span class="tok-s">\\'Google It\\'</span><span class="tok-b">,</span>'},
  {t:110, html:'  <span class="tok-p">courses</span><span class="tok-b">:</span> <span class="tok-b">[</span><span class="tok-s">\\'Google Search Console\\'</span><span class="tok-b">,</span> <span class="tok-s">\\'Google Skills + Cloud Basics\\'</span><span class="tok-b">,</span> <span class="tok-s">\\'Firebase\\'</span><span class="tok-b">]</span><span class="tok-b">,</span>'},
  {t:120, html:'  <span class="tok-p">timerPage</span><span class="tok-b">:</span> <span class="tok-b">{</span><span class="tok-p">title</span><span class="tok-b">:</span> <span class="tok-s">\\'Google It Countdown\\'</span><span class="tok-b">,</span> <span class="tok-p">status</span><span class="tok-b">:</span> <span class="tok-s">\\'Live\\'</span><span class="tok-b">,</span> <span class="tok-p">totalSeconds</span><span class="tok-b">:</span> <span class="tok-n">15</span><span class="tok-b">}</span><span class="tok-b">,</span>'},
  {t:130, html:'  <span class="tok-p">site</span><span class="tok-b">:</span> <span class="tok-s">\\'gdgc-univ-batna2.dz\\'</span>'},
  {t:120, html:'<span class="tok-b">};</span>'},
  {t:180, html:''},
  {t:120, html:'<span class="tok-k">const</span> <span class="tok-n">timerInfo</span> <span class="tok-b">=</span> <span class="tok-s">\`\${googleIt.timerPage.title} · \${googleIt.timerPage.totalSeconds}s\`</span><span class="tok-b">;</span>'},
  {t:110, html:'<span class="tok-k">const</span> <span class="tok-n">allCourses</span> <span class="tok-b">=</span> <span class="tok-n">googleIt</span><span class="tok-b">.</span><span class="tok-n">courses</span><span class="tok-b">.</span><span class="tok-f">join</span><span class="tok-b">(</span><span class="tok-s">\\' · \\'</span><span class="tok-b">);</span>'},
  {t:120, html:'<span class="tok-n">console</span><span class="tok-b">.</span><span class="tok-f">log</span><span class="tok-b">(</span><span class="tok-s">\\'Google It ready:\\'</span><span class="tok-b">,</span> <span class="tok-n">allCourses</span><span class="tok-b">,</span> <span class="tok-n">timerInfo</span><span class="tok-b">);</span>'},
];

let _codeSceneDone = false;
function showCodeScene(onDone){
  _codeSceneDone = false;
  const sc = document.getElementById('codeScene');
  sc.classList.add('active');
  // Animate badge and title
  setTimeout(()=>{document.getElementById('csBadge').classList.add('v');},300);
  setTimeout(()=>{document.getElementById('csTitleTxt').classList.add('v');},500);
  setTimeout(()=>{
    document.getElementById('csWindow').classList.add('v');
    document.getElementById('csSkipBtn').classList.add('v');
    // Play ambient typing pad
    osc('sine',196,12,.018,0,{atk:.8,dec:1,sus:.9,rel:2,hall:true,pan:-.3});
    osc('sine',294,12,.012,0.2,{atk:.9,dec:1,sus:.9,rel:2,hall:true,pan:.3});
    startTypewriterCode(onDone);
  },900);
}
function startTypewriterCode(onDone){
  const body = document.getElementById('csBody');
  body.innerHTML = '<span class="code-cursor"></span>';
  let totalDelay = 0;
  CODE_LINES.forEach((line, idx) => {
    totalDelay += line.t;
    setTimeout(()=>{
      if(_codeSceneDone) return;
      // Remove cursor, add line, re-add cursor
      const curEl = body.querySelector('.code-cursor');
      if(curEl) curEl.remove();
      const span = document.createElement('span');
      span.className = 'code-line';
      span.innerHTML = line.html;
      body.appendChild(span);
      const cur = document.createElement('span');
      cur.className = 'code-cursor';
      body.appendChild(cur);
      // Scroll
      body.scrollTop = body.scrollHeight;
      // Tap sound for non-empty lines
      if(line.html && !line.html.startsWith('<span class="tok-c">')) keyTap();
    }, totalDelay);
  });
  // After all lines — pause then proceed
  setTimeout(()=>{
    if(_codeSceneDone) return;
    const curEl = body.querySelector('.code-cursor');
    if(curEl) curEl.remove();
    // Final success chime
    chime(784,0,.15,.3);chime(988,.18,.13,-.3);chime(1175,.36,.12,0);
    setTimeout(()=>finishCodeScene(onDone), 1400);
  }, totalDelay + 800);
}
function finishCodeScene(onDone){
  if(_codeSceneDone) return;
  _codeSceneDone = true;
  const sc = document.getElementById('codeScene');
  sc.style.transition = 'opacity .6s ease';
  sc.style.opacity = '0';
  sc.style.pointerEvents = 'none';
  if(onDone)onDone(); // start next scene during fade
  setTimeout(()=>{sc.classList.remove('active');sc.style.opacity='';sc.style.transition='';sc.style.pointerEvents='';}, 650);
}
function skipCodeScene(){
  finishCodeScene(()=>showSpeakerScene(()=>showWait()));
}

/* ════════════════════════════════════════════
   SCENE: SPEAKER INTRO
════════════════════════════════════════════ */
let _spkCanvas, _spkCtx, _spkParts=[], _spkRun=false;

function initSpkCanvas(){
  _spkCanvas = document.getElementById('spkCanvas');
  _spkCtx = _spkCanvas.getContext('2d');
  _spkCanvas.width = window.innerWidth;
  _spkCanvas.height = window.innerHeight;
}

function showSpeakerScene(onDone){
  const sc = document.getElementById('speakerScene');
  sc.classList.add('active');
  initSpkCanvas();
  _spkRun = true;
  // Start particle field
  runSpkParticles();
  // Play sound immediately
  speakerSwell();
  // Staggered reveals
  setTimeout(()=>document.getElementById('spkEyebrow').classList.add('v'), 300);
  setTimeout(()=>document.getElementById('spkAvatar').classList.add('v'), 600);
  setTimeout(()=>document.getElementById('spkName').classList.add('v'), 1000);
  setTimeout(()=>document.getElementById('spkRole').classList.add('v'), 1400);
  setTimeout(()=>document.getElementById('spkDiv').classList.add('v'), 1700);
  ['spkF0','spkF1','spkF2'].forEach((id,i)=>setTimeout(()=>document.getElementById(id).classList.add('v'),2000+i*220));
  setTimeout(()=>document.getElementById('spkGbar').classList.add('v'), 2700);
  setTimeout(()=>document.getElementById('spkCta').classList.add('v'), 2900);
  // Store callback
  document.getElementById('spkCta')._onDone = onDone;
}
function skipSpeakerScene(){
  const onDone = document.getElementById('spkCta')._onDone;
  _spkRun = false;_spkParts=[];
  const sc = document.getElementById('speakerScene');
  sc.style.transition='opacity .6s ease';sc.style.opacity='0';
  sc.style.pointerEvents='none';
  ['spkEyebrow','spkAvatar','spkName','spkRole','spkDiv','spkGbar','spkCta'].forEach(id=>document.getElementById(id).classList.remove('v'));
  ['spkF0','spkF1','spkF2'].forEach(id=>document.getElementById(id).classList.remove('v'));
  if(onDone)onDone();
  setTimeout(()=>{sc.classList.remove('active');sc.style.opacity='';sc.style.transition='';sc.style.pointerEvents='';},650);
}

function runSpkParticles(){
  if(!_spkRun){_spkCtx&&_spkCtx.clearRect(0,0,_spkCanvas.width,_spkCanvas.height);return;}
  _spkCanvas.width = window.innerWidth;_spkCanvas.height = window.innerHeight;
  const cx=_spkCanvas.width/2,cy=_spkCanvas.height/2;
  // Orbital rings
  const t = Date.now()*.0008;
  _spkCtx.clearRect(0,0,_spkCanvas.width,_spkCanvas.height);
  // Draw 3 orbital rings with dots
  [140,200,270].forEach((r,ri)=>{
    const dotCount = 8+ri*4;
    for(let d=0;d<dotCount;d++){
      const a = (d/dotCount)*Math.PI*2 + t*(1-ri*.2);
      const x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r*.38;
      const sz = 1.5+Math.sin(a+t)*1;
      const alpha = .15+Math.sin(a-t*.5)*.12;
      const cols=['rgba(66,133,244','rgba(52,168,83','rgba(251,188,5'][ri];
      _spkCtx.beginPath();_spkCtx.arc(x,y,sz,0,Math.PI*2);
      _spkCtx.fillStyle=\`\${cols},\${alpha})\`;
      _spkCtx.fill();
    }
  });
  // Floating particles
  if(Math.random()>.6)_spkParts.push({x:cx+(Math.random()-.5)*400,y:cy+(Math.random()-.5)*300,vx:(Math.random()-.5)*.4,vy:-Math.random()*.6-.2,life:1,c:['rgba(66,133,244','rgba(52,168,83','rgba(251,188,5','rgba(234,67,53'][Math.floor(Math.random()*4)]});
  for(let i=_spkParts.length-1;i>=0;i--){
    const p=_spkParts[i];p.x+=p.vx;p.y+=p.vy;p.life-=.008;
    if(p.life<=0){_spkParts.splice(i,1);continue;}
    _spkCtx.beginPath();_spkCtx.arc(p.x,p.y,2*p.life,0,Math.PI*2);
    _spkCtx.fillStyle=\`\${p.c},\${p.life*.3})\`;_spkCtx.fill();
  }
  requestAnimationFrame(runSpkParticles);
}

/* ════════════════════════════════════════════
   SCENE: APPLAUSE MOMENT
════════════════════════════════════════════ */
let _appCanvas,_appCtx,_appParts=[],_appRun=false;

function showApplauseScene(onDone){
  const sc=document.getElementById('applauseScene');
  sc.classList.add('active');
  _appCanvas=document.getElementById('appCanvas');
  _appCtx=_appCanvas.getContext('2d');
  _appCanvas.width=window.innerWidth;_appCanvas.height=window.innerHeight;
  _appRun=true;
  // Seed confetti burst
  for(let i=0;i<120;i++)_appParts.push(makeAppConf());
  runAppCanvas();
  applauseSound();
  setTimeout(()=>document.getElementById('appEmoji').classList.add('v'),100);
  setTimeout(()=>document.getElementById('appBigTxt').classList.add('v'),250);
  setTimeout(()=>document.getElementById('appSubTxt').classList.add('v'),550);
  setTimeout(()=>document.getElementById('appWave').classList.add('v'),800);
  // Auto-advance to open screen after 3.2s
  setTimeout(()=>finishApplauseScene(onDone), 3400);
}
function makeAppConf(){
  const CC=['#4285F4','#EA4335','#FBBC05','#34A853','#5B9CF6','#F4B400'];
  return{x:Math.random()*window.innerWidth,y:-20-Math.random()*80,w:7+Math.random()*8,h:4+Math.random()*5,c:CC[Math.floor(Math.random()*CC.length)],vx:(Math.random()-.5)*4,vy:2.5+Math.random()*5,rot:Math.random()*Math.PI*2,vr:(Math.random()-.5)*.2};
}
function runAppCanvas(){
  if(!_appRun){_appCtx.clearRect(0,0,_appCanvas.width,_appCanvas.height);return;}
  _appCtx.clearRect(0,0,_appCanvas.width,_appCanvas.height);
  _appParts.forEach((p,i)=>{
    p.x+=p.vx+Math.sin(Date.now()*.001+i)*.3;p.y+=p.vy;p.rot+=p.vr;
    if(p.y>_appCanvas.height+20)p.y=-20;
    _appCtx.save();_appCtx.translate(p.x,p.y);_appCtx.rotate(p.rot);
    _appCtx.fillStyle=p.c;_appCtx.globalAlpha=.85;
    _appCtx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
    _appCtx.restore();
  });
  requestAnimationFrame(runAppCanvas);
}
function finishApplauseScene(onDone){
  _appRun=false;
  const sc=document.getElementById('applauseScene');
  sc.style.transition='opacity .6s ease';
  sc.style.opacity='0';
  sc.style.pointerEvents='none'; // let openBtn be clickable immediately
  ['appEmoji','appBigTxt','appSubTxt','appWave'].forEach(id=>document.getElementById(id).classList.remove('v'));
  _appParts=[];
  // Call onDone immediately so openBtn appears, then remove active after fade
  if(onDone)onDone();
  setTimeout(()=>{
    sc.classList.remove('active');
    sc.style.opacity='';
    sc.style.transition='';
    sc.style.pointerEvents='';
  },650);
}

/* ════════════════════════════════════════════
   SCENE: TROPHY REVEAL
════════════════════════════════════════════ */
let _trCanvas,_trCtx,_trParts=[],_trRun=false;
let _trophyAdvanced=false;

function showTrophyScene(onDone){
  _trophyAdvanced=false;
  const sc=document.getElementById('trophyScene');sc.classList.add('active');
  _trCanvas=document.getElementById('trophyCanvas');
  _trCtx=_trCanvas.getContext('2d');
  _trCanvas.width=window.innerWidth;_trCanvas.height=window.innerHeight;
  _trRun=true;runTrCanvas();
  trophyFanfare();
  setTimeout(()=>document.getElementById('trEyebrow').classList.add('v'),300);
  setTimeout(()=>document.getElementById('trSvg').classList.add('v'),600);
  setTimeout(()=>document.getElementById('trTitle').classList.add('v'),1100);
  setTimeout(()=>document.getElementById('trSub').classList.add('v'),1400);
  // Sparks pop in one by one
  ['trs0','trs1','trs2','trs3','trs4','trs5'].forEach((id,i)=>setTimeout(()=>{
    document.getElementById(id).classList.add('v');
  },1700+i*120));
  setTimeout(()=>document.getElementById('trCta').classList.add('v'),2600);
  document.getElementById('trCta')._onDone=onDone;
  // Auto-advance from trophy reveal if user does not click.
  setTimeout(()=>proceedFromTrophy(),5200);
}
function makeTrGold(){
  const cx=_trCanvas.width/2,cy=_trCanvas.height*.45;
  const ang=Math.random()*Math.PI*2;
  const r=30+Math.random()*80;
  return{x:cx+Math.cos(ang)*r,y:cy+Math.sin(ang)*r*.5,vx:(Math.random()-.5)*2.5,vy:-1.5-Math.random()*3,life:1,sz:1.5+Math.random()*2.5,c:Math.random()>.5?'rgba(251,188,5':'rgba(255,143,0'};
}
function runTrCanvas(){
  if(!_trRun){_trCtx.clearRect(0,0,_trCanvas.width,_trCanvas.height);return;}
  _trCtx.clearRect(0,0,_trCanvas.width,_trCanvas.height);
  if(Math.random()>.4)_trParts.push(makeTrGold());
  for(let i=_trParts.length-1;i>=0;i--){
    const p=_trParts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.life-=.014;
    if(p.life<=0){_trParts.splice(i,1);continue;}
    _trCtx.beginPath();_trCtx.arc(p.x,p.y,p.sz*p.life,0,Math.PI*2);
    _trCtx.fillStyle=\`\${p.c},\${p.life*.7})\`;_trCtx.fill();
  }
  requestAnimationFrame(runTrCanvas);
}
function proceedFromTrophy(){
  if(_trophyAdvanced)return;
  _trophyAdvanced=true;
  _trRun=false;_trParts=[];
  const onDone=document.getElementById('trCta')._onDone;
  const sc=document.getElementById('trophyScene');
  sc.style.transition='opacity .6s ease';
  sc.style.opacity='0';
  sc.style.pointerEvents='none';
  ['trEyebrow','trSvg','trTitle','trSub','trCta'].forEach(id=>document.getElementById(id).classList.remove('v'));
  ['trs0','trs1','trs2','trs3','trs4','trs5'].forEach(id=>document.getElementById(id).classList.remove('v'));
  // Call onDone right away so celebration starts during fade
  if(onDone)onDone();
  setTimeout(()=>{sc.classList.remove('active');sc.style.opacity='';sc.style.transition='';sc.style.pointerEvents='';},650);
}

/* ════════════════════════════════════════════
   SCENE: MULTILINGUAL THANK YOU FINALE
════════════════════════════════════════════ */
const TY_LANGS = [
  'شكراً جزيلاً',        // Arabic
  'Merci beaucoup',       // French
  'Thank you so much',    // English
  'شكراً — Google is proud of you',
  'خيرًا وبركة',
  'Djaballah — You were incredible',
  'GDGC Batna · See you next time',
  'مع السلامة 🌙',
];
let _tyLangIdx=0,_tyLangIv=null;
let _tyCanvas,_tyCtx,_tyParts=[],_tyRun=false;

function showThankyouScene(){
  const sc=document.getElementById('thankyouScene');sc.classList.add('active');
  _tyCanvas=document.getElementById('tyCanvas');
  _tyCtx=_tyCanvas.getContext('2d');
  _tyCanvas.width=window.innerWidth;_tyCanvas.height=window.innerHeight;
  _tyRun=true;
  runTyCanvas();
  tyAmbient();
  setTimeout(()=>document.getElementById('tyMain').classList.add('v'),300);
  setTimeout(()=>{
    document.getElementById('tyBadge').classList.add('v');
    document.getElementById('tyGbar').classList.add('v');
    document.getElementById('tyCredit').classList.add('v');
    document.getElementById('tyUrl').classList.add('v');
    document.getElementById('tyBtns').classList.add('v');
    // Start language cycling
    _tyLangIdx=0;
    _tyLangIv=setInterval(cycleTyLang,2600);
  },600);
}
function cycleTyLang(){
  const el=document.getElementById('tyLang');
  el.classList.add('fade');
  setTimeout(()=>{
    _tyLangIdx=(_tyLangIdx+1)%TY_LANGS.length;
    el.textContent=TY_LANGS[_tyLangIdx];
    el.classList.remove('fade');
    // Small chime on each language change
    const freqs=[392,494,587,784,659,523,440,392];
    chime(freqs[_tyLangIdx%freqs.length],0,.08,(Math.random()-.5)*.5);
  },400);
}
function makeTyParticle(){
  const CC=['rgba(66,133,244','rgba(52,168,83','rgba(251,188,5','rgba(234,67,53','rgba(91,156,246'];
  return{x:Math.random()*window.innerWidth,y:window.innerHeight+20,vx:(Math.random()-.5)*1.5,vy:-1-Math.random()*2.5,life:1,sz:2+Math.random()*2.5,c:CC[Math.floor(Math.random()*CC.length)],tw:5+Math.random()*6,th:3+Math.random()*4,rot:Math.random()*Math.PI*2,vr:(Math.random()-.5)*.12};
}
function runTyCanvas(){
  if(!_tyRun){_tyCtx.clearRect(0,0,_tyCanvas.width,_tyCanvas.height);return;}
  _tyCtx.clearRect(0,0,_tyCanvas.width,_tyCanvas.height);
  if(Math.random()>.55)_tyParts.push(makeTyParticle());
  for(let i=_tyParts.length-1;i>=0;i--){
    const p=_tyParts[i];p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.life-=.004;
    if(p.y<-30||p.life<=0){_tyParts.splice(i,1);continue;}
    _tyCtx.save();_tyCtx.translate(p.x,p.y);_tyCtx.rotate(p.rot);
    _tyCtx.fillStyle=\`\${p.c},\${p.life*.55})\`;
    _tyCtx.fillRect(-p.tw/2,-p.th/2,p.tw,p.th);
    _tyCtx.restore();
  }
  requestAnimationFrame(runTyCanvas);
}
const TOOL_INTRO_SCENES = {

  /* 1 · Google Labs — DNA helix + test tubes */
  1: {
    bg:'#02060f',
    init(ctx,w,h){
      this.helix=Array.from({length:40},(_,i)=>({t:i/40}));
      this.bubbles=Array.from({length:18},()=>({x:Math.random()*w,y:h+Math.random()*60,r:4+Math.random()*12,vy:-.4-Math.random()*.6,col:['#4285F4','#34A853','#FBBC05','#EA4335'][Math.floor(Math.random()*4)]}));
      this.particles=[];
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(2,6,15,.25)';ctx.fillRect(0,0,w,h);
      const cx=w/2,T=t*.001;
      // DNA helix
      this.helix.forEach((p,i)=>{
        const y=h*.1+i*(h*.8/40);
        const x1=cx+Math.cos(p.t*Math.PI*4+T*2)*55;
        const x2=cx+Math.cos(p.t*Math.PI*4+T*2+Math.PI)*55;
        const r1=4+2*Math.sin(p.t*Math.PI*4+T*2);
        // Strand 1
        const g1=ctx.createRadialGradient(x1,y,0,x1,y,r1*2);
        g1.addColorStop(0,'rgba(66,133,244,.9)');g1.addColorStop(1,'rgba(66,133,244,0)');
        ctx.beginPath();ctx.arc(x1,y,r1,0,Math.PI*2);ctx.fillStyle=g1;ctx.fill();
        // Strand 2
        const g2=ctx.createRadialGradient(x2,y,0,x2,y,r1*2);
        g2.addColorStop(0,'rgba(52,168,83,.9)');g2.addColorStop(1,'rgba(52,168,83,0)');
        ctx.beginPath();ctx.arc(x2,y,r1,0,Math.PI*2);ctx.fillStyle=g2;ctx.fill();
        // Rung connecting strands
        if(i%4===0){
          ctx.beginPath();ctx.moveTo(x1,y);ctx.lineTo(x2,y);
          ctx.strokeStyle='rgba(251,188,5,.4)';ctx.lineWidth=1.5;ctx.stroke();
        }
        // Backbone lines
        if(i>0){
          const py=h*.1+(i-1)*(h*.8/40);
          const px1=cx+Math.cos((i-1)/40*Math.PI*4+T*2)*55;
          const px2=cx+Math.cos((i-1)/40*Math.PI*4+T*2+Math.PI)*55;
          ctx.beginPath();ctx.moveTo(px1,py);ctx.lineTo(x1,y);
          ctx.strokeStyle='rgba(66,133,244,.25)';ctx.lineWidth=1;ctx.stroke();
          ctx.beginPath();ctx.moveTo(px2,py);ctx.lineTo(x2,y);
          ctx.strokeStyle='rgba(52,168,83,.25)';ctx.lineWidth=1;ctx.stroke();
        }
      });
      // Rising bubbles
      this.bubbles.forEach(b=>{
        b.y+=b.vy;if(b.y<-20)b.y=h+20;
        ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);
        const bg=ctx.createRadialGradient(b.x-b.r*.3,b.y-b.r*.3,0,b.x,b.y,b.r);
        bg.addColorStop(0,b.col+'55');bg.addColorStop(1,b.col+'11');
        ctx.fillStyle=bg;ctx.fill();
        ctx.strokeStyle=b.col+'66';ctx.lineWidth=1;ctx.stroke();
      });
    }
  },

  /* 2 · Google Stitch — AI weaving fabric pixels */
  2: {
    bg:'#0d0206',
    init(ctx,w,h){
      this.grid=[];
      const cols=Math.floor(w/18),rows=Math.floor(h/18);
      for(let r=0;r<rows;r++) for(let c=0;c<cols;c++)
        this.grid.push({x:c*18+9,y:r*18+9,phase:Math.random()*Math.PI*2,revealed:Math.random()>.6});
      this.needle={x:0,y:h/2,vx:3,vy:(Math.random()-.5)*2};
      this.thread=[];
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(13,2,6,.22)';ctx.fillRect(0,0,w,h);
      const T=t*.001;
      // Fabric grid
      this.grid.forEach(c=>{
        if(!c.revealed&&Math.random()>.995)c.revealed=true;
        if(!c.revealed)return;
        const pulse=.3+.3*Math.sin(T*2+c.phase);
        const hue=Math.sin(c.x*.02+T)>0?0:Math.sin(c.y*.02+T)>0?120:200;
        ctx.fillStyle=\`hsla(\${hue+c.phase*20},80%,55%,\${pulse*.4})\`;
        ctx.fillRect(c.x-6,c.y-2,12,4);
        ctx.fillRect(c.x-2,c.y-6,4,12);
      });
      // Moving needle
      this.needle.x+=this.needle.vx;this.needle.y+=this.needle.vy;
      if(this.needle.x>w+20)this.needle.x=-20;
      if(this.needle.y<20||this.needle.y>h-20)this.needle.vy*=-1;
      this.thread.push({x:this.needle.x,y:this.needle.y});
      if(this.thread.length>80)this.thread.shift();
      // Thread trail
      if(this.thread.length>2){
        ctx.beginPath();ctx.moveTo(this.thread[0].x,this.thread[0].y);
        this.thread.forEach(p=>ctx.lineTo(p.x,p.y));
        const tg=ctx.createLinearGradient(0,0,w,0);
        tg.addColorStop(0,'rgba(234,67,53,0)');tg.addColorStop(.5,'rgba(251,188,5,.8)');tg.addColorStop(1,'rgba(234,67,53,0)');
        ctx.strokeStyle=tg;ctx.lineWidth=2;ctx.stroke();
      }
      // Needle tip glow
      const ng=ctx.createRadialGradient(this.needle.x,this.needle.y,0,this.needle.x,this.needle.y,12);
      ng.addColorStop(0,'rgba(255,255,255,.9)');ng.addColorStop(1,'rgba(234,67,53,0)');
      ctx.beginPath();ctx.arc(this.needle.x,this.needle.y,6,0,Math.PI*2);ctx.fillStyle=ng;ctx.fill();
    }
  },

  /* 3 · Google Flow — Pipeline flowing data */
  3: {
    bg:'#030d08',
    init(ctx,w,h){
      this.pipes=[
        {x1:w*.05,y1:h*.5,x2:w*.3,y2:h*.3,col:'#4285F4'},
        {x1:w*.05,y1:h*.5,x2:w*.3,y2:h*.7,col:'#34A853'},
        {x1:w*.3,y1:h*.3,x2:w*.6,y2:h*.2,col:'#4285F4'},
        {x1:w*.3,y1:h*.3,x2:w*.6,y2:h*.5,col:'#FBBC05'},
        {x1:w*.3,y1:h*.7,x2:w*.6,y2:h*.5,col:'#34A853'},
        {x1:w*.3,y1:h*.7,x2:w*.6,y2:h*.8,col:'#EA4335'},
        {x1:w*.6,y1:h*.2,x2:w*.9,y2:h*.4,col:'#4285F4'},
        {x1:w*.6,y1:h*.5,x2:w*.9,y2:h*.4,col:'#FBBC05'},
        {x1:w*.6,y1:h*.8,x2:w*.9,y2:h*.6,col:'#EA4335'},
      ];
      this.packets=[];this.packetTimer=0;
      this.nodes=[
        {x:w*.05,y:h*.5,col:'#fff',label:'INPUT'},
        {x:w*.3,y:h*.3,col:'#4285F4',label:'FILTER'},
        {x:w*.3,y:h*.7,col:'#34A853',label:'ENRICH'},
        {x:w*.6,y:h*.2,col:'#FBBC05',label:'ROUTE'},
        {x:w*.6,y:h*.5,col:'#EA4335',label:'TRANSFORM'},
        {x:w*.6,y:h*.8,col:'#4285F4',label:'CACHE'},
        {x:w*.9,y:h*.4,col:'#34A853',label:'OUTPUT'},
        {x:w*.9,y:h*.6,col:'#FBBC05',label:'LOG'},
      ];
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(3,13,8,.2)';ctx.fillRect(0,0,w,h);
      // Draw pipes
      this.pipes.forEach(p=>{
        ctx.beginPath();ctx.moveTo(p.x1,p.y1);ctx.lineTo(p.x2,p.y2);
        ctx.strokeStyle=p.col+'44';ctx.lineWidth=3;ctx.stroke();
      });
      // Spawn packets
      this.packetTimer++;
      if(this.packetTimer%18===0){
        const pipe=this.pipes[Math.floor(Math.random()*this.pipes.length)];
        this.packets.push({x:pipe.x1,y:pipe.y1,tx:pipe.x2,ty:pipe.y2,p:0,col:pipe.col,speed:.012+Math.random()*.008});
      }
      // Move + draw packets
      this.packets=this.packets.filter(pk=>{
        pk.p+=pk.speed;
        const x=pk.x+(pk.tx-pk.x)*pk.p,y=pk.y+(pk.ty-pk.y)*pk.p;
        const g=ctx.createRadialGradient(x,y,0,x,y,8);
        g.addColorStop(0,pk.col+'ff');g.addColorStop(1,pk.col+'00');
        ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();
        return pk.p<1;
      });
      // Nodes
      this.nodes.forEach(n=>{
        const pulse=1+.08*Math.sin(t*.002+n.x*.01);
        const ng=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,18*pulse);
        ng.addColorStop(0,n.col+'55');ng.addColorStop(1,n.col+'00');
        ctx.beginPath();ctx.arc(n.x,n.y,12*pulse,0,Math.PI*2);ctx.fillStyle=ng;ctx.fill();
        ctx.beginPath();ctx.arc(n.x,n.y,8,0,Math.PI*2);ctx.fillStyle=n.col+'cc';ctx.fill();
        ctx.font='700 9px "JetBrains Mono",monospace';ctx.textAlign='center';
        ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillText(n.label,n.x,n.y+22);
      });
    }
  },

  /* 4 · Google Opal — Video AI analyzing frames */
  4: {
    bg:'#030a08',
    init(ctx,w,h){
      this.frames=Array.from({length:6},(_,i)=>({x:w*.08+i*(w*.16),y:h*.35,w:w*.12,h:h*.3,hue:i*60,scan:0,detected:Math.random()>.4}));
      this.scanLine=0;
      this.detections=[];
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(3,10,8,.22)';ctx.fillRect(0,0,w,h);
      const T=t*.001;
      this.scanLine=(this.scanLine+1.5)%(h+20);
      // Video frames
      this.frames.forEach((f,i)=>{
        ctx.strokeStyle=\`hsla(\${f.hue+T*20},80%,55%,.5)\`;ctx.lineWidth=1.5;
        ctx.strokeRect(f.x,f.y,f.w,f.h);
        // Frame content (abstract)
        for(let j=0;j<4;j++){
          ctx.fillStyle=\`hsla(\${f.hue+j*30},60%,40%,\${.15+.1*Math.sin(T+j)})\`;
          ctx.fillRect(f.x+4,f.y+4+j*(f.h/4-1),f.w-8,f.h/4-4);
        }
        // Detection box
        if(f.detected){
          ctx.strokeStyle=\`hsla(\${f.hue},100%,65%,.8)\`;ctx.lineWidth=2;
          ctx.setLineDash([4,3]);
          ctx.strokeRect(f.x+f.w*.2,f.y+f.h*.2,f.w*.6,f.h*.6);
          ctx.setLineDash([]);
          ctx.font='700 8px sans-serif';ctx.textAlign='center';
          ctx.fillStyle=\`hsla(\${f.hue},100%,65%,1)\`;
          ctx.fillText('✓ DETECTED',f.x+f.w/2,f.y+f.h+16);
        }
        // Frame number
        ctx.font='700 8px "JetBrains Mono",monospace';ctx.textAlign='left';
        ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillText(\`F\${i+1}\`,f.x+4,f.y-4);
      });
      // Scan line
      const sg=ctx.createLinearGradient(0,this.scanLine-15,0,this.scanLine+15);
      sg.addColorStop(0,'rgba(52,168,83,0)');sg.addColorStop(.5,'rgba(52,168,83,.2)');sg.addColorStop(1,'rgba(52,168,83,0)');
      ctx.fillStyle=sg;ctx.fillRect(0,this.scanLine-15,w,30);
      // AI processing indicator
      ctx.font='700 10px "JetBrains Mono",monospace';ctx.textAlign='center';
      ctx.fillStyle='rgba(52,168,83,.7)';
      ctx.fillText(\`AI PROCESSING · \${Math.floor(T*30)%100}%\`,w/2,h*.88);
    }
  },

  /* 5 · NotebookLM — Document being analyzed by AI */
  5: {
    bg:'#060914',
    init(ctx,w,h){
      this.lines=Array.from({length:14},(_,i)=>({y:h*.15+i*38,len:.3+Math.random()*.65,highlighted:Math.random()>.7,revealed:0}));
      this.cursor={x:w*.15,y:h*.15,target:0};
      this.insights=[];
      this.insightTimer=0;
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(6,9,20,.2)';ctx.fillRect(0,0,w,h);
      const T=t*.001;
      const docW=w*.5,docX=w*.12;
      // Document background
      ctx.fillStyle='rgba(13,20,45,.85)';
      ctx.strokeStyle='rgba(66,133,244,.25)';ctx.lineWidth=1;
      ctx.beginPath();ctx.rect(docX,h*.1,docW,h*.8);ctx.fill();ctx.stroke();
      // Top bar
      ctx.fillStyle='rgba(66,133,244,.4)';
      ctx.fillRect(docX,h*.1,docW,3);
      // Reveal lines progressively
      this.lines.forEach((l,i)=>{
        if(l.revealed<1)l.revealed=Math.min(1,l.revealed+.015);
        const lw=docW*.85*l.len*l.revealed;
        ctx.fillStyle=l.highlighted?'rgba(66,133,244,.55)':'rgba(100,130,180,.2)';
        ctx.fillRect(docX+docW*.075,l.y,lw,l.highlighted?10:7);
        // Highlighted text glow
        if(l.highlighted&&l.revealed>.8){
          ctx.fillStyle='rgba(66,133,244,.12)';
          ctx.fillRect(docX+docW*.075-4,l.y-3,lw+8,16);
        }
      });
      // Moving AI cursor
      if(this.cursor.target<this.lines.length){
        const tl=this.lines[this.cursor.target];
        this.cursor.y+=(tl.y-this.cursor.y)*.08;
        if(Math.abs(this.cursor.y-tl.y)<2)this.cursor.target++;
      }else this.cursor.target=0;
      // Cursor glow
      const cg=ctx.createRadialGradient(docX+docW*.075,this.cursor.y+5,0,docX+docW*.075,this.cursor.y+5,20);
      cg.addColorStop(0,'rgba(66,133,244,.5)');cg.addColorStop(1,'rgba(66,133,244,0)');
      ctx.beginPath();ctx.arc(docX+docW*.075-8,this.cursor.y+5,3,0,Math.PI*2);ctx.fillStyle='rgba(66,133,244,.9)';ctx.fill();
      // Insight bubbles on right
      this.insightTimer++;
      if(this.insightTimer%90===0&&this.insights.length<4){
        this.insights.push({x:docX+docW+24,y:h*.2+this.insights.length*52,text:['Key insight','Summary','Citation','Concept'][this.insights.length],life:0});
      }
      this.insights.forEach(ins=>{
        ins.life=Math.min(1,ins.life+.04);
        ctx.save();ctx.globalAlpha=ins.life;
        ctx.fillStyle='rgba(66,133,244,.15)';ctx.strokeStyle='rgba(66,133,244,.4)';ctx.lineWidth=1;
        ctx.beginPath();ctx.rect(ins.x,ins.y,w*.22,36);ctx.fill();ctx.stroke();
        ctx.font='700 9px "DM Sans",sans-serif';ctx.textAlign='left';
        ctx.fillStyle='rgba(66,133,244,.9)';ctx.fillText('✦ '+ins.text,ins.x+8,ins.y+22);
        ctx.restore();
        // Connector line
        ctx.save();ctx.globalAlpha=ins.life*.4;
        ctx.beginPath();ctx.moveTo(docX+docW,this.cursor.y+5);ctx.lineTo(ins.x,ins.y+18);
        ctx.strokeStyle='rgba(66,133,244,.4)';ctx.setLineDash([3,5]);ctx.lineWidth=1;ctx.stroke();ctx.setLineDash([]);
        ctx.restore();
      });
    }
  },

  /* 6 · Google AI Studio — Prompt → response generation */
  6: {
    bg:'#0a0508',
    init(ctx,w,h){
      this.prompt='Create a Firebase app with auth and real-time database...';
      this.typed=0;this.generating=false;this.genProgress=0;
      this.tokens=[];this.tokenTimer=0;
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(10,5,8,.22)';ctx.fillRect(0,0,w,h);
      const T=t*.001;
      const boxW=w*.7,boxX=w*.15;
      // Prompt box
      ctx.fillStyle='rgba(20,10,25,.9)';ctx.strokeStyle='rgba(234,67,53,.35)';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.rect(boxX,h*.12,boxW,h*.22);ctx.fill();ctx.stroke();
      ctx.font='700 9px "JetBrains Mono",monospace';ctx.textAlign='left';
      ctx.fillStyle='rgba(234,67,53,.6)';ctx.fillText('PROMPT',boxX+10,h*.12-6);
      // Type prompt
      if(this.typed<this.prompt.length)this.typed+=.25;
      const shown=this.prompt.slice(0,Math.floor(this.typed));
      ctx.font='500 11px "DM Sans",sans-serif';ctx.fillStyle='rgba(255,255,255,.75)';
      // Word wrap
      const words=shown.split(' ');let line='',ly=h*.12+22;
      words.forEach(word=>{
        const test=line+word+' ';
        if(ctx.measureText(test).width>boxW-20&&line!==''){
          ctx.fillText(line,boxX+10,ly);line=word+' ';ly+=18;
        }else line=test;
      });
      ctx.fillText(line+(Math.floor(T*2)%2===0?'|':''),boxX+10,ly);
      // Generate button glow
      if(this.typed>=this.prompt.length&&!this.generating){this.generating=true;}
      if(this.generating){this.genProgress=Math.min(1,this.genProgress+.006);}
      // Response box
      ctx.fillStyle='rgba(15,8,20,.9)';ctx.strokeStyle='rgba(66,133,244,.35)';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.rect(boxX,h*.42,boxW,h*.42);ctx.fill();ctx.stroke();
      ctx.font='700 9px "JetBrains Mono",monospace';ctx.textAlign='left';
      ctx.fillStyle='rgba(66,133,244,.6)';ctx.fillText('RESPONSE',boxX+10,h*.42-6);
      // Token stream
      if(this.genProgress>0){
        this.tokenTimer++;
        if(this.tokenTimer%8===0&&this.tokens.length<120){
          this.tokens.push({x:boxX+10+Math.random()*(boxW-30),y:h*.42+18+Math.floor(this.tokens.length/12)*16,op:0,w:20+Math.random()*60,col:Math.random()>.5?'rgba(66,133,244':'rgba(52,168,83'});
        }
        this.tokens.forEach(tk=>{
          tk.op=Math.min(.7,tk.op+.08);
          ctx.fillStyle=\`\${tk.col},\${tk.op})\`;
          ctx.fillRect(tk.x,tk.y,tk.w,8);
        });
      }
      // Progress bar
      ctx.fillStyle='rgba(255,255,255,.05)';ctx.fillRect(boxX,h*.87,boxW,4);
      const pg=ctx.createLinearGradient(boxX,0,boxX+boxW,0);
      pg.addColorStop(0,'#EA4335');pg.addColorStop(.5,'#4285F4');pg.addColorStop(1,'#34A853');
      ctx.fillStyle=pg;ctx.fillRect(boxX,h*.87,boxW*this.genProgress,4);
      ctx.font='700 9px "JetBrains Mono",monospace';ctx.textAlign='center';
      ctx.fillStyle='rgba(255,255,255,.35)';
      ctx.fillText(this.generating?\`GENERATING · \${Math.floor(this.genProgress*100)}%\`:'READY',w/2,h*.87+16);
    }
  },

  /* 7 · Google Hardware — 3D device exploded view */
  7: {
    bg:'#020804',
    init(ctx,w,h){
      this.layers=[
        {label:'Display',col:'#4285F4',y:0,targetY:0},
        {label:'Glass',col:'rgba(150,200,255',y:0,targetY:0},
        {label:'Camera',col:'#EA4335',y:0,targetY:0},
        {label:'Chip',col:'#FBBC05',y:0,targetY:0},
        {label:'Battery',col:'#34A853',y:0,targetY:0},
        {label:'Frame',col:'#9E9E9E',y:0,targetY:0},
      ];
      const cy=h*.45;
      this.layers.forEach((l,i)=>{l.y=cy;l.targetY=cy+(i-2.5)*38;});
      this.exploded=false;this.explodeTimer=0;
      this.sparks=[];
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(2,8,4,.22)';ctx.fillRect(0,0,w,h);
      const cx=w/2,T=t*.001;
      this.explodeTimer++;
      if(this.explodeTimer===60)this.exploded=true;
      if(this.explodeTimer>180)this.explodeTimer=0;
      if(this.explodeTimer<60)this.exploded=false;
      // Move layers
      this.layers.forEach((l,i)=>{
        const target=this.exploded?l.targetY:h*.45;
        l.y+=(target-l.y)*.06;
        // Draw layer
        const lw=w*.45,lh=22,lx=cx-lw/2;
        const isGlass=l.col.includes('rgba');
        ctx.save();
        if(isGlass)ctx.globalAlpha=.35;
        ctx.fillStyle=isGlass?'rgba(150,200,255,.25)':l.col+'33';
        ctx.strokeStyle=isGlass?'rgba(150,200,255,.6)':l.col+'cc';
        ctx.lineWidth=1.5;
        ctx.beginPath();ctx.rect(lx,l.y-lh/2,lw,lh);ctx.fill();ctx.stroke();
        ctx.restore();
        // Label
        ctx.font='700 9px "JetBrains Mono",monospace';ctx.textAlign='left';
        ctx.fillStyle=isGlass?'rgba(150,200,255,.8)':l.col+'cc';
        ctx.fillText(l.label,cx+lw/2+12,l.y+4);
        // Connector line
        if(this.exploded){
          ctx.beginPath();ctx.moveTo(cx+lw/2,l.y);ctx.lineTo(cx+lw/2+10,l.y);
          ctx.strokeStyle=(isGlass?'rgba(150,200,255,.4)':l.col+'55');ctx.lineWidth=1;ctx.stroke();
        }
      });
      // Chip glow
      const chipLayer=this.layers[3];
      const cg=ctx.createRadialGradient(cx,chipLayer.y,0,cx,chipLayer.y,40);
      cg.addColorStop(0,'rgba(251,188,5,.15)');cg.addColorStop(1,'rgba(251,188,5,0)');
      ctx.beginPath();ctx.arc(cx,chipLayer.y,40,0,Math.PI*2);ctx.fillStyle=cg;ctx.fill();
      // Explode hint text
      ctx.font='600 9px "DM Sans",sans-serif';ctx.textAlign='center';
      ctx.fillStyle='rgba(255,255,255,.3)';
      ctx.fillText(this.exploded?'HARDWARE LAYERS REVEALED':'ANALYZING DEVICE...',w/2,h*.88);
    }
  },

  /* 8 · Google Workspaces — Real-time collaboration */
  8: {
    bg:'#040c08',
    init(ctx,w,h){
      this.cursors=[
        {x:w*.3,y:h*.4,tx:w*.5,ty:h*.3,col:'#4285F4',name:'Amani',typing:false},
        {x:w*.6,y:h*.6,tx:w*.4,ty:h*.6,col:'#EA4335',name:'Team',typing:false},
        {x:w*.5,y:h*.3,tx:w*.65,ty:h*.5,col:'#34A853',name:'GDGC',typing:false},
      ];
      this.docLines=Array.from({length:8},(_,i)=>({y:h*.2+i*44,content:0,maxContent:0.4+Math.random()*.5}));
      this.commentBoxes=[];this.commentTimer=0;
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(4,12,8,.2)';ctx.fillRect(0,0,w,h);
      const T=t*.001;
      // Shared document
      ctx.fillStyle='rgba(255,255,255,.03)';ctx.strokeStyle='rgba(52,168,83,.2)';ctx.lineWidth=1;
      ctx.beginPath();ctx.rect(w*.1,h*.1,w*.8,h*.8);ctx.fill();ctx.stroke();
      // Doc title bar
      ctx.fillStyle='rgba(52,168,83,.2)';ctx.fillRect(w*.1,h*.1,w*.8,3);
      // Growing doc lines
      this.docLines.forEach((l,i)=>{
        l.content=Math.min(l.maxContent,l.content+.003);
        const lw=w*.75*l.content;
        ctx.fillStyle='rgba(200,220,200,.18)';ctx.fillRect(w*.13,l.y,lw,8);
        // Colored "typing" segments
        this.cursors.forEach((c,ci)=>{
          if(Math.floor(T*3+ci)%this.docLines.length===i){
            ctx.fillStyle=c.col+'55';
            ctx.fillRect(w*.13+lw-30,l.y,30,8);
          }
        });
      });
      // Move and draw cursors
      this.cursors.forEach((c,i)=>{
        c.x+=(c.tx-c.x)*.04+Math.sin(T*1.5+i)*0.5;
        c.y+=(c.ty-c.y)*.04+Math.cos(T*1.5+i)*0.5;
        if(Math.abs(c.x-c.tx)<5&&Math.abs(c.y-c.ty)<5){
          c.tx=w*.15+Math.random()*w*.7;
          c.ty=h*.15+Math.random()*h*.7;
        }
        // Cursor arrow
        ctx.save();ctx.fillStyle=c.col;
        ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(c.x+10,c.y+12);ctx.lineTo(c.x+4,c.y+10);ctx.closePath();ctx.fill();
        // Name label
        ctx.fillStyle=c.col+'dd';ctx.fillRect(c.x+6,c.y-4,c.name.length*6+8,16);
        ctx.font='700 9px "DM Sans",sans-serif';ctx.textAlign='left';
        ctx.fillStyle='#fff';ctx.fillText(c.name,c.x+10,c.y+8);
        ctx.restore();
      });
      // Online indicators
      ctx.font='700 9px "DM Sans",sans-serif';ctx.textAlign='right';
      ctx.fillStyle='rgba(52,168,83,.6)';ctx.fillText('● 3 collaborating',w*.88,h*.14);
    }
  },

  /* 9 · TensorFlow — Neural network training loss curve */
  9: {
    bg:'#020610',
    init(ctx,w,h){
      this.lossData=[];this.epoch=0;this.maxEpochs=60;
      this.neurons=Array.from({length:12},(_,i)=>({
        x:w*.15+Math.floor(i/4)*(w*.25),
        y:h*.25+(i%4)*(h*.16),
        activation:Math.random(),phase:Math.random()*Math.PI*2
      }));
      this.connections=[];
      for(let i=0;i<8;i++) for(let j=4;j<12;j++) if(Math.abs(i-j)<5)this.connections.push({from:i,to:j});
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(2,6,15,.2)';ctx.fillRect(0,0,w,h);
      const T=t*.001;
      // Add loss data
      if(this.epoch<this.maxEpochs&&Math.floor(T*12)>this.epoch){
        const loss=0.9*Math.exp(-this.epoch*.08)+0.05+Math.random()*.04;
        this.lossData.push(loss);this.epoch++;
      }
      // Neural net visualization (left half)
      this.connections.forEach(c=>{
        const a=this.neurons[c.from],b=this.neurons[c.to];
        const w2=0.3+0.7*b.activation;
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
        ctx.strokeStyle=\`rgba(66,133,244,\${w2*.2})\`;ctx.lineWidth=w2;ctx.stroke();
      });
      this.neurons.forEach((n,i)=>{
        n.activation=0.5+0.5*Math.sin(T*2+n.phase);
        const r=8+5*n.activation;
        const col=i<4?'#4285F4':i<8?'#FBBC05':'#34A853';
        const ng=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,r*2);
        ng.addColorStop(0,col+Math.floor(n.activation*200).toString(16).padStart(2,'0'));
        ng.addColorStop(1,col+'00');
        ctx.beginPath();ctx.arc(n.x,n.y,r,0,Math.PI*2);ctx.fillStyle=ng;ctx.fill();
      });
      // Loss curve (right half)
      const gx=w*.58,gy=h*.15,gw=w*.36,gh=h*.65;
      ctx.fillStyle='rgba(10,15,30,.6)';ctx.strokeStyle='rgba(66,133,244,.2)';ctx.lineWidth=1;
      ctx.beginPath();ctx.rect(gx,gy,gw,gh);ctx.fill();ctx.stroke();
      ctx.font='700 8px "JetBrains Mono",monospace';ctx.textAlign='center';
      ctx.fillStyle='rgba(66,133,244,.5)';ctx.fillText('TRAINING LOSS',gx+gw/2,gy-5);
      // Grid lines
      [0,.25,.5,.75,1].forEach(v=>{
        const y=gy+gh*(1-v);
        ctx.beginPath();ctx.moveTo(gx,y);ctx.lineTo(gx+gw,y);
        ctx.strokeStyle='rgba(66,133,244,.08)';ctx.stroke();
      });
      if(this.lossData.length>1){
        ctx.beginPath();
        this.lossData.forEach((v,i)=>{
          const x=gx+(i/this.maxEpochs)*gw;
          const y=gy+gh*(1-v/0.95);
          i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
        });
        const lg=ctx.createLinearGradient(gx,0,gx+gw,0);
        lg.addColorStop(0,'#EA4335');lg.addColorStop(.5,'#FBBC05');lg.addColorStop(1,'#34A853');
        ctx.strokeStyle=lg;ctx.lineWidth=2;ctx.stroke();
        // Current point glow
        const last=this.lossData[this.lossData.length-1];
        const lx=gx+(this.lossData.length/this.maxEpochs)*gw;
        const ly=gy+gh*(1-last/0.95);
        const pg=ctx.createRadialGradient(lx,ly,0,lx,ly,10);
        pg.addColorStop(0,'rgba(52,168,83,.9)');pg.addColorStop(1,'rgba(52,168,83,0)');
        ctx.beginPath();ctx.arc(lx,ly,5,0,Math.PI*2);ctx.fillStyle=pg;ctx.fill();
      }
      ctx.font='700 9px "JetBrains Mono",monospace';ctx.textAlign='center';
      ctx.fillStyle='rgba(52,168,83,.7)';
      ctx.fillText(\`EPOCH \${this.epoch}/\${this.maxEpochs}\`,gx+gw/2,gy+gh+14);
    }
  },

  /* 10 · Antigravity — Physics simulation */
  10: {
    bg:'#080512',
    init(ctx,w,h){
      this.planets=[
        {x:w*.5,y:h*.5,r:22,mass:1000,col:'#EA4335',vx:0,vy:0},
        {x:w*.5,y:h*.2,r:8,mass:10,col:'#4285F4',vx:2.5,vy:0,trail:[]},
        {x:w*.75,y:h*.5,r:6,mass:8,col:'#FBBC05',vx:0,vy:-1.8,trail:[]},
        {x:w*.5,y:h*.78,r:5,mass:5,col:'#34A853',vx:-2,vy:0,trail:[]},
      ];
      this.gravField=[];
      for(let x=0;x<w;x+=40) for(let y=0;y<h;y+=40) this.gravField.push({x,y});
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(8,5,18,.18)';ctx.fillRect(0,0,w,h);
      const T=t*.001;
      const sun=this.planets[0];
      // Gravity field arrows
      this.gravField.forEach(gp=>{
        const dx=sun.x-gp.x,dy=sun.y-gp.y;
        const dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<40||dist>280)return;
        const force=Math.min(.8,800/dist/dist);
        const ax=dx/dist*force*12,ay=dy/dist*force*12;
        ctx.save();ctx.globalAlpha=force*.5;
        ctx.beginPath();ctx.moveTo(gp.x,gp.y);ctx.lineTo(gp.x+ax,gp.y+ay);
        ctx.strokeStyle='rgba(234,67,53,.4)';ctx.lineWidth=.8;ctx.stroke();
        ctx.restore();
      });
      // Update orbital bodies
      this.planets.slice(1).forEach(p=>{
        const dx=sun.x-p.x,dy=sun.y-p.y;
        const dist=Math.sqrt(dx*dx+dy*dy);
        const force=sun.mass/(dist*dist)*0.15;
        p.vx+=dx/dist*force;p.vy+=dy/dist*force;
        p.x+=p.vx;p.y+=p.vy;
        p.trail.push({x:p.x,y:p.y});
        if(p.trail.length>40)p.trail.shift();
        // Trail
        if(p.trail.length>1){
          ctx.beginPath();ctx.moveTo(p.trail[0].x,p.trail[0].y);
          p.trail.forEach(pt=>ctx.lineTo(pt.x,pt.y));
          ctx.strokeStyle=p.col+'44';ctx.lineWidth=1.5;ctx.stroke();
        }
        // Planet
        const pg=ctx.createRadialGradient(p.x-p.r*.3,p.y-p.r*.3,0,p.x,p.y,p.r*1.5);
        pg.addColorStop(0,p.col+'cc');pg.addColorStop(1,p.col+'22');
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=pg;ctx.fill();
      });
      // Sun
      const sg=ctx.createRadialGradient(sun.x,sun.y,0,sun.x,sun.y,sun.r*2.5);
      sg.addColorStop(0,'rgba(255,200,50,.9)');sg.addColorStop(.5,'rgba(234,67,53,.4)');sg.addColorStop(1,'rgba(234,67,53,0)');
      ctx.beginPath();ctx.arc(sun.x,sun.y,sun.r,0,Math.PI*2);ctx.fillStyle=sg;ctx.fill();
      // Label
      ctx.font='700 9px "DM Sans",sans-serif';ctx.textAlign='center';
      ctx.fillStyle='rgba(234,67,53,.6)';ctx.fillText('GRAVITY SIMULATION',w/2,h*.92);
    }
  },

  /* 11 · Search Console — SEO signal radar */
  11: {
    bg:'#050810',
    init(ctx,w,h){
      this.angle=0;
      this.signals=[
        {angle:.3,dist:.4,strength:.9,label:'Keywords'},
        {angle:1.1,dist:.6,strength:.7,label:'Backlinks'},
        {angle:2.0,dist:.35,strength:.95,label:'Core Vitals'},
        {angle:2.8,dist:.55,strength:.5,label:'CTR'},
        {angle:4.2,dist:.45,strength:.8,label:'Coverage'},
        {angle:5.1,dist:.3,strength:.6,label:'Mobile'},
      ];
      this.sweepTrail=[];
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(5,8,16,.2)';ctx.fillRect(0,0,w,h);
      const cx=w/2,cy=h/2,maxR=Math.min(w,h)*.38,T=t*.001;
      this.angle=(this.angle+.012)%(Math.PI*2);
      // Radar rings
      [1,.75,.5,.25].forEach(f=>{
        ctx.beginPath();ctx.arc(cx,cy,maxR*f,0,Math.PI*2);
        ctx.strokeStyle=\`rgba(251,188,5,\${.08+f*.04})\`;ctx.lineWidth=1;ctx.stroke();
      });
      // Cross hairs
      ctx.strokeStyle='rgba(251,188,5,.1)';ctx.lineWidth=.8;
      [0,Math.PI/2].forEach(a=>{
        ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*maxR,cy+Math.sin(a)*maxR);
        ctx.lineTo(cx-Math.cos(a)*maxR,cy-Math.sin(a)*maxR);ctx.stroke();
      });
      // Sweep fill
      this.sweepTrail.push(this.angle);if(this.sweepTrail.length>30)this.sweepTrail.shift();
      const sweepLen=Math.PI/4;
      const sg=ctx.createConicalGradient?null:null;
      ctx.save();
      ctx.beginPath();ctx.moveTo(cx,cy);
      ctx.arc(cx,cy,maxR,this.angle-sweepLen,this.angle);ctx.closePath();
      ctx.fillStyle='rgba(251,188,5,.08)';ctx.fill();
      ctx.restore();
      // Sweep line
      ctx.beginPath();ctx.moveTo(cx,cy);
      ctx.lineTo(cx+Math.cos(this.angle)*maxR,cy+Math.sin(this.angle)*maxR);
      ctx.strokeStyle='rgba(251,188,5,.7)';ctx.lineWidth=2;ctx.stroke();
      // Signals
      this.signals.forEach(s=>{
        const x=cx+Math.cos(s.angle)*maxR*s.dist;
        const y=cy+Math.sin(s.angle)*maxR*s.dist;
        // Check if swept
        const diff=((this.angle-s.angle)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
        const visible=diff<sweepLen;
        const size=5+s.strength*8;
        const col=s.strength>.8?'#34A853':s.strength>.5?'#FBBC05':'#EA4335';
        if(visible){
          const g=ctx.createRadialGradient(x,y,0,x,y,size*2);
          g.addColorStop(0,col+'cc');g.addColorStop(1,col+'00');
          ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();
          ctx.font='700 9px "DM Sans",sans-serif';ctx.textAlign='center';
          ctx.fillStyle=col;ctx.fillText(s.label,x,y+size+12);
        }
        ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fillStyle=col+'88';ctx.fill();
      });
      // Center
      const cg=ctx.createRadialGradient(cx,cy,0,cx,cy,20);
      cg.addColorStop(0,'rgba(251,188,5,.4)');cg.addColorStop(1,'rgba(251,188,5,0)');
      ctx.beginPath();ctx.arc(cx,cy,8,0,Math.PI*2);ctx.fillStyle=cg;ctx.fill();
    }
  },

  /* 12 · Google Skills + Cloud — Infrastructure building blocks */
  12: {
    bg:'#030e14',
    init(ctx,w,h){
      this.blocks=[
        {label:'Compute',icon:'⚙️',x:w*.2,y:h*.8,tx:w*.2,ty:h*.3,col:'#4285F4',placed:false},
        {label:'Storage',icon:'💾',x:w*.4,y:h*.8,tx:w*.5,ty:h*.25,col:'#34A853',placed:false},
        {label:'Network',icon:'🌐',x:w*.6,y:h*.8,tx:w*.35,ty:h*.5,col:'#FBBC05',placed:false},
        {label:'Database',icon:'🗄️',x:w*.8,y:h*.8,tx:w*.65,ty:h*.5,col:'#EA4335',placed:false},
        {label:'Firebase',icon:'🔥',x:w*.3,y:h*.9,tx:w*.5,ty:h*.7,col:'#FF6D00',placed:false},
        {label:'IAM',icon:'🔐',x:w*.7,y:h*.9,tx:w*.5,ty:h*.12,col:'#9C27B0',placed:false},
      ];
      this.connections=[[0,2],[1,3],[2,4],[3,4],[0,5],[1,5]];
      this.blockTimer=0;
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(3,14,20,.2)';ctx.fillRect(0,0,w,h);
      const T=t*.001;
      // Place blocks one by one
      this.blockTimer++;
      this.blocks.forEach((b,i)=>{
        if(this.blockTimer>i*35)b.placed=true;
        const target=b.placed?{x:b.tx,y:b.ty}:{x:b.x,y:b.y};
        b.cx=(b.cx||b.x);b.cy=(b.cy||b.y);
        b.cx+=(target.x-b.cx)*.06;b.cy+=(target.y-b.cy)*.06;
        // Glow
        if(b.placed){
          const float=Math.sin(T*1.5+i)*.5;
          const bg=ctx.createRadialGradient(b.cx,b.cy+float,0,b.cx,b.cy+float,30);
          bg.addColorStop(0,b.col+'22');bg.addColorStop(1,b.col+'00');
          ctx.beginPath();ctx.arc(b.cx,b.cy+float,30,0,Math.PI*2);ctx.fillStyle=bg;ctx.fill();
          // Block card
          ctx.fillStyle=b.col+'22';ctx.strokeStyle=b.col+'77';ctx.lineWidth=1.5;
          ctx.beginPath();ctx.rect(b.cx-24,b.cy+float-20,48,40);ctx.fill();ctx.stroke();
          ctx.font='18px sans-serif';ctx.textAlign='center';ctx.fillText(b.icon,b.cx,b.cy+float+8);
          ctx.font='700 8px "DM Sans",sans-serif';ctx.fillStyle=b.col+'cc';
          ctx.fillText(b.label,b.cx,b.cy+float+28);
        }
      });
      // Draw connections between placed blocks
      this.connections.forEach(([a,b])=>{
        const ba=this.blocks[a],bb=this.blocks[b];
        if(!ba.placed||!bb.placed)return;
        ctx.beginPath();ctx.moveTo(ba.cx,ba.cy);ctx.lineTo(bb.cx,bb.cy);
        ctx.strokeStyle='rgba(52,168,83,.2)';ctx.lineWidth=1;ctx.setLineDash([4,6]);ctx.stroke();ctx.setLineDash([]);
        // Data packet
        const pp=((T*.4)%1);
        const px=ba.cx+(bb.cx-ba.cx)*pp,py=ba.cy+(bb.cy-ba.cy)*pp;
        ctx.beginPath();ctx.arc(px,py,3,0,Math.PI*2);ctx.fillStyle='rgba(52,168,83,.7)';ctx.fill();
      });
      if(this.blockTimer>this.blocks.length*35+30){this.blockTimer=0;this.blocks.forEach(b=>{b.placed=false;b.cx=b.x;b.cy=b.y;});}
    }
  },

  /* 13 · Firebase — Real-time database live sync */
  13: {
    bg:'#060100',
    init(ctx,w,h){
      this.devices=[
        {x:w*.12,y:h*.45,w:55,h:90,col:'#FF6D00',label:'Mobile',data:[],connected:true},
        {x:w*.4,y:h*.35,w:90,h:65,col:'#FBBC05',label:'Web App',data:[],connected:true},
        {x:w*.72,y:h*.45,w:55,h:90,col:'#EA4335',label:'Tablet',data:[],connected:true},
      ];
      this.dbX=w*.5;this.dbY=h*.85;
      this.packets=[];this.updateTimer=0;
      this.dbRecords=[{key:'users',val:128},{key:'messages',val:47},{key:'sessions',val:12}];
    },
    draw(ctx,w,h,t){
      ctx.fillStyle='rgba(6,1,0,.22)';ctx.fillRect(0,0,w,h);
      const T=t*.001;
      // Firebase DB node
      const dbR=28;
      const fg=ctx.createRadialGradient(this.dbX,this.dbY,0,this.dbX,this.dbY,dbR*2.5);
      fg.addColorStop(0,'rgba(255,109,0,.5)');fg.addColorStop(1,'rgba(255,109,0,0)');
      ctx.beginPath();ctx.arc(this.dbX,this.dbY,dbR,0,Math.PI*2);ctx.fillStyle=fg;ctx.fill();
      ctx.strokeStyle='rgba(255,109,0,.8)';ctx.lineWidth=2;ctx.stroke();
      ctx.font='16px sans-serif';ctx.textAlign='center';ctx.fillText('🔥',this.dbX,this.dbY+6);
      ctx.font='700 9px "JetBrains Mono",monospace';ctx.fillStyle='rgba(255,109,0,.7)';
      ctx.fillText('FIRESTORE',this.dbX,this.dbY+dbR+14);
      // DB records
      this.dbRecords.forEach((r,i)=>{
        this.updateTimer++;
        if(this.updateTimer%(40+i*15)===0)r.val+=Math.floor(Math.random()*3);
        const rx=this.dbX-60+i*44,ry=this.dbY-58;
        ctx.fillStyle='rgba(255,109,0,.15)';ctx.strokeStyle='rgba(255,109,0,.35)';ctx.lineWidth=1;
        ctx.beginPath();ctx.rect(rx-18,ry-10,36,22);ctx.fill();ctx.stroke();
        ctx.font='700 8px "JetBrains Mono",monospace';ctx.textAlign='center';
        ctx.fillStyle='rgba(255,180,0,.8)';ctx.fillText(r.val,rx,ry+5);
        ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillText(r.key,rx,ry+20);
      });
      // Device connections
      this.devices.forEach(d=>{
        const dcx=d.x+d.w/2,dcy=d.y+d.h/2;
        // Connection line
        ctx.beginPath();ctx.moveTo(dcx,dcy);ctx.lineTo(this.dbX,this.dbY);
        ctx.strokeStyle=d.col+'33';ctx.lineWidth=1.5;ctx.stroke();
        // Device outline
        ctx.fillStyle=d.col+'15';ctx.strokeStyle=d.col+'66';ctx.lineWidth=1.5;
        ctx.beginPath();ctx.rect(d.x,d.y,d.w,d.h);ctx.fill();ctx.stroke();
        ctx.font='700 9px "DM Sans",sans-serif';ctx.textAlign='center';
        ctx.fillStyle=d.col+'cc';ctx.fillText(d.label,dcx,d.y+d.h+14);
        // Live indicator
        const pulse=.5+.5*Math.sin(T*3+d.x*.01);
        ctx.beginPath();ctx.arc(d.x+d.w-8,d.y+8,4,0,Math.PI*2);
        ctx.fillStyle=\`rgba(52,168,83,\${pulse})\`;ctx.fill();
      });
      // Sync packets
      if(this.updateTimer%22===0){
        const dev=this.devices[Math.floor(Math.random()*3)];
        const toDb=Math.random()>.5;
        this.packets.push({
          x:toDb?dev.x+dev.w/2:this.dbX,
          y:toDb?dev.y+dev.h/2:this.dbY,
          tx:toDb?this.dbX:dev.x+dev.w/2,
          ty:toDb?this.dbY:dev.y+dev.h/2,
          p:0,col:dev.col,toDb
        });
      }
      this.packets=this.packets.filter(pk=>{
        pk.p+=.025;
        const x=pk.x+(pk.tx-pk.x)*pk.p,y=pk.y+(pk.ty-pk.y)*pk.p;
        const pg=ctx.createRadialGradient(x,y,0,x,y,7);
        pg.addColorStop(0,pk.col+'ee');pg.addColorStop(1,pk.col+'00');
        ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fillStyle=pg;ctx.fill();
        return pk.p<1;
      });
    }
  }
};
function showToolIntroScene(p, onDone){
  // Create overlay
  const ov = document.createElement('div');
  ov.id = 'toolIntroOv';
  ov.style.cssText = \`position:fixed;inset:0;z-index:825;display:flex;flex-direction:column;
    align-items:center;justify-content:center;overflow:hidden;
    background:\${SHOWCASE_SCENES_FIXED[p.num]?.bg||'#05080f'};\`;
  
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const content = document.createElement('div');
  content.style.cssText = 'position:relative;z-index:2;text-align:center;padding:2rem;max-width:600px;';
  content.innerHTML = \`
    <div style="font-size:5rem;margin-bottom:.8rem;animation:toolEmojiPop .6s .2s cubic-bezier(.34,1.56,.64,1) both;opacity:0;">
      \${p.emoji}
    </div>
    <div style="font-size:.5rem;letter-spacing:.3em;color:\${p.accent};text-transform:uppercase;
      font-weight:700;font-family:'JetBrains Mono',monospace;margin-bottom:.6rem;
      animation:toolFade .5s .5s ease both;opacity:0;">
      Workshop \${p.num} · \${p.date}
    </div>
    <div style="font-family:'Playfair Display',serif;font-weight:900;
      font-size:clamp(2rem,6vw,4rem);color:#fff;line-height:1;margin-bottom:.5rem;
      background:linear-gradient(135deg,#fff 0%,\${p.accent} 45%,#FBBC05 100%);
      -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
      filter:drop-shadow(0 0 30px \${p.accent}88);
      animation:toolNameIn .8s .7s cubic-bezier(.34,1.56,.64,1) both;opacity:0;">
      \${p.name}
    </div>
    <div style="font-size:.65rem;letter-spacing:.22em;color:\${p.accent}cc;text-transform:uppercase;
      font-weight:600;font-family:'DM Sans',sans-serif;margin-bottom:1.2rem;
      animation:toolFade .5s .9s ease both;opacity:0;">
      \${p.topic}
    </div>
    <div style="display:flex;gap:.4rem;flex-wrap:wrap;justify-content:center;margin-bottom:1rem;
      animation:toolFade .5s 1.1s ease both;opacity:0;">
      \${p.tags.map(t=>\`<span style="padding:.22rem .7rem;border-radius:50px;border:1px solid \${p.accent}55;
        color:\${p.accent};background:\${p.accent}18;font-size:.44rem;font-weight:700;
        letter-spacing:.1em;text-transform:uppercase;">\${t}</span>\`).join('')}
    </div>
    <div style="font-style:italic;font-size:clamp(.6rem,1.5vw,.82rem);color:rgba(255,255,255,.45);
      line-height:1.75;max-width:440px;margin:0 auto;
      animation:toolFade .6s 1.3s ease both;opacity:0;">
      \${p.quote}
    </div>
    <div id="toolTimer" style="margin-top:1.4rem;width:200px;height:3px;background:rgba(255,255,255,.1);
      border-radius:3px;overflow:hidden;margin-left:auto;margin-right:auto;
      animation:toolFade .4s 1.5s ease both;opacity:0;">
      <div id="toolTimerBar" style="height:100%;width:100%;border-radius:3px;
        background:linear-gradient(90deg,\${p.accent},#FBBC05);
        transform-origin:left;transition:transform 4.5s linear;"></div>
    </div>
  \`;
  
  // Add keyframes
  if(!document.getElementById('toolIntroStyle')){
    const st = document.createElement('style');
    st.id = 'toolIntroStyle';
    st.textContent = \`
      @keyframes toolEmojiPop{from{opacity:0;transform:scale(.1) rotate(-20deg)}to{opacity:1;transform:scale(1) rotate(0)}}
      @keyframes toolNameIn{from{opacity:0;transform:scale(.5) translateY(20px)}to{opacity:1;transform:scale(1) translateY(0)}}
      @keyframes toolFade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    \`;
    document.head.appendChild(st);
  }
  
  ov.appendChild(canvas);
  ov.appendChild(content);
  document.body.appendChild(ov);
  
  // Run canvas animation: for Merzougui (3) use GOOGLE_FLOW_SCENE, else TOOL_INTRO_SCENES → SHOWCASE_SCENES_FIXED → TOPIC_SCENES
  const scene = (p.num === 3 && typeof GOOGLE_FLOW_SCENE !== 'undefined') ? GOOGLE_FLOW_SCENE
    : (TOOL_INTRO_SCENES && TOOL_INTRO_SCENES[p.num]) || (SHOWCASE_SCENES_FIXED && SHOWCASE_SCENES_FIXED[p.num]) || (typeof TOPIC_SCENES !== 'undefined' && TOPIC_SCENES[p.num]);
  const ctx = canvas.getContext('2d');
  let rafId = null, running = true;
  if(scene && scene.init && scene.draw){
    if(scene.init) scene.init(ctx, canvas.width, canvas.height);
    (function loop(ts){
      if(!running) return;
      scene.draw(ctx, canvas.width, canvas.height, ts);
      rafId = requestAnimationFrame(loop);
    })(0);
  }
  
  // Keep this intro short so card click feels responsive
  const INTRO_DWELL_MS = 1400;

  // Start timer bar shrink after brief delay
  setTimeout(()=>{
    const bar = document.getElementById('toolTimerBar');
    if(bar){
      const timerAnimMs = Math.max(350, INTRO_DWELL_MS - 260);
      bar.style.transition = \`transform \${timerAnimMs}ms linear\`;
    }
    if(bar) bar.style.transform = 'scaleX(0)';
  }, 200);
  
  // Sound
  topicArrivalSound(p);
  
  setTimeout(()=>{
    running = false;
    if(rafId) cancelAnimationFrame(rafId);
    ov.style.transition = 'opacity .6s ease';
    ov.style.opacity = '0';
    setTimeout(()=>{
      ov.remove();
      if(onDone) onDone();
    }, 620);
  }, INTRO_DWELL_MS);
}
/* ════════════════════════════════════════════
   FLOW REWIRING — wire scenes into the flow
════════════════════════════════════════════ */

// Modified openEntryCurtains — after curtains open, show Code scene then Speaker scene
const _origOpenEntryCurtains = openEntryCurtains;
// We patch after definition via override approach:
// (see patched openEntryCurtains below — replaces function defined earlier)

/* ══════════════════════════════════════════
   BUILD PRESENTER CARDS
══════════════════════════════════════════ */
function buildPresenterCards(){
  const grid = document.getElementById('psGrid');
  grid.innerHTML = '';
  PRESENTERS.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'ps-card';
    card.style.setProperty('--ps-accent', p.accent);
    card.style.setProperty('--ps-glow',   p.glow);
    card.style.transitionDelay = (i * 55) + 'ms';
    card.innerHTML = \`
      <div class="ps-card-shine"></div>
      <div class="ps-wnum">\${p.num}</div>
      <span class="ps-emoji">\${p.emoji}</span>
      <div class="ps-pname">\${p.name}</div>
      <div class="ps-topic">\${p.topic}</div>
      <div class="ps-date">\${p.date}</div>
      <div class="ps-cta-hint">
        Celebrate
        <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M2 5h6M6 3l2 2-2 2"/>
        </svg>
      </div>\`;
    card.addEventListener('click', () => {
      console.log('card clicked for presenter:', p.name);
      openPresenterCelebWithTopic(p);
    });
    grid.appendChild(card);
  });
}

/* ══════════════════════════════════════════
   SHOW PRESENTERS SCENE
══════════════════════════════════════════ */
function showPresentersScene(onDone){
  buildPresenterCards();
  const sc = document.getElementById('presentersScene');
  sc.classList.add('active');
  sc._onDone = onDone;
  wireVisualEnhancements();
  if(!sc.dataset.scrollBound){
    sc.dataset.scrollBound='1';
    sc.addEventListener('scroll', function() {
      const den = (this.scrollHeight - this.clientHeight) || 1;
      const prog = this.scrollTop / den;
      const bar = document.getElementById('scrollProgress');
      if(bar) bar.style.transform = \`scaleX(\${Math.max(0,Math.min(1,prog))})\`;
    });
  }

  // Presenter scene arrival sound — G major swell
  [392,494,587,784].forEach((f,i)=>chime(f,.05+i*.14,.18,i%2===0?.38:-.38));
  bass(98,.8,.2,.05);
  setTimeout(()=>{ audioPad([196,247,294,392],3,.06); }, 400);

  setTimeout(()=>{
    document.getElementById('psHeader').classList.add('v');
  }, 200);

  // Stagger cards in
  const cards = document.querySelectorAll('.ps-card');
  cards.forEach((c,i) => setTimeout(() => {
    c.classList.add('v');
    if(i % 4 === 0) chime([392,494,587,784][Math.floor(i/4)%4], 0, .07, (Math.random()-.5)*.5);
  }, 300 + i * 60));

  // Show CTA button after all cards
  setTimeout(()=>{
    document.getElementById('psMainBtn').classList.add('v');
  }, 300 + cards.length * 60 + 400);
}

/* ══════════════════════════════════════════
   PRESENTER CELEB OVERLAY
══════════════════════════════════════════ */
let _pcCanvas, _pcCtx, _pcParts=[], _pcRun=false;

function openPresenterCeleb(p){
  console.log('openPresenterCeleb called for:', p.name);
  ga(); // unlock audio
  const el = document.getElementById('presenterCeleb');
  
  if(!el) {
    console.error('presenterCeleb element not found');
    return;
  }

  // Style background glow orb
  const glow = document.getElementById('pcGlowOrb');
  if(glow) glow.style.background = \`radial-gradient(circle,\${p.glow} 0%,transparent 70%)\`;

  // Set dynamic color on slide button
  el.style.background = \`radial-gradient(ellipse 80% 60% at 50% 40%,rgba(13,18,30,.98) 0%,#05080f 100%)\`;

  // Badge
  const badge = document.getElementById('pcBadge');
  badge.textContent = \`Workshop \${p.num} · \${p.date}\`;
  badge.style.color = p.accent;
  badge.style.borderColor = p.accent + '55';
  badge.style.background = p.glow;

  // Emoji
  document.getElementById('pcEmoji').textContent = p.emoji;
  document.getElementById('pcEmoji').style.filter = \`drop-shadow(0 0 24px \${p.accent})\`;

  // Topic
  const topicEl = document.getElementById('pcTopic');
  topicEl.textContent = p.topic;
  topicEl.style.color = p.accent + 'cc';
  topicEl.style.letterSpacing = '.22em';

  // Name gradient
  const nameEl = document.getElementById('pcName');
  nameEl.textContent = p.name;
  nameEl.style.background = \`linear-gradient(135deg,#fff 0%,\${p.accent} 45%,#fff 60%,#FBBC05 100%)\`;
  nameEl.style.webkitBackgroundClip = 'text';
  nameEl.style.backgroundClip = 'text';
  nameEl.style.webkitTextFillColor = 'transparent';
  nameEl.style.filter = \`drop-shadow(0 0 28px \${p.accent}88)\`;

  // Date
  document.getElementById('pcDate').textContent = p.date;

  // Divider color
  const line = document.getElementById('pcLine');
  line.style.background = \`linear-gradient(90deg,transparent,\${p.accent},#FBBC05,transparent)\`;

  // Tags
  const tagsEl = document.getElementById('pcTags');
  tagsEl.innerHTML = p.tags.map(t =>
    \`<span class="pc-tag" style="color:\${p.accent};border-color:\${p.accent}55;background:\${p.glow}">\${t}</span>\`
  ).join('');

  // Quote
  document.getElementById('pcQuote').textContent = p.quote;

  // Slides button
  const slidesBtn = document.getElementById('pcSlidesBtn');
  slidesBtn.href = p.slides;
  slidesBtn.style.background = \`linear-gradient(135deg,\${p.accent},\${p.accent}cc)\`;
  slidesBtn.style.boxShadow = \`0 6px 28px \${p.glow}\`;

  // Reset animation classes
  ['pcBadge','pcEmoji','pcTopic','pcName','pcDate','pcLine','pcTags','pcQuote','pcActions']
    .forEach(id => document.getElementById(id).classList.remove('pv'));

  // Show overlay
  el.classList.add('active');

  // Init canvas
  _pcCanvas = document.getElementById('pcCanvas');
  _pcCtx = _pcCanvas.getContext('2d');
  _pcCanvas.width = window.innerWidth;
  _pcCanvas.height = window.innerHeight;
  _pcRun = true;
  runPcCanvas(p.accent);

  // Sound — unique per topic color feel
  presenterCelebSound(p);

  // Staggered reveals
  const reveals = ['pcBadge','pcEmoji','pcTopic','pcName','pcDate','pcLine','pcTags','pcQuote','pcActions'];
  reveals.forEach((id, i) => setTimeout(()=>{
    document.getElementById(id).classList.add('pv');
  }, 100 + i * 140));
}

function closePresenterCeleb(){
  _pcRun = false;
  _pcParts = [];
  const el = document.getElementById('presenterCeleb');
  el.style.transition = 'opacity .4s ease';
  el.style.opacity = '0';
  setTimeout(()=>{
    el.classList.remove('active');
    el.style.opacity = '';
    el.style.transition = '';
    ['pcBadge','pcEmoji','pcTopic','pcName','pcDate','pcLine','pcTags','pcQuote','pcActions']
      .forEach(id => document.getElementById(id).classList.remove('pv'));
    
    // Re-show presenters scene
    const psScene = document.getElementById('presentersScene');
    psScene.classList.add('active');
    psScene.style.opacity = '1';
    psScene.style.transition = '';
    // Re-trigger card animations
    document.querySelectorAll('.ps-card').forEach(card => card.classList.add('v'));
    document.getElementById('psHeader').classList.add('v');
  }, 420);
  // small chime on close
  chime(392, 0, .08, -.3); chime(294, .1, .06, .3);
}

/* ── Particle canvas for each presenter (color-tinted) ── */
function runPcCanvas(accentHex){
  if(!_pcRun){ _pcCtx.clearRect(0,0,_pcCanvas.width,_pcCanvas.height); return; }
  _pcCanvas.width = window.innerWidth; _pcCanvas.height = window.innerHeight;
  const cx = _pcCanvas.width/2, cy = _pcCanvas.height/2;
  _pcCtx.clearRect(0,0,_pcCanvas.width,_pcCanvas.height);

  // Spawn rising sparks
  if(Math.random() > .55){
    _pcParts.push({
      x: cx + (Math.random()-.5)*500,
      y: cy + (Math.random()-.5)*300,
      vx: (Math.random()-.5)*.5,
      vy: -Math.random()*1.8-.4,
      life: 1, sz: 1.5+Math.random()*2,
      c: accentHex
    });
  }
  for(let i=_pcParts.length-1; i>=0; i--){
    const p = _pcParts[i];
    p.x += p.vx; p.y += p.vy; p.life -= .006;
    if(p.life <= 0){ _pcParts.splice(i,1); continue; }
    _pcCtx.beginPath();
    _pcCtx.arc(p.x, p.y, p.sz*p.life, 0, Math.PI*2);
    _pcCtx.fillStyle = p.c + Math.floor(p.life*180).toString(16).padStart(2,'0');
    _pcCtx.fill();
  }
  requestAnimationFrame(()=> runPcCanvas(accentHex));
}

/* ── Unique sound based on presenter ── */
function presenterCelebSound(p){
  const n = p.num;
  // Each presenter gets a distinct harmonic color based on their number
  const rootFreqs = [196,220,247,261,294,330,349,392,440,494,523,587,659];
  const root = rootFreqs[(n-1) % rootFreqs.length];
  // Burst entrance
  kick(0, .7); clap(0, .45);
  bass(root/2, 1.8, .28, .05);
  audioPad([root, root*1.25, root*1.5, root*2], 3, .07, .1);
  // Ascending chime melody
  [root, root*1.25, root*1.5, root*2, root*2.5].forEach((f,i)=>
    chime(f, .1+i*.12, .18, i%2===0?.38:-.38)
  );
  crackle(.05, .2); crackle(.3, .16);
  cheer(.2, .32);
  // Confetti burst
  for(let i=0;i<60;i++) confPieces.push(new CP(
    window.innerWidth/2+(Math.random()-.5)*300,
    window.innerHeight/2+(Math.random()-.5)*200
  ));
  if(!confRunning){
    confC.style.opacity='1'; confRunning=true;
    (function loop(){
      if(!confRunning){confCtx.clearRect(0,0,confW,confH);return;}
      confCtx.clearRect(0,0,confW,confH);
      confPieces.forEach(p=>{p.upd();p.drw(confCtx);});
      requestAnimationFrame(loop);
    })();
    setTimeout(()=>{confRunning=false;},6000);
  }
}

/* ══════════════════════════════════════════
   FLOW: presenter scene → main celebration
══════════════════════════════════════════ */
function startMainCelebFlow(){
  const onDone = document.getElementById('presentersScene')._onDone;
  const wipe = document.getElementById('sceneWipe');
  wipe.classList.add('wipe-in');
  setTimeout(()=>{
    const sc = document.getElementById('presentersScene');
    sc.classList.remove('active');
    document.querySelectorAll('.ps-card').forEach(c => c.classList.remove('v'));
    document.getElementById('psHeader').classList.remove('v');
    document.getElementById('psMainBtn').classList.remove('v');
    wipe.classList.add('wipe-out');
    setTimeout(()=>{ wipe.classList.remove('wipe-in','wipe-out'); }, 500);
    if(onDone) onDone();
  }, 450);
}

/* ═══════════════════════════════════════════════════════════
   TOPIC SCENE SYSTEM — 13 unique canvas animations
═══════════════════════════════════════════════════════════ */

let _tsCanvas, _tsCtx, _tsW, _tsH;
let _tsRunning = false, _tsRafId = null, _tsPresenter = null, _tsOnNext = null;

/* ── Each topic gets its own draw function ── */
const TOPIC_SCENES = {

  /* 1 · Google Labs — Molecular bubbles */
  1: {
    bg: '#060d1a',
    accent: '#4285F4',
    init(ctx, w, h) {
      this.nodes = Array.from({length: 22}, () => ({
        x: Math.random()*w, y: Math.random()*h,
        r: 18+Math.random()*28, vx:(Math.random()-.5)*.55, vy:(Math.random()-.5)*.55,
        phase: Math.random()*Math.PI*2, col: ['#4285F4','#34A853','#FBBC05','#EA4335'][Math.floor(Math.random()*4)]
      }));
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(6,13,26,.18)'; ctx.fillRect(0,0,w,h);
      const nodes = this.nodes;
      for(let i=0;i<nodes.length;i++) for(let j=i+1;j<nodes.length;j++){
        const dx=nodes[j].x-nodes[i].x, dy=nodes[j].y-nodes[i].y, d=Math.sqrt(dx*dx+dy*dy);
        if(d<150){ ctx.beginPath(); ctx.moveTo(nodes[i].x,nodes[i].y); ctx.lineTo(nodes[j].x,nodes[j].y);
          ctx.strokeStyle=\`rgba(66,133,244,\${.18*(1-d/150)})\`; ctx.lineWidth=.8; ctx.stroke(); }
      }
      nodes.forEach(n => {
        n.x+=n.vx; n.y+=n.vy; if(n.x<0||n.x>w)n.vx*=-1; if(n.y<0||n.y>h)n.vy*=-1;
        const pulse = .7+.3*Math.sin(t*.002+n.phase);
        ctx.beginPath(); ctx.arc(n.x,n.y,n.r*pulse,0,Math.PI*2);
        const g = ctx.createRadialGradient(n.x-n.r*.3,n.y-n.r*.3,0, n.x,n.y,n.r*pulse);
        g.addColorStop(0, n.col+'44'); g.addColorStop(1, n.col+'08');
        ctx.fillStyle=g; ctx.fill();
        ctx.beginPath(); ctx.arc(n.x,n.y,n.r*pulse,0,Math.PI*2);
        ctx.strokeStyle=n.col+'66'; ctx.lineWidth=1; ctx.stroke();
      });
    }
  },

  /* 2 · Google Stitch — Weaving silk threads */
  2: {
    bg: '#0d0608',
    accent: '#EA4335',
    init(ctx, w, h) {
      this.threads = Array.from({length: 18}, (_, i) => ({
        phase: (i/18)*Math.PI*2, speed: .4+Math.random()*.6,
        amp: 40+Math.random()*80, freq: .008+Math.random()*.006,
        col: ['#EA4335','#FBBC05','#4285F4','#34A853','#ff6d00'][i%5], width: 1+Math.random()*1.5
      }));
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(13,6,8,.22)'; ctx.fillRect(0,0,w,h);
      this.threads.forEach(th => {
        ctx.beginPath();
        for(let x=0; x<=w; x+=4){
          const y = h/2 + Math.sin(x*th.freq + t*.001*th.speed + th.phase)*th.amp
                       + Math.cos(x*th.freq*.5 + t*.0008 + th.phase)*th.amp*.4;
          x===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
        }
        const alpha = .35+.25*Math.sin(t*.001+th.phase);
        ctx.strokeStyle = th.col+Math.floor(alpha*255).toString(16).padStart(2,'0');
        ctx.lineWidth = th.width; ctx.stroke();
      });
      if(Math.random()>.92){
        const sx=Math.random()*w, sy=h*.3+Math.random()*h*.4;
        ctx.beginPath(); ctx.arc(sx,sy,2,0,Math.PI*2);
        ctx.fillStyle='rgba(255,255,255,.7)'; ctx.fill();
      }
    }
  },

  /* 3 · Google Flow — Liquid particle streams */
  3: {
    bg: '#05100d',
    accent: '#FBBC05',
    init(ctx, w, h) {
      this.particles = Array.from({length: 200}, () => this.spawn(w,h));
      this.time = 0;
    },
    spawn(w,h){
      return { x:Math.random()*w, y:Math.random()*h, size:.8+Math.random()*2.5,
        speed:.3+Math.random()*1.2, angle:0, life:Math.random(), maxLife:1,
        col:['#FBBC05','#FFA000','#4285F4','#34A853'][Math.floor(Math.random()*4)] };
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(5,16,13,.14)'; ctx.fillRect(0,0,w,h);
      this.time = t*.001;
      this.particles.forEach((p,i) => {
        const angle = Math.sin(p.x*.008 + this.time*.6)*Math.PI
                    + Math.cos(p.y*.008 + this.time*.4)*Math.PI*.5;
        p.x += Math.cos(angle)*p.speed; p.y += Math.sin(angle)*p.speed;
        p.life += .008;
        if(p.life>p.maxLife||p.x<0||p.x>w||p.y<0||p.y>h) this.particles[i]=this.spawn(w,h);
        const a = Math.sin(p.life/p.maxLife*Math.PI)*.7;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fillStyle = p.col+Math.floor(a*255).toString(16).padStart(2,'0'); ctx.fill();
      });
    }
  },

  /* 4 · Google Opal — Prismatic rotating gem */
  4: {
    bg: '#080c10',
    accent: '#34A853',
    init(ctx, w, h) {
      this.rays = Array.from({length: 24}, (_,i) => ({
        angle: (i/24)*Math.PI*2, len: 80+Math.random()*180,
        width: 1+Math.random()*2,
        col: \`hsl(\${i*15},100%,65%)\`, speed: (Math.random()-.5)*.008
      }));
      this.facets = [];
      for(let i=0;i<6;i++) this.facets.push({
        angle: (i/6)*Math.PI*2, dist: 55+Math.random()*30,
        col: \`hsl(\${i*60},100%,55%)\`, size: 28+Math.random()*18
      });
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(8,12,16,.2)'; ctx.fillRect(0,0,w,h);
      const cx=w/2, cy=h/2, T=t*.001;
      this.rays.forEach(r => {
        r.angle += r.speed;
        ctx.save(); ctx.translate(cx,cy); ctx.rotate(r.angle);
        const g = ctx.createLinearGradient(0,0,r.len,0);
        g.addColorStop(0, r.col+'88'); g.addColorStop(1, r.col+'00');
        ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(r.len,0);
        ctx.strokeStyle=g; ctx.lineWidth=r.width; ctx.stroke(); ctx.restore();
      });
      ctx.save(); ctx.translate(cx,cy); ctx.rotate(T*.5);
      const facetCount=8;
      for(let i=0;i<facetCount;i++){
        const a=(i/facetCount)*Math.PI*2, na=((i+1)/facetCount)*Math.PI*2;
        const r=55+15*Math.sin(T*2+i);
        ctx.beginPath(); ctx.moveTo(0,0);
        ctx.lineTo(Math.cos(a)*r, Math.sin(a)*r);
        ctx.lineTo(Math.cos(na)*r, Math.sin(na)*r);
        ctx.closePath();
        const hue=(i/facetCount)*360+T*40;
        ctx.fillStyle=\`hsla(\${hue},90%,62%,\${.18+.08*Math.sin(T+i)})\`;
        ctx.fill();
        ctx.strokeStyle=\`hsla(\${hue},100%,80%,.3)\`; ctx.lineWidth=.8; ctx.stroke();
      }
      const cg = ctx.createRadialGradient(0,0,0,0,0,50);
      cg.addColorStop(0,'rgba(255,255,255,.25)'); cg.addColorStop(1,'rgba(52,168,83,0)');
      ctx.beginPath(); ctx.arc(0,0,50,0,Math.PI*2); ctx.fillStyle=cg; ctx.fill();
      ctx.restore();
    }
  },

  /* 5 · NotebookLM — Pages & floating text */
  5: {
    bg: '#080c18',
    accent: '#4285F4',
    init(ctx, w, h) {
      this.lines = Array.from({length: 30}, () => ({
        x: Math.random()*w*.7 + w*.15, y: Math.random()*h,
        width: 60+Math.random()*160, opacity: 0, targetOp: Math.random()*.5+.1,
        vy: -.2-Math.random()*.3, col: ['#4285F4','#34A853','#FBBC05','#EA4335'][Math.floor(Math.random()*4)]
      }));
      this.pages = Array.from({length: 3}, (_,i) => ({
        x: w*.25+i*w*.2, y: h*.35, w: 90, h: 115,
        rot: (i-1)*.12, phase: i*1.2
      }));
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(8,12,24,.16)'; ctx.fillRect(0,0,w,h);
      this.pages.forEach((pg, i) => {
        const float = Math.sin(t*.001+pg.phase)*10;
        ctx.save(); ctx.translate(pg.x, pg.y+float); ctx.rotate(pg.rot+Math.sin(t*.0008+i)*.04);
        ctx.shadowColor='rgba(66,133,244,.3)'; ctx.shadowBlur=20;
        ctx.fillStyle='rgba(13,20,40,.85)'; ctx.strokeStyle='rgba(66,133,244,.3)'; ctx.lineWidth=1;
        ctx.beginPath(); ctx.roundRect(-pg.w/2,-pg.h/2,pg.w,pg.h,8); ctx.fill(); ctx.stroke();
        for(let l=0;l<6;l++){
          const ly=-pg.h/2+16+l*15, lw=(l===0?pg.w*.5:pg.w*.75+Math.sin(l*1.3)*.1*pg.w)*.85;
          ctx.beginPath(); ctx.moveTo(-pg.w/2+8,ly); ctx.lineTo(-pg.w/2+8+lw,ly);
          ctx.strokeStyle=\`rgba(\${l===0?'66,133,244':'100,120,180'},.\${l===0?'7':'3'})\`; ctx.lineWidth=l===0?2:1; ctx.stroke();
        }
        ctx.restore();
      });
      this.lines.forEach(l => {
        l.y += l.vy; l.opacity += (l.targetOp-l.opacity)*.04;
        if(l.y < -10) { l.y=h+10; l.opacity=0; l.width=60+Math.random()*160; }
        ctx.beginPath(); ctx.moveTo(l.x, l.y); ctx.lineTo(l.x+l.width, l.y);
        ctx.strokeStyle=l.col+Math.floor(l.opacity*255).toString(16).padStart(2,'0');
        ctx.lineWidth=1.5; ctx.stroke();
      });
    }
  },

  /* 6 · Google AI Studio — Gemini neural pulse */
  6: {
    bg: '#0a0610',
    accent: '#EA4335',
    init(ctx, w, h) {
      this.nodes = [];
      const layers = [5,7,5];
      layers.forEach((count, li) => {
        for(let n=0;n<count;n++){
          this.nodes.push({
            x: w*.25+li*(w*.25), y: h*.2+(n-(count-1)/2)*(h*.12),
            layer: li, idx: n, pulse: Math.random()*Math.PI*2, active: 0
          });
        }
      });
      this.signals = [];
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(10,6,16,.18)'; ctx.fillRect(0,0,w,h);
      const T=t*.001;
      if(Math.random()>.965){
        const src=this.nodes.filter(n=>n.layer===0)[Math.floor(Math.random()*5)];
        this.signals.push({x:src.x,y:src.y,tx:0,layer:0,progress:0,
          col:['#EA4335','#4285F4','#FBBC05','#34A853'][Math.floor(Math.random()*4)]});
      }
      this.nodes.forEach(a => {
        this.nodes.filter(b=>b.layer===a.layer+1).forEach(b => {
          ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.strokeStyle=\`rgba(100,100,200,\${.06+.04*Math.sin(T+a.pulse)})\`; ctx.lineWidth=.8; ctx.stroke();
        });
      });
      this.signals = this.signals.filter(s => {
        const targets = this.nodes.filter(n=>n.layer===s.layer+1);
        if(!targets.length) return false;
        const tgt = targets[Math.floor(Math.random()*targets.length)];
        s.progress += .04; const p=Math.min(s.progress,1);
        const cx=s.x+(tgt.x-s.x)*p, cy=s.y+(tgt.y-s.y)*p;
        ctx.beginPath(); ctx.arc(cx,cy,3.5,0,Math.PI*2);
        const sg=ctx.createRadialGradient(cx,cy,0,cx,cy,7);
        sg.addColorStop(0,s.col+'ff'); sg.addColorStop(1,s.col+'00');
        ctx.fillStyle=sg; ctx.fill();
        if(p>=1){ s.x=tgt.x; s.y=tgt.y; s.layer++; s.progress=0; tgt.active=1; }
        return s.layer<3;
      });
      this.nodes.forEach(n => {
        n.active*=.92;
        const r=8+4*Math.sin(T*2+n.pulse), glow=n.active>.1?n.active:0;
        const ng=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,r*2);
        const col=n.layer===0?'#EA4335':n.layer===1?'#4285F4':'#34A853';
        ng.addColorStop(0,col+'cc'); ng.addColorStop(1,col+'00');
        if(glow){ ctx.beginPath(); ctx.arc(n.x,n.y,r*3,0,Math.PI*2); ctx.fillStyle=col+Math.floor(glow*80).toString(16).padStart(2,'0'); ctx.fill(); }
        ctx.beginPath(); ctx.arc(n.x,n.y,r,0,Math.PI*2);
        ctx.fillStyle=ng; ctx.fill();
        ctx.beginPath(); ctx.arc(n.x,n.y,r,0,Math.PI*2);
        ctx.strokeStyle=col+'88'; ctx.lineWidth=1; ctx.stroke();
      });
    }
  },

  /* 7 · Google Hardware — Circuit board traces */
  7: {
    bg: '#040e08',
    accent: '#FBBC05',
    init(ctx, w, h) {
      const GRID=40;
      this.traces = [];
      for(let i=0;i<60;i++){
        const sx=Math.floor(Math.random()*(w/GRID))*GRID;
        const sy=Math.floor(Math.random()*(h/GRID))*GRID;
        const seg=[{x:sx,y:sy}];
        let cx=sx,cy=sy;
        for(let s=0;s<6+Math.floor(Math.random()*8);s++){
          const dir=Math.floor(Math.random()*4);
          cx+=([GRID,-GRID,0,0][dir]); cy+=([0,0,GRID,-GRID][dir]);
          if(cx<0||cx>w||cy<0||cy>h) break;
          seg.push({x:cx,y:cy});
        }
        if(seg.length>2) this.traces.push({
          seg, progress:0, speed:.008+Math.random()*.012,
          col:['#FBBC05','#4285F4','#34A853','#EA4335'][Math.floor(Math.random()*4)],
          glow: Math.random()>.6, width:.8+Math.random()
        });
      }
      this.vias = Array.from({length:30},()=>({
        x:Math.floor(Math.random()*(w/GRID))*GRID,
        y:Math.floor(Math.random()*(h/GRID))*GRID,
        pulse:Math.random()*Math.PI*2
      }));
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(4,14,8,.22)'; ctx.fillRect(0,0,w,h);
      const T=t*.001;
      this.traces.forEach(tr => {
        tr.progress=Math.min(1,tr.progress+tr.speed);
        const totalLen=tr.seg.length-1, drawn=tr.progress*totalLen;
        ctx.beginPath(); ctx.moveTo(tr.seg[0].x,tr.seg[0].y);
        for(let s=1;s<=Math.floor(drawn);s++) ctx.lineTo(tr.seg[s].x,tr.seg[s].y);
        if(drawn>Math.floor(drawn)&&tr.seg[Math.ceil(drawn)]){
          const frac=drawn-Math.floor(drawn), a=tr.seg[Math.floor(drawn)], b=tr.seg[Math.ceil(drawn)];
          ctx.lineTo(a.x+(b.x-a.x)*frac, a.y+(b.y-a.y)*frac);
        }
        if(tr.glow){ ctx.shadowColor=tr.col; ctx.shadowBlur=6; }
        ctx.strokeStyle=tr.col+'cc'; ctx.lineWidth=tr.width; ctx.stroke();
        ctx.shadowBlur=0;
        if(tr.progress>=1) { tr.progress=0; tr.speed=.008+Math.random()*.012; }
      });
      this.vias.forEach(v => {
        const pulse=.5+.5*Math.sin(T*3+v.pulse);
        ctx.beginPath(); ctx.arc(v.x,v.y,3+pulse,0,Math.PI*2);
        ctx.fillStyle=\`rgba(251,188,5,\${.15+.2*pulse})\`; ctx.fill();
        ctx.beginPath(); ctx.arc(v.x,v.y,1.5,0,Math.PI*2);
        ctx.fillStyle='rgba(251,188,5,.8)'; ctx.fill();
      });
    }
  },

  /* 8 · Google Workspaces — Orbiting doc icons */
  8: {
    bg: '#060c10',
    accent: '#34A853',
    init(ctx, w, h) {
      const ICONS=['📄','📊','📅','📧','💬','📁','🎥','📝'];
      this.orbs = ICONS.map((icon,i)=>({
        icon, angle:(i/ICONS.length)*Math.PI*2,
        r:100+Math.floor(i/4)*70, speed:(.003+.002*(i%3))*(i%2===0?1:-1),
        size:18+Math.random()*10, phase:Math.random()*Math.PI*2,
        col:['#34A853','#4285F4','#FBBC05','#EA4335'][i%4]
      }));
      this.particles=[];
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(6,12,16,.17)'; ctx.fillRect(0,0,w,h);
      const cx=w/2, cy=h/2, T=t*.001;
      [100,170].forEach(r=>{
        ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2);
        ctx.strokeStyle='rgba(52,168,83,.07)'; ctx.lineWidth=.8; ctx.stroke();
      });
      const hg=ctx.createRadialGradient(cx,cy,0,cx,cy,60);
      hg.addColorStop(0,'rgba(52,168,83,.12)'); hg.addColorStop(1,'rgba(52,168,83,0)');
      ctx.beginPath(); ctx.arc(cx,cy,60,0,Math.PI*2); ctx.fillStyle=hg; ctx.fill();
      ctx.save(); ctx.font='bold 28px sans-serif'; ctx.textAlign='center';
      ctx.textBaseline='middle'; ctx.fillStyle='rgba(255,255,255,.18)';
      ctx.fillText('G',cx,cy); ctx.restore();
      this.orbs.forEach(orb=>{
        orb.angle+=orb.speed;
        const ox=cx+Math.cos(orb.angle)*orb.r, oy=cy+Math.sin(orb.angle)*orb.r;
        const float=Math.sin(T*2+orb.phase)*4;
        ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(ox,oy+float);
        ctx.strokeStyle=orb.col+'22'; ctx.lineWidth=.6; ctx.stroke();
        ctx.save(); ctx.translate(ox,oy+float);
        const bg=ctx.createRadialGradient(0,0,0,0,0,orb.size);
        bg.addColorStop(0,orb.col+'28'); bg.addColorStop(1,orb.col+'05');
        ctx.beginPath(); ctx.arc(0,0,orb.size,0,Math.PI*2);
        ctx.fillStyle=bg; ctx.fill();
        ctx.strokeStyle=orb.col+'44'; ctx.lineWidth=.8; ctx.stroke();
        ctx.font=\`\${orb.size}px sans-serif\`; ctx.textAlign='center';
        ctx.textBaseline='middle'; ctx.fillText(orb.icon,0,1);
        ctx.restore();
      });
    }
  },

  /* 9 · TensorFlow — Data flowing through layers */
  9: {
    bg: '#080c18',
    accent: '#4285F4',
    init(ctx, w, h) {
      const layerSizes=[4,6,8,6,4];
      this.layers=layerSizes.map((count,li)=>({
        x:w*.15+li*(w*.18), nodes:Array.from({length:count},(_,ni)=>({
          y:h*.5+(ni-(count-1)/2)*(h*.1), activation:Math.random(), phase:Math.random()*Math.PI*2
        }))
      }));
      this.dataFlows=[];
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(8,12,24,.16)'; ctx.fillRect(0,0,w,h);
      const T=t*.001;
      if(Math.random()>.97){
        const ln=this.layers[0], node=ln.nodes[Math.floor(Math.random()*ln.nodes.length)];
        this.dataFlows.push({layerIdx:0, nodeIdx:ln.nodes.indexOf(node),
          x:ln.x, y:node.y, progress:0,
          col:['#4285F4','#34A853','#FBBC05','#EA4335'][Math.floor(Math.random()*4)]});
      }
      this.layers.forEach((layer,li)=>{
        if(li>=this.layers.length-1) return;
        const next=this.layers[li+1];
        layer.nodes.forEach(a=>{ next.nodes.forEach(b=>{
          ctx.beginPath(); ctx.moveTo(layer.x,a.y); ctx.lineTo(next.x,b.y);
          ctx.strokeStyle='rgba(66,133,244,.05)'; ctx.lineWidth=.6; ctx.stroke();
        });});
      });
      this.dataFlows=this.dataFlows.filter(df=>{
        const curLayer=this.layers[df.layerIdx], nextLayer=this.layers[df.layerIdx+1];
        if(!nextLayer) return false;
        const nextNode=nextLayer.nodes[Math.floor(Math.random()*nextLayer.nodes.length)];
        df.progress+=.05;
        const p=Math.min(df.progress,1);
        const fx=df.x+(nextLayer.x-df.x)*p, fy=df.y+(nextNode.y-df.y)*p;
        const rg=ctx.createRadialGradient(fx,fy,0,fx,fy,6);
        rg.addColorStop(0,df.col+'ee'); rg.addColorStop(1,df.col+'00');
        ctx.beginPath(); ctx.arc(fx,fy,4,0,Math.PI*2); ctx.fillStyle=rg; ctx.fill();
        if(p>=1){ df.x=nextLayer.x; df.y=nextNode.y; df.layerIdx++; df.progress=0; }
        return df.layerIdx<this.layers.length-1;
      });
      this.layers.forEach((layer,li)=>{
        layer.nodes.forEach(node=>{
          node.activation=.5+.5*Math.sin(T*1.5+node.phase);
          const r=6+4*node.activation;
          const ng=ctx.createRadialGradient(layer.x,node.y,0,layer.x,node.y,r*2);
          const hue=200+li*30; ng.addColorStop(0,\`hsla(\${hue},90%,65%,\${node.activation*.9})\`); ng.addColorStop(1,\`hsla(\${hue},90%,65%,0)\`);
          ctx.beginPath(); ctx.arc(layer.x,node.y,r,0,Math.PI*2); ctx.fillStyle=ng; ctx.fill();
          ctx.beginPath(); ctx.arc(layer.x,node.y,r,0,Math.PI*2);
          ctx.strokeStyle=\`hsla(\${hue},90%,70%,.4)\`; ctx.lineWidth=.8; ctx.stroke();
        });
      });
    }
  },

  /* 10 · Antigravity — Physics defied */
  10: {
    bg: '#080510',
    accent: '#EA4335',
    init(ctx, w, h) {
      const items=['🪨','📱','🎈','☁️','💻','📦','🪴','🎵','✨'];
      this.objects=items.map((em,i)=>({
        em, x:Math.random()*w, y:h*.6+Math.random()*h*.3,
        vy:-(.3+Math.random()*.8), vx:(Math.random()-.5)*.5,
        rot:0, vrot:(Math.random()-.5)*.03,
        size:20+Math.random()*16, phase:Math.random()*Math.PI*2
      }));
      this.dustParticles=Array.from({length:60},()=>({
        x:Math.random()*w, y:Math.random()*h,
        vy:-(Math.random()*.4+.1), size:.5+Math.random()*1.5,
        opacity:Math.random()*.4
      }));
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(8,5,16,.18)'; ctx.fillRect(0,0,w,h);
      for(let i=0;i<3;i++){
        const yw=h*.65+Math.sin(t*.0008+i*1.2)*15;
        ctx.beginPath(); ctx.moveTo(0,yw);
        for(let x=0;x<=w;x+=6) ctx.lineTo(x,yw+Math.sin(x*.012+t*.001+i)*(8+i*4));
        ctx.strokeStyle=\`rgba(234,67,53,\${.04+i*.02})\`; ctx.lineWidth=1; ctx.stroke();
      }
      this.dustParticles.forEach(p=>{
        p.y+=p.vy; if(p.y<-5) p.y=h+5;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fillStyle=\`rgba(200,180,255,\${p.opacity})\`; ctx.fill();
      });
      this.objects.forEach(o=>{
        o.y+=o.vy+Math.sin(t*.001+o.phase)*.3;
        o.x+=o.vx; o.rot+=o.vrot;
        if(o.y<-60) o.y=h+20;
        if(o.x<-30) o.x=w+30; if(o.x>w+30) o.x=-30;
        ctx.save(); ctx.translate(o.x,o.y); ctx.rotate(o.rot);
        ctx.font=\`\${o.size}px sans-serif\`; ctx.textAlign='center'; ctx.textBaseline='middle';
        ctx.shadowColor='rgba(234,67,53,.4)'; ctx.shadowBlur=12;
        ctx.fillText(o.em,0,0);
        ctx.restore();
      });
    }
  },

  /* 11 · Search Console — Typing query + results */
  11: {
    bg: '#060a10',
    accent: '#FBBC05',
    init(ctx, w, h) {
      this.query='Google Search Console'; this.typed=0; this.cursor=true;
      this.results=['1. gdgc-batna2.dz — Workshop Series','2. Impressions: 12,480 · CTR: 4.2%',
        '3. Top Query: "firebase tutorial"','4. Coverage: 98% indexed','5. Core Web Vitals: ✅ PASS'];
      this.resultVisibility=this.results.map(()=>0);
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(6,10,16,.18)'; ctx.fillRect(0,0,w,h);
      const T=t*.001;
      const bw=Math.min(400,w*.55), bx=w/2-bw/2, by=h*.3, bh=40;
      ctx.beginPath(); ctx.roundRect(bx,by,bw,bh,8);
      ctx.fillStyle='rgba(255,255,255,.06)'; ctx.fill();
      ctx.strokeStyle='rgba(251,188,5,.35)'; ctx.lineWidth=1.5; ctx.stroke();
      if(this.typed<this.query.length && t%40<2) this.typed=Math.min(this.query.length,this.typed+1);
      const showText=this.query.slice(0,this.typed)+(Math.floor(T*2)%2===0?'|':'');
      ctx.font='500 .8rem "DM Sans",sans-serif'; ctx.fillStyle='rgba(255,255,255,.75)';
      ctx.textAlign='left'; ctx.fillText(showText, bx+14, by+bh/2+5);
      ctx.font='1rem sans-serif'; ctx.textAlign='right'; ctx.fillText('🔍',bx+bw-10,by+bh/2+6);
      this.results.forEach((r,i)=>{
        this.resultVisibility[i]=Math.min(1,(this.resultVisibility[i]||0)+.012*(this.typed===this.query.length?1:0));
        const ry=by+bh+16+i*34, alpha=this.resultVisibility[i];
        if(alpha<=0) return;
        ctx.save(); ctx.globalAlpha=alpha;
        ctx.beginPath(); ctx.roundRect(bx,ry,bw,28,6);
        ctx.fillStyle='rgba(255,255,255,.04)'; ctx.fill();
        ctx.strokeStyle='rgba(255,255,255,.06)'; ctx.lineWidth=.8; ctx.stroke();
        ctx.font='.58rem "DM Sans",sans-serif'; ctx.fillStyle='rgba(255,255,255,.6)';
        ctx.textAlign='left'; ctx.fillText(r,bx+10,ry+18);
        ctx.restore();
      });
    }
  },

  /* 12 · Google Skills + Cloud — Skill nodes rising into cloud */
  12: {
    bg: '#050c12',
    accent: '#34A853',
    init(ctx, w, h) {
      const skills=['Cloud ☁️','GCP','Compute','Storage','BigQuery','IAM','Kubernetes','Firebase','ML','Pub/Sub','VPC','CDN'];
      this.nodes=skills.map((s,i)=>({
        label:s, x:w*.1+Math.random()*w*.8, y:h*.7+Math.random()*h*.25,
        vy:-(.3+Math.random()*.5), targetY:h*.2+Math.random()*h*.4,
        r:24+Math.random()*16, opacity:0, phase:Math.random()*Math.PI*2,
        col:['#34A853','#4285F4','#FBBC05','#EA4335'][Math.floor(Math.random()*4)], reached:false
      }));
      this.clouds=[];
      for(let i=0;i<6;i++) this.clouds.push({x:Math.random()*w,y:h*.15+Math.random()*h*.25,r:40+Math.random()*60,opacity:.04+Math.random()*.06,vx:(Math.random()-.5)*.2});
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(5,12,18,.16)'; ctx.fillRect(0,0,w,h);
      const T=t*.001;
      this.clouds.forEach(c=>{
        c.x+=c.vx; if(c.x<-100)c.x=w+100; if(c.x>w+100)c.x=-100;
        const float=Math.sin(T+c.x*.01)*8;
        ctx.beginPath(); ctx.arc(c.x,c.y+float,c.r,0,Math.PI*2);
        ctx.fillStyle=\`rgba(52,168,83,\${c.opacity})\`; ctx.fill();
        ctx.beginPath(); ctx.arc(c.x-c.r*.5,c.y+float+c.r*.2,c.r*.65,0,Math.PI*2);
        ctx.fillStyle=\`rgba(66,133,244,\${c.opacity*.8})\`; ctx.fill();
      });
      this.nodes.forEach(n=>{
        n.opacity=Math.min(1,n.opacity+.015);
        if(!n.reached){ n.y+=n.vy; if(n.y<=n.targetY) n.reached=true; }
        else n.y=n.targetY+Math.sin(T*1.2+n.phase)*8;
        const ng=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.r);
        ng.addColorStop(0,n.col+'44'); ng.addColorStop(1,n.col+'08');
        ctx.save(); ctx.globalAlpha=n.opacity;
        ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,Math.PI*2);
        ctx.fillStyle=ng; ctx.fill();
        ctx.strokeStyle=n.col+'55'; ctx.lineWidth=1; ctx.stroke();
        ctx.font='.52rem "DM Sans",sans-serif'; ctx.fillStyle='rgba(255,255,255,.7)';
        ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(n.label,n.x,n.y);
        ctx.restore();
      });
    }
  },

  /* 13 · Firebase — Flame simulation */
  13: {
    bg: '#060100',
    accent: '#FF6D00',
    init(ctx, w, h) {
      this.flames = Array.from({length: 220}, () => ({
        x: w * .1 + Math.random() * w * .8, y: h * .85 + Math.random() * h * .12,
        vx: (Math.random() - .5) * 2, vy: -2 - Math.random() * 5,
        life: 1, decay: .016 + Math.random() * .02, size: 5 + Math.random() * 22,
        hot: Math.random() > .4, wob: Math.random() * Math.PI * 2
      }));
      this.embers = Array.from({length: 90}, () => ({
        x: Math.random() * w, y: h * .82 + Math.random() * h * .12,
        vx: (Math.random() - .5) * 3.5, vy: -2 - Math.random() * 5,
        life: 1, decay: .01 + Math.random() * .015, size: 1.2 + Math.random() * 3
      }));
      this.rings = [];
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(6,1,0,.22)'; ctx.fillRect(0, 0, w, h);
      const hg = ctx.createRadialGradient(w / 2, h * .9, 0, w / 2, h * .9, w * .48);
      hg.addColorStop(0, 'rgba(255,70,0,.2)'); hg.addColorStop(.6, 'rgba(255,100,0,.06)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = hg; ctx.fillRect(0, 0, w, h);

      this.flames.forEach((f, i) => {
        f.x += f.vx + Math.sin(t * .002 + f.wob + f.y * .02) * 1;
        f.y += f.vy; f.vy += .03; f.life -= f.decay;
        if (f.life <= 0) {
          this.flames[i] = { x: w * .1 + Math.random() * w * .8, y: h * .85 + Math.random() * h * .12, vx: (Math.random() - .5) * 2, vy: -2 - Math.random() * 5, life: 1, decay: .016 + Math.random() * .02, size: 5 + Math.random() * 22, hot: Math.random() > .4, wob: Math.random() * Math.PI * 2 };
          return;
        }
        const r = f.size * Math.max(.05, f.life);
        const ff = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
        if (f.hot) {
          ff.addColorStop(0, 'rgba(255,255,220,.99)'); ff.addColorStop(.15, 'rgba(255,190,55,.9)');
          ff.addColorStop(.5, 'rgba(255,80,0,.6)');    ff.addColorStop(1,  'rgba(160,15,0,0)');
        } else {
          ff.addColorStop(0, 'rgba(255,145,25,.85)');  ff.addColorStop(.4, 'rgba(255,50,0,.52)'); ff.addColorStop(1, 'rgba(100,8,0,0)');
        }
        ctx.beginPath(); ctx.arc(f.x, f.y, r, 0, Math.PI * 2); ctx.fillStyle = ff; ctx.fill();
      });

      this.embers.forEach((e, i) => {
        e.x += e.vx; e.y += e.vy; e.vy += .04; e.life -= e.decay;
        if (e.life <= 0) {
          this.embers[i] = { x: Math.random() * w, y: h * .82 + Math.random() * h * .12, vx: (Math.random() - .5) * 3.5, vy: -2 - Math.random() * 5, life: 1, decay: .01 + Math.random() * .015, size: 1.2 + Math.random() * 3 };
          return;
        }
        const eg = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.size * 2.5);
        eg.addColorStop(0, 'rgba(255,230,110,.98)'); eg.addColorStop(1, 'rgba(255,70,0,0)');
        ctx.beginPath(); ctx.arc(e.x, e.y, e.size * e.life, 0, Math.PI * 2); ctx.fillStyle = eg; ctx.fill();
      });

      if (Math.random() > .97) this.rings.push({ x: w * .25 + Math.random() * w * .5, y: h * .87, r: 0, life: 1 });
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const sr = this.rings[i]; sr.r += 4.5; sr.life -= .05;
        if (sr.life <= 0) { this.rings.splice(i, 1); continue; }
        ctx.beginPath(); ctx.ellipse(sr.x, sr.y, sr.r, sr.r * .22, 0, 0, Math.PI * 2);
        ctx.strokeStyle = \`rgba(255,175,45,\${sr.life * .45})\`; ctx.lineWidth = sr.life * 2.5; ctx.stroke();
      }
    }
  }
};

/* ══════════════════════════════════════════
   TOPIC SCENE CONTROLLER
══════════════════════════════════════════ */
function openTopicScene(presenter, onNext){
  console.log('openTopicScene called for:', presenter.name, 'onNext:', typeof onNext);
  const sc = document.getElementById('topicScene');
  const p = presenter;
  let ts = TOPIC_SCENES[p.num];
  if(!ts || !ts.draw) {
    console.warn('TOPIC_SCENES[' + p.num + '] not found, skipping to presenter showcase');
    if(onNext) onNext();
    return;
  }

  // Hide presenters scene when showing topic scene
  const psScene = document.getElementById('presentersScene');
  psScene.classList.remove('active');

  sc.style.background = ts.bg;
  _tsOnNext = onNext;
  _tsPresenter = p;

  const numEl = document.getElementById('tsNum');
  numEl.textContent = \`Workshop \${p.num}\`;
  numEl.style.color = p.accent;
  numEl.style.borderColor = p.accent + '55';
  numEl.style.background = p.glow;

  document.getElementById('tsEmoji').textContent = p.emoji;

  const topicEl = document.getElementById('tsTopic');
  topicEl.textContent = p.topic;
  topicEl.style.background = \`linear-gradient(135deg,#fff 0%,\${p.accent} 45%,#FBBC05 100%)\`;
  topicEl.style.webkitBackgroundClip = 'text';
  topicEl.style.backgroundClip = 'text';
  topicEl.style.webkitTextFillColor = 'transparent';
  topicEl.style.filter = \`drop-shadow(0 0 30px \${p.accent}88)\`;

  document.getElementById('tsPresenter').textContent = p.name;
  document.getElementById('tsPresenter').style.color = p.accent + 'cc';
  document.getElementById('tsDate').textContent = p.date;
  document.getElementById('tsDate').style.color = p.accent + '88';

  const divEl = document.getElementById('tsDivider');
  divEl.style.background = \`linear-gradient(90deg,transparent,\${p.accent},#FBBC05,transparent)\`;

  const ctaEl = document.getElementById('tsCta');
  ctaEl.style.background = \`linear-gradient(135deg,\${p.accent},\${p.accent}cc)\`;
  ctaEl.style.color = '#fff';
  ctaEl.style.boxShadow = \`0 6px 28px \${p.glow}\`;

  ['tsNum','tsEmoji','tsTopic','tsDivider','tsPresenter','tsDate','tsCta'].forEach(id=>{
    const el=document.getElementById(id);
    el.style.animation='none'; el.offsetHeight; el.style.animation='';
  });

  _tsCanvas = document.getElementById('topicCanvas');
  _tsCtx = _tsCanvas.getContext('2d');
  _tsW = _tsCanvas.width = window.innerWidth;
  _tsH = _tsCanvas.height = window.innerHeight;
  _tsRunning = true;

  if(ts.init) ts.init(_tsCtx, _tsW, _tsH);

  sc.classList.add('active');

  topicArrivalSound(p);

  function loop(t){
    if(!_tsRunning) return;
    _tsCanvas.width = window.innerWidth; _tsCanvas.height = window.innerHeight;
    ts.draw(_tsCtx, _tsCanvas.width, _tsCanvas.height, t);
    _tsRafId = requestAnimationFrame(loop);
  }
  if(_tsRafId) cancelAnimationFrame(_tsRafId);
  _tsRafId = requestAnimationFrame(loop);
}

function tsNext(){
  console.log('tsNext called, _tsOnNext:', _tsOnNext);
  _tsRunning = false;
  if(_tsRafId){ cancelAnimationFrame(_tsRafId); _tsRafId=null; }
  const sc = document.getElementById('topicScene');
  if(!sc) { console.error('topicScene not found'); return; }
  sc.style.transition = 'opacity .5s ease';
  sc.style.opacity = '0';
  setTimeout(()=>{
    console.log('calling _tsOnNext...', _tsOnNext);
    try {
      if(_tsOnNext) _tsOnNext();
    } catch(e) {
      console.error('Error calling _tsOnNext:', e);
    }
    sc.classList.remove('active');
    sc.style.opacity = ''; sc.style.transition = '';
  }, 500);
}

/* ── Sound unique per topic ── */
function topicArrivalSound(p){
  const rootFreqs=[196,220,247,261,294,330,349,392,440,494,523,587,659];
  const root = rootFreqs[(p.num-1) % rootFreqs.length];
  kick(0,.65); bass(root/2, 2, .24, .04);
  audioPad([root, root*1.25, root*1.5, root*2], 3.5, .065, .1);
  [root, root*1.5, root*2, root*2.5].forEach((f,i)=> chime(f,.1+i*.12,.16,i%2===0?.35:-.35));
  crackle(.08,.18); cheer(.25,.28);
}

/* ══════════════════════════════════════════
   WIRE: card click → topic scene → celeb
══════════════════════════════════════════ */

function openPresenterCelebWithTopic(p){
  _isFinalePresenter = (p.num === 13);
  // Hide presenters scene immediately
  document.getElementById('presentersScene').classList.remove('active');
  // Flow: tool intro (5s) → topic scene → presenter showcase
  showToolIntroScene(p, () => {
    openTopicScene(p, () => {
      openPresenterShowcase(p);
    });
  });
}

/* ═══════════════════════════════════════════════════════════════
   13 UNIQUE CANVAS SHOWCASE SCENES
═══════════════════════════════════════════════════════════════ */
const SHOWCASE_SCENES_FIXED = {

  /* 1 · Google Labs — Atomic orbitals */
  1: {
    bg: '#02060f',
    init(ctx, w, h) {
      this.electrons = Array.from({length:9}, (_, i) => ({
        orbit: Math.floor(i/3), angOffset: (i%3)*(Math.PI*2/3),
        angle: (i%3)*(Math.PI*2/3), speed: [.024,.017,.012][Math.floor(i/3)],
        tilt: [0, Math.PI/4.5, Math.PI/2.8][Math.floor(i/3)],
        trail: [], col: ['#4285F4','#FBBC05','#34A853'][Math.floor(i/3)]
      }));
      this.orbitR = [68, 112, 155];
      this.formulas = ['H₂O','CO₂','O₂','NaCl','C₆H₁₂O₆','NH₃','Fe₂O₃','HCl'].map(f => ({
        text: f, x: Math.random()*w, y: -40 - Math.random()*h,
        vy: .35 + Math.random()*.3, op: .12 + Math.random()*.16, sz: 10 + Math.floor(Math.random()*10)
      }));
      this.bondLines = [];
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(2,6,15,.2)'; ctx.fillRect(0,0,w,h);
      const cx = w/2, cy = h/2, T = t*.001;

      // Grid
      ctx.strokeStyle = 'rgba(66,133,244,.035)'; ctx.lineWidth = .6;
      for(let x=0;x<w;x+=44){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}
      for(let y=0;y<h;y+=44){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}

      // Orbital ellipses
      [0,1,2].forEach(oi => {
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(oi * .55);
        ctx.beginPath(); ctx.ellipse(0, 0, this.orbitR[oi], this.orbitR[oi]*.38, 0, 0, Math.PI*2);
        ctx.strokeStyle = 'rgba(66,133,244,.1)'; ctx.lineWidth = .8; ctx.stroke();
        ctx.restore();
      });

      // Electrons
      this.electrons.forEach(e => {
        e.angle += e.speed;
        const rx = this.orbitR[e.orbit], ry = rx * .38;
        const ex = cx + Math.cos(e.angle)*rx;
        const ey = cy + Math.sin(e.angle)*ry + Math.sin(e.angle + e.tilt)*18;
        e.trail.push({x:ex, y:ey});
        if(e.trail.length > 18) e.trail.shift();
        // Trail
        e.trail.forEach((pt, ti) => {
          const fr = ti/e.trail.length;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 2*fr, 0, Math.PI*2);
          ctx.fillStyle = e.col + Math.floor(fr*130).toString(16).padStart(2,'0'); ctx.fill();
        });
        // Electron dot
        const eg = ctx.createRadialGradient(ex,ey,0,ex,ey,9);
        eg.addColorStop(0, e.col+'ff'); eg.addColorStop(.5, e.col+'88'); eg.addColorStop(1, e.col+'00');
        ctx.beginPath(); ctx.arc(ex, ey, 5, 0, Math.PI*2); ctx.fillStyle = eg; ctx.fill();
      });

      // Nucleus
      const nr = 20 + 4*Math.sin(T*3.1);
      const ng = ctx.createRadialGradient(cx,cy,0,cx,cy,nr*2.8);
      ng.addColorStop(0,'rgba(200,230,255,.9)'); ng.addColorStop(.3,'rgba(66,133,244,.6)'); ng.addColorStop(1,'rgba(66,133,244,0)');
      ctx.beginPath(); ctx.arc(cx, cy, nr, 0, Math.PI*2); ctx.fillStyle = ng; ctx.fill();
      // Nucleus cross shine
      [0, Math.PI/2].forEach(a => {
        ctx.save(); ctx.translate(cx,cy); ctx.rotate(a + T*.5);
        const lg = ctx.createLinearGradient(-nr,0,nr,0);
        lg.addColorStop(0,'rgba(255,255,255,0)'); lg.addColorStop(.5,'rgba(255,255,255,.3)'); lg.addColorStop(1,'rgba(255,255,255,0)'); ctx.fillStyle = lg; ctx.fillRect(-nr,-2,nr*2,4); ctx.restore();
      });

      // Floating formulas
      ctx.textAlign = 'center';
      this.formulas.forEach(f => {
        f.y += f.vy; if(f.y > h+20){ f.y = -40; f.x = Math.random()*w; }
        ctx.save(); ctx.globalAlpha = f.op;
        ctx.font = \`700 \${f.sz}px "JetBrains Mono",monospace\`;
        ctx.fillStyle = '#4285F4'; ctx.fillText(f.text, f.x, f.y);
        ctx.restore();
      });
    }
  },

  /* 2 · Google Stitch — Silk ribbon weaving */
  2: {
    bg: '#0d0206',
    init(ctx, w, h) {
      this.ribbons = Array.from({length:14}, (_, i) => ({
        phase: (i/14)*Math.PI*2, speed: .3 + Math.random()*.6,
        amp: 28 + i*16, freq: .006 + i*.0007,
        y: (i/14)*h, w: .7 + Math.random()*2.2,
        col: ['#EA4335','#FBBC05','#FF6D00','rgba(255,255,255,.6)','#EA4335aa'][i%5]
      }));
      this.knots = [];
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(13,2,6,.19)'; ctx.fillRect(0,0,w,h);
      const T = t*.001;

      this.ribbons.forEach((r, ri) => {
        ctx.beginPath();
        for(let x=0; x<=w+6; x+=3){
          const y = r.y + Math.sin(x*r.freq + T*r.speed + r.phase)*r.amp
                       + Math.sin(x*r.freq*.5 - T*r.speed*.7 + r.phase)*(r.amp*.38);
          x===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
        }
        const alpha = .28 + .22*Math.sin(T*.9 + r.phase);
        ctx.strokeStyle = r.col; ctx.globalAlpha = alpha;
        ctx.lineWidth = r.w; ctx.stroke(); ctx.globalAlpha = 1;
        if(Math.random() > .975){
          const sx = Math.random()*w;
          const sy = r.y + Math.sin(sx*r.freq + T*r.speed + r.phase)*r.amp;
          this.knots.push({x:sx, y:sy, life:1});
        }
      });

      for(let i=this.knots.length-1; i>=0; i--){
        const k = this.knots[i]; k.life -= .045;
        if(k.life <= 0){ this.knots.splice(i,1); continue; }
        ctx.save(); ctx.globalAlpha = k.life; ctx.translate(k.x, k.y);
        const r = 7*(1-k.life*.5);
        [0, Math.PI/4, Math.PI/2, Math.PI*3/4].forEach(a => {
          ctx.beginPath(); ctx.moveTo(0,0);
          ctx.lineTo(Math.cos(a)*r, Math.sin(a)*r);
          ctx.strokeStyle = 'rgba(255,200,100,.9)'; ctx.lineWidth = 1.5; ctx.stroke();
        });
        ctx.restore();
      }
    }
  },

  /* 3 · Google Flow — Perlin-like particle streams */
  3: {
    bg: '#030d08',
    init(ctx, w, h) {
      this.particles = Array.from({length:300}, () => ({
        x: Math.random()*w, y: Math.random()*h, vx:0, vy:0,
        trail: [], size: .8 + Math.random()*2,
        speed: .55 + Math.random()*1.2,
        col: ['rgba(251,188,5','rgba(66,133,244','rgba(52,168,83','rgba(255,109,0'][Math.floor(Math.random()*4)]
      }));
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(3,13,8,.13)'; ctx.fillRect(0,0,w,h);
      const T = t*.0012;
      this.particles.forEach(p => {
        const angle = Math.sin(p.x*.008 + T*.7)*Math.PI
                    + Math.cos(p.y*.008 - T*.5)*Math.PI*.6
                    + Math.sin((p.x+p.y)*.004 + T*.3)*Math.PI*.4;
        p.vx = Math.cos(angle)*p.speed; p.vy = Math.sin(angle)*p.speed;
        p.x += p.vx; p.y += p.vy;
        if(p.x<0)p.x=w; if(p.x>w)p.x=0; if(p.y<0)p.y=h; if(p.y>h)p.y=0;
        p.trail.push({x:p.x, y:p.y});
        if(p.trail.length > 14) p.trail.shift();
        if(p.trail.length > 2){
          ctx.beginPath(); ctx.moveTo(p.trail[0].x, p.trail[0].y);
          p.trail.forEach(pt => ctx.lineTo(pt.x, pt.y));
          ctx.strokeStyle = p.col + ',.34)'; ctx.lineWidth = p.size; ctx.stroke();
        }
      });
    }
  },

  /* 4 · Google Opal — Prismatic crystal Voronoi */
  4: {
    bg: '#030a0a',
    init(ctx, w, h) {
      this.sites = Array.from({length:26}, () => ({
        x: Math.random()*w, y: Math.random()*h,
        vx: (Math.random()-.5)*.4, vy: (Math.random()-.5)*.4,
        hue: Math.floor(Math.random()*360)
      }));
      this.sparks = [];
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(3,10,10,.22)'; ctx.fillRect(0,0,w,h);
      const T = t*.001;
      this.sites.forEach(s => {
        s.x += s.vx + Math.sin(T + s.y*.01)*.3; s.y += s.vy + Math.cos(T + s.x*.01)*.3;
        if(s.x<0||s.x>w)s.vx*=-1; if(s.y<0||s.y>h)s.vy*=-1;
        s.hue = (s.hue + .2) % 360;
      });
      const step = 12;
      for(let px=0; px<w; px+=step){
        for(let py=0; py<h; py+=step){
          let d1=Infinity, d2=Infinity; let nearest=null;
          this.sites.forEach(s => {
            const d=(px-s.x)**2+(py-s.y)**2;
            if(d<d1){d2=d1;d1=d;nearest=s;} else if(d<d2)d2=d;
          });
          const edge = Math.max(0,Math.min(1,1-(Math.sqrt(d2)-Math.sqrt(d1)-3)/10));
          const pulse = .035 + .02*Math.sin(T*2+nearest.x*.008);
          ctx.fillStyle = \`hsla(\${nearest.hue},85%,58%,\${pulse + edge*.2})\`;
          ctx.fillRect(px, py, step, step);
          if(edge>.65){ ctx.fillStyle=\`rgba(255,255,255,\${edge*.1})\`; ctx.fillRect(px,py,step,step); }
        }
      }
      if(Math.random()>.94){
        const s = this.sites[Math.floor(Math.random()*this.sites.length)];
        this.sparks.push({x:s.x,y:s.y,life:1,hue:s.hue,r:4+Math.random()*5});
      }
      for(let i=this.sparks.length-1;i>=0;i--){
        const sp=this.sparks[i]; sp.life-=.06;
        if(sp.life<=0){this.sparks.splice(i,1);continue;}
        const sg=ctx.createRadialGradient(sp.x,sp.y,0,sp.x,sp.y,sp.r*(2-sp.life));
        sg.addColorStop(0,\`hsla(\${sp.hue},100%,80%,\${sp.life*.8})\`); sg.addColorStop(1,'rgba(255,255,255,0)');
        ctx.beginPath(); ctx.arc(sp.x,sp.y,sp.r*(2-sp.life),0,Math.PI*2); ctx.fillStyle=sg; ctx.fill();
      }
    }
  },

  /* 5 · NotebookLM — Floating pages + AI cursor */
  5: {
    bg: '#060914',
    init(ctx, w, h) {
      this.pages = Array.from({length:5}, (_, i) => ({
        x: w*.14 + i*(w*.185), y: h*.37 + Math.sin(i)*.28*h,
        w: 96, h: 126, rot: (i-2)*.09, phase: i*1.15,
        lines: Array.from({length:7}, () => ({len:.3+Math.random()*.6, hl:Math.random()>.78}))
      }));
      this.streams = Array.from({length:30}, () => ({
        text: ['const','→','∑','model','async','await','data','predict','AI','train','embed','token'][Math.floor(Math.random()*12)],
        x: Math.random()*w, y: Math.random()*h,
        vy: -.22 - Math.random()*.2, op: .06 + Math.random()*.12
      }));
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(6,9,20,.18)'; ctx.fillRect(0,0,w,h);
      const T = t*.001;
      this.pages.forEach((pg, i) => {
        const fl = Math.sin(T*1.1+pg.phase)*11;
        ctx.save(); ctx.translate(pg.x, pg.y+fl);
        ctx.rotate(pg.rot + Math.sin(T*.7+i)*.02);
        ctx.shadowColor='rgba(66,133,244,.22)'; ctx.shadowBlur=18;
        ctx.beginPath(); ctx.roundRect(-pg.w/2,-pg.h/2,pg.w,pg.h,7);
        ctx.fillStyle='rgba(10,16,36,.88)'; ctx.fill();
        ctx.strokeStyle='rgba(66,133,244,.24)'; ctx.lineWidth=1; ctx.stroke();
        ctx.shadowBlur=0;
        ctx.beginPath(); ctx.moveTo(-pg.w/2+5,-pg.h/2); ctx.lineTo(pg.w/2-5,-pg.h/2);
        ctx.strokeStyle='rgba(66,133,244,.65)'; ctx.lineWidth=2; ctx.stroke();
        pg.lines.forEach((ln,li) => {
          const ly = -pg.h/2+14+li*15, lw=(pg.w-14)*ln.len;
          ctx.beginPath(); ctx.moveTo(-pg.w/2+7,ly); ctx.lineTo(-pg.w/2+7+lw,ly);
          ctx.strokeStyle = ln.hl?'rgba(66,133,244,.65)':'rgba(100,130,200,.18)';
          ctx.lineWidth = ln.hl?2:1; ctx.stroke();
        });
        if(i===2 && Math.floor(T*2)%2===0){
          const curX=-pg.w/2+7+pg.lines[3].len*(pg.w-14);
          ctx.beginPath(); ctx.moveTo(curX,-pg.h/2+14+3*15-6); ctx.lineTo(curX,-pg.h/2+14+3*15+2);
          ctx.strokeStyle='rgba(66,133,244,.9)'; ctx.lineWidth=1.5; ctx.stroke();
        }
        ctx.restore();
      });
      for(let i=0;i<this.pages.length-1;i++){
        const a=this.pages[i], b=this.pages[i+1];
        const ay=a.y+Math.sin(T*1.1+a.phase)*11, by=b.y+Math.sin(T*1.1+b.phase)*11;
        ctx.setLineDash([3,6]);
        ctx.beginPath(); ctx.moveTo(a.x+a.w/2,ay); ctx.lineTo(b.x-b.w/2,by);
        ctx.strokeStyle='rgba(66,133,244,.1)'; ctx.lineWidth=.8; ctx.stroke(); ctx.setLineDash([]);
        const pf=((T*.38)%1), px=a.x+a.w/2+(b.x-b.w/2-a.x-a.w/2)*pf, py=ay+(by-ay)*pf;
        ctx.beginPath(); ctx.arc(px,py,2.5,0,Math.PI*2); ctx.fillStyle='rgba(66,133,244,.5)'; ctx.fill();
      }
      ctx.textAlign='center';
      this.streams.forEach(s=>{
        s.y+=s.vy; if(s.y<-20){s.y=h+20;s.x=Math.random()*w;}
        ctx.save(); ctx.globalAlpha=s.op;
        ctx.font='700 .66rem "JetBrains Mono",monospace';
        ctx.fillStyle='#4285F4'; ctx.fillText(s.text,s.x,s.y);
        ctx.restore();
      });
    }
  },

  /* 6 · AI Studio — Gemini twin spiral + neural net */
  6: {
    bg: '#0a0508',
    init(ctx, w, h) {
      this.stars = Array.from({length:90}, ()=>({
        x:Math.random()*w, y:Math.random()*h,
        r:.5+Math.random()*1.8, phase:Math.random()*Math.PI*2,
        col:Math.random()>.5?'234,67,53':'66,133,244'
      }));
      this.nodes = Array.from({length:14}, ()=>({
        x:w*.1+Math.random()*w*.8, y:h*.1+Math.random()*h*.8,
        r:3+Math.random()*3, phase:Math.random()*Math.PI*2,
        col:['#EA4335','#4285F4','#FBBC05','#34A853'][Math.floor(Math.random()*4)],
        active:0
      }));
      this.signals=[];
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(10,5,8,.17)'; ctx.fillRect(0,0,w,h);
      const cx=w/2, cy=h/2, T=t*.001;
      this.stars.forEach(s=>{
        const tw=.3+.7*Math.abs(Math.sin(T*1.5+s.phase));
        ctx.beginPath(); ctx.arc(s.x,s.y,s.r*tw,0,Math.PI*2);
        ctx.fillStyle=\`rgba(\${s.col},\${tw*.55})\`; ctx.fill();
      });
      [0,1].forEach(arm=>{
        ctx.beginPath();
        for(let i=0;i<420;i++){
          const angle=(i/420)*Math.PI*9 + T*.5 + arm*Math.PI;
          const r = 1 + i*.2;
          ctx.lineTo(cx+Math.cos(angle)*r, cy+Math.sin(angle)*r*.42);
        }
        const col=arm===0?'234,67,53':'66,133,244';
        const grad=ctx.createLinearGradient(cx-90,0,cx+90,0);
        grad.addColorStop(0,\`rgba(\${col},0)\`); grad.addColorStop(.5,\`rgba(\${col},.5)\`); grad.addColorStop(1,\`rgba(\${col},0)\`);
        ctx.strokeStyle=grad; ctx.lineWidth=1.2; ctx.stroke();
      });
      const gg=ctx.createRadialGradient(cx,cy,0,cx,cy,55);
      gg.addColorStop(0,'rgba(234,67,53,.18)'); gg.addColorStop(.5,'rgba(66,133,244,.08)'); gg.addColorStop(1,'rgba(255,255,255,0)');
      ctx.beginPath(); ctx.arc(cx,cy,55,0,Math.PI*2); ctx.fillStyle=gg; ctx.fill();
      this.nodes.forEach((n,i)=>{
        const fl=Math.sin(T*1.3+n.phase)*5;
        this.nodes.slice(i+1,i+3).forEach(b=>{
          ctx.beginPath(); ctx.moveTo(n.x,n.y+fl); ctx.lineTo(b.x,b.y+Math.sin(T*1.3+b.phase)*5);
          ctx.strokeStyle='rgba(234,67,53,.05)'; ctx.lineWidth=.8; ctx.stroke();
        });
        n.active*=.93;
        const ng=ctx.createRadialGradient(n.x,n.y+fl,0,n.x,n.y+fl,n.r*2.5);
        ng.addColorStop(0,n.col+Math.floor((.55+n.active*.4)*255).toString(16).padStart(2,'0'));
        ng.addColorStop(1,n.col+'00');
        ctx.beginPath(); ctx.arc(n.x,n.y+fl,n.r,0,Math.PI*2); ctx.fillStyle=ng; ctx.fill();
      });
      if(Math.random()>.97){
        const src=this.nodes[Math.floor(Math.random()*this.nodes.length)];
        const tgt=this.nodes[Math.floor(Math.random()*this.nodes.length)];
        if(src!==tgt) this.signals.push({x:src.x,y:src.y,tx:tgt.x,ty:tgt.y,p:0,tgtNode:tgt,
          col:['#EA4335','#4285F4','#FBBC05'][Math.floor(Math.random()*3)]});
      }
      this.signals=this.signals.filter(s=>{
        s.p+=.045; const f=Math.min(s.p,1), sx=s.x+(s.tx-s.x)*f, sy=s.y+(s.ty-s.y)*f;
        const sg=ctx.createRadialGradient(sx,sy,0,sx,sy,6);
        sg.addColorStop(0,s.col+'ee'); sg.addColorStop(1,s.col+'00');
        ctx.beginPath(); ctx.arc(sx,sy,4,0,Math.PI*2); ctx.fillStyle=sg; ctx.fill();
        if(s.p>=1) s.tgtNode.active=1;
        return s.p<1;
      });
    }
  },

  /* 7 · Google Hardware — Live PCB etching */
  7: {
    bg: '#020804',
    init(ctx, w, h) {
      const G=36;
      this.traces=[];
      for(let i=0;i<90;i++){
        const sx=Math.round(Math.random()*(w/G))*G, sy=Math.round(Math.random()*(h/G))*G;
        const segs=[{x:sx,y:sy}]; let cx=sx,cy=sy;
        for(let s=0;s<4+Math.floor(Math.random()*8);s++){
          const d=[[G,0],[-G,0],[0,G],[0,-G]][Math.floor(Math.random()*4)];
          cx+=d[0]; cy+=d[1];
          if(cx<G||cx>w-G||cy<G||cy>h-G) break;
          segs.push({x:cx,y:cy});
        }
        if(segs.length>2) this.traces.push({
          segs, progress:Math.random(), speed:.005+Math.random()*.007,
          col:['#FBBC05','#4285F4','#34A853','#EA4335'][Math.floor(Math.random()*4)],
          w:.7+Math.random()*.8, glow:Math.random()>.55
        });
      }
      this.vias=Array.from({length:35},()=>({x:Math.round(Math.random()*(w/G))*G,y:Math.round(Math.random()*(h/G))*G,phase:Math.random()*Math.PI*2}));
      this.scanY=0;
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(2,8,4,.23)'; ctx.fillRect(0,0,w,h);
      const T=t*.001;
      ctx.strokeStyle='rgba(52,168,83,.04)'; ctx.lineWidth=.5;
      for(let x=0;x<w;x+=36){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}
      for(let y=0;y<h;y+=36){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
      this.traces.forEach(tr=>{
        tr.progress=(tr.progress+tr.speed)%1;
        const drawn=tr.progress*(tr.segs.length-1);
        ctx.beginPath(); ctx.moveTo(tr.segs[0].x,tr.segs[0].y);
        for(let s=1;s<Math.floor(drawn)+1&&s<tr.segs.length;s++) ctx.lineTo(tr.segs[s].x,tr.segs[s].y);
        if(tr.glow){ctx.shadowColor=tr.col;ctx.shadowBlur=5;}
        ctx.strokeStyle=tr.col+'bb'; ctx.lineWidth=tr.w; ctx.stroke(); ctx.shadowBlur=0;
        const ep=tr.segs[Math.min(Math.floor(drawn),tr.segs.length-1)];
        ctx.beginPath(); ctx.arc(ep.x,ep.y,3.5,0,Math.PI*2); ctx.fillStyle=tr.col+'99'; ctx.fill();
      });
      this.vias.forEach(v=>{
        const p=.5+.5*Math.sin(T*3+v.phase);
        ctx.beginPath(); ctx.arc(v.x,v.y,3.5+p,0,Math.PI*2);
        ctx.fillStyle=\`rgba(251,188,5,\${.12+.18*p})\`; ctx.fill();
        ctx.beginPath(); ctx.arc(v.x,v.y,1.6,0,Math.PI*2);
        ctx.fillStyle='rgba(251,188,5,.7)'; ctx.fill();
      });
      const cx=w/2,cy=h/2;
      ctx.strokeStyle='rgba(251,188,5,.38)'; ctx.lineWidth=1.5; ctx.strokeRect(cx-42,cy-30,84,60);
      ctx.fillStyle='rgba(251,188,5,.04)'; ctx.fillRect(cx-42,cy-30,84,60);
      ctx.strokeStyle='rgba(251,188,5,.07)'; ctx.lineWidth=.5;
      for(let d=-84;d<84;d+=10){ctx.beginPath();ctx.moveTo(cx-42,cy-30+d);ctx.lineTo(cx+42,cy+30+d);ctx.stroke();}
      ctx.font='700 .5rem "JetBrains Mono",monospace'; ctx.textAlign='center';
      ctx.fillStyle='rgba(251,188,5,.45)'; ctx.fillText('GDGC-01',cx,cy+4);
      const cp=.5+.5*Math.sin(T*3.5);
      ctx.beginPath(); ctx.arc(cx,cy,4+cp*3,0,Math.PI*2); ctx.fillStyle=\`rgba(251,188,5,\${cp*.45})\`; ctx.fill();
      this.scanY=(this.scanY+.85)%h;
      const sg=ctx.createLinearGradient(0,this.scanY-10,0,this.scanY+10);
      sg.addColorStop(0,'rgba(52,168,83,0)'); sg.addColorStop(.5,'rgba(52,168,83,.07)'); sg.addColorStop(1,'rgba(52,168,83,0)');
      ctx.fillStyle=sg; ctx.fillRect(0,this.scanY-10,w,20);
    }
  },

  /* 8 · Google Workspaces — 3D orbiting app icons */
  8: {
    bg: '#040c08',
    init(ctx, w, h) {
      const APPS=['📄','📊','📅','📧','💬','📁','🎥','📝'];
      this.orbs=APPS.map((app,i)=>({
        app, phi:(i/8)*Math.PI*2, theta:Math.PI*.42+Math.random()*.22,
        speed:.009+Math.random()*.004, r:125+Math.floor(i/4)*58,
        size:18+Math.random()*8, col:['#34A853','#4285F4','#FBBC05','#EA4335'][i%4]
      }));
      this.packets=[];
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(4,12,8,.17)'; ctx.fillRect(0,0,w,h);
      const cx=w/2, cy=h/2, T=t*.001;
      const hg=ctx.createRadialGradient(cx,cy,0,cx,cy,68);
      hg.addColorStop(0,'rgba(52,168,83,.13)'); hg.addColorStop(1,'rgba(52,168,83,0)');
      ctx.beginPath(); ctx.arc(cx,cy,68,0,Math.PI*2); ctx.fillStyle=hg; ctx.fill();
      ctx.font='bold 32px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fillText('G',cx,cy); ctx.textBaseline='alphabetic';
      [...this.orbs].sort((a,b)=>Math.sin(a.theta)*Math.sin(a.phi)-Math.sin(b.theta)*Math.sin(b.phi))
      .forEach(orb=>{
        orb.phi+=orb.speed;
        const x3=orb.r*Math.sin(orb.theta)*Math.cos(orb.phi);
        const y3=orb.r*Math.cos(orb.theta);
        const z3=orb.r*Math.sin(orb.theta)*Math.sin(orb.phi);
        const sc=1+z3/650, ox=cx+x3*sc, oy=cy+y3*sc;
        const depth=.4+.6*((z3+orb.r)/(orb.r*2));
        ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(ox,oy);
        ctx.strokeStyle=orb.col+Math.floor(depth*.1*255).toString(16).padStart(2,'0'); ctx.lineWidth=.5; ctx.stroke();
        const br=orb.size*sc;
        const bg=ctx.createRadialGradient(ox,oy,0,ox,oy,br);
        bg.addColorStop(0,orb.col+Math.floor(depth*.28*255).toString(16).padStart(2,'0')); bg.addColorStop(1,orb.col+'04');
        ctx.beginPath(); ctx.arc(ox,oy,br,0,Math.PI*2); ctx.fillStyle=bg; ctx.fill();
        ctx.strokeStyle=orb.col+Math.floor(depth*.35*255).toString(16).padStart(2,'0'); ctx.lineWidth=.8; ctx.stroke();
        ctx.save(); ctx.globalAlpha=depth*.88;
        ctx.font=\`\${orb.size*sc}px sans-serif\`; ctx.textAlign='center'; ctx.textBaseline='middle';
        ctx.fillText(orb.app,ox,oy); ctx.restore();
      });
      if(Math.random()>.96){
        const a=this.orbs[Math.floor(Math.random()*8)], b=this.orbs[Math.floor(Math.random()*8)];
        if(a!==b) this.packets.push({
          sx:cx+a.r*Math.sin(a.theta)*Math.cos(a.phi)*1, sy:cy+a.r*Math.cos(a.theta)*1,
          tx:cx+b.r*Math.sin(b.theta)*Math.cos(b.phi)*1, ty:cy+b.r*Math.cos(b.theta)*1,
          p:0, col:a.col
        });
      }
      this.packets=this.packets.filter(pk=>{
        pk.p+=.045;
        const x=pk.sx+(pk.tx-pk.sx)*pk.p, y=pk.sy+(pk.ty-pk.sy)*pk.p;
        ctx.beginPath(); ctx.arc(x,y,2.5,0,Math.PI*2); ctx.fillStyle=pk.col+'cc'; ctx.fill();
        return pk.p<1;
      });
    }
  },

  /* 9 · TensorFlow — Tensor cascade + matrix rain */
  9: {
    bg: '#02060f',
    init(ctx, w, h) {
      this.cols=Math.floor(w/22);
      this.drops=Array.from({length:this.cols},()=>({
        y:Math.random()*-h, speed:1.4+Math.random()*2.8,
        chars:Array.from({length:28},()=>'∇∂∑∫01'.charAt(Math.floor(Math.random()*7)))
      }));
      this.tensors=Array.from({length:4},(_,i)=>({
        x:w*.1+i*(w*.26), y:h*.32+Math.sin(i*1.4)*22,
        cells:Array.from({length:9},()=>Math.random().toFixed(2)),
        phase:i*1.3, hl:-1
      }));
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(2,6,15,.19)'; ctx.fillRect(0,0,w,h);
      const T=t*.001;
      ctx.textAlign='center';
      this.drops.forEach((d,di)=>{
        d.y+=d.speed; if(d.y>h+200) d.y=Math.random()*-100;
        d.chars.forEach((c,ci)=>{
          const cy2=d.y-ci*20, cx2=di*22+11;
          if(cy2<0||cy2>h) return;
          const a=1-ci/d.chars.length, isHead=ci===0;
          ctx.font=\`\${isHead?'700':'400'} .62rem "JetBrains Mono",monospace\`;
          if(isHead){ ctx.fillStyle=\`rgba(200,225,255,\${a*.9})\`; ctx.shadowColor='rgba(66,133,244,.7)'; ctx.shadowBlur=8; }
          else       { ctx.fillStyle=\`rgba(66,133,244,\${a*.5})\`; ctx.shadowBlur=0; }
          ctx.fillText(c,cx2,cy2); ctx.shadowBlur=0;
        });
      });
      this.tensors.forEach((tensor,ti)=>{
        const fl=Math.sin(T*1.1+tensor.phase)*10;
        ctx.save(); ctx.translate(tensor.x,tensor.y+fl);
        ctx.strokeStyle='rgba(66,133,244,.3)'; ctx.lineWidth=1.4;
        const mw=80,mh=64;
        ctx.beginPath(); ctx.moveTo(-mw/2+8,-mh/2); ctx.lineTo(-mw/2,-mh/2); ctx.lineTo(-mw/2,mh/2); ctx.lineTo(-mw/2+8,mh/2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(mw/2-8,-mh/2); ctx.lineTo(mw/2,-mh/2); ctx.lineTo(mw/2,mh/2); ctx.lineTo(mw/2-8,mh/2); ctx.stroke();
        if(Math.random()>.96) tensor.hl=Math.floor(Math.random()*9);
        ctx.font='.44rem "JetBrains Mono",monospace'; ctx.textAlign='center';
        tensor.cells.forEach((v,ci)=>{
          const col=ci%3, row=Math.floor(ci/3), tx=-26+col*26, ty=-22+row*22;
          const hl=tensor.hl===ci;
          if(hl){ctx.fillStyle='rgba(251,188,5,.85)';ctx.shadowColor='rgba(251,188,5,.5)';ctx.shadowBlur=6;}
          else ctx.fillStyle='rgba(66,133,244,.5)';
          ctx.fillText(v,tx,ty); ctx.shadowBlur=0;
          if(Math.random()>.98) tensor.cells[ci]=Math.random().toFixed(2);
        });
        ctx.restore();
      });
    }
  },

  /* 10 · Antigravity — Objects defying gravity */
  10: {
    bg: '#0a0512',
    init(ctx, w, h) {
      const ITEMS=['🪨','📱','🎈','💻','📦','🪴','🎵','🍎','⚽','🎲','🔮','🪄'];
      this.objects=ITEMS.map((em,i)=>({
        em, x:Math.random()*w, y:h*.6+Math.random()*h*.35,
        vx:(Math.random()-.5)*2, vy:-1.6-Math.random()*2.8,
        rot:0, vrot:(Math.random()-.5)*.08,
        size:22+Math.random()*14, phase:Math.random()*Math.PI*2,
        col:['#EA4335','#FBBC05','#4285F4','#34A853'][Math.floor(Math.random()*4)], trail:[]
      }));
      this.gravWaves=Array.from({length:18},(_,i)=>({x:i/17}));
      this.sparks=[];
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(10,5,18,.18)'; ctx.fillRect(0,0,w,h);
      const T=t*.001;
      ctx.strokeStyle='rgba(234,67,53,.04)';
      this.gravWaves.forEach((l,li)=>{
        ctx.beginPath();
        for(let y=h;y>=0;y-=5){
          const x=l.x*w+Math.sin(y*.014+T)*(16+li*.7);
          y===h?ctx.moveTo(x,y):ctx.lineTo(x,y);
        }
        ctx.lineWidth=.8; ctx.stroke();
      });
      this.objects.forEach((o,oi)=>{
        o.vy-=.007; o.vx+=Math.sin(T*1.2+o.phase)*.04;
        o.x+=o.vx; o.y+=o.vy; o.rot+=o.vrot;
        if(o.x<20){o.x=20;o.vx=Math.abs(o.vx);} if(o.x>w-20){o.x=w-20;o.vx=-Math.abs(o.vx);}
        if(o.y<-60){o.y=h+20;o.vy=-1.6-Math.random()*2.8;o.vx=(Math.random()-.5)*2;this.sparks.push({x:o.x,y:h*.88,life:1,col:o.col});}
        o.trail.push({x:o.x,y:o.y});
        if(o.trail.length>8) o.trail.shift();
        o.trail.forEach((pt,ti)=>{
          const fr=ti/o.trail.length;
          ctx.beginPath(); ctx.arc(pt.x,pt.y,fr*2,0,Math.PI*2);
          ctx.fillStyle=o.col+Math.floor(fr*55).toString(16).padStart(2,'0'); ctx.fill();
        });
        ctx.save(); ctx.translate(o.x,o.y); ctx.rotate(o.rot);
        ctx.font=\`\${o.size}px sans-serif\`; ctx.textAlign='center'; ctx.textBaseline='middle';
        ctx.shadowColor=o.col; ctx.shadowBlur=9;
        ctx.fillText(o.em,0,0); ctx.restore();
      });
      for(let i=this.sparks.length-1;i>=0;i--){
        const sp=this.sparks[i]; sp.life-=.06;
        if(sp.life<=0){this.sparks.splice(i,1);continue;}
        for(let j=0;j<3;j++){
          ctx.beginPath(); ctx.arc(sp.x+(Math.random()-.5)*22,sp.y-(1-sp.life)*32,2*sp.life,0,Math.PI*2);
          ctx.fillStyle=sp.col+Math.floor(sp.life*200).toString(16).padStart(2,'0'); ctx.fill();
        }
      }
    }
  },

  /* 11 · Search Console — Live analytics climbing */
  11: {
    bg: '#050810',
    init(ctx, w, h) {
      this.bars=[
        {label:'Impressions',v:0,target:82,col:'#4285F4'},
        {label:'Clicks',v:0,target:68,col:'#34A853'},
        {label:'CTR',v:0,target:52,col:'#FBBC05'},
        {label:'Position',v:0,target:88,col:'#EA4335'},
      ];
      this.rank=100;
      this.keywords=['firebase','gdgc batna','google workshop','frontend 2026','web dev'].map((k,i)=>({
        text:k, x:-220, y:h*.2+i*36, vx:.75+Math.random()*.35, op:.25+Math.random()*.28
      }));
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(5,8,16,.18)'; ctx.fillRect(0,0,w,h);
      const bw=Math.min(w*.65,400), bx=(w-bw)/2, by=h*.28;
      this.bars.forEach(b=>{ b.v=Math.min(b.target,b.v+.5); });
      if(this.rank>1) this.rank=Math.max(1,this.rank-.28);
      ctx.strokeStyle='rgba(66,133,244,.05)'; ctx.lineWidth=.7;
      [0,25,50,75,100].forEach(g=>{
        const gy=by+88*(1-g/100);
        ctx.beginPath(); ctx.moveTo(bx,gy+20); ctx.lineTo(bx+bw,gy+20); ctx.stroke();
        ctx.font='.36rem "JetBrains Mono",monospace'; ctx.textAlign='right';
        ctx.fillStyle='rgba(255,255,255,.14)'; ctx.fillText(g+'%',bx-6,gy+24);
      });
      const barW=(bw-(this.bars.length+1)*10)/this.bars.length;
      this.bars.forEach((b,i)=>{
        const bx2=bx+10+i*(barW+10), barH=(b.v/100)*88, barY=by+108-barH;
        ctx.shadowColor=b.col; ctx.shadowBlur=14;
        const bg=ctx.createLinearGradient(bx2,barY,bx2,by+108);
        bg.addColorStop(0,b.col+'cc'); bg.addColorStop(1,b.col+'28');
        ctx.beginPath(); ctx.roundRect(bx2,barY,barW,barH,4); ctx.fillStyle=bg; ctx.fill();
        ctx.shadowBlur=0;
        ctx.font='700 .55rem "JetBrains Mono",monospace'; ctx.textAlign='center';
        ctx.fillStyle='rgba(255,255,255,.7)'; ctx.fillText(Math.floor(b.v)+'%',bx2+barW/2,barY-6);
        ctx.font='.38rem "DM Sans",sans-serif'; ctx.fillStyle='rgba(255,255,255,.28)';
        ctx.fillText(b.label,bx2+barW/2,by+122);
      });
      ctx.font='900 1.4rem "Playfair Display",serif'; ctx.textAlign='center';
      const rc=this.rank<=1?'#FBBC05':this.rank<=10?'#34A853':'rgba(255,255,255,.45)';
      ctx.fillStyle=rc;
      if(this.rank<=1){ctx.shadowColor='rgba(251,188,5,.8)';ctx.shadowBlur=22;}
      ctx.fillText(\`#\${Math.ceil(this.rank)}\`,w*.82,h*.42); ctx.shadowBlur=0;
      ctx.font='.42rem "DM Sans",sans-serif'; ctx.fillStyle='rgba(255,255,255,.22)';
      ctx.fillText('Search Rank',w*.82,h*.42+18);
      this.keywords.forEach(k=>{
        k.x+=k.vx; if(k.x>w+120) k.x=-220;
        ctx.save(); ctx.globalAlpha=k.op;
        ctx.font='.5rem "JetBrains Mono",monospace'; ctx.textAlign='left';
        ctx.fillStyle='#4285F4'; ctx.fillText('🔍 '+k.text,k.x,k.y);
        ctx.restore();
      });
    }
  },

  /* 12 · Google Skills + Cloud — Architecture assembling */
  12: {
    bg: '#030e14',
    init(ctx, w, h) {
      const SVCS=[
        {label:'Compute',icon:'⚙️',rx:.2,ry:.33},
        {label:'Storage', icon:'💾',rx:.4,ry:.24},
        {label:'BigQuery',icon:'📊',rx:.6,ry:.33},
        {label:'IAM',    icon:'🔐',rx:.3,ry:.54},
        {label:'Pub/Sub', icon:'📡',rx:.5,ry:.6},
        {label:'Firebase',icon:'🔥',rx:.7,ry:.5},
        {label:'GKE',    icon:'⛵',rx:.15,ry:.6},
        {label:'CDN',    icon:'🌐',rx:.78,ry:.3},
      ];
      this.nodes=SVCS.map((s,i)=>({...s,px:s.rx*w,py:s.ry*h,op:0,sc:0,delay:i*180,phase:Math.random()*Math.PI*2}));
      this.edges=[[0,1],[1,2],[0,3],[3,4],[4,5],[1,3],[2,5],[0,6],[2,7]].map(([a,b])=>({a,b,prog:0,dataPh:0}));
      this.clouds=Array.from({length:5},()=>({x:Math.random()*w,y:h*.04+Math.random()*h*.18,r:38+Math.random()*55,vy:-.11-Math.random()*.07,op:.04+Math.random()*.055}));
      this.startT=Date.now();
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle='rgba(3,14,20,.17)'; ctx.fillRect(0,0,w,h);
      const T=t*.001, elapsed=Date.now()-this.startT;
      this.clouds.forEach(c=>{
        c.y+=c.vy; if(c.y<-80)c.y=h*.38;
        const cg=ctx.createRadialGradient(c.x,c.y,0,c.x,c.y,c.r);
        cg.addColorStop(0,\`rgba(52,168,83,\${c.op})\`); cg.addColorStop(1,'rgba(52,168,83,0)');
        ctx.beginPath(); ctx.arc(c.x,c.y,c.r,0,Math.PI*2); ctx.fillStyle=cg; ctx.fill();
        ctx.beginPath(); ctx.arc(c.x-c.r*.5,c.y+c.r*.25,c.r*.62,0,Math.PI*2);
        ctx.fillStyle=\`rgba(66,133,244,\${c.op*.7})\`; ctx.fill();
      });
      this.edges.forEach(e=>{
        const a=this.nodes[e.a], b=this.nodes[e.b];
        if(a.op<.5||b.op<.5) return;
        e.prog=Math.min(1,e.prog+.014);
        ctx.beginPath(); ctx.moveTo(a.px,a.py); ctx.lineTo(a.px+(b.px-a.px)*e.prog,a.py+(b.py-a.py)*e.prog);
        ctx.strokeStyle='rgba(52,168,83,.2)'; ctx.lineWidth=.9; ctx.stroke();
        if(e.prog>=1){
          e.dataPh=(e.dataPh+.018)%1;
          const dx=a.px+(b.px-a.px)*e.dataPh, dy=a.py+(b.py-a.py)*e.dataPh;
          ctx.beginPath(); ctx.arc(dx,dy,2.5,0,Math.PI*2); ctx.fillStyle='rgba(52,168,83,.6)'; ctx.fill();
        }
      });
      this.nodes.forEach(n=>{
        n.op=Math.min(1,n.op+(elapsed>n.delay?.02:0)); n.sc=Math.min(1,n.sc+(elapsed>n.delay?.022:0));
        if(n.sc<=0) return;
        const fl=Math.sin(T*1.2+n.phase)*6;
        ctx.save(); ctx.globalAlpha=n.op; ctx.translate(n.px,n.py+fl);
        const r=22*n.sc;
        const ng=ctx.createRadialGradient(0,0,0,0,0,r*2);
        ng.addColorStop(0,'rgba(52,168,83,.18)'); ng.addColorStop(1,'rgba(52,168,83,0)');
        ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.fillStyle=ng; ctx.fill();
        ctx.strokeStyle='rgba(52,168,83,.38)'; ctx.lineWidth=1; ctx.stroke();
        ctx.font=\`\${16*n.sc}px sans-serif\`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(n.icon,0,0);
        ctx.font='.38rem "DM Sans",sans-serif'; ctx.fillStyle='rgba(255,255,255,.35)';
        ctx.textBaseline='alphabetic'; ctx.fillText(n.label,0,r+12);
        ctx.restore();
      });
    }
  },

  /* 13 · Firebase — Full fire simulation (FINALE) */
  13: {
    bg: '#050000',
    _mkFlame(w, h) {
      const zone = Math.random();
      return {
        x: w * (.08 + zone * .84), y: h * (.82 + Math.random() * .14),
        vx: (Math.random() - .5) * 2.8, vy: -2.5 - Math.random() * 7.5,
        life: 1, decay: .013 + Math.random() * .018,
        size: 8 + Math.random() * 30, hot: Math.random() > .3,
        wob: Math.random() * Math.PI * 2
      };
    },
    _mkEmber(w, h) {
      return {
        x: w * (.15 + Math.random() * .7), y: h * (.8 + Math.random() * .12),
        vx: (Math.random() - .5) * 4.5, vy: -3 - Math.random() * 6,
        life: 1, decay: .008 + Math.random() * .014, size: 1.5 + Math.random() * 3.5
      };
    },
    _mkSmoke(w, h) {
      return {
        x: w * (.2 + Math.random() * .6), y: h * (.58 + Math.random() * .12),
        vx: (Math.random() - .5) * .8, vy: -.6 - Math.random() * .5,
        life: .6 + Math.random() * .4, decay: .0035, size: 18 + Math.random() * 38
      };
    },
    init(ctx, w, h) {
      this.flames = Array.from({length: 500}, () => this._mkFlame(w, h));
      this.embers = Array.from({length: 180}, () => this._mkEmber(w, h));
      this.smoke  = Array.from({length: 55},  () => this._mkSmoke(w, h));
      this.rings = []; this.sparks = [];
      this.glowPulse = 0;
    },
    draw(ctx, w, h, t) {
      ctx.fillStyle = 'rgba(5,0,0,.12)'; ctx.fillRect(0, 0, w, h);
      this.glowPulse += .025;

      // Multi-layer ground glow
      [[w*.5,h*.95,w*.55,'rgba(255,60,0,.22)'],[w*.3,h*.9,w*.28,'rgba(255,140,0,.14)'],[w*.72,h*.9,w*.28,'rgba(234,67,53,.12)']].forEach(([gx,gy,gr,gc]) => {
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr * (1 + .08 * Math.sin(this.glowPulse)));
        g.addColorStop(0, gc); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      });

      // Smoke layer
      this.smoke.forEach((s, i) => {
        s.x += s.vx + Math.sin(t * .0018 + s.x * .012) * .4;
        s.y += s.vy; s.life -= s.decay;
        if (s.life <= 0) this.smoke[i] = this._mkSmoke(w, h);
        ctx.beginPath(); ctx.arc(s.x, s.y, s.size * (2 - s.life), 0, Math.PI * 2);
        ctx.fillStyle = \`rgba(55,22,8,\${s.life * .045})\`; ctx.fill();
      });

      // Main flame particles — sorted back-to-front by size for depth
      this.flames.sort((a, b) => b.size - a.size).forEach((f, i) => {
        f.x += f.vx + Math.sin(t * .0022 + f.wob + f.y * .018) * 1.1;
        f.y += f.vy; f.vy += .028; f.life -= f.decay;
        if (f.life <= 0) this.flames[i] = this._mkFlame(w, h);
        const r = f.size * Math.max(.04, f.life);
        const ff = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
        if (f.hot) {
          ff.addColorStop(0,   'rgba(255,255,230,.99)');
          ff.addColorStop(.1,  'rgba(255,200,60,.95)');
          ff.addColorStop(.38, 'rgba(255,100,0,.72)');
          ff.addColorStop(.72, 'rgba(200,30,0,.38)');
          ff.addColorStop(1,   'rgba(120,5,0,0)');
        } else {
          ff.addColorStop(0,  'rgba(255,160,30,.88)');
          ff.addColorStop(.35,'rgba(255,55,0,.58)');
          ff.addColorStop(.75,'rgba(150,15,0,.22)');
          ff.addColorStop(1,  'rgba(80,0,0,0)');
        }
        ctx.beginPath(); ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.fillStyle = ff; ctx.fill();
      });

      // Ember sparks
      this.embers.forEach((e, i) => {
        e.x += e.vx + Math.sin(t * .003 + e.y * .05) * .7;
        e.y += e.vy; e.vy += .045; e.life -= e.decay;
        if (e.life <= 0) this.embers[i] = this._mkEmber(w, h);
        const eg = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.size * 2.8);
        eg.addColorStop(0, 'rgba(255,240,130,.99)');
        eg.addColorStop(.5, 'rgba(255,130,20,.55)');
        eg.addColorStop(1,  'rgba(200,50,0,0)');
        ctx.beginPath(); ctx.arc(e.x, e.y, e.size * e.life, 0, Math.PI * 2);
        ctx.fillStyle = eg; ctx.fill();
      });

      // Expanding ground rings
      if (Math.random() > .96) this.rings.push({
        x: w * .2 + Math.random() * w * .6, y: h * .87, r: 0, life: 1
      });
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const sr = this.rings[i]; sr.r += 5; sr.life -= .05;
        if (sr.life <= 0) { this.rings.splice(i, 1); continue; }
        ctx.beginPath(); ctx.ellipse(sr.x, sr.y, sr.r, sr.r * .2, 0, 0, Math.PI * 2);
        ctx.strokeStyle = \`rgba(255,185,55,\${sr.life * .5})\`;
        ctx.lineWidth = sr.life * 3; ctx.stroke();
      }
    }
  }
}; // ← close SHOWCASE_SCENES_FIXED object
/* ══════════════════════════════════════════
   SHOWCASE CONTROLLER
══════════════════════════════════════════ */
let _psCanvas, _psCtx, _psRunning=false, _psRafId=null; let _isFinalePresenter = false;

/* Google Flow (Merzougui) — guaranteed working pipeline animation */
const GOOGLE_FLOW_SCENE = {
  bg: '#030d08',
  init(ctx, w, h) {
    this.pipes = [
      {x1:w*.05,y1:h*.5,x2:w*.3,y2:h*.3,col:'#4285F4'},{x1:w*.05,y1:h*.5,x2:w*.3,y2:h*.7,col:'#34A853'},
      {x1:w*.3,y1:h*.3,x2:w*.6,y2:h*.2,col:'#4285F4'},{x1:w*.3,y1:h*.3,x2:w*.6,y2:h*.5,col:'#FBBC05'},
      {x1:w*.3,y1:h*.7,x2:w*.6,y2:h*.5,col:'#34A853'},{x1:w*.6,y1:h*.2,x2:w*.95,y2:h*.4,col:'#4285F4'},
      {x1:w*.6,y1:h*.5,x2:w*.95,y2:h*.4,col:'#FBBC05'},{x1:w*.6,y1:h*.8,x2:w*.95,y2:h*.6,col:'#EA4335'}
    ];
    this.packets = []; this.packetTimer = 0;
  },
  draw(ctx, w, h, t) {
    ctx.fillStyle = 'rgba(3,13,8,.22)'; ctx.fillRect(0, 0, w, h);
    this.pipes.forEach(pipe => {
      ctx.beginPath(); ctx.moveTo(pipe.x1, pipe.y1); ctx.lineTo(pipe.x2, pipe.y2);
      ctx.strokeStyle = pipe.col + '55'; ctx.lineWidth = 2.5; ctx.stroke();
    });
    this.packetTimer++;
    if (this.packetTimer % 12 === 0) {
      const pipe = this.pipes[Math.floor(Math.random() * this.pipes.length)];
      this.packets.push({x:pipe.x1,y:pipe.y1,tx:pipe.x2,ty:pipe.y2,p:0,col:pipe.col,speed:.015+Math.random()*.01});
    }
    this.packets = this.packets.filter(pk => {
      pk.p += pk.speed;
      const x = pk.x + (pk.tx - pk.x) * pk.p, y = pk.y + (pk.ty - pk.y) * pk.p;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
      g.addColorStop(0, pk.col + 'ff'); g.addColorStop(1, pk.col + '00');
      ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
      return pk.p < 1;
    });
  }
};

function openPresenterShowcase(p) {
  const sc = document.getElementById('presenterShowcase');
  // Explicit scene for Merzougui (num 3 / Google Flow) — use guaranteed working animation
  let scene = (p.num === 3) ? GOOGLE_FLOW_SCENE : null;
  if (!scene || !scene.draw) scene = SHOWCASE_SCENES_FIXED[p.num];
  if (!scene || !scene.draw) scene = (typeof TOOL_INTRO_SCENES !== 'undefined' && TOOL_INTRO_SCENES[p.num]) || scene;
  if (!scene || !scene.draw) scene = (typeof TOPIC_SCENES !== 'undefined' && TOPIC_SCENES[p.num]) || scene;
  if (!scene || !scene.draw) return;

  sc.style.background = scene.bg;

  document.getElementById('pscGlow').style.background =
    \`radial-gradient(circle,\${p.accent}14 0%,transparent 68%)\`;

  const badge = document.getElementById('pscBadge');
  badge.textContent = \`Workshop \${p.num}\`;
  badge.style.cssText += \`;color:\${p.accent};border-color:\${p.accent}55;background:\${p.accent}12\`;

  const emojiEl = document.getElementById('pscEmoji');
  emojiEl.textContent = p.emoji;
  emojiEl.style.filter = \`drop-shadow(0 0 32px \${p.accent})\`;

  const nameEl = document.getElementById('pscName');
  nameEl.textContent = p.name;
  nameEl.style.background = \`linear-gradient(135deg,#fff 0%,\${p.accent} 45%,#FBBC05 100%)\`;
  nameEl.style.webkitBackgroundClip = 'text';
  nameEl.style.backgroundClip = 'text';
  nameEl.style.webkitTextFillColor = 'transparent';
  nameEl.style.filter = \`drop-shadow(0 0 28px \${p.accent}88)\`;

  document.getElementById('pscLine').style.background =
    \`linear-gradient(90deg,transparent,\${p.accent},#FBBC05,transparent)\`;

  const topicEl = document.getElementById('pscTopic');
  topicEl.textContent = p.topic;
  topicEl.style.color = p.accent + 'cc';

  document.getElementById('pscDate').textContent = p.date;

  document.getElementById('pscTags').innerHTML = p.tags.map(tag =>
    \`<span class="psc-tag-item" style="color:\${p.accent};border-color:\${p.accent}55;background:\${p.accent}12">\${tag}</span>\`
  ).join('');

  document.getElementById('pscQuote').textContent = p.quote;

  const slidesBtn = document.getElementById('pscSlides');
  slidesBtn.href = p.slides;
  slidesBtn.style.background = \`linear-gradient(135deg,\${p.accent},\${p.accent}cc)\`;
  slidesBtn.style.boxShadow = \`0 6px 28px \${p.accent}55\`;
  slidesBtn.style.setProperty('--btn-glow', p.accent + '55');

  const animIds = ['pscBadge','pscEmoji','pscName','pscLine','pscTopic','pscDate','pscTags','pscQuote','pscActions'];
  animIds.forEach(id => {
    const el = document.getElementById(id);
    el.style.animation = 'none';
    void el.offsetHeight;
    el.style.animation = '';
  });

  sc.classList.add('active');

  _psCanvas = document.getElementById('psCanvas');
  _psCtx = _psCanvas.getContext('2d');
  _psCanvas.width = window.innerWidth;
  _psCanvas.height = window.innerHeight;
  _psRunning = true;

  if(scene.init) scene.init(_psCtx, _psCanvas.width, _psCanvas.height);

  if(_psRafId) cancelAnimationFrame(_psRafId);
  (function loop(ts) {
    if(!_psRunning) return;
    try {
      if(_psCanvas.width !== window.innerWidth || _psCanvas.height !== window.innerHeight){
        _psCanvas.width = window.innerWidth; _psCanvas.height = window.innerHeight;
        if(scene.init) scene.init(_psCtx, _psCanvas.width, _psCanvas.height);
      }
      scene.draw(_psCtx, _psCanvas.width, _psCanvas.height, ts);
    } catch(e) { console.warn('Presenter scene draw error:', e); }
    _psRafId = requestAnimationFrame(loop);
  })(0);

  const roots=[196,220,247,261,294,330,349,392,440,494,523,587,659];
  const root=roots[(p.num-1)%roots.length];
  kick(0,.7); bass(root/2,2.2,.3,.04);
  audioPad([root,root*1.25,root*1.5,root*2],4,.08,.1);
  [root,root*1.5,root*2,root*2.5,root*3].forEach((f,i)=>chime(f,.12+i*.14,.2,i%2===0?.4:-.4));
  crackle(.06,.2); cheer(.25,.32);
  for(let i=0;i<55;i++) confPieces.push(new CP(
    window.innerWidth*.15+Math.random()*window.innerWidth*.7,
    window.innerHeight*.15+Math.random()*window.innerHeight*.5
  ));
  if(!confRunning){
    confC.style.opacity='1'; confRunning=true;
    (function cl(){if(!confRunning){confCtx.clearRect(0,0,confW,confH);return;}confCtx.clearRect(0,0,confW,confH);confPieces.forEach(pp=>{pp.upd();pp.drw(confCtx);});requestAnimationFrame(cl);})();
    setTimeout(()=>{confRunning=false;},5500);
  }
}

function closePresentersShowcase() {
  _psRunning = false;
  _isFinalePresenter = false;
  if(_psRafId){ cancelAnimationFrame(_psRafId); _psRafId=null; }
  const sc = document.getElementById('presenterShowcase');
  sc.style.transition = 'opacity .5s ease'; sc.style.opacity = '0';
  setTimeout(()=>{
    sc.classList.remove('active');
    sc.style.opacity=''; sc.style.transition='';
    // Always return to All Presenters grid (never jump to main celebration)
    const psScene = document.getElementById('presentersScene');
    psScene.classList.add('active');
    document.getElementById('psHeader').classList.add('v');
    document.querySelectorAll('.ps-card').forEach(c => c.classList.add('v'));
    document.getElementById('psMainBtn').classList.add('v');
  }, 520);
  chime(392,0,.08,-.3); chime(294,.1,.06,.3);
}

/* ══════ BOOT ══════ */
function initSession(){
  console.log('🚀 initSession called, readyState:', document.readyState);
  try{
    // Initialize entry canvas FIRST
    console.log('📍 Initializing entry canvas...');
    if(!initEnCanvas()) {
      console.error('❌ Failed to initialize entry canvas');
      return;
    }
    resizeEn();
    console.log('✓ Entry canvas initialized');
    
    // Check critical elements exist
    const entryOverlay = document.getElementById('entryOverlay');
    const enCard = document.getElementById('en-card');
    
    console.log('✓ entryOverlay:', !!entryOverlay);
    console.log('✓ en-card:', !!enCard);
    
    if(!entryOverlay || !enCard){
      console.error('❌ Critical elements missing!');
      return;
    }
    
    window._cautPlayed=false;window._warnPlayed=false;
    const ei=document.getElementById('endTime');
    if(ei){
      const now=new Date(),target=new Date(now);target.setHours(22,20,0,0);
      if(target<=now){
        const plus5=new Date(now.getTime()+5*60000);
        ei.value=\`\${padZero(plus5.getHours())}:\${padZero(plus5.getMinutes())}\`;
      } else {
        ei.value='22:20';
      }
    }
    const sb=document.getElementById('skipBtn');
    if(sb)sb.style.opacity='0';
    
    console.log('✓ About to call runEntryAnimation...');
    runEntryAnimation();
    console.log('✓ runEntryAnimation completed');
  }catch(e){
    console.error('❌ Init error:', e);
    console.error('Stack:', e.stack);
  }
}

console.log('📍 Script loading, readyState:', document.readyState);

if(document.readyState==='loading'){
  console.log('📍 Document still loading, attaching DOMContentLoaded...');
  document.addEventListener('DOMContentLoaded',()=>{
    console.log('📍 DOMContentLoaded fired');
    initSession();
  });
  window.addEventListener('load',()=>{
    console.log('📍 window.load fired');
    initSession();
  });
}else{
  console.log('📍 Document already loaded, triggering immediately');
  setTimeout(initSession,80);
}
function cycleShowcaseScenes(){
  const canvas = document.getElementById('showcaseCanvas');
  const ctx = canvas.getContext('2d');
  canvas.style.opacity = '0.82';
  let rafId = null, running = true, sceneIdx = 1, sceneStart = null;

  const DWELL_MS = 2000; // ms per presenter scene (longer for better visibility)

  function renderLabel(p) {
    const w = canvas.width, h = canvas.height;
    // Clean compact info card with same key details as presenter cards
    const cardW = Math.min(560, w * .78);
    const cardH = 92;
    const x = (w - cardW) / 2;
    const y = Math.max(18, h * .08);

    ctx.save();
    ctx.globalAlpha = .92;
    ctx.fillStyle = 'rgba(8,12,22,.58)';
    ctx.strokeStyle = 'rgba(255,255,255,.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 16);
    ctx.fill();
    ctx.stroke();

    // Accent top line
    const ag = ctx.createLinearGradient(x, y, x + cardW, y);
    ag.addColorStop(0, p.accent);
    ag.addColorStop(1, 'rgba(255,255,255,.7)');
    ctx.strokeStyle = ag;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 14, y + 8);
    ctx.lineTo(x + cardW - 14, y + 8);
    ctx.stroke();

    // Line 1: workshop + date
    ctx.font = '700 11px "JetBrains Mono",monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = p.accent;
    ctx.fillText(\`WORKSHOP \${p.num}\`, x + 16, y + 18);
    ctx.fillStyle = 'rgba(255,255,255,.72)';
    const dateText = \`\${p.date || ''}\`.toUpperCase();
    const dateW = ctx.measureText(dateText).width;
    ctx.fillText(dateText, x + cardW - dateW - 16, y + 18);

    // Line 2: name + emoji
    ctx.font = '900 24px "Playfair Display",serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText((p.name || '').toUpperCase(), x + 16, y + 36);
    ctx.font = '22px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(p.emoji || '🎤', x + cardW - 16, y + 38);

    // Line 3: topic
    ctx.textAlign = 'left';
    ctx.font = '700 11px "DM Sans",sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    const topic = \`\${p.topic || ''}\`.toUpperCase();
    ctx.fillText(topic.length > 62 ? topic.slice(0, 59) + '...' : topic, x + 16, y + 72);
    ctx.restore();
  }

  function playScene(num, ts) {
    if (!running) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const p = PRESENTERS[num - 1];
    const scene = SHOWCASE_SCENES_FIXED[num];
    if (!scene) return;
    if (scene.init) scene.init(ctx, canvas.width, canvas.height);
    sceneStart = ts;

    if(rafId) cancelAnimationFrame(rafId);

    function loop(now) {
      if (!running) return;
      const elapsed = now - sceneStart;
      if (elapsed > DWELL_MS) {
        const next = sceneIdx >= 13 ? 1 : sceneIdx + 1;
        sceneIdx = next;
        playScene(next, now);
        return;
      }
      // Smoother fade in/out at scene edges
      const fadeIn  = Math.min(1, elapsed / 400);
      const fadeOut = Math.min(1, (DWELL_MS - elapsed) / 400);
      canvas.style.opacity = String(.75 * fadeIn * fadeOut + .22);

      scene.draw(ctx, canvas.width, canvas.height, now);
      renderLabel(p);
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);
  }

  // Kick off
  requestAnimationFrame(ts => playScene(sceneIdx, ts));

  // After all 13 have cycled (~19.5s), lock to Firebase fire as permanent bg
  const TOTAL_MS = 13 * DWELL_MS + 500;
  setTimeout(() => {
    running = false;
    if(rafId) cancelAnimationFrame(rafId);

    const fireScene = SHOWCASE_SCENES_FIXED[13];
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.opacity = '0.82';
    if(fireScene.init) fireScene.init(ctx, canvas.width, canvas.height);
    let fireRunning = true;
    function fireBg(ts) {
      if (!fireRunning) return;
      fireScene.draw(ctx, canvas.width, canvas.height, ts);
      requestAnimationFrame(fireBg);
    }
    requestAnimationFrame(fireBg);

    // Kill fire when cinema/curtains start
    setTimeout(() => {
      fireRunning = false;
      canvas.style.opacity = '0';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 20000);
  }, TOTAL_MS);
}
<\/script>
</body>
</html>`,d=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.jsx=n})),f=e(((e,t)=>{t.exports=d()}))();function p(e,t,n){let r=e.indexOf(t);if(r===-1)return null;let i=e.indexOf(n,r+t.length);return i===-1?null:e.slice(r+t.length,i)}function m(){let e=(0,l.useRef)(null);return(0,l.useEffect)(()=>{let t=e.current;if(!t)return;let n=window;if(n.__ANIM_WORKSHOP_BOOTSTRAPPED__)return;n.__ANIM_WORKSHOP_BOOTSTRAPPED__=!0;let r=p(u,`<style>`,`</style>`),i=p(u,`<body>`,`</body>`),a=p(u,`<script>`,`<\/script>`);if(!r||!i||!a){t.textContent=`Failed to parse animation.css. Make sure it contains <style>, <body>, and <script> tags.`;return}try{new DOMParser().parseFromString(u,`text/html`).head.querySelectorAll(`link[rel="stylesheet"]`).forEach(e=>{let t=e.getAttribute(`href`);t&&(document.head.querySelector(`link[href="${t}"]`)||document.head.appendChild(e.cloneNode(!0)))})}catch{}let o=document.createElement(`style`);o.setAttribute(`data-anim-workshop`,`1`),o.textContent=r,document.head.appendChild(o);let s=i.replace(/<script>[\s\S]*?<\/script>\s*$/,``);t.style.position=`fixed`,t.style.inset=`0`,t.style.overflow=`hidden`,t.innerHTML=s;let c=document.createElement(`script`);return c.setAttribute(`data-anim-workshop`,`1`),c.textContent=a,document.body.appendChild(c),()=>{o.remove(),c.remove()}},[]),(0,f.jsx)(`div`,{ref:e})}function h(){return(0,f.jsx)(m,{})}(0,c.createRoot)(document.getElementById(`root`)).render((0,f.jsx)(h,{}));