var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node;
var __toESMCache_esm;
var __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
    var cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
var __esm = (fn, res, err) => () => {
  if (fn)
    try {
      res = fn(fn = 0);
    } catch (e) {
      err = [e];
    }
  if (err)
    throw err[0];
  return res;
};
var __exportCjs = (target, getters, setters) => {
  for (var name in getters)
    __defProp(target, name, {
      get: getters[name],
      set: setters[name],
      enumerable: true,
      configurable: true
    });
};
var __chunkGraphs;
var __chunkSeen;
var __chunkNonce;
var __preload = (id, seenOnly) => {
  for (var [base, graph, ids] of __chunkGraphs || [])
    for (var stack = [id], g = globalThis, d = g.document, head, j, node, k, link;j = stack.pop(); )
      if (!__chunkSeen[j] && (node = graph[j])) {
        __chunkSeen[j] = 1;
        for (k = 1;k < node.length; k++)
          stack.push(ids[node[k]]);
        if (!seenOnly && j !== id && (head = d && d.head)) {
          if (__chunkNonce === undefined)
            __chunkNonce = (k = d.querySelector("meta[property=csp-nonce]")) && (k.nonce || k.getAttribute("nonce")) || "";
          link = d.createElement("link");
          link.rel = "modulepreload";
          link.crossOrigin = "";
          if (__chunkNonce)
            link.nonce = __chunkNonce;
          link.href = new g.URL(node[0], base);
          head.appendChild(link);
        }
      }
};
var __chunks = (base, ids, nodes, entry) => {
  for (var graph = {}, i = 0;i < ids.length; i++)
    graph[ids[i]] = nodes[i];
  (__chunkGraphs ||= []).push([base, graph, ids]);
  __chunkSeen ||= {};
  __preload(ids[entry], 1);
};

// ../../../../ts-spaces/financas-v2/node_modules/react/cjs/react.production.js
var exports_react_production = {};
__exportCjs(exports_react_production, {
  Activity: () => $Activity,
  Children: () => $Children,
  Component: () => $Component,
  Fragment: () => $Fragment,
  Profiler: () => $Profiler,
  PureComponent: () => $PureComponent,
  StrictMode: () => $StrictMode,
  Suspense: () => $Suspense,
  __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE: () => $__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
  __COMPILER_RUNTIME: () => $__COMPILER_RUNTIME,
  cache: () => $cache,
  cacheSignal: () => $cacheSignal,
  cloneElement: () => $cloneElement,
  createContext: () => $createContext,
  createElement: () => $createElement,
  createRef: () => $createRef,
  forwardRef: () => $forwardRef,
  isValidElement: () => $isValidElement,
  lazy: () => $lazy,
  memo: () => $memo,
  startTransition: () => $startTransition,
  unstable_useCacheRefresh: () => $unstable_useCacheRefresh,
  use: () => $use,
  useActionState: () => $useActionState,
  useCallback: () => $useCallback,
  useContext: () => $useContext,
  useDebugValue: () => $useDebugValue,
  useDeferredValue: () => $useDeferredValue,
  useEffect: () => $useEffect,
  useEffectEvent: () => $useEffectEvent,
  useId: () => $useId,
  useImperativeHandle: () => $useImperativeHandle,
  useInsertionEffect: () => $useInsertionEffect,
  useLayoutEffect: () => $useLayoutEffect,
  useMemo: () => $useMemo,
  useOptimistic: () => $useOptimistic,
  useReducer: () => $useReducer,
  useRef: () => $useRef,
  useState: () => $useState,
  useSyncExternalStore: () => $useSyncExternalStore,
  useTransition: () => $useTransition,
  version: () => $version
}, {
  Activity: (value) => $Activity = value,
  Children: (value) => $Children = value,
  Component: (value) => $Component = value,
  Fragment: (value) => $Fragment = value,
  Profiler: (value) => $Profiler = value,
  PureComponent: (value) => $PureComponent = value,
  StrictMode: (value) => $StrictMode = value,
  Suspense: (value) => $Suspense = value,
  __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE: (value) => $__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = value,
  __COMPILER_RUNTIME: (value) => $__COMPILER_RUNTIME = value,
  cache: (value) => $cache = value,
  cacheSignal: (value) => $cacheSignal = value,
  cloneElement: (value) => $cloneElement = value,
  createContext: (value) => $createContext = value,
  createElement: (value) => $createElement = value,
  createRef: (value) => $createRef = value,
  forwardRef: (value) => $forwardRef = value,
  isValidElement: (value) => $isValidElement = value,
  lazy: (value) => $lazy = value,
  memo: (value) => $memo = value,
  startTransition: (value) => $startTransition = value,
  unstable_useCacheRefresh: (value) => $unstable_useCacheRefresh = value,
  use: (value) => $use = value,
  useActionState: (value) => $useActionState = value,
  useCallback: (value) => $useCallback = value,
  useContext: (value) => $useContext = value,
  useDebugValue: (value) => $useDebugValue = value,
  useDeferredValue: (value) => $useDeferredValue = value,
  useEffect: (value) => $useEffect = value,
  useEffectEvent: (value) => $useEffectEvent = value,
  useId: (value) => $useId = value,
  useImperativeHandle: (value) => $useImperativeHandle = value,
  useInsertionEffect: (value) => $useInsertionEffect = value,
  useLayoutEffect: (value) => $useLayoutEffect = value,
  useMemo: (value) => $useMemo = value,
  useOptimistic: (value) => $useOptimistic = value,
  useReducer: (value) => $useReducer = value,
  useRef: (value) => $useRef = value,
  useState: (value) => $useState = value,
  useSyncExternalStore: (value) => $useSyncExternalStore = value,
  useTransition: (value) => $useTransition = value,
  version: (value) => $version = value
});
function getIteratorFn(maybeIterable) {
  if (maybeIterable === null || typeof maybeIterable !== "object")
    return null;
  maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
  return typeof maybeIterable === "function" ? maybeIterable : null;
}
function Component(props, context, updater) {
  this.props = props;
  this.context = context;
  this.refs = emptyObject;
  this.updater = updater || ReactNoopUpdateQueue;
}
function ComponentDummy() {}
function PureComponent(props, context, updater) {
  this.props = props;
  this.context = context;
  this.refs = emptyObject;
  this.updater = updater || ReactNoopUpdateQueue;
}
function noop2() {}
function ReactElement(type, key, props) {
  var refProp = props.ref;
  return {
    $$typeof: REACT_ELEMENT_TYPE,
    type,
    key,
    ref: refProp !== undefined ? refProp : null,
    props
  };
}
function cloneAndReplaceKey(oldElement, newKey) {
  return ReactElement(oldElement.type, newKey, oldElement.props);
}
function isValidElement(object) {
  return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
}
function escape(key) {
  var escaperLookup = { "=": "=0", ":": "=2" };
  return "$" + key.replace(/[=:]/g, function(match) {
    return escaperLookup[match];
  });
}
function getElementKey(element, index) {
  return typeof element === "object" && element !== null && element.key != null ? escape("" + element.key) : index.toString(36);
}
function resolveThenable(thenable) {
  switch (thenable.status) {
    case "fulfilled":
      return thenable.value;
    case "rejected":
      throw thenable.reason;
    default:
      switch (typeof thenable.status === "string" ? thenable.then(noop2, noop2) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
        thenable.status === "pending" && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
      }, function(error) {
        thenable.status === "pending" && (thenable.status = "rejected", thenable.reason = error);
      })), thenable.status) {
        case "fulfilled":
          return thenable.value;
        case "rejected":
          throw thenable.reason;
      }
  }
  throw thenable;
}
function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
  var type = typeof children;
  if (type === "undefined" || type === "boolean")
    children = null;
  var invokeCallback = false;
  if (children === null)
    invokeCallback = true;
  else
    switch (type) {
      case "bigint":
      case "string":
      case "number":
        invokeCallback = true;
        break;
      case "object":
        switch (children.$$typeof) {
          case REACT_ELEMENT_TYPE:
          case REACT_PORTAL_TYPE:
            invokeCallback = true;
            break;
          case REACT_LAZY_TYPE:
            return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
        }
    }
  if (invokeCallback)
    return callback = callback(children), invokeCallback = nameSoFar === "" ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", invokeCallback != null && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
      return c;
    })) : callback != null && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (callback.key == null || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
  invokeCallback = 0;
  var nextNamePrefix = nameSoFar === "" ? "." : nameSoFar + ":";
  if (isArrayImpl(children))
    for (var i = 0;i < children.length; i++)
      nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
  else if (i = getIteratorFn(children), typeof i === "function")
    for (children = i.call(children), i = 0;!(nameSoFar = children.next()).done; )
      nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
  else if (type === "object") {
    if (typeof children.then === "function")
      return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
    array = String(children);
    throw Error("Objects are not valid as a React child (found: " + (array === "[object Object]" ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
  }
  return invokeCallback;
}
function mapChildren(children, func, context) {
  if (children == null)
    return children;
  var result = [], count = 0;
  mapIntoArray(children, result, "", "", function(child) {
    return func.call(context, child, count++);
  });
  return result;
}
function lazyInitializer(payload) {
  if (payload._status === -1) {
    var ctor = payload._result;
    ctor = ctor();
    ctor.then(function(moduleObject) {
      if (payload._status === 0 || payload._status === -1)
        payload._status = 1, payload._result = moduleObject;
    }, function(error) {
      if (payload._status === 0 || payload._status === -1)
        payload._status = 2, payload._result = error;
    });
    payload._status === -1 && (payload._status = 0, payload._result = ctor);
  }
  if (payload._status === 1)
    return payload._result.default;
  throw payload._result;
}
var REACT_ELEMENT_TYPE, REACT_PORTAL_TYPE, REACT_FRAGMENT_TYPE, REACT_STRICT_MODE_TYPE, REACT_PROFILER_TYPE, REACT_CONSUMER_TYPE, REACT_CONTEXT_TYPE, REACT_FORWARD_REF_TYPE, REACT_SUSPENSE_TYPE, REACT_MEMO_TYPE, REACT_LAZY_TYPE, REACT_ACTIVITY_TYPE, MAYBE_ITERATOR_SYMBOL, ReactNoopUpdateQueue, assign, emptyObject, pureComponentPrototype, isArrayImpl, ReactSharedInternals, hasOwnProperty, userProvidedKeyEscapeRegex, reportGlobalError, Children, $Activity, $Children, $Component, $Fragment, $Profiler, $PureComponent, $StrictMode, $Suspense, $__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $__COMPILER_RUNTIME, $cache = function(fn) {
  return function() {
    return fn.apply(null, arguments);
  };
}, $cacheSignal = function() {
  return null;
}, $cloneElement = function(element, config, children) {
  if (element === null || element === undefined)
    throw Error("The argument must be a React element, but you passed " + element + ".");
  var props = assign({}, element.props), key = element.key;
  if (config != null)
    for (propName in config.key !== undefined && (key = "" + config.key), config)
      !hasOwnProperty.call(config, propName) || propName === "key" || propName === "__self" || propName === "__source" || propName === "ref" && config.ref === undefined || (props[propName] = config[propName]);
  var propName = arguments.length - 2;
  if (propName === 1)
    props.children = children;
  else if (1 < propName) {
    for (var childArray = Array(propName), i = 0;i < propName; i++)
      childArray[i] = arguments[i + 2];
    props.children = childArray;
  }
  return ReactElement(element.type, key, props);
}, $createContext = function(defaultValue) {
  defaultValue = {
    $$typeof: REACT_CONTEXT_TYPE,
    _currentValue: defaultValue,
    _currentValue2: defaultValue,
    _threadCount: 0,
    Provider: null,
    Consumer: null
  };
  defaultValue.Provider = defaultValue;
  defaultValue.Consumer = {
    $$typeof: REACT_CONSUMER_TYPE,
    _context: defaultValue
  };
  return defaultValue;
}, $createElement = function(type, config, children) {
  var propName, props = {}, key = null;
  if (config != null)
    for (propName in config.key !== undefined && (key = "" + config.key), config)
      hasOwnProperty.call(config, propName) && propName !== "key" && propName !== "__self" && propName !== "__source" && (props[propName] = config[propName]);
  var childrenLength = arguments.length - 2;
  if (childrenLength === 1)
    props.children = children;
  else if (1 < childrenLength) {
    for (var childArray = Array(childrenLength), i = 0;i < childrenLength; i++)
      childArray[i] = arguments[i + 2];
    props.children = childArray;
  }
  if (type && type.defaultProps)
    for (propName in childrenLength = type.defaultProps, childrenLength)
      props[propName] === undefined && (props[propName] = childrenLength[propName]);
  return ReactElement(type, key, props);
}, $createRef = function() {
  return { current: null };
}, $forwardRef = function(render) {
  return { $$typeof: REACT_FORWARD_REF_TYPE, render };
}, $isValidElement, $lazy = function(ctor) {
  return {
    $$typeof: REACT_LAZY_TYPE,
    _payload: { _status: -1, _result: ctor },
    _init: lazyInitializer
  };
}, $memo = function(type, compare) {
  return {
    $$typeof: REACT_MEMO_TYPE,
    type,
    compare: compare === undefined ? null : compare
  };
}, $startTransition = function(scope) {
  var prevTransition = ReactSharedInternals.T, currentTransition = {};
  ReactSharedInternals.T = currentTransition;
  try {
    var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
    onStartTransitionFinish !== null && onStartTransitionFinish(currentTransition, returnValue);
    typeof returnValue === "object" && returnValue !== null && typeof returnValue.then === "function" && returnValue.then(noop2, reportGlobalError);
  } catch (error) {
    reportGlobalError(error);
  } finally {
    prevTransition !== null && currentTransition.types !== null && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
  }
}, $unstable_useCacheRefresh = function() {
  return ReactSharedInternals.H.useCacheRefresh();
}, $use = function(usable) {
  return ReactSharedInternals.H.use(usable);
}, $useActionState = function(action, initialState, permalink) {
  return ReactSharedInternals.H.useActionState(action, initialState, permalink);
}, $useCallback = function(callback, deps) {
  return ReactSharedInternals.H.useCallback(callback, deps);
}, $useContext = function(Context) {
  return ReactSharedInternals.H.useContext(Context);
}, $useDebugValue = function() {}, $useDeferredValue = function(value, initialValue) {
  return ReactSharedInternals.H.useDeferredValue(value, initialValue);
}, $useEffect = function(create, deps) {
  return ReactSharedInternals.H.useEffect(create, deps);
}, $useEffectEvent = function(callback) {
  return ReactSharedInternals.H.useEffectEvent(callback);
}, $useId = function() {
  return ReactSharedInternals.H.useId();
}, $useImperativeHandle = function(ref, create, deps) {
  return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
}, $useInsertionEffect = function(create, deps) {
  return ReactSharedInternals.H.useInsertionEffect(create, deps);
}, $useLayoutEffect = function(create, deps) {
  return ReactSharedInternals.H.useLayoutEffect(create, deps);
}, $useMemo = function(create, deps) {
  return ReactSharedInternals.H.useMemo(create, deps);
}, $useOptimistic = function(passthrough, reducer) {
  return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
}, $useReducer = function(reducer, initialArg, init) {
  return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
}, $useRef = function(initialValue) {
  return ReactSharedInternals.H.useRef(initialValue);
}, $useState = function(initialState) {
  return ReactSharedInternals.H.useState(initialState);
}, $useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
  return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}, $useTransition = function() {
  return ReactSharedInternals.H.useTransition();
}, $version = "19.2.5";
var init_react_production = __esm(() => {
  REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
  REACT_PORTAL_TYPE = Symbol.for("react.portal");
  REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
  REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
  REACT_PROFILER_TYPE = Symbol.for("react.profiler");
  REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
  REACT_CONTEXT_TYPE = Symbol.for("react.context");
  REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
  REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
  REACT_MEMO_TYPE = Symbol.for("react.memo");
  REACT_LAZY_TYPE = Symbol.for("react.lazy");
  REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
  MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
  ReactNoopUpdateQueue = {
    isMounted: function() {
      return false;
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
  };
  assign = Object.assign;
  emptyObject = {};
  Component.prototype.isReactComponent = {};
  Component.prototype.setState = function(partialState, callback) {
    if (typeof partialState !== "object" && typeof partialState !== "function" && partialState != null)
      throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, partialState, callback, "setState");
  };
  Component.prototype.forceUpdate = function(callback) {
    this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
  };
  ComponentDummy.prototype = Component.prototype;
  pureComponentPrototype = PureComponent.prototype = new ComponentDummy;
  pureComponentPrototype.constructor = PureComponent;
  assign(pureComponentPrototype, Component.prototype);
  pureComponentPrototype.isPureReactComponent = true;
  isArrayImpl = Array.isArray;
  ReactSharedInternals = { H: null, A: null, T: null, S: null };
  hasOwnProperty = Object.prototype.hasOwnProperty;
  userProvidedKeyEscapeRegex = /\/+/g;
  reportGlobalError = typeof reportError === "function" ? reportError : function(error) {
    if (typeof window === "object" && typeof window.ErrorEvent === "function") {
      var event = new window.ErrorEvent("error", {
        bubbles: true,
        cancelable: true,
        message: typeof error === "object" && error !== null && typeof error.message === "string" ? String(error.message) : String(error),
        error
      });
      if (!window.dispatchEvent(event))
        return;
    } else if (typeof process === "object" && typeof process.emit === "function") {
      process.emit("uncaughtException", error);
      return;
    }
    console.error(error);
  };
  Children = {
    map: mapChildren,
    forEach: function(children, forEachFunc, forEachContext) {
      mapChildren(children, function() {
        forEachFunc.apply(this, arguments);
      }, forEachContext);
    },
    count: function(children) {
      var n = 0;
      mapChildren(children, function() {
        n++;
      });
      return n;
    },
    toArray: function(children) {
      return mapChildren(children, function(child) {
        return child;
      }) || [];
    },
    only: function(children) {
      if (!isValidElement(children))
        throw Error("React.Children.only expected to receive a single React element child.");
      return children;
    }
  };
  $Activity = REACT_ACTIVITY_TYPE;
  $Children = Children;
  $Component = Component;
  $Fragment = REACT_FRAGMENT_TYPE;
  $Profiler = REACT_PROFILER_TYPE;
  $PureComponent = PureComponent;
  $StrictMode = REACT_STRICT_MODE_TYPE;
  $Suspense = REACT_SUSPENSE_TYPE;
  $__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
  $__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(size) {
      return ReactSharedInternals.H.useMemoCache(size);
    }
  };
  $isValidElement = isValidElement;
});

// ../../../../ts-spaces/financas-v2/node_modules/react/index.js
var require_react = __commonJS(function(exports, module) {
  init_react_production();
  if (true) {
    module.exports = exports_react_production;
  }
});

// ../../../../ts-spaces/financas-v2/node_modules/react/cjs/react-jsx-runtime.production.js
var exports_react_jsx_runtime_production = {};
__exportCjs(exports_react_jsx_runtime_production, {
  Fragment: () => $Fragment2,
  jsx: () => $jsx,
  jsxs: () => $jsxs
}, {
  Fragment: (value2) => $Fragment2 = value2,
  jsx: (value2) => $jsx = value2,
  jsxs: (value2) => $jsxs = value2
});
function jsxProd(type, config, maybeKey) {
  var key = null;
  maybeKey !== undefined && (key = "" + maybeKey);
  config.key !== undefined && (key = "" + config.key);
  if ("key" in config) {
    maybeKey = {};
    for (var propName in config)
      propName !== "key" && (maybeKey[propName] = config[propName]);
  } else
    maybeKey = config;
  config = maybeKey.ref;
  return {
    $$typeof: REACT_ELEMENT_TYPE2,
    type,
    key,
    ref: config !== undefined ? config : null,
    props: maybeKey
  };
}
var REACT_ELEMENT_TYPE2, REACT_FRAGMENT_TYPE2, $Fragment2, $jsx, $jsxs;
var init_react_jsx_runtime_production = __esm(() => {
  REACT_ELEMENT_TYPE2 = Symbol.for("react.transitional.element");
  REACT_FRAGMENT_TYPE2 = Symbol.for("react.fragment");
  $Fragment2 = REACT_FRAGMENT_TYPE2;
  $jsx = jsxProd;
  $jsxs = jsxProd;
});

