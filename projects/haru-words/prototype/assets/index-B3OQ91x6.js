var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var ne=Array.isArray;function re(){}var x={H:null,A:null,T:null,S:null},ie=Object.prototype.hasOwnProperty;function S(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ae(e,t){return S(e.type,t,e.props)}function oe(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function se(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ce=/\/+/g;function C(e,t){return typeof e==`object`&&e&&e.key!=null?se(``+e.key):t.toString(36)}function le(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(re,re):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ue(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ue(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+C(e,0):a,ne(o)?(i=``,c!=null&&(i=c.replace(ce,`$&/`)+`/`),ue(o,r,i,``,function(e){return e})):o!=null&&(oe(o)&&(o=ae(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ce,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ne(e))for(var u=0;u<e.length;u++)a=e[u],s=l+C(a,u),c+=ue(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+C(a,u++),c+=ue(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ue(le(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function de(e,t,n){if(e==null)return e;var r=[],i=0;return ue(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function fe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var pe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function me(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(re,pe)}catch(e){pe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function he(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else me(he.bind(null,e))}var ge={map:de,forEach:function(e,t,n){de(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return de(e,function(){t++}),t},toArray:function(e){return de(e,function(e){return e})||[]},only:function(e){if(!oe(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=ge,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=he,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ie.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return S(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ie.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return S(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=oe,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:fe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=me,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ae());else{var t=n(l);t!==null&&ce(ee,t.startTime-e)}}}var te=!1,ne=-1,re=5,x=-1;function ie(){return g?!0:!(e.unstable_now()-x<re)}function S(){if(g=!1,te){var t=e.unstable_now();x=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ie());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():te=!1}}}var ae;if(typeof y==`function`)ae=function(){y(S)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=S,ae=function(){se.postMessage(null)}}else ae=function(){_(S,0)};function ce(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):re=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,ce(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ae()))),r},e.unstable_shouldYield=ie,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return l(e,t,null,n)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var ee=null,te=null;function ne(e,t,n){return e===n||e===t&&(ee=e,!0)}function re(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ie(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,ae=Symbol.for(`react.element`),oe=Symbol.for(`react.transitional.element`),se=Symbol.for(`react.portal`),ce=Symbol.for(`react.fragment`),C=Symbol.for(`react.strict_mode`),le=Symbol.for(`react.profiler`),ue=Symbol.for(`react.consumer`),de=Symbol.for(`react.context`),fe=Symbol.for(`react.forward_ref`),pe=Symbol.for(`react.suspense`),me=Symbol.for(`react.suspense_list`),he=Symbol.for(`react.memo`),ge=Symbol.for(`react.lazy`),_e=Symbol.for(`react.activity`),ve=Symbol.for(`react.legacy_hidden`),ye=Symbol.for(`react.memo_cache_sentinel`),be=Symbol.for(`react.view_transition`),xe=Symbol.for(`react.recoverable`),Se=Symbol.iterator;function Ce(e){return typeof e!=`object`||!e?null:(e=Se&&e[Se]||e[`@@iterator`],typeof e==`function`?e:null)}var we=Symbol.for(`react.client.reference`);function Te(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===we?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ce:return`Fragment`;case le:return`Profiler`;case C:return`StrictMode`;case pe:return`Suspense`;case me:return`SuspenseList`;case _e:return`Activity`;case be:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case se:return`Portal`;case de:return e.displayName||`Context`;case ue:return(e._context.displayName||`Context`)+`.Consumer`;case fe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case he:return t=e.displayName||null,t===null?Te(e.type)||`Memo`:t;case ge:t=e._payload,e=e._init;try{return Te(e(t))}catch{}}return null}var Ee=Array.isArray,w=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De={pending:!1,data:null,method:null,action:null},Oe=[],ke=-1;function Ae(e){return{current:e}}function E(e){0>ke||(e.current=Oe[ke],Oe[ke]=null,ke--)}function D(e,t){ke++,Oe[ke]=e.current,e.current=t}var je=Ae(null),Me=Ae(null),Ne=Ae(null),Pe=Ae(null);function Fe(e,t){switch(D(Ne,t),D(Me,e),D(je,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}E(je),D(je,e)}function Ie(){E(je),E(Me),E(Ne)}function Le(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,D(Pe,e)),t=je.current;var n=dp(t,e.type);t!==n&&(D(Me,e),D(je,n))}function Re(e){Me.current===e&&(E(je),E(Me)),Pe.current===e&&(E(Pe),sh._currentValue=De)}var ze,Be;function Ve(e){if(ze===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ze=t&&t[1]||``,Be=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ze+e+Be}var He=!1;function Ue(e,t){if(!e||He)return``;He=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{He=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ve(n):``}function We(e,t){switch(e.tag){case 26:case 27:case 5:return Ve(e.type);case 16:return Ve(`Lazy`);case 13:return e.child!==t&&t!==null?Ve(`Suspense Fallback`):Ve(`Suspense`);case 19:return Ve(`SuspenseList`);case 0:case 15:return Ue(e.type,!1);case 11:return Ue(e.type.render,!1);case 1:return Ue(e.type,!0);case 31:return Ve(`Activity`);case 30:return Ve(`ViewTransition`);default:return``}}function Ge(e){try{var t=``,n=null;do t+=We(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ke=Object.prototype.hasOwnProperty,qe=t.unstable_scheduleCallback,Je=t.unstable_cancelCallback,Ye=t.unstable_shouldYield,Xe=t.unstable_requestPaint,Ze=t.unstable_now,Qe=t.unstable_getCurrentPriorityLevel,$e=t.unstable_ImmediatePriority,et=t.unstable_UserBlockingPriority,tt=t.unstable_NormalPriority,nt=t.unstable_LowPriority,rt=t.unstable_IdlePriority,it=t.log,at=t.unstable_setDisableYieldValue,ot=null,st=null;function ct(e){if(typeof it==`function`&&at(e),st&&typeof st.setStrictMode==`function`)try{st.setStrictMode(ot,e)}catch{}}var lt=Math.clz32?Math.clz32:ft,ut=Math.log,dt=Math.LN2;function ft(e){return e>>>=0,e===0?32:31-(ut(e)/dt|0)|0}var pt=256,mt=262144,ht=4194304;function gt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function _t(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=gt(n))):i=gt(o):i=gt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=gt(n))):i=gt(o)):i=gt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function vt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-lt(n),i=1<<r;t|=e[r],n&=~i}return t}function bt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function xt(){var e=ht;return ht<<=1,!(ht&62914560)&&(ht=4194304),e}function St(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ct(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-lt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Tt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Tt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-lt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Et(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-lt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Dt(e,t){var n=t&-t;return n=n&42?1:Ot(n),(n&(e.suspendedLanes|t))===0?n:0}function Ot(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function kt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function At(){var e=T.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function jt(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var Mt=Math.random().toString(36).slice(2),Nt=`__reactFiber$`+Mt,Pt=`__reactProps$`+Mt,Ft=`__reactContainer$`+Mt,It=`__reactEvents$`+Mt,Lt=`__reactListeners$`+Mt,Rt=`__reactHandles$`+Mt,zt=`__reactResources$`+Mt,Bt=`__reactMarker$`+Mt,Vt=`__reactLoad$`+Mt;function Ht(e){delete e[Nt],delete e[Pt],delete e[Lt],delete e[Rt]}function Ut(e){var t;if(t=e[Nt])return t;for(var n=e.parentNode;n;){if(t=n[Ft]||n[Nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Nt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Wt(e){if(e=e[Nt]||e[Ft]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Gt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Kt(e){var t=e[zt];return t||=e[zt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function O(e){e[Bt]=!0}function qt(e){e[Vt]=void 0}var Jt=new Set,Yt={};function Xt(e,t){Zt(e,t),Zt(e+`Capture`,t)}function Zt(e,t){for(Yt[e]=t,e=0;e<t.length;e++)Jt.add(t[e])}var Qt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),$t={},en={};function tn(e){return Ke.call(en,e)?!0:Ke.call($t,e)?!1:Qt.test(e)?en[e]=!0:($t[e]=!0,!1)}var k=!1;function nn(){var e=k;return k=!1,e}function rn(e,t,n){if(tn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function an(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function on(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function sn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function cn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ln(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function un(e){if(!e._valueTracker){var t=cn(e)?`checked`:`value`;e._valueTracker=ln(e,t,``+e[t])}}function dn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=cn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var fn=/[\n"\\]/g;function pn(e){return e.replace(fn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function mn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+sn(t)):e.value!==``+sn(t)&&(e.value=``+sn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):gn(e,sn(n)):o===`number`&&e.value==t?gn(e,sn(e.value)):gn(e,sn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+sn(s):e.removeAttribute(`name`)}function hn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){un(e);return}n=n==null?``:``+sn(n),t=t==null?n:``+sn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),un(e)}function gn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function _n(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+sn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function vn(e,t,n){t!=null&&(t=``+sn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+sn(n)}function yn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(Ee(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=sn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),un(e)}function bn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var xn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Sn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||xn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Cn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,k=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(Sn(e,i,r),k=!0)}else for(var a in t)t.hasOwnProperty(a)&&Sn(e,a,t[a])}function wn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Tn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),En=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dn(e){return En.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function On(){}var kn=null;function An(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var jn=null,Mn=null;function Nn(e){var t=Wt(e);if(t&&(e=t.stateNode)){var n=e[Pt]||null;switch(e=t.stateNode,t.type){case`input`:if(mn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+pn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Pt]||null;if(!i)throw Error(s(90));mn(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&dn(r)}break;case`textarea`:vn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&_n(e,!!n.multiple,t,!1)}}}var Pn=!1;function Fn(e,t,n){if(Pn)return e(t,n);Pn=!0;try{return e(t)}finally{if(Pn=!1,(jn!==null||Mn!==null)&&(zd(),jn&&(t=jn,e=Mn,Mn=jn=null,Nn(t),e)))for(t=0;t<e.length;t++)Nn(e[t])}}function In(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Pt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var Ln=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Rn=!1;if(Ln)try{var zn={};Object.defineProperty(zn,"passive",{get:function(){Rn=!0}}),window.addEventListener(`test`,zn,zn),window.removeEventListener(`test`,zn,zn)}catch{Rn=!1}var Bn=null,Vn=null,Hn=null;function Un(){if(Hn)return Hn;var e,t=Vn,n=t.length,r,i=`value`in Bn?Bn.value:Bn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Hn=i.slice(e,1<r?1-r:void 0)}function Wn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Gn(){return!0}function Kn(){return!1}function qn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Gn:Kn,this.isPropagationStopped=Kn,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Gn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Gn)},persist:function(){},isPersistent:Gn}),t}var Jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yn=qn(Jn),Xn=S({},Jn,{view:0,detail:0}),Zn=qn(Xn),Qn,$n,er,tr=S({},Xn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==er&&(er&&e.type===`mousemove`?(Qn=e.screenX-er.screenX,$n=e.screenY-er.screenY):$n=Qn=0,er=e),Qn)},movementY:function(e){return`movementY`in e?e.movementY:$n}}),nr=qn(tr),rr=qn(S({},tr,{dataTransfer:0})),ir=qn(S({},Xn,{relatedTarget:0})),ar=qn(S({},Jn,{animationName:0,elapsedTime:0,pseudoElement:0})),or=qn(S({},Jn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),sr=qn(S({},Jn,{data:0})),cr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},lr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ur={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function dr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ur[e])?!!t[e]:!1}function fr(){return dr}var pr=qn(S({},Xn,{key:function(e){if(e.key){var t=cr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Wn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?lr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fr,charCode:function(e){return e.type===`keypress`?Wn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Wn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),mr=qn(S({},tr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),hr=qn(S({},Jn,{submitter:0})),gr=qn(S({},Xn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fr})),_r=qn(S({},Jn,{propertyName:0,elapsedTime:0,pseudoElement:0})),vr=qn(S({},tr,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),yr=qn(S({},Jn,{newState:0,oldState:0,source:0})),br=[9,13,27,32],xr=Ln&&`CompositionEvent`in window,Sr=null;Ln&&`documentMode`in document&&(Sr=document.documentMode);var Cr=Ln&&`TextEvent`in window&&!Sr,wr=Ln&&(!xr||Sr&&8<Sr&&11>=Sr),Tr=` `,Er=!1;function Dr(e,t){switch(e){case`keyup`:return br.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Or(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var kr=!1;function Ar(e,t){switch(e){case`compositionend`:return Or(t);case`keypress`:return t.which===32?(Er=!0,Tr):null;case`textInput`:return e=t.data,e===Tr&&Er?null:e;default:return null}}function jr(e,t){if(kr)return e===`compositionend`||!xr&&Dr(e,t)?(e=Un(),Hn=Vn=Bn=null,kr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return wr&&t.locale!==`ko`?null:t.data;default:return null}}var Mr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Mr[e.type]:t===`textarea`}function Pr(e,t,n,r){jn?Mn?Mn.push(r):Mn=[r]:jn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Yn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Fr=null,Ir=null;function Lr(e){Vf(e,0)}function Rr(e){if(dn(Gt(e)))return e}function zr(e,t){if(e===`change`)return t}var Br=!1;if(Ln){var Vr;if(Ln){var Hr=`oninput`in document;if(!Hr){var Ur=document.createElement(`div`);Ur.setAttribute(`oninput`,`return;`),Hr=typeof Ur.oninput==`function`}Vr=Hr}else Vr=!1;Br=Vr&&(!document.documentMode||9<document.documentMode)}function Wr(){Fr&&(Fr.detachEvent(`onpropertychange`,Gr),Ir=Fr=null)}function Gr(e){if(e.propertyName===`value`&&Rr(Ir)){var t=[];Pr(t,Ir,e,An(e)),Fn(Lr,t)}}function Kr(e,t,n){e===`focusin`?(Wr(),Fr=t,Ir=n,Fr.attachEvent(`onpropertychange`,Gr)):e===`focusout`&&Wr()}function qr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Rr(Ir)}function Jr(e,t){if(e===`click`)return Rr(t)}function Yr(e,t){if(e===`input`||e===`change`)return Rr(t)}function Xr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Zr=typeof Object.is==`function`?Object.is:Xr;function Qr(e,t){if(Zr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ke.call(t,i)||!Zr(e[i],t[i]))return!1}return!0}function $r(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ei(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ti(e,t){var n=ei(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ei(n)}}function ni(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ni(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ri(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=$r(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=$r(e.document)}return t}function ii(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ai=Ln&&`documentMode`in document&&11>=document.documentMode,oi=null,si=null,ci=null,li=!1;function ui(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;li||oi==null||oi!==$r(r)||(r=oi,`selectionStart`in r&&ii(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ci&&Qr(ci,r)||(ci=r,r=Jf(si,`onSelect`),0<r.length&&(t=new Yn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=oi)))}function di(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var fi={animationend:di(`Animation`,`AnimationEnd`),animationiteration:di(`Animation`,`AnimationIteration`),animationstart:di(`Animation`,`AnimationStart`),transitionrun:di(`Transition`,`TransitionRun`),transitionstart:di(`Transition`,`TransitionStart`),transitioncancel:di(`Transition`,`TransitionCancel`),transitionend:di(`Transition`,`TransitionEnd`)},pi={},mi={};Ln&&(mi=document.createElement(`div`).style,`AnimationEvent`in window||(delete fi.animationend.animation,delete fi.animationiteration.animation,delete fi.animationstart.animation),`TransitionEvent`in window||delete fi.transitionend.transition);function hi(e){if(pi[e])return pi[e];if(!fi[e])return e;var t=fi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in mi)return pi[e]=t[n];return e}var gi=hi(`animationend`),_i=hi(`animationiteration`),vi=hi(`animationstart`),yi=hi(`transitionrun`),bi=hi(`transitionstart`),xi=hi(`transitioncancel`),Si=hi(`transitionend`),Ci=new Map,wi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);wi.push(`scrollEnd`);function Ti(e,t){Ci.set(e,t),Xt(t,[e])}var Ei=0;function Di(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Ei++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Oi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function ki(e,t){return e=Oi(e),t=Oi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Ai=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ji=[],Mi=0,Ni=0;function Pi(){for(var e=Mi,t=Ni=Mi=0;t<e;){var n=ji[t];ji[t++]=null;var r=ji[t];ji[t++]=null;var i=ji[t];ji[t++]=null;var a=ji[t];if(ji[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ri(n,i,a)}}function Fi(e,t,n,r){ji[Mi++]=e,ji[Mi++]=t,ji[Mi++]=n,ji[Mi++]=r,Ni|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ii(e,t,n,r){return Fi(e,t,n,r),zi(e)}function Li(e,t){return Fi(e,null,null,t),zi(e)}function Ri(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-lt(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function zi(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Bi={};function Vi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hi(e,t,n,r){return new Vi(e,t,n,r)}function Ui(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Wi(e,t){var n=e.alternate;return n===null?(n=Hi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Gi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ki(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Ui(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,je.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case _e:return e=Hi(31,n,t,i),e.elementType=_e,e.lanes=a,e;case ce:return qi(n.children,i,a,t);case C:o=8,i|=24;break;case le:return e=Hi(12,n,t,i|2),e.elementType=le,e.lanes=a,e;case pe:return e=Hi(13,n,t,i),e.elementType=pe,e.lanes=a,e;case me:return e=Hi(19,n,t,i),e.elementType=me,e.lanes=a,e;case ve:case be:return e=i|32,e=Hi(30,n,t,e),e.elementType=be,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case de:o=10;break e;case ue:o=9;break e;case fe:o=11;break e;case he:o=14;break e;case ge:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Hi(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function qi(e,t,n,r){return e=Hi(7,e,r,t),e.lanes=n,e}function Ji(e,t,n){return e=Hi(6,e,null,t),e.lanes=n,e}function Yi(e){var t=Hi(18,null,null,0);return t.stateNode=e,t}function Xi(e,t,n){return t=Hi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Zi=new WeakMap;function Qi(e,t){if(typeof e==`object`&&e){var n=Zi.get(e);return n===void 0?(t={value:e,source:t,stack:Ge(t)},Zi.set(e,t),t):n}return{value:e,source:t,stack:Ge(t)}}var $i=[],ea=0,ta=null,na=0,ra=[],ia=0,aa=null,oa=1,sa=``;function ca(e,t){$i[ea++]=na,$i[ea++]=ta,ta=e,na=t}function la(e,t,n){ra[ia++]=oa,ra[ia++]=sa,ra[ia++]=aa,aa=e;var r=oa;e=sa;var i=32-lt(r)-1;r&=~(1<<i),n+=1;var a=32-lt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,oa=1<<32-lt(t)+i|n<<i|r,sa=a+e}else oa=1<<a|n<<i|r,sa=e}function ua(e){e.return!==null&&(ca(e,1),la(e,1,0))}function da(e){for(;e===ta;)ta=$i[--ea],$i[ea]=null,na=$i[--ea],$i[ea]=null;for(;e===aa;)aa=ra[--ia],ra[ia]=null,sa=ra[--ia],ra[ia]=null,oa=ra[--ia],ra[ia]=null}function fa(e,t){ra[ia++]=oa,ra[ia++]=sa,ra[ia++]=aa,oa=t.id,sa=t.overflow,aa=e}var pa=null,A=null,j=!1,ma=null,ha=!1,ga=Error(s(519));function _a(e){throw Ca(Qi(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ga}function va(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Nt]=e,t[Pt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),hn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),yn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=On),t=!0):t=!1,t||_a(e,!0)}function ya(e){for(pa=e.return;pa;)switch(pa.tag){case 5:case 31:case 13:ha=!1;return;case 27:case 3:ha=!0;return;default:pa=pa.return}}function ba(e){if(e!==pa)return!1;if(!j)return ya(e),j=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&A&&_a(e),ya(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));A=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));A=dm(e)}else t===27?(t=A,Sp(e.type)?(e=um,um=null,A=e):A=t):A=pa?lm(e.stateNode.nextSibling):null;return!0}function xa(){A=pa=null,j=!1}function Sa(){var e=ma;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),ma=null),e}function Ca(e){ma===null?ma=[e]:ma.push(e)}var wa=Ae(null),Ta=null,Ea=null;function Da(e,t,n){D(wa,t._currentValue),t._currentValue=n}function Oa(e){e._currentValue=wa.current,E(wa)}function ka(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Aa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),ka(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),ka(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),ka(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function ja(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Zr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===Pe.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&Aa(t,e,n,r),t.flags|=262144,e!==null}function Ma(e){for(e=e.firstContext;e!==null;){if(!Zr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Na(e){Ta=e,Ea=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pa(e){return Ia(Ta,e)}function Fa(e,t){return Ta===null&&Na(e),Ia(e,t)}function Ia(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ea===null){if(e===null)throw Error(s(308));Ea=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ea=Ea.next=t;return n}var La=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ra=t.unstable_scheduleCallback,za=t.unstable_NormalPriority,M={$$typeof:de,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ba(){return{controller:new La,data:new Map,refCount:0}}function Va(e){e.refCount--,e.refCount===0&&Ra(za,function(){e.controller.abort()})}function Ha(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ua=null;function Wa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ga=null,Ka=0,qa=0,Ja=null;function Ya(e,t){if(Ga===null){var n=Ga=[];Ka=0,qa=Pf(),Ja={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ka++,t.then(Xa,Xa),t}function Xa(){if(--Ka===0&&(Ua=null,Ga!==null)){Ja!==null&&(Ja.status=`fulfilled`);var e=Ga;Ga=null,qa=0,Ja=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Za(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Qa=w.S;w.S=function(e,t){if(gd=Ze(),typeof t==`object`&&t&&typeof t.then==`function`&&Ya(e,t),Ua!==null)for(var n=bf;n!==null;)Ha(n,Ua),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ha(r,n),r=r.next;if(qa!==0){r=Ua,r===null&&(r=Ua=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Qa!==null&&Qa(e,t)};var $a=Ae(null);function eo(){var e=$a.current;return e===null?G.pooledCache:e}function to(e,t){t===null?D($a,$a.current):D($a,t.pool)}function no(){var e=eo();return e===null?null:{parent:M._currentValue,pool:e}}var ro=Error(s(460)),io=Error(s(474)),ao=Error(s(542)),oo={then:function(){}};function so(e){return e=e.status,e===`fulfilled`||e===`rejected`}function co(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(On,On),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,po(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(On,On);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,po(e),e}throw uo=t,ro}}function lo(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(uo=e,ro):e}}var uo=null;function fo(){if(uo===null)throw Error(s(459));var e=uo;return uo=null,e}function po(e){if(e===ro||e===ao)throw Error(s(483))}var mo=null,ho=0;function go(e){var t=ho;return ho+=1,mo===null&&(mo=[]),co(mo,e,t)}function _o(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function vo(e,t){throw t.$$typeof===ae?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function yo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Wi(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ji(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===ce?(e=d(e,t,n.props.children,r,n.key),_o(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===ge&&lo(a)===t.type)?(t=i(t,n.props),_o(t,n),t.return=e,t):(t=Ki(n.type,n.key,n.props,null,e.mode,r),_o(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Xi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=qi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ji(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case oe:return n=Ki(t.type,t.key,t.props,null,e.mode,n),_o(n,t),n.return=e,n;case se:return t=Xi(t,e.mode,n),t.return=e,t;case ge:return t=lo(t),f(e,t,n)}if(Ee(t)||Ce(t))return t=qi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,go(t),n);if(t.$$typeof===de)return f(e,Fa(e,t),n);vo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case oe:return n.key===i?l(e,t,n,r):null;case se:return n.key===i?u(e,t,n,r):null;case ge:return n=lo(n),p(e,t,n,r)}if(Ee(n)||Ce(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,go(n),r);if(n.$$typeof===de)return p(e,t,Fa(e,n),r);vo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case oe:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case se:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ge:return r=lo(r),m(e,t,n,r,i)}if(Ee(r)||Ce(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,go(r),i);if(r.$$typeof===de)return m(e,t,n,Fa(t,r),i);vo(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),j&&ca(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return j&&ca(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),j&&ca(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),j&&ca(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return j&&ca(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),j&&ca(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===ce&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case oe:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===ce){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),_o(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ge&&lo(l)===r.type){n(e,r.sibling),c=i(r,a.props),_o(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===ce?(c=qi(a.props.children,e.mode,c,a.key),_o(c,a),c.return=e,e=c):(c=Ki(a.type,a.key,a.props,null,e.mode,c),_o(c,a),c.return=e,e=c)}return o(e);case se:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Xi(a,e.mode,c),c.return=e,e=c}return o(e);case ge:return a=lo(a),_(e,r,a,c)}if(Ee(a))return h(e,r,a,c);if(Ce(a)){if(l=Ce(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,go(a),c);if(a.$$typeof===de)return _(e,r,Fa(e,a),c);vo(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Ji(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{ho=0;var i=_(e,t,n,r);return mo=null,i}catch(t){if(t===ro||t===ao)throw t;var a=Hi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var bo=yo(!0),xo=yo(!1),So=!1;function Co(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function To(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Eo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=zi(e),Ri(e,null,n),t}return Fi(e,r,t,n),zi(e)}function Do(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Et(e,n)}}function Oo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ko=!1;function Ao(){if(ko){var e=Ja;if(e!==null)throw e}}function jo(e,t,n,r){ko=!1;var i=e.updateQueue;So=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===qa&&(ko=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=S({},d,f);break e;case 2:So=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Mo(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function No(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Mo(n[e],t)}var Po=Ae(null),Fo=Ae(0);function Io(e,t){e=od,D(Fo,e),D(Po,t),od=e|t.baseLanes}function Lo(){D(Fo,od),D(Po,Po.current)}function Ro(){od=Fo.current,E(Po),E(Fo)}var zo=Ae(null),Bo=null;function Vo(e){var t=e.alternate;D(Ko,Ko.current&1),D(zo,e),Bo===null&&(t===null||Po.current!==null||t.memoizedState!==null)&&(Bo=e)}function Ho(e){D(Ko,Ko.current),D(zo,e),Bo===null&&(Bo=e)}function Uo(e){e.tag===22?(D(Ko,Ko.current),D(zo,e),Bo===null&&(Bo=e)):Wo()}function Wo(){D(Ko,Ko.current),D(zo,zo.current)}function Go(e){E(zo),Bo===e&&(Bo=null),E(Ko)}var Ko=Ae(0);function qo(e,t){D(zo,zo.current),D(Ko,t)}function Jo(e){E(Ko),E(zo),Bo===e&&(Bo=null)}function Yo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Xo=0,N=null,P=null,F=null,Zo=!1,Qo=!1,$o=!1,es=0,ts=0,ns=null,rs=0;function I(){throw Error(s(321))}function is(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Zr(e[n],t[n]))return!1;return!0}function as(e,t,n,r,i,a){return Xo=a,N=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?xc:Sc,$o=!1,a=n(r,i),$o=!1,Qo&&(a=ss(t,n,r,i)),os(e),a}function os(e){w.H=bc;var t=P!==null&&P.next!==null;if(Xo=0,F=P=N=null,Zo=!1,ts=0,ns=null,t)throw Error(s(300));e===null||R||(e=e.dependencies,e!==null&&Ma(e)&&(R=!0))}function ss(e,t,n,r){N=e;var i=0;do{if(Qo&&(ns=null),ts=0,Qo=!1,25<=i)throw Error(s(301));if(i+=1,F=P=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}w.H=Cc,a=t(n,r)}while(Qo);return a}function cs(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?ms(t):t,e=e.useState()[0],(P===null?null:P.memoizedState)!==e&&(N.flags|=1024),t}function ls(){var e=es!==0;return es=0,e}function us(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ds(e){if(Zo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Zo=!1}Xo=0,F=P=N=null,Qo=!1,ts=es=0,ns=null}function fs(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return F===null?N.memoizedState=F=e:F=F.next=e,F}function L(){if(P===null){var e=N.alternate;e=e===null?null:e.memoizedState}else e=P.next;var t=F===null?N.memoizedState:F.next;if(t!==null)F=t,P=e;else{if(e===null)throw N.alternate===null?Error(s(467)):Error(s(310));P=e,e={memoizedState:P.memoizedState,baseState:P.baseState,baseQueue:P.baseQueue,queue:P.queue,next:null},F===null?N.memoizedState=F=e:F=F.next=e}return F}function ps(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ms(e){var t=ts;return ts+=1,ns===null&&(ns=[]),e=co(ns,e,t),t=N,(F===null?t.memoizedState:F.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?xc:Sc),e}function hs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ms(e);if(e.$$typeof===xe)return;if(e.$$typeof===de)return Pa(e)}throw Error(s(438,String(e)))}function gs(e){var t=null,n=N.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=N.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ps(),N.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ye;return t.index++,n}function _s(e,t){return typeof t==`function`?t(e):t}function vs(e){return ys(L(),P,e)}function ys(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Xo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===qa&&(d=!0);else if((Xo&p)===p){u=u.next,p===qa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,N.lanes|=p,sd|=p;f=u.action,$o&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,N.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Zr(a,e.memoizedState)&&(R=!0,d&&(n=Ja,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function bs(e){var t=L(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Zr(a,t.memoizedState)||(R=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function xs(e,t,n){var r=N,i=L(),a=j;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Zr((P||i).memoizedState,n);if(o&&(i.memoizedState=n,R=!0),i=i.queue,Ks(ws.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||F!==null&&!!(F.memoizedState.tag&1),Vs(e?9:8,{destroy:void 0},Cs.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(s(349));a||Xo&127||Ss(r,t,n)}return n}function Ss(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=N.updateQueue,t===null?(t=ps(),N.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Cs(e,t,n,r){t.value=n,t.getSnapshot=r,Ts(t)&&Es(e)}function ws(e,t,n){return n(function(){Ts(t)&&Es(e)})}function Ts(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Zr(e,n)}catch{return!0}}function Es(e){var t=Li(e,2);t!==null&&Pd(t,e,2)}function Ds(e){var t=fs();if(typeof e==`function`){var n=e;if(e=n(),$o){ct(!0);try{n()}finally{ct(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:e},t}function Os(e,t,n,r){return e.baseState=n,ys(e,P,typeof r==`function`?r:_s)}function ks(e,t,n,r,i){if(_c(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};w.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,As(t,a)):(a.next=n.next,t.pending=n.next=a)}}function As(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};o.types=a===null?null:a.types,w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),js(e,t,s)}catch(n){Ns(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),js(e,t,a)}catch(n){Ns(e,t,n)}}function js(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ms(e,t,n)},function(n){return Ns(e,t,n)}):Ms(e,t,n)}function Ms(e,t,n){t.status=`fulfilled`,t.value=n,Ps(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,As(e,n)))}function Ns(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ps(t),t=t.next;while(t!==r)}e.action=null}function Ps(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Fs(e,t){return t}function Is(e,t){if(j){var n=G.formState;if(n!==null){e:{var r=N;if(j){if(A){t:{for(var i=A,a=ha;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){A=lm(i.nextSibling),r=i.data===`F!`;break e}}_a(r)}r=!1}r&&(t=n[0])}}return n=fs(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:t},n.queue=r,n=mc.bind(null,N,r),r.dispatch=n,r=Ds(!1),a=gc.bind(null,N,!1,r.queue),r=fs(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=ks.bind(null,N,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ls(e){return Rs(L(),P,e)}function Rs(e,t,n){if(t=ys(e,t,Fs)[0],e=vs(_s)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ms(t)}catch(e){throw e===ro?ao:e}else r=t;t=L();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(N.flags|=2048,Vs(9,{destroy:void 0},zs.bind(null,i,n),null)),[r,a,e]}function zs(e,t){e.action=t}function Bs(e){var t=L(),n=P;if(n!==null)return Rs(t,n,e);L(),t=t.memoizedState,n=L();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Vs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=N.updateQueue,t===null&&(t=ps(),N.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Hs(){return L().memoizedState}function Us(e,t,n,r){var i=fs();N.flags|=e,i.memoizedState=Vs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Ws(e,t,n,r){var i=L();r=r===void 0?null:r;var a=i.memoizedState.inst;P!==null&&r!==null&&is(r,P.memoizedState.deps)?i.memoizedState=Vs(t,a,n,r):(N.flags|=e,i.memoizedState=Vs(1|t,a,n,r))}function Gs(e,t){Us(8390656,8,e,t)}function Ks(e,t){Ws(2048,8,e,t)}function qs(e){N.flags|=4;var t=N.updateQueue;if(t===null)t=ps(),N.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Js(e){var t=L().memoizedState;return qs({ref:t,nextImpl:e}),function(){if(W&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Ys(e,t){return Ws(4,2,e,t)}function Xs(e,t){return Ws(4,4,e,t)}function Zs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qs(e,t,n){n=n==null?null:n.concat([e]),Ws(4,4,Zs.bind(null,t,e),n)}function $s(){}function ec(e,t){var n=L();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&is(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function tc(e,t){var n=L();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&is(t,r[1]))return r[0];if(r=e(),$o){ct(!0);try{e()}finally{ct(!1)}}return n.memoizedState=[r,t],r}function nc(e,t,n){return n===void 0||Xo&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),N.lanes|=e,sd|=e,n)}function rc(e,t,n,r){return Zr(n,t)?n:Po.current===null?!(Xo&106)||Xo&0x40000000&&!(q&261930)?(R=!0,e.memoizedState=n):(e=Md(),N.lanes|=e,sd|=e,t):(e=nc(e,n,r),Zr(e,t)||(R=!0),e)}function ic(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};s.types=o===null?null:o.types,w.T=s,gc(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?hc(e,t,Za(c,r),jd(e)):hc(e,t,r,jd(e))}catch(n){hc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function ac(){}function oc(e,t,n,r){if(e.tag!==5)throw Error(s(476));ic(e,sc(e).queue,t,De,n===null?ac:function(){return cc(e),n(r)})}function sc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:De,baseState:De,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:De},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function cc(e){var t=sc(e);t.next===null&&(t=e.alternate.memoizedState),hc(e,t.next.queue,{},jd())}function lc(){return Pa(sh)}function uc(){return L().memoizedState}function dc(){return L().memoizedState}function fc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=To(n);var r=Eo(t,e,n);r!==null&&(Pd(r,t,n),Do(r,t,n)),t={cache:Ba()},e.payload=t;return}t=t.return}}function pc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},_c(e)?vc(t,n):(n=Ii(e,t,n,r),n!==null&&(Pd(n,e,r),yc(n,t,r)))}function mc(e,t,n){hc(e,t,n,jd())}function hc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(_c(e))vc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Zr(s,o))return Fi(e,t,i,0),G===null&&Pi(),!1}catch{}if(n=Ii(e,t,i,r),n!==null)return Pd(n,e,r),yc(n,t,r),!0}return!1}function gc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},_c(e)){if(t)throw Error(s(479))}else t=Ii(e,n,r,2),t!==null&&Pd(t,e,2)}function _c(e){var t=e.alternate;return e===N||t!==null&&t===N}function vc(e,t){Qo=Zo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function yc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Et(e,n)}}var bc={readContext:Pa,use:hs,useCallback:I,useContext:I,useEffect:I,useImperativeHandle:I,useLayoutEffect:I,useInsertionEffect:I,useMemo:I,useReducer:I,useRef:I,useState:I,useDebugValue:I,useDeferredValue:I,useTransition:I,useSyncExternalStore:I,useId:I,useHostTransitionStatus:I,useFormState:I,useActionState:I,useOptimistic:I,useMemoCache:I,useCacheRefresh:I,useEffectEvent:I},xc={readContext:Pa,use:hs,useCallback:function(e,t){return fs().memoizedState=[e,t===void 0?null:t],e},useContext:Pa,useEffect:Gs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Us(4194308,4,Zs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Us(4194308,4,e,t)},useInsertionEffect:function(e,t){Us(4,2,e,t)},useMemo:function(e,t){var n=fs();t=t===void 0?null:t;var r=e();if($o){ct(!0);try{e()}finally{ct(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=fs();if(n!==void 0){var i=n(t);if($o){ct(!0);try{n(t)}finally{ct(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=pc.bind(null,N,e),[r.memoizedState,e]},useRef:function(e){var t=fs();return e={current:e},t.memoizedState=e},useState:function(e){e=Ds(e);var t=e.queue,n=mc.bind(null,N,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:$s,useDeferredValue:function(e,t){return nc(fs(),e,t)},useTransition:function(){var e=Ds(!1);return e=ic.bind(null,N,e.queue,!0,!1),fs().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=N,i=fs();if(j){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),G===null)throw Error(s(349));q&127||Ss(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Gs(ws.bind(null,r,a,e),[e]),r.flags|=2048,Vs(9,{destroy:void 0},Cs.bind(null,r,a,n,t),null),n},useId:function(){var e=fs(),t=G.identifierPrefix;if(j){var n=sa,r=oa;n=(r&~(1<<32-lt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=es++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=rs++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:lc,useFormState:Is,useActionState:Is,useOptimistic:function(e){var t=fs();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=gc.bind(null,N,!0,n),n.dispatch=t,[e,t]},useMemoCache:gs,useCacheRefresh:function(){return fs().memoizedState=fc.bind(null,N)},useEffectEvent:function(e){var t=fs(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},Sc={readContext:Pa,use:hs,useCallback:ec,useContext:Pa,useEffect:Ks,useImperativeHandle:Qs,useInsertionEffect:Ys,useLayoutEffect:Xs,useMemo:tc,useReducer:vs,useRef:Hs,useState:function(){return vs(_s)},useDebugValue:$s,useDeferredValue:function(e,t){return rc(L(),P.memoizedState,e,t)},useTransition:function(){var e=vs(_s)[0],t=L().memoizedState;return[typeof e==`boolean`?e:ms(e),t]},useSyncExternalStore:xs,useId:uc,useHostTransitionStatus:lc,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){return Os(L(),P,e,t)},useMemoCache:gs,useCacheRefresh:dc,useEffectEvent:Js},Cc={readContext:Pa,use:hs,useCallback:ec,useContext:Pa,useEffect:Ks,useImperativeHandle:Qs,useInsertionEffect:Ys,useLayoutEffect:Xs,useMemo:tc,useReducer:bs,useRef:Hs,useState:function(){return bs(_s)},useDebugValue:$s,useDeferredValue:function(e,t){var n=L();return P===null?nc(n,e,t):rc(n,P.memoizedState,e,t)},useTransition:function(){var e=bs(_s)[0],t=L().memoizedState;return[typeof e==`boolean`?e:ms(e),t]},useSyncExternalStore:xs,useId:uc,useHostTransitionStatus:lc,useFormState:Bs,useActionState:Bs,useOptimistic:function(e,t){var n=L();return P===null?(n.baseState=e,[e,n.queue.dispatch]):Os(n,P,e,t)},useMemoCache:gs,useCacheRefresh:dc,useEffectEvent:Js};function wc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Tc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=To(r);i.payload=t,n!=null&&(i.callback=n),t=Eo(e,i,r),t!==null&&(Pd(t,e,r),Do(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=To(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Eo(e,i,r),t!==null&&(Pd(t,e,r),Do(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=To(n);r.tag=2,t!=null&&(r.callback=t),t=Eo(e,r,n),t!==null&&(Pd(t,e,n),Do(t,e,n))}};function Ec(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Qr(n,r)||!Qr(i,a):!0}function Dc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Tc.enqueueReplaceState(t,t.state,null)}function Oc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function kc(e){Ai(e)}function Ac(e){console.error(e)}function jc(e){Ai(e)}function Mc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Nc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Pc(e,t,n){return n=To(n),n.tag=3,n.payload={element:null},n.callback=function(){Mc(e,t)},n}function Fc(e){return e=To(e),e.tag=3,e}function Ic(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Nc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Nc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Lc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ja(t,n,i,!0),n=zo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Bo===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===oo?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===oo?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(j)return t=zo.current,t===null?(r!==ga&&(t=Error(s(423),{cause:r}),Ca(Qi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Qi(r,n),i=Pc(e.stateNode,r,i),Oo(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==ga&&(e=Error(s(422),{cause:r}),Ca(Qi(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Qi(a,n),fd===null?fd=[a]:fd.push(a),Y!==4&&(Y=2),t===null)return!0;r=Qi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Pc(n.stateNode,r,e),Oo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(yd===null||!yd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Fc(i),Ic(i,e,n,r),Oo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Rc=Error(s(461)),R=!1;function z(e,t,n,r){t.child=e===null?xo(t,null,n,r):bo(t,e.child,n,r)}function zc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Na(t),r=as(e,t,n,o,a,i),s=ls(),e!==null&&!R?(us(e,t,i),pl(e,t,i)):(j&&s&&ua(t),t.flags|=1,z(e,t,r,i),t.child)}function Bc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ui(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Vc(e,t,a,r,i)):(e=Ki(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!ml(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Qr:n,n(o,r)&&e.ref===t.ref)return pl(e,t,i)}return t.flags|=1,e=Wi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Vc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Qr(a,r)&&e.ref===t.ref){if(R=!1,t.pendingProps=r=a,ml(e,i))e.flags&131072&&(R=!0);else return t.lanes=e.lanes,pl(e,t,i)}}return Yc(e,t,n,r,i)}function Hc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Wc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&to(t,a===null?null:a.cachePool),a===null?Lo():Io(t,a),Uo(t);else return r=t.lanes=536870912,Wc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&to(t,null),Lo(),Wo()):(to(t,a.cachePool),Io(t,a),Wo(),t.memoizedState=null);return z(e,t,i,n),t.child}function Uc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Wc(e,t,n,r,i){var a=eo();return a=a===null?null:{parent:M._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&to(t,null),Lo(),Uo(t),e!==null&&ja(e,t,r,!0),t.childLanes=i,null}function Gc(e,t){return t=il({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Kc(e,t,n){return bo(t,e.child,null,n),e=Gc(t,t.pendingProps),e.flags|=2,Go(t),t.memoizedState=null,e}function qc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(j){if(r.mode===`hidden`)return e=Gc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Uc(null,e);if(Ho(t),(e=A)?(e=am(e,ha),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:aa===null?null:{id:oa,overflow:sa},retryLane:536870912,hydrationErrors:null},n=Yi(e),n.return=t,t.child=n,pa=t,A=null)):e=null,e===null)throw _a(t);return t.lanes=536870912,null}return Gc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(Ho(t),i){if(t.flags&256)t.flags&=-257,t=Kc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(R||ja(e,t,n,!1),i=(n&e.childLanes)!==0,R||i){if(Po.current===null){if(r=G,r!==null&&(o=Dt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,Li(e,o),Pd(r,e,o),Rc;Kd()}t=Kc(e,t,n)}else e=a.treeContext,A=lm(o.nextSibling),pa=t,j=!0,ma=null,ha=!1,e!==null&&fa(t,e),t=Gc(t,r),t.flags|=0x8001000;return t}return e=Wi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Jc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Yc(e,t,n,r,i){return Na(t),n=as(e,t,n,r,void 0,i),r=ls(),e!==null&&!R?(us(e,t,i),pl(e,t,i)):(j&&r&&ua(t),t.flags|=1,z(e,t,n,i),t.child)}function Xc(e,t,n,r,i,a){return Na(t),t.updateQueue=null,n=ss(t,r,n,i),os(e),r=ls(),e!==null&&!R?(us(e,t,a),pl(e,t,a)):(j&&r&&ua(t),t.flags|=1,z(e,t,n,a),t.child)}function Zc(e,t,n,r,i){if(Na(t),t.stateNode===null){var a=Bi,o=n.contextType;typeof o==`object`&&o&&(a=Pa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Tc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Co(t),o=n.contextType,a.context=typeof o==`object`&&o?Pa(o):Bi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(wc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Tc.enqueueReplaceState(a,a.state,null),jo(t,r,a,i),Ao(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Oc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Bi,typeof u==`object`&&u&&(o=Pa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Dc(t,a,r,o),So=!1;var f=t.memoizedState;a.state=f,jo(t,r,a,i),Ao(),l=t.memoizedState,s||f!==l||So?(typeof d==`function`&&(wc(t,n,d,r),l=t.memoizedState),(c=So||Ec(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,wo(e,t),o=t.memoizedProps,u=Oc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Bi,typeof l==`object`&&l&&(c=Pa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Dc(t,a,r,c),So=!1,f=t.memoizedState,a.state=f,jo(t,r,a,i),Ao();var p=t.memoizedState;o!==d||f!==p||So||e!==null&&e.dependencies!==null&&Ma(e.dependencies)?(typeof s==`function`&&(wc(t,n,s,r),p=t.memoizedState),(u=So||Ec(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ma(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Jc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=bo(t,e.child,null,i),t.child=bo(t,null,n,i)):z(e,t,n,i),t.memoizedState=a.state,e=t.child):e=pl(e,t,i),e}function Qc(e,t,n,r){return xa(),t.flags|=256,z(e,t,n,r),t.child}var $c={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function el(e){return{baseLanes:e,cachePool:no()}}function tl(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function nl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Ko.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(j){if(i?Vo(t):Wo(),(e=A)?(e=am(e,ha),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:aa===null?null:{id:oa,overflow:sa},retryLane:536870912,hydrationErrors:null},n=Yi(e),n.return=t,t.child=n,pa=t,A=null)):e=null,e===null)throw _a(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Wo(),i=t.mode,a=il({mode:`hidden`,children:a},i),r=qi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=el(n),r.childLanes=tl(e,o,n),t.memoizedState=$c,Uc(null,r)):(Vo(t),rl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return ol(e,t,a,o,r,c,s,n)}return i?(Wo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Wi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=qi(i,a,n,null),i.flags|=2):i=Wi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Uc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=el(n):(a=i.cachePool,a===null?a=no():(s=M._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=tl(e,o,n),t.memoizedState=$c,Uc(e.child,r)):(Vo(t),n=e.child,e=n.sibling,n=Wi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function rl(e,t){return t=il({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function il(e,t){return e=Hi(22,e,null,t),e.lanes=0,e}function al(e,t,n){return bo(t,e.child,null,n),e=rl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ol(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(Vo(t),t.flags&=-257,al(e,t,c)):t.memoizedState===null?(Wo(),a=i.fallback,o=t.mode,i=il({mode:`visible`,children:i.children},o),a=qi(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,bo(t,e.child,null,c),i=t.child,i.memoizedState=el(c),i.childLanes=tl(e,r,c),t.memoizedState=$c,Uc(null,i)):(Wo(),t.child=e.child,t.flags|=128,null);if(Vo(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,Ca({value:i,source:null,stack:null})),al(e,t,c)}if(R||ja(e,t,c,!1),r=(c&e.childLanes)!==0,R||r){if(Po.current!==null)return al(e,t,c);if(r=G,r!==null&&(i=Dt(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,Li(e,i),Pd(r,e,i),Rc;return om(a)||Kd(),al(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,A=lm(a.nextSibling),pa=t,j=!0,ma=null,ha=!1,e!==null&&fa(t,e),t=rl(t,i.children),t.flags|=0x8001000,t)}function sl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ka(e.return,t,n)}function cl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Yo(n)===null&&(t=e),e=e.sibling}return t}function ll(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ul(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function dl(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Ko.current;if(t.flags&128)return qo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,qo(t,o),i===`backwards`&&e!==null?(ul(e),z(e,t,r,n),ul(e)):z(e,t,r,n),r=j?na:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&sl(e,n,t);else if(e.tag===19)sl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=cl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ul(t)),ll(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Yo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}ll(t,!0,n,null,a,r);break;case`together`:ll(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=cl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),ll(t,!1,i,n,a,r)}return t.child}function fl(e,t,n){var r=t.pendingProps;return Da(t,t.type,r.value),z(e,t,r.children,n),t.child}function pl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ja(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Wi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Wi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ml(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ma(e)))}function hl(e,t,n){switch(t.tag){case 3:Fe(t,t.stateNode.containerInfo),Da(t,M,e.memoizedState.cache),xa();break;case 27:case 5:Le(t);break;case 4:Fe(t,t.stateNode.containerInfo);break;case 10:Da(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ho(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Vo(t),t.flags|=128,null;r=ja(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?nl(e,t,n):(Vo(t),e=pl(e,t,n),e===null?null:e.sibling)}Vo(t);break;case 19:if(t.flags&128)return dl(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ja(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return dl(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),qo(t,Ko.current),r)break;return null;case 22:return t.lanes=0,Hc(e,t,n,t.pendingProps);case 24:Da(t,M,e.memoizedState.cache)}return pl(e,t,n)}function gl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)R=!0;else{if(!ml(e,n)&&!(t.flags&128))return R=!1,hl(e,t,n);R=!!(e.flags&131072)}}else R=!1,j&&t.flags&1048576&&la(t,na,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=lo(t.elementType),t.type=e,typeof e==`function`)Ui(e)?(r=Oc(e,r),t.tag=1,t=Zc(null,t,e,r,n)):(t.tag=0,t=Yc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===fe){t.tag=11,t=zc(null,t,e,r,n);break e}if(i===he){t.tag=14,t=Bc(null,t,e,r,n);break e}if(i===de){t.tag=10,t.type=e,t=fl(null,t,n);break e}}throw t=Te(e)||e,Error(s(306,t,``))}}return t;case 0:return Yc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Oc(r,t.pendingProps),Zc(e,t,r,i,n);case 3:e:{if(Fe(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,wo(e,t),jo(t,r,null,n);var o=t.memoizedState;if(r=o.cache,Da(t,M,r),r!==a.cache&&Aa(t,[M],n,!0),Ao(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Qc(e,t,r,n);break e}if(r!==i){i=Qi(Error(s(424)),t),Ca(i),t=Qc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,A=lm(e.firstChild),pa=t,j=!0,ma=null,ha=!0,n=xo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(xa(),r===i){t=pl(e,t,n);break e}z(e,t,r,n)}t=t.child}return t;case 26:return Jc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:j||(t.stateNode=fp(t.type,t.pendingProps,Ne.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Le(t),e===null&&j&&(r=t.stateNode=hm(t.type,t.pendingProps,Ne.current),pa=t,ha=!0,i=A,Sp(t.type)?(um=i,A=lm(r.firstChild)):A=i),z(e,t,t.pendingProps.children,n),Jc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&j&&((i=r=A)&&(r=rm(r,t.type,t.pendingProps,ha),r===null?i=!1:(t.stateNode=r,pa=t,A=lm(r.firstChild),ha=!1,i=!0)),i||_a(t)),Le(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=as(e,t,cs,null,null,n),sh._currentValue=i),Jc(e,t),z(e,t,r,n),t.child;case 6:return e===null&&j&&((e=n=A)&&(n=im(n,t.pendingProps,ha),n===null?e=!1:(t.stateNode=n,pa=t,A=null,e=!0)),e||_a(t)),null;case 13:return nl(e,t,n);case 4:return Fe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=bo(t,null,r,n):z(e,t,r,n),t.child;case 11:return zc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Jc(e,t),z(e,t,r,n),t.child;case 8:case 12:return z(e,t,t.pendingProps.children,n),t.child;case 10:return fl(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,Na(t),i=Pa(i),r=r(i),t.flags|=1,z(e,t,r,n),t.child;case 14:return Bc(e,t,t.type,t.pendingProps,n);case 15:return Vc(e,t,t.type,t.pendingProps,n);case 19:return dl(e,t,n);case 31:return qc(e,t,n);case 22:return Hc(e,t,n,t.pendingProps);case 24:return Na(t),r=Pa(M),e===null?(i=eo(),i===null&&(i=G,a=Ba(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},Co(t),Da(t,M,i)):((e.lanes&n)!==0&&(wo(e,t),jo(t,null,null,n),Ao()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,Da(t,M,r),r!==i.cache&&Aa(t,[M],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Da(t,M,r))),z(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:j&&ua(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Jc(e,t),z(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function _l(e){e.flags|=4}function vl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw uo=oo,io}}else e.flags&=-16777217}function yl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw uo=oo,io}}function bl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:xt(),e.lanes|=t,dd|=t)}function xl(e,t){if(!j)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function B(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Sl(e,t,n){var r=t.pendingProps;switch(da(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return B(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Oa(M),Ie(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ba(t)?_l(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Sa())),B(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(_l(t),a===null?(B(t),vl(t,i,null,r,n)):(B(t),yl(t,a))):a?a===e.memoizedState?(B(t),t.flags&=-16777217):(_l(t),B(t),yl(t,a)):(e=e.memoizedProps,e!==r&&_l(t),B(t),vl(t,i,e,r,n)),null;case 27:if(Re(t),n=Ne.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&_l(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return B(t),t.subtreeFlags&=-33554433,null}e=je.current,ba(t)?va(t,e):(e=hm(i,r,n),t.stateNode=e,_l(t))}return B(t),t.subtreeFlags&=-33554433,null;case 5:if(Re(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&_l(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return B(t),t.subtreeFlags&=-33554433,null}if(a=je.current,ba(t))va(t,a);else{var o=lp(Ne.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[Nt]=t,a[Pt]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&_l(t)}}return B(t),t.subtreeFlags&=-33554433,vl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&_l(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=Ne.current,ba(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=pa,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[Nt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||_a(t,!0)}else e=lp(e).createTextNode(r),e[Nt]=t,t.stateNode=e}return B(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ba(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[Nt]=t}else xa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;B(t),e=!1}else n=Sa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Go(t),t):(Go(t),null);if(t.flags&128)throw Error(s(558))}return B(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ba(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[Nt]=t}else xa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;B(t),i=!1}else i=Sa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Go(t),t):(Go(t),null)}return Go(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),bl(t,t.updateQueue),B(t),null);case 4:return Ie(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,B(t),null;case 10:return Oa(t.type),B(t),null;case 19:if(Jo(t),r=t.memoizedState,r===null)return B(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)xl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Yo(e),a!==null){for(t.flags|=128,xl(r,!1),e=a.updateQueue,t.updateQueue=e,bl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Gi(n,e),n=n.sibling;return qo(t,Ko.current&1|2),j&&ca(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ze()>_d&&(t.flags|=128,i=!0,xl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Yo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,bl(t,e),xl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!j)return B(t),null}else 2*Ze()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,i=!0,xl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ze(),e.sibling=null,a=Ko.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||j?qo(t,a):(n=a,D(zo,t),D(Ko,n),Bo===null&&(Bo=t)),j&&ca(t,r.treeForkCount),e}return B(t),null;case 22:case 23:return Go(t),Ro(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(B(t),t.subtreeFlags&6&&(t.flags|=8192)):B(t),n=t.updateQueue,n!==null&&bl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&E($a),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Oa(M),B(t),null;case 25:return null;case 30:return t.flags|=33554432,B(t),null}throw Error(s(156,t.tag))}function Cl(e,t){switch(da(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Oa(M),Ie(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Re(t),null;case 31:if(t.memoizedState!==null){if(Go(t),t.alternate===null)throw Error(s(340));xa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Go(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));xa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Jo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ie(),null;case 10:return Oa(t.type),null;case 22:case 23:return Go(t),Ro(),e!==null&&E($a),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Oa(M),null;default:return null}}function wl(e,t){switch(da(t),t.tag){case 3:Oa(M),Ie();break;case 26:case 27:case 5:Re(t);break;case 4:Ie();break;case 31:t.memoizedState!==null&&Go(t);break;case 13:Go(t);break;case 19:Jo(t);break;case 10:Oa(t.type);break;case 22:case 23:Go(t),Ro(),e!==null&&E($a);break;case 24:Oa(M)}}function Tl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function El(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Dl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{No(t,n)}catch(t){Z(e,e.return,t)}}}function Ol(e,t,n){n.props=Oc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function kl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Di(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Al(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function jl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Ml(e){for(var t=e.return;t!==null&&(Fl(t)&&em(e.stateNode,t.stateNode),!Pl(t));)t=t.return}function Nl(e){for(var t=e.return;t!==null&&(Fl(t)&&tm(e.stateNode,t.stateNode),!Pl(t));)t=t.return}function Pl(e){return e.tag===5||e.tag===3||e.tag===27}function Fl(e){return e&&e.tag===7&&e.stateNode!==null}function Il(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Ll(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Pt]=t}catch(t){Z(e,e.return,t)}}function Rl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function zl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Rl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=On)),jl(e,r),k=!0;else if(i!==4&&(i===27&&(jl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),jl(e,r),k=!0;else if(i!==4&&(i===27&&(jl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Vl(e,t,n,r),e=e.sibling;e!==null;)Vl(e,t,n,r),e=e.sibling}function Hl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Nt]=e,t[Pt]=n}catch(t){Z(e,e.return,t)}}var Ul=!1,Wl=null;function Gl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Ul=!0)}var Kl=null;function ql(){var e=Kl;return Kl=null,e}var Jl=0;function Yl(e,t,n,r,i){return Jl=0,Xl(e.child,t,n,r,i)}function Xl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Ul=!0,Tp(o,Jl===0?t:t+`_`+Jl,n),Jl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Xl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Zl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Zl(e.child,t),e=e.sibling}function Ql(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ql(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=ki(t.default,t.share),t!==`none`&&(Yl(e,n,t,null,!1)||Zl(e.child,!1))}e=e.sibling}}function $l(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Di(r,n),a=ki(r.default,n.paired?r.share:r.enter);a===`none`?Ql(e):Yl(e,i,a,null,!1)?(Ql(e),n.paired||t||Nd(e,r.onEnter)):Zl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e,t),e=e.sibling;else Ql(e)}function eu(e){if(Wl!==null&&Wl.size!==0){var t=Wl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=ki(n.default,n.share);if(a!==`none`&&(Yl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Zl(e.child,!1)),t.delete(r),t.size===0)break}}}eu(e)}e=e.sibling}}}function tu(e){if(e.tag===30){var t=e.memoizedProps,n=Di(t,e.stateNode),r=Wl===null?void 0:Wl.get(n),i=ki(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Yl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Wl.delete(n),Nd(e,t.onShare)):Zl(e.child,!1)),Wl!==null&&eu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)tu(e),e=e.sibling;else Wl!==null&&eu(e)}function nu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Di(t,e.stateNode);t=ki(t.default,t.update),e.flags&=-5,t!==`none`&&Yl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&nu(e);e=e.sibling}}function ru(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Zl(e.child,!1))}ru(e)}e=e.sibling}}function iu(e){if(e.tag===30)e.stateNode.paired=null,Zl(e.child,!1),ru(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)iu(e),e=e.sibling;else ru(e)}function au(e){for(e=e.child;e!==null;)e.tag===30?Zl(e.child,!1):e.subtreeFlags&33554432&&au(e),e=e.sibling}function ou(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Jl<a.length){var l=a[Jl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Jl===0?n:n+`_`+Jl,i),s&&e.flags&4||(Kl===null&&(Kl=[]),Kl.push(c,Jl===0?r:r+`_`+Jl,t.memoizedProps)),Jl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:ou(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function su(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Di(n,r),a=ki(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Jl=0,i=ou(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&su(e,t);e=e.sibling}}var V=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=ri(e),ii(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&tu(r[a]);if(e.alternate===null&&e.flags&2)n&&Gl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&tu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Gl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&nu(e),_u(n))}}Wl=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=Oc(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Di(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=ki(i.default,i.update),i!==`none`&&Yl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&Tl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Oc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Dl(n),r&512&&kl(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{No(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Hl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Il(n),r&512&&kl(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||V,!r){var a=t!==null&&t.memoizedState!==null||H;t=V,i=H,V=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),V=t,H=i}break;case 30:Lu(e,n),r&512&&kl(n,n.return);break;case 7:r&512&&kl(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,k=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break e;case 22:n.memoizedState===null&&xu(n,r);break e;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ht(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(st&&typeof st.onCommitFiberUnmount==`function`)try{st.onCommitFiberUnmount(ot,n)}catch{}switch(n.tag){case 26:H||Al(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||Al(n,t),Nl(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||Al(n,t),Nl(n);case 6:if(n.tag===6&&Nl(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),k=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),k=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:El(2,n,t),H||El(4,n,t),wu(e,t,n);break;case 1:H||(Al(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Ol(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:Al(n,t),wu(e,t,n);break;case 7:H||Al(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(s(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break e}break;case 5:U=l.stateNode,Cu=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break e}l=l.return}if(U===null)throw Error(s(160));Tu(o,c,a),U=null,Cu=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}Au(t,e,n),Nu(e),i&4&&(El(3,e,e.return),Tl(3,e),El(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),i&512&&(H||r===null||Al(r,r.return)),i&64&&V&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ju,Au(t,e,n),Nu(e),i&512&&(H||r===null||Al(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(V)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Bt]||r[Nt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[Nt]=e,O(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[Nt]=e,O(r),t=r}e.stateNode=t}}else V||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Ll(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):i.count--,n===null?V||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),i&512&&(H||r===null||Al(r,r.return)),r!==null&&i&4&&Ll(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=cu,cu=!1,Au(t,e,n),cu=a,Nu(e),i&512&&(H||r===null||Al(r,r.return)),e.flags&32){t=e.stateNode;try{bn(t,``),k=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Ll(e,t,r===null?t:r.memoizedProps)),i&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,k=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(k=!1,Wm=null,a=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=a,Nu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),k=!1;break;case 4:i=cu,cu=V,r=nn(),a=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=a,k&&pu&&(mu=!0),k=r,cu=i;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ze()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=V,l=H,u=cu;V=c||a,cu=u||a,H=l||o,Au(t,e,n),H=l,cu=u,V=c,Nu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||V||H||(t=o||H,n=V,r=H,V=a||V,H=t,Ru(e,2),V=n,H=r),!a&&cu||yu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:i&512&&(H||r===null||Al(r,r.return)),i=nn(),a=pu,o=(n&335544064)===n,c=e.memoizedProps,pu=o&&ki(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),o&&r!==null&&k&&(e.flags|=4),pu=a,k=i;break;case 21:break;case 7:i&512&&(H||r===null||Al(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Rl(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Fl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Pl(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;Vl(e,zl(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(bn(l,``),n.flags&=-33),Vl(e,zl(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;Bl(e,zl(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else su(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)$l(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,ql(),Fu(t,e),!fu&&!mu){if(e=Kl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Kl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):$l(e,!1));break;case 30:r=fu,i=ql(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Di(a,o),o=Di(n.memoizedProps,o);var s=ki(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Jl=0,t=ou(e,n,t,o,s,a,!0),Jl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Kl=i):i!==null&&(i.push.apply(i,Kl),Kl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:El(4,n,n.return),Ru(n,r);break;case 1:Al(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Ol(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Al(n,n.return),n.tag!==5&&n.tag!==27||Nl(n),Ru(n,r);break;case 6:Nl(n);break;case 26:Al(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:Al(n,n.return),Ru(n,r);break;case 7:Al(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),Tl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Mo(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Dl(a),kl(a,a.return);break;case 27:n&2&&Hl(a);case 5:a.tag!==5&&a.tag!==27||Ml(a),zu(i,a,n),s&&r===null&&o&4&&Il(a),kl(a,a.return);break;case 6:Ml(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||V||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Il(a),kl(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),kl(a,a.return);break;case 30:zu(i,a,n),kl(a,a.return);break;case 7:kl(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Va(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Va(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&au(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&iu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&Tl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Va(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&iu(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&iu(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Zl(a.child,!0),Zl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),Tl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Wl===null&&(Wl=new Map),Wl.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&El(9,e,e.return);break;case 3:case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:El(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:El(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Va(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break}if(i!==null){i.return=a,du=i;break}du=a}}}var ed={getCacheForType:function(e){var t=Pa(M),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Pa(M).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:w.T===null?At():Pf()}function Md(){if(ud===0){if(!(q&536870912)||j){var e=mt;mt<<=1,!(mt&3932160)&&(mt=262144),ud=e}else ud=536870912}return e=zo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Di(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),Ct(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||vt(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=a,cd|=a,i=4;break e}a=pd,pd=i,a!==null&&(pd===null?pd=a:pd.push.apply(pd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,a=i,a){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=hd+300-Ze(),10<i)){if(Rd(r,t,ud,!rd),_t(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,a,`Throttled`,-0,0),i);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:On},Wl=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ze():(a&4194048)===a?gd-Ze():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Zr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=yt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-lt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Tt(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,Ea=Ta=null,ds(e),mo=null,ho=0,e=K;for(;e!==null;)wl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Wi(e.current,null),q=t,J=0,nd=null,rd=!1,id=vt(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=yt(e,t),Pi(),n}function Hd(e,t){N=null,w.H=bc,t===ro||t===ao?(t=fo(),J=3):t===io?(t=fo(),J=4):J=t===Rc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,Mc(e,Qi(t,e.current)))}function Ud(){var e=zo.current;return e===null?!0:(q&4194048)===q?Bo===null:(q&62914560)===q||q&536870912?e===Bo:!1}function Wd(){var e=w.H;return w.H=bc,e===null?bc:e}function Gd(){var e=w.A;return w.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&zo.current!==null||(id=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:zo.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break e}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,Ea=Ta=null,W=r,w.H=i,w.A=a,K===null&&(G=null,q=0,Pi()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),i=Gd();G!==e||q!==t?(vd=null,_d=Ze()+500,Vd(e,t)):id=vt(e,t);e:do try{if(J!==0&&K!==null){t=K;var a=nd;t:switch(J){case 1:J=0,nd=null,$d(e,t,a,1);break;case 2:case 9:if(so(a)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},a.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:so(a)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,a,7));break;case 5:var o=null;switch(K.tag){case 26:o=K.memoizedState;case 5:case 27:var c=K;if(o?Ym(o):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break t}}J=0,nd=null,$d(e,t,a,5);break;case 6:J=0,nd=null,$d(e,t,a,6);break;case 8:Bd(),Y=6;break e;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return Ea=Ta=null,w.H=r,w.A=i,W=n,K===null?(G=null,q=0,Pi(),Y):0}function Xd(){for(;K!==null&&!Ye();)Zd(K)}function Zd(e){var t=gl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Xc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Xc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ds(t);var r=t;r===pa&&(j?(ya(r),r.tag===5&&r.stateNode!=null&&(A=r.stateNode)):(ya(r),j=!0));default:wl(n,t),t=K=Gi(t,od),t=gl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){Ea=Ta=null,ds(t),mo=null,ho=0;var i=t.return;try{if(Lc(e,i,t,n,q)){Y=1,Mc(e,Qi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,Mc(e,Qi(n,e.current)),K=null;return}t.flags&32768?(j||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=zo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=Sl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Cl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ni,wt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Wa(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(tt,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Ul=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=w.T,w.T=null,i=T.p,T.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,T.p=i,w.T=r}}X=1,Ul?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=w.T,w.T=null;var i=T.p;T.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=ri(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ni(s.ownerDocument.documentElement,s)){if(c!==null&&ii(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ti(s,h),v=ti(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,T.p=i,w.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,T.p=r,w.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Xe();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),kt(r),n=n.stateNode,st&&typeof st.onCommitFiberRoot==`function`)try{st.onCommitFiberRoot(ot,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=w.T,a=T.p,T.p=2,w.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{w.T=n,T.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Va(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=kt(Sd),r=w.T,i=T.p;try{T.p=32>n?32:n,w.T=null,n=wd,wd=null;var a=bd,o=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(s(331));var c=W;if(W|=4,Zu(a.current),Uu(a,a.current,o,n),W=c,Df(0,!1),st&&typeof st.onPostCommitFiberRoot==`function`)try{st.onPostCommitFiberRoot(ot,a)}catch{}return!0}finally{T.p=i,w.T=r,uf(e,t)}}function pf(e,t,n){t=Qi(n,t),t=Pc(e.stateNode,t,2),e=Eo(e,t,2),e!==null&&(Ct(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Qi(n,e),n=Fc(2),r=Eo(t,n,2),r!==null&&(Ic(n,r,t,e),Ct(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Ze()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=xt()),e=Li(e,t),e!==null&&(Ct(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return qe(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-lt(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=_t(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||vt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ze(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-lt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=bt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=_t(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||vt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Je(r),kt(n)){case 2:case 8:n=et;break;case 32:n=tt;break;case 268435456:n=rt;break;default:n=tt}return r=jf.bind(null,e),n=qe(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Je(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=_t(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ze()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?qe($e,Of):kf()})}function Pf(){if(Tf===0){var e=qa;e===0&&(e=pt,pt<<=1,!(pt&261888)&&(pt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Dn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Pt]||null).action),o=r.submitter;o&&(t=(t=o[Pt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Yn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);oc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),oc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<wi.length;Lf++){var Rf=wi[Lf];Ti(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ti(gi,`onAnimationEnd`),Ti(_i,`onAnimationIteration`),Ti(vi,`onAnimationStart`),Ti(`dblclick`,`onDoubleClick`),Ti(`focusin`,`onFocus`),Ti(`focusout`,`onBlur`),Ti(yi,`onTransitionRun`),Ti(bi,`onTransitionStart`),Ti(xi,`onTransitionCancel`),Ti(Si,`onTransitionEnd`),Zt(`onMouseEnter`,[`mouseout`,`mouseover`]),Zt(`onMouseLeave`,[`mouseout`,`mouseover`]),Zt(`onPointerEnter`,[`pointerout`,`pointerover`]),Zt(`onPointerLeave`,[`pointerout`,`pointerover`]),Xt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Xt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Xt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Xt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Xt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Xt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ai(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ai(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[It];n===void 0&&(n=t[It]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Jt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Rn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Ut(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}Fn(function(){var r=a,i=An(n),o=[];e:{var s=Ci.get(e);if(s!==void 0){var c=Yn,u=e;switch(e){case`keypress`:if(Wn(n)===0)break e;case`keydown`:case`keyup`:c=pr;break;case`focusin`:u=`focus`,c=ir;break;case`focusout`:u=`blur`,c=ir;break;case`beforeblur`:case`afterblur`:c=ir;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=nr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=rr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=gr;break;case gi:case _i:case vi:c=ar;break;case Si:c=_r;break;case`scroll`:case`scrollend`:c=Zn;break;case`wheel`:c=vr;break;case`copy`:case`cut`:case`paste`:c=or;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=mr;break;case`submit`:c=hr;break;case`toggle`:case`beforetoggle`:c=yr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=In(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==kn&&(u=n.relatedTarget||n.fromElement)&&(Ut(u)||u[Ft]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Ut(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=nr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=mr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Gt(s),h=c==null?u:Gt(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Ut(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?ie(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Gt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=zr;else if(Nr(s)){if(Br)_=Yr;else{_=qr;var v=Kr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&wn(r.elementType)&&(_=zr):_=Jr;if(_&&=_(e,r)){Pr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Gt(r):window,e){case`focusin`:(Nr(v)||v.contentEditable===`true`)&&(oi=v,si=r,ci=null);break;case`focusout`:ci=si=oi=null;break;case`mousedown`:li=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:li=!1,ui(o,n,i);break;case`selectionchange`:if(ai)break;case`keydown`:case`keyup`:ui(o,n,i)}var y;if(xr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else kr?Dr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(wr&&n.locale!==`ko`&&(kr||b!==`onCompositionStart`?b===`onCompositionEnd`&&kr&&(y=Un()):(Bn=i,Vn=`value`in Bn?Bn.value:Bn.textContent,kr=!0)),v=Jf(r,b),0<v.length&&(b=new sr(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=Or(n),y!==null&&(b.data=y)))),(y=Cr?Ar(e,n):jr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new sr(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=In(e,n),i!=null&&r.unshift(qf(e,i,a)),i=In(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=In(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=In(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||bn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&bn(e,``+r);else return;break;case`className`:an(e,`class`,r);break;case`tabIndex`:an(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:an(e,n,r);break;case`style`:Cn(e,r,a);return;case`data`:if(t!==`object`){an(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Dn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Dn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=On);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Dn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),rn(e,`popover`,r);break;case`xlinkActuate`:on(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:on(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:on(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:on(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:on(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:on(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:on(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:on(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:on(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:rn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Tn.get(n)||n,rn(e,n,r);else return}k=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:Cn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)bn(e,r);else if(typeof r==`number`||typeof r==`bigint`)bn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=On);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Yt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Pt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}k=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):rn(e,n,r)}return}k=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}hn(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&_n(e,!!r,n,!0):_n(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}yn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(wn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(k=!0),a=m;break;case`name`:m!==f&&(k=!0),i=m;break;case`checked`:m!==f&&(k=!0),u=m;break;case`defaultChecked`:m!==f&&(k=!0),d=m;break;case`value`:m!==f&&(k=!0),o=m;break;case`defaultValue`:m!==f&&(k=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}mn(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(k=!0),p=a;break;case`defaultValue`:a!==l&&(k=!0),c=a;break;case`multiple`:a!==l&&(k=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?_n(e,!!n,n?[]:``,!1):_n(e,!!n,t,!0)):_n(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(k=!0),p=i;break;case`defaultValue`:i!==a&&(k=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}vn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(k=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(wn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Nt]=r,n[Pt]=t,np(n,e,t),O(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Bt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Ut(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ie(n,a,x),t===null?t=!1:(h(t,!0,ne,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ie(r,a,x),t===null?t=!1:(h(t,!0,re,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Ht(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Bt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===On&&(e.onclick=null),Ht(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ht(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=T.d;T.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Wt(e);t!==null&&t.tag===5&&t.type===`form`?cc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=pn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),O(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+pn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+pn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+pn(n.imageSizes)+`"]`)):i+=`[href="`+pn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Vt]=!0,o.onload=o.onerror=function(){qt(o)}),O(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+pn(r)+`"][href="`+pn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=S({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),O(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Kt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);O(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Kt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),O(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Kt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),O(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=Ne.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Kt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=Kt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Kt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+pn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Vt]){r.loading=1;return}}else t=e.createElement(`link`),t[Vt]=!0,t.onload=t.onerror=qt.bind(null,t),np(t,`link`,n),O(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+pn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+pn(n.href)+`"]`);if(r)return t.instance=r,O(r),r;var i=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),O(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,O(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),O(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,O(i),i):(r=n,(i=vm.get(a))&&(r=S({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),O(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Bt]||a[Nt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,O(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),O(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:de,Provider:null,Consumer:null,_currentValue:De,_currentValue2:De,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=St(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=St(0),this.hiddenUpdates=St(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Hi(3,null,null,t),e.current=a,a.stateNode=e,t=Ba(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Co(a),e}function uh(e){return e?(e=Bi,e):Bi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=To(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Eo(e,r,t),n!==null&&(Pd(n,e,t),Do(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Li(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Ot(t);var n=Li(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function vh(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Wt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=gt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-lt(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Ze()+500,Df(0,!1))}}break;case 31:case 13:s=Li(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=An(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Ut(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Qe()){case $e:return 2;case et:return 8;case tt:case nt:return 32;case rt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Wt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Ut(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,jt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,jt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);kn=r,n.target.dispatchEvent(r),kn=null}else return t=Wt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Wt(n);a!==null&&(e.splice(t,3),t-=3,oc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Pt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Pt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Ft]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=At();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{ot=Jh.inject(qh),st=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=kc,a=Ac,o=jc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[Ft]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=n(),u=c(),d={あ:`a`,い:`i`,う:`u`,え:`e`,お:`o`,か:`ka`,き:`ki`,く:`ku`,け:`ke`,こ:`ko`,が:`ga`,ぎ:`gi`,ぐ:`gu`,げ:`ge`,ご:`go`,さ:`sa`,し:`shi`,す:`su`,せ:`se`,そ:`so`,ざ:`za`,じ:`ji`,ず:`zu`,ぜ:`ze`,ぞ:`zo`,た:`ta`,ち:`chi`,つ:`tsu`,て:`te`,と:`to`,だ:`da`,ぢ:`ji`,づ:`zu`,で:`de`,ど:`do`,な:`na`,に:`ni`,ぬ:`nu`,ね:`ne`,の:`no`,は:`ha`,ひ:`hi`,ふ:`fu`,へ:`he`,ほ:`ho`,ば:`ba`,び:`bi`,ぶ:`bu`,べ:`be`,ぼ:`bo`,ぱ:`pa`,ぴ:`pi`,ぷ:`pu`,ぺ:`pe`,ぽ:`po`,ま:`ma`,み:`mi`,む:`mu`,め:`me`,も:`mo`,や:`ya`,ゆ:`yu`,よ:`yo`,ら:`ra`,り:`ri`,る:`ru`,れ:`re`,ろ:`ro`,わ:`wa`,を:`o`,ん:`n`,ゔ:`vu`,ぁ:`a`,ぃ:`i`,ぅ:`u`,ぇ:`e`,ぉ:`o`},f={き:`ky`,ぎ:`gy`,し:`sh`,じ:`j`,ち:`ch`,ぢ:`j`,に:`ny`,ひ:`hy`,び:`by`,ぴ:`py`,み:`my`,り:`ry`},p={ゃ:`a`,ゅ:`u`,ょ:`o`},m={てぃ:`ti`,でぃ:`di`,とぅ:`tu`,ふぁ:`fa`,ふぃ:`fi`,ふぇ:`fe`,ふぉ:`fo`,うぃ:`wi`,うぇ:`we`,うぉ:`wo`,しぇ:`she`,じぇ:`je`,ちぇ:`che`,ゔぁ:`va`,ゔぃ:`vi`,ゔぇ:`ve`,ゔぉ:`vo`},h={a:`ā`,i:`ī`,u:`ū`,e:`ē`,o:`ō`},g=e=>e.replace(/[ァ-ヶ]/g,e=>String.fromCharCode(e.charCodeAt(0)-96)),_=e=>/^[ぁ-ゖァ-ヺー\s]+$/.test(e);function v(e){let t=g(e),n=``,r=!1;for(let e=0;e<t.length;e++){let i=t[e],a=t.slice(e,e+2),o;if(i===`っ`)r=!0;else if(i===`ー`){let e=n.slice(-1);n=h[e]?n.slice(0,-1)+h[e]:n}else m[a]?(o=m[a],e++):f[i]&&p[t[e+1]]?(o=f[i]+p[t[e+1]],e++):o=i===`ん`?/^[あいうえおやゆよ]/.test(t[e+1]??``)?`n'`:`n`:d[i]??i,r&&=(n+=o.startsWith(`ch`)?`t`:/^[a-z]/.test(o)&&!/^[aeiou]/.test(o)?o[0]:``,!1),n+=o}return/(にち|ばん)は$/.test(t)&&(n=n.slice(0,-2)+`wa`),n}var y=typeof window<`u`&&`speechSynthesis`in window;function b(e){if(!y)return[];let t=e.slice(0,2);return speechSynthesis.getVoices().filter(e=>e.lang.replace(`_`,`-`).toLowerCase().startsWith(t))}function ee(e=1500){if(!y)return Promise.resolve([]);let t=speechSynthesis.getVoices();return t.length?Promise.resolve(t):new Promise(t=>{let n=()=>t(speechSynthesis.getVoices());speechSynthesis.addEventListener(`voiceschanged`,n,{once:!0}),setTimeout(n,e)})}var te=e=>b(e).length>0;function ne(e,t){if(!y||!e)return;speechSynthesis.cancel();let n=new SpeechSynthesisUtterance(e.replace(/\s*\([^)]*\)/g,``));n.lang=t,n.rate=.85;let r=b(t).find(e=>e.lang.replace(`_`,`-`)===t)??b(t)[0];r&&(n.voice=r),speechSynthesis.speak(n)}var re=`
1|🏬|shop, store|店|みせ|가게
1|💳|price|価格|かかく|가격
1|🧺|furniture|家具|かぐ|가구
1||closely|近く|ちかく|가까이
1||near, close|近い|ちかい|가깝다
2||cultivate, grow|栽培する|さいばいする|가꾸다
1||sometimes|たまに|たまに|가끔
2||poverty|貧乏|びんぼう|가난
1||thin|細い|ほそい|가늘다
2|💪|possibility, potentiality|可能|かのう|가능
2|💪|possibility, chance|可能性|かのうせい|가능성
1||go|行く|いく|가다
1||full|一杯|いっぱい|가득
2||full, brimful|一杯|いっぱい|가득하다
2||full of|一杯|いっぱい|가득히
2||sink, settle|沈む|しずむ|가라앉다
2||itchy|かゆい|かゆい|가렵다
2||width, crosswise direction|横|よこ|가로
2||horizontally|横に|よこに|가로
2||streetlamp|街灯|がいとう|가로등
2||block, be in the way|塞ぐ|ふさぐ|가로막다
2||powder|粉|こな|가루
2||cut, divide|分ける|わける|가르다
1||teach, instruct|教える|おしえる|가르치다
2||distinguish|見分ける|みわける|가리다
1||point, gesture|指す|さす|가리키다
2||quietly, motionlessly|じっと|じっと|가만
2||keep quiet, remain still|黙る|だまる|가만있다
2||quietly, motionlessly|黙って|だまって|가만히
2|☀️|drought|干ばつ|かんばつ|가뭄
1||bag|かばん|かばん|가방
1||light|軽い|かるい|가볍다
2||lyrics|歌詞|かし|가사
1|💼|singer|歌手|かしゅ|가수
2||gas|ガス|ガス|가스
2|🔥|gas stove|ガスコンロ|ガスコンロ|가스레인지
1|🫀|chest|胸|むね|가슴
2|🧺|humidifier|加湿器|かしつき|가습기
1|🎤|Korean popular song|歌謡|かよう|가요
1||center, middle|真ん中|まんなか|가운데
1|✂️|scissors|はさみ|はさみ|가위
1|⏰|fall|秋|あき|가을
2||joining, signing up|加入|かにゅう|가입
2||member, subscriber|加入者|かにゅうしゃ|가입자
2|👪|head of a household|家長|かちょう|가장
1||most|最も|もっとも|가장
2|🧺|household appliances|家電製品|かでんせいひん|가전제품
2||home, family|家庭|かてい|가정
2||assumption, supposition|仮定|かてい|가정
2|💼|housewife|主婦|しゅふ|가정주부
1||bring|持っていく|もっていく|가져가다
2||bring, deliver|持って来てくれる|もってきてくれる|가져다주다
1||bring|持ってくる|もってくる|가져오다
1|👪|family|家族|かぞく|가족
2||leather|革|かわ|가죽
2|🌿|branch, sprig|枝|えだ|가지
1||have, hold|持つ|もつ|가지다
2||fake, forgery|偽|にせ|가짜
2|🧠|value|価値|かち|가치
2|🧠|values|価値観|かちかん|가치관
2||Catholic|カトリック|カトリック|가톨릭
2||each, every|各|かく|각
1||each, every single|それぞれ|それぞれ|각각
1||each, every|それぞれ|それぞれ|각각
2||each country|各国|かっこく|각국
2|🧠|determination, resolve|覚悟|かくご|각오
2||each, individual|各自|かくじ|각자
2||each, separately|各自で|かくじで|각자
2||varieties, all kinds|各種|かくしゅ|각종
2|😋|salty seasoning, seasoning|味付け|あじつけ|간
2|🫀|liver|肝臓|かんぞう|간
2||interval, space|間隔|かんかく|간격
1||simple|簡単|かんたん|간단하다
1||briefly|簡単に|かんたんに|간단히
2||interference, meddling|干渉|かんしょう|간섭
1|🍲|snack|間食|かんしょく|간식
1||soy sauce|醤油|しょうゆ|간장
2||sincere, ardent|切実|せつじつ|간절하다
2||indirect|間接的|かんせつてき|간접적
2||feel ticklish|くすぐったい|くすぐったい|간지럽다
2|🏠|sign, signboard|看板|かんばん|간판
2||simple, convenient|手軽|てがる|간편하다
2|🩺|nursing, attendance|看護|かんご|간호
1|💼|nurse|看護師|かんごし|간호사
2||occasionally|時々|ときどき|간혹
2||sometimes, occasionally|たまに|たまに|간혹
2||be locked up, be shut up|閉じ込められる|とじこめられる|갇히다
2||change, replace|取り替える|とりかえる|갈다
2|💗|conflict|葛藤|かっとう|갈등
2||be cracked|割れる|われる|갈라지다
1|🍖|galbi, ribs|カルビ|カルビ|갈비
1|🍲|short rib soup|カルビタン|カルビタン|갈비탕
1|🎨|brown|茶色|ちゃいろ|갈색
2||increasingly|ますます|ますます|갈수록
1||change one's clothes|着替える|きがえる|갈아입다
1||transfer, transship|乗り換える|のりかえる|갈아타다
2|💧|thirst|渇き|かわき|갈증
1|🍑|persimmon|柿|かき|감
2|👀|sense, sensation|感覚|かんかく|감각
1|🤒|cold|風邪|かぜ|감기
1|💊|cold medicine|風邪薬|かぜぐすり|감기약
1||close, shut eyes|閉じる|とじる|감다
1||wash, bathe|洗う|あらう|감다
2||wind, coil|巻く|まく|감다
2||director, coach|監督|かんとく|감독
2|💗|being moved|感動|かんどう|감동
2|💗|moving, touching|感動的|かんどうてき|감동적
1|💗|gratitude, appreciation|感謝|かんしゃ|감사
2|🎭|appreciation|鑑賞|かんしょう|감상
2|📖|review|感想文|かんそうぶん|감상문
2||reduction|減少|げんしょう|감소
2||surveillance, observation|監視|かんし|감시
2||cover, wrap|くるむ|くるむ|감싸다
2||prison|監獄|かんごく|감옥
1|🥔|potato|ジャガイモ|ジャガイモ|감자
2|💗|emotion, feeling|感情|かんじょう|감정
2||hide, cover|隠す|かくす|감추다
2||daringly, boldly|あえて|あえて|감히
1||suddenly, all of a sudden|急に|きゅうに|갑자기
2||sudden, unexpected|思いがけない|おもいがけない|갑작스럽다
1|💳|price|値|ね|값
2||cheap|安い|やすい|값싸다
1|🏞️|river|川|かわ|강
2|👮|robber, mugger|強盗|ごうとう|강도
2|🏞️|river water|川の水|かわのみず|강물
2|🧑‍🏫|instructor|講師|こうし|강사
2|⛅|precipitation|降水量|こうすいりょう|강수량
1|🐾|puppy|子犬|こいぬ|강아지
2||coercion, pressure|強要|きょうよう|강요
2|📚|lecture|講義|こうぎ|강의
2|🏫|classroom, lecture room|講義室|こうぎしつ|강의실
2||coercion|強制|きょうせい|강제
2||emphasis, stress|強調|きょうちょう|강조
1||strong, powerful|強い|つよい|강하다
2||assortment, variety|いろいろ|いろいろ|갖가지
1||have, hold|持つ|もつ|갖다
2||be equipped, be qualified|備える|そなえる|갖추다
1||same, identical|同じ|おなじ|같다
1||pay back, repay|返す|かえす|갚다
1|🐾|dog|犬|いぬ|개
2|🐾|frog|かえる|かえる|개구리
2|🌳|forsythia|レンギョウ|レンギョウ|개나리
2|🧠|concept, notion|概念|がいねん|개념
2||clear up, become clear|晴れる|はれる|개다
2||fold up|たたむ|たたむ|개다
2||ant|あり|あり|개미
2||development, exploitation|開発|かいはつ|개발
2||opening|開放|かいほう|개방
2||individual|個別|こべつ|개별
2||improvement|改善|かいぜん|개선
2|😊|characteristic|個性|こせい|개성
2||each person, individual|個人|こじん|개인
2||individual|個人的|こじんてき|개인적
2||personal|個人的|こじんてき|개인적
2|🤝|hosting, holding|開催|かいさい|개최
2||reform, reformation|改革|かいかく|개혁
2|🔬|objective|客観的|きゃっかんてき|객관적
1||there|そこ|そこ|거기
2||reversely, the other way|逆に|ぎゃくに|거꾸로
2||enormous|巨大|きょだい|거대
2||harvest, gather|取り入れる|とりいれる|거두다
2||help, assist|手伝う|てつだう|거들다
2|💰|business, transaction|取引|とりひき|거래
2||customer, client|取引先|とりひきさき|거래처
1|🚉|street, road|街|まち|거리
1||distance, length|距離|きょり|거리
2||spider|クモ|クモ|거미
2|🐾|tortoise, turtle|亀|カメ|거북이
2|💳|change|お釣り|おつり|거스름돈
1|🏠|living room|居間|いま|거실
1|🧺|mirror|鏡|かがみ|거울
1||most, almost|ほとんど|ほとんど|거의
1||all but|ほとんど|ほとんど|거의
1|🙅|refusal|拒絶|きょぜつ|거절
2||beggar|乞食|こじき|거지
2||lie, fabrication|嘘|うそ|거짓
1|💬|lie, falsehood|嘘|うそ|거짓말
2||go via, pass through|経由する|けいゆする|거치다
2||rough, coarse|荒い|あらい|거칠다
2||bubble, foam|泡|あわ|거품
1|💗|worry, concern|心配|しんぱい|걱정
2||worried, concerned|心配|しんぱい|걱정스럽다
1|🔋|health, wellbeing|健康|けんこう|건강
2||opposite side|向こう|むこう|건너
1||cross, go across|渡る|わたる|건너가다
1||cross, go across|渡る|わたる|건너다
1|🚉|opposite side|向かい側|むかいがわ|건너편
2|🚉|railroad crossing|踏み切り|ふみきり|건널목
2||pass over, hand over|渡す|わたす|건네다
2||pass over, hand over|渡す|わたす|건네주다
2||touch|触る|さわる|건드리다
1|🏢|building, structure|建物|たてもの|건물
2||construction|建設|けんせつ|건설
2||battery|乾電池|かんでんち|건전지
2||dry|乾燥|かんそう|건조
2||fish, scoop|掬い上げる|すくいあげる|건지다
2||architecture, construction|建築|けんちく|건축
1||walk|歩く|あるく|걷다
2||roll up|巻き上げる|まきあげる|걷다
1||hang|かける|かける|걸다
2|🧹|damp cloth, dusting cloth|雑巾|ぞうきん|걸레
1||hang|かかる|かかる|걸리다
1||walk, tread|歩いていく|あるいていく|걸어가다
1||walk, come on foot|歩いてくる|あるいてくる|걸어오다
1|👣|step, walk|歩み|あゆみ|걸음
2||hang|かかる|かかる|걸치다
2|🎨|black, dark|黒い|くろい|검다
2|👮|prosecutor|検事|けんじ|검사
1|🩺|examination, inspection|検査|けんさ|검사
2|📱|search|検索|けんさく|검색
1|🎨|black|黒色|くろいろ|검은색
1|🎨|black|黒|くろ|검정
2||examination, investigation|検討|けんとう|검토
2|😨|fear|恐れ|おそれ|겁
2||be afraid, be scared|怖がる|こわがる|겁나다
1||outside, surface|表|おもて|겉
2|💇|appearance, look|見た目|みため|겉모습
2|👗|outerwear|上着|うわぎ|겉옷
2|🦀|crab|かに|かに|게
2||additionally|さらに|さらに|게다가
2||posting|掲示|けいじ|게시
2||bulletin board|掲示板|けいじばん|게시판
1||lazy|不精|ぶしょう|게으르다
1|🎾|game|ゲーム|ゲーム|게임
2||with difficulty|やっと|やっと|겨우
1|⏰|winter|冬|ふゆ|겨울
2|⏰|winter season, wintertime|冬季|とうき|겨울철
2|💬|encouragement|激励|げきれい|격려
2||go through, undergo|経る|へる|겪다
2||bear, stand|耐える|たえる|견디다
2|📚|field trip, tour|見学|けんがく|견학
2|🧠|view, opinion|見解|けんかい|견해
1||result, outcome|結果|けっか|결과
2|⏰|conclusion, end|結局|けっきょく|결국
2||eventually, finally|結局|けっきょく|결국
2|🏢|absence, calling in sick|欠勤|けっきん|결근
2||conclusion|結論|けつろん|결론
1|📚|absence|欠席|けっせき|결석
2||finals, final game|決勝|けっしょう|결승
1|🧠|decision, resolution|決心|けっしん|결심
1|🧠|decision|決定|けってい|결정
2|💰|payment, settlement|決済|けっさい|결제
2||never|決して|けっして|결코
2||combination, union|結合|けつごう|결합
1|🎉|marriage, wedding|結婚|けっこん|결혼
1|🎉|wedding|結婚式|けっこんしき|결혼식
2|🎉|wedding hall|結婚式場|けっこんしきじょう|결혼식장
2|🙂|modesty, humility|謙遜|けんそん|겸손
2||overlap|重なる|かさなる|겹치다
2||boundary, border|境界|きょうかい|경계
2|💬|warning, caution|警告|けいこく|경고
2|💰|economy, business|景気|けいき|경기
1|🎡|game, match|競技|きょうぎ|경기
2|🎢|stadium, sports ground|競技場|きょうぎじょう|경기장
2|🏢|career, work experience|経歴|けいれき|경력
2|🏮|Gyeongbokgung Palace|景福宮|キョンボックン|경복궁
2|💳|expense, expenditure|経費|けいひ|경비
2||guard room, guard house|警備室|けいびしつ|경비실
2|🏢|management|経営|けいえい|경영
2||case, situation|場合|ばあい|경우
2|🤝|competition|競争|きょうそう|경쟁
2|💪|competitiveness|競争力|きょうそうりょく|경쟁력
2|💰|economy|経済|けいざい|경제
2|💰|economic power|経済力|けいざいりょく|경제력
2|💰|economic|経済的|けいざいてき|경제적
1|👮|police, policing|警察|けいさつ|경찰
2|👮|police officer, cop|警察官|けいさつかん|경찰관
1|🏢|police station|警察署|けいさつしょ|경찰서
1||scenery, scene|景色|けしき|경치
2||tendency, inclination|傾向|けいこう|경향
1|🧠|experience|経験|けいけん|경험
2||side, nearby|そば|そば|곁
2|⛰️|valley|渓谷|けいこく|계곡
2||opportunity, chance|きっかけ|きっかけ|계기
1|🏠|stairs, staircase|階段|かいだん|계단
1|🥚|egg|卵|たまご|계란
1|💰|calculation|計算|けいさん|계산
2|💳|calculator|計算機|けいさんき|계산기
2|💳|checkout counter|レジ|レジ|계산대
1|⏰|continuance, succession|継続|けいぞく|계속
1||continuously, successively|続けて|つづけて|계속
1||be, stay (honorific)|いらっしゃる|いらっしゃる|계시다
2|💰|contract, agreement|契約|けいやく|계약
2|💳|down payment, earnest|契約金|けいやくきん|계약금
1|⏰|season|季節|きせつ|계절
2|💳|account|口座|こうざ|계좌
2||class|階層|かいそう|계층
1|🧠|plan, program|計画|けいかく|계획
1|🫀|head|首|くび|고개
2|🧾|customer, guest|顧客|こきゃく|고객
2|🥬|sweet potato, yam|サツマイモ|サツマイモ|고구마
2||homeland, native country|故国|ここく|고국
2|🏮|old palace|古い宮殿|ふるいきゅうでん|고궁
2||high class, high grade|高級|こうきゅう|고급
2||luxurious, exclusive|高級|こうきゅう|고급스럽다
1|🍖|meat|肉|にく|고기
2|⏰|ancient times|古代|こだい|고대
2|💗|loneliness, solitude|孤独|こどく|고독
2||high-level|高等|こうとう|고등
2|🐟|mackerel|さば|さば|고등어
1|🏫|high school|高校|こうこう|고등학교
1|🧑‍🏫|high school student|高校生|こうこうせい|고등학생
2|🐾|whale|くじら|くじら|고래
2|🧠|consideration|考慮|こうりょ|고려
1||choose, select|選ぶ|えらぶ|고르다
2||appreciate, thank|感謝する|かんしゃする|고마워하다
1||thankful, grateful|ありがたい|ありがたい|고맙다
1|👪|paternal aunt|叔母|おば|고모
2||rubber|ゴム|ゴム|고무
1|🧠|worry, anguish|悩み|なやみ|고민
2|💬|confession, confiding|告白|こくはく|고백
2||trouble, hardship|苦労|くろう|고생
2|😋|nutty flavor|香ばしい|こうばしい|고소하다
2||high speed|高速|こうそく|고속
1|🚗|express bus|高速バス|こうそくバス|고속버스
1|🐾|cat|猫|ねこ|고양이
2|🌱|silence, quiet|静けさ|しずけさ|고요
2||uniqueness|固有|こゆう|고유
2||district, village|地元|じもと|고장
1||breakdown, malfunction|故障|こしょう|고장
2||classic|古典|こてん|고전
2||fixing, fixed|固定|こてい|고정
2|😊|persistence, stubbornness|意地|いじ|고집
2|🥬|red pepper, hot pepper|唐辛子|とうがらし|고추
1||gochujang, red chili paste|コチュジャン|コチュジャン|고추장
2|🌶️|red pepper powder|粉唐辛子|こなとうがらし|고춧가루
2||upper floors|高層|こうそう|고층
1||repair, mend|直す|なおす|고치다
2|👀|pain|苦痛|くつう|고통
2||painful, hurtful|苦しい|くるしい|고통스럽다
1||hungry|お腹が空く|おなかがすく|고프다
1||home, hometown|ふるさと|ふるさと|고향
2||music, musical piece|曲|きょく|곡
2|🌾|grain, crop|穀物|こくもつ|곡식
2||trouble, difficulty|困難|こんなん|곤란
1||soon, immediately|すぐ|すぐ|곧
2||straight, upright|真っ直ぐ|まっすぐ|곧다
2||immediately|直ちに|ただちに|곧바로
2||soon after|引き続き|ひきつづき|곧이어
2||quite well, often|よく|よく|곧잘
2||straight, directly|まっすぐ|まっすぐ|곧장
2|🎡|goal|ゴール|ゴール|골
2||equally, evenly|均等に|きんとうに|골고루
2||snore|いびきをかく|いびきをかく|골다
2||alley|路地|ろじ|골목
2||alley|路地|ろじ|골목길
2|🎡|golf|ゴルフ|ゴルフ|골프
2|🐾|bear|熊|くま|곰
2||beautiful, fine|美しい|うつくしい|곱다
2||multiply|かける|かける|곱하다
1||place, spot|所|ところ|곳
2||here and there|ところどころ|ところどころ|곳곳
1|🎾|ball|ボール|ボール|공
2||zero, null|零|れい|공
2||space|空間|くうかん|공간
2|💗|sympathy|共感|きょうかん|공감
2||disclosure, release|公開|こうかい|공개
2||attack, raid|攻撃|こうげき|공격
2||public|公共|こうきょう|공공
2|🏛️|public place|公共の場|こうきょうのば|공공장소
2|🏛️|utility bills|公共料金|こうきょうりょうきん|공과금
2||supply|供給|きょうきゅう|공급
2||air|空気|くうき|공기
2||bowl|茶碗|ちゃわん|공기
2||collaboration|共同|きょうどう|공동
2||community|共同体|きょうどうたい|공동체
1|🏛️|civil servant|公務員|こうむいん|공무원
1|📚|study|勉強|べんきょう|공부
2||construction|工事|こうじ|공사
2||polite, civil|丁寧|ていねい|공손하다
2||official|公式|こうしき|공식
2||manufacturing industry|工業|こうぎょう|공업
2|🎭|performance, show|公演|こうえん|공연
2|🎪|theater, venue|劇場|げきじょう|공연장
1|🎢|park|公園|こうえん|공원
1|🏬|factory, plant|工場|こうじょう|공장
2|🤝|public, official|公的|こうてき|공적
2|👸|princess|姫|ひめ|공주
2||pay phone|公衆電話|こうしゅうでんわ|공중전화
2||notice|お知らせ|おしらせ|공지
1|💰|free of charge|ただ|ただ|공짜
1|✏️|notebook|ノート|ノート|공책
2||common, shared|共通|きょうつう|공통
2||commonality|共通点|きょうつうてん|공통점
2||fear|恐怖|きょうふ|공포
1|🚉|airport|空港|くうこう|공항
2||pollution, contamination|公害|こうがい|공해
1|⏰|public holiday|祝日|しゅくじつ|공휴일
2|📐|department, section|課|か|과
1|⏰|past|過去|かこ|과거
2||overwork|過労|かろう|과로
2|📐|subject|科目|かもく|과목
2|💰|overconsumption|過剰消費|かじょうしょうひ|과소비
2|🚌|speeding|スピードの出しすぎ|スピードのだしすぎ|과속
2|🍳|overeating|過食|かしょく|과식
2||indeed|さすがに|さすがに|과연
2|📚|private tutoring|家庭教師|かていきょうし|과외
1|🍑|fruit|果物|くだもの|과일
1|🍪|snack, cookie|お菓子|おかし|과자
2||exaggeration|誇張|こちょう|과장
2|👔|head, chief|課長|かちょう|과장
2||process|過程|かてい|과정
2|📚|task|課題|かだい|과제
2|📐|science|科学|かがく|과학
2|💼|scientist|科学者|かがくしゃ|과학자
2||scientific|科学的|かがくてき|과학적
2|🎭|audience, concertgoer|観客|かんきゃく|관객
1|🤝|relationship|関係|かんけい|관계
2||irrelevant|関係ない|かんけいない|관계없다
2||irrelevantly|関係なく|かんけいなく|관계없이
2||interrelated, associated|関係ある|かんけいある|관계있다
2|🧑|interested party|関係者|かんけいしゃ|관계자
1|🎡|tourism|観光|かんこう|관광
1|🧑|tourist|観光客|かんこうきゃく|관광객
1|🎢|tourist attraction|観光地|かんこうち|관광지
2|🎭|viewing|観覧|かんらん|관람
2|🎭|visitor, audience|観覧客|かんらんきゃく|관람객
2||related|関連|かんれん|관련
2||management|管理|かんり|관리
1|💗|interest, attention|関心|かんしん|관심
2||matter of interest|関心事|かんしんじ|관심사
2||perspective, viewpoint|観点|かんてん|관점
2||observation, examination|観察|かんさつ|관찰
2||sight, scene|光景|こうけい|광경
1|📱|advertisement, publicity|広告|こうこく|광고
1||Gwangju|光州|クァンジュ|광주
1||okay, fine|大丈夫|だいじょうぶ|괜찮다
2||vainly, in vain|わけもなく|わけもなく|괜히
2|💗|suffering|苦しみ|くるしみ|괴로움
2||be tormented|苦しむ|くるしむ|괴로워하다
2||painful, distressed|つらい|つらい|괴롭다
2||torment, harass|苦しめる|くるしめる|괴롭히다
2||gigantic, huge|すごい|すごい|굉장하다
2||hugely|すごく|すごく|굉장히
1|✏️|textbook|教科書|きょうかしょ|교과서
2||in school|校内|こうない|교내
2||rotation, shift|交代|こうたい|교대
2|🤝|exchange|交流|こうりゅう|교류
2|👗|school uniform|制服|せいふく|교복
1|🧑‍🏫|teacher|教師|きょうし|교사
1|🧑‍🏫|professor|教授|きょうじゅ|교수
1|🏫|classroom|教室|きょうしつ|교실
2||refinement|教養|きょうよう|교양
2||suburb, outskirts|郊外|こうがい|교외
1|📚|education|教育|きょういく|교육
2||educational cost|教育費|きょういくひ|교육비
2|🧑‍🏫|educator|教育者|きょういくしゃ|교육자
2|👔|principal|校長|こうちょう|교장
2|✏️|teaching material|教材|きょうざい|교재
2||replacement, substitution|交替|こうたい|교체
1|🚌|transportation, traffic|交通|こうつう|교통
1|💳|fare|交通費|こうつうひ|교통비
1|🚌|traffic accident|交通事故|こうつうじこ|교통사고
2|🚗|means of transportation|交通手段|こうつうしゅだん|교통수단
2||means of transportation|交通の便|こうつうのべん|교통편
2|🧑|overseas Korean|在外韓国人|ざいがいかんこくじん|교포
1|💰|exchange|交換|こうかん|교환
1||church|教会|きょうかい|교회
2||lesson|教訓|きょうくん|교훈
1||nine|九|きゅう|구
1|🎡|sightseeing|見物|けんぶつ|구경
2||attraction|見物|みもの|구경거리
1||shoes|靴|くつ|구두
2||roll|転がる|ころがる|구르다
1|⛅|cloud|雲|くも|구름
2|💰|purchase, buying|購買|こうばい|구매
2||hole, pit|穴|あな|구멍
2||distinction|区別|くべつ|구별
2||bend, curve|曲げる|まげる|구부리다
2||categorization|区分|くぶん|구분
2||corner|隅|すみ|구석
2||formation, organization|構成|こうせい|구성
2||old generation|旧世代|きゅうせだい|구세대
2||restriction, restraint|拘束|こうそく|구속
2|😋|savory|香ばしい|こうばしい|구수하다
1||ninety|九十|きゅうじゅう|구십
2||zone, district|区域|くいき|구역
1|⏰|September|九月|くがつ|구월
2|💰|purchase, buying|購入|こうにゅう|구입
2||rescue|救助|きゅうじょ|구조
2||constitution, organization|構造|こうぞう|구조
2|🔬|concrete|具体的|ぐたいてき|구체적
2||concrete, specific|具体的|ぐたいてき|구체적
2||look for, obtain|求める|もとめる|구하다
2||save|救う|すくう|구하다
1|🍲|guk, soup|汁物|しるもの|국
2|🏛️|state, nation|国家|こっか|국가
2||national holiday|国民の祝日|こくみんのしゅくじつ|국경일
2||national flag|国旗|こっき|국기
1||domestic|国内|こくない|국내
2|✈️|domestic flight|国内線|こくないせん|국내선
2||national|国立|こくりつ|국립
2|🍲|broth, stock, or soup|汁|しる|국물
2|🏛️|people, national|国民|こくみん|국민
2||domestic|国産|こくさん|국산
1|🍲|noodle|麺|めん|국수
2|📐|official language|国語|こくご|국어
2||overseas, abroad|国外|こくがい|국외
1||nationality, citizenship|国籍|こくせき|국적
1||international|国際|こくさい|국제
2||international marriage|国際結婚|こくさいけっこん|국제결혼
2|✈️|international flight|国際線|こくさいせん|국제선
2||internationalization|国際化|こくさいか|국제화
2|🌳|chrysanthemum|菊|きく|국화
2|🏛️|National Assembly|国会|こっかい|국회
2|⚖️|military, troops|軍隊|ぐんたい|군대
2|⚖️|military|軍事|ぐんじ|군사
1|👮|soldier|軍人|ぐんじん|군인
2||harden, become solid|固まる|かたまる|굳다
2||harden, become solid|固まる|かたまる|굳어지다
2||purposely, bother to|あえて|あえて|굳이
2||cave|洞窟|どうくつ|굴
1||thick|太い|ふとい|굵다
2||skip a meal, starve|飢える|うえる|굶다
2||hoof|蹄|ひづめ|굽
1||bake, roast|焼く|やく|굽다
2||bend|曲げる|まげる|굽히다
1||curious|知りたい|しりたい|궁금하다
2|🏛️|power|権力|けんりょく|권력
2||right, authority|権利|けんり|권리
2||authority|権威|けんい|권위
2||recommendation|勧誘|かんゆう|권유
2||recommend|勧める|すすめる|권하다
1|🫀|ear|耳|みみ|귀
2||returning home, homecoming|帰宅|きたく|귀가
1||earrings|イヤリング|イヤリング|귀걸이
2||homecoming|帰国|きこく|귀국
2|👻|ghost|幽霊|ゆうれい|귀신
1||love, make a pet of|可愛がる|かわいがる|귀여워하다
1||cute, adorable|かわいい|かわいい|귀엽다
2||valuable|貴重|きちょう|귀중하다
1||bothersome|面倒くさい|めんどうくさい|귀찮다
2||noble|尊い|とうとい|귀하다
2||size, scale|規模|きぼ|규모
2||regulation, rule|規定|きてい|규정
1|🤝|rule|規則|きそく|규칙
2|⏰|regularity|規則的|きそくてき|규칙적
2||regular|規則的|きそくてき|규칙적
2||balance|均衡|きんこう|균형
1|🍑|tangerine, mandarin orange|みかん|みかん|귤
1||that|その|その|그
1||there|そこ|そこ|그곳
2||nevertheless, still|せめて|せめて|그나마
1|⏰|that day, the day|その日|そのひ|그날
1||as it is, as it stands|そのまま|そのまま|그냥
2||swing|ブランコ|ブランコ|그네
2||she, her|彼女|かのじょ|그녀
2||shade|陰|かげ|그늘
2||little, not greatly|それほど|それほど|그다지
2||you (poetic)|君|きみ|그대
1||as it is, as it stands|そのまま|そのまま|그대로
1|⏰|meantime, meanwhile|その間|そのあいだ|그동안
1|⏰|that time, that moment|その時|そのとき|그때
1||okay, sure|そう|そう|그래
2||graph|グラフ|グラフ|그래프
2||right, I know|そうだよね|そうだよね|그러게
1||but, however|しかし|しかし|그러나
1||so, that's why|だから|だから|그러니까
1||if so|だったら|だったら|그러면
1||therefore, so|だから|だから|그러므로
2||somehow, passably|なんとか|なんとか|그럭저럭
1||like that|そんな|そんな|그런
2||passably, tolerably|それなりに|それなりに|그런대로
1||by the way, but|ところで|ところで|그런데
1||if so, in that case|それなら|それなら|그럼
1||of course|そうだとも|そうだとも|그럼
1||be so, be like that|そうだ|そうだ|그렇다
2||of course, that's right|そうだとも|そうだとも|그렇지
1||but, however|しかし|しかし|그렇지만
2||group, party|グループ|グループ|그룹
1|🍳|bowl, dish|器|うつわ|그릇
2||not that, so|それほど|それほど|그리
1||and|そして|そして|그리고
1||draw, paint|描く|かく|그리다
2|💗|yearning, attachment|恋しさ|こいしさ|그리움
1||drawing, painting|絵|え|그림
2||shadow, silhouette|影|かげ|그림자
2||picture book|絵本|えほん|그림책
1||miss|懐かしい|なつかしい|그립다
1||no more|ここまで|ここまで|그만
1||stop|やめる|やめる|그만두다
2||that much|それ位|それくらい|그만큼
2||as much as that|それだけ|それだけ|그만큼
2||quit, stop|やめる|やめる|그만하다
1||that person (honorific)|その方|そのかた|그분
2||certainly, indeed|それこそ|それこそ|그야말로
2||just, only|ただ|ただ|그저
1|⏰|the day before yesterday|一昨日|おととい|그저께
2|⏰|the day before yesterday|一昨日|おととい|그제
2||only after, at last|やっと|やっと|그제야
2||among the rest, among them|その中|そのなか|그중
1||there|そちら|そちら|그쪽
1||stop|止む|やむ|그치다
2||that much|あれほど|あれほど|그토록
2||conquest, subjugation|克服|こくふく|극복
1|🎪|theater, cinema|劇場|げきじょう|극장
2||greatly, extremely|極めて|きわめて|극히
2||basis, grounds|根拠|こんきょ|근거
2||suburb, outskirts|近郊|きんこう|근교
2|⏰|modern times|近代|きんだい|근대
2||but, by the way|でも|でも|근데
2|⏰|recent days, recent years|近来|きんらい|근래
2|🧾|worker|勤労者|きんろうしゃ|근로자
2||work|勤務|きんむ|근무
2||essence, base|根本|こんぽん|근본
2|🔬|fundamental|根本的|こんぽんてき|근본적
2|💗|worry|心配|しんぱい|근심
2|🫀|muscle|筋肉|きんにく|근육
1||vicinity, neighborhood|近所|きんじょ|근처
1|💬|writing, text|文章|ぶんしょう|글
1||well, hm|さあ|さあ|글쎄
1||well, hm|そうですね|そうですね|글쎄요
1|✏️|handwriting|字|じ|글씨
1|✉️|letter, character|字|じ|글자
2||scratch|かく|かく|긁다
2|⛏️|gold|金|きん|금
2|⏰|this year|今年|ことし|금년
1||moment ago|今さっき|いまさっき|금방
2||amount|金額|きんがく|금액
2||nonsmoking|禁煙|きんえん|금연
1|⏰|Friday|金曜日|きんようび|금요일
2||finance|金融|きんゆう|금융
1||ban|禁止|きんし|금지
2||prohibit, ban|禁じる|きんじる|금하다
2||rapidly|急激に|きゅうげきに|급격히
2||rapidly|急速に|きゅうそくに|급속히
2||rapid increase|急増|きゅうぞう|급증
1||urgent|急ぎ|いそぎ|급하다
2||urgently|急ぎで|いそぎで|급히
2||draw (a line)|引く|ひく|긋다
2|😊|positive|肯定的|こうていてき|긍정적
2||affirmative|肯定的|こうていてき|긍정적
1|⏰|period, term|期間|きかん|기간
2||machine|機械|きかい|기계
2||institution, organ|機関|きかん|기관
2||utensil, tool|器具|きぐ|기구
2||commemoration, memory|記念|きねん|기념
2||anniversary|記念日|きねんび|기념일
2||souvenir|記念品|きねんひん|기념품
2||function, role|機能|きのう|기능
2||crawl, creep|這う|はう|기다
1||wait|待つ|まつ|기다리다
2||expectation|期待|きたい|기대
2||lean, rest|もたれる|もたれる|기대다
2||prayer|祈り|いのり|기도
2||Christianity|キリスト教|キリストきょう|기독교
2|🏠|pillar, column|柱|はしら|기둥
2||record, documentation|記録|きろく|기록
1||breed, grow|育てる|そだてる|기르다
1||oil, fat|油|あぶら|기름
2||final exam|期末試験|きまつしけん|기말시험
2||base|基盤|きばん|기반
2||basics, prerequisite|基本|きほん|기본
2||fundamental|基本的|きほんてき|기본적
2||basic, fundamental|基本的|きほんてき|기본적
2||donation|寄付|きふ|기부
1|💗|mood, feelings|気分|きぶん|기분
1||be glad, be happy|喜ぶ|よろこぶ|기뻐하다
1||happy, glad|嬉しい|うれしい|기쁘다
1|💗|joy|喜び|よろこび|기쁨
2|💼|driver|運転手|うんてんしゅ|기사
2|📺|article|記事|きじ|기사
1|🏫|dormitory|寮|りょう|기숙사
2||technology|技術|ぎじゅつ|기술
2|💼|engineer, technician|技術者|ぎじゅつしゃ|기술자
1|🧠|memory|記憶|きおく|기억
1||remember, recall|思い出す|おもいだす|기억나다
2|🧠|memory|記憶力|きおくりょく|기억력
2|🏢|company, enterprise|企業|きぎょう|기업
2|🧾|businessman|企業家|きぎょうか|기업가
2||contribution|寄与|きよ|기여
1|⛅|air temperature|気温|きおん|기온
2||energy, strength|元気|げんき|기운
2||incline, tilt|傾く|かたむく|기울다
2||lean, tilt|傾ける|かたむける|기울이다
2||origin|起源|きげん|기원
1|💼|reporter, journalist|記者|きしゃ|기자
2||miracle, wonder|奇跡|きせき|기적
2||existing|既存|きそん|기존
2||standard, basis|基準|きじゅん|기준
2|🙌|stretching|伸び|のび|기지개
1|🚆|train|列車|れっしゃ|기차
1|🚉|train station|駅|えき|기차역
1|🎫|train ticket|乗車券|じょうしゃけん|기차표
2||base, foundation|基礎|きそ|기초
1|😷|cough|咳|せき|기침
2||etc., and so on|その他|そのた|기타
1|🎾|guitar|ギター|ギター|기타
2||married|既婚|きこん|기혼
1|⏰|chance, opportunity|機会|きかい|기회
2||planning|企画|きかく|기획
2|⛅|climate|気候|きこう|기후
2|⏰|emergency|緊急|きんきゅう|긴급
1|💗|nervousness, tension|緊張|きんちょう|긴장
2|👗|long sleeve|長袖|ながそで|긴팔
1|🚉|road, street|道|みち|길
2||roadside|道端|みちばた|길가
2||road, street|通り|とおり|길거리
1||long, lengthy|長い|ながい|길다
1||length, distance|長さ|ながさ|길이
2||steam|湯気|ゆげ|김
1||gim, dried seaweed|海苔|のり|김
1|🍲|gimbap|海苔巻き|のりまき|김밥
1|🍲|kimchi|キムチ|キムチ|김치
1|🍲|kimchi jjigae|キムチチゲ|キムチチゲ|김치찌개
1||deep|深い|ふかい|깊다
2||depth|深さ|ふかさ|깊이
1||deeply, deep|深く|ふかく|깊이
2||peel, hull|むく|むく|까다
2||complex, intricate|ややこしい|ややこしい|까다롭다
2||reason, cause|理由|りゆう|까닭
1|🎨|black|黒|くろ|까만색
1|🎨|pitch-dark|真っ黒い|まっくろい|까맣다
1||peel|むく|むく|깎다
2||clean, neat|すっきりしている|すっきりしている|깔끔하다
2||lay out, spread|敷く|しく|깔다
2||be laid out, be spread|敷かれる|しかれる|깔리다
2||very dark, pitch-dark|真っ暗|まっくら|깜깜하다
2||forget for a moment|うっかりする|うっかりする|깜박하다
2||with a flash|ちらちら|ちらちら|깜빡
1||with a startle|びっくり|びっくり|깜짝
2||sesame seed|ごま|ごま|깨
1||clean|きれいに|きれいに|깨끗이
1||clean|綺麗|きれい|깨끗하다
1||wake up|覚める|さめる|깨다
2||break, smash|割る|わる|깨다
2||realize, perceive|悟る|さとる|깨닫다
2||break, smash|割る|わる|깨뜨리다
2||bite|噛む|かむ|깨물다
2||wake up|覚める|さめる|깨어나다
2||wake up|覚ます|さます|깨우다
2||be broken, be smashed|割れる|われる|깨지다
1||take out, carry out|出す|だす|꺼내다
2||go out, be extinguished|消える|きえる|꺼지다
2||break, snap|折る|おる|꺾다
1|🍲|chewing gum|ガム|ガム|껌
2||skin, peel|皮|かわ|껍질
2||hug, embrace|抱きしめる|だきしめる|껴안다
2|🐾|tail|尻尾|しっぽ|꼬리
2||firmly, tightly|ぎゅっと|ぎゅっと|꼭
2||top, peak|てっぺん|てっぺん|꼭대기
2||meticulous, elaborate|几帳面|きちょうめん|꼼꼼하다
2||elaborately, punctiliously|几帳面に|きちょうめんに|꼼꼼히
2||budge, stir|身動き|みうごき|꼼짝
2||count|指折り数える|ゆびおりかぞえる|꼽다
2||put, stick in|挿す|さす|꽂다
2||be stuck|挿される|さされる|꽂히다
1|🌸|flower|花|はな|꽃
2||flower arrangement|生け花|いけばな|꽃꽂이
1||bouquet, bunch of flowers|花束|はなたば|꽃다발
2||floral pattern|花模様|はなもよう|꽃무늬
1|🧺|vase|花瓶|かびん|꽃병
2|🌸|petal|花びら|はなびら|꽃잎
1|🏬|flower shop|花屋|はなや|꽃집
2||firmly, strongly|ぎゅっと|ぎゅっと|꽉
2||quite, fairly|かなり|かなり|꽤
1||dream (a dream)|夢を見る|ゆめをみる|꾸다
2||borrow|借りる|かりる|꾸다
2||pack|荷造りする|にづくりする|꾸리다
2||decorate, adorn|飾る|かざる|꾸미다
2||steady, constant|着実|ちゃくじつ|꾸준하다
2||steadily, persistently|こつこつと|こつこつと|꾸준히
2|💬|scolding, admonition|お叱り|おしかり|꾸중
2|🍯|honey|蜂蜜|はちみつ|꿀
2||kneel|ひざまずく|ひざまずく|꿇다
1|💭|dream|夢|ゆめ|꿈
2||dream|夢見る|ゆめみる|꿈꾸다
1||put out, extinguish|消す|けす|끄다
2||nod, bow|頷く|うなずく|끄덕이다
2||string, rope|ひも|ひも|끈
2||be cut off|切れる|きれる|끊기다
1||cut|切る|きる|끊다
2||be cut off, snap|切れる|きれる|끊어지다
2||incessant, unceasing|絶え間ない|たえまない|끊임없다
2||incessantly, unceasingly|弛まず|たゆまず|끊임없이
2||pull|引く|ひく|끌다
2||be dragged|引かれる|ひかれる|끌리다
2||pull, draw|引き寄せる|ひきよせる|끌어당기다
2||hug, embrace|抱き寄せる|だきよせる|끌어안다
1||boil|沸く|わく|끓다
1||boil|沸かす|わかす|끓이다
1||end, final|終わり|おわり|끝
1||end, finish|終わる|おわる|끝나다
2||in the end, finally|ついに|ついに|끝내
1||complete, finish|終える|おえる|끝내다
2||endless, infinite|限りない|かぎりない|끝없다
2||endlessly, infinitely|果てしなく|はてしなく|끝없이
2||meal|食事|しょくじ|끼
2||hang, cloud over|立ち込める|たちこめる|끼다
2||be stuck in, be fastened|挟まれる|はさまれる|끼다
1||stick in, fasten|挟む|はさむ|끼다
2||cut in|割り込む|わりこむ|끼어들다
2||stick in, fasten|挟む|はさむ|끼우다
2||be stuck in, be fastened|挟まれる|はさまれる|끼이다
2||get goose bumps|鳥肌が立つ|とりはだがたつ|끼치다
2||cause (trouble)|迷惑をかける|めいわくをかける|끼치다
1||I|私|わたし|나
1||go out, leave|出る|でる|나가다
1||divide, split|分ける|わける|나누다
2||be divided, be split|分けられる|わけられる|나뉘다
1||come out, occur|出る|でる|나다
1||country, nation|国|くに|나라
2||side by side|並んで|ならんで|나란히
2||carry, transport|運ぶ|はこぶ|나르다
1||the rest|残り|のこり|나머지
1|🌳|tree|木|き|나무
2||scold, rebuke|しかる|しかる|나무라다
2|🌿|branch, bough|枝|えだ|나뭇가지
2|🌿|leaf|木の葉|きのは|나뭇잎
2||butterfly|蝶|ちょう|나비
2||get worse|悪化する|あっかする|나빠지다
1||bad|悪い|わるい|나쁘다
2||come out, come forward|出る|でる|나서다
2||move forward|進む|すすむ|나아가다
2||improve, enhance|よくなる|よくなる|나아지다
1||come out, get out|出る|でる|나오다
1||age|年|とし|나이
2|🍳|penknife|ナイフ|ナイフ|나이프
1||next time, later|後|あと|나중
1||appear, come into sight|現れる|あらわれる|나타나다
2||appear, turn up|現す|あらわす|나타내다
1|⏰|four days|四日|よっか|나흘
2|🌿|leaf fall|落ち葉|おちば|낙엽
1|🎣|fishing|釣り|つり|낚시
2|🔥|heater, stove|ストーブ|ストーブ|난로
2||chaos, uproar|大騒ぎ|おおさわぎ|난리
2||heating|暖房|だんぼう|난방
2||awkward, embarrassing|困る|こまる|난처하다
1||day|日|ひ|날
2|🐾|wing|翼|つばさ|날개
1||fly|飛ぶ|とぶ|날다
2||fly, blow away|飛ばす|とばす|날리다
1|⛅|weather|天気|てんき|날씨
1||slender, svelte|すらりとしている|すらりとしている|날씬하다
2||fly, fly away|飛んで行く|とんでいく|날아가다
2||fly about|飛び回る|とびまわる|날아다니다
2||fly|飛んで来る|とんでくる|날아오다
1|⏰|date|日付|ひづけ|날짜
2||sharp, pointed|鋭い|するどい|날카롭다
2||old, worn|古い|ふるい|낡다
1|🫂|others, another person|人|ひと|남
2|🧑|male, man|男|おとこ|남
2||south|南|みなみ|남
1||leave|残す|のこす|남기다
1|🧑|man and woman|男女|だんじょ|남녀
1||remain, be left|残る|のこる|남다
1||Namdaemun Gate|南大門|ナムデムン|남대문
1|👪|younger brother|弟|おとうと|남동생
2||South America|南米|なんべい|남미
2||southern part|南部|なんぶ|남부
2||north and south|南北|なんぼく|남북
1||Namsan Mountain|南山|ナムサン|남산
1|🧑|male|男性|だんせい|남성
1|🧑|man, male|男|おとこ|남자
1||south, southern area|南|みなみ|남쪽
1|👪|husband|夫|おっと|남편
1|🧑‍🏫|male student|男子生徒|だんしせいと|남학생
1||recover, get well|治る|なおる|낫다
1||better|勝る|まさる|낫다
2||waste|浪費|ろうひ|낭비
1|⏰|day, daytime|昼|ひる|낮
1||low|低い|ひくい|낮다
1|🪥|nap, napping|昼寝|ひるね|낮잠
2||shorten, reduce|下げる|さげる|낮추다
2||unknown, unfamiliar|見知らぬ|みしらぬ|낯설다
2||give birth, deliver|産む|うむ|낳다
1||I|私|わたし|내
1|🏥|internal medicine|内科|ないか|내과
2||throughout|始終|しじゅう|내내
1|⏰|next year|来年|らいねん|내년
2||take out|出す|だす|내놓다
1||pay, submit|出す|だす|내다
2||watch outside|眺める|ながめる|내다보다
2|⏰|next month|来月|らいげつ|내달
1||go down, step down|下りる|おりる|내려가다
2||take down, put down|下ろす|おろす|내려놓다
2||look down, glance down|見下ろす|みおろす|내려다보다
2||sit down on|舞い降りる|まいおりる|내려앉다
1||step down|下りる|おりる|내려오다
1||fall, descend|降る|ふる|내리다
2||protrude, stick out|突き出す|つきだす|내밀다
2||dump, throw away|投げ捨てる|なげすてる|내버리다
2||send out|出す|だす|내보내다
2||inside, interior|内部|ないぶ|내부
2|😊|introverted|内向的|ないこうてき|내성적
2||put forward|打ち出す|うちだす|내세우다
2||inside and outside|内外|ないがい|내외
1||content, substance|内容|ないよう|내용
1||tomorrow|明日|あした|내일
2||give, offer|渡す|わたす|내주다
2||force out, drive out|追い立てる|おいたてる|내쫓다
2|⏰|three years from now|三年後|さんねんご|내후년
2|⏰|day after tomorrow|明後日|あさって|낼모레
1|🍳|sauce pan|鍋|なべ|냄비
1|👀|smell, scent|匂い|におい|냄새
2||freezing|冷凍|れいとう|냉동
1|🍜|naengmyeon (cold noodles)|冷麺|れいめん|냉면
2||air-conditioning|冷房|れいぼう|냉방
2|🥤|cold water|お冷|おひや|냉수
1|🧺|refrigerator, fridge|冷蔵庫|れいぞうこ|냉장고
2||cold, callous|冷たい|つめたい|냉정하다
2||generous, charitable|寛大|かんだい|너그럽다
2||beyond, over|向こう|むこう|너머
1||too|あまりに|あまりに|너무
2||too, excessively|あまりにも|あまりにも|너무나
1||you all|お前たち|おまえたち|너희
2||enough, sufficient|十分|じゅうぶん|넉넉하다
2||hang out|干す|ほす|널다
2||widely, extensively|広く|ひろく|널리
1||broad|広い|ひろい|넓다
2||be broadened, be widened|広がる|ひろがる|넓어지다
2||width|広さ|ひろさ|넓이
2||broaden, widen|広げる|ひろげる|넓히다
2||give over, entrust|渡す|わたす|넘겨주다
2||pass, miss|越す|こす|넘기다
1||exceed, go beyond|越える|こえる|넘다
2||go over, cross|越えていく|こえていく|넘어가다
2||bring down, trip|倒す|たおす|넘어뜨리다
2||go beyond|越す|こす|넘어서다
2||come over|越えてくる|こえてくる|넘어오다
1||fall down, trip over|転ぶ|ころぶ|넘어지다
2||overflow, brim|あふれる|あふれる|넘치다
1||put, insert|入れる|いれる|넣다
1||you|お前|おまえ|네
1||four|四つの|よっつの|네
1||yes, yes sir|はい|はい|네
2||four corners|四角|しかく|네모
2|🫂|netizen|ネチズン|ネチズン|네티즌
1||necktie|ネクタイ|ネクタイ|넥타이
1||four|四|よん|넷
1||fourth|四つ目|よっつめ|넷째
2|💰|labor, work|労働|ろうどう|노동
2|🧾|worker, working people|労働者|ろうどうしゃ|노동자
1|🎨|yellow|黄色|きいろ|노란색
2|🎨|yellow|黄色|きいろ|노랑
1|🎨|yellow|黄色い|きいろい|노랗다
1|🎡|song, music|歌|うた|노래
1|🎢|noraebang, singing room|カラオケ|カラオケ|노래방
2||glare, look sharply|にらむ|にらむ|노려보다
1||effort, endeavor|努力|どりょく|노력
2||route, line|路線|ろせん|노선
2|🚌|route map, line map|路線図|ろせんず|노선도
2|🧑|elderly or infirm people|老弱者|ろうじゃくしゃ|노약자
1|🧑|old person, the aged|お年寄り|おとしより|노인
1|✏️|notebook|ノート|ノート|노트
2|🧺|laptop, notebook computer|ノートパソコン|ノートパソコン|노트북
2||melt, thaw|溶ける|とける|녹다
1|🎨|green|緑色|みどりいろ|녹색
2||recording|録音|ろくおん|녹음
2|🎙️|recorder|録音機|ろくおんき|녹음기
2||melt, thaw|溶かす|とかす|녹이다
1|🥤|green tea|緑茶|りょくちゃ|녹차
2||video recording|録画|ろくが|녹화
2||logic, reasoning|論理|ろんり|논리
2|🔬|logical|論理的|ろんりてき|논리적
2|💬|discussion|論議|ろんぎ|논의
2|💬|debate, argument|論争|ろんそう|논쟁
1||play, have fun|遊ぶ|あそぶ|놀다
1||be surprised|驚く|おどろく|놀라다
2||amazing|見事|みごと|놀랍다
2||make fun of, tease|からかう|からかう|놀리다
2||let someone play|遊ばせる|あそばせる|놀리다
1||play, entertainment|遊び|あそび|놀이
2|🎢|amusement park|遊園地|ゆうえんち|놀이공원
2|🎢|playground|遊び場|あそびば|놀이터
1|🎡|basketball|バスケットボール|バスケットボール|농구
1|💬|joke|冗談|じょうだん|농담
2|🧾|farmer|農民|のうみん|농민
2|💼|farmer|農夫|のうふ|농부
2||farming|農事|のうじ|농사
2||farm work|農作業|のうさぎょう|농사일
2||produce|農産物|のうさんぶつ|농산물
2||agriculture, farming|農業|のうぎょう|농업
2||farming village|農村|のうそん|농촌
1||high, lofty|高い|たかい|높다
2||get higher|高まる|たかまる|높아지다
1||height|高さ|たかさ|높이
1||high, aloft|高く|たかく|높이
2||make higher|高める|たかめる|높이다
2|🗣️|honorific|敬語|けいご|높임말
1||put, place|置く|おく|놓다
2||put|置く|おく|놓아두다
2||be placed|置かれる|おかれる|놓이다
2||miss, drop|逃す|のがす|놓치다
2||put|置く|おく|놔두다
2|🫀|brain|脳|のう|뇌
1|👪|elder sister|姉|あね|누나
2|👪|elder sister|お姉さん|おねえさん|누님
1||press, push|押す|おす|누르다
1|🫀|eye|目|め|눈
1|⛅|snow|雪|ゆき|눈
2|🫀|eye rim|目元|めもと|눈가
2||close one's eyes|目を閉じる|めをとじる|눈감다
2||glance|視線|しせん|눈길
2|🫀|pupil|瞳|ひとみ|눈동자
2||wake|目覚める|めざめる|눈뜨다
1|😢|tear|涙|なみだ|눈물
2|🤒|eye disease|眼病|がんびょう|눈병
2||dazzling, glaring|眩しい|まぶしい|눈부시다
2||look in one's eyes|目つき|めつき|눈빛
2||snowman|雪だるま|ゆきだるま|눈사람
2||snowball fight|雪合戦|ゆきがっせん|눈싸움
2|🫀|eyebrow|眉毛|まゆげ|눈썹
2||before one's eyes|目の前|めのまえ|눈앞
2||tact, sense|勘|かん|눈치
1||lie down, lay oneself down|横になる|よこになる|눕다
2||lay|横たえる|よこたえる|눕히다
1|📺|news|ニュース|ニュース|뉴스
2||comfortable, relaxed|ゆったりとする|ゆったりとする|느긋하다
1||feel|感じる|かんじる|느끼다
2|😋|oily, greasy|脂っこい|あぶらっこい|느끼하다
1|💗|feeling, sense|感じ|かんじ|느낌
1||slow, sluggish|遅い|おそい|느리다
1||always|いつも|いつも|늘
1||increase|増える|ふえる|늘다
2||extend, enlarge|増やす|ふやす|늘리다
2||increase, swell|増える|ふえる|늘어나다
2||arrange, display|並べる|ならべる|늘어놓다
2||line up|並ぶ|ならぶ|늘어서다
2||lengthen|伸ばす|のばす|늘이다
1||become old, age|老いる|おいる|늙다
1|💪|ability, capability|能力|のうりょく|능력
2|⏰|late fall|晩秋|ばんしゅう|늦가을
2|⏰|late winter|晩冬|ばんとう|늦겨울
1||be late|遅れる|おくれる|늦다
1||late, later|遅い|おそい|늦다
2|⏰|late spring|晩春|ばんしゅん|늦봄
2||be late|遅れる|おくれる|늦어지다
2|⏰|late summer|晩夏|ばんか|늦여름
2|🛌|oversleeping|寝坊|ねぼう|늦잠
2||delay, postpone|遅らせる|おくらせる|늦추다
1||all, everything|すべて|すべて|다
2||move closer|近付く|ちかづく|다가가다
2||approach, become close|近付く|ちかづく|다가서다
2||approach, come near|近付く|ちかづく|다가오다
2||come by, drop by|立ち寄る|たちよる|다녀가다
1||go and come back|行って来る|いってくる|다녀오다
1||attend, commute|通う|かよう|다니다
2||trim, polish|整える|ととのえる|다듬다
2||handle, deal with|扱う|あつかう|다루다
1||different, other|異なる|ことなる|다르다
1||different, other|他の|ほかの|다른
2||not different|同然|どうぜん|다름없다
1|🫀|leg|足|あし|다리
1|🚉|bridge|橋|はし|다리
2||iron, press|アイロンを掛ける|アイロンをかける|다리다
2|🧺|iron, flatiron|アイロン|アイロン|다리미
2|🧹|ironing, pressing|アイロンかけ|アイロンかけ|다림질
2||merely|ただ|ただ|다만
2||shut (mouth)|口を閉じる|くちをとじる|다물다
2||coffee shop, coffeehouse|喫茶店|きっさてん|다방
1||five|五|ご|다섯
1||fifth|五つ目|いつつめ|다섯째
2||more or less|多少|たしょう|다소
2||somewhat|多少|たしょう|다소
2||majority|多数|たすう|다수
1||again|また|また|다시
2||downloading|ダウンロード|ダウンロード|다운로드
1||next, following|次|つぎ|다음
1|⏰|next day|次の日|つぎのひ|다음날
1||diet|ダイエット|ダイエット|다이어트
2|😊|affection, warmth|優しさ|やさしさ|다정
2||mince, chop|微塵切りにする|みじんぎりにする|다지다
2||pledge, resolve|決意|けつい|다짐
1||be injured|傷付く|きずつく|다치다
2||argue, fight|喧嘩する|けんかする|다투다
1||do one's utmost|尽くす|つくす|다하다
2||fortunate|幸い|さいわい|다행
2||lucky|幸い|さいわい|다행스럽다
2||luckily, with luck|幸いに|さいわいに|다행히
1||wipe, scrub|拭く|ふく|닦다
2||just, merely|ただ|ただ|단
2||phase, step|段階|だんかい|단계
2||regular (shop)|行きつけ|いきつけ|단골
2||short period|短期|たんき|단기
2||hard|固い|かたい|단단하다
2||independent|単独|たんどく|단독
2|😋|sweetness, sweet taste|甘み|あまみ|단맛
2|💅|bobbed-hair, short hair|短髪|たんぱつ|단발머리
2|⚖️|crackdown|取り締まり|とりしまり|단속
1||simplicity|単純|たんじゅん|단순
2||simply|単純に|たんじゅんに|단순히
1|🗣️|word|単語|たんご|단어
2||unit|単位|たんい|단위
2||weakness, shortcoming|短所|たんしょ|단점
2||conclude, decide|断定する|だんていする|단정하다
2||neat, tidy|端正|たんせい|단정하다
2||housing complex|団地|だんち|단지
2||just|ただ|ただ|단지
2||group, society|団体|だんたい|단체
1|🧵|button|ボタン|ボタン|단추
1|🎡|autumn foliage|紅葉|もみじ|단풍
1||shut|閉める|しめる|닫다
2||be shut, shut|閉まる|しまる|닫히다
1||moon|月|つき|달
1|🥚|egg|卵|たまご|달걀
2||attach, hang|付ける|つける|달다
1|😋|sweet|甘い|あまい|달다
2||become different|変わる|かわる|달라지다
2||calm, pacify|慰める|なぐさめる|달래다
2|💳|dollar|ドル|ドル|달러
2||run, dash|走って行く|はしっていく|달려가다
2||pounce on|飛びかかる|とびかかる|달려들다
2||run, dash|走って来る|はしってくる|달려오다
1|🧺|calendar|カレンダー|カレンダー|달력
2||unlike|違って|ちがって|달리
2||be hung, be hooked|付く|つく|달리다
1||run|走る|はしる|달리다
2|🌙|moonlight|月光|げっこう|달빛
2||achievement, attainment|達成|たっせい|달성
2||escape, run away|逃げる|にげる|달아나다
2|😋|sweet|甘い|あまい|달콤하다
2||reach|達する|たっする|달하다
1|🐾|hen|鶏|にわとり|닭
1|🥕|chicken|鶏肉|とりにく|닭고기
1||resemble|似る|にる|닮다
2||wear out|すり減る|すりへる|닳다
2|🏠|wall|塀|へい|담
2||soak|浸ける|つける|담그다
2||be dished up|盛られる|もられる|담기다
2||dish up|盛る|もる|담다
2||in charge|担当|たんとう|담당
2|🧑|person in charge|担当者|たんとうしゃ|담당자
1|🚬|tobacco, cigarette|たばこ|たばこ|담배
2|😋|light, plain|淡白|たんぱく|담백하다
2|🧺|blanket|毛布|もうふ|담요
2||homeroom teacher|担任|たんにん|담임
1|💬|answer, response|答え|こたえ|답
1||stifling, suffocating|息苦しい|いきぐるしい|답답하다
2|💬|answer, reply|回答|かいとう|답변
1|✉️|reply, answer|返事|へんじ|답장
2|⏰|five days|五日|いつか|닷새
2|🥬|carrot|にんじん|にんじん|당근
2||pull|引く|ひく|당기다
2||confident|堂々たる|どうどうたる|당당하다
2|⏰|for the time being|当分|とうぶん|당분간
2||for the present|当分|とうぶん|당분간
2|⏰|then, at that time|当時|とうじ|당시
2||you|あなた|あなた|당신
2||natural, justifiable|当然|とうぜん|당연하다
2||naturally, fairly|当然|とうぜん|당연히
2|⏰|that day|当日|とうじつ|당일
2|⏰|right now|当面|とうめん|당장
2||winning (a prize)|当選|とうせん|당첨
2||suffer, undergo|被る|こうむる|당하다
2|🙂|confusion, panic|当惑|とうわく|당황
2||reach, touch|届く|とどく|닿다
2||price, payment|代価|だいか|대가
2||outline, summary|大綱|たいこう|대강
2||roughly|だいたい|だいたい|대강
2||most, majority|ほとんど|ほとんど|대개
2||generally, usually|大概|たいがい|대개
1||Daegu|大邱|テグ|대구
2||large-scale|大規模|だいきぼ|대규모
2||atmosphere|大気|たいき|대기
2||waiting|待機|たいき|대기
2|🧾|large enterprise|大手企業|おおてきぎょう|대기업
2|⏰|bright day, broad daylight|白昼|はくちゅう|대낮
2||touch, put against|当てる|あてる|대다
2||majority|大多数|だいたすう|대다수
2||great, amazing|すごい|すごい|대단하다
2||very much, greatly|非常に|ひじょうに|대단히
1|💬|answer, reply|答え|こたえ|대답
2||big city, metropolis|大都市|だいとし|대도시
2||roughly, about|だいたい|だいたい|대략
2||roughly, approximately|大略|たいりゃく|대략
2||large amount, large volume|大量|たいりょう|대량
2|🚉|main road|大通り|おおどおり|대로
2|👔|substitute|代理|だいり|대리
2||opposition, confrontation|対立|たいりつ|대립
2|🏠|gate|正門|せいもん|대문
2|🥱|feces, excrements|大便|だいべん|대변
1||most, bulk|大部分|だいぶぶん|대부분
1||mostly, largely|大半|たいはん|대부분
2||comparison, contrast|対比|たいひ|대비
2||preparation|備え|そなえ|대비
2|🏛️|ambassador|大使|たいし|대사
2||line|台詞|セリフ|대사
1|🏛️|embassy|大使館|たいしかん|대사관
2||target, subject|対象|たいしょう|대상
2|🧑|candidate, recipient|対象者|たいしょうしゃ|대상자
2||substitute|代わり|かわり|대신
2||about five or six|五六|ごろく|대여섯
2||five or six|五六|ごろく|대여섯
2||response|対応|たいおう|대응
1||Daejeon|大田|テジョン|대전
2|🤝|reception, treatment|もてなし|もてなし|대접
2||comparison|対照|たいしょう|대조
2||the public, masses|大衆|たいしゅう|대중
2|🎤|pop song|歌謡曲|かようきょく|대중가요
2|🚗|public transportation|公共交通|こうきょうこうつう|대중교통
2|🎤|popular culture|大衆文化|たいしゅうぶんか|대중문화
2||measure, action|対策|たいさく|대책
2||management, dealing with|対処|たいしょ|대처
2|🧹|big cleanup|大掃除|おおそうじ|대청소
2||substitution, replacement|代替|だいたい|대체
2||roughly|だいたい|だいたい|대체로
2||roughly, cursorily|大まかに|おおまかに|대충
2|🏛️|president|大統領|だいとうりょう|대통령
2||representative|代表|だいひょう|대표
2||representative|代表的|だいひょうてき|대표적
2||representative, typical|代表的|だいひょうてき|대표적
2||face, confront|対する|たいする|대하다
1|🏫|university, college|大学|だいがく|대학
1|🏫|university, college|大学|だいがく|대학교
1|🧑‍🏫|college student|大学生|だいがくせい|대학생
1|🏫|graduate school|大学院|だいがくいん|대학원
2||Republic of Korea|大韓民国|だいかんみんこく|대한민국
2||large size|大型|おおがた|대형
1|💬|dialogue, conversation|対話|たいわ|대화
1||meeting, convention|大会|たいかい|대회
1||one's family|お宅|おたく|댁
1||you|お宅|おたく|댁
2||dam|ダム|ダム|댐
1||more|もっと|もっと|더
2||moreover|さらに|さらに|더구나
2||become dirty|汚れる|よごれる|더러워지다
1||dirty|汚い|きたない|더럽다
2||make something dirty|汚す|よごす|더럽히다
2||do together|伴う|ともなう|더불다
1||more, further|もっと|もっと|더욱
2||all the more, even more|もっともっと|もっともっと|더욱더
2||besides|なお|なお|더욱이
2|⛅|heat|暑さ|あつさ|더위
2||add, increase|足す|たす|더하다
2||virtue|徳|とく|덕
1|🤝|thanks to|おかげ|おかげ|덕분
2||thanks to|おかげ|おかげ|덕택
1||throw|投げる|なげる|던지다
2||less|少なく|すくなく|덜
2||reduce, lessen|減らす|へらす|덜다
1||hot|暑い|あつい|덥다
2||add|付け加える|つけくわえる|덧붙이다
2||lump, mass|固まり|かたまり|덩어리
2||cover|覆う|おおう|덮다
2||be covered|覆われる|おおわれる|덮이다
2||burn oneself|火傷する|やけどする|데다
1||take someone away|連れて行く|つれていく|데려가다
1||bring someone with one|連れて来る|つれてくる|데려오다
2||bring with|連れる|つれる|데리다
2||heat up|暖める|あたためる|데우다
1|🤝|date|デート|デート|데이트
2||blanch, parboil|湯掻く|ゆがく|데치다
2||tool, implement|道具|どうぐ|도구
2||theft|盗難|とうなん|도난
2||on earth|一体|いったい|도대체
2||thief|泥棒|どろぼう|도둑
1||road|道路|どうろ|도로
2||instead, on the contrary|かえって|かえって|도리어
2|🍳|cutting board|まな板|まないた|도마
2||escape|逃亡|とうぼう|도망
2||run away|逃げる|にげる|도망가다
2||run away|逃げる|にげる|도망치다
2||book|図書|としょ|도서
1|🏫|library|図書館|としょかん|도서관
1||city|都市|とし|도시
2|🍱|lunch box|弁当|べんとう|도시락
2||downtown|都心|としん|도심
1||help, assist|助ける|たすける|도와주다
1|🤝|help|助け|たすけ|도움
2||introduction|導入|どうにゅう|도입
2||pottery|陶磁器|とうじき|도자기
2||seal, stamp|はんこ|はんこ|도장
2||challenge|挑戦|ちょうせん|도전
2|⏰|in the middle|途中|とちゅう|도중
1|🚌|arrival|到着|とうちゃく|도착
2||poison|毒|どく|독
2|🤒|flu, influenza|インフルエンザ|インフルエンザ|독감
2||independence|独立|どくりつ|독립
1|🎡|reading|読書|どくしょ|독서
1||Germany|ドイツ|ドイツ|독일
2|🗣️|German|ドイツ語|ドイツご|독일어
2|🧑|reader|読者|どくしゃ|독자
2||unique|独特|どくとく|독특하다
2||strong, harsh|きつい|きつい|독하다
1|💳|money|金|かね|돈
1|🍲|pork cutlet|とんカツ|とんカツ|돈가스
2|🎂|first birthday|一歳の誕生日|いっさいのたんじょうび|돌
1|🪨|stone|石|いし|돌
1||go round, rotate|回る|まわる|돌다
2||regain, recover|返してもらう|かえしてもらう|돌려받다
2||return|帰す|かえす|돌려보내다
1||give back, return|返す|かえす|돌려주다
1||turn, spin|回す|まわす|돌리다
2|🪨|stone, pebble|小石|こいし|돌멩이
2||take care of|面倒を見る|めんどうをみる|돌보다
1||go back, return|帰る|かえる|돌아가다
2||wander, stroll|巡る|めぐる|돌아다니다
2||look back|振り返る|ふりかえる|돌아보다
2||turn|向き直る|むきなおる|돌아서다
1||come back, return|帰る|かえる|돌아오다
1||help, assist|手伝う|てつだう|돕다
2||east|東|ひがし|동
2||circle|丸|まる|동그라미
2||circular, ball-shaped|真ん丸い|まんまるい|동그랗다
2||same period|同期|どうき|동기
2||motive|動機|どうき|동기
1||neighborhood|近所|きんじょ|동네
1||Dongdaemun Gate|東大門|トンデムン|동대문
2|🫂|coworker, colleague|同僚|どうりょう|동료
1|🐾|animal|動物|どうぶつ|동물
1|🎢|zoo|動物園|どうぶつえん|동물원
2||eastern part|東部|とうぶ|동부
1|👪|younger sibling|年下の兄弟|とししたのきょうだい|동생
2||all directions|東西南北|とうざいなんぼく|동서남북
1|⏰|same time|同時|どうじ|동시
1|⏰|while|間|あいだ|동안
2||Orient|東洋|とうよう|동양
2|🧑|Asian|アジア人|アジアじん|동양인
2||video|動画|どうが|동영상
2||children's song|童謡|どうよう|동요
2||agreement, consent|同意|どうい|동의
2||same, identical|同一|どういつ|동일
2||motion, movement|動作|どうさ|동작
1|💳|coin|硬貨|こうか|동전
1||east|東|ひがし|동쪽
2||alumnus, classmate|同窓|どうそう|동창
2|🎊|school reunion|同窓会|どうそうかい|동창회
2||compatriot|同胞|どうほう|동포
2|🎊|club|同好会|どうこうかい|동호회
2||fairy tale|童話|どうわ|동화
2||storybook, fairy tale book|童話|どうわ|동화책
1|🐾|pig|豚|ぶた|돼지
1|🥕|pork|豚肉|ぶたにく|돼지고기
2||very, really|非常に|ひじょうに|되게
1||become|なる|なる|되다
2||if possible|なるべく|なるべく|되도록
2||turn something back|巻き戻す|まきもどす|되돌리다
2||go back, return|帰る|かえる|되돌아가다
2||come back, return|帰って来る|かえってくる|되돌아오다
2||bring to life|蘇らせる|よみがえらせる|되살리다
2||revive, come to life again|蘇る|よみがえる|되살아나다
2||return, recover|取り戻す|とりもどす|되찾다
2||repetition|繰り返し|くりかえし|되풀이
1|🥕|doenjang, soybean paste|テンジャン|テンジャン|된장
1|🍲|doenjang stew|テンジャンチゲ|テンジャンチゲ|된장찌개
1||two|二|に|두
1||thick|厚い|あつい|두껍다
2||thickness|厚さ|あつさ|두께
2|🫀|brain|脳|のう|두뇌
1||put, place|置く|おく|두다
2||stick out, protrude|出っ張る|でっぱる|두드러지다
2||knock, tap|叩く|たたく|두드리다
2|💗|fear|恐れ|おそれ|두려움
2||fear, dread|恐れる|おそれる|두려워하다
2||fearful, scared|恐ろしい|おそろしい|두렵다
2||put something around, wear|巻く|まく|두르다
2||look around|きょろきょろする|きょろきょろする|두리번거리다
1|🥕|tofu|豆腐|とうふ|두부
1||a couple of|二三|にさん|두세
2||a couple of|二つぐらいの|ふたつぐらいの|두어
1|🤒|headache|頭痛|ずつう|두통
2|💊|headache medicine|頭痛薬|ずつうやく|두통약
1||two|二つ|ふたつ|둘
2||look around, browse|見回す|みまわす|둘러보다
2||surround|囲む|かこむ|둘러싸다
2||be surrounded|囲まれる|かこまれる|둘러싸이다
1||second|二つ目|ふたつめ|둘째
2||round|丸い|まるい|둥글다
2||nest|巣|す|둥지
1||back|後ろ|うしろ|뒤
2||belated|遅い|おそい|뒤늦다
2||follow behind|後に続く|あとにつづく|뒤따르다
2||fall behind, lag behind|遅れる|おくれる|뒤떨어지다
2||fall behind, lag behind|遅れる|おくれる|뒤지다
2||go through, search through|探る|さぐる|뒤지다
2||turn inside out|裏返す|うらがえす|뒤집다
1||back|後ろ|うしろ|뒤쪽
2||back side|裏側|うらがわ|뒤편
2||back street, back alley|裏通り|うらどおり|뒷골목
2||figure from behind|後ろ姿|うしろすがた|뒷모습
2|🏠|back door|裏口|うらぐち|뒷문
2||hill behind|裏山|うらやま|뒷산
2||go in and out|出入りする|でいりする|드나들다
1||at last, finally|とうとう|とうとう|드디어
1|📺|drama|ドラマ|ドラマ|드라마
2|🚌|drive|ドライブ|ドライブ|드라이브
2|💅|hair drier|ドライヤー|ドライヤー|드라이어
2|🧹|dry-cleaning|ドライクリーニング|ドライクリーニング|드라이클리닝
2||be exposed, come into view|現れる|あらわれる|드러나다
2||expose|現す|あらわす|드러내다
2|👗|dress|ドレス|ドレス|드레스
1||give, offer|差し上げる|さしあげる|드리다
2||infrequent, uncommon|稀|まれ|드물다
2||reassuring|心強い|こころづよい|든든하다
2||listening|聞き取り|ききとり|듣기
1||hear|聞く|きく|듣다
1||come in, get in|入る|はいる|들다
1||hold, take|持つ|もつ|들다
2||be heard|聞こえる|きこえる|들려오다
2||tell, let hear|聞かせる|きかせる|들려주다
1||drop by|寄る|よる|들르다
1||be heard, be audible|聞こえる|きこえる|들리다
1||enter, go into|入る|はいる|들어가다
2||step in|入る|はいる|들어서다
1||come in, get in|入る|はいる|들어오다
2||receive, accept|聞き入れる|ききいれる|들어주다
2||look in|覗く|のぞく|들여다보다
2||let someone in|入れる|いれる|들이다
2||be found|ばれる|ばれる|들키다
1|🫀|back|背|せ|등
2|✉️|registered mail|書留|かきとめ|등기
2||registration|登録|とうろく|등록
2||tuition|授業料|じゅぎょうりょう|등록금
2||registration certificate|登録証|とうろくしょう|등록증
1|🎡|hike, mountain climbing|登山|とざん|등산
2|👗|hiking clothes|登山服|とざんふく|등산복
2||appearance, entrance|登場|とうじょう|등장
2|💼|designer|デザイナー|デザイナー|디자이너
1||design|デザイン|デザイン|디자인
2||digital|デジタル|デジタル|디지털
2|👪|daughter|お嬢さん|おじょうさん|따님
2||pick|摘む|つむ|따다
1||warm|暖かい|あたたかい|따뜻하다
2||follow, go after|ついていく|ついていく|따라가다
2||follow, shadow|付き纏う|つきまとう|따라다니다
2||therefore, so|よって|よって|따라서
2||follow|ついてくる|ついてくる|따라오다
1||separately|別に|べつに|따로
2||individually, separately|別別に|べつべつに|따로따로
2||follow|追う|おう|따르다
2||ting-a-ling|りんりん|りんりん|따르릉
2||question closely|問い詰める|といつめる|따지다
2||exactly, just|ちょうど|ちょうど|딱
2||hard|固い|かたい|딱딱하다
2||different, other|別の|べつの|딴
1|👪|daughter|娘|むすめ|딸
1|🍑|strawberry|いちご|いちご|딸기
1|🥱|sweat|汗|あせ|땀
1|⛰️|ground, land|土地|とち|땅
2||bare ground|地べた|じべた|땅바닥
2||underground|地中|ちちゅう|땅속
2|🥜|peanut|ピーナッツ|ピーナッツ|땅콩
1|⏰|time|時|とき|때
2||dirt|垢|あか|때
2||occasionally|時々|ときどき|때때로
2||sometimes|時に|ときに|때로
2||hit, beat|殴る|なぐる|때리다
2||leave, depart|去る|さる|떠나가다
1||leave, depart|去る|さる|떠나다
2||leave|去る|さる|떠나오다
1||clamor, make a noise|騒ぐ|さわぐ|떠들다
2||rise, come up|浮かぶ|うかぶ|떠오르다
2||recall, recollect|浮かべる|うかべる|떠올리다
1|🍲|rice cake|餅|もち|떡
1|🍲|rice cake soup|トックク|トックク|떡국
1|🌶️|tteokbokki|トッポッキ|トッポッキ|떡볶이
2||shake, tremble|震える|ふるえる|떨다
2||tremble|震える|ふるえる|떨리다
2||drop|落とす|おとす|떨어뜨리다
1||fall, drop|落ちる|おちる|떨어지다
2||group, aggregation|群れ|むれ|떼
2||take off, detach|剥がす|はがす|떼다
1||once more|また|また|또
1||or|それとも|それとも|또는
2||over again|再び|ふたたび|또다시
2||also, as well|また|また|또한
1||exactly the same|同じ|おなじ|똑같다
1||equally, evenly|同じに|おなじに|똑같이
1||smart, clever|賢い|かしこい|똑똑하다
2||definitely, explicitly|はっきり|はっきり|똑똑히
1||straight, upright|真っ直ぐに|まっすぐに|똑바로
2||feces, excrement|大便|だいべん|똥
2||lid|蓋|ふた|뚜껑
2||clear|くっきりする|くっきりする|뚜렷하다
2||dig, pierce|開ける|あける|뚫다
2||have a hole, be pierced|開く|あく|뚫리다
1||fat, chubby|太っている|ふとっている|뚱뚱하다
2||run, jump|走る|はしる|뛰다
1||run, go running|走って行く|はしっていく|뛰어가다
2||remarkable, outstanding|優秀|ゆうしゅう|뛰어나다
2||run out|飛び出す|とびだす|뛰어나오다
2||jump down, leap down|飛び降りる|とびおりる|뛰어내리다
2||jump over, vault over|飛び越す|とびこす|뛰어넘다
2||run and play|跳ね回る|はねまわる|뛰어놀다
2||jump about, run about|走り回る|はしりまわる|뛰어다니다
2||jump into|飛び込む|とびこむ|뛰어들다
1||hot|熱い|あつい|뜨겁다
2||float, buoy|浮かぶ|うかぶ|뜨다
1||open|開ける|あける|뜨다
2||tear off, rip|ちぎる|ちぎる|뜯다
2||yard|庭|にわ|뜰
1|🧠|meaning|意味|いみ|뜻
2||one's own way|思いのままに|おもいのままに|뜻대로
2||unexpected|案外|あんがい|뜻밖
2||unexpectedly|意外に|いがいに|뜻밖에
2||catch the eye|目に付く|めにつく|띄다
2||belt|帯|おび|띠
2||take on, bear|帯びる|おびる|띠다
1|🧺|radio|ラジオ|ラジオ|라디오
1|🍜|ramen, instant noodles|インスタントラーメン|インスタントラーメン|라면
2||amount|量|りょう|량
1||Russia|ロシア|ロシア|러시아
2|🍑|lemon|レモン|レモン|레몬
1|🍽️|restaurant|レストラン|レストラン|레스토랑
2||lens|レンズ|レンズ|렌즈
2|🚗|rental car|レンタカー|レンタカー|렌터카
2|📱|log in|ログイン|ログイン|로그인
2||robot|ロボット|ロボット|로봇
2||rhythm|リズム|リズム|리듬
2|🧺|remote control|リモコン|リモコン|리모컨
2||ribbon|リボン|リボン|리본
2||recklessly, carelessly|むやみに|むやみに|마구
2||infinitely|ひたすら|ひたすら|마냥
2|🥕|garlic|にんにく|にんにく|마늘
1|🏠|garden, yard|庭|にわ|마당
2||joint, knot|節|ふし|마디
2||proper, suitable|ふさわしい|ふさわしい|마땅하다
2||naturally|当然|とうぜん|마땅히
2|🎡|marathon|マラソン|マラソン|마라톤
2||preparation|用意|ようい|마련
2|🏠|wooden floor|板の間|いたのま|마루
1||dry up|乾く|かわく|마르다
2||end, finish|仕上げ|しあげ|마무리
2||massage|マッサージ|マッサージ|마사지
1||drink|飲む|のむ|마시다
2||illicit drug|麻薬|まやく|마약
2||mouse|マウス|マウス|마우스
1||village|村|むら|마을
1|🧠|mind, heart|心|こころ|마음
2||mindset|心掛け|こころがけ|마음가짐
2||to the full|思う存分|おもうぞんぶん|마음껏
2||at will|思う通りに|おもうとおりに|마음대로
2||make up one's mind|心を決める|こころをきめる|마음먹다
2||innermost thoughts, mind|心底|しんそこ|마음속
2||nature, disposition|気立て|きだて|마음씨
2||microphone|マイク|マイク|마이크
2||face-to-face|向き合って|むきあって|마주
2||run into, encounter|出くわす|でくわす|마주치다
1|🤝|pick up|出迎え|でむかえ|마중
1||last|最後|さいご|마지막
2||the same|同じ|おなじ|마찬가지
2||friction|摩擦|まさつ|마찰
2||as if|まるで|まるで|마치
1||complete, finish|終える|おえる|마치다
2||just in time|ちょうど|ちょうど|마침
2||finally, after all|とうとう|とうとう|마침내
1|🏬|mart|マート|マート|마트
1||forty|四十|しじゅう|마흔
2||just|たった今|たったいま|막
2||violently, wildly|むちゃくちゃに|むちゃくちゃに|막
1|🍶|makgeolli (rice wine)|マッコリ|マッコリ|막걸리
2|👪|the youngest, last-born|末っ子|すえっこ|막내
2||block, close|塞ぐ|ふさぐ|막다
2||stick, rod|棒|ぼう|막대기
2||in reality|いざ|いざ|막상
2||hazy|漠然たる|ばくぜんたる|막연하다
2|🚗|last bus, last train|終電|しゅうでん|막차
1||be blocked, be closed|ふさがる|ふさがる|막히다
1||ten thousand|万|まん|만
1||meet|会う|あう|만나다
2|🤝|meeting|出会い|であい|만남
1|🍲|mandu|餃子|ギョーザ|만두
1||make, create|作る|つくる|만들다
1||supposing, if|万一|まんいち|만약
1||supposing, in case|もし|もし|만약
2||full house|満員|まんいん|만원
1||supposing|万一|まんいち|만일
1||supposing, in case|万一|まんいち|만일
2||perfect score, full marks|満点|まんてん|만점
2|💗|satisfaction|満足|まんぞく|만족
2||satisfied|満足|まんぞく|만족스럽다
1||touch|触る|さわる|만지다
1||comics|漫画|まんが|만화
1||plentiful, many|多い|おおい|많다
2||increase, grow|多くなる|おおくなる|많아지다
1||much, in large numbers|多く|おおく|많이
1|💬|speech, words|言葉|ことば|말
1|🐾|horse|馬|うま|말
2|⏰|end|末期|まっき|말기
2||cleanly|綺麗に|きれいに|말끔히
2||roll, roll up|巻く|まく|말다
1||stop, quit|やめる|やめる|말다
2||argument|口喧嘩|くちげんか|말다툼
1||Malaysia|マレーシア|マレーシア|말레이시아
2||stop, keep|止める|とめる|말리다
2||dry, make dry|乾かす|かわかす|말리다
1|💬|words|お話|おはなし|말씀
2||silently, in silence|黙って|だまって|말없이
2||manner of speaking|話し振り|はなしぶり|말투
2|💬|speaking|スピーキング|スピーキング|말하기
1||clean, clear|清い|きよい|맑다
2||mind, nature|心|こころ|맘
2||to the full|思う存分|おもうぞんぶん|맘껏
2||as one wants|思う通りに|おもうとおりに|맘대로
1|😋|taste|味|あじ|맛
1|😋|ill-tasting, unsavory|まずい|まずい|맛없다
1|😋|tasty, delicious|おいしい|おいしい|맛있다
2||be broken, be destroyed|壊れる|こわれる|망가지다
2||hesitate|ためらう|ためらう|망설이다
2||ruin, spoil|滅ぼす|ほろぼす|망치다
2||be ruined, be destroyed|滅びる|ほろびる|망하다
1||be correct|合う|あう|맞다
2||be beaten, be hit|叩かれる|たたかれる|맞다
2|💰|couple working together|共働き|ともばたらき|맞벌이
2||face, confront|立ち向かう|たちむかう|맞서다
2||other side|向かい側|むかいがわ|맞은편
2||receive, accept|迎える|むかえる|맞이하다
1||piece together, assemble|合わせる|あわせる|맞추다
2||spelling|正書法|せいしょほう|맞춤법
2||guess right, hit|当てる|あてる|맞히다
2||assign, entrust|任せる|まかせる|맡기다
2||undertake, take care of|受け持つ|うけもつ|맡다
2||smell, sniff|嗅ぐ|かぐ|맡다
2||whip, rod|鞭|むち|매
1|⏰|annual|毎年|まいとし|매년
1||year by year, annually|毎年|まいとし|매년
1||tie, bind|結ぶ|むすぶ|매다
1|⏰|monthly|毎月|まいつき|매달
1||every month|毎月|まいつき|매달
2||hang, dangle|吊る|つる|매달다
2||hang on, cling|ぶら下がる|ぶらさがる|매달리다
2|💇|attraction|魅力|みりょく|매력
2||every time|毎度|まいど|매번
1||very, very much|とても|とても|매우
2|😋|spicy taste|辛い味|からいあじ|매운맛
2|🍲|spicy fish stew|メウンタン|メウンタン|매운탕
1|⏰|everyday|毎日|まいにち|매일
1||every day|毎日|まいにち|매일
2|🏬|store|売場|うりば|매장
2|🏬|snack bar, shop|売店|ばいてん|매점
1|⏰|weekly|毎週|まいしゅう|매주
1||every week|毎週|まいしゅう|매주
2||sold out|売り切れ|うりきれ|매진
2|📺|medium|媒体|ばいたい|매체
1|🎢|ticket office|切符売り場|きっぷうりば|매표소
1|🥤|beer|ビール|ビール|맥주
2||most, the very|一番の|いちばんの|맨
2|🫀|barefoot|裸足|はだし|맨발
1|😋|spicy, hot|辛い|からい|맵다
2||form, bear (fruit)|結ぶ|むすぶ|맺다
1|🫀|head|頭|あたま|머리
1|🫀|hair|髪の毛|かみのけ|머리카락
2|🫀|hair|髪|かみ|머리칼
2||in one's head|頭の中|あたまのなか|머릿속
2||stay temporarily|泊まる|とまる|머무르다
2||stay temporarily|泊まる|とまる|머물다
2||hesitate|ためらう|ためらう|머뭇거리다
2||make a living|食べていく|たべていく|먹고살다
1||eat, have|食べる|たべる|먹다
2||feed|餌|えさ|먹이
2||make someone eat, feed|食べさせる|たべさせる|먹이다
2||be eaten, be swallowed|食われる|くわれる|먹히다
1||first, ahead|先に|さきに|먼저
1||earlier, first|先に|さきに|먼저
2||dust|ほこり|ほこり|먼지
1||distant, far-off|遠い|とおい|멀다
1||far|遠く|とおく|멀리
2|🥱|motion sickness|酔い|よい|멀미
2||recede, become distant|遠ざかる|とおざかる|멀어지다
2||intact, unharmed|無傷|むきず|멀쩡하다
1||stop|止まる|とまる|멈추다
1||style, charm|おしゃれ|おしゃれ|멋
2||as one likes|勝手に|かってに|멋대로
1||nice, stylish|素敵|すてき|멋있다
2||fine, nice|素敵|すてき|멋지다
2|🤒|bruise, black and blue|あざ|あざ|멍
2||bow-wow|わんわん|わんわん|멍멍
2||stop, cease|止む|やむ|멎다
1||menu|メニュー|メニュー|메뉴
2||menu|メニュー|メニュー|메뉴판
1||carry on shoulder|担ぐ|かつぐ|메다
2||medal|メダル|メダル|메달
1|✉️|memo|メモ|メモ|메모
2||memo pad|メモ用紙|メモようし|메모지
1|✉️|message|メッセージ|メッセージ|메시지
2||fill, fill up|埋める|うめる|메우다
1|✉️|e-mail, electronic mail|メール|メール|메일
2||melody|メロディー|メロディー|멜로디
2|👪|daughter-in-law|嫁|よめ|며느리
1||how many days|何日|なんにち|며칠
2|🤝|interview, one-on-one talk|面談|めんだん|면담
2|💅|shave|髭剃り|ひげそり|면도
2||area|面積|めんせき|면적
2|🤝|face-to-face meeting|面接|めんせつ|면접
2||avoid, evade|免れる|まぬかれる|면하다
2||license|免許|めんきょ|면허
2||license, certificate|免許証|めんきょしょう|면허증
2|🥕|anchovy|カタクチイワシ|カタクチイワシ|멸치
2||list of names|名簿|めいぼ|명단
2|💬|order, command|命令|めいれい|명령
2||honor, glory|名誉|めいよ|명예
1||national holiday|祝祭日|しゅくさいじつ|명절
2||business card|名刺|めいし|명함
2||clear, obvious|明確|めいかく|명확하다
1||how many, a few|いくつ|いくつ|몇
2||some, several|いくつか|いくつか|몇몇
2||so-and-so|某|ぼう|모
2||some, one|某|ぼう|모
2||fund-raising|募金|ぼきん|모금
1||mosquito|蚊|か|모기
2|🧺|monitor, screen|モニター|モニター|모니터
2|💼|model|モデル|モデル|모델
1||all|みな|みな|모두
1||all of|みんな|みんな|모두
1||every|すべての|すべての|모든
2|🪨|sand|砂|すな|모래
1|⏰|day after tomorrow|明後日|あさって|모레
1||the day after tomorrow|明後日|あさって|모레
1||not know|知らない|しらない|모르다
2||model, example|模範|もはん|모범
1||appearance, figure|姿|すがた|모습
1||serve, attend|仕える|つかえる|모시다
1||shape|形|かたち|모양
2||gather, flock|集まる|あつまる|모여들다
1||gather, collect|集める|あつめる|모으다
1||be gathered, be collected|集まる|あつまる|모이다
1|🤝|meeting, gathering|集まり|あつまり|모임
2|👪|mother and son|母子|ぼし|모자
1||hat|帽子|ぼうし|모자
1||lack, be short|不足する|ふそくする|모자라다
2||recruitment, collection|募集|ぼしゅう|모집
2||after a long time|久しぶりに|ひさしぶりに|모처럼
2||adventure|冒険|ぼうけん|모험
1|🫀|neck|首|くび|목
1||necklace|首飾り|くびかざり|목걸이
2|🫀|throat|喉|のど|목구멍
1||scarf|マフラー|マフラー|목도리
2||list|目録|もくろく|목록
2||thirsty|喉が渇く|のどがかわく|목마르다
2||minister, priest|牧師|ぼくし|목사
1|🥱|voice|声|こえ|목소리
2||life|命|いのち|목숨
1|⏰|Thursday|木曜日|もくようび|목요일
1|🪥|bath|入浴|にゅうよく|목욕
1|🏠|bathhouse|銭湯|せんとう|목욕탕
1||purpose|目的|もくてき|목적
2||destination|目的地|もくてきち|목적지
2||target, goal|目標|もくひょう|목표
2||share, portion|取り分|とりぶん|몫
2||drive|運転する|うんてんする|몰다
2||fail to recognize|見忘れる|みわすれる|몰라보다
2||secretly, in secret|密かに|ひそかに|몰래
2||gather in groups|押し掛ける|おしかける|몰려들다
2||crowd, throng|押し掛ける|おしかける|몰려오다
1|🫀|body|体|からだ|몸
2|💇|body figure, body shape|体付き|からだつき|몸매
2|💇|weight|体重|たいじゅう|몸무게
2|🫀|inside the body|体内|たいない|몸속
2||gesture|身振り|みぶり|몸짓
2|🫀|body|胴体|どうたい|몸통
2||much, extremely|とても|とても|몹시
2||nail|釘|くぎ|못
2||ugly, bad-looking|不器量だ|ぶきりょうだ|못나다
2||nasty, naughty|悪い|わるい|못되다
1||ugly-looking, homely|不細工だ|ぶさいくだ|못생기다
2||no less than, as good as|劣らない|おとらない|못지않다
1||be incapable, fail to|出来ない|できない|못하다
1||worse than, not as good as|劣る|おとる|못하다
1||Mongolia|モンゴル|モンゴル|몽골
2||all, entirely|全部|ぜんぶ|몽땅
2||description, portrayal|描写|びょうしゃ|묘사
1|🥬|radish|大根|だいこん|무
1||heavy, weighty|重い|おもい|무겁다
1||weight|重さ|おもさ|무게
2||indifference, disinterest|無関心|むかんしん|무관심
2||irrelevant, unrelated|無関係|むかんけい|무관하다
1|🌳|rose of Sharon|むくげの花|むくげのはな|무궁화
2||weapon, arms|武器|ぶき|무기
2||collapse|崩れる|くずれる|무너지다
2||pattern|模様|もよう|무늬
2||stage|舞台|ぶたい|무대
2|⛅|scorching heat|蒸し暑さ|むしあつさ|무더위
2||grave|墓|はか|무덤
2||sultry, sweltering|蒸し暑い|むしあつい|무덥다
2||as many as, whopping|なんと|なんと|무려
1|💰|free, no charge|無料|むりょう|무료
1|🫀|knee|膝|ひざ|무릎
2||too much|無理|むり|무리
2||safely|無事に|ぶじに|무사히
2||be afraid, be scared|怖がる|こわがる|무서워하다
1||fearful, scared of|恐い|こわい|무섭다
1||what|何|なに|무슨
2||disregard, neglect|無視|むし|무시
1||what|何|なに|무엇
2|💰|trade, commerce|貿易|ぼうえき|무역
2|🖼️|dance|舞踊|ぶよう|무용
2||meaninglessness|無意味|むいみ|무의미
2||unconditional|無条件|むじょうけん|무조건
2||unconditionally|無条件に|むじょうけんに|무조건
2|⛅|rainbow|虹|にじ|무지개
2||irresponsibility|無責任|むせきにん|무책임
1||very, extremely|とても|とても|무척
2||stay, lodge|泊まる|とまる|묵다
2||silently, quietly|黙々と|もくもくと|묵묵히
2||tie, bind|結ぶ|むすぶ|묶다
2||be tied, be bound|結ばれる|むすばれる|묶이다
1|🏠|door|ドア|ドア|문
2||stationery store|文房具屋|ぶんぼうぐや|문구점
2||suddenly|ふと|ふと|문득
2||civilization|文明|ぶんめい|문명
2||stationery|文房具|ぶんぼうぐ|문방구
2||grammar|文法|ぶんぽう|문법
2||visiting the sick|お見舞い|おみまい|문병
2||document|文書|ぶんしょ|문서
2|💬|inquiry|問い合わせ|といあわせ|문의
2||letter|文字|もじ|문자
2||sentence|文|ぶん|문장
1||problem, question|問題|もんだい|문제
2||problem, drawback|問題点|もんだいてん|문제점
2|📖|literature|文学|ぶんがく|문학
1|🎭|culture|文化|ぶんか|문화
2|🏮|cultural asset|文化財|ぶんかざい|문화재
2||cultural|文化的|ぶんかてき|문화적
2||be stained with|付く|つく|묻다
1||ask, inquire|問う|とう|묻다
2||be covered, be hidden|埋まる|うずまる|묻히다
1|🥤|water|水|みず|물
2||riverside, waterside|水際|みずぎわ|물가
2|💳|prices|物価|ぶっか|물가
2||paint, dye|絵の具|えのぐ|물감
1||article, thing|物|もの|물건
2||wave|波|なみ|물결
1|🐾|fish|魚|さかな|물고기
2||wetness, moisture|水気|みずけ|물기
2||bite|噛む|かむ|물다
2||be dyed, be colored|染まる|そまる|물들다
2||step aside, step back|退く|しりぞく|물러나다
2||step aside, step back|退く|しりぞく|물러서다
1||of course|もちろん|もちろん|물론
2||be bitten|噛まれる|かまれる|물리다
2||sound of water|水音|みずおと|물소리
2||underwater|水中|すいちゅう|물속
2|💊|liquid medicine|水薬|みずぐすり|물약
1||ask, inquire|聞いてみる|きいてみる|물어보다
2|💬|question|問い|とい|물음
2||material, substance|物質|ぶっしつ|물질
2|💰|material|物質的|ぶっしつてき|물질적
2||unite, band together|団結する|だんけつする|뭉치다
1||what|何|なん|뭐
2||not at all|いえいえ|いえいえ|뭘
2|🎤|musical|ミュージカル|ミュージカル|뮤지컬
1||the United States|アメリカ|アメリカ|미국
1||slip, skid|滑る|すべる|미끄러지다
2||slippery|滑りやすい|すべりやすい|미끄럽다
2||mini|ミニ|ミニ|미니
2|📺|media|メディア|メディア|미디어
1|⏰|future, days ahead|未来|みらい|미래
2|💗|lingering attachment|未練|みれん|미련
2||put off, delay|延ばす|のばす|미루다
1||in advance, ahead of time|あらかじめ|あらかじめ|미리
2||under, less than|未満|みまん|미만
2|🧑|minor|未成年者|みせいねんしゃ|미성년자
2|🙌|smile|微笑|びしょう|미소
2||art, fine art|美術|びじゅつ|미술
1|🎪|art museum, art gallery|美術館|びじゅつかん|미술관
1|💗|sorry|ごめん|ごめん|미안
1|🍲|miyeokguk, seaweed soup|若布スープ|わかめスープ|미역국
2|💼|beautician, hairdresser|美容師|びようし|미용사
1||beauty parlor|美容院|びよういん|미용실
2|💗|hate, hatred|憎しみ|にくしみ|미움
2|🧑|beauty, beautiful woman|美人|びじん|미인
2||beauty parlor|美容院|びよういん|미장원
2||lukewarm, tepid|ぬるい|ぬるい|미지근하다
2||go mad, lose one's mind|狂う|くるう|미치다
2||reach|及ぶ|およぶ|미치다
2|🎊|group blind date|合同コンパ|ごうどうコンパ|미팅
2||single|未婚|みこん|미혼
2||folk play|民俗遊び|みんぞくあそび|민속놀이
2||people, ethnic group|民族|みんぞく|민족
2||democracy|民主主義|みんしゅしゅぎ|민주주의
1||believe, trust|信じる|しんじる|믿다
2|💗|belief, trust|信頼|しんらい|믿음
1|🥕|wheat flour|小麦粉|こむぎこ|밀가루
1||push|押す|おす|밀다
2||be left undone|たまる|たまる|밀리다
2||hateful|憎い|にくい|밉다
2||besides, as well as|及び|および|및
1||bottom|下|した|밑
2||bottom|底|そこ|밑바닥
2||underline|下線|かせん|밑줄
2||basket|かご|かご|바구니
1||outside|外|そと|바깥
1||outside, exterior|外側|そとがわ|바깥쪽
1||change, exchange|変える|かえる|바꾸다
1||be changed, be replaced|替わる|かわる|바뀌다
1|🍑|banana|バナナ|バナナ|바나나
2||needle|針|はり|바늘
1|⛰️|sea|海|うみ|바다
1|🏠|floor, bottom|床|ゆか|바닥
1|⛰️|beach, coast|海岸|かいがん|바닷가
2||sea water, salt water|海水|かいすい|바닷물
2|🎡|game of go|囲碁|いご|바둑
1||want, hope|願う|ねがう|바라다
1||look, stare|眺める|ながめる|바라보다
1|⛅|wind|風|かぜ|바람
2|🧠|wish, desire|望み|のぞみ|바람
2||desirable|望ましい|のぞましい|바람직하다
2||see off|見送る|みおくる|바래다주다
1||right away, directly|すぐ|すぐ|바로
2||straighten, adjust|正す|ただす|바로잡다
1||apply, spread|塗る|ぬる|바르다
2||straight, upright|正しい|ただしい|바르다
2|🧑|idiot, fool|ばか|ばか|바보
1||busy, hectic|忙しい|いそがしい|바쁘다
2|🪨|rock, boulder|岩|いわ|바위
1|🎾|violin|バイオリン|バイオリン|바이올린
1|👗|pants|ズボン|ズボン|바지
2||give, offer|捧げる|ささげる|바치다
2||wheel|車輪|しゃりん|바퀴
2||foundation, basis|土台|どだい|바탕
2||hammer, ram|打つ|うつ|박다
1|🎪|museum|博物館|はくぶつかん|박물관
2|🔬|doctoral degree, Ph.D.|博士|はくし|박사
1|🙌|applause, clapping|拍手|はくしゅ|박수
2||box|ボックス|ボックス|박스
2||be hammered, be rammed|打たれる|うたれる|박히다
1||outside|外|そと|밖
1||half|半分|はんぶん|반
1|🏫|class|クラス|クラス|반
1||glad (to see)|嬉しい|うれしい|반갑다
2||half price|半額|はんがく|반값
2||rejoice, be pleased|喜ぶ|よろこぶ|반기다
2||return|返却|へんきゃく|반납
2|🌙|half moon|半月|はんげつ|반달
1||opposite, contrary|反対|はんたい|반대
2||antonym|反対語|はんたいご|반대말
2||other side, opposite side|反対側|はんたいがわ|반대쪽
1||without fail, certainly|必ず|かならず|반드시
2||opposite, contrast|反面|はんめん|반면
1|👗|short pants, shorts|半ズボン|はんズボン|반바지
2||opposition, resistance|反発|はんぱつ|반발
2||repetition|反復|はんぷく|반복
2|🧠|introspection|反省|はんせい|반성
2||reflection|反映|はんえい|반영
2||reaction, response|反応|はんのう|반응
2||head, chief|班長|はんちょう|반장
2||dough|生地|きじ|반죽
1||ring|指輪|ゆびわ|반지
2||twinkle, glitter|きらきらする|きらきらする|반짝거리다
2||sparkling|きらきら|きらきら|반짝반짝
2||twinkle, glitter|きらきらする|きらきらする|반짝이다
1|🍲|side dish|おかず|おかず|반찬
2|🤒|adhesive tape|絆創膏|ばんそうこう|반창고
2|👗|short-sleeved shirt|半袖|はんそで|반팔
2|💰|return|返品|へんぴん|반품
2||be attracted, be enchanted|惚れる|ほれる|반하다
1||receive, get|受ける|うける|받다
2||accept|受け入れる|うけいれる|받아들이다
1||write down|書き取る|かきとる|받아쓰다
1|🫀|foot|足|あし|발
1|🫀|toe|足の指|あしのゆび|발가락
2||step, pace|足取り|あしどり|발걸음
2||discovery, detection|発見|はっけん|발견
2||issue|発給|はっきゅう|발급
2|🫀|heel|かかと|かかと|발꿈치
2||the tip of the toes|つま先|つまさき|발끝
2||development, growth|発達|はったつ|발달
2|🫀|the top of the foot|足の甲|あしのこう|발등
2||invention|発明|はつめい|발명
2|🫀|ankle|足首|あしくび|발목
1|🫀|sole|足の裏|あしのうら|발바닥
2||occurrence, outbreak|発生|はっせい|발생
2||pronunciation|発音|はつおん|발음
2||footprint, footmark|足跡|あしあと|발자국
2|💰|development, advancement|発展|はってん|발전
2|🫀|toenail|足の爪|あしのつめ|발톱
2||announcement, presentation|発表|はっぴょう|발표
2|🎊|meeting, conference|発表会|はっぴょうかい|발표회
2||publication|発行|はっこう|발행
1||dawn, get light|明ける|あける|밝다
1||light, brilliant|明るい|あかるい|밝다
2||reveal, disclose|明かす|あかす|밝혀내다
2||come to light|明らかになる|あきらかになる|밝혀지다
2||light up, brighten up|照らす|てらす|밝히다
2||step on|踏む|ふむ|밟다
2||be stepped on|踏まれる|ふまれる|밟히다
1|⏰|night, evening|夜|よる|밤
2|🍑|chestnut|くり|くり|밤
2|⏰|all day, day and night|昼夜|ちゅうや|밤낮
2||always, around the clock|日夜|にちや|밤낮
2||late at night|夜遅い|よるおそい|밤늦다
2|⏰|overnight|一晩中|ひとばんじゅう|밤새
2||stay up|夜明かしする|よあかしする|밤새다
2||sit up all night|夜明かしする|よあかしする|밤새우다
2|🎨|chestnut, nutbrown color|栗色|くりいろ|밤색
2|⏰|midnight|夜中|よなか|밤중
1|🍲|rice, meal|ご飯|ごはん|밥
2|🍳|rice bowl|茶碗|ちゃわん|밥그릇
2|🍳|rice cooker|炊飯器|すいはんき|밥솥
1|🏠|room|部屋|へや|방
1|⏰|a moment ago|さっき|さっき|방금
2||direction, side|方面|ほうめん|방면
1|🏠|door|部屋の戸|へやのと|방문
1|🤝|visit|訪問|ほうもん|방문
2|🏠|room floor|床|ゆか|방바닥
1||way, means|方法|ほうほう|방법
1|📺|broadcasting|放送|ほうそう|방송
1|🏢|broadcasting station|放送局|ほうそうきょく|방송국
2||broadcasting company|放送会社|ほうそうがいしゃ|방송사
2||way, means|方式|ほうしき|방식
2||way, measure|方案|ほうあん|방안
2||drop|滴|しずく|방울
2||prevention|防止|ぼうし|방지
1||vacation|休み|やすみ|방학
2||disturbance|邪魔|じゃま|방해
1||direction, side|方向|ほうこう|방향
1|🫀|abdomen, belly|腹|はら|배
1|🚗|boat, ship|船|ふね|배
1|🍑|pear|なし|なし|배
1||double, two times|倍|ばい|배
2||background|背景|はいけい|배경
2||hungry|お腹が空く|おなかがすく|배고프다
2|🎡|volleyball|バレーボール|バレーボール|배구
2|🫀|navel, belly button|へそ|へそ|배꼽
2||backpack|リュック|リュック|배낭
2||backpacking|リュックサック旅行|リュックサックりょこう|배낭여행
2||permeate, soak into|しみる|しみる|배다
1|💰|delivery|配達|はいたつ|배달
1|🎡|badminton|バドミントン|バドミントン|배드민턴
2||consideration|配慮|はいりょ|배려
2||full|満腹|まんぷく|배부르다
2||delivery|配送|はいそう|배송
1|🎭|actor, actress|俳優|はいゆう|배우
1||learn|学ぶ|まなぶ|배우다
2||spouse|配偶者|はいぐうしゃ|배우자
2|🤝|send-off|見送り|みおくり|배웅
1|🥬|kimchi cabbage|白菜|はくさい|배추
2||arrangement, placement|配置|はいち|배치
1|🤒|upset stomach|食あたり|しょくあたり|배탈
2||battery|バッテリー|バッテリー|배터리
2|🚗|going by ship|船便|ふなびん|배편
2||bag|バッグ|バッグ|백
1||hundred|百|ひゃく|백
1||million|百万|ひゃくまん|백만
1||a million, one million|百万の|ひゃくまんの|백만
1|🏬|department store|百貨店|ひゃっかてん|백화점
1|🐾|snake|蛇|へび|뱀
2|🫀|mind, stomach|腹の中|はらのうち|뱃속
2||spit|吐く|はく|뱉다
1|🪥|habit|癖|くせ|버릇
1||throw away, dump|捨てる|すてる|버리다
2|🥬|mushroom|きのこ|きのこ|버섯
1|🚗|bus|バス|バス|버스
2|🥕|butter|バター|バター|버터
2||button|ボタン|ボタン|버튼
2||bear, endure|耐える|たえる|버티다
2||take turns|交替する|こうたいする|번갈다
2|⛅|lightning|稲妻|いなずま|번개
2||inconvenient, cumbersome|煩わしい|わずらわしい|번거롭다
2||translation|翻訳|ほんやく|번역
2||house number|番地|ばんち|번지
1||number|番号|ばんごう|번호
2||number ticket|番号票|ばんごうひょう|번호표
2||bustling, busy|賑やか|にぎやか|번화하다
2||bee|蜂|はち|벌
2||punishment, penalty|罰|ばつ|벌
2|⚖️|fine, penalty|罰金|ばっきん|벌금
1||make, earn|稼ぐ|かせぐ|벌다
2||suddenly|すっくと|すっくと|벌떡
2||worm, bug|虫|むし|벌레
2||spread|開ける|あける|벌리다
1||so soon|もう|もう|벌써
2||widen|空く|あく|벌어지다
2||be held, be thrown|開かれる|ひらかれる|벌어지다
2||kick off, start|繰り広げる|くりひろげる|벌이다
2||scope, range|範囲|はんい|범위
2|👮|criminal, offender|犯人|はんにん|범인
2|⚖️|crime|犯罪|はんざい|범죄
2|⚖️|law, act|法|ほう|법
2|⚖️|law|法律|ほうりつ|법률
2|🏛️|court of law|裁判所|さいばんしょ|법원
2|⚖️|legal|法的|ほうてき|법적
2||legal, legalistic|法的|ほうてき|법적
2||rule, law|法則|ほうそく|법칙
2||take off|脱がせる|ぬがせる|벗기다
1||take off|脱ぐ|ぬぐ|벗다
2||get out of, escape|抜け出す|ぬけだす|벗어나다
2|🧺|pillow|枕|まくら|베개
2|🏠|veranda|ベランダ|ベランダ|베란다
1||Vietnam|ベトナム|ベトナム|베트남
2||give, bestow|施す|ほどこす|베풀다
2||bench|ベンチ|ベンチ|벤치
2||bell|ベル|ベル|벨
2||belt|ベルト|ベルト|벨트
2|🌾|rice plant|稲|いね|벼
1|🏠|wall|壁|かべ|벽
2|🧺|wall clock|掛け時計|かけどけい|벽시계
2||wallpaper|壁紙|かべがみ|벽지
2||change, alteration|変更|へんこう|변경
2||whimsical, changeable|気紛れ|きまぐれ|변덕스럽다
2||change, fluctuation|変動|へんどう|변동
2|💬|excuse, justification|言い訳|いいわけ|변명
2|🤒|constipation|便秘|べんぴ|변비
1||change, turn|変わる|かわる|변하다
1|👮|lawyer|弁護士|べんごし|변호사
2||change|変化|へんか|변화
1|🌙|star|星|ほし|별
2||particular, specific|別の|べつの|별
2||particular, special|別|べつ|별다르다
2||separate one, extra one|別途|べっと|별도
1||specially, particularly|別に|べつに|별로
2||don't mention it|とんでもない|とんでもない|별말씀
2||nickname|別名|べつめい|별명
2||unusual thing|変わったこと|かわったこと|별일
1|🤒|disease|病気|びょうき|병
1||bottle|瓶|びん|병
2||fall ill, become sick|病む|やむ|병들다
1|🤝|visit to a sick person|病気見舞い|びょうきみまい|병문안
2||ward, hospital room|病室|びょうしつ|병실
1|🏥|hospital, clinic|病院|びょういん|병원
2||report|報告|ほうこく|보고
2||report|報告書|ほうこくしょ|보고서
2||safekeeping, custody|保管|ほかん|보관
2||diffusion, distribution|普及|ふきゅう|보급
2||example|見本|みほん|보기
1||send|送る|おくる|보내다
2||bonus|ボーナス|ボーナス|보너스
1||see, look at|見る|みる|보다
1||than|より|より|보다
2||news, report|報道|ほうどう|보도
1|🎨|violet, purple|紫色|むらさきいろ|보라색
2|💗|worth, reward|やりがい|やりがい|보람
2|⏰|fifteen days|十五日間|じゅうごにちかん|보름
2|🌙|full moon|満月|まんげつ|보름달
2|🌾|barley|麦|むぎ|보리
2|🥤|barley tea|麦茶|むぎちゃ|보리차
2||treasure, jewel|宝物|たからもの|보물
2||take care of, look after|世話する|せわする|보살피다
2|⚖️|compensation|補償|ほしょう|보상
2||jewel|宝石|ほうせき|보석
2|💳|pay, reward|報酬|ほうしゅう|보수
2|⚖️|security|保安|ほあん|보안
2||supplementation|補完|ほかん|보완
1||be viewed, be visible|見える|みえる|보이다
1||show, reveal|見せる|みせる|보이다
2||guarantee|保障|ほしょう|보장
2||preservation, conservation|保全|ほぜん|보전
2||help, subsidy|補助|ほじょ|보조
2||preservation|保存|ほぞん|보존
2||supplement, replenishment|補充|ほじゅう|보충
1||ordinary|普通|ふつう|보통
1||usually, in general|普通|ふつう|보통
2|🧑|pedestrian, walker|歩行者|ほこうしゃ|보행자
2|💳|insurance|保険|ほけん|보험
2||protection|保護|ほご|보호
2||luck, fortune|福|ふく|복
2||corridor, hallway|廊下|ろうか|복도
2||copy|コピー|コピー|복사
2||copier|コピー機|コピーき|복사기
2||revenge|復讐|ふくしゅう|복수
2|🍑|peach|桃|もも|복숭아
1|📚|review|復習|ふくしゅう|복습
2|🤒|taking, dosing oneself|服用|ふくよう|복용
1||complex, complicated|複雑|ふくざつ|복잡하다
2|🤒|stomachache, bellyache|腹痛|ふくつう|복통
1||stir-fry|炒める|いためる|볶다
2|🍲|stir-fried dish|炒め物|いためもの|볶음
1|🍲|fried rice|チャーハン|チャーハン|볶음밥
2||instinct|本能|ほんのう|본능
2||origin|本来|ほんらい|본래
2||headquarters|本部|ほんぶ|본부
2||person concerned|本人|ほんにん|본인
2||I, me|私|わたくし|본인
2||essence, nature|本質|ほんしつ|본질
2||cheek|頬|ほお|볼
2||attraction, sight|見どころ|みどころ|볼거리
2|🎡|bowling|ボウリング|ボウリング|볼링
2||business, things to do|用|よう|볼일
1|✏️|ballpoint pen|ボールペン|ボールペン|볼펜
1|⏰|spring|春|はる|봄
2||service, serving|奉仕|ほうし|봉사
2||bag, pouch|袋|ふくろ|봉지
1|✏️|envelope|封筒|ふうとう|봉투
2||meet, see|お目にかかる|おめにかかる|뵈다
1||see, meet|御目に掛かる|おめにかかる|뵙다
2||division, department|部|ぶ|부
2||wealth, fortune|富|とみ|부
2||neighborhood, vicinity|付近|ふきん|부근
2|💗|shyness|恥ずかしさ|はずかしさ|부끄러움
2||be ashamed of|恥じらう|はじらう|부끄러워하다
1||shy|恥ずかしい|はずかしい|부끄럽다
2||burden, obligation|負担|ふたん|부담
2||burdensome|負担に感じる|ふたんにかんじる|부담스럽다
2||military unit|部隊|ぶたい|부대
2||property, real estate|不動産|ふどうさん|부동산
1||soft, smooth|柔らかい|やわらかい|부드럽다
2||hit, bump|ぶつかる|ぶつかる|부딪치다
2||be bumped into|ぶつかる|ぶつかる|부딪히다
2||envy, covet|羨む|うらやむ|부러워하다
2||break, be broken|折れる|おれる|부러지다
1||envious of|羨ましい|うらやましい|부럽다
1||call for, call out for|呼ぶ|よぶ|부르다
1||full (stomach)|お腹いっぱい|おなかいっぱい|부르다
2||do, perform|使う|つかう|부리다
2|👪|parents|親|おや|부모
1|👪|parents|ご両親|ごりょうしん|부모님
2||division, section|部門|ぶもん|부문
1|👪|couple, married couple|夫婦|ふうふ|부부
1||part|部分|ぶぶん|부분
2||partial|部分的|ぶぶんてき|부분적
1||Busan|釜山|プサン|부산
2|🤒|injury|負傷|ふしょう|부상
2||department, division|部署|ぶしょ|부서
2||be shattered|壊れる|こわれる|부서지다
2||break, smash|壊す|こわす|부수다
1|🍽️|kitchen|台所|だいどころ|부엌
2||region|部位|ぶい|부위
1|👪|wife|夫人|ふじん|부인
2|👪|woman|婦人|ふじん|부인
2|👪|father and son|父子|ふし|부자
1|🧑|the rich, the wealthy|金持ち|かねもち|부자
2||side effect, byproduct|副作用|ふくさよう|부작용
2||rich family|金持ちの家|かねもちのいえ|부잣집
1|👔|department head|部長|ぶちょう|부장
2||unlawfulness, illegitimacy|不正|ふせい|부정
2||negation|否定|ひてい|부정
2||negative|否定的|ひていてき|부정적
2||inaccuracy, incorrectness|不正確|ふせいかく|부정확
1||shortage, lack|不足|ふそく|부족
2||tribe|部族|ぶぞく|부족
2||carelessness|不注意|ふちゅうい|부주의
1||diligent, industrious|勤勉|きんべん|부지런하다
2||diligently|勤勉に|きんべんに|부지런히
2|🪭|fan|扇子|せんす|부채
2||Buddha|仏|ほとけ|부처
2||boot|ブーツ|ブーツ|부츠
1||send|送る|おくる|부치다
2||fry, griddle|焼く|やく|부치다
2||father|父親|ちちおや|부친
1|🤝|request|頼み|たのみ|부탁
2||part, component|部品|ぶひん|부품
2||north|北|きた|북
2||North America|北米|ほくべい|북미
2||northern part|北部|ほくぶ|북부
1||north|北|きた|북쪽
2|💗|rage, fury|憤怒|ふんど|분노
2||partition, division|分断|ぶんだん|분단
2||quantity|分量|ぶんりょう|분량
2||sorting, classification|分類|ぶんるい|분류
2||separation|分離|ぶんり|분리
2||clearly, surely|確か|たしか|분명
1||distinct|はっきりしている|はっきりしている|분명하다
2||clearly|はっきり|はっきり|분명히
2|🧠|analysis|分析|ぶんせき|분석
2||fountain|噴水|ふんすい|분수
1|🍲|snack food|軽食|けいしょく|분식
2||loss|紛失|ふんしつ|분실
2||lost article|紛失物|ふんしつぶつ|분실물
2||field, sphere|分野|ぶんや|분야
1||mood|雰囲気|ふんいき|분위기
2||distribution|分布|ぶんぷ|분포
2|✏️|chalk|チョーク|チョーク|분필
1|🎨|pink|ピンク色|ピンクいろ|분홍색
1|🔥|fire|火|ひ|불
2||impossible|不可|ふか|불가
2||impossibility|不可能|ふかのう|불가능
2||inevitable, unavoidable|不可避|ふかひ|불가피하다
1|🍲|bulgogi|プルゴギ|プルゴギ|불고기
2||Buddhism|仏教|ぶっきょう|불교
2||despite|にもかかわらず|にもかかわらず|불구하다
2||irregularity|不規則|ふきそく|불규칙
2||imbalance|不均衡|ふきんこう|불균형
2|🔥|flame|炎|ほのお|불꽃
1||blow|吹く|ふく|불다
2||arouse, bring about|呼び起こす|よびおこす|불러일으키다
2||disadvantage|不利|ふり|불리
2||soak, sodden|ふやかす|ふやかす|불리다
2|💗|dissatisfaction|不満|ふまん|불만
2|💗|dissatisfaction|不満足|ふまんぞく|불만족
2||unsatisfying|物足りない|ものたりない|불만족스럽다
2|⚖️|illegality, unlawfulness|不法|ふほう|불법
2||light, glow|明かり|あかり|불빛
1||pitiful, pathetic|可哀想|かわいそう|불쌍하다
1|💗|uneasiness, anxiety|不安|ふあん|불안
2|🗣️|French|フランス語|フランスご|불어
2||blow from|吹いて来る|ふいてくる|불어오다
2||imperfection|不完全|ふかんぜん|불완전
2||disadvantage, penalty|不利益|ふりえき|불이익
2||insufficiency, deficiency|不十分|ふじゅうぶん|불충분
2|🙂|unkindness, unfriendliness|不親切|ふしんせつ|불친절
2|💗|unpleasant|不快|ふかい|불쾌
1|🏡|inconvenience|不便|ふべん|불편
2|💬|complaint, grumbling|不平|ふへい|불평
2||inequality, disparity|不平等|ふびょうどう|불평등
2||unnecessary|不必要|ふひつよう|불필요
2||unhappiness, misery|不幸|ふこう|불행
2||uncertain|不確実|ふかくじつ|불확실
1|🎨|red|赤い|あかい|붉다
2||be crowded|込む|こむ|붐비다
2||swell, be swollen|腫れる|はれる|붓다
2||pour|つぐ|つぐ|붓다
1||stick to, cling to|付く|つく|붙다
2||hold, grasp|つかむ|つかむ|붙들다
1||stick, paste|つける|つける|붙이다
2||hold, grasp|つかむ|つかむ|붙잡다
2||be caught|捕まる|つかまる|붙잡히다
2|🍽️|buffet|バイキング料理|バイキングりょうり|뷔페
1|👗|blouse|ブラウス|ブラウス|블라우스
1|⛅|rain|雨|あめ|비
2||secret, know-how|秘訣|ひけつ|비결
1||comparison|比較|ひかく|비교
2||comparative|比較的|ひかくてき|비교적
2||relatively, rather|比較的|ひかくてき|비교적
2||tragedy|悲劇|ひげき|비극
2||tie|引き分ける|ひきわける|비기다
2|💬|blame, condemnation|非難|ひなん|비난
1|🧺|soap|石鹸|せっけん|비누
2||vinyl|ビニール|ビニール|비닐
1||be empty, be vacant|空く|あく|비다
1|📺|video|ビデオ|ビデオ|비디오
2||only then|初めて|はじめて|비로소
2||even though, although|たとえ|たとえ|비록
2||originate, begin|始まる|はじまる|비롯되다
2||start, begin|始まる|はじまる|비롯하다
2|🤒|obesity, fatness|肥満|ひまん|비만
2|😱|scream, shriek|悲鳴|ひめい|비명
1||secret, covertness|秘密|ひみつ|비밀
2||password, PIN number|暗証番号|あんしょうばんごう|비밀번호
2|⛅|rain and wind|雨風|あめかぜ|비바람
2||secret, magic formula|秘法|ひほう|비법
2||rub|こする|こする|비비다
1|🍲|bibimbap|ビビンバ|ビビンバ|비빔밥
2||emergency, contingency|非常|ひじょう|비상
2||emergency exit|非常口|ひじょうぐち|비상구
2||unusual|特別|とくべつ|비상하다
1||similar|似ている|にている|비슷하다
1||expensive, costly|高い|たかい|비싸다
2|💳|cost, expense|費用|ひよう|비용
2||empty|空ける|あける|비우다
2||laugh mockingly, jeer at|嘲笑う|あざわらう|비웃다
2|💬|metaphor, analogy|比喩|ひゆ|비유
2||ratio, proportion|比率|ひりつ|비율
2||visa|ビザ|ビザ|비자
2||weight, importance|比重|ひじゅう|비중
2||shine, illuminate|照らす|てらす|비추다
2||shine|照る|てる|비치다
2||step aside|どく|どく|비키다
2||vitamin|ビタミン|ビタミン|비타민
2||falter, totter|よろよろする|よろよろする|비틀거리다
2|💬|criticism|批判|ひはん|비판
2||critical|批判的|ひはんてき|비판적
2||compare, be comparable|比べる|くらべる|비하다
2||flight, flying|飛行|ひこう|비행
1|✈️|plane, airplane|飛行機|ひこうき|비행기
2|✈️|airport, airfield|飛行場|ひこうじょう|비행장
2||empty seat|空席|くうせき|빈자리
2||pray, wish|祈る|いのる|빌다
1|🏢|building|ビル|ビル|빌딩
1||borrow, rent|借りる|かりる|빌리다
2|💅|comb, hairbrush|櫛|くし|빗
2||comb|梳く|すく|빗다
2||rainwater|雨水|あまみず|빗물
2|⛅|raindrop, rain|雨粒|あまつぶ|빗방울
2|💳|debt, loan|借り|かり|빚
2||make, mould|作り出す|つくりだす|빚다
2||light|光|ひかり|빛
2|🎨|color, hue|色|いろ|빛깔
2||shine|光る|ひかる|빛나다
2||drop, let fall into|落とす|おとす|빠뜨리다
1||fast, quick|速い|はやい|빠르다
2||get out, escape|抜け出す|ぬけだす|빠져나가다
2||get out of|抜け出す|ぬけだす|빠져나오다
2||fall out, slip out|抜ける|ぬける|빠지다
2||without exception|漏れなく|もれなく|빠짐없이
1|🎨|red color|赤色|あかいろ|빨간색
2|🎨|red|赤|あか|빨강
1|🎨|red|赤い|あかい|빨갛다
2|🎨|turn red, blush|赤くなる|あかくなる|빨개지다
2||suck, puff on|吸う|すう|빨다
1||wash, clean|洗う|あらう|빨다
1|🧹|washing, laundry|洗濯|せんたく|빨래
1||quickly|早く|はやく|빨리
1|🍲|bread|パン|パン|빵
1|🍽️|bakery|パン屋|パンや|빵집
2||leave out, omit|抜かす|ぬかす|빼놓다
1||take out, draw|抜く|ぬく|빼다
2||be taken away, be stolen|奪われる|うばわれる|빼앗기다
2||take away, steal|奪う|うばう|빼앗다
2||snatch, deprive|奪う|うばう|뺏다
2|🫀|cheek|頬|ほお|뺨
2||stretch, extend|伸びる|のびる|뻗다
2|🦴|bone|骨|ほね|뼈
2||kiss, kissing|ちゅう|ちゅう|뽀뽀
1||pull, pick|抜く|ぬく|뽑다
2||be pulled, be picked|抜かれる|ぬかれる|뽑히다
2|🌿|root|根|ね|뿌리
2||sprinkle, scatter|撒く|まく|뿌리다
2||shake off|振り払う|ふりはらう|뿌리치다
2||sprain|挫く|くじく|삐다
1||four|四|し|사
1|🚉|crossroads, intersection|十字路|じゅうじろ|사거리
2||incident, event|事件|じけん|사건
1|⏰|four seasons|四季|しき|사계절
1|🚌|accident|事故|じこ|사고
2|🧠|way of thinking, mindset|考え方|かんがえかた|사고방식
1|🍎|apple|りんご|りんご|사과
2|💬|apology|謝罪|しゃざい|사과
2|😊|sociable|社交的|しゃこうてき|사교적
2||sociable, outgoing|社交的|しゃこうてき|사교적
1||get along with|付き合う|つきあう|사귀다
2||swindling, fraud|詐欺|さぎ|사기
2|🧑|man|男|おとこ|사나이
2|🧑|man|男|おとこ|사내
2||hunting|狩り|かり|사냥
1||buy, purchase|買う|かう|사다
2||buy up, lay in|買い込む|かいこむ|사들이다
2||disappear, vanish|消える|きえる|사라지다
1|🧑|human, man|人|ひと|사람
1|💗|love|愛|あい|사랑
2||lovely, adorable|愛らしい|あいらしい|사랑스럽다
2||example, case|事例|じれい|사례
2||capture, catch alive|生け捕る|いけどる|사로잡다
2||private|私立|しりつ|사립
2|⛰️|desert|砂漠|さばく|사막
2|🌱|death, passing away|死亡|しぼう|사망
2|🏢|office work, clerical work|事務|じむ|사무
2||office|事務所|じむしょ|사무소
1|🏢|office, place of business|事務室|じむしつ|사무실
2|💼|office job|事務職|じむしょく|사무직
2||object, thing|事物|じぶつ|사물
2||four directions|四方|しほう|사방
2||thought, ideology|思想|しそう|사상
2||privacy, private life|私生活|しせいかつ|사생활
2||editorial, column|社説|しゃせつ|사설
2||trivial|些細|ささい|사소하다
1||fact|事実|じじつ|사실
1||actually|実は|じつは|사실
1||forty|四十|よんじゅう|사십
1|💰|business|事業|じぎょう|사업
2|🧾|businessperson|事業家|じぎょうか|사업가
2|🧾|businessperson|事業者|じぎょうしゃ|사업자
2||story, backstory|いきさつ|いきさつ|사연
1||use, usage|使用|しよう|사용
2||direction for use|使用法|しようほう|사용법
2|🧑|user, consumer|使用者|しようしゃ|사용자
2||sauna|サウナ|サウナ|사우나
1|⏰|April|四月|しがつ|사월
2|👪|son-in-law|婿|むこ|사위
1||space, distance|間|あいだ|사이
1|🥤|soda pop|サイダー|サイダー|사이다
2||close, friendly|仲がいい|なかがいい|사이좋다
1||size, measurement|サイズ|サイズ|사이즈
2||site|サイト|サイト|사이트
2|✉️|signature|サイン|サイン|사인
2|🐾|lion|ライオン|ライオン|사자
1|👔|president, chief executive|社長|しゃちょう|사장
2||personal|私的|してき|사적
2||personal, private|私的|してき|사적
2|⏰|prior|事前|じぜん|사전
1|📖|dictionary|辞典|じてん|사전
2||situation, circumstances|事情|じじょう|사정
1|🖼️|picture, photo|写真|しゃしん|사진
2||photo studio|写真館|しゃしんかん|사진관
2||photo album|写真帳|しゃしんちょう|사진첩
2|👪|cousin|いとこ|いとこ|사촌
2|⏰|adolescence, puberty|思春期|ししゅんき|사춘기
1|🍬|candy|キャンディー|キャンディー|사탕
2||situation, state|事態|じたい|사태
2||dialect|方言|ほうげん|사투리
2|🏢|resignation|辞表|じひょう|사표
2||matters, things|事項|じこう|사항
2||society|社会|しゃかい|사회
2||social life, work life|社会生活|しゃかいせいかつ|사회생활
2|🧑|host, master of ceremonies|司会者|しかいしゃ|사회자
2|🤝|social|社会的|しゃかいてき|사회적
1|⏰|three days|三日|みっか|사흘
2||deletion, removal|削除|さくじょ|삭제
1|⛰️|mountain|山|やま|산
2|⛰️|mountain path|山道|やまみち|산길
2|⛰️|mountaintop, peak|山頂|さんちょう|산꼭대기
2||bush fire, forest fire|山火事|やまかじ|산불
2|⛰️|in the mountains|山奥|やまおく|산속
2||industry|産業|さんぎょう|산업
1|🎡|walk, stroll|散歩|さんぽ|산책
1|🫀|flesh, weight|肉|にく|살
1||live, be alive|生きる|いきる|살다
2||keep someone alive|生かす|いかす|살리다
2||housekeeping|家事|かじ|살림
2||live|生きる|いきる|살아가다
2||revive, return to life|蘇る|よみがえる|살아나다
2||survive|生き残る|いきのこる|살아남다
2||live|生きて来る|いきてくる|살아오다
2||murder, killing|殺人|さつじん|살인
2||stealthily, secretly|こっそり|こっそり|살짝
2||gain weight|太る|ふとる|살찌다
2||examine, check|よく見る|よくみる|살펴보다
2||examine, check|察する|さっする|살피다
2||life|人生|じんせい|삶
2||boil|茹でる|ゆでる|삶다
1||three|三|さん|삼
1|🚉|three-way crossing|三叉路|さんさろ|삼거리
1|🥓|samgyeopsal|サムギョプサル|サムギョプサル|삼겹살
1|🍲|ginseng chicken soup|サムゲタン|サムゲタン|삼계탕
1||thirty|三十|さんじゅう|삼십
1|⏰|March|三月|さんがつ|삼월
1|👪|uncle, paternal uncle|伯父|おじ|삼촌
2||swallow|飲み込む|のみこむ|삼키다
2||table|膳|ぜん|상
1|🏆|prize, award|賞|しょう|상
2||shopping street|商店街|しょうてんがい|상가
2||relation, concern|関係|かんけい|상관
2||not matter|関係ない|かんけいない|상관없다
2||regardless of|関係なく|かんけいなく|상관없이
2||prize, reward|賞金|しょうきん|상금
2|💬|consultation, counseling|相談|そうだん|상담
2||counseling office|相談室|そうだんしつ|상담실
2|💼|counselor, advisor|相談員|そうだんいん|상담원
2||considerable|相当だ|そうとうだ|상당하다
2||fairly, pretty|相当|そうとう|상당히
2||opponent, partner|相手|あいて|상대
2||counterpart|相手|あいて|상대방
2|🔬|relative|相対的|そうたいてき|상대적
2||the other party|相手側|あいてがわ|상대편
2||upstream|上流|じょうりゅう|상류
2|⏰|first half of a year|上半期|かみはんき|상반기
2|👔|superior, boss|上司|じょうし|상사
2|🧠|imagination|想像|そうぞう|상상
2|💪|imaginative power|想像力|そうぞうりょく|상상력
2||rise, increase|上昇|じょうしょう|상승
2||common sense|常識|じょうしき|상식
2||commerce, trade|商業|しょうぎょう|상업
2||screening, showing|上映|じょうえい|상영
1||box|箱|はこ|상자
2|🏬|store, shop|商店|しょうてん|상점
2||symbol, emblem|象徴|しょうちょう|상징
1|🤒|wound, scar|傷|きず|상처
1|🥬|lettuce|サンチュ|サンチュ|상추
2||refreshing|爽やか|さわやか|상쾌하다
2||condition, state|状態|じょうたい|상태
1|💳|product, goods|商品|しょうひん|상품
2||top and bottom|上下|じょうげ|상하
2||go bad, spoil|傷む|いたむ|상하다
2||situation, condition|状況|じょうきょう|상황
1|🐾|bird|鳥|とり|새
1||new|新しい|あたらしい|새
2||carve, engrave|刻む|きざむ|새기다
2||cub|子|こ|새끼
2||leak, escape|漏れる|もれる|새다
2||dawn|明ける|あける|새다
1||newly|新しく|あたらしく|새로
2||newly|新しく|あたらしく|새로이
1||new, fresh|新しい|あたらしい|새롭다
1|⏰|dawn|夜明け|よあけ|새벽
2||anew, afresh|改めて|あらためて|새삼
2|🦐|shrimp, prawn|えび|えび|새우
2||stay up all night|明かす|あかす|새우다
2||new house|新居|しんきょ|새집
1|⏰|new year|新年|しんねん|새해
1|🎨|color, tint|色|いろ|색
1|🎨|color, hue|色|いろ|색깔
2||unusual, unconventional|風変り|ふうがわり|색다르다
1|🍲|sandwich|サンドイッチ|サンドイッチ|샌드위치
2||sandals|サンダル|サンダル|샌들
1|🧠|thought|考え|かんがえ|생각
1||come to mind|思い出す|おもいだす|생각나다
2||emerge, occur|できる|できる|생겨나다
2||life, liveliness|生気|せいき|생기
1||be formed, come into being|できる|できる|생기다
2||appearance, looks|顔立ち|かおだち|생김새
2|⏰|date of birth, birth date|生年月日|せいねんがっぴ|생년월일
2||omission, deletion|省略|しょうりゃく|생략
2|💅|straight hair|ストレート|ストレート|생머리
2||life|生命|せいめい|생명
2||live broadcast|生放送|なまほうそう|생방송
2||production|生産|せいさん|생산
2||fresh|みずみずしい|みずみずしい|생생하다
1|🐟|fish|魚|さかな|생선
1|🎉|birthday|お誕生日|おたんじょうび|생신
1|🎉|birthday|誕生日|たんじょうび|생일
2||survival|生存|せいぞん|생존
1||life|生活|せいかつ|생활
2|💳|living expenses|生活費|せいかつひ|생활비
2||daily necessities|生活用品|せいかつようひん|생활용품
1|🪥|shower, shower bath|シャワー|シャワー|샤워
2|🧺|shampoo|シャンプー|シャンプー|샴푸
2||west|西|にし|서
1||three or four|三つ四つ|みっつよっつ|서너
2||about three or four|三つ四つ|みっつよっつ|서넛
2||cool, chilly|涼しい|すずしい|서늘하다
1||stand|立つ|たつ|서다
1||hurry, rush|急ぐ|いそぐ|서두르다
1|🧺|drawer|引き出し|ひきだし|서랍
2||sad, sorrowful|悲しい|かなしい|서럽다
1||each other, one another|互いに|たがいに|서로
1|🏢|document, papers|書類|しょるい|서류
1||thirty|三十|さんじゅう|서른
2||signature|署名|しょめい|서명
2||western part|西部|せいぶ|서부
1||service|サービス|サービス|서비스
2||gradually, steadily|徐徐に|じょじょに|서서히
1||the West|西洋|せいよう|서양
2|🧑|westerner|西洋人|せいようじん|서양인
2||sad, disappointed|寂しい|さびしい|서운하다
1||Seoul|ソウル|ソウル|서울
2||books, publications|書籍|しょせき|서적
1|🏫|bookstore|書店|しょてん|서점
1||west|西|にし|서쪽
2||clumsy, unskilled|下手|へた|서투르다
2||clumsy, unskilled|下手|へた|서툴다
2|⛏️|oil, petroleum|石油|せきゆ|석유
1||mix|混ぜる|まぜる|섞다
2||be mixed|混ざる|まざる|섞이다
2||line|線|せん|선
2|🏛️|election|選挙|せんきょ|선거
2||sunglasses|サングラス|サングラス|선글라스
1|🎁|gift, present|贈り物|おくりもの|선물
1|🫂|senior, veteran|先輩|せんぱい|선배
1|🧑‍🏫|teacher, master|先生|せんせい|선생님
1||cool, refreshing|涼しい|すずしい|선선하다
1|💼|athlete, player|選手|せんしゅ|선수
2|🤝|prior appointment|先約|せんやく|선약
2||advertisement|宣伝|せんでん|선전
2||selection, choice|選定|せんてい|선정
2||advanced|先進|せんしん|선진
2||advanced country|先進国|せんしんこく|선진국
1||choice, selection|選択|せんたく|선택
1||electric fan|扇風機|せんぷうき|선풍기
2|💗|preference|好み|このみ|선호
2|🎉|Lunar New Year|旧正月|きゅうしょうがつ|설
1|🧹|dishwashing|皿洗い|さらあらい|설거지
1|🎉|Lunar New Year|旧正月|きゅうしょうがつ|설날
2|💬|persuasion|説得|せっとく|설득
1|🍲|ox bone soup|ソルロンタン|ソルロンタン|설렁탕
2||flutter|ときめく|ときめく|설레다
2||establishment, foundation|設立|せつりつ|설립
2||surely not|まさか|まさか|설마
1|💬|explanation, account|説明|せつめい|설명
2||directions, instructions|説明書|せつめいしょ|설명서
2|💬|survey|アンケート|アンケート|설문
2||questionnaire|アンケート用紙|アンケートようし|설문지
2|🤒|diarrhea|下痢|げり|설사
2||set-up|設定|せってい|설정
2||installation|設置|せっち|설치
1|🥕|sugar|砂糖|さとう|설탕
1|🏝️|island|島|しま|섬
1||sad, disappointed|寂しい|さびしい|섭섭하다
2|⛅|Celsius|摂氏|せっし|섭씨
1||surname, family name|姓|せい|성
1|😊|personality, character|性格|せいかく|성격
1|🌱|success|成功|せいこう|성공
2|🌱|successful|成功的|せいこうてき|성공적
2||result, outcome|成果|せいか|성과
2||Catholic church|聖堂|せいどう|성당
2||formation, establishment|成立|せいりつ|성립
2||full name|姓名|せいめい|성명
2||sex, gender|性別|せいべつ|성별
2||maturity, ripeness|成熟|せいじゅく|성숙
2|🙂|faithfulness, sincerity|誠実|せいじつ|성실
2|🧑|adult, grown-up|成人|せいじん|성인
2|🌱|growth|成長|せいちょう|성장
1|📚|record, results|成績|せいせき|성적
2|📚|report card|成績表|せいせきひょう|성적표
2||character, personality|性質|せいしつ|성질
1||name|お名前|おなまえ|성함
1||three|三|さん|세
1||world, universe|世界|せかい|세계
2||worldwide|世界的|せかいてき|세계적
2||worldwide, global|世界的|せかいてき|세계적
2||globalization|グローバル化|グローバルか|세계화
2|🏛️|tax|税金|ぜいきん|세금
2|⏰|century|世紀|せいき|세기
2||count|数える|かぞえる|세다
1||strong, powerful|強い|つよい|세다
2|⏰|generation|世代|せだい|세대
2||household|所帯|しょたい|세대
2||power, authority|勢力|せいりょく|세력
2||polished, refined|洗練された|せんれんされた|세련되다
2||height, length|縦|たて|세로
2||vertical|縦|たて|세로
2||triangle|三角|さんかく|세모
2|📚|seminar|ゼミナール|ゼミナール|세미나
1|🙇|New Year's bow|新年の挨拶|しんねんのあいさつ|세배
1||world|世の中|よのなか|세상
1|🪥|washing one's face|洗顔|せんがん|세수
1||pick up, raise up|立てる|たてる|세우다
2|⏰|time|歳月|さいげつ|세월
2||sale|バーゲンセール|バーゲンセール|세일
2|🧺|detergent, cleanser|洗剤|せんざい|세제
2||car wash|洗車|せんしゃ|세차
1|🧹|washing, laundry|洗濯|せんたく|세탁
1|🧺|washing machine|洗濯機|せんたくき|세탁기
2||laundry|洗濯物|せんたくもの|세탁물
1||dry cleaner's|クリーニング屋|クリーニングや|세탁소
2||set|セット|セット|세트
1|🏛️|center|センター|センター|센터
1||three|三|さん|셋
1||third|三つ目|みっつめ|셋째
2|👗|shirt|シャツ|シャツ|셔츠
1|🐾|cow|牛|うし|소
2|💗|thoughts, feelings|所感|しょかん|소감
1|🤝|introduction|紹介|しょうかい|소개
2|🎊|blind date|ブラインドデート|ブラインドデート|소개팅
1|🥕|beef|牛肉|ぎゅうにく|소고기
2||small scale|小規模|しょうきぼ|소규모
2|🎪|small theater|小劇場|しょうげきじょう|소극장
2||passive|消極的|しょうきょくてき|소극적
1|🥕|salt|塩|しお|소금
2||salt water|塩水|しおみず|소금물
2|⛅|shower|にわか雨|にわかあめ|소나기
2|🌳|pine tree|松|まつ|소나무
2|🧑|girl|少女|しょうじょ|소녀
2|🧑|boy|少年|しょうねん|소년
2|🩺|disinfection|消毒|しょうどく|소독
2|💊|disinfectant|消毒薬|しょうどくやく|소독약
2||income|所得|しょとく|소득
1|🔊|sound, noise|音|おと|소리
2||yell, shout|叫ぶ|さけぶ|소리치다
2|🧵|sleeve|袖|そで|소매
2|💬|rumor, hearsay|噂|うわさ|소문
2||be well known, be rumored|噂が立つ|うわさがたつ|소문나다
2|💼|firefighter|消防官|しょうぼうかん|소방관
2|🏛️|fire station|消防署|しょうぼうしょ|소방서
2|🚗|fire engine, fire truck|消防車|しょうぼうしゃ|소방차
2||urine|小便|しょうべん|소변
2|💰|consumption|消費|しょうひ|소비
2|🧾|consumer|消費者|しょうひしゃ|소비자
1|📖|novel|小説|しょうせつ|소설
2|🎭|novelist|小説家|しょうせつか|소설가
2|📖|novel|小説本|しょうせつぼん|소설책
2||minority|少数|しょうすう|소수
2|🍲|sauce|ソース|ソース|소스
2|🍲|sausage|ソーセージ|ソーセージ|소시지
1|📱|news|知らせ|しらせ|소식
2||pediatrics|小児科|しょうにか|소아과
2||requirement|所要|しょよう|소요
2||useless, fruitless|無駄|むだ|소용없다
2||wish, hope|願い|ねがい|소원
2||ownership, possession|所有|しょゆう|소유
2||noise, racket|騒音|そうおん|소음
2||material|素材|そざい|소재
1|🥤|soju|焼酎|しょうちゅう|소주
1||valuable|大切|たいせつ|소중하다
2||valuably|大切に|たいせつに|소중히
2||possessions|所持品|しょじひん|소지품
1|🛋️|sofa, couch|ソファー|ソファー|소파
1|📦|package, parcel|小包|こづつみ|소포
1|🎡|trip, picnic|ピクニック|ピクニック|소풍
2||small|小型|こがた|소형
2||negligent|疎か|おろそか|소홀하다
2||digestion|消化|しょうか|소화
1|💊|digestive medicine|消化剤|しょうかざい|소화제
1||inside|中|なか|속
2|🫀|eyelashes|睫毛|まつげ|속눈썹
2||be deceived|騙される|だまされる|속다
2|🗣️|adage, old saying|ことわざ|ことわざ|속담
1||speed|速度|そくど|속도
2||true feelings|本音|ほんね|속마음
2||upset|悔しい|くやしい|속상하다
1|👗|underwear|下着|したぎ|속옷
2||deceive|騙す|だます|속이다
2||belong|属する|ぞくする|속하다
1|✋|hand|手|て|손
1|☝️|finger|指|ゆび|손가락
2||handbag, purse|ハンドバッグ|ハンドバッグ|손가방
2||hand|手|て|손길
2|🫀|fingertip|指先|ゆびさき|손끝
1|👪|granddaughter|孫娘|まごむすめ|손녀
1|🧾|visitor, caller|客|きゃく|손님
2|🫀|back of one's hand|手の甲|てのこう|손등
2|🫀|wrist|手首|てくび|손목
2||wristwatch|腕時計|うでどけい|손목시계
1|✋|palm|手の平|てのひら|손바닥
2|🫀|hands and feet|手足|てあし|손발
2|👏|clap|拍手|はくしゅ|손뼉
1||handkerchief|ハンカチ|ハンカチ|손수건
2||easy|たやすい|たやすい|손쉽다
2|👪|grandson|孫|まご|손자
2||hold hands|手をつなぐ|てをつなぐ|손잡다
2||handle, grip|取っ手|とって|손잡이
2||care, upkeep|手入れ|ていれ|손질
2|💅|fingernail|爪|つめ|손톱
2||damage|損害|そんがい|손해
2||frank, honest|率直|そっちょく|솔직하다
2||frankly, honestly|率直に|そっちょくに|솔직히
2|💪|skill, dexterity|腕前|うでまえ|솜씨
2||soar|上がる|あがる|솟다
2|🎊|farewell party|送別会|そうべつかい|송별회
2|🐾|calf|子牛|こうし|송아지
2||bunch, cluster|房|ふさ|송이
1|🍡|songpyeon (rice cake)|ソンピョン|ソンピョン|송편
2|⛏️|iron|鉄|てつ|쇠
2|🥕|beef|牛肉|ぎゅうにく|쇠고기
2|🎭|show|ショー|ショー|쇼
1|💰|shopping|ショッピング|ショッピング|쇼핑
2|🏬|shopping center|ショッピングセンター|ショッピングセンター|쇼핑센터
1||number, figure|数|かず|수
1|🧺|towel|タオル|タオル|수건
1||trouble, effort|苦労|くろう|수고
2||number of years|数年|すうねん|수년
2|💬|prattle, chatter|おしゃべり|おしゃべり|수다
2|💪|means, method|手段|しゅだん|수단
2||water supply, waterworks|水道|すいどう|수도
2||capital|首都|しゅと|수도
2||capital area|首都圏|しゅとけん|수도권
2||faucet, tap|蛇口|じゃぐち|수도꼭지
2||tap water|水道水|すいどうすい|수돗물
2||passive|受動的|じゅどうてき|수동적
2||amount, quantity|数量|すうりょう|수량
2||repair, fixing|修理|しゅうり|수리
2||repair cost|修理費|しゅうりひ|수리비
2||tens of thousands|数万|すうまん|수만
2||tens of thousands of|数万|すうまん|수만
2||numerous|数多い|かずおおい|수많다
2|🥱|sleep|睡眠|すいみん|수면
2|💊|sleeping pill|眠り薬|ねむりぐすり|수면제
2||lifespan, lifetime|寿命|じゅみょう|수명
1|🍉|watermelon|すいか|すいか|수박
2||hundreds|数百|すうひゃく|수백
2||hundreds of|数百|すうひゃく|수백
2|⚖️|investigation|捜査|そうさ|수사
2|🏛️|prime minister|首相|しゅしょう|수상
2||mending, repair|修繕|しゅうぜん|수선
2||procedure|手続き|てつづき|수속
2||riddle|なぞなぞ|なぞなぞ|수수께끼
2|💳|commission, fee|手数料|てすうりょう|수수료
1|🩺|surgery, operation|手術|しゅじゅつ|수술
2||frequently|随時|ずいじ|수시로
2||dozens|数十|すうじゅう|수십
2||dozens of|数十|すうじゅう|수십
1|📚|class, lesson|授業|じゅぎょう|수업
2||countlessly|数え切れないほど|かぞえきれないほど|수없이
1|🎡|swimming|水泳|すいえい|수영
1|👗|swimsuit, bathing suit|水着|みずぎ|수영복
1|🏊|swimming pool|プール|プール|수영장
2||demand|需要|じゅよう|수요
1|⏰|Wednesday|水曜日|すいようび|수요일
2||acceptance|受容|じゅよう|수용
2|💳|earning, income|収入|しゅうにゅう|수입
2|💰|import|輸入|ゆにゅう|수입
2||imports|輸入品|ゆにゅうひん|수입품
1|🍳|spoon and chopsticks|匙と箸|さじとはし|수저
2||modification, amendment|修正|しゅうせい|수정
2||standard, norm|水準|すいじゅん|수준
2|🎡|collection|収集|しゅうしゅう|수집
2||thousands|数千|すうせん|수천
2||thousands of|数千|すうせん|수천
1|✏️|pocket notebook|手帳|てちょう|수첩
2|💰|export|輸出|ゆしゅつ|수출
2|💳|check|小切手|こぎって|수표
2|📐|mathematics|数学|すうがく|수학
2|🤝|fulfillment, execution|遂行|すいこう|수행
2|🧑|lady|淑女|しゅくじょ|숙녀
2|🏠|lodging, staying|宿泊|しゅくはく|숙박
2|💳|room charge|宿泊費|しゅくはくひ|숙박비
2||lodging|宿|やど|숙소
2||bow, bend|うつむく|うつむく|숙이다
1|📚|homework|宿題|しゅくだい|숙제
2|⏰|moment|瞬間|しゅんかん|순간
2|⏰|momentary|瞬間的|しゅんかんてき|순간적
1|🍲|soft tofu stew|スンドゥブチゲ|スンドゥブチゲ|순두부찌개
1||order, sequence|順序|じゅんじょ|순서
2||pure|純粋|じゅんすい|순수하다
2|⏰|instant, moment|瞬く間|またたくま|순식간
2||ranking|順位|じゅんい|순위
2|😊|innocence|純真|じゅんしん|순진
2||meek, mild|おとなしい|おとなしい|순하다
1||spoon|さじ|さじ|숟가락
1|🍶|alcohol, liquor|酒|さけ|술
2|🍳|liquor bottle|酒の瓶|さけのびん|술병
2|🍽️|gathering with drinks|酒席|しゅせき|술자리
2|🍳|wineglass, wine cup|酒杯|しゅはい|술잔
1|🍺|bar, pub|飲み屋|のみや|술집
2|🥱|breath|息|いき|숨
2||hide|隠す|かくす|숨기다
2||hide|隠れる|かくれる|숨다
2|🥱|sound of breathing|息遣い|いきづかい|숨소리
2||die|息を引き取る|いきをひきとる|숨지다
1||number, figure|数字|すうじ|숫자
2|🌳|forest|森|もり|숲
2||be hoarse|嗄れる|しわがれる|쉬다
1||rest, repose|休む|やすむ|쉬다
1||breathe|呼吸する|こきゅうする|쉬다
1||fifty|五十|ごじゅう|쉰
1||easy|簡単|かんたん|쉽다
2||shush|しーっ|しーっ|쉿
2|🏬|supermarket, grocery store|スーパー|スーパー|슈퍼
1|🏬|supermarket, grocery store|スーパーマーケット|スーパーマーケット|슈퍼마켓
2||Buddhist monk|和尚|おしょう|스님
1||twenty|二十|にじゅう|스무
1||twenty|二十|にじゅう|스물
1||oneself|自ら|みずから|스스로
1||by oneself, for oneself|自ら|みずから|스스로
1|👗|sweater|セーター|セーター|스웨터
2|🧺|switch|スイッチ|スイッチ|스위치
2||brush past|かすめる|かすめる|스치다
1||scarf|スカーフ|スカーフ|스카프
2|👗|skirt|スカート|スカート|스커트
1||skate|スケート|スケート|스케이트
2||schedule|スケジュール|スケジュール|스케줄
1||ski|スキー|スキー|스키
1|⛷️|ski resort|スキー場|スキーじょう|스키장
1||star|スター|スター|스타
2||style|スタイル|スタイル|스타일
2|👗|stockings, pantyhose|ストッキング|ストッキング|스타킹
2|🎪|studio|スタジオ|スタジオ|스튜디오
1||stress|ストレス|ストレス|스트레스
1|🍲|spaghetti|スパゲッティ|スパゲッティ|스파게티
1|🎡|sports|スポーツ|スポーツ|스포츠
2||slipper|スリッパ|スリッパ|슬리퍼
2||stealthily, secretly|こっそり|こっそり|슬쩍
1||be sad|悲しむ|かなしむ|슬퍼하다
1||sad|悲しい|かなしい|슬프다
1|💗|sadness, sorrow|悲しみ|かなしみ|슬픔
1|🪥|habit|習慣|しゅうかん|습관
2|⛅|moisture, humidity|湿気|しっけ|습기
2|⛅|humidity|湿度|しつど|습도
2||damp, humid|湿っぽい|しめっぽい|습하다
2||passenger|乗客|じょうきゃく|승객
2|🤝|approval, consent|承諾|しょうだく|승낙
2|🏆|victory|勝利|しょうり|승리
2|💼|crew member|乗務員|じょうむいん|승무원
2|🚗|car|乗用車|じょうようしゃ|승용차
2|🏢|promotion, advancement|昇進|しょうしん|승진
2|🚌|riding, boarding|乗車|じょうしゃ|승차
2||ticket|乗車券|じょうしゃけん|승차권
2||victory or defeat|勝敗|しょうはい|승패
1|⏰|o'clock, hour|時|じ|시
2|📖|poem, poetry|詩|し|시
2|⏰|time, hour|時刻|じこく|시각
2||viewpoint, perspective|視角|しかく|시각
1||time|時間|じかん|시간
1|📚|schedule|時間表|じかんひょう|시간표
1|⏰|clock, watch|時計|とけい|시계
1||rural area, countryside|田舎|いなか|시골
2|🥬|spinach|ほうれん草|ほうれんそう|시금치
2|⏰|time, period|時期|じき|시기
1||loud|うるさい|うるさい|시끄럽다
1||downtown|市内|しない|시내
2|🚗|intra-city bus|市内バス|しないバス|시내버스
1|😋|sour|酸っぱい|すっぱい|시다
2||be harassed|悩まされる|なやまされる|시달리다
2|⏰|period|時代|じだい|시대
2||husband's family home|夫の実家|おっとのじっか|시댁
2||try, attempt|試み|こころみ|시도
2||wilt|しおれる|しおれる|시들다
2||compact disc|シーディー|シーディー|시디
2|👁️|eyesight, vision|視力|しりょく|시력
2||series|シリーズ|シリーズ|시리즈
2||cement|セメント|セメント|시멘트
1|🏛️|citizen|市民|しみん|시민
2|👪|parents-in-law|義理の両親|ぎりのりょうしん|시부모
2||eyes, gaze|視線|しせん|시선
2|🏠|facility, installation|施設|しせつ|시설
2||system|システム|システム|시스템
2|👪|father-in-law|舅|しゅうと|시아버지
2||visibility, sight|視野|しや|시야
1|👪|mother-in-law|姑|しゅうとめ|시어머니
2||suburbs|市外|しがい|시외
2|🚗|intercity bus|市外バス|しがいバス|시외버스
1||cool|涼しい|すずしい|시원하다
1||October|十月|じゅうがつ|시월
2|🎭|poet|詩人|しじん|시인
2|⏰|time, period|時日|じじつ|시일
1||start, beginning|始まり|はじまり|시작
2|🏛️|mayor|市長|しちょう|시장
1|🏬|market|市場|いちば|시장
2|⏰|days, the time|時代|じだい|시절
2|⏰|point in time|時点|じてん|시점
2|🏬|market|市中|しちゅう|시중
2||husband's home|夫の実家|おっとのじっか|시집
2|📖|poetic works|詩集|ししゅう|시집
2||get married|嫁入りする|よめいりする|시집가다
1|🏛️|city hall|市役所|しやくしょ|시청
2|🎭|watching|視聴|しちょう|시청
2|🎭|television ratings|視聴率|しちょうりつ|시청률
2|🎭|viewer|視聴者|しちょうしゃ|시청자
1||order|させる|させる|시키다
2|🏆|match, game|試合|しあい|시합
2|⚖️|carrying out|施行|しこう|시행
1|📚|test, exam|試験|しけん|시험
2|✏️|test paper|試験用紙|しけんようし|시험지
1|👪|family member|家族|かぞく|식구
2|🍳|dishes, tableware|食器|しょっき|식기
1||cool, cool down|冷める|さめる|식다
1|🍽️|cafeteria, restaurant|食堂|しょくどう|식당
2|🏬|restaurant street|レストラン街|レストランがい|식당가
2|🥕|food|食糧|しょくりょう|식량
2|🥕|food|食料品|しょくりょうひん|식료품
2|🌳|plant|植物|しょくぶつ|식물
2|💳|food expenses|食費|しょくひ|식비
1|🍞|sliced bread|食パン|しょくパン|식빵
1|🍳|meal|食事|しょくじ|식사
2|🍳|portion of food|食事量|しょくじりょう|식사량
2|👀|appetite|食欲|しょくよく|식욕
2|🥕|cooking oil|食用油|しょくようあぶら|식용유
2|🤒|food poisoning|食中毒|しょくちゅうどく|식중독
1|🥕|vinegar|酢|す|식초
1|🧺|dining table|食卓|しょくたく|식탁
1|🥕|food|食品|しょくひん|식품
2|🏬|grocery store|食品店|しょくひんてん|식품점
2|⏰|after a meal|食後|しょくご|식후
2||cool down|冷ます|さます|식히다
2||shoes, footwear|履き物|はきもの|신
2|👀|nerve|神経|しんけい|신경
2|⚖️|declaration|届け|とどけ|신고
2||amazing, marvelous|不思議|ふしぎ|신기하다
2||excited|わくわくする|わくわくする|신나다
2||belief, faith|信念|しんねん|신념
1||put on, wear|履く|はく|신다
1|🎉|bridegroom|花婿|はなむこ|신랑
2|😋|sourness|酸味|さんみ|신맛
1|📰|newspaper|新聞|しんぶん|신문
2|🏢|newspaper publishing company|新聞社|しんぶんしゃ|신문사
2|📰|newspaper|新聞紙|しんぶんし|신문지
1||shoes, footwear|履き物|はきもの|신발
2||Father, Catholic priest|神父|しんぷ|신부
1|🎉|bride|花嫁|はなよめ|신부
2||status, rank|身分|みぶん|신분
1||identification card|身分証|みぶんしょう|신분증
2||mystery|神秘|しんぴ|신비
2|🧑|gentleman|紳士|しんし|신사
2||new product|新商品|しんしょうひん|신상품
1||fresh|新鮮|しんせん|신선하다
2||circumstances, condition|身の上|みのうえ|신세
2||new generation|新世代|しんせだい|신세대
2||faith, religious belief|信仰|しんこう|신앙
2||confidence, trust|信用|しんよう|신용
2|🏢|newcomer|新人|しんじん|신입
2|🧑‍🏫|freshman|新入生|しんにゅうせい|신입생
2||new product|新製品|しんせいひん|신제품
2|🙂|caution, prudence|慎重|しんちょう|신중
1|🤝|application|申請|しんせい|신청
2||application form|申請書|しんせいしょ|신청서
2|🫀|body|身体|しんたい|신체
2||physical|身体的|しんたいてき|신체적
1|📱|signal|信号|しんごう|신호
1|🚦|traffic light|信号|しんごう|신호등
2|🌱|new marriage|新婚|しんこん|신혼
2|🌱|newly-married couple|新婚夫婦|しんこんふうふ|신혼부부
1|🎡|honeymoon|新婚旅行|しんこんりょこう|신혼여행
2|🏮|myth, mythology|神話|しんわ|신화
1||load, lade|載せる|のせる|싣다
2||thread|糸|いと|실
2|🧠|lifelike feeling|実感|じっかん|실감
2||interior of a room, indoor|室内|しつない|실내
2|💪|ability, capability|実力|じつりょく|실력
1|🤝|rudeness, impoliteness|失礼|しつれい|실례
2||example, instance|実例|じつれい|실례
2||be loaded, be laded|載せられる|のせられる|실리다
2|💗|disappointment|失望|しつぼう|실망
1||mistake|ミス|ミス|실수
2|📚|on-the-job training|実習|じっしゅう|실습
2||execution, operation|実施|じっし|실시
2|🏢|unemployment|失業|しつぎょう|실업
2||practical|実用的|じつようてき|실용적
2||in fact, to speak honestly|実は|じつは|실은
2|👔|section chief|室長|しつちょう|실장
2||truth, actual state|実際|じっさい|실제
2||really, actually|実際|じっさい|실제
2||actually|実際に|じっさいに|실제로
2||disappearance, missing|失踪|しっそう|실종
2||practice, action|実践|じっせん|실천
2||substance, entity|実体|じったい|실체
2||to one's satisfaction|思う存分|おもうぞんぶん|실컷
1|🌱|failure|失敗|しっぱい|실패
2|🔬|experiment|実験|じっけん|실험
2||realization|実現|じつげん|실현
1||disgusting, distasteful|嫌|いや|싫다
1||hate, dislike|嫌がる|いやがる|싫어하다
2|💗|boredom, weariness|飽き|あき|싫증
2||serious, grave|深刻|しんこく|심각하다
1||plant|植える|うえる|심다
2|💗|mentality|心理|しんり|심리
2|💗|psychological|心理的|しんりてき|심리적
2||mental|心理的|しんりてき|심리적
2|🧹|errand|お使い|おつかい|심부름
2|📚|examination, evaluation|審査|しんさ|심사
1||bored|退屈|たいくつ|심심하다
2|🫁|heart|心臓|しんぞう|심장
2|💗|feeling, thought|心情|しんじょう|심정
2||even|さらに|さらに|심지어
2|💼|referee, umpire|審判|しんぱん|심판
1||severe, harsh|ひどい|ひどい|심하다
1||ten|十|じゅう|십
1||hundred thousand|十万|じゅうまん|십만
1|⏰|December|十二月|じゅうにがつ|십이월
1|⏰|November|十一月|じゅういちがつ|십일월
1|😋|not salty, flat|薄い|うすい|싱겁다
2||fresh|みずみずしい|みずみずしい|싱싱하다
2||cheap thing|安物|やすもの|싸구려
1||wrap|包む|つつむ|싸다
1||cheap|安い|やすい|싸다
1||fight, quarrel|喧嘩する|けんかする|싸우다
2||fight, quarrel|喧嘩|けんか|싸움
2||be wrapped|包まれる|つつまれる|싸이다
2|💳|low price|安値|やすね|싼값
1|🌾|rice|米|こめ|쌀
1||chilly, rather cold|肌寒い|はださむい|쌀쌀하다
2||pair|対|つい|쌍
2|🧑|twin|双子|ふたご|쌍둥이
1||pile, heap|積む|つむ|쌓다
2||be piled up, be heaped|積もる|つもる|쌓이다
2||exceedingly, greatly|結構|けっこう|썩
2||decay, rot|腐る|くさる|썩다
1||slice, cut|切る|きる|썰다
2||chilly|冷ややか|ひややか|썰렁하다
2||shoot|撃つ|うつ|쏘다
2||pour, spill|こぼす|こぼす|쏟다
2||spill|こぼれる|こぼれる|쏟아지다
2||expose oneself|当たる|あたる|쐬다
2||ache|ずきずきする|ずきずきする|쑤시다
2||awkward, shy|照れ臭い|てれくさい|쑥스럽다
2|📚|writing|書き取り|かきとり|쓰기
1||write|書く|かく|쓰다
1||wear, put on|かぶる|かぶる|쓰다
1||use, work with|使う|つかう|쓰다
1|😋|bitter|苦い|にがい|쓰다
2||stroke, pet|撫でる|なでる|쓰다듬다
2||fall, collapse|倒れる|たおれる|쓰러지다
1|🧹|rubbish, trash|ごみ|ごみ|쓰레기
1|🧺|trash can|ごみ箱|ごみばこ|쓰레기통
2||be written|書かれる|かかれる|쓰이다
2|😋|bitter taste|にがみ|にがみ|쓴맛
2||sweep|掃く|はく|쓸다
2||needless, useless|無駄|むだ|쓸데없다
2||needlessly, uselessly|無駄に|むだに|쓸데없이
2||lonesome, solitary|寂しい|さびしい|쓸쓸하다
2||put something on, cover|かぶせる|かぶせる|씌우다
2|🌿|seed|種|たね|씨
2|🤼|Korean wrestling|シルム|シルム|씨름
2|🌿|seed|種|たね|씨앗
2||brave, spirited|たくましい|たくましい|씩씩하다
1||chew, masticate|噛む|かむ|씹다
2||be washed, be cleaned|洗われる|あらわれる|씻기다
1||wash|洗う|あらう|씻다
1||oh, ah|ああ|ああ|아
2|🧑|baby|赤ちゃん|あかちゃん|아가
1|🧑|young lady, Miss|お嬢さん|おじょうさん|아가씨
1|🧑|baby|赤ん坊|あかんぼう|아기
1|⏰|a moment ago|さっき|さっき|아까
1||a little while ago|さっき|さっき|아까
2||regrettable|惜しい|おしい|아깝다
2||save, cut back on|惜しむ|おしむ|아끼다
1|💼|announcer|アナウンサー|アナウンサー|아나운서
1|👪|wife|妻|つま|아내
2||no, nope|いや|いや|아냐
1||no, nope|いや|いや|아니
1||not|ではない|ではない|아니다
1||no, no sir|いいえ|いいえ|아니요
2|🧑|child|児童|じどう|아동
2|👪|your son|御子息|ごしそく|아드님
1|👪|son|息子|むすこ|아들
1||bottom, lower part|下|した|아래
1||lower part, downward|下の方|したのほう|아래쪽
2||downstairs|下の階|したのかい|아래층
2|🫂|subordinate, junior|目下|めした|아랫사람
2||downstairs neighbor|下の階の家|したのかいのいえ|아랫집
1|💰|part-time job, side job|アルバイト|アルバイト|아르바이트
1||beautiful, pretty|美しい|うつくしい|아름답다
1||maybe, likely|多分|たぶん|아마
2||maybe, likely|多分|たぶん|아마도
1||anybody, anyone|誰|だれ|아무
1||any|どの|どの|아무
2||so-and-so|某|なにがし|아무개
1||anything|何|なに|아무것
2||probably, after all|どうやら|どうやら|아무래도
2||any, no|何等の|なんらの|아무런
1||no matter how|いくら|いくら|아무리
2||in any case, anyway|とにかく|とにかく|아무튼
1||father|お父様|おとうさま|아버님
1|👪|father, male parent|父|ちち|아버지
1|👪|dad, daddy|パパ|パパ|아빠
2|💗|frustration, regret|未練|みれん|아쉬움
2||regrettable|残念だ|ざんねんだ|아쉽다
2||Asia|アジア|アジア|아시아
2||from the outset|初めから|はじめから|아예
2||also, besides|合わせて|あわせて|아울러
1|🧑|child, kid|子|こ|아이
2||oh my|あらまあ|あらまあ|아이고
2||idea|アイデア|アイデア|아이디어
1|🍲|ice cream|アイスクリーム|アイスクリーム|아이스크림
1|🧑|mister|おじさん|おじさん|아저씨
1||very, so|非常に|ひじょうに|아주
1|🧑|ma'am|おばさん|おばさん|아주머니
1|🧑|ma'am, auntie|おばさん|おばさん|아줌마
1||yet, still|まだ|まだ|아직
1||morning|朝|あさ|아침
2|🍲|breakfast|朝ご飯|あさごはん|아침밥
2|⏰|morning and evening|朝夕|あさゆう|아침저녁
1|🏢|apartment|マンション|マンション|아파트
1||hurting, aching|痛い|いたい|아프다
2||Africa|アフリカ|アフリカ|아프리카
2||pain, ache|痛み|いたみ|아픔
2||aha|ああ|ああ|아하
1||nine|九つ|ここのつ|아홉
2||ninth|九つ目|ここのつめ|아홉째
1||ninety|九十|きゅうじゅう|아흔
1|🎻|musical instrument|楽器|がっき|악기
2||nightmare, bad dream|悪夢|あくむ|악몽
2|🤝|handshake|握手|あくしゅ|악수
2||odor, stink|悪臭|あくしゅう|악취
2||aggravation, worsening|悪化|あっか|악화
1||inside|中|なか|안
1|⛅|fog, mist|霧|きり|안개
1||glasses, spectacles|めがね|めがね|안경
2|🏥|ophthalmology|眼科|がんか|안과
2||be in another person's arms|抱かれる|だかれる|안기다
1|🤝|guidance, information|案内|あんない|안내
1|✉️|letter of notice, notice|案内文|あんないぶん|안내문
2||handbook|案内書|あんないしょ|안내서
2|🤝|information desk|案内所|あんないじょ|안내소
2|💼|guide, docent|案内員|あんないいん|안내원
2||notice board|案内板|あんないばん|안내판
1||hello, hi|こんにちは|こんにちは|안녕
1||safely, in peace|お元気で|おげんきで|안녕히
1||embrace, hug|抱く|だく|안다
1||fail, not go well|できない|できない|안되다
2||pitiful, poor|気の毒|きのどく|안되다
2|🏠|main bedroom|奥の部屋|おくのへや|안방
2|🤝|news, regards|安否|あんぴ|안부
2||complexion|顔色|かおいろ|안색
2|💗|relief, peace of mind|安心|あんしん|안심
2|💊|eyewash, eyewater|目薬|めぐすり|안약
1|🚌|safety|安全|あんぜん|안전
2|🚌|safety belt|シートベルト|シートベルト|안전띠
2|💗|stability, equilibrium|安定|あんてい|안정
2|🍲|snack eaten with drinks|酒の肴|さけのさかな|안주
1||the inside, the interior|内側|うちがわ|안쪽
2||feel sorry|哀れに思う|あわれにおもう|안타까워하다
2||feeling sorry|哀れ|あわれ|안타깝다
2||inside and outside|内外|うちそと|안팎
1||sit, be seated|座る|すわる|앉다
2||seat|座らせる|すわらせる|앉히다
2||do not|しない|しない|않다
2||egg, spawn|卵|たまご|알
1||know, understand|知る|しる|알다
2|🤒|allergy|アレルギー|アレルギー|알레르기
2||become known|知らされる|しらされる|알려지다
1||inform, tell|知らせる|しらせる|알리다
1||appropriate, proper|ちょうどいい|ちょうどいい|알맞다
2||find out|探り出す|さぐりだす|알아내다
2||understand (hearing)|聞き取る|ききとる|알아듣다
2||guess correctly|当てる|あてる|알아맞히다
1||investigate, examine|調べる|しらべる|알아보다
2||appreciate, recognize|認める|みとめる|알아주다
2||substantial|充実した|じゅうじつした|알차다
2||be sick, suffer|患う|わずらう|앓다
2|🤒|cancer, tumor|がん|がん|암
2|📚|learning by heart|暗記|あんき|암기
2||pressure|圧力|あつりょく|압력
2||eek, yikes|あっ|あっ|앗
1||front|前|まえ|앞
2|🚉|front path|前の通り|まえのとおり|앞길
2|⏰|future, days to come|将来|しょうらい|앞날
2||have something ahead|控える|ひかえる|앞두다
2||front and back|前後|ぜんご|앞뒤
2|💇|bangs|前髪|まえがみ|앞머리
2||offshore waters|近海|きんかい|앞바다
2||before, earlier|先立って|さきだって|앞서
2||go ahead, head|先立つ|さきだつ|앞서다
2||make someone go ahead|先立たせる|さきだたせる|앞세우다
2||be at the head|先頭に立つ|せんとうにたつ|앞장서다
2||house in the front|前の家|まえのいえ|앞집
1||front, forward|前の方|まえのほう|앞쪽
1|🧑|child, kid|子|こ|애
2||try hard|骨折る|ほねおる|애쓰다
2|🐾|pet|ペット|ペット|애완동물
1|🫂|lover, one's beloved|恋人|こいびと|애인
2|💗|love, affection|愛情|あいじょう|애정
2||accessories|アクセサリー|アクセサリー|액세서리
2|💳|sum, amount|金額|きんがく|액수
2|🖼️|picture frame|額縁|がくぶち|액자
1||album, photo album|アルバム|アルバム|앨범
1||hey|おい|おい|야
2|⏰|night|夜間|やかん|야간
2||night view, nightscape|夜景|やけい|야경
1|🎡|baseball|野球|やきゅう|야구
2|🏢|working overtime|残業|ざんぎょう|야근
2|💬|uproar, tumult|大騒ぎ|おおさわぎ|야단
2||meow|ニャー|ニャー|야옹
2||field|野外|やがい|야외
1|🥬|vegetable|野菜|やさい|야채
2||erotic, racy|色っぽい|いろっぽい|야하다
1|💊|medicine, medication|薬|くすり|약
1||about, approximately|約|やく|약
1||little, bit|若干|じゃっかん|약간
1||a little, a bit|若干|じゃっかん|약간
1|🏥|pharmacy|薬局|やっきょく|약국
2||rough map|略図|りゃくず|약도
1|💼|pharmacist|薬剤師|やくざいし|약사
1|🤝|promise, appointment|約束|やくそく|약속
2||weakness, shortcoming|弱点|じゃくてん|약점
2||medicine, drug|薬品|やくひん|약품
1||weak|弱い|よわい|약하다
2|🎉|engagement, betrothal|婚約|こんやく|약혼
2|🎉|fiancee, bride-to-be|婚約者|こんやくしゃ|약혼녀
2|🎉|fiance, fiancee|婚約者|こんやくしゃ|약혼자
1||thin|薄い|うすい|얇다
2|🙂|meekness|大人しさ|おとなしさ|얌전
2|🐾|sheep|羊|ひつじ|양
2||quantity, amount|量|りょう|양
2|🏛️|both countries|両国|りょうこく|양국
2|🥕|seasoning|味付け|あじつけ|양념
2|⏰|solar calendar|陽暦|ようれき|양력
1||sock|靴下|くつした|양말
2|🥬|cabbage|キャベツ|キャベツ|양배추
2|🤝|concession, yielding|譲歩|じょうほ|양보
1|👗|suit|スーツ|スーツ|양복
2||parasol|日傘|ひがさ|양산
1|🍲|western food|洋食|ようしょく|양식
2||mode, form|様式|ようしき|양식
2|💗|conscience|良心|りょうしん|양심
2||both sides|両側|りょうがわ|양옆
2||both sides, both parties|両側|りょうがわ|양쪽
1|🪥|brushing teeth|歯磨き|はみがき|양치질
2|🥬|onion|玉葱|たまねぎ|양파
2||shallow|浅い|あさい|얕다
1|💬|story|話|はなし|얘기
1||oh, uh|あっ|あっ|어
2||be dislocated|外れる|はずれる|어긋나다
2||break, infringe|破る|やぶる|어기다
1|🫀|shoulder|肩|かた|어깨
1||which|どの|どの|어느
2||already, so soon|いつの間にか|いつのまにか|어느덧
2||already, so soon|いつの間にか|いつのまにか|어느새
2||darkness, dark|暗がり|くらがり|어둠
1||dark, dim|暗い|くらい|어둡다
1||where|どこ|どこ|어디
1||how (is it)|どうだ|どうだ|어떠하다
1||what|どんな|どんな|어떤
1||how (is it)|どうだ|どうだ|어떻다
2|💗|difficulty, trouble|困難|こんなん|어려움
2||be uncomfortable with|気兼ねする|きがねする|어려워하다
1||difficult, challenging|難しい|むずかしい|어렵다
2|🧑|elder, senior|ご年配の方|ごねんぱいのかた|어르신
1|🧑|adult|大人|おとな|어른
1||young|幼い|おさない|어리다
2||silly, stupid|愚か|おろか|어리석다
1|🧑|child, kid|子供|こども|어린아이
2|🧑|child, kid|子供|こども|어린애
1|🧑|children, kids|児童|じどう|어린이
2||oh my|あら|あら|어머
1|👪|mother|母|はは|어머니
1|👪|mother|お母様|おかあさま|어머님
2||awkward, embarrassing|気まずい|きまずい|어색하다
1||quickly|早く|はやく|어서
1||suit, go well with|似合う|にあう|어울리다
2|⏰|yesterday|昨日|きのう|어저께
1|⏰|yesterday|昨日|きのう|어제
1|⏰|last night|昨夜|ゆうべ|어젯밤
2||dizzy|めまいがする|めまいがする|어지럽다
2||anyway, anyhow|とにかく|とにかく|어쨌든
2||accidentally, by chance|たまたま|たまたま|어쩌다
2||maybe, perhaps|もしかすると|もしかすると|어쩌면
2||somehow|なぜか|なぜか|어쩐지
2||so|どんなに|どんなに|어찌나
2||do what, how to do|どうする|どうする|어찌하다
2||in any case, after all|どうせ|どうせ|어차피
2|🗣️|vocabulary, stock of words|語彙|ごい|어휘
2||argh, augh|ああ|ああ|어휴
1||hundred million|億|おく|억
2|🗣️|intonation, accent|イントネーション|イントネーション|억양
2||unfair, wronged|悔しい|くやしい|억울하다
2||reluctantly, forcibly|無理に|むりに|억지로
2|💬|mentioning, referring|言及|げんきゅう|언급
1|👪|older sister|お姉さん|おねえさん|언니
2|⛰️|hill, slope|丘|おか|언덕
2|📺|press, media|マスコミ|マスコミ|언론
1|🗣️|language|言語|げんご|언어
1||when, what time|いつ|いつ|언제
1||when, at what time|いつ|いつ|언제
1||always, all the time|いつも|いつも|언제나
2||someday|何時か|いつか|언젠가
2||place, lay|載せる|のせる|얹다
1||get, receive|もらう|もらう|얻다
2||get treated (food)|おごってもらう|おごってもらう|얻어먹다
1|🫀|face|顔|かお|얼굴
1||freeze|凍る|こおる|얼다
2||stain, spot|染み|しみ|얼룩
2||quickly, immediately|すぐ|すぐ|얼른
2||freeze|凍らせる|こおらせる|얼리다
1||how much|いくら|いくら|얼마
2|⏰|some, somewhat|幾らか|いくらか|얼마간
1||how|どんなに|どんなに|얼마나
1|🧊|ice|氷|こおり|얼음
2||strictness|厳格|げんかく|엄격
1|👪|mom|ママ|ママ|엄마
2||solemn, grave|厳粛|げんしゅく|엄숙하다
2||enormous, colossal|甚だしい|はなはだしい|엄청나다
2|🏬|industry, business circles|業界|ぎょうかい|업계
2||carry on back|背負う|せおう|업다
2|🏢|work, task|業務|ぎょうむ|업무
2||achievement|業績|ぎょうせき|업적
2|🏬|company, business entity|会社|かいしゃ|업체
1||not exist, not have|ない|ない|없다
2||eliminate, get rid of|なくす|なくす|없애다
2||be gone, disappear|なくなる|なくなる|없어지다
2||without|無く|なく|없이
1|🫀|butt, buttocks|尻|しり|엉덩이
2||odd, absurd|とんでもない|とんでもない|엉뚱하다
2||mess, disaster|台無し|だいなし|엉망
2||nonsense, absurdity|でたらめ|でたらめ|엉터리
2|⏰|a few days ago|数日前|すうじつまえ|엊그제
2||some time ago|数日前|すうじつまえ|엊그제
2||lie on one's belly|伏せる|ふせる|엎드리다
2||energy, power|エネルギー|エネルギー|에너지
2|🏠|escalator|エスカレーター|エスカレーター|에스컬레이터
1|❄️|air conditioner|エアコン|エアコン|에어컨
1|🏠|elevator|エレベーター|エレベーター|엘리베이터
2|🎡|leisure, spare time|余暇|よか|여가
2||conditions|条件|じょうけん|여건
2|🏫|girls' high school|女子高|じょしこう|여고
2||inn|旅館|りょかん|여관
1||passport|旅券|りょけん|여권
1||here, this|ここ|ここ|여기
2||regard, think|思う|おもう|여기다
1||here and there|あちこち|あちこち|여기저기
1||eight|八|はち|여덟
2||eighth|八つ目|やっつめ|여덟째
1|👪|younger sister|妹|いもうと|여동생
2|🤒|acne|にきび|にきび|여드름
1||eighty|八十|はちじゅう|여든
1||several, many|幾つかの|いくつかの|여러
1||everyone, everybody|皆さん|みなさん|여러분
2||many, several|多数|たすう|여럿
1|⏰|summer|夏|なつ|여름
2|⏰|summer, summertime|夏|なつ|여름철
2|⏰|summer vacation|夏休み|なつやすみ|여름휴가
2||honey, dear|あなた|あなた|여보
1||hello, hi|もしもし|もしもし|여보세요
1||six|六|ろく|여섯
2||sixth|六つ目|むっつめ|여섯째
1|🧑|woman|女性|じょせい|여성
2||relaxed, easygoing|余裕がある|よゆうがある|여유롭다
2|🧑|woman, lady|女子|じょし|여인
1|🧑|woman|女|おんな|여자
2||still, as before|相変わらず|あいかわらず|여전히
2||ask politely|伺う|うかがう|여쭈다
1||ask politely|伺う|うかがう|여쭙다
1|🧑‍🎓|female student|女学生|じょがくせい|여학생
1|🎡|travel, trip|旅行|りょこう|여행
2|💼|professional traveler|旅行家|りょこうか|여행가
1|🏢|travel agency|旅行代理店|りょこうだいりてん|여행사
1|🎢|travel destination|旅行先|りょこうさき|여행지
1|🚉|station, stop|駅|えき|역
1|📜|history|歴史|れきし|역사
2|💼|historian|歴史家|れきしか|역사가
2||in history|歴史上|れきしじょう|역사상
2||historical|歴史的|れきしてき|역사적
2||historic|歴史的|れきしてき|역사적
1||also, as well|また|また|역시
2||role, part|役割|やくわり|역할
2||weave, braid|編む|あむ|엮다
2|⏰|year|年|ねん|연
2|⏰|annual, yearly|年間|ねんかん|연간
1|📱|connection|連結|れんけつ|연결
2|💊|ointment|軟膏|なんこう|연고
2||relation, connection|関連|かんれん|연관
2|🔬|research, study|研究|けんきゅう|연구
2|🏫|research institute|研究所|けんきゅうしょ|연구소
2|🏫|laboratory, office|研究室|けんきゅうしつ|연구실
2|💼|researcher|研究員|けんきゅういん|연구원
2|🏫|institute|研究所|けんきゅうしょ|연구원
2|🧑‍🏫|researcher|研究者|けんきゅうしゃ|연구자
1|🎤|play, drama|演劇|えんげき|연극
2||delay, postponement|延期|えんき|연기
2||smoke|煙|けむり|연기
2||acting, performance|演技|えんぎ|연기
2|🎭|actor, actress|俳優|はいゆう|연기자
2|⏰|year|年度|ねんど|연도
2|🎨|yellowish green|黄緑|きみどり|연두색
1|📞|contact|連絡|れんらく|연락
1||contact information|連絡先|れんらくさき|연락처
2||age|年齢|ねんれい|연령
1|⏰|end of the year|年末|ねんまつ|연말
2|⛰️|pond|池|いけ|연못
2|💳|annual salary|年俸|ねんぽう|연봉
2|💬|speech, address|演説|えんぜつ|연설
1||age|お歳|おとし|연세
2||continuity|連続|れんぞく|연속
1|📚|practice|練習|れんしゅう|연습
2|🌱|romance, courtship|恋愛|れんあい|연애
1|🎭|entertainer|芸能人|げいのうじん|연예인
2|🫂|lover, sweetheart|恋人|こいびと|연인
2||extension, prolongation|延長|えんちょう|연장
2|🎻|musical performance|演奏|えんそう|연주
2|🎪|concert, recital|演奏会|えんそうかい|연주회
2||overdue, arrearage|滞納|たいのう|연체
2|💳|late fee|延滞金|えんたいきん|연체료
2||production, direction|演出|えんしゅつ|연출
2||briquet|練炭|れんたん|연탄
1|✏️|pencil|鉛筆|えんぴつ|연필
2||soft, tender|柔らかい|やわらかい|연하다
2||union, association|連合|れんごう|연합
1|⏰|consecutive holidays|連休|れんきゅう|연휴
1||ten|十|とお|열
1|🤒|fever|熱|ねつ|열
2||heat, hotness|熱気|ねっき|열기
1||open, unlock|開ける|あける|열다
2||open, be opened|開く|あく|열리다
2|🌿|fruit, berry|実|み|열매
1|🧺|key|鍵|かぎ|열쇠
2||key ring|キーホルダー|キーホルダー|열쇠고리
1||hard, diligently|一生懸命に|いっしょうけんめいに|열심히
2|🙂|passion|情熱|じょうねつ|열정
2|🙂|absorption, immersion|熱中|ねっちゅう|열중
2||tenth|十番目|じゅうばんめ|열째
1|🚆|train|列車|れっしゃ|열차
1|⏰|ten days|十日|とおか|열흘
2|💅|dyeing|染色|せんしょく|염색
1|✉️|postcard|はがき|はがき|엽서
2||peep, look furtively|盗み見る|ぬすみみる|엿보다
2||not in the least|全く|まったく|영
1||zero|零|れい|영
1||England|イギリス|イギリス|영국
2||clever, bright|利口|りこう|영리하다
2|📺|picture, image|映像|えいぞう|영상
1|💳|receipt|領収書|りょうしゅうしょ|영수증
2||nutrition, nutrient|栄養|えいよう|영양
2|💊|nutritional supplements|栄養剤|えいようざい|영양제
1|🗣️|English|英語|えいご|영어
2|🏢|business|営業|えいぎょう|영업
2||territory, domain|領域|りょういき|영역
2|🧑|hero|英雄|えいゆう|영웅
2|⏰|eternity|永遠|えいえん|영원
2||eternally, everlastingly|永遠に|えいえんに|영원히
1||temperature below zero|零下|れいか|영하
2||influence|影響|えいきょう|영향
2||power of influence|影響力|えいきょうりょく|영향력
2||soul, spirit|霊|れい|영혼
1|🎤|film, movie|映画|えいが|영화
2|🎭|movie director|映画監督|えいがかんとく|영화감독
1|🎪|movie theater|映画館|えいがかん|영화관
1|🎭|film actor, movie actress|映画俳優|えいがはいゆう|영화배우
1||side|横|よこ|옆
1||house next door|隣の家|となりのいえ|옆집
2|⏰|old times|昔|むかし|예
1||yes sir, yes ma'am|はい|はい|예
2||example|例|れい|예
2|🤝|politeness, courtesy|礼|れい|예
2|🧠|premonition, presage|予感|よかん|예감
2||previous notice|予告|よこく|예고
2|💰|deposit, making a deposit|預金|よきん|예금
1|🎫|advance booking|前売り|まえうり|예매
2||prevention|予防|よぼう|예방
2|⛅|forecast|予報|よほう|예보
2||reserve, stock|予備|よび|예비
1||pretty, beautiful|綺麗|きれい|예쁘다
2|💳|budget|予算|よさん|예산
2|🧠|forecast, expectation|予想|よそう|예상
2||preliminary contest|予選|よせん|예선
1||sixty|六十|ろくじゅう|예순
1|🖼️|art|芸術|げいじゅつ|예술
2|🎭|artist|芸術家|げいじゅつか|예술가
2||artistic|芸術的|げいじゅつてき|예술적
1|📚|studying in advance|予習|よしゅう|예습
2|🎉|ceremony hall|式場|しきじょう|예식장
1|🎡|reservation, booking|予約|よやく|예약
2||exception|例外|れいがい|예외
2|🤝|courtesy, manners|礼儀|れいぎ|예의
2|🤝|courtesy, manners|礼節|れいせつ|예절
2||plan, expectation|予定|よてい|예정
2|🧠|prediction|予測|よそく|예측
2||for instance, such as|例えば|たとえば|예컨대
1||old, ancient|昔の|むかしの|옛
1|⏰|past, ancient times|昔|むかし|옛날
2|💬|old story|昔話|むかしばなし|옛날이야기
2||oh, ah|ああ|ああ|오
1||five|五|ご|오
2||come and go|行き来する|いききする|오가다
1|⏰|today|今日|きょう|오늘
2|⏰|today, these days|今日|こんにち|오늘날
1||come|来る|くる|오다
2|🎡|entertainment|娯楽|ごらく|오락
2|🎮|game arcade|ゲームセンター|ゲームセンター|오락실
1||long|長く|ながく|오래
1|⏰|after a long time|久しぶり|ひさしぶり|오래간만
2||long|長く|ながく|오래도록
1||old, long-standing|古い|ふるい|오래되다
2||for a long time|長く|ながく|오래오래
2||long|長い|ながい|오랜
1|⏰|after a long time|久しぶり|ひさしぶり|오랜만
1|⏰|for ages|長い間|ながいあいだ|오랫동안
1|🍊|orange|オレンジ|オレンジ|오렌지
2||solely, exclusively|もっぱら|もっぱら|오로지
2||go up and down|上下する|じょうげする|오르내리다
1||go up, get on|上る|のぼる|오르다
2|🫀|right foot|右足|みぎあし|오른발
1|🫀|right hand|右手|みぎて|오른손
1||right|右|みぎ|오른쪽
2||right|右|みぎ|오른편
2|🐾|duck|かも|かも|오리
1|👪|elder brother|お兄さん|おにいさん|오빠
1||fifty|五十|ごじゅう|오십
2||pollution, contamination|汚染|おせん|오염
1|⏰|May|五月|ごがつ|오월
1|🥬|cucumber|きゅうり|きゅうり|오이
1|⏰|morning|午前|ごぜん|오전
2||just, only|ただ|ただ|오직
2|🦑|squid|イカ|イカ|오징어
2|🚗|motorcycle|オートバイ|オートバイ|오토바이
2|🎤|opera|オペラ|オペラ|오페라
2|🏢|studio apartment|オフィステル|オフィステル|오피스텔
2|🧠|misunderstanding|誤解|ごかい|오해
1|⏰|afternoon|午後|ごご|오후
2||on the contrary|かえって|かえって|오히려
2|🌾|corn, ear of corn|とうもろこし|とうもろこし|옥수수
2||all, entire|全ての|すべての|온
2||all kinds of|あらゆる|あらゆる|온갖
1||temperature|温度|おんど|온도
2|📺|online|オンライン|オンライン|온라인
2|🫀|whole body|全身|ぜんしん|온몸
2|⏰|all day|一日中|いちにちじゅう|온종일
2||all day, the whole day|一日中|いちにちじゅう|온종일
2||hot spring|温泉|おんせん|온천
2||entirely, wholly|すべて|すべて|온통
2|⏰|this year|今年|ことし|올
1||go up, rise|上がる|あがる|올라가다
2||step up onto|上に立つ|うえにたつ|올라서다
1||come up, rise|上がって来る|あがってくる|올라오다
2||get on|乗る|のる|올라타다
2||put something on|上げる|あげる|올려놓다
2||look up|見上げる|みあげる|올려다보다
1||increase, raise|上げる|あげる|올리다
1||Olympics|オリンピック|オリンピック|올림픽
2||proper, honest|正しい|ただしい|올바르다
2|⏰|this summer|今年の夏|ことしのなつ|올여름
1|⏰|this year|今年|ことし|올해
2||move, take|移す|うつす|옮기다
1||right, righteous|正しい|ただしい|옳다
1|👗|clothes, garment|服|ふく|옷
1|🧺|clothes hanger, hanger|ハンガー|ハンガー|옷걸이
1|🧺|wardrobe|たんす|たんす|옷장
2|👗|outfit, attire|身なり|みなり|옷차림
1||wow|わあ|わあ|와
1|👗|dress shirt|ワイシャツ|ワイシャツ|와이셔츠
2|🍷|wine|ワイン|ワイン|와인
2||perfection|完璧|かんぺき|완벽
2||completion|完成|かんせい|완성
2||completeness|完全|かんぜん|완전
1||completely, perfectly|完全に|かんぜんに|완전히
1|👑|king|王|おう|왕
2|🚌|round trip|往復|おうふく|왕복
1||why|なぜ|なぜ|왜
1||because, since|なぜなら|なぜなら|왜냐하면
2||somehow|なぜか|なぜか|왠지
2||mother's parents' home|母の実家|ははのじっか|외갓집
2|🏥|surgery|外科|げか|외과
2|🏛️|diplomacy|外交|がいこう|외교
2|🏛️|diplomat|外交官|がいこうかん|외교관
1||foreign country|外国|がいこく|외국
1|🗣️|foreign language|外国語|がいこくご|외국어
1|🧑|foreigner|外国人|がいこくじん|외국인
2|💗|loneliness|寂しさ|さびしさ|외로움
1||lonely, solitary|寂しい|さびしい|외롭다
2||ignoring, turning away|無視|むし|외면
2|💇|appearance, looks|外見|がいけん|외모
2||staying out overnight|外泊|がいはく|외박
2||outside, exterior|外部|がいぶ|외부
2|👪|one's maternal uncle|叔父|おじ|외삼촌
2|👪|wife of one's maternal uncle|叔母|おば|외숙모
2|🍳|eating out|外食|がいしょく|외식
2|👪|only son|一人息子|ひとりむすこ|외아들
1||memorize|暗記する|あんきする|외우다
1|🚪|going out|外出|がいしゅつ|외출
2|👗|clothes for going out|外出着|がいしゅつぎ|외출복
2||cry out, shout|叫ぶ|さけぶ|외치다
2|👗|coat, overcoat|コート|コート|외투
2|👪|maternal grandmother|母方の祖母|ははかたのそぼ|외할머니
2|👪|maternal grandfather|母方の祖父|ははかたのそふ|외할아버지
2|🫀|left foot|左足|ひだりあし|왼발
1|🫀|left hand|左手|ひだりて|왼손
1||left, left side|左側|ひだりがわ|왼쪽
2||left side|左側|ひだりがわ|왼편
2|🧺|mattress, sleeping mat|敷布団|しきぶとん|요
2||this|この|この|요
2|🎡|yoga|ヨガ|ヨガ|요가
2|🤝|request, demand|要求|ようきゅう|요구
2|🥤|yogurt|ヨーグルト|ヨーグルト|요구르트
1|💳|fare, fee|料金|りょうきん|요금
1|🍳|cooking|料理|りょうり|요리
2|🍳|recipe|レシピ|レシピ|요리법
1|💼|cook, chef|料理人|りょうりにん|요리사
2|⏰|these days, nowadays|この頃|このごろ|요새
2||element, component|要素|ようそ|요소
2||summary, summing-up|要約|ようやく|요약
2||factor, cause|要因|よういん|요인
1|⏰|day of the week|曜日|ようび|요일
2|⏰|nowadays, these days|最近|さいきん|요즈음
1|⏰|nowadays, these days|最近|さいきん|요즘
2|💬|request, appeal|要請|ようせい|요청
2|💬|foul language|悪口|わるくち|욕
2|💗|desire, craving|欲望|よくぼう|욕망
2|🏠|bathroom|浴室|よくしつ|욕실
2|💗|greed, desire|欲|よく|욕심
2|🐉|dragon|竜|りゅう|용
2||brave, courageous|勇敢|ゆうかん|용감하다
2||business, things to do|用件|ようけん|용건
2|🙂|courage, guts|勇気|ゆうき|용기
2||use, purpose|用途|ようと|용도
2|💳|pocket money, allowance|お小遣い|おこづかい|용돈
2|🤝|forgiveness|許し|ゆるし|용서
2|🗣️|term, terminology|用語|ようご|용어
2||goods, articles|用品|ようひん|용품
2||insist, persist|言い張る|いいはる|우기다
1|🍲|udon|うどん|うどん|우동
2|🧠|worry, concern|憂慮|ゆうりょ|우려
1||we, our|私たち|わたしたち|우리
1||our country|我が国|わがくに|우리나라
2||well|井戸|いど|우물
1||umbrella, parasol|傘|かさ|우산
2||priority, preference|優先|ゆうせん|우선
1||first of all|まず|まず|우선
2||excellence, superiority|優秀|ゆうしゅう|우수
2||funny|おかしい|おかしい|우습다
2||victory, championship|優勝|ゆうしょう|우승
2||elegant, graceful|優雅|ゆうが|우아하다
2||chance, accident|偶然|ぐうぜん|우연
2||by chance, by accident|偶然|ぐうぜん|우연히
2|💗|depression, melancholy|憂鬱|ゆううつ|우울
1|🥤|milk|牛乳|ぎゅうにゅう|우유
2|💗|friendship|友情|ゆうじょう|우정
2|🌙|the universe|宇宙|うちゅう|우주
1|🏛️|post office|郵便局|ゆうびんきょく|우체국
2|✉️|postbox|ポスト|ポスト|우체통
2||right, right side|右側|みぎがわ|우측
2|✉️|mail|郵便|ゆうびん|우편
2|✉️|mail|郵便物|ゆうびんぶつ|우편물
2|✉️|mailbox|郵便受け|ゆうびんうけ|우편함
1||postage stamp|切手|きって|우표
2||right turn|右折|うせつ|우회전
2||fate, destiny|運|うん|운
1|🏃|exercise|運動|うんどう|운동
2|🏃|amount of exercise|運動量|うんどうりょう|운동량
1|👗|sportswear, sweat suit|運動着|うんどうぎ|운동복
2|💼|sportsman, athlete|運動選手|うんどうせんしゅ|운동선수
1|🏟️|playground, sports field|運動場|うんどうじょう|운동장
1||running shoes, sneakers|運動靴|うんどうぐつ|운동화
2||fate, destiny|運命|うんめい|운명
2||transportation, conveyance|運搬|うんぱん|운반
2|🏢|operation, management|運営|うんえい|운영
1|🚌|driving, operation|運転|うんてん|운전
2|💼|driver|運転手|うんてんしゅ|운전기사
2||driver's license|運転免許|うんてんめんきょ|운전면허
1|💼|driver, operator|運転手|うんてんしゅ|운전사
2|🚌|running, operation|運行|うんこう|운행
1||cry|泣く|なく|울다
2||ring, sound|鳴る|なる|울리다
1||Ulsan|蔚山|ウルサン|울산
1|😭|crying|泣き声|なきごえ|울음
2|😭|crying sound|泣き声|なきごえ|울음소리
1||move, budge|動く|うごく|움직이다
2|🙌|movement, motion|動き|うごき|움직임
2||funny, make laugh|笑わせる|わらわせる|웃기다
1||smile|笑う|わらう|웃다
2|🫂|elders, senior|目上|めうえ|웃어른
1|🙌|smile, laughter|笑い|わらい|웃음
2|😆|sound of laughter|笑い声|わらいごえ|웃음소리
2||too, excessively|あまりにも|あまりにも|워낙
2|💰|won (currency)|ウォン|ウォン|원
2||origin|元来|がんらい|원래
2||originally, primarily|もともと|もともと|원래
2|🏢|studio|ワンルーム|ワンルーム|원룸
2||principle, fundamental|原理|げんり|원리
2||mild, good-tempered|円満|えんまん|원만하다
2||application|願書|がんしょ|원서
2|🐾|monkey|さる|さる|원숭이
2||cause, reason|原因|げんいん|원인
2||rule, principle|原則|げんそく|원칙
1|👗|one-piece dress|ワンピース|ワンピース|원피스
1||want, wish|願う|ねがう|원하다
1|⏰|month|月|つき|월
1|💳|salary, monthly wage|月給|げっきゅう|월급
2|🎡|World Cup|ワールドカップ|ワールドカップ|월드컵
2|⏰|end of the month|月末|げつまつ|월말
2||monthly rent|家賃|やちん|월세
1|⏰|Monday|月曜日|げつようび|월요일
2||tolerable, passable|まあまあ|まあまあ|웬만하다
2||what happened|何事|なにごと|웬일
1||top, higher part|上|うえ|위
2||crisis, emergency|危機|きき|위기
2||great|偉大|いだい|위대하다
2|💬|consolation, comfort|慰め|なぐさめ|위로
2||violation|違反|いはん|위반
2||up and down|上下|じょうげ|위아래
2||committee, commission|委員会|いいんかい|위원회
1||upper part, upward|上側|うわがわ|위쪽
2||upper floor|上の階|うえのかい|위층
1||location, situation|位置|いち|위치
2||for the sake of|ため|ため|위하다
1|⚠️|danger, hazard|危険|きけん|위험
2||peril, dangerousness|危険性|きけんせい|위험성
2|💬|threat, menace|脅威|きょうい|위협
2|🫂|one's senior|目上|めうえ|윗사람
2||Confucianism|儒教|じゅきょう|유교
2||unusually, especially|ひときわ|ひときわ|유난히
2|🤝|inducement, guidance|誘導|ゆうどう|유도
2|🚢|cruise ship|遊覧船|ゆうらんせん|유람선
2||Europe|ヨーロッパ|ヨーロッパ|유럽
2|💳|paid, fee-charging|有料|ゆうりょう|유료
2||advantageous|有利|ゆうり|유리
1||glass|ガラス|ガラス|유리
2|🏠|window glass|ガラス窓|ガラスまど|유리창
2|💬|humor, joke|ユーモア|ユーモア|유머
1||famous|有名|ゆうめい|유명
2|🏮|relic, remains|遺物|いぶつ|유물
2|🏮|inheritance|遺産|いさん|유산
1|⏰|June|六月|ろくがつ|유월
2||sole|唯一|ゆいいつ|유일
2|🏮|remains, ruins|遺跡|いせき|유적
2|🏛️|historic site|遺跡|いせき|유적지
2||keeping, maintaining|維持|いじ|유지
2||fluent|流暢|りゅうちょう|유창하다
1|🏫|kindergarten|幼稚園|ようちえん|유치원
2||attract, invite|誘致する|ゆうちする|유치하다
2||childish|幼稚|ようち|유치하다
2|💰|distribution|流通|りゅうつう|유통
1|📚|studying abroad|留学|りゅうがく|유학
1|🧑‍🏫|international student|留学生|りゅうがくせい|유학생
1||trend, fashion|流行|りゅうこう|유행
2||type, category|類型|るいけい|유형
2|🤝|enticement, lure|誘惑|ゆうわく|유혹
1||six|六|ろく|육
1|🚉|overpass|歩道橋|ほどうきょう|육교
2|👮|army|陸軍|りくぐん|육군
1||sixty|六十|ろくじゅう|육십
2|⛰️|land|陸地|りくち|육지
2|🫀|body|肉体|にくたい|육체
2||physical|肉体的|にくたいてき|육체적
1|🎾|yunnori|ユンノリ|ユンノリ|윷놀이
2||eek, yikes|うわっ|うわっ|으악
2|⛏️|silver|銀|ぎん|은
1|🏦|bank|銀行|ぎんこう|은행
2|🤝|favor, kindness|恩|おん|은혜
1||mhm, uh-huh|うん|うん|음
2|⏰|lunar calendar|陰暦|いんれき|음력
1|🥤|drink, beverage|飲み物|のみもの|음료
1|🥤|beverage, drink|飲み物|のみもの|음료수
2||record, disk|アルバム|アルバム|음반
2|🗣️|voice|音声|おんせい|음성
1|🍲|food|食べ物|たべもの|음식
2|🍲|food|飲食物|いんしょくぶつ|음식물
1|🍽️|restaurant, diner|飲食店|いんしょくてん|음식점
1||music|音楽|おんがく|음악
1|🎭|musician|音楽家|おんがくか|음악가
2|🎪|music concert|音楽会|おんがくかい|음악회
2|🍺|drinking (alcohol)|飲酒|いんしゅ|음주
1||yes|うん|うん|응
2|🏥|ER, emergency room|救急救命室|きゅうきゅうきゅうめいしつ|응급실
2|💬|response|応答|おうとう|응답
2|📚|taking an exam|受験|じゅけん|응시
2|🤝|cheering|応援|おうえん|응원
2|💬|opinion|意見|いけん|의견
2|💬|discussion, consultation|相談|そうだん|의논
2||intention, purpose|意図|いと|의도
2|👗|clothes, clothing|衣類|いるい|의류
2|🏛️|duty, responsibility|義務|ぎむ|의무
2||mandatory|義務的|ぎむてき|의무적
2||mandatory, obligatory|義務的|ぎむてき|의무적
2|🧠|doubt, question|疑問|ぎもん|의문
1|💬|meaning, sense|意味|いみ|의미
2|👗|clothes, garment|衣服|いふく|의복
2|💬|mind, intention|意思|いし|의사
1|💼|doctor, physician|医師|いし|의사
2|👗|clothes, garment|衣装|いしょう|의상
2|👀|consciousness|意識|いしき|의식
2|🎊|ceremony, function|儀式|ぎしき|의식
2|🧠|doubt, suspicion|疑い|うたがい|의심
2||unexpected|意外|いがい|의외
2|💗|volition, zeal|意欲|いよく|의욕
1|🧺|chair, stool|椅子|いす|의자
2|🤝|dependence, reliance|依存|いそん|의존
2|🤝|leaning, support|支え|ささえ|의지
2|🙂|will, volition|意志|いし|의지
1|🫀|tooth|歯|は|이
1||this|これ|これ|이
1||two|二|に|이
1||this|これ|これ|이거
1||this|これ|これ|이것
1||here|ここ|ここ|이곳
2||here and there|あちらこちら|あちらこちら|이곳저곳
2||exotic|異国的|いこくてき|이국적
1||win, beat|勝つ|かつ|이기다
2|🙂|selfish|利己的|りこてき|이기적
2||selfish, self-centered|利己的|りこてき|이기적
2||lead, guide|導く|みちびく|이끌다
1|⏰|this day, that day|この日|このひ|이날
2||within, less than|以内|いない|이내
2||soon, promptly|すぐ|すぐ|이내
2||ideology|理念|りねん|이념
2|⏰|current month|今月|こんげつ|이달
2||as it is|このまま|このまま|이대로
2||movement, migration|移動|いどう|이동
2||a little later|後で|あとで|이따
1||a little later|後で|あとで|이따가
1|⏰|this time, this moment|この時|このとき|이때
2||do this way|こうする|こうする|이러다
1||this, such|こんな|こんな|이런
2||this and that|あれこれ|あれこれ|이런저런
1||so, like this|こう|こう|이렇다
2|🏢|curriculum vitae|履歴書|りれきしょ|이력서
2||theory|理論|りろん|이론
2||beneficial, helpful|為になる|ためになる|이롭다
2||form, make|成す|なす|이루다
2||be achieved, come true|叶う|かなう|이루어지다
2||achieve, accomplish|成す|なす|이룩하다
2||arrive, reach|至る|いたる|이르다
1||early, premature|早い|はやい|이르다
2||as they say, so-called|いわゆる|いわゆる|이른바
1||name|名前|なまえ|이름
2||name tag|名札|なふだ|이름표
2||this way and that|あちこち|あちこち|이리저리
1|🫀|forehead|額|ひたい|이마
2||only to this extent|これで|これで|이만
2||this much|これくらい|これくらい|이만큼
2|✉️|e-mail, electronic mail|電子メール|でんしメール|이메일
1|👪|aunt|叔母|おば|이모
1||already|すでに|すでに|이미
2||image|イメージ|イメージ|이미지
2||emigration|移民|いみん|이민
2|💅|haircut|理髪|りはつ|이발
1|⏰|this time|今度|こんど|이번
2|🤝|event|イベント|イベント|이벤트
2|💔|parting, separation|別れ|わかれ|이별
1||this person (polite)|この方|このかた|이분
1|🧺|bedclothes, comforter|掛け布団|かけぶとん|이불
2|🏥|otorhinolaryngology|耳鼻咽喉科|じびいんこうか|이비인후과
1|🏠|house-moving, removal|引越し|ひっこし|이사
1|🏠|goods to be moved|引っ越し荷物|ひっこしにもつ|이삿짐
1||or more, and over|以上|いじょう|이상
1||abnormality|異常|いじょう|이상
2||ideal|理想的|りそうてき|이상적
2|👀|reason|理性|りせい|이성
2|🫂|the other sex|異性|いせい|이성
1||twenty|二十|にじゅう|이십
1|💬|story|話|はなし|이야기
2||sequentially|引き続き|ひきつづき|이어
2||be connected|つながる|つながる|이어지다
2||already, now that|どうせ|どうせ|이왕
2||except, other than|以外|いがい|이외
1||use, utilization|利用|りよう|이용
2|🧑|user|利用者|りようしゃ|이용자
1|🫂|neighbor|隣|となり|이웃
2||neighbor, house next door|隣の家|となりのいえ|이웃집
1|⏰|February|二月|にがつ|이월
1||reason|理由|りゆう|이유
2||soon afterward, in a while|やがて|やがて|이윽고
2|💰|benefit, profit|利益|りえき|이익
2|💳|interest|利子|りし|이자
1||previous time, before|以前|いぜん|이전
2||move, shift|移転|いてん|이전
1|⏰|now|今|いま|이제
2||only now|今になって|いまになって|이제야
1||this side, this way|こちら|こちら|이쪽
2|⏰|next day, following day|翌日|よくじつ|이튿날
2||and below, and less|以下|いか|이하
1|🧠|understanding|理解|りかい|이해
2||interests|利害関係|りがいかんけい|이해관계
2|💔|divorce|離婚|りこん|이혼
1||later time, the future|以後|いご|이후
1||ripen|熟する|じゅくする|익다
2||skilled, experienced|慣れる|なれる|익다
1||familiar, used to|慣れている|なれている|익숙하다
2||cook, boil|加熱する|かねつする|익히다
2||practice, learn|身に付ける|みにつける|익히다
2|🧑|human, human being|人間|にんげん|인간
2|🫂|human relationship|人間関係|にんげんかんけい|인간관계
2|😊|human nature, humanity|人間性|にんげんせい|인간성
2|🙂|human|人間的|にんげんてき|인간적
2|😊|personality, individuality|人格|じんかく|인격
2||artificial|人工|じんこう|인공
2||population|人口|じんこう|인구
1||popularity|人気|にんき|인기
2|🚉|sidewalk|歩道|ほどう|인도
1||Indonesia|インドネシア|インドネシア|인도네시아
2||manpower|人手|ひとで|인력
2||mankind, human race|人類|じんるい|인류
2|🧑|person, man|人物|じんぶつ|인물
1|🤝|greetings|挨拶|あいさつ|인사
1|🥕|ginseng|高麗人参|こうらいにんじん|인삼
2|🥤|insamcha, ginseng tea|高麗人参茶|こうらいにんじんちゃ|인삼차
2||impression|印象|いんしょう|인상
2|💰|raise, increase|引き上げ|ひきあげ|인상
2||memorable|印象的|いんしょうてき|인상적
2||impressive|印象的|いんしょうてき|인상적
2||life|人生|じんせい|인생
2|🖨️|printing|印刷|いんさつ|인쇄
2|🍲|instant|インスタント|インスタント|인스턴트
2|🧠|recognition, awareness|認識|にんしき|인식
2|💗|generosity, kindness|人情|にんじょう|인심
2|🫂|fate, connection|縁|えん|인연
2|🔬|quotation, citation|引用|いんよう|인용
2||personnel|人員|じんいん|인원
2||talented person|人材|じんざい|인재
2|💗|human feelings|人情|にんじょう|인정
2|🧠|recognition|認定|にんてい|인정
2||be recognized|認められる|みとめられる|인정받다
1||Incheon|仁川|インチョン|인천
2|🫀|human body|人体|じんたい|인체
1|📺|Internet|インターネット|インターネット|인터넷
2|💬|interview|インタビュー|インタビュー|인터뷰
2|💰|decrease, reduction|引き下げ|ひきさげ|인하
2||result from, be caused by|よる|よる|인하다
1|🧸|doll|人形|にんぎょう|인형
1||work, labor|仕事|しごと|일
1||day|一日|いちにち|일
1||one|一|いち|일
1||seven|七つ|ななつ|일곱
2||seventh|七番目|ななばんめ|일곱째
2||daily temperature range|寒暖差|かんだんさ|일교차
1|📔|diary, journal|日記|にっき|일기
2||first, in the first place|いったん|いったん|일단
2||whole area, whole region|一帯|いったい|일대
2||first, first class|一等|いっとう|일등
2||general, ordinary|一般|いっぱん|일반
2|🧑|layperson, ordinary person|一般人|いっぱんじん|일반인
2||general|一般的|いっぱんてき|일반적
2||general, popular|一般的|いっぱんてき|일반적
1||Japan|日本|にほん|일본
2|🗣️|Japanese|日本語|にほんご|일본어
1||part, some|一部|いちぶ|일부
2||specially, expressly|わざわざ|わざわざ|일부러
2||part, some|一部分|いちぶぶん|일부분
2||everyday life, routines|日常|にちじょう|일상
2||everyday life, daily life|日常生活|にちじょうせいかつ|일상생활
2||ordinary|日常的|にちじょうてき|일상적
2||ordinary, usual|日常的|にちじょうてき|일상적
2||life, lifetime|一生|いっしょう|일생
2||killing two birds with one stone|一石二鳥|いっせきにちょう|일석이조
2|⏰|date and time|日時|にちじ|일시
2|💳|lump-sum payment|一回払い|いっかいばらい|일시불
2|⏰|momentary|一時的|いちじてき|일시적
2||temporary, transient|一時的|いちじてき|일시적
1|🍲|Japanese food|和食|わしょく|일식
1|🍽️|Japanese restaurant|和食屋|わしょくや|일식집
2|🗣️|Japanese|日本語|にほんご|일어
1||stand up, rise|起きる|おきる|일어나다
1||stand up|立ち上がる|たちあがる|일어서다
1|⏰|Sunday|日曜日|にちようび|일요일
1|⏰|January|一月|いちがつ|일월
2||raise someone up, pick up|起こす|おこす|일으키다
2||one at a time, separately|いちいち|いちいち|일일이
2|💼|job|働き口|はたらきぐち|일자리
2||fixed, constant|一定|いってい|일정
2||program, schedule|日程|にってい|일정
2||schedule|日程表|にっていひょう|일정표
2||kind, sort|一種|いっしゅ|일종
1|⏰|one week|一週間|いっしゅうかん|일주일
1||early|早めに|はやめに|일찍
2||early|早く|はやく|일찍이
2||all, everything|一切|いっさい|일체
2||entirely, wholly|一切|いっさい|일체
2|⛅|sunrise|日の出|ひので|일출
2||accord, agreement|一致|いっち|일치
2|🫂|party, company|一行|いっこう|일행
2||disposable, throwaway|使い捨て|つかいすて|일회용
2||disposable, throwaway|使い捨て|つかいすて|일회용품
1||seventy|七十|ななじゅう|일흔
2|📚|reading|読み|よみ|읽기
1||read, read out|読む|よむ|읽다
2||be read|読まれる|よまれる|읽히다
1||lose|失う|うしなう|잃다
1||lose|失う|うしなう|잃어버리다
2|💳|wage, pay|賃金|ちんぎん|임금
2|🏢|mission, duty|任務|にんむ|임무
2||provisional|臨時|りんじ|임시
2|🌱|pregnancy|妊娠|にんしん|임신
1|🫀|mouth|口|くち|입
1|🚉|entrance, entry|入り口|いりぐち|입구
2||entry into a country|入国|にゅうこく|입국
2|💰|deposit|振込|ふりこみ|입금
1||wear, be dressed|着る|きる|입다
2|🏛️|joining an army|入隊|にゅうたい|입대
2||input, entry|入力|にゅうりょく|입력
2|👅|appetite, taste|食欲|しょくよく|입맛
2|🏢|entering a company|入社|にゅうしゃ|입사
1|🫀|lips|唇|くちびる|입술
2|📚|entrance examination|入試|にゅうし|입시
1|🩺|hospitalization|入院|にゅういん|입원
2||admission, entrance|入場|にゅうじょう|입장
2||position, situation|立場|たちば|입장
1|🎡|admission ticket|入場券|にゅうじょうけん|입장권
2|💳|admission fee|入場料|にゅうじょうりょう|입장료
1|📚|admission to a school|入学|にゅうがく|입학
2|📚|admission test|入学試験|にゅうがくしけん|입학시험
2|🎊|entrance ceremony|入学式|にゅうがくしき|입학식
2||dress, clothe|着せる|きせる|입히다
2||connect, link|つなぐ|つなぐ|잇다
2||follow in succession|相次ぐ|あいつぐ|잇따르다
1||be, stay|いる|いる|있다
1||exist, have|ある|ある|있다
1||forget, be forgetful of|忘れる|わすれる|잊다
1||forget, be forgetful of|忘れる|わすれる|잊어버리다
2||be forgotten|忘れられる|わすれられる|잊히다
1|🌿|leaf|葉|は|잎
2|✏️|ruler|物差し|ものさし|자
2||come on|さあ|さあ|자
2||letter, character|字|じ|자
2|🚗|private car|自家用車|じかようしゃ|자가용
2||qualification|資格|しかく|자격
2||license, certificate|資格証|しかくしょう|자격증
2||stimulus, stimulation|刺激|しげき|자극
2||oneself|自分|じぶん|자기
2||himself, herself|自己|じこ|자기
1|🤝|self introduction|自己紹介|じこしょうかい|자기소개
1||frequently, repeatedly|しきりに|しきりに|자꾸
2||frequently, repeatedly|しきりに|しきりに|자꾸만
2|👪|children|子供|こども|자녀
1||sleep|眠る|ねむる|자다
2||automatic|自動|じどう|자동
1|🚗|car, automobile|自動車|じどうしゃ|자동차
1||vending machine|自動販売機|じどうはんばいき|자동판매기
2||grow|育つ|そだつ|자라나다
1||grow|育つ|そだつ|자라다
1|🙂|boast, brag|自慢|じまん|자랑
2||proud|誇らしい|ほこらしい|자랑스럽다
2|✏️|material, data|資料|しりょう|자료
1||cut, sever|切る|きる|자르다
1||seat, place|席|せき|자리
2||subtitles, caption|字幕|じまく|자막
2|👪|sisters|姉妹|しまい|자매
2|💳|capital, fund|資本|しほん|자본
2|💗|pride|誇り|ほこり|자부심
2||suicide|自殺|じさつ|자살
2|🙂|posture, pose|姿勢|しせい|자세
2||detailed, minute|詳しい|くわしい|자세하다
1||in detail, minutely|詳しく|くわしく|자세히
1|👪|child, kid|子供|こども|자식
1||self, oneself|自分|じぶん|자신
2|💗|confidence|自信|じしん|자신
2|💗|self-assurance, confidence|自信|じしん|자신감
1||nature|自然|しぜん|자연
2||natural, unaffected|自然|しぜん|자연스럽다
2||natural|自然な|しぜんな|자연적
2||natural environment|自然環境|しぜんかんきょう|자연환경
2||naturally|自然に|しぜんに|자연히
2|⛏️|resource, material|資源|しげん|자원
1|🌱|freedom|自由|じゆう|자유
2||free|自由|じゆう|자유롭다
1|🍜|black bean noodles|チャジャン麺|チャジャンめん|자장면
1|🚗|bicycle|自転車|じてんしゃ|자전거
2|💗|pride, self-respect|自尊心|じそんしん|자존심
1||often, frequently|よく|よく|자주
2|🎨|purple|赤紫|あかむらさき|자주색
1||vending machine|自販機|じはんき|자판기
2|🎭|writer, author|作家|さっか|작가
2|🎭|composition|作曲|さっきょく|작곡
2|🎭|composer|作曲家|さっきょくか|작곡가
1|⏰|last year|昨年|さくねん|작년
1||small, little|小さい|ちいさい|작다
2||operation|作動|さどう|작동
2|📚|writing, composition|作文|さくぶん|작문
2|📚|writing, filling in|作成|さくせい|작성
2|🏢|work|作業|さぎょう|작업
2||working, function|作用|さよう|작용
2|👪|uncle|叔父|おじ|작은아버지
2|👪|aunt|叔母さん|おばさん|작은어머니
2||maneuver, tactics|作戦|さくせん|작전
2|🖼️|product, production|作品|さくひん|작품
1||cup|コップ|コップ|잔
2|💰|small change|小銭|こぜに|잔돈
2||lawn|芝生|しばふ|잔디밭
2||full, fully|一杯|いっぱい|잔뜩
2|💬|nagging|小言|こごと|잔소리
1|🎊|party, feast|宴会|えんかい|잔치
1||well|よく|よく|잘
2||good-looking, fine-looking|綺麗だ|きれいだ|잘나다
1||go well|うまくいく|うまくいく|잘되다
2||be cut, be severed|切られる|きられる|잘리다
1||fault, mistake|誤り|あやまり|잘못
1||wrongly, incorrectly|間違えて|まちがえて|잘못
1||go wrong|間違う|まちがう|잘못되다
1||make a mistake|間違える|まちがえる|잘못하다
2||be well-off|裕福だ|ゆうふくだ|잘살다
1||good-looking, handsome|かっこいい|かっこいい|잘생기다
1||be good at|上手だ|じょうずだ|잘하다
1|😴|sleep|眠り|ねむり|잠
2||lock|鍵をかける|かぎをかける|잠그다
2||be locked|鍵がかかる|かぎがかかる|잠기다
1|⏰|while, moment|ちょっと|ちょっと|잠깐
1||for a moment|ちょっと|ちょっと|잠깐
2||fall asleep|眠る|ねむる|잠들다
1|⏰|moment, short while|しばらく|しばらく|잠시
1||for a while|しばらく|しばらく|잠시
2|👗|nightclothes, sleepwear|寝巻|ねまき|잠옷
1||sleep, have a sleep|寝る|ねる|잠자다
2||dragonfly|とんぼ|とんぼ|잠자리
1||hold, grab|握る|にぎる|잡다
1||eat, have|召し上がる|めしあがる|잡수시다
2||pull|引っ張る|ひっぱる|잡아당기다
2||kill and eat|食べる|たべる|잡아먹다
1|📺|magazine|雑誌|ざっし|잡지
1|🍜|glass noodles|チャプチェ|チャプチェ|잡채
2||be arrested, be held|捕まる|つかまる|잡히다
1||glove|手袋|てぶくろ|장갑
2|🏛️|minister|大臣|だいじん|장관
2|⏰|long term|長期間|ちょうきかん|장기간
2|⏰|long term|長期的|ちょうきてき|장기적
2||long-term|長期的|ちょうきてき|장기적
2||prank, mischief|いたずら|いたずら|장난
1|🎾|toy|おもちゃ|おもちゃ|장난감
2|👪|eldest son|長男|ちょうなん|장남
2||pros and cons|長所と短所|ちょうしょとたんしょ|장단점
2|⏰|future|将来|しょうらい|장래
2||funeral|葬式|そうしき|장례식
2||genre|ジャンル|ジャンル|장르
1|☔|rainy season|梅雨|つゆ|장마
2|☔|rainy season|梅雨時|つゆどき|장마철
2||scene|場面|ばめん|장면
2|👪|mother-in-law|義母|ぎぼ|장모
1|🌹|rose|ばら|ばら|장미
2|💰|business|商売|しょうばい|장사
1||place, venue|場所|ばしょ|장소
2||longevity|長寿|ちょうじゅ|장수
2||decoration|装飾|そうしょく|장식
2||obstacle|障害|しょうがい|장애
2|🧑|disabled person|障害者|しょうがいしゃ|장애인
2|👪|father-in-law|義父|ぎふ|장인
2||strength|長所|ちょうしょ|장점
2||admirable, praiseworthy|立派|りっぱ|장하다
2|💳|scholarship|奨学金|しょうがくきん|장학금
2|💪|talent|才能|さいのう|재능
2||measure|計る|はかる|재다
2|🧺|ashtray|灰皿|はいざら|재떨이
1|🥕|material, ingredient|材料|ざいりょう|재료
1|💗|fun, interest|面白さ|おもしろさ|재미
1||not interesting|面白くない|おもしろくない|재미없다
1||interesting|面白い|おもしろい|재미있다
2||quickly|素早く|すばやく|재빨리
2|💳|asset, property|財産|ざいさん|재산
2||playback, regeneration|再生|さいせい|재생
2||luck|運|うん|재수
2||put someone to sleep|寝かす|ねかす|재우다
2|⏰|the year before last year|一昨年|おととし|재작년
2|💪|talent|才能|さいのう|재주
1|🤧|sneeze|くしゃみ|くしゃみ|재채기
2|👗|jacket|ジャケット|ジャケット|재킷
2|⚖️|trial|裁判|さいばん|재판
2|📚|enrollment|在学|ざいがく|재학
2|🧑‍🏫|enrolled student|在学生|ざいがくせい|재학생
2||recycling|再利用|さいりよう|재활용
2|🍓|jam|ジャム|ジャム|잼
1||I, me|私|わたくし|저
1||that|あれ|あれ|저
1||um, uh|あの|あの|저
1||that|あれ|あれ|저거
1||that|あれ|あれ|저것
1||that place|あそこ|あそこ|저곳
1|💰|saving, savings|貯金|ちょきん|저금
2||low-grade|低級|ていきゅう|저급
1||that place|あそこ|あそこ|저기
2||um, uh|あの|あの|저기
1||evening|夕方|ゆうがた|저녁
2|⏰|evening|夕方|ゆうがた|저녁때
2||behave that way|ああする|ああする|저러다
1||that, that kind of|あんな|あんな|저런
1||that, like that|ああ|ああ|저렇다
2||cheap|安い|やすい|저렴하다
2||over there, that way|あちらへ|あちらへ|저리
2||each|それぞれ|それぞれ|저마다
2||that much|あれほど|あれほど|저만큼
1|⏰|last time|この前|このまえ|저번
1||that person (polite)|あの方|あのかた|저분
2|⚖️|scale|秤|はかり|저울
2|🎭|author|著者|ちょしゃ|저자
2||storage|貯蔵|ちょぞう|저장
2||by oneself, by itself|自ずと|おのずと|저절로
2||commit, make|犯す|おかす|저지르다
1||that side, that way|あちら|あちら|저쪽
2|💰|saving|貯蓄|ちょちく|저축
1||we, our (humble)|私ども|わたくしども|저희
2|🫂|enemy|敵|てき|적
2|🙂|active|積極的|せっきょくてき|적극적
1||write, write down|書く|かく|적다
1||little, a little|少ない|すくない|적다
1||adequate|適当|てきとう|적당하다
2||adequately|適当に|てきとうに|적당히
2|💪|aptitude|適性|てきせい|적성
2||at least|少なくとも|すくなくとも|적어도
2||drop, fall|減る|へる|적어지다
2||application|適用|てきよう|적용
2|🤝|adaptation, adjustment|適応|てきおう|적응
2|💳|deficit, loss|赤字|あかじ|적자
2||right, appropriate|適切|てきせつ|적절하다
2||be written, be listed|書かれる|かかれる|적히다
1||before, previous|前|まえ|전
1||all|全|ぜん|전
1||former|前|ぜん|전
2||development, unfolding|展開|てんかい|전개
1|📐|major, specialty|専攻|せんこう|전공
2||the entire nation|全国|ぜんこく|전국
2||nationwide|全国的|ぜんこくてき|전국적
2||national, nationwide|全国的|ぜんこくてき|전국적
1|⚡|electricity|電気|でんき|전기
2|⏰|previous day|前日|ぜんじつ|전날
2|🤝|delivery, transmission|伝達|でんたつ|전달
2||view|展望|てんぼう|전망
2||specializing, specialty|専門|せんもん|전문
2|💼|expert, specialist|専門家|せんもんか|전문가
2||professional|専門的|せんもんてき|전문적
2|🏬|specialty store|専門店|せんもんてん|전문점
2|💼|profession|専門職|せんもんしょく|전문직
1||everything|全部|ぜんぶ|전부
1||all|全部|ぜんぶ|전부
2|🏮|legend|伝説|でんせつ|전설
2|🎭|exhibition|展示|てんじ|전시
2|🎪|showroom, exhibition hall|展示場|てんじじょう|전시장
2|🎪|exhibition|展示会|てんじかい|전시회
2||exclusive use|専用|せんよう|전용
2||all members|全員|ぜんいん|전원
2||power, socket|電源|でんげん|전원
2||electron|電子|でんし|전자
2|🍳|microwave oven|電子レンジ|でんしレンジ|전자레인지
2|✏️|electronic dictionary|電子辞書|でんしじしょ|전자사전
2||war|戦争|せんそう|전쟁
2||assumption, condition|前提|ぜんてい|전제
1|🚆|subway, train|電車|でんしゃ|전철
1||whole|全体|ぜんたい|전체
2||overall|全体的|ぜんたいてき|전체적
2|🏮|tradition, heritage|伝統|でんとう|전통
2||traditional|伝統的|でんとうてき|전통적
1||deliver, convey|伝える|つたえる|전하다
1|📞|phone call|電話|でんわ|전화
1|☎️|telephone|電話機|でんわき|전화기
1||phone number|電話番号|でんわばんごう|전화번호
2|⏰|front and rear|前後|ぜんご|전후
2||Buddhist temple|寺|てら|절
2|🙇|bow|お辞儀|おじぎ|절
2||paragraph, passage|節|せつ|절
2||absolute|絶対|ぜったい|절대
2||absolutely, never|絶対|ぜったい|절대
2||never, absolutely|絶対に|ぜったいに|절대로
2||absolute|絶対的|ぜったいてき|절대적
2||absolute, complete|絶対的|ぜったいてき|절대적
2|💗|despair|絶望|ぜつぼう|절망
2||half|半分|はんぶん|절반
2|💰|savings, reduction|節約|せつやく|절약
2||procedure|手続き|てつづき|절차
1||young|若い|わかい|젊다
2|🧑|young man, young woman|若者|わかもの|젊은이
2|🧬|youth|若さ|わかさ|젊음
2||point, dot|点|てん|점
2||inspection|点検|てんけん|점검
1|📚|score|点数|てんすう|점수
1|🍱|lunch|昼ご飯|ひるごはん|점심
2|⏰|lunchtime, noon|昼時|ひるどき|점심때
1|⏰|lunchtime|昼休み|ひるやすみ|점심시간
2|🧾|clerk|店員|てんいん|점원
2||dignified, gentle|上品|じょうひん|점잖다
1||gradually|だんだん|だんだん|점점
2||gradually|だんだん|だんだん|점차
2|👗|jacket|ジャンパー|ジャンパー|점퍼
2||access, approach|接近|せっきん|접근
1||fold|折る|おる|접다
2|📱|connection|接続|せつぞく|접속
2||reception, registration|受付|うけつけ|접수
1|🍳|plate|皿|さら|접시
2||arrive, enter|差し掛かる|さしかかる|접어들다
2||contact|接触|せっしょく|접촉
2||encounter, come into contact|接する|せっする|접하다
1|🍳|chopsticks|箸|はし|젓가락
2||stir|掻き混ぜる|かきまぜる|젓다
2|💗|affection|情|じょう|정
1|🚉|stop, station|停留所|ていりゅうじょ|정거장
2|⏰|periodic|定期|ていき|정기
2||periodic|定期的|ていきてき|정기적
2|📚|correct answer|正解|せいかい|정답
2|🏛️|political party|政党|せいとう|정당
1||degree|程度|ていど|정도
1|🚉|stop|停留場|ていりゅうじょう|정류장
1|🧹|organizing|整理|せいり|정리
1||truth|本当|ほんとう|정말
1||really|本当に|ほんとうに|정말
2||really, truly|本当に|ほんとうに|정말로
2||front|正面|しょうめん|정면
1|🏫|main gate|正門|せいもん|정문
2||direct opposite|正反対|せいはんたい|정반대
2||information, data|情報|じょうほう|정보
2||digitization|情報化|じょうほうか|정보화
2|🏛️|government|政府|せいふ|정부
2||normality, normalcy|正常|せいじょう|정상
2||normal|正常な|せいじょうな|정상적
2|💗|sincerity, devotion|真心|まごころ|정성
2|🍳|water purifier|浄水器|じょうすいき|정수기
2||formal, official|正式|せいしき|정식
2|👀|spirit, mind|精神|せいしん|정신
2||hectic, frantic|慌ただしい|あわただしい|정신없다
2||frantically|我を忘れて|われをわすれて|정신없이
2||mental|精神的|せいしんてき|정신적
2|⏰|noon|正午|しょうご|정오
2||capacity|定員|ていいん|정원
1|🏠|garden|庭園|ていえん|정원
2|🏬|meat shop, butcher shop|肉屋|にくや|정육점
2||definition|定義|ていぎ|정의
2||actually|実際に|じっさいに|정작
2|👗|formal wear, suit|正装|せいそう|정장
2||halt|停止|ていし|정지
2|🙂|honesty, integrity|正直|しょうじき|정직
2||settlement|定着|ていちゃく|정착
2|🏛️|policy|政策|せいさく|정책
2|🏛️|politics|政治|せいじ|정치
2|🏛️|politician|政治家|せいじか|정치인
2|🏛️|political|政治的|せいじてき|정치적
1||decide|決める|きめる|정하다
2|🏥|orthopedics|整形外科|せいけいげか|정형외과
1||accuracy|正確|せいかく|정확
2||accurately|正確に|せいかくに|정확히
2|🫀|milk, breast milk|乳|ちち|젖
1||get wet|濡れる|ぬれる|젖다
1||I|私|わたくし|제
2||removal|除去|じょきょ|제거
2||offer|提供|ていきょう|제공
2|🏬|bakery|ベーカリー|ベーカリー|제과점
2||properly|ちゃんと|ちゃんと|제대로
2||institution, system|制度|せいど|제도
2|⏰|on time|時間通り|じかんどおり|제때
1||title|タイトル|タイトル|제목
2||please|どうぞ|どうぞ|제발
2||quite, fairly|かなり|かなり|제법
2||ancestral rite|祭祀|さいし|제사
2||presentation, showing|提示|ていじ|제시
2|⏰|schedule, time|定時|ていじ|제시간
2|🤝|suggestion|提案|ていあん|제안
2||constraint|制約|せいやく|제약
2||exclusion|除外|じょがい|제외
1||first|第一|だいいち|제일
1||most|一番|いちばん|제일
2|🧑‍🎓|disciple, pupil|弟子|でし|제자
2||original place|元の場所|もとのばしょ|제자리
2||production|製作|せいさく|제작
1||Jeju-do Province|済州島|チェジュド|제주도
2|📚|submission|提出|ていしゅつ|제출
2||product|製品|せいひん|제품
2||limit|制限|せいげん|제한
2||trillion|兆|ちょう|조
2||piece, slice|切れ|きれ|조각
2||condition|条件|じょうけん|조건
2||small, tiny|ちっちゃい|ちっちゃい|조그맣다
1||a little, little|少し|すこし|조금
1||a little|少し|すこし|조금
1||little by little|少しずつ|すこしずつ|조금씩
2|⏰|early phase|早期|そうき|조기
2|🏃|jogging|ジョギング|ジョギング|조깅
2|👗|vest|チョッキ|チョッキ|조끼
2||beg, pester|ねだる|ねだる|조르다
2|🍳|cooking|調理|ちょうり|조리
2|🍲|braised dish|煮付け|につけ|조림
2||lighting|照明|しょうめい|조명
2|🥕|condiment|調味料|ちょうみりょう|조미료
2||poll, survey|調査|ちょうさ|조사
2|👪|ancestor|祖先|そせん|조상
1|🙂|caution, carefulness|用心|ようじん|조심
2||careful, cautious|用心深い|ようじんぶかい|조심스럽다
2|💬|advice|助言|じょげん|조언
1||quiet|静か|しずか|조용하다
1||quietly|静かに|しずかに|조용히
2||operation, manipulation|操作|そうさ|조작
2||control|調節|ちょうせつ|조절
2||adjustment, change|調整|ちょうせい|조정
1|👪|nephew, niece|甥|おい|조카
2||harmony|調和|ちょうわ|조화
2|🤝|respect|尊敬|そんけい|존경
2||existence|存在|そんざい|존재
2|🤝|respect|尊重|そんちょう|존중
1||doze off|居眠りする|いねむりする|졸다
2||feel drowsy|眠い|ねむい|졸리다
1|📚|graduation|卒業|そつぎょう|졸업
2|🎓|graduate|卒業生|そつぎょうせい|졸업생
2|🎊|graduation ceremony|卒業式|そつぎょうしき|졸업식
2|🥱|drowsiness|眠気|ねむけ|졸음
1||a little|少し|すこし|좀
2||rarely, hardly|なかなか|なかなか|좀처럼
1||narrow|狭い|せまい|좁다
2||narrow|狭める|せばめる|좁히다
2||religion|宗教|しゅうきょう|종교
2||religious|宗教的|しゅうきょうてき|종교적
1||kind, sort|種類|しゅるい|종류
2|🦵|calf|ふくらはぎ|ふくらはぎ|종아리
1|🧾|employee, staff|従業員|じゅうぎょういん|종업원
1|✏️|paper|紙|かみ|종이
2||paper cup|紙コップ|かみコップ|종이컵
2|⏰|the entire day|終日|しゅうじつ|종일
2||all day long|終日|しゅうじつ|종일
2||occasionally|しばしば|しばしば|종종
2||aggregate|総合|そうごう|종합
1||good, great|良い|よい|좋다
1||like|好む|このむ|좋아하다
2||seat|座席|ざせき|좌석
2||left and right|左右|さゆう|좌우
2||left, left side|左側|ひだりがわ|좌측
2||turning left|左折|させつ|좌회전
2|⚖️|guilt, sin|罪|つみ|죄
1||sorry|申し訳ない|もうしわけない|죄송하다
1||week|週|しゅう|주
2||week|週間|しゅうかん|주간
2||exchange|やり取りする|やりとりする|주고받다
2|🙂|subjective|主観的|しゅかんてき|주관적
1||give|与える|あたえる|주다
1||usually|主に|おもに|주로
2||wrinkle|しわ|しわ|주름
1|⏰|weekend|週末|しゅうまつ|주말
1||pocket|ポケット|ポケット|주머니
2|✊|fist|拳|こぶし|주먹
2||attention|注目|ちゅうもく|주목
1||sleep (honorific)|お休みになる|おやすみになる|주무시다
1|💰|order|注文|ちゅうもん|주문
2|🧑|resident|住民|じゅうみん|주민
2|🍽️|kitchen|厨房|ちゅうぼう|주방
1||surroundings|周辺|しゅうへん|주변
1|💼|homemaker|主婦|しゅふ|주부
1|🩺|injection|注射|ちゅうしゃ|주사
1||address|住所|じゅうしょ|주소
1|🥤|juice|ジュース|ジュース|주스
2|💳|share, stock|株式|かぶしき|주식
2||be given, be endowed|与えられる|あたえられる|주어지다
2||main, major|主要|しゅよう|주요
1||surrounding area|周囲|しゅうい|주위
2|🏬|gas station|ガソリンスタンド|ガソリンスタンド|주유소
2||caution|注意|ちゅうい|주의
1|🧾|owner|主人|しゅじん|주인
2|🧑|main character|主人公|しゅじんこう|주인공
1||week|週|しゅう|주일
2|💬|assertion|主張|しゅちょう|주장
2||plop down|座り込む|すわりこむ|주저앉다
2|🍳|kettle|やかん|やかん|주전자
2||subject|主題|しゅだい|주제
1|🚌|parking|駐車|ちゅうしゃ|주차
2||parking voucher|駐車券|ちゅうしゃけん|주차권
2|💳|parking fee|駐車料金|ちゅうしゃりょうきん|주차료
1|🚉|parking lot|駐車場|ちゅうしゃじょう|주차장
2|🏢|house|住宅|じゅうたく|주택
1|🎨|orange color|橙色|だいだいいろ|주황색
2|🍲|porridge|お粥|おかゆ|죽
1||die|死ぬ|しぬ|죽다
2||death|死|し|죽음
2||kill|殺す|ころす|죽이다
1||preparation|準備|じゅんび|준비
2|✏️|things to bring|持ち物|もちもの|준비물
1||rope, string|綱|つな|줄
2||plot, outline|あらすじ|あらすじ|줄거리
2||all along, continuously|引き続き|ひきつづき|줄곧
2|🌿|trunk, stem|幹|みき|줄기
2||jump rope|縄跳び|なわとび|줄넘기
1||shrink, diminish|減る|へる|줄다
2||stripe|縞|しま|줄무늬
2||diminish|減る|へる|줄어들다
1||turn down, reduce|減らす|へらす|줄이다
1||pick up|拾う|ひろう|줍다
2||monk, Buddhist monk|僧|そう|중
1||middle|中間|ちゅうかん|중간
2||secondhand|中古|ちゅうこ|중고
2|🚗|secondhand car|中古車|ちゅうこしゃ|중고차
1||China|中国|ちゅうごく|중국
2|🗣️|Chinese|中国語|ちゅうごくご|중국어
1|🍽️|Chinese restaurant|中国料理店|ちゅうごくりょうりてん|중국집
2||intermediate|中級|ちゅうきゅう|중급
2||suspension|中断|ちゅうだん|중단
2|🤒|addiction, poisoning|中毒|ちゅうどく|중독
2||middle stage, middle phase|中盤|ちゅうばん|중반
2||central|中部|ちゅうぶ|중부
2|🧾|small company|中小企業|ちゅうしょうきぎょう|중소기업
2|⏰|mid-month|中旬|ちゅうじゅん|중순
2|🍲|Chinese food|中華料理|ちゅうかりょうり|중식
1||center|中心|ちゅうしん|중심
2||center, hub|中心地|ちゅうしんち|중심지
1||middle|中央|ちゅうおう|중앙
2||mumble|つぶやく|つぶやく|중얼거리다
1||importance|重要|じゅうよう|중요
2||importance|重要性|じゅうようせい|중요성
1|🏫|middle school|中学校|ちゅうがっこう|중학교
1|🧑‍🏫|middle school student|中学生|ちゅうがくせい|중학생
2|🚗|mid-size car|中型車|ちゅうがたしゃ|중형차
2|🐾|mouse, rat|ねずみ|ねずみ|쥐
2||clench|握る|にぎる|쥐다
2||that is|すなわち|すなわち|즉
2|⏰|on the spot|即席|そくせき|즉석
2|⏰|immediately|すぐに|すぐに|즉시
2|💗|joy, pleasure|楽しみ|たのしみ|즐거움
1||be pleased, be delighted|楽しそうにする|たのしそうにする|즐거워하다
1||joyful, pleasant|楽しい|たのしい|즐겁다
1||appreciate, enjoy|楽しむ|たのしむ|즐기다
2||growth, rise|増加|ぞうか|증가
2|⚖️|evidence|証拠|しょうこ|증거
2|🔬|verification|証明|しょうめい|증명
2||certificate|証明書|しょうめいしょ|증명서
2|🤒|symptom|症状|しょうじょう|증상
2|🤒|symptom|症状|しょうじょう|증세
2|🧠|perceptivity, awareness|知覚|ちかく|지각
1|📚|tardiness|遅刻|ちこく|지각
1||wallet, purse|財布|さいふ|지갑
2||boring, tedious|退屈|たいくつ|지겹다
2|🌍|Earth|地球|ちきゅう|지구
2||extremely|極めて|きわめて|지극히
1|⏰|now|今|いま|지금
1||now, immediately|今|いま|지금
2||until now, so far|今まで|いままで|지금껏
2||payment|支給|しきゅう|지급
1||pass, go by|過ぎる|すぎる|지나가다
1||pass, elapse|過ぎる|すぎる|지나다
2||extreme, severe|度を越す|どをこす|지나치다
2|⏰|past, old times|過ぎし日|すぎしひ|지난날
1|⏰|last month|先月|せんげつ|지난달
1|⏰|last time, the other day|この前|このまえ|지난번
1|⏰|last week|先週|せんしゅう|지난주
1|⏰|last year|去年|きょねん|지난해
1||live|過ごす|すごす|지내다
2|🧠|intelligence|知能|ちのう|지능
2||keep|持つ|もつ|지니다
2||set|沈む|しずむ|지다
1||lose|負ける|まける|지다
2||carry|背負う|せおう|지다
1|✏️|map|地図|ちず|지도
2||guidance, instruction|指導|しどう|지도
2|🏛️|leader, head|指導者|しどうしゃ|지도자
1||boring, tedious|退屈|たいくつ|지루하다
1||yell, shout|叫ぶ|さけぶ|지르다
2||shortcut|近道|ちかみち|지름길
1||area, district|地方|ちほう|지방
2||fat|脂肪|しぼう|지방
2|💰|payment, disbursement|支払い|しはらい|지불
2|🏠|roof|屋根|やね|지붕
2||instruction, order|指示|しじ|지시
2||knowledge|知識|ちしき|지식
2|🧑|intellectual|知識人|ちしきじん|지식인
2||area, region|地域|ちいき|지역
2||hell|地獄|じごく|지옥
1|✏️|eraser|消しゴム|けしゴム|지우개
1||erase|消す|けす|지우다
2|🏢|support, aid|支援|しえん|지원
2||application|志願|しがん|지원
2|👔|status, rank|地位|ちい|지위
2||messy|汚い|きたない|지저분하다
2||pointing out|指摘|してき|지적
2||designation|指定|してい|지정
2||earthquake|地震|じしん|지진
2|💰|expense, expenditure|支出|ししゅつ|지출
2||be tired, be exhausted|疲れる|つかれる|지치다
2||observe|見守る|みまもる|지켜보다
1||guard, defend|守る|まもる|지키다
2|🧵|zipper|ジッパー|ジッパー|지퍼
2|💳|bill|紙幣|しへい|지폐
1|🏠|basement|地下|ちか|지하
1|🚉|underpass|地下道|ちかどう|지하도
2|🏠|basement|地下室|ちかしつ|지하실
1|🚗|subway|地下鉄|ちかてつ|지하철
1|🚉|subway station|地下鉄の駅|ちかてつのえき|지하철역
2|💪|wisdom|知恵|ちえ|지혜
2||wise|賢い|かしこい|지혜롭다
2||straight line|直線|ちょくせん|직선
1|💼|occupation, job|職業|しょくぎょう|직업
1|👔|employee|職員|しょくいん|직원
1|🏢|workplace|職場|しょくば|직장
2|💼|office worker|会社員|かいしゃいん|직장인
1||directly|直接|ちょくせつ|직접
1||in person|直接|ちょくせつ|직접
2||direct|直接的|ちょくせつてき|직접적
2||going straight|直進|ちょくしん|직진
2|⏰|right after|直後|ちょくご|직후
2|🩺|diagnosis|診断|しんだん|진단
2|🩺|written diagnosis|診断書|しんだんしょ|진단서
2||vibration|振動|しんどう|진동
2||course|進路|しんろ|진로
2||truth|真理|しんり|진리
2|💬|statement|陳述|ちんじゅつ|진술
2||truth|真実|しんじつ|진실
2|💗|truth, sincerity|真心|まごころ|진심
2||calm down|落ち着く|おちつく|진정하다
2||serious|真剣|しんけん|진지하다
1||authentic|本物|ほんもの|진짜
1||genuinely, really|本当に|ほんとうに|진짜
2|🩺|checkup, examination|診察|しんさつ|진찰
2|🤝|expansion|進出|しんしゅつ|진출
2|💊|painkiller, pain reliever|鎮痛剤|ちんつうざい|진통제
1||thick, strong|濃い|こい|진하다
2||progress|進行|しんこう|진행
2|🧑|host, emcee|司会者|しかいしゃ|진행자
2||quality|質|しつ|질
1|💬|question|質問|しつもん|질문
2|🤒|illness|疾病|しっぺい|질병
2|🤝|order|秩序|ちつじょ|질서
2|💗|jealousy|嫉妬|しっと|질투
1||baggage, luggage|荷物|にもつ|짐
2|🐾|animal, beast|獣|けもの|짐승
2|🧠|guess|推測|すいそく|짐작
1|🏠|house, home|家|いえ|집
2||pick up|つまむ|つまむ|집다
2||group, body|集団|しゅうだん|집단
1|🤝|housewarming party|引っ越し祝い|ひっこしいわい|집들이
2|💳|house rent|家賃|やちん|집세
2||family, household|家庭|かてい|집안
1|🧹|housework|家事|かじ|집안일
2||put in|入れる|いれる|집어넣다
2|🙂|concentration|集中|しゅうちゅう|집중
2|🙂|intensive|集中的|しゅうちゅうてき|집중적
2||act|仕業|しわざ|짓
1||make|作る|つくる|짓다
2||bark|吠える|ほえる|짖다
2|🎨|dark, thick|濃い|こい|짙다
2||lean on|突く|つく|짚다
2||build, make|組む|くむ|짜다
1|😋|salty|塩辛い|しおからい|짜다
1|😤|irritation|いらだち|いらだち|짜증
2||irritating|いらいらする|いらいらする|짜증스럽다
1||couple, pair|対|つい|짝
2||even number|偶数|ぐうすう|짝수
2|😋|salty taste|塩味|しおあじ|짠맛
1||short|短い|みじかい|짧다
1|🍜|spicy seafood noodles|チャンポン|チャンポン|짬뽕
2||page|ページ|ページ|쪽
2||be expelled, be kicked out|追い出される|おいだされる|쫓겨나다
2||be chased, be pursued|追われる|おわれる|쫓기다
2||follow, pursue|追う|おう|쫓다
2||chase after|追いかける|おいかける|쫓아가다
2||throw out, kick out|追い出す|おいだす|쫓아내다
2||follow|後を追う|あとをおう|쫓아다니다
2||come after|追いかけてくる|おいかけてくる|쫓아오다
2||straight, all along|ずっと|ずっと|쭉
1|🍲|jjigae, stew|チゲ|チゲ|찌개
1||gain weight|太る|ふとる|찌다
1||be sultry, be sweltering|蒸す|むす|찌다
2||pierce, poke|刺す|さす|찌르다
2||frown|顔をしかめる|かおをしかめる|찌푸리다
2|📷|take (a photo)|撮る|とる|찍다
1||stamp|押す|おす|찍다
2||be stamped|付く|つく|찍히다
2||hot compress|温湿布|おんしっぷ|찜질
2||frown, scowl|顰める|しかめる|찡그리다
2||tear, rip|破る|やぶる|찢다
2||be torn, be ripped|破れる|やぶれる|찢어지다
1|🍵|tea|お茶|おちゃ|차
1|🚗|car, automobile|車|くるま|차
1||cold|冷たい|つめたい|차갑다
1||be full|満ちる|みちる|차다
1||kick|蹴る|ける|차다
1||wear|つける|つける|차다
1||cold|冷たい|つめたい|차다
2|🚉|road|車道|しゃどう|차도
2||rather|いっそ|いっそ|차라리
2|🚗|vehicle|車両|しゃりょう|차량
1||order, turn|順番|じゅんばん|차례
2|🚉|road|車道|しゃどう|차로
2||set the table|準備する|じゅんびする|차리다
2|🍳|menu|メニュー|メニュー|차림표
2||can't bear to|とても|とても|차마
2||discrimination|差別|さべつ|차별
2|💳|transportation charge|交通費|こうつうひ|차비
2|🚉|traffic lane|車線|しゃせん|차선
2||level|次元|じげん|차원
2||difference|差異|さい|차이
2||difference|相違点|そういてん|차이점
2||gradually|だんだん|だんだん|차차
2||vehicle window|車窓|しゃそう|차창
2||gradually|だんだん|だんだん|차츰
2|🧠|illusion, delusion|錯覚|さっかく|착각
1||kind, generous|善良|ぜんりょう|착하다
1|🥤|cold water|冷水|れいすい|찬물
2|🤝|agreement, consent|賛成|さんせい|찬성
1||truly|本当に|ほんとうに|참
2|🤝|participation|参加|さんか|참가
2||reference|参考|さんこう|참고
2|🥕|sesame oil|胡麻油|ごまあぶら|참기름
1||endure, withstand|堪える|こらえる|참다
2|🤝|attendance|出席|しゅっせき|참석
2|🧑|participant|出席者|しゅっせきしゃ|참석자
2|🤝|participation, involvement|参与|さんよ|참여
1|🍈|Korean melon|マクワウリ|マクワウリ|참외
2||truly, sincerely|本当に|ほんとうに|참으로
2||reference|参照|さんしょう|참조
2|🏠|window|窓|まど|창
2|🏠|by the window|窓際|まどぎわ|창가
2|🏠|warehouse, storage|倉庫|そうこ|창고
2||counter, window|窓口|まどぐち|창구
1|🏠|window|窓|まど|창문
2||outside the window|窓の外|まどのそと|창밖
2|🎭|creation|創作|そうさく|창작
2||creation|創造|そうぞう|창조
2|💗|embarrassment, shame|恥|はじ|창피
1||find, look for|探す|さがす|찾다
1||go visiting|会いに行く|あいにいく|찾아가다
2||find, spot|探し出す|さがしだす|찾아내다
2||go around|探し回る|さがしまわる|찾아다니다
1||look up, search|調べる|しらべる|찾아보다
2||go visiting|伺う|うかがう|찾아뵙다
1||come visiting|やってくる|やってくる|찾아오다
2||channel|チャンネル|チャンネル|채널
1|🥬|vegetable|野菜|やさい|채소
2||fill|満たす|みたす|채우다
2||selection, choice|採択|さいたく|채택
1|📚|book|本|ほん|책
2|✏️|student backpack|学生鞄|がくせいかばん|책가방
1||desk|机|つくえ|책상
2|💗|duty, responsibility|責任|せきにん|책임
2|💗|sense of responsibility|責任感|せきにんかん|책임감
2|🧑|person in charge|責任者|せきにんしゃ|책임자
2||be in charge|責任を負う|せきにんをおう|책임지다
1|📚|bookshelf|本棚|ほんだな|책장
2|🧑|winner, champion|チャンピオン|チャンピオン|챔피언
2||pack, take care of|用意する|よういする|챙기다
2|🧑|young woman, maiden|娘|むすめ|처녀
2||handling|処理|しょり|처리
2|🩺|prescription|処方|しょほう|처방
2|🩺|prescription|処方箋|しょほうせん|처방전
2|⚖️|punishment, penalty|処罰|しょばつ|처벌
1||first, beginning|初め|はじめ|처음
2||be faced with|直面する|ちょくめんする|처하다
1||thousand|千|せん|천
2||heaven|天国|てんごく|천국
2|⚡|thunder|雷|かみなり|천둥
1||ten million|千万|せんまん|천만
2||angel|天使|てんし|천사
2|🏠|ceiling|天井|てんじょう|천장
2|💪|genius|天才|てんさい|천재
2||Catholicism|カトリック|カトリック|천주교
1||slowly|ゆっくり|ゆっくり|천천히
2|⏰|season|季節|きせつ|철
2||good sense|分別|ふんべつ|철
2|🚉|rail, railroad|鉄道|てつどう|철도
2||thoroughly|徹底的に|てっていてきに|철저히
2||attachment|添付|てんぷ|첨부
1||first|初|はつ|첫
1||first day|初日|しょにち|첫날
2||first sight|一目|ひとめ|첫눈
2|⛅|first snow|初雪|はつゆき|첫눈
2|💗|first love|初恋|はつこい|첫사랑
2|💇|first impression|第一印象|だいいちいんしょう|첫인상
1||first|第一|だいいち|첫째
1|🧑|young person, youth|青年|せいねん|청년
1|👗|jeans|ジーンズ|ジーンズ|청바지
1|🧹|cleaning|清掃|せいそう|청소
2|🧺|vacuum cleaner|掃除機|そうじき|청소기
1|🧑|teenager|青少年|せいしょうねん|청소년
2||request, appeal|請う|こう|청하다
2|💍|marriage proposal|プロポーズ|プロポーズ|청혼
2||system|体系|たいけい|체계
2|💪|physical strength|体力|たいりょく|체력
2|🤝|face, honor|体面|たいめん|체면
2||body temperature|体温|たいおん|체온
1|🏀|gym, gymnasium|体育館|たいいくかん|체육관
2|🤸|gymnastics|体操|たいそう|체조
2||weight|体重|たいじゅう|체중
2||checked pattern|チェック|チェック|체크무늬
2||have indigestion|胃もたれする|いもたれする|체하다
2||experience|体験|たいけん|체험
1||look at, stare|見つめる|みつめる|쳐다보다
2|⏰|early autumn|初秋|しょしゅう|초가을
2|⏰|early winter|初冬|しょとう|초겨울
2||elementary level|初級|しょきゅう|초급
2|⏰|beginning, start|初期|しょき|초기
1|🤝|invitation|招待|しょうたい|초대
1|✉️|invitation|招待状|しょうたいじょう|초대장
1|🏫|elementary school|小学校|しょうがっこう|초등학교
1|🧑‍🏫|elementary school student|小学生|しょうがくせい|초등학생
2|🎨|green|緑|みどり|초록
1|🎨|green|緑|みどり|초록색
2||early stage, initial phase|序盤|じょばん|초반
2||first step, beginner level|初歩|しょほ|초보
2|🧑|beginner, novice|初心者|しょしんしゃ|초보자
2|⏰|early spring|初春|しょしゅん|초봄
2|🌙|crescent moon|三日月|みかづき|초승달
2|⏰|early summer|初夏|しょか|초여름
2|⏰|early evening|宵の口|よいのくち|초저녁
2||focus|焦点|しょうてん|초점
2||nervousness|焦り|あせり|초조
2||invitation|招待|しょうたい|초청
2|✉️|invitation card|招待状|しょうたいじょう|초청장
1|🍫|chocolate|チョコレート|チョコレート|초콜릿
2||unpolished, countrified|田舎くさい|いなかくさい|촌스럽다
2||gun, rifle|銃|じゅう|총
2||total|総|そう|총
2|🏛️|prime minister|総理|そうり|총리
2|🎭|shooting|撮影|さつえい|촬영
1||the highest, top|最高|さいこう|최고
2||the highest grade|最高級|さいこうきゅう|최고급
1|⏰|recently|最近|さいきん|최근
2||the largest, the most|最大|さいだい|최대
2||to the hilt, fully|最大限|さいだいげん|최대한
2|🙂|the best|最善|さいぜん|최선
2||the least, the fewest|最小|さいしょう|최소
2||as little as possible|最小限|さいしょうげん|최소한
2||latest, newest|最新|さいしん|최신
2||the lowest, bottom|最低|さいてい|최저
2||the last, the final|最終|さいしゅう|최종
2||the first|最初|さいしょ|최초
2||adding, addition|追加|ついか|추가
1||dance|踊る|おどる|추다
1|⏰|Chuseok|チュソク|チュソク|추석
2||memory|思い出|おもいで|추억
2|⛅|cold, chill|寒さ|さむさ|추위
2||propulsion, pushing|推進|すいしん|추진
2|🤝|recommendation|推薦|すいせん|추천
2|🤝|letter of recommendation|推薦書|すいせんしょ|추천서
2|🧠|guess|推測|すいそく|추측
1|⚽|soccer|サッカー|サッカー|축구
1|⚽|soccer ball|サッカーボール|サッカーボール|축구공
2|⚽|soccer field|サッカー場|サッカーじょう|축구장
2||reduction|縮小|しゅくしょう|축소
2|🎊|festival|祭り|まつり|축제
1|🎉|congratulations|お祝い|おいわい|축하
1|🏠|exit, way out|出口|でぐち|출구
2||departure|出国|しゅっこく|출국
1|🏢|going to work|出勤|しゅっきん|출근
2|🏢|way to work|出勤途中|しゅっきんとちゅう|출근길
1|🚌|departure, leaving|出発|しゅっぱつ|출발
2|👶|childbirth|出産|しゅっさん|출산
1|📚|attendance|出席|しゅっせき|출석
2||origin, background|出身|しゅっしん|출신
2||appearing|出演|しゅつえん|출연
1||going in and out, entry|出入り|でいり|출입
1||immigration|出入国|しゅつにゅうこく|출입국
1|🏢|business trip|出張|しゅっちょう|출장
1|🏢|commuting|出退勤|しゅつたいきん|출퇴근
2|📱|publishing|出版|しゅっぱん|출판
2||appearance|出現|しゅつげん|출현
1|💃|dance|踊り|おどり|춤
1||dance|踊る|おどる|춤추다
1||cold|寒い|さむい|춥다
2|🧠|impact|衝撃|しょうげき|충격
2||shocking|衝撃的|しょうげきてき|충격적
2|💬|advice|忠告|ちゅうこく|충고
2||collision, clash|衝突|しょうとつ|충돌
1||sufficient, enough|十分|じゅうぶん|충분하다
2||enough, sufficiently|十分に|じゅうぶんに|충분히
1|🎡|hobby|趣味|しゅみ|취미
1|🤝|cancellation|取り消し|とりけし|취소
2|🤝|getting a job|就業|しゅうぎょう|취업
2|📱|news coverage|取材|しゅざい|취재
1|🏢|getting a job|就職|しゅうしょく|취직
2||be drunk, be intoxicated|酔う|よう|취하다
2|🙂|taste, preference|趣向|しゅこう|취향
2||side|側面|そくめん|측면
1|🏠|floor, story|階|かい|층
1|🦷|dentist, dental clinic|歯医者|はいしゃ|치과
1||hit, strike|打つ|うつ|치다
1|🩺|cure, treatment|治療|ちりょう|치료
2|🩺|cure, treatment|治療法|ちりょうほう|치료법
2||pay|支払う|しはらう|치르다
1|👗|skirt|スカート|スカート|치마
2||size, measurement|寸法|すんぽう|치수
1|🪥|toothpaste|歯磨き粉|はみがきこ|치약
2||clean up, put away|片付ける|かたづける|치우다
2|🧀|cheese|チーズ|チーズ|치즈
1|🍲|fried chicken|フライドチキン|フライドチキン|치킨
1|🫂|friend|友達|ともだち|친구
2|👪|biological daughter|実の娘|じつのむすめ|친딸
2|👪|biological son|実の息子|じつのむすこ|친아들
2|👪|biological father|実の父|じつのちち|친아버지
2|👪|biological mother|実の母|じつのはは|친어머니
2|👪|one's elder sister|実の姉|じつのあね|친언니
2|👪|one's older brother|実の兄|じつのあに|친오빠
1|🙂|kindness, hospitality|親切|しんせつ|친절
2||wife's parents' home|実家|じっか|친정
1|👪|relative|親戚|しんせき|친척
1||close|親しい|したしい|친하다
1||seven|七|しち|칠
1||seventy|七十|しちじゅう|칠십
1|⏰|July|七月|しちがつ|칠월
1|✏️|blackboard|黒板|こくばん|칠판
2|🥱|saliva|唾|つば|침
1|🛏️|bed|ベッド|ベッド|침대
2|💬|silence|沈黙|ちんもく|침묵
1|🏠|bedroom|寝室|しんしつ|침실
1|🪥|toothbrush|歯ブラシ|はブラシ|칫솔
1|💬|praise, compliment|称賛|しょうさん|칭찬
1||card|カード|カード|카드
1|🍲|curry|カレー|カレー|카레
1|📷|camera|カメラ|カメラ|카메라
1|🍽️|cafe, coffee shop|カフェ|カフェ|카페
2||compartment, box|マス|マス|칸
1|🔪|knife|ナイフ|ナイフ|칼
1|🍲|kalguksu, noodle soup|カルグクス|カルグクス|칼국수
2||very dark, pitch-dark|真っ暗|まっくら|캄캄하다
1||Canada|カナダ|カナダ|캐나다
2|🤝|campaign|キャンペーン|キャンペーン|캠페인
2||huge|大きな|おおきな|커다랗다
2||get bigger, grow|大きくなる|おおきくなる|커지다
2|✂️|haircut|カット|カット|커트
2|🧺|curtain, drapes|カーテン|カーテン|커튼
1|☕|coffee|コーヒー|コーヒー|커피
1|🍽️|coffee shop|コーヒーショップ|コーヒーショップ|커피숍
1|💻|computer|コンピューター|コンピューター|컴퓨터
1||cup|カップ|カップ|컵
1|🍰|cake|ケーキ|ケーキ|케이크
1||light, ignite|つける|つける|켜다
1|👃|nose|鼻|はな|코
1|🐾|elephant|象|ぞう|코끼리
2||corner|コーナー|コーナー|코너
2|📺|comedy|コメディー|コメディー|코미디
2||course|コース|コース|코스
2|👗|overcoat, coat|コート|コート|코트
2|🎢|court|コート|コート|코트
2|🥱|nosebleed|鼻血|はなぢ|코피
2|🏢|membership resort|コンドミニアム|コンドミニアム|콘도
1|🎤|music concert|コンサート|コンサート|콘서트
1|🥤|cola, Coke|コーラ|コーラ|콜라
2||cough cough|ゴホンゴホン|ゴホンゴホン|콜록콜록
2||humming|鼻歌|はなうた|콧노래
1|🤧|runny nose|鼻水|はなみず|콧물
2|🥕|kongnamul, bean sprouts|大豆もやし|だいずもやし|콩나물
2||pleasant|快適|かいてき|쾌적하다
2||zzz|ぐうぐう|ぐうぐう|쿨쿨
2||thump, thud|ずしん|ずしん|쿵
1||size|大きさ|おおきさ|크기
1||grow|育つ|そだつ|크다
1||big, large|大きい|おおきい|크다
1|⏰|Christmas Day|クリスマス|クリスマス|크리스마스
2||cream|クリーム|クリーム|크림
2|🚉|broad street|大通り|おおどおり|큰길
2|💳|big money|大金|たいきん|큰돈
2|👪|eldest daughter|長女|ちょうじょ|큰딸
1|💬|shouting, yelling|大声|おおごえ|큰소리
2|👪|eldest son|長男|ちょうなん|큰아들
2|👪|uncle|伯父|おじ|큰아버지
2|👪|aunt|伯母|おば|큰어머니
2||big trouble|大変なこと|たいへんなこと|큰일
2||main family house|本家|ほんけ|큰집
2||classical music|クラシック音楽|クラシックおんがく|클래식
1||height|背|せ|키
2|🧺|key|キー|キー|키
2||kiss|キス|キス|키스
1||grow, raise|育てる|そだてる|키우다
2||be born with|生まれ付く|うまれつく|타고나다
1||burn|燃える|もえる|타다
1||ride, get on|乗る|のる|타다
1||mix, add|入れる|いれる|타다
2||receive|もらう|もらう|타다
2||blaze up, flare up|燃え上がる|もえあがる|타오르다
2|🫂|another person, stranger|他人|たにん|타인
1|🏓|table tennis|卓球|たっきゅう|탁구
2|🧺|table|テーブル|テーブル|탁자
2|🌱|birth|誕生|たんじょう|탄생
2||escape|脱出|だっしゅつ|탈출
2||tower|塔|とう|탑
2|🚌|boarding|搭乗|とうじょう|탑승
2|🧑|passenger|搭乗客|とうじょうきゃく|탑승객
1|🍲|sweet and sour pork|酢豚|すぶた|탕수육
1||Thailand|タイ|タイ|태국
1|🥋|taekwondo|テコンドー|テコンドー|태권도
1||Korean flag|太極旗|たいきょくき|태극기
1|🙂|attitude|態度|たいど|태도
2|☀️|sun|太陽|たいよう|태양
1||be born|生まれる|うまれる|태어나다
2||burn, ignite|燃やす|もやす|태우다
2||give a ride|乗せる|のせる|태우다
1|🌪️|typhoon|台風|たいふう|태풍
1|✉️|parcel delivery service|宅配|たくはい|택배
1|🚗|taxi, cab|タクシー|タクシー|택시
2||select, choose|選ぶ|えらぶ|택하다
2|🎭|TV actor, TV actress|タレント|タレント|탤런트
2||tunnel|トンネル|トンネル|터널
2||burst, pop|破裂させる|はれつさせる|터뜨리다
1|🚉|terminal|ターミナル|ターミナル|터미널
2||burst, explode|破裂する|はれつする|터지다
2||chin|顎|あご|턱
2||hair, fur|毛|け|털
2||shake off|払う|はらう|털다
2||empty|がらんと|がらんと|텅
1|🎾|tennis|テニス|テニス|테니스
1|🎾|tennis court|テニスコート|テニスコート|테니스장
2|📚|test|テスト|テスト|테스트
2||tape|テープ|テープ|테이프
1|📺|TV, television|テレビ|テレビ|텔레비전
1|🐾|rabbit|うさぎ|うさぎ|토끼
2|💬|discussion, debate|討論|とうろん|토론
1|🍅|tomato|トマト|トマト|토마토
1|⏰|Saturday|土曜日|どようび|토요일
2|💬|discussion, debate|討議|とうぎ|토의
2||vomit, throw up|吐く|はく|토하다
2||completely|全く|まったく|통
2||container, barrel|桶|おけ|통
2||statistics|統計|とうけい|통계
2||pass|通過|つうか|통과
2|📱|communication|通信|つうしん|통신
2|💬|interpretation|通訳|つうやく|통역
2||unification|統一|とういつ|통일
1|💳|bank book|通帳|つうちょう|통장
2|🤒|pain, ache|痛み|いたみ|통증
2||chubby|ぽっちゃり|ぽっちゃり|통통하다
2||flow, pass|通る|とおる|통하다
2|🚌|passing, passage|通行|つうこう|통행
1|📱|phone call|通話|つうわ|통화
1|🏢|leaving work|退勤|たいきん|퇴근
1|🩺|leaving the hospital|退院|たいいん|퇴원
2|🤝|retirement|退職|たいしょく|퇴직
2|💰|investment|投資|とうし|투자
2|🏛️|vote, ballot|投票|とうひょう|투표
1||fry|揚げる|あげる|튀기다
1|🍲|fried food|てんぷら|てんぷら|튀김
1|🚗|truck|トラック|トラック|트럭
2|💪|specialty, one's skill|特技|とくぎ|특기
1||special|特別|とくべつ|특별하다
1||specially, particularly|特別に|とくべつに|특별히
2|💪|characteristic, trait|特性|とくせい|특성
2||unusual|特殊|とくしゅ|특수
2||specific|特定|とくてい|특정
2||distinct characteristic|特徴|とくちょう|특징
1||specially, particularly|特に|とくに|특히
1||strong|丈夫|じょうぶ|튼튼하다
1||turn on, play|つける|つける|틀다
1||be wrong, be incorrect|間違う|まちがう|틀리다
2||sure enough|間違いない|まちがいない|틀림없다
2||surely enough|間違いなく|まちがいなく|틀림없이
2||gap, crack|隙間|すきま|틈
2||in spare moments|合間に|あいまに|틈틈이
1|👗|T-shirt|ティーシャツ|ティーシャツ|티셔츠
1||team|チーム|チーム|팀
2|🥕|green onion, scallion|ねぎ|ねぎ|파
2||destruction, devastation|破壊|はかい|파괴
2||dig|掘る|ほる|파다
2|⛅|wave|波|なみ|파도
1|🎨|blue|青色|あおいろ|파란색
2|🎨|blue|青|あお|파랑
1|🎨|blue|青い|あおい|파랗다
2|💅|permanent, permed hair|パーマ|パーマ|파마
2||file, binder|ファイル|ファイル|파일
2|👮|police box|交番|こうばん|파출소
2|🫂|partner|パートナー|パートナー|파트너
1|🎊|party|パーティー|パーティー|파티
2|🧠|judgment, decision|判断|はんだん|판단
2|💰|sale, selling|販売|はんばい|판매
2|👮|judge|判事|はんじ|판사
1|💪|arm|腕|うで|팔
1||eight|八|はち|팔
2||elbow|肘|ひじ|팔꿈치
1||sell|売る|うる|팔다
1||be sold|売られる|うられる|팔리다
1||eighty|八十|はちじゅう|팔십
1|⏰|August|八月|はちがつ|팔월
2|👗|fashion|ファッション|ファッション|패션
2|🍲|fast food, junk food|ファーストフード|ファーストフード|패스트푸드
2||fan|ファン|ファン|팬
2|👗|panties, briefs|パンティー|パンティー|팬티
2||spread out, flare out|広がる|ひろがる|퍼지다
2||quite, very much|凄く|すごく|퍽
2||page|ページ|ページ|페이지
2||publish|出版する|しゅっぱんする|펴내다
1||open, spread out|広げる|ひろげる|펴다
2|🧠|prejudice, bias|偏見|へんけん|편견
1||convenience, handiness|便利|べんり|편리
2|🍳|eating only what one wants|偏食|へんしょく|편식
1|💗|comfort, ease|気楽|きらく|편안
2||convenience|便宜|べんぎ|편의
1|🏬|convenience store|コンビニエンスストア|コンビニエンスストア|편의점
1|✉️|letter|手紙|てがみ|편지
1|🤒|be unwell|具合が悪い|ぐあいがわるい|편찮다
1||comfortable, easy|楽|らく|편하다
2||comfortably, easily|楽に|らくに|편히
2||be opened, be spread out|広げられる|ひろげられる|펼쳐지다
2||open, spread out|広げる|ひろげる|펼치다
2|💬|criticism, comment|評|ひょう|평
2|💬|evaluation|評価|ひょうか|평가
2||average, mean|平均|へいきん|평균
2||equality|平等|びょうどう|평등
2||ordinary, usual|平凡|へいぼん|평범하다
2|⏰|ordinary times|平常時|へいじょうじ|평상시
2|⏰|entire life|一生|いっしょう|평생
1|⏰|usual, usually|普段|ふだん|평소
1|⏰|weekday|平日|へいじつ|평일
2||peace|平和|へいわ|평화
2||peaceful|平和|へいわ|평화롭다
2||abolishment, repeal|廃止|はいし|폐지
2||cozy, mild|暖かい|あたたかい|포근하다
2||giving up|放棄|ほうき|포기
1|🍇|grape|ぶどう|ぶどう|포도
2|🥤|wine|ワイン|ワイン|포도주
1||wrapping, gift-wrapping|包装|ほうそう|포장
2||wrapping paper, wrapper|包装紙|ほうそうし|포장지
2|🍳|fork|フォーク|フォーク|포크
2||inclusion, coverage|包含|ほうがん|포함
2||wide, broad|幅広い|はばひろい|폭넓다
2|⚖️|violence|暴力|ぼうりょく|폭력
2|💥|explosion|爆発|ばくはつ|폭발
2|⛅|heavy snow, high snowfall|大雪|おおゆき|폭설
2|⛅|heavy rain, downpour|大雨|おおあめ|폭우
2|⛰️|waterfall, falls|滝|たき|폭포
2||table|表|ひょう|표
1||ticket|切符|きっぷ|표
2||surface|表面|ひょうめん|표면
2||indication, marking|表示|ひょうじ|표시
2|💇|facial expression|表情|ひょうじょう|표정
2||standard, criterion|標準|ひょうじゅん|표준
2|🗣️|official language|標準語|ひょうじゅんご|표준어
2||cover|表紙|ひょうし|표지
2||sign, notice|案内標識|あんないひょうしき|표지판
2|💬|expression, representation|表現|ひょうげん|표현
2||draw from, scoop up|すくう|すくう|푸다
1|🎨|blue, green|青い|あおい|푸르다
1||soundly|ぐっすり|ぐっすり|푹
2|✏️|starch, adhesive|糊|のり|풀
2|🌳|grass, herb|草|くさ|풀
1||untie|ほどく|ほどく|풀다
2||be untied|ほどける|ほどける|풀리다
2||be untied|ほどける|ほどける|풀어지다
2||bosom, arms|懐|ふところ|품
2||embrace, brood|抱く|だく|품다
2||quality|品質|ひんしつ|품질
1|🎡|scenery, scene|風景|ふうけい|풍경
2||smell, give off|漂う|ただよう|풍기다
2||rich, abundant|豊富|ほうふ|풍부하다
2|🎈|balloon|風船|ふうせん|풍선
2||custom|慣習|かんしゅう|풍속
2||manners and customs|風習|ふうしゅう|풍습
1|🍳|frying pan|フライパン|フライパン|프라이팬
1||France|フランス|フランス|프랑스
2||professional, specialist|プロ|プロ|프로
1|📺|program, list of shows|プログラム|プログラム|프로그램
2|🖨️|printer|プリンター|プリンター|프린터
2||plastic|プラスチック|プラスチック|플라스틱
1|🩸|blood|血|ち|피
1|🔋|tiredness, exhaustion|疲れ|つかれ|피곤
1||bloom, blossom|咲く|さく|피다
2|👀|tiredness, exhaustion|疲労|ひろう|피로
2||skin|肌|はだ|피부
2|🎡|summer vacation|避暑|ひしょ|피서
1|🎹|piano|ピアノ|ピアノ|피아노
1|🚬|smoke|吸う|すう|피우다
1|🍕|pizza|ピザ|ピザ|피자
2||avoid|避ける|さける|피하다
2||harm, damage|被害|ひがい|피해
2|🧑|victim, sufferer|被害者|ひがいしゃ|피해자
2|📚|writing, writing down|筆記|ひっき|필기
2||essentials, requirements|必須|ひっす|필수
2||essential|不可欠|ふかけつ|필수적
2||essentials, necessities|必需品|ひつじゅひん|필수품
1||need, necessity|必要|ひつよう|필요
2||necessity, need|必要性|ひつようせい|필요성
1|✏️|pencil case|筆箱|ふでばこ|필통
2|💬|excuse|口実|こうじつ|핑계
2||in fact, in truth|確かに|たしかに|하긴
1||one|一つ|ひとつ|하나
2||each, one by one|いちいち|いちいち|하나하나
2||one at a time, separately|いちいち|いちいち|하나하나
2||God|神様|かみさま|하느님
1|☁️|sky|空|そら|하늘
1|🎨|sky blue|空色|そらいろ|하늘색
1||do, perform|する|する|하다
2||too, excessively|あまりにも|あまりにも|하도
1|⏰|day|一日|いちにち|하루
2||boarding house, lodging|下宿|げしゅく|하숙
1|💳|boarding fee|下宿代|げしゅくだい|하숙비
1||boarding house|下宿|げしゅく|하숙집
1|🎨|white|白色|しろいろ|하얀색
2|🎨|white|白|しろ|하양
1|🎨|white|白い|しろい|하얗다
2||in any case, anyway|何はともあれ|なにはともあれ|하여튼
1||but, however|しかし|しかし|하지만
2|🚌|getting off, alighting|下車|げしゃ|하차
2|🥱|yawn|あくび|あくび|하품
2||ha-ha|はは|はは|하하
2|📐|major, department|学科|がっか|학과
1|🏫|school|学校|がっこう|학교
1|⏰|semester, term|学期|がっき|학기
1|⏰|school year|学年|がくねん|학년
2|💪|level of education|学歴|がくれき|학력
2|📐|learning, study|学問|がくもん|학문
2|🧑‍🏫|parents|保護者|ほごしゃ|학부모
2|💳|tuition, school expenses|学費|がくひ|학비
1|🧑‍🎓|student|学生|がくせい|학생
1|✏️|student identification|学生証|がくせいしょう|학생증
2|📚|learning, study|学習|がくしゅう|학습
2|✏️|stationery|学用品|がくようひん|학용품
1|🏫|private academy|塾|じゅく|학원
2|🧑‍🏫|scholar|学者|がくしゃ|학자
1||one|一|いち|한
2|💗|resentment, grief|恨み|うらみ|한
2||limit, end|限り|かぎり|한
2||middle, center|真ん中|まんなか|한가운데
1||leisurely, unhurried|暇|ひま|한가하다
1||Hangang River|漢江|ハンガン|한강
2|⏰|midwinter|真冬|まふゆ|한겨울
2||better, more|一層|いっそう|한결
2||limit, boundary|限界|げんかい|한계
1||Korea|韓国|かんこく|한국
2|🗣️|Korean, Korean language|韓国語|かんこくご|한국말
2|🗣️|Korean, Korean language|韓国語|かんこくご|한국어
2|🧑|Korean, Korean people|韓国人|かんこくじん|한국인
2||Korean, Korean style|韓国的|かんこくてき|한국적
2||Korean|韓国的|かんこくてき|한국적
1|✉️|Hangeul|ハングル|ハングル|한글
2||at a stroke, at one blow|一度に|いちどに|한꺼번에
2|⏰|midday, noon|真昼|まひる|한낮
2||a glance|一目|ひとめ|한눈
2|⏰|for a while|しばらく|しばらく|한동안
1||one or two|一つ二つ|ひとつふたつ|한두
2||one or two|一つ二つ|ひとつふたつ|한둘
2|⏰|one time, once|一時|いちじ|한때
2||temporarily, briefly|一時|いちじ|한때
2|🗣️|one word, single word|一言|ひとこと|한마디
2|✉️|classical Chinese|漢文|かんぶん|한문
2|⏰|midnight|真夜中|まよなか|한밤중
1|👗|hanbok|韓服|ハンボク|한복
2|⏰|instant, moment|一瞬|いっしゅん|한순간
2|🥱|sigh|溜め息|ためいき|한숨
1|🍲|Korean food|韓国料理|かんこくりょうり|한식
1|🍽️|Korean restaurant|韓国料理店|かんこくりょうりてん|한식집
2|⏰|midsummer|真夏|まなつ|한여름
1|🏠|Korean house|韓屋|ハノク|한옥
2|✉️|Chinese characters|漢字|かんじ|한자
1|🥤|a cup of, a drink|一杯|いっぱい|한잔
2||one side, one part|一方|いっぽう|한쪽
2|⏰|for a while|しばらく|しばらく|한참
2||peak, height|盛り|さかり|한창
2||at the peak, in bloom|盛り|さかり|한창
2||more, much more|一層|いっそう|한층
1|🤝|treat|奢り|おごり|한턱
2||on the other hand|一方|いっぽう|한편
1|👪|grandmother, granny|おばあさん|おばあさん|할머니
2|💳|installments|分割払い|ぶんかつばらい|할부
1|👪|grandfather, grandpa|おじいさん|おじいさん|할아버지
1|💰|discount, reduction|割引|わりびき|할인
2|🏬|discount store, outlet|ディスカウントストア|ディスカウントストア|할인점
1||together, along with|一緒に|いっしょに|함께
2||thoughtlessly, carelessly|むやみに|むやみに|함부로
2|📚|pass, success|合格|ごうかく|합격
2|🧑|successful applicant|合格者|ごうかくしゃ|합격자
2||total, sum total|合計|ごうけい|합계
2||rational|合理的|ごうりてき|합리적
2||rational, reasonable|合理的|ごうりてき|합리적
2|🤝|agreement, consensus|合意|ごうい|합의
2||combine, unite|合わせる|あわせる|합치다
2||combine, put together|合わせる|あわせる|합하다
1|✈️|aviation|航空|こうくう|항공
1|🚌|airline ticket|航空券|こうくうけん|항공권
2|💳|airfare, flight fare|航空運賃|こうくううんちん|항공료
1||always, all the time|いつも|いつも|항상
2|💬|protest, complaint|抗議|こうぎ|항의
1|☀️|sun|日|ひ|해
2||harm, damage|害|がい|해
2||solution, settlement|解決|かいけつ|해결
2||solution, answer|解決策|かいけつさく|해결책
2||accomplish|やり遂げる|やりとげる|해내다
2||applicable|該当|がいとう|해당
2|⛅|sunrise|日の出|ひので|해돋이
2||harmful, bad|有害|ゆうがい|해롭다
1||every year, each year|毎年|まいとし|해마다
2|🥕|seafood|海産物|かいさんぶつ|해물
2||liberation, setting free|解放|かいほう|해방
2|⛰️|beach, coast|海辺|うみべ|해변
2|🥕|seafood|海産物|かいさんぶつ|해산물
2||interpretation|解釈|かいしゃく|해석
2|💬|explanation|解説|かいせつ|해설
2||resolution, relief|解消|かいしょう|해소
2|🏖️|beach|海水浴場|かいすいよくじょう|해수욕장
2|⛰️|coast, seaside|海岸|かいがん|해안
1||foreign country, overseas|海外|かいがい|해외
1|🎡|overseas travel|海外旅行|かいがいりょこう|해외여행
2||damage, ruin|害する|がいする|해치다
2||key, core|核心|かくしん|핵심
2||handbag, purse|ハンドバッグ|ハンドバッグ|핸드백
1|🍲|hamburger|ハンバーガー|ハンバーガー|햄버거
2|⛅|sunshine, sunlight|日差し|ひざし|햇볕
1|☀️|sunlight|日差し|ひざし|햇빛
2|⛅|sunlight, sunshine|日差し|ひざし|햇살
1||action, behavior|行動|こうどう|행동
1|💗|blessing, luck|幸福|こうふく|행복
1|🤝|event, occasion|行事|ぎょうじ|행사
2|🏛️|exercise, use|行使|こうし|행사
2|🎢|venue, stage|イベント会場|イベントかいじょう|행사장
2||luck, fortune|幸運|こううん|행운
2||act, action|行為|こうい|행위
2|🏛️|administration|行政|ぎょうせい|행정
2||do, conduct|行う|おこなう|행하다
2||incense|線香|せんこう|향
2||scent, fragrance|香り|かおり|향기
2||improvement, enhancement|向上|こうじょう|향상
2|💗|perfume|香水|こうすい|향수
2||face, turn|向かう|むかう|향하다
2|🤝|permission, approval|許可|きょか|허가
2|🤝|approval, consent|許諾|きょだく|허락
1||waist, lower back|腰|こし|허리
2||belt|ベルト|ベルト|허리띠
2||thigh|太もも|ふともも|허벅지
2||permission, allowing|許容|きょよう|허용
2||ha-ha, ho-ho|はは|はは|허허
2||old, wornout|古い|ふるい|헌
2||rough, rugged|険しい|けわしい|험하다
2||wander, roam|さまよう|さまよう|헤매다
2||count|数える|かぞえる|헤아리다
1||part, bid farewell|別れる|わかれる|헤어지다
2||swim|泳ぐ|およぐ|헤엄치다
1|🏋️|gym|ジム|ジム|헬스클럽
1|👅|tongue|舌|した|혀
2|🏠|entrance, porch|玄関|げんかん|현관
1|💳|cash|現金|げんきん|현금
2|🧑|modern people|現代人|げんだいじん|현대인
2||modern|現代的|げんだいてき|현대적
2||modern, modernistic|現代的|げんだいてき|현대적
2||phenomenon|現象|げんしょう|현상
2||reality|現実|げんじつ|현실
2||realistic|現実的|げんじつてき|현실적
2||realistic, practical|現実的|げんじつてき|현실적
2||field, spot|現場|げんば|현장
1|⏰|now, present|現在|げんざい|현재
1||currently, now|現在|げんざい|현재
2|🤝|cooperation, collaboration|協力|きょうりょく|협력
2|🤝|cooperation, help|協力|きょうりょく|협조
1|👪|older brother|兄|あに|형
2|👪|older brother|兄さん|にいさん|형님
2||formation, building|形成|けいせい|형성
2||form, formality|形式|けいしき|형식
1|👪|brothers|兄弟|きょうだい|형제
2||form, shape|形態|けいたい|형태
2||circumstances|事情|じじょう|형편
2|🤝|benefit, advantage|恩恵|おんけい|혜택
2|💗|good feeling|好感|こうかん|호감
2|💗|curiosity, inquisitiveness|好奇心|こうきしん|호기심
2|🌰|walnut|くるみ|くるみ|호두
1|🐾|tiger|虎|とら|호랑이
2|🎃|pumpkin|カボチャ|カボチャ|호박
1|⛰️|lake|湖|みずうみ|호수
2||room|号室|ごうしつ|호실
2|🧵|pocket|ポケット|ポケット|호주머니
1||hotel|ホテル|ホテル|호텔
2|🙌|breathing, breath|呼吸|こきゅう|호흡
1||by any chance|もしかして|もしかして|혹시
2||or, if not|あるいは|あるいは|혹은
2||get scolded|叱られる|しかられる|혼나다
2||scold, rebuke|しかる|しかる|혼내다
1||alone|独り|ひとり|혼자
2||odd number|奇数|きすう|홀수
2||homepage|ホームページ|ホームページ|홈페이지
2|🤝|promotion, publicity|広報|こうほう|홍보
2|🌊|flood|洪水|こうずい|홍수
1|🍵|black tea|紅茶|こうちゃ|홍차
1|💗|anger, fury|怒り|いかり|화
1|🎨|painter, artist|画家|がか|화가
1||get angry, be furious|腹が立つ|はらがたつ|화나다
1||get angry with, be mad at|怒る|おこる|화내다
1||colorful, flashy|派手|はで|화려하다
2||picture, image|画面|がめん|화면
2|🧺|flower pot, plant pot|植木鉢|うえきばち|화분
1|⏰|Tuesday|火曜日|かようび|화요일
2|💅|make-up|化粧|けしょう|화장
2|🧺|dressing table|化粧台|けしょうだい|화장대
1|🚻|restroom, toilet|トイレ|トイレ|화장실
2|🧻|toilet paper|トイレットペーパー|トイレットペーパー|화장지
1|💅|cosmetics, makeup|化粧品|けしょうひん|화장품
2|🔥|fire|火災|かさい|화재
2|💬|topic|話題|わだい|화제
2||fine, sunny|麗らか|うららか|화창하다
2|💳|currency, money|貨幣|かへい|화폐
2|🤝|reconciliation|和解|わかい|화해
2||suddenly|さっと|さっと|확
2||expansion, enlargement|拡大|かくだい|확대
2||securing, obtaining|確保|かくほ|확보
2||spread, dispersion|拡散|かくさん|확산
2|🧠|belief, conviction|確信|かくしん|확신
2||certain, sure|確実|かくじつ|확실하다
2||certainly, surely|確かに|たしかに|확실히
2|🧠|check, affirmation|確認|かくにん|확인
2||expansion, extension|拡張|かくちょう|확장
2||environment|環境|かんきょう|환경
2|💰|refund, money back|払い戻し|はらいもどし|환불
2||illusion, fantasy|幻想|げんそう|환상
2||illusionary|幻想的|げんそうてき|환상적
2||illusionary, dreamy|幻想的|げんそうてき|환상적
2|🚉|transfer station|乗換駅|のりかええき|환승역
1|🤝|welcome|歓迎|かんげい|환영
2|🎊|welcome party, reception|歓迎会|かんげいかい|환영회
2|💳|exchange rate|為替レート|かわせレート|환율
1|🩺|patient, sick person|患者|かんじゃ|환자
1|💰|foreign exchange|両替|りょうがえ|환전
2||bright, light|明るい|あかるい|환하다
2|🙂|vitality, energy|活気|かっき|활기
2|🤝|activity, movement|活動|かつどう|활동
2|😊|active|活動的|かつどうてき|활동적
2||active, energetic|活動的|かつどうてき|활동적
2||lively, cheerful|活発|かっぱつ|활발하다
2||vigorously, energetically|活発に|かっぱつに|활발히
2||use, utilization|活用|かつよう|활용
2||wide open|ぱっと|ぱっと|활짝
2|🍣|raw fish|刺身|さしみ|회
2|💬|talk, meeting|会談|かいだん|회담
2|🩺|recovery, revitalization|回復|かいふく|회복
2|💳|membership fee, dues|会費|かいひ|회비
1|🏢|company, corporation|会社|かいしゃ|회사
1|💼|employee, office worker|会社員|かいしゃいん|회사원
1|🎨|gray|灰色|はいいろ|회색
2|🍻|staff dinner|飲み会|のみかい|회식
1||member|会員|かいいん|회원
1|🏢|meeting, conference|会議|かいぎ|회의
2|🏫|meeting room|会議室|かいぎしつ|회의실
2|👔|president|会長|かいちょう|회장
2|💬|talk, dialogue|会話|かいわ|회화
2||number of times, frequency|回数|かいすう|횟수
1|🚉|crosswalk, crossing|横断歩道|おうだんほどう|횡단보도
2||effect, efficacy|効果|こうか|효과
2||effective|効果的|こうかてき|효과적
2||effective, effectual|効果的|こうかてき|효과적
2|🤝|filial piety|親孝行|おやこうこう|효도
2||efficient|効率的|こうりつてき|효율적
2||efficient, effective|効率的|こうりつてき|효율적
2|🫂|devoted son|親孝行な息子|おやこうこうなむすこ|효자
1||after, later|後|あと|후
2||second half, latter part|後半|こうはん|후반
1|🫂|junior|後輩|こうはい|후배
2||candidate, candidacy|候補|こうほ|후보
2|🍲|dessert|デザート|デザート|후식
2|🥕|pepper|こしょう|こしょう|후추
2|💗|regret, remorse|後悔|こうかい|후회
2||regretful, remorseful|悔いが残る|くいがのこる|후회스럽다
2|📚|training, drill|訓練|くんれん|훈련
1||great, excellent|すばらしい|すばらしい|훌륭하다
2||steal, rob|盗む|ぬすむ|훔치다
1||by far, much|遥かに|はるかに|훨씬
1|🎡|leave, break|休暇|きゅうか|휴가
2|🎡|holiday season|休暇シーズン|きゅうかシーズン|휴가철
1||lounge, waiting room|休憩室|きゅうけいしつ|휴게실
2||portable|携帯|けいたい|휴대
1|📱|mobile phone|携帯電話|けいたいでんわ|휴대폰
2||break, rest|休憩|きゅうけい|휴식
2|🎢|resort, getaway|休養地|きゅうようち|휴양지
1|🎡|holiday|休日|きゅうじつ|휴일
1|🧻|tissue|ティッシュ|ティッシュ|휴지
1|🗑️|trash can|ゴミ箱|ごみばこ|휴지통
2|📚|leave of absence|休学|きゅうがく|휴학
2||imitation, mimicry|物真似|ものまね|흉내
1||flow, run|流れる|ながれる|흐르다
2||flow, stream|流れ|ながれ|흐름
1|☁️|cloudy|曇る|くもる|흐리다
2|🎨|black and white|白黒|しろくろ|흑백
1||wave, sway|振る|ふる|흔들다
2||wave, sway|揺れる|ゆれる|흔들리다
2||trace, mark|痕跡|こんせき|흔적
2||common, commonplace|よくある|よくある|흔하다
2||often, commonly|よく|よく|흔히
2||flow, run|流れる|ながれる|흘러가다
2||come out, ooze|流れ出す|ながれだす|흘러나오다
2||flow down, roll down|流れ落ちる|ながれおちる|흘러내리다
1||spill|こぼす|こぼす|흘리다
2|🪨|soil|土|つち|흙
2||absorption, intake|吸収|きゅうしゅう|흡수
2|🙂|interest, curiosity|興味|きょうみ|흥미
2||interesting, exciting|興味深い|きょうみぶかい|흥미롭다
2|💗|excitement, thrill|興奮|こうふん|흥분
2||scatter, disperse|散らばる|ちらばる|흩어지다
2|🎨|white|白い|しろい|희다
1|💗|hope|希望|きぼう|희망
2|🤝|sacrifice|犠牲|ぎせい|희생
1|🎨|white|白色|はくしょく|흰색
1|🔋|strength, power|力|ちから|힘
2||with all one's might|力いっぱい|ちからいっぱい|힘껏
1||strenuous, laborious|大変|たいへん|힘들다
2||work hard, try hard|尽力する|じんりょくする|힘쓰다
2||weakly, feebly|力なく|ちからなく|힘없이
2||strong, powerful|力強い|ちからづよい|힘차다
`,x=`🍎|apple|りんご|りんご|사과
🍌|banana|バナナ|バナナ|바나나
🍓|strawberry|いちご|いちご|딸기
🍚|rice (meal)|ご飯|ごはん|밥
🍞|bread|パン|パン|빵
🥚|egg|卵|たまご|달걀
🐟|fish|魚|さかな|생선
🥩|meat|肉|にく|고기
🥬|vegetable|野菜|やさい|채소
💧|water|水|みず|물
🍵|tea|お茶|おちゃ|차
☕|coffee|コーヒー|コーヒー|커피
🥛|milk|牛乳|ぎゅうにゅう|우유
🍺|beer|ビール|ビール|맥주
🍰|cake|ケーキ|ケーキ|케이크
🧂|salt|塩|しお|소금
🍬|sugar|砂糖|さとう|설탕
🍱|lunch box|弁当|べんとう|도시락
🍳|breakfast|朝ご飯|あさごはん|아침밥
🍲|dinner|晩ご飯|ばんごはん|저녁밥
🍽️|meal|食事|しょくじ|식사
🍣|sushi|寿司|すし|초밥
😋|delicious|おいしい|おいしい|맛있다
🌶️|spicy|辛い|からい|맵다
🍭|sweet|甘い|あまい|달다
🏠|house|家|いえ|집
🏫|school|学校|がっこう|학교
🏢|company|会社|かいしゃ|회사
🏥|hospital|病院|びょういん|병원
🚉|station|駅|えき|역
🏪|convenience store|コンビニ|コンビニ|편의점
🏨|hotel|ホテル|ホテル|호텔
🛫|airport|空港|くうこう|공항
🏦|bank|銀行|ぎんこう|은행
📚|library|図書館|としょかん|도서관
🍴|restaurant|レストラン|レストラン|식당
🌳|park|公園|こうえん|공원
🚻|restroom|トイレ|トイレ|화장실
🛒|supermarket|スーパー|スーパー|슈퍼마켓
💊|pharmacy|薬局|やっきょく|약국
⛩️|shrine|神社|じんじゃ|신사
🏯|castle|城|しろ|성
♨️|hot spring|温泉|おんせん|온천
🌊|sea|海|うみ|바다
⛰️|mountain|山|やま|산
🏞️|river|川|かわ|강
🚃|train|電車|でんしゃ|전철
🚌|bus|バス|バス|버스
🚕|taxi|タクシー|タクシー|택시
🚗|car|車|くるま|자동차
🚲|bicycle|自転車|じてんしゃ|자전거
🎫|ticket|切符|きっぷ|표
🗺️|map|地図|ちず|지도
🧳|luggage|荷物|にもつ|짐
🛂|passport|パスポート|パスポート|여권
🛎️|reservation|予約|よやく|예약
🎁|souvenir|お土産|おみやげ|기념품
💴|money|お金|おかね|돈
💵|cash|現金|げんきん|현금
💳|card|カード|カード|카드
🧾|receipt|レシート|レシート|영수증
📅|today|今日|きょう|오늘
⏭️|tomorrow|明日|あした|내일
⏮️|yesterday|昨日|きのう|어제
⌚|now|今|いま|지금
🌅|morning|朝|あさ|아침
🏙️|daytime|昼|ひる|낮
🌙|night|夜|よる|밤
⏰|time|時間|じかん|시간
🌸|spring|春|はる|봄
🏖️|summer|夏|なつ|여름
🍁|autumn|秋|あき|가을
⛄|winter|冬|ふゆ|겨울
🎂|birthday|誕生日|たんじょうび|생일
🛋️|day off|休み|やすみ|휴일
🎉|festival|祭り|まつり|축제
👤|person|人|ひと|사람
👨‍👩‍👧|family|家族|かぞく|가족
🧑‍🤝‍🧑|friend|友達|ともだち|친구
👩|mother|母|はは|어머니
👨|father|父|ちち|아버지
👶|child|子供|こども|아이
🧑‍🏫|teacher|先生|せんせい|선생님
🧑‍🎓|student|学生|がくせい|학생
💑|boyfriend / girlfriend|恋人|こいびと|연인
👦|older brother|兄|あに|형, 오빠
👧|older sister|姉|あね|누나, 언니
🧒|younger brother|弟|おとうと|남동생
👱‍♀️|younger sister|妹|いもうと|여동생
🏷️|name|名前|なまえ|이름
🌏|country|国|くに|나라
🗾|Japan|日本|にほん|일본
🇰🇷|Korea|韓国|かんこく|한국
💬|word|言葉|ことば|말, 단어
👀|eye|目|め|눈
👂|ear|耳|みみ|귀
👃|nose|鼻|はな|코
👄|mouth|口|くち|입
✋|hand|手|て|손
🦶|foot|足|あし|발
💇|hair|髪|かみ|머리카락
💗|heart, mind|心|こころ|마음
🤧|cold (illness)|風邪|かぜ|감기
🤕|painful|痛い|いたい|아프다
😊|happy|嬉しい|うれしい|기쁘다
😢|sad|悲しい|かなしい|슬프다
😆|fun|楽しい|たのしい|즐겁다
😨|scary|怖い|こわい|무섭다
😴|sleepy|眠い|ねむい|졸리다
😩|tired|疲れた|つかれた|피곤하다
😍|to like|好き|すき|좋아하다
🙅|to dislike|嫌い|きらい|싫어하다
😌|relief|安心|あんしん|안심
🥰|love|愛|あい|사랑
😳|embarrassed|恥ずかしい|はずかしい|부끄럽다
😠|to get angry|怒る|おこる|화내다
🙏|thank you|ありがとう|ありがとう|고마워요
🙇|I'm sorry|ごめんなさい|ごめんなさい|미안해요
👋|hello|こんにちは|こんにちは|안녕하세요
🌄|good morning|おはよう|おはよう|좋은 아침
🌃|good night|おやすみ|おやすみ|잘 자요
🙋|excuse me|すみません|すみません|저기요, 실례합니다
⭕|yes|はい|はい|네
❌|no|いいえ|いいえ|아니요
🛍️|please give me|ください|ください|주세요
💲|how much|いくら|いくら|얼마
📍|here|ここ|ここ|여기
👉|there|そこ|そこ|거기
❓|where|どこ|どこ|어디
🕐|when|いつ|いつ|언제
🤔|what|何|なに|무엇
🕵️|who|誰|だれ|누구
➡️|right|右|みぎ|오른쪽
⬅️|left|左|ひだり|왼쪽
🔼|above|上|うえ|위
🔽|below|下|した|아래
⏩|front|前|まえ|앞
🔙|behind|後ろ|うしろ|뒤
🍙|to eat|食べる|たべる|먹다
🥤|to drink|飲む|のむ|마시다
👁️|to see|見る|みる|보다
🎧|to listen|聞く|きく|듣다
🗣️|to speak|話す|はなす|말하다
📖|to read|読む|よむ|읽다
✍️|to write|書く|かく|쓰다
🏃|to run|走る|はしる|달리다
🚶|to walk|歩く|あるく|걷다
🛌|to sleep|寝る|ねる|자다
⏰|to wake up|起きる|おきる|일어나다
🚪|to go|行く|いく|가다
🏡|to come|来る|くる|오다
↩️|to go home|帰る|かえる|돌아가다
🛒|to buy|買う|かう|사다
🏪|to sell|売る|うる|팔다
🎁|to give|あげる|あげる|주다
🤝|to meet|会う|あう|만나다
💭|to think|思う|おもう|생각하다
💡|to understand|分かる|わかる|알다, 이해하다
📝|to study|勉強する|べんきょうする|공부하다
💼|to work|働く|はたらく|일하다
🎤|to sing|歌う|うたう|노래하다
💃|to dance|踊る|おどる|춤추다
🏊|to swim|泳ぐ|およぐ|수영하다
🧑‍🍳|to make|作る|つくる|만들다
⏳|to wait|待つ|まつ|기다리다
🔍|to look for|探す|さがす|찾다
🙌|to help|手伝う|てつだう|돕다
👜|to hold|持つ|もつ|들다, 가지다
🛁|to take a bath|お風呂に入る|おふろにはいる|목욕하다
🔧|to use|使う|つかう|사용하다
😂|to laugh|笑う|わらう|웃다
😭|to cry|泣く|なく|울다
🎈|to play|遊ぶ|あそぶ|놀다
📞|to make a call|電話する|でんわする|전화하다
🔓|to open|開ける|あける|열다
🔒|to close|閉める|しめる|닫다
🪑|to sit|座る|すわる|앉다
🧍|to stand|立つ|たつ|서다
🐘|big|大きい|おおきい|크다
🐭|small|小さい|ちいさい|작다
🥵|hot (weather)|暑い|あつい|덥다
🥶|cold (weather)|寒い|さむい|춥다
🆕|new|新しい|あたらしい|새롭다
🏚️|old (thing)|古い|ふるい|오래되다
💸|expensive|高い|たかい|비싸다
🏷️|cheap|安い|やすい|싸다
⚡|fast|速い|はやい|빠르다
🐢|slow|遅い|おそい|느리다
👍|good|いい|いい|좋다
👎|bad|悪い|わるい|나쁘다
✨|pretty, clean|きれい|きれい|예쁘다, 깨끗하다
🐱|cute|かわいい|かわいい|귀엽다
💪|strong|強い|つよい|강하다
🪶|light (weight)|軽い|かるい|가볍다
🏋️|heavy|重い|おもい|무겁다
📏|long|長い|ながい|길다
✂️|short|短い|みじかい|짧다
🧭|far|遠い|とおい|멀다
🚏|near|近い|ちかい|가깝다
🙆|easy|簡単|かんたん|쉽다
🧩|difficult|難しい|むずかしい|어렵다
📢|noisy|うるさい|うるさい|시끄럽다
🤫|quiet|静か|しずか|조용하다
👌|all right|大丈夫|だいじょうぶ|괜찮다
🏃‍♀️|busy|忙しい|いそがしい|바쁘다
🤩|interesting|面白い|おもしろい|재미있다
💎|precious|大切|たいせつ|소중하다
⚠️|dangerous|危ない|あぶない|위험하다
🆘|help me!|助けて|たすけて|도와주세요
☀️|sun|太陽|たいよう|태양
🌧️|rain|雨|あめ|비
❄️|snow|雪|ゆき|눈
🌬️|wind|風|かぜ|바람
☁️|cloud|雲|くも|구름
🌤️|weather|天気|てんき|날씨
🌌|sky|空|そら|하늘
⭐|star|星|ほし|별
🌷|flower|花|はな|꽃
🌲|tree|木|き|나무
🐶|dog|犬|いぬ|개
🐈|cat|猫|ねこ|고양이
🐦|bird|鳥|とり|새
📱|cell phone|携帯|けいたい|휴대폰
💻|computer|パソコン|パソコン|컴퓨터
📕|book|本|ほん|책
👛|wallet|財布|さいふ|지갑
⏱️|clock, watch|時計|とけい|시계
👕|clothes|服|ふく|옷
👟|shoes|靴|くつ|신발
☂️|umbrella|傘|かさ|우산
👓|glasses|眼鏡|めがね|안경
🎒|bag|かばん|かばん|가방
🔑|key|鍵|かぎ|열쇠
🪟|window|窓|まど|창문
🚪|door|ドア|ドア|문
🛏️|bed|ベッド|ベッド|침대
📺|television|テレビ|テレビ|텔레비전
✉️|letter|手紙|てがみ|편지
📷|photo|写真|しゃしん|사진
🎵|music|音楽|おんがく|음악
🎬|movie|映画|えいが|영화
🎮|game|ゲーム|ゲーム|게임
📰|newspaper|新聞|しんぶん|신문
🖊️|pen|ペン|ペン|펜`.split(`
`).map(e=>{let[t,n,r,i,a]=e.split(`|`);return{id:`b:${n}`,emoji:t,en:n,ja:r,kana:i,ko:a,level:1,mine:!1}}),ie=new Set(x.map(e=>e.ko)),S=re.trim().split(`
`).map(e=>{let[t,n,r,i,a,o]=e.split(`|`);return{id:`k:${o}|${r}`,emoji:n,en:r,ja:i,kana:a,ko:o,level:Number(t),mine:!1}}).filter((e,t,n)=>!ie.has(e.ko)&&n.findIndex(t=>t.id===e.id)===t),ae=[...x,...S],oe=[...ae].sort((e,t)=>e.ko.localeCompare(t.ko,`ko`)),se={1:`초급`,2:`중급`},ce=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),C=e(((e,t)=>{t.exports=ce()}))();function le({text:e,lang:t,label:n}){return!y||!e?null:(0,C.jsx)(`button`,{type:`button`,className:`speak-btn`,"aria-label":`${n} 발음 듣기`,onClick:n=>{n.stopPropagation(),ne(e,t)},children:`🔊`})}var ue=(e,t,n)=>e.length>n?` long`:e.length>t?` mid`:``;function de({word:e}){return e.mine?(0,C.jsx)(`span`,{className:`mine-badge`,children:`내 단어`}):se[e.level]?(0,C.jsx)(`span`,{className:`level-badge lv${e.level}`,children:se[e.level]}):null}function fe({word:e,flip:t,flipped:n}){let r=e.kana?v(e.kana):``,i=e.kana&&e.kana!==e.ja,a=(0,C.jsxs)(C.Fragment,{children:[e.en&&(0,C.jsxs)(`div`,{className:`lang`,children:[(0,C.jsx)(`span`,{className:`flag`,"aria-label":`영어`,children:`🇺🇸`}),(0,C.jsx)(`div`,{className:`lang-body`,children:(0,C.jsx)(`p`,{className:`w-en`+ue(e.en,14,24),lang:`en`,children:e.en})}),(0,C.jsx)(le,{text:e.en,lang:`en-US`,label:`영어`})]}),e.ja&&(0,C.jsxs)(`div`,{className:`lang`,children:[(0,C.jsx)(`span`,{className:`flag`,"aria-label":`일본어`,children:`🇯🇵`}),(0,C.jsxs)(`div`,{className:`lang-body`,children:[(0,C.jsx)(`p`,{className:`w-ja`+ue(e.ja,5,8),lang:`ja`,children:e.ja}),(i||r)&&(0,C.jsxs)(`p`,{className:`w-read`,children:[i&&(0,C.jsx)(`span`,{lang:`ja`,children:e.kana}),i&&r&&` · `,r]})]}),(0,C.jsx)(le,{text:e.kana||e.ja,lang:`ja-JP`,label:`일본어`})]})]});return t?(0,C.jsx)(`div`,{className:`wcard flip ${n?`flipped`:``}`,"aria-label":n?`앞면으로 뒤집기`:`뒤집어서 정답 보기`,children:(0,C.jsxs)(`div`,{className:`flip-inner`,children:[(0,C.jsxs)(`div`,{className:`face front`,"aria-hidden":n,children:[e.emoji&&(0,C.jsx)(`div`,{className:`w-emoji`,children:e.emoji}),(0,C.jsx)(`p`,{className:`w-ko big`+ue(e.ko,5,7),children:e.ko}),(0,C.jsx)(de,{word:e}),(0,C.jsx)(`p`,{className:`tap-hint`,children:`영어·일본어로 뭘까요? 눌러서 확인 👆`})]}),(0,C.jsx)(`div`,{"aria-hidden":!n,className:`back-wrap`,children:(0,C.jsxs)(`div`,{className:`face back`,children:[a,(0,C.jsxs)(`div`,{className:`lang`,children:[(0,C.jsx)(`span`,{className:`flag`,"aria-label":`한국어`,children:`🇰🇷`}),(0,C.jsx)(`div`,{className:`lang-body`,children:(0,C.jsx)(`p`,{className:`w-ko`,children:e.ko})})]})]})})]})}):(0,C.jsx)(`div`,{className:`wcard`,children:(0,C.jsxs)(`div`,{className:`face open`,children:[(0,C.jsxs)(`div`,{className:`open-head`,children:[e.emoji&&(0,C.jsx)(`div`,{className:`w-emoji small-emoji`,children:e.emoji}),(0,C.jsx)(`p`,{className:`w-ko big`+ue(e.ko,5,7),children:e.ko}),(0,C.jsx)(de,{word:e})]}),a]})})}var pe=0;function me(){pe++===0&&document.documentElement.classList.add(`locked`);let e=!1;return()=>{e||(e=!0,--pe===0&&document.documentElement.classList.remove(`locked`))}}function he({words:e,title:t,flip:n,onShown:r,onClose:i}){let[a,o]=(0,l.useState)(0),[s,c]=(0,l.useState)(!1),[u,d]=(0,l.useState)(null),f=(0,l.useRef)(null),p=(0,l.useRef)(null),m=e.length,h=e[a]??null;(0,l.useEffect)(()=>{h&&r?.(h.id)},[a]),(0,l.useEffect)(()=>{let e=me(),t=e=>{e.key===`Escape`?_():e.key===`ArrowRight`?g():e.key===` `&&(e.preventDefault(),c(e=>!e))};return window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`keydown`,t),e()}});let g=()=>{!u&&h&&(d(`left`),setTimeout(()=>{o(e=>e+1),c(!1),d(null)},220))},_=()=>{u!==`down`&&(d(`down`),setTimeout(i,200))};return(0,C.jsxs)(`div`,{className:`popup ${u===`down`?`popup-out`:``}`,role:`dialog`,"aria-modal":`true`,"aria-label":t,children:[(0,C.jsxs)(`div`,{className:`popup-top`,children:[(0,C.jsxs)(`span`,{className:`popup-title`,children:[t,` `,h&&m>1?`${a+1} / ${m}`:``]}),(0,C.jsx)(`button`,{type:`button`,className:`icon-btn light`,"aria-label":`닫기`,onClick:_,children:`✕`})]}),h?(0,C.jsx)(`div`,{ref:p,className:`pop-card ${u===`left`?`card-out`:``}`,onPointerDown:e=>{e.target.closest(`button`)||(f.current={x:e.clientX,moved:!1})},onPointerMove:e=>{if(!f.current||!p.current)return;let t=e.clientX-f.current.x;Math.abs(t)>8&&(f.current.moved=!0),f.current.moved&&(p.current.style.transform=`translateX(${t}px) rotate(${t/25}deg)`)},onPointerUp:e=>{if(!f.current)return;let{x:t,moved:r}=f.current;f.current=null,p.current&&(p.current.style.transform=``),r&&Math.abs(e.clientX-t)>70?g():!r&&n&&c(e=>!e)},onPointerCancel:()=>{f.current=null,p.current&&(p.current.style.transform=``)},children:(0,C.jsx)(fe,{word:h,flip:n,flipped:s})},a):(0,C.jsxs)(`div`,{className:`pop-card pop-end`,children:[(0,C.jsx)(`div`,{className:`pop-end-icon`,children:`🎉`}),(0,C.jsx)(`p`,{className:`end-title`,children:`오늘 단어를 모두 봤어요`}),(0,C.jsx)(`p`,{className:`muted small`,children:`내일은 새로운 단어가 기다려요.`})]},`end`),(0,C.jsxs)(`div`,{className:`popup-actions`,children:[h&&a<m-1&&(0,C.jsx)(`button`,{type:`button`,className:`pop-btn ghost`,onClick:g,children:`다음 단어 ›`}),h&&a===m-1&&m>1&&(0,C.jsx)(`button`,{type:`button`,className:`pop-btn ghost`,onClick:g,children:`다 봤어요 ✓`}),(0,C.jsx)(`button`,{type:`button`,className:`pop-btn main`,onClick:_,children:`닫기`})]})]})}function ge({words:e,onOpen:t,onEdit:n}){let[r,i]=(0,l.useState)(``),[a,o]=(0,l.useState)(`all`),[s,c]=(0,l.useState)(40),u=r.trim().toLowerCase(),d=e.filter(e=>(a===`all`||(a===`mine`?e.mine:!e.mine&&e.level===a))&&(!u||[e.ko,e.en,e.ja,e.kana].some(e=>e&&e.toLowerCase().includes(u)))),f=e.filter(e=>e.mine).length;return(0,C.jsxs)(`section`,{className:`wordbook`,children:[(0,C.jsxs)(`h2`,{className:`section-title`,children:[`📒 단어장 `,(0,C.jsxs)(`span`,{className:`muted small`,children:[e.length,`개`]})]}),(0,C.jsx)(`input`,{className:`search`,type:`search`,value:r,onChange:e=>{i(e.target.value),c(40)},placeholder:`한국어·영어·일본어로 찾기`,"aria-label":`단어 찾기`}),(0,C.jsxs)(`div`,{className:`filters`,children:[(0,C.jsx)(`button`,{type:`button`,className:`chip ${a===`all`?`active`:``}`,onClick:()=>o(`all`),children:`전체`}),[1,2].map(e=>(0,C.jsx)(`button`,{type:`button`,className:`chip ${a===e?`active`:``}`,onClick:()=>{o(e),c(40)},children:se[e]},e)),(0,C.jsxs)(`button`,{type:`button`,className:`chip ${a===`mine`?`active`:``}`,onClick:()=>o(`mine`),children:[`✏️ 내 단어 `,f]})]}),d.length===0?(0,C.jsx)(`p`,{className:`empty muted`,children:a===`mine`&&!u?`아래 + 버튼으로 내 단어를 추가해 보세요.`:`찾는 단어가 없어요.`}):(0,C.jsx)(`ul`,{className:`words`,children:d.slice(0,s).map(e=>(0,C.jsxs)(`li`,{className:`word-row`,children:[(0,C.jsxs)(`button`,{type:`button`,className:`word-main`,onClick:()=>t(e),children:[(0,C.jsx)(`span`,{className:`row-emoji`,"aria-hidden":!0,children:e.emoji||`·`}),(0,C.jsxs)(`span`,{className:`row-text`,children:[(0,C.jsxs)(`strong`,{children:[e.ko,!e.mine&&se[e.level]&&(0,C.jsx)(`span`,{className:`row-level lv${e.level}`,children:se[e.level]})]}),(0,C.jsxs)(`span`,{className:`row-sub`,children:[e.en,e.en&&e.ja&&` · `,(0,C.jsx)(`span`,{lang:`ja`,children:e.ja})]})]})]}),e.mine&&(0,C.jsx)(`button`,{type:`button`,className:`icon-btn`,"aria-label":`${e.ko} 고치기`,onClick:()=>n(e),children:`✏️`})]},e.id))}),d.length>s&&(0,C.jsxs)(`button`,{type:`button`,className:`more-btn`,onClick:()=>c(e=>e+60),children:[`더 보기 (`,d.length-s,`개 남음)`]})]})}function _e({title:e,onDismiss:t,children:n}){return(0,l.useEffect)(()=>{let e=e=>e.key===`Escape`&&t();return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[t]),(0,C.jsx)(`div`,{className:`dim`,onMouseDown:e=>e.target===e.currentTarget&&t(),children:(0,C.jsxs)(`section`,{className:`sheet`,role:`dialog`,"aria-label":e,children:[(0,C.jsxs)(`header`,{className:`sheet-head`,children:[(0,C.jsx)(`h2`,{children:e}),(0,C.jsx)(`button`,{type:`button`,className:`icon-btn`,"aria-label":`닫기`,onClick:t,children:`✕`})]}),n]})})}var ve=null,ye=new Set;function be(e){return new Promise(t=>{ve?.resolve(!1),ve={...e,resolve:t},ye.forEach(e=>e())})}function xe(e){if(!ve)return;let{resolve:t}=ve;ve=null,ye.forEach(e=>e()),t(e)}function Se({title:e,message:t,confirmText:n=`확인`,cancelText:r=`취소`,tone:i=`default`,icon:a}){return be({kind:`confirm`,title:e,message:t,confirmText:n,cancelText:r,tone:i,icon:a})}function Ce({title:e,message:t,confirmText:n=`확인`,tone:r=`default`,icon:i}){return be({kind:`alert`,title:e,message:t,confirmText:n,tone:r,icon:i})}var we=e=>(ye.add(e),()=>ye.delete(e)),Te={default:`💬`,danger:`🗑️`,warn:`⚠️`};function Ee(){let e=(0,l.useSyncExternalStore)(we,()=>ve),t=(0,l.useRef)(null);if((0,l.useEffect)(()=>{if(!e)return;document.documentElement.classList.add(`dialog-open`),t.current?.focus();let n=e=>{e.key===`Escape`&&(e.stopPropagation(),xe(!1))};return window.addEventListener(`keydown`,n,!0),()=>{window.removeEventListener(`keydown`,n,!0),document.documentElement.classList.remove(`dialog-open`)}},[e]),!e)return null;let n=e.kind===`confirm`,r=e.icon??Te[e.tone]??Te.default;return(0,C.jsx)(`div`,{className:`dialog-dim`,onMouseDown:e=>e.target===e.currentTarget&&xe(!1),children:(0,C.jsxs)(`div`,{ref:t,tabIndex:-1,className:`dialog dialog-${e.tone}`,role:n?`alertdialog`:`dialog`,"aria-modal":`true`,"aria-labelledby":`dialog-title`,"aria-describedby":`dialog-message`,children:[(0,C.jsx)(`div`,{className:`dialog-icon`,"aria-hidden":!0,children:r}),(0,C.jsx)(`h2`,{id:`dialog-title`,children:e.title}),e.message&&(0,C.jsx)(`p`,{id:`dialog-message`,className:`dialog-message`,children:e.message}),(0,C.jsxs)(`div`,{className:`dialog-actions`,children:[n&&(0,C.jsx)(`button`,{type:`button`,className:`dialog-btn cancel`,onClick:()=>xe(!1),children:e.cancelText}),(0,C.jsx)(`button`,{type:`button`,className:`dialog-btn ok ${e.tone}`,onClick:()=>xe(!0),children:e.confirmText})]})]})})}var w=`haru-words-demo`,T={ko:40,en:60,ja:40,kana:40,emoji:16},De=2e3,Oe={popup:!0,dailyCount:5,flip:!1,levels:[1,2]},ke=2,Ae=()=>({mine:[],stats:{},daily:null,settings:{...Oe}}),E=(e,t)=>typeof e==`string`?e.trim().slice(0,t):``,D=e=>Number.isFinite(e)&&e>=0?Math.floor(e):0;function je(e){let t=Ae();if(!e||typeof e!=`object`)return t;let n=new Set;for(let r of Array.isArray(e.mine)?e.mine.slice(0,De):[]){if(!r||typeof r.id!=`string`||!/^m:[\w-]{1,64}$/.test(r.id)||n.has(r.id))continue;let e=Ne(r);e&&(n.add(r.id),t.mine.push({...e,id:r.id,mine:!0,createdAt:D(r.createdAt)}))}if(e.stats&&typeof e.stats==`object`)for(let[n,r]of Object.entries(e.stats))typeof n==`string`&&n.length<=80&&r&&typeof r==`object`&&(t.stats[n]={n:D(r.n),last:D(r.last)});let r=e.daily;r&&typeof r.date==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&Array.isArray(r.ids)&&r.v===ke&&(t.daily={date:r.date,v:ke,ids:r.ids.filter(e=>typeof e==`string`).slice(0,20)});let i=e.settings&&typeof e.settings==`object`?e.settings:{};return t.settings={popup:i.popup!==!1,flip:i.flip===!0,levels:Me(i.levels),dailyCount:Number.isInteger(i.dailyCount)&&i.dailyCount>=1&&i.dailyCount<=20?i.dailyCount:Oe.dailyCount},t}function Me(e){let t=Array.isArray(e)?[1,2].filter(t=>e.includes(t)):[];return t.length?t:[...Oe.levels]}function Ne(e){let t={emoji:E(e.emoji,T.emoji)||`📝`,ko:E(e.ko,T.ko),en:E(e.en,T.en),ja:E(e.ja,T.ja),kana:E(e.kana,T.kana)};return!t.kana&&t.ja&&_(t.ja)&&(t.kana=t.ja),t.kana&&!_(t.kana)&&(t.kana=``),!t.ko||!(t.en||t.ja)?null:t}function Pe(){try{return je(JSON.parse(localStorage.getItem(w)))}catch{return Ae()}}function Fe(e){localStorage.setItem(w,JSON.stringify(e))}var Ie=e=>[...ae,...e.mine];function Le(e=Date.now()){let t=new Date(e),n=e=>String(e).padStart(2,`0`);return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function Re(e,t=Date.now()){let n=Le(t),r=e.settings.levels,i=Ie(e).filter(e=>e.mine||r.includes(e.level)),a=new Set(i.map(e=>e.id)),o=e.settings.dailyCount,s=e.daily?.date===n?e.daily.ids.filter(e=>a.has(e)).slice(0,o):[];if(s.length<o){let t=new Set(s),n=i.filter(e=>!t.has(e.id)).map(t=>({id:t.id,n:e.stats[t.id]?.n??0,mine:+!!t.mine,r:Math.random()}));n.sort((e,t)=>e.n-t.n||t.mine-e.mine||e.r-t.r),s.push(...n.slice(0,o-s.length).map(e=>e.id))}return{date:n,v:ke,ids:s}}var ze=(e,t)=>!!(e&&t&&e.date===t.date&&e.v===t.v&&e.ids.join()===t.ids.join());function Be({word:e,onSave:t,onDelete:n,onClose:r}){let[i,a]=(0,l.useState)({ko:e?.ko??``,en:e?.en??``,ja:e?.ja??``,kana:e?.kana&&e.kana!==e.ja?e.kana:``,emoji:e?.emoji&&e.emoji!==`📝`?e.emoji:``}),o=e=>t=>a(n=>({...n,[e]:t.target.value})),s=i.kana.trim()&&!_(i.kana.trim()),c=i.kana.trim()||(_(i.ja.trim())?i.ja.trim():``),u=s?null:Ne(i),d=i.ko.trim()?!i.en.trim()&&!i.ja.trim()?`영어나 일본어 중 하나는 적어 주세요.`:s?`읽는 법은 히라가나나 가타카나로 적어 주세요.`:``:`한국어 뜻을 적어 주세요.`;return(0,C.jsx)(_e,{title:e?`내 단어 고치기`:`내 단어 추가`,onDismiss:r,children:(0,C.jsxs)(`form`,{className:`form`,onSubmit:e=>{e.preventDefault(),u&&t(u)},children:[(0,C.jsxs)(`label`,{children:[(0,C.jsx)(`span`,{className:`label`,children:`🇰🇷 한국어 뜻 *`}),(0,C.jsx)(`input`,{value:i.ko,onChange:o(`ko`),maxLength:T.ko,placeholder:`예) 고양이`,autoFocus:!e})]}),(0,C.jsxs)(`label`,{children:[(0,C.jsx)(`span`,{className:`label`,children:`🇺🇸 영어`}),(0,C.jsx)(`input`,{value:i.en,onChange:o(`en`),maxLength:T.en,placeholder:`예) cat`,lang:`en`,autoCapitalize:`none`})]}),(0,C.jsxs)(`label`,{children:[(0,C.jsx)(`span`,{className:`label`,children:`🇯🇵 일본어 (한자나 가나)`}),(0,C.jsx)(`input`,{value:i.ja,onChange:o(`ja`),maxLength:T.ja,placeholder:`예) 猫`,lang:`ja`})]}),(0,C.jsxs)(`label`,{children:[(0,C.jsx)(`span`,{className:`label`,children:`🇯🇵 읽는 법 (히라가나·가타카나, 한자로 적었을 때)`}),(0,C.jsx)(`input`,{value:i.kana,onChange:o(`kana`),maxLength:T.kana,placeholder:`예) ねこ`,lang:`ja`}),c&&!s&&(0,C.jsxs)(`span`,{className:`tiny muted`,children:[`로마자: `,v(c)]})]}),(0,C.jsxs)(`label`,{children:[(0,C.jsx)(`span`,{className:`label`,children:`그림 (이모지, 선택)`}),(0,C.jsx)(`input`,{value:i.emoji,onChange:o(`emoji`),maxLength:T.emoji,placeholder:`예) 🐱`})]}),d&&(0,C.jsx)(`p`,{className:`small muted`,children:d}),(0,C.jsxs)(`div`,{className:`form-actions`,children:[e&&(0,C.jsx)(`button`,{type:`button`,className:`danger-btn`,onClick:async()=>{await Se({title:`이 단어를 지울까요?`,message:`지운 단어는 되돌릴 수 없어요.`,confirmText:`지우기`,tone:`danger`})&&n()},children:`지우기`}),(0,C.jsx)(`button`,{type:`submit`,className:`primary-btn grow`,disabled:!u,children:`저장`})]})]})})}var Ve=ae.reduce((e,t)=>({...e,[t.level]:(e[t.level]||0)+1}),{});function He({settings:e,mineCount:t,onChange:n,onResetStats:r,onDeleteMine:i,onClose:a}){let[o,s]=(0,l.useState)(null);return(0,l.useEffect)(()=>{ee().then(()=>s({en:te(`en-US`),ja:te(`ja-JP`)}))},[]),(0,C.jsx)(_e,{title:`설정`,onDismiss:a,children:(0,C.jsxs)(`div`,{className:`settings`,children:[(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:`🎴 오늘의 단어`}),(0,C.jsxs)(`label`,{className:`switch-row`,children:[(0,C.jsxs)(`span`,{children:[`앱을 열 때 카드 띄우기`,(0,C.jsx)(`span`,{className:`muted small block`,children:`다른 앱에 갔다가 1분 뒤 돌아와도 다시 떠요.`})]}),(0,C.jsx)(`input`,{type:`checkbox`,className:`switch`,checked:e.popup,onChange:e=>n({popup:e.target.checked})})]}),(0,C.jsxs)(`div`,{className:`switch-row`,children:[(0,C.jsxs)(`span`,{children:[`하루에 볼 단어`,(0,C.jsx)(`span`,{className:`muted small block`,children:`매일 이만큼 골라서, 그날은 같은 단어를 보여 줘요.`})]}),(0,C.jsxs)(`div`,{className:`stepper`,role:`group`,"aria-label":`하루 단어 수`,children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":`하나 줄이기`,disabled:e.dailyCount<=1,onClick:()=>n({dailyCount:e.dailyCount-1}),children:`−`}),(0,C.jsxs)(`strong`,{"aria-live":`polite`,children:[e.dailyCount,`개`]}),(0,C.jsx)(`button`,{type:`button`,"aria-label":`하나 늘리기`,disabled:e.dailyCount>=20,onClick:()=>n({dailyCount:e.dailyCount+1}),children:`+`})]})]}),(0,C.jsxs)(`div`,{className:`switch-row`,children:[(0,C.jsxs)(`span`,{children:[`난이도`,(0,C.jsx)(`span`,{className:`muted small block`,children:`고른 등급에서만 오늘의 단어를 골라요. 둘 다 고르면 섞어서 나와요.`})]}),(0,C.jsx)(`div`,{className:`row-btns`,role:`group`,"aria-label":`난이도`,children:[1,2].map(t=>{let r=e.levels.includes(t);return(0,C.jsxs)(`button`,{type:`button`,className:`chip ${r?`active`:``}`,"aria-pressed":r,disabled:r&&e.levels.length===1,onClick:()=>n({levels:r?e.levels.filter(e=>e!==t):[...e.levels,t].sort()}),children:[se[t],` `,Ve[t]]},t)})})]}),(0,C.jsxs)(`label`,{className:`switch-row`,children:[(0,C.jsxs)(`span`,{children:[`뒤집기 퀴즈`,(0,C.jsx)(`span`,{className:`muted small block`,children:e.flip?`한국어만 먼저 보이고, 카드를 누르면 영어·일본어가 나와요.`:`꺼져 있으면 처음부터 세 언어를 모두 보여 줘요.`})]}),(0,C.jsx)(`input`,{type:`checkbox`,className:`switch`,checked:e.flip,onChange:e=>n({flip:e.target.checked})})]})]}),(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:`🔊 발음`}),y?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`row-btns`,children:[(0,C.jsx)(`button`,{type:`button`,className:`chip`,onClick:()=>ne(`Hello, nice to meet you.`,`en-US`),children:`🇺🇸 영어 들어 보기`}),(0,C.jsx)(`button`,{type:`button`,className:`chip`,onClick:()=>ne(`こんにちは。はじめまして。`,`ja-JP`),children:`🇯🇵 일본어 들어 보기`})]}),o&&!o.ja&&(0,C.jsxs)(`p`,{className:`small note`,children:[`이 폰에서 일본어 음성을 찾지 못했어요. 일본어가 안 들리면 폰의 `,(0,C.jsx)(`strong`,{children:`설정 → 일반 → 텍스트 음성 변환(TTS)`}),`에서 일본어 음성 데이터를 내려받아 주세요. (메뉴 이름은 폰마다 조금 달라요)`]})]}):(0,C.jsx)(`p`,{className:`muted small`,children:`이 브라우저는 발음 듣기를 지원하지 않아요.`})]}),(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:`🧹 정리`}),(0,C.jsxs)(`div`,{className:`row-btns`,children:[(0,C.jsx)(`button`,{type:`button`,className:`chip`,onClick:async()=>{await Se({title:`본 기록을 처음부터 할까요?`,message:`단어마다 몇 번 봤는지가 지워져서, 모든 단어가 처음부터 다시 골고루 나와요. 내 단어는 그대로예요.`,confirmText:`처음부터`,tone:`warn`})&&r()},children:`본 기록 처음부터`}),t>0&&(0,C.jsx)(`button`,{type:`button`,className:`chip danger`,onClick:async()=>{await Se({title:`내 단어 ${t}개를 모두 지울까요?`,message:`지운 단어는 되돌릴 수 없어요.`,confirmText:`모두 지우기`,tone:`danger`})&&i()},children:`내 단어 모두 지우기`})]}),(0,C.jsx)(`p`,{className:`muted small`,children:`내 단어와 기록은 이 폰에만 저장되고, 어디로도 보내지 않아요.`})]}),(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:`📖 단어 출처`}),(0,C.jsx)(`p`,{className:`small muted`,children:`초급·중급 단어와 영어·일본어 번역은 국립국어원 「한국어기초사전」(krdict.korean.go.kr)에서 가져왔어요(CC BY-SA 2.0 KR). 일본어 표기는 JMdict(EDRDG, CC BY-SA 4.0)를 참고해 다듬었어요. 가공한 단어 데이터도 같은 조건(CC BY-SA)으로 공개해요.`}),(0,C.jsx)(`p`,{className:`small muted`,children:`빈칸 채우기 게임의 영어 예문과 한국어 번역은 Tatoeba(tatoeba.org)에서 가져왔어요(CC BY 2.0 FR). 단어 뜻에 맞는 예문만 골라 썼어요.`})]}),(0,C.jsxs)(`p`,{className:`version tiny muted`,children:[`버전 `,`2026-12-11 13:16`]})]})})}var Ue=`modulepreload`,We=function(e,t){return new URL(e,t).href},Ge={},Ke={},qe=function(e){return e.pathname.endsWith(`.css`)},Je=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Ye=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=We(t,n);let r=s(t),i=qe(r);return Je(Ge,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Ke[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Ue,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Ke[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Ke[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Xe=e=>{let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},Ze=e=>Ie(e).filter(t=>t.mine||e.settings.levels.includes(t.level));function Qe(e){let t=new Set(Object.keys(e.stats).filter(t=>e.stats[t].n>0));return e.daily?.date===Le()&&e.daily.ids.forEach(e=>t.add(e)),t}function $e(e,t,n,r=()=>!0){let i=Ze(e).filter(r),a=n===`seen`?Qe(e):new Set,o=Xe(i.filter(e=>a.has(e.id))),s=Xe(i.filter(e=>!a.has(e.id)));return[...o,...s].slice(0,t)}var et=e=>new Set(e.toLowerCase().split(/,\s*/).map(e=>e.replace(/\([^)]*\)/g,``).trim()).filter(Boolean)),tt=(e,t)=>{let n=et(e);for(let e of et(t))if(n.has(e))return!0;return!1},nt=e=>e.ko.endsWith(`다`)?`v`:`n`;function rt(e,t,n=[]){let r=[e],i=new Set([e[t]]),a=n=>n[t]&&!i.has(n[t])&&n.ko!==e.ko&&!(e.en&&n.en&&tt(e.en,n.en))&&!(e.ja&&n.ja===e.ja)&&nt(n)===nt(e),o=[Xe(n),ae.filter(t=>t.level===e.level),ae];for(let e of o){for(let n=0;n<400&&r.length<4&&e.length;n++){let n=e[Math.floor(Math.random()*e.length)];a(n)&&(r.push(n),i.add(n[t]))}if(r.length>=4)break}return Xe(r)}var it=null;function at(){return it??=Ye(async()=>{let{SENT_RAW:e}=await import(`./sentences-BVtqt2rF.js`);return{SENT_RAW:e}},[],import.meta.url).then(({SENT_RAW:e})=>{let t=new Map;for(let n of e.trim().split(`
`)){let[e,r,i,a]=n.split(`	`),o=/^(.*)\{(.+?)\}(.*)$/.exec(i);if(!o)continue;let[,s,c,l]=o,u=s===``&&/^[A-Z][a-z]/.test(c)&&!/^(I|Korean|English|Japanese|Chinese)\b/.test(c)?c[0].toLowerCase()+c.slice(1):c;t.set(e,{id:e,pos:r,before:s,answer:c,plain:u,after:l,ko:a||``})}return t}).catch(e=>{throw it=null,e}),it}function ot(e,t,n,r){let i=[...n.values()],a=[e.plain],o=new Set([e.plain.toLowerCase()]),s=/\b(a|an)\s+$/i.exec(e.before)?.[1].toLowerCase(),c=e=>/^[aeiou]/i.test(e),l=Xe(i);for(let n of[2,1,0])for(let i of l){if(a.length>=4)break;let l=r.get(i.id);l&&!o.has(i.plain.toLowerCase())&&l.ko!==t.ko&&(n>=1&&i.pos!==e.pos||n>=2&&i.plain.includes(` `)!==e.plain.includes(` `)||tt(t.en,l.en)||tt(t.en,i.plain)||tt(l.en,e.plain)||s&&c(i.plain)!==c(e.plain)||(a.push(i.plain),o.add(i.plain.toLowerCase())))}return Xe(a)}function st(e,t){let n=[];return e.filter(e=>{let r=n.some(n=>n.ko===e.ko||n[t]===e[t]||(t===`en`?tt(n.en,e.en):n.kana&&n.kana===e.kana));return r||n.push(e),!r})}var ct=10,lt=3,ut=5,dt={"ko-en":{label:`한 → 영`,from:`ko`,to:`en`},"ko-ja":{label:`한 → 일`,from:`ko`,to:`ja`},"en-ko":{label:`영 → 한`,from:`en`,to:`ko`},"ja-ko":{label:`일 → 한`,from:`ja`,to:`ko`}};function ft({state:e,onOpenWord:t,onClose:n}){let[r,i]=(0,l.useState)(`seen`),[a,o]=(0,l.useState)(`ko-en`),[s,c]=(0,l.useState)(`en`),[u,d]=(0,l.useState)(null),[f,p]=(0,l.useState)(null),[m,h]=(0,l.useState)(null);(0,l.useEffect)(()=>{let e=me(),t=e=>e.key===`Escape`&&!document.querySelector(`.popup, .dialog-dim`)&&n();return window.addEventListener(`keydown`,t),at().then(h,()=>h(`error`)),()=>{window.removeEventListener(`keydown`,t),e()}},[n]);let g=new Map(Ze(e).map(e=>[e.id,e])),_=[...Qe(e)].filter(e=>g.has(e)).length,v=(t,n)=>{if(!n){if(t===`quiz`){let{from:t,to:i}=dt[a];n=$e(e,ct,r,e=>e[t]&&e[i])}else n=t===`match`?st($e(e,30,r,e=>e.ko&&e[s]),s).slice(0,15):$e(e,ct,r,e=>!e.mine&&m.has(e.id))}p(null),d({game:t,words:n,dir:a,matchLang:s,key:Date.now()})},y=e=>p({...e,run:u}),b=f?`결과`:u?{quiz:`🎯 뜻 맞추기`,match:`🧩 짝 맞추기`,fill:`✍️ 빈칸 채우기`}[u.game]:`🎮 단어 게임`;return(0,C.jsxs)(`div`,{className:`game-screen`,role:`dialog`,"aria-modal":`true`,"aria-label":b,children:[(0,C.jsxs)(`header`,{className:`game-head`,children:[u?(0,C.jsx)(`button`,{type:`button`,className:`icon-btn`,"aria-label":`게임 목록으로`,onClick:()=>(d(null),p(null)),children:`‹`}):(0,C.jsx)(`span`,{className:`icon-btn`,"aria-hidden":!0}),(0,C.jsx)(`h2`,{children:b}),(0,C.jsx)(`button`,{type:`button`,className:`icon-btn`,"aria-label":`닫기`,onClick:n,children:`✕`})]}),(0,C.jsx)(`div`,{className:`game-body`,children:f?(0,C.jsx)(xt,{result:f,onRetry:()=>v(f.run.game),onRetryWrong:()=>v(f.run.game,Xe(f.wrong)),onMenu:()=>(d(null),p(null)),onOpenWord:t}):u?u.words.length<(u.game===`match`?ut:1)?(0,C.jsx)(`p`,{className:`empty muted`,children:`문제를 낼 단어가 모자라요. 설정에서 난이도를 더 골라 보세요.`}):u.game===`quiz`?(0,C.jsx)(vt,{words:u.words,dir:u.dir,pool:[...g.values()],onDone:y},u.key):u.game===`match`?(0,C.jsx)(yt,{words:u.words,lang:u.matchLang,onDone:y},u.key):(0,C.jsx)(bt,{words:u.words,sentences:m,byId:g,onDone:y},u.key):(0,C.jsxs)(`div`,{className:`game-menu`,children:[(0,C.jsxs)(`div`,{className:`scope`,children:[(0,C.jsx)(`span`,{className:`label`,children:`문제 범위`}),(0,C.jsxs)(`div`,{className:`row-btns`,children:[(0,C.jsxs)(`button`,{type:`button`,className:`chip ${r===`seen`?`active`:``}`,onClick:()=>i(`seen`),children:[`📚 본 단어 먼저 (`,_,`)`]}),(0,C.jsx)(`button`,{type:`button`,className:`chip ${r===`all`?`active`:``}`,onClick:()=>i(`all`),children:`🎲 전체 단어`})]}),(0,C.jsx)(`p`,{className:`tiny muted`,children:`본 단어가 모자라면 다른 단어로 채워요. 설정의 난이도를 따라요.`})]}),(0,C.jsxs)(`section`,{className:`game-card`,children:[(0,C.jsxs)(`div`,{className:`game-card-head`,children:[(0,C.jsx)(`span`,{className:`game-icon`,children:`🎯`}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`strong`,{children:`뜻 맞추기`}),(0,C.jsxs)(`p`,{className:`small muted`,children:[`보기 4개 중에서 맞는 뜻을 골라요 · `,ct,`문제`]})]})]}),(0,C.jsx)(`div`,{className:`row-btns`,children:Object.entries(dt).map(([e,t])=>(0,C.jsx)(`button`,{type:`button`,className:`chip ${a===e?`active`:``}`,onClick:()=>o(e),children:t.label},e))}),(0,C.jsx)(`button`,{type:`button`,className:`primary-btn`,onClick:()=>v(`quiz`),children:`시작`})]}),(0,C.jsxs)(`section`,{className:`game-card`,children:[(0,C.jsxs)(`div`,{className:`game-card-head`,children:[(0,C.jsx)(`span`,{className:`game-icon`,children:`🧩`}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`strong`,{children:`짝 맞추기`}),(0,C.jsxs)(`p`,{className:`small muted`,children:[`한국어와 짝이 되는 단어를 차례로 눌러요 · `,ut,`쌍씩 `,lt,`판`]})]})]}),(0,C.jsxs)(`div`,{className:`row-btns`,children:[(0,C.jsx)(`button`,{type:`button`,className:`chip ${s===`en`?`active`:``}`,onClick:()=>c(`en`),children:`🇺🇸 영어`}),(0,C.jsx)(`button`,{type:`button`,className:`chip ${s===`ja`?`active`:``}`,onClick:()=>c(`ja`),children:`🇯🇵 일본어`})]}),(0,C.jsx)(`button`,{type:`button`,className:`primary-btn`,onClick:()=>v(`match`),children:`시작`})]}),(0,C.jsxs)(`section`,{className:`game-card`,children:[(0,C.jsxs)(`div`,{className:`game-card-head`,children:[(0,C.jsx)(`span`,{className:`game-icon`,children:`✍️`}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`strong`,{children:`빈칸 채우기`}),(0,C.jsxs)(`p`,{className:`small muted`,children:[`영어 예문의 빈칸에 들어갈 단어를 골라요 · `,ct,`문제`]})]})]}),(0,C.jsx)(`button`,{type:`button`,className:`primary-btn`,disabled:!(m instanceof Map),onClick:()=>v(`fill`),children:m instanceof Map?`시작`:m===`error`?`예문을 못 불러왔어요 (인터넷 연결 후 다시)`:`예문 불러오는 중…`}),(0,C.jsx)(`p`,{className:`tiny muted`,children:`예문: Tatoeba (CC BY 2.0 FR)`})]})]})})]})}var pt=e=>Math.max(...String(e).split(/[ ,]+/).map(e=>e.length))>11?` long`:``;function mt({idx:e,total:t,score:n}){return(0,C.jsxs)(`div`,{className:`game-progress`,children:[(0,C.jsx)(`div`,{className:`bar`,children:(0,C.jsx)(`span`,{style:{width:`${e/t*100}%`}})}),(0,C.jsxs)(`span`,{className:`small muted`,children:[Math.min(e+1,t),` / `,t,` · ⭕ `,n]})]})}function ht({text:e,lang:t}){return!y||!e?null:(0,C.jsx)(`button`,{type:`button`,className:`speak-btn`,"aria-label":`발음 듣기`,onClick:()=>ne(e,t),children:`🔊`})}function gt({word:e,field:t,big:n}){if(t===`ja`){let t=e.kana&&e.kana!==e.ja?e.kana:``;return(0,C.jsxs)(`span`,{className:`face-ja`,children:[(0,C.jsx)(`span`,{lang:`ja`,className:n?`q-ja`:``,children:e.ja}),(t||n)&&(0,C.jsxs)(`span`,{className:`q-read`,children:[t&&(0,C.jsx)(`span`,{lang:`ja`,children:t}),t&&n&&` · `,n&&v(e.kana||e.ja)]})]})}return(0,C.jsx)(`span`,{lang:t===`en`?`en`:void 0,children:e[t]})}function _t(e,t){let[n,r]=(0,l.useState)(0),[i,a]=(0,l.useState)(null),[o,s]=(0,l.useState)(0),c=(0,l.useRef)([]),u=(0,l.useRef)(0);(0,l.useEffect)(()=>()=>clearTimeout(u.current),[]);let d=(i=o)=>{clearTimeout(u.current),n+1>=e?t({correct:i,total:e,wrong:c.current}):(r(n+1),a(null))};return{idx:n,picked:i,score:o,answer:(e,t,n,r=!0)=>{if(i!==null)return;a(e);let l=t?o+1:o;t?s(l):c.current.push(n),t&&r&&(u.current=setTimeout(()=>d(l),750))},next:d}}function vt({words:e,dir:t,pool:n,onDone:r}){let{from:i,to:a}=dt[t],[o]=(0,l.useState)(()=>e.map(e=>({word:e,choices:rt(e,a,n)}))),{idx:s,picked:c,score:u,answer:d,next:f}=_t(o.length,r),p=o[s];return(0,C.jsxs)(`div`,{className:`round`,children:[(0,C.jsx)(mt,{idx:s,total:o.length,score:u}),(0,C.jsxs)(`div`,{className:`q-card`,children:[p.word.emoji&&i===`ko`&&(0,C.jsx)(`div`,{className:`q-emoji`,children:p.word.emoji}),(0,C.jsx)(`div`,{className:`q-word ${i}`,children:(0,C.jsx)(gt,{word:p.word,field:i,big:!0})}),i!==`ko`&&(0,C.jsx)(ht,{text:i===`en`?p.word.en:p.word.kana||p.word.ja,lang:i===`en`?`en-US`:`ja-JP`}),(0,C.jsx)(`p`,{className:`small muted`,children:a===`ko`?`한국어 뜻은?`:a===`en`?`영어로는?`:`일본어로는?`})]},s),(0,C.jsx)(`div`,{className:`choices`,children:p.choices.map(e=>{let t=e.id===p.word.id,n=c===null?``:t?`right`:c===e.id?`wrong`:`faded`;return(0,C.jsx)(`button`,{type:`button`,className:`choice ${n} ${a}${pt(e[a])}`,onClick:()=>d(e.id,t,p.word),children:(0,C.jsx)(gt,{word:e,field:a})},e.id)})}),c!==null&&c!==p.word.id&&(0,C.jsx)(`button`,{type:`button`,className:`primary-btn next-btn`,onClick:()=>f(),children:s+1>=o.length?`결과 보기`:`다음 ›`})]})}function yt({words:e,lang:t,onDone:n}){let r=Math.floor(e.length/ut),[i,a]=(0,l.useState)(0),o=e.slice(i*ut,i*ut+ut),[s,c]=(0,l.useState)(()=>Xe(o)),[u,d]=(0,l.useState)(()=>Xe(o)),[f,p]=(0,l.useState)(null),[m,h]=(0,l.useState)(()=>new Set),[g,_]=(0,l.useState)(null),v=(0,l.useRef)(new Set),b=(0,l.useRef)([]),ee=(0,l.useRef)([]);(0,l.useEffect)(()=>()=>ee.current.forEach(clearTimeout),[]);let te=(e,t)=>ee.current.push(setTimeout(e,t)),re=(s,l)=>{if(m.has(l.id)||g)return;if(!f||f.side===s){p({side:s,id:l.id}),s===`r`&&t===`en`&&y&&ne(l.en,`en-US`);return}let u=f.id;if(p(null),u===l.id){let t=new Set(m).add(l.id);h(t),t.size===o.length&&te(()=>{if(i+1>=r){let e=r*ut;n({correct:e-b.current.length,total:e,wrong:b.current})}else{let t=i+1,n=e.slice(t*ut,t*ut+ut);a(t),c(Xe(n)),d(Xe(n)),h(new Set)}},450)}else{for(let e of[u,l.id])v.current.has(e)||(v.current.add(e),b.current.push(o.find(t=>t.id===e)));_(s===`l`?[l.id,u]:[u,l.id]),te(()=>_(null),500)}},x=(e,t)=>m.has(t.id)?`tile done`:g&&g[e===`l`?0:1]===t.id?`tile bad`:f&&f.side===e&&f.id===t.id?`tile sel`:`tile`;return(0,C.jsxs)(`div`,{className:`round`,children:[(0,C.jsxs)(`div`,{className:`game-progress`,children:[(0,C.jsx)(`div`,{className:`bar`,children:(0,C.jsx)(`span`,{style:{width:`${(i*ut+m.size)/(r*ut)*100}%`}})}),(0,C.jsxs)(`span`,{className:`small muted`,children:[i+1,` / `,r,`판 · ❌ `,b.current.length]})]}),(0,C.jsxs)(`div`,{className:`match`,children:[(0,C.jsx)(`div`,{className:`match-col`,children:s.map(e=>(0,C.jsx)(`button`,{type:`button`,className:x(`l`,e),onClick:()=>re(`l`,e),disabled:m.has(e.id),children:e.ko},e.id))}),(0,C.jsx)(`div`,{className:`match-col`,children:u.map(e=>(0,C.jsx)(`button`,{type:`button`,className:`${x(`r`,e)} ${t}${pt(e[t])}`,onClick:()=>re(`r`,e),disabled:m.has(e.id),children:(0,C.jsx)(gt,{word:e,field:t})},e.id))})]},i),(0,C.jsxs)(`p`,{className:`small muted center`,children:[`왼쪽 한국어와 오른쪽 `,t===`en`?`영어`:`일본어`,`를 차례로 눌러 짝을 지어요.`]})]})}function bt({words:e,sentences:t,byId:n,onDone:r}){let[i]=(0,l.useState)(()=>e.map(e=>{let r=t.get(e.id);return{word:e,s:r,choices:ot(r,e,t,n)}})),{idx:a,picked:o,score:s,answer:c,next:u}=_t(i.length,r),{word:d,s:f,choices:p}=i[a],m=f.before+f.answer+f.after;return(0,C.jsxs)(`div`,{className:`round`,children:[(0,C.jsx)(mt,{idx:a,total:i.length,score:s}),(0,C.jsxs)(`div`,{className:`q-card fill`,children:[(0,C.jsxs)(`p`,{className:`sentence`,lang:`en`,children:[f.before,(0,C.jsx)(`span`,{className:`blank ${o===null?``:o===f.plain?`right`:`wrong`}`,children:o===null?`\xA0`.repeat(Math.max(6,f.answer.length+2)):f.answer}),f.after]}),(0,C.jsxs)(`p`,{className:`hint`,children:[`💡 `,d.emoji&&(0,C.jsxs)(`span`,{"aria-hidden":!0,children:[d.emoji,` `]}),d.ko]}),o!==null&&(0,C.jsxs)(`div`,{className:`after`,children:[f.ko&&(0,C.jsxs)(`p`,{className:`small muted`,children:[`🇰🇷 `,f.ko]}),(0,C.jsx)(ht,{text:m,lang:`en-US`})]})]},a),(0,C.jsx)(`div`,{className:`choices`,children:p.map(e=>{let t=e===f.plain;return(0,C.jsx)(`button`,{type:`button`,className:`choice en ${o===null?``:t?`right`:o===e?`wrong`:`faded`}${pt(e)}`,lang:`en`,onClick:()=>c(e,t,d,!1),children:e},e)})}),o!==null&&(0,C.jsx)(`button`,{type:`button`,className:`primary-btn next-btn`,onClick:()=>u(),children:a+1>=i.length?`결과 보기`:`다음 ›`})]})}function xt({result:e,onRetry:t,onRetryWrong:n,onMenu:r,onOpenWord:i}){let{correct:a,total:o,wrong:s}=e,c=o?a/o:0,l=c===1?`🏆`:c>=.7?`🎉`:c>=.4?`💪`:`🌱`,u=c===1?`완벽해요!`:c>=.7?`잘했어요!`:c>=.4?`조금만 더!`:`다시 해 봐요`,d=s.filter((e,t)=>s.findIndex(t=>t.id===e.id)===t);return(0,C.jsxs)(`div`,{className:`result`,children:[(0,C.jsx)(`div`,{className:`result-icon`,children:l}),(0,C.jsx)(`p`,{className:`end-title`,children:u}),(0,C.jsxs)(`p`,{className:`muted`,children:[o,`문제 중 `,(0,C.jsx)(`strong`,{className:`score`,children:a}),`개 맞혔어요`]}),d.length>0&&(0,C.jsxs)(`section`,{className:`wrong-list`,children:[(0,C.jsx)(`h3`,{className:`small muted`,children:`틀린 단어 · 눌러서 다시 보기`}),(0,C.jsx)(`div`,{className:`today`,children:d.map(e=>(0,C.jsxs)(`button`,{type:`button`,className:`today-chip`,onClick:()=>i(e),children:[e.emoji&&(0,C.jsx)(`span`,{"aria-hidden":!0,children:e.emoji}),` `,e.ko]},e.id))})]}),(0,C.jsxs)(`div`,{className:`result-btns`,children:[d.length>=(e.run.game===`match`?ut:1)&&(0,C.jsx)(`button`,{type:`button`,className:`primary-btn`,onClick:n,children:`틀린 단어로 다시`}),(0,C.jsx)(`button`,{type:`button`,className:`primary-btn`,onClick:t,children:`새 문제로 다시`}),(0,C.jsx)(`button`,{type:`button`,className:`chip`,onClick:r,children:`게임 목록`})]})]})}var St=6e4;function Ct(){let[e,t]=(0,l.useState)(Pe),[n,r]=(0,l.useState)(null),[i,a]=(0,l.useState)(null),[o,s]=(0,l.useState)(!1),[c,u]=(0,l.useState)(!1),[d,f]=(0,l.useState)(``);(0,l.useEffect)(()=>{try{Fe(e),f(``)}catch{f(`폰에 저장하지 못했어요. 저장 공간을 확인해 주세요.`)}},[e]);let p=Ie(e),m=new Map(p.map(e=>[e.id,e])),h=(n=e)=>{let i=Re(n);ze(i,n.daily)||t(e=>({...e,daily:i}));let a=new Map(Ie(n).map(e=>[e.id,e])),o=i.ids.map(e=>a.get(e)).filter(Boolean);o.length&&r({words:o,title:`오늘의 단어 ✦`,key:Date.now()})};(0,l.useEffect)(()=>{e.settings.popup&&h()},[]);let g=(0,l.useRef)(e);g.current=e;let _=(0,l.useRef)(0);(0,l.useEffect)(()=>{let e=()=>{if(document.hidden){_.current=Date.now();return}let e=_.current&&Date.now()-_.current>St;_.current=0,e&&g.current.settings.popup&&h(g.current)};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]);let v=e=>t(t=>({...t,stats:{...t.stats,[e]:{n:(t.stats[e]?.n??0)+1,last:Date.now()}}})),y=e=>{i===`new`?(t(t=>({...t,mine:[{...e,id:`m:${crypto.randomUUID()}`,mine:!0,createdAt:Date.now()},...t.mine]})),Ce({title:`단어를 추가했어요`,message:`다음에 오늘의 단어를 고를 때 먼저 나와요.`,icon:`✏️`})):t(t=>({...t,mine:t.mine.map(t=>t.id===i.id?{...t,...e}:t)})),a(null)},b=()=>{let e=i.id;t(t=>{let{[e]:n,...r}=t.stats;return{...t,mine:t.mine.filter(t=>t.id!==e),stats:r}}),a(null)},ee=e=>r({words:[e],title:`단어`,key:Date.now()}),te=(0,l.useCallback)(()=>u(!1),[]),ne=e.daily?.date===Le()?e.daily.ids.map(e=>m.get(e)).filter(Boolean):[],re=[...e.mine,...oe];return(0,C.jsxs)(`div`,{className:`app`,children:[(0,C.jsxs)(`header`,{className:`top`,children:[(0,C.jsxs)(`h1`,{className:`brand`,children:[`하루단어 `,(0,C.jsx)(`span`,{className:`brand-sub`,children:`EN · JP · KR`})]}),(0,C.jsx)(`button`,{type:`button`,className:`icon-btn`,"aria-label":`설정`,onClick:()=>s(!0),children:`⚙`})]}),d&&(0,C.jsx)(`p`,{className:`banner banner-error`,children:d}),(0,C.jsxs)(`button`,{type:`button`,className:`hero`,onClick:()=>h(),children:[(0,C.jsx)(`span`,{className:`hero-icon`,"aria-hidden":!0,children:`🎴`}),(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`strong`,{children:`오늘의 단어 보기`}),(0,C.jsxs)(`span`,{className:`small block`,children:[`하루 `,e.settings.dailyCount,`개 · 매일 새로 골라요`]})]})]}),(0,C.jsxs)(`button`,{type:`button`,className:`hero game-hero`,onClick:()=>u(!0),children:[(0,C.jsx)(`span`,{className:`hero-icon`,"aria-hidden":!0,children:`🎮`}),(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`strong`,{children:`단어 게임`}),(0,C.jsx)(`span`,{className:`small block`,children:`뜻 맞추기 · 짝 맞추기 · 영어 빈칸 채우기`})]})]}),ne.length>0&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h2`,{className:`section-title`,children:`📅 오늘의 단어`}),(0,C.jsx)(`div`,{className:`today`,children:ne.map(e=>(0,C.jsxs)(`button`,{type:`button`,className:`today-chip`,onClick:()=>r({words:[e],title:`단어`,key:Date.now()}),children:[e.emoji&&(0,C.jsx)(`span`,{"aria-hidden":!0,children:e.emoji}),` `,e.ko]},e.id))})]}),(0,C.jsx)(ge,{words:re,onOpen:e=>r({words:[e],title:`단어`,key:Date.now()}),onEdit:a}),(0,C.jsx)(`button`,{type:`button`,className:`fab`,"aria-label":`내 단어 추가`,onClick:()=>a(`new`),children:`+`}),c&&(0,C.jsx)(ft,{state:e,onOpenWord:ee,onClose:te}),n&&(0,C.jsx)(he,{words:n.words,title:n.title,flip:e.settings.flip,onShown:n.title===`단어`?void 0:v,onClose:()=>r(null)},n.key),i&&(0,C.jsx)(Be,{word:i===`new`?null:i,onSave:y,onDelete:b,onClose:()=>a(null)}),o&&(0,C.jsx)(He,{settings:e.settings,mineCount:e.mine.length,onChange:e=>t(t=>({...t,settings:{...t.settings,...e}})),onResetStats:()=>t(e=>({...e,stats:{}})),onDeleteMine:()=>t(e=>({...e,mine:[]})),onClose:()=>s(!1)})]})}(0,u.createRoot)(document.getElementById(`root`)).render((0,C.jsxs)(l.StrictMode,{children:[(0,C.jsx)(Ct,{}),(0,C.jsx)(Ee,{})]}));