// ../../../../ts-spaces/financas-v2/node_modules/react/jsx-runtime.js
var require_jsx_runtime = __commonJS(function(exports, module) {
  init_react_jsx_runtime_production();
  if (true) {
    module.exports = exports_react_jsx_runtime_production;
  }
});

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/subscribable.js
var Subscribable = class {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set;
    this.subscribe = this.subscribe.bind(this);
  }
  subscribe(listener) {
    this.listeners.add(listener);
    this.onSubscribe();
    return () => {
      this.listeners.delete(listener);
      this.onUnsubscribe();
    };
  }
  hasListeners() {
    return this.listeners.size > 0;
  }
  onSubscribe() {}
  onUnsubscribe() {}
};

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/focusManager.js
var FocusManager = class extends Subscribable {
  #focused;
  #cleanup;
  #setup;
  constructor() {
    super();
    this.#setup = (onFocus) => {
      if (typeof window !== "undefined" && window.addEventListener) {
        const listener = () => onFocus();
        window.addEventListener("visibilitychange", listener, false);
        return () => {
          window.removeEventListener("visibilitychange", listener);
        };
      }
      return;
    };
  }
  onSubscribe() {
    if (!this.#cleanup) {
      this.setEventListener(this.#setup);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.#cleanup?.();
      this.#cleanup = undefined;
    }
  }
  setEventListener(setup) {
    this.#setup = setup;
    this.#cleanup?.();
    this.#cleanup = setup((focused) => {
      if (typeof focused === "boolean") {
        this.setFocused(focused);
      } else {
        this.onFocus();
      }
    });
  }
  setFocused(focused) {
    const changed = this.#focused !== focused;
    if (changed) {
      this.#focused = focused;
      this.onFocus();
    }
  }
  onFocus() {
    const isFocused = this.isFocused();
    this.listeners.forEach((listener) => {
      listener(isFocused);
    });
  }
  isFocused() {
    if (typeof this.#focused === "boolean") {
      return this.#focused;
    }
    return globalThis.document?.visibilityState !== "hidden";
  }
};
var focusManager = new FocusManager;

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/timeoutManager.js
var defaultTimeoutProvider = {
  setTimeout: (callback, delay) => setTimeout(callback, delay),
  clearTimeout: (timeoutId) => clearTimeout(timeoutId),
  setInterval: (callback, delay) => setInterval(callback, delay),
  clearInterval: (intervalId) => clearInterval(intervalId)
};
var TimeoutManager = class {
  #provider = defaultTimeoutProvider;
  #providerCalled = false;
  setTimeoutProvider(provider) {
    if (false) {}
    this.#provider = provider;
    if (false) {}
  }
  setTimeout(callback, delay) {
    if (false) {}
    return this.#provider.setTimeout(callback, delay);
  }
  clearTimeout(timeoutId) {
    this.#provider.clearTimeout(timeoutId);
  }
  setInterval(callback, delay) {
    if (false) {}
    return this.#provider.setInterval(callback, delay);
  }
  clearInterval(intervalId) {
    this.#provider.clearInterval(intervalId);
  }
};
var timeoutManager = new TimeoutManager;
function systemSetTimeoutZero(callback) {
  setTimeout(callback, 0);
}

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/utils.js
var isServer = typeof window === "undefined" || "Deno" in globalThis;
function noop() {}
function functionalUpdate(updater, input) {
  return typeof updater === "function" ? updater(input) : updater;
}
function isValidTimeout(value) {
  return typeof value === "number" && value >= 0 && value !== Infinity;
}
function timeUntilStale(updatedAt, staleTime) {
  return Math.max(updatedAt + (staleTime || 0) - Date.now(), 0);
}
function resolveStaleTime(staleTime, query) {
  return typeof staleTime === "function" ? staleTime(query) : staleTime;
}
function resolveQueryBoolean(option, query) {
  return typeof option === "function" ? option(query) : option;
}
function matchQuery(filters, query) {
  const {
    type = "all",
    exact,
    fetchStatus,
    predicate,
    queryKey,
    stale
  } = filters;
  if (queryKey) {
    if (exact) {
      if (query.queryHash !== hashQueryKeyByOptions(queryKey, query.options)) {
        return false;
      }
    } else if (!partialMatchKey(query.queryKey, queryKey)) {
      return false;
    }
  }
  if (type !== "all") {
    const isActive = query.isActive();
    if (type === "active" && !isActive) {
      return false;
    }
    if (type === "inactive" && isActive) {
      return false;
    }
  }
  if (typeof stale === "boolean" && query.isStale() !== stale) {
    return false;
  }
  if (fetchStatus && fetchStatus !== query.state.fetchStatus) {
    return false;
  }
  if (predicate && !predicate(query)) {
    return false;
  }
  return true;
}
function matchMutation(filters, mutation) {
  const { exact, status, predicate, mutationKey } = filters;
  if (mutationKey) {
    if (!mutation.options.mutationKey) {
      return false;
    }
    if (exact) {
      if (hashKey(mutation.options.mutationKey) !== hashKey(mutationKey)) {
        return false;
      }
    } else if (!partialMatchKey(mutation.options.mutationKey, mutationKey)) {
      return false;
    }
  }
  if (status && mutation.state.status !== status) {
    return false;
  }
  if (predicate && !predicate(mutation)) {
    return false;
  }
  return true;
}
function hashQueryKeyByOptions(queryKey, options) {
  const hashFn = options?.queryKeyHashFn || hashKey;
  return hashFn(queryKey);
}
function hashKey(queryKey) {
  return JSON.stringify(queryKey, (_, val) => isPlainObject(val) ? Object.keys(val).sort().reduce((result, key) => {
    result[key] = val[key];
    return result;
  }, {}) : val);
}
function partialMatchKey(a, b) {
  if (a === b) {
    return true;
  }
  if (typeof a !== typeof b) {
    return false;
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    return Object.keys(b).every((key) => partialMatchKey(a[key], b[key]));
  }
  return false;
}
var hasOwn = Object.prototype.hasOwnProperty;
function replaceEqualDeep(a, b, depth = 0) {
  if (a === b) {
    return a;
  }
  if (depth > 500)
    return b;
  const array = isPlainArray(a) && isPlainArray(b);
  if (!array && !(isPlainObject(a) && isPlainObject(b)))
    return b;
  const aItems = array ? a : Object.keys(a);
  const aSize = aItems.length;
  const bItems = array ? b : Object.keys(b);
  const bSize = bItems.length;
  const copy = array ? new Array(bSize) : {};
  let equalItems = 0;
  for (let i = 0;i < bSize; i++) {
    const key = array ? i : bItems[i];
    const aItem = a[key];
    const bItem = b[key];
    if (aItem === bItem) {
      copy[key] = aItem;
      if (array ? i < aSize : hasOwn.call(a, key))
        equalItems++;
      continue;
    }
    if (aItem === null || bItem === null || typeof aItem !== "object" || typeof bItem !== "object") {
      copy[key] = bItem;
      continue;
    }
    const v = replaceEqualDeep(aItem, bItem, depth + 1);
    copy[key] = v;
    if (v === aItem)
      equalItems++;
  }
  return aSize === bSize && equalItems === aSize ? a : copy;
}
function shallowEqualObjects(a, b) {
  if (!b || Object.keys(a).length !== Object.keys(b).length) {
    return false;
  }
  for (const key in a) {
    if (a[key] !== b[key]) {
      return false;
    }
  }
  return true;
}
function isPlainArray(value) {
  return Array.isArray(value) && value.length === Object.keys(value).length;
}
function isPlainObject(o) {
  if (!hasObjectPrototype(o)) {
    return false;
  }
  const ctor = o.constructor;
  if (ctor === undefined) {
    return true;
  }
  const prot = ctor.prototype;
  if (!hasObjectPrototype(prot)) {
    return false;
  }
  if (!prot.hasOwnProperty("isPrototypeOf")) {
    return false;
  }
  if (Object.getPrototypeOf(o) !== Object.prototype) {
    return false;
  }
  return true;
}
function hasObjectPrototype(o) {
  return Object.prototype.toString.call(o) === "[object Object]";
}
function sleep(timeout) {
  return new Promise((resolve) => {
    timeoutManager.setTimeout(resolve, timeout);
  });
}
function replaceData(prevData, data, options) {
  if (typeof options.structuralSharing === "function") {
    return options.structuralSharing(prevData, data);
  } else if (options.structuralSharing !== false) {
    if (false) {}
    return replaceEqualDeep(prevData, data);
  }
  return data;
}
function addToEnd(items, item, max = 0) {
  const newItems = [...items, item];
  return max && newItems.length > max ? newItems.slice(1) : newItems;
}
function addToStart(items, item, max = 0) {
  const newItems = [item, ...items];
  return max && newItems.length > max ? newItems.slice(0, -1) : newItems;
}
var skipToken = /* @__PURE__ */ Symbol();
function ensureQueryFn(options, fetchOptions) {
  if (false) {}
  if (!options.queryFn && fetchOptions?.initialPromise) {
    return () => fetchOptions.initialPromise;
  }
  if (!options.queryFn || options.queryFn === skipToken) {
    return () => Promise.reject(new Error(`Missing queryFn: '${options.queryHash}'`));
  }
  return options.queryFn;
}
function shouldThrowError(throwOnError, params) {
  if (typeof throwOnError === "function") {
    return throwOnError(...params);
  }
  return !!throwOnError;
}
function addConsumeAwareSignal(object, getSignal, onCancelled) {
  let consumed = false;
  let signal;
  Object.defineProperty(object, "signal", {
    enumerable: true,
    get: () => {
      signal ??= getSignal();
      if (consumed) {
        return signal;
      }
      consumed = true;
      if (signal.aborted) {
        onCancelled();
      } else {
        signal.addEventListener("abort", onCancelled, { once: true });
      }
      return signal;
    }
  });
  return object;
}

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/environmentManager.js
var environmentManager = /* @__PURE__ */ (() => {
  let isServerFn = () => isServer;
  return {
    isServer() {
      return isServerFn();
    },
    setIsServer(isServerValue) {
      isServerFn = isServerValue;
    }
  };
})();

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/thenable.js
function pendingThenable() {
  let resolve;
  let reject;
  const thenable = new Promise((_resolve, _reject) => {
    resolve = _resolve;
    reject = _reject;
  });
  thenable.status = "pending";
  thenable.catch(() => {});
  function finalize(data) {
    Object.assign(thenable, data);
    delete thenable.resolve;
    delete thenable.reject;
  }
  thenable.resolve = (value) => {
    finalize({
      status: "fulfilled",
      value
    });
    resolve(value);
  };
  thenable.reject = (reason) => {
    finalize({
      status: "rejected",
      reason
    });
    reject(reason);
  };
  return thenable;
}

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/notifyManager.js
var defaultScheduler = systemSetTimeoutZero;
function createNotifyManager() {
  let queue = [];
  let transactions = 0;
  let notifyFn = (callback) => {
    callback();
  };
  let batchNotifyFn = (callback) => {
    callback();
  };
  let scheduleFn = defaultScheduler;
  const schedule = (callback) => {
    if (transactions) {
      queue.push(callback);
    } else {
      scheduleFn(() => {
        notifyFn(callback);
      });
    }
  };
  const flush = () => {
    const originalQueue = queue;
    queue = [];
    if (originalQueue.length) {
      scheduleFn(() => {
        batchNotifyFn(() => {
          originalQueue.forEach((callback) => {
            notifyFn(callback);
          });
        });
      });
    }
  };
  return {
    batch: (callback) => {
      let result;
      transactions++;
      try {
        result = callback();
      } finally {
        transactions--;
        if (!transactions) {
          flush();
        }
      }
      return result;
    },
    batchCalls: (callback) => {
      return (...args) => {
        schedule(() => {
          callback(...args);
        });
      };
    },
    schedule,
    setNotifyFunction: (fn) => {
      notifyFn = fn;
    },
    setBatchNotifyFunction: (fn) => {
      batchNotifyFn = fn;
    },
    setScheduler: (fn) => {
      scheduleFn = fn;
    }
  };
}
var notifyManager = createNotifyManager();

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/onlineManager.js
var OnlineManager = class extends Subscribable {
  #online = true;
  #cleanup;
  #setup;
  constructor() {
    super();
    this.#setup = (onOnline) => {
      if (typeof window !== "undefined" && window.addEventListener) {
        const onlineListener = () => onOnline(true);
        const offlineListener = () => onOnline(false);
        window.addEventListener("online", onlineListener, false);
        window.addEventListener("offline", offlineListener, false);
        return () => {
          window.removeEventListener("online", onlineListener);
          window.removeEventListener("offline", offlineListener);
        };
      }
      return;
    };
  }
  onSubscribe() {
    if (!this.#cleanup) {
      this.setEventListener(this.#setup);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.#cleanup?.();
      this.#cleanup = undefined;
    }
  }
  setEventListener(setup) {
    this.#setup = setup;
    this.#cleanup?.();
    this.#cleanup = setup(this.setOnline.bind(this));
  }
  setOnline(online) {
    const changed = this.#online !== online;
    if (changed) {
      this.#online = online;
      this.listeners.forEach((listener) => {
        listener(online);
      });
    }
  }
  isOnline() {
    return this.#online;
  }
};
var onlineManager = new OnlineManager;

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/retryer.js
function defaultRetryDelay(failureCount) {
  return Math.min(1000 * 2 ** failureCount, 30000);
}
function canFetch(networkMode) {
  return (networkMode ?? "online") === "online" ? onlineManager.isOnline() : true;
}
var CancelledError = class extends Error {
  constructor(options) {
    super("CancelledError");
    this.revert = options?.revert;
    this.silent = options?.silent;
  }
};
function createRetryer(config) {
  let isRetryCancelled = false;
  let failureCount = 0;
  let continueFn;
  const thenable = pendingThenable();
  const isResolved = () => thenable.status !== "pending";
  const cancel = (cancelOptions) => {
    if (!isResolved()) {
      const error = new CancelledError(cancelOptions);
      reject(error);
      config.onCancel?.(error);
    }
  };
  const cancelRetry = () => {
    isRetryCancelled = true;
  };
  const continueRetry = () => {
    isRetryCancelled = false;
  };
  const canContinue = () => focusManager.isFocused() && (config.networkMode === "always" || onlineManager.isOnline()) && config.canRun();
  const canStart = () => canFetch(config.networkMode) && config.canRun();
  const resolve = (value) => {
    if (!isResolved()) {
      continueFn?.();
      thenable.resolve(value);
    }
  };
  const reject = (value) => {
    if (!isResolved()) {
      continueFn?.();
      thenable.reject(value);
    }
  };
  const pause = () => {
    return new Promise((continueResolve) => {
      continueFn = (value) => {
        if (isResolved() || canContinue()) {
          continueResolve(value);
        }
      };
      config.onPause?.();
    }).then(() => {
      continueFn = undefined;
      if (!isResolved()) {
        config.onContinue?.();
      }
    });
  };
  const run = () => {
    if (isResolved()) {
      return;
    }
    let promiseOrValue;
    const initialPromise = failureCount === 0 ? config.initialPromise : undefined;
    try {
      promiseOrValue = initialPromise ?? config.fn();
    } catch (error) {
      promiseOrValue = Promise.reject(error);
    }
    Promise.resolve(promiseOrValue).then(resolve).catch((error) => {
      if (isResolved()) {
        return;
      }
      const retry = config.retry ?? (environmentManager.isServer() ? 0 : 3);
      const retryDelay = config.retryDelay ?? defaultRetryDelay;
      const delay = typeof retryDelay === "function" ? retryDelay(failureCount, error) : retryDelay;
      const shouldRetry = retry === true || typeof retry === "number" && failureCount < retry || typeof retry === "function" && retry(failureCount, error);
      if (isRetryCancelled || !shouldRetry) {
        reject(error);
        return;
      }
      failureCount++;
      config.onFail?.(failureCount, error);
      sleep(delay).then(() => {
        return canContinue() ? undefined : pause();
      }).then(() => {
        if (isRetryCancelled) {
          reject(error);
        } else {
          run();
        }
      });
    });
  };
  return {
    promise: thenable,
    status: () => thenable.status,
    cancel,
    continue: () => {
      continueFn?.();
      return thenable;
    },
    cancelRetry,
    continueRetry,
    canStart,
    start: () => {
      if (canStart()) {
        run();
      } else {
        pause().then(run);
      }
      return thenable;
    }
  };
}

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/removable.js
var Removable = class {
  #gcTimeout;
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    this.clearGcTimeout();
    if (isValidTimeout(this.gcTime)) {
      this.#gcTimeout = timeoutManager.setTimeout(() => {
        this.optionalRemove();
      }, this.gcTime);
    }
  }
  updateGcTime(newGcTime) {
    this.gcTime = Math.max(this.gcTime || 0, newGcTime ?? (environmentManager.isServer() ? Infinity : 5 * 60 * 1000));
  }
  clearGcTimeout() {
    if (this.#gcTimeout !== undefined) {
      timeoutManager.clearTimeout(this.#gcTimeout);
      this.#gcTimeout = undefined;
    }
  }
};

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/mutation.js
var Mutation = class extends Removable {
  #client;
  #observers;
  #mutationCache;
  #retryer;
  constructor(config) {
    super();
    this.#client = config.client;
    this.mutationId = config.mutationId;
    this.#mutationCache = config.mutationCache;
    this.#observers = [];
    this.state = config.state || getDefaultState();
    this.setOptions(config.options);
    this.scheduleGc();
  }
  setOptions(options) {
    this.options = options;
    this.updateGcTime(this.options.gcTime);
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(observer) {
    if (!this.#observers.includes(observer)) {
      this.#observers.push(observer);
      this.clearGcTimeout();
      this.#mutationCache.notify({
        type: "observerAdded",
        mutation: this,
        observer
      });
    }
  }
  removeObserver(observer) {
    this.#observers = this.#observers.filter((x) => x !== observer);
    this.scheduleGc();
    this.#mutationCache.notify({
      type: "observerRemoved",
      mutation: this,
      observer
    });
  }
  optionalRemove() {
    if (!this.#observers.length) {
      if (this.state.status === "pending") {
        this.scheduleGc();
      } else {
        this.#mutationCache.remove(this);
      }
    }
  }
  continue() {
    return this.#retryer?.continue() ?? this.execute(this.state.variables);
  }
  async execute(variables) {
    const onContinue = () => {
      this.#dispatch({ type: "continue" });
    };
    const mutationFnContext = {
      client: this.#client,
      meta: this.options.meta,
      mutationKey: this.options.mutationKey
    };
    this.#retryer = createRetryer({
      fn: () => {
        if (!this.options.mutationFn) {
          return Promise.reject(new Error("No mutationFn found"));
        }
        return this.options.mutationFn(variables, mutationFnContext);
      },
      onFail: (failureCount, error) => {
        this.#dispatch({ type: "failed", failureCount, error });
      },
      onPause: () => {
        this.#dispatch({ type: "pause" });
      },
      onContinue,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => this.#mutationCache.canRun(this)
    });
    const restored = this.state.status === "pending";
    const isPaused = !this.#retryer.canStart();
    try {
      if (restored) {
        onContinue();
      } else {
        this.#dispatch({ type: "pending", variables, isPaused });
        if (this.#mutationCache.config.onMutate) {
          await this.#mutationCache.config.onMutate(variables, this, mutationFnContext);
        }
        const context = await this.options.onMutate?.(variables, mutationFnContext);
        if (context !== this.state.context) {
          this.#dispatch({
            type: "pending",
            context,
            variables,
            isPaused
          });
        }
      }
      const data = await this.#retryer.start();
      await this.#mutationCache.config.onSuccess?.(data, variables, this.state.context, this, mutationFnContext);
      await this.options.onSuccess?.(data, variables, this.state.context, mutationFnContext);
      await this.#mutationCache.config.onSettled?.(data, null, this.state.variables, this.state.context, this, mutationFnContext);
      await this.options.onSettled?.(data, null, variables, this.state.context, mutationFnContext);
      this.#dispatch({ type: "success", data });
      return data;
    } catch (error) {
      try {
        await this.#mutationCache.config.onError?.(error, variables, this.state.context, this, mutationFnContext);
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.options.onError?.(error, variables, this.state.context, mutationFnContext);
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.#mutationCache.config.onSettled?.(undefined, error, this.state.variables, this.state.context, this, mutationFnContext);
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.options.onSettled?.(undefined, error, variables, this.state.context, mutationFnContext);
      } catch (e) {
        Promise.reject(e);
      }
      this.#dispatch({ type: "error", error });
      throw error;
    } finally {
      this.#mutationCache.runNext(this);
    }
  }
  #dispatch(action) {
    const reducer = (state) => {
      switch (action.type) {
        case "failed":
          return {
            ...state,
            failureCount: action.failureCount,
            failureReason: action.error
          };
        case "pause":
          return {
            ...state,
            isPaused: true
          };
        case "continue":
          return {
            ...state,
            isPaused: false
          };
        case "pending":
          return {
            ...state,
            context: action.context,
            data: undefined,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: action.isPaused,
            status: "pending",
            variables: action.variables,
            submittedAt: Date.now()
          };
        case "success":
          return {
            ...state,
            data: action.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: "success",
            isPaused: false
          };
        case "error":
          return {
            ...state,
            data: undefined,
            error: action.error,
            failureCount: state.failureCount + 1,
            failureReason: action.error,
            isPaused: false,
            status: "error"
          };
      }
    };
    this.state = reducer(this.state);
    notifyManager.batch(() => {
      this.#observers.forEach((observer) => {
        observer.onMutationUpdate(action);
      });
      this.#mutationCache.notify({
        mutation: this,
        type: "updated",
        action
      });
    });
  }
};
function getDefaultState() {
  return {
    context: undefined,
    data: undefined,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: false,
    status: "idle",
    variables: undefined,
    submittedAt: 0
  };
}

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/mutationObserver.js
var MutationObserver = class extends Subscribable {
  #client;
  #currentResult = undefined;
  #currentMutation;
  #mutateOptions;
  constructor(client, options) {
    super();
    this.#client = client;
    this.setOptions(options);
    this.bindMethods();
    this.#updateResult();
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    this.options = this.#client.defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      this.#client.getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: this.#currentMutation,
        observer: this
      });
    }
    if (prevOptions?.mutationKey && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (this.#currentMutation?.state.status === "pending") {
      this.#currentMutation.setOptions(this.options);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.#currentMutation?.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    this.#updateResult();
    this.#notify(action);
  }
  getCurrentResult() {
    return this.#currentResult;
  }
  reset() {
    this.#currentMutation?.removeObserver(this);
    this.#currentMutation = undefined;
    this.#updateResult();
    this.#notify();
  }
  mutate(variables, options) {
    this.#mutateOptions = options;
    this.#currentMutation?.removeObserver(this);
    this.#currentMutation = this.#client.getMutationCache().build(this.#client, this.options);
    this.#currentMutation.addObserver(this);
    return this.#currentMutation.execute(variables);
  }
  #updateResult() {
    const state = this.#currentMutation?.state ?? getDefaultState();
    this.#currentResult = {
      ...state,
      isPending: state.status === "pending",
      isSuccess: state.status === "success",
      isError: state.status === "error",
      isIdle: state.status === "idle",
      mutate: this.mutate,
      reset: this.reset
    };
  }
  #notify(action) {
    notifyManager.batch(() => {
      if (this.#mutateOptions && this.hasListeners()) {
        const variables = this.#currentResult.variables;
        const onMutateResult = this.#currentResult.context;
        const context = {
          client: this.#client,
          meta: this.options.meta,
          mutationKey: this.options.mutationKey
        };
        if (action?.type === "success") {
          try {
            this.#mutateOptions.onSuccess?.(action.data, variables, onMutateResult, context);
          } catch (e) {
            Promise.reject(e);
          }
          try {
            this.#mutateOptions.onSettled?.(action.data, null, variables, onMutateResult, context);
          } catch (e) {
            Promise.reject(e);
          }
        } else if (action?.type === "error") {
          try {
            this.#mutateOptions.onError?.(action.error, variables, onMutateResult, context);
          } catch (e) {
            Promise.reject(e);
          }
          try {
            this.#mutateOptions.onSettled?.(undefined, action.error, variables, onMutateResult, context);
          } catch (e) {
            Promise.reject(e);
          }
        }
      }
      this.listeners.forEach((listener) => {
        listener(this.#currentResult);
      });
    });
  }
};
// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js
var React = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
"use client";
var QueryClientContext = React.createContext(undefined);
var useQueryClient = (queryClient) => {
  const client = React.useContext(QueryClientContext);
  if (queryClient) {
    return queryClient;
  }
  if (!client) {
    throw new Error("No QueryClient set, use QueryClientProvider to set one");
  }
  return client;
};
var QueryClientProvider = ({
  client,
  children
}) => {
  React.useEffect(() => {
    client.mount();
    return () => {
      client.unmount();
    };
  }, [client]);
  return /* @__PURE__ */ import_jsx_runtime.jsx(QueryClientContext.Provider, { value: client, children });
};
// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/react-query/build/modern/useMutation.js
var React2 = __toESM(require_react(), 1);
"use client";
function useMutation(options, queryClient) {
  const client = useQueryClient(queryClient);
  const [observer] = React2.useState(() => new MutationObserver(client, options));
  React2.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = React2.useSyncExternalStore(React2.useCallback((onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)), [observer]), () => observer.getCurrentResult(), () => observer.getCurrentResult());
  const mutate = React2.useCallback((variables, mutateOptions) => {
    observer.mutate(variables, mutateOptions).catch(noop);
  }, [observer]);
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/createLucideIcon.js
var import_react2 = __toESM(require_react());

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/shared/src/utils.js
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/Icon.js
var import_react = __toESM(require_react());

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/defaultAttributes.js
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/Icon.js
var Icon = import_react.forwardRef(({
  color = "currentColor",
  size = 24,
  strokeWidth = 2,
  absoluteStrokeWidth,
  className = "",
  children,
  iconNode,
  ...rest
}, ref) => {
  return import_react.createElement("svg", {
    ref,
    ...defaultAttributes,
    width: size,
    height: size,
    stroke: color,
    strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
    className: mergeClasses("lucide", className),
    ...rest
  }, [
    ...iconNode.map(([tag, attrs]) => import_react.createElement(tag, attrs)),
    ...Array.isArray(children) ? children : [children]
  ]);
});

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/createLucideIcon.js
var createLucideIcon = (iconName, iconNode) => {
  const Component = import_react2.forwardRef(({ className, ...props }, ref) => import_react2.createElement(Icon, {
    ref,
    iconNode,
    className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
    ...props
  }));
  Component.displayName = `${iconName}`;
  return Component;
};
// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/undo-2.js
var Undo2 = createLucideIcon("Undo2", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/upload.js
var Upload = createLucideIcon("Upload", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
]);
// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/x.js
var X = createLucideIcon("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/core.js
var _a;
function $constructor(name, initializer, params) {
  function init(inst, def) {
    if (!inst._zod) {
      Object.defineProperty(inst, "_zod", {
        value: {
          def,
          constr: _,
          traits: new Set
        },
        enumerable: false
      });
    }
    if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    const proto = _.prototype;
    const keys = Object.keys(proto);
    for (let i = 0;i < keys.length; i++) {
      const k = keys[i];
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a;
    const inst = params?.Parent ? new Definition : this;
    init(inst, def);
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = Symbol("zod_brand");

class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject2(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject2(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = {};
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        newShape[key] = currDef.shape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = { ...schema._zod.def.shape };
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        delete newShape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function extend(schema, shape) {
  if (!isPlainObject2(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = schema._zod.def.shape;
    for (const key in shape) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function safeExtend(schema, shape) {
  if (!isPlainObject2(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function merge(a, b) {
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const def = mergeDefs(a._zod.def, {
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in oldShape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      } else {
        for (const key in oldShape) {
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    },
    checks: []
  });
  return clone(schema, def);
}
function required(Class, schema, mask) {
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in shape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      } else {
        for (const key in oldShape) {
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    }
  });
  return clone(schema, def);
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config) {
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
  rest.path ?? (rest.path = []);
  rest.message = message;
  if (ctx?.reportInput) {
    rest.input = _input;
  }
  return rest;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}

// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);
var _encode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parse(_Err)(schema, value, ctx);
};
var _decode = (_Err) => (schema, value, _ctx) => {
  return _parse(_Err)(schema, value, _ctx);
};
var _encodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parseAsync(_Err)(schema, value, ctx);
};
var _decodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _parseAsync(_Err)(schema, value, _ctx);
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const timeRegex = `${time}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    var _a;
    (_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = new Set);
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join(`
`));
  }
}

// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 4,
  patch: 3
};

// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  defineLazy(inst, "~standard", () => ({
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      if (!def.normalize && def.protocol?.source === httpProtocol.source) {
        if (!/^https?:\/\//i.test(trimmed)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid URL format",
            input: payload.value,
            inst,
            continue: !def.abort
          });
          return;
        }
      }
      const url = new URL(trimmed);
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: def.hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.normalize) {
        payload.value = url.href;
      } else {
        payload.value = trimmed;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv4`;
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv6`;
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const parts = payload.value.split("/");
    try {
      if (parts.length !== 2)
        throw new Error;
      const [address, prefix] = parts;
      if (!prefix)
        throw new Error;
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error;
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error;
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64";
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64url";
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
  const isPresent = key in input;
  if (result.issues.length) {
    if (isOptionalIn && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && !isOptionalIn) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  for (const k of keys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    keys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const isOptionalIn = _catchall.optin === "optional";
  const isOptionalOut = _catchall.optout === "optional";
  for (const key in input) {
    if (key === "__proto__")
      continue;
    if (keySet.has(key))
      continue;
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
    } else {
      handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  if (!desc?.get) {
    const sh = def.shape;
    Object.defineProperty(def, "shape", {
      get: () => {
        const newSh = { ...sh };
        Object.defineProperty(def, "shape", {
          value: newSh
        });
        return newSh;
      }
    });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = new Set);
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = {};
    const proms = [];
    const shape = value.shape;
    for (const key of value.keys) {
      const el = shape[key];
      const isOptionalIn = el._zod.optin === "optional";
      const isOptionalOut = el._zod.optout === "optional";
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
      } else {
        handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {};`);
    for (const key of normalized.keys) {
      const id = ids[key];
      const k = esc(key);
      const schema = shape[key];
      const isOptionalIn = schema?._zod?.optin === "optional";
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(key)};`);
      if (isOptionalIn && isOptionalOut) {
        doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${k} in input;
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          if (${id}.value === undefined) {
            newResult[${k}] = undefined;
          } else {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject2(a) && isPlainObject2(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  for (const iss of left.issues) {
    if (iss.code === "unrecognized_keys") {
      unrecIssue ?? (unrecIssue = iss);
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).l = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  for (const iss of right.issues) {
    if (iss.code === "unrecognized_keys") {
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).r = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length && unrecIssue) {
    result.issues.push({ ...unrecIssue, keys: bothKeys });
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  if (def.values.length === 0) {
    throw new Error("Cannot create literal schema with no valid values");
  }
  const values = new Set(def.values);
  inst._zod.values = values;
  inst._zod.pattern = new RegExp(`^(${def.values.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    payload.fallback = true;
    return payload;
  };
});
function handleOptionalResult(result, input) {
  if (input === undefined && (result.issues.length || result.fallback)) {
    return { issues: [], value: undefined };
  }
  return result;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, undefined]) : undefined;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      const input = payload.value;
      const result = def.innerType._zod.run(payload, ctx);
      if (result instanceof Promise)
        return result.then((r) => handleOptionalResult(r, input));
      return handleOptionalResult(result, input);
    }
    if (payload.value === undefined) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.value;
        if (result.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
          payload.fallback = true;
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
      payload.fallback = true;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues, fallback: left.fallback }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
  defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/registries.js
var _a2;
var $output = Symbol("ZodOutput");
var $input = Symbol("ZodInput");

class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/api.js
function _string(Class, params) {
  return new Class({
    type: "string",
    ...normalizeParams(params)
  });
}
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class, params) {
  return new Class({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _slugify() {
  return _overwrite((input) => slugify(input));
}
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/to-json-schema.js
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    external: params?.external ?? undefined
  };
}
function process2(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      process2(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    Object.assign(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
    }
    if (entry[1] === root) {
      return { ref: "#" };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + defId };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
        continue;
      }
    }
  }
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        Object.assign(schema, refSchema);
      }
      Object.assign(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  for (const entry of [...ctx.seen.entries()].reverse()) {
    flattenRef(entry[0]);
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  Object.assign(result, root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (seen.def && seen.defId) {
      if (seen.def.id === seen.defId)
        delete seen.def.id;
      defs[seen.defId] = seen.def;
    }
  }
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  process2(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  process2(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/core/json-schema-processors.js
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time") {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const regexes = [...patterns];
    if (regexes.length === 1)
      json.pattern = regexes[0].source;
    else if (regexes.length > 1) {
      json.allOf = [
        ...regexes.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
  if (typeof format === "string" && format.includes("int"))
    json.type = "integer";
  else
    json.type = "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (typeof multipleOf === "number")
    json.multipleOf = multipleOf;
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var literalProcessor = (schema, ctx, json, _params) => {
  const def = schema._zod.def;
  const vals = [];
  for (const val of def.values) {
    if (val === undefined) {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
      }
    } else if (typeof val === "bigint") {
      if (ctx.unrepresentable === "throw") {
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      } else {
        vals.push(Number(val));
      }
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {} else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var customProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Custom types cannot be represented in JSON Schema");
  }
};
var transformProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Transforms cannot be represented in JSON Schema");
  }
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = process2(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  json.properties = {};
  const shape = def.shape;
  for (const key in shape) {
    json.properties[key] = process2(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    });
  }
  const allKeys = new Set(Object.keys(shape));
  const requiredKeys = new Set([...allKeys].filter((key) => {
    const v = def.shape[key]._zod;
    if (ctx.io === "input") {
      return v.optin === undefined;
    } else {
      return v.optout === undefined;
    }
  }));
  if (requiredKeys.size > 0) {
    json.required = Array.from(requiredKeys);
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = process2(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => process2(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = process2(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = process2(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => ("allOf" in val) && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.default = JSON.parse(JSON.stringify(def.defaultValue));
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io === "input")
    json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  process2(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/classic/iso.js
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function date2(params) {
  return _isoDate(ZodISODate, params);
}
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/classic/errors.js
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  Object.defineProperties(inst, {
    format: {
      value: (mapper) => formatError(inst, mapper)
    },
    flatten: {
      value: (mapper) => flattenError(inst, mapper)
    },
    addIssue: {
      value: (issue) => {
        inst.issues.push(issue);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    addIssues: {
      value: (issues) => {
        inst.issues.push(...issues);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    isEmpty: {
      get() {
        return inst.issues.length === 0;
      }
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, {
  Parent: Error
});

// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/classic/parse.js
var parse3 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// ../../../../ts-spaces/financas-v2/node_modules/zod/v4/classic/schemas.js
var _installedGroups = /* @__PURE__ */ new WeakMap;
function _installLazyMethods(inst, group, methods) {
  const proto = Object.getPrototypeOf(inst);
  let installed = _installedGroups.get(proto);
  if (!installed) {
    installed = new Set;
    _installedGroups.set(proto, installed);
  }
  if (installed.has(group))
    return;
  installed.add(group);
  for (const key in methods) {
    const fn = methods[key];
    Object.defineProperty(proto, key, {
      configurable: true,
      enumerable: false,
      get() {
        const bound = fn.bind(this);
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: bound
        });
        return bound;
      },
      set(v) {
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: v
        });
      }
    });
  }
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  $ZodType.init(inst, def);
  Object.assign(inst["~standard"], {
    jsonSchema: {
      input: createStandardJSONSchemaMethod(inst, "input"),
      output: createStandardJSONSchemaMethod(inst, "output")
    }
  });
  inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
  inst.def = def;
  inst.type = def.type;
  Object.defineProperty(inst, "_def", { value: def });
  inst.parse = (data, params) => parse3(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse2(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync2(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync2(inst, data, params);
  inst.spa = inst.safeParseAsync;
  inst.encode = (data, params) => encode(inst, data, params);
  inst.decode = (data, params) => decode(inst, data, params);
  inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
  inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
  inst.safeEncode = (data, params) => safeEncode(inst, data, params);
  inst.safeDecode = (data, params) => safeDecode(inst, data, params);
  inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
  inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
  _installLazyMethods(inst, "ZodType", {
    check(...chks) {
      const def = this.def;
      return this.clone(mergeDefs(def, {
        checks: [
          ...def.checks ?? [],
          ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }), { parent: true });
    },
    with(...chks) {
      return this.check(...chks);
    },
    clone(def, params) {
      return clone(this, def, params);
    },
    brand() {
      return this;
    },
    register(reg, meta) {
      reg.add(this, meta);
      return this;
    },
    refine(check, params) {
      return this.check(refine(check, params));
    },
    superRefine(refinement, params) {
      return this.check(superRefine(refinement, params));
    },
    overwrite(fn) {
      return this.check(_overwrite(fn));
    },
    optional() {
      return optional(this);
    },
    exactOptional() {
      return exactOptional(this);
    },
    nullable() {
      return nullable(this);
    },
    nullish() {
      return optional(nullable(this));
    },
    nonoptional(params) {
      return nonoptional(this, params);
    },
    array() {
      return array(this);
    },
    or(arg) {
      return union([this, arg]);
    },
    and(arg) {
      return intersection(this, arg);
    },
    transform(tx) {
      return pipe(this, transform(tx));
    },
    default(d) {
      return _default(this, d);
    },
    prefault(d) {
      return prefault(this, d);
    },
    catch(params) {
      return _catch(this, params);
    },
    pipe(target) {
      return pipe(this, target);
    },
    readonly() {
      return readonly(this);
    },
    describe(description) {
      const cl = this.clone();
      globalRegistry.add(cl, { description });
      return cl;
    },
    meta(...args) {
      if (args.length === 0)
        return globalRegistry.get(this);
      const cl = this.clone();
      globalRegistry.add(cl, args[0]);
      return cl;
    },
    isOptional() {
      return this.safeParse(undefined).success;
    },
    isNullable() {
      return this.safeParse(null).success;
    },
    apply(fn) {
      return fn(this);
    }
  });
  Object.defineProperty(inst, "description", {
    get() {
      return globalRegistry.get(inst)?.description;
    },
    configurable: true
  });
  return inst;
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  const bag = inst._zod.bag;
  inst.format = bag.format ?? null;
  inst.minLength = bag.minimum ?? null;
  inst.maxLength = bag.maximum ?? null;
  _installLazyMethods(inst, "_ZodString", {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  });
});
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
  inst.email = (params) => inst.check(_email(ZodEmail, params));
  inst.url = (params) => inst.check(_url(ZodURL, params));
  inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
  inst.emoji = (params) => inst.check(_emoji2(ZodEmoji, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
  inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
  inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
  inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
  inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
  inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
  inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
  inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
  inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
  inst.xid = (params) => inst.check(_xid(ZodXID, params));
  inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
  inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
  inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
  inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
  inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
  inst.e164 = (params) => inst.check(_e164(ZodE164, params));
  inst.datetime = (params) => inst.check(datetime2(params));
  inst.date = (params) => inst.check(date2(params));
  inst.time = (params) => inst.check(time2(params));
  inst.duration = (params) => inst.check(duration2(params));
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
  _installLazyMethods(inst, "ZodNumber", {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  });
  const bag = inst._zod.bag;
  inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
  inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
  inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
  inst.isFinite = true;
  inst.format = bag.format ?? null;
});
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
  _installLazyMethods(inst, "ZodArray", {
    min(n, params) {
      return this.check(_minLength(n, params));
    },
    nonempty(params) {
      return this.check(_minLength(1, params));
    },
    max(n, params) {
      return this.check(_maxLength(n, params));
    },
    length(n, params) {
      return this.check(_length(n, params));
    },
    unwrap() {
      return this.element;
    }
  });
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  defineLazy(inst, "shape", () => {
    return def.shape;
  });
  _installLazyMethods(inst, "ZodObject", {
    keyof() {
      return _enum(Object.keys(this._zod.def.shape));
    },
    catchall(catchall) {
      return this.clone({ ...this._zod.def, catchall });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: never() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: undefined });
    },
    extend(incoming) {
      return extend(this, incoming);
    },
    safeExtend(incoming) {
      return safeExtend(this, incoming);
    },
    merge(other) {
      return merge(this, other);
    },
    pick(mask) {
      return pick(this, mask);
    },
    omit(mask) {
      return omit(this, mask);
    },
    partial(...args) {
      return partial(ZodOptional, this, args[0]);
    },
    required(...args) {
      return required(ZodNonOptional, this, args[0]);
    }
  });
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = Object.values(def.entries);
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    payload.value = output;
    payload.fallback = true;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
// src/local/db.ts
function table(name, defaults) {
  const result = { __table: name, __defaults: defaults };
  for (const column of Object.keys(defaults)) {
    result[column] = { table: name, name: column };
  }
  return result;
}
function eq(column, value) {
  return { column, value };
}
function asc(column) {
  return { column, direction: 1 };
}
function desc(column) {
  return { column, direction: -1 };
}
var DB_NAME = "financas-v2";
var DB_VERSION = 1;
var TABLE_NAMES = [
  "settings",
  "accounts",
  "people",
  "categories",
  "subcategories",
  "cards",
  "transactions",
  "invoicePayments",
  "budgets",
  "historyEvents",
  "attachments",
  "recurrences",
  "recurrenceExclusions",
  "goals",
  "goalMovements",
  "notificationDismissals",
  "learnedDescriptions"
];
var dbPromise = null;
function openDb() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        for (const name of TABLE_NAMES) {
          if (!db.objectStoreNames.contains(name)) {
            db.createObjectStore(name, {
              keyPath: name === "settings" ? "key" : "id"
            });
          }
        }
        if (!db.objectStoreNames.contains("blobs")) {
          db.createObjectStore("blobs", { keyPath: "key" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? new Error("Não deu para abrir o banco local."));
    });
  }
  return dbPromise;
}
function idbRequest(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Erro no banco local."));
  });
}
async function store(name, mode) {
  const db = await openDb();
  return db.transaction(name, mode).objectStore(name);
}
async function readAll(tableName) {
  const objectStore = await store(tableName, "readonly");
  const rows = await idbRequest(objectStore.getAll());
  return rows;
}
async function putRows(tableName, rows) {
  const db = await openDb();
  const tx = db.transaction(tableName, "readwrite");
  const objectStore = tx.objectStore(tableName);
  for (const row of rows)
    objectStore.put(row);
  await new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Erro ao gravar no banco local."));
    tx.onabort = () => reject(tx.error ?? new Error("Gravação interrompida no banco local."));
  });
}
async function deleteWhere(tableName, condition) {
  const db = await openDb();
  const tx = db.transaction(tableName, "readwrite");
  const objectStore = tx.objectStore(tableName);
  if (!condition) {
    objectStore.clear();
  } else {
    const rows = await idbRequest(objectStore.getAll());
    for (const row of rows) {
      if (row[condition.column.name] === condition.value) {
        const key = row.id ?? row.key;
        objectStore.delete(key);
      }
    }
  }
  await new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Erro ao apagar no banco local."));
    tx.onabort = () => reject(tx.error ?? new Error("Exclusão interrompida no banco local."));
  });
}

class Statement {
  run;
  promise = null;
  constructor(run) {
    this.run = run;
  }
  execute() {
    if (!this.promise)
      this.promise = this.run();
    return this.promise;
  }
  then(onfulfilled, onrejected) {
    return this.execute().then(onfulfilled, onrejected);
  }
}
function compareValues(a, b) {
  const left = a instanceof Date ? a.getTime() : a;
  const right = b instanceof Date ? b.getTime() : b;
  if (left === right)
    return 0;
  if (left === null || left === undefined)
    return -1;
  if (right === null || right === undefined)
    return 1;
  return left < right ? -1 : 1;
}

class SelectBuilder extends Statement {
  tableDef;
  condition = null;
  ordering = null;
  constructor(tableDef) {
    super(async () => {
      let rows = await readAll(this.tableDef.__table);
      if (this.condition) {
        const { column, value } = this.condition;
        rows = rows.filter((row) => row[column.name] === value);
      }
      if (this.ordering) {
        const { column, direction } = this.ordering;
        rows = rows.slice().sort((a, b) => direction * compareValues(a[column.name], b[column.name]));
      }
      return rows;
    });
    this.tableDef = tableDef;
  }
  where(condition) {
    this.condition = condition;
    return this;
  }
  orderBy(ordering) {
    this.ordering = ordering;
    return this;
  }
}
function withDefaults(tableDef, values) {
  const row = {};
  for (const [column, fallback] of Object.entries(tableDef.__defaults)) {
    const value = values[column];
    row[column] = value !== undefined ? value : typeof fallback === "function" ? fallback() : fallback;
  }
  for (const [column, value] of Object.entries(values)) {
    if (!(column in row))
      row[column] = value;
  }
  return row;
}
function createDb() {
  return {
    select: () => ({
      from: (tableDef) => new SelectBuilder(tableDef)
    }),
    insert: (tableDef) => ({
      values: (values) => new Statement(async () => {
        const list = Array.isArray(values) ? values : [values];
        await putRows(tableDef.__table, list.map((row) => withDefaults(tableDef, row)));
      })
    }),
    update: (tableDef) => ({
      set: (values) => ({
        where: (condition) => new Statement(async () => {
          const rows = await readAll(tableDef.__table);
          const changed = rows.filter((row) => row[condition.column.name] === condition.value).map((row) => ({ ...row, ...values }));
          if (changed.length > 0) {
            await putRows(tableDef.__table, changed);
          }
        })
      })
    }),
    delete: (tableDef) => {
      const statement = new Statement(async () => {
        await deleteWhere(tableDef.__table, null);
      });
      statement.where = (condition) => new Statement(async () => {
        await deleteWhere(tableDef.__table, condition);
      });
      return statement;
    },
    batch: async (statements) => {
      for (const statement of statements) {
        await statement.execute();
      }
    }
  };
}
var blobUrls = new Map;
var blobs = {
  async put(key, bytes, options) {
    const record = {
      key,
      bytes: new Uint8Array(bytes),
      contentType: options.contentType
    };
    await putRows("blobs", [record]);
    const oldUrl = blobUrls.get(key);
    if (oldUrl) {
      URL.revokeObjectURL(oldUrl);
      blobUrls.delete(key);
    }
  },
  async getUrl(key) {
    const cached = blobUrls.get(key);
    if (cached)
      return cached;
    const objectStore = await store("blobs", "readonly");
    const record = await idbRequest(objectStore.get(key));
    if (!record)
      return "";
    const blob = new Blob([record.bytes], {
      type: record.contentType
    });
    const url = URL.createObjectURL(blob);
    blobUrls.set(key, url);
    return url;
  },
  async delete(key) {
    const objectStore = await store("blobs", "readwrite");
    await idbRequest(objectStore.delete(key));
    const url = blobUrls.get(key);
    if (url) {
      URL.revokeObjectURL(url);
      blobUrls.delete(key);
    }
  }
};
function createCtx() {
  const db = createDb();
  return {
    db: () => db,
    blobs,
    invalidateQueries: () => {
      return;
    }
  };
}
function defineAction(config) {
  return config;
}
async function runAction(config, args) {
  const parsedArgs = config.request.safeParse(args ?? {});
  if (!parsedArgs.success) {
    const issue = parsedArgs.error.issues[0];
    throw new Error(issue?.message ?? "Dados inválidos.");
  }
  const result = await config.handler(createCtx(), parsedArgs.data);
  const parsedResult = config.response.safeParse(result);
  if (!parsedResult.success) {
    throw new Error("Resposta inesperada do aplicativo. Tente de novo.");
  }
  return parsedResult.data;
}

// src/local/schema.ts
var createdAt = () => new Date;
var COLOR = "#8b5cf6";
var settings = table("settings", {
  key: null,
  value: null
});
var accounts = table("accounts", {
  id: null,
  name: null,
  type: null,
  initialBalanceCents: 0,
  initialDate: null,
  color: COLOR,
  archived: false,
  createdAt
});
var people = table("people", {
  id: null,
  name: null,
  archived: false,
  createdAt
});
var categories = table("categories", {
  id: null,
  name: null,
  icon: "tag",
  color: COLOR,
  archived: false,
  createdAt
});
var subcategories = table("subcategories", {
  id: null,
  categoryId: null,
  name: null,
  archived: false,
  createdAt
});
var cards = table("cards", {
  id: null,
  name: null,
  limitCents: null,
  closingDay: null,
  dueDay: null,
  color: COLOR,
  defaultAccountId: null,
  archived: false,
  createdAt
});
var transactions = table("transactions", {
  id: null,
  type: null,
  description: null,
  amountCents: null,
  competenceDate: null,
  purchaseDate: null,
  invoiceMonth: null,
  dueDate: null,
  paymentDate: null,
  status: "pendente",
  personId: null,
  categoryId: null,
  subcategoryId: null,
  accountId: null,
  destinationAccountId: null,
  cardId: null,
  groupId: null,
  groupLabel: null,
  installmentNumber: null,
  installmentTotal: null,
  recurrenceId: null,
  recurrenceMonth: null,
  importBatchId: null,
  anticipationId: null,
  anticipatedFromMonth: null,
  anticipatedFromDate: null,
  anticipatedOriginalAmountCents: null,
  createdAt
});
var invoicePayments = table("invoicePayments", {
  id: null,
  cardId: null,
  competenceMonth: null,
  amountCents: null,
  paymentDate: null,
  accountId: null,
  createdAt
});
var budgets = table("budgets", {
  id: null,
  categoryId: null,
  month: null,
  limitCents: null,
  createdAt
});
var historyEvents = table("historyEvents", {
  id: null,
  kind: null,
  title: null,
  detail: null,
  amountCents: null,
  linkType: null,
  linkId: null,
  cardId: null,
  competenceMonth: null,
  createdAt
});
var attachments = table("attachments", {
  id: null,
  linkType: null,
  linkId: null,
  blobKey: null,
  fileName: null,
  mimeType: null,
  sizeBytes: null,
  createdAt
});
var recurrences = table("recurrences", {
  id: null,
  type: null,
  description: null,
  amountCents: null,
  personId: null,
  categoryId: null,
  subcategoryId: null,
  accountId: null,
  cardId: null,
  dueDay: null,
  startDate: null,
  endDate: null,
  status: "ativa",
  generationFromMonth: null,
  createdAt
});
var recurrenceExclusions = table("recurrenceExclusions", {
  id: null,
  recurrenceId: null,
  month: null,
  createdAt
});
var goals = table("goals", {
  id: null,
  name: null,
  targetCents: null,
  deadline: null,
  accountId: null,
  color: COLOR,
  archived: false,
  createdAt
});
var goalMovements = table("goalMovements", {
  id: null,
  goalId: null,
  kind: null,
  amountCents: null,
  date: null,
  note: null,
  createdAt
});
var notificationDismissals = table("notificationDismissals", {
  id: null,
  noticeKey: null,
  createdAt
});
var learnedDescriptions = table("learnedDescriptions", {
  id: null,
  label: null,
  normalized: null,
  createdAt
});

// src/core/dates.ts
function todayLocalISO(now = new Date) {
  const y = now.getFullYear();
  const m = (now.getMonth() + 1).toString().padStart(2, "0");
  const d = now.getDate().toString().padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function isISODate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match)
    return false;
  const [, y = "0", m = "0", d = "0"] = match;
  const year = Number(y);
  const month = Number(m);
  const day = Number(d);
  if (month < 1 || month > 12 || day < 1)
    return false;
  return day <= lastDayOfMonth(year, month);
}
function lastDayOfMonth(year, month) {
  return new Date(year, month, 0).getDate();
}
function clampDay(year, month, day) {
  return Math.min(day, lastDayOfMonth(year, month));
}
function parts(iso) {
  const [y = "1970", m = "01", d = "01"] = iso.split("-");
  return { year: Number(y), month: Number(m), day: Number(d) };
}
function toISO(year, month, day) {
  return `${year}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
}
function addMonthsClamped(iso, months) {
  const { year, month, day } = parts(iso);
  const total = year * 12 + (month - 1) + months;
  const newYear = Math.floor(total / 12);
  const newMonth = total % 12 + 1;
  return toISO(newYear, newMonth, clampDay(newYear, newMonth, day));
}
function monthKey(iso) {
  return iso.slice(0, 7);
}
function endOfMonthISO(key) {
  const [y = "1970", m = "01"] = key.split("-");
  const year = Number(y);
  const month = Number(m);
  return toISO(year, month, lastDayOfMonth(year, month));
}
function shiftMonthKey(key, delta) {
  const [y = "1970", m = "01"] = key.split("-");
  const total = Number(y) * 12 + (Number(m) - 1) + delta;
  const year = Math.floor(total / 12);
  const month = total % 12 + 1;
  return `${year}-${month.toString().padStart(2, "0")}`;
}
function formatDateBR(iso) {
  if (!iso)
    return "—";
  const { year, month, day } = parts(iso);
  return `${day.toString().padStart(2, "0")}/${month.toString().padStart(2, "0")}/${year}`;
}
var MONTH_NAMES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro"
];
function formatMonthBR(key) {
  const [y = "1970", m = "01"] = key.split("-");
  const name = MONTH_NAMES[Number(m) - 1] ?? m;
  return `${name} de ${y}`;
}
function formatMonthShortBR(key) {
  const [y = "1970", m = "01"] = key.split("-");
  const name = MONTH_NAMES[Number(m) - 1] ?? m;
  return `${name.slice(0, 3)}/${y}`;
}
function daysBetweenISO(fromISO, toISO) {
  const a = parts(fromISO);
  const b = parts(toISO);
  const ms = new Date(b.year, b.month - 1, b.day).getTime() - new Date(a.year, a.month - 1, a.day).getTime();
  return Math.round(ms / 86400000);
}
function addDaysISO(iso, days) {
  const { year, month, day } = parts(iso);
  const date = new Date(year, month - 1, day + days);
  return toISO(date.getFullYear(), date.getMonth() + 1, date.getDate());
}
function invoiceCycleFor(purchaseISO, closingDay, dueDay) {
  const { year, month, day } = parts(purchaseISO);
  const closingThisMonth = clampDay(year, month, closingDay);
  let closeYear = year;
  let closeMonth = month;
  if (day >= closingThisMonth) {
    const next = addMonthsClamped(toISO(year, month, 1), 1);
    const p = parts(next);
    closeYear = p.year;
    closeMonth = p.month;
  }
  const closingDate = toISO(closeYear, closeMonth, clampDay(closeYear, closeMonth, closingDay));
  let dueYear = closeYear;
  let dueMonth = closeMonth;
  let due = toISO(dueYear, dueMonth, clampDay(dueYear, dueMonth, dueDay));
  if (due <= closingDate) {
    const next = addMonthsClamped(toISO(closeYear, closeMonth, 1), 1);
    const p = parts(next);
    dueYear = p.year;
    dueMonth = p.month;
    due = toISO(dueYear, dueMonth, clampDay(dueYear, dueMonth, dueDay));
  }
  return {
    competenceMonth: monthKey(closingDate),
    closingDate,
    dueDate: due
  };
}
function invoiceCycleForMonth(competenceMonth, closingDay, dueDay) {
  const [y = "1970", m = "01"] = competenceMonth.split("-");
  const year = Number(y);
  const month = Number(m);
  const closingDate = toISO(year, month, clampDay(year, month, closingDay));
  const prevMonth = shiftMonthKey(competenceMonth, -1);
  const [py = "1970", pm = "01"] = prevMonth.split("-");
  const prevClosing = toISO(Number(py), Number(pm), clampDay(Number(py), Number(pm), closingDay));
  let due = toISO(year, month, clampDay(year, month, dueDay));
  if (due <= closingDate) {
    const next = shiftMonthKey(competenceMonth, 1);
    const [ny = "1970", nm = "01"] = next.split("-");
    due = toISO(Number(ny), Number(nm), clampDay(Number(ny), Number(nm), dueDay));
  }
  return {
    competenceMonth,
    startDate: prevClosing,
    closingDate,
    dueDate: due
  };
}

// src/core/backup.ts
var BACKUP_APP = "financas-v2";
var BACKUP_FORMAT_VERSION = 1;
var MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
var ATTACHMENT_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "application/pdf"
];
var DEFAULT_BACKUP_NOTIFICATION_SETTINGS = {
  dueSoonDays: 3,
  notifyDueSoon: true,
  notifyOverdue: true,
  notifyClosing: true,
  notifyInvoiceDue: true
};
function backupCounts(data) {
  return {
    accounts: data.accounts.length,
    people: data.people.length,
    categories: data.categories.length,
    subcategories: data.subcategories.length,
    cards: data.cards.length,
    transactions: data.transactions.length,
    invoicePayments: data.invoicePayments.length,
    budgets: data.budgets.length,
    history: data.history.length,
    attachments: data.attachments.length,
    recurrences: data.recurrences.length,
    goals: data.goals.length
  };
}
function buildBackupFile(data, exportedAt) {
  return { app: BACKUP_APP, formatVersion: BACKUP_FORMAT_VERSION, exportedAt, data };
}
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var isInt = (value) => typeof value === "number" && Number.isInteger(value);
var isMonthKey = (value) => typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
var isColor = (value) => typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value);
function base64ByteLength(dataBase64) {
  const clean = dataBase64.replace(/\s/g, "");
  const padding = clean.endsWith("==") ? 2 : clean.endsWith("=") ? 1 : 0;
  return Math.floor(clean.length * 3 / 4) - padding;
}
var LIMITS = {
  accounts: 200,
  people: 500,
  categories: 500,
  subcategories: 2000,
  cards: 200,
  transactions: 50000,
  invoicePayments: 1e4,
  budgets: 1e4,
  history: 1e5,
  attachments: 2000,
  recurrences: 2000,
  goals: 2000
};
function validateBackupData(data) {
  const errors = [];
  const counts = backupCounts(data);
  Object.keys(LIMITS).forEach((key) => {
    if (counts[key] > LIMITS[key]) {
      errors.push(`Quantidade de ${key} acima do limite (${LIMITS[key]}).`);
    }
  });
  const checkIds = (label, ids) => {
    const seen = new Set;
    for (const id of ids) {
      if (!id || typeof id !== "string")
        errors.push(`${label} com ID inválido.`);
      else if (seen.has(id))
        errors.push(`${label} com ID duplicado: ${id}.`);
      seen.add(id);
    }
    return seen;
  };
  const accountIds = checkIds("Conta", data.accounts.map((a) => a.id));
  const peopleIds = checkIds("Pessoa", data.people.map((p) => p.id));
  const categoryIds = checkIds("Categoria", data.categories.map((c) => c.id));
  const subcategoryIds = checkIds("Subcategoria", data.subcategories.map((s) => s.id));
  const cardIds = checkIds("Cartão", data.cards.map((c) => c.id));
  const transactionIds = checkIds("Lançamento", data.transactions.map((t) => t.id));
  const paymentIds = checkIds("Pagamento de fatura", data.invoicePayments.map((p) => p.id));
  checkIds("Orçamento", data.budgets.map((b) => b.id));
  checkIds("Evento de histórico", data.history.map((h) => h.id));
  checkIds("Comprovante", data.attachments.map((a) => a.id));
  const recurrenceIds = checkIds("Recorrência", data.recurrences.map((r) => r.id));
  const goalIds = checkIds("Meta", data.goals.map((g) => g.id));
  checkIds("Movimento de meta", data.goalMovements.map((m) => m.id));
  for (const account of data.accounts) {
    if (!account.name?.trim())
      errors.push("Conta sem nome.");
    if (!["banco", "carteira", "outro"].includes(account.type)) {
      errors.push(`Conta “${account.name}” com tipo inválido.`);
    }
    if (!isInt(account.initialBalanceCents)) {
      errors.push(`Conta “${account.name}” com saldo inicial inválido.`);
    }
    if (!isISODate(account.initialDate ?? "")) {
      errors.push(`Conta “${account.name}” com data do saldo inicial inválida.`);
    }
    if (!isColor(account.color))
      errors.push(`Conta “${account.name}” com cor inválida.`);
  }
  for (const sub of data.subcategories) {
    if (!categoryIds.has(sub.categoryId)) {
      errors.push(`Subcategoria “${sub.name}” aponta para categoria inexistente.`);
    }
  }
  for (const card of data.cards) {
    if (!isInt(card.limitCents) || card.limitCents <= 0) {
      errors.push(`Cartão “${card.name}” com limite inválido.`);
    }
    if (!isInt(card.closingDay) || card.closingDay < 1 || card.closingDay > 31) {
      errors.push(`Cartão “${card.name}” com dia de fechamento inválido.`);
    }
    if (!isInt(card.dueDay) || card.dueDay < 1 || card.dueDay > 31) {
      errors.push(`Cartão “${card.name}” com dia de vencimento inválido.`);
    }
    if (card.defaultAccountId && !accountIds.has(card.defaultAccountId)) {
      errors.push(`Cartão “${card.name}” com conta padrão inexistente.`);
    }
  }
  for (const tx of data.transactions) {
    const label = `Lançamento “${tx.description || tx.id}”`;
    if (!["receita", "despesa", "transferencia"].includes(tx.type)) {
      errors.push(`${label} com tipo inválido.`);
    }
    if (!tx.description?.trim())
      errors.push("Lançamento sem descrição.");
    if (!isInt(tx.amountCents) || tx.amountCents === 0 || tx.amountCents < 0 && !(tx.cardId && tx.type === "despesa")) {
      errors.push(`${label} com valor inválido (centavos inteiros, diferente de zero).`);
    }
    if (!isISODate(tx.competenceDate ?? ""))
      errors.push(`${label} com competência inválida.`);
    if (tx.purchaseDate != null && !isISODate(tx.purchaseDate)) {
      errors.push(`${label} com data da compra inválida.`);
    }
    if (tx.invoiceMonth != null && !isMonthKey(tx.invoiceMonth)) {
      errors.push(`${label} com fatura de destino inválida.`);
    }
    if (tx.dueDate !== null && !isISODate(tx.dueDate))
      errors.push(`${label} com vencimento inválido.`);
    if (tx.paymentDate !== null && !isISODate(tx.paymentDate)) {
      errors.push(`${label} com data de pagamento inválida.`);
    }
    if (!["pendente", "liquidado", "cancelado"].includes(tx.status)) {
      errors.push(`${label} com status inválido.`);
    }
    if (tx.personId && !peopleIds.has(tx.personId))
      errors.push(`${label} com pessoa inexistente.`);
    if (tx.categoryId && !categoryIds.has(tx.categoryId)) {
      errors.push(`${label} com categoria inexistente.`);
    }
    if (tx.subcategoryId) {
      if (!subcategoryIds.has(tx.subcategoryId)) {
        errors.push(`${label} com subcategoria inexistente.`);
      } else {
        const sub = data.subcategories.find((s) => s.id === tx.subcategoryId);
        if (sub && sub.categoryId !== tx.categoryId) {
          errors.push(`${label} com subcategoria de outra categoria.`);
        }
      }
    }
    if (tx.accountId && !accountIds.has(tx.accountId))
      errors.push(`${label} com conta inexistente.`);
    if (tx.destinationAccountId && !accountIds.has(tx.destinationAccountId)) {
      errors.push(`${label} com conta de destino inexistente.`);
    }
    if (tx.cardId && !cardIds.has(tx.cardId))
      errors.push(`${label} com cartão inexistente.`);
    if (tx.recurrenceId && !recurrenceIds.has(tx.recurrenceId)) {
      errors.push(`${label} com recorrência inexistente.`);
    }
    if (tx.recurrenceMonth != null && !isMonthKey(tx.recurrenceMonth)) {
      errors.push(`${label} com mês de ocorrência inválido.`);
    }
    if (tx.type === "transferencia") {
      if (!tx.accountId || !tx.destinationAccountId || tx.accountId === tx.destinationAccountId) {
        errors.push(`${label}: transferência precisa de origem e destino diferentes.`);
      }
    } else if (tx.cardId) {
      if (tx.type !== "despesa")
        errors.push(`${label}: compra no cartão é sempre despesa.`);
    } else if (!tx.accountId) {
      errors.push(`${label} sem conta.`);
    }
  }
  for (const payment of data.invoicePayments) {
    if (!cardIds.has(payment.cardId))
      errors.push("Pagamento de fatura com cartão inexistente.");
    if (!accountIds.has(payment.accountId))
      errors.push("Pagamento de fatura com conta inexistente.");
    if (!isMonthKey(payment.competenceMonth))
      errors.push("Pagamento de fatura com mês inválido.");
    if (!isInt(payment.amountCents) || payment.amountCents <= 0) {
      errors.push("Pagamento de fatura com valor inválido.");
    }
    if (!isISODate(payment.paymentDate ?? ""))
      errors.push("Pagamento de fatura com data inválida.");
  }
  const budgetKeys = new Set;
  for (const budget of data.budgets) {
    if (!categoryIds.has(budget.categoryId))
      errors.push("Orçamento com categoria inexistente.");
    if (!isMonthKey(budget.month))
      errors.push("Orçamento com mês inválido.");
    if (!isInt(budget.limitCents) || budget.limitCents < 0) {
      errors.push("Orçamento com meta inválida.");
    }
    const key = `${budget.categoryId}|${budget.month}`;
    if (budgetKeys.has(key))
      errors.push("Dois orçamentos para a mesma categoria no mesmo mês.");
    budgetKeys.add(key);
  }
  const attachmentLinks = new Set;
  for (const attachment of data.attachments) {
    if (!ATTACHMENT_MIME_TYPES.includes(attachment.mimeType)) {
      errors.push(`Comprovante “${attachment.fileName}” com tipo não aceito (${attachment.mimeType}).`);
    }
    if (!/^[A-Za-z0-9+/=\s]+$/.test(attachment.dataBase64 ?? "")) {
      errors.push(`Comprovante “${attachment.fileName}” com conteúdo inválido.`);
    } else if (base64ByteLength(attachment.dataBase64) > MAX_ATTACHMENT_BYTES) {
      errors.push(`Comprovante “${attachment.fileName}” acima de 5 MB.`);
    }
    const targetExists = attachment.linkType === "transaction" ? transactionIds.has(attachment.linkId) : attachment.linkType === "invoice_payment" ? paymentIds.has(attachment.linkId) : false;
    if (!targetExists) {
      errors.push(`Comprovante “${attachment.fileName}” vinculado a item inexistente.`);
    }
    const linkKey = `${attachment.linkType}|${attachment.linkId}`;
    if (attachmentLinks.has(linkKey)) {
      errors.push("Dois comprovantes para o mesmo item (vale um por lançamento/pagamento).");
    }
    attachmentLinks.add(linkKey);
  }
  const occurrenceKeys = new Set;
  for (const tx of data.transactions) {
    if (!tx.recurrenceId || !tx.recurrenceMonth)
      continue;
    const key = `${tx.recurrenceId}|${tx.recurrenceMonth}`;
    if (occurrenceKeys.has(key)) {
      errors.push("Duas ocorrências da mesma recorrência no mesmo mês.");
    }
    occurrenceKeys.add(key);
  }
  for (const recurrence of data.recurrences) {
    const label = `Recorrência “${recurrence.description || recurrence.id}”`;
    if (!["receita", "despesa"].includes(recurrence.type))
      errors.push(`${label} com tipo inválido.`);
    if (!recurrence.description?.trim())
      errors.push("Recorrência sem descrição.");
    if (!isInt(recurrence.amountCents) || recurrence.amountCents <= 0)
      errors.push(`${label} com valor inválido.`);
    if (!isInt(recurrence.dueDay) || recurrence.dueDay < 1 || recurrence.dueDay > 31)
      errors.push(`${label} com dia de vencimento inválido.`);
    if (!isISODate(recurrence.startDate ?? ""))
      errors.push(`${label} com início inválido.`);
    if (recurrence.endDate !== null && !isISODate(recurrence.endDate))
      errors.push(`${label} com fim inválido.`);
    if (recurrence.endDate && recurrence.endDate < recurrence.startDate)
      errors.push(`${label} com fim antes do início.`);
    if (!["ativa", "pausada", "encerrada"].includes(recurrence.status))
      errors.push(`${label} com status inválido.`);
    if (recurrence.generationFromMonth !== null && !isMonthKey(recurrence.generationFromMonth))
      errors.push(`${label} com piso de geração inválido.`);
    if (!Array.isArray(recurrence.excludedMonths) || recurrence.excludedMonths.some((m) => !isMonthKey(m)))
      errors.push(`${label} com meses excluídos inválidos.`);
    if (recurrence.personId && !peopleIds.has(recurrence.personId))
      errors.push(`${label} com pessoa inexistente.`);
    if (recurrence.categoryId && !categoryIds.has(recurrence.categoryId))
      errors.push(`${label} com categoria inexistente.`);
    if (recurrence.subcategoryId) {
      const sub = data.subcategories.find((entry) => entry.id === recurrence.subcategoryId);
      if (!sub || sub.categoryId !== recurrence.categoryId)
        errors.push(`${label} com subcategoria inválida.`);
    }
    if (recurrence.cardId) {
      if (!cardIds.has(recurrence.cardId))
        errors.push(`${label} com cartão inexistente.`);
      if (recurrence.type !== "despesa")
        errors.push(`${label}: recorrência no cartão é sempre despesa.`);
    } else if (!recurrence.accountId || !accountIds.has(recurrence.accountId)) {
      errors.push(`${label} sem conta válida.`);
    }
  }
  for (const goal of data.goals) {
    if (!goal.name?.trim())
      errors.push("Meta sem nome.");
    if (!isInt(goal.targetCents) || goal.targetCents <= 0)
      errors.push(`Meta “${goal.name}” com alvo inválido.`);
    if (goal.deadline !== null && !isISODate(goal.deadline))
      errors.push(`Meta “${goal.name}” com prazo inválido.`);
    if (goal.accountId && !accountIds.has(goal.accountId))
      errors.push(`Meta “${goal.name}” com conta inexistente.`);
    if (!isColor(goal.color))
      errors.push(`Meta “${goal.name}” com cor inválida.`);
  }
  for (const movement of data.goalMovements) {
    if (!goalIds.has(movement.goalId))
      errors.push("Movimento de meta com meta inexistente.");
    if (!["guardar", "retirar"].includes(movement.kind))
      errors.push("Movimento de meta com tipo inválido.");
    if (!isInt(movement.amountCents) || movement.amountCents <= 0)
      errors.push("Movimento de meta com valor inválido.");
    if (!isISODate(movement.date ?? ""))
      errors.push("Movimento de meta com data inválida.");
  }
  const settings = data.notificationSettings;
  if (!settings || !isInt(settings.dueSoonDays) || settings.dueSoonDays < 0 || settings.dueSoonDays > 30 || typeof settings.notifyDueSoon !== "boolean" || typeof settings.notifyOverdue !== "boolean" || typeof settings.notifyClosing !== "boolean" || typeof settings.notifyInvoiceDue !== "boolean") {
    errors.push("Configurações de notificação inválidas.");
  }
  if (data.learnedDescriptions !== undefined && (!Array.isArray(data.learnedDescriptions) || data.learnedDescriptions.some((entry) => !entry.id || !entry.label?.trim() || !entry.normalized?.trim()))) {
    errors.push("Descrições reconhecidas do importador inválidas.");
  }
  if (!Array.isArray(data.dismissedNotices) || data.dismissedNotices.some((key) => typeof key !== "string" || key.length > 300)) {
    errors.push("Avisos dispensados inválidos.");
  }
  for (const event of data.history) {
    if (!event.title?.trim())
      errors.push("Evento de histórico sem título.");
    if (!event.createdAt || Number.isNaN(Date.parse(event.createdAt))) {
      errors.push(`Evento de histórico “${event.title}” com data inválida.`);
    }
  }
  return [...new Set(errors)].slice(0, 30);
}
var emptyData = () => ({
  accounts: [],
  people: [],
  categories: [],
  subcategories: [],
  cards: [],
  transactions: [],
  invoicePayments: [],
  budgets: [],
  history: [],
  attachments: [],
  recurrences: [],
  goals: [],
  goalMovements: [],
  notificationSettings: { ...DEFAULT_BACKUP_NOTIFICATION_SETTINGS },
  dismissedNotices: [],
  learnedDescriptions: [],
  seededExample: false
});
function normalizeCatalogName(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().replace(/\s+/g, " ").toLowerCase();
}
var CATALOG_ICONS = {
  "\uD83C\uDFE0": "home",
  "\uD83D\uDED2": "cart",
  "\uD83D\uDE97": "car",
  "❤️": "heart",
  "❤": "heart",
  "\uD83C\uDF93": "graduation",
  "\uD83D\uDC76": "baby",
  "\uD83D\uDC3E": "paw",
  "\uD83D\uDECD️": "bag",
  "\uD83D\uDECD": "bag",
  "\uD83D\uDC88": "scissors",
  "\uD83C\uDFAE": "clapperboard",
  "✈️": "plane",
  "✈": "plane",
  "\uD83E\uDDFE": "taxes",
  "\uD83D\uDCBC": "briefcase",
  "\uD83C\uDFDB️": "taxes",
  "\uD83C\uDFDB": "taxes",
  "\uD83D\uDCB3": "wallet",
  "\uD83D\uDEE1️": "heart",
  "\uD83D\uDEE1": "heart",
  "\uD83D\uDC68‍\uD83D\uDC69‍\uD83D\uDC67": "heart",
  "\uD83C\uDF89": "gift",
  "\uD83C\uDFCB️": "dumbbell",
  "\uD83C\uDFCB": "dumbbell",
  "\uD83D\uDCBB": "smartphone",
  "\uD83D\uDD27": "wrench",
  "\uD83D\uDEA8": "zap",
  "\uD83D\uDCE6": "tag",
  restaurant: "utensils",
  shopping_cart: "cart",
  checkroom: "bag",
  directions_car: "car",
  motorcycle: "car",
  home: "home",
  account_balance_wallet: "wallet",
  favorite: "heart",
  work: "briefcase",
  school: "graduation"
};
function catalogSlug(value) {
  return normalizeCatalogName(value).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 72) || "sem-nome";
}
function isCategoryCatalog(raw) {
  const categories = raw.categorias ?? raw.categories;
  if (!Array.isArray(categories) || categories.length === 0)
    return false;
  const otherEntityKeys = [
    "contas",
    "accounts",
    "pessoas",
    "people",
    "cartoes",
    "cards",
    "cartões",
    "receitas",
    "despesas",
    "transacoes",
    "transações",
    "lancamentos",
    "lançamentos",
    "transactions",
    "pagamentosFatura",
    "orcamentos",
    "orçamentos",
    "budgets",
    "comprovantes",
    "attachments",
    "historico",
    "histórico",
    "history",
    "recorrencias",
    "recurrences",
    "metas",
    "goals"
  ];
  return !otherEntityKeys.some((key) => Array.isArray(raw[key]) && raw[key].length > 0);
}
function convertCategoryCatalog(raw) {
  const warnings = [
    "Catálogo de categorias reconhecido. A importação mescla por nome: cria só o que ainda não existe, não duplica e não apaga nenhum dado atual."
  ];
  const unmapped = new Set;
  const data = emptyData();
  const categoryRows = raw.categorias ?? raw.categories;
  const seenCategories = new Map;
  const seenSubcategories = new Set;
  let duplicateCategories = 0;
  let duplicateSubcategories = 0;
  let invalidRows = 0;
  const addSubcategory = (category, value) => {
    const row = isRecord(value) ? value : null;
    const rawName = typeof value === "string" ? value : row?.nome ?? row?.name;
    const name = typeof rawName === "string" ? rawName.trim() : "";
    if (!name) {
      invalidRows += 1;
      return;
    }
    const key = `${normalizeCatalogName(category.name)}|${normalizeCatalogName(name)}`;
    if (seenSubcategories.has(key)) {
      duplicateSubcategories += 1;
      return;
    }
    seenSubcategories.add(key);
    data.subcategories.push({
      id: `catalogo-sub-${catalogSlug(category.name)}-${catalogSlug(name)}`,
      categoryId: category.id,
      name,
      archived: row?.arquivada === true || row?.arquivado === true || row?.archived === true
    });
    if (row) {
      for (const field of Object.keys(row)) {
        if (!["id", "nome", "name", "categoriaId", "categoryId", "categoria", "category", "arquivada", "arquivado", "archived"].includes(field)) {
          unmapped.add(`subcategorias.${field}`);
        }
      }
    }
  };
  categoryRows.forEach((value, index) => {
    if (!isRecord(value)) {
      invalidRows += 1;
      return;
    }
    const rawName = value.nome ?? value.name;
    const name = typeof rawName === "string" ? rawName.trim() : "";
    if (!name) {
      invalidRows += 1;
      return;
    }
    for (const field of Object.keys(value)) {
      if (!["id", "nome", "name", "icone", "icon", "cor", "color", "arquivada", "arquivado", "archived", "subcategorias", "subcategories"].includes(field)) {
        unmapped.add(`categorias.${field}`);
      }
    }
    const normalized = normalizeCatalogName(name);
    let category = seenCategories.get(normalized);
    if (category) {
      duplicateCategories += 1;
    } else {
      const rawIcon = value.icone ?? value.icon;
      const icon = typeof rawIcon === "string" ? CATALOG_ICONS[rawIcon] ?? rawIcon : "tag";
      const color = value.cor ?? value.color;
      category = {
        id: `catalogo-cat-${catalogSlug(name)}`,
        name,
        icon,
        color: isColor(color) ? color : PALETTE[index % PALETTE.length] ?? "#8b5cf6",
        archived: value.arquivada === true || value.arquivado === true || value.archived === true
      };
      seenCategories.set(normalized, category);
      data.categories.push(category);
    }
    const nested = value.subcategorias ?? value.subcategories;
    if (Array.isArray(nested)) {
      nested.forEach((sub) => addSubcategory(category, sub));
    } else if (nested !== undefined) {
      invalidRows += 1;
    }
  });
  const topSubcategories = raw.subcategorias ?? raw.subcategories;
  if (Array.isArray(topSubcategories)) {
    for (const value of topSubcategories) {
      if (!isRecord(value)) {
        invalidRows += 1;
        continue;
      }
      const categoryName = value.categoria ?? value.category;
      const category = typeof categoryName === "string" ? seenCategories.get(normalizeCatalogName(categoryName)) : undefined;
      if (!category) {
        invalidRows += 1;
        continue;
      }
      addSubcategory(category, value);
    }
  }
  if (duplicateCategories > 0 || duplicateSubcategories > 0) {
    warnings.push(`Repetições dentro do arquivo foram ignoradas: ${duplicateCategories} categoria(s) e ${duplicateSubcategories} subcategoria(s) com o mesmo nome.`);
  }
  if (invalidRows > 0) {
    warnings.push(`${invalidRows} item(ns) sem nome ou sem categoria correspondente foram ignorados.`);
  }
  const errors = data.categories.length === 0 ? ["O catálogo não tem nenhuma categoria válida."] : validateBackupData(data);
  return {
    source: "catalogo",
    errors,
    warnings,
    unmappedFields: [...unmapped].sort(),
    counts: backupCounts(data),
    data: errors.length === 0 ? data : null
  };
}
function planCategoryCatalogMerge(existingCategories, existingSubcategories, incoming) {
  const categoryByName = new Map(existingCategories.map((category) => [normalizeCatalogName(category.name), category]));
  const usedCategoryIds = new Set(existingCategories.map((category) => category.id));
  const usedSubcategoryIds = new Set(existingSubcategories.map((sub) => sub.id));
  const resolvedCategoryId = new Map;
  const categoriesToInsert = [];
  let existingCategoryCount = 0;
  for (const category of incoming.categories) {
    const existing = categoryByName.get(normalizeCatalogName(category.name));
    if (existing) {
      resolvedCategoryId.set(category.id, existing.id);
      existingCategoryCount += 1;
      continue;
    }
    let id = category.id;
    let suffix = 2;
    while (usedCategoryIds.has(id)) {
      id = `${category.id}-${suffix}`;
      suffix += 1;
    }
    usedCategoryIds.add(id);
    const inserted = { ...category, id };
    categoriesToInsert.push(inserted);
    categoryByName.set(normalizeCatalogName(category.name), inserted);
    resolvedCategoryId.set(category.id, id);
  }
  const existingSubcategoryKeys = new Set(existingSubcategories.map((sub) => `${sub.categoryId}|${normalizeCatalogName(sub.name)}`));
  const subcategoriesToInsert = [];
  let existingSubcategoryCount = 0;
  for (const sub of incoming.subcategories) {
    const categoryId = resolvedCategoryId.get(sub.categoryId);
    if (!categoryId)
      continue;
    const key = `${categoryId}|${normalizeCatalogName(sub.name)}`;
    if (existingSubcategoryKeys.has(key)) {
      existingSubcategoryCount += 1;
      continue;
    }
    let id = sub.id;
    let suffix = 2;
    while (usedSubcategoryIds.has(id)) {
      id = `${sub.id}-${suffix}`;
      suffix += 1;
    }
    usedSubcategoryIds.add(id);
    existingSubcategoryKeys.add(key);
    subcategoriesToInsert.push({ ...sub, id, categoryId });
  }
  return {
    categoriesToInsert,
    subcategoriesToInsert,
    existingCategories: existingCategoryCount,
    existingSubcategories: existingSubcategoryCount
  };
}
function analyzeImport(raw) {
  if (!isRecord(raw)) {
    return {
      source: "desconhecido",
      errors: ["O arquivo não é um backup reconhecido (esperado um JSON de backup da v2 ou da v1)."],
      warnings: [],
      unmappedFields: [],
      counts: null,
      data: null
    };
  }
  if (raw.app === BACKUP_APP) {
    if (raw.formatVersion !== BACKUP_FORMAT_VERSION) {
      return {
        source: "v2",
        errors: [
          `Versão de formato não suportada: ${String(raw.formatVersion)} (esta versão lê a ${BACKUP_FORMAT_VERSION}).`
        ],
        warnings: [],
        unmappedFields: [],
        counts: null,
        data: null
      };
    }
    if (!isRecord(raw.data)) {
      return {
        source: "v2",
        errors: ["Backup da v2 sem a seção de dados."],
        warnings: [],
        unmappedFields: [],
        counts: null,
        data: null
      };
    }
    const data = normalizeV2Data(raw.data);
    const errors = validateBackupData(data);
    return {
      source: "v2",
      errors,
      warnings: errors.length === 0 ? ["Backup da v2 reconhecido. A importação substitui todos os dados atuais pelos do arquivo."] : [],
      unmappedFields: Object.keys(raw.data).filter((key) => !(key in emptyData())),
      counts: backupCounts(data),
      data: errors.length === 0 ? data : null
    };
  }
  if (isCategoryCatalog(raw))
    return convertCategoryCatalog(raw);
  return convertV1(raw);
}
function normalizeV2Data(raw) {
  const arr = (value) => Array.isArray(value) ? value : [];
  const rawSettings = isRecord(raw.notificationSettings) ? raw.notificationSettings : {};
  return {
    accounts: arr(raw.accounts),
    people: arr(raw.people),
    categories: arr(raw.categories),
    subcategories: arr(raw.subcategories),
    cards: arr(raw.cards),
    transactions: arr(raw.transactions).map((tx) => ({
      ...tx,
      purchaseDate: tx.purchaseDate ?? null,
      invoiceMonth: tx.invoiceMonth ?? null,
      recurrenceId: tx.recurrenceId ?? null,
      recurrenceMonth: tx.recurrenceMonth ?? null
    })),
    invoicePayments: arr(raw.invoicePayments),
    budgets: arr(raw.budgets),
    history: arr(raw.history),
    attachments: arr(raw.attachments),
    recurrences: arr(raw.recurrences).map((recurrence) => ({
      ...recurrence,
      endDate: recurrence.endDate ?? null,
      generationFromMonth: recurrence.generationFromMonth ?? null,
      excludedMonths: Array.isArray(recurrence.excludedMonths) ? recurrence.excludedMonths : []
    })),
    goals: arr(raw.goals),
    goalMovements: arr(raw.goalMovements),
    notificationSettings: {
      ...DEFAULT_BACKUP_NOTIFICATION_SETTINGS,
      ...rawSettings
    },
    dismissedNotices: arr(raw.dismissedNotices),
    learnedDescriptions: arr(raw.learnedDescriptions),
    seededExample: raw.seededExample === true
  };
}
var PALETTE = ["#8b5cf6", "#34d399", "#38bdf8", "#f59e0b", "#fb7185", "#f472b6", "#a3e635"];
function pick2(row, aliases) {
  for (const alias of aliases) {
    if (row[alias] !== undefined && row[alias] !== null && row[alias] !== "") {
      return row[alias];
    }
  }
  return;
}
function asArray(value) {
  return Array.isArray(value) ? value.filter(isRecord) : [];
}
function firstArray(raw, aliases) {
  for (const alias of aliases) {
    if (Array.isArray(raw[alias]))
      return { rows: asArray(raw[alias]), key: alias };
  }
  return { rows: [], key: null };
}
function moneyToCents(row, aliases) {
  const cents = pick2(row, ["valorCentavos", "amountCents", "centavos"]);
  if (typeof cents === "number" && Number.isFinite(cents))
    return Math.round(cents);
  const value = pick2(row, aliases);
  if (typeof value === "number" && Number.isFinite(value))
    return Math.round(value * 100);
  if (typeof value === "string") {
    const normalized = value.replace(/[R$\s]/g, "").replace(/\.(?=\d{3})/g, "").replace(",", ".");
    const parsed = Number(normalized);
    if (Number.isFinite(parsed))
      return Math.round(parsed * 100);
  }
  return null;
}
function dateToISO(value) {
  if (typeof value !== "string" || !value.trim())
    return null;
  const text = value.trim();
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(text);
  if (iso) {
    const candidate = `${iso[1]}-${iso[2]}-${iso[3]}`;
    return isISODate(candidate) ? candidate : null;
  }
  const br = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
  if (br) {
    const candidate = `${br[3]}-${br[2]}-${br[1]}`;
    return isISODate(candidate) ? candidate : null;
  }
  return null;
}
function monthToKey(row) {
  const direct = pick2(row, ["mes", "month", "competencia", "mesAno", "referencia"]);
  if (typeof direct === "string") {
    if (/^\d{4}-\d{2}$/.test(direct))
      return direct;
    const br = /^(\d{2})\/(\d{4})$/.exec(direct);
    if (br)
      return `${br[2]}-${br[1]}`;
    const iso = dateToISO(direct);
    if (iso)
      return iso.slice(0, 7);
  }
  const month = pick2(row, ["mesNumero", "monthNumber"]);
  const year = pick2(row, ["ano", "year"]);
  if (typeof month === "number" && typeof year === "number" && month >= 1 && month <= 12) {
    return `${year}-${month.toString().padStart(2, "0")}`;
  }
  return null;
}
var KNOWN_V1_FIELDS = {
  pessoas: ["id", "nome", "name", "arquivada", "arquivado", "archived", "ativa", "ativo"],
  categorias: ["id", "nome", "name", "icone", "icon", "cor", "color", "arquivada", "arquivado", "archived", "subcategorias", "subcategories"],
  subcategorias: ["id", "nome", "name", "categoriaId", "categoryId", "arquivada", "arquivado", "archived"],
  cartoes: ["id", "nome", "name", "limite", "limiteTotal", "limit", "limiteAtual", "diaFechamento", "fechamento", "closingDay", "diaVencimento", "vencimento", "dueDay", "cor", "color", "arquivado", "archived"],
  receitas: ["id", "valor", "data", "pessoaId", "descricao", "timestamp", "createdAt"],
  despesas: ["id", "data", "valor", "descricao", "categoriaId", "subcategoriaId", "pessoaId", "formaPagamento", "pago", "cartaoId", "parcelas", "parcelaAtual", "grupoParcelas"],
  pagamentosFatura: ["id", "cartaoId", "ano", "mes", "valor", "dataPagamento"],
  transacoes: ["id", "descricao", "description", "titulo", "title", "valor", "amount", "value", "valorCentavos", "amountCents", "centavos", "tipo", "type", "data", "date", "dataCompetencia", "competencia", "dataVencimento", "vencimento", "dueDate", "dataPagamento", "pagamento", "paymentDate", "pago", "liquidado", "status", "situacao", "pessoaId", "personId", "categoriaId", "categoryId", "subcategoriaId", "subcategoryId", "cartaoId", "cardId", "grupoId", "groupId", "parcelamentoId", "grupo", "grupoParcelas", "formaPagamento", "parcelaAtual", "numeroParcela", "installmentNumber", "totalParcelas", "parcelas", "installmentTotal", "faturaMes", "mesFatura", "competenciaFatura", "contaId", "accountId", "createdAt"],
  orcamentos: ["id", "categoriaId", "categoryId", "mes", "month", "competencia", "mesAno", "referencia", "mesNumero", "monthNumber", "ano", "year", "valor", "limite", "meta", "amount", "valorLimite", "valorCentavos", "amountCents", "centavos"],
  comprovantes: ["id", "transacaoId", "lancamentoId", "transactionId", "faturaId", "pagamentoId", "pagamentoFaturaId", "invoicePaymentId", "referenciaId", "nomeArquivo", "fileName", "nome", "name", "tipo", "mimeType", "mime", "dados", "base64", "dataUrl", "conteudo", "dataBase64", "arquivo", "dataUpload", "tamanho", "size", "sizeBytes"],
  historico: ["id", "descricao", "description", "titulo", "title", "acao", "action", "data", "dataHora", "createdAt", "valor", "amount", "valorCentavos", "amountCents", "centavos"]
};
function convertV1(raw) {
  const warnings = [];
  const unmapped = new Set;
  let root = raw;
  for (const wrapper of ["dados", "data", "backup"]) {
    if (isRecord(raw[wrapper]) && !Array.isArray(raw[wrapper])) {
      const inner = raw[wrapper];
      const looksLikeV1 = [
        "receitas",
        "despesas",
        "pessoas",
        "categorias",
        "cartoes",
        "transacoes",
        "lancamentos"
      ].some((key) => Array.isArray(inner[key]));
      if (looksLikeV1) {
        root = inner;
        warnings.push(`Backup da v1 reconhecido dentro da seção “${wrapper}”.`);
      }
      break;
    }
  }
  const peopleSrc = firstArray(root, ["pessoas", "people"]);
  const categoriesSrc = firstArray(root, ["categorias", "categories"]);
  const subcategoriesSrc = firstArray(root, ["subcategorias", "subcategories"]);
  const cardsSrc = firstArray(root, ["cartoes", "cards", "cartões"]);
  const receitasSrc = firstArray(root, ["receitas"]);
  const despesasSrc = firstArray(root, ["despesas"]);
  const transactionsSrc = firstArray(root, ["transacoes", "lancamentos", "transactions", "transações", "lançamentos"]);
  const pagamentosSrc = firstArray(root, ["pagamentosFatura", "pagamentos_fatura"]);
  const budgetsSrc = firstArray(root, ["orcamentos", "budgets", "metas", "orçamentos"]);
  const attachmentsSrc = firstArray(root, ["comprovantes", "anexos", "attachments"]);
  const historySrc = firstArray(root, ["historico", "history", "historicoGeral", "histórico"]);
  const recognizedTop = new Set([peopleSrc, categoriesSrc, subcategoriesSrc, cardsSrc, receitasSrc, despesasSrc, transactionsSrc, pagamentosSrc, budgetsSrc, attachmentsSrc, historySrc].map((src) => src.key).filter(Boolean));
  for (const key of Object.keys(root)) {
    if (!recognizedTop.has(key) && !["versao", "versaoApp", "versaoDB", "version", "exportadoEm", "exportedAt", "dataExportacao"].includes(key)) {
      unmapped.add(`seção “${key}”`);
    }
  }
  const collectUnmapped = (label, rows) => {
    const known = new Set(KNOWN_V1_FIELDS[label] ?? []);
    for (const row of rows) {
      for (const key of Object.keys(row)) {
        if (!known.has(key))
          unmapped.add(`${label}.${key}`);
      }
    }
  };
  collectUnmapped("pessoas", peopleSrc.rows);
  collectUnmapped("categorias", categoriesSrc.rows);
  collectUnmapped("subcategorias", subcategoriesSrc.rows);
  collectUnmapped("cartoes", cardsSrc.rows);
  collectUnmapped("receitas", receitasSrc.rows);
  collectUnmapped("despesas", despesasSrc.rows);
  collectUnmapped("transacoes", transactionsSrc.rows);
  collectUnmapped("pagamentosFatura", pagamentosSrc.rows);
  collectUnmapped("orcamentos", budgetsSrc.rows);
  collectUnmapped("comprovantes", attachmentsSrc.rows);
  collectUnmapped("historico", historySrc.rows);
  if (peopleSrc.rows.length === 0 && categoriesSrc.rows.length === 0 && cardsSrc.rows.length === 0 && receitasSrc.rows.length === 0 && despesasSrc.rows.length === 0 && transactionsSrc.rows.length === 0) {
    return {
      source: "desconhecido",
      errors: [
        "O arquivo não é um backup reconhecido: não achei pessoas, categorias, cartões nem transações no formato da v1, nem o cabeçalho da v2."
      ],
      warnings,
      unmappedFields: [...unmapped],
      counts: null,
      data: null
    };
  }
  const idMap = new Map;
  const mapId = (collection, rawId) => {
    const key = `${collection}:${String(rawId)}`;
    let mapped = idMap.get(key);
    if (!mapped) {
      mapped = `v1-${collection}-${String(rawId)}`;
      idMap.set(key, mapped);
    }
    return mapped;
  };
  const refId = (collection, rawId) => {
    if (rawId === undefined || rawId === null || rawId === "")
      return null;
    return idMap.get(`${collection}:${String(rawId)}`) ?? null;
  };
  const isArchived = (row) => row.arquivado === true || row.arquivada === true || row.archived === true || row.ativo === false || row.ativa === false;
  const data = emptyData();
  peopleSrc.rows.forEach((row, index) => {
    const name = String(pick2(row, ["nome", "name"]) ?? `Pessoa ${index + 1}`);
    data.people.push({
      id: mapId("pessoa", row.id ?? index + 1),
      name,
      archived: isArchived(row)
    });
  });
  categoriesSrc.rows.forEach((row, index) => {
    const categoryId = mapId("categoria", row.id ?? index + 1);
    const color = pick2(row, ["cor", "color"]);
    const V1_ICONS = {
      restaurant: "cart",
      shopping_cart: "cart",
      checkroom: "bag",
      directions_car: "car",
      motorcycle: "car",
      home: "home",
      account_balance_wallet: "wallet",
      favorite: "heart",
      work: "briefcase",
      school: "graduation"
    };
    const rawIcon = typeof row.icone === "string" ? row.icone : typeof row.icon === "string" ? row.icon : "tag";
    data.categories.push({
      id: categoryId,
      name: String(pick2(row, ["nome", "name"]) ?? `Categoria ${index + 1}`),
      icon: V1_ICONS[rawIcon] ?? rawIcon,
      color: isColor(color) ? color : PALETTE[index % PALETTE.length] ?? "#8b5cf6",
      archived: isArchived(row)
    });
    const nestedRaw = row.subcategorias ?? row.subcategories;
    const nested = Array.isArray(nestedRaw) ? nestedRaw : [];
    nested.forEach((sub, subIndex) => {
      const subRow = isRecord(sub) ? sub : null;
      const rawName = typeof sub === "string" ? sub : subRow ? pick2(subRow, ["nome", "name"]) : undefined;
      const name = typeof rawName === "string" && rawName.trim() ? rawName.trim() : `Subcategoria ${subIndex + 1}`;
      data.subcategories.push({
        id: mapId("subcategoria", subRow?.id ?? `${row.id ?? index + 1}-${subIndex + 1}`),
        categoryId,
        name,
        archived: subRow ? isArchived(subRow) : false
      });
    });
  });
  subcategoriesSrc.rows.forEach((row, index) => {
    const categoryId = refId("categoria", pick2(row, ["categoriaId", "categoryId"]));
    if (!categoryId) {
      warnings.push(`Subcategoria “${String(pick2(row, ["nome", "name"]) ?? index + 1)}” sem categoria correspondente foi ignorada.`);
      return;
    }
    const id = mapId("subcategoria", row.id ?? `s${index + 1}`);
    if (data.subcategories.some((s) => s.id === id))
      return;
    data.subcategories.push({
      id,
      categoryId,
      name: String(pick2(row, ["nome", "name"]) ?? `Subcategoria ${index + 1}`),
      archived: isArchived(row)
    });
  });
  let ignoredLimiteAtual = 0;
  cardsSrc.rows.forEach((row, index) => {
    if (row.limiteAtual !== undefined)
      ignoredLimiteAtual += 1;
    const limitCents = moneyToCents(row, ["limiteTotal", "limite", "limit"]);
    const closingDay = pick2(row, ["diaFechamento", "fechamento", "closingDay"]);
    const dueDay = pick2(row, ["diaVencimento", "vencimento", "dueDay"]);
    const name = String(pick2(row, ["nome", "name"]) ?? `Cartão ${index + 1}`);
    if (limitCents === null || limitCents <= 0) {
      warnings.push(`Cartão “${name}” sem limite válido: entrou com limite de R$ 1,00 para você ajustar depois.`);
    }
    if (typeof closingDay !== "number" || typeof dueDay !== "number") {
      warnings.push(`Cartão “${name}” sem dia de fechamento/vencimento claros: assumi fecha dia 25 e vence dia 5 — confira em Cartões.`);
    }
    const color = pick2(row, ["cor", "color"]);
    data.cards.push({
      id: mapId("cartao", row.id ?? index + 1),
      name,
      limitCents: limitCents !== null && limitCents > 0 ? limitCents : 100,
      closingDay: typeof closingDay === "number" ? Math.min(31, Math.max(1, Math.round(closingDay))) : 25,
      dueDay: typeof dueDay === "number" ? Math.min(31, Math.max(1, Math.round(dueDay))) : 5,
      color: isColor(color) ? color : PALETTE[index % PALETTE.length] ?? "#8b5cf6",
      defaultAccountId: null,
      archived: isArchived(row)
    });
  });
  if (ignoredLimiteAtual > 0) {
    warnings.push(`O campo limiteAtual da v1 foi ignorado em ${ignoredLimiteAtual} cartão(ões): na v2 o limite disponível é derivado das faturas, sem campo manual.`);
  }
  const importedAccountId = "v1-conta-importada";
  let skippedTransactions = 0;
  let skippedTransfers = 0;
  let datetimeDates = 0;
  let debitCount = 0;
  let receitasSemDescricao = 0;
  const paidCardItems = [];
  const txRows = [
    ...receitasSrc.rows.map((row) => ({ row, kind: "receita" })),
    ...despesasSrc.rows.map((row) => ({ row, kind: "despesa" })),
    ...transactionsSrc.rows.map((row) => ({ row, kind: "transacao" }))
  ];
  if (receitasSrc.rows.length > 0 || despesasSrc.rows.length > 0) {
    warnings.push(`Na v1, receita e despesa são tabelas separadas: juntei ${receitasSrc.rows.length} receita(s) e ${despesasSrc.rows.length} despesa(s) como lançamentos.`);
  }
  txRows.forEach(({ row, kind }, index) => {
    const rawDescription = pick2(row, ["descricao", "description", "titulo", "title"]);
    if (kind === "receita" && rawDescription === undefined)
      receitasSemDescricao += 1;
    const description = String(rawDescription ?? (kind === "receita" ? "Receita (importada da v1)" : "Lançamento importado da v1"));
    const amountCents = moneyToCents(row, ["valor", "amount", "value"]);
    const rawDate = pick2(row, ["dataCompetencia", "competencia", "data", "date"]);
    if (typeof rawDate === "string" && rawDate.includes("T"))
      datetimeDates += 1;
    const competenceDate = dateToISO(rawDate);
    if (amountCents === null || amountCents === 0 || !competenceDate) {
      skippedTransactions += 1;
      return;
    }
    const rawType = String(pick2(row, ["tipo", "type"]) ?? "despesa").toLowerCase();
    const type = kind === "receita" ? "receita" : kind === "despesa" ? "despesa" : rawType.startsWith("receita") || rawType === "income" || rawType === "entrada" ? "receita" : rawType.startsWith("transfer") ? "transferencia" : "despesa";
    if (type === "transferencia") {
      skippedTransfers += 1;
      return;
    }
    const formaPagamento = String(row.formaPagamento ?? "").toLowerCase();
    if (kind === "despesa" && formaPagamento === "debito")
      debitCount += 1;
    const cardId = type === "despesa" && (kind !== "despesa" || formaPagamento === "cartao") ? refId("cartao", pick2(row, ["cartaoId", "cardId"])) : null;
    const rawStatus = String(pick2(row, ["status", "situacao"]) ?? "").toLowerCase();
    const paid = kind === "receita" || row.pago === true || row.pago === 1 || row.liquidado === true || ["pago", "liquidado", "recebido", "quitado"].includes(rawStatus);
    const cancelled = ["cancelado", "cancelada"].includes(rawStatus);
    const paymentDate = dateToISO(pick2(row, ["dataPagamento", "pagamento", "paymentDate"]));
    const dueDate = dateToISO(pick2(row, ["dataVencimento", "vencimento", "dueDate"]));
    const groupRaw = pick2(row, ["grupoId", "groupId", "parcelamentoId", "grupo", "grupoParcelas"]);
    const installmentNumber = pick2(row, ["parcelaAtual", "numeroParcela", "installmentNumber"]);
    const installmentTotal = pick2(row, ["totalParcelas", "parcelas", "installmentTotal"]);
    const categoryId = refId("categoria", pick2(row, ["categoriaId", "categoryId"]));
    let subcategoryId = refId("subcategoria", pick2(row, ["subcategoriaId", "subcategoryId"]));
    if (subcategoryId) {
      const sub = data.subcategories.find((s) => s.id === subcategoryId);
      if (!sub || sub.categoryId !== categoryId)
        subcategoryId = null;
    }
    const cardForTx = cardId ? data.cards.find((c) => c.id === cardId) : undefined;
    const faturaMesRaw = pick2(row, ["faturaMes", "mesFatura", "competenciaFatura"]);
    const invoiceMonth = cardId && cardForTx ? typeof faturaMesRaw === "string" && /^\d{4}-\d{2}$/.test(faturaMesRaw) ? faturaMesRaw : invoiceCycleFor(competenceDate, cardForTx.closingDay, cardForTx.dueDay).competenceMonth : null;
    const cardDueDate = cardForTx && invoiceMonth ? invoiceCycleForMonth(invoiceMonth, cardForTx.closingDay, cardForTx.dueDay).dueDate : null;
    const createdAtRaw = pick2(row, ["createdAt"]);
    const tx = {
      id: mapId(kind, row.id ?? `${kind}-${index + 1}`),
      type,
      description,
      amountCents: Math.abs(amountCents),
      competenceDate,
      purchaseDate: cardId ? competenceDate : null,
      invoiceMonth,
      dueDate: cardDueDate ?? dueDate ?? (paid || cancelled ? null : competenceDate),
      paymentDate: paid && !cardId ? paymentDate ?? competenceDate : null,
      status: cancelled ? "cancelado" : paid && !cardId ? "liquidado" : "pendente",
      personId: refId("pessoa", pick2(row, ["pessoaId", "personId"])),
      categoryId: type === "receita" ? categoryId : categoryId,
      subcategoryId,
      accountId: cardId ? null : importedAccountId,
      destinationAccountId: null,
      cardId,
      groupId: groupRaw !== undefined ? mapId("grupo", groupRaw) : null,
      groupLabel: groupRaw !== undefined ? description : null,
      installmentNumber: typeof installmentNumber === "number" ? installmentNumber : null,
      installmentTotal: typeof installmentTotal === "number" ? installmentTotal : null,
      ...typeof createdAtRaw === "string" && !Number.isNaN(Date.parse(createdAtRaw)) ? { createdAt: new Date(createdAtRaw).toISOString() } : {}
    };
    data.transactions.push(tx);
    if (cardId && paid && !cancelled) {
      const month = invoiceMonth ?? competenceDate.slice(0, 7);
      paidCardItems.push({
        cardId,
        month,
        amountCents: tx.amountCents,
        paymentDate: paymentDate ?? dueDate ?? competenceDate
      });
    }
  });
  if (receitasSemDescricao > 0) {
    warnings.push(`${receitasSemDescricao} receita(s) da v1 não tinham descrição (a v1 não guardava): entraram como “Receita (importada da v1)”, já liquidadas na data informada.`);
  }
  if (debitCount > 0) {
    warnings.push(`${debitCount} despesa(s) no débito viraram despesa na conta importada (o débito já saiu da conta; não entra na fatura do cartão).`);
  }
  if (skippedTransactions > 0) {
    warnings.push(`${skippedTransactions} lançamento(s) sem valor ou data válidos foram ignorados.`);
  }
  if (skippedTransfers > 0) {
    warnings.push(`${skippedTransfers} transferência(s) da v1 foram ignoradas: como a v1 não tinha contas, não há origem/destino para mapear.`);
  }
  if (datetimeDates > 0) {
    warnings.push(`${datetimeDates} data(s) vieram com hora (formato UTC da v1); usei só o dia informado, sem converter fuso. Confira lançamentos perto da virada do mês.`);
  }
  const realPayments = [];
  const realPaymentKeys = new Set;
  let skippedPayments = 0;
  pagamentosSrc.rows.forEach((row, index) => {
    const cardId = refId("cartao", pick2(row, ["cartaoId", "cardId"]));
    const ano = pick2(row, ["ano", "year"]);
    const mes = pick2(row, ["mes", "month"]);
    const amountCents = moneyToCents(row, ["valor", "amount"]);
    const paymentDate = dateToISO(pick2(row, ["dataPagamento", "pagamento", "paymentDate"]));
    const month = typeof ano === "number" && typeof mes === "number" && mes >= 1 && mes <= 12 ? `${ano}-${mes.toString().padStart(2, "0")}` : monthToKey(row);
    if (!cardId || !month || amountCents === null || amountCents <= 0 || !paymentDate) {
      skippedPayments += 1;
      return;
    }
    realPayments.push({
      id: mapId("pagamento", row.id ?? index + 1),
      cardId,
      competenceMonth: month,
      amountCents,
      paymentDate,
      accountId: importedAccountId
    });
    realPaymentKeys.add(`${cardId}|${month}`);
  });
  if (realPayments.length > 0) {
    warnings.push(`${realPayments.length} pagamento(s) de fatura da v1 foram importados como pagamento de fatura na conta importada.`);
  }
  if (skippedPayments > 0) {
    warnings.push(`${skippedPayments} pagamento(s) de fatura sem cartão, mês, valor ou data válidos foram ignorados.`);
  }
  const paymentGroups = new Map;
  for (const item of paidCardItems) {
    if (realPaymentKeys.has(`${item.cardId}|${item.month}`))
      continue;
    const key = `${item.cardId}|${item.month}`;
    const group = paymentGroups.get(key) ?? {
      cardId: item.cardId,
      month: item.month,
      total: 0,
      lastDate: item.paymentDate
    };
    group.total += item.amountCents;
    if (item.paymentDate > group.lastDate)
      group.lastDate = item.paymentDate;
    paymentGroups.set(key, group);
  }
  let paymentIndex = 0;
  for (const group of paymentGroups.values()) {
    paymentIndex += 1;
    data.invoicePayments.push({
      id: `v1-pagamento-fatura-${paymentIndex}`,
      cardId: group.cardId,
      competenceMonth: group.month,
      amountCents: group.total,
      paymentDate: group.lastDate,
      accountId: importedAccountId
    });
  }
  if (paymentGroups.size > 0) {
    warnings.push(`Compras no cartão marcadas como pagas na v1 viraram ${paymentGroups.size} pagamento(s) de fatura na conta importada, para o limite e o saldo baterem sem duplicar despesa.`);
  }
  data.invoicePayments.push(...realPayments);
  const oldestDate = data.transactions.map((tx) => tx.competenceDate).sort()[0] ?? new Date().toISOString().slice(0, 10);
  data.accounts.push({
    id: importedAccountId,
    name: "Importada da v1",
    type: "outro",
    initialBalanceCents: 0,
    initialDate: oldestDate,
    color: "#8b5cf6",
    archived: false
  });
  for (const card of data.cards)
    card.defaultAccountId = importedAccountId;
  warnings.push(`A v1 não tinha contas: criei a conta “Importada da v1” com saldo inicial zero em ${oldestDate.split("-").reverse().join("/")}. O saldo dela será o fluxo acumulado dos lançamentos importados — ajuste o saldo inicial depois, se precisar.`);
  let skippedBudgets = 0;
  const budgetKeys = new Set;
  budgetsSrc.rows.forEach((row, index) => {
    const categoryId = refId("categoria", pick2(row, ["categoriaId", "categoryId"]));
    const month = monthToKey(row);
    const limitCents = moneyToCents(row, ["valorLimite", "valor", "limite", "meta", "amount"]);
    if (!categoryId || !month || limitCents === null || limitCents < 0) {
      skippedBudgets += 1;
      return;
    }
    const key = `${categoryId}|${month}`;
    if (budgetKeys.has(key)) {
      skippedBudgets += 1;
      return;
    }
    budgetKeys.add(key);
    data.budgets.push({
      id: mapId("orcamento", row.id ?? index + 1),
      categoryId,
      month,
      limitCents
    });
  });
  if (skippedBudgets > 0) {
    warnings.push(`${skippedBudgets} orçamento(s) sem categoria, mês ou valor válidos (ou duplicados) foram ignorados.`);
  }
  let skippedAttachments = 0;
  attachmentsSrc.rows.forEach((row, index) => {
    const rawContent = pick2(row, ["arquivo", "dados", "base64", "dataUrl", "conteudo", "dataBase64"]);
    const fileName = String(pick2(row, ["nomeArquivo", "fileName", "nome", "name"]) ?? `comprovante-${index + 1}`);
    if (typeof rawContent !== "string" || !rawContent) {
      skippedAttachments += 1;
      return;
    }
    let mimeType = String(pick2(row, ["mimeType", "mime", "tipo"]) ?? "");
    let dataBase64 = rawContent;
    const dataUrl = /^data:([^;]+);base64,(.*)$/s.exec(rawContent);
    if (dataUrl) {
      mimeType = dataUrl[1] ?? mimeType;
      dataBase64 = dataUrl[2] ?? "";
    }
    if (!ATTACHMENT_MIME_TYPES.includes(mimeType)) {
      skippedAttachments += 1;
      warnings.push(`Comprovante “${fileName}” com tipo não aceito (${mimeType || "desconhecido"}) foi ignorado.`);
      return;
    }
    const tipoComp = String(row.tipo ?? "").toLowerCase();
    const txRef = pick2(row, ["transacaoId", "lancamentoId", "transactionId"]);
    const paymentRef = pick2(row, ["pagamentoId", "pagamentoFaturaId", "invoicePaymentId", "faturaId"]);
    const referenciaId = pick2(row, ["referenciaId"]);
    const linkType = txRef !== undefined || referenciaId !== undefined && tipoComp !== "fatura" ? "transaction" : "invoice_payment";
    const linkId = txRef !== undefined ? refId("transacao", txRef) : referenciaId !== undefined && tipoComp !== "fatura" ? refId("despesa", referenciaId) ?? refId("transacao", referenciaId) : paymentRef !== undefined ? refId("pagamento", paymentRef) : referenciaId !== undefined ? refId("pagamento", referenciaId) : null;
    if (!linkId) {
      skippedAttachments += 1;
      warnings.push(`Comprovante “${fileName}” sem lançamento/pagamento correspondente foi ignorado.`);
      return;
    }
    if (data.attachments.some((a) => a.linkType === linkType && a.linkId === linkId)) {
      skippedAttachments += 1;
      warnings.push(`Comprovante “${fileName}” ignorado: o item já tem um comprovante (vale um por item).`);
      return;
    }
    const sizeBytes = base64ByteLength(dataBase64);
    if (sizeBytes > MAX_ATTACHMENT_BYTES) {
      skippedAttachments += 1;
      warnings.push(`Comprovante “${fileName}” acima de 5 MB foi ignorado.`);
      return;
    }
    data.attachments.push({
      id: mapId("comprovante", row.id ?? index + 1),
      linkType,
      linkId,
      fileName,
      mimeType,
      sizeBytes,
      dataBase64: dataBase64.replace(/\s/g, "")
    });
  });
  if (skippedAttachments > 0 && attachmentsSrc.rows.length > 0) {
    warnings.push(`${skippedAttachments} comprovante(s) da v1 não foram importados (detalhes acima).`);
  }
  let skippedHistory = 0;
  historySrc.rows.forEach((row, index) => {
    const title = pick2(row, ["descricao", "description", "titulo", "title", "acao", "action"]);
    const rawWhen = pick2(row, ["dataHora", "createdAt", "data"]);
    const when = typeof rawWhen === "string" && !Number.isNaN(Date.parse(rawWhen)) ? new Date(rawWhen).toISOString() : null;
    if (typeof title !== "string" || !title.trim() || !when) {
      skippedHistory += 1;
      return;
    }
    data.history.push({
      id: mapId("historico", row.id ?? index + 1),
      kind: "importado_v1",
      title: title.trim(),
      detail: "Evento vindo do histórico da v1.",
      amountCents: moneyToCents(row, ["valor", "amount"]),
      linkType: null,
      linkId: null,
      cardId: null,
      competenceMonth: null,
      createdAt: when
    });
  });
  if (historySrc.rows.length > 0) {
    warnings.push(data.history.length > 0 ? `${data.history.length} evento(s) do histórico da v1 foram trazidos como “importado da v1”.` : "O histórico da v1 não tinha formato reconhecível e não foi importado.");
    if (skippedHistory > 0 && data.history.length > 0) {
      warnings.push(`${skippedHistory} evento(s) do histórico da v1 sem título/data válidos foram ignorados.`);
    }
  }
  const errors = validateBackupData(data);
  return {
    source: "v1",
    errors,
    warnings,
    unmappedFields: [...unmapped].sort(),
    counts: backupCounts(data),
    data: errors.length === 0 ? data : null
  };
}

// src/local/actions.ts
var SCHEMA_VERSION = "1";
var isoDate = string2().regex(/^\d{4}-\d{2}-\d{2}$/, "Use uma data válida.").refine((value) => {
  const [y = 0, m = 0, d = 0] = value.split("-").map(Number);
  return m >= 1 && m <= 12 && d >= 1 && d <= new Date(y, m, 0).getDate();
}, "Use uma data válida.");
var nameField = string2().trim().min(1, "Informe um nome.").max(80);
var colorField = string2().regex(/^#[0-9a-fA-F]{6}$/).default("#8b5cf6");
var accountSchema = object({
  id: string2(),
  name: string2(),
  type: _enum(["banco", "carteira", "outro"]),
  initialBalanceCents: number2(),
  initialDate: string2(),
  color: string2(),
  archived: boolean2(),
  createdAt: string2()
});
var personSchema = object({
  id: string2(),
  name: string2(),
  archived: boolean2(),
  createdAt: string2()
});
var categorySchema = object({
  id: string2(),
  name: string2(),
  icon: string2(),
  color: string2(),
  archived: boolean2(),
  createdAt: string2()
});
var subcategorySchema = object({
  id: string2(),
  categoryId: string2(),
  name: string2(),
  archived: boolean2(),
  createdAt: string2()
});
var cardSchema = object({
  id: string2(),
  name: string2(),
  limitCents: number2(),
  closingDay: number2(),
  dueDay: number2(),
  color: string2(),
  defaultAccountId: string2().nullable(),
  archived: boolean2(),
  createdAt: string2()
});
var transactionSchema = object({
  id: string2(),
  type: _enum(["receita", "despesa", "transferencia"]),
  description: string2(),
  amountCents: number2(),
  competenceDate: string2(),
  purchaseDate: string2().nullable(),
  invoiceMonth: string2().nullable(),
  dueDate: string2().nullable(),
  paymentDate: string2().nullable(),
  status: _enum(["pendente", "liquidado", "cancelado"]),
  personId: string2().nullable(),
  categoryId: string2().nullable(),
  subcategoryId: string2().nullable(),
  accountId: string2().nullable(),
  destinationAccountId: string2().nullable(),
  cardId: string2().nullable(),
  groupId: string2().nullable(),
  groupLabel: string2().nullable(),
  installmentNumber: number2().nullable(),
  installmentTotal: number2().nullable(),
  recurrenceId: string2().nullable(),
  recurrenceMonth: string2().nullable(),
  importBatchId: string2().nullable(),
  anticipationId: string2().nullable(),
  anticipatedFromMonth: string2().nullable(),
  anticipatedFromDate: string2().nullable(),
  anticipatedOriginalAmountCents: number2().nullable(),
  createdAt: string2()
});
var recurrenceSchema = object({
  id: string2(),
  type: _enum(["receita", "despesa"]),
  description: string2(),
  amountCents: number2(),
  personId: string2().nullable(),
  categoryId: string2().nullable(),
  subcategoryId: string2().nullable(),
  accountId: string2().nullable(),
  cardId: string2().nullable(),
  dueDay: number2(),
  startDate: string2(),
  endDate: string2().nullable(),
  status: _enum(["ativa", "pausada", "encerrada"]),
  generationFromMonth: string2().nullable(),
  excludedMonths: array(string2()),
  createdAt: string2()
});
var goalSchema = object({
  id: string2(),
  name: string2(),
  targetCents: number2(),
  deadline: string2().nullable(),
  accountId: string2().nullable(),
  color: string2(),
  archived: boolean2(),
  createdAt: string2()
});
var goalMovementSchema = object({
  id: string2(),
  goalId: string2(),
  kind: _enum(["guardar", "retirar"]),
  amountCents: number2(),
  date: string2(),
  note: string2().nullable(),
  createdAt: string2()
});
var learnedDescriptionSchema = object({
  id: string2(),
  label: string2(),
  normalized: string2(),
  createdAt: string2()
});
var notificationSettingsSchema = object({
  dueSoonDays: number2(),
  notifyDueSoon: boolean2(),
  notifyOverdue: boolean2(),
  notifyClosing: boolean2(),
  notifyInvoiceDue: boolean2()
});
var invoicePaymentSchema = object({
  id: string2(),
  cardId: string2(),
  competenceMonth: string2(),
  amountCents: number2(),
  paymentDate: string2(),
  accountId: string2(),
  createdAt: string2()
});
var budgetSchema = object({
  id: string2(),
  categoryId: string2(),
  month: string2(),
  limitCents: number2(),
  createdAt: string2()
});
var attachmentSchema = object({
  id: string2(),
  linkType: _enum(["transaction", "invoice_payment"]),
  linkId: string2(),
  fileName: string2(),
  mimeType: string2(),
  sizeBytes: number2(),
  url: string2(),
  createdAt: string2()
});
var historyEventSchema = object({
  id: string2(),
  kind: string2(),
  title: string2(),
  detail: string2().nullable(),
  amountCents: number2().nullable(),
  linkType: string2().nullable(),
  linkId: string2().nullable(),
  cardId: string2().nullable(),
  competenceMonth: string2().nullable(),
  createdAt: string2()
});
var stateResponse = object({
  schemaVersion: string2(),
  seeded: boolean2(),
  accounts: array(accountSchema),
  people: array(personSchema),
  categories: array(categorySchema),
  subcategories: array(subcategorySchema),
  cards: array(cardSchema),
  transactions: array(transactionSchema),
  invoicePayments: array(invoicePaymentSchema),
  budgets: array(budgetSchema),
  attachments: array(attachmentSchema),
  history: array(historyEventSchema),
  recurrences: array(recurrenceSchema),
  goals: array(goalSchema),
  goalMovements: array(goalMovementSchema),
  notificationSettings: notificationSettingsSchema,
  dismissedNotices: array(string2()),
  learnedDescriptions: array(learnedDescriptionSchema)
});
var DEFAULT_NOTIFICATION_SETTINGS = {
  dueSoonDays: 3,
  notifyDueSoon: true,
  notifyOverdue: true,
  notifyClosing: true,
  notifyInvoiceDue: true
};
function parseNotificationSettings(raw) {
  if (!raw)
    return { ...DEFAULT_NOTIFICATION_SETTINGS };
  try {
    const parsed = JSON.parse(raw);
    return {
      dueSoonDays: typeof parsed.dueSoonDays === "number" && Number.isInteger(parsed.dueSoonDays) && parsed.dueSoonDays >= 0 && parsed.dueSoonDays <= 30 ? parsed.dueSoonDays : DEFAULT_NOTIFICATION_SETTINGS.dueSoonDays,
      notifyDueSoon: parsed.notifyDueSoon !== false,
      notifyOverdue: parsed.notifyOverdue !== false,
      notifyClosing: parsed.notifyClosing !== false,
      notifyInvoiceDue: parsed.notifyInvoiceDue !== false
    };
  } catch {
    return { ...DEFAULT_NOTIFICATION_SETTINGS };
  }
}
async function loadState(ctx, options = {}) {
  const db = ctx.db();
  const [settingsRows, accounts2, people2, categories2, subcategories2, cards2, transactions2, invoicePayments2, budgets2, attachments2, history, recurrences2, exclusions, goals2, goalMovements2, dismissals, learned] = await Promise.all([
    db.select().from(settings),
    db.select().from(accounts).orderBy(asc(accounts.createdAt)),
    db.select().from(people).orderBy(asc(people.createdAt)),
    db.select().from(categories).orderBy(asc(categories.createdAt)),
    db.select().from(subcategories).orderBy(asc(subcategories.createdAt)),
    db.select().from(cards).orderBy(asc(cards.createdAt)),
    db.select().from(transactions).orderBy(asc(transactions.competenceDate)),
    db.select().from(invoicePayments).orderBy(asc(invoicePayments.paymentDate)),
    db.select().from(budgets).orderBy(asc(budgets.month)),
    db.select().from(attachments).orderBy(asc(attachments.createdAt)),
    db.select().from(historyEvents).orderBy(desc(historyEvents.createdAt)),
    db.select().from(recurrences).orderBy(asc(recurrences.createdAt)),
    db.select().from(recurrenceExclusions),
    db.select().from(goals).orderBy(asc(goals.createdAt)),
    db.select().from(goalMovements).orderBy(asc(goalMovements.date)),
    db.select().from(notificationDismissals),
    db.select().from(learnedDescriptions).orderBy(asc(learnedDescriptions.label))
  ]);
  const attachmentUrls = await Promise.all(attachments2.map((a) => ctx.blobs.getUrl(a.blobKey)));
  const version = settingsRows.find((row) => row.key === "schema_version")?.value ?? SCHEMA_VERSION;
  const seeded = settingsRows.some((row) => row.key === "seeded_example");
  return {
    schemaVersion: version,
    seeded,
    accounts: accounts2.map((a) => ({
      id: a.id,
      name: a.name,
      type: a.type,
      initialBalanceCents: a.initialBalanceCents,
      initialDate: a.initialDate,
      color: a.color,
      archived: a.archived,
      createdAt: a.createdAt.toISOString()
    })),
    people: people2.map((p) => ({
      id: p.id,
      name: p.name,
      archived: p.archived,
      createdAt: p.createdAt.toISOString()
    })),
    categories: categories2.map((c) => ({
      id: c.id,
      name: c.name,
      icon: c.icon,
      color: c.color,
      archived: c.archived,
      createdAt: c.createdAt.toISOString()
    })),
    subcategories: subcategories2.map((s) => ({
      id: s.id,
      categoryId: s.categoryId,
      name: s.name,
      archived: s.archived,
      createdAt: s.createdAt.toISOString()
    })),
    cards: cards2.map((c) => ({
      id: c.id,
      name: c.name,
      limitCents: c.limitCents,
      closingDay: c.closingDay,
      dueDay: c.dueDay,
      color: c.color,
      defaultAccountId: c.defaultAccountId,
      archived: c.archived,
      createdAt: c.createdAt.toISOString()
    })),
    transactions: transactions2.map((t) => ({
      id: t.id,
      type: t.type,
      description: t.description,
      amountCents: t.amountCents,
      competenceDate: t.competenceDate,
      purchaseDate: t.purchaseDate,
      invoiceMonth: t.invoiceMonth,
      dueDate: t.dueDate,
      paymentDate: t.paymentDate,
      status: t.status,
      personId: t.personId,
      categoryId: t.categoryId,
      subcategoryId: t.subcategoryId,
      accountId: t.accountId,
      destinationAccountId: t.destinationAccountId,
      cardId: t.cardId,
      groupId: t.groupId,
      groupLabel: t.groupLabel,
      installmentNumber: t.installmentNumber,
      installmentTotal: t.installmentTotal,
      recurrenceId: t.recurrenceId,
      recurrenceMonth: t.recurrenceMonth,
      importBatchId: t.importBatchId,
      anticipationId: t.anticipationId,
      anticipatedFromMonth: t.anticipatedFromMonth,
      anticipatedFromDate: t.anticipatedFromDate,
      anticipatedOriginalAmountCents: t.anticipatedOriginalAmountCents,
      createdAt: t.createdAt.toISOString()
    })),
    invoicePayments: invoicePayments2.map((p) => ({
      id: p.id,
      cardId: p.cardId,
      competenceMonth: p.competenceMonth,
      amountCents: p.amountCents,
      paymentDate: p.paymentDate,
      accountId: p.accountId,
      createdAt: p.createdAt.toISOString()
    })),
    budgets: budgets2.map((b) => ({
      id: b.id,
      categoryId: b.categoryId,
      month: b.month,
      limitCents: b.limitCents,
      createdAt: b.createdAt.toISOString()
    })),
    attachments: attachments2.map((a, index) => ({
      id: a.id,
      linkType: a.linkType,
      linkId: a.linkId,
      fileName: a.fileName,
      mimeType: a.mimeType,
      sizeBytes: a.sizeBytes,
      url: attachmentUrls[index] ?? "",
      createdAt: a.createdAt.toISOString()
    })),
    recurrences: recurrences2.map((r) => ({
      id: r.id,
      type: r.type,
      description: r.description,
      amountCents: r.amountCents,
      personId: r.personId,
      categoryId: r.categoryId,
      subcategoryId: r.subcategoryId,
      accountId: r.accountId,
      cardId: r.cardId,
      dueDay: r.dueDay,
      startDate: r.startDate,
      endDate: r.endDate,
      status: r.status,
      generationFromMonth: r.generationFromMonth,
      excludedMonths: exclusions.filter((e) => e.recurrenceId === r.id).map((e) => e.month).sort(),
      createdAt: r.createdAt.toISOString()
    })),
    goals: goals2.map((g) => ({
      id: g.id,
      name: g.name,
      targetCents: g.targetCents,
      deadline: g.deadline,
      accountId: g.accountId,
      color: g.color,
      archived: g.archived,
      createdAt: g.createdAt.toISOString()
    })),
    goalMovements: goalMovements2.map((m) => ({
      id: m.id,
      goalId: m.goalId,
      kind: m.kind,
      amountCents: m.amountCents,
      date: m.date,
      note: m.note,
      createdAt: m.createdAt.toISOString()
    })),
    notificationSettings: parseNotificationSettings(settingsRows.find((row) => row.key === "notification_settings")?.value),
    dismissedNotices: dismissals.map((d) => d.noticeKey),
    learnedDescriptions: learned.map((entry) => ({
      id: entry.id,
      label: entry.label,
      normalized: entry.normalized,
      createdAt: entry.createdAt.toISOString()
    })),
    history: (options.fullHistory ? history : history.slice(0, 1000)).map((h) => ({
      id: h.id,
      kind: h.kind,
      title: h.title,
      detail: h.detail,
      amountCents: h.amountCents,
      linkType: h.linkType,
      linkId: h.linkId,
      cardId: h.cardId,
      competenceMonth: h.competenceMonth,
      createdAt: h.createdAt.toISOString()
    }))
  };
}
async function recordHistory(ctx, event) {
  const db = ctx.db();
  await db.insert(historyEvents).values({
    id: crypto.randomUUID(),
    kind: event.kind,
    title: event.title,
    detail: event.detail ?? null,
    amountCents: event.amountCents ?? null,
    linkType: event.linkType ?? null,
    linkId: event.linkId ?? null,
    cardId: event.cardId ?? null,
    competenceMonth: event.competenceMonth ?? null,
    createdAt: new Date
  });
}
function clampDayServer(year, month, day) {
  return Math.min(day, new Date(year, month, 0).getDate());
}
function shiftMonthKeyServer(key, delta) {
  const [y = "1970", m = "01"] = key.split("-");
  const total = Number(y) * 12 + (Number(m) - 1) + delta;
  const year = Math.floor(total / 12);
  const month = total % 12 + 1;
  return `${year}-${month.toString().padStart(2, "0")}`;
}
function addMonthsClampedServer(iso, months) {
  const [y = "1970", m = "01", d = "01"] = iso.split("-");
  const total = Number(y) * 12 + (Number(m) - 1) + months;
  const year = Math.floor(total / 12);
  const month = total % 12 + 1;
  const day = clampDayServer(year, month, Number(d));
  return `${year}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
}
function addDaysServer(iso, days) {
  const [y = "1970", m = "01", d = "01"] = iso.split("-");
  const date = new Date(Number(y), Number(m) - 1, Number(d) + days);
  return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;
}
function invoiceMonthOfServer(card, competenceDate) {
  const [y = "1970", m = "01", d = "01"] = competenceDate.split("-");
  const closingThisMonth = clampDayServer(Number(y), Number(m), card.closingDay);
  const monthKey = competenceDate.slice(0, 7);
  return Number(d) >= closingThisMonth ? shiftMonthKeyServer(monthKey, 1) : monthKey;
}
function txInvoiceMonthServer(card, tx) {
  return tx.invoiceMonth ?? invoiceMonthOfServer(card, tx.competenceDate);
}
function competenceDateInMonthServer(month, purchaseDate) {
  const [y = "1970", m = "01"] = month.split("-");
  const day = clampDayServer(Number(y), Number(m), Number(purchaseDate.slice(8, 10)));
  return `${month}-${day.toString().padStart(2, "0")}`;
}
function normalizeDescriptionServer(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}
function learnedDescriptionKeyServer(description) {
  const tokens = normalizeDescriptionServer(description).split(" ").filter(Boolean);
  while (tokens.length > 1 && /^\d+$/.test(tokens[0] ?? ""))
    tokens.shift();
  if (tokens.length >= 4 && tokens[tokens.length - 3] === "parcela" && /^\d+$/.test(tokens[tokens.length - 2] ?? "") && /^\d+$/.test(tokens[tokens.length - 1] ?? "")) {
    tokens.splice(tokens.length - 3);
  } else if (tokens.length >= 4 && tokens[tokens.length - 2] === "de" && /^\d+$/.test(tokens[tokens.length - 3] ?? "") && /^\d+$/.test(tokens[tokens.length - 1] ?? "")) {
    tokens.splice(tokens.length - 3);
  }
  return tokens.join(" ");
}
function cleanLearnedLabelServer(description) {
  return description.replace(/^\s*\d{3,}\s+/, "").replace(/\s+parc(?:ela)?\.?\s*\d{1,2}\s*(?:\/|de)\s*\d{1,2}\s*$/i, "").replace(/\s+\d{1,2}\s+de\s+\d{1,2}\s*$/, "").replace(/\s+\d{1,2}\/\d{1,2}\s*$/, "").replace(/\s+/g, " ").trim().slice(0, 80);
}
function samePurchaseDescriptionServer(a, b) {
  const strip = (value) => normalizeDescriptionServer(value).replace(/\b(antecipada|antecipado|parcela|parc)\b/g, " ").replace(/\s+/g, " ").trim();
  const na = strip(a);
  const nb = strip(b);
  if (!na || !nb)
    return false;
  if (na === nb || na.includes(nb) || nb.includes(na))
    return true;
  const ta = new Set(na.split(" ").filter((t) => t.length >= 3));
  const tb = new Set(nb.split(" ").filter((t) => t.length >= 3));
  if (ta.size === 0 || tb.size === 0)
    return false;
  let common = 0;
  for (const token of ta)
    if (tb.has(token))
      common += 1;
  return common / Math.max(ta.size, tb.size) >= 0.45;
}
function invoiceDueDateServer(card, month) {
  const [y = "1970", m = "01"] = month.split("-");
  const year = Number(y);
  const mon = Number(m);
  const closing = `${month}-${clampDayServer(year, mon, card.closingDay).toString().padStart(2, "0")}`;
  let due = `${month}-${clampDayServer(year, mon, card.dueDay).toString().padStart(2, "0")}`;
  if (due <= closing) {
    const next = shiftMonthKeyServer(month, 1);
    const [ny = "1970", nm = "01"] = next.split("-");
    due = `${next}-${clampDayServer(Number(ny), Number(nm), card.dueDay).toString().padStart(2, "0")}`;
  }
  return due;
}
function invoiceTotalsServer(state, card, month) {
  const totalCents = state.transactions.filter((tx) => tx.cardId === card.id && tx.type === "despesa" && tx.status !== "cancelado" && txInvoiceMonthServer(card, tx) === month).reduce((sum, tx) => sum + tx.amountCents, 0);
  const paidCents = state.invoicePayments.filter((p) => p.cardId === card.id && p.competenceMonth === month).reduce((sum, p) => sum + p.amountCents, 0);
  return {
    totalCents,
    paidCents,
    remainingCents: Math.max(0, totalCents - paidCents),
    creditCents: Math.max(0, paidCents - totalCents)
  };
}
function cardUsedLimitServer(state, card) {
  const months = new Set;
  for (const tx of state.transactions) {
    if (tx.cardId === card.id && tx.type === "despesa" && tx.status !== "cancelado") {
      months.add(txInvoiceMonthServer(card, tx));
    }
  }
  for (const payment of state.invoicePayments) {
    if (payment.cardId === card.id)
      months.add(payment.competenceMonth);
  }
  let used = 0;
  for (const month of months) {
    used += invoiceTotalsServer(state, card, month).remainingCents;
  }
  return used;
}
function formatBRLServer(cents) {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(Math.round(cents));
  const reais = Math.floor(abs / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}R$ ${reais},${(abs % 100).toString().padStart(2, "0")}`;
}
function formatMonthServer(month) {
  const [y = "", m = ""] = month.split("-");
  return `${m}/${y}`;
}
function formatDateServer(iso) {
  const [y = "", m = "", d = ""] = iso.split("-");
  return `${d}/${m}/${y}`;
}
async function syncCardPurchaseStatuses(ctx, cardId) {
  const db = ctx.db();
  const state = await loadState(ctx);
  const card = state.cards.find((c) => c.id === cardId);
  if (!card)
    return;
  const items = state.transactions.filter((tx) => tx.cardId === card.id && tx.type === "despesa" && tx.status !== "cancelado");
  const updates = [];
  for (const tx of items) {
    const month = txInvoiceMonthServer(card, tx);
    const totals = invoiceTotalsServer(state, card, month);
    const settled = totals.totalCents > 0 && totals.remainingCents === 0;
    const lastPaymentDate = state.invoicePayments.filter((p) => p.cardId === card.id && p.competenceMonth === month).map((p) => p.paymentDate).sort().at(-1);
    const status = settled ? "liquidado" : "pendente";
    const paymentDate = settled ? lastPaymentDate ?? tx.paymentDate : null;
    const dueDate = invoiceDueDateServer(card, month);
    if (tx.status !== status || tx.paymentDate !== paymentDate || tx.dueDate !== dueDate) {
      updates.push(db.update(transactions).set({ status, paymentDate, dueDate }).where(eq(transactions.id, tx.id)));
    }
  }
  const [first, ...rest] = updates;
  if (first)
    await db.batch([first, ...rest]);
}
function referenceError(state, refs) {
  if (refs.personId && !state.people.some((p) => p.id === refs.personId)) {
    return "Pessoa não encontrada.";
  }
  if (refs.categoryId && !state.categories.some((c) => c.id === refs.categoryId)) {
    return "Categoria não encontrada.";
  }
  if (refs.subcategoryId) {
    const sub = state.subcategories.find((s) => s.id === refs.subcategoryId);
    if (!sub)
      return "Subcategoria não encontrada.";
    if (sub.categoryId !== refs.categoryId) {
      return "A subcategoria não pertence à categoria escolhida.";
    }
  }
  return null;
}
function todayServerISO() {
  const now = new Date;
  const y = now.getFullYear();
  const m = (now.getMonth() + 1).toString().padStart(2, "0");
  const d = now.getDate().toString().padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function occurrenceDateServer(month, dueDay) {
  const [y = "1970", m = "01"] = month.split("-");
  const day = clampDayServer(Number(y), Number(m), dueDay);
  return `${month}-${day.toString().padStart(2, "0")}`;
}
function firstOccurrenceMonthServer(recurrence) {
  const startMonth = recurrence.startDate.slice(0, 7);
  return occurrenceDateServer(startMonth, recurrence.dueDay) >= recurrence.startDate ? startMonth : shiftMonthKeyServer(startMonth, 1);
}
function plannedOccurrencesServer(recurrence, todayISO) {
  if (recurrence.status !== "ativa")
    return [];
  const first = firstOccurrenceMonthServer(recurrence);
  const floor = recurrence.generationFromMonth && recurrence.generationFromMonth > first ? recurrence.generationFromMonth : first;
  const horizonByToday = shiftMonthKeyServer(todayISO.slice(0, 7), 12);
  const horizonByStart = shiftMonthKeyServer(first, 11);
  const horizon = horizonByToday > horizonByStart ? horizonByToday : horizonByStart;
  const excluded = new Set(recurrence.excludedMonths);
  const occurrences = [];
  for (let i = 0;i < 600; i += 1) {
    const month = shiftMonthKeyServer(floor, i);
    if (month > horizon)
      break;
    const date = occurrenceDateServer(month, recurrence.dueDay);
    if (recurrence.endDate && date > recurrence.endDate)
      break;
    if (!excluded.has(month))
      occurrences.push({ month, date });
  }
  return occurrences;
}
function occurrenceValuesServer(state, recurrence, occurrence) {
  const card = recurrence.cardId ? state.cards.find((c) => c.id === recurrence.cardId) : undefined;
  return {
    id: crypto.randomUUID(),
    type: recurrence.type,
    description: recurrence.description,
    amountCents: recurrence.amountCents,
    competenceDate: occurrence.date,
    purchaseDate: card ? occurrence.date : null,
    invoiceMonth: card ? invoiceMonthOfServer(card, occurrence.date) : null,
    dueDate: card ? invoiceDueDateServer(card, invoiceMonthOfServer(card, occurrence.date)) : occurrence.date,
    paymentDate: null,
    status: "pendente",
    personId: recurrence.personId,
    categoryId: recurrence.type === "receita" ? null : recurrence.categoryId,
    subcategoryId: recurrence.type === "receita" ? null : recurrence.subcategoryId,
    accountId: card ? null : recurrence.accountId,
    destinationAccountId: null,
    cardId: card ? card.id : null,
    groupId: null,
    groupLabel: null,
    installmentNumber: null,
    installmentTotal: null,
    recurrenceId: recurrence.id,
    recurrenceMonth: occurrence.month
  };
}
async function ensureRecurrenceOccurrences(ctx, todayISO) {
  const db = ctx.db();
  const state = await loadState(ctx);
  const rows = [];
  const affectedCards = new Set;
  for (const recurrence of state.recurrences) {
    if (recurrence.status !== "ativa")
      continue;
    const existingMonths = new Set(state.transactions.filter((tx) => tx.recurrenceId === recurrence.id).map((tx) => tx.recurrenceMonth).filter((month) => month !== null));
    for (const occurrence of plannedOccurrencesServer(recurrence, todayISO)) {
      if (existingMonths.has(occurrence.month))
        continue;
      rows.push(occurrenceValuesServer(state, recurrence, occurrence));
      if (recurrence.cardId)
        affectedCards.add(recurrence.cardId);
    }
  }
  if (rows.length === 0)
    return 0;
  const statements = [];
  for (let i = 0;i < rows.length; i += 50) {
    statements.push(db.insert(transactions).values(rows.slice(i, i + 50)));
  }
  const [first, ...rest] = statements;
  if (first)
    await db.batch([first, ...rest]);
  for (const cardId of affectedCards) {
    await syncCardPurchaseStatuses(ctx, cardId);
  }
  return rows.length;
}
async function deleteTransactionsByIds(ctx, ids) {
  if (ids.length === 0)
    return;
  const db = ctx.db();
  const state = await loadState(ctx);
  const idSet = new Set(ids);
  const affectedCards = new Set(state.transactions.filter((tx) => idSet.has(tx.id) && tx.cardId).map((tx) => tx.cardId));
  const attachments2 = await db.select().from(attachments);
  const doomed = attachments2.filter((a) => a.linkType === "transaction" && idSet.has(a.linkId));
  const statements = [];
  for (const attachment of doomed) {
    statements.push(db.delete(attachments).where(eq(attachments.id, attachment.id)));
  }
  for (const id of ids) {
    statements.push(db.delete(transactions).where(eq(transactions.id, id)));
  }
  const [first, ...rest] = statements;
  if (first)
    await db.batch([first, ...rest]);
  for (const attachment of doomed) {
    await ctx.blobs.delete(attachment.blobKey).catch(() => {
      return;
    });
  }
  for (const cardId of affectedCards) {
    await syncCardPurchaseStatuses(ctx, cardId);
  }
}
function realBalanceServer(state, account) {
  let balance = account.initialBalanceCents;
  for (const tx of state.transactions) {
    if (tx.status !== "liquidado")
      continue;
    const cash = tx.paymentDate ?? tx.competenceDate;
    if (cash < account.initialDate)
      continue;
    if (tx.type === "receita" && tx.accountId === account.id) {
      balance += tx.amountCents;
    } else if (tx.type === "despesa" && tx.accountId === account.id && !tx.cardId) {
      balance -= tx.amountCents;
    } else if (tx.type === "transferencia") {
      if (tx.accountId === account.id)
        balance -= tx.amountCents;
      if (tx.destinationAccountId === account.id)
        balance += tx.amountCents;
    }
  }
  for (const payment of state.invoicePayments) {
    if (payment.accountId !== account.id)
      continue;
    if (payment.paymentDate < account.initialDate)
      continue;
    balance -= payment.amountCents;
  }
  return balance;
}
function goalSavedServer(state, goalId) {
  return state.goalMovements.filter((movement) => movement.goalId === goalId).reduce((sum, movement) => sum + (movement.kind === "guardar" ? movement.amountCents : -movement.amountCents), 0);
}
function totalReservedServer(state) {
  return state.goals.reduce((sum, goal) => sum + Math.max(0, goalSavedServer(state, goal.id)), 0);
}
var monthField = string2().regex(/^\d{4}-\d{2}$/, "Informe o mês (AAAA-MM).").refine((value) => {
  const month = Number(value.slice(5, 7));
  return month >= 1 && month <= 12;
}, "Informe o mês (AAAA-MM).");
var MAX_ATTACHMENT_BYTES_SERVER = 5 * 1024 * 1024;
var ATTACHMENT_MIMES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "application/pdf"
];
function magicMatches(mimeType, bytes) {
  const starts = (...signature) => signature.every((byte, index) => bytes[index] === byte);
  switch (mimeType) {
    case "image/jpeg":
      return starts(255, 216, 255);
    case "image/png":
      return starts(137, 80, 78, 71);
    case "image/gif":
      return starts(71, 73, 70, 56);
    case "image/webp":
      return starts(82, 73, 70, 70) && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80;
    case "application/pdf":
      return starts(37, 80, 68, 70);
    default:
      return false;
  }
}
function decodeBase64(dataBase64) {
  try {
    const binary = atob(dataBase64.replace(/\s/g, ""));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0;i < binary.length; i += 1)
      bytes[i] = binary.charCodeAt(i);
    return bytes;
  } catch {
    return null;
  }
}
function checkAttachmentBytes(mimeType, dataBase64) {
  if (!ATTACHMENT_MIMES.includes(mimeType)) {
    return {
      ok: false,
      message: `Tipo de arquivo não aceito (${mimeType || "desconhecido"}). Envie imagem (JPG, PNG, WebP ou GIF) ou PDF.`
    };
  }
  const bytes = decodeBase64(dataBase64);
  if (!bytes || bytes.byteLength === 0) {
    return { ok: false, message: "Não deu para ler o arquivo enviado." };
  }
  if (bytes.byteLength > MAX_ATTACHMENT_BYTES_SERVER) {
    return {
      ok: false,
      message: `Arquivo acima de 5 MB (${(bytes.byteLength / 1024 / 1024).toFixed(1).replace(".", ",")} MB). Reduza a foto ou o PDF e tente de novo.`
    };
  }
  if (!magicMatches(mimeType, bytes)) {
    return {
      ok: false,
      message: "O conteúdo do arquivo não confere com o tipo declarado. Envie a imagem ou o PDF original."
    };
  }
  return { ok: true, bytes };
}
var backupAccountSchema = object({
  id: string2().min(1).max(120),
  name: string2().trim().min(1).max(120),
  type: _enum(["banco", "carteira", "outro"]),
  initialBalanceCents: number2().int(),
  initialDate: isoDate,
  color: string2().regex(/^#[0-9a-fA-F]{6}$/),
  archived: boolean2(),
  createdAt: string2().max(40).optional()
});
var backupDataSchema = object({
  accounts: array(backupAccountSchema).max(200),
  people: array(object({
    id: string2().min(1).max(120),
    name: string2().trim().min(1).max(120),
    archived: boolean2(),
    createdAt: string2().max(40).optional()
  })).max(500),
  categories: array(object({
    id: string2().min(1).max(120),
    name: string2().trim().min(1).max(120),
    icon: string2().max(30),
    color: string2().regex(/^#[0-9a-fA-F]{6}$/),
    archived: boolean2(),
    createdAt: string2().max(40).optional()
  })).max(500),
  subcategories: array(object({
    id: string2().min(1).max(120),
    categoryId: string2().min(1).max(120),
    name: string2().trim().min(1).max(120),
    archived: boolean2(),
    createdAt: string2().max(40).optional()
  })).max(2000),
  cards: array(object({
    id: string2().min(1).max(120),
    name: string2().trim().min(1).max(120),
    limitCents: number2().int().positive(),
    closingDay: number2().int().min(1).max(31),
    dueDay: number2().int().min(1).max(31),
    color: string2().regex(/^#[0-9a-fA-F]{6}$/),
    defaultAccountId: string2().max(120).nullable(),
    archived: boolean2(),
    createdAt: string2().max(40).optional()
  })).max(200),
  transactions: array(object({
    id: string2().min(1).max(120),
    type: _enum(["receita", "despesa", "transferencia"]),
    description: string2().trim().min(1).max(200),
    amountCents: number2().int().refine((v) => v !== 0),
    competenceDate: isoDate,
    purchaseDate: isoDate.nullable().optional(),
    invoiceMonth: monthField.nullable().optional(),
    dueDate: isoDate.nullable(),
    paymentDate: isoDate.nullable(),
    status: _enum(["pendente", "liquidado", "cancelado"]),
    personId: string2().max(120).nullable(),
    categoryId: string2().max(120).nullable(),
    subcategoryId: string2().max(120).nullable(),
    accountId: string2().max(120).nullable(),
    destinationAccountId: string2().max(120).nullable(),
    cardId: string2().max(120).nullable(),
    groupId: string2().max(160).nullable(),
    groupLabel: string2().max(200).nullable(),
    installmentNumber: number2().int().positive().nullable(),
    installmentTotal: number2().int().positive().nullable(),
    recurrenceId: string2().max(120).nullable().optional(),
    recurrenceMonth: monthField.nullable().optional(),
    importBatchId: string2().max(120).nullable().optional(),
    anticipationId: string2().max(120).nullable().optional(),
    anticipatedFromMonth: monthField.nullable().optional(),
    anticipatedFromDate: isoDate.nullable().optional(),
    anticipatedOriginalAmountCents: number2().int().nullable().optional(),
    createdAt: string2().max(40).optional()
  })).max(50000),
  invoicePayments: array(object({
    id: string2().min(1).max(120),
    cardId: string2().min(1).max(120),
    competenceMonth: monthField,
    amountCents: number2().int().positive(),
    paymentDate: isoDate,
    accountId: string2().min(1).max(120),
    createdAt: string2().max(40).optional()
  })).max(1e4),
  budgets: array(object({
    id: string2().min(1).max(120),
    categoryId: string2().min(1).max(120),
    month: monthField,
    limitCents: number2().int().min(0),
    createdAt: string2().max(40).optional()
  })).max(1e4),
  history: array(object({
    id: string2().min(1).max(120),
    kind: string2().min(1).max(60),
    title: string2().trim().min(1).max(300),
    detail: string2().max(500).nullable(),
    amountCents: number2().int().nullable(),
    linkType: string2().max(60).nullable(),
    linkId: string2().max(120).nullable(),
    cardId: string2().max(120).nullable(),
    competenceMonth: monthField.nullable(),
    createdAt: string2().min(1).max(40)
  })).max(1e5),
  attachments: array(object({
    id: string2().min(1).max(120),
    linkType: _enum(["transaction", "invoice_payment"]),
    linkId: string2().min(1).max(120),
    fileName: string2().trim().min(1).max(160),
    mimeType: string2().max(80),
    sizeBytes: number2().int().min(0),
    dataBase64: string2().min(1).max(7500000),
    createdAt: string2().max(40).optional()
  })).max(2000),
  recurrences: array(object({
    id: string2().min(1).max(120),
    type: _enum(["receita", "despesa"]),
    description: string2().trim().min(1).max(200),
    amountCents: number2().int().positive(),
    personId: string2().max(120).nullable(),
    categoryId: string2().max(120).nullable(),
    subcategoryId: string2().max(120).nullable(),
    accountId: string2().max(120).nullable(),
    cardId: string2().max(120).nullable(),
    dueDay: number2().int().min(1).max(31),
    startDate: isoDate,
    endDate: isoDate.nullable(),
    status: _enum(["ativa", "pausada", "encerrada"]),
    generationFromMonth: monthField.nullable(),
    excludedMonths: array(monthField).max(600),
    createdAt: string2().max(40).optional()
  })).max(2000).default([]),
  goals: array(object({
    id: string2().min(1).max(120),
    name: string2().trim().min(1).max(120),
    targetCents: number2().int().positive(),
    deadline: isoDate.nullable(),
    accountId: string2().max(120).nullable(),
    color: string2().regex(/^#[0-9a-fA-F]{6}$/),
    archived: boolean2(),
    createdAt: string2().max(40).optional()
  })).max(2000).default([]),
  goalMovements: array(object({
    id: string2().min(1).max(120),
    goalId: string2().min(1).max(120),
    kind: _enum(["guardar", "retirar"]),
    amountCents: number2().int().positive(),
    date: isoDate,
    note: string2().max(200).nullable(),
    createdAt: string2().max(40).optional()
  })).max(1e5).default([]),
  notificationSettings: object({
    dueSoonDays: number2().int().min(0).max(30),
    notifyDueSoon: boolean2(),
    notifyOverdue: boolean2(),
    notifyClosing: boolean2(),
    notifyInvoiceDue: boolean2()
  }).default({ ...DEFAULT_NOTIFICATION_SETTINGS }),
  dismissedNotices: array(string2().min(1).max(300)).max(1e4).default([]),
  learnedDescriptions: array(object({
    id: string2().min(1).max(120),
    label: string2().trim().min(1).max(80),
    normalized: string2().trim().min(1).max(120),
    createdAt: string2().max(40).optional()
  })).max(5000).default([]),
  seededExample: boolean2()
});
function validateImportData(data) {
  const errors = [];
  const idsOf = (label, rows) => {
    const seen = new Set;
    for (const row of rows) {
      if (seen.has(row.id))
        errors.push(`${label} com ID duplicado: ${row.id}.`);
      seen.add(row.id);
    }
    return seen;
  };
  const accountIds = idsOf("Conta", data.accounts);
  const peopleIds = idsOf("Pessoa", data.people);
  const categoryIds = idsOf("Categoria", data.categories);
  const subcategoryIds = idsOf("Subcategoria", data.subcategories);
  const cardIds = idsOf("Cartão", data.cards);
  const transactionIds = idsOf("Lançamento", data.transactions);
  const paymentIds = idsOf("Pagamento de fatura", data.invoicePayments);
  idsOf("Orçamento", data.budgets);
  idsOf("Evento de histórico", data.history);
  idsOf("Comprovante", data.attachments);
  const recurrenceIds = idsOf("Recorrência", data.recurrences);
  const goalIds = idsOf("Meta", data.goals);
  idsOf("Movimento de meta", data.goalMovements);
  for (const sub of data.subcategories) {
    if (!categoryIds.has(sub.categoryId)) {
      errors.push(`Subcategoria “${sub.name}” aponta para categoria inexistente.`);
    }
  }
  for (const card of data.cards) {
    if (card.defaultAccountId && !accountIds.has(card.defaultAccountId)) {
      errors.push(`Cartão “${card.name}” com conta padrão inexistente.`);
    }
  }
  for (const tx of data.transactions) {
    const label = `Lançamento “${tx.description}”`;
    if (tx.personId && !peopleIds.has(tx.personId))
      errors.push(`${label} com pessoa inexistente.`);
    if (tx.categoryId && !categoryIds.has(tx.categoryId))
      errors.push(`${label} com categoria inexistente.`);
    if (tx.subcategoryId) {
      const sub = data.subcategories.find((s) => s.id === tx.subcategoryId);
      if (!subcategoryIds.has(tx.subcategoryId) || !sub) {
        errors.push(`${label} com subcategoria inexistente.`);
      } else if (sub.categoryId !== tx.categoryId) {
        errors.push(`${label} com subcategoria de outra categoria.`);
      }
    }
    if (tx.accountId && !accountIds.has(tx.accountId))
      errors.push(`${label} com conta inexistente.`);
    if (tx.destinationAccountId && !accountIds.has(tx.destinationAccountId)) {
      errors.push(`${label} com conta de destino inexistente.`);
    }
    if (tx.cardId && !cardIds.has(tx.cardId))
      errors.push(`${label} com cartão inexistente.`);
    if (tx.recurrenceId && !recurrenceIds.has(tx.recurrenceId)) {
      errors.push(`${label} com recorrência inexistente.`);
    }
    if (tx.amountCents < 0 && !(tx.cardId && tx.type === "despesa")) {
      errors.push(`${label}: valor negativo só vale como estorno de fatura.`);
    }
    if (tx.type === "transferencia") {
      if (!tx.accountId || !tx.destinationAccountId || tx.accountId === tx.destinationAccountId) {
        errors.push(`${label}: transferência precisa de origem e destino diferentes.`);
      }
    } else if (tx.cardId) {
      if (tx.type !== "despesa")
        errors.push(`${label}: compra no cartão é sempre despesa.`);
    } else if (!tx.accountId) {
      errors.push(`${label} sem conta.`);
    }
  }
  for (const payment of data.invoicePayments) {
    if (!cardIds.has(payment.cardId))
      errors.push("Pagamento de fatura com cartão inexistente.");
    if (!accountIds.has(payment.accountId))
      errors.push("Pagamento de fatura com conta inexistente.");
  }
  const budgetKeys = new Set;
  for (const budget of data.budgets) {
    if (!categoryIds.has(budget.categoryId))
      errors.push("Orçamento com categoria inexistente.");
    const key = `${budget.categoryId}|${budget.month}`;
    if (budgetKeys.has(key))
      errors.push("Dois orçamentos para a mesma categoria no mesmo mês.");
    budgetKeys.add(key);
  }
  const attachmentLinks = new Set;
  for (const attachment of data.attachments) {
    const targetExists = attachment.linkType === "transaction" ? transactionIds.has(attachment.linkId) : paymentIds.has(attachment.linkId);
    if (!targetExists) {
      errors.push(`Comprovante “${attachment.fileName}” vinculado a item inexistente.`);
    }
    const linkKey = `${attachment.linkType}|${attachment.linkId}`;
    if (attachmentLinks.has(linkKey)) {
      errors.push("Dois comprovantes para o mesmo item (vale um por lançamento/pagamento).");
    }
    attachmentLinks.add(linkKey);
    const checked = checkAttachmentBytes(attachment.mimeType, attachment.dataBase64);
    if (!checked.ok)
      errors.push(`Comprovante “${attachment.fileName}”: ${checked.message}`);
  }
  const occurrenceKeys = new Set;
  for (const tx of data.transactions) {
    if (!tx.recurrenceId || !tx.recurrenceMonth)
      continue;
    const key = `${tx.recurrenceId}|${tx.recurrenceMonth}`;
    if (occurrenceKeys.has(key)) {
      errors.push("Duas ocorrências da mesma recorrência no mesmo mês.");
    }
    occurrenceKeys.add(key);
  }
  for (const recurrence of data.recurrences) {
    const label = `Recorrência “${recurrence.description}”`;
    if (recurrence.personId && !peopleIds.has(recurrence.personId))
      errors.push(`${label} com pessoa inexistente.`);
    if (recurrence.categoryId && !categoryIds.has(recurrence.categoryId))
      errors.push(`${label} com categoria inexistente.`);
    if (recurrence.subcategoryId) {
      const sub = data.subcategories.find((entry) => entry.id === recurrence.subcategoryId);
      if (!sub || sub.categoryId !== recurrence.categoryId)
        errors.push(`${label} com subcategoria inválida.`);
    }
    if (recurrence.cardId) {
      if (!cardIds.has(recurrence.cardId))
        errors.push(`${label} com cartão inexistente.`);
      if (recurrence.type !== "despesa")
        errors.push(`${label}: recorrência no cartão é sempre despesa.`);
    } else if (!recurrence.accountId || !accountIds.has(recurrence.accountId)) {
      errors.push(`${label} sem conta válida.`);
    }
    if (recurrence.endDate && recurrence.endDate < recurrence.startDate) {
      errors.push(`${label} com fim antes do início.`);
    }
  }
  for (const goal of data.goals) {
    if (goal.accountId && !accountIds.has(goal.accountId)) {
      errors.push(`Meta “${goal.name}” com conta inexistente.`);
    }
  }
  for (const movement of data.goalMovements) {
    if (!goalIds.has(movement.goalId)) {
      errors.push("Movimento de meta com meta inexistente.");
    }
  }
  for (const event of data.history) {
    if (Number.isNaN(Date.parse(event.createdAt))) {
      errors.push(`Evento de histórico “${event.title}” com data inválida.`);
    }
  }
  return [...new Set(errors)].slice(0, 30);
}
var okResponse = object({
  ok: boolean2(),
  message: string2(),
  anticipationId: string2().optional()
});
var Actions = {
  getState: defineAction({
    description: "Lista contas, pessoas, categorias, cartões, lançamentos, recorrências, metas e avisos; ao abrir, estende as ocorrências recorrentes num horizonte de 12 meses sem duplicar.",
    request: object({ today: isoDate.optional() }),
    response: stateResponse,
    async handler(ctx, args) {
      await ensureRecurrenceOccurrences(ctx, args.today ?? todayServerISO());
      return loadState(ctx);
    }
  }),
  wipeAllData: defineAction({
    description: "Apaga todos os dados do aplicativo (lançamentos, contas, cartões, pessoas, categorias, orçamentos, metas, recorrências, pagamentos de fatura, comprovantes, histórico e configurações), sem volta; exige a confirmação ZERAR.",
    request: object({ confirm: literal("ZERAR") }),
    response: okResponse,
    async handler(ctx) {
      const db = ctx.db();
      const oldAttachments = await db.select().from(attachments);
      await db.batch([
        db.delete(historyEvents),
        db.delete(attachments),
        db.delete(notificationDismissals),
        db.delete(learnedDescriptions),
        db.delete(goalMovements),
        db.delete(goals),
        db.delete(recurrenceExclusions),
        db.delete(recurrences),
        db.delete(budgets),
        db.delete(invoicePayments),
        db.delete(transactions),
        db.delete(cards),
        db.delete(subcategories),
        db.delete(categories),
        db.delete(people),
        db.delete(accounts),
        db.delete(settings)
      ]);
      for (const attachment of oldAttachments) {
        await ctx.blobs.delete(attachment.blobKey).catch(() => {
          return;
        });
      }
      await db.insert(settings).values({ key: "schema_version", value: SCHEMA_VERSION });
      ctx.invalidateQueries();
      return { ok: true, message: "Dados zerados. O aplicativo está vazio." };
    }
  }),
  repairCardInvoiceDates: defineAction({
    description: "Recalcula vencimento e status das compras no cartão pela regra atual do ciclo (compra no dia do fechamento cai na fatura seguinte); idempotente.",
    request: object({}),
    response: okResponse,
    async handler(ctx) {
      const state = await loadState(ctx);
      for (const card of state.cards) {
        await syncCardPurchaseStatuses(ctx, card.id);
      }
      ctx.invalidateQueries();
      return { ok: true, message: "Faturas recalculadas." };
    }
  }),
  saveAccount: defineAction({
    description: "Cria ou edita uma conta com saldo inicial e data do saldo.",
    request: object({
      id: string2().nullable(),
      name: nameField,
      type: _enum(["banco", "carteira", "outro"]),
      initialBalanceCents: number2().int(),
      initialDate: isoDate,
      color: colorField
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      if (args.id) {
        await db.update(accounts).set({
          name: args.name,
          type: args.type,
          initialBalanceCents: args.initialBalanceCents,
          initialDate: args.initialDate,
          color: args.color
        }).where(eq(accounts.id, args.id));
      } else {
        await db.insert(accounts).values({
          id: crypto.randomUUID(),
          name: args.name,
          type: args.type,
          initialBalanceCents: args.initialBalanceCents,
          initialDate: args.initialDate,
          color: args.color
        });
      }
      ctx.invalidateQueries();
      return { ok: true, message: "Conta salva." };
    }
  }),
  savePerson: defineAction({
    description: "Cria ou edita uma pessoa.",
    request: object({ id: string2().nullable(), name: nameField }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      if (args.id) {
        await db.update(people).set({ name: args.name }).where(eq(people.id, args.id));
      } else {
        await db.insert(people).values({ id: crypto.randomUUID(), name: args.name });
      }
      ctx.invalidateQueries();
      return { ok: true, message: "Pessoa salva." };
    }
  }),
  saveCategory: defineAction({
    description: "Cria ou edita uma categoria.",
    request: object({
      id: string2().nullable(),
      name: nameField,
      icon: string2().max(30).default("tag"),
      color: colorField
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      if (args.id) {
        await db.update(categories).set({
          name: args.name,
          icon: args.icon,
          color: args.color
        }).where(eq(categories.id, args.id));
      } else {
        await db.insert(categories).values({
          id: crypto.randomUUID(),
          name: args.name,
          icon: args.icon,
          color: args.color
        });
      }
      ctx.invalidateQueries();
      return { ok: true, message: "Categoria salva." };
    }
  }),
  saveSubcategory: defineAction({
    description: "Cria ou edita uma subcategoria dentro de uma categoria.",
    request: object({
      id: string2().nullable(),
      categoryId: string2().min(1),
      name: nameField
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      if (args.id) {
        await db.update(subcategories).set({ name: args.name }).where(eq(subcategories.id, args.id));
      } else {
        await db.insert(subcategories).values({
          id: crypto.randomUUID(),
          categoryId: args.categoryId,
          name: args.name
        });
      }
      ctx.invalidateQueries();
      return { ok: true, message: "Subcategoria salva." };
    }
  }),
  saveCard: defineAction({
    description: "Cria ou edita um cartão com limite, dia de fechamento e dia de vencimento.",
    request: object({
      id: string2().nullable(),
      name: nameField,
      limitCents: number2().int().positive("O limite precisa ser maior que zero."),
      closingDay: number2().int().min(1).max(31),
      dueDay: number2().int().min(1).max(31),
      color: colorField,
      defaultAccountId: string2().nullable()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const values = {
        name: args.name,
        limitCents: args.limitCents,
        closingDay: args.closingDay,
        dueDay: args.dueDay,
        color: args.color,
        defaultAccountId: args.defaultAccountId
      };
      if (args.id) {
        await db.update(cards).set(values).where(eq(cards.id, args.id));
        await syncCardPurchaseStatuses(ctx, args.id);
        const state = await loadState(ctx);
        const card = state.cards.find((c) => c.id === args.id);
        if (card) {
          const used = cardUsedLimitServer(state, card);
          if (used > card.limitCents) {
            ctx.invalidateQueries();
            return {
              ok: true,
              message: `Cartão salvo. Atenção: o usado (${formatBRLServer(used)}) está acima do limite (${formatBRLServer(card.limitCents)}); novas compras ficam bloqueadas até pagar fatura.`
            };
          }
        }
      } else {
        await db.insert(cards).values({ id: crypto.randomUUID(), ...values });
      }
      ctx.invalidateQueries();
      return { ok: true, message: "Cartão salvo." };
    }
  }),
  setArchived: defineAction({
    description: "Arquiva ou desarquiva um cadastro, sem apagar o histórico vinculado.",
    request: object({
      kind: _enum(["account", "person", "category", "subcategory", "card", "goal"]),
      id: string2().min(1),
      archived: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const tables = {
        account: accounts,
        person: people,
        category: categories,
        subcategory: subcategories,
        card: cards,
        goal: goals
      };
      const table = tables[args.kind];
      await db.update(table).set({ archived: args.archived }).where(eq(table.id, args.id));
      ctx.invalidateQueries();
      return {
        ok: true,
        message: args.archived ? "Cadastro arquivado." : "Cadastro desarquivado."
      };
    }
  }),
  deleteRecord: defineAction({
    description: "Exclui um cadastro somente se não houver vínculos; com vínculos, recusa e orienta arquivar.",
    request: object({
      kind: _enum(["account", "person", "category", "subcategory", "card"]),
      id: string2().min(1)
    }),
    response: object({
      ok: boolean2(),
      message: string2(),
      linkCount: number2()
    }),
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const txs = state.transactions;
      let linkCount = 0;
      let linkLabel = "lançamentos vinculados";
      if (args.kind === "account") {
        linkCount = txs.filter((t) => t.accountId === args.id || t.destinationAccountId === args.id).length + state.cards.filter((c) => c.defaultAccountId === args.id).length + state.invoicePayments.filter((p) => p.accountId === args.id).length + state.recurrences.filter((r) => r.accountId === args.id).length + state.goals.filter((g) => g.accountId === args.id).length;
        linkLabel = "vínculos (lançamentos, cartões, pagamentos de fatura, recorrências ou metas)";
      } else if (args.kind === "person") {
        linkCount = txs.filter((t) => t.personId === args.id).length + state.recurrences.filter((r) => r.personId === args.id).length;
      } else if (args.kind === "category") {
        linkCount = txs.filter((t) => t.categoryId === args.id).length + state.subcategories.filter((s) => s.categoryId === args.id).length + state.budgets.filter((b) => b.categoryId === args.id).length + state.recurrences.filter((r) => r.categoryId === args.id).length;
        linkLabel = "vínculos (lançamentos, subcategorias, orçamentos ou recorrências)";
      } else if (args.kind === "subcategory") {
        linkCount = txs.filter((t) => t.subcategoryId === args.id).length + state.recurrences.filter((r) => r.subcategoryId === args.id).length;
      } else if (args.kind === "card") {
        linkCount = txs.filter((t) => t.cardId === args.id).length + state.invoicePayments.filter((p) => p.cardId === args.id).length + state.recurrences.filter((r) => r.cardId === args.id).length;
        linkLabel = "vínculos (compras, pagamentos de fatura ou recorrências)";
      }
      if (linkCount > 0) {
        return {
          ok: false,
          linkCount,
          message: `Não dá para excluir: há ${linkCount} ${linkLabel}. Arquive para tirar da lista sem apagar o histórico.`
        };
      }
      const tables = {
        account: accounts,
        person: people,
        category: categories,
        subcategory: subcategories,
        card: cards
      };
      const table = tables[args.kind];
      await db.delete(table).where(eq(table.id, args.id));
      ctx.invalidateQueries();
      return { ok: true, linkCount: 0, message: "Cadastro excluído." };
    }
  }),
  saveTransaction: defineAction({
    description: "Cria ou edita um lançamento (receita, despesa em conta ou transferência); editar item de grupo altera só ele, e compra no cartão existente mantém cartão e status derivado da fatura.",
    request: object({
      id: string2().nullable(),
      type: _enum(["receita", "despesa", "transferencia"]),
      description: string2().trim().min(1, "Informe a descrição.").max(120),
      amountCents: number2().int("O valor precisa ser em centavos inteiros.").refine((v) => v !== 0, "O valor precisa ser diferente de zero."),
      competenceDate: isoDate,
      dueDate: isoDate.nullable(),
      paymentDate: isoDate.nullable(),
      status: _enum(["pendente", "liquidado", "cancelado"]),
      personId: string2().nullable(),
      categoryId: string2().nullable(),
      subcategoryId: string2().nullable(),
      accountId: string2().nullable(),
      destinationAccountId: string2().nullable(),
      cardId: string2().nullable()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const fail = (message) => ({ ok: false, message });
      const existing = args.id ? state.transactions.find((t) => t.id === args.id) : undefined;
      if (args.id && !existing)
        return fail("Lançamento não encontrado.");
      const isCardEdit = Boolean(existing?.cardId);
      if (args.amountCents < 0 && !isCardEdit) {
        return fail("Valor negativo só vale como estorno em item de fatura já existente.");
      }
      if (!existing && args.cardId) {
        return fail("Compra no cartão se lança pela forma de pagamento Cartão de crédito, na nova despesa.");
      }
      if (isCardEdit && existing?.cardId) {
        const card = state.cards.find((c) => c.id === existing.cardId);
        if (card) {
          const available = card.limitCents - cardUsedLimitServer(state, card);
          const increase = args.amountCents - existing.amountCents;
          if (increase > available) {
            return fail(`O aumento passa do limite disponível do cartão (${formatBRLServer(available)}). Pague uma fatura antes ou reduza o valor.`);
          }
        }
      }
      if (existing && !existing.cardId && args.cardId) {
        return fail("Não dá para mover um lançamento de conta para o cartão nesta fase.");
      }
      if (existing?.groupId && args.type !== existing.type) {
        return fail("O tipo de um item de grupo não muda na edição. Exclua e lance de novo, se for o caso.");
      }
      const type = isCardEdit ? "despesa" : args.type;
      const status = isCardEdit && existing ? existing.status : args.status;
      let accountId = isCardEdit ? null : args.accountId;
      let destinationAccountId = isCardEdit ? null : args.destinationAccountId;
      let personId = args.personId;
      let categoryId = args.categoryId;
      let subcategoryId = args.subcategoryId;
      if (type === "transferencia") {
        if (!accountId)
          return fail("Escolha a conta de origem.");
        if (!destinationAccountId)
          return fail("Escolha a conta de destino.");
        if (accountId === destinationAccountId) {
          return fail("O destino precisa ser diferente da origem.");
        }
        personId = null;
        categoryId = null;
        subcategoryId = null;
      } else if (!isCardEdit && !accountId) {
        return fail(type === "receita" ? "Escolha a conta que recebe." : "Escolha a conta que paga.");
      }
      if (type !== "transferencia")
        destinationAccountId = null;
      if (isCardEdit)
        accountId = null;
      if (type === "receita") {
        categoryId = existing?.type === "receita" ? existing.categoryId : null;
        subcategoryId = existing?.type === "receita" ? existing.subcategoryId : null;
      }
      const accountIds = new Set(state.accounts.map((a) => a.id));
      if (accountId && !accountIds.has(accountId))
        return fail("Conta não encontrada.");
      if (destinationAccountId && !accountIds.has(destinationAccountId)) {
        return fail("Conta de destino não encontrada.");
      }
      if (personId && !state.people.some((p) => p.id === personId)) {
        return fail("Pessoa não encontrada.");
      }
      if (categoryId && !state.categories.some((c) => c.id === categoryId)) {
        return fail("Categoria não encontrada.");
      }
      if (subcategoryId) {
        const sub = state.subcategories.find((s) => s.id === subcategoryId);
        if (!sub)
          return fail("Subcategoria não encontrada.");
        if (sub.categoryId !== categoryId) {
          return fail("A subcategoria não pertence à categoria escolhida.");
        }
      }
      let paymentDate = args.paymentDate;
      if (status === "liquidado" && !isCardEdit && !paymentDate) {
        return fail("Informe a data de pagamento.");
      }
      if (status !== "liquidado")
        paymentDate = null;
      if (isCardEdit && existing)
        paymentDate = existing.paymentDate;
      let dueDate = args.dueDate;
      if (!isCardEdit && type !== "despesa" && status === "pendente") {
        dueDate = args.competenceDate;
      } else if (!isCardEdit && status === "liquidado" && existing) {
        dueDate = existing.dueDate;
      }
      const cardForEdit = existing?.cardId ? state.cards.find((c) => c.id === existing.cardId) : undefined;
      const values = {
        type,
        description: args.description,
        amountCents: args.amountCents,
        competenceDate: args.competenceDate,
        purchaseDate: existing?.purchaseDate ?? null,
        invoiceMonth: isCardEdit && existing && cardForEdit ? args.competenceDate === existing.competenceDate ? existing.invoiceMonth : invoiceMonthOfServer(cardForEdit, args.competenceDate) : null,
        dueDate,
        paymentDate,
        status,
        personId,
        categoryId,
        subcategoryId,
        accountId,
        destinationAccountId,
        cardId: existing?.cardId ?? null
      };
      if (existing) {
        await db.update(transactions).set(values).where(eq(transactions.id, existing.id));
        let invoiceNote = "";
        if (existing.cardId) {
          const card = state.cards.find((c) => c.id === existing.cardId);
          const hadPayment = card !== undefined && state.invoicePayments.some((p) => p.cardId === card.id && p.competenceMonth === txInvoiceMonthServer(card, existing));
          await syncCardPurchaseStatuses(ctx, existing.cardId);
          if (hadPayment) {
            invoiceNote = " A fatura já tinha pagamento e foi recalculada (total, restante e status).";
          }
        }
        const settledNow = existing.status === "pendente" && status === "liquidado" && !isCardEdit;
        const unsettledNow = existing.status === "liquidado" && status === "pendente" && !isCardEdit;
        await recordHistory(ctx, {
          kind: settledNow ? "liquidacao" : unsettledNow ? "liquidacao_desfeita" : "lancamento_editado",
          title: settledNow ? `Liquidado: ${args.description}` : unsettledNow ? `Liquidação desfeita: ${args.description}` : `Lançamento editado: ${args.description}`,
          detail: existing.groupId ? "Só este item do grupo foi alterado." : null,
          amountCents: args.amountCents,
          linkType: "transaction",
          linkId: existing.id
        });
        ctx.invalidateQueries();
        return {
          ok: true,
          message: (existing.groupId ? "Lançamento salvo. Só este item do grupo foi alterado." : "Lançamento salvo.") + invoiceNote
        };
      }
      const newId = crypto.randomUUID();
      await db.insert(transactions).values({
        id: newId,
        ...values,
        groupId: null,
        groupLabel: null,
        installmentNumber: null,
        installmentTotal: null
      });
      await recordHistory(ctx, {
        kind: "lancamento_criado",
        title: `${type === "receita" ? "Receita lançada" : type === "despesa" ? "Despesa lançada" : "Transferência lançada"}: ${args.description}`,
        detail: status === "liquidado" ? "Já liquidado." : "Pendente.",
        amountCents: args.amountCents,
        linkType: "transaction",
        linkId: newId
      });
      ctx.invalidateQueries();
      const label = type === "receita" ? "Receita lançada." : type === "despesa" ? "Despesa lançada." : "Transferência lançada. Ela não entra no resultado do mês.";
      return { ok: true, message: label };
    }
  }),
  deleteTransaction: defineAction({
    description: "Exclui um lançamento; em grupo (financiamento, parcelado), apaga só ele ou o grupo inteiro; em recorrência, apaga só a ocorrência, as futuras ou a série, conforme a escolha.",
    request: object({
      id: string2().min(1),
      scope: _enum(["single", "group", "future", "series"])
    }),
    response: object({
      ok: boolean2(),
      message: string2(),
      deletedCount: number2()
    }),
    async handler(ctx, args) {
      const db = ctx.db();
      const [target] = await db.select().from(transactions).where(eq(transactions.id, args.id));
      if (!target) {
        return { ok: false, deletedCount: 0, message: "Lançamento não encontrado." };
      }
      if (target.recurrenceId && (args.scope === "future" || args.scope === "series")) {
        const state = await loadState(ctx);
        const recurrence = state.recurrences.find((r) => r.id === target.recurrenceId);
        const occurrences = state.transactions.filter((tx) => tx.recurrenceId === target.recurrenceId);
        if (args.scope === "future") {
          const fromMonth = target.recurrenceMonth ?? target.competenceDate.slice(0, 7);
          const doomed = occurrences.filter((tx) => tx.status === "pendente" && (tx.recurrenceMonth ?? "") >= fromMonth);
          await deleteTransactionsByIds(ctx, doomed.map((tx) => tx.id));
          const prevMonth = shiftMonthKeyServer(fromMonth, -1);
          const [py = "1970", pm = "01"] = prevMonth.split("-");
          const endDate = `${prevMonth}-${clampDayServer(Number(py), Number(pm), 31).toString().padStart(2, "0")}`;
          await db.update(recurrences).set({ status: "encerrada", endDate }).where(eq(recurrences.id, target.recurrenceId));
          await recordHistory(ctx, {
            kind: "recorrencia_encerrada",
            title: `Recorrência encerrada: ${recurrence?.description ?? target.description}`,
            detail: `${doomed.length} ocorrência(s) futura(s) apagada(s) a partir de ${formatMonthServer(fromMonth)}; liquidadas mantidas.`,
            amountCents: recurrence?.amountCents ?? target.amountCents
          });
          ctx.invalidateQueries();
          return {
            ok: true,
            deletedCount: doomed.length,
            message: `Ocorrências futuras apagadas (${doomed.length}) e recorrência encerrada. O que já foi liquidado fica como está.`
          };
        }
        const doomed = occurrences.filter((tx) => tx.status === "pendente");
        const kept = occurrences.filter((tx) => tx.status !== "pendente");
        await deleteTransactionsByIds(ctx, doomed.map((tx) => tx.id));
        for (const tx of kept) {
          await db.update(transactions).set({ recurrenceId: null, recurrenceMonth: null }).where(eq(transactions.id, tx.id));
        }
        await db.delete(recurrenceExclusions).where(eq(recurrenceExclusions.recurrenceId, target.recurrenceId));
        await db.delete(recurrences).where(eq(recurrences.id, target.recurrenceId));
        await recordHistory(ctx, {
          kind: "recorrencia_excluida",
          title: `Recorrência excluída: ${recurrence?.description ?? target.description}`,
          detail: `${doomed.length} ocorrência(s) pendente(s) apagada(s); ${kept.length} liquidada(s) mantida(s) como lançamento comum.`,
          amountCents: recurrence?.amountCents ?? target.amountCents
        });
        ctx.invalidateQueries();
        return {
          ok: true,
          deletedCount: doomed.length,
          message: `Série excluída: ${doomed.length} ocorrência(s) pendente(s) apagada(s)${kept.length > 0 ? ` e ${kept.length} liquidada(s) mantida(s) como lançamento comum` : ""}.`
        };
      }
      const stateBefore = await loadState(ctx);
      const affectedCardIds = new Set;
      const collectCard = (cardId) => {
        if (cardId)
          affectedCardIds.add(cardId);
      };
      if (args.scope === "group" && target.groupId) {
        const group = await db.select().from(transactions).where(eq(transactions.groupId, target.groupId));
        for (const item of group)
          collectCard(item.cardId);
        const hadInvoicePayment = [...affectedCardIds].some((cardId) => stateBefore.invoicePayments.some((p) => p.cardId === cardId));
        const groupAttachments = [];
        for (const item of group) {
          groupAttachments.push(...await db.select().from(attachments).where(eq(attachments.linkId, item.id)));
          await db.delete(attachments).where(eq(attachments.linkId, item.id));
        }
        await db.delete(transactions).where(eq(transactions.groupId, target.groupId));
        for (const attachment of groupAttachments) {
          await ctx.blobs.delete(attachment.blobKey).catch(() => {
            return;
          });
        }
        for (const cardId of affectedCardIds) {
          await syncCardPurchaseStatuses(ctx, cardId);
        }
        await recordHistory(ctx, {
          kind: "lancamento_excluido",
          title: `Grupo excluído: ${target.groupLabel ?? target.description}`,
          detail: `${group.length} lançamentos apagados de uma vez.`,
          amountCents: group.reduce((sum, item) => sum + item.amountCents, 0)
        });
        ctx.invalidateQueries();
        return {
          ok: true,
          deletedCount: group.length,
          message: `Grupo inteiro excluído (${group.length} lançamentos). Saldo, fatura e limite foram recalculados.` + (hadInvoicePayment ? " Pagamento de fatura já feito acima do novo total aparece como crédito na fatura." : "")
        };
      }
      collectCard(target.cardId);
      if (target.recurrenceId && target.recurrenceMonth) {
        const existingExclusion = stateBefore.recurrences.find((r) => r.id === target.recurrenceId)?.excludedMonths.includes(target.recurrenceMonth);
        if (!existingExclusion) {
          await db.insert(recurrenceExclusions).values({
            id: crypto.randomUUID(),
            recurrenceId: target.recurrenceId,
            month: target.recurrenceMonth
          });
        }
      }
      const hadInvoicePayment = target.cardId !== null && stateBefore.invoicePayments.some((p) => p.cardId === target.cardId);
      const targetAttachments = await db.select().from(attachments).where(eq(attachments.linkId, target.id));
      await db.delete(attachments).where(eq(attachments.linkId, target.id));
      await db.delete(transactions).where(eq(transactions.id, target.id));
      for (const attachment of targetAttachments) {
        await ctx.blobs.delete(attachment.blobKey).catch(() => {
          return;
        });
      }
      for (const cardId of affectedCardIds) {
        await syncCardPurchaseStatuses(ctx, cardId);
      }
      await recordHistory(ctx, {
        kind: "lancamento_excluido",
        title: `Lançamento excluído: ${target.description}${target.installmentNumber && target.installmentTotal ? ` (parcela ${target.installmentNumber}/${target.installmentTotal})` : ""}`,
        detail: target.recurrenceId ? "Só esta ocorrência da recorrência foi apagada; ela não é recriada." : target.groupId ? "Só este item do grupo foi apagado." : null,
        amountCents: target.amountCents
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        deletedCount: 1,
        message: (target.recurrenceId ? "Só esta ocorrência foi excluída. A recorrência continua e esta não volta." : target.groupId ? "Só este lançamento foi excluído. Os demais mantêm a numeração original." : "Lançamento excluído.") + (hadInvoicePayment ? " A fatura foi recalculada; pagamento acima do novo total aparece como crédito." : "")
      };
    }
  }),
  createCardPurchase: defineAction({
    description: "Lança compra no cartão de crédito à vista ou parcelada pelo valor total, bloqueando acima do limite disponível.",
    request: object({
      description: string2().trim().min(1, "Informe a descrição.").max(120),
      totalCents: number2().int("O valor precisa ser em centavos inteiros.").positive("O valor total precisa ser maior que zero."),
      purchaseDate: isoDate,
      installmentCount: number2().int().min(1).max(36),
      cardId: string2().min(1),
      personId: string2().nullable(),
      categoryId: string2().nullable(),
      subcategoryId: string2().nullable()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const fail = (message) => ({ ok: false, message });
      const card = state.cards.find((c) => c.id === args.cardId);
      if (!card)
        return fail("Cartão não encontrado.");
      if (card.archived) {
        return fail("Este cartão está arquivado. Desarquive para lançar compras nele.");
      }
      const refError = referenceError(state, args);
      if (refError)
        return fail(refError);
      const available = card.limitCents - cardUsedLimitServer(state, card);
      if (args.totalCents > available) {
        return fail(`Compra bloqueada: o total (${formatBRLServer(args.totalCents)}) passa do limite disponível do ${card.name} (${formatBRLServer(available)} de ${formatBRLServer(card.limitCents)}). Pague uma fatura antes ou reduza o valor.`);
      }
      const count = args.installmentCount;
      const base = Math.floor(args.totalCents / count);
      const amounts = Array.from({ length: count }, (_, i) => i === count - 1 ? args.totalCents - base * (count - 1) : base);
      const firstMonth = invoiceMonthOfServer(card, args.purchaseDate);
      const purchaseDay = Number(args.purchaseDate.slice(8, 10));
      const groupId = count > 1 ? crypto.randomUUID() : null;
      const rows = amounts.map((amountCents, index) => {
        const month = shiftMonthKeyServer(firstMonth, index);
        const [y = "1970", m = "01"] = month.split("-");
        const closingDate = `${month}-${clampDayServer(Number(y), Number(m), card.closingDay).toString().padStart(2, "0")}`;
        const candidate = `${month}-${clampDayServer(Number(y), Number(m), purchaseDay).toString().padStart(2, "0")}`;
        const competenceDate = candidate >= closingDate ? addDaysServer(closingDate, -1) : candidate;
        return {
          id: crypto.randomUUID(),
          type: "despesa",
          description: args.description,
          amountCents,
          competenceDate,
          purchaseDate: args.purchaseDate,
          invoiceMonth: month,
          dueDate: invoiceDueDateServer(card, month),
          paymentDate: null,
          status: "pendente",
          personId: args.personId,
          categoryId: args.categoryId,
          subcategoryId: args.subcategoryId,
          accountId: null,
          destinationAccountId: null,
          cardId: card.id,
          groupId,
          groupLabel: count > 1 ? args.description : null,
          installmentNumber: count > 1 ? index + 1 : null,
          installmentTotal: count > 1 ? count : null
        };
      });
      const inserts = rows.map((row) => db.insert(transactions).values(row));
      const [firstInsert, ...restInserts] = inserts;
      if (firstInsert)
        await db.batch([firstInsert, ...restInserts]);
      await syncCardPurchaseStatuses(ctx, card.id);
      await recordHistory(ctx, {
        kind: "lancamento_criado",
        title: count === 1 ? `Compra no cartão lançada: ${args.description}` : `Compra parcelada no cartão lançada: ${args.description} (${count}x)`,
        detail: `${card.name} · fatura de ${formatMonthServer(firstMonth)}${count > 1 ? ` à de ${formatMonthServer(shiftMonthKeyServer(firstMonth, count - 1))}` : ""}.`,
        amountCents: args.totalCents,
        linkType: "transaction",
        linkId: rows[0]?.id ?? null,
        cardId: card.id,
        competenceMonth: firstMonth
      });
      ctx.invalidateQueries();
      const lastMonth = shiftMonthKeyServer(firstMonth, count - 1);
      const availableAfter = available - args.totalCents;
      return {
        ok: true,
        message: count === 1 ? `Compra lançada no ${card.name}: fatura de ${formatMonthServer(firstMonth)}, vence ${formatDateServer(invoiceDueDateServer(card, firstMonth))}. Limite disponível agora: ${formatBRLServer(availableAfter)}.` : `Compra parcelada lançada no ${card.name}: ${count}x, da fatura de ${formatMonthServer(firstMonth)} à de ${formatMonthServer(lastMonth)}. Limite disponível agora: ${formatBRLServer(availableAfter)}.`
      };
    }
  }),
  createFinancing: defineAction({
    description: "Cria um financiamento a partir do valor de cada parcela, com vencimentos mensais pendentes na conta de débito.",
    request: object({
      description: string2().trim().min(1, "Informe a descrição.").max(120),
      installmentCents: number2().int("O valor precisa ser em centavos inteiros.").positive("O valor da parcela precisa ser maior que zero."),
      installmentCount: number2().int().min(1).max(60),
      firstDueDate: isoDate,
      accountId: string2().min(1),
      personId: string2().nullable(),
      categoryId: string2().nullable(),
      subcategoryId: string2().nullable()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const fail = (message) => ({ ok: false, message });
      const account = state.accounts.find((a) => a.id === args.accountId);
      if (!account)
        return fail("Conta de débito não encontrada.");
      const refError = referenceError(state, args);
      if (refError)
        return fail(refError);
      const count = args.installmentCount;
      const groupId = count > 1 ? crypto.randomUUID() : null;
      const rows = Array.from({ length: count }, (_, index) => {
        const dueDate = addMonthsClampedServer(args.firstDueDate, index);
        return {
          id: crypto.randomUUID(),
          type: "despesa",
          description: args.description,
          amountCents: args.installmentCents,
          competenceDate: dueDate,
          dueDate,
          paymentDate: null,
          status: "pendente",
          personId: args.personId,
          categoryId: args.categoryId,
          subcategoryId: args.subcategoryId,
          accountId: account.id,
          destinationAccountId: null,
          cardId: null,
          groupId,
          groupLabel: count > 1 ? args.description : null,
          installmentNumber: count > 1 ? index + 1 : null,
          installmentTotal: count > 1 ? count : null
        };
      });
      const inserts = rows.map((row) => db.insert(transactions).values(row));
      const [firstInsert, ...restInserts] = inserts;
      if (firstInsert)
        await db.batch([firstInsert, ...restInserts]);
      await recordHistory(ctx, {
        kind: "lancamento_criado",
        title: `Financiamento lançado: ${args.description} (${count}x)`,
        detail: `Parcela de ${formatBRLServer(args.installmentCents)} · débito em ${account.name}.`,
        amountCents: args.installmentCents * count,
        linkType: "transaction",
        linkId: rows[0]?.id ?? null
      });
      ctx.invalidateQueries();
      const total = args.installmentCents * count;
      const lastDue = addMonthsClampedServer(args.firstDueDate, count - 1);
      return {
        ok: true,
        message: count === 1 ? `Financiamento lançado: 1 parcela de ${formatBRLServer(args.installmentCents)} vencendo ${formatDateServer(args.firstDueDate)} em ${account.name}.` : `Financiamento lançado: ${count}x de ${formatBRLServer(args.installmentCents)} (total ${formatBRLServer(total)}), de ${formatDateServer(args.firstDueDate)} a ${formatDateServer(lastDue)}, débito em ${account.name}.`
      };
    }
  }),
  anticipateInstallments: defineAction({
    description: "Antecipa parcelas futuras de uma compra parcelada no cartão para a fatura aberta (respeitando o fechamento e pulando fatura já paga), com desconto opcional distribuído entre elas; as parcelas saem dos meses futuros sem duplicar o gasto e ficam marcadas como antecipadas.",
    request: object({
      groupId: string2().min(1),
      count: number2().int().min(1).max(60),
      discountCents: number2().int().min(0).default(0),
      today: isoDate
    }),
    response: okResponse,
    async handler(ctx, args) {
      const state = await loadState(ctx);
      const group = state.transactions.filter((tx) => tx.groupId === args.groupId);
      const anchor = group.find((tx) => tx.cardId);
      if (!anchor?.cardId) {
        return { ok: false, message: "Compra parcelada no cartão não encontrada." };
      }
      const card = state.cards.find((c) => c.id === anchor.cardId);
      if (!card)
        return { ok: false, message: "Cartão não encontrado." };
      if (card.archived) {
        return { ok: false, message: "Cartão arquivado não recebe antecipação." };
      }
      let targetMonth = invoiceMonthOfServer(card, args.today);
      for (let guard = 0;guard < 36; guard += 1) {
        const totals = invoiceTotalsServer(state, card, targetMonth);
        if (!(totals.totalCents > 0 && totals.remainingCents === 0))
          break;
        targetMonth = shiftMonthKeyServer(targetMonth, 1);
      }
      const eligible = group.filter((tx) => tx.cardId === card.id && tx.type === "despesa" && tx.status === "pendente" && tx.amountCents > 0 && !tx.anticipationId && txInvoiceMonthServer(card, tx) > targetMonth).slice().sort((a, b) => (a.installmentNumber ?? 0) - (b.installmentNumber ?? 0) || txInvoiceMonthServer(card, a).localeCompare(txInvoiceMonthServer(card, b)));
      if (eligible.length === 0) {
        return {
          ok: false,
          message: "Não há parcelas futuras pendentes para antecipar nesta compra (parcela já paga ou já na fatura aberta não antecipa)."
        };
      }
      const selected = eligible.slice(0, args.count);
      const originalTotal = selected.reduce((sum, tx) => sum + tx.amountCents, 0);
      if (args.discountCents > originalTotal) {
        return {
          ok: false,
          message: `O desconto não pode passar do total das parcelas (${formatBRLServer(originalTotal)}).`
        };
      }
      const amounts = selected.map((tx) => Math.max(0, tx.amountCents - Math.floor(args.discountCents * tx.amountCents / originalTotal)));
      let remaining = originalTotal - args.discountCents - amounts.reduce((sum, value) => sum + value, 0);
      for (let i = amounts.length - 1;i >= 0 && remaining !== 0; i -= 1) {
        const current = amounts[i] ?? 0;
        const adjusted = Math.max(0, current + remaining);
        remaining -= adjusted - current;
        amounts[i] = adjusted;
      }
      const anticipationId = crypto.randomUUID();
      const db = ctx.db();
      const updates = selected.map((tx, index) => {
        const day = Math.min(Number((tx.purchaseDate ?? tx.competenceDate).slice(8, 10)), clampDayServer(Number(targetMonth.slice(0, 4)), Number(targetMonth.slice(5, 7)), card.closingDay) - 1);
        const competenceDate = `${targetMonth}-${Math.max(1, day).toString().padStart(2, "0")}`;
        return db.update(transactions).set({
          amountCents: amounts[index] ?? tx.amountCents,
          competenceDate,
          invoiceMonth: targetMonth,
          dueDate: invoiceDueDateServer(card, targetMonth),
          anticipationId,
          anticipatedFromMonth: txInvoiceMonthServer(card, tx),
          anticipatedFromDate: tx.competenceDate,
          anticipatedOriginalAmountCents: tx.amountCents
        }).where(eq(transactions.id, tx.id));
      });
      const [first, ...rest] = updates;
      if (first)
        await db.batch([first, ...rest]);
      await syncCardPurchaseStatuses(ctx, card.id);
      const finalTotal = originalTotal - args.discountCents;
      const label = anchor.groupLabel ?? anchor.description;
      await recordHistory(ctx, {
        kind: "antecipacao_parcelas",
        title: `Parcelas antecipadas: ${label}`,
        detail: `${selected.length} parcela(s) (${selected.map((tx) => `${tx.installmentNumber ?? "?"}/${tx.installmentTotal ?? "?"}`).join(", ")}) saíram das faturas futuras e entraram na fatura de ${formatMonthServer(targetMonth)} do ${card.name}. Total original ${formatBRLServer(originalTotal)}${args.discountCents > 0 ? `, desconto de ${formatBRLServer(args.discountCents)}` : ""}, entrou ${formatBRLServer(finalTotal)}.`,
        amountCents: finalTotal,
        linkType: "anticipation",
        linkId: anticipationId,
        cardId: card.id,
        competenceMonth: targetMonth
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        anticipationId,
        message: `${selected.length} parcela(s) de “${label}” antecipada(s) para a fatura de ${formatMonthServer(targetMonth)} do ${card.name}: entrou ${formatBRLServer(finalTotal)}${args.discountCents > 0 ? ` (desconto de ${formatBRLServer(args.discountCents)})` : ""} e elas saíram dos meses futuros.`
      };
    }
  }),
  undoAnticipation: defineAction({
    description: "Desfaz uma antecipação de parcelas: cada parcela volta à fatura e ao valor originais.",
    request: object({ anticipationId: string2().min(1) }),
    response: okResponse,
    async handler(ctx, args) {
      const state = await loadState(ctx);
      const items = state.transactions.filter((tx) => tx.anticipationId === args.anticipationId);
      if (items.length === 0) {
        return {
          ok: false,
          message: "Antecipação não encontrada (talvez já desfeita)."
        };
      }
      const db = ctx.db();
      const updates = items.map((tx) => {
        const card = state.cards.find((c) => c.id === tx.cardId);
        const originalMonth = tx.anticipatedFromMonth ?? tx.invoiceMonth;
        return db.update(transactions).set({
          amountCents: tx.anticipatedOriginalAmountCents ?? tx.amountCents,
          competenceDate: tx.anticipatedFromDate ?? tx.competenceDate,
          invoiceMonth: originalMonth,
          dueDate: card && originalMonth ? invoiceDueDateServer(card, originalMonth) : tx.dueDate,
          anticipationId: null,
          anticipatedFromMonth: null,
          anticipatedFromDate: null,
          anticipatedOriginalAmountCents: null
        }).where(eq(transactions.id, tx.id));
      });
      const [first, ...rest] = updates;
      if (first)
        await db.batch([first, ...rest]);
      const cardIds = [...new Set(items.map((tx) => tx.cardId).filter(Boolean))];
      for (const cardId of cardIds) {
        if (cardId)
          await syncCardPurchaseStatuses(ctx, cardId);
      }
      const label = items[0]?.groupLabel ?? items[0]?.description ?? "";
      await recordHistory(ctx, {
        kind: "antecipacao_desfeita",
        title: `Antecipação desfeita: ${label}`,
        detail: `${items.length} parcela(s) voltaram às faturas e valores originais.`,
        amountCents: items.reduce((sum, tx) => sum + (tx.anticipatedOriginalAmountCents ?? tx.amountCents), 0),
        linkType: "anticipation",
        linkId: args.anticipationId,
        cardId: items[0]?.cardId ?? null,
        competenceMonth: items[0]?.invoiceMonth ?? null
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `Antecipação desfeita: ${items.length} parcela(s) de “${label}” voltaram aos meses e valores originais.`
      };
    }
  }),
  payInvoice: defineAction({
    description: "Paga total ou parcialmente a fatura de um cartão a partir de uma conta, sem criar despesa nova.",
    request: object({
      cardId: string2().min(1),
      competenceMonth: string2().regex(/^\d{4}-\d{2}$/, "Informe o mês da fatura.").refine((value) => {
        const month = Number(value.slice(5, 7));
        return month >= 1 && month <= 12;
      }, "Informe o mês da fatura."),
      amountCents: number2().int("O valor precisa ser em centavos inteiros.").positive("O pagamento precisa ser maior que zero."),
      paymentDate: isoDate,
      accountId: string2().min(1)
    }),
    response: object({
      ok: boolean2(),
      message: string2(),
      paymentId: string2().nullable()
    }),
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const fail = (message) => ({ ok: false, message, paymentId: null });
      const card = state.cards.find((c) => c.id === args.cardId);
      if (!card)
        return fail("Cartão não encontrado.");
      const account = state.accounts.find((a) => a.id === args.accountId);
      if (!account)
        return fail("Conta não encontrada.");
      const totals = invoiceTotalsServer(state, card, args.competenceMonth);
      if (totals.remainingCents <= 0) {
        return fail(totals.creditCents > 0 ? `Esta fatura já está paga e ainda tem crédito de ${formatBRLServer(totals.creditCents)}. Nada a pagar.` : "Esta fatura já está paga. Nada a pagar.");
      }
      if (args.amountCents > totals.remainingCents) {
        return fail(`O pagamento (${formatBRLServer(args.amountCents)}) passa do restante da fatura (${formatBRLServer(totals.remainingCents)}).`);
      }
      const paymentId = crypto.randomUUID();
      await db.insert(invoicePayments).values({
        id: paymentId,
        cardId: card.id,
        competenceMonth: args.competenceMonth,
        amountCents: args.amountCents,
        paymentDate: args.paymentDate,
        accountId: account.id
      });
      await syncCardPurchaseStatuses(ctx, card.id);
      const remainingAfter = totals.remainingCents - args.amountCents;
      await recordHistory(ctx, {
        kind: "fatura_paga",
        title: remainingAfter === 0 ? `Fatura paga: ${card.name} · ${formatMonthServer(args.competenceMonth)}` : `Pagamento parcial de fatura: ${card.name} · ${formatMonthServer(args.competenceMonth)}`,
        detail: `Por ${account.name} em ${formatDateServer(args.paymentDate)}${remainingAfter > 0 ? ` · restam ${formatBRLServer(remainingAfter)}` : ""}.`,
        amountCents: args.amountCents,
        linkType: "invoice_payment",
        linkId: paymentId,
        cardId: card.id,
        competenceMonth: args.competenceMonth
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        paymentId,
        message: remainingAfter === 0 ? `Fatura de ${formatMonthServer(args.competenceMonth)} do ${card.name} paga por ${account.name}. O saldo da conta baixou uma vez; nenhuma despesa nova foi criada.` : `Pagamento parcial registrado: restam ${formatBRLServer(remainingAfter)} na fatura de ${formatMonthServer(args.competenceMonth)} do ${card.name}. O limite foi liberado na mesma medida.`
      };
    }
  }),
  undoInvoicePayment: defineAction({
    description: "Desfaz um pagamento específico de fatura, recalculando conta, restante e limite.",
    request: object({ id: string2().min(1) }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const payment = state.invoicePayments.find((p) => p.id === args.id);
      if (!payment)
        return { ok: false, message: "Pagamento não encontrado." };
      const card = state.cards.find((c) => c.id === payment.cardId);
      const paymentAttachments = await db.select().from(attachments).where(eq(attachments.linkId, payment.id));
      await db.delete(attachments).where(eq(attachments.linkId, payment.id));
      await db.delete(invoicePayments).where(eq(invoicePayments.id, payment.id));
      for (const attachment of paymentAttachments) {
        await ctx.blobs.delete(attachment.blobKey).catch(() => {
          return;
        });
      }
      await syncCardPurchaseStatuses(ctx, payment.cardId);
      await recordHistory(ctx, {
        kind: "pagamento_desfeito",
        title: `Pagamento de fatura desfeito${card ? `: ${card.name}` : ""} · ${formatMonthServer(payment.competenceMonth)}`,
        detail: "Conta, restante da fatura e limite recalculados.",
        amountCents: payment.amountCents,
        cardId: payment.cardId,
        competenceMonth: payment.competenceMonth
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `Pagamento de ${formatBRLServer(payment.amountCents)} da fatura de ${formatMonthServer(payment.competenceMonth)}${card ? ` do ${card.name}` : ""} desfeito. Conta, restante e limite foram recalculados.`
      };
    }
  }),
  unsettleTransaction: defineAction({
    description: "Desfaz a liquidação de uma despesa, receita, transferência ou parcela de financiamento, voltando para pendente.",
    request: object({ id: string2().min(1) }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const tx = state.transactions.find((t) => t.id === args.id);
      if (!tx)
        return { ok: false, message: "Lançamento não encontrado." };
      if (tx.cardId) {
        return {
          ok: false,
          message: "Compra no cartão liquida pelo pagamento da fatura. Para desfazer, desfaça o pagamento na tela de faturas."
        };
      }
      if (tx.status !== "liquidado") {
        return { ok: false, message: "Este lançamento não está liquidado." };
      }
      await db.update(transactions).set({
        status: "pendente",
        paymentDate: null,
        dueDate: tx.dueDate ?? tx.competenceDate
      }).where(eq(transactions.id, tx.id));
      await recordHistory(ctx, {
        kind: "liquidacao_desfeita",
        title: `Liquidação desfeita: ${tx.description}${tx.installmentNumber && tx.installmentTotal ? ` (parcela ${tx.installmentNumber}/${tx.installmentTotal})` : ""}`,
        detail: "Voltou para pendente.",
        amountCents: tx.amountCents,
        linkType: "transaction",
        linkId: tx.id
      });
      ctx.invalidateQueries();
      const label = tx.installmentNumber && tx.installmentTotal ? `Parcela ${tx.installmentNumber}/${tx.installmentTotal} de “${tx.groupLabel ?? tx.description}”` : `“${tx.description}”`;
      return {
        ok: true,
        message: `${label} voltou para pendente. Saldo real e previsto foram recalculados.`
      };
    }
  }),
  saveBudget: defineAction({
    description: "Define ou edita a meta mensal de orçamento de uma categoria (centavos inteiros).",
    request: object({
      categoryId: string2().min(1),
      month: monthField,
      limitCents: number2().int("A meta precisa ser em centavos inteiros.").min(0, "A meta não pode ser negativa.")
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const category = state.categories.find((c) => c.id === args.categoryId);
      if (!category)
        return { ok: false, message: "Categoria não encontrada." };
      const existing = state.budgets.find((b) => b.categoryId === args.categoryId && b.month === args.month);
      if (existing) {
        await db.update(budgets).set({ limitCents: args.limitCents }).where(eq(budgets.id, existing.id));
      } else {
        await db.insert(budgets).values({
          id: crypto.randomUUID(),
          categoryId: args.categoryId,
          month: args.month,
          limitCents: args.limitCents
        });
      }
      await recordHistory(ctx, {
        kind: "orcamento_alterado",
        title: `Orçamento ${existing ? "alterado" : "definido"}: ${category.name} · ${formatMonthServer(args.month)}`,
        detail: existing ? `Meta de ${formatBRLServer(existing.limitCents)} para ${formatBRLServer(args.limitCents)}.` : `Meta de ${formatBRLServer(args.limitCents)}.`,
        amountCents: args.limitCents,
        linkType: "budget",
        linkId: args.categoryId,
        competenceMonth: args.month
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `Meta de ${category.name} em ${formatMonthServer(args.month)}: ${formatBRLServer(args.limitCents)}.`
      };
    }
  }),
  deleteBudget: defineAction({
    description: "Remove a meta mensal de orçamento de uma categoria.",
    request: object({ categoryId: string2().min(1), month: monthField }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const existing = state.budgets.find((b) => b.categoryId === args.categoryId && b.month === args.month);
      if (!existing)
        return { ok: false, message: "Meta não encontrada." };
      const category = state.categories.find((c) => c.id === args.categoryId);
      await db.delete(budgets).where(eq(budgets.id, existing.id));
      const inherited = state.budgets.filter((b) => b.categoryId === args.categoryId && b.month < args.month).sort((a, b) => b.month.localeCompare(a.month))[0];
      await recordHistory(ctx, {
        kind: "orcamento_alterado",
        title: `Orçamento removido: ${category?.name ?? "categoria"} · ${formatMonthServer(args.month)}`,
        detail: inherited ? `Meta própria era ${formatBRLServer(existing.limitCents)}; volta a herdar ${formatBRLServer(inherited.limitCents)} de ${formatMonthServer(inherited.month)}.` : `Meta era ${formatBRLServer(existing.limitCents)}.`,
        amountCents: existing.limitCents,
        linkType: "budget",
        linkId: args.categoryId,
        competenceMonth: args.month
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: inherited ? `Meta própria removida. ${category?.name ?? "A categoria"} volta a herdar ${formatBRLServer(inherited.limitCents)} de ${formatMonthServer(inherited.month)}.` : "Meta removida. A categoria fica como “sem orçamento”."
      };
    }
  }),
  copyBudgets: defineAction({
    description: "Copia as metas de orçamento de um mês para outro, só as que faltam ou substituindo as existentes.",
    request: object({
      fromMonth: monthField,
      toMonth: monthField,
      overwrite: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      if (args.fromMonth === args.toMonth) {
        return { ok: false, message: "O mês de origem e o de destino são o mesmo." };
      }
      const db = ctx.db();
      const state = await loadState(ctx);
      const sourceByCategory = new Map;
      for (const budget of state.budgets) {
        if (budget.month > args.fromMonth)
          continue;
        const current = sourceByCategory.get(budget.categoryId);
        if (!current || budget.month > current.month) {
          sourceByCategory.set(budget.categoryId, budget);
        }
      }
      const source = [...sourceByCategory.values()];
      if (source.length === 0) {
        return {
          ok: false,
          message: `Não há metas vigentes em ${formatMonthServer(args.fromMonth)} para copiar.`
        };
      }
      const targetByCategory = new Map(state.budgets.filter((b) => b.month === args.toMonth).map((b) => [b.categoryId, b]));
      let created = 0;
      let replaced = 0;
      let kept = 0;
      const statements = [];
      for (const budget of source) {
        const existing = targetByCategory.get(budget.categoryId);
        if (!existing) {
          created += 1;
          statements.push(db.insert(budgets).values({
            id: crypto.randomUUID(),
            categoryId: budget.categoryId,
            month: args.toMonth,
            limitCents: budget.limitCents
          }));
        } else if (args.overwrite) {
          replaced += 1;
          statements.push(db.update(budgets).set({ limitCents: budget.limitCents }).where(eq(budgets.id, existing.id)));
        } else {
          kept += 1;
        }
      }
      const [first, ...rest] = statements;
      if (first)
        await db.batch([first, ...rest]);
      await recordHistory(ctx, {
        kind: "orcamento_alterado",
        title: `Orçamento copiado de ${formatMonthServer(args.fromMonth)} para ${formatMonthServer(args.toMonth)}`,
        detail: `${created} meta(s) criada(s), ${replaced} substituída(s), ${kept} mantida(s).`,
        competenceMonth: args.toMonth
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `Metas copiadas para ${formatMonthServer(args.toMonth)}: ${created} criada(s), ${replaced} substituída(s)${kept > 0 ? `, ${kept} mantida(s) como estavam` : ""}.`
      };
    }
  }),
  attachFile: defineAction({
    description: "Anexa ou substitui o comprovante (imagem ou PDF, até 5 MB) de um lançamento ou de um pagamento de fatura. Sempre opcional.",
    request: object({
      linkType: _enum(["transaction", "invoice_payment"]),
      linkId: string2().min(1),
      fileName: string2().trim().min(1).max(160),
      mimeType: string2().max(80),
      dataBase64: string2().min(1).max(7500000)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const target = args.linkType === "transaction" ? state.transactions.find((t) => t.id === args.linkId) : state.invoicePayments.find((p) => p.id === args.linkId);
      if (!target) {
        return {
          ok: false,
          message: args.linkType === "transaction" ? "Lançamento não encontrado." : "Pagamento de fatura não encontrado."
        };
      }
      const checked = checkAttachmentBytes(args.mimeType, args.dataBase64);
      if (!checked.ok)
        return { ok: false, message: checked.message };
      const existing = await db.select().from(attachments).where(eq(attachments.linkId, args.linkId));
      const replaced = existing.some((a) => a.linkType === args.linkType);
      const attachmentId = crypto.randomUUID();
      const blobKey = `attachments/${attachmentId}`;
      await ctx.blobs.put(blobKey, checked.bytes, { contentType: args.mimeType });
      for (const old of existing.filter((a) => a.linkType === args.linkType)) {
        await db.delete(attachments).where(eq(attachments.id, old.id));
        await ctx.blobs.delete(old.blobKey).catch(() => {
          return;
        });
      }
      await db.insert(attachments).values({
        id: attachmentId,
        linkType: args.linkType,
        linkId: args.linkId,
        blobKey,
        fileName: args.fileName,
        mimeType: args.mimeType,
        sizeBytes: checked.bytes.byteLength
      });
      await recordHistory(ctx, {
        kind: "comprovante",
        title: `Comprovante ${replaced ? "substituído" : "anexado"}: ${args.fileName}`,
        detail: args.linkType === "transaction" ? "Vinculado a um lançamento." : "Vinculado a um pagamento de fatura.",
        linkType: args.linkType,
        linkId: args.linkId
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: replaced ? "Comprovante substituído." : "Comprovante anexado."
      };
    }
  }),
  removeAttachment: defineAction({
    description: "Remove o comprovante de um lançamento ou de um pagamento de fatura.",
    request: object({ id: string2().min(1) }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const [attachment] = await db.select().from(attachments).where(eq(attachments.id, args.id));
      if (!attachment)
        return { ok: false, message: "Comprovante não encontrado." };
      await db.delete(attachments).where(eq(attachments.id, attachment.id));
      await ctx.blobs.delete(attachment.blobKey).catch(() => {
        return;
      });
      await recordHistory(ctx, {
        kind: "comprovante",
        title: `Comprovante removido: ${attachment.fileName}`,
        linkType: attachment.linkType,
        linkId: attachment.linkId
      });
      ctx.invalidateQueries();
      return { ok: true, message: "Comprovante removido." };
    }
  }),
  exportData: defineAction({
    description: "Devolve todos os dados para montar o arquivo de backup da v2 e registra a exportação no histórico.",
    request: object({}),
    response: object({
      ok: boolean2(),
      message: string2(),
      state: stateResponse
    }),
    async handler(ctx) {
      await recordHistory(ctx, {
        kind: "backup_exportado",
        title: "Backup exportado",
        detail: "Arquivo JSON da v2 com todos os dados e comprovantes."
      });
      const state = await loadState(ctx, { fullHistory: true });
      ctx.invalidateQueries();
      return { ok: true, message: "Backup gerado.", state };
    }
  }),
  importBackup: defineAction({
    description: "Importa um backup já analisado (v2 ou convertido da v1) substituindo todos os dados, ou mescla um catálogo de categorias por nome sem apagar nada; revalida esquema e referências antes de gravar.",
    request: object({
      source: _enum(["v2", "v1", "catalogo"]),
      data: backupDataSchema
    }),
    response: okResponse,
    async handler(ctx, args) {
      const errors = validateImportData(args.data);
      if (errors.length > 0) {
        return {
          ok: false,
          message: `Importação recusada, nada foi alterado: ${errors.slice(0, 3).join(" ")}`
        };
      }
      const db = ctx.db();
      const oldAttachments = await db.select().from(attachments);
      const data = args.data;
      const now = new Date;
      const at = (value, index) => {
        const parsed = value ? new Date(value) : now;
        const base = Number.isNaN(parsed.getTime()) ? now : parsed;
        return new Date(base.getTime() + index);
      };
      if (args.source === "catalogo") {
        const hasOtherData = data.accounts.length > 0 || data.people.length > 0 || data.cards.length > 0 || data.transactions.length > 0 || data.invoicePayments.length > 0 || data.budgets.length > 0 || data.history.length > 0 || data.attachments.length > 0 || data.recurrences.length > 0 || data.goals.length > 0 || data.goalMovements.length > 0 || data.learnedDescriptions.length > 0;
        if (hasOtherData || data.categories.length === 0) {
          return {
            ok: false,
            message: "Importação recusada, nada foi alterado: catálogo de categorias só pode trazer categorias e subcategorias."
          };
        }
        const [existingCategories, existingSubcategories] = await Promise.all([
          db.select().from(categories),
          db.select().from(subcategories)
        ]);
        const plan = planCategoryCatalogMerge(existingCategories, existingSubcategories, data);
        const statements = [];
        for (let i = 0;i < plan.categoriesToInsert.length; i += 50) {
          statements.push(db.insert(categories).values(plan.categoriesToInsert.slice(i, i + 50).map((category, offset) => ({
            ...category,
            createdAt: at(category.createdAt, i + offset)
          }))));
        }
        for (let i = 0;i < plan.subcategoriesToInsert.length; i += 50) {
          statements.push(db.insert(subcategories).values(plan.subcategoriesToInsert.slice(i, i + 50).map((sub, offset) => ({
            ...sub,
            createdAt: at(sub.createdAt, i + offset)
          }))));
        }
        const [firstStatement, ...restStatements] = statements;
        if (firstStatement)
          await db.batch([firstStatement, ...restStatements]);
        await recordHistory(ctx, {
          kind: "catalogo_categorias_importado",
          title: "Catálogo de categorias importado",
          detail: `${plan.categoriesToInsert.length} categoria(s) e ${plan.subcategoriesToInsert.length} subcategoria(s) criada(s); ${plan.existingCategories} categoria(s) e ${plan.existingSubcategories} subcategoria(s) já existiam. Nenhum dado foi apagado.`
        });
        ctx.invalidateQueries();
        return {
          ok: true,
          message: `Catálogo mesclado: ${plan.categoriesToInsert.length} categoria(s) e ${plan.subcategoriesToInsert.length} subcategoria(s) nova(s); ${plan.existingCategories} categoria(s) e ${plan.existingSubcategories} subcategoria(s) já existiam. Nenhum dado foi apagado.`
        };
      }
      const newBlobKeys = [];
      try {
        for (const attachment of data.attachments) {
          const checked = checkAttachmentBytes(attachment.mimeType, attachment.dataBase64);
          if (!checked.ok)
            throw new Error(checked.message);
          const blobKey = `attachments/${attachment.id}`;
          await ctx.blobs.put(blobKey, checked.bytes, {
            contentType: attachment.mimeType
          });
          newBlobKeys.push(blobKey);
        }
      } catch (error) {
        for (const key of newBlobKeys) {
          await ctx.blobs.delete(key).catch(() => {
            return;
          });
        }
        return {
          ok: false,
          message: `Importação recusada, nada foi alterado: ${error instanceof Error ? error.message : "falha ao gravar comprovante."}`
        };
      }
      const statements = [
        db.delete(historyEvents),
        db.delete(attachments),
        db.delete(notificationDismissals),
        db.delete(learnedDescriptions),
        db.delete(goalMovements),
        db.delete(goals),
        db.delete(recurrenceExclusions),
        db.delete(recurrences),
        db.delete(budgets),
        db.delete(invoicePayments),
        db.delete(transactions),
        db.delete(cards),
        db.delete(subcategories),
        db.delete(categories),
        db.delete(people),
        db.delete(accounts),
        db.delete(settings),
        db.insert(settings).values([
          { key: "schema_version", value: SCHEMA_VERSION },
          {
            key: "notification_settings",
            value: JSON.stringify(data.notificationSettings)
          },
          ...data.seededExample ? [{ key: "seeded_example", value: "importado" }] : []
        ])
      ];
      const pushInserts = (table, rows) => {
        for (let i = 0;i < rows.length; i += 50) {
          statements.push(db.insert(table).values(rows.slice(i, i + 50)));
        }
      };
      pushInserts(accounts, data.accounts.map((a, i) => ({ ...a, createdAt: at(a.createdAt, i) })));
      pushInserts(people, data.people.map((p, i) => ({ ...p, createdAt: at(p.createdAt, i) })));
      pushInserts(categories, data.categories.map((c, i) => ({ ...c, createdAt: at(c.createdAt, i) })));
      pushInserts(subcategories, data.subcategories.map((s, i) => ({ ...s, createdAt: at(s.createdAt, i) })));
      pushInserts(cards, data.cards.map((c, i) => ({ ...c, createdAt: at(c.createdAt, i) })));
      pushInserts(transactions, data.transactions.map((t, i) => ({
        ...t,
        purchaseDate: t.purchaseDate ?? null,
        invoiceMonth: t.invoiceMonth ?? null,
        recurrenceId: t.recurrenceId ?? null,
        recurrenceMonth: t.recurrenceMonth ?? null,
        importBatchId: t.importBatchId ?? null,
        anticipationId: t.anticipationId ?? null,
        anticipatedFromMonth: t.anticipatedFromMonth ?? null,
        anticipatedFromDate: t.anticipatedFromDate ?? null,
        anticipatedOriginalAmountCents: t.anticipatedOriginalAmountCents ?? null,
        createdAt: at(t.createdAt, i)
      })));
      pushInserts(invoicePayments, data.invoicePayments.map((p, i) => ({ ...p, createdAt: at(p.createdAt, i) })));
      pushInserts(budgets, data.budgets.map((b, i) => ({ ...b, createdAt: at(b.createdAt, i) })));
      pushInserts(attachments, data.attachments.map((a, i) => ({
        id: a.id,
        linkType: a.linkType,
        linkId: a.linkId,
        blobKey: `attachments/${a.id}`,
        fileName: a.fileName,
        mimeType: a.mimeType,
        sizeBytes: a.sizeBytes,
        createdAt: at(a.createdAt, i)
      })));
      pushInserts(historyEvents, data.history.map((h, i) => ({ ...h, createdAt: at(h.createdAt, i) })));
      pushInserts(recurrences, data.recurrences.map((r, i) => {
        const { excludedMonths: _excluded, ...rest } = r;
        return { ...rest, createdAt: at(r.createdAt, i) };
      }));
      pushInserts(recurrenceExclusions, data.recurrences.flatMap((r) => r.excludedMonths.map((month) => ({
        id: crypto.randomUUID(),
        recurrenceId: r.id,
        month,
        createdAt: now
      }))));
      pushInserts(goals, data.goals.map((g, i) => ({ ...g, createdAt: at(g.createdAt, i) })));
      pushInserts(goalMovements, data.goalMovements.map((m, i) => ({ ...m, createdAt: at(m.createdAt, i) })));
      pushInserts(learnedDescriptions, [...new Map(data.learnedDescriptions.map((entry) => [entry.normalized, entry])).values()].map((entry, i) => ({ ...entry, createdAt: at(entry.createdAt, i) })));
      pushInserts(notificationDismissals, [...new Set(data.dismissedNotices)].map((noticeKey) => ({
        id: crypto.randomUUID(),
        noticeKey,
        createdAt: now
      })));
      const [firstStatement, ...restStatements] = statements;
      if (firstStatement)
        await db.batch([firstStatement, ...restStatements]);
      for (const old of oldAttachments) {
        if (!newBlobKeys.includes(old.blobKey)) {
          await ctx.blobs.delete(old.blobKey).catch(() => {
            return;
          });
        }
      }
      for (const card of data.cards) {
        await syncCardPurchaseStatuses(ctx, card.id);
      }
      await recordHistory(ctx, {
        kind: "backup_importado",
        title: args.source === "v1" ? "Backup da v1 importado" : "Backup da v2 importado",
        detail: `${data.transactions.length} lançamento(s), ${data.accounts.length} conta(s), ${data.cards.length} cartão(ões), ${data.budgets.length} orçamento(s), ${data.recurrences.length} recorrência(s), ${data.goals.length} meta(s), ${data.attachments.length} comprovante(s). Dados anteriores substituídos.`
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `Importação concluída: ${data.transactions.length} lançamento(s), ${data.people.length} pessoa(s), ${data.categories.length} categoria(s), ${data.cards.length} cartão(ões), ${data.budgets.length} orçamento(s), ${data.recurrences.length} recorrência(s) e ${data.goals.length} meta(s). Confira saldos, faturas e limite.`
      };
    }
  }),
  saveLearnedDescription: defineAction({
    description: "Salva uma descrição na lista de reconhecidas do importador de PDF: item com esse nome não cai mais no grupo duvidoso só pela descrição, em fatura ou extrato.",
    request: object({
      label: string2().trim().min(1, "Informe o nome.").max(120)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const label = cleanLearnedLabelServer(args.label);
      const normalized = learnedDescriptionKeyServer(args.label);
      if (!label || !normalized) {
        return { ok: false, message: "Informe um nome válido para reconhecer." };
      }
      const db = ctx.db();
      const existing = await db.select().from(learnedDescriptions);
      if (existing.some((entry) => entry.normalized === normalized)) {
        return { ok: true, message: `“${label}” já está nas descrições reconhecidas.` };
      }
      await db.insert(learnedDescriptions).values({
        id: crypto.randomUUID(),
        label,
        normalized,
        createdAt: new Date
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `“${label}” salvo: o importador reconhece esse nome nas próximas faturas.`
      };
    }
  }),
  deleteLearnedDescription: defineAction({
    description: "Remove uma descrição da lista de reconhecidas do importador de PDF; ela volta a poder cair no grupo duvidoso da prévia.",
    request: object({ id: string2().min(1) }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const existing = await db.select().from(learnedDescriptions);
      const entry = existing.find((item) => item.id === args.id);
      if (!entry)
        return { ok: false, message: "Descrição reconhecida não encontrada." };
      await db.delete(learnedDescriptions).where(eq(learnedDescriptions.id, args.id));
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `“${entry.label}” removido das descrições reconhecidas.`
      };
    }
  }),
  importPdfBatch: defineAction({
    description: "Grava o lote confirmado na prévia de importação de PDF: extrato vira receitas/despesas pagas na conta; fatura entra inteira na fatura do documento (mês informado), com a data da compra registrada, estorno negativo e parcelas futuras dos parcelados geradas nas faturas seguintes quando autorizado na prévia. Atômico, com histórico e lote desfazível.",
    request: object({
      kind: _enum(["extrato", "fatura"]),
      accountId: string2().nullable(),
      cardId: string2().nullable(),
      invoiceMonth: monthField.nullable().optional(),
      fileName: string2().trim().max(160),
      items: array(object({
        description: string2().trim().min(1, "Informe a descrição.").max(120),
        amountCents: number2().int("O valor precisa ser em centavos inteiros.").refine((v) => v !== 0, "O valor precisa ser diferente de zero.").refine((v) => Math.abs(v) <= 999999999, "Valor fora do limite aceito."),
        date: isoDate,
        type: _enum(["receita", "despesa"]),
        categoryId: string2().nullable(),
        personId: string2().nullable(),
        installmentNumber: number2().int().min(1).max(60).nullable(),
        installmentTotal: number2().int().min(1).max(60).nullable(),
        generateFutureInstallments: boolean2().optional(),
        wasSuspect: boolean2().optional()
      })).min(1, "Selecione ao menos um item para importar.").max(1000, "Importe no máximo 1000 itens por vez.")
    }),
    response: object({
      ok: boolean2(),
      message: string2(),
      batchId: string2().nullable(),
      importedCount: number2(),
      futureInstallmentCount: number2()
    }),
    async handler(ctx, args) {
      const fail = (message) => ({
        ok: false,
        message,
        batchId: null,
        importedCount: 0,
        futureInstallmentCount: 0
      });
      const db = ctx.db();
      const state = await loadState(ctx);
      const account = args.kind === "extrato" ? state.accounts.find((a) => a.id === args.accountId) : undefined;
      const card = args.kind === "fatura" ? state.cards.find((c) => c.id === args.cardId) : undefined;
      if (args.kind === "extrato") {
        if (!account)
          return fail("Escolha a conta de destino do extrato.");
        if (account.archived) {
          return fail("Esta conta está arquivada. Desarquive para importar nela.");
        }
      } else {
        if (!card)
          return fail("Escolha o cartão de destino da fatura.");
        if (card.archived) {
          return fail("Este cartão está arquivado. Desarquive para importar nele.");
        }
        if (!args.invoiceMonth) {
          return fail("Informe o mês da fatura deste documento.");
        }
      }
      for (const item of args.items) {
        const refError = referenceError(state, {
          personId: item.personId,
          categoryId: item.categoryId,
          subcategoryId: null
        });
        if (refError)
          return fail(refError);
        if (args.kind === "extrato" && item.amountCents < 0) {
          return fail("Item de extrato com valor negativo; confira a prévia.");
        }
        if (args.kind === "fatura" && item.type !== "despesa") {
          return fail("Item de fatura é sempre compra ou estorno no cartão.");
        }
        if (item.installmentNumber === null !== (item.installmentTotal === null) || item.installmentNumber !== null && item.installmentTotal !== null && item.installmentNumber > item.installmentTotal) {
          return fail(`Parcela inválida em “${item.description}”; confira a prévia.`);
        }
      }
      const batchId = crypto.randomUUID();
      const documentMonth = args.invoiceMonth ?? null;
      const rows = [];
      let futureCount = 0;
      let skippedFutureCount = 0;
      for (const item of args.items) {
        const installmentTotal = item.installmentTotal !== null && item.installmentTotal > 1 ? item.installmentTotal : null;
        const installmentNumber = installmentTotal ? item.installmentNumber : null;
        if (args.kind === "extrato" && account) {
          rows.push({
            id: crypto.randomUUID(),
            type: item.type,
            description: item.description,
            amountCents: item.amountCents,
            competenceDate: item.date,
            purchaseDate: null,
            invoiceMonth: null,
            dueDate: item.date,
            paymentDate: item.date,
            status: "liquidado",
            personId: item.personId,
            categoryId: item.type === "receita" ? null : item.categoryId,
            subcategoryId: null,
            accountId: account.id,
            destinationAccountId: null,
            cardId: null,
            groupId: null,
            groupLabel: null,
            installmentNumber: null,
            installmentTotal: null,
            importBatchId: batchId
          });
          continue;
        }
        const targetCard = card;
        const month = documentMonth;
        const wantsFuture = item.generateFutureInstallments !== false && item.amountCents > 0 && installmentNumber !== null && installmentTotal !== null && installmentNumber < installmentTotal;
        const futurePlan = [];
        if (wantsFuture && installmentNumber !== null && installmentTotal !== null) {
          for (let next = installmentNumber + 1;next <= installmentTotal; next += 1) {
            const futureMonth = shiftMonthKeyServer(month, next - installmentNumber);
            const alreadyExists = state.transactions.some((tx) => tx.cardId === targetCard.id && tx.type === "despesa" && tx.status !== "cancelado" && (tx.amountCents === item.amountCents || tx.anticipatedOriginalAmountCents === item.amountCents) && tx.installmentNumber === next && tx.installmentTotal === installmentTotal && samePurchaseDescriptionServer(tx.description, item.description) && (txInvoiceMonthServer(targetCard, tx) === futureMonth || tx.anticipationId && tx.anticipatedFromMonth === futureMonth || txInvoiceMonthServer(targetCard, tx) === month && /antecipad/i.test(tx.description))) || args.items.some((other) => other !== item && other.amountCents === item.amountCents && other.installmentNumber === next && other.installmentTotal === installmentTotal && /antecipad/i.test(other.description) && samePurchaseDescriptionServer(other.description, item.description)) || rows.some((row) => row.cardId === targetCard.id && row.amountCents === item.amountCents && row.installmentNumber === next && row.installmentTotal === installmentTotal && row.invoiceMonth === futureMonth && samePurchaseDescriptionServer(row.description, item.description));
            if (alreadyExists)
              skippedFutureCount += 1;
            else
              futurePlan.push({ number: next, month: futureMonth });
          }
        }
        const groupId = futurePlan.length > 0 ? crypto.randomUUID() : null;
        rows.push({
          id: crypto.randomUUID(),
          type: "despesa",
          description: item.description,
          amountCents: item.amountCents,
          competenceDate: competenceDateInMonthServer(month, item.date),
          purchaseDate: item.date,
          invoiceMonth: month,
          dueDate: invoiceDueDateServer(targetCard, month),
          paymentDate: null,
          status: "pendente",
          personId: item.personId,
          categoryId: item.categoryId,
          subcategoryId: null,
          accountId: null,
          destinationAccountId: null,
          cardId: targetCard.id,
          groupId,
          groupLabel: groupId ? item.description : null,
          installmentNumber,
          installmentTotal,
          importBatchId: batchId
        });
        for (const future of futurePlan) {
          futureCount += 1;
          rows.push({
            id: crypto.randomUUID(),
            type: "despesa",
            description: item.description,
            amountCents: item.amountCents,
            competenceDate: competenceDateInMonthServer(future.month, item.date),
            purchaseDate: item.date,
            invoiceMonth: future.month,
            dueDate: invoiceDueDateServer(targetCard, future.month),
            paymentDate: null,
            status: "pendente",
            personId: item.personId,
            categoryId: item.categoryId,
            subcategoryId: null,
            accountId: null,
            destinationAccountId: null,
            cardId: targetCard.id,
            groupId,
            groupLabel: item.description,
            installmentNumber: future.number,
            installmentTotal,
            importBatchId: batchId
          });
        }
      }
      const incomeCents = args.items.filter((i) => args.kind === "extrato" && i.type === "receita").reduce((sum, i) => sum + i.amountCents, 0);
      const expenseCents = args.items.filter((i) => args.kind === "extrato" && i.type === "despesa").reduce((sum, i) => sum + i.amountCents, 0);
      const invoiceTotalCents = args.items.reduce((sum, i) => sum + i.amountCents, 0);
      const destinationName = args.kind === "extrato" ? account?.name ?? "" : card?.name ?? "";
      const futureNote = futureCount > 0 ? ` · ${futureCount} parcela(s) futura(s) gerada(s) nas faturas seguintes` : "";
      const skippedNote = skippedFutureCount > 0 ? ` · ${skippedFutureCount} parcela(s) futura(s) já existia(m) e não foi(ram) duplicada(s)` : "";
      const statements = [];
      for (let i = 0;i < rows.length; i += 50) {
        statements.push(db.insert(transactions).values(rows.slice(i, i + 50)));
      }
      const knownLearned = new Set(state.learnedDescriptions.map((entry) => entry.normalized));
      for (const item of args.items) {
        if (!item.wasSuspect)
          continue;
        const normalized = learnedDescriptionKeyServer(item.description);
        const label = cleanLearnedLabelServer(item.description);
        if (!normalized || !label || knownLearned.has(normalized))
          continue;
        knownLearned.add(normalized);
        statements.push(db.insert(learnedDescriptions).values({
          id: crypto.randomUUID(),
          label,
          normalized,
          createdAt: new Date
        }));
      }
      statements.push(db.insert(historyEvents).values({
        id: crypto.randomUUID(),
        kind: "importacao_pdf",
        title: `Importação de ${args.kind === "extrato" ? "extrato" : "fatura"} (PDF)${args.fileName ? `: ${args.fileName}` : ""}`,
        detail: args.kind === "extrato" ? `${args.items.length} lançamento(s) em ${destinationName} · entradas ${formatBRLServer(incomeCents)} · saídas ${formatBRLServer(expenseCents)}.` : `${args.items.length} item(ns) no ${destinationName} · fatura de ${formatMonthServer(documentMonth ?? "")} · total ${formatBRLServer(invoiceTotalCents)} (compras menos estornos)${futureNote}${skippedNote}.`,
        amountCents: args.kind === "extrato" ? incomeCents - expenseCents : invoiceTotalCents,
        linkType: "import_batch",
        linkId: batchId,
        cardId: args.kind === "fatura" ? card?.id ?? null : null,
        competenceMonth: args.kind === "fatura" ? documentMonth : null,
        createdAt: new Date
      }));
      const [firstStatement, ...restStatements] = statements;
      if (firstStatement)
        await db.batch([firstStatement, ...restStatements]);
      if (args.kind === "fatura" && card) {
        await syncCardPurchaseStatuses(ctx, card.id);
      }
      ctx.invalidateQueries();
      return {
        ok: true,
        message: args.kind === "extrato" ? `Extrato importado: ${args.items.length} lançamento(s) em ${destinationName} (entradas ${formatBRLServer(incomeCents)}, saídas ${formatBRLServer(expenseCents)}), já liquidados.` : `Fatura de ${formatMonthServer(documentMonth ?? "")} importada: ${args.items.length} item(ns) no ${destinationName}, total ${formatBRLServer(invoiceTotalCents)}${futureNote}${skippedNote}.`,
        batchId,
        importedCount: args.items.length,
        futureInstallmentCount: futureCount
      };
    }
  }),
  repairImportedInvoiceBatches: defineAction({
    description: "Corrige lotes antigos de importação de fatura em PDF (sem fatura de destino gravada): reagrupa todos os itens na fatura do documento identificada pelo histórico/arquivo, registra a data da compra quando ela é conhecida e gera as parcelas futuras dos parcelados sem duplicar. Lançamentos manuais não são tocados; lote sem identificação segura é ignorado. Idempotente: lote já corrigido não é reprocessado.",
    request: object({}),
    response: okResponse,
    async handler(ctx) {
      const db = ctx.db();
      const state = await loadState(ctx, { fullHistory: true });
      const statements = [];
      const plannedRows = [];
      const regroupedMonthById = new Map;
      const affectedCards = new Set;
      let repairedBatches = 0;
      let regroupedCount = 0;
      let futureCount = 0;
      let skippedBatches = 0;
      const importEvents = state.history.filter((event) => event.kind === "importacao_pdf" && event.cardId && event.linkId).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      for (const event of importEvents) {
        const card = state.cards.find((c) => c.id === event.cardId);
        const batchId = event.linkId;
        if (!card)
          continue;
        const docItems = state.transactions.filter((tx) => tx.importBatchId === batchId && tx.cardId === card.id && tx.type === "despesa" && tx.status !== "cancelado" && tx.invoiceMonth === null);
        if (docItems.length === 0)
          continue;
        let documentMonth = event.competenceMonth;
        if (!documentMonth) {
          const fileDate = /(\d{4})-(\d{2})-(\d{2})/.exec(event.title);
          if (fileDate) {
            const dueDate = `${fileDate[1]}-${fileDate[2]}-${fileDate[3]}`;
            const dueMonth = dueDate.slice(0, 7);
            const [y = "1970", m = "01"] = dueMonth.split("-");
            const closing = `${dueMonth}-${clampDayServer(Number(y), Number(m), card.closingDay).toString().padStart(2, "0")}`;
            const candidate = closing < dueDate ? dueMonth : shiftMonthKeyServer(dueMonth, -1);
            if (event.detail?.includes(`fatura(s) de ${formatMonthServer(candidate)}`)) {
              documentMonth = candidate;
            }
          }
        }
        if (!documentMonth) {
          skippedBatches += 1;
          continue;
        }
        repairedBatches += 1;
        affectedCards.add(card.id);
        const docItemIds = new Set(docItems.map((tx) => tx.id));
        for (const tx of docItems)
          regroupedMonthById.set(tx.id, documentMonth);
        for (const tx of docItems) {
          const purchaseDate = tx.purchaseDate ?? (tx.installmentNumber !== null && tx.installmentNumber > 1 ? null : tx.competenceDate);
          const competenceDate = competenceDateInMonthServer(documentMonth, purchaseDate ?? tx.competenceDate);
          const dueDate = invoiceDueDateServer(card, documentMonth);
          const futurePlan = [];
          if (tx.amountCents > 0 && tx.installmentNumber !== null && tx.installmentTotal !== null && tx.installmentNumber < tx.installmentTotal) {
            for (let next = tx.installmentNumber + 1;next <= tx.installmentTotal; next += 1) {
              const futureMonth = shiftMonthKeyServer(documentMonth, next - tx.installmentNumber);
              const alreadyExists = state.transactions.some((other) => {
                if (other.id === tx.id || other.cardId !== card.id || other.type !== "despesa" || other.status === "cancelado" || other.amountCents !== tx.amountCents && other.anticipatedOriginalAmountCents !== tx.amountCents || other.installmentNumber !== next || other.installmentTotal !== tx.installmentTotal || !samePurchaseDescriptionServer(other.description, tx.description)) {
                  return false;
                }
                const otherMonth = regroupedMonthById.get(other.id) ?? txInvoiceMonthServer(card, other);
                return otherMonth === futureMonth || other.anticipationId && other.anticipatedFromMonth === futureMonth || docItemIds.has(other.id) && /antecipad/i.test(other.description);
              }) || plannedRows.some((row) => row.cardId === card.id && row.amountCents === tx.amountCents && row.installmentNumber === next && row.installmentTotal === tx.installmentTotal && row.invoiceMonth === futureMonth && samePurchaseDescriptionServer(row.description, tx.description));
              if (!alreadyExists) {
                futurePlan.push({ number: next, month: futureMonth });
              }
            }
          }
          const groupId = futurePlan.length > 0 ? tx.groupId ?? crypto.randomUUID() : tx.groupId;
          statements.push(db.update(transactions).set({
            competenceDate,
            purchaseDate,
            invoiceMonth: documentMonth,
            dueDate,
            groupId,
            groupLabel: groupId ? tx.groupLabel ?? tx.description : tx.groupLabel
          }).where(eq(transactions.id, tx.id)));
          regroupedCount += 1;
          for (const future of futurePlan) {
            futureCount += 1;
            plannedRows.push({
              cardId: card.id,
              description: tx.description,
              amountCents: tx.amountCents,
              installmentNumber: future.number,
              installmentTotal: tx.installmentTotal,
              invoiceMonth: future.month
            });
            statements.push(db.insert(transactions).values({
              id: crypto.randomUUID(),
              type: "despesa",
              description: tx.description,
              amountCents: tx.amountCents,
              competenceDate: competenceDateInMonthServer(future.month, purchaseDate ?? tx.competenceDate),
              purchaseDate,
              invoiceMonth: future.month,
              dueDate: invoiceDueDateServer(card, future.month),
              paymentDate: null,
              status: "pendente",
              personId: tx.personId,
              categoryId: tx.categoryId,
              subcategoryId: tx.subcategoryId,
              accountId: null,
              destinationAccountId: null,
              cardId: card.id,
              groupId,
              groupLabel: tx.description,
              installmentNumber: future.number,
              installmentTotal: tx.installmentTotal,
              importBatchId: batchId
            }));
          }
        }
        statements.push(db.insert(historyEvents).values({
          id: crypto.randomUUID(),
          kind: "importacao_pdf_corrigida",
          title: `Fatura importada reagrupada: ${formatMonthServer(documentMonth)}`,
          detail: `${docItems.length} item(ns) do lote foram reagrupados na fatura de ${formatMonthServer(documentMonth)} do ${card.name}, com as parcelas futuras dos parcelados geradas sem duplicar.`,
          amountCents: docItems.reduce((sum, tx) => sum + tx.amountCents, 0),
          linkType: "import_batch",
          linkId: batchId,
          cardId: card.id,
          competenceMonth: documentMonth,
          createdAt: new Date
        }));
      }
      if (statements.length === 0) {
        return {
          ok: skippedBatches === 0,
          message: skippedBatches > 0 ? "Nenhum lote antigo pôde ser identificado com segurança; nada foi alterado. Reimporte a fatura pelo PDF para corrigir." : "Nenhum lote antigo de fatura para corrigir."
        };
      }
      const [firstStatement, ...restStatements] = statements;
      if (firstStatement)
        await db.batch([firstStatement, ...restStatements]);
      for (const cardId of affectedCards) {
        await syncCardPurchaseStatuses(ctx, cardId);
      }
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `Correção aplicada: ${regroupedCount} item(ns) de ${repairedBatches} lote(s) reagrupado(s) na fatura do documento e ${futureCount} parcela(s) futura(s) gerada(s)${skippedBatches > 0 ? `; ${skippedBatches} lote(s) sem identificação segura ficou(aram) intacto(s)` : ""}.`
      };
    }
  }),
  undoPdfImport: defineAction({
    description: "Desfaz uma importação de PDF inteira, removendo só os lançamentos daquele lote (e comprovantes anexados a eles).",
    request: object({ batchId: string2().min(1) }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const items = await db.select().from(transactions).where(eq(transactions.importBatchId, args.batchId));
      if (items.length === 0) {
        return {
          ok: false,
          message: "Nenhum lançamento deste lote foi encontrado para desfazer."
        };
      }
      const itemIds = new Set(items.map((item) => item.id));
      const attachments2 = (await db.select().from(attachments)).filter((a) => a.linkType === "transaction" && itemIds.has(a.linkId));
      const cardIds = [
        ...new Set(items.map((item) => item.cardId).filter((id) => Boolean(id)))
      ];
      const statements = [
        ...attachments2.map((a) => db.delete(attachments).where(eq(attachments.id, a.id))),
        db.delete(transactions).where(eq(transactions.importBatchId, args.batchId)),
        db.insert(historyEvents).values({
          id: crypto.randomUUID(),
          kind: "importacao_pdf_desfeita",
          title: "Importação de PDF desfeita",
          detail: `${items.length} lançamento(s) do lote foram removidos.`,
          amountCents: null,
          linkType: "import_batch",
          linkId: args.batchId,
          cardId: cardIds.length === 1 ? cardIds[0] ?? null : null,
          competenceMonth: null,
          createdAt: new Date
        })
      ];
      const [firstStatement, ...restStatements] = statements;
      if (firstStatement)
        await db.batch([firstStatement, ...restStatements]);
      for (const attachment of attachments2) {
        await ctx.blobs.delete(attachment.blobKey).catch(() => {
          return;
        });
      }
      for (const cardId of cardIds) {
        await syncCardPurchaseStatuses(ctx, cardId);
      }
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `Importação desfeita: ${items.length} lançamento(s) removido(s).`
      };
    }
  }),
  saveRecurrence: defineAction({
    description: "Cria ou edita uma recorrência mensal de receita ou despesa (conta ou cartão), gerando as ocorrências pendentes num horizonte de 12 meses; ao editar, aplica da próxima ocorrência em diante ou em todas as pendentes, sem tocar nas liquidadas.",
    request: object({
      id: string2().nullable(),
      type: _enum(["receita", "despesa"]),
      description: string2().trim().min(1, "Informe a descrição.").max(120),
      amountCents: number2().int("O valor precisa ser em centavos inteiros.").positive("O valor precisa ser maior que zero."),
      personId: string2().nullable(),
      categoryId: string2().nullable(),
      subcategoryId: string2().nullable(),
      accountId: string2().nullable(),
      cardId: string2().nullable(),
      dueDay: number2().int().min(1).max(31),
      startDate: isoDate,
      endDate: isoDate.nullable(),
      applyScope: _enum(["proximas", "pendentes"]).default("proximas"),
      today: isoDate.optional()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const fail = (message) => ({ ok: false, message });
      const today = args.today ?? todayServerISO();
      const existing = args.id ? state.recurrences.find((r) => r.id === args.id) : undefined;
      if (args.id && !existing)
        return fail("Recorrência não encontrada.");
      if (existing && existing.type !== args.type) {
        return fail("O tipo da recorrência não muda na edição. Encerre esta e crie outra, se for o caso.");
      }
      if (args.endDate && args.endDate < args.startDate) {
        return fail("A data de fim precisa ser depois do início.");
      }
      const categoryId = args.type === "receita" ? null : args.categoryId;
      const subcategoryId = args.type === "receita" ? null : args.subcategoryId;
      const refError = referenceError(state, {
        personId: args.personId,
        categoryId,
        subcategoryId
      });
      if (refError)
        return fail(refError);
      let accountId = args.accountId;
      let cardId = args.cardId;
      if (args.type === "receita") {
        if (!accountId)
          return fail("Escolha a conta que recebe.");
        cardId = null;
      } else if (cardId) {
        accountId = null;
        const card = state.cards.find((c) => c.id === cardId);
        if (!card)
          return fail("Cartão não encontrado.");
        if (card.archived)
          return fail("Este cartão está arquivado. Desarquive para usar na recorrência.");
      } else if (!accountId) {
        return fail("Escolha a conta que paga ou um cartão.");
      }
      if (accountId && !state.accounts.some((a) => a.id === accountId)) {
        return fail("Conta não encontrada.");
      }
      const values = {
        type: args.type,
        description: args.description,
        amountCents: args.amountCents,
        personId: args.personId,
        categoryId,
        subcategoryId,
        accountId,
        cardId,
        dueDay: args.dueDay,
        startDate: args.startDate,
        endDate: args.endDate
      };
      if (!existing) {
        const id = crypto.randomUUID();
        await db.insert(recurrences).values({
          id,
          ...values,
          status: "ativa",
          generationFromMonth: null
        });
        const created = await ensureRecurrenceOccurrences(ctx, today);
        await recordHistory(ctx, {
          kind: "recorrencia_criada",
          title: `Recorrência criada: ${args.description}`,
          detail: `${args.type === "receita" ? "Receita" : "Despesa"} de ${formatBRLServer(args.amountCents)} todo dia ${args.dueDay}${args.endDate ? ` até ${formatDateServer(args.endDate)}` : ", sem fim definido"} · ${created} ocorrência(s) gerada(s).`,
          amountCents: args.amountCents,
          linkType: "recurrence",
          linkId: id
        });
        ctx.invalidateQueries();
        return {
          ok: true,
          message: `Recorrência “${args.description}” criada: ${created} ocorrência(s) pendente(s) gerada(s) num horizonte de 12 meses. Ela se estende sozinha ao abrir o app.`
        };
      }
      await db.update(recurrences).set(values).where(eq(recurrences.id, existing.id));
      const updatedState = await loadState(ctx);
      const recurrence = updatedState.recurrences.find((r) => r.id === existing.id);
      let changed = 0;
      if (recurrence) {
        const occurrences = updatedState.transactions.filter((tx) => tx.recurrenceId === existing.id && tx.status === "pendente");
        const beyondEnd = args.endDate ? occurrences.filter((tx) => occurrenceDateServer(tx.recurrenceMonth ?? tx.competenceDate.slice(0, 7), args.dueDay) > args.endDate) : [];
        await deleteTransactionsByIds(ctx, beyondEnd.map((tx) => tx.id));
        const beyondIds = new Set(beyondEnd.map((tx) => tx.id));
        const affectedCards = new Set;
        for (const tx of occurrences) {
          if (beyondIds.has(tx.id))
            continue;
          if (args.applyScope === "proximas" && tx.competenceDate <= today) {
            continue;
          }
          const month = tx.recurrenceMonth ?? tx.competenceDate.slice(0, 7);
          const occurrence = {
            month,
            date: occurrenceDateServer(month, args.dueDay)
          };
          const next = occurrenceValuesServer(updatedState, recurrence, occurrence);
          await db.update(transactions).set({
            description: next.description,
            amountCents: next.amountCents,
            competenceDate: next.competenceDate,
            dueDate: next.dueDate,
            personId: next.personId,
            categoryId: next.categoryId,
            subcategoryId: next.subcategoryId,
            accountId: next.accountId,
            cardId: next.cardId
          }).where(eq(transactions.id, tx.id));
          if (tx.cardId)
            affectedCards.add(tx.cardId);
          if (next.cardId)
            affectedCards.add(next.cardId);
          changed += 1;
        }
        for (const cardIdToSync of affectedCards) {
          await syncCardPurchaseStatuses(ctx, cardIdToSync);
        }
      }
      const created = await ensureRecurrenceOccurrences(ctx, today);
      await recordHistory(ctx, {
        kind: "recorrencia_editada",
        title: `Recorrência editada: ${args.description}`,
        detail: args.applyScope === "proximas" ? `Vale da próxima ocorrência em diante (${changed} pendente(s) atualizada(s)); passado e liquidadas intactos.` : `Aplicada em todas as pendentes (${changed} atualizada(s)); liquidadas intactas.`,
        amountCents: args.amountCents,
        linkType: "recurrence",
        linkId: existing.id
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `Recorrência salva: ${changed} ocorrência(s) pendente(s) atualizada(s)${created > 0 ? ` e ${created} nova(s) gerada(s)` : ""}. Ocorrências liquidadas não foram alteradas.`
      };
    }
  }),
  setRecurrenceStatus: defineAction({
    description: "Pausa, retoma ou encerra uma recorrência: pausar/encerrar apaga as ocorrências futuras pendentes e mantém passado e liquidadas; retomar volta a gerar a partir do mês atual, sem gerar os meses pausados.",
    request: object({
      id: string2().min(1),
      status: _enum(["ativa", "pausada", "encerrada"]),
      today: isoDate.optional()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const recurrence = state.recurrences.find((r) => r.id === args.id);
      if (!recurrence)
        return { ok: false, message: "Recorrência não encontrada." };
      const today = args.today ?? todayServerISO();
      if (args.status === "ativa") {
        await db.update(recurrences).set({
          status: "ativa",
          generationFromMonth: today.slice(0, 7),
          endDate: recurrence.endDate && recurrence.endDate < today ? null : recurrence.endDate
        }).where(eq(recurrences.id, recurrence.id));
        const created = await ensureRecurrenceOccurrences(ctx, today);
        await recordHistory(ctx, {
          kind: "recorrencia_retomada",
          title: `Recorrência retomada: ${recurrence.description}`,
          detail: `Volta a gerar a partir de ${formatMonthServer(today.slice(0, 7))} (${created} ocorrência(s)); meses pausados não são gerados.`,
          amountCents: recurrence.amountCents,
          linkType: "recurrence",
          linkId: recurrence.id
        });
        ctx.invalidateQueries();
        return {
          ok: true,
          message: `Recorrência retomada: ${created} ocorrência(s) gerada(s) a partir deste mês. Os meses pausados não foram gerados.`
        };
      }
      const futurePending = state.transactions.filter((tx) => tx.recurrenceId === recurrence.id && tx.status === "pendente" && tx.competenceDate > today);
      await deleteTransactionsByIds(ctx, futurePending.map((tx) => tx.id));
      await db.update(recurrences).set({
        status: args.status,
        endDate: args.status === "encerrada" ? recurrence.endDate && recurrence.endDate < today ? recurrence.endDate : today : recurrence.endDate
      }).where(eq(recurrences.id, recurrence.id));
      await recordHistory(ctx, {
        kind: args.status === "pausada" ? "recorrencia_pausada" : "recorrencia_encerrada",
        title: `Recorrência ${args.status === "pausada" ? "pausada" : "encerrada"}: ${recurrence.description}`,
        detail: `${futurePending.length} ocorrência(s) futura(s) pendente(s) apagada(s); passado e liquidadas mantidos.`,
        amountCents: recurrence.amountCents,
        linkType: "recurrence",
        linkId: recurrence.id
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: args.status === "pausada" ? `Recorrência pausada: ${futurePending.length} ocorrência(s) futura(s) apagada(s). Retome quando quiser; os meses pausados não serão gerados.` : `Recorrência encerrada: ${futurePending.length} ocorrência(s) futura(s) apagada(s). Passado e liquidadas ficam como estão.`
      };
    }
  }),
  deleteRecurrence: defineAction({
    description: "Exclui a série recorrente inteira e suas ocorrências pendentes; ocorrências liquidadas ficam como lançamento comum.",
    request: object({ id: string2().min(1) }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const recurrence = state.recurrences.find((r) => r.id === args.id);
      if (!recurrence)
        return { ok: false, message: "Recorrência não encontrada." };
      const occurrences = state.transactions.filter((tx) => tx.recurrenceId === recurrence.id);
      const doomed = occurrences.filter((tx) => tx.status === "pendente");
      const kept = occurrences.filter((tx) => tx.status !== "pendente");
      await deleteTransactionsByIds(ctx, doomed.map((tx) => tx.id));
      for (const tx of kept) {
        await db.update(transactions).set({ recurrenceId: null, recurrenceMonth: null }).where(eq(transactions.id, tx.id));
      }
      await db.delete(recurrenceExclusions).where(eq(recurrenceExclusions.recurrenceId, recurrence.id));
      await db.delete(recurrences).where(eq(recurrences.id, recurrence.id));
      await recordHistory(ctx, {
        kind: "recorrencia_excluida",
        title: `Recorrência excluída: ${recurrence.description}`,
        detail: `${doomed.length} ocorrência(s) pendente(s) apagada(s); ${kept.length} liquidada(s) mantida(s).`,
        amountCents: recurrence.amountCents
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `Série excluída: ${doomed.length} ocorrência(s) pendente(s) apagada(s)${kept.length > 0 ? ` e ${kept.length} liquidada(s) mantida(s) como lançamento comum` : ""}.`
      };
    }
  }),
  saveGoal: defineAction({
    description: "Cria ou edita uma meta/reserva com valor alvo, prazo opcional e conta vinculada opcional.",
    request: object({
      id: string2().nullable(),
      name: nameField,
      targetCents: number2().int("O alvo precisa ser em centavos inteiros.").positive("O valor alvo precisa ser maior que zero."),
      deadline: isoDate.nullable(),
      accountId: string2().nullable(),
      color: colorField
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      if (args.accountId && !state.accounts.some((a) => a.id === args.accountId)) {
        return { ok: false, message: "Conta vinculada não encontrada." };
      }
      const values = {
        name: args.name,
        targetCents: args.targetCents,
        deadline: args.deadline,
        accountId: args.accountId,
        color: args.color
      };
      if (args.id) {
        if (!state.goals.some((g) => g.id === args.id)) {
          return { ok: false, message: "Meta não encontrada." };
        }
        await db.update(goals).set(values).where(eq(goals.id, args.id));
      } else {
        await db.insert(goals).values({ id: crypto.randomUUID(), ...values });
      }
      await recordHistory(ctx, {
        kind: args.id ? "meta_editada" : "meta_criada",
        title: `Meta ${args.id ? "editada" : "criada"}: ${args.name}`,
        detail: `Alvo de ${formatBRLServer(args.targetCents)}${args.deadline ? ` até ${formatDateServer(args.deadline)}` : ""}.`,
        amountCents: args.targetCents,
        linkType: "goal",
        linkId: args.id
      });
      ctx.invalidateQueries();
      return { ok: true, message: `Meta “${args.name}” salva.` };
    }
  }),
  saveGoalMovement: defineAction({
    description: "Guarda ou retira valor de uma meta/reserva, sem entrar em resultado nem orçamento; bloqueia guardar acima do saldo livre e retirar acima do guardado.",
    request: object({
      goalId: string2().min(1),
      kind: _enum(["guardar", "retirar"]),
      amountCents: number2().int("O valor precisa ser em centavos inteiros.").positive("O valor precisa ser maior que zero."),
      date: isoDate,
      note: string2().trim().max(160).nullable()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const state = await loadState(ctx);
      const goal = state.goals.find((g) => g.id === args.goalId);
      if (!goal)
        return { ok: false, message: "Meta não encontrada." };
      const saved = goalSavedServer(state, goal.id);
      if (args.kind === "retirar" && args.amountCents > saved) {
        return {
          ok: false,
          message: `Não dá para retirar ${formatBRLServer(args.amountCents)}: guardado em “${goal.name}” é ${formatBRLServer(saved)}.`
        };
      }
      if (args.kind === "guardar") {
        const realTotal = state.accounts.filter((a) => !a.archived).reduce((sum, account) => sum + realBalanceServer(state, account), 0);
        const free = realTotal - totalReservedServer(state);
        if (args.amountCents > free) {
          return {
            ok: false,
            message: `Não dá para guardar ${formatBRLServer(args.amountCents)}: o saldo livre é ${formatBRLServer(free)} (real ${formatBRLServer(realTotal)} − reservado ${formatBRLServer(totalReservedServer(state))}).`
          };
        }
        if (goal.accountId) {
          const account = state.accounts.find((a) => a.id === goal.accountId);
          if (account) {
            const reservedInAccount = state.goals.filter((g) => g.accountId === account.id).reduce((sum, g) => sum + Math.max(0, goalSavedServer(state, g.id)), 0);
            const accountFree = realBalanceServer(state, account) - reservedInAccount;
            if (args.amountCents > accountFree) {
              return {
                ok: false,
                message: `Não dá para guardar ${formatBRLServer(args.amountCents)} nesta meta: o livre em ${account.name} é ${formatBRLServer(accountFree)}.`
              };
            }
          }
        }
      }
      const id = crypto.randomUUID();
      await db.insert(goalMovements).values({
        id,
        goalId: goal.id,
        kind: args.kind,
        amountCents: args.amountCents,
        date: args.date,
        note: args.note
      });
      const savedAfter = saved + (args.kind === "guardar" ? args.amountCents : -args.amountCents);
      await recordHistory(ctx, {
        kind: args.kind === "guardar" ? "reserva_guardada" : "reserva_retirada",
        title: `${args.kind === "guardar" ? "Guardado em" : "Retirado de"} “${goal.name}”`,
        detail: `Guardado agora: ${formatBRLServer(savedAfter)} de ${formatBRLServer(goal.targetCents)}. Reserva não é despesa: resultado e orçamento não mudam.`,
        amountCents: args.amountCents,
        linkType: "goal",
        linkId: goal.id
      });
      ctx.invalidateQueries();
      return {
        ok: true,
        message: args.kind === "guardar" ? `Guardados ${formatBRLServer(args.amountCents)} em “${goal.name}” (total ${formatBRLServer(savedAfter)}). O saldo real não mudou; o livre baixou.` : `Retirados ${formatBRLServer(args.amountCents)} de “${goal.name}” (restam ${formatBRLServer(savedAfter)} guardados). O valor voltou ao saldo livre.`
      };
    }
  }),
  saveNotificationSettings: defineAction({
    description: "Salva as configurações da central de avisos: antecedência em dias e quais tipos avisar (vencendo, vencido, fechamento e vencimento de fatura).",
    request: object({
      dueSoonDays: number2().int().min(0).max(30),
      notifyDueSoon: boolean2(),
      notifyOverdue: boolean2(),
      notifyClosing: boolean2(),
      notifyInvoiceDue: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const value = JSON.stringify(args);
      const existing = await db.select().from(settings).where(eq(settings.key, "notification_settings"));
      if (existing.length > 0) {
        await db.update(settings).set({ value }).where(eq(settings.key, "notification_settings"));
      } else {
        await db.insert(settings).values({ key: "notification_settings", value });
      }
      ctx.invalidateQueries();
      return { ok: true, message: "Configurações de avisos salvas." };
    }
  }),
  dismissNotice: defineAction({
    description: "Marca um aviso como lido/dispensado (ou restaura): o mesmo aviso não volta e o lançamento não é apagado.",
    request: object({
      noticeKey: string2().min(1).max(300),
      dismissed: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      if (args.dismissed) {
        const existing = await db.select().from(notificationDismissals).where(eq(notificationDismissals.noticeKey, args.noticeKey));
        if (existing.length === 0) {
          await db.insert(notificationDismissals).values({
            id: crypto.randomUUID(),
            noticeKey: args.noticeKey
          });
        }
      } else {
        await db.delete(notificationDismissals).where(eq(notificationDismissals.noticeKey, args.noticeKey));
      }
      ctx.invalidateQueries();
      return {
        ok: true,
        message: args.dismissed ? "Aviso dispensado. O lançamento continua como está." : "Aviso restaurado."
      };
    }
  })
};

// src/api.ts
var api = Object.fromEntries(Object.entries(Actions).map(([name, config]) => [
  name,
  (args) => runAction(config, args)
]));

// src/message.tsx
var jsx_runtime = __toESM(require_jsx_runtime());
function EmptyText({
  text,
  nested,
  tone,
  className,
  children
}) {
  const color = tone === "warn" ? "text-[var(--warn)]" : tone === "expense" ? "text-[var(--expense)]" : "text-[var(--dim)]";
  return /* @__PURE__ */ jsx_runtime.jsxs("div", {
    className: `${className ?? ""} rounded-[20px] ${nested ? "bg-[var(--surface-2)]" : "bg-[var(--surface)]"} px-4 py-3 text-sm ${color}`,
    children: [
      /* @__PURE__ */ jsx_runtime.jsx("p", {
        children: text
      }),
      children && /* @__PURE__ */ jsx_runtime.jsx("div", {
        className: "mt-3 flex flex-wrap gap-2",
        children
      })
    ]
  });
}

// src/local/fields.ts
var name = { maxLength: 80, required: true };
var description = { maxLength: 120, required: true };
var day = { type: "number", min: 1, max: 31, step: 1, required: true };
var FIELDS = {
  saveTransaction: { description },
  createCardPurchase: {
    installmentCount: { type: "number", min: 1, max: 36, step: 1, required: true }
  },
  createFinancing: {
    installmentCount: { type: "number", min: 1, max: 60, step: 1, required: true }
  },
  saveAccount: { name },
  saveCard: { name, closingDay: day, dueDay: day },
  saveCategory: { name },
  saveSubcategory: { name },
  savePerson: { name },
  saveRecurrence: { description, dueDay: day },
  saveGoal: { name },
  saveGoalMovement: { note: { maxLength: 160 } },
  saveLearnedDescription: { label: { maxLength: 120, required: true } }
};

// src/core/money.ts
function formatBRL(cents) {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(Math.round(cents));
  const reais = Math.floor(abs / 100);
  const centavos = abs % 100;
  const reaisFmt = reais.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}R$ ${reaisFmt},${centavos.toString().padStart(2, "0")}`;
}
function parseBRLToCents(input) {
  const raw = input.trim().replace(/^R\$\s*/i, "").replace(/\s/g, "");
  if (!raw)
    return null;
  let normalized;
  if (raw.includes(",")) {
    normalized = raw.replace(/\./g, "").replace(",", ".");
  } else {
    normalized = raw;
  }
  if (!/^-?\d+(\.\d{1,2})?$/.test(normalized))
    return null;
  const value = Number(normalized);
  if (!Number.isFinite(value))
    return null;
  return Math.round(value * 100);
}
function centsToInput(cents) {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}${Math.floor(abs / 100)},${(abs % 100).toString().padStart(2, "0")}`;
}
function splitInstallments(totalCents, count) {
  if (count < 1)
    return [];
  const base = Math.floor(totalCents / count);
  const parts = Array.from({ length: count }, () => base);
  const last = parts[count - 1] ?? 0;
  parts[count - 1] = last + (totalCents - base * count);
  return parts;
}

// src/core/ledger.ts
function cashDate(tx) {
  if (tx.status === "liquidado")
    return tx.paymentDate ?? tx.competenceDate;
  return tx.dueDate ?? tx.competenceDate;
}
function matchesPerson(tx, personId) {
  if (personId === undefined)
    return true;
  return (tx.personId ?? null) === personId;
}
function accountRealBalance(account, transactions, invoicePayments) {
  let balance = account.initialBalanceCents;
  for (const tx of transactions) {
    if (tx.status !== "liquidado")
      continue;
    if (cashDate(tx) < account.initialDate)
      continue;
    if (tx.type === "receita" && tx.accountId === account.id) {
      balance += tx.amountCents;
    } else if (tx.type === "despesa" && tx.accountId === account.id && !tx.cardId) {
      balance -= tx.amountCents;
    } else if (tx.type === "transferencia") {
      if (tx.accountId === account.id)
        balance -= tx.amountCents;
      if (tx.destinationAccountId === account.id)
        balance += tx.amountCents;
    }
  }
  for (const payment of invoicePayments) {
    if (payment.accountId !== account.id)
      continue;
    if (payment.paymentDate && payment.paymentDate < account.initialDate)
      continue;
    balance -= payment.amountCents;
  }
  return balance;
}
function accountForecastBalanceUntil(account, transactions, invoicePayments, untilISO, cards = []) {
  let balance = accountRealBalance(account, transactions, invoicePayments);
  for (const tx of transactions) {
    if (tx.status !== "pendente")
      continue;
    if (cashDate(tx) > untilISO)
      continue;
    if (tx.type === "receita" && tx.accountId === account.id) {
      balance += tx.amountCents;
    } else if (tx.type === "despesa" && tx.accountId === account.id && !tx.cardId) {
      balance -= tx.amountCents;
    } else if (tx.type === "transferencia") {
      if (tx.accountId === account.id)
        balance -= tx.amountCents;
      if (tx.destinationAccountId === account.id)
        balance += tx.amountCents;
    }
  }
  for (const card of cards) {
    if (card.defaultAccountId !== account.id)
      continue;
    for (const invoice of cardInvoices(card, transactions, invoicePayments)) {
      if (invoice.remainingCents > 0 && invoice.dueDate <= untilISO) {
        balance -= invoice.remainingCents;
      }
    }
  }
  return balance;
}
function accountForecastBalance(account, transactions, invoicePayments, cards = []) {
  return accountForecastBalanceUntil(account, transactions, invoicePayments, "9999-12-31", cards);
}
function unattributedInvoiceRemainingUntil(cards, transactions, invoicePayments, untilISO) {
  let total = 0;
  for (const card of cards) {
    if (card.defaultAccountId)
      continue;
    for (const invoice of cardInvoices(card, transactions, invoicePayments)) {
      if (invoice.remainingCents > 0 && invoice.dueDate <= untilISO) {
        total += invoice.remainingCents;
      }
    }
  }
  return total;
}
function invoiceMonthOf(card, tx) {
  if (tx.invoiceMonth)
    return tx.invoiceMonth;
  return invoiceCycleFor(tx.competenceDate, card.closingDay, card.dueDay).competenceMonth;
}
function transactionMonth(tx, cards) {
  if (tx.cardId && tx.type === "despesa") {
    const card = cards.find((c) => c.id === tx.cardId);
    if (card)
      return invoiceMonthOf(card, tx);
  }
  return monthKey(tx.competenceDate);
}
function transactionDisplayDate(tx, cards) {
  const month = transactionMonth(tx, cards);
  if (monthKey(tx.competenceDate) === month)
    return tx.competenceDate;
  const card = tx.cardId ? cards.find((c) => c.id === tx.cardId) : undefined;
  const [y = "1970", m = "01"] = month.split("-");
  const year = Number(y);
  const monthNumber = Number(m);
  const purchaseDay = Number((tx.purchaseDate ?? tx.competenceDate).slice(8, 10));
  const candidate = toISO(year, monthNumber, clampDay(year, monthNumber, purchaseDay));
  if (!card)
    return candidate;
  const cycle = invoiceCycleForMonth(month, card.closingDay, card.dueDay);
  return candidate >= cycle.closingDate ? addDaysISO(cycle.closingDate, -1) : candidate;
}
function cardInvoiceDueDate(card, tx) {
  return invoiceCycleForMonth(invoiceMonthOf(card, tx), card.closingDay, card.dueDay).dueDate;
}
function monthSummary(competenceMonth, transactions, cards, personId) {
  const summary = {
    incomeCents: 0,
    expenseCents: 0,
    resultCents: 0,
    incomeSettledCents: 0,
    incomeOpenCents: 0,
    expenseSettledCents: 0,
    expenseOpenCents: 0,
    count: 0
  };
  for (const tx of transactions) {
    if (tx.status === "cancelado")
      continue;
    if (tx.type === "transferencia")
      continue;
    if (transactionMonth(tx, cards) !== competenceMonth)
      continue;
    if (!matchesPerson(tx, personId))
      continue;
    summary.count += 1;
    if (tx.type === "receita") {
      summary.incomeCents += tx.amountCents;
      if (tx.status === "liquidado")
        summary.incomeSettledCents += tx.amountCents;
      else
        summary.incomeOpenCents += tx.amountCents;
    } else {
      summary.expenseCents += tx.amountCents;
      if (tx.status === "liquidado")
        summary.expenseSettledCents += tx.amountCents;
      else
        summary.expenseOpenCents += tx.amountCents;
    }
  }
  summary.resultCents = summary.incomeCents - summary.expenseCents;
  return summary;
}
function pendingTransactions(transactions, personId) {
  return transactions.filter((tx) => tx.status === "pendente" && matchesPerson(tx, personId)).slice().sort((a, b) => {
    const byDate = cashDate(a).localeCompare(cashDate(b));
    if (byDate !== 0)
      return byDate;
    return b.amountCents - a.amountCents;
  });
}
function invoiceSummary(card, month, transactions, invoicePayments, todayISO = "9999-12-31") {
  const cycle = invoiceCycleForMonth(month, card.closingDay, card.dueDay);
  const items = transactions.filter((tx) => tx.cardId === card.id && tx.type === "despesa" && tx.status !== "cancelado" && invoiceMonthOf(card, tx) === month);
  const payments = invoicePayments.filter((p) => p.cardId === card.id && p.competenceMonth === month);
  const totalCents = items.reduce((sum, tx) => sum + tx.amountCents, 0);
  const paidCents = payments.reduce((sum, p) => sum + p.amountCents, 0);
  const remainingCents = Math.max(0, totalCents - paidCents);
  const creditCents = Math.max(0, paidCents - totalCents);
  const overdue = remainingCents > 0 && cycle.dueDate < todayISO;
  const status = totalCents > 0 && remainingCents === 0 ? "paga" : paidCents > 0 && remainingCents > 0 ? "parcial" : overdue ? "vencida" : todayISO >= cycle.closingDate ? "fechada" : "aberta";
  return {
    cardId: card.id,
    month,
    startDate: cycle.startDate,
    closingDate: cycle.closingDate,
    dueDate: cycle.dueDate,
    items,
    totalCents,
    paidCents,
    remainingCents,
    creditCents,
    status,
    overdue,
    payments
  };
}
function cardInvoices(card, transactions, invoicePayments, todayISO = "9999-12-31") {
  const months = new Set;
  for (const tx of transactions) {
    if (tx.cardId === card.id && tx.type === "despesa" && tx.status !== "cancelado") {
      months.add(invoiceMonthOf(card, tx));
    }
  }
  for (const payment of invoicePayments) {
    if (payment.cardId === card.id)
      months.add(payment.competenceMonth);
  }
  return [...months].sort().map((month) => invoiceSummary(card, month, transactions, invoicePayments, todayISO));
}
function invoiceObligations(cards, transactions, invoicePayments, todayISO = "9999-12-31") {
  return cards.flatMap((card) => cardInvoices(card, transactions, invoicePayments, todayISO)).filter((invoice) => invoice.remainingCents > 0).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}
function cardUsedLimit(card, transactions, invoicePayments) {
  return cardInvoices(card, transactions, invoicePayments).reduce((sum, invoice) => sum + invoice.remainingCents, 0);
}
function cardPurchaseSchedule(card, purchaseDate, totalCents, installmentCount) {
  const amounts = splitInstallments(totalCents, installmentCount);
  const firstCycle = invoiceCycleFor(purchaseDate, card.closingDay, card.dueDay);
  const purchaseDay = Number(purchaseDate.slice(8, 10));
  return amounts.map((amountCents, index) => {
    const invoiceMonth = shiftMonthKey(firstCycle.competenceMonth, index);
    const cycle = invoiceCycleForMonth(invoiceMonth, card.closingDay, card.dueDay);
    const [y = "1970", m = "01"] = invoiceMonth.split("-");
    const year = Number(y);
    const month = Number(m);
    const candidate = toISO(year, month, clampDay(year, month, purchaseDay));
    const competenceDate = candidate >= cycle.closingDate ? addDaysISO(cycle.closingDate, -1) : candidate;
    return {
      installmentNumber: index + 1,
      installmentTotal: installmentCount,
      amountCents,
      competenceDate,
      invoiceMonth,
      closingDate: cycle.closingDate,
      dueDate: cycle.dueDate
    };
  });
}
function financingSchedule(firstDueDate, installmentCents, installmentCount) {
  return Array.from({ length: installmentCount }, (_, index) => {
    const dueDate = addMonthsClamped(firstDueDate, index);
    return {
      installmentNumber: index + 1,
      installmentTotal: installmentCount,
      amountCents: installmentCents,
      competenceDate: dueDate,
      dueDate
    };
  });
}
function cardAvailableLimit(card, transactions, invoicePayments) {
  return card.limitCents - cardUsedLimit(card, transactions, invoicePayments);
}
function openInvoiceMonth(card, transactions, invoicePayments, todayISO) {
  let month = invoiceCycleFor(todayISO, card.closingDay, card.dueDay).competenceMonth;
  for (let guard = 0;guard < 36; guard += 1) {
    const invoice = invoiceSummary(card, month, transactions, invoicePayments, todayISO);
    if (!(invoice.totalCents > 0 && invoice.remainingCents === 0))
      return month;
    month = shiftMonthKey(month, 1);
  }
  return month;
}
function anticipatableInstallments(card, groupItems, transactions, invoicePayments, todayISO) {
  const targetMonth = openInvoiceMonth(card, transactions, invoicePayments, todayISO);
  const items = groupItems.filter((tx) => tx.cardId === card.id && tx.type === "despesa" && tx.status === "pendente" && tx.amountCents > 0 && !tx.anticipationId && invoiceMonthOf(card, tx) > targetMonth).slice().sort((a, b) => (a.installmentNumber ?? 0) - (b.installmentNumber ?? 0) || invoiceMonthOf(card, a).localeCompare(invoiceMonthOf(card, b)));
  return { targetMonth, items };
}
function distributeAnticipationDiscount(amountsCents, discountCents) {
  const total = amountsCents.reduce((sum, value) => sum + value, 0);
  const discount = Math.max(0, Math.min(discountCents, total));
  if (total <= 0 || discount === 0)
    return amountsCents.slice();
  const result = amountsCents.map((amount) => Math.max(0, amount - Math.floor(discount * amount / total)));
  let remaining = total - discount - result.reduce((sum, value) => sum + value, 0);
  for (let i = result.length - 1;i >= 0 && remaining !== 0; i -= 1) {
    const current = result[i] ?? 0;
    const adjusted = Math.max(0, current + remaining);
    remaining -= adjusted - current;
    result[i] = adjusted;
  }
  return result;
}
function groupSummary(groupId, transactions) {
  const items = transactions.filter((tx) => tx.groupId === groupId);
  const dates = items.map((tx) => tx.competenceDate).sort();
  return {
    count: items.length,
    totalCents: items.reduce((sum, tx) => sum + tx.amountCents, 0),
    paidCount: items.filter((tx) => tx.status === "liquidado").length,
    pendingCount: items.filter((tx) => tx.status === "pendente").length,
    firstDate: dates[0] ?? null,
    lastDate: dates[dates.length - 1] ?? null
  };
}

// src/core/people.ts
function normalizedName(name) {
  return name.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();
}
function mainPersonId(people) {
  const isGuilherme = (person) => normalizedName(person.name).startsWith("guilherme");
  const main = people.find((person) => !person.archived && isGuilherme(person)) ?? people.find(isGuilherme) ?? people.find((person) => !person.archived) ?? people[0];
  return main?.id ?? null;
}
function personIdForEntry(people, existingPersonId) {
  if (existingPersonId !== undefined)
    return existingPersonId;
  return mainPersonId(people);
}

export { __toESM, __commonJS, __esm, __exportCjs, __preload, __chunks, require_react, Subscribable, focusManager, timeoutManager, noop, functionalUpdate, isValidTimeout, timeUntilStale, resolveStaleTime, resolveQueryBoolean, matchQuery, matchMutation, hashQueryKeyByOptions, hashKey, partialMatchKey, shallowEqualObjects, replaceData, addToEnd, addToStart, skipToken, ensureQueryFn, shouldThrowError, addConsumeAwareSignal, environmentManager, pendingThenable, notifyManager, onlineManager, canFetch, CancelledError, createRetryer, Removable, Mutation, require_jsx_runtime, useQueryClient, QueryClientProvider, useMutation, createLucideIcon, Undo2, Upload, X, todayLocalISO, isISODate, lastDayOfMonth, clampDay, toISO, monthKey, endOfMonthISO, shiftMonthKey, formatDateBR, formatMonthBR, formatMonthShortBR, daysBetweenISO, invoiceCycleFor, invoiceCycleForMonth, MAX_ATTACHMENT_BYTES, buildBackupFile, analyzeImport, api, EmptyText, FIELDS, formatBRL, parseBRLToCents, centsToInput, cashDate, accountRealBalance, accountForecastBalanceUntil, accountForecastBalance, unattributedInvoiceRemainingUntil, invoiceMonthOf, transactionMonth, transactionDisplayDate, cardInvoiceDueDate, monthSummary, pendingTransactions, invoiceSummary, cardInvoices, invoiceObligations, cardUsedLimit, cardPurchaseSchedule, financingSchedule, cardAvailableLimit, anticipatableInstallments, distributeAnticipationDiscount, groupSummary, mainPersonId, personIdForEntry };